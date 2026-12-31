import { toEnglishDigits } from "@/lib/format";
import { MAX_NAME, MAX_PEOPLE } from "@/zod/contacts.validation";
import { MAX_COLUMNS, NumberFileError, type Row } from "./types";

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

/** Some keyboards write ো as two signs, which look the same but are not. */
const titleOf = (cell: string | undefined) => (cell ?? "").normalize("NFC").trim();

/**
 * The column with the mobile numbers. NID and order numbers can look like a mobile number without its first 0,
 * so the name of a column counts most, then how many numbers are written with 0 or 880 in front.
 */
function phoneColumnOf(rows: Row[]) {
  const columns = Array.from({ length: MAX_COLUMNS }, (_, column) => {
    const phones = rows.map(({ cells }) => cells[column] ?? "").filter(readPhone);
    const titled = phones.length > 0 && /mobile|phone|whatsapp|মোবাইল|ফোন/i.test(titleOf(rows[0]?.cells[column]));
    const complete = phones.filter((cell) => !/^\D*1/.test(toEnglishDigits(cell))).length;
    return { column, score: [Number(titled), complete, phones.length] as const };
  });
  const [best] = columns.sort(({ score: a }, { score: b }) => b[0] - a[0] || b[1] - a[1] || b[2] - a[2]);
  if (!best || best.score[2] === 0) throw new NumberFileError("NO_NUMBERS");
  return best.column;
}

/** What the column with the person's own name is called, best match first. "নাম" is a name, "নাম্বার" is a number. */
const NAME_TITLES = [/^(full )?name$|^নাম$/i, /(customer|client|গ্রাহক|কাস্টমার|ক্রেতা).*(name|নাম(?!্))/i, /name|নাম(?!্)/i];
const OTHER_NAMES = /father|mother|husband|user ?name|product|পিতা|বাবা|মাতা|মায়ের|স্বামী|পণ্য/i;

/** The column called "name", or else the first one that is mostly words. */
function nameColumnOf(titles: string[], rows: Row[], phoneColumn: number) {
  for (const wanted of NAME_TITLES) {
    const column = titles.findIndex((title, at) => at !== phoneColumn && wanted.test(title) && !OTHER_NAMES.test(title));
    if (column >= 0) return column;
  }
  return Array.from({ length: MAX_COLUMNS }, (_, column) => column).findIndex(
    (column) => column !== phoneColumn && rows.filter(({ cells }) => hasLetters(cells[column])).length > rows.length / 2,
  );
}

/** Finds the names and numbers in a file, whatever order its columns are in. Every number is kept once. */
export function findPeople(all: Row[]): FoundPeople {
  const phoneColumn = phoneColumnOf(all);
  // Without a single digit where the number should be, the first line holds the names of the columns
  const hasTitles = !/\d/.test(toEnglishDigits(all[0]?.cells[phoneColumn] ?? ""));
  const rows = hasTitles ? all.slice(1) : all;
  const nameColumn = nameColumnOf(hasTitles ? (all[0]?.cells ?? []).map(titleOf) : [], rows, phoneColumn);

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
