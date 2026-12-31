"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * The Back button shows a page as it was when it was left, with the old balance on it.
 * This loads the data again whenever the panel comes back that way.
 */
export function KeepFresh() {
  const router = useRouter();
  const wasShown = useRef(false);

  useEffect(() => {
    if (wasShown.current) router.refresh();
    wasShown.current = true;
    const onBack = () => router.refresh();
    // The browser itself kept the whole page, for example while someone was on the payment page
    const onKept = (event: PageTransitionEvent) => event.persisted && window.location.reload();
    window.addEventListener("popstate", onBack);
    window.addEventListener("pageshow", onKept);
    return () => {
      window.removeEventListener("popstate", onBack);
      window.removeEventListener("pageshow", onKept);
    };
  }, [router]);

  return null;
}
