import { beforeEach, jest, test, expect } from '@jest/globals'


const isObjectMock = jest.fn()
jest.unstable_mockModule('../src/isObject.js', () => ({ default: isObjectMock }))
const isSymbolMock = jest.fn()
jest.unstable_mockModule('../src/isSymbol.js', () => ({ default: isSymbolMock }))

const { default: toNumber } = await import('../src/toNumber.js')


beforeEach(() => {
  isObjectMock.mockReset().mockReturnValue(false)
  isSymbolMock.mockReset().mockReturnValue(false)
})

function expectNonNumberTypeChecks(value) {
  expect(isSymbolMock).toHaveBeenNthCalledWith(1, value)
  expect(isObjectMock).toHaveBeenNthCalledWith(1, value)
}

/**
 * Numbers are returned as is
 */
test.each([
  { value: 3.2, expected: 3.2 },
  { value: 1, expected: 1 },
  { value: -1, expected: -1 },
  { value: 0, expected: 0 },
  { value: -0, expected: -0 },
  { value: Infinity, expected: Infinity },
  { value: -Infinity, expected: -Infinity },
  { value: NaN, expected: NaN },
  { value: Number.MIN_VALUE, expected: 5e-324 },
  { value: Number.MAX_VALUE, expected: Number.MAX_VALUE },
  { value: Number.MAX_SAFE_INTEGER, expected: 9007199254740991 },
])('Numbers are returned unchanged: toNumber($value) returns $expected', ({ value, expected }) => {
  expect(toNumber(value)).toBe(expected);
  expect(isSymbolMock).not.toHaveBeenCalled()
  expect(isObjectMock).not.toHaveBeenCalled()
})

/**
 * Decimal strings
 */
test.each([
  { value: '3.2', expected: 3.2 },
  { value: '67', expected: 67 },
  { value: '-5', expected: -5 },
  { value: '+5', expected: 5 },
  { value: '0', expected: 0 },
  { value: '-0', expected: -0 },
  { value: '.5', expected: 0.5 },
  { value: '5.', expected: 5 },
  { value: '-.5', expected: -0.5 },
  { value: '1e3', expected: 1000 },
  { value: '1E3', expected: 1000 },
  { value: '1e-3', expected: 0.001 },
  { value: '-1.5e2', expected: -150 },
  { value: '010', expected: 10 },
  { value: '007', expected: 7 },
])('Decimal strings are converted: toNumber($value) returns $expected', ({ value, expected }) => {
  expect(toNumber(value)).toBe(expected);
  expectNonNumberTypeChecks(value)
})

/**
 * Whitespaces around string are ignored
 */
test.each([
  { value: '  67', expected: 67 },
  { value: '67  ', expected: 67 },
  { value: '  67  ', expected: 67 },
  { value: '\n67\t', expected: 67 },
  { value: '\r\n 3.5 \r\n', expected: 3.5 },
])('Whitespace around the string is ignored: toNumber($value) returns $expected', ({ value, expected }) => {
  expect(toNumber(value)).toBe(expected);
  expectNonNumberTypeChecks(value)
})

/**
 * Empty and whitespace only strings return zero
 */
test.each([
  { value: '', expected: 0 },
  { value: ' ', expected: 0 },
  { value: '     ', expected: 0 },
  { value: '\n\t\r', expected: 0 },
])('Empty and blank strings return zero: toNumber($value) returns $expected', ({ value, expected }) => {
  expect(toNumber(value)).toBe(expected);
  expectNonNumberTypeChecks(value)
})

/**
 * Strings that are not numbers
 */
test.each([
  { value: 'abc', expected: NaN },
  { value: '123abc', expected: NaN },
  { value: 'abc123', expected: NaN },
  { value: '1,000', expected: NaN },
  { value: '1_000', expected: NaN },
  { value: '1 000', expected: NaN },
  { value: '1.2.3', expected: NaN },
  { value: '--5', expected: NaN },
  { value: '+-5', expected: NaN },
  { value: 'NaN', expected: NaN },
])('String that are not numbers return NaN: toNumber($value) returns $expected', ({ value, expected }) => {
  expect(toNumber(value)).toBe(expected);
  expectNonNumberTypeChecks(value)
})

/**
 * Binary strings
 */
test.each([
  { value: '0b0', expected: 0 },
  { value: '0b1', expected: 1 },
  { value: '0b1010', expected: 10 },
  { value: '0B1111', expected: 15 },
])('Binary strings are converted: toNumber($value) returns $expected', ({ value, expected }) => {
  expect(toNumber(value)).toBe(expected);
  expectNonNumberTypeChecks(value)
})

/**
 * Octal strings
 */
test.each([
  { value: '0o0', expected: 0 },
  { value: '0o7', expected: 7 },
  { value: '0o10', expected: 8 },
  { value: '0O17', expected: 15 },
])('Octal strings are converted: toNumber($value) returns $expected', ({ value, expected }) => {
  expect(toNumber(value)).toBe(expected);
  expectNonNumberTypeChecks(value)
})

/**
 * Hexadecimal strings
 */
test.each([
  { value: '0x0', expected: 0 },
  { value: '0x10', expected: 16 },
  { value: '0xff', expected: 255 },
  { value: '0XFF', expected: 255 },
  { value: '0xABC', expected: 2748 },
])('Hexadecimal strings are converted: toNumber($value) returns $expected', ({ value, expected }) => {
  expect(toNumber(value)).toBe(expected);
  expectNonNumberTypeChecks(value)
})

/**
 * Signed hexadecimal strings return NaN
 */
test.each([
  '+0x1',
  '-0x1',
  '+0xff',
  '-0xFF',
])('Signed hexadecimal strings return NaN: toNumber($value)', (value) => {
  expect(toNumber(value)).toBeNaN();
  expectNonNumberTypeChecks(value)
})

/**
 * Primitive data types
 */
test.each([
  { value: null, expected: 0 },
  { value: true, expected: 1 },
  { value: false, expected: 0 },
  { value: undefined, expected: NaN },
])('Primitive data values are converted: toNumber($value)', ({ value, expected }) => {
  expect(toNumber(value)).toBe(expected);
  expectNonNumberTypeChecks(value)
})

test.each([
  { description: 'symbol primitive', value: Symbol('value') },
  { description: 'boxed symbol', value: Object(Symbol('value')) },
])('Symbol values return NaN: $description', ({ value }) => {
  isSymbolMock.mockReturnValue(true)
  expect(toNumber(value)).toBeNaN()
  expect(isSymbolMock).toHaveBeenCalledWith(value)
  expect(isObjectMock).not.toHaveBeenCalled()
})

const objectValueOfResult = { toString: () => '6' }

test.each([
  { value: { valueOf: () => 5 }, valueOfResult: 5, innerIsObject: false, expected: 5 },
  {
    value: { valueOf: () => objectValueOfResult },
    valueOfResult: objectValueOfResult,
    innerIsObject: true,
    expected: 6,
  },
])('Object values are converted through valueOf: toNumber($value) returns $expected', ({ value, valueOfResult, innerIsObject, expected }) => {
  isSymbolMock.mockReturnValue(false)
  isObjectMock.mockReturnValueOnce(true).mockReturnValueOnce(innerIsObject)
  expect(toNumber(value)).toBe(expected)
  expect(isSymbolMock).toHaveBeenCalledWith(value)
  expect(isObjectMock).toHaveBeenNthCalledWith(1, value)
  expect(isObjectMock).toHaveBeenNthCalledWith(2, valueOfResult)
  expect(isObjectMock).toHaveBeenCalledTimes(2)
})
