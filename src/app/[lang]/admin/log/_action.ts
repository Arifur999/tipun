"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import { logSchema, type LogInput } from "@/zod/admin.validation";

export const logFileAction = async (form: LogInput) => attempt(logSchema, form, adminService.logFile);
