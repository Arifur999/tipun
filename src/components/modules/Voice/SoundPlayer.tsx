"use client";

import { useEffect, useRef } from "react";

interface SoundPlayerProps {
  sound: Blob;
  label: string;
  /** For a sound someone just asked to hear */
  autoPlay?: boolean;
}

/** Plays a sound that is already here. Safari does not play one from an address that cannot send it in pieces. */
export function SoundPlayer({ sound, label, autoPlay = false }: SoundPlayerProps) {
  const player = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    const audio = player.current;
    if (!audio) return;
    const address = URL.createObjectURL(sound);
    audio.src = address;
    if (autoPlay) {
      audio.focus();
      // Some browsers do not let it start by itself. Its own play button is there.
      audio.play().catch(() => undefined);
    }
    return () => {
      audio.pause();
      URL.revokeObjectURL(address);
    };
  }, [sound, autoPlay]);
  return <audio ref={player} controls aria-label={label} className="w-full max-w-[420px]" />;
}
