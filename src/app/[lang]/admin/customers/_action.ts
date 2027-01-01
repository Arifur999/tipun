"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import {
  askPayoutSchema,
  forgetLinkSchema,
  balanceSchema,
  changeEmailSchema,
  changePhoneSchema,
  closeSchema,
  nameSchema,
  ownPricesSchema,
  reasonSchema,
  senderSchema,
  withPasswordSchema,
  type AskPayoutInput,
  type ForgetLinkInput,
  type BalanceInput,
  type ChangeEmailInput,
  type ChangePhoneInput,
  type CloseInput,
  type NameInput,
  type OwnPricesInput,
  type ReasonInput,
  type SenderInput,
  type WithPasswordInput,
} from "@/zod/admin.validation";
import { idSchema, type IdInput } from "@/zod/id";

export const suspendAction = async (form: ReasonInput) => attempt(reasonSchema, form, adminService.suspend);
export const allowAction = async (form: WithPasswordInput) => attempt(withPasswordSchema, form, adminService.allow);
export const changeBalanceAction = async (form: BalanceInput) => attempt(balanceSchema, form, adminService.changeBalance);
export const askPayoutForAction = async (form: AskPayoutInput) => attempt(askPayoutSchema, form, adminService.askPayout);
export const forgetLinkAction = async (form: ForgetLinkInput) => attempt(forgetLinkSchema, form, adminService.forgetLink);
export const cancelCampaignsAction = async (customer: IdInput) => attempt(idSchema, customer, adminService.cancelCampaigns);
export const closeCustomerAction = async (form: CloseInput) => attempt(closeSchema, form, adminService.closeCustomer);
export const setOwnPricesAction = async (form: OwnPricesInput) => attempt(ownPricesSchema, form, adminService.setOwnPrices);
export const changeNameAction = async (form: NameInput) => attempt(nameSchema, form, adminService.changeName);
export const changeEmailAction = async (form: ChangeEmailInput) => attempt(changeEmailSchema, form, adminService.changeEmail);
export const changePhoneAction = async (form: ChangePhoneInput) => attempt(changePhoneSchema, form, adminService.changePhone);
export const setSenderAction = async (form: SenderInput) => attempt(senderSchema, form, adminService.setSender);
export const turnOffCustomerAppAction = async (form: WithPasswordInput) => attempt(withPasswordSchema, form, adminService.turnOffApp);
