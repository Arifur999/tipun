/** What someone searched for, from the address. Anything odd is nothing. */
export const readText = (value: string | string[] | undefined, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
