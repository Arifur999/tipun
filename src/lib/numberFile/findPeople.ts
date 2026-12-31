import { toEnglishDigits } from "@/lib/format";
import { MAX_NAME, MAX_PEOPLE } from "@/zod/contacts.validation";
import { NumberFileError, type Row } from "./types";

export interface FoundPeople {
  people: { name: string; phone: string }[];
  /** Lines with something in them, without the column names */
  rows: number;
  repeated: number;
  /** The lines without a Bangladeshi mobile number */
  wrongLines: number[];
}

/**
 * Reads a number the way people and spreadsheets write it, as 01712345678. Excel drops the first 0, so 1712345678 is fine too.
 * 8.80171E+12 is not: a CSV with that has lost its last digits, and the message would go to a stranger.
 */
export function readPhone(cell: string) {
  const digits = toEnglishDigits(cell)
    .replace(/\.0+$/, "")
    .replace(/[\s().\-\u2010-\u2015\u200b-\u200f\u202a-\u202e\u2060-\u2069]/g, "");
  const match = /^(?:(?:\+|00)?880|0)?(1[3-9]\d{8})$/.exec(digits);
  return match ? `0${match[1]}` : null;
}

/** A name fit to stand in an SMS. */
export const cleanName = (text: string, max = MAX_NAME) =>
  text
    .replace(/[\p{Cc}<>]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max)
    .replace(/[\uD800-\uDBFF]$/, "");

const hasLetters = (cell: string | undefined) => /\p{L}/u.test(cell ?? "");

/** The column with the most mobile numbers in it. */
function phoneColumnOf(rows: Row[]) {
  const counts: number[] = [];
  for (const { cells } of rows) cells.forEach((cell, column) => (counts[column] = (counts[column] ?? 0) + (readPhone(cell) ? 1 : 0)));
  const most = Math.max(0, ...counts.map((count) => count || 0));
  if (most === 0) throw new NumberFileError("NO_NUMBERS");
  return counts.indexOf(most);
}

/** The column called "name", or else the first one that is mostly words. */
function nameColumnOf(rows: Row[], phoneColumn: number) {
  const titled = rows[0]?.cells.findIndex((cell, column) => column !== phoneColumn && /name|নাম/i.test(cell)) ?? -1;
  if (titled >= 0) return titled;
  const width = Math.max(...rows.map(({ cells }) => cells.length));
  return Array.from({ length: width }, (_, column) => column).findIndex(
    (column) => column !== phoneColumn && rows.filter(({ cells }) => hasLetters(cells[column])).length > rows.length / 2,
  );
}

/** Finds the names and numbers in a file, whatever order its columns are in. Every number is kept once. */
export function findPeople(all: Row[]): FoundPeople {
  const filled = all.filter(({ cells }) => cells.some((cell) => cell !== ""));
  const phoneColumn = phoneColumnOf(filled);
  const nameColumn = nameColumnOf(filled, phoneColumn);
  // Without a single digit where the number should be, the first line holds the names of the columns
  const rows = /\d/.test(toEnglishDigits(filled[0]?.cells[phoneColumn] ?? "")) ? filled : filled.slice(1);

  const names = new Map<string, string>();
  const wrongLines: number[] = [];
  let repeated = 0;
  for (const { line, cells } of rows) {
    const phone = readPhone(cells[phoneColumn] ?? "");
    if (!phone) wrongLines.push(line);
    else {
      if (names.has(phone)) repeated++;
      names.set(phone, names.get(phone) || cleanName(cells[nameColumn] ?? ""));
    }
  }
  if (names.size > MAX_PEOPLE) throw new NumberFileError("TOO_MANY");
  return { people: Array.from(names, ([phone, name]) => ({ name, phone })), rows: rows.length, repeated, wrongLines };
}
