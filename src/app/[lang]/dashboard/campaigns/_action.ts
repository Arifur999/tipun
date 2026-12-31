"use server";

import { attempt } from "@/lib/action";
import { campaignService } from "@/services/campaign.services";
import { campaignSchema, moveSchema, startSchema, type CampaignInput, type MoveInput, type StartInput } from "@/zod/campaign.validation";
import { idSchema, type IdInput } from "@/zod/id";

export const saveCampaignAction = async (form: CampaignInput) => attempt(campaignSchema, form, campaignService.save);
export const deleteDraftAction = async (form: IdInput) => attempt(idSchema, form, campaignService.remove);
export const testCampaignAction = async (form: IdInput) => attempt(idSchema, form, campaignService.test);
export const startCampaignAction = async (form: StartInput) => attempt(startSchema, form, campaignService.start);
export const moveCampaignAction = async (form: MoveInput) => attempt(moveSchema, form, campaignService.move);
export const cancelCampaignAction = async (form: IdInput) => attempt(idSchema, form, campaignService.cancel);
export const everyoneAction = async (form: IdInput) => attempt(idSchema, form, campaignService.everyone);
