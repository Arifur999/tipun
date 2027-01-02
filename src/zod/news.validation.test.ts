import { randomUUID } from "node:crypto";
import { describe, expect, it } from "vitest";
import { newsSchema } from "./news.validation";

const words = { title: "New prices", text: "SMS cost less.\r\nSee your panel." };
const empty = { title: " ", text: "" };
const form = (more: object = {}) => ({ id: randomUUID(), bn: words, en: empty, endsAt: "", byMail: false, password: "a-good-password-7", ...more });
const fields = (more: object) => newsSchema.safeParse(form(more)).error?.issues.map(({ path }) => path.join("."));

describe("newsSchema", () => {
  it("takes Bangla alone, and keeps line breaks", () => {
    expect(newsSchema.parse(form())).toMatchObject({ bn: { text: "SMS cost less.\nSee your panel." }, en: null, endsAt: null });
  });

  it("reads the last moment as Bangladesh time", () => {
    expect(newsSchema.parse(form({ endsAt: "2027-02-01T18:00" })).endsAt).toBe("2027-02-01T12:00:00.000Z");
  });

  it("marks the box that is missing", () => {
    expect(fields({ bn: { ...words, title: "" } })).toEqual(["bn.title"]);
    expect(fields({ en: { title: "New prices", text: "" } })).toEqual(["en.text"]);
    expect(fields({ en: { title: "", text: "SMS cost less." } })).toEqual(["en.title"]);
  });

  it("marks a text with a tab from a spreadsheet, like the API does", () => {
    expect(fields({ bn: { ...words, text: "SMS\tcost less." } })).toEqual(["bn.text"]);
  });
});
