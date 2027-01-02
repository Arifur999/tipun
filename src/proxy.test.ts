import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { config, proxy } from "./proxy";

const visit = (path: string, cookie = "") => proxy(new NextRequest(new URL(`http://tipun.test${path}`), { headers: { cookie } }));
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

  it("sends the panel to the login page without a login cookie", () => {
    for (const path of ["/dashboard", "/dashboard/recharge?page=2", "/bn/dashboard", "/admin", "/admin/customers", "/bn/admin"]) {
      const response = visit(path);
      expect([response.status, response.headers.get("location")]).toEqual([307, "http://tipun.test/login"]);
    }
    expect(visit("/en/dashboard/recharge").headers.get("location")).toBe("http://tipun.test/en/login");
    expect(visit("/en/admin/kyc").headers.get("location")).toBe("http://tipun.test/en/login");
    expect(visit("/dashboards").headers.get("location")).toBeNull();
  });

  it("lets the panel through with a login cookie, and with no other", () => {
    expect(visit("/dashboard", "tipun.session_token=x").headers.get("x-middleware-rewrite")).toBe("http://tipun.test/bn/dashboard");
    expect(visit("/dashboard", "__Secure-tipun.session_token=x").headers.get("x-middleware-rewrite")).toBe("http://tipun.test/bn/dashboard");
    expect(visit("/dashboard", "session_token=x; theme=dark").headers.get("location")).toBe("http://tipun.test/login");
  });

  it("never leaves this site", () => {
    for (const path of ["/bn//evil.com", "/bn/%2F%2Fevil.com", "/bn/\\evil.com"]) {
      const target = visit(path).headers.get("location") ?? "http://tipun.test";
      expect(new URL(target).host).toBe("tipun.test");
      // The server sends only what comes after the host
      expect(new URL(target).pathname).not.toMatch(/^[/\\]{2}/);
    }
  });

  it("runs on every address that is not one of our files", () => {
    for (const path of ["/", "/pricing", "/foo.php", "/dashboard/x.png", "/robots.txt/x"]) expect(runsOn(path)).toBe(true);
    for (const path of ["/_next/static/a.js", "/images/box.webp", "/icon.svg", "/robots.txt", "/sitemap.xml"]) expect(runsOn(path)).toBe(false);
  });
});
