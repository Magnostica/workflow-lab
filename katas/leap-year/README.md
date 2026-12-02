# leap-year

Tell whether a year is a leap year in the Gregorian calendar.

- A year divisible by 4 is a leap year: `2024` → `true`.
- Except a year divisible by 100, which is not: `1900` → `false`.
- Unless it is also divisible by 400, which is: `2000` → `true`.
- Every other year is not a leap year: `2023` → `false`.
- A year that isn't a whole number of at least 1 (`2024.5`, `0`, `-4`, `NaN`, `Infinity`) throws a `RangeError`.

Example: `leapYear(2000)` → `true`, `leapYear(1900)` → `false`
