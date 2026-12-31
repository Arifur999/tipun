/** Server-only settings. The browser never sees where the API lives, or the key that opens its login addresses. */
export function getEnv() {
  return {
    apiUrl: process.env.API_URL?.trim().replace(/\/+$/, "") || null,
    webAppKey: process.env.WEB_APP_KEY?.trim() || null,
    // Without a proxy in front, a visitor could write any address into x-forwarded-for and get around the limits on login
    knowsVisitor: Boolean(process.env.VERCEL) || process.env.BEHIND_PROXY === "1" || process.env.NODE_ENV !== "production",
  };
}
