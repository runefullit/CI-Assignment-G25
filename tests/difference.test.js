import { beforeEach, jest, test, expect } from '@jest/globals'

const isArrayLikeObjectMock = jest.fn()
jest.unstable_mockModule('../src/isArrayLikeObject.js', () => ({ default: isArrayLikeObjectMock }))

const { default: difference } = await import('../src/difference.js')

beforeEach(() => {
  isArrayLikeObjectMock.mockReset().mockImplementation(Array.isArray)
})

/**
 * Basic arrays, excluding the values from the original
 */
test.each([
  { array: [2, 1], values: [[2, 3]], expected: [1] },
  { array: [1, 2, 3], values: [[2]], expected: [1, 3] },
  { array: [1, 2, 3], values: [[1, 2, 3]], expected: [] },
  { array: [1, 2, 3], values: [[4, 5, 6]], expected: [1, 2, 3] },
  { array: [1, 2, 3], values: [[3, 2, 1, 0]], expected: [] },
  { array: ['a', 'b', 'c'], values: [['b']], expected: ['a', 'c'] },
  { array: [-1, 0, 1], values: [[0]], expected: [-1, 1] },
  { array: [1.5, 2.5, 3.5], values: [[2.5]], expected: [1.5, 3.5] },
])('Excluding values of one array from the original: difference($array, ...$values) returns $expected', ({ array, values, expected }) => {
  expect(difference(array, ...values)).toEqual(expected);
  expect(isArrayLikeObjectMock).toHaveBeenNthCalledWith(1, array)
})

test.each([
  { array: [2, 1], values: [2, 3], expected: [1] },
  { array: [1, 2, 3], values: [2], expected: [1, 3] },
  { array: [1, 2, 3], values: [1, 2, 3], expected: [] },
  { array: [1, 2, 3], values: [4, 5, 6], expected: [1, 2, 3] },
  { array: [1, 2, 3], values: [3, 2, 1, 0], expected: [] },
  { array: ['a', 'b', 'c'], values: ['b'], expected: ['a', 'c'] },
  { array: [-1, 0, 1], values: [0], expected: [-1, 1] },
  { array: [1.5, 2.5, 3.5], values: [2.5], expected: [1.5, 3.5] },
])('Excluding values of one un-spread array from the original: difference($array, $values) returns $expected', ({ array, values, expected }) => {
  expect(difference(array, values)).toEqual(expected);
  expect(isArrayLikeObjectMock).toHaveBeenNthCalledWith(1, array)
})

/**
 * Several arrays of excluded values
 */
test.each([
  { array: [1, 2, 3, 4], values: [[2], [4]], expected: [1, 3] },
  { array: [1, 2, 3, 4, 5], values: [[1], [2], [3]], expected: [4, 5] },
  { array: [1, 2, 3], values: [[1], [1], [1]], expected: [2, 3] },
  { array: [1, 2, 3], values: [[1], [], [2]], expected: [3] },
  { array: [1, 2, 3], values: [[1, 2, 3], [4]], expected: [] },
])('Excluding values of several arrays: difference($array, ...$values) returns $expected', ({ array, values, expected }) => {
  expect(difference(array, ...values)).toEqual(expected);
  expect(isArrayLikeObjectMock).toHaveBeenNthCalledWith(1, array)
})

/**
 * Empty inputs
 */
test.each([
  { array: [], values: [[1], [2]], expected: [] },
  { array: [], values: [[]], expected: [] },
  { array: [], values: [], expected: [] },
  { array: [1, 2, 3], values: [], expected: [1, 2, 3] },
  { array: [1, 2, 3], values: [[], []], expected: [1, 2, 3] },
])('Empty inputs: difference($array, ...$values) returns $expected', ({ array, values, expected }) => {
  expect(difference(array, ...values)).toEqual(expected);
  expect(isArrayLikeObjectMock).toHaveBeenNthCalledWith(1, array)
})

/**
 * Order and duplicates of the first array
 */
test.each([
  { array: [3, 1, 2], values: [[4]], expected: [3, 1, 2] },
  { array: [3, 1, 2], values: [[1]], expected: [3, 2] },
  { array: [1, 2, 2, 3, 1], values: [[3]], expected: [1, 2, 2, 1] },
  { array: [1, 1, 1], values: [[2]], expected: [1, 1, 1] },
  { array: [1, 1, 1], values: [[1]], expected: [] },
  { array: [1, 2, 3], values: [[3, 3, 3]], expected: [1, 2] },
])('Order and duplicates of the first array are kept: difference($array, ...$values) returns $expected', ({ array, values, expected }) => {
  expect(difference(array, ...values)).toEqual(expected);
  expect(isArrayLikeObjectMock).toHaveBeenNthCalledWith(1, array)
})

/**
 * SameValueZero comparison
 */
test.each([
  { array: [NaN, 1], values: [[NaN]], expected: [1] },
  { array: [NaN], values: [[NaN]], expected: [] },
  { array: [0], values: [[-0]], expected: [] },
  { array: [1, 2], values: [[NaN]], expected: [1, 2] },
])('Comparing values with SameValueZero: difference($array, ...$values) returns $expected', ({ array, values, expected }) => {
  expect(difference(array, ...values)).toEqual(expected);
  expect(isArrayLikeObjectMock).toHaveBeenNthCalledWith(1, array)
})

/**
 * Typing is strict in comparison
 */
test.each([
  { array: [1, '1'], values: [[1]], expected: ['1'] },
  { array: ['1'], values: [[1]], expected: ['1'] },
  { array: [null, undefined], values: [[null]], expected: [undefined] },
  { array: [true, 1], values: [[true]], expected: [1] },
])('Typing of the values are strict: difference($array, ...$values) returns $expected', ({ array, values, expected }) => {
  expect(difference(array, ...values)).toEqual(expected);
  expect(isArrayLikeObjectMock).toHaveBeenNthCalledWith(1, array)
})

/**
 * Values that are not arrays are ignored
 */
test.each([
  { array: [1, 2, 3], values: [2], expected: [1, 2, 3] },
  { array: [1, 2, 3], values: ['2'], expected: [1, 2, 3] },
  { array: [1, 2, 3], values: [null], expected: [1, 2, 3] },
  { array: [1, 2, 3], values: [undefined], expected: [1, 2, 3] },
  { array: [1, 2, 3], values: [true], expected: [1, 2, 3] },
  { array: [1, 2, 3], values: [2, 3, [1]], expected: [2, 3] },
  { array: [1, 2, 3], values: [[1], 2], expected: [2, 3] },
  { array: ['a', 'b'], values: ['a'], expected: ['a', 'b'] },
])('Values that are not arrays are ignored: difference($array, ...$values) returns $expected', ({ array, values, expected }) => {
  expect(difference(array, ...values)).toEqual(expected);
  expect(isArrayLikeObjectMock).toHaveBeenNthCalledWith(1, array)
})

/**
 * Objects are compared by reference
 */
const object = { a: 1 }
const anotherObject = { a: 1 }

test.each([
  { array: [object], values: [[anotherObject]], expected: [object] },
  { array: [object], values: [[object]], expected: [] },
  { array: [object, anotherObject], values: [[object]], expected: [anotherObject] },
])('Objects are compared by reference: difference($array, ...$values) returns $expected', ({ array, values, expected }) => {
  expect(difference(array, ...values)).toEqual(expected);
  expect(isArrayLikeObjectMock).toHaveBeenNthCalledWith(1, array)
})

/**
 * Nested arrays are treated as their own values
 */
test.each([
  { array: [[1, 2], 3], values: [[[1, 2]]], expected: [[1, 2], 3] },
  { array: [[1, 2], 3], values: [[[1, 2], 3]], expected: [[1, 2]] },
  { array: [[1, 2], 3], values: [[3]], expected: [[1, 2]] },
])('Nested arrays are treated as their own values: difference($array, ...$values) returns $expected', ({ array, values, expected }) => {
  expect(difference(array, ...values)).toEqual(expected);
  expect(isArrayLikeObjectMock).toHaveBeenNthCalledWith(1, array)
})

/**
 * Non-array-like inputs
 */
test.each([
  { array: 5, values: [], expected: [] },
  { array: NaN, values: [], expected: [] },
  { array: true, values: [], expected: [] },
  { array: Symbol('a'), values: [], expected: [] },
  { array: null, values: [], expected: [] },
  { array: 10n, values: [], expected: [] },
  { array: new Set([1,2,3]), values: [], expected: [] },
])('Non-array-like inputs yield empty array: difference($array, ...$values) returns $expected', ({ array, values, expected }) => {
  isArrayLikeObjectMock.mockReturnValue(false);
  expect(difference(array, ...values)).toEqual(expected);
  expect(isArrayLikeObjectMock).toHaveBeenNthCalledWith(1, array)
})
