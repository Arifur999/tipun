import { NextResponse, type NextRequest } from "next/server";
import { isSessionCookie } from "@/lib/apiCookies";
import { DEFAULT_LANG, localHref, splitPath } from "@/lib/i18n";

/**
 * Pages live in app/[lang]. Bangla has no prefix in the address, so /pricing is served from /bn/pricing,
 * and /bn/pricing sends the visitor back to /pricing to keep one address per page.
 * Someone without a login cookie goes from a panel to the login page. Whether the cookie is real, the API decides on every page.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const { lang, path } = splitPath(pathname);
  const url = request.nextUrl.clone();

  const isPanel = /^\/(dashboard|admin)(\/|$)/.test(path);
  if (isPanel && !request.cookies.getAll().some((cookie) => isSessionCookie(cookie.name))) {
    url.pathname = localHref(lang, "/login");
    url.search = "";
    return NextResponse.redirect(url, 307);
  }

  if (lang !== DEFAULT_LANG) return NextResponse.next();

  if (path !== pathname) {
    // Two of them in front would be the address of another site
    url.pathname = path.replace(/^[/\\]+/, "/");
    return NextResponse.redirect(url, 308);
  }
  url.pathname = path === "/" ? `/${DEFAULT_LANG}` : `/${DEFAULT_LANG}${path}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Everything except the files we really have, so no made-up address can go around this function
  matcher: ["/((?!_next/|images/|number-list-sample\\.csv$|icon\\.svg$|robots\\.txt$|sitemap\\.xml$).*)"],
};
