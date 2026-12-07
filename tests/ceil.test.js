import { test, expect } from '@jest/globals'
import ceil from '../src/ceil.js'

test.each([
  { val: 4.006, expected: 5 },
  { val: 0.1, expected: 1 },
])('Finding ceil for small positive floating point values: ceil($val) returns $expected', ({ val, expected }) => {
  expect(ceil(val)).toBe(expected);
})

test.each([
  { val: 4.000000000000000000001, expected: 5 },
  { val: 4.999999999999999999999, expected: 5 },
])('Finding ceil close to upper and lower limit: ceil($val) returns $expected', ({ val, expected }) => {
  expect(ceil(val)).toBe(expected);
})

test.each([
  { val: -4.5, expected: -4 },
  { val: -4.9, expected: -4 },
])('Finding ceil for small negative floating point values: ceil($val) returns $expected', ({ val, expected }) => {
  expect(ceil(val)).toBe(expected);
})

test.each([
  { val: -4, expected: -4 },
  { val: 5, expected: 5 },
])('ceil of an integer should be itself: ceil($val) returns $expected', ({ val, expected }) => {
  expect(ceil(val)).toBe(expected);
})

test.each([
  { val: -0.5, expected: -0 },
  { val: -0.1, expected: -0 },
  { val: -0, expected: -0 },
])('negative zero tests: ceil($val) returns $expected', ({ val, expected }) => {
  expect(ceil(val)).toBe(expected);
})

test.each([
  { val: "not", expected: NaN },
  { val: ["a"], expected: NaN },
  { val: {"number": 5 }, expected: NaN },
])('Given value is not a number: ceil($val) returns $expected', ({ val, expected }) => {
  expect(ceil(val)).toBe(expected);
})

test.each([
  { val: 6.004, precision: 1, expected: 6.1 },
  { val: 6.004, precision: 2, expected: 6.01 },
  { val: 6.004, precision: 3, expected: 6.004 },
  { val: 6.004, precision: 4, expected: 6.004 },
  { val: 6.004, precision: 5, expected: 6.004 },
  { val: 6.004, precision: 6, expected: 6.004 },
])('positive integer precisions: ceil($val, $precision) returns $expected', ({ val, precision, expected }) => {
  expect(ceil(val, precision)).toBe(expected);
})

test.each([
  { val: 6040, precision: -1, expected: 6040 },
  { val: 6040, precision: -2, expected: 6100 },
  { val: 6040, precision: -3, expected: 7000 },
  { val: 6040, precision: -4, expected: 10000 },
  { val: 6040, precision: -5, expected: 100000 },
])('negative integer precisions: ceil($val, $precision) returns $expected', ({ val, precision, expected }) => {
  expect(ceil(val, precision)).toBe(expected);
})


test('Precision given as integer valued float: ceil(6.004, 1.0) returns 6.1', () => {
  expect(ceil(6.004, 1.0)).toBe(6.1);
})

test('Precision given as float that can not be treated as integer: ceil(6.004, 1.5) returns NaN', () => {
  expect(ceil(6.004, 1.5)).toBe(NaN);
})


test.failing('Finding ceil very close to lower limit: ceil(4.00000000000000000001) returns 5', () => {
  expect(ceil(4.00000000000000000001)).toBe(5);
})
