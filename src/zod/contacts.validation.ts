import { z } from "@/lib/zod";
import { phoneSchema } from "./phone";

export const MAX_PEOPLE = 10_000;
export const MAX_NAME = 60;
export const MAX_LIST_NAME = 80;

/** The same signs as in the API: a name ends up inside an SMS. */
const words = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .regex(/^[^\p{Cc}<>]*$/u);
const personName = words(MAX_NAME);

export const saveListSchema = z.object({
  name: words(MAX_LIST_NAME).min(1),
  people: z
    .array(z.object({ name: personName, phone: z.string().max(20) }))
    .min(1)
    .max(MAX_PEOPLE),
});
export const addPersonSchema = z.object({ listId: z.uuid(), name: personName, phone: phoneSchema });
export const removePersonSchema = z.object({ listId: z.uuid(), id: z.uuid() });
export const stopNumberSchema = z.object({ phone: phoneSchema });

export type SaveListInput = z.input<typeof saveListSchema>;
export type AddPersonInput = z.input<typeof addPersonSchema>;
export type RemovePersonInput = z.input<typeof removePersonSchema>;
export type StopNumberInput = z.input<typeof stopNumberSchema>;
