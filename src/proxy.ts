import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LANG, splitPath } from "@/lib/i18n";

/**
 * Pages live in app/[lang]. Bangla has no prefix in the address, so /pricing is served from /bn/pricing,
 * and /bn/pricing sends the visitor back to /pricing to keep one address per page.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { lang, path } = splitPath(pathname);
  if (lang !== DEFAULT_LANG) return NextResponse.next();

  const url = request.nextUrl.clone();
  if (path !== pathname) {
    url.pathname = path;
    return NextResponse.redirect(url, 308);
  }
  url.pathname = path === "/" ? `/${DEFAULT_LANG}` : `/${DEFAULT_LANG}${path}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Everything except the files we really have, so no made-up address can go around this function
  matcher: ["/((?!_next/|images/|icon\\.svg$|robots\\.txt$|sitemap\\.xml$).*)"],
};
