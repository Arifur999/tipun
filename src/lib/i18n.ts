export const LANGS = ["bn", "en"] as const;

export type Lang = (typeof LANGS)[number];

/** Bangla lives at the plain address, English under /en. */
export const DEFAULT_LANG: Lang = "bn";

export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value);

/** The address of a page in one language: /pricing in Bangla, /en/pricing in English. */
export function localHref(lang: Lang, path: string) {
  if (lang === DEFAULT_LANG) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** Splits an address into its language and the page path, so /en/pricing and /pricing both give /pricing. */
export function splitPath(pathname: string): { lang: Lang; path: string } {
  const [, first = "", ...rest] = pathname.split("/");
  if (!isLang(first)) return { lang: DEFAULT_LANG, path: pathname || "/" };
  return { lang: first, path: `/${rest.join("/")}` };
}

/** One text in both languages. English has to have every key Bangla has. */
export const defineCopy = <T>(copy: { bn: T; en: NoInfer<T> }) => copy;
