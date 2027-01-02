import type { Policy } from "@/copy/policy";
import { COMPANY } from "@/data/company";
import { POLICY, POLICY_GAPS } from "@/data/policy";
import { formatNumber } from "@/lib/format";
import { defineCopy, type Lang } from "@/lib/i18n";

const answer = (lang: Lang) => formatNumber(lang, POLICY.answerDays);
const reopen = (lang: Lang) => formatNumber(lang, POLICY.reopenDays);
const notice = (lang: Lang) => formatNumber(lang, POLICY.noticeDays);

/** What we keep about people and for how long. A draft until POLICY_SINCE is set. The days in `keep` come from cleanup.ts and auth.ts in the API. */
export const privacyCopy = defineCopy<Policy>({
  bn: {
    pageTitle: "প্রাইভেসি পলিসি",
    text: "আমরা কী তথ্য রাখি, কেন রাখি, কতদিন রাখি আর আপনি কী চাইতে পারেন।",
    parts: {
      who: {
        title: "এটা কাদের জন্য",
        text: `Tipun চালায় ${COMPANY.bn.nameAndAddress}। এই পেজ তিন ধরনের মানুষের জন্য।`,
        points: [
          "যাঁদের Tipun-এ অ্যাকাউন্ট আছে।",
          "যাঁরা Tipun দিয়ে পাঠানো SMS বা কল পান। তাঁদের নম্বর দেয় আমাদের কাস্টমার, আর কী পাঠানো হবে সেটাও কাস্টমার ঠিক করে। এলাকা ধরে পাঠালে নম্বর কাস্টমার দেয় না, পাঠানোর কোম্পানি বাছে।",
          "যাঁরা শুধু ওয়েবসাইট দেখেন।",
        ],
      },
      data: {
        title: "কী তথ্য রাখি",
        pairs: [
          ["অ্যাকাউন্ট", "ব্যবসার নাম, মোবাইল, ইমেইল আর ভাষা। পাসওয়ার্ড এমনভাবে রাখা হয় যে আমরাও পড়তে পারি না।"],
          ["Google", "Google দিয়ে লগইন করলে সেই Google অ্যাকাউন্টের ইমেইল আর আইডি নম্বর। নাম, ছবি, মেইল বা কন্টাক্ট আমরা চাই না।"],
          ["টিমের লোক", "যাঁদের টিমে ডাকা হয়, তাঁদের নাম আর মোবাইল। যোগ দিলে ইমেইল আর পাসওয়ার্ডও, একই নিয়মে।"],
          ["পরিচয়", "NID-র নাম, নম্বর আর ছবি, সেলফি। ব্যবসার কাগজ দিলে সেগুলোও, আর মালিক অন্য কেউ হলে তাঁর NID। নম্বর আর কাগজ এনক্রিপ্ট করা থাকে।"],
          ["যা পাঠান", "নম্বরের তালিকা, নাম, SMS-এর লেখা, কলের রেকর্ডিং, এলাকার অর্ডার, আর কখন কার কাছে গেছে।"],
          ["উত্তর", "কে কনফার্ম বা বাতিল করেছেন, কে বন্ধ করতে বলেছেন, কলে কোন বোতাম চেপেছেন আর কল কত সেকেন্ড চলেছে। কলের কথা আমরা রেকর্ড করি না।"],
          ["টাকা", "রিচার্জ, খরচ, ফেরত আর পেমেন্টের ট্রানজেকশন নম্বর। কার্ডের নম্বর বা PIN দেন পেমেন্ট কোম্পানির পেজে, আমাদের কাছে আসে না।"],
          ["লগইন আর কাজ", "কখন, কোন IP ঠিকানা আর কোন ব্রাউজার থেকে কী করা হয়েছে।"],
          ["আপনার সফটওয়্যার", "API key-এর নাম আর শেষ ৪ অক্ষর, সার্ভারের IP আর webhook-এর ঠিকানা। পুরো key আমরা রাখি না।"],
        ],
        note: "নম্বরের ফাইল আপনার ফোন বা কম্পিউটারেই পড়া হয়, আমাদের কাছে আসে শুধু নাম আর নম্বর। কাগজের ছবিতে লোকেশন থাকলে পাঠানোর আগেই মুছে যায়।",
      },
      why: {
        title: "কেন রাখি",
        points: [
          "SMS, কল আর OTP পাঠাতে, আর কী হলো আপনাকে দেখাতে।",
          "দাম কাটতে, ফেরত দিতে আর হিসাব রাখতে।",
          "আপনি কে সেটা যাচাই করতে।",
          "প্রতারণা, হুমকি আর স্প্যাম ঠেকাতে। এর জন্য লেখা আর রেকর্ডিং নিয়মের সাথে মেলে কি না যাচাই হতে পারে।",
          "অ্যাকাউন্ট নিরাপদ রাখতে, আর আইন যা করতে বলে তা করতে।",
        ],
        note: "আপনার তথ্য বা নম্বরের তালিকা আমরা বিক্রি করি না, অন্য কাস্টমারকে দিই না, নিজেদের প্রচারেও লাগাই না।",
      },
      sharing: {
        title: "কার কাছে যায়",
        pairs: [
          ["SMS আর কলের কোম্পানি", "নম্বর, লেখা আর রেকর্ডিং। নিজের নামে SMS চাইলে ব্যবসার নাম, দরকার হলে তার কাগজও।"],
          ["এলাকায় পাঠানোর কোম্পানি", "এলাকা, লেখা বা রেকর্ডিং, আর কাদের কাছে যাবে।"],
          ["পেমেন্ট কোম্পানি", "কত টাকা আর রসিদ নম্বর।"],
          ["ইমেইল আর সার্ভারের কোম্পানি", `তারা আমাদের হয়ে তথ্য রাখে বা পাঠায়। সার্ভার ${POLICY_GAPS.bn.serverPlace}।`],
          ["Google", "Google দিয়ে লগইন করলে Google জানে যে আপনি Tipun-এ লগইন করছেন। এর বাইরে আমরা কিছু পাঠাই না।"],
          ["যে ব্যবসা SMS পাঠিয়েছে", "আপনি লিংকে বা কলে যে উত্তর দিয়েছেন, আর বন্ধ করতে বললে সেটাও।"],
          ["পুলিশ, আদালত বা সরকারি সংস্থা", "শুধু আইন অনুযায়ী চাইলে।"],
        ],
      },
      access: {
        title: "কে দেখতে পান",
        points: [
          "আমাদের মধ্যে শুধু তাঁরাই তথ্য দেখতে পারেন, কাজের জন্য যাঁদের দরকার।",
          "NID বা ব্যবসার কাগজ কে কখন খুলেছেন, লগে লেখা থাকে।",
          "এক কাস্টমার অন্য কাস্টমারের কিছু দেখতে পান না।",
        ],
      },
      keep: {
        title: "কতদিন রাখি",
        pairs: [
          ["OTP", "কোডটা পড়া যায় এমনভাবে রাখা হয় না, আর মেয়াদ শেষের ৭ দিন পরে মুছে যায়। কোন নম্বরে গেছে, সেটা পাঠানো SMS-এর হিসাবে থাকে।"],
          ["অ্যাকাউন্ট খোলা শেষ না করলে যা লিখেছিলেন", "২ ঘণ্টার মধ্যে মুছে যায়"],
          ["টিমে ডাকা, কিন্তু যোগ দেননি এমন কারও নাম আর নম্বর", "লিংকের মেয়াদ ২ দিন, তারপর ডাকটা মুছে যায়। নাম আর নম্বর কাজের লগের সাথে থাকে।"],
          ["টিম থেকে বাদ পড়া কারও লগইন", "সাথে সাথে মুছে যায়। তাঁর নাম আর নম্বর কাজের লগের সাথে থাকে।"],
          ["টেস্ট key দিয়ে করা SMS আর কল", "৩০ দিন"],
          ["webhook-এ পাঠানো খবর", "৩০ দিন"],
          ["যে কাগজ জমা দেননি বা ফেরত এসেছে", "৯০ দিন"],
          ["নিয়ম ভাঙার আলাদা রেকর্ড", "বিষয়টা মিটে যাওয়ার পর ১ বছর"],
          ["নম্বরের তালিকা আর রেকর্ডিং", "যতদিন আপনি না মোছেন। যাঁদের কাছে আগেই পাঠিয়েছেন, তাঁদের নাম আর নম্বর পাঠানোর হিসাবে থাকে।"],
          ["যাঁরা SMS বন্ধ করেছেন, তাঁদের নম্বর", "যতদিন অ্যাকাউন্ট আছে, যাতে আবার ভুলে পাঠানো না হয়"],
          ["ক্যাম্পেইন, এলাকার অর্ডার, SMS আর কল, টাকার হিসাব, কাজের লগ, যাচাই হওয়া কাগজ", "যতদিন অ্যাকাউন্ট আছে"],
        ],
        note: `প্যানেলের “নিরাপত্তা” পেজ থেকে অ্যাকাউন্ট বন্ধ করা যায়। ${reopen("bn")} দিন পর তালিকা, লেখা, রেকর্ডিং, কাগজ আর পাঠানোর হিসাব মুছে যায়। টাকার হিসাব আর কাজের লগ, এলাকার অর্ডারের সংখ্যা আর দাম, তার সাথে আপনার ও ব্যবসার নাম আর নম্বর, আর আইনে যা রাখতে হয়, ${POLICY_GAPS.bn.keepRecords} থাকবে।`,
      },
      cookies: {
        title: "কুকি",
        text: "আমরা শুধু লগইনের কুকি রাখি। বিজ্ঞাপন বা কে কোথায় ঘোরে তা দেখার কোনো কুকি নেই।",
        pairs: [
          ["লগইন", "৭ দিন, তারপর আবার পাসওয়ার্ড লাগে"],
          ["“এই ডিভাইস ৩০ দিন মনে রাখুন”", "শেষ লগইনের পর ৩০ দিন, শুধু আপনি টিক দিলে"],
          ["লগইনের কোড দেওয়ার সময়", "১০ মিনিট"],
          ["Google দিয়ে লগইন করার সময়", "১৫ মিনিট। নতুন অ্যাকাউন্ট খুললে ৩০ মিনিট।"],
        ],
      },
      rights: {
        title: "আপনি যা চাইতে পারেন",
        points: [
          "আপনার কী কী তথ্য আমাদের কাছে আছে তা দেখতে, আর তার কপি নিতে।",
          "ভুল থাকলে ঠিক করাতে।",
          "মুছে ফেলাতে। তবে ৬ নম্বরে যা রাখার কথা লেখা আছে, সেটা থেকে যায়।",
          "আগে দেওয়া সম্মতি তুলে নিতে। NID-র সম্মতি তুলে নিলে আর পাঠানো বা রিচার্জ করা যাবে না।",
        ],
        note: `নিচের ঠিকানায় লিখুন, ${answer("bn")} দিনের মধ্যে উত্তর দেব। তথ্যটা আপনারই কি না, আগে মিলিয়ে নিতে হবে।`,
      },
      receivers: {
        title: "SMS বা কল পেয়েছেন, কিন্তু অ্যাকাউন্ট নেই",
        points: [
          "SMS-এ আমাদের লিংক থাকলে সেটা খুলে “SMS বন্ধ করুন” চাপুন। লিংকটা ৩০ দিন চলে। ক্যাম্পেইনের কলে ৯ চাপলেও হয়।",
          "এরপর ওই ব্যবসার ক্যাম্পেইন থেকে আর SMS বা কল যাবে না। লগইনের কোড বা অর্ডারের খবরের মতো SMS তবু আসতে পারে।",
          "লিংক না থাকলে, এলাকা ধরে পাঠানো কিছু পেলে, বা প্রতারণা মনে হলে, SMS-এর লেখা আর সময় দিয়ে আমাদের জানান।",
        ],
      },
      children: {
        title: "১৮ বছরের কম হলে",
        text: "১৮ বছরের কম কারও অ্যাকাউন্ট খোলার অনুমতি নেই। এমন কারও তথ্য আমাদের কাছে আছে জানলে মুছে দেব।",
      },
      safety: {
        title: "নিরাপত্তা",
        text: "নতুন ডিভাইসে লগইন করতে পাসওয়ার্ডের পর আলাদা কোড লাগে, NID আর কাগজ এনক্রিপ্ট করা থাকে, আর গুরুত্বপূর্ণ কাজে আবার পাসওয়ার্ড দিতে হয়। তবু ১০০% নিরাপত্তার নিশ্চয়তা কেউ দিতে পারে না।",
        note: "তথ্য ফাঁস হলে আর তাতে আপনার ক্ষতি হতে পারলে দেরি না করে SMS বা ইমেইলে জানাব, আর আইন অনুযায়ী কর্তৃপক্ষকেও জানাব।",
      },
      changes: {
        title: "এই পলিসি বদলালে",
        text: `নতুন লেখা এই পেজেই থাকবে। বড় কিছু বদলালে কমপক্ষে ${notice("bn")} দিন আগে কাস্টমারদের SMS বা ইমেইলে জানাব।`,
      },
    },
  },
  en: {
    pageTitle: "Privacy policy",
    text: "What we keep, why, for how long, and what you can ask for.",
    parts: {
      who: {
        title: "Who this is for",
        text: `Tipun is run by ${COMPANY.en.nameAndAddress}. This page is for three kinds of people.`,
        points: [
          "People who have an account with Tipun.",
          "People who get an SMS or call sent with Tipun. Our customer gives us their number and decides what is sent. When something is sent by area, the customer gives no numbers and the sending company picks them.",
          "People who only visit the website.",
        ],
      },
      data: {
        title: "What we keep",
        pairs: [
          ["Account", "Business name, mobile number, email and language. Passwords are stored in a way that even we cannot read."],
          ["Google", "If you log in with Google: the email and the ID number of that Google account. We do not ask for your name, photo, mail or contacts."],
          ["People in a team", "The name and mobile number of everyone who is invited. Once they join also their email and password, kept the same way."],
          [
            "Identity",
            "The name, number and photos of your NID, and a selfie. Your business papers too, if you hand them in, and the NID of the owner if that is somebody else. The number and the papers are encrypted.",
          ],
          ["What you send", "Number lists, names, SMS texts, recordings for calls, orders by area, and what went to whom and when."],
          [
            "Answers",
            "Who confirmed or cancelled, who asked to stop, which key they pressed in a call and how many seconds it lasted. We do not record what is said in a call.",
          ],
          [
            "Money",
            "Recharges, spending, refunds and the transaction numbers of payments. You enter card numbers and PINs on the page of the payment company, and they never reach us.",
          ],
          ["Logins and activity", "What was done and when, from which IP address and which browser."],
          [
            "Your software",
            "The name and last 4 letters of each API key, the IP of your servers and the address of your webhook. We do not keep the full key.",
          ],
        ],
        note: "A number file is read on your own phone or computer, and only the names and numbers reach us. If a photo of a paper holds a location, it is removed before the photo is sent.",
      },
      why: {
        title: "Why we keep it",
        points: [
          "To send SMS, calls and OTP, and to show you what became of them.",
          "To charge, to give money back and to keep the accounts.",
          "To check who you are.",
          "To stop scams, threats and spam. For this, texts and recordings can be checked against our rules.",
          "To keep accounts safe, and to do what the law asks of us.",
        ],
        note: "We do not sell your data or your number lists, give them to other customers or use them for our own advertising.",
      },
      sharing: {
        title: "Who gets it",
        pairs: [
          [
            "SMS and call companies",
            "The number, the text and the recording. If you want SMS in your own name, also the name of your business and its papers if they ask for them.",
          ],
          ["Companies that send by area", "The area, the text or recording, and who it is meant for."],
          ["Payment companies", "The amount and the receipt number."],
          ["Email and server companies", `They store or send data for us. The servers are in ${POLICY_GAPS.en.serverPlace}.`],
          ["Google", "If you log in with Google, it knows that you log in to Tipun. We send it nothing else."],
          ["The business that sent you an SMS", "The answer you gave through the link or in the call, and that you asked it to stop if you did."],
          ["Police, courts or public authorities", "Only when they ask for it under the law."],
        ],
      },
      access: {
        title: "Who can see it",
        points: [
          "On our side, only people who need it for their work can see data.",
          "Who opened an NID or business paper, and when, is written in a log.",
          "One customer never sees anything of another customer.",
        ],
      },
      keep: {
        title: "How long we keep it",
        pairs: [
          [
            "OTP",
            "The code is never stored in a readable way, and it is deleted 7 days after it runs out. The number it went to stays in the list of SMS that were sent.",
          ],
          ["What you typed for an account you did not finish opening", "Deleted within 2 hours"],
          [
            "Name and number of someone invited to a team who never joined",
            "The link works for 2 days, then the invite is deleted. The name and number stay with the activity log.",
          ],
          ["The login of someone removed from a team", "Deleted at once. Their name and number stay with the activity log."],
          ["SMS and calls made with a test key", "30 days"],
          ["Messages to a webhook", "30 days"],
          ["Papers you never handed in, or that were sent back", "90 days"],
          ["A separate record of a broken rule", "1 year after the matter is closed"],
          ["Number lists and recordings", "Until you delete them. The names and numbers of people you already sent to stay with what was sent."],
          ["Numbers of people who stopped the SMS", "As long as you have the account, so that nothing is sent to them by mistake"],
          ["Campaigns, orders by area, SMS and calls, money records, the activity log and papers that passed the check", "As long as you have the account"],
        ],
        note: `You can close your account on the “Security” page of your panel. After ${reopen("en")} days your lists, texts, recordings, papers and what you sent are deleted. Money records, the activity log, and the numbers and prices of orders by area stay for ${POLICY_GAPS.en.keepRecords}, with your name, the name of your business and your number, and so does whatever the law makes us keep.`,
      },
      cookies: {
        title: "Cookies",
        text: "We only use cookies for logging in. There are none for advertising or for following people around.",
        pairs: [
          ["Login", "7 days, then we ask for the password again"],
          ["“Remember this device for 30 days”", "30 days after your last login, only if you tick it"],
          ["While you enter the login code", "10 minutes"],
          ["While you log in with Google", "15 minutes, or 30 minutes when you open a new account"],
        ],
      },
      rights: {
        title: "What you can ask for",
        points: [
          "To see what we have about you, and to get a copy.",
          "To have mistakes corrected.",
          "To have it deleted, except for what part 6 says we keep.",
          "To take back your consent. Without your consent for the NID you can no longer send or recharge.",
        ],
        note: `Write to the address below and you get an answer within ${answer("en")} days. We have to check first that the data is really yours.`,
      },
      receivers: {
        title: "You got an SMS or call but have no account",
        points: [
          "If the SMS holds a link of ours, open it and press “Stop the SMS”. The link works for 30 days. In a campaign call you can also press 9.",
          "After that, campaigns of that business no longer reach you by SMS or call. SMS such as login codes or news about an order can still arrive.",
          "If there is no link, if it was sent by area, or if it looks like a scam, tell us what the SMS said and when it came.",
        ],
      },
      children: {
        title: "People under 18",
        text: "Nobody under 18 may open an account. If we learn that we have data of such an account, we delete it.",
      },
      safety: {
        title: "Safety",
        text: "Logging in on a new device takes a code after the password, NIDs and papers are encrypted, and important changes ask for the password again. Still, nobody can promise 100% safety.",
        note: "If data leaks and it could harm you, we tell you by SMS or email without delay, and the authorities as the law asks.",
      },
      changes: {
        title: "When this policy changes",
        text: `The new text will be on this page. We tell customers about big changes at least ${notice("en")} days ahead, by SMS or email.`,
      },
    },
  },
});
