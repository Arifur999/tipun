"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import { reasonSchema, sendPayoutSchema, type ReasonInput, type SendPayoutInput } from "@/zod/admin.validation";

export const sendPayoutAction = async (payment: SendPayoutInput) => attempt(sendPayoutSchema, payment, adminService.sendPayout);
export const refusePayoutAction = async (form: ReasonInput) => attempt(reasonSchema, form, adminService.refusePayout);
