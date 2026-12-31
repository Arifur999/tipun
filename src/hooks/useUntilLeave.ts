import { useLayoutEffect, useState } from "react";

/**
 * State that is gone once the person leaves the page. Next.js keeps a page that was left and shows it again as it was, which is
 * wrong for a secret that is shown once and for a question that waited for an answer.
 */
export function useUntilLeave<T>(first: T) {
  const state = useState(first);
  const [, setValue] = state;
  // React runs this when the page is hidden, before anything else is drawn
  useLayoutEffect(() => () => setValue(first), [first, setValue]);
  return state;
}
