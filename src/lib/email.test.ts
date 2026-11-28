import { describe, expect, it } from 'vitest'
import { gmailComposeUrl, mailtoUrl } from './email'

describe('email links', () => {
  it('builds a Gmail compose URL addressed to the recipient', () => {
    expect(gmailComposeUrl('a.b+c@example.com')).toBe(
      'https://mail.google.com/mail/?view=cm&fs=1&to=a.b%2Bc%40example.com',
    )
  })

  it('builds a plain mailto link', () => {
    expect(mailtoUrl('me@example.com')).toBe('mailto:me@example.com')
  })
})
