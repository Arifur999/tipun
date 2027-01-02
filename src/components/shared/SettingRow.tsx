"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { useUntilLeave } from "@/hooks/useUntilLeave";

interface SettingRowProps {
  title: string;
  /** `h2` where nothing else stands between this row and the title of the page */
  heading?: "h2" | "h3";
  text: ReactNode;
  change: string;
  close: string;
  /** The form that opens below. It calls `done` with what to say when everything worked. */
  children: (done: (said: string) => void) => ReactNode;
}

/** One setting: what it is now and a button that opens the form to change it. */
export function SettingRow({ title, heading: Heading = "h3", text, change, close, children }: SettingRowProps) {
  const router = useRouter();
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useUntilLeave(false);
  const [said, setSaid] = useUntilLeave("");

  const done = (words: string) => {
    setOpen(false);
    setSaid(words);
    router.refresh();
  };

  // The button that was pressed is gone with the form
  useEffect(() => {
    if (said) button.current?.focus();
  }, [said]);

  return (
    <li className="stack gap-3 border-t border-line py-4 first:border-0 first:pt-0 last:pb-0">
      <div className="row justify-between gap-x-6 gap-y-3">
        <div className="min-w-0 flex-[1_1_240px]">
          <Heading className="font-semibold">{title}</Heading>
          <div className="break-words text-muted">{text}</div>
        </div>
        <button
          ref={button}
          type="button"
          className="btn btn-white"
          aria-expanded={open}
          aria-label={`${open ? close : change}: ${title}`}
          onClick={() => {
            setSaid("");
            setOpen(!open);
          }}
        >
          {open ? close : change}
        </button>
      </div>
      {open && <div className="well md:p-5">{children(done)}</div>}
      <p role="status" className="font-medium empty:sr-only">
        {said}
      </p>
    </li>
  );
}
