import { describe, expect, it } from "vitest";
import { fizzbuzz } from "./fizzbuzz";

describe("fizzbuzz", () => {
  it("counts from 1 to n", () => {
    expect(fizzbuzz(5)).toEqual(["1", "2", "Fizz", "4", "Buzz"]);
  });

  it("turns multiples of 3 into Fizz", () => {
    expect(fizzbuzz(9)[8]).toBe("Fizz");
  });

  it("turns multiples of 5 into Buzz", () => {
    expect(fizzbuzz(10)[9]).toBe("Buzz");
  });

  it("turns multiples of both 3 and 5 into FizzBuzz", () => {
    expect(fizzbuzz(30)[14]).toBe("FizzBuzz");
    expect(fizzbuzz(30)[29]).toBe("FizzBuzz");
  });

  it("keeps other numbers as their digits", () => {
    expect(fizzbuzz(7)[6]).toBe("7");
  });

  it("returns an empty array when n is smaller than 1", () => {
    expect(fizzbuzz(0)).toEqual([]);
    expect(fizzbuzz(-3)).toEqual([]);
  });
});
