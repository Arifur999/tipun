import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { ApiError } from "@/lib/httpClient";
import { getLang } from "@/lib/copy";
import { localHref } from "@/lib/i18n";
import { authService } from "@/services/auth.services";

/** The logged-in person, asked from the API once per page. Everyone else goes to the login page. */
export const requireMe = cache(async () => {
  const lang = await getLang();
  try {
    return await authService.me();
  } catch (error) {
    if (error instanceof ApiError && error.code === "NOT_LOGGED_IN") redirect(localHref(lang, "/login"));
    throw error;
  }
});
