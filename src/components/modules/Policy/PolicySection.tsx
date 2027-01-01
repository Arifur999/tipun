import type { ReactNode } from "react";
import type { PolicyPart } from "@/copy/policy";

interface Props {
  id: string;
  title: string;
  part: Omit<PolicyPart, "title">;
  children?: ReactNode;
}

/** One numbered part of a policy. The lines stay short enough to read. */
export function PolicySection({ id, title, part: { text, points, pairs, note }, children }: Props) {
  return (
    <section id={id} className="stack gap-3 border-t border-line pt-7 first:border-t-0 first:pt-0">
      <h2 className="t2 text-[22px]">{title}</h2>
      {text && <p className="max-w-[68ch]">{text}</p>}
      {points && (
        <ul className="stack max-w-[68ch] list-disc gap-2 pl-5 marker:text-muted">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      {pairs && (
        <dl>
          {pairs.map(([name, value]) => (
            <div key={name} className="row items-baseline gap-x-8 gap-y-0.5 border-t border-line py-3 first:border-t-0">
              <dt className="flex-[1_1_240px] font-medium">{name}</dt>
              <dd className="min-w-0 flex-[1.4_1_280px] text-text-2">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {note && <p className="max-w-[68ch] text-muted">{note}</p>}
      {children}
    </section>
  );
}
