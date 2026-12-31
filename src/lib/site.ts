import type { Metadata } from "next";
import { localHref, type Lang } from "@/lib/i18n";

/** The public address of the site. Vercel sets VERCEL_PROJECT_PRODUCTION_URL on every deploy. */
function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  // Search engines and shared links would point to someone's own computer
  if (process.env.NODE_ENV === "production") throw new Error("NEXT_PUBLIC_SITE_URL is not set, see .env.example");
  return "http://localhost:3000";
}

export const SITE_URL = siteUrl();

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
