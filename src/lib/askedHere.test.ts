import { describe, expect, it } from "vitest";
import { askedHere } from "./askedHere";

const from = (site?: string) => askedHere(new Request("http://tipun.test/x", { headers: site ? { "Sec-Fetch-Site": site } : {} }));

describe("askedHere", () => {
  it("is true only for our own pages and for someone who opens the address", () => {
    expect([from("same-origin"), from("none"), from()]).toEqual([true, true, true]);
    expect([from("cross-site"), from("same-site")]).toEqual([false, false]);
  });
});
