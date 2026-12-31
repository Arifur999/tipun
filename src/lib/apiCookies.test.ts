import { describe, expect, it, vi } from "vitest";
import { cookiesForApi, isSessionCookie, lastAddress, readSetCookie } from "./apiCookies";

describe("cookiesForApi", () => {
  it("passes on only the API's own cookies", () => {
    expect(cookiesForApi("theme=dark; tipun.session_token=a.b%3D; __Secure-tipun.two_factor=c; nottipun.x=1")).toBe(
      "tipun.session_token=a.b%3D; __Secure-tipun.two_factor=c",
    );
    expect(cookiesForApi(null)).toBe("");
  });
});

describe("readSetCookie", () => {
  it("keeps the value and how long it lasts", () => {
    const cookie = readSetCookie("__Secure-tipun.session_token=abc.d%2Be%3D; Max-Age=604800; Path=/; HttpOnly; Secure; SameSite=Lax");
    expect(cookie).toMatchObject({ name: "__Secure-tipun.session_token", value: "abc.d+e=", maxAge: 604800, secure: true });
  });

  it("removes a cookie the API removes", () => {
    expect(readSetCookie("tipun.session_token=; Max-Age=0; Path=/")).toMatchObject({ value: "", maxAge: 0 });
  });

  it("takes no cookie that is not the API's own", () => {
    expect(readSetCookie("theme=dark; Path=/")).toBeNull();
    expect(readSetCookie("broken")).toBeNull();
  });

  it("asks for https on a live site, also when the line forgot to", () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(readSetCookie("tipun.x=1")).toMatchObject({ secure: true });
    vi.unstubAllEnvs();
  });

  it("hides the cookie from scripts even when the line forgot to", () => {
    expect(readSetCookie("tipun.x=1; SameSite=None")).toMatchObject({ httpOnly: true, sameSite: "lax", secure: false, maxAge: undefined });
  });
});

describe("isSessionCookie", () => {
  it("knows the login cookie, with and without https", () => {
    expect(["tipun.session_token", "__Secure-tipun.session_token"].every(isSessionCookie)).toBe(true);
    expect(["tipun.two_factor", "x-tipun.session_token"].some(isSessionCookie)).toBe(false);
  });
});

describe("lastAddress", () => {
  it("ignores what a visitor puts in front", () => {
    expect(lastAddress("1.2.3.4, 203.0.113.9")).toBe("203.0.113.9");
    expect(lastAddress(null)).toBe("");
  });
});
