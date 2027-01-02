import "server-only";
import { cookies } from "next/headers";
import { loginCookies } from "@/lib/apiCookies";

/** Takes the login out of this browser without the API. */
export async function forgetLogin() {
  const jar = await cookies();
  for (const cookie of loginCookies(jar.getAll())) jar.set(cookie);
}
