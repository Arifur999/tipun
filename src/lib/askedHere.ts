/**
 * Whether our own page asked, or someone typed the address. Pages that write in the log when they open ask this as well. Papers and recordings go to nobody else, not even in the browser of a Super Admin:
 * a page on another site could open them that way. Browsers write this header themselves, and very old ones leave it out.
 */
export const askedHere = ({ headers }: { headers: Pick<Headers, "get"> }) => ["same-origin", "none"].includes(headers.get("Sec-Fetch-Site") ?? "none");
