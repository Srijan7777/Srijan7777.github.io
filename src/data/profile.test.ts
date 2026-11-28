import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { profile } from './profile'

const allStrings = (v: unknown): string[] =>
  typeof v === 'string'
    ? [v]
    : Array.isArray(v)
      ? v.flatMap(allStrings)
      : v && typeof v === 'object'
        ? Object.values(v).flatMap(allStrings)
        : []

describe('profile data', () => {
  it('uses only https or mailto links', () => {
    const urls = [
      ...profile.socials.map((s) => s.href),
      ...profile.projects.flatMap((p) => (p.repo ? [p.repo] : [])),
    ]
    for (const u of urls) expect(u).toMatch(/^(https:\/\/|mailto:)/)
  })

  it('never contains a phone number', () => {
    for (const s of allStrings(profile)) expect(s).not.toMatch(/\+?\d[\d\s-]{9,}\d/)
  })

  it('shows every resume bullet: 6 for UKG, 4 for Infosys', () => {
    const byCompany = Object.fromEntries(profile.experience.map((j) => [j.company, j.bullets.length]))
    expect(byCompany).toEqual({ UKG: 6, Infosys: 4 })
  })

  it('tags every project with at least one filter tab', () => {
    expect(profile.projects).toHaveLength(7)
    for (const p of profile.projects) {
      expect(p.tags.length).toBeGreaterThan(0)
      for (const t of p.tags) expect(['Backend', 'AI', 'Full-stack']).toContain(t)
    }
  })

  it('points the resume link at a file that exists in public/', () => {
    expect(profile.resumeUrl).toBe('/Srijan_Bharadwaj_Resume.pdf')
    expect(existsSync(resolve(__dirname, '../../public', profile.resumeUrl.slice(1)))).toBe(true)
  })
})
