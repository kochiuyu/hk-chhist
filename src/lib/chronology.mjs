/** @typedef {{year: number, month?: number, day?: number}} EventDate */

/** @param {EventDate} a @param {EventDate} b */
export function compareDates(a, b) {
  return a.year - b.year || (a.month ?? 0) - (b.month ?? 0) || (a.day ?? 0) - (b.day ?? 0);
}

/** Sorting can group a whole year before its months. A quiz needs an unambiguous order.
 * @param {EventDate} a @param {EventDate} b
 */
export function datesAreDistinct(a, b) {
  if (a.year !== b.year) return true;
  if (!a.month || !b.month) return false;
  if (a.month !== b.month) return true;
  return Boolean(a.day && b.day && a.day !== b.day);
}
