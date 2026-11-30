import type { registry } from '../content/registry.ts'
import { games } from '../content/schema.ts'

function realDate(value: string) {
  const date = new Date(value + 'T00:00:00Z')
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(+date) &&
    date.toISOString().slice(0, 10) === value
  )
}
export function validate(data: typeof registry, gift = false) {
  const issues: string[] = []
  const ids = new Set<string>()
  function identify(id: string) {
    if (!id.trim() || ids.has(id)) issues.push('Empty or duplicate ID: ' + id)
    ids.add(id)
  }
  if (data.schemaVersion !== 1) issues.push('Unsupported schema version')
  const manifest = new Map(data.media.map((m) => [m.id, m]))
  for (const asset of data.media) {
    identify(asset.id)
    if (!/^\/media\/(?:[\w-]+\/)*[\w-]+\.[\w]+$/.test(asset.path))
      issues.push('Unsafe media path: ' + asset.id)
    if (
      !asset.provenance.trim() ||
      (asset.type === 'image' && !asset.alt.trim())
    )
      issues.push('Missing media description or provenance: ' + asset.id)
  }
  function reference(id: string, kind?: string) {
    const asset = manifest.get(id)
    if (!asset || (kind && asset.type !== kind))
      issues.push('Invalid media reference: ' + id)
  }
  const months = new Set<string>()
  for (const c of data.chapters) {
    identify(c.id)
    identify(c.constellationStar)
    identify(c.secretSpot.id)
    if (!realDate(c.month + '-01') || months.has(c.month))
      issues.push('Invalid or duplicate month: ' + c.month)
    months.add(c.month)
    if (
      c.dateRange &&
      (!realDate(c.dateRange.start) ||
        !realDate(c.dateRange.end) ||
        c.dateRange.start > c.dateRange.end)
    )
      issues.push('Invalid date range: ' + c.id)
    if (!games.includes(c.miniGame.type)) issues.push('Unknown game: ' + c.id)
    c.bottles.forEach((b) => identify(b.id))
    c.photos.forEach((p) => reference(p.mediaId, 'image'))
    c.miniGame.media.forEach((id) => reference(id))
    if (c.theme.ambientTrack) reference(c.theme.ambientTrack, 'audio')
    if (c.lighthouseLetter?.voiceNote)
      reference(c.lighthouseLetter.voiceNote, 'audio')
    if (
      gift &&
      (c.status === 'draft' ||
        !c.captainsLog?.trim() ||
        !c.lighthouseLetter?.text.trim() ||
        /\bSAMPLE\b|TODO\(hero\)|\[PLACEHOLDER\]/i.test(JSON.stringify(c)))
    )
      issues.push('Unfinished gift chapter: ' + c.id)
    if (
      !gift &&
      (c.captainsLog !== null ||
        c.photos.length ||
        c.lighthouseLetter ||
        c.highlightMoment ||
        c.song ||
        c.bottles.length ||
        c.quiz.length ||
        c.stats.some((s) => s !== null) ||
        c.miniGame.prompt ||
        c.status !== 'draft')
    )
      issues.push('Personal content requires protected delivery: ' + c.id)
  }
  const config = data.config
  for (const date of [
    config.MEET_DATE,
    config.START_DATE,
    config.ANNIVERSARY_DATE,
    config.giftReleaseDate,
  ]) {
    if (date !== null && !realDate(date))
      issues.push('Invalid configuration date')
  }
  if (
    !gift &&
    [
      config.HER_NAME,
      config.MY_NAME,
      config.SHIP_NAME,
      config.MEET_DATE,
      config.START_DATE,
      config.ANNIVERSARY_DATE,
      config.giftReleaseDate,
      config.finalLetter,
      config.decorativePasscode,
    ].some((v) => v !== null)
  )
    issues.push('Personal configuration requires protected delivery')
  if (gift && !config.finalLetter?.trim())
    issues.push('Final letter required for gift release')
  return issues
}
