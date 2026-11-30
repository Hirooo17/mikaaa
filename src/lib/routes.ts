import { chapters } from '../content/months.ts'
export type Route =
  | { page: 'atlas' }
  | { page: 'index' }
  | { page: 'chapter'; id: string }
  | { page: 'sail'; id?: string }
export function readRoute(hash: string): Route {
  const value = hash.replace(/^#\/?/, '')
  if (value === 'index') return { page: 'index' }
  const id = value.split('/')[1]
  if (value === 'sail') return { page: 'sail' }
  if (id && value === 'sail/' + id && chapters.some((c) => c.id === id))
    return { page: 'sail', id }
  if (
    value === 'chapter/' + id &&
    id &&
    chapters.some((chapter) => chapter.id === id)
  )
    return { page: 'chapter', id }
  return { page: 'atlas' }
}
export function monthLabel(month: string, short = false) {
  return new Intl.DateTimeFormat('en', {
    month: short ? 'short' : 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(month + '-01T00:00:00Z'))
}
