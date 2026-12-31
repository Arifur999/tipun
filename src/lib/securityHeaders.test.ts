import { describe, expect, it } from "vitest";
import { securityHeaders } from "./securityHeaders";

const valueOf = (production: boolean, key: string) => securityHeaders(production).find((h) => h.key === key)?.value;

describe("securityHeaders", () => {
  it("keeps other sites from framing the pages", () => {
    expect(valueOf(true, "Content-Security-Policy")).toContain("frame-ancestors 'none'");
    expect(valueOf(true, "X-Frame-Options")).toBe("DENY");
  });

  it("allows eval only while developing", () => {
    expect(valueOf(false, "Content-Security-Policy")).toContain("'unsafe-eval'");
    expect(valueOf(true, "Content-Security-Policy")).not.toContain("'unsafe-eval'");
  });

  it("lets only our own pages ask for the microphone", () => {
    expect(valueOf(true, "Permissions-Policy")).toContain("microphone=(self)");
    expect(valueOf(true, "Permissions-Policy")).toContain("camera=()");
  });

  it("asks browsers to stay on https only in production", () => {
    expect(valueOf(true, "Strict-Transport-Security")).toBeDefined();
    expect(valueOf(false, "Strict-Transport-Security")).toBeUndefined();
  });
});
