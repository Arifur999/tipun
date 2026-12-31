import { z } from "@/lib/zod";

/** Actions that need nothing but the record they are about */
export const idSchema = z.object({ id: z.uuid() });
export type IdInput = z.input<typeof idSchema>;
