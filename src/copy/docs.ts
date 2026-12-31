import { defineCopy } from "@/lib/i18n";

/** Words between backticks are shown as code. */
export const docsCopy = defineCopy({
  bn: {
    pageTitle: "API ডকস",
    description: "এক API দিয়ে SMS, OTP আর ভয়েস কল পাঠান। টেস্ট key দিয়ে ফ্রি মিলিয়ে নিন।",
    onThisPage: "এই পেজে",
    menu: { start: "শুরু", sms: "SMS পাঠানো", otp: "OTP", call: "ভয়েস কল", webhook: "Webhook", errors: "ভুলের কোড" },
    start: {
      text: "প্যানেলের “API key” পেজ থেকে একটা key নিন। `sk_test_` দিয়ে শুরু হলে টেস্ট: কিছুই আসলে যায় না, টাকাও কাটে না। `sk_live_` আসল, পরিচয় যাচাইয়ের পরে পাওয়া যায়।",
      warningTitle: "key শুধু সার্ভারে রাখুন।",
      warning: "মোবাইল অ্যাপ বা ওয়েবপেজের কোডে রাখলে যে কেউ দেখে ফেলতে পারবে।",
    },
    sms: { reply: "উত্তরে যা পাবেন", repeat: "একই `Idempotency-Key` দিয়ে আবার পাঠালে দ্বিতীয়বার SMS যাবে না, টাকাও কাটবে না।" },
    otp: "কোড বানানো, পাঠানো আর মেলানো আমরা করি। SMS না পৌঁছালে কল করে কোড বলে দেওয়া যায়।",
    call: "প্যানেলে অনুমোদিত অডিওর নাম দিন। কাস্টমার কোন বাটন চাপলে কী হবে, `keys`-এ লিখুন।",
    webhook: "ঘটনা ঘটলেই আপনার URL-এ এটা যাবে। `X-Signature` মিলিয়ে নিন, তাহলে বুঝবেন আমরাই পাঠিয়েছি।",
    errors: {
      code: "কোড",
      meaning: "মানে",
      fix: "কী করবেন",
      rows: [
        { code: 401, meaning: "key ভুল বা বন্ধ", fix: "প্যানেল থেকে key দেখে নিন" },
        { code: 402, meaning: "ব্যালেন্স নেই", fix: "রিচার্জ করুন" },
        { code: 403, meaning: "এই IP অনুমোদিত না", fix: "key-এর IP তালিকায় সার্ভারের IP যোগ করুন" },
        { code: 422, meaning: "নম্বর বা লেখা ঠিক না", fix: "উত্তরের message দেখে ঠিক করুন" },
        { code: 429, meaning: "সীমার বেশি রিকোয়েস্ট", fix: "একটু থেমে আবার পাঠান" },
      ],
    },
  },
  en: {
    pageTitle: "API docs",
    description: "Send SMS, OTP and voice calls with one API. Connect for free with a test key.",
    onThisPage: "On this page",
    menu: { start: "Getting started", sms: "Sending SMS", otp: "OTP", call: "Voice call", webhook: "Webhook", errors: "Error codes" },
    start: {
      text: "Get a key from the “API keys” page in your panel. A key that starts with `sk_test_` is for testing: nothing is really sent and nothing is charged. A key that starts with `sk_live_` is live, and you get one after your identity is checked.",
      warningTitle: "Keep your key on your server only.",
      warning: "If you put it in a mobile app or in web page code, anyone can find it.",
    },
    sms: {
      reply: "What you get back",
      repeat: "If you send again with the same `Idempotency-Key`, the SMS does not go out twice and you are not charged twice.",
    },
    otp: "We make, send and check the code. If the SMS does not arrive, a call can read the code out.",
    call: "Use the name of an audio file approved in your panel. Say what each button does in `keys`.",
    webhook: "When something happens, we send this to your URL. Check the `X-Signature` to be sure it came from us.",
    errors: {
      code: "Code",
      meaning: "Meaning",
      fix: "What to do",
      rows: [
        { code: 401, meaning: "The key is wrong or turned off", fix: "Look up the key in your panel" },
        { code: 402, meaning: "No balance left", fix: "Recharge" },
        { code: 403, meaning: "This IP is not allowed", fix: "Add your server's IP to the key's IP list" },
        { code: 422, meaning: "The number or text is not right", fix: "Read the message in the reply and fix it" },
        { code: 429, meaning: "Too many requests", fix: "Wait a little and send again" },
      ],
    },
  },
});
