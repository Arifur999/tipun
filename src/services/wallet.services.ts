import { httpClient } from "@/lib/httpClient";
import type { Recharge, RechargeDetail, Wallet, WalletEntry } from "@/types/wallet.types";
import type { RechargeInput, TestPaymentInput } from "@/zod/wallet.validation";

export const walletService = {
  get: () => httpClient.get<Wallet>("/wallet"),
  entries: (page: number) => httpClient.getPage<WalletEntry>("/wallet/entries", { page }),
  recharges: (page: number) => httpClient.getPage<Recharge>("/wallet/recharges", { page }),
  recharge: (id: string) => httpClient.get<RechargeDetail>(`/wallet/recharges/${encodeURIComponent(id)}`),
  startRecharge: (form: RechargeInput) => httpClient.post<{ id: string; payUrl: string }>("/wallet/recharges", form),
  pressTestButton: ({ id, state }: TestPaymentInput) => httpClient.post<undefined>(`/wallet/recharges/${id}/test`, { state }),
};
