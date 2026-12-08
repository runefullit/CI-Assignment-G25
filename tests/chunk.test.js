import { jest, test, expect } from '@jest/globals'

const sliceMock = jest.fn()
jest.unstable_mockModule('../src/slice.js', () => ({ default: sliceMock }))
const toIntegerMock = jest.fn()
jest.unstable_mockModule('../src/toInteger.js', () => ({ default: toIntegerMock }))

const { default: chunk } = await import('../src/chunk.js')

// test('Chunk uses each give slice once', () => {
//   sliceMock
//     .mockReturnValueOnce(['a', 'b'])
//     .mockReturnValueOnce(['c', 'd'])
//   toIntegerMock.whenCalledWith(2).mockReturnValue(2)
//
//   expect(chunk(['a', 'b', 'c', 'd'], 2)).toEqual([['a', 'b'], ['c', 'd']])
// })
//
// test('Chunk has shorter final array when array length is not divisible by chunk length', () => {
//   sliceMock
//     .mockReturnValueOnce(['a', 'b', 'c'])
//     .mockReturnValueOnce(['d'])
//   toIntegerMock.whenCalledWith(3).mockReturnValue(3)
//
//   expect(chunk(['a', 'b', 'c', 'd'], 3)).toEqual([['a', 'b', 'c'], ['d']])
// })


test.each([
  { array: ['a', 'b', 'c', 'd'], num: 2, expected: [['a', 'b'], ['c', 'd']] },
  { array: ['a', 'b', 'c', 'd'], num: 3, expected: [['a', 'b', 'c'], ['d']] },
])('Positive test cases: chunk($array, $num) returns $expected', ({ array, num, expected }) => {
  expected.forEach(v => sliceMock.mockReturnValueOnce(v))
  toIntegerMock.mockReturnValue(num)
  expect(chunk(array, num)).toEqual(expected);
})

test.each([
  { array: [], num: 2, expected: [] },
  { array: [], num: 3, expected: [] },
])('Chunking empty array: chunk($array, $num) returns $expected', ({ array, num, expected }) => {
  expected.forEach(v => sliceMock.mockReturnValueOnce(v))
  toIntegerMock.mockReturnValue(num)
  expect(chunk(array, num)).toEqual(expected);
})

test.each([
  { array: ['a', 'b', 'c', 'd'], num: 0, expected: [] },
  { array: ['a', 'b', 'c', 'd'], num: -3, expected: [] },
])('Chunking with zero or negative chunk length: chunk($array, $num) returns $expected', ({ array, num, expected }) => {
  expected.forEach(v => sliceMock.mockReturnValueOnce(v))
  toIntegerMock.mockReturnValue(num)
  expect(chunk(array, num)).toEqual(expected);
})

test.each([
  { array: 'abcd', num: 2, expected: [['a', 'b'], ['c', 'd']] },
])('Chunking array-like objects: chunk($array, $num) returns $expected', ({ array, num, expected }) => {
  expected.forEach(v => sliceMock.mockReturnValueOnce(v))
  toIntegerMock.mockReturnValue(num)
  expect(chunk(array, num)).toEqual(expected);
})

test.each([
  { array: ['a', 'b', 'c'], expected: [['a'], ['b'], ['c']] },
])('Chunking without a size defaults to one element per chunk', ({ array, expected }) => {
  expected.forEach(v => sliceMock.mockReturnValueOnce(v))
  toIntegerMock.mockReturnValue(1)
  expect(chunk(array)).toEqual(expected);
})

test.each([
  { array: ['a', 'b', 'c'], num: 1, expected: [['a'], ['b'], ['c']] },
  { array: ['a', 'b', 'c'], num: 3, expected: [['a', 'b', 'c']] },
  { array: ['a', 'b', 'c'], num: 5, expected: [['a', 'b', 'c']] },
])('Chunk size boundary: chunk($array, $num) returns $expected', ({ array, num, expected }) => {
  expected.forEach(v => sliceMock.mockReturnValueOnce(v))
  toIntegerMock.mockReturnValue(num)
  expect(chunk(array, num)).toEqual(expected);
})

test.each([
  { array: null, num: 2, expected: [] },
  { array: undefined, num: 2, expected: [] },
])('Chunking a nullish input: chunk($array, $num) returns $expected', ({ array, num, expected }) => {
  expected.forEach(v => sliceMock.mockReturnValueOnce(v))
  toIntegerMock.mockReturnValue(num)
  expect(chunk(array, num)).toEqual(expected);
})

test.each([
  { array: ['a', 'b', 'c'], num: 2.8, toInt: 2, expected: [['a', 'b'], ['c']] },
  { array: ['a', 'b', 'c'], num: '2', toInt: 2, expected: [['a', 'b'], ['c']] },
  { array: ['a', 'b', 'c'], num: NaN, toInt: 0, expected: [] },
  { array: ['a', 'b', 'c'], num: 'invalid', toInt: 0, expected: [] },
  { array: ['a', 'b', 'c'], num: Infinity, toInt: 1.7976931348623157e+308, expected: [['a', 'b', 'c']] },
])('Chunk size is converted to an integer: chunk($array, $num) returns $expected', ({ array, num, toInt, expected }) => {
  expected.forEach(v => sliceMock.mockReturnValueOnce(v))
  toIntegerMock.mockReturnValue(toInt)
  expect(chunk(array, num)).toEqual(expected);
})
