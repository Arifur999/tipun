"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import { fineSchema, warnSchema, type FineInput, type WarnInput } from "@/zod/admin.validation";

export const fineAction = async (form: FineInput) => attempt(fineSchema, form, adminService.watchFine);
export const warnAction = async (form: WarnInput) => attempt(warnSchema, form, adminService.watchWarn);
