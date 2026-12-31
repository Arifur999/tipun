import type { Lang } from "@/lib/i18n";

interface Company {
  nameAndAddress: string;
  licensedPartner: string;
  phone: string;
  email: string;
}

/** Shown in the footer. The parts in [ ] wait for the owner's real details and must be filled in before launch. */
export const COMPANY: Record<Lang, Company> = {
  bn: { nameAndAddress: "[কোম্পানির নাম ও ঠিকানা]", licensedPartner: "[নাম ও BTRC নম্বর]", phone: "[নম্বর]", email: "[ঠিকানা]" },
  en: { nameAndAddress: "[Company name and address]", licensedPartner: "[name and BTRC number]", phone: "[number]", email: "[address]" },
};

/** Digits only with the country code, for example 8801XXXXXXXXX. The WhatsApp button stays hidden while this is empty. */
export const WHATSAPP_NUMBER = "";
