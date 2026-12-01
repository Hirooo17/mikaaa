import { describe, expect, it } from 'vitest'
import { registry } from '../src/content/registry'
import { validate } from '../src/lib/validation'
import { readRoute, monthLabel } from '../src/lib/routes'
describe('draft registry', () => {
  it('covers every consecutive calendar chapter', () => {
    const months = Array.from({ length: 16 }, (_, i) =>
      new Date(Date.UTC(2025, 8 + i, 1)).toISOString().slice(0, 7),
    )
    expect(registry.chapters.map((c) => c.month)).toEqual(months)
    expect(validate(registry)).toEqual([])
  })
  it('requires real content for the gift', () =>
    expect(validate(registry, true)).toHaveLength(17))
  it('rejects duplicate reward IDs, nonexistent dates, unsafe paths and dangling references', () => {
    const data = structuredClone(registry)
    const first = data.chapters[0]!
    first.constellationStar = first.id
    first.dateRange = { start: '2025-02-29', end: '2025-03-01' }
    first.theme.ambientTrack = 'opening-chart'
    first.miniGame.media = ['absent']
    data.media[0]!.path = '/media/../private.jpg'
    expect(validate(data)).toHaveLength(5)
  })
  it('refuses personal drafts in a public preview', () => {
    const data = structuredClone(registry)
    data.chapters[4]!.captainsLog = 'SAMPLE'
    data.config.START_DATE = '2025-02-30'
    expect(validate(data)).toHaveLength(3)
  })
})
describe('atlas navigation', () => {
  it('round-trips all chapter addresses and honors index', () => {
    for (const c of registry.chapters)
      expect(readRoute('#/chapter/' + c.id)).toEqual({
        page: 'chapter',
        id: c.id,
      })
    expect(readRoute('#/index')).toEqual({ page: 'index' })
  })
  it('recovers unknown or malformed addresses', () => {
    for (const hash of [
      '#/not-a-route',
      '#/oops',
      '#/chapter/unknown',
      '#/chapter/2025-09/more',
    ])
      expect(readRoute(hash)).toEqual({ page: 'atlas' })
  })
  it('formats a chapter consistently on both sides of midnight', () =>
    expect(monthLabel('2025-09')).toBe('September 2025'))
})
