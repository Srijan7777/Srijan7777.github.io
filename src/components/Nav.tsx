import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { ResumeButton } from './ResumeButton'

const LINKS = [
  ['experience', 'experience'],
  ['education', 'education'],
  ['stack', 'stack'],
  ['projects', 'projects'],
  ['contact', 'contact'],
] as const

/** Slim sticky bar that only appears once the hero has scrolled away. */
export function Nav() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      aria-label="Sections"
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/80 backdrop-blur-md transition duration-300 ${
        shown ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-full opacity-0'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 md:px-16">
        <a href="#top" className="text-sm font-bold text-amber" tabIndex={shown ? 0 : -1}>
          {profile.initials}
        </a>
        <div className="flex items-center gap-5 text-xs text-neutral-400">
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="hidden hover:text-white sm:inline" tabIndex={shown ? 0 : -1}>
              {label}
            </a>
          ))}
          <ResumeButton variant="link" />
        </div>
      </div>
    </nav>
  )
}
