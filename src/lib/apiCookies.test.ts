import { describe, expect, it, vi } from "vitest";
import { cookiesForApi, isSessionCookie, lastAddress, loginCookies, readSetCookie } from "./apiCookies";

describe("cookiesForApi", () => {
  it("passes on only the API's own cookies", () => {
    expect(cookiesForApi("theme=dark; tipun.session_token=a.b%3D; __Host-tipun.two_factor=c; nottipun.x=1")).toBe(
      "tipun.session_token=a.b%3D; __Host-tipun.two_factor=c",
    );
    expect(cookiesForApi("tipun.session_data.0=c=d;\ttipun.trust_device=e ;")).toBe("tipun.session_data.0=c=d; tipun.trust_device=e");
    expect(cookiesForApi(null)).toBe("");
  });

  it("does not make a cookie of another subdomain into the API's own", () => {
    for (const sign of ["\u00a0", "\u2000", "\ufeff", "\v", "\f", "\u0085", "x"]) {
      expect(cookiesForApi(`${sign}__Host-tipun.session_token=planted; __Host-tipun.session_token=real`)).toBe("__Host-tipun.session_token=real");
      if (sign !== "x") expect(cookiesForApi(`__Host-tipun.session_token${sign}=planted`)).toBe("");
    }
  });
});

describe("readSetCookie", () => {
  it("keeps the value and how long it lasts", () => {
    const cookie = readSetCookie("__Host-tipun.session_token=abc.d%2Be%3D; Max-Age=604800; Path=/; HttpOnly; Secure; SameSite=Lax");
    expect(cookie).toMatchObject({ name: "__Host-tipun.session_token", value: "abc.d+e=", maxAge: 604800, secure: true });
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

describe("loginCookies", () => {
  it("ends the login and forgets who came back from Google, but not that this is a known device", () => {
    const names = ["tipun.session_token", "tipun.google_person", "tipun.trust_device", "theme"];
    const ended = loginCookies(names.map((name) => ({ name })));
    expect(ended.map(({ name }) => name)).toEqual(["tipun.session_token", "tipun.google_person"]);
    for (const cookie of ended) expect(cookie).toMatchObject({ value: "", maxAge: 0, path: "/" });
  });

  it("asks for https on a live site, or a browser would not take a __Host- cookie away", () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(loginCookies([{ name: "__Host-tipun.session_token" }])).toMatchObject([{ secure: true, maxAge: 0 }]);
    vi.unstubAllEnvs();
  });
});

describe("isSessionCookie", () => {
  it("knows the login cookie, with and without https", () => {
    expect(["tipun.session_token", "__Host-tipun.session_token"].every(isSessionCookie)).toBe(true);
    expect(["tipun.two_factor", "x-tipun.session_token"].some(isSessionCookie)).toBe(false);
  });
});

describe("lastAddress", () => {
  it("ignores what a visitor puts in front", () => {
    expect(lastAddress("1.2.3.4, 203.0.113.9")).toBe("203.0.113.9");
    expect(lastAddress(null)).toBe("");
  });
});
