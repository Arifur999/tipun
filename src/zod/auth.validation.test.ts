import { describe, expect, it } from "vitest";
import { signupSchema } from "./auth.validation";

const form = {
  kind: "OWN_BUSINESS",
  businessName: "নুসরাত ফ্যাশন",
  phone: "01712-345678",
  email: "nusrat@shop.com",
  password: "rickshaw-mango-7-river",
  acceptedTerms: true,
  language: "bn",
};

const wrongFields = (change: object) => {
  const parsed = signupSchema.safeParse({ ...form, ...change });
  return parsed.success ? [] : parsed.error.issues.map((issue) => issue.path.join("."));
};

describe("signupSchema", () => {
  it.each(["01712345678", "+880 1712 345678", "০১৭১২৩৪৫৬৭৮"])("takes the number %s", (phone) => {
    expect(wrongFields({ phone })).toEqual([]);
  });

  it("needs no email from someone who came through Google, but never takes an empty box", () => {
    expect(wrongFields({ email: undefined })).toEqual([]);
    expect(wrongFields({ email: "" })).toEqual(["email"]);
  });

  it.each([
    ["phone", { phone: "0171234567" }],
    ["email", { email: "nusrat@" }],
    ["password", { password: "elevenchars" }],
    ["businessName", { businessName: " " }],
    ["acceptedTerms", { acceptedTerms: false }],
    ["kind", { kind: "ADMIN" }],
  ])("points at %s when it is wrong", (field, change) => {
    expect(wrongFields(change)).toContain(field);
  });
});
