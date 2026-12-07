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

test.each([
  {
    description: 'mixed value types',
    arr: [null, undefined, NaN, 0, false, '', 'text', 1n, Symbol.for('value'), {}, []],
    pred: () => true,
    expected: [null, undefined, NaN, 0, false, '', 'text', 1n, Symbol.for('value'), {}, []],
  },
  {
    description: 'string input',
    arr: 'a1b2',
    pred: (value) => Number.isInteger(Number(value)),
    expected: ['1', '2'],
  },
  {
    description: 'typed array input',
    arr: new Uint8Array([0, 1, 255]),
    pred: (value) => value > 0,
    expected: [1, 255],
  },
  {
    description: 'array-like object with a string length',
    arr: { 0: 'keep', 1: 0, length: '2' },
    pred: (value) => Boolean(value),
    expected: ['keep'],
  },
])('Input fuzz: $description: filter($arr, $pred) returns $expected', ({ arr, pred, expected }) => {
  expect(filter(arr, pred)).toStrictEqual(expected)
})
