import type { ReactNode } from "react";

/** One short message in the middle of the page, with a way out of it. */
export function MessagePage({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="wrap py-10 pb-24">
      <div className="card stack items-start gap-5 rounded-panel px-6 py-14 text-lg md:px-16 md:py-24">
        <h1 className="d2">{title}</h1>
        <p className="text-muted">{text}</p>
        <div className="row gap-3">{children}</div>
      </div>
    </div>
  );
}
