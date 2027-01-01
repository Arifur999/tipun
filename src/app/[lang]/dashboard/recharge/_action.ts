"use server";

import { attempt } from "@/lib/action";
import { walletService } from "@/services/wallet.services";
import { lowBalanceSchema, rechargeSchema, testPaymentSchema, type LowBalanceInput, type RechargeInput, type TestPaymentInput } from "@/zod/wallet.validation";

export const startRechargeAction = async (form: RechargeInput) => attempt(rechargeSchema, form, walletService.startRecharge);

export const setLowBalanceAction = async (form: LowBalanceInput) => attempt(lowBalanceSchema, form, walletService.setLowBalance);

export const pressTestButtonAction = async (form: TestPaymentInput) => attempt(testPaymentSchema, form, walletService.pressTestButton);
