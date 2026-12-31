/** Server-only settings. The browser never sees where the API lives, or the key that opens its login addresses. */
export function getEnv() {
  return {
    apiUrl: process.env.API_URL?.trim().replace(/\/+$/, "") || null,
    webAppKey: process.env.WEB_APP_KEY?.trim() || null,
  };
}
