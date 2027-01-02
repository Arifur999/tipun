import { defineCopy } from "@/lib/i18n";

/** How to reach us, and where to look first. */
export const helpCopy = defineCopy({
  bn: {
    title: "সাহায্য",
    text: "নিচে না পেলে আমাদের ফোন করুন বা লিখুন।",
    contact: "আমাদের সাথে যোগাযোগ",
    phone: "ফোন ও WhatsApp",
    email: "ইমেইল",
    from: "অ্যাকাউন্টের মোবাইল নম্বর বা ইমেইল থেকে যোগাযোগ করুন, তাহলে বুঝব আপনিই। পাসওয়ার্ড বা কোড আমরা কখনো চাইব না।",
    first: "আগে এখানে দেখুন",
    topics: {
      safety: {
        title: "কেউ আপনার অ্যাকাউন্টে ঢুকেছে মনে হলে",
        text: "আগে সব পাঠানো বন্ধ করুন, তারপর পাসওয়ার্ড বদলান। দুটোই নিরাপত্তা পেজে।",
        go: "নিরাপত্তা পেজ",
      },
      recharge: {
        title: "টাকা দিয়েছেন, ব্যালেন্সে আসেনি",
        text: "রিচার্জটা খুলে আবার দেখুন। তবু না এলে রসিদ নম্বর আর পেমেন্টের ট্রানজেকশন নম্বর আমাদের দিন।",
        go: "রিচার্জ",
      },
      unsent: { title: "SMS বা কল যায়নি", text: "কোনটা গেছে আর কোনটা যায়নি, প্রতিটা নম্বর ধরে দেখা যায়।", go: "যা পাঠিয়েছেন" },
      software: { title: "আপনার সফটওয়্যার ভুল দেখাচ্ছে", text: "API ডকসে প্রতিটা ভুলের মানে আর কী করতে হবে লেখা আছে।", go: "API ডকস" },
      refund: { title: "টাকা কখন ফেরত আসে", text: "কী নিজে থেকেই ফেরত আসে আর ব্যালেন্সের টাকা কীভাবে তুলবেন।", go: "রিফান্ড পলিসি" },
    },
  },
  en: {
    title: "Help",
    text: "If you do not find it below, call us or write to us.",
    contact: "How to reach us",
    phone: "Phone and WhatsApp",
    email: "Email",
    from: "Use the mobile number or email of your account, so we know it is you. We never ask for your password or a code.",
    first: "Look here first",
    topics: {
      safety: {
        title: "You think someone got into your account",
        text: "Stop all sending first, then change your password. Both are on the security page.",
        go: "Security page",
      },
      recharge: {
        title: "You paid, but the balance did not change",
        text: "Open the recharge and check it again. If the money is still missing, send us the receipt number and the transaction number of the payment.",
        go: "Recharge",
      },
      unsent: { title: "An SMS or a call did not go out", text: "You can see for every number what went out and what did not.", go: "What you sent" },
      software: { title: "Your software shows an error", text: "The API docs say what every error means and what to do about it.", go: "API docs" },
      refund: { title: "When money comes back", text: "What comes back by itself, and how to get your balance paid out.", go: "Refund policy" },
    },
  },
});
