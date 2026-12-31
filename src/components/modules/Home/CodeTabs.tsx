"use client";

import { useState } from "react";

interface CodeTab {
  id: string;
  name: string;
  request: string;
  reply: string;
}

/** A request and its reply, one API at a time. */
export function CodeTabs({ label, tabs }: { label: string; tabs: [CodeTab, ...CodeTab[]] }) {
  const [current, setCurrent] = useState(tabs[0]);
  return (
    <div className="ink on-dark stack min-w-0 flex-[7_1_440px] overflow-hidden rounded-3xl">
      <div className="border-b border-line-ink px-4 py-3.5">
        <div className="seg" role="group" aria-label={label}>
          {tabs.map((tab) => (
            <button key={tab.id} type="button" aria-pressed={tab.id === current.id} onClick={() => setCurrent(tab)}>
              {tab.name}
            </button>
          ))}
        </div>
      </div>
      <pre className="min-h-[250px] overflow-x-auto p-6 text-sm/[1.75] -outline-offset-4" tabIndex={0}>
        {current.request}
      </pre>
      <pre className="overflow-x-auto bg-ink-2 px-6 py-[18px] text-sm/[1.75] text-on-ink -outline-offset-4" tabIndex={0}>
        {current.reply}
      </pre>
    </div>
  );
}
