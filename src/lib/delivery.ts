/* The promise on the help page: orders before 14:00 CET leave the same working
   day, and arrive 2 to 5 working days later. */
const CUT_OFF_HOUR = 14;
const MIN_DAYS = 2;
const MAX_DAYS = 5;

/** Portuguese national holidays with a fixed date, as month-day. */
const HOLIDAYS = new Set(["1-1", "4-25", "5-1", "6-10", "8-15", "10-5", "11-1", "12-1", "12-8", "12-25"]);

const isWorkingDay = (d: Date) => d.getUTCDay() % 6 !== 0 && !HOLIDAYS.has(`${d.getUTCMonth() + 1}-${d.getUTCDate()}`);

/** `days` working days after `from`; with 0, `from` itself or the first working day after it. */
function addWorkingDays(from: Date, days: number) {
  const d = new Date(from);
  while (!isWorkingDay(d)) d.setUTCDate(d.getUTCDate() + 1);
  for (let left = days; left > 0; ) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (isWorkingDay(d)) left--;
  }
  return d;
}

const label = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

/** For example "4 Jan – 7 Jan", for an order placed at `now`. */
export function deliveryWindow(now: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", hourCycle: "h23" }).formatToParts(now).map((p) => [p.type, Number(p.value)]),
  );
  const today = new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
  if (parts.hour >= CUT_OFF_HOUR) today.setUTCDate(today.getUTCDate() + 1);
  const sent = addWorkingDays(today, 0);
  return `${label(addWorkingDays(sent, MIN_DAYS))} – ${label(addWorkingDays(sent, MAX_DAYS))}`;
}
