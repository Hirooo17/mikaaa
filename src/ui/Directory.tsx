import { useState } from 'react'
import { chapters } from '../content/months'
import { monthLabel } from '../lib/routes'
export function Directory() {
  const [query, setQuery] = useState('')
  const rows = chapters.filter((c) =>
    [c.title, monthLabel(c.month), c.month, c.theme.biome]
      .join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  )
  return (
    <>
      <p className="kicker">The captain’s atlas</p>
      <h1 tabIndex={-1}>Island index</h1>
      <p className="tagline">Find a chapter by name, month, or coast.</p>
      <label className="search">
        Search islands
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <p role="status">
        {rows.length} {rows.length === 1 ? 'island' : 'islands'} found
      </p>
      <div className="directory">
        {rows.map((c) => (
          <a href={'#/chapter/' + c.id} key={c.id}>
            <small>{monthLabel(c.month)}</small>
            <h2>{c.title}</h2>
            <p>{c.subtitle}</p>
          </a>
        ))}
      </div>
    </>
  )
}
