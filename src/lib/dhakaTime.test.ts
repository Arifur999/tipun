import { describe, expect, it } from "vitest";
import { readTimeField, startTimes, timeFieldOf } from "./dhakaTime";

describe("startTimes", () => {
  it("offers noon in Bangladesh only before noon", () => {
    // 1 AM on 1 January in Bangladesh, still 31 December in London
    expect(startTimes(Date.parse("2026-12-31T19:00:00Z"))).toEqual({
      noon: "2027-01-01T06:00:00.000Z",
      tomorrow: "2027-01-02T04:00:00.000Z",
      from: "2027-01-01T01:00",
      to: "2027-03-01T01:00",
    });
    expect(startTimes(Date.parse("2026-12-31T06:00:00Z")).noon).toBeNull();
  });
});

describe("the date field", () => {
  it("is Bangladesh time in both directions", () => {
    expect(readTimeField("2027-01-01T10:30")).toBe("2027-01-01T04:30:00.000Z");
    expect(timeFieldOf("2027-01-01T04:30:00.000Z")).toBe("2027-01-01T10:30");
    expect(readTimeField("")).toBeNull();
  });
});
