"use server";

import { attempt } from "@/lib/action";
import { accountService } from "@/services/account.services";
import { safetyService } from "@/services/safety.services";
import { nothingSchema } from "@/zod/auth.validation";
import { idSchema, type IdInput } from "@/zod/id";
import {
  appCodeSchema,
  changeEmailSchema,
  changePasswordSchema,
  connectGoogleSchema,
  limitSchema,
  passwordOnlySchema,
  withCodeSchema,
  type AppCodeInput,
  type ChangeEmailInput,
  type ChangePasswordInput,
  type ConnectGoogleInput,
  type LimitInput,
  type PasswordOnlyInput,
  type WithCodeInput,
} from "@/zod/security.validation";

export const stopSendingAction = async () => attempt(nothingSchema, undefined, safetyService.stop);
export const allowSendingAction = async (form: PasswordOnlyInput) => attempt(passwordOnlySchema, form, safetyService.allow);
export const setLimitAction = async (form: LimitInput) => attempt(limitSchema, form, safetyService.setLimit);

export const changePasswordAction = async (form: ChangePasswordInput) => attempt(changePasswordSchema, form, accountService.changePassword);
export const changeEmailAction = async (form: ChangeEmailInput) => attempt(changeEmailSchema, form, accountService.changeEmail);

export const connectGoogleAction = async (form: ConnectGoogleInput) => attempt(connectGoogleSchema, form, accountService.connectGoogle);
export const disconnectGoogleAction = async () => attempt(nothingSchema, undefined, accountService.disconnectGoogle);

export const closeAccountAction = async (form: PasswordOnlyInput) => attempt(passwordOnlySchema, form, accountService.close);

export const logOutOthersAction = async () => attempt(nothingSchema, undefined, accountService.logOutOthers);
export const logOutOneAction = async (device: IdInput) => attempt(idSchema, device, accountService.logOutOne);

export const startAppAction = async (form: PasswordOnlyInput) => attempt(passwordOnlySchema, form, accountService.startApp);
export const confirmAppAction = async (form: AppCodeInput) => attempt(appCodeSchema, form, accountService.confirmApp);
export const turnOffAppAction = async (form: WithCodeInput) => attempt(withCodeSchema, form, accountService.turnOffApp);
export const newBackupCodesAction = async (form: WithCodeInput) => attempt(withCodeSchema, form, accountService.newBackupCodes);
