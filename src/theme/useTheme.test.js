import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTheme } from './useTheme'

const STORAGE_KEY = 'mr-hamza-math-game:theme'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.dataset.theme = ''
})

afterEach(() => {
  document.documentElement.dataset.theme = ''
})

describe('useTheme', () => {
  it('defaults to light when nothing is stored and the system has no dark preference', () => {
    const { result } = renderHook(() => useTheme())

    expect(result.current.theme).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('toggling flips the theme and persists it, applying data-theme to <html>', () => {
    const { result } = renderHook(() => useTheme())

    act(() => {
      result.current.toggleTheme()
    })

    expect(result.current.theme).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('dark')
  })

  it('a previously-stored choice is used as the initial theme', () => {
    window.localStorage.setItem(STORAGE_KEY, 'dark')
    const { result } = renderHook(() => useTheme())

    expect(result.current.theme).toBe('dark')
  })
})
