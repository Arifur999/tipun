"use server";

import { attempt } from "@/lib/action";
import { authService } from "@/services/auth.services";
import { teamService } from "@/services/team.services";
import type { ActionResult } from "@/types/api.types";
import {
  emailSchema,
  googleBackSchema,
  languageSchema,
  loginCodeSchema,
  loginSchema,
  newPasswordSchema,
  nothingSchema,
  signupCodeSchema,
  signupIdSchema,
  signupSchema,
  tokenSchema,
  type GoogleBackInput,
  type LanguageInput,
  type LoginCodeInput,
  type LoginInput,
  type NewPasswordInput,
  type SignupCodeInput,
} from "@/zod/auth.validation";
import { joinSchema } from "@/zod/team.validation";

/** A link that lost its end on the way here is as good as an old one. */
async function withLink<T>(answer: Promise<ActionResult<T>>): Promise<ActionResult<T>> {
  const result = await answer;
  return !result.success && result.fields?.includes("token") ? { success: false, code: "LINK_EXPIRED" } : result;
}

/** The form is unknown here: the page sends whatever was typed and picked, and the schema decides. */
export const startSignupAction = async (form: unknown) => attempt(signupSchema, form, authService.startSignup);

export const resendSignupCodeAction = async (signupId: string) => attempt(signupIdSchema, { signupId }, (data) => authService.resendSignupCode(data.signupId));

export const finishSignupAction = async (form: SignupCodeInput) => attempt(signupCodeSchema, form, authService.finishSignup);

export const loginAction = async (form: LoginInput) => attempt(loginSchema, form, authService.login);

export const resendLoginCodeAction = async () => attempt(nothingSchema, undefined, authService.resendLoginCode);

export const finishLoginAction = async (form: LoginCodeInput) => attempt(loginCodeSchema, form, authService.finishLogin);

export const startGoogleAction = async (form: LanguageInput) => attempt(languageSchema, form, authService.startGoogle);

export const finishGoogleAction = async (form: GoogleBackInput) => attempt(googleBackSchema, form, authService.finishGoogle);

export const unfinishedGoogleAction = async () => attempt(nothingSchema, undefined, authService.unfinishedGoogle);

export const confirmEmailAction = async (token: string) => withLink(attempt(tokenSchema, { token }, (data) => authService.confirmEmail(data.token)));

export const forgotPasswordAction = async (email: string) => attempt(emailSchema, { email }, (data) => authService.forgotPassword(data.email));

export const resetPasswordAction = async (form: NewPasswordInput) => withLink(attempt(newPasswordSchema, form, authService.resetPassword));

export const lookAtInviteAction = async (token: string) => withLink(attempt(tokenSchema, { token }, (data) => teamService.look(data.token)));

/** Like the sign up form: the page sends what was typed, and the schema decides. */
export const joinTeamAction = async (form: unknown) => withLink(attempt(joinSchema, form, teamService.join));
