"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import { refuseSchema, rulesSchema, type RefuseInput, type RulesInput } from "@/zod/admin.validation";
import { idSchema, type IdInput } from "@/zod/id";

export const releaseCampaignAction = async (campaign: IdInput) => attempt(idSchema, campaign, adminService.releaseCampaign);
export const refuseCampaignAction = async (form: RefuseInput) => attempt(refuseSchema, form, adminService.refuseCampaign);
export const saveRulesAction = async (form: RulesInput) => attempt(rulesSchema, form, adminService.saveRules);
