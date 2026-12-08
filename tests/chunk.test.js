import { jest, test, expect } from '@jest/globals'

const sliceMock = jest.fn()
jest.unstable_mockModule('../src/slice.js', () => ({ default: sliceMock }))
const toIntegerMock = jest.fn()
jest.unstable_mockModule('../src/toInteger.js', () => ({ default: toIntegerMock }))

const { default: chunk } = await import('../src/chunk.js')
/*
Notes:
- resIndex isn't updated in the function. As result, only the first element of the result array is populated repeatedly.
*/

test.each([
  { array: ['a', 'b', 'c', 'd'], num: 2, expected: [['a', 'b'], ['c', 'd']] },
  { array: ['a', 'b', 'c', 'd'], num: 3, expected: [['a', 'b', 'c'], ['d']] },
])('Positive test cases: chunk($array, $num) returns $expected', ({ array, num, expected }) => {
  expect(chunk(array, num)).toEqual(expected);
})

test.each([
  { array: [], num: 2, expected: [] },
  { array: [], num: 3, expected: [] },
])('Chunking empty array: chunk($array, $num) returns $expected', ({ array, num, expected }) => {
  expect(chunk(array, num)).toEqual(expected);
})

test.each([
  { array: ['a', 'b', 'c', 'd'], num: 0, expected: [] },
  { array: ['a', 'b', 'c', 'd'], num: -3, expected: [] },
])('Chunking with zero or negative chunk length: chunk($array, $num) returns $expected', ({ array, num, expected }) => {
  expect(chunk(array, num)).toEqual(expected);
})

test.each([
  { array: 'abcd', num: 2, expected: [['a', 'b'], ['c', 'd']] },
])('Chunking array-like objects: chunk($array, $num) returns $expected', ({ array, num, expected }) => {
  expect(chunk(array, num)).toEqual(expected);
})

test('Chunking without a size defaults to one element per chunk', () => {
  expect(chunk(['a', 'b', 'c'])).toEqual([['a'], ['b'], ['c']]);
})

test.each([
  { array: ['a', 'b', 'c'], num: 1, expected: [['a'], ['b'], ['c']] },
  { array: ['a', 'b', 'c'], num: 3, expected: [['a', 'b', 'c']] },
  { array: ['a', 'b', 'c'], num: 5, expected: [['a', 'b', 'c']] },
])('Chunk size boundary: chunk($array, $num) returns $expected', ({ array, num, expected }) => {
  expect(chunk(array, num)).toEqual(expected);
})

test.each([
  { array: null, num: 2, expected: [] },
  { array: undefined, num: 2, expected: [] },
])('Chunking a nullish input: chunk($array, $num) returns $expected', ({ array, num, expected }) => {
  expect(chunk(array, num)).toEqual(expected);
})

test.each([
  { array: ['a', 'b', 'c'], num: 2.8, expected: [['a', 'b'], ['c']] },
  { array: ['a', 'b', 'c'], num: '2', expected: [['a', 'b'], ['c']] },
  { array: ['a', 'b', 'c'], num: NaN, expected: [] },
  { array: ['a', 'b', 'c'], num: 'invalid', expected: [] },
  { array: ['a', 'b', 'c'], num: Infinity, expected: [['a', 'b', 'c']] }, // Bit-shift operation in slice.js implicitly casts the Infinity value to 32-bit integer resulting in overflow
])('Chunk size is converted to an integer: chunk($array, $num) returns $expected', ({ array, num, expected }) => {
  expect(chunk(array, num)).toEqual(expected);
})
