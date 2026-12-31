"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import { acceptSchema, reasonSchema, type AcceptInput, type ReasonInput } from "@/zod/admin.validation";

export const acceptRechargeAction = async (payment: AcceptInput) => attempt(acceptSchema, payment, adminService.acceptRecharge);
export const closeRechargeAction = async (form: ReasonInput) => attempt(reasonSchema, form, adminService.closeRecharge);
