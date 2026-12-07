import { test, expect } from '@jest/globals'
import filter from '../src/filter.js'

test.each([
  { arr: [1, 2, 3], pred: () => true, expected: [1, 2, 3] },
  {
    arr: ["marco", "polo"], pred: () => true, expected: ["marco", "polo"]
  },
])('A true predicate keeps every element: filter($arr) returns $expected', ({ arr, pred, expected }) => {
  expect(filter(arr, pred)).toStrictEqual(expected)
})

test.each([
  { arr: [1, 2, 3], pred: () => false, expected: [] },
  { arr: ["marco", "polo"], pred: () => false, expected: [] },
])('A false predicate removes every element: filter($arr) returns $expected', ({ arr, pred, expected }) => {
  expect(filter(arr, pred)).toStrictEqual(expected)
})

test.each([
  { arr: [1, 2, 3, 4], pred: (value) => value % 2 === 0, expected: [2, 4] },
  { arr: ["marco", "polo", "hello"], pred: (value) => value.length > 4, expected: ["marco", "hello"] },
  { arr: [0, 1, 2, 3], pred: (_, index) => index > 1, expected: [2, 3] },
])('Keeps only elements matching the predicate: filter($arr) returns $expected', ({ arr, pred, expected }) => {
  expect(filter(arr, pred)).toStrictEqual(expected)
})

test.each([
  { arr: [], expected: [] },
  { arr: null, expected: [] },
  { arr: undefined, expected: [] },
])('An empty or nullish input returns an empty array: filter($arr) returns $expected', ({ arr, expected }) => {
  expect(filter(arr, () => true)).toStrictEqual(expected)
})
