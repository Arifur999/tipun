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

/** The start times someone can pick, seen from now. */
export function startTimes(now = Date.now()) {
  const midnight = Math.floor((now + DHAKA) / DAY) * DAY - DHAKA;
  const noon = midnight + 12 * HOUR;
  return {
    noon: now < noon ? new Date(noon).toISOString() : null,
    tomorrow: new Date(midnight + DAY + 10 * HOUR).toISOString(),
    /** The first and last moment the date field takes */
    from: toField(now),
    to: toField(now + (DAYS_AHEAD - 1) * DAY),
  };
}

export type StartTimes = ReturnType<typeof startTimes>;
export const timeFieldOf = (time: string) => toField(new Date(time).getTime());
