export type Status = 'draft' | 'published'
export const games = [
  'match',
  'jigsaw',
  'fishing',
  'lanterns',
  'dig',
  'stars',
  'quiz',
] as const
export type Game = {
  type: (typeof games)[number]
  prompt: string | null
  media: string[]
}
export interface Media {
  id: string
  path: string
  type: 'image' | 'audio' | 'video'
  access: 'public-placeholder' | 'public-approved'
  alt: string
  caption: string
  transcript?: string
  width?: number
  height?: number
  provenance: string
}
export interface Chapter {
  id: string
  month: string
  status: Status
  title: string
  subtitle: string
  dateRange: { start: string; end: string } | null
  theme: {
    palette: string
    biome: string
    weather: string
    timeOfDay: string
    ambientTrack: string | null
    landmark: string
  }
  captainsLog: string | null
  lighthouseLetter: { text: string; voiceNote?: string } | null
  photos: { mediaId: string; caption: string; alt: string }[]
  highlightMoment: string | null
  bottles: { id: string; note: string }[]
  song: { title: string; artist: string; url: string } | null
  miniGame: Game
  quiz: { question: string; choices: string[]; answer: number }[]
  stats: [MonthlyStat | null, MonthlyStat | null, MonthlyStat | null]
  secretSpot: { id: string; hint: string | null }
  constellationStar: string
}
interface MonthlyStat {
  label: string
  value: number
  unit: string
}
export interface VoyageConfig {
  HER_NAME: string | null
  MY_NAME: string | null
  SHIP_NAME: string | null
  MEET_DATE: string | null
  START_DATE: string | null
  ANNIVERSARY_DATE: string | null
  giftReleaseDate: string | null
  timezone: string
  decorativePasscode: string | null
  constellationShape: 'heart' | 'initials'
  finalLetter: string | null
}
