import { projects } from '../data/content'

export const PROJECT_HASH_PREFIX = '#project-'

export const projectHash = (project) => `${PROJECT_HASH_PREFIX}${project.id}`

export const projectFromHash = () => {
  if (!window.location.hash.startsWith(PROJECT_HASH_PREFIX)) return null
  const id = decodeURIComponent(window.location.hash.slice(PROJECT_HASH_PREFIX.length))
  return projects.find((p) => p.id === id) ?? null
}

export const projectShareUrl = (project) =>
  `${window.location.origin}${window.location.pathname}${projectHash(project)}`
