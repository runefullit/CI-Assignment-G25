import { test, expect } from '@jest/globals'
import reduce from '../src/reduce.js'

test.each([
  {
    col: [1, 2],
    it: (sum, n) => sum + n,
    acc: 0,
    expected: 3,
  },
  {
    col: { 'a': 1, 'b': 2, 'c': 1 },
    it: (result, value, key) => {
      (result[value] || (result[value] = [])).push(key)
      return result
    },
    acc: {},
    expected: { '1': ['a', 'c'], '2': ['b'] },
  },
])('Base cases with given accumulator: reduce($col, $it, $acc) returns $expected', ({ col, it, acc, expected }) => {
  expect(reduce(col, it, acc)).toStrictEqual(expected)
})

test.each([
  {
    col: [1, 2],
    it: (sum, n) => sum + n,
    expected: 3,
  },
  {
    col: { 'a': 1, 'b': 2, 'c': 1 },
    it: (result, value, key) => {
      (result[value] || (result[value] = [])).push(key)
      return result
    },
    expected: { '1': ['a', 'c'], '2': ['b'] },
  },
])('Base cases without given accumulator: reduce($col, $it) returns $expected', ({ col, it, acc, expected }) => {
  expect(reduce(col, it)).toStrictEqual(expected)
})

test.each([
  { description: 'null', col: null },
  { description: 'undefined', col: undefined },
  { description: 'number', col: 42 },
  { description: 'boolean', col: false },
  { description: 'symbol', col: Symbol('value') },
])('A non-collection $description input returns undefined', ({ col }) => {
  expect(reduce(col, () => {
    throw new Error('The iteratee should not be called')
  })).toBeUndefined()
})
