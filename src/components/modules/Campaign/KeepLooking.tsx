"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const SECONDS = 5;

/** Loads the numbers again every few seconds while a campaign is sending and someone is looking. */
export function KeepLooking() {
  const router = useRouter();
  useEffect(() => {
    const timer = setInterval(() => document.visibilityState === "visible" && router.refresh(), SECONDS * 1000);
    return () => clearInterval(timer);
  }, [router]);
  return null;
}
