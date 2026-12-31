import { describe, expect, it } from "vitest";
import {
  formatDate,
  formatDateTime,
  formatFineRate,
  formatMoney,
  formatMonth,
  formatNumber,
  formatRate,
  formatShortTaka,
  formatTaka,
  formatTime,
  formatWeekday,
} from "./format";

describe("format", () => {
  it("writes numbers in the digits of the page", () => {
    expect(formatNumber("bn", 10_000)).toBe("১০,০০০");
    expect(formatNumber("en", 10_000)).toBe("10,000");
  });

  it("always shows both paisa digits in a rate", () => {
    expect(formatRate("bn", 0.4)).toBe("৳০.৪০");
    expect(formatRate("en", 0.6)).toBe("৳0.60");
  });

  it("shows all four digits of a supplier price", () => {
    expect(formatFineRate("en", 0.2875)).toBe("৳0.2875");
    expect(formatFineRate("en", 0.4)).toBe("৳0.40");
    expect(formatFineRate("en", 0.42 - 0.2875)).toBe("৳0.1325");
  });

  it("shortens large amounts above a bar", () => {
    expect(formatShortTaka("en", 9_999)).toBe("৳9,999");
    expect(formatShortTaka("en", 12_340)).toBe("৳12.3K");
  });

  it("names the day of a date in Bangladesh", () => {
    expect(formatWeekday("en", "2026-12-31")).toBe("Thu");
  });

  it("shows paisa only when there are any", () => {
    expect(formatMoney("en", "1500.00")).toBe("৳1,500");
    expect(formatMoney("bn", "0.30")).toBe("৳০.৩০");
    expect(formatMoney("en", "-12.50")).toBe("−৳12.50");
  });

  it("uses the day in Bangladesh", () => {
    expect(formatDate("en", "2026-12-30T19:00:00.000Z")).toBe("31 December 2026");
    expect(formatDate("bn", "2026-12-30T19:00:00.000Z")).toContain("৩১");
    expect(formatDateTime("en", "2026-12-30T19:05:00.000Z")).toMatch(/^31 December 2026, 1:05.AM$/);
  });

  it("names the part of the day in Bangla", () => {
    const at = (hour: number) => new Date(Date.UTC(2026, 11, 31, hour - 6, 5)).toISOString();
    expect([0, 5, 9, 12, 16, 18, 21].map((hour) => formatTime("bn", at(hour)))).toEqual([
      "রাত ১২:০৫",
      "ভোর ৫:০৫",
      "সকাল ৯:০৫",
      "দুপুর ১২:০৫",
      "বিকেল ৪:০৫",
      "সন্ধ্যা ৬:০৫",
      "রাত ৯:০৫",
    ]);
    expect(formatDateTime("bn", at(21))).toMatch(/^৩১ ডিসেম্বর, ২০২৬, রাত ৯:০৫$|^৩১ ডিসেম্বর ২০২৬, রাত ৯:০৫$/);
  });

  it("names the month in Bangladesh", () => {
    expect(formatMonth("en", "2026-12-31T18:00:00.000Z")).toBe("January 2027");
  });

  it("rounds a monthly total to whole taka", () => {
    expect(formatTaka("bn", 5_199.6)).toBe("৳৫,২০০");
    expect(formatTaka("en", 1_000)).toBe("৳1,000");
  });
});
