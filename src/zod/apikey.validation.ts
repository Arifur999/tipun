import { toEnglishDigits } from "@/lib/format";
import { z } from "@/lib/zod";
import { password } from "./auth.validation";
import { readAmount } from "./wallet.validation";

export const MAX_KEY_NAME = 60;
const MAX_IPS = 10;
const DAILY_LIMIT = { min: 50, max: 100_000 };

const ipSchema = z.union([z.ipv4(), z.ipv6()]);

/** What someone types for their servers: "203.0.113.10, 203.0.113.11" or one on each line. Null when one of them is no IP address. */
export function readIps(text: string) {
  const ips = [
    ...new Set(
      toEnglishDigits(text)
        .split(/[\s,;]+/)
        .filter(Boolean),
    ),
  ];
  const isFine = ips.length > 0 && ips.length <= MAX_IPS && ips.every((ip) => ipSchema.safeParse(ip).success);
  return isFine ? ips : null;
}

/** Runs `read` on what was typed, and marks the field when nothing comes out of it. */
const typed = <T>(read: (text: string) => T | null) =>
  z
    .string()
    .max(600)
    .transform((text, context) => {
      const value = read(text);
      if (value !== null) return value;
      context.addIssue({ code: "custom" });
      return z.NEVER;
    });

const readLimit = (text: string) => {
  const amount = readAmount(text);
  return amount !== null && amount >= DAILY_LIMIT.min && amount <= DAILY_LIMIT.max ? amount : null;
};

const name = z
  .string()
  .trim()
  .min(1)
  .max(MAX_KEY_NAME)
  .regex(/^[^\p{Cc}<>]*$/u);
const guards = { allowedIps: typed(readIps), dailyLimit: typed(readLimit) };

export const createKeySchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("LIVE"), name, ...guards, password }),
  z.object({ kind: z.literal("TEST"), name }),
]);
/** A test key has only a name to change */
export const changeKeySchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("LIVE"), id: z.uuid(), name, ...guards, password }),
  z.object({ kind: z.literal("TEST"), id: z.uuid(), name }),
]);
/** The API asks for the password when a live key goes on */
export const turnKeySchema = z.object({ id: z.uuid(), on: z.boolean(), password: password.optional() });
/** The API also refuses an address inside a private network */
export const webhookSchema = z.object({ url: z.string().trim().pipe(z.url().max(500)), password });

/** Null brings every message again that did not arrive */
export const againSchema = z.object({ id: z.uuid().nullable() });

export type CreateKeyInput = z.input<typeof createKeySchema>;
export type ChangeKeyInput = z.input<typeof changeKeySchema>;
export type TurnKeyInput = z.input<typeof turnKeySchema>;
export type WebhookInput = z.input<typeof webhookSchema>;
export type AgainInput = z.input<typeof againSchema>;
