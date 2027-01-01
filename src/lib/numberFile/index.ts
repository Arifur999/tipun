import { decodeText, readCsv } from "./csv";
import { findPeople } from "./findPeople";
import { NumberFileError } from "./types";

const MAX_BYTES = 5_000_000;

const startsWith = (bytes: Uint8Array, start: number[]) => start.every((byte, at) => bytes[at] === byte);

/** Reads an Excel or CSV file in the browser. The file itself never leaves the computer, only the names and numbers in it do. */
export async function readNumberFile(file: File) {
  if (file.size > MAX_BYTES) throw new NumberFileError("TOO_BIG");
  const bytes = new Uint8Array(await file.arrayBuffer());
  // How .xls files start, and .xlsx files with a password
  if (startsWith(bytes, [0xd0, 0xcf, 0x11, 0xe0])) throw new NumberFileError("OLD_EXCEL");
  const isZip = startsWith(bytes, [0x50, 0x4b, 0x03, 0x04]);
  return findPeople(isZip ? (await import("./xlsx")).readXlsx(bytes) : readCsv(decodeText(bytes)));
}

export { NumberFileError, type FileProblem } from "./types";
export type { FoundPeople } from "./findPeople";
export { cleanName } from "./findPeople";
