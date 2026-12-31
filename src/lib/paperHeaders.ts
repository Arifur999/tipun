const ENDINGS: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "application/pdf": "pdf" };

/**
 * Sent with a paper of a customer. Someone we do not know made the file, so the browser may show it and nothing else:
 * no script, no page around it, no guessing what it is, and no copy on the disk.
 */
export function paperHeaders(type: string, kind: string) {
  const ending = Object.hasOwn(ENDINGS, type) && ENDINGS[type];
  const name = kind.toLowerCase().replaceAll("_", "-");
  return {
    "Content-Type": ending ? type : "application/octet-stream",
    "Content-Disposition": ending ? `inline; filename="${name}.${ending}"` : "attachment",
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'",
    "Cache-Control": "no-store",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
  };
}
