const HOUR = 3_600_000;
const DAY = 24 * HOUR;
/** Bangladesh is six hours ahead all year */
const DHAKA = 6 * HOUR;

/** How far ahead a campaign can be planned. The API has the same limit. */
const DAYS_AHEAD = 60;

const toField = (time: number) => new Date(time + DHAKA).toISOString().slice(0, 16);

/** What a date and time field says, read as Bangladesh time wherever the browser is. */
export function readTimeField(value: string) {
  const time = new Date(`${value}:00+06:00`);
  return Number.isNaN(time.getTime()) ? null : time.toISOString();
}

/** Times someone can pick with one press, in hours after the last midnight */
const QUICK = { noon: 12, tomorrow: 24 + 10 };
export type QuickStart = keyof typeof QUICK;
export const QUICK_STARTS = Object.keys(QUICK) as QuickStart[];

const quickTime = (quick: QuickStart, now: number) => Math.floor((now + DHAKA) / DAY) * DAY - DHAKA + QUICK[quick] * HOUR;

/** When "today 12 PM" or "tomorrow 10 AM" is. Worked out when someone presses the button, because their page may be open since yesterday. */
export const startOf = (quick: QuickStart, now = Date.now()) => new Date(quickTime(quick, now)).toISOString();

/** What someone can pick, seen from now. */
export function startTimes(now = Date.now()) {
  return {
    hasNoon: now < quickTime("noon", now),
    /** The first and last moment the date field takes */
    from: toField(now),
    to: toField(now + (DAYS_AHEAD - 1) * DAY),
  };
}

export type StartTimes = ReturnType<typeof startTimes>;
export const timeFieldOf = (time: string) => toField(new Date(time).getTime());
