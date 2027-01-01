import { httpClient } from "@/lib/httpClient";
import type { z } from "@/lib/zod";
import type { Payout, Recharge, RechargeDetail, Wallet, WalletEntry } from "@/types/wallet.types";
import type { IdInput } from "@/zod/id";
import type { lowBalanceSchema, payoutSchema, RechargeInput, TestPaymentInput } from "@/zod/wallet.validation";

export const walletService = {
  get: () => httpClient.get<Wallet>("/wallet"),
  setLowBalance: (form: z.output<typeof lowBalanceSchema>) => httpClient.put<undefined>("/wallet/low-balance", form),
  entries: (page: number) => httpClient.getPage<WalletEntry>("/wallet/entries", { page }),
  payouts: (page: number) => httpClient.getPage<Payout>("/wallet/payouts", { page }),
  askPayout: (form: z.output<typeof payoutSchema>) => httpClient.post<undefined>("/wallet/payouts", form),
  recharges: (page: number) => httpClient.getPage<Recharge>("/wallet/recharges", { page }),
  recharge: (id: string) => httpClient.get<RechargeDetail>(`/wallet/recharges/${encodeURIComponent(id)}`),
  startRecharge: (form: RechargeInput) => httpClient.post<{ id: string; payUrl: string }>("/wallet/recharges", form),
  cancelRecharge: ({ id }: IdInput) => httpClient.post<undefined>(`/wallet/recharges/${id}/cancel`),
  pressTestButton: ({ id, state }: TestPaymentInput) => httpClient.post<undefined>(`/wallet/recharges/${id}/test`, { state }),
};
