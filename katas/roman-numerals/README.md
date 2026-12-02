# roman-numerals

Convert a whole number to a Roman numeral.

- Symbols: `I`=1, `V`=5, `X`=10, `L`=50, `C`=100, `D`=500, `M`=1000.
- Write the largest symbols first: `2023` → `"MMXXIII"`.
- A symbol repeats at most three times: `3` → `"III"`, `30` → `"XXX"`.
- Subtractive pairs for 4s and 9s: `IV`, `IX`, `XL`, `XC`, `CD`, `CM` (`4` → `"IV"`, `900` → `"CM"`).
- Valid range is 1–3999; anything else (0, negatives, non-integers, `NaN`, `Infinity`) throws a `RangeError`.

Example: `romanNumerals(1994)` → `"MCMXCIV"`
