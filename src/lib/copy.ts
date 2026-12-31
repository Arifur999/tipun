import { lang as langParam } from "next/root-params";
import { notFound } from "next/navigation";
import { isLang, type Lang } from "@/lib/i18n";

/** The language of the page being rendered. Server Components only. */
export async function getLang(): Promise<Lang> {
  const value = await langParam();
  if (typeof value !== "string" || !isLang(value)) notFound();
  return value;
}

/** Picks the text of the page's language and hands back the language with it. */
export async function getCopy<T>(copy: Record<Lang, T>) {
  const lang = await getLang();
  return { lang, t: copy[lang] };
}
