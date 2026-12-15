import { describe, expect, it } from 'vitest'
import { maxTwoDecimal } from '@/helpers/validation'

describe('maxTwoDecimal', () => {
  it.each([0, 1, 1.1, 1.15, 19.99, 1234567.89, 9007199254740991, 1e21])('accepts %s', (value) => {
    expect(maxTwoDecimal(value)).toBe(true)
  })

  it.each([0.001, 1.005, 19.999, 0.1 + 0.2, 1e-7, -1, NaN, Infinity])('rejects %s', (value) => {
    expect(maxTwoDecimal(value)).toBe(false)
  })

  it('accepts an empty input and the text an input holds', () => {
    expect(maxTwoDecimal(null as unknown as number)).toBe(true)
    expect(maxTwoDecimal(undefined as unknown as number)).toBe(true)
    expect(maxTwoDecimal('12.30' as unknown as number)).toBe(true)
    expect(maxTwoDecimal('12.345' as unknown as number)).toBe(false)
  })
})
