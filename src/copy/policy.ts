import { defineCopy } from "@/lib/i18n";

/** One numbered part of the terms, the privacy or the refund page. */
export interface PolicyPart {
  title: string;
  text?: string;
  points?: string[];
  /** What happens in which case, side by side */
  pairs?: [name: string, value: string][];
  note?: string;
}

export interface Policy {
  pageTitle: string;
  text: string;
  /** The key is the address of the part on the page, such as #account */
  parts: Record<string, PolicyPart>;
}

/** The words around the terms, the privacy and the refund page. */
export const policyCopy = defineCopy({
  bn: {
    pages: "নিয়মের পেজ",
    tabs: { terms: "শর্ত", privacy: "প্রাইভেসি", refund: "রিফান্ড" },
    onThisPage: "এই পেজে",
    draftTitle: "এটা খসড়া।",
    draft: "এখনো চূড়ান্ত হয়নি। [ ] চিহ্নের জায়গাগুলো পরে বসবে।",
    since: "{date} থেকে চালু",
    contact: "যোগাযোগ",
    contactText: "কোনো প্রশ্ন বা অভিযোগ থাকলে আমাদের লিখুন।",
    company: "কোম্পানি",
    phone: "ফোন ও WhatsApp",
    email: "ইমেইল",
  },
  en: {
    pages: "Our policies",
    tabs: { terms: "Terms", privacy: "Privacy", refund: "Refunds" },
    onThisPage: "On this page",
    draftTitle: "This is a draft.",
    draft: "It is not final yet. The parts in [ ] will be filled in later.",
    since: "In force since {date}",
    contact: "Contact",
    contactText: "Write to us with any question or complaint.",
    company: "Company",
    phone: "Phone and WhatsApp",
    email: "Email",
  },
});
