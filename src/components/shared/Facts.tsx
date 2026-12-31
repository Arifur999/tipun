import type { ReactNode } from "react";

/** What we know about something: a name on the left and the value on the right, line by line. */
export const Facts = ({ rows }: { rows: { name: string; value: ReactNode }[] }) => (
  <dl>
    {rows.map((row) => (
      <div key={row.name} className="row justify-between gap-x-6 border-t border-line py-3">
        <dt className="text-muted">{row.name}</dt>
        <dd className="min-w-0 font-medium break-words">{row.value}</dd>
      </div>
    ))}
  </dl>
);
