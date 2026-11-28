import { useState } from 'react'
import { FiArrowUpRight, FiChevronDown, FiGithub } from 'react-icons/fi'
import { profile, type Project } from '../data/profile'
import { PROJECT_FILTERS, visibleProjects, type ProjectFilter } from '../lib/projects'
import { Reveal } from './Reveal'
import { Gold, Section } from './Section'

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('All')
  const [expanded, setExpanded] = useState(false)
  const { shown, hidden } = visibleProjects(profile.projects, filter, expanded)

  return (
    <Section id="projects" index="04" label="Projects" title={<>Things I've <Gold>built</Gold></>}>
      <div role="tablist" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {PROJECT_FILTERS.map((f) => {
          const active = f === filter
          const n = visibleProjects(profile.projects, f, true).shown.length
          return (
            <button
              key={f}
              role="tab"
              aria-selected={active}
              onClick={() => {
                setFilter(f)
                setExpanded(false)
              }}
              className={`rounded-full border px-4 py-1.5 text-xs transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber ${
                active ? 'border-amber bg-amber text-ink' : 'border-line text-neutral-300 hover:border-amber hover:text-amber'
              }`}
            >
              {f} <span className={active ? 'text-ink/60' : 'text-neutral-500'}>{n}</span>
            </button>
          )
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {shown.map((p) => (
          <ProjectCard key={`${filter}-${p.name}`} project={p} />
        ))}
      </div>

      {hidden > 0 && (
        <div className="mt-10 text-center">
          <button
            onClick={() => setExpanded(true)}
            className="inline-flex items-center gap-2 rounded-md border border-amber px-5 py-2.5 text-sm text-amber transition hover:bg-amber/10"
          >
            Show {hidden} more <FiChevronDown aria-hidden="true" />
          </button>
        </div>
      )}
    </Section>
  )
}

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <Reveal className="h-full">
      <article className="group flex h-full flex-col rounded-2xl border border-line bg-gradient-to-b from-[#161616] to-[#111] p-6 transition hover:-translate-y-1 hover:border-amber/70 hover:shadow-[0_10px_40px_-15px_rgba(251,146,60,0.35)]">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold text-white">{p.name}</h3>
          {p.status && (
            <span className="shrink-0 rounded border border-amber/40 px-2 py-0.5 text-[11px] text-amber">{p.status}</span>
          )}
        </div>
        <p className="mt-3 flex-1 leading-relaxed text-neutral-400">{p.description}</p>
        <p className="mt-5 text-xs text-gold">{p.stack.join(' · ')}</p>
        <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
          {p.repo ? (
            <a
              href={p.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-amber hover:text-gold"
            >
              <FiGithub aria-hidden="true" /> View code
              <FiArrowUpRight className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-sm text-neutral-500">{p.note}</span>
          )}
          <span className="text-[11px] text-neutral-600">{p.tags.join(' · ')}</span>
        </div>
      </article>
    </Reveal>
  )
}
