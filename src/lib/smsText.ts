/** The letters an SMS holds 160 of. Everything else, Bangla too, makes it a 70-letter SMS. The API counts the same way. */
const SMALL = new Set("@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà");
/** These take the room of two */
const DOUBLE = new Set("^{}\\[~]|€");

/** How long a text is and how many SMS it takes. */
export function measureSms(text: string) {
  const letters = [...text];
  const small = letters.every((letter) => SMALL.has(letter) || DOUBLE.has(letter));
  const size = small ? letters.length + letters.filter((letter) => DOUBLE.has(letter)).length : text.length;
  const [single, part] = small ? [160, 153] : [70, 67];
  return { size, small, parts: size === 0 ? 0 : size <= single ? 1 : Math.ceil(size / part) };
}

/** True when people can answer through a link in the text. */
export const hasLink = (text: string) => /\{(link|লিংক)\}/.test(text);

/** True when it holds a name or a link of its own for each person. */
export const hasPlace = (text: string) => /\{(name|নাম|link|লিংক)\}/.test(text);

/** The text with a sample name and link in it, to see how long it gets. */
export const fillSample = (text: string, name: string, link: string) => text.replace(/\{(name|নাম)\}/g, () => name).replace(/\{(link|লিংক)\}/g, () => link);
