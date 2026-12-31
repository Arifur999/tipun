import { z } from "@/lib/zod";
import { phoneSchema } from "./phone";

export const MAX_PEOPLE = 10_000;
export const MAX_NAME = 60;
export const MAX_LIST_NAME = 80;

const personName = z.string().trim().max(MAX_NAME);

export const saveListSchema = z.object({
  name: z.string().trim().min(1).max(MAX_LIST_NAME),
  people: z
    .array(z.object({ name: personName, phone: z.string().max(20) }))
    .min(1)
    .max(MAX_PEOPLE),
});
export const idSchema = z.object({ id: z.uuid() });
export const addPersonSchema = z.object({ listId: z.uuid(), name: personName, phone: phoneSchema });
export const removePersonSchema = z.object({ listId: z.uuid(), id: z.uuid() });
export const stopNumberSchema = z.object({ phone: phoneSchema });

export type SaveListInput = z.input<typeof saveListSchema>;
export type IdInput = z.input<typeof idSchema>;
export type AddPersonInput = z.input<typeof addPersonSchema>;
export type RemovePersonInput = z.input<typeof removePersonSchema>;
export type StopNumberInput = z.input<typeof stopNumberSchema>;
