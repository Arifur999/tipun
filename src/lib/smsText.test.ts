import { describe, expect, it } from "vitest";
import { fillSample, measureSms } from "./smsText";

describe("measureSms", () => {
  it.each([
    ["", 0, 0],
    ["a".repeat(160), 160, 1],
    ["a".repeat(161), 161, 2],
    ["ক".repeat(70), 70, 1],
    ["ক".repeat(71), 71, 2],
    [`${"a".repeat(159)}€`, 161, 2],
    [`${"a".repeat(70)}’`, 71, 2],
  ])("%s", (text, size, parts) => expect(measureSms(text)).toMatchObject({ size, parts }));
});

it("fills in both kinds of places", () => {
  expect(fillSample("{নাম}, {name}: {লিংক}", "Rahima", "tipun.test/r/1")).toBe("Rahima, Rahima: tipun.test/r/1");
});
