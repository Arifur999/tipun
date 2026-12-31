"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import {
  balanceSchema,
  ownPricesSchema,
  reasonSchema,
  senderSchema,
  withPasswordSchema,
  type BalanceInput,
  type OwnPricesInput,
  type ReasonInput,
  type SenderInput,
  type WithPasswordInput,
} from "@/zod/admin.validation";

export const suspendAction = async (form: ReasonInput) => attempt(reasonSchema, form, adminService.suspend);
export const allowAction = async (form: WithPasswordInput) => attempt(withPasswordSchema, form, adminService.allow);
export const changeBalanceAction = async (form: BalanceInput) => attempt(balanceSchema, form, adminService.changeBalance);
export const setOwnPricesAction = async (form: OwnPricesInput) => attempt(ownPricesSchema, form, adminService.setOwnPrices);
export const setSenderAction = async (form: SenderInput) => attempt(senderSchema, form, adminService.setSender);
export const turnOffCustomerAppAction = async (form: WithPasswordInput) => attempt(withPasswordSchema, form, adminService.turnOffApp);
