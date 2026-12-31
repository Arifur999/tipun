"use server";

import { attempt } from "@/lib/action";
import { authService } from "@/services/auth.services";
import { nothingSchema } from "@/zod/auth.validation";

export const logoutAction = async () => attempt(nothingSchema, undefined, authService.logout);

export const resendConfirmMailAction = async () => attempt(nothingSchema, undefined, authService.resendConfirmMail);
