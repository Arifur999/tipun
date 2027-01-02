import { describe, expect, it } from "vitest";
import {
  acceptSchema,
  approvePapersSchema,
  balanceSchema,
  ownPricesSchema,
  paperSchema,
  pricesSchema,
  reasonSchema,
  sendBackPapersSchema,
} from "./admin.validation";

const id = "0190a5a0-0000-7000-8000-000000000000";
const password = "rickshaw-mango-7-river";
/** The fields that get a message, each one once */
const wrong = (result: { error?: { issues: { path: PropertyKey[] }[] } }) => [...new Set(result.error?.issues.map(({ path }) => path.join(".")))];

describe("admin forms", () => {
  it("reads amounts the way people type them", () => {
    const form = { id, form: id, way: "ADD", reason: "SMS failed twice", password };
    expect(balanceSchema.parse({ ...form, amount: "৳১,৫০০.৫০" }).amount).toBe("1500.50");
    for (const amount of ["", "0", "0.00", "-5", "5.555", "1e3", "ten"]) expect(wrong(balanceSchema.safeParse({ ...form, amount }))).toEqual(["amount"]);
  });

  it("goes back to the usual price when the box is empty", () => {
    const form = { id, SMS: "০.৩৫", BRAND_SMS: " ", CALL_MINUTE: "", monthFee: "১০০০", password };
    expect(ownPricesSchema.parse(form)).toMatchObject({ SMS: "0.35", BRAND_SMS: null, CALL_MINUTE: null, monthFee: "1000" });
    expect(ownPricesSchema.parse({ ...form, monthFee: "" }).monthFee).toBeNull();
    expect(wrong(ownPricesSchema.safeParse({ ...form, CALL_MINUTE: "0.555" }))).toEqual(["CALL_MINUTE"]);
  });

  it("never sells below what it costs, and takes four digits for the supplier only", () => {
    const others = { BRAND_SMS: { buy: "0.55", sell: "0.65" }, CALL_MINUTE: { buy: "0.46", sell: "0.60" }, password };
    expect(pricesSchema.parse({ SMS: { buy: "0.2875", sell: "0.40" }, ...others }).SMS).toEqual({ buy: "0.2875", sell: "0.40" });
    expect(wrong(pricesSchema.safeParse({ SMS: { buy: "0.41", sell: "0.40" }, ...others }))).toEqual(["SMS.sell"]);
    expect(wrong(pricesSchema.safeParse({ SMS: { buy: "0.2875", sell: "0.4005" }, ...others }))).toEqual(["SMS.sell"]);
  });

  it("wants the amount and the number of a bank transfer", () => {
    expect(acceptSchema.parse({ id, bank: { amount: "5,000", reference: " FT24-597/210 " }, password }).bank).toEqual({
      amount: "5000",
      reference: "FT24-597/210",
    });
    expect(wrong(acceptSchema.safeParse({ id, bank: { amount: "", reference: "FT<1>" }, password }))).toEqual(["bank.amount", "bank.reference"]);
    expect(wrong(acceptSchema.safeParse({ id, bank: { amount: "500", reference: "- - -" }, password }))).toEqual(["bank.reference"]);
  });

  it("wants a reason in words, on one line", () => {
    expect(reasonSchema.parse({ id, reason: " সেলফিটা ঝাপসা। " }).reason).toBe("সেলফিটা ঝাপসা।");
    for (const reason of ["", "  a ", "x".repeat(201), "two\nlines"]) expect(wrong(reasonSchema.safeParse({ id, reason }))).toEqual(["reason"]);
  });

  it("approves papers only with a password, and sends them back only with a reason", () => {
    const seen = { id, submittedAt: "2026-12-31T10:00:00.000Z" };
    expect(approvePapersSchema.safeParse({ ...seen, password }).success).toBe(true);
    expect(wrong(approvePapersSchema.safeParse({ ...seen, password: "" }))).toEqual(["password"]);
    expect(wrong(sendBackPapersSchema.safeParse({ ...seen, reason: null }))).toEqual(["reason"]);
  });

  it("knows only the papers a customer can hand in", () => {
    expect(paperSchema.safeParse({ id, kind: "SELFIE" }).success).toBe(true);
    for (const kind of ["selfie", "../auth/me", ""]) expect(paperSchema.safeParse({ id, kind }).success).toBe(false);
  });
});
