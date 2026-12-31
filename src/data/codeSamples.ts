import { RATES } from "@/data/rates";
import type { Lang } from "@/lib/i18n";

const HOST = "https://api.yourdomain.com/v1";
const PARCEL: Record<Lang, string> = { bn: "আপনার পার্সেল আজ পৌঁছাবে।", en: "Your parcel arrives today." };

/** A curl command the way a developer would paste it into a terminal. Without a body it is a GET. */
function curl(path: string, body?: string, extraHeader?: string, key = "sk_test_...") {
  const headers = [`Authorization: Bearer ${key}`, ...(extraHeader ? [extraHeader] : []), ...(body ? ["Content-Type: application/json"] : [])];
  return [`curl ${HOST}/${path}`, ...headers.map((header) => `  -H "${header}"`), ...(body ? [`  -d '${body}'`] : [])].join(" \\\n");
}

const CALL = '{\n    "to": "017XXXXXXXX",\n    "voice": "order-confirm",\n    "keys": { "1": "confirm", "2": "cancel" }\n  }';

const curlLive = (path: string, body: string) => curl(path, body, undefined, "sk_live_...");

/** The three short samples on the home page, with a live key because they show the price. */
export const homeSamples = (lang: Lang) => ({
  sms: {
    request: curlLive("sms", `{\n    "to": "017XXXXXXXX",\n    "text": "${PARCEL[lang]}"\n  }`),
    reply: `{ "id": "sms_81f2...", "status": "queued", "cost": "${RATES.sms.everyone.toFixed(2)}" }`,
  },
  otp: {
    request: curlLive("otp", '{\n    "to": "017XXXXXXXX",\n    "length": 6\n  }'),
    reply: '{ "id": "otp_4c90...", "status": "sent", "expires_in": 300 }',
  },
  call: {
    request: curlLive("calls", CALL),
    reply: `{ "id": "call_7be1...", "status": "queued", "cost": "${RATES.callMinute.everyone.toFixed(2)}" }`,
  },
});

/** Checks the X-Signature header. During a change of the secret there are two signatures, and one of them has to match. */
const CHECK_SIGNATURE = `import { createHmac, timingSafeEqual } from "node:crypto";

function isFromTipun(body, header, secret) {
  const [time, ...signatures] = header.split(",");
  const seconds = time.slice(2);
  if (!(Math.abs(Date.now() / 1000 - seconds) < 300)) return false;

  const hash = createHmac("sha256", secret).update(seconds + "." + body).digest("hex");
  const right = Buffer.from("v1=" + hash);
  return signatures.some((signature) => {
    const given = Buffer.from(signature);
    return given.length === right.length && timingSafeEqual(given, right);
  });
}`;

/** The longer samples on the docs page. */
export const docsSamples = (lang: Lang) => ({
  sms: curl("sms", `{ "to": "017XXXXXXXX", "text": "${PARCEL[lang]}" }`, "Idempotency-Key: order-1042"),
  smsReply: '{\n  "id": "sms_test_8f21...",\n  "status": "queued",\n  "to": "017XXXXXXXX",\n  "parts": 1,\n  "cost": "0.00"\n}',
  smsGet: curl("sms/sms_test_8f21..."),
  otp: curl("otp", '{ "to": "017XXXXXXXX", "length": 6, "language": "bn", "brand": "Nusrat Fashion" }'),
  otpReply: '{ "id": "otp_test_31c7...", "status": "sent", "expires_in": 300 }',
  verify: curl("otp/verify", '{ "id": "otp_test_31c7...", "code": "123456" }'),
  verifyReply: '{ "valid": true }\n\n{ "valid": false, "reason": "wrong_code", "tries_left": 4 }',
  balance: `${curl("balance")}\n\n{ "balance": "100.00" }`,
  call: curl("calls", CALL, "Idempotency-Key: order-1042-call"),
  callReply:
    '{\n  "id": "call_test_7be1...",\n  "status": "queued",\n  "to": "017XXXXXXXX",\n  "key": null,\n  "action": null,\n  "seconds": null,\n  "cost": "0.00"\n}',
  callGet: curl("calls/call_test_7be1..."),
  callEnded: `{
  "event": "call.ended",
  "id": "call_7be1...",
  "status": "answered",
  "to": "017XXXXXXXX",
  "key": "1",
  "action": "confirm",
  "seconds": 21,
  "cost": "${RATES.callMinute.everyone.toFixed(2)}",
  "at": "2027-01-15T09:32:00.000Z"
}`,
  webhook: '{\n  "event": "sms.sent",\n  "id": "sms_8f21...",\n  "to": "017XXXXXXXX",\n  "at": "2027-01-15T09:30:00.000Z"\n}',
  checkSignature: CHECK_SIGNATURE,
  error: '{\n  "error": "validation_failed",\n  "message": "to must be a Bangladeshi mobile number, like 01712345678",\n  "request_id": "0b1c..."\n}',
});
