"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Loads the numbers again every few seconds while a campaign is sending and someone is looking. */
export function KeepLooking({ seconds = 5 }: { seconds?: number }) {
  const router = useRouter();
  useEffect(() => {
    const timer = setInterval(() => document.visibilityState === "visible" && router.refresh(), seconds * 1000);
    return () => clearInterval(timer);
  }, [router, seconds]);
  return null;
}
