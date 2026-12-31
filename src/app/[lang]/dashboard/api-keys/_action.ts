"use server";

import { attempt } from "@/lib/action";
import { apiKeyService } from "@/services/apikey.services";
import { webhookService } from "@/services/webhook.services";
import {
  changeKeySchema,
  createKeySchema,
  turnKeySchema,
  webhookSchema,
  type ChangeKeyInput,
  type CreateKeyInput,
  type TurnKeyInput,
  type WebhookInput,
} from "@/zod/apikey.validation";
import { nothingSchema } from "@/zod/auth.validation";

export const createKeyAction = async (form: CreateKeyInput) => attempt(createKeySchema, form, apiKeyService.create);
export const changeKeyAction = async (form: ChangeKeyInput) => attempt(changeKeySchema, form, apiKeyService.change);
export const turnKeyAction = async (form: TurnKeyInput) => attempt(turnKeySchema, form, apiKeyService.turn);

export const saveWebhookAction = async (form: WebhookInput) => attempt(webhookSchema, form, webhookService.save);
export const changeSecretAction = async () => attempt(nothingSchema, undefined, webhookService.changeSecret);
export const testWebhookAction = async () => attempt(nothingSchema, undefined, webhookService.test);
export const removeWebhookAction = async () => attempt(nothingSchema, undefined, webhookService.remove);
