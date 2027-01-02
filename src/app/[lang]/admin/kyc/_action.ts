"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import { approvePapersSchema, sendBackPapersSchema, type ApprovePapersInput, type SendBackPapersInput } from "@/zod/admin.validation";
import { idSchema, type IdInput } from "@/zod/id";

export const showNidAction = async (check: IdInput) => attempt(idSchema, check, adminService.nid);
export const approvePapersAction = async (form: ApprovePapersInput) => attempt(approvePapersSchema, form, adminService.approvePapers);
export const sendBackPapersAction = async (form: SendBackPapersInput) => attempt(sendBackPapersSchema, form, adminService.sendBackPapers);
