/**
 * Opens a page with a full load, so nothing typed or shown before stays in memory after a login or a logout.
 * Never resolves: the button that started it stays busy until the browser has left.
 */
export const leaveTo = (href: string) => new Promise<void>(() => window.location.replace(href));

/**
 * Opens a page of somebody else. Whoever presses "back" there may get our page just as it was, with the button still busy.
 * Then this resolves, and the button works again.
 */
export const visit = (href: string) =>
  new Promise<void>((resolve) => {
    window.addEventListener("pageshow", ({ persisted }) => persisted && resolve());
    window.location.assign(href);
  });
