import { FiMail } from 'react-icons/fi'
import { profile } from '../data/profile'
import { EmailMenu } from './EmailMenu'
import { ResumeButton } from './ResumeButton'
import { Reveal } from './Reveal'
import { SocialIcon } from './SocialIcon'

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-white/5 px-5 py-24 text-center md:px-16">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.2em] text-amber">05 / Contact</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
          Let's <span className="text-gold">talk</span>
        </h2>
        <p className="mx-auto mt-4 max-w-md text-neutral-400">Open to backend roles · {profile.location}</p>
        <div className="mt-8 flex justify-center gap-3">
          {profile.socials.map((s) => (
            <SocialIcon key={s.kind} social={s} size="lg" />
          ))}
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ResumeButton />
          <EmailMenu
            label="Email me"
            className="inline-flex items-center gap-2 rounded-md border border-amber px-5 py-3 text-sm font-semibold text-amber transition hover:bg-amber/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
          >
            <FiMail aria-hidden="true" /> Email me
          </EmailMenu>
        </div>
        <p className="mt-16 text-xs text-neutral-600">
          © {new Date().getFullYear()} {profile.name} · built with React, TypeScript & Three.js
        </p>
      </Reveal>
    </footer>
  )
}
