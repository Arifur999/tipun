import type { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  endpoints?: string[];
  children: ReactNode;
}

/** One API on the docs page: its name, its addresses, then the text and samples. */
export function DocsSection({ id, title, endpoints = [], children }: Props) {
  return (
    <section id={id} className="card stack gap-4 md:p-8">
      <div className="row gap-3">
        <h2 className="t2 text-2xl">{title}</h2>
        {endpoints.map((endpoint) => (
          <code key={endpoint} className="chip font-mono">
            {endpoint}
          </code>
        ))}
      </div>
      {children}
    </section>
  );
}
