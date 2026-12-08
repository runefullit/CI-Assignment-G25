import add from '../src/add.js'

describe('add', () => {
  describe('basic addition', () => {
    it('adds two positive numbers', () => {
      expect(add(6, 4)).toBe(10)
    })

    it('adds two negative numbers', () => {
      expect(add(-6, -4)).toBe(-10)
    })

    it('adds a positive and a negative number', () => {
      expect(add(6, -4)).toBe(2)
      expect(add(-6, 4)).toBe(-2)
    })

    it('returns 0 when adding opposites', () => {
      expect(add(5, -5)).toBe(0)
    })
  })

  describe('zero handling', () => {
    it('treats 0 as the identity', () => {
      expect(add(0, 7)).toBe(7)
      expect(add(7, 0)).toBe(7)
      expect(add(0, 0)).toBe(0)
    })
  })

  describe('decimals', () => {
    it('adds decimal numbers', () => {
      expect(add(1.5, 2.25)).toBeCloseTo(3.75)
    })

    it('exhibits standard floating point behaviour', () => {
      expect(add(0.1, 0.2)).toBeCloseTo(0.3)
    })
  })

  describe('special numeric values', () => {
    it('handles Infinity', () => {
      expect(add(Infinity, 1)).toBe(Infinity)
      expect(add(-Infinity, 1)).toBe(-Infinity)
    })

    it('returns NaN for Infinity + -Infinity', () => {
      expect(add(Infinity, -Infinity)).toBeNaN()
    })

    it('handles large numbers', () => {
      expect(add(Number.MAX_SAFE_INTEGER, 1)).toBe(Number.MAX_SAFE_INTEGER + 1)
    })
  })

  describe('missing / non-numeric arguments', () => {
    it('returns the other value when one argument is undefined', () => {
      expect(add(6, undefined)).toBe(6)
      expect(add(undefined, 4)).toBe(4)
    })

    it('returns the default (0) when both arguments are undefined', () => {
      expect(add(undefined, undefined)).toBe(0)
      expect(add()).toBe(0)
    })

    it('coerces numeric strings to numbers', () => {
      expect(add('6', '4')).toBe(10)
    })

    it('returns NaN for non-numeric strings', () => {
      expect(add('a', 1)).toBeNaN()
    })
  })

  describe('function properties', () => {
    it('is a function', () => {
      expect(typeof add).toBe('function')
    })

    it('does not mutate its arguments', () => {
      const a = 1
      const b = 2
      add(a, b)
      expect(a).toBe(1)
      expect(b).toBe(2)
    })
  })
})
