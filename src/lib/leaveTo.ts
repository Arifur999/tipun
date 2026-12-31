/**
 * Opens a page with a full load, so nothing typed or shown before stays in memory after a login or a logout.
 * Never resolves: the button that started it stays busy until the browser has left.
 */
export const leaveTo = (href: string) => new Promise<void>(() => window.location.replace(href));
