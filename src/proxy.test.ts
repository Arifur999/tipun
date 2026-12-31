import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { config, proxy } from "./proxy";

const visit = (path: string) => proxy(new NextRequest(new URL(`http://tipun.test${path}`)));
const rewrittenTo = (path: string) => visit(path).headers.get("x-middleware-rewrite");
const runsOn = (path: string) => new RegExp(`^${config.matcher[0]}$`).test(path);

describe("proxy", () => {
  it("serves Bangla pages at the plain address", () => {
    expect(rewrittenTo("/")).toBe("http://tipun.test/bn");
    expect(rewrittenTo("/pricing?from=mail")).toBe("http://tipun.test/bn/pricing?from=mail");
  });

  it("sends /bn addresses to the plain one and keeps the query", () => {
    const response = visit("/bn/pricing?x=1");
    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe("http://tipun.test/pricing?x=1");
  });

  it("leaves English pages alone", () => {
    expect(rewrittenTo("/en/pricing")).toBeNull();
    expect(visit("/en").status).toBe(200);
  });

  it("never leaves this site", () => {
    for (const path of ["/bn//evil.com", "/bn/%2F%2Fevil.com", "/bn/\\evil.com"]) {
      const target = visit(path).headers.get("location") ?? "http://tipun.test";
      expect(new URL(target).host).toBe("tipun.test");
    }
  });

  it("runs on every address that is not one of our files", () => {
    for (const path of ["/", "/pricing", "/foo.php", "/dashboard/x.png", "/robots.txt/x"]) expect(runsOn(path)).toBe(true);
    for (const path of ["/_next/static/a.js", "/images/box.webp", "/icon.svg", "/robots.txt", "/sitemap.xml"]) expect(runsOn(path)).toBe(false);
  });
});
