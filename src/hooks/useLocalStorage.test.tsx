import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { useLocalStorage } from './useLocalStorage'

describe('useLocalStorage', () => {
  beforeEach(() => window.localStorage.clear())

  it('returns the initial value when nothing is stored', () => {
    const { result } = renderHook(() => useLocalStorage('k', 5))
    expect(result.current[0]).toBe(5)
  })

  it('reads an existing stored value', () => {
    window.localStorage.setItem('k', JSON.stringify({ a: 1 }))
    const { result } = renderHook(() => useLocalStorage('k', { a: 0 }))
    expect(result.current[0]).toEqual({ a: 1 })
  })

  it('falls back to initial on invalid JSON', () => {
    window.localStorage.setItem('k', '{not json')
    const { result } = renderHook(() => useLocalStorage('k', 'fallback'))
    expect(result.current[0]).toBe('fallback')
  })

  it('persists updates as JSON', () => {
    const { result } = renderHook(() => useLocalStorage('k', 1))
    act(() => result.current[1](2))
    expect(result.current[0]).toBe(2)
    expect(window.localStorage.getItem('k')).toBe('2')
  })

  it('supports functional updates', () => {
    const { result } = renderHook(() => useLocalStorage('k', 1))
    act(() => result.current[1]((n) => n + 1))
    expect(result.current[0]).toBe(2)
    expect(window.localStorage.getItem('k')).toBe('2')
  })
})
