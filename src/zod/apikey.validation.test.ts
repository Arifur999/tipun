import { describe, expect, it } from "vitest";
import { createKeySchema, readIps, webhookSchema } from "./apikey.validation";

describe("readIps", () => {
  it("takes one or more, however they are separated, and each once", () => {
    expect(readIps(" 203.0.113.10 ")).toEqual(["203.0.113.10"]);
    expect(readIps("203.0.113.10, 203.0.113.11\n203.0.113.10;2001:db8::1")).toEqual(["203.0.113.10", "203.0.113.11", "2001:db8::1"]);
    expect(readIps("২০৩.০.১১৩.১০")).toEqual(["203.0.113.10"]);
  });

  it("refuses none, a wrong one and too many", () => {
    for (const text of ["", "  ", "shop.example.com", "203.0.113", "203.0.113.10 and 203.0.113.11", "203.0.113.0/24"]) expect(readIps(text), text).toBeNull();
    expect(readIps(Array.from({ length: 11 }, (_, n) => `203.0.113.${n}`).join(" "))).toBeNull();
  });
});

describe("createKeySchema", () => {
  const live = { kind: "LIVE" as const, name: "Shop", allowedIps: "203.0.113.10", dailyLimit: "৩০০", password: "x" };
  const wrongFields = (form: unknown) => createKeySchema.safeParse(form).error?.issues.map((issue) => issue.path.join("."));

  it("reads what was typed", () => {
    expect(createKeySchema.parse(live)).toEqual({ ...live, allowedIps: ["203.0.113.10"], dailyLimit: 300 });
    expect(createKeySchema.parse({ kind: "TEST", name: " Try " })).toEqual({ kind: "TEST", name: "Try" });
  });

  it("names every field that is not right", () => {
    expect(wrongFields({ kind: "LIVE", name: " ", allowedIps: "", dailyLimit: "49", password: "" })).toEqual(["name", "allowedIps", "dailyLimit", "password"]);
    expect(wrongFields({ ...live, dailyLimit: "100001" })).toEqual(["dailyLimit"]);
  });
});

it("a webhook needs a whole address", () => {
  expect(webhookSchema.safeParse({ url: " https://shop.example.com/hooks ", password: "x" }).data).toEqual({
    url: "https://shop.example.com/hooks",
    password: "x",
  });
  expect(webhookSchema.safeParse({ url: "shop.example.com", password: "x" }).success).toBe(false);
});
