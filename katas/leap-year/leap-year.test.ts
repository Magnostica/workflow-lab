import { describe, expect, it } from "vitest";
import { leapYear } from "./leap-year";

describe("leapYear", () => {
  it("is true for years divisible by 4", () => {
    expect(leapYear(2024)).toBe(true);
    expect(leapYear(4)).toBe(true);
  });

  it("is false for years divisible by 100", () => {
    expect(leapYear(1900)).toBe(false);
    expect(leapYear(2100)).toBe(false);
  });

  it("is true for years divisible by 400", () => {
    expect(leapYear(2000)).toBe(true);
    expect(leapYear(400)).toBe(true);
  });

  it("is false for every other year", () => {
    expect(leapYear(2023)).toBe(false);
    expect(leapYear(1)).toBe(false);
  });

  it("throws a RangeError when the year is not a whole number of at least 1", () => {
    expect(() => leapYear(2024.5)).toThrow(RangeError);
    expect(() => leapYear(0)).toThrow(RangeError);
    expect(() => leapYear(-4)).toThrow(RangeError);
    expect(() => leapYear(NaN)).toThrow(RangeError);
    expect(() => leapYear(Infinity)).toThrow(RangeError);
  });

  it("only accepts a number", () => {
    // @ts-expect-error a string is not a number
    expect(() => leapYear("2024")).toThrow(RangeError);
  });
});
