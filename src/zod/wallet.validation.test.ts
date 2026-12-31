import { describe, expect, it } from "vitest";
import { readAmount } from "./wallet.validation";

describe("readAmount", () => {
  it("reads both kinds of digits, with or without commas", () => {
    for (const text of ["1000", "1,000", " ১০০০ ", "১,০০০", "৳1000"]) expect(readAmount(text)).toBe(1000);
  });

  it("does not guess at anything else", () => {
    for (const text of ["", "-5", "10.5", "1e3", "abc", "0x10", "99999999"]) expect(readAmount(text)).toBeNull();
  });
});
