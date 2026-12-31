import { MAX_PEOPLE } from "@/zod/contacts.validation";

/** One line of a file, with its number so we can point at it. */
export interface Row {
  line: number;
  cells: string[];
}

/** Why a file could not be used. The page has a sentence for each. */
export type FileProblem = "TOO_BIG" | "TOO_MANY" | "OLD_EXCEL" | "NO_NUMBERS" | "UNREADABLE";

export class NumberFileError extends Error {
  constructor(readonly problem: FileProblem) {
    super(problem);
    this.name = "NumberFileError";
  }
}

/** Nobody keeps names or numbers further to the right than this. */
export const MAX_COLUMNS = 40;

/** Collects the lines with something in them, and stops before a huge file can freeze the page. */
export class RowCollector {
  readonly rows: Row[] = [];

  add(line: number, cells: string[]) {
    if (cells.every((cell) => cell === "")) return;
    // Twice as many leaves room for repeated and wrong numbers
    if (this.rows.length >= MAX_PEOPLE * 2) throw new NumberFileError("TOO_MANY");
    this.rows.push({ line, cells });
  }
}
