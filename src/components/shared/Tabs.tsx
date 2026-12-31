import Link from "next/link";
import { getLang } from "@/lib/copy";
import { localHref } from "@/lib/i18n";

interface TabsProps<T extends string> {
  label: string;
  path: string;
  tabs: readonly T[];
  names: Record<T, string>;
  open: T;
}

/** Choices above a table. Each one is a link with ?tab= in it, and the first one is the plain address. */
export async function Tabs<T extends string>({ label, path, tabs, names, open }: TabsProps<T>) {
  const lang = await getLang();
  return (
    <nav aria-label={label} className="seg self-start">
      {tabs.map((tab, index) => (
        <Link
          key={tab}
          href={`${localHref(lang, path)}${index === 0 ? "" : `?tab=${tab}`}`}
          aria-current={tab === open ? "page" : undefined}
          prefetch={false}
          scroll={false}
        >
          {names[tab]}
        </Link>
      ))}
    </nav>
  );
}

/** ?tab=done from the address. Anything odd is the first tab. */
export const readTab = <T extends string>(tabs: readonly [T, ...T[]], value: string | string[] | undefined): T => tabs.find((tab) => tab === value) ?? tabs[0];
