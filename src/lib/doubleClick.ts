import type { MouseEvent } from "react";

/** True for the second press of a double click. A button that becomes another one after the first press must not take it. */
export const isSecondClick = (event: MouseEvent) => event.detail > 1;

/** For a button that sends its form */
export const ignoreDoubleClick = (event: MouseEvent) => {
  if (isSecondClick(event)) event.preventDefault();
};
