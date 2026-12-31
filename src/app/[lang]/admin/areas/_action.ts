"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import { finishAreaSchema, offerAreaSchema, refuseSchema, type FinishAreaInput, type OfferAreaInput, type RefuseInput } from "@/zod/admin.validation";

export const offerAreaAction = async (form: OfferAreaInput) => attempt(offerAreaSchema, form, adminService.offerArea);
export const refuseAreaAction = async (form: RefuseInput) => attempt(refuseSchema, form, adminService.refuseArea);
export const finishAreaAction = async (form: FinishAreaInput) => attempt(finishAreaSchema, form, adminService.finishArea);
