export type TypeState = { phrase: number; chars: number; deleting: boolean }

/** One tick of the typing animation: type forward, flip to deleting at full length, then advance. */
export function nextTypeState(s: TypeState, phrases: string[]): TypeState {
  const full = phrases[s.phrase].length
  if (!s.deleting) {
    return s.chars < full ? { ...s, chars: s.chars + 1 } : { ...s, deleting: true }
  }
  if (s.chars > 0) return { ...s, chars: s.chars - 1 }
  return { phrase: (s.phrase + 1) % phrases.length, chars: 0, deleting: false }
}
