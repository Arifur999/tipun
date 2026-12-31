import { encode } from "uqr";

export interface QrCode {
  /** How many squares it is wide and high */
  size: number;
  /** All the black squares as one SVG path */
  path: string;
}

/** The square code a phone reads with its camera, with the white edge cameras need. */
export function qrCode(text: string): QrCode {
  const { data, size } = encode(text, { ecc: "M", border: 4 });
  const path = data.flatMap((row, y) => row.flatMap((isBlack, x) => (isBlack ? `M${x} ${y}h1v1h-1z` : []))).join("");
  return { size, path };
}
