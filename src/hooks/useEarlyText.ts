import { useEffect, useEffectEvent, useRef, type ChangeEvent, type ChangeEventHandler } from "react";

interface Typed<T> {
  value?: unknown;
  onChange?: ChangeEventHandler<T>;
}

/**
 * On a slow phone people type before the page is ready. That text is in the box, but the form does not
 * know about it and would empty the box with the next change. This tells the form once, at the start.
 */
export function useEarlyText<T extends HTMLInputElement | HTMLTextAreaElement>({ value, onChange }: Typed<T>) {
  const box = useRef<T>(null);
  const tellForm = useEffectEvent(() => {
    const node = box.current;
    if (node && value !== undefined && node.value !== value) onChange?.({ target: node, currentTarget: node } as ChangeEvent<T>);
  });
  useEffect(() => tellForm(), []);
  return box;
}
