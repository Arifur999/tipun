import { describe, expect, it } from "vitest";
import { isLang, localHref, splitPath } from "./i18n";

describe("localHref", () => {
  it("keeps Bangla at the plain address", () => {
    expect(localHref("bn", "/")).toBe("/");
    expect(localHref("bn", "/pricing")).toBe("/pricing");
  });

  it("puts English under /en", () => {
    expect(localHref("en", "/")).toBe("/en");
    expect(localHref("en", "/pricing")).toBe("/en/pricing");
  });
});

describe("splitPath", () => {
  it("reads the language and the page", () => {
    expect(splitPath("/")).toEqual({ lang: "bn", path: "/" });
    expect(splitPath("/bn")).toEqual({ lang: "bn", path: "/" });
    expect(splitPath("/en")).toEqual({ lang: "en", path: "/" });
    expect(splitPath("/en/docs")).toEqual({ lang: "en", path: "/docs" });
    expect(splitPath("/docs")).toEqual({ lang: "bn", path: "/docs" });
  });

  it("does not take a longer word for a language", () => {
    expect(splitPath("/english")).toEqual({ lang: "bn", path: "/english" });
  });
});

describe("isLang", () => {
  it("knows only the two languages", () => {
    expect(isLang("bn")).toBe(true);
    expect(isLang("fr")).toBe(false);
  });
});
