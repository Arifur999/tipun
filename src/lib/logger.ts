/* eslint-disable no-console */
/** The one place that writes to the server log. Never pass a password, a code or a cookie. */
export const logger = {
  error: (message: string, error?: unknown) => console.error(`[tipun] ${message}`, error ?? ""),
};
