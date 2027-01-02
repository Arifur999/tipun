import type { Policy } from "@/copy/policy";
import { POLICY } from "@/data/policy";
import { formatNumber } from "@/lib/format";
import { defineCopy, type Lang } from "@/lib/i18n";

const days = (lang: Lang) => formatNumber(lang, POLICY.refundDays);

/** When money goes back to the balance by itself, and when it is paid back. A draft until POLICY_SINCE is set. */
export const refundCopy = defineCopy<Policy>({
  bn: {
    pageTitle: "রিফান্ড পলিসি",
    text: "কখন টাকা নিজে থেকেই ব্যালেন্সে ফেরত আসে, আর ব্যালেন্সের টাকা কীভাবে তুলবেন।",
    parts: {
      automatic: {
        title: "যা নিজে থেকেই ব্যালেন্সে ফেরত আসে",
        text: "এগুলোর জন্য আপনাকে কিছু করতে হবে না।",
        pairs: [
          ["অপারেটর SMS নেয়নি, বা নিয়েছে কি না জানা যায়নি", "পুরো দাম ফেরত"],
          ["কেউ কল ধরেননি, বা কলের দরকার হয়নি", "পুরো দাম ফেরত"],
          ["ক্যাম্পেইন মাঝপথে বাতিল করেছেন", "যেগুলো যায়নি, সেগুলোর দাম ফেরত"],
          ["আমরা ক্যাম্পেইন পাঠাইনি", "সব SMS আর কলের দাম ফেরত"],
          ["এলাকার অর্ডার কম মানুষের কাছে গেছে", "যতজনের কাছে যায়নি, ততজনের দাম ফেরত"],
          ["এলাকার অর্ডার করা যায়নি", "সব টাকা ফেরত"],
        ],
        note: "ক্যাম্পেইনের টাকা ফেরত আসে ক্যাম্পেইন শেষ হলে, একসাথে। সব ফেরত “জমা-খরচের হিসাব” পেজে দেখা যায়।",
      },
      never: {
        title: "যার দাম ফেরত হয় না",
        points: [
          "যে SMS অপারেটর নিয়েছে, ফোন বন্ধ থাকলে বা কেউ না পড়লেও। অপারেটর আমাদের কাছ থেকে তার দাম নেয়।",
          "যে কল কেউ ধরেছেন, কয়েক সেকেন্ড পরে রেখে দিলেও।",
          "ভুল লেখা বা ভুল নম্বরে আপনি যা পাঠিয়ে ফেলেছেন।",
          "যে মাসিক ফি কেটে গেছে। যার সাথে কেটেছে সেটা না গেলেও, বা ওই মাসে আর কিছু না পাঠালেও। এই ফি শুধু তাঁদের, যাঁদের সাথে আলাদা করে ঠিক হয়েছে।",
          "যে ব্যালেন্স আমরা উপহার দিয়েছি।",
        ],
        note: "পাঠানোর আগে নিজের নম্বরে একটা টেস্ট SMS পাঠিয়ে দেখে নিন। তার দাম অন্য যেকোনো SMS-এর মতোই।",
      },
      recharge: {
        title: "রিচার্জে সমস্যা হলে",
        pairs: [
          ["টাকা কেটেছে, ব্যালেন্সে আসেনি", "একটু পরে রিচার্জের পেজটা আবার দেখুন। না এলে রসিদ নম্বর আর ট্রানজেকশন নম্বর আমাদের পাঠান।"],
          ["ব্যাংকে পাঠিয়েছেন", "মিলিয়ে দেখে ১ কর্মদিবসের মধ্যে যোগ করা হয়।"],
          ["রিচার্জ বাতিল হওয়ার পর ব্যাংকের টাকা এসেছে", "রসিদ নম্বরটা আমাদের পাঠান। মিলিয়ে দেখে যত টাকা এসেছে, তত যোগ হয়।"],
          ["কম বা বেশি টাকা পাঠিয়েছেন", "মিলিয়ে দেখে যত টাকা সত্যি এসেছে, তত যোগ হয়।"],
          ["একই রিচার্জের টাকা দুবার কেটেছে", "বাড়তি টাকাটা ব্যালেন্সে রাখতে পারেন, বা ফেরত নিতে পারেন।"],
        ],
      },
      cashOut: {
        title: "ব্যালেন্সের টাকা তুলতে চাইলে",
        text: `রিচার্জ করা যে টাকা খরচ হয়নি, সেটা যেকোনো সময় ফেরত চাইতে পারেন। দরকারি সব তথ্য পাওয়ার ${days("bn")} দিনের মধ্যে ফেরত দেব।`,
        points: [
          "যেভাবে টাকা দিয়েছিলেন, সেভাবেই ফেরত যাবে। অন্য কারও নম্বর বা অ্যাকাউন্টে পাঠানো হয় না।",
          "নিজের ইচ্ছায় টাকা তুললে পেমেন্ট কোম্পানি যে ফি নেয়, সেটা বাদ যেতে পারে। কত বাদ যাবে, আগে জানাব।",
          "আমাদের ভুলে বা আমরা সার্ভিস দিতে না পারায় ফেরত হলে কোনো ফি বাদ যাবে না।",
        ],
      },
      banned: {
        title: "অ্যাকাউন্ট ব্যান হলে",
        text: "ব্যান হলেও রিচার্জ করা যে টাকা খরচ হয়নি, সেটা ফেরত চাইতে পারবেন। আইন, পুলিশ বা আদালত টাকা আটকে রাখতে বললে সেটা শেষ না হওয়া পর্যন্ত দেওয়া যাবে না।",
      },
      how: {
        title: "কীভাবে চাইবেন",
        text: "প্যানেলের “জমা-খরচের হিসাব” পেজে “টাকা ফেরত নিন” চাপুন। লগইন করতে না পারলে অ্যাকাউন্টের মোবাইল নম্বর বা ইমেইল থেকে আমাদের লিখুন, আর জানান:",
        points: ["কোন রিচার্জ, তার রসিদ নম্বর", "কত টাকা ফেরত চান", "পেমেন্টের ট্রানজেকশন নম্বর"],
        note: "পাসওয়ার্ড, PIN বা OTP আমরা কখনো চাই না। কেউ চাইলে দেবেন না।",
      },
      complaint: {
        title: "উত্তরে খুশি না হলে",
        text: "আবার লিখে জানান কী ঠিক হয়নি, আমরা আরেকবার দেখব। এরপরও না মিটলে জাতীয় ভোক্তা অধিকার সংরক্ষণ অধিদপ্তরে অভিযোগ করতে পারেন।",
      },
    },
  },
  en: {
    pageTitle: "Refund policy",
    text: "When money comes back to your balance by itself, and how to take money out of your balance.",
    parts: {
      automatic: {
        title: "What comes back to your balance by itself",
        text: "You do not have to do anything for these.",
        pairs: [
          ["The operator did not take the SMS, or we cannot tell whether it did", "The full price comes back"],
          ["Nobody answered the call, or the call was not needed", "The full price comes back"],
          ["You cancelled a campaign halfway", "The price of whatever did not go out comes back"],
          ["We did not send your campaign", "The price of all its SMS and calls comes back"],
          ["An order by area reached fewer people", "The price for the people it did not reach comes back"],
          ["An order by area could not be done", "All of the money comes back"],
        ],
        note: "Money from a campaign comes back in one go when the campaign is over. Every refund shows on the “Money in and out” page.",
      },
      never: {
        title: "What is not refunded",
        points: [
          "An SMS the operator took, even if the phone was off or nobody read it. The operator charges us for it.",
          "A call somebody answered, even if they hung up after a few seconds.",
          "Anything you sent with a wrong text or to a wrong number.",
          "A monthly fee that was taken, even if what it was taken with did not go out, or you send nothing more in that month. Only customers we agreed on one with have this fee.",
          "Balance we gave you as a gift.",
        ],
        note: "Send a test SMS to your own number before you start. It costs the same as any other SMS.",
      },
      recharge: {
        title: "Problems with a recharge",
        pairs: [
          [
            "The money was taken but is not in your balance",
            "Look at the recharge page again a little later. If it is still missing, send us the receipt number and the transaction number.",
          ],
          ["You paid by bank transfer", "We match it and add it within 1 working day."],
          ["Your bank transfer arrived after the recharge was cancelled", "Send us the receipt number. We match it and add what arrived."],
          ["You sent more or less than you wrote", "We match it and add what really arrived."],
          ["The same recharge was taken twice", "You can keep the extra money in your balance, or get it back."],
        ],
      },
      cashOut: {
        title: "Taking money out of your balance",
        text: `You can ask for recharged money you did not spend at any time. We pay it back within ${days("en")} days after we have everything we need from you.`,
        points: [
          "It goes back the same way you paid. We do not send it to anybody else's number or account.",
          "If you take money out by choice, the fee of the payment company may be taken off. We tell you how much before we do it.",
          "If it was our mistake, or we could not give you the service, no fee is taken off.",
        ],
      },
      banned: {
        title: "If your account is banned",
        text: "Even then you can ask for recharged money you did not spend. If the law, the police or a court tells us to hold it, we cannot pay it out until that is over.",
      },
      how: {
        title: "How to ask",
        text: "Press “Get money back” on the page “Money in and out” of your panel. If you cannot log in, write to us from the mobile number or email of your account, and tell us:",
        points: ["The receipt number of the recharge", "How much you want back", "The transaction number of the payment"],
        note: "We never ask for a password, PIN or OTP. Do not give them to anyone who does.",
      },
      complaint: {
        title: "If you do not agree with our answer",
        text: "Write again and say what is wrong, and we look at it once more. If that does not settle it, you can complain to the Directorate of National Consumer Rights Protection.",
      },
    },
  },
});
