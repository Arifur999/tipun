import type { Policy } from "@/copy/policy";
import { COMPANY } from "@/data/company";
import { POLICY, POLICY_GAPS } from "@/data/policy";
import { formatNumber } from "@/lib/format";
import { defineCopy, type Lang } from "@/lib/i18n";

const notice = (lang: Lang) => formatNumber(lang, POLICY.noticeDays);
const reopen = (lang: Lang) => formatNumber(lang, POLICY.reopenDays);
const months = (lang: Lang) => formatNumber(lang, POLICY.liabilityMonths);

/** The rules for using Tipun. A draft until POLICY_SINCE is set. */
export const termsCopy = defineCopy<Policy>({
  bn: {
    pageTitle: "ব্যবহারের শর্ত",
    text: "Tipun ব্যবহার করলে যে নিয়মগুলো মানতে হবে, সহজ ভাষায়।",
    parts: {
      agreement: {
        title: "এই শর্ত কার সাথে",
        text: `Tipun চালায় ${COMPANY.bn.nameAndAddress}। অ্যাকাউন্ট খুললে আপনি এই শর্ত, প্রাইভেসি পলিসি আর রিফান্ড পলিসি মেনে নিচ্ছেন।`,
        points: [
          "আপনার বয়স কমপক্ষে ১৮ হতে হবে।",
          "কোনো ব্যবসার হয়ে অ্যাকাউন্ট খুললে সেই ব্যবসার অনুমতি থাকতে হবে।",
          "বাংলা আর ইংরেজি লেখায় অমিল থাকলে বাংলাটাই ধরা হবে।",
        ],
      },
      account: {
        title: "আপনার অ্যাকাউন্ট",
        points: [
          "নাম, মোবাইল, NID আর ব্যবসার কাগজে সঠিক তথ্য দেবেন। অন্যের পরিচয়ে অ্যাকাউন্ট খোলা যাবে না।",
          "পাসওয়ার্ড, লগইনের কোড আর API key কাউকে দেবেন না। আমরা ফোন করে কখনো এগুলো চাই না।",
          "আপনার লগইন বা API key দিয়ে যা পাঠানো হয়, তার দায় আপনার।",
          "অন্য কেউ ঢুকেছে মনে হলে সাথে সাথে প্যানেলে “সব পাঠানো বন্ধ করুন” চাপুন, পাসওয়ার্ড বদলান আর আমাদের জানান।",
        ],
      },
      forbidden: {
        title: "যা পাঠানো যাবে না",
        text: "SMS, কল আর OTP, সবখানে একই নিয়ম।",
        points: [
          "হুমকি, ব্ল্যাকমেইল, গালি বা কাউকে হয়রানি",
          "প্রতারণা, যেমন মিথ্যা পুরস্কার বা চাকরি, কিংবা কারও PIN, OTP বা পাসওয়ার্ড চাওয়া",
          "ব্যাংক, বিকাশ, সরকারি অফিস বা অন্য কারও নাম ভাঙিয়ে কথা বলা",
          "জুয়া, মাদক, পর্নোগ্রাফি বা বাংলাদেশের আইনে নিষিদ্ধ অন্য কিছু",
          "গুজব, আর ধর্ম বা জাতি নিয়ে ঘৃণা বা উসকানি",
          "ক্ষতিকর লিংক, আর ছোট করা লিংক যেমন bit.ly",
          "যাঁরা অনুমতি দেননি, তাঁদের কাছে প্রচার",
        ],
      },
      breaking: {
        title: "নিয়ম ভাঙলে",
        text: "নিয়মের সাথে না মিললে লেখা বা রেকর্ডিং আটকে যেতে পারে, আর আপনাকে সতর্ক করা হতে পারে।",
        points: [
          "বারবার হলে আপনার সব পাঠানো বন্ধ হবে, অ্যাকাউন্ট ব্যানও হতে পারে।",
          "গুরুতর হলে আগে সতর্ক না করেই অ্যাকাউন্ট ব্যান হতে পারে।",
          "আইন অনুযায়ী পুলিশ বা আদালত চাইলে তথ্য দিতে হতে পারে।",
          "ভুল করে আটকানো হয়েছে মনে হলে আমাদের লিখুন।",
        ],
      },
      numbers: {
        title: "কাদের কাছে পাঠাবেন",
        points: [
          "যাঁদের নম্বর দেন, তাঁদের অনুমতি থাকতে হবে। কেনা বা চুরি করা তালিকা চলবে না।",
          "কে পাঠাচ্ছে, SMS বা কলে সেটা পরিষ্কার বলবেন।",
          "কেউ বন্ধ করতে বললে তাঁকে আর প্রচারের কিছু পাঠাবেন না।",
          "ক্যাম্পেইনের SMS আর কল, আর API দিয়ে করা কল, যায় শুধু সকাল ৯টা থেকে রাত ৯টার মধ্যে।",
          "কার নম্বর দেবেন আর কী পাঠাবেন, সেটা আপনি ঠিক করেন। তাই তাঁদের তথ্য ব্যবহারে আইন যা বলে, তা মানার দায়িত্বও আপনার।",
        ],
      },
      companies: {
        title: "সফটওয়্যার কোম্পানি হলে",
        points: [
          "নিজের ক্লায়েন্টদের হয়ে পাঠাতে পারবেন, নিজের দামে বিক্রিও করতে পারবেন।",
          "ক্লায়েন্ট কী পাঠাল, আমাদের কাছে তার দায় আপনার। তাদেরও এই শর্ত মানতে হবে।",
          "প্রতি ক্লায়েন্টের জন্য আলাদা API key রাখবেন, যাতে কোনটা কার পাঠানো বোঝা যায়।",
        ],
      },
      money: {
        title: "দাম আর ব্যালেন্স",
        points: [
          "আগে রিচার্জ, তারপর খরচ। এখনকার দাম ওয়েবসাইটের দামের পেজে আর প্যানেলে আছে। আপনার সাথে আলাদা দাম ঠিক হয়ে থাকলে সেটাই চলবে।",
          "একটা SMS-এ বাংলায় ৭০ বা ইংরেজিতে ১৬০ অক্ষর ধরে। লেখা এর চেয়ে লম্বা হলে কয়েকটা SMS-এর দাম লাগে, তখন প্রতিটায় ধরে বাংলায় ৬৭ বা ইংরেজিতে ১৫৩ অক্ষর।",
          "একটা কল সর্বোচ্চ ১ মিনিট চলে। কেউ ধরলে ১ মিনিটের দাম কাটে, না ধরলে কিছু কাটে না।",
          "নতুন দাম চালু হয় রাত ১২টায়, তার আগেই প্যানেলে দেখা যায়। যে ক্যাম্পেইন আগেই শুরু করেছেন, তার দাম বদলায় না।",
          "আলাদা করে মাসিক ফি ঠিক হয়ে থাকলে সেটা মাসে একবার কাটে, ওই মাসে প্রথম যে SMS, কল বা ক্যাম্পেইন শুরু করেন তার সাথে। যে মাসে কিছু শুরু করেননি, সে মাসে ফি নেই।",
          "ব্যালেন্সের মেয়াদ নেই। এই টাকা শুধু Tipun-এ খরচ করা যায়। এতে সুদ হয় না, অন্য অ্যাকাউন্টেও পাঠানো যায় না।",
          "কখন টাকা ফেরত আসে, রিফান্ড পলিসিতে লেখা আছে।",
        ],
      },
      area: {
        title: "এলাকা ধরে পাঠানো",
        points: [
          "কতজনের কাছে যাবে আর মোট কত লাগবে, আগে জানাই। আপনি রাজি হলে তবেই টাকা কাটে। আমরা যে দাম জানাই, সেটা ৭ দিন পর্যন্ত থাকে।",
          "যতজনের কাছে সত্যি যায়, দাম শুধু ততজনের।",
          "এলাকার সবার কাছে যাবে, এমন কথা আমরা দিই না। কারও নম্বরও আপনাকে দেওয়া হয় না।",
        ],
      },
      service: {
        title: "সার্ভিসের সীমা",
        points: [
          "SMS আর কল যায় মোবাইল অপারেটর আর অন্য কোম্পানির লাইন দিয়ে। তাই প্রতিটা SMS পৌঁছাবে বা ঠিক সময়ে যাবে, এমন নিশ্চয়তা দেওয়া যায় না।",
          "কারও জীবন বা বড় ক্ষতির ঝুঁকি থাকলে শুধু Tipun-এর ওপর ভরসা করবেন না।",
          "মেরামত বা নিরাপত্তার জন্য কিছুক্ষণ সবার পাঠানো থামাতে হতে পারে।",
          "দিনে কত পাঠানো যাবে, সেটা পরিচয় যাচাইয়ের ধাপের ওপর নির্ভর করে। সীমাগুলো প্যানেলে লেখা আছে।",
        ],
      },
      closing: {
        title: "অ্যাকাউন্ট বন্ধ করা",
        points: [
          "আপনি যেকোনো সময় প্যানেলের “নিরাপত্তা” পেজ থেকে অ্যাকাউন্ট বন্ধ করতে পারেন। আগে চলতে থাকা কাজ শেষ বা বাতিল হতে হবে।",
          `বন্ধ করার ${reopen("bn")} দিনের মধ্যে আমাদের লিখলে আবার চালু করা যায়।`,
          `আমরা Tipun বন্ধ করলে কমপক্ষে ${notice("bn")} দিন আগে জানাব।`,
          "ব্যালেন্সে টাকা থাকলে কী হবে, রিফান্ড পলিসিতে লেখা আছে।",
        ],
      },
      liability: {
        title: "কার দায় কতটুকু",
        points: [
          `আমাদের ভুলে আপনার ক্ষতি হলে আমরা সর্বোচ্চ ততটা দেব, যতটা আগের ${months("bn")} মাসে আপনি Tipun-এ খরচ করেছেন।`,
          "বিক্রি কমে যাওয়া বা সুনাম নষ্ট হওয়ার মতো পরোক্ষ ক্ষতির দায় আমরা নিই না।",
          "আপনি যা পাঠিয়েছেন, তার জন্য কেউ আমাদের কাছে ক্ষতিপূরণ চাইলে সেটা আপনাকে দিতে হবে।",
          "আইনে যে দায় এড়ানো যায় না, এই শর্তেও তা এড়ানো হচ্ছে না।",
        ],
      },
      law: {
        title: "আইন আর বিরোধ",
        text: `এই শর্ত বাংলাদেশের আইনে চলবে। সমস্যা হলে আগে আমাদের লিখুন, কথা বলে মেটানোর চেষ্টা করব। না মিটলে বিষয়টা ${POLICY_GAPS.bn.court} আদালতে যাবে।`,
      },
      changes: {
        title: "শর্ত বদলালে",
        text: `বড় কিছু বদলালে কমপক্ষে ${notice("bn")} দিন আগে SMS বা ইমেইলে জানাব। নতুন শর্ত না মানলে অ্যাকাউন্ট বন্ধ করে ব্যালেন্সের টাকা ফেরত চাইতে পারবেন। এরপরও ব্যবহার করলে ধরা হবে নতুন শর্ত মেনে নিয়েছেন।`,
      },
    },
  },
  en: {
    pageTitle: "Terms of use",
    text: "The rules for using Tipun, in plain words.",
    parts: {
      agreement: {
        title: "Who this is between",
        text: `Tipun is run by ${COMPANY.en.nameAndAddress}. By opening an account you agree to these terms, the privacy policy and the refund policy.`,
        points: [
          "You have to be at least 18 years old.",
          "If you open an account for a business, you need the permission of that business.",
          "If the Bangla and the English text differ, the Bangla one counts.",
        ],
      },
      account: {
        title: "Your account",
        points: [
          "Give your true name, mobile number, NID and business papers. Nobody may open an account as somebody else.",
          "Do not give your password, login codes or API keys to anyone. We never call you to ask for them.",
          "You are responsible for whatever is sent with your login or your API keys.",
          "If you think somebody else got in, press “Stop all sending” in the panel at once, change your password and tell us.",
        ],
      },
      forbidden: {
        title: "What you may not send",
        text: "The same rules hold for SMS, calls and OTP.",
        points: [
          "Threats, blackmail, abuse or harassment",
          "Scams, such as false prizes or jobs, or asking for anyone's PIN, OTP or password",
          "Speaking in the name of a bank, bKash, a government office or anybody else",
          "Gambling, drugs, pornography or anything else that is illegal in Bangladesh",
          "Rumours, and hate or incitement about religion or ethnicity",
          "Harmful links, and shortened ones such as bit.ly",
          "Advertising to people who did not agree to it",
        ],
      },
      breaking: {
        title: "If you break the rules",
        text: "A text or recording that does not fit these rules can be stopped, and you can get a warning.",
        points: [
          "If it happens again and again, all your sending is stopped and your account can be banned.",
          "In serious cases your account can be banned without a warning first.",
          "We may have to give information to the police or a court when the law asks for it.",
          "If you think something was stopped by mistake, write to us.",
        ],
      },
      numbers: {
        title: "Who you may send to",
        points: [
          "The people whose numbers you give us must have agreed to it. Bought or stolen lists are not allowed.",
          "Say clearly in the SMS or call who it is from.",
          "When someone asks you to stop, do not send them any more advertising.",
          "Campaign SMS and calls, and calls made through the API, go out only between 9 AM and 9 PM.",
          "You decide whose numbers you give us and what you send. So it is also up to you to do what the law asks for their data.",
        ],
      },
      companies: {
        title: "If you are a software company",
        points: [
          "You may send for your own clients and sell to them at your own price.",
          "Towards us, you are responsible for what your clients send. They have to follow these terms too.",
          "Keep a separate API key for every client, so that it is clear who sent what.",
        ],
      },
      money: {
        title: "Prices and balance",
        points: [
          "You recharge first and spend after that. Today's prices are on the pricing page of the website and in your panel. If we agreed on a price of your own, that one counts.",
          "One SMS holds 70 characters in Bangla or 160 in English. A longer text costs several SMS, each holding 67 characters in Bangla or 153 in English.",
          "A call lasts 1 minute at most. One that is answered costs 1 minute, one that is not costs nothing.",
          "New prices start at midnight and show in your panel before that. A campaign you started earlier keeps its price.",
          "If we agreed on a monthly fee with you, it is taken once a month, with the first SMS, call or campaign you start in that month. A month in which you start nothing is free.",
          "Your balance does not run out. It can only be spent on Tipun, earns no interest and cannot be moved to another account.",
          "The refund policy says when money comes back.",
        ],
      },
      area: {
        title: "Sending by area",
        points: [
          "We tell you first how many people it can reach and what it costs in all. Money is taken only after you say yes. A price stands for 7 days.",
          "You pay only for the people it really reached.",
          "We do not promise that everyone in an area gets it. You are not given anyone's number either.",
        ],
      },
      service: {
        title: "Limits of the service",
        points: [
          "SMS and calls go through the lines of mobile operators and other companies. So nobody can guarantee that every SMS arrives, or arrives on time.",
          "Do not rely on Tipun alone where a life or great damage is at stake.",
          "We may have to pause everyone's sending for a while, for repairs or for safety.",
          "How much you can send in a day depends on how far your identity check is. The limits are in your panel.",
        ],
      },
      closing: {
        title: "Closing an account",
        points: [
          "You can close your account at any time on the “Security” page of your panel. What is under way has to be finished or cancelled first.",
          `Write to us within ${reopen("en")} days and we open it again.`,
          `If we shut Tipun down, we tell you at least ${notice("en")} days ahead.`,
          "The refund policy says what happens to money left in your balance.",
        ],
      },
      liability: {
        title: "Who is liable for what",
        points: [
          `If you lose money through a mistake of ours, we pay at most what you spent on Tipun in the ${months("en")} months before.`,
          "We are not liable for indirect damage, such as lost sales or a damaged reputation.",
          "If anyone claims damages from us for something you sent, you have to pay them.",
          "These terms do not take away any liability that the law does not allow us to exclude.",
        ],
      },
      law: {
        title: "Law and disputes",
        text: `These terms follow the law of Bangladesh. If there is a problem, write to us first and we will try to settle it by talking. If that does not work, it goes to the courts of ${POLICY_GAPS.en.court}.`,
      },
      changes: {
        title: "When these terms change",
        text: `We tell you about big changes at least ${notice("en")} days ahead, by SMS or email. If you do not agree, you can close your account and ask for the money in your balance. If you go on using Tipun after that, we take it that you agree.`,
      },
    },
  },
});
