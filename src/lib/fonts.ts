import { Anek_Bangla, Atma, Hind_Siliguri, JetBrains_Mono, Tiro_Bangla } from "next/font/google";

/** Body and interface text, in both languages. */
export const sans = Hind_Siliguri({ variable: "--font-hind", subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"] });

/** Headings, prices and the wordmark. */
export const head = Anek_Bangla({ variable: "--font-anek", subsets: ["bengali", "latin"] });

/** The slanted words inside a heading. */
export const hand = Tiro_Bangla({ variable: "--font-tiro", subsets: ["bengali", "latin"], weight: "400", style: "italic", preload: false });

/** The handwriting on the notebook page. */
export const note = Atma({ variable: "--font-atma", subsets: ["bengali", "latin"], weight: ["500", "600"], preload: false });

/** Code samples, API keys and one-time codes. */
export const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], preload: false });

export const fontVariables = [sans, head, hand, note, mono].map((font) => font.variable).join(" ");
