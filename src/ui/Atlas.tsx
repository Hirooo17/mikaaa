import { chapters } from '../content/months'
import { media } from '../content/media'
import { monthLabel } from '../lib/routes'
import { Icon } from './Icon'

const first = chapters[0]!
const markers = [
  [21, 58],
  [54, 30],
  [81, 55],
  [70, 81],
] as const

export function Atlas() {
  const chart = media.find((asset) => asset.id === 'opening-chart')!
  return (
    <>
      <div className="intro">
        <div>
          <p className="kicker">The captain’s atlas</p>
          <h1 tabIndex={-1}>The Voyage of Us</h1>
          <p className="tagline">Every memory is an island.</p>
          <a className="brass embark" href="#/sail">
            Take the helm
          </a>
        </div>
        <div className="edition">
          <Icon name="compass" />
          <span>
            VOYAGE CHART
            <br />
            <b>SEP 2025 — DEC 2026</b>
          </span>
        </div>
      </div>
      <div className="spread">
        <section className="map-panel" aria-labelledby="chart-title">
          <div className="map-head">
            <span className="eyeline">
              <Icon name="chart" /> Sea chart
            </span>
            <span className="folio">PLATE I</span>
          </div>
          <div className="chart">
            <img src={chart.path} alt={chart.alt} />
            <div className="chart-caption">
              <span>THE ARCHIPELAGO</span>
              <h2 id="chart-title">Opening Waters</h2>
            </div>
            {markers.map(([x, y], i) => (
              <a
                key={i}
                className="pin"
                style={{ left: x + '%', top: y + '%' }}
                href={'#/chapter/' + chapters[i]!.id}
                aria-label={'Preview ' + chapters[i]!.title}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>
              </a>
            ))}
          </div>
          <div className="map-foot">
            <span>
              <i className="legend-line" /> Memory Current
            </span>
            <span>Charted islands · 01–04</span>
          </div>
        </section>
        <aside className="field">
          <div className="eyeline">
            <Icon name="book" /> Field notes
          </div>
          <div className="field-rule" />
          <p className="chapter-no">
            CHAPTER 01 <span>/ {chapters.length}</span>
          </p>
          <h2>{first.title}</h2>
          <p className="hand">{monthLabel(first.month)}</p>
          <div className="field-facts">
            <span>
              <Icon name="anchor" />
              {first.theme.biome}
            </span>
            <span>
              <Icon name="sun" />
              {first.theme.timeOfDay}
            </span>
          </div>
          <a className="brass" href={'#/chapter/' + first.id}>
            Open chapter notes
          </a>
        </aside>
      </div>
      <div className="section-head">
        <h2>Island register</h2>
        <a href="#/index">View all {chapters.length} islands</a>
      </div>
      <div className="register">
        {chapters.slice(0, 4).map((chapter, i) => (
          <a key={chapter.id} href={'#/chapter/' + chapter.id}>
            <span className="number">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <small>{monthLabel(chapter.month, true)}</small>
              <strong>{chapter.title}</strong>
            </div>
          </a>
        ))}
      </div>
    </>
  )
}
