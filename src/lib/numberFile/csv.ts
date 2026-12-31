import { MAX_COLUMNS, RowCollector } from "./types";

/** Excel writes a comma, a semicolon or a tab, depending on the computer's settings. */
function separatorOf(text: string) {
  const firstLine = text.slice(0, text.search(/[\r\n]|$/));
  const count = (sign: string) => firstLine.split(sign).length;
  return [";", "\t"].reduce((best, sign) => (count(sign) > count(best) ? sign : best), ",");
}

/** Reads a CSV or plain text file. Quoted cells may hold separators, line breaks and doubled quotes. */
export function readCsv(text: string) {
  const separator = separatorOf(text);
  const found = new RowCollector();
  let line = 0;
  let cells: string[] = [];
  let cell = "";
  let quoted = false;

  const endRow = () => {
    // ="01712345678" is how people keep Excel from dropping the first 0
    found.add(
      ++line,
      [...cells, cell].slice(0, MAX_COLUMNS).map((value) => value.replace(/^="?(.*?)"?$/, "$1").trim()),
    );
    cells = [];
    cell = "";
  };

  for (let at = 0; at < text.length; at++) {
    const sign = text[at];
    if (quoted) {
      if (sign !== '"') cell += sign;
      else if (text[at + 1] === '"') cell += text[++at];
      else quoted = false;
    } else if (sign === '"' && cell === "") quoted = true;
    else if (sign === separator) {
      if (cells.length < MAX_COLUMNS) cells.push(cell);
      cell = "";
    } else if (sign === "\n" || sign === "\r") {
      if (sign === "\r" && text[at + 1] === "\n") at++;
      endRow();
    } else cell += sign;
  }
  if (cell !== "" || cells.length > 0) endRow();
  return found.rows;
}

/** The text of a file in the encodings Excel saves in. */
export function decodeText(bytes: Uint8Array) {
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder("utf-16le").decode(bytes);
  if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder("utf-16be").decode(bytes);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder("windows-1252").decode(bytes);
  }
}
