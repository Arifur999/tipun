import Link from "next/link";
import { getLang } from "@/lib/copy";
import { localHref } from "@/lib/i18n";

interface TabsProps<T extends string> {
  label: string;
  path: string;
  tabs: readonly T[];
  names: Record<T, string>;
  open: T;
  /** What someone looked for, so another tab keeps it */
  query?: Record<string, string>;
}

/** Choices above a table. Each one is a link with ?tab= in it, and the first one is the plain address. */
export async function Tabs<T extends string>({ label, path, tabs, names, open, query }: TabsProps<T>) {
  const lang = await getLang();
  const hrefOf = (tab: T) => {
    const address = new URLSearchParams({ ...query, ...(tab !== tabs[0] && { tab }) }).toString();
    return `${localHref(lang, path)}${address && `?${address}`}`;
  };
  return (
    <nav aria-label={label} className="seg self-start">
      {tabs.map((tab) => (
        <Link key={tab} href={hrefOf(tab)} aria-current={tab === open ? "page" : undefined} prefetch={false} scroll={false}>
          {names[tab]}
        </Link>
      ))}
    </nav>
  );
}

/** ?tab=done from the address. Anything odd is the first tab. */
export const readTab = <T extends string>(tabs: readonly [T, ...T[]], value: string | string[] | undefined): T => tabs.find((tab) => tab === value) ?? tabs[0];
