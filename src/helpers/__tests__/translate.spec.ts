import { describe, expect, it } from 'vitest'
import { t } from '@/helpers/translate'
import { maxlength, password } from '@/helpers/validation'

describe('t', () => {
  it('returns the string for a key', () => {
    expect(t('copy')).toBe('Copy')
  })

  it('fills in the params, zero included', () => {
    expect(t('color_picker_open', { color: '#3B755F' })).toBe(
      'Open color picker. Current color: #3B755F',
    )
    expect(t('rules.min_value', { limit: 0 })).toBe(
      'Please provide a value more than or equal to 0!',
    )
  })

  it('puts a param in as it is, even when it looks like a replacement pattern', () => {
    expect(t('color_picker_for', { label: "$& {label} $'" })).toBe("Color picker for $& {label} $'")
  })
})

describe('rule messages', () => {
  it('names the limit', () => {
    expect(maxlength(5)('123456')).toBe(
      'Invalid character length, please insert 5 characters or less!',
    )
  })

  it('explains what a password needs', () => {
    expect(password('secret')).toContain('at least 6 letters')
    expect(password('Secret!')).toBe(true)
  })
})
