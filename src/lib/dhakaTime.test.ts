import { describe, expect, it } from "vitest";
import { readTimeField, startOf, startTimes, timeFieldOf } from "./dhakaTime";

describe("startTimes", () => {
  it("offers noon in Bangladesh only before noon", () => {
    // 1 AM on 1 January in Bangladesh, still 31 December in London
    expect(startTimes(Date.parse("2026-12-31T19:00:00Z"))).toEqual({
      hasNoon: true,
      from: "2027-01-01T01:00",
      to: "2027-03-01T01:00",
    });
    expect(startTimes(Date.parse("2026-12-31T06:00:00Z")).hasNoon).toBe(false);
  });
});

describe("startOf", () => {
  it("is the day of whoever presses the button, in Bangladesh", () => {
    const now = Date.parse("2026-12-31T19:00:00Z");
    expect(startOf("noon", now)).toBe("2027-01-01T06:00:00.000Z");
    expect(startOf("tomorrow", now)).toBe("2027-01-02T04:00:00.000Z");
    expect(startOf("tomorrow", now + 86_400_000)).toBe("2027-01-03T04:00:00.000Z");
  });
});

describe("the date field", () => {
  it("is Bangladesh time in both directions", () => {
    expect(readTimeField("2027-01-01T10:30")).toBe("2027-01-01T04:30:00.000Z");
    expect(timeFieldOf("2027-01-01T04:30:00.000Z")).toBe("2027-01-01T10:30");
    expect(readTimeField("")).toBeNull();
  });
});
