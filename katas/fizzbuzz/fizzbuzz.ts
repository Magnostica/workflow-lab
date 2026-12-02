export function fizzbuzz(n: number): string[] {
  if (!Number.isInteger(n)) {
    throw new RangeError(`n must be a whole number, got ${n}`);
  }
  const result: string[] = [];
  for (let i = 1; i <= n; i++) {
    let word = "";
    if (i % 3 === 0) word += "Fizz";
    if (i % 5 === 0) word += "Buzz";
    result.push(word || String(i));
  }
  return result;
}
