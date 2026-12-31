const ENDINGS: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "application/pdf": "pdf" };

/**
 * Sent with a paper of a customer. Someone we do not know made the file, so the browser may show it and nothing else:
 * no guessing what it is and no copy on the disk. `PAPER_HEADERS` in securityHeaders.ts adds that no script may run.
 */
export function paperHeaders(type: string, kind: string) {
  const ending = Object.hasOwn(ENDINGS, type) && ENDINGS[type];
  const name = kind.toLowerCase().replaceAll("_", "-");
  return {
    "Content-Type": ending ? type : "application/octet-stream",
    "Content-Disposition": ending ? `inline; filename="${name}.${ending}"` : "attachment",
    "Cache-Control": "no-store",
    "Cross-Origin-Resource-Policy": "same-origin",
    "X-Content-Type-Options": "nosniff",
  };
}
