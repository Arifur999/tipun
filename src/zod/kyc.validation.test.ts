import { describe, expect, it } from "vitest";
import { identitySchema, kycFileSchema, MAX_FILE, papersSchema } from "./kyc.validation";

describe("identitySchema", () => {
  it("reads an NID number the way people write it", () => {
    expect(identitySchema.parse({ ownerName: " Nusrat Jahan ", nid: "১৯৯০ 1234-567890123" })).toEqual({ ownerName: "Nusrat Jahan", nid: "19901234567890123" });
    for (const nid of ["1234567890", "1234567890123"]) expect(identitySchema.safeParse({ ownerName: "Nusrat", nid }).success).toBe(true);
    for (const nid of ["", "123456789", "12345678901", "1234abc890"]) expect(identitySchema.safeParse({ ownerName: "Nusrat", nid }).success).toBe(false);
  });
});

describe("papersSchema", () => {
  it("takes a sender name phones can show, or none", () => {
    for (const senderName of ["", "NUSRAT", "Rahman 24", "ABCDEFGHIJK"])
      expect(papersSchema.safeParse({ businessName: "Shop", senderName }).success).toBe(true);
    for (const senderName of ["AB", "নুসরাত", "01712345678", "ABCDEFGHIJKL", "A-SHOP"])
      expect(papersSchema.safeParse({ businessName: "Shop", senderName }).success).toBe(false);
  });
});

describe("kycFileSchema", () => {
  const fits = (file: unknown) => kycFileSchema.safeParse({ step: "IDENTITY", kind: "SELFIE", file }).success;
  it("takes a photo or PDF of a fitting size", () => {
    expect(fits(new File(["x"], "a.jpg", { type: "image/jpeg" }))).toBe(true);
    expect(fits(new File(["x"], "a.html", { type: "text/html" }))).toBe(false);
    expect(fits(new File([], "a.jpg", { type: "image/jpeg" }))).toBe(false);
    expect(fits(new File([new Uint8Array(MAX_FILE + 1)], "a.pdf", { type: "application/pdf" }))).toBe(false);
    expect(fits("a.jpg")).toBe(false);
  });
});
