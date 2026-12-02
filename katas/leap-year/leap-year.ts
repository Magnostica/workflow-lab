export function leapYear(year: number): boolean {
  if (!Number.isInteger(year) || year < 1) {
    throw new RangeError(`year must be a whole number of at least 1, got ${year}`);
  }
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  return year % 4 === 0;
}
