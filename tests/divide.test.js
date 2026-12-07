import { test, expect } from '@jest/globals'
import divide from '../src/divide.js'


test.each([
  { a: 10, b: 2, expected: 5 },
  { a: 52534, b: 2, expected: 26267 },
  { a: 5, b: 5, expected: 1 },
])('Positive integer divisions expecting integer result: divide($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(divide(a, b)).toBe(expected);
})

test.each([
  { a: 6, b: 4, expected: 1.5 },
  { a: 5, b: 4, expected: 1.25 },
  { a: 1, b: 2, expected: 0.5 },
])('Positive integer divisions expecting float result: divide($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(divide(a, b)).toBe(expected);
})

test.each([
  { a: -10, b: 2, expected: -5 },
  { a: -52534, b: 2, expected: -26267 },
  { a: -5, b: 5, expected: -1 },
  { a: 10, b: -2, expected: -5 },
  { a: 52534, b: -2, expected: -26267 },
  { a: 5, b: -5, expected: -1 },
])('Negative integer divisions expecting negative integer result: divide($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(divide(a, b)).toBe(expected);
})

test.each([
  { a: -10, b: -2, expected: 5 },
  { a: -52534, b: -2, expected: 26267 },
  { a: -5, b: -5, expected: 1 },
])('Negative integer divisions expecting positive integer result: divide($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(divide(a, b)).toBe(expected);
})

test.each([
  { a: 10, b: 2.5, expected: 4 },
  { a: 10, b: -2.5, expected: -4 },
  { a: -10, b: 2.5, expected: -4 },
  { a: -10, b: -2.5, expected: 4 },
  { a: 5, b: 0.1, expected: 50 },
])('Dividing integer with float: divide($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(divide(a, b)).toBe(expected);
})

test.each([
  { a: 3.6, b: 3, expected: 1.2 },
  { a: 3.6, b: -3, expected: -1.2 },
  { a: -3.6, b: 3, expected: -1.2 },
  { a: -3.6, b: -3, expected: 1.2 },
  { a: 0.6, b: 10, expected: 0.06 },
])('Dividing float with integer: divide($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(divide(a, b)).toBe(expected);
})

test.each([
  { a: 3.6, b: 0.5, expected: 7.2 },
  { a: 3.6, b: -0.5, expected: -7.2 },
  { a: -3.6, b: 0.5, expected: -7.2 },
  { a: -3.6, b: -0.5, expected: 7.2 },
  { a: 0.6, b: 2.5, expected: 0.24 },
])('Dividing float with float: divide($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(divide(a, b)).toBe(expected);
})


test.each([
  { a: 5, b: 0, expected: Infinity },
  { a: -5, b: 0, expected: -Infinity },
  { a: 5, b: -0, expected: -Infinity },
  { a: -5, b: -0, expected: Infinity },
])('Dividing non-zero with zero expects limit value: divide($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(divide(a, b)).toBe(expected);
})

test.each([
  { a: 0, b: 0, expected: NaN },
  { a: -0, b: 0, expected: NaN },
  { a: 0, b: -0, expected: NaN },
  { a: -0, b: -0, expected: NaN },
])('Dividing zero with zero expects NaN: divide($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(divide(a, b)).toBe(expected);
})

test.each([
  { a: "test", b: "string", expected: NaN },
  { a: 5, b: "string", expected: NaN },
  { a: "test", b: 5, expected: NaN },
  { a: [5,4], b: [3,2], expected: NaN },
])('Non-number parameter expects NaN: divide($a, $b) returns $expected', ({ a, b, expected }) => {
  expect(divide(a, b)).toBe(expected);
})
