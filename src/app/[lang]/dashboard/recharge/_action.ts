"use server";

import { attempt } from "@/lib/action";
import { walletService } from "@/services/wallet.services";
import { rechargeSchema, testPaymentSchema, type RechargeInput, type TestPaymentInput } from "@/zod/wallet.validation";

export const startRechargeAction = async (form: RechargeInput) => attempt(rechargeSchema, form, walletService.startRecharge);

export const pressTestButtonAction = async (form: TestPaymentInput) => attempt(testPaymentSchema, form, walletService.pressTestButton);
