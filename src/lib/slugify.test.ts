import { describe, expect, it } from 'vitest'
import { slugify } from './slugify'

describe('slugify', () => {
  it('lowercases', () => {
    expect(slugify('Hello World')).toBe('hello-world')
  })
  it('folds accents', () => {
    expect(slugify('Crème Brûlée à la façon')).toBe('creme-brulee-a-la-facon')
  })
  it('collapses runs of non-alphanumerics', () => {
    expect(slugify('a  &&  b__c--d')).toBe('a-b-c-d')
  })
  it('trims leading and trailing dashes', () => {
    expect(slugify('  --Hello!--  ')).toBe('hello')
  })
  it('keeps digits', () => {
    expect(slugify('Top 10 of 2024')).toBe('top-10-of-2024')
  })
  it('returns empty string for empty or symbol-only input', () => {
    expect(slugify('')).toBe('')
    expect(slugify('!!! ???')).toBe('')
  })
  it('drops characters with no ASCII fold', () => {
    expect(slugify('日本語')).toBe('')
  })
})
