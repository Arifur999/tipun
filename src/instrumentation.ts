import { getEnv } from "@/lib/env";
import { logger } from "@/lib/logger";

/** Runs once when the server starts, so a setting that is missing shows up right away and not with the first visitor. */
export function register() {
  const { apiUrl, webAppKey, knowsVisitor } = getEnv();
  if (!apiUrl || !webAppKey) logger.error("API_URL or WEB_APP_KEY is not set, see .env.example. Nobody can log in.");
  if (!knowsVisitor)
    logger.error("BEHIND_PROXY is not set, see .env.example. All visitors count as one, so a few wrong logins would lock everyone out for a while.");
}
