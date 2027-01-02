import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { isSessionCookie } from "@/lib/apiCookies";
import { ApiError } from "@/lib/httpClient";
import { getLang } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { authService } from "@/services/auth.services";
import type { Me } from "@/types/auth.types";

const goTo = async (path: string) => redirect(localHref(await getLang(), path));

/** Only for what a public page offers: the way to the panel or the login. Whether the login still works, the panel asks the API. */
export const hasLogin = async () => (await cookies()).getAll().some(({ name }) => isSessionCookie(name));

/** The logged-in person, asked from the API once per page. Everyone else goes to the login page. */
export const requireLogin = cache(async () => {
  try {
    return await authService.me();
  } catch (error) {
    if (error instanceof ApiError && error.code === "NOT_LOGGED_IN") return goTo("/login");
    throw error;
  }
});

/** For every page of a customer. A Super Admin has a panel of their own. */
export async function requireMe() {
  const me = await requireLogin();
  return me.role === "SUPER_ADMIN" ? goTo("/admin") : me;
}

/** Someone who was taken into a team is not the owner of that account. Everyone else is their own. */
export const isOwner = ({ business }: Me) => business?.role !== "STAFF";

/** For the pages that are only the owner's: keys, papers, money that goes back and the team. */
export async function requireOwner() {
  const me = await requireMe();
  return isOwner(me) ? me : goTo("/dashboard");
}

/** For the page where a Super Admin sets up their login. The API gives them nothing else until the authenticator app is on. */
export async function requireAdminLogin() {
  const me = await requireLogin();
  return me.role === "SUPER_ADMIN" ? me : goTo("/dashboard");
}

/** For every other page of a Super Admin. */
export async function requireAdmin() {
  const me = await requireAdminLogin();
  return me.appOn ? me : goTo("/admin/security");
}
