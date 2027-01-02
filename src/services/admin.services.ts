import { httpClient } from "@/lib/httpClient";
import type { z } from "@/lib/zod";
import type {
  CampaignToRead,
  Check,
  CheckDetail,
  Customer,
  CustomerDetail,
  CustomerTab,
  LogEntry,
  LogTab,
  PayoutToSend,
  Price,
  RechargeTab,
  RechargeToCheck,
  RuleSwitch,
  SentText,
  Today,
  VoiceTab,
  Watched,
  WatchTab,
  WorkTab,
} from "@/types/admin.types";
import type { AreaTab, AreaToDo } from "@/types/area.types";
import type { VoiceToHear } from "@/types/voice.types";
import type {
  AcceptInput,
  ApprovePapersInput,
  SendBackPapersInput,
  FineInput,
  LogInput,
  PricesInput,
  ReasonInput,
  RefuseInput,
  RulesInput,
  WarnInput,
  WithPasswordInput,
  askPayoutSchema,
  forgetLinkSchema,
  balanceSchema,
  changeEmailSchema,
  changePhoneSchema,
  closeSchema,
  finishAreaSchema,
  offerAreaSchema,
  ownPricesSchema,
  paperSchema,
  sendPayoutSchema,
  nameSchema,
  senderSchema,
} from "@/zod/admin.validation";
import type { IdInput } from "@/zod/id";
import type { PasswordOnlyInput } from "@/zod/security.validation";

const at = (list: "kyc" | "recharges" | "payouts" | "campaigns" | "voices" | "areas" | "watch" | "customers", id: string) =>
  `/admin/${list}/${encodeURIComponent(id)}`;

/** Everything only a Super Admin may see or do. The API checks that on every call. */
export const adminService = {
  today: () => httpClient.get<Today>("/admin/today"),
  stopAll: () => httpClient.post<undefined>("/admin/stop"),
  allowAll: (form: PasswordOnlyInput) => httpClient.post<undefined>("/admin/allow", form),

  checks: (tab: WorkTab, page: number) => httpClient.getPage<Check>("/admin/kyc", { tab, page }),
  check: (id: string) => httpClient.get<CheckDetail>(at("kyc", id)),
  /** Both are written in the log before anything is shown */
  nid: ({ id }: IdInput) => httpClient.post<{ nid: string }>(`${at("kyc", id)}/nid`),
  paper: ({ id, kind }: z.output<typeof paperSchema>) => httpClient.getFile(`${at("kyc", id)}/files/${kind}`),
  approvePapers: ({ id, ...form }: ApprovePapersInput) => httpClient.post<undefined>(`${at("kyc", id)}/approve`, form),
  sendBackPapers: ({ id, ...form }: SendBackPapersInput) => httpClient.post<undefined>(`${at("kyc", id)}/send-back`, form),

  recharges: (tab: RechargeTab, find: string, page: number) => httpClient.getPage<RechargeToCheck>("/admin/recharges", { tab, find, page }),
  acceptRecharge: ({ id, ...payment }: AcceptInput) => httpClient.post<undefined>(`${at("recharges", id)}/accept`, payment),
  closeRecharge: ({ id, reason }: ReasonInput) => httpClient.post<undefined>(`${at("recharges", id)}/close`, { reason }),

  payouts: (tab: WorkTab, page: number) => httpClient.getPage<PayoutToSend>("/admin/payouts", { tab, page }),
  sendPayout: ({ id, ...payment }: z.output<typeof sendPayoutSchema>) => httpClient.post<undefined>(`${at("payouts", id)}/send`, payment),
  refusePayout: ({ id, reason }: ReasonInput) => httpClient.post<undefined>(`${at("payouts", id)}/refuse`, { reason }),

  campaigns: (page: number) => httpClient.getPage<CampaignToRead>("/admin/campaigns", { page }),
  releaseCampaign: ({ id, password }: WithPasswordInput) => httpClient.post<undefined>(`${at("campaigns", id)}/release`, { password }),
  refuseCampaign: ({ id, ...refusal }: RefuseInput) => httpClient.post<undefined>(`${at("campaigns", id)}/refuse`, refusal),
  voices: (tab: VoiceTab, page: number) => httpClient.getPage<VoiceToHear>("/admin/voices", { tab, page }),
  voiceSound: ({ id }: IdInput) => httpClient.getFile(`${at("voices", id)}/sound`),
  approveVoice: ({ id }: IdInput) => httpClient.post<undefined>(`${at("voices", id)}/approve`),
  refuseVoice: ({ id, ...refusal }: RefuseInput) => httpClient.post<undefined>(`${at("voices", id)}/refuse`, refusal),

  areas: (tab: AreaTab, page: number) => httpClient.getPage<AreaToDo>("/admin/areas", { tab, page }),
  offerArea: ({ id, ...offer }: z.output<typeof offerAreaSchema>) => httpClient.post<undefined>(`${at("areas", id)}/offer`, offer),
  refuseArea: ({ id, ...refusal }: RefuseInput) => httpClient.post<undefined>(`${at("areas", id)}/refuse`, refusal),
  finishArea: ({ id, ...result }: z.output<typeof finishAreaSchema>) => httpClient.post<undefined>(`${at("areas", id)}/finish`, result),

  watched: (tab: WatchTab, page: number) => httpClient.getPage<Watched>("/admin/watch", { tab, page }),
  watchFine: ({ id, ...look }: FineInput) => httpClient.post<undefined>(`${at("watch", id)}/fine`, look),
  watchWarn: ({ id, ...warning }: WarnInput) => httpClient.post<undefined>(`${at("watch", id)}/warn`, warning),
  /** Written in the log once an hour */
  messages: (id: string, page: number) => httpClient.getPage<SentText>(`${at("customers", id)}/messages`, { page }),

  rules: () => httpClient.get<RuleSwitch[]>("/admin/rules"),
  saveRules: (form: RulesInput) => httpClient.put<undefined>("/admin/rules", form),

  customers: (tab: CustomerTab, find: string, page: number) => httpClient.getPage<Customer>("/admin/customers", { tab, find, page }),
  customer: (id: string) => httpClient.get<CustomerDetail>(at("customers", id)),
  suspend: ({ id, reason }: ReasonInput) => httpClient.post<undefined>(`${at("customers", id)}/suspend`, { reason }),
  allow: ({ id, password }: WithPasswordInput) => httpClient.post<undefined>(`${at("customers", id)}/allow`, { password }),
  changeBalance: ({ id, form, ...change }: z.output<typeof balanceSchema>) =>
    httpClient.post<undefined>(`${at("customers", id)}/balance`, { id: form, ...change }),
  askPayout: ({ id, ...form }: z.output<typeof askPayoutSchema>) => httpClient.post<undefined>(`${at("customers", id)}/payout`, form),
  forgetLink: ({ id, link }: z.output<typeof forgetLinkSchema>) => httpClient.post<undefined>(`${at("customers", id)}/links/forget`, { link }),
  cancelCampaigns: ({ id }: IdInput) => httpClient.post<undefined>(`${at("customers", id)}/campaigns/cancel`),
  closeCustomer: ({ id, ...form }: z.output<typeof closeSchema>) => httpClient.post<undefined>(`${at("customers", id)}/close`, form),
  setOwnPrices: ({ id, ...prices }: z.output<typeof ownPricesSchema>) => httpClient.put<undefined>(`${at("customers", id)}/prices`, prices),
  changeName: ({ id, ...form }: z.output<typeof nameSchema>) => httpClient.put<undefined>(`${at("customers", id)}/name`, form),
  changeEmail: ({ id, ...form }: z.output<typeof changeEmailSchema>) => httpClient.put<undefined>(`${at("customers", id)}/email`, form),
  changePhone: ({ id, ...form }: z.output<typeof changePhoneSchema>) => httpClient.put<undefined>(`${at("customers", id)}/phone`, form),
  setSender: ({ id, ...form }: z.output<typeof senderSchema>) => httpClient.put<undefined>(`${at("customers", id)}/sender`, form),
  turnOffApp: ({ id, password }: WithPasswordInput) => httpClient.post<undefined>(`${at("customers", id)}/app-off`, { password }),

  prices: () => httpClient.get<Price[]>("/admin/prices"),
  savePrices: (form: PricesInput) => httpClient.put<undefined>("/admin/prices", form),

  /** The newest 5,000. The API writes down that the log was taken along. */
  logFile: (which: LogInput) => httpClient.get<LogEntry[]>(`/admin/log/file?${new URLSearchParams(which)}`),
  log: (tab: LogTab, customer: string, page: number) => httpClient.getPage<LogEntry>("/admin/log", { tab, customer, page }),
};
