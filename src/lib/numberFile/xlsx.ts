import { strFromU8, unzipSync } from "fflate";
import { NumberFileError, type Row } from "./types";

/** A small file can unpack into gigabytes, so we look at the size before unpacking. */
const MAX_UNPACKED = 60_000_000;
const MAX_COLUMNS = 40;

/** An .xlsx file is a zip with XML files in it. This opens only the ones asked for. */
function unpack(bytes: Uint8Array, names: string[]) {
  let size = 0;
  const files = unzipSync(bytes, {
    filter: ({ name, originalSize }) => {
      if (!names.includes(name)) return false;
      size += originalSize;
      if (size > MAX_UNPACKED) throw new NumberFileError("TOO_BIG");
      return true;
    },
  });
  return names.map((name) => {
    const file = files[name];
    return file ? new DOMParser().parseFromString(strFromU8(file), "application/xml") : null;
  });
}

/** Some programs write <x:row> instead of <row>, so we go by the name after the colon. */
const all = (inside: Document | Element, name: string) => Array.from(inside.getElementsByTagNameNS("*", name));
const attribute = (element: Element, name: string) => Array.from(element.attributes).find((one) => one.localName === name)?.value;

/** A text can be cut into pieces with their own look. <rPh> is only a reading aid for Japanese. */
const textOf = (element: Element) =>
  all(element, "t")
    .filter((piece) => (piece.parentNode as Element | null)?.localName !== "rPh")
    .map((piece) => piece.textContent)
    .join("");

/** Where the first visible sheet and the shared texts are inside the zip. */
function findParts(bytes: Uint8Array) {
  const [workbook, links] = unpack(bytes, ["xl/workbook.xml", "xl/_rels/workbook.xml.rels"]);
  if (!workbook || !links) throw new NumberFileError("UNREADABLE");
  const targets = all(links, "Relationship").map((link) => ({
    id: attribute(link, "Id"),
    type: attribute(link, "Type") ?? "",
    // "worksheets/sheet1.xml" counts from xl/, "/xl/worksheets/sheet1.xml" from the top
    path: (attribute(link, "Target") ?? "").replace(/^(?!\/)/, "xl/").replace(/^\//, ""),
  }));
  const sheet = all(workbook, "sheet").find((one) => (attribute(one, "state") ?? "visible") === "visible");
  const sheetPath = targets.find((target) => sheet && target.id === attribute(sheet, "id"))?.path;
  if (!sheetPath) throw new NumberFileError("UNREADABLE");
  return { sheetPath, textsPath: targets.find((target) => target.type.endsWith("/sharedStrings"))?.path ?? "" };
}

/** "C7" is in column 2. A cell without an address follows the one before it. */
function columnOf(address: string | undefined, next: number) {
  const letters = /^[A-Z]{1,3}/.exec(address ?? "")?.[0];
  return letters ? [...letters].reduce((column, letter) => column * 26 + letter.charCodeAt(0) - 64, 0) - 1 : next;
}

/** Excel keeps long numbers as 8.801712345678E12, with every digit there. */
function plainNumber(value: string) {
  const number = Number(value);
  return Number.isSafeInteger(number) ? String(number) : value;
}

/** Reads the first visible sheet of an .xlsx file. */
export function readXlsx(bytes: Uint8Array): Row[] {
  const { sheetPath, textsPath } = findParts(bytes);
  const [sheet, shared] = unpack(bytes, [sheetPath, textsPath]);
  if (!sheet) throw new NumberFileError("UNREADABLE");
  const texts = shared ? all(shared, "si").map(textOf) : [];

  return all(sheet, "row").map((row, index) => {
    const cells: string[] = [];
    let next = 0;
    for (const cell of Array.from(row.children)) {
      const column = columnOf(attribute(cell, "r"), next);
      next = column + 1;
      if (column >= MAX_COLUMNS) continue;
      const kind = attribute(cell, "t") ?? "n";
      const value = all(cell, "v")[0]?.textContent ?? "";
      if (kind === "s") cells[column] = texts[Number(value)] ?? "";
      else if (kind === "inlineStr") cells[column] = textOf(cell);
      else cells[column] = kind === "n" && value ? plainNumber(value) : value;
    }
    return { line: Number(attribute(row, "r")) || index + 1, cells: Array.from(cells, (cell) => (cell ?? "").trim()) };
  });
}
