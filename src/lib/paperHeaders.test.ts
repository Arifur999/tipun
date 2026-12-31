import { describe, expect, it } from "vitest";
import { paperHeaders } from "./paperHeaders";

describe("paperHeaders", () => {
  it("shows photos and PDFs, and keeps no copy", () => {
    expect(paperHeaders("image/jpeg", "NID_FRONT")).toMatchObject({
      "Content-Type": "image/jpeg",
      "Content-Disposition": 'inline; filename="nid-front.jpg"',
      "Cache-Control": "no-store",
    });
    expect(paperHeaders("application/pdf", "TIN")["Content-Disposition"]).toBe('inline; filename="tin.pdf"');
  });

  it("never lets the browser open anything else as a page", () => {
    for (const type of ["text/html", "image/svg+xml", "application/octet-stream", "constructor"])
      expect(paperHeaders(type, "TIN")).toMatchObject({ "Content-Type": "application/octet-stream", "Content-Disposition": "attachment" });
  });
});
