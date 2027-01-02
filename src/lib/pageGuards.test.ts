import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const root = "src/app/[lang]";
const filesOf = (panel: "dashboard" | "admin", name: string) =>
  readdirSync(`${root}/${panel}`, { recursive: true, encoding: "utf8" })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => file === name || file.endsWith(`/${name}`))
    .map((file) => `${panel}/${file}`);
const read = (file: string) => readFileSync(`${root}/${file}`, "utf8");

/** The first thing the page itself does */
const firstLine = (file: string) => /export default async function [^\n]*\{\n\s*([^\n]+)/.exec(read(file))?.[1];

describe("every page of a panel", () => {
  it("asks first who is there", () => {
    const pages = filesOf("dashboard", "page.tsx");
    expect(pages.length).toBeGreaterThan(20);
    for (const page of pages) expect([page, firstLine(page)]).toEqual([page, expect.stringMatching(/await (Promise\.all\(\[params, )?require(Me|Owner)\(\)/)]);
  });

  it("is for a Super Admin only under /admin", () => {
    const pages = filesOf("admin", "page.tsx");
    expect(pages.length).toBeGreaterThan(15);
    for (const page of pages) {
      const guard = page === "admin/security/page.tsx" ? "requireAdminLogin" : "requireAdmin";
      expect([page, firstLine(page)]).toEqual([page, expect.stringMatching(new RegExp(`^(const me = )?await ${guard}\\(\\);$`))]);
    }
  });

  it("gives files only to our own pages", () => {
    const routes = [...filesOf("dashboard", "route.ts"), ...filesOf("admin", "route.ts")];
    expect(routes.length).toBeGreaterThan(2);
    for (const route of routes) expect([route, read(route)]).toEqual([route, expect.stringMatching(/askedHere\(request\)|answerSound\(request/)]);
  });
});
