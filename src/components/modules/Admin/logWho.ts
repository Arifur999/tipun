import type { AdminCopy } from "@/copy/admin";
import type { LogEntry } from "@/types/admin.types";

/** The person of a line in the log, and whether it was one of us */
export const logWho = (t: AdminCopy, { who }: Pick<LogEntry, "who">) =>
  who ? [who.name, who.role === "SUPER_ADMIN" && t.area].filter(Boolean).join(", ") : t.log.unknown;
