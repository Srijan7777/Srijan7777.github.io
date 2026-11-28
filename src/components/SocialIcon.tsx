import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { SiLeetcode } from 'react-icons/si'
import type { Social, SocialKind } from '../data/profile'
import { EmailMenu, type MenuPlacement } from './EmailMenu'

const ICONS: Record<SocialKind, typeof FiGithub> = {
  linkedin: FiLinkedin,
  github: FiGithub,
  leetcode: SiLeetcode,
  email: FiMail,
}

type Props = { social: Social; size?: 'md' | 'lg'; menuPlacement?: MenuPlacement }

export function SocialIcon({ social, size = 'md', menuPlacement = 'top' }: Props) {
  const Icon = ICONS[social.kind]
  const box = size === 'lg' ? 'h-12 w-12 text-lg' : 'h-10 w-10 text-base'
  const look = `${box} grid place-items-center rounded-full border border-white/10 bg-white/5 text-neutral-200 backdrop-blur transition hover:-translate-y-0.5 hover:border-amber hover:text-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber`

  // A bare mailto link does nothing for visitors without a desktop mail app, so email gets a menu.
  if (social.kind === 'email') {
    return (
      <EmailMenu className={look} label={social.label} placement={menuPlacement}>
        <Icon aria-hidden="true" />
      </EmailMenu>
    )
  }

  return (
    <a href={social.href} aria-label={social.label} title={social.label} target="_blank" rel="noreferrer" className={look}>
      <Icon aria-hidden="true" />
    </a>
  )
}
