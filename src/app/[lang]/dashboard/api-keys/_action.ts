"use server";

import { attempt } from "@/lib/action";
import { apiKeyService } from "@/services/apikey.services";
import { webhookService } from "@/services/webhook.services";
import {
  changeKeySchema,
  createKeySchema,
  turnKeySchema,
  againSchema,
  webhookSchema,
  type AgainInput,
  type ChangeKeyInput,
  type CreateKeyInput,
  type TurnKeyInput,
  type WebhookInput,
} from "@/zod/apikey.validation";
import { nothingSchema } from "@/zod/auth.validation";
import { idSchema, type IdInput } from "@/zod/id";
import { passwordOnlySchema, type PasswordOnlyInput } from "@/zod/security.validation";

export const createKeyAction = async (form: CreateKeyInput) => attempt(createKeySchema, form, apiKeyService.create);
export const changeKeyAction = async (form: ChangeKeyInput) => attempt(changeKeySchema, form, apiKeyService.change);
export const turnKeyAction = async (form: TurnKeyInput) => attempt(turnKeySchema, form, apiKeyService.turn);
export const removeKeyAction = async (apiKey: IdInput) => attempt(idSchema, apiKey, apiKeyService.remove);

export const saveWebhookAction = async (form: WebhookInput) => attempt(webhookSchema, form, webhookService.save);
export const changeSecretAction = async (form: PasswordOnlyInput) => attempt(passwordOnlySchema, form, webhookService.changeSecret);
export const testWebhookAction = async () => attempt(nothingSchema, undefined, webhookService.test);
export const bringAgainAction = async (message: AgainInput) => attempt(againSchema, message, webhookService.again);
export const removeWebhookAction = async () => attempt(nothingSchema, undefined, webhookService.remove);
