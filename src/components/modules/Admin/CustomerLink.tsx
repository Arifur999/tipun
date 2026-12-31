import Link from "next/link";
import { localHref, type Lang } from "@/lib/i18n";

/** The name of a customer, leading to everything we know about them. */
export const CustomerLink = ({ lang, customer }: { lang: Lang; customer: { id: string; name: string } }) => (
  <Link href={localHref(lang, `/admin/customers/${customer.id}`)} className="font-semibold break-words underline underline-offset-4" prefetch={false}>
    {customer.name}
  </Link>
);
