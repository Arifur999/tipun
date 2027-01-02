/**
 * For the title of a step that took the place of a button that was pressed. Out here, so React runs it once:
 * a new function on every render would take the cursor out of the form each time.
 */
export const takeCursor = (title: HTMLElement | null) => title?.focus();
