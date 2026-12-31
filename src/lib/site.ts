import type { Metadata } from "next";
import { localHref, type Lang } from "@/lib/i18n";

/** The public address of the site. Vercel sets VERCEL_PROJECT_PRODUCTION_URL on every deploy. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

/** Tells search engines that a page exists in both languages. */
export const pageAddresses = (lang: Lang, path: string) => ({
  canonical: localHref(lang, path),
  languages: { bn: localHref("bn", path), en: localHref("en", path), "x-default": localHref("bn", path) },
});

/** Title and text of a page, the same for search engines and for a link shared on Facebook or WhatsApp. */
export const pageMeta = (lang: Lang, path: string, title: string, description: string): Metadata => ({
  title,
  description,
  alternates: pageAddresses(lang, path),
  openGraph: { type: "website", siteName: "Tipun", title, description, url: localHref(lang, path) },
});
