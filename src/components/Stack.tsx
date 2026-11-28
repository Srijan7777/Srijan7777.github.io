import { profile } from '../data/profile'
import { Reveal } from './Reveal'
import { Gold, Section } from './Section'

export function Stack() {
  return (
    <Section id="stack" index="03" label="Tech stack" title={<>What I <Gold>build with</Gold></>}>
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {profile.stack.map((group, i) => (
          <Reveal key={group.label} delay={(i % 2) * 80}>
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold">{group.label}</h3>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-white/[0.02] px-3.5 py-1.5 text-[13px] text-neutral-200 transition hover:-translate-y-0.5 hover:border-amber hover:text-amber"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
