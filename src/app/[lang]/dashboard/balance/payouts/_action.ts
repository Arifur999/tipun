"use server";

import { attempt } from "@/lib/action";
import { walletService } from "@/services/wallet.services";
import { payoutSchema, type PayoutInput } from "@/zod/wallet.validation";

export const askPayoutAction = async (form: PayoutInput) => attempt(payoutSchema, form, walletService.askPayout);
