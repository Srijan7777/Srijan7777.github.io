import { describe, expect, it } from 'vitest'
import { nextTypeState, type TypeState } from './typewriter'

const phrases = ['ab', 'xyz']

describe('nextTypeState', () => {
  it('types one character per step', () => {
    const s: TypeState = { phrase: 0, chars: 0, deleting: false }
    expect(nextTypeState(s, phrases)).toEqual({ phrase: 0, chars: 1, deleting: false })
  })

  it('starts deleting once the phrase is fully typed', () => {
    const s: TypeState = { phrase: 0, chars: 2, deleting: false }
    expect(nextTypeState(s, phrases)).toEqual({ phrase: 0, chars: 2, deleting: true })
  })

  it('removes one character per step while deleting', () => {
    const s: TypeState = { phrase: 0, chars: 2, deleting: true }
    expect(nextTypeState(s, phrases)).toEqual({ phrase: 0, chars: 1, deleting: true })
  })

  it('moves to the next phrase when fully deleted, wrapping around', () => {
    expect(nextTypeState({ phrase: 0, chars: 0, deleting: true }, phrases)).toEqual({
      phrase: 1,
      chars: 0,
      deleting: false,
    })
    expect(nextTypeState({ phrase: 1, chars: 0, deleting: true }, phrases)).toEqual({
      phrase: 0,
      chars: 0,
      deleting: false,
    })
  })
})
