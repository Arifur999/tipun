import { describe, expect, it } from "vitest";
import { formatDate, formatDateTime, formatMoney, formatNumber, formatRate, formatTaka } from "./format";

describe("format", () => {
  it("writes numbers in the digits of the page", () => {
    expect(formatNumber("bn", 10_000)).toBe("১০,০০০");
    expect(formatNumber("en", 10_000)).toBe("10,000");
  });

  it("always shows both paisa digits in a rate", () => {
    expect(formatRate("bn", 0.4)).toBe("৳০.৪০");
    expect(formatRate("en", 0.6)).toBe("৳0.60");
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

  it("rounds a monthly total to whole taka", () => {
    expect(formatTaka("bn", 5_199.6)).toBe("৳৫,২০০");
    expect(formatTaka("en", 1_000)).toBe("৳1,000");
  });
});
