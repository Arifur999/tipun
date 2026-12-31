"use client";

import { useState, type ChangeEvent, type DragEvent } from "react";
import type { ContactsCopy } from "@/copy/contacts";

interface DropFileProps {
  t: ContactsCopy;
  max: string;
  busy: boolean;
  onFile: (file: File) => void;
}

/** One big target: drop a file on it, press it, or reach it with the keyboard. */
export function DropFile({ t, max, busy, onFile }: DropFileProps) {
  const [over, setOver] = useState(false);

  const drop = (event: DragEvent) => {
    event.preventDefault();
    setOver(false);
    const file = event.dataTransfer.files[0];
    if (file && !busy) onFile(file);
  };
  const choose = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Emptied, so the same file can be picked again after a change
    event.target.value = "";
    if (file) onFile(file);
  };

  return (
    <label
      className="drop"
      data-over={over || undefined}
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={drop}
    >
      <input type="file" accept=".xlsx,.csv,.txt" className="sr-only" disabled={busy} onChange={choose} />
      <strong className="text-lg">{t.drop}</strong>
      <span className="text-balance text-muted">{t.dropHint.replace("{max}", max)}</span>
      <span className="btn btn-black" aria-hidden="true">
        {busy ? t.reading : t.choose}
      </span>
    </label>
  );
}
