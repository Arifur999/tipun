/** On a live site the API puts __Host- in front, so no other subdomain can set one of these. */
const PREFIX = /^(?:__Host-)?tipun\./;

const SESSION = /^(?:__Host-)?tipun\.session_token$/;

export const isSessionCookie = (name: string) => SESSION.test(name);

/** Large ones are cut in parts that end in .0, .1 and so on */
const PAIR = /^[ \t]*((?:__Host-)?tipun\.[a-z_]+(?:\.\d+)?=.*)$/;

/**
 * Only the cookies the API gave us. Whatever else the browser sends stays here. Only spaces and tabs in front of a name are cut off, never with trim():
 * that one also takes away signs that a browser counts as part of the name, and a cookie of another subdomain would become one of ours.
 */
export const cookiesForApi = (header: string | null) =>
  (header ?? "")
    .split(";")
    .flatMap((pair) => PAIR.exec(pair)?.[1]?.trimEnd() ?? [])
    .join("; ");

/** Reads one Set-Cookie line of the API, or null for a cookie that is not ours. Scripts can never read it, whatever the line says. */
export function readSetCookie(line: string) {
  const [pair = "", ...attributes] = line.split(";").map((part) => part.trim());
  const cut = pair.indexOf("=");
  if (!PREFIX.test(pair.slice(0, cut))) return null;
  const maxAge = attributes.map((attribute) => /^max-age=(-?\d+)$/i.exec(attribute)?.[1]).find(Boolean);
  return {
    name: pair.slice(0, cut),
    value: decodeURIComponent(pair.slice(cut + 1)),
    maxAge: maxAge === undefined ? undefined : Number(maxAge),
    // A live site has https, so there the login never travels without it
    secure: process.env.NODE_ENV === "production" || attributes.some((attribute) => /^secure$/i.test(attribute)),
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
  };
}

/** What has to be set to end every login in this browser. That it is a known device stays, like after a usual logout. */
export const loginCookies = (all: { name: string }[]) =>
  all.flatMap(({ name }) => (name.endsWith(".trust_device") ? [] : (readSetCookie(`${name}=; Max-Age=0`) ?? [])));

/** The address our own proxy saw. It adds itself at the end of the list, while the start can be made up by the visitor. */
export const lastAddress = (forwardedFor: string | null) => forwardedFor?.split(",").at(-1)?.trim() ?? "";
