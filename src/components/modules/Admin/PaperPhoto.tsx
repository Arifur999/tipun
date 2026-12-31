"use client";

import { useState } from "react";

export function PaperPhoto({ src, alt, unreadable }: { src: string; alt: string; unreadable: string }) {
  const [broken, setBroken] = useState(false);
  if (broken)
    return (
      <p role="alert" className="font-medium">
        {unreadable}
      </p>
    );
  return (
    // The image component of Next.js would keep a copy of the paper on our server
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className="max-h-[520px] w-full rounded-[10px] bg-paper object-contain" onError={() => setBroken(true)} />
  );
}
