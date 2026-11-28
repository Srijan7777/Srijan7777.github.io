import { FiBookOpen, FiMapPin } from 'react-icons/fi'
import { profile } from '../data/profile'
import { Reveal } from './Reveal'
import { Gold, Section } from './Section'

export function Education() {
  return (
    <Section id="education" index="02" label="Education" title={<>Where I <Gold>studied</Gold></>}>
      <div className="grid max-w-3xl gap-5">
        {profile.education.map((e) => (
          <Reveal key={e.school}>
            <article className="flex gap-5 rounded-2xl border border-line bg-gradient-to-b from-[#161616] to-[#111] p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber/10 text-xl text-amber">
                <FiBookOpen aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">{e.degree}</h3>
                <p className="mt-1 text-gold">{e.school}</p>
                <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-400">
                  <span>{e.year}</span>
                  <span className="inline-flex items-center gap-1">
                    <FiMapPin aria-hidden="true" /> {e.location}
                  </span>
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
