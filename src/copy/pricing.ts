import { defineCopy } from "@/lib/i18n";

export const pricingCopy = defineCopy({
  bn: {
    pageTitle: "দাম",
    title: "দাম একদম খোলাখুলি",
    text: "রিচার্জ করুন, যতটুকু পাঠাবেন ততটুকুই কাটবে। কল কেউ না ধরলে টাকা কাটে না।",
    calculator: {
      title: "আপনার মাসে কত লাগবে",
      sms: "মাসে কত SMS পাঠাবেন",
      calls: "মাসে কত কল ধরা হবে",
      unit: "টি",
      note: "সাধারণ SMS এর দামে, প্রতি মেসেজ একটা SMS আর প্রতি কল ১ মিনিটের মধ্যে ধরে হিসাব।",
      total: "মাসে আনুমানিক",
      smsPart: "SMS",
      callPart: "কল",
      button: "ফ্রি অ্যাকাউন্ট খুলুন",
    },
    table: {
      title: "রেট তালিকা",
      service: "সার্ভিস",
      everyone: "সবার জন্য",
      company: "সফটওয়্যার কোম্পানি",
      volume: "মাসে ৫ লাখের বেশি",
      sms: "SMS",
      brandSms: "ব্র্যান্ডের নামে SMS",
      callMinute: "ভয়েস কল, প্রতি মিনিট",
      monthly: "মাসিক ফি",
      byAgreement: "কথা বলে ঠিক",
      note: "বাংলা SMS ৭০ অক্ষর পর্যন্ত একটি SMS ধরা হয়, ইংরেজি ১৬০ অক্ষর পর্যন্ত। একটা কল সর্বোচ্চ ১ মিনিট চলে, ধরলে ১ মিনিটের দাম কাটে। VAT: [চূড়ান্ত হিসাব বসবে]।",
    },
    self: { title: "নিজের জন্য", items: ["প্যানেল থেকে SMS, কল আর ক্যাম্পেইন", "API key আর webhook", "দৈনিক খরচের সীমা"] },
    company: {
      title: "সফটওয়্যার কোম্পানির জন্য",
      items: ["কম রেট, নিজের দামে ক্লায়েন্টকে বিক্রি", "প্রতি ক্লায়েন্টের আলাদা key, limit আর হিসাব", "প্রতি ক্লায়েন্টের আলাদা রিপোর্ট"],
    },
  },
  en: {
    pageTitle: "Pricing",
    title: "Every price, out in the open",
    text: "Recharge, and we take only for what you send. A call nobody answers costs nothing.",
    calculator: {
      title: "How much will you need a month?",
      sms: "SMS per month",
      calls: "Answered calls per month",
      unit: "",
      note: "Counted at the plain SMS price, with one SMS per message and each call ending within 1 minute.",
      total: "Estimate per month",
      smsPart: "SMS",
      callPart: "calls",
      button: "Open a free account",
    },
    table: {
      title: "Rates",
      service: "Service",
      everyone: "Everyone",
      company: "Software company",
      volume: "Over 500,000 a month",
      sms: "SMS",
      brandSms: "SMS in your brand name",
      callMinute: "Voice call, per minute",
      monthly: "Monthly fee",
      byAgreement: "By agreement",
      note: "A Bangla SMS holds up to 70 characters, an English one up to 160. A call lasts 1 minute at most, and one that is answered costs 1 minute. VAT: [final figure goes here].",
    },
    self: { title: "For yourself", items: ["SMS, calls and campaigns from the panel", "API keys and webhooks", "A daily spending limit"] },
    company: {
      title: "For software companies",
      items: ["Lower rates, sell to clients at your own price", "A separate key, limit and account for every client", "A separate report for every client"],
    },
  },
});

export type PricingCopy = (typeof pricingCopy)["bn"];
