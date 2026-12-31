import { defineCopy } from "@/lib/i18n";

/** The page behind the link in an SMS. Many people who read it have never heard of Tipun. */
export const replyCopy = defineCopy({
  bn: {
    pageTitle: "আপনার উত্তর দিন",
    from: "{business} আপনাকে এই SMS পাঠিয়েছে",
    ask: "আপনার উত্তর কী?",
    yes: "হ্যাঁ, কনফার্ম",
    no: "না, বাতিল",
    CONFIRMED: "ধন্যবাদ। আপনি কনফার্ম করেছেন।",
    CANCELLED: "ঠিক আছে। আপনি বাতিল করেছেন।",
    CALL_ME: "আপনি তাঁদের ফোন চেয়েছেন।",
    told: "{business} আপনার উত্তর দেখতে পাচ্ছে। মন বদলালে আবার চাপুন।",
    stopTitle: "এদের আর SMS চান না?",
    stop: "SMS বন্ধ করুন",
    stopped: "বন্ধ করা হয়েছে। {business} আর কোনো ক্যাম্পেইনের SMS বা কল পাঠাতে পারবে না।",
    allow: "আবার চালু করুন",
    safe: "এই পেজে কখনো পাসওয়ার্ড, পিন বা OTP চাওয়া হয় না।",
    expiredTitle: "এই লিংক আর চলছে না",
    expiredText: "SMS টা যারা পাঠিয়েছে, সরাসরি তাদের সাথে কথা বলুন।",
    by: "Tipun দিয়ে পাঠানো",
    language: "ভাষা",
  },
  en: {
    pageTitle: "Give your answer",
    from: "{business} sent you this SMS",
    ask: "What is your answer?",
    yes: "Yes, confirm",
    no: "No, cancel",
    CONFIRMED: "Thank you. You confirmed.",
    CANCELLED: "All right. You cancelled.",
    CALL_ME: "You asked them to call you.",
    told: "{business} can see your answer. Press again if you change your mind.",
    stopTitle: "No more SMS from them?",
    stop: "Stop the SMS",
    stopped: "Stopped. {business} cannot send you campaign SMS or calls any more.",
    allow: "Allow them again",
    safe: "This page never asks for a password, PIN or OTP.",
    expiredTitle: "This link no longer works",
    expiredText: "Please talk to the people who sent you the SMS.",
    by: "Sent with Tipun",
    language: "Language",
  },
});

export type ReplyCopy = (typeof replyCopy)["bn"];
