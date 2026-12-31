import { describe, expect, it } from "vitest";
import { qrCode } from "./qrCode";

describe("qrCode", () => {
  it("draws every black square and leaves a white edge of four", () => {
    const { size, path } = qrCode("otpauth://totp/Tipun:01712345678?secret=JBSWY3DPEHPK3PXP&issuer=Tipun");
    const squares = [...path.matchAll(/M(\d+) (\d+)h1v1h-1z/g)].map(([, x, y]) => [Number(x), Number(y)]);
    const all = squares.flat();
    expect(Math.min(...all)).toBe(4);
    expect(Math.max(...all)).toBe(size - 5);
    // The top left corner every code has
    expect(squares.filter(([x = 0, y]) => y === 4 && x < 12)).toHaveLength(7);
  });
});
