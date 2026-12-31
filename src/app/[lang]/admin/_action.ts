"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import { nothingSchema } from "@/zod/auth.validation";
import { passwordOnlySchema, type PasswordOnlyInput } from "@/zod/security.validation";

export const stopAllAction = async () => attempt(nothingSchema, undefined, adminService.stopAll);
export const allowAllAction = async (form: PasswordOnlyInput) => attempt(passwordOnlySchema, form, adminService.allowAll);
