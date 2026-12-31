import { describe, expect, it } from "vitest";
import { formatNumber, formatRate, formatTaka } from "./format";

describe("format", () => {
  it("writes numbers in the digits of the page", () => {
    expect(formatNumber("bn", 10_000)).toBe("১০,০০০");
    expect(formatNumber("en", 10_000)).toBe("10,000");
  });

  it("always shows both paisa digits in a rate", () => {
    expect(formatRate("bn", 0.4)).toBe("৳০.৪০");
    expect(formatRate("en", 0.6)).toBe("৳0.60");
  });

  it("rounds a monthly total to whole taka", () => {
    expect(formatTaka("bn", 5_199.6)).toBe("৳৫,২০০");
    expect(formatTaka("en", 1_000)).toBe("৳1,000");
  });
});
