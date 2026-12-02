import { describe, expect, it } from "vitest";
import { romanNumerals } from "./roman-numerals";

describe("romanNumerals", () => {
  it("converts each single symbol", () => {
    expect(romanNumerals(1)).toBe("I");
    expect(romanNumerals(5)).toBe("V");
    expect(romanNumerals(10)).toBe("X");
    expect(romanNumerals(50)).toBe("L");
    expect(romanNumerals(100)).toBe("C");
    expect(romanNumerals(500)).toBe("D");
    expect(romanNumerals(1000)).toBe("M");
  });

  it("writes the largest symbols first", () => {
    expect(romanNumerals(2023)).toBe("MMXXIII");
    expect(romanNumerals(1666)).toBe("MDCLXVI");
  });

  it("repeats a symbol at most three times", () => {
    expect(romanNumerals(3)).toBe("III");
    expect(romanNumerals(30)).toBe("XXX");
    expect(romanNumerals(300)).toBe("CCC");
    expect(romanNumerals(3000)).toBe("MMM");
  });

  it("uses subtractive pairs for 4s and 9s", () => {
    expect(romanNumerals(4)).toBe("IV");
    expect(romanNumerals(9)).toBe("IX");
    expect(romanNumerals(40)).toBe("XL");
    expect(romanNumerals(90)).toBe("XC");
    expect(romanNumerals(400)).toBe("CD");
    expect(romanNumerals(900)).toBe("CM");
  });

  it("handles the README example and the upper bound", () => {
    expect(romanNumerals(1994)).toBe("MCMXCIV");
    expect(romanNumerals(3999)).toBe("MMMCMXCIX");
  });

  it("throws a RangeError outside 1–3999 or for non-integers", () => {
    expect(() => romanNumerals(0)).toThrow(RangeError);
    expect(() => romanNumerals(-1)).toThrow(RangeError);
    expect(() => romanNumerals(4000)).toThrow(RangeError);
    expect(() => romanNumerals(2.5)).toThrow(RangeError);
    expect(() => romanNumerals(NaN)).toThrow(RangeError);
    expect(() => romanNumerals(Infinity)).toThrow(RangeError);
  });
});
