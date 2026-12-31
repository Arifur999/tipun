/** Where papers of customers are served. next.config.ts sends these instead of the usual ones, because its headers win over those of a route. */
export const PAPER_PATH = "/:lang(en)?/admin/kyc/:id/papers/:kind";
export const PAPER_HEADERS = [
  { key: "Content-Security-Policy", value: "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'" },
  { key: "Referrer-Policy", value: "no-referrer" },
];

/**
 * Sent with every page. Nothing may load from another site, and no other site may put these pages in a frame.
 * Inline scripts stay allowed because Next.js writes its own into pages that are built ahead of time.
 */
export function securityHeaders(production: boolean) {
  const policy = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${production ? "" : " 'unsafe-eval'"}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    // Recordings for calls play from the memory of the browser
    "media-src 'self' blob:",
    "font-src 'self'",
    `connect-src 'self'${production ? "" : " ws:"}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ];
  if (production) policy.push("upgrade-insecure-requests");

  const headers = [
    { key: "Content-Security-Policy", value: policy.join("; ") },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=(), payment=()" },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ];
  if (production) headers.push({ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" });
  return headers;
}
