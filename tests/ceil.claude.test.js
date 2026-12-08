import ceil from '../src/ceil.js'

describe('ceil', () => {
  describe('default precision (0)', () => {
    it('rounds up positive decimals', () => {
      expect(ceil(4.006)).toBe(5)
      expect(ceil(4.1)).toBe(5)
      expect(ceil(4.9)).toBe(5)
    })

    it('leaves integers unchanged', () => {
      expect(ceil(4)).toBe(4)
      expect(ceil(0)).toBe(0)
      expect(ceil(-4)).toBe(-4)
    })

    it('rounds negative decimals toward zero (towards +Infinity)', () => {
      expect(ceil(-4.1)).toBe(-4)
      expect(ceil(-4.9)).toBe(-4)
    })

    it('returns -0 for small negative values', () => {
      expect(Object.is(ceil(-0.5), -0)).toBe(true)
    })

    it('rounds tiny positive values up to 1', () => {
      expect(ceil(0.0001)).toBe(1)
    })
  })

  describe('positive precision', () => {
    it('rounds up to the given number of decimal places', () => {
      expect(ceil(6.004, 2)).toBe(6.01)
      expect(ceil(6.001, 1)).toBe(6.1)
      expect(ceil(1.2345, 3)).toBe(1.235)
    })

    it('leaves values already at the precision unchanged', () => {
      expect(ceil(6.01, 2)).toBe(6.01)
      expect(ceil(1.5, 1)).toBe(1.5)
    })

    it('handles negative numbers with precision', () => {
      expect(ceil(-6.009, 2)).toBe(-6)
      expect(ceil(-6.019, 2)).toBe(-6.01)
    })

    it('returns the same number if precision exceeds its decimals', () => {
      expect(ceil(1.5, 5)).toBe(1.5)
    })
  })

  describe('negative precision', () => {
    it('rounds up to tens, hundreds, etc.', () => {
      expect(ceil(6040, -2)).toBe(6100)
      expect(ceil(41, -1)).toBe(50)
      expect(ceil(1234, -3)).toBe(2000)
    })

    it('leaves values already aligned unchanged', () => {
      expect(ceil(6000, -2)).toBe(6000)
    })

    it('handles negative numbers', () => {
      expect(ceil(-6040, -2)).toBe(-6000)
    })

    it('rounds small values up to the precision unit', () => {
      expect(ceil(1, -2)).toBe(100)
    })
  })

  describe('precision of 0 explicitly', () => {
    it('behaves like the default', () => {
      expect(ceil(4.006, 0)).toBe(5)
    })
  })

  describe('special values', () => {
    it('returns Infinity and -Infinity unchanged', () => {
      expect(ceil(Infinity)).toBe(Infinity)
      expect(ceil(-Infinity)).toBe(-Infinity)
    })

    it('returns NaN for NaN', () => {
      expect(ceil(NaN)).toBeNaN()
    })

    it('handles very large numbers', () => {
      expect(ceil(Number.MAX_SAFE_INTEGER)).toBe(Number.MAX_SAFE_INTEGER)
    })
  })

  describe('non-numeric input', () => {
    it('coerces numeric strings', () => {
      expect(ceil('4.006')).toBe(5)
    })

    it('returns NaN for non-numeric strings', () => {
      expect(ceil('abc')).toBeNaN()
    })
  })

  describe('function properties', () => {
    it('is a function', () => {
      expect(typeof ceil).toBe('function')
    })

    it('does not mutate its input', () => {
      const n = 4.006
      ceil(n, 2)
      expect(n).toBe(4.006)
    })
  })
})
