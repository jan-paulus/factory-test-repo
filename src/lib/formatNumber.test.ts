import { describe, expect, it } from 'vitest'
import { formatCompact } from './formatNumber'

describe('formatCompact', () => {
  it('formats thousands', () => {
    expect(formatCompact(1234)).toBe('1.2K')
  })

  it('formats millions', () => {
    expect(formatCompact(1500000)).toBe('1.5M')
  })

  it('leaves small numbers as-is', () => {
    expect(formatCompact(0)).toBe('0')
    expect(formatCompact(999)).toBe('999')
  })

  it('handles negatives', () => {
    expect(formatCompact(-1234)).toBe('-1.2K')
    expect(formatCompact(-1500000)).toBe('-1.5M')
  })
})
