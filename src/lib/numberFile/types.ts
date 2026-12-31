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
