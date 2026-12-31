import { describe, expect, it } from "vitest";
import { appCodeSchema, limitSchema, withCodeSchema } from "./security.validation";

const password = "rickshaw-mango-7-river";

describe("limitSchema", () => {
  const read = (dailyLimit: string) => limitSchema.safeParse({ dailyLimit, password }).data?.dailyLimit;

  it("reads an amount as people write it", () => {
    expect(read("৫,০০০")).toBe(5000);
    expect(read(" 500 ")).toBe(500);
  });

  it("takes an empty box as no limit", () => {
    expect(read("")).toBeNull();
    expect(read("  ")).toBeNull();
  });

  it.each(["0", "-5", "12.5", "lots"])("refuses %s", (text) => {
    expect(read(text)).toBeUndefined();
  });
});

describe("codes", () => {
  const read = (code: string) => withCodeSchema.safeParse({ password, code }).data?.code;

  it("come from the app, with or without a space", () => {
    expect(read("123 456")).toBe("123456");
    expect(read("১২৩৪৫৬")).toBe("123456");
  });

  it("can be a backup code, also without its line", () => {
    expect(read(" aBc1e-FGHIJ ")).toBe("aBc1e-FGHIJ");
    expect(read("aBc1eFGHIJ")).toBe("aBc1e-FGHIJ");
  });

  it("are refused when something is missing", () => {
    for (const code of ["", "12345", "aBc1e-FGH"]) expect(read(code)).toBeUndefined();
    expect(appCodeSchema.safeParse({ code: "aBc1e-FGHIJ" }).success).toBe(false);
  });
});
