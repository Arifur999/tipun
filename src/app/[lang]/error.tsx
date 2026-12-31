"use client";

import type { ComponentProps } from "react";
import { PageError } from "@/components/shared/PageError";

/** Stands in for a whole page, so it brings along the place that "skip to the content" jumps to. */
export default function LangError(props: ComponentProps<typeof PageError>) {
  return (
    <main id="main">
      <PageError {...props} />
    </main>
  );
}
