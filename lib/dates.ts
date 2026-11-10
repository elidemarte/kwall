/**
 * Date helpers that work on plain "YYYY-MM-DD" / "YYYY-MM" strings.
 * No Date objects, so server and browser always format identically.
 */
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const parts = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d };
};

export const monthName = (iso: string) => MONTHS[parts(iso).m - 1];
export const monthShort = (iso: string) => monthName(iso).slice(0, 3);
export const dayOf = (iso: string) => parts(iso).d;
export const yearOf = (iso: string) => parts(iso).y;

/** "2026-09" → "September 2026" */
export const formatMonth = (iso: string) => `${monthName(iso)} ${yearOf(iso)}`;

/** "2026-11-12" (+ "2026-11-15") → "November 12–15, 2026" */
export function formatDay(date: string, endDate?: string) {
  const a = parts(date);
  if (!endDate || endDate === date) return `${monthName(date)} ${a.d}, ${a.y}`;
  const b = parts(endDate);
  if (a.y === b.y && a.m === b.m) return `${monthName(date)} ${a.d}–${b.d}, ${a.y}`;
  return `${monthName(date)} ${a.d} – ${monthName(endDate)} ${b.d}, ${b.y}`;
}
