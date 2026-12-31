import { RATES } from "@/data/rates";
import { formatRate, formatTaka } from "@/lib/format";
import { defineCopy, type Lang } from "@/lib/i18n";

/** The sample campaign: 500 orders, 290 calls, 214 of them answered for up to a minute. */
const SAMPLE = { orders: 500, answered: 214 };
const sampleCost = (lang: Lang) => formatRate(lang, SAMPLE.orders * RATES.sms.everyone + SAMPLE.answered * RATES.callMinute.everyone);
/** What it would cost if nobody replied and everybody took the call. */
const sampleLimit = (lang: Lang) => formatTaka(lang, SAMPLE.orders * (RATES.sms.everyone + RATES.callMinute.everyone));
const callRate = (lang: Lang) => formatRate(lang, RATES.callMinute.everyone);

interface Step {
  when: string;
  title: string;
  note: string;
  /** Share of the 500 orders, drawn as a bar */
  percent: number;
}

interface NotebookLine {
  name: string;
  result: string;
  good?: boolean;
}

export interface Question {
  ask: string;
  answer: string;
}

interface HomeCopy {
  hero: {
    title: string;
    titleRest: [string, string];
    text: string;
    signup: string;
    api: string;
    note: string;
    photoAlt: string;
    smsTime: string;
    smsText: string;
    wait: string;
    callTitle: string;
    callTime: string;
    callText: string;
    callTextEnd: string;
    doneKey: string;
    doneText: string;
  };
  overview: { title: string; text: string; points: string[]; screenAlt: string; phoneAlt: string; caption: string };
  notebook: { heading: string; lines: NotebookLine[]; left: string; leftCount: string; title: string; text: string; button: string };
  followUp: { title: string; titleHand: string; text: string; photoAlt: string; steps: Step[] };
  uses: { title: string; shop: UseCopy; courier: UseCopy; area: UseCopy };
  area: {
    title: string;
    titleHand: string;
    text: string;
    honest: string;
    button: string;
    sample: { title: string; rows: { name: string; value: string }[]; message: string };
  };
  developers: { title: string; points: string[]; docs: string; rates: string; tabsLabel: string; tabs: { sms: string; otp: string; call: string } };
  rates: { title: string; button: string; sms: RateCopy; call: RateCopy; brand: RateCopy };
  safety: { title: string; points: string[]; screenAlt: string };
  questions: { title: string; whatsapp: string; items: Question[] };
  start: { title: string; titleHand: string; titleEnd: string; text: string; signup: string; login: string; photoAlt: string };
}

interface UseCopy {
  who: string;
  message: string;
  photoAlt: string;
}

interface RateCopy {
  name: string;
  unit: string;
}

export const homeCopy = defineCopy<HomeCopy>({
  bn: {
    hero: {
      title: "SMS-এ সাড়া নেই?",
      titleRest: ["কল যাবে", "নিজে থেকেই"],
      text: "এক প্যানেল থেকে SMS, কল আর OTP পাঠান। যে সাড়া দিল না, সিস্টেম শুধু তাকেই কল করবে। চাইলে API দিয়ে নিজের সফটওয়্যারেও বসাতে পারবেন।",
      signup: "ফ্রি অ্যাকাউন্ট খুলুন",
      api: "API দেখুন",
      note: "টেস্ট মোড ফ্রি। টাকা দিতে হবে শুধু আসল SMS আর কলের জন্য।",
      photoAlt: "টি-শার্ট পরা একজন ক্রেতা ফোনে কথা বলছেন",
      smsTime: "সকাল ১০টা",
      smsText: "নুসরাত ফ্যাশন: ১,২৫০ টাকার অর্ডার কনফার্ম করতে লিংকে চাপুন।",
      wait: "২ ঘণ্টায় সাড়া নেই",
      callTitle: "কল চলছে",
      callTime: "দুপুর ১২টা",
      callText: "“অর্ডার রাখতে ১ চাপুন,",
      callTextEnd: "বাতিল করতে ২।”",
      doneKey: "১",
      doneText: "চাপলেন, অর্ডার কনফার্ম",
    },
    overview: {
      title: "কী গেল, কে সাড়া দিল, কত খরচ হলো",
      text: "দোকানে বসে বা রাস্তায়, লগইন করলেই আজকের হিসাব সামনে।",
      points: ["দিনের খরচের সীমা নিজে ঠিক করবেন", "কে ১ চাপল, কে বাতিল করল, নাম ধরে দেখা যাবে", "যে কল কেউ ধরেনি, তার টাকা কাটবে না"],
      screenAlt: "Furnify-র ড্যাশবোর্ড: নিট লাভ, মোট ক্রয়, বিক্রয়, খরচ আর শীর্ষ কাস্টমার",
      phoneAlt: "ফোনে Furnify-র ড্যাশবোর্ড",
      caption: "ছবিতে Furnify, আমাদেরই সফটওয়্যার। সব নমুনা তথ্য।",
    },
    notebook: {
      heading: "আজকের অর্ডার, ফোন করতে হবে",
      lines: [
        { name: "রহিমা আপা, মিরপুর", result: "ধরেননি" },
        { name: "কামাল ভাই, উত্তরা", result: "নম্বর বন্ধ" },
        { name: "সাদিয়া, খুলনা", result: "পরে দিতে বলেছেন" },
        { name: "তানভীর, সিলেট", result: "কনফার্ম", good: true },
        { name: "মিতু, বগুড়া", result: "পার্সেল ফেরত" },
      ],
      left: "বাকি আছে",
      leftCount: "৪৯৫ জন",
      title: "একজন একজন করে ফোন দিয়ে দিন শেষ?",
      text: "কে ধরল, কে ধরল না, খাতায় লিখে রাখা যায় না। ভুলে পাঠানো পার্সেল ফেরত এলে দুই দিকের ভাড়াই যায়।",
      button: "এই কাজটা সিস্টেমকে দিন",
    },
    followUp: {
      title: "আগে SMS। সাড়া না দিলে",
      titleHand: "তবেই কল",
      text: "৫০০ অর্ডারের একটা নমুনা ক্যাম্পেইন। স্মার্টফোন না থাকলেও চলবে, বাটন ফোনেই ১ চেপে উত্তর দেওয়া যায়।",
      photoAlt: "হাতে ধরা বাটন ফোন, পর্দায় Messages লেখা",
      steps: [
        { when: "সকাল ১০টা", title: "৫০০ জনকে SMS গেল", note: "লিংকে চাপলেই অর্ডার কনফার্ম", percent: 100 },
        { when: "দুপুর ১২টা", title: "২১০ জন কনফার্ম করেছেন", note: "তাঁদের আর ফোন করা হবে না", percent: 42 },
        { when: "তারপর", title: "বাকি ২৯০ জনকে কল", note: "১ চাপলে কনফার্ম, ২ চাপলে বাতিল, ৩ চাপলে আপনার ফোন চান", percent: 58 },
        {
          when: "দিন শেষে",
          title: `৩৭৮ জন কনফার্ম, খরচ ${sampleCost("bn")}`,
          note: `শুরুর আগেই দেখিয়েছিল সর্বোচ্চ ${sampleLimit("bn")}। যা বাঁচল, ব্যালেন্সে ফেরত।`,
          percent: 75.6,
        },
      ],
    },
    uses: {
      title: "আপনার ব্যবসায় কী পাঠাবেন",
      shop: {
        who: "অনলাইন শপ, কল",
        message: "১,২৫০ টাকার অর্ডার কনফার্ম করতে ১ চাপুন, বাতিল করতে ২ চাপুন।",
        photoAlt: "কাপড়ের দোকানে জামা দেখছেন ক্রেতা",
      },
      courier: { who: "কুরিয়ার, SMS", message: "আপনার পার্সেল আজ বিকেলের মধ্যে পৌঁছাবে।", photoAlt: "ঢাকার রাস্তায় রিকশা" },
      area: {
        who: "এলাকার সেবা, SMS",
        message: "কাল সকাল ১০টা থেকে ২টা পর্যন্ত আপনার এলাকায় পানি থাকবে না।",
        photoAlt: "পুরান ঢাকার ব্যস্ত রাস্তা, রিকশার সারি",
      },
    },
    area: {
      title: "নম্বর নেই? শুধু",
      titleHand: "এলাকার নাম বলুন",
      text: "ধরুন সোনাইমুড়ীতে নতুন দোকান খুলেছেন, কিন্তু সেখানকার কারো নম্বর নেই। এলাকা আর লেখা দিন। কতজনের কাছে যাবে আর মোট কত লাগবে, আগে জানাব। রাজি হলে তবেই টাকা কাটবে।",
      honest: "এলাকার সবার কাছে যাবে, এমন কথা দেওয়া যায় না। যতজনের কাছে সত্যি যাবে, দাম শুধু ততজনের।",
      button: "এলাকা ধরে পাঠাতে চাই",
      sample: {
        title: "নমুনা অর্ডার",
        rows: [
          { name: "জেলা", value: "নোয়াখালী" },
          { name: "উপজেলা", value: "সোনাইমুড়ী, চাটখিল" },
          { name: "কাদের কাছে", value: "দোকানদার" },
          { name: "কী যাবে", value: "SMS" },
        ],
        message: "সোনাইমুড়ী বাজারে নুসরাত ফ্যাশনের নতুন দোকান। শুক্রবার পর্যন্ত ২০% ছাড়।",
      },
    },
    developers: {
      title: "সফটওয়্যার কোম্পানি? এক API-তেই SMS, OTP আর কল",
      points: ["প্রতি ক্লায়েন্টের আলাদা key, আলাদা সীমা, আলাদা হিসাব", "টেস্ট key দিয়ে কাজ মেলান, টাকা কাটবে না", "কে কী চাপল, webhook-এ আপনার সিস্টেমে চলে যাবে"],
      docs: "API ডকস পড়ুন",
      rates: "কোম্পানির রেট",
      tabsLabel: "কোন API",
      tabs: { sms: "SMS", otp: "OTP", call: "কল" },
    },
    rates: {
      title: "চিঠির মতোই, যতটা পাঠাবেন ততটার দাম",
      button: "নিজের খরচ হিসাব করুন",
      sms: { name: "SMS ও OTP", unit: "প্রতি SMS, বাংলায় ৭০ বা ইংরেজিতে ১৬০ অক্ষর পর্যন্ত" },
      call: { name: "ভয়েস কল", unit: "প্রতি মিনিট, না ধরলে ৳০" },
      brand: { name: "নিজের নামে SMS", unit: "প্রতি SMS, কাগজ যাচাইয়ের পর" },
    },
    safety: {
      title: "আপনার টাকা আর তথ্যের পাহারা",
      points: [
        "লগইনে পাসওয়ার্ডের পর আলাদা কোড",
        "API key শুধু আপনার সার্ভার থেকে চলবে",
        "দিনের সীমা পেরোলে পাঠানো নিজেই থামবে",
        "NID আর ব্যবসার কাগজ এনক্রিপ্ট করা থাকে",
        "কে কখন কী করল, সব লগে লেখা",
      ],
      screenAlt: "নিরাপত্তা পাতা: দুই ধাপের লগইন, খরচের সীমা, লগইন করা ডিভাইস",
    },
    questions: {
      title: "যা জানতে চান",
      whatsapp: "WhatsApp-এ জিজ্ঞেস করুন",
      items: [
        {
          ask: "প্রোগ্রামিং না জানলে চালাতে পারব?",
          answer: "পারবেন। প্যানেলে নম্বরের তালিকা দিন, লেখা দিন, চালু করুন। API শুধু যাদের নিজের সফটওয়্যার আছে, তাদের লাগে।",
        },
        {
          ask: "আমার দোকানের নামে SMS যাবে?",
          answer: "যাবে। ট্রেড লাইসেন্স আর অনুমতিপত্র যাচাইয়ের পর নামটা অনুমোদন হলে নম্বরের বদলে আপনার নাম দেখাবে।",
        },
        {
          ask: "কারো নম্বর নেই, শুধু এলাকা জানি। পাঠানো যাবে?",
          answer: "যাবে। জেলা, উপজেলা আর লেখা দিন। কতজনের কাছে যাবে আর কত লাগবে, আগে জানাব। রাজি হলে তবেই টাকা কাটবে। কারো নম্বর আপনাকে দেওয়া হবে না।",
        },
        { ask: "কেউ কল না ধরলে টাকা কাটে?", answer: `না। ধরলে ${callRate("bn")} কাটে। একটা কল সর্বোচ্চ ১ মিনিট চলে।` },
        {
          ask: "NID কেন দিতে হয়?",
          answer: "যাতে আমাদের লাইন দিয়ে কেউ প্রতারণার SMS পাঠাতে না পারে। রিচার্জের আগে একবার যাচাই হয়, কাগজ এনক্রিপ্ট করা থাকে।",
        },
        { ask: "রাতেও কি SMS বা কল যাবে?", answer: "ক্যাম্পেইনের SMS আর কল যায় সকাল ৯টা থেকে রাত ৯টা। OTP সব সময় যায়।" },
        { ask: "API key চুরি হলে কী হবে?", answer: "এক চাপে key বন্ধ করবেন। key অন্য সার্ভার থেকে চলে না, আর দিনের সীমার বেশি খরচও হয় না।" },
      ],
    },
    start: {
      title: "প্রথম SMS-টা",
      titleHand: "নিজের নম্বরে",
      titleEnd: "পাঠিয়ে দেখুন",
      text: "অ্যাকাউন্ট খোলা ফ্রি, টেস্ট key দিয়ে API মিলিয়ে নেওয়াও ফ্রি। আসল SMS পাঠাতে NID যাচাই আর রিচার্জ লাগে।",
      signup: "ফ্রি অ্যাকাউন্ট খুলুন",
      login: "লগইন",
      photoAlt: "চিঠির বাক্স, গায়ে লেখা চিঠি বাক্স",
    },
  },
  en: {
    hero: {
      title: "No SMS reply?",
      titleRest: ["The call goes", "out by itself"],
      text: "Send SMS, calls and OTP from one panel. The system calls only the people who did not reply. You can also build it into your own software with the API.",
      signup: "Open a free account",
      api: "See the API",
      note: "Test mode is free. You pay only for real SMS and calls.",
      photoAlt: "A customer in a T-shirt talking on the phone",
      smsTime: "10:00 AM",
      smsText: "Nusrat Fashion: tap the link to confirm your ৳1,250 order.",
      wait: "No reply for 2 hours",
      callTitle: "On call",
      callTime: "12:00 PM",
      callText: "“Press 1 to keep your order,",
      callTextEnd: "2 to cancel it.”",
      doneKey: "1",
      doneText: "pressed, order confirmed",
    },
    overview: {
      title: "What went out, who replied, what it cost",
      text: "In the shop or on the road, log in and today's numbers are in front of you.",
      points: ["You set your own daily spending limit", "See by name who pressed 1 and who cancelled", "You pay nothing for calls nobody answers"],
      screenAlt: "Furnify dashboard: net profit, total purchase, sales, expenses and top customers",
      phoneAlt: "The Furnify dashboard on a phone",
      caption: "Pictured: Furnify, also made by us. All sample data.",
    },
    notebook: {
      heading: "Today's orders, need to call",
      lines: [
        { name: "Rahima, Mirpur", result: "no answer" },
        { name: "Kamal, Uttara", result: "phone off" },
        { name: "Sadia, Khulna", result: "wants it later" },
        { name: "Tanvir, Sylhet", result: "confirmed", good: true },
        { name: "Mitu, Bogura", result: "parcel came back" },
      ],
      left: "Still left",
      leftCount: "495 people",
      title: "Day gone calling people one by one?",
      text: "A notebook cannot keep up with who answered and who did not. When a parcel sent by mistake comes back, you pay delivery both ways.",
      button: "Give this job to the system",
    },
    followUp: {
      title: "SMS first. No reply?",
      titleHand: "Only then a call",
      text: "A sample campaign of 500 orders. No smartphone needed: people can press 1 on a button phone.",
      photoAlt: "A hand holding a button phone with Messages on the screen",
      steps: [
        { when: "10:00 AM", title: "SMS sent to 500 people", note: "One tap on the link confirms the order", percent: 100 },
        { when: "12:00 PM", title: "210 people confirmed", note: "They will not get a call", percent: 42 },
        { when: "After that", title: "The other 290 get a call", note: "1 to confirm, 2 to cancel, 3 to ask for your call", percent: 58 },
        {
          when: "End of day",
          title: `378 confirmed, cost ${sampleCost("en")}`,
          note: `It showed a maximum of ${sampleLimit("en")} before the start. What was left went back to the balance.`,
          percent: 75.6,
        },
      ],
    },
    uses: {
      title: "What can your business send?",
      shop: {
        who: "Online shop, call",
        message: "Press 1 to confirm your ৳1,250 order, press 2 to cancel.",
        photoAlt: "A customer looking at clothes in a shop",
      },
      courier: { who: "Courier, SMS", message: "Your parcel will arrive by this afternoon.", photoAlt: "Rickshaws on a Dhaka street" },
      area: {
        who: "Local services, SMS",
        message: "There will be no water in your area tomorrow from 10 AM to 2 PM.",
        photoAlt: "A busy street in Old Dhaka with a row of rickshaws",
      },
    },
    area: {
      title: "No numbers? Just",
      titleHand: "name the area",
      text: "Say you opened a shop in Sonaimuri and have nobody's number there. Give us the area and the message. We tell you first how many people it can reach and what it costs in all. You pay only once you say yes.",
      honest: "Nobody can promise that everyone in an area gets it. You pay only for the people it really reached.",
      button: "I want to send by area",
      sample: {
        title: "A sample order",
        rows: [
          { name: "District", value: "Noakhali" },
          { name: "Upazila", value: "Sonaimuri, Chatkhil" },
          { name: "Who should get it", value: "Shop owners" },
          { name: "What goes out", value: "SMS" },
        ],
        message: "Nusrat Fashion has a new shop at Sonaimuri Bazar. 20% off until Friday.",
      },
    },
    developers: {
      title: "Software company? SMS, OTP and calls in one API",
      points: [
        "A separate key, limit and report for every client",
        "Connect with a test key first, no money is taken",
        "When someone presses a button, your system gets it by webhook",
      ],
      docs: "Read the API docs",
      rates: "Company rates",
      tabsLabel: "Which API",
      tabs: { sms: "SMS", otp: "OTP", call: "Call" },
    },
    rates: {
      title: "Like post, you pay for what you send",
      button: "Work out your cost",
      sms: { name: "SMS and OTP", unit: "per SMS, up to 70 Bangla or 160 English characters" },
      call: { name: "Voice call", unit: "per minute, ৳0 if not answered" },
      brand: { name: "SMS in your name", unit: "per SMS, after your papers are checked" },
    },
    safety: {
      title: "We guard your money and your data",
      points: [
        "A second code after your password at login",
        "API keys work only from your own server",
        "Sending stops by itself at your daily limit",
        "NID and business papers are kept encrypted",
        "Who did what and when, all written in the log",
      ],
      screenAlt: "Security page: two-step login, spending limit, logged-in devices",
    },
    questions: {
      title: "Questions people ask",
      whatsapp: "Ask on WhatsApp",
      items: [
        {
          ask: "Can I use it without programming?",
          answer: "Yes. Add your list of numbers in the panel, write the message and start. The API is only for people who have their own software.",
        },
        {
          ask: "Can SMS go out in my shop's name?",
          answer: "Yes. We check your trade license and authorization letter. Once the name is approved, people see your name instead of a number.",
        },
        {
          ask: "I have no numbers, only an area. Can I send to it?",
          answer:
            "Yes. Give us the district, the upazila and the message. We tell you first how many people it can reach and what it costs, and you pay only once you say yes. You are not given anyone's number.",
        },
        { ask: "Do I pay if nobody answers the call?", answer: `No. An answered call costs ${callRate("en")} and lasts 1 minute at most.` },
        {
          ask: "Why do you need my NID?",
          answer: "So that nobody can send scam SMS through our line. We check it once, before your first recharge, and keep the papers encrypted.",
        },
        { ask: "Does anything go out at night?", answer: "The SMS and calls of a campaign go out from 9 AM to 9 PM. OTP goes out any time." },
        {
          ask: "What if my API key is stolen?",
          answer: "You turn the key off with one press. A key does not work from another server, and it cannot spend more than the daily limit.",
        },
      ],
    },
    start: {
      title: "Send your first SMS to",
      titleHand: "your own number",
      titleEnd: "and try it",
      text: "Opening an account is free, and so is trying the API with a test key. Real SMS need a checked NID and a recharge.",
      signup: "Open a free account",
      login: "Log in",
      photoAlt: "A letter box with the Bangla words for letter box on it",
    },
  },
});
