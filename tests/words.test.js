import { test, expect } from '@jest/globals'
import words from '../src/words.js'

/**
 * Simple words separated by spaces
 */
test.each([
  { string: 'hello world', expected: ['hello', 'world'] },
  { string: 'one two three', expected: ['one', 'two' ,'three'] },
  { string: 'one', expected: ['one'] },
  { string: 'a b c', expected: ['a', 'b' ,'c'] },
])('Splitting space separated words: words($string) returns $expected', ({string, expected }) => {
  expect(words(string)).toEqual(expected);
})

/**
 * Extra whitespaces
 */

test.each([
  { string: '  before', expected: ['before'] },
  { string: 'after  ', expected: ['after'] },
  { string: 'inbetween     spaces', expected: ['inbetween', 'spaces'] },
  { string: '\ttabbed\twords', expected: ['tabbed', 'words'] },
  { string: 'new\nline', expected: ['new', 'line'] },
])('Extra whitspaces are ignored: words($string) returns $expected', ({ string, expected }) => {
  expect(words(string)).toEqual(expected);
})


/**
 * Symbols are treated as separators
 */
test.each([
  { string: 'fred, barney, & pebbles', expected: ['fred', 'barney', 'pebbles'] },
  { string: 'Hello, World!', expected: ['Hello', 'World'] },
  { string: 'period.inside.sentence', expected: ['period', 'inside', 'sentence'] },
  { string: 'who?what!when;where', expected: ['who', 'what', 'when', 'where'] },
  { string: '(words) [in] {brackets}', expected: ['words', 'in', 'brackets'] },
  { string: '"quoted" text', expected: ['quoted', 'text'] },
])('Symblos are not part of words: words($string) returns $expected', ({ string, expected }) => {
  expect(words(string)).toEqual(expected);
})

/**
 * Common identifier separators
 */
test.each([
  { string: 'pro_tester_case', expected: ['pro', 'tester', 'case'] },
  { string: 'good-file-name', expected: ['good', 'file', 'name'] },
  { string: 'path/to/file', expected: ['path', 'to', 'file'] },
  { string: '--foo-bar--', expected: ['foo', 'bar'] },
  { string: '__FOO_BAR__', expected: ['FOO', 'BAR'] },
])('Splitting identifiers with separators: words($string) returns $expected', ({ string, expected }) => {
  expect(words(string)).toEqual(expected);
})

/**
 * Uppercasing changes split words
 */
test.each([
  { string: 'upperCase', expected: ['upper', 'Case'] },
  { string: 'DogCat', expected: ['Dog', 'Cat'] },
  { string: 'dogCatBird', expected: ['dog', 'Cat', 'Bird'] },
  { string: 'XMLHttpRequest', expected: ['XML', 'Http', 'Request'] },
  { string: 'parseHTMLString', expected: ['parse', 'HTML', 'String'] },
  { string: 'ALLCAPS', expected: ['ALLCAPS'] },
  { string: 'lowercase', expected: ['lowercase'] },
])('Splitting when casing changes: words($string) returns $expected', ({ string, expected }) => {
  expect(words(string)).toEqual(expected);
})

/**
 * Numbers
 */
test.each([
  { string: '123', expected: ['123'] },
  { string: '1 2 3', expected: ['1', '2', '3'] },
  { string: 'abc 123', expected: ['abc', '123'] },
  { string: 'version2', expected: ['version', '2'] },
  { string: '123abc', expected: ['123', 'abc'] },
  { string: 'item_67_name', expected: ['item', '67', 'name'] },
])('Numbers work as words: words($string) returns $expected', ({ string, expected }) => {
  expect(words(string)).toEqual(expected);
})

/**
 * Strings without any words
 */
test.each([
  { string: '', expected: [] },
  { string: ' ', expected: [] },
  { string: '     ', expected: [] },
  { string: '\n\t', expected: [] },
  { string: '!!!', expected: [] },
  { string: '- _ / .', expected: [] },
  { string: '&&&', expected: [] },
])('Strings with no words return an empty list: words($string) returns $expected', ({ string, expected }) => {
  expect(words(string)).toEqual(expected);
})

/**
 * Non-ASCII letters
 */
test.each([
  { string: 'café mari', expected: ['café', 'mari'] },
  { string: 'nice résumé', expected: ['nice', 'résumé'] },
  { string: 'jalapeño, piñata', expected: ['jalapeño', 'piñata'] },
  { string: 'kimiRäikkönen', expected: ['kimi', 'Räikkönen'] },
])('Non-ASCII letters are part of words: words($string) returns $expected', ({ string, expected }) => {
  expect(words(string)).toEqual(expected);
})

/**
 * Inputs that are not strings
 */
test.each([
  { string: undefined },
  { string: null },
  { string: 123 },
  { string: {} },
  { string: true },
])('Non-string input throws a TypeError: words($string)', ({ string }) => {
  expect(() => words(string)).toThrow(TypeError);
})