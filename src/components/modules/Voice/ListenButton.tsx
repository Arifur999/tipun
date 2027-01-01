"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useUntilLeave } from "@/hooks/useUntilLeave";
import { SoundPlayer } from "./SoundPlayer";

interface ListenButtonProps {
  /** Where the recording is */
  src: string;
  label: string;
  /** Which recording it is, for people who do not see the row */
  about: string;
  failedText: string;
}

/** Loads a recording only once someone wants to hear it. */
export function ListenButton({ src, label, about, failedText }: ListenButtonProps) {
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");
  // Otherwise it would play again by itself when someone comes back to the page
  const [sound, setSound] = useUntilLeave<Blob | null>(null);
  const timesLeft = useRef(0);
  useLayoutEffect(
    () => () => {
      timesLeft.current += 1;
    },
    [],
  );

  const listen = async () => {
    if (state === "loading") return;
    setState("loading");
    const before = timesLeft.current;
    const loaded = await fetch(src)
      // Whoever was logged out meanwhile gets the login page here
      .then((res) => (res.ok && res.headers.get("Content-Type")?.startsWith("audio/") ? res.blob() : null))
      .catch(() => null);
    // Whoever left while it was loading does not want to hear it later
    if (timesLeft.current !== before) return setState("idle");
    setSound(loaded);
    setState(loaded ? "idle" : "failed");
  };

  if (sound) return <SoundPlayer sound={sound} label={about} autoPlay />;
  return (
    <>
      <button type="button" className="btn btn-white" aria-label={`${label}: ${about}`} aria-disabled={state === "loading"} onClick={listen}>
        {label}
      </button>
      {state === "failed" && (
        <span role="alert" className="font-medium">
          {failedText}
        </span>
      )}
    </>
  );
}
