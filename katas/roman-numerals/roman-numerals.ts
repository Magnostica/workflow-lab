const SYMBOLS: ReadonlyArray<readonly [number, string]> = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

export function romanNumerals(n: number): string {
  if (!Number.isInteger(n) || n < 1 || n > 3999) {
    throw new RangeError(`n must be a whole number from 1 to 3999, got ${n}`);
  }
  let rest = n;
  let result = "";
  for (const [value, symbol] of SYMBOLS) {
    while (rest >= value) {
      result += symbol;
      rest -= value;
    }
  }
  return result;
}
