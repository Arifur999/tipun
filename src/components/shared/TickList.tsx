import { Icon } from "@/components/shared/Icon";

export function TickList({ items }: { items: string[] }) {
  return (
    <ul className="stack gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Icon name="check" className="mt-1 text-text" />
          {item}
        </li>
      ))}
    </ul>
  );
}
