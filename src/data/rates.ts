/** What customers pay, in taka. Draft prices from the design: the owner still has to approve them before launch. */
export const RATES = {
  sms: { everyone: 0.4, company: 0.35, volume: 0.32 },
  brandSms: { everyone: 0.65, company: 0.6 },
  callMinute: { everyone: 0.6, company: 0.55 },
  monthly: { everyone: 0, company: 1000, volume: 1000 },
} as const;
