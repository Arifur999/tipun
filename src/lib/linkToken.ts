/**
 * The token of a link from a mail. It stands behind the # of the address, which a browser sends to no server, so it is in no log.
 * Read when a button is pressed, so the page itself is the same for everyone.
 */
export const linkToken = () => new URLSearchParams(window.location.hash.slice(1)).get("token") ?? "";
