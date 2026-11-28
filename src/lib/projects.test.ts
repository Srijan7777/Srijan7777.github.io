import { describe, expect, it } from 'vitest'
import { PAGE_SIZE, visibleProjects } from './projects'
import type { Project } from '../data/profile'

const mk = (name: string, tags: Project['tags']): Project => ({ name, description: '', stack: [], tags })
const all = [
  mk('a', ['Backend']),
  mk('b', ['AI']),
  mk('c', ['AI', 'Backend']),
  mk('d', ['Full-stack']),
  mk('e', ['AI']),
  mk('f', ['AI']),
  mk('g', ['AI']),
  mk('h', ['AI']),
]

describe('visibleProjects', () => {
  it('shows everything for "All", capped at the page size until expanded', () => {
    expect(PAGE_SIZE).toBe(6)
    expect(visibleProjects(all, 'All', false)).toEqual({ shown: all.slice(0, 6), hidden: 2 })
    expect(visibleProjects(all, 'All', true)).toEqual({ shown: all, hidden: 0 })
  })

  it('keeps only projects carrying the tag, in original order', () => {
    expect(visibleProjects(all, 'Backend', false).shown.map((p) => p.name)).toEqual(['a', 'c'])
    expect(visibleProjects(all, 'AI', false)).toEqual({
      shown: [all[1], all[2], all[4], all[5], all[6], all[7]],
      hidden: 0,
    })
  })
})
