import { RATES } from "@/data/rates";

/** What a month costs at the everyone rate, with each answered call lasting one minute. */
export function estimateMonth(smsCount: number, answeredCalls: number) {
  const sms = Math.round(smsCount * RATES.sms.everyone);
  const calls = Math.round(answeredCalls * RATES.callMinute.everyone);
  return { sms, calls, total: sms + calls };
}
