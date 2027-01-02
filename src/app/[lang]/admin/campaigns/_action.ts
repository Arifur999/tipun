"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import { refuseSchema, rulesSchema, withPasswordSchema, type RefuseInput, type RulesInput, type WithPasswordInput } from "@/zod/admin.validation";

export const releaseCampaignAction = async (form: WithPasswordInput) => attempt(withPasswordSchema, form, adminService.releaseCampaign);
export const refuseCampaignAction = async (form: RefuseInput) => attempt(refuseSchema, form, adminService.refuseCampaign);
export const saveRulesAction = async (form: RulesInput) => attempt(rulesSchema, form, adminService.saveRules);
