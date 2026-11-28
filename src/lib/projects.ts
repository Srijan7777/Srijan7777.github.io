import type { Project, ProjectTag } from '../data/profile'

export type ProjectFilter = 'All' | ProjectTag
export const PROJECT_FILTERS: ProjectFilter[] = ['All', 'Backend', 'AI', 'Full-stack']
export const PAGE_SIZE = 6

/** Projects matching the filter (original order); collapsed lists stop at PAGE_SIZE. */
export function visibleProjects(projects: Project[], filter: ProjectFilter, expanded: boolean) {
  const matching = filter === 'All' ? projects : projects.filter((p) => p.tags.includes(filter))
  const shown = expanded ? matching : matching.slice(0, PAGE_SIZE)
  return { shown, hidden: matching.length - shown.length }
}
