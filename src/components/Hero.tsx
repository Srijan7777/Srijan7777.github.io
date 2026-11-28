import { lazy, Suspense, useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { profile } from '../data/profile'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useTypewriter } from '../hooks/useTypewriter'

// Three.js is most of the bundle; load it after the text so the hero paints immediately.
const Globe = lazy(() => import('./Globe').then((m) => ({ default: m.Globe })))
import { ResumeButton } from './ResumeButton'
import { SocialIcon } from './SocialIcon'

export function Hero() {
  const reduced = useReducedMotion()
  const typed = useTypewriter(profile.phrases, reduced)
  const [scattered, setScattered] = useState(false)

  return (
    <header id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Swarm covers the whole hero (so it can scatter across it); the sphere itself sits right
          on desktop and faded behind the text on phones. */}
      <Suspense fallback={null}>
        <Globe
          animate={!reduced}
          onScatterChange={setScattered}
          className="pointer-events-none absolute inset-0 animate-[fadein_1.2s_ease] opacity-30 md:opacity-100"
        />
      </Suspense>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(251,146,60,0.10),transparent_60%)]" />

      <a
        href="#top"
        aria-label="Home"
        className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-full border-2 border-white text-sm font-bold text-white transition hover:border-amber hover:text-amber md:left-10 md:top-8"
      >
        {profile.initials}
      </a>

      <nav aria-label="Social links" className="absolute right-6 top-8 hidden flex-col gap-3 md:flex lg:right-10">
        {profile.socials.map((s) => (
          <SocialIcon key={s.kind} social={s} menuPlacement="left" />
        ))}
      </nav>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 md:px-16">
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl">
          Hey, I'm {profile.firstName}
        </h1>
        <p className="mt-6 min-h-8 font-type text-base text-neutral-200 sm:text-2xl" aria-label={profile.phrases.join(', ')}>
          <span aria-hidden="true">
            {typed}
            <span className="ml-0.5 inline-block w-[0.6ch] animate-pulse bg-gold">&nbsp;</span>
          </span>
        </p>
        <p className="mt-2 max-w-md text-sm text-neutral-500">{profile.location}</p>
        <div className="mt-9">
          <ResumeButton />
        </div>
        <div className="mt-8 flex gap-3 md:hidden">
          {profile.socials.map((s) => (
            <SocialIcon key={s.kind} social={s} />
          ))}
        </div>
      </div>

      <a
        href="#experience"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-xs text-neutral-500 transition hover:text-amber"
      >
        scroll
        <FiChevronDown className={reduced ? '' : 'animate-bounce'} aria-hidden="true" />
      </a>

      {!reduced && (
        <p aria-hidden="true" className="pointer-events-none absolute bottom-7 right-10 hidden text-xs text-amber/60 md:block">
          {scattered ? 'click to bring it back' : 'move your mouse · click to scatter'}
        </p>
      )}
    </header>
  )
}
