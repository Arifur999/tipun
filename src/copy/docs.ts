import { defineCopy } from "@/lib/i18n";

/** Words between backticks are shown as code. */
export const docsCopy = defineCopy({
  bn: {
    pageTitle: "API ডকস",
    description: "এক API দিয়ে SMS, OTP আর ভয়েস কল পাঠান। টেস্ট key দিয়ে ফ্রি মিলিয়ে নিন।",
    onThisPage: "এই পেজে",
    menu: { start: "শুরু", sms: "SMS পাঠানো", otp: "OTP", balance: "ব্যালেন্স", call: "ভয়েস কল", webhook: "Webhook", errors: "ভুলের কোড" },
    start: {
      text: "প্যানেলের “API key” পেজ থেকে একটা key নিন। `sk_test_` দিয়ে শুরু হলে টেস্ট: কিছুই আসলে যায় না, টাকাও কাটে না। `sk_live_` আসল, পরিচয় যাচাইয়ের পরে পাওয়া যায়। এটা শুধু আপনার দেওয়া সার্ভারের IP থেকে কাজ করে, আর দিনে আপনার ঠিক করা টাকার বেশি খরচ করে না। টেস্ট key দিয়ে দিনে ২,০০০টা রিকোয়েস্ট পাঠানো যায়, আর টেস্টের জিনিস ৩০ দিন পর মুছে যায়।",
      warningTitle: "key শুধু সার্ভারে রাখুন।",
      warning: "মোবাইল অ্যাপ বা ওয়েবপেজের কোডে রাখলে যে কেউ দেখে ফেলতে পারবে।",
    },
    sms: {
      reply: "উত্তরে যা পাবেন",
      repeat: "একই `Idempotency-Key` দিয়ে আবার পাঠালে দ্বিতীয়বার SMS যাবে না, টাকাও কাটবে না। এক নম্বরে দিনে সর্বোচ্চ ৫০টা SMS যায়।",
      status: "SMS টার কী হলো, `id` দিয়ে জেনে নিন। `status` হয় `queued`, `sent` বা `failed`। না গেলে টাকা ফেরত আসে।",
      offers:
        "অর্ডার, ডেলিভারি বা কোডের মতো দরকারি খবর যেকোনো সময় যায়। অফারের SMS প্যানেলের ক্যাম্পেইন থেকে পাঠান: সেটা শুধু সকাল ৯টা থেকে রাত ৯টায় যায়, আর যাঁরা SMS বন্ধ করেছেন তাঁদের কাছে যায় না।",
      sender:
        "ফোনে নম্বরের জায়গায় নিজের নাম দেখাতে `sender` এ নামটা দিন, যেমন `NUSRAT`। নামটা আগে আমরা চালু করি, ব্যবসার কাগজ যাচাইয়ের পর। না দিলে আমাদের নম্বর থেকে যায়।",
      test: "টেস্ট key দিয়ে 0000 এ শেষ হওয়া নম্বরে পাঠালে `failed` পাবেন। এভাবে সেই অবস্থাও মিলিয়ে নিতে পারবেন।",
    },
    otp: {
      text: "কোড বানানো, পাঠানো আর মেলানো আমরা করি। `length` ৪ থেকে ৮, `language` হয় `bn` বা `en`, আর `brand` না দিলে আপনার ব্যবসার নাম যায়। `brand`-এ লিংক বা ফোন নম্বর দেওয়া যায় না। আপনার ব্যবসার নামে এর কোনোটা থাকলে `brand` দিতেই হবে।",
      check: "মানুষটা যে কোড লিখলেন, সেটা মেলান",
      rules:
        "একটা কোড ৫ মিনিট চলে, একবারই কাজ করে, আর ৫ বার ভুল হলে বন্ধ হয়ে যায়। এক নম্বরে ১০ মিনিটে ৫টা আর দিনে ২০টার বেশি কোড যায় না। টেস্ট key দিয়ে কোড হয় 12345678-এর প্রথম সংখ্যাগুলো: ৬ সংখ্যার হলে 123456।",
      reasons:
        "না মিললে `reason` বলে কেন: `wrong_code`, `expired` (৫ মিনিট পার), `already_used` (আগেই কাজে লেগেছে) বা `too_many_tries` (৫ বার ভুল)। `wrong_code` ছাড়া বাকিগুলোতে নতুন কোড পাঠান।",
    },
    balance: "রিচার্জ করার সময় হলো কি না, নিজের সফটওয়্যার থেকেই দেখে নিন। টেস্ট key দিয়ে সবসময় 100.00 আসে।",
    call: {
      text: "কাউকে ফোনে একটা রেকর্ডিং শোনান, আর তিনি কোন বাটন চাপলেন জেনে নিন। `voice` হলো প্যানেলের “কলের রেকর্ডিং” পেজে দেওয়া নাম। কোন বাটনের মানে কী, `keys`-এ লিখুন। না দিলে তিনি শুধু শুনবেন।",
      status:
        "কলটার কী হলো, `id` দিয়ে জেনে নিন। `status` হয় `queued`, `calling`, `answered`, `no_answer` বা `failed`। কেউ না ধরলে টাকা ফেরত আসে। একটা কল সর্বোচ্চ ১ মিনিট চলে।",
      ended: "শেষ হলে webhook-এও এটা যায়। `key` হলো চাপা বাটন, আর `action` হলো তার জন্য আপনার লেখা শব্দ।",
      rules: "আসল কল যায় শুধু সকাল ৯টা থেকে রাত ৯টায়, এক নম্বরে দিনে সর্বোচ্চ ১০টা। যাঁরা আপনার ক্যাম্পেইন বন্ধ করেছেন, তাঁদের কাছে যায় না।",
      test: "টেস্ট key দিয়ে কারও ফোন বাজে না, তাই যেকোনো সময় যেকোনো `voice` নাম দিয়ে মিলিয়ে নিন। নম্বরের শেষ সংখ্যাটা আপনার `keys`-এ থাকলে সেটাই চাপা বাটন ধরা হয়। 0 দিয়ে শেষ হলে `no_answer`, আর 0000 দিয়ে শেষ হলে `failed`।",
    },
    webhook: {
      text: "ঘটনা ঘটলেই আপনার URL-এ একটা POST যাবে। URL টা প্যানেলের “API key” পেজে দিন।",
      events: [
        { name: "sms.sent", meaning: "আপনার সফটওয়্যারের SMS চলে গেছে" },
        { name: "sms.failed", meaning: "যায়নি, টাকা ফেরত এসেছে" },
        { name: "sms.reply", meaning: "ক্যাম্পেইনের SMS বা কলে কেউ উত্তর দিয়েছেন। `answer` হয় `confirmed`, `cancelled` বা `call_me`" },
        { name: "call.ended", meaning: "আপনার সফটওয়্যারের করা একটা কল শেষ হয়েছে" },
        { name: "webhook.test", meaning: "প্যানেলে “টেস্ট পাঠান” চেপেছেন" },
      ],
      check: "আমরাই পাঠিয়েছি কি না, মিলিয়ে নিন",
      checkText: "`X-Signature` এ সময় আর সই থাকে। `body` হবে রিকোয়েস্টের হুবহু লেখাটা, JSON খোলার আগে।",
      again:
        "200 থেকে 299 এর মধ্যে উত্তর না পেলে আমরা ১ দিন ধরে আরও সর্বোচ্চ ৬ বার পাঠাই। তারপরও না পৌঁছালে প্যানেলের “API key” পেজ থেকে ৩০ দিন পর্যন্ত আবার পাঠাতে পারবেন। তাই একই বার্তা দুবার আসতে পারে। `X-Event-Id` একই থাকলে দ্বিতীয়টা বাদ দিন। বার্তা আগে পরে আসতে পারে, কোনটা আগের তা `at` দেখে বুঝবেন।",
    },
    errors: {
      code: "কোড",
      meaning: "মানে",
      fix: "কী করবেন",
      sample: "কিছু ঠিক না থাকলে উত্তরটা এমন হয়। `error` আপনার কোডের জন্য, `message` আপনার জন্য।",
      rows: [
        { code: 400, meaning: "রিকোয়েস্টটা পড়া যায়নি (`bad_request`)", fix: "JSON টা ঠিক আছে কি না দেখে নিন" },
        { code: 401, meaning: "key ভুল বা বন্ধ", fix: "প্যানেল থেকে key দেখে নিন" },
        { code: 402, meaning: "ব্যালেন্স নেই, বা আজকের সীমা শেষ", fix: "রিচার্জ করুন, key-এর বা অ্যাকাউন্টের দিনের সীমা বাড়ান, বা ব্যবসার কাগজ যাচাই করান" },
        {
          code: 403,
          meaning:
            "এই IP অনুমোদিত না, পরিচয় যাচাই হয়নি, নামটা (sender) চালু নেই, সব পাঠানো বন্ধ করা আছে (`sending_stopped` হলে আপনি নিজে, `sending_held` হলে নিষেধ করা লেখার জন্য), অ্যাকাউন্ট বন্ধ (`account_suspended`), বা রাতে কল করতে চেয়েছেন",
          fix: "key-এর IP তালিকায় সার্ভারের IP যোগ করুন, NID যাচাই করান, বা “নিরাপত্তা” পেজে পাঠানো চালু করুন। `sending_held` বা `account_suspended` হলে আমাদের সাথে কথা বলুন। রাতে হলে `Retry-After` এ সকাল পর্যন্ত কত সেকেন্ড, লেখা থাকে",
        },
        { code: 404, meaning: "এই id পাওয়া গেল না", fix: "id আর key মিলিয়ে নিন। টেস্ট key শুধু টেস্টের জিনিস দেখে" },
        {
          code: 422,
          meaning:
            "`Content-Type: application/json` সহ JSON আসেনি, নম্বর বা লেখা ঠিক না, লেখাটা প্রতারণা বা হুমকির মতো, রেকর্ডিংটা অনুমোদিত না, তিনি আর কিছু পেতে চান না, বা একই `Idempotency-Key` অন্য রিকোয়েস্টে দিয়েছেন (`once_key_reused`)",
          fix: "উত্তরের message দেখে ঠিক করুন। ছোট করা লিংক, যেমন bit.ly, পাঠানো যায় না। `text_harmful` মানে হুমকি বা গালি আছে: এমন লেখা বারবার এলে অ্যাকাউন্ট ব্যান হতে পারে",
        },
        { code: 429, meaning: "সীমার বেশি রিকোয়েস্ট", fix: "`Retry-After` এ লেখা সেকেন্ড থেমে আবার পাঠান" },
        { code: 500, meaning: "আমাদের দিকে সমস্যা (`something_wrong`)", fix: "একটু পরে আবার পাঠান। বারবার হলে `request_id` সহ আমাদের জানান" },
        { code: 502, meaning: "OTP এর SMS পাঠানো গেল না, টাকা কাটেনি", fix: "একটু পরে আবার পাঠান" },
        { code: 503, meaning: "আমরা কিছুক্ষণের জন্য থেমে আছি, বা কল চালু নেই", fix: "কয়েক মিনিট পরে আবার পাঠান" },
      ],
    },
  },
  en: {
    pageTitle: "API docs",
    description: "Send SMS, OTP and voice calls with one API. Connect for free with a test key.",
    onThisPage: "On this page",
    menu: { start: "Getting started", sms: "Sending SMS", otp: "OTP", balance: "Balance", call: "Voice call", webhook: "Webhook", errors: "Error codes" },
    start: {
      text: "Get a key from the “API keys” page in your panel. A key that starts with `sk_test_` is for testing: nothing is really sent and nothing is charged. A key that starts with `sk_live_` is live, and you get one after your identity is checked. It works only from the server IP you name, and spends no more in a day than you allow. A test key can send 2,000 requests a day, and what it made is deleted after 30 days.",
      warningTitle: "Keep your key on your server only.",
      warning: "If you put it in a mobile app or in web page code, anyone can find it.",
    },
    sms: {
      reply: "What you get back",
      repeat:
        "If you send again with the same `Idempotency-Key`, the SMS does not go out twice and you are not charged twice. One number gets at most 50 SMS a day.",
      status: "Use the `id` to see what became of the SMS. The `status` is `queued`, `sent` or `failed`. When it failed, you get your money back.",
      offers:
        "News someone waits for, such as an order, a delivery or a code, goes out at any time. Send offers as a campaign from your panel: those go out only from 9 AM to 9 PM, and not to people who asked to stop.",
      sender:
        "To show your own name in place of a number, write it in `sender`, for example `NUSRAT`. We turn the name on first, once your business papers are checked. Without it, the SMS goes out from our number.",
      test: "With a test key, an SMS to a number that ends in 0000 becomes `failed`, so you can try that too.",
    },
    otp: {
      text: "We make, send and check the code. `length` is 4 to 8, `language` is `bn` or `en`, and without a `brand` we use the name of your business. A `brand` cannot hold a link or a phone number. If the name of your business has one, a `brand` is needed.",
      check: "Check the code the person typed",
      rules:
        "A code works for 5 minutes, works once, and closes after 5 wrong tries. One number gets at most 5 codes in 10 minutes and 20 a day. With a test key the code is the first digits of 12345678, so 123456 for a code of 6.",
      reasons:
        "When it does not match, `reason` says why: `wrong_code`, `expired` (5 minutes are over), `already_used` or `too_many_tries` (5 wrong ones). Send a new code for all of them but `wrong_code`.",
    },
    balance: "Let your own software see when it is time to recharge. With a test key it is always 100.00.",
    call: {
      text: "Play a recording to someone on the phone and learn which key they pressed. `voice` is the name you gave it on the “Call recordings” page in your panel. Say in `keys` what each key means. Without it, the person only listens.",
      status:
        "Use the `id` to see what became of the call. The `status` is `queued`, `calling`, `answered`, `no_answer` or `failed`. When nobody answers, you get your money back. A call lasts 1 minute at most.",
      ended: "Your webhook gets this too when the call is over. `key` is the key they pressed, and `action` is the word you gave it.",
      rules: "Real calls go out only from 9 AM to 9 PM, to one number up to 10 times a day, and not to people who stopped your campaigns.",
      test: "With a test key no phone rings, so you can try it at any hour with any `voice` name. The last digit of the number counts as the key that was pressed, if it is one of your `keys`. A number that ends in 0 gives `no_answer`, and one that ends in 0000 gives `failed`.",
    },
    webhook: {
      text: "When something happens, we send a POST to your URL. Set the URL on the “API keys” page in your panel.",
      events: [
        { name: "sms.sent", meaning: "An SMS from your software went out" },
        { name: "sms.failed", meaning: "It did not go out, and you got your money back" },
        { name: "sms.reply", meaning: "Someone answered the SMS or the call of a campaign. The `answer` is `confirmed`, `cancelled` or `call_me`" },
        { name: "call.ended", meaning: "A call your software made is over" },
        { name: "webhook.test", meaning: "You pressed “Send a test” in your panel" },
      ],
      check: "Make sure it came from us",
      checkText: "`X-Signature` holds the time and the signature. `body` is the exact text of the request, before you read the JSON.",
      again:
        "Without an answer from 200 to 299 we send it up to 6 more times within a day. After that you can send it again for 30 days from the “API keys” page in your panel. So the same message can arrive twice. When the `X-Event-Id` is the same, skip the second one. Messages can arrive in another order, so go by the `at`.",
    },
    errors: {
      code: "Code",
      meaning: "Meaning",
      fix: "What to do",
      sample: "When something is not right, the reply looks like this. `error` is for your code, `message` is for you.",
      rows: [
        { code: 400, meaning: "We could not read the request (`bad_request`)", fix: "Check that the JSON is complete" },
        { code: 401, meaning: "The key is wrong or turned off", fix: "Look up the key in your panel" },
        {
          code: 402,
          meaning: "No balance left, or a limit for today is reached",
          fix: "Recharge, raise the daily limit of the key or the account, or have your business papers checked",
        },
        {
          code: 403,
          meaning:
            "This IP is not allowed, your identity is not checked, the sender name is not turned on, all sending is stopped (`sending_stopped` when you did it, `sending_held` when it was for texts that are not allowed), the account is suspended (`account_suspended`), or you tried to call at night",
          fix: "Add your server's IP to the key's IP list, have your NID checked, or turn sending on again on the “Security” page. With `sending_held` or `account_suspended`, talk to us. At night, `Retry-After` says how many seconds are left until morning",
        },
        { code: 404, meaning: "We do not know this id", fix: "Check the id and the key. A test key sees only what test keys made" },
        {
          code: 422,
          meaning:
            "The body did not come as JSON with `Content-Type: application/json`, the number or text is not right, the text looks like a scam or a threat, the recording is not approved, the person asked to get nothing more, or the same `Idempotency-Key` came with a different request (`once_key_reused`)",
          fix: "Read the message in the reply and fix it. Shortened links such as bit.ly are not allowed. `text_harmful` means a threat or abuse: if such texts keep coming, the account can be banned",
        },
        { code: 429, meaning: "Too many requests", fix: "Wait for the seconds in `Retry-After`, then send again" },
        {
          code: 500,
          meaning: "Something went wrong on our side (`something_wrong`)",
          fix: "Send again in a moment. If it keeps happening, tell us the `request_id`",
        },
        { code: 502, meaning: "The SMS with the code could not be sent and cost nothing", fix: "Send again in a moment" },
        { code: 503, meaning: "We are paused for a while, or calls are not on", fix: "Send again in a few minutes" },
      ],
    },
  },
});
