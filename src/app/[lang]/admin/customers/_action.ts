"use server";

import { attempt } from "@/lib/action";
import { adminService } from "@/services/admin.services";
import {
  balanceSchema,
  ownPriceSchema,
  reasonSchema,
  withPasswordSchema,
  type BalanceInput,
  type OwnPriceInput,
  type ReasonInput,
  type WithPasswordInput,
} from "@/zod/admin.validation";

export const suspendAction = async (form: ReasonInput) => attempt(reasonSchema, form, adminService.suspend);
export const allowAction = async (form: WithPasswordInput) => attempt(withPasswordSchema, form, adminService.allow);
export const changeBalanceAction = async (form: BalanceInput) => attempt(balanceSchema, form, adminService.changeBalance);
export const setPriceAction = async (form: OwnPriceInput) => attempt(ownPriceSchema, form, adminService.setPrice);
export const turnOffCustomerAppAction = async (form: WithPasswordInput) => attempt(withPasswordSchema, form, adminService.turnOffApp);
