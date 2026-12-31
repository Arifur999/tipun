/** The envelope in a rounded square. `inverted` is the white one for black surfaces. */
export function LogoMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true" className="flex-none">
      <rect width="34" height="34" rx="10" className={inverted ? "fill-paper" : "fill-text"} />
      <path
        d="M8 12.5 17 19l9-6.5M8 11h18v13H8z"
        fill="none"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        className={inverted ? "stroke-text" : "stroke-paper"}
      />
    </svg>
  );
}
