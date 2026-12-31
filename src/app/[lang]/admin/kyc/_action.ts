"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import { decideSchema, type DecideInput } from "@/zod/admin.validation";
import { idSchema, type IdInput } from "@/zod/id";

export const showNidAction = async (check: IdInput) => attempt(idSchema, check, adminService.nid);
export const decideAction = async (decision: DecideInput) => attempt(decideSchema, decision, adminService.decide);
