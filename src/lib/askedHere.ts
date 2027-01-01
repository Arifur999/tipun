/**
 * Whether our own page asked, or someone typed the address. Papers and recordings go to nobody else, not even in the browser of a Super Admin:
 * a page on another site could open them that way. Browsers write this header themselves, and very old ones leave it out.
 */
export const askedHere = (request: Request) => ["same-origin", "none"].includes(request.headers.get("Sec-Fetch-Site") ?? "none");
