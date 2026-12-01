import type { Media } from './schema.ts'
export const media: Media[] = [
  { id:'welcome-sea',path:'/media/welcome-sea.svg',type:'image',access:'public-placeholder',alt:'An ivory-sailed cutter at lantern-lit dusk beneath a crescent moon.',caption:'Welcome waters',width:1600,height:900,provenance:'Original procedural SVG for The Voyage of Us.' },
  {
    id: 'opening-chart',
    path: '/media/chart.svg',
    type: 'image',
    access: 'public-placeholder',
    alt: 'An engraved sea chart with a lighthouse harbor, lantern grove, reef and a ship under sail.',
    caption: 'The opening waters',
    width: 1200,
    height: 620,
    provenance: 'Original procedural SVG made for The Voyage of Us.',
  },
]
