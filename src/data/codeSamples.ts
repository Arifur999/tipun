import { RATES } from "@/data/rates";
import type { Lang } from "@/lib/i18n";

const HOST = "https://api.yourdomain.com/v1";
const PARCEL: Record<Lang, string> = { bn: "আপনার পার্সেল আজ পৌঁছাবে।", en: "Your parcel arrives today." };

/** A curl command the way a developer would paste it into a terminal. */
function curl(path: string, body: string, extraHeader?: string) {
  const headers = ["Authorization: Bearer sk_test_...", ...(extraHeader ? [extraHeader] : []), "Content-Type: application/json"];
  return [`curl ${HOST}/${path}`, ...headers.map((header) => `  -H "${header}"`), `  -d '${body}'`].join(" \\\n");
}

/** The three short samples on the home page. */
export const homeSamples = (lang: Lang) => ({
  sms: {
    request: curl("sms", `{\n    "to": "017XXXXXXXX",\n    "text": "${PARCEL[lang]}"\n  }`),
    reply: `{ "id": "sms_81f2", "status": "queued", "cost": ${RATES.sms.everyone.toFixed(2)} }`,
  },
  otp: {
    request: curl("otp", '{\n    "to": "017XXXXXXXX",\n    "length": 6,\n    "fallback": "call"\n  }'),
    reply: '{ "id": "otp_4c90", "status": "queued", "expires_in": 300 }',
  },
  call: {
    request: curl("calls", '{\n    "to": "017XXXXXXXX",\n    "voice": "order-confirm",\n    "keys": { "1": "confirm", "2": "cancel" }\n  }'),
    reply: `{ "id": "call_7be1", "status": "queued", "max_cost": ${RATES.callMinute.everyone.toFixed(2)} }`,
  },
});

/** The longer samples on the docs page. */
export const docsSamples = (lang: Lang) => ({
  sms: curl("sms", `{ "to": "017XXXXXXXX", "text": "${PARCEL[lang]}" }`, "Idempotency-Key: order-1042"),
  smsReply: '{\n  "id": "msg_test_8f21",\n  "status": "queued",\n  "parts": 1,\n  "cost": 0.00\n}',
  otp: `${curl("otp", '{ "to": "017XXXXXXXX", "length": 6, "fallback": "call" }')}\n\n${curl("otp/verify", '{ "id": "otp_test_31c7", "code": "482913" }')}`,
  call: curl("calls", '{\n    "to": "017XXXXXXXX",\n    "voice": "order-confirm",\n    "keys": { "1": "confirm", "2": "cancel" }\n  }'),
  webhook: '{\n  "event": "call.key_pressed",\n  "id": "call_test_55a0",\n  "to": "017XXXXXXXX",\n  "key": "1",\n  "action": "confirm"\n}',
});
