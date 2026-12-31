import { describe, expect, it } from "vitest";
import { estimateMonth } from "./estimate";

describe("estimateMonth", () => {
  it("adds SMS and answered calls", () => {
    expect(estimateMonth(10_000, 2_000)).toEqual({ sms: 4_000, calls: 1_200, total: 5_200 });
  });

  it("costs nothing when nothing is sent", () => {
    expect(estimateMonth(0, 0).total).toBe(0);
  });

  it("shows a total that matches its two parts", () => {
    const month = estimateMonth(1_001, 501);
    expect(month.total).toBe(month.sms + month.calls);
  });
});
