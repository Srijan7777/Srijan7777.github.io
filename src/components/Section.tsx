import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = { id: string; index: string; label: string; title: ReactNode; children: ReactNode }

export function Section({ id, index, label, title, children }: Props) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-white/5 px-5 py-20 md:px-16 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-amber">
            {index} / {label}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}

/** Gold accent for one word inside a heading. */
export const Gold = ({ children }: { children: ReactNode }) => <span className="text-gold">{children}</span>
