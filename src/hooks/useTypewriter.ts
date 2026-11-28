import { useEffect, useState } from 'react'
import { nextTypeState, type TypeState } from '../lib/typewriter'

const TYPE_MS = 70
const DELETE_MS = 35
const HOLD_FULL_MS = 1600
const HOLD_EMPTY_MS = 400

/** Cycles through phrases, typing and deleting. With `paused`, shows the first phrase statically. */
export function useTypewriter(phrases: string[], paused: boolean): string {
  const [s, setS] = useState<TypeState>({ phrase: 0, chars: 0, deleting: false })

  useEffect(() => {
    if (paused) return
    const full = s.chars === phrases[s.phrase].length
    const delay = !s.deleting && full ? HOLD_FULL_MS : s.deleting && s.chars === 0 ? HOLD_EMPTY_MS : s.deleting ? DELETE_MS : TYPE_MS
    const id = window.setTimeout(() => setS((cur) => nextTypeState(cur, phrases)), delay)
    return () => window.clearTimeout(id)
  }, [s, phrases, paused])

  return paused ? phrases[0] : phrases[s.phrase].slice(0, s.chars)
}
