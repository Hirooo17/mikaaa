import type { Chapter as Record } from '../content/schema'
import { monthLabel } from '../lib/routes'
import { Icon } from './Icon'
import type { CSSProperties } from 'react'
export function Chapter({ chapter }: { chapter: Record }) {
  return (
    <article
      className="sheet"
      style={{ '--chapter-ink': chapter.theme.palette } as CSSProperties}
    >
      <p className="kicker">
        <Icon name="book" /> Chapter notes · {monthLabel(chapter.month)}
      </p>
      <h1 tabIndex={-1}>{chapter.title}</h1>
      <p className="tagline">{chapter.subtitle}</p>
      <dl>
        {[
          ['Landmark', chapter.theme.landmark],
          ['Weather', chapter.theme.weather],
          ['Chapter', chapter.status],
        ].map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <h2>Captain’s log</h2>
      <p>
        {chapter.status === 'published' && chapter.captainsLog
          ? chapter.captainsLog
          : 'Draft chapter. A space for this month’s memories.'}
      </p>
      <a className="brass" href="#/index">
        Browse island index
      </a>
      <a className="brass" href={'#/sail/' + chapter.id}>
        Sail to this harbor
      </a>
    </article>
  )
}
