"use client";

import { Fragment, useLayoutEffect, useState, type ReactNode } from "react";

/**
 * Next.js keeps a page you leave as it was, typed passwords included, for when you come back.
 * This starts its content over the moment the page is left, so nothing waits there for the next person at the computer.
 */
export function StartOver({ children }: { children: ReactNode }) {
  const [visit, setVisit] = useState(0);
  useLayoutEffect(() => () => setVisit((count) => count + 1), []);
  return <Fragment key={visit}>{children}</Fragment>;
}
