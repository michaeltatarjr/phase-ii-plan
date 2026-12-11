const WEEKS_IN_CYCLE = 3;
const DAYS_IN_CYCLE = WEEKS_IN_CYCLE * 7;
const MS_PER_DAY = 86_400_000;

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Validates a YYYY-MM-DD string and returns UTC midnight for it, or null. */
export function parseIsoDate(value: unknown): number | null {
  if (typeof value !== "string") return null;
  const match = ISO_DATE.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const ms = Date.UTC(year, month - 1, day);
  const check = new Date(ms);
  if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) {
    return null;
  }
  return ms;
}

export function toIsoDate(date: Date): string {
  const y = String(date.getFullYear()).padStart(4, "0");
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export type Position =
  | { started: false; daysUntil: number }
  | { started: true; week: number; day: number; cycle: number };

/**
 * Maps a start date and "today" to a plan position.
 * Plan day 0 is Sunday, so the plan weekday always matches the real weekday.
 * The start date is snapped back to the Sunday on or before it, so starting
 * mid-week lands on the matching day of Week 1.
 */
export function positionFor(startIso: string | null, now: Date): Position | null {
  const startMs = startIso === null ? null : parseIsoDate(startIso);
  if (startMs === null) return null;

  const startDow = new Date(startMs).getUTCDay();
  const startSunday = startMs - startDow * MS_PER_DAY;
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.round((today - startSunday) / MS_PER_DAY);

  if (diff < 0) return { started: false, daysUntil: -diff };

  return {
    started: true,
    week: Math.floor((diff % DAYS_IN_CYCLE) / 7),
    day: diff % 7,
    cycle: Math.floor(diff / DAYS_IN_CYCLE) + 1,
  };
}

export function clampIndex(value: unknown, max: number): number {
  const n = typeof value === "number" && Number.isFinite(value) ? Math.trunc(value) : 0;
  return Math.min(Math.max(n, 0), max);
}
