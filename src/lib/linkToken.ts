/** The token of a link from a mail. Read when a button is pressed, so the page itself is the same for everyone. */
export const linkToken = () => new URLSearchParams(window.location.search).get("token") ?? "";
