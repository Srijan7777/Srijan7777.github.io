import { profile } from '../data/profile'
import { Highlight } from './Highlight'
import { Reveal } from './Reveal'
import { Gold, Section } from './Section'

export function Experience() {
  return (
    <Section id="experience" index="01" label="Experience" title={<>Where I've <Gold>shipped</Gold></>}>
      <Reveal>
        <p className="max-w-3xl text-lg text-neutral-300">
          <span className="text-2xl font-bold text-amber">{profile.yearsExperience}</span>{' '}
          {profile.experienceSummary}
        </p>
      </Reveal>

      <ol className="relative mt-14 border-l-2 border-amber/20 pl-8 md:pl-10">
        {profile.experience.map((job, i) => (
          <li key={job.company} className="relative mb-14 last:mb-0">
            <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full bg-amber shadow-[0_0_0_5px_rgba(251,146,60,0.15)] md:-left-[49px]" />
            <Reveal delay={i * 80}>
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                <h3 className="text-xl font-semibold text-white">
                  {job.role} <span className="text-neutral-500">·</span> <span className="text-gold">{job.company}</span>
                </h3>
                <p className="text-xs text-neutral-400">
                  {job.period} · {job.location}
                </p>
              </div>
              <ul className="mt-5 space-y-3">
                {job.bullets.map((b) => (
                  <li key={b} className="relative pl-5 leading-relaxed text-neutral-300 before:absolute before:left-0 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-amber/60">
                    <Highlight text={b} />
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
