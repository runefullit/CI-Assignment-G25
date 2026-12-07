import { test, expect } from '@jest/globals'
import defaultTo from '../src/defaultTo.js'

/**
 * Valid values are returned as is
 */
test.each([
  { value: 1, defaultValue: 10, expected: 1 },
  { value: -1, defaultValue: 10, expected: -1 },
  { value: 0, defaultValue: 10, expected: 0 },
  { value: -0, defaultValue: 10, expected: -0 },
  { value: 1.5, defaultValue: 10, expected: 1.5 },
  { value: 'test', defaultValue: 'default', expected: 'test' },
  { value: true, defaultValue: false, expected: true },
])('Valid value is returned instead of default: defaultTo($value, $defaultValue) returns $expected', ({ value, defaultValue, expected }) => {
  expect(defaultTo(value, defaultValue)).toBe(expected);
})

/**
 * Undefined and null return the default value
 */
test.each([
  { value: undefined, defaultValue: 10, expected: 10 },
  { value: null, defaultValue: 10, expected: 10 },
  { value: undefined, defaultValue: 'default', expected: 'default' },
  { value: null, defaultValue: 'default', expected: 'default' },
  { value: undefined, defaultValue: -1.5, expected: -1.5 },
])('Undefined and null return the default value: defaultTo($value, $defaultValue) returns $expected', ({ value, defaultValue, expected }) => {
  expect(defaultTo(value, defaultValue)).toBe(expected);
})

/**
 * Default value is returned no matter the type
 */
test.each([
  { value: undefined, defaultValue: undefined, expected: undefined },
  { value: null, defaultValue: null, expected: null },
  { value: undefined, defaultValue: null, expected: null },
  { value: null, defaultValue: undefined, expected: undefined },
  { value: null, defaultValue: 0, expected: 0 },
  { value: null, defaultValue: '', expected: '' },
  { value: null, defaultValue: false, expected: false },
  { value: null, defaultValue: NaN, expected: NaN },
])('Default value is returned unchanged: defaultTo($value, $defaultValue) returns $expected', ({ value, defaultValue, expected }) => {
  expect(defaultTo(value, defaultValue)).toBe(expected);
})

/**
 * Missing arguments
 */
test('Missing default value returns undefined when value is null: defaultTo(null) returns undefined', () => {
  expect(defaultTo(null)).toBe(undefined);
})

test('Missing default value returns the value if it is valid: defaultTo(5) returns 5', () => {
  expect(defaultTo(5)).toBe(5);
})

test('No arguments returns undefined: defaultTo() returns undefined', () => {
  expect(defaultTo()).toBe(undefined);
})

/**
 * NaN, the default code only checks for null/undefined, so NaN returns as is
 */
test.each([
  { value: NaN, defaultValue: 10, expected: NaN },
  { value: NaN, defaultValue: 'default', expected: NaN },
])('NaN is returned as a valid value, instead of default: defaultTo($value, $defaultValue) returns $expected', ({ value, defaultValue, expected }) => {
  expect(defaultTo(value, defaultValue)).toBe(expected);
})