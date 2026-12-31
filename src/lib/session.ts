import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { ApiError } from "@/lib/httpClient";
import { getLang } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { authService } from "@/services/auth.services";

const goTo = async (path: string) => redirect(localHref(await getLang(), path));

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
