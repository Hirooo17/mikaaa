import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { chapters } from '../content/months'
import { media } from '../content/media'
import { monthLabel } from '../lib/routes'
import { HarborArt } from './HarborArt'
import './shore.css'

const chapter = chapters.find((c) => c.id === '2025-09')!
const places = [
  { id: 'letter', name: 'Lighthouse letter', symbol: '✉', x: 16, y: 40 },
  { id: 'photos', name: 'Polaroid wall', symbol: '▧', x: 44, y: 60 },
  { id: 'log', name: 'Captain’s log', symbol: '≋', x: 60, y: 56 },
  { id: 'star', name: 'Constellation star', symbol: '✧', x: 76, y: 69 },
  { id: 'bottle', name: 'Shore bottle', symbol: '♢', x: 89, y: 57 },
] as const
type Place = (typeof places)[number]['id']
const studies = [
  ['Lighthouse at first light', '133 64 240 184'],
  ['Sails in the sheltered bay', '207 275 260 180'],
  ['The harbor print line', '546 205 238 175'],
  ['The log keeper’s cabin', '739 183 260 180'],
  ['The eastern headland', '973 165 280 190'],
  ['The pine-covered cay', '3 127 228 165'],
] as const

function Letter({ still }: { still: boolean }) {
  const body =
    chapter.status === 'published' ? chapter.lighthouseLetter?.text : null
  const text =
    body ??
    'A space for the first lighthouse letter. Its words will be added before the gift voyage.'
  const [count, setCount] = useState(still ? text.length : 0)
  useEffect(() => {
    if (still || count >= text.length) return
    const timer = window.setTimeout(
      () => setCount((n) => Math.min(text.length, n + 4)),
      40,
    )
    return () => window.clearTimeout(timer)
  }, [count, still, text.length])
  return (
    <>
      {!body && <p className="shore-draft">Draft letter</p>}
      <p className="letter-script" aria-hidden="true">
        {still ? text : text.slice(0, count)}
      </p>
      <p className="sr-only">{text}</p>
      {!still && count < text.length && (
        <button onClick={() => setCount(text.length)}>Show full letter</button>
      )}
    </>
  )
}

function Photos() {
  const photos = chapter.status === 'published' ? chapter.photos : []
  const total = photos.length || studies.length
  const [index, setIndex] = useState(0)
  const [failed, setFailed] = useState<string | null>(null)
  const start = useRef<number | null>(null)
  function move(direction: number) {
    setIndex((value) => (value + direction + total) % total)
  }
  const photo = photos[index]
  const asset =
    photo &&
    media.find((item) => item.id === photo.mediaId && item.type === 'image')
  const study = studies[index % studies.length]!
  return (
    <div
      className="shore-gallery"
      onKeyDown={(e) => {
        if (e.altKey || e.metaKey || e.ctrlKey) return
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          move(e.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
    >
      {!photos.length && (
        <p className="shore-draft">
          Sample illustrations · personal photos pending
        </p>
      )}
      <figure
        onPointerDown={(e) => {
          start.current = e.clientX
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerUp={(e) => {
          if (
            start.current !== null &&
            Math.abs(e.clientX - start.current) > 36
          )
            move(e.clientX < start.current ? 1 : -1)
          start.current = null
        }}
        onPointerCancel={() => {
          start.current = null
        }}
      >
        {photo ? (
          asset && failed !== asset.id ? (
            <img
              src={asset.path}
              alt={photo.alt || asset.alt}
              onError={() => setFailed(asset.id)}
            />
          ) : (
            <div className="missing-print">Photograph unavailable</div>
          )
        ) : (
          <div role="img" aria-label={study[0]}>
            <HarborArt viewBox={study[1]} />
          </div>
        )}
        <figcaption aria-live="polite">
          {photo?.caption ?? study[0]}{' '}
          <small>
            {index + 1} / {total}
          </small>
        </figcaption>
      </figure>
      {total > 1 && (
        <div className="photo-actions">
          <button onClick={() => move(-1)}>Previous print</button>
          <button onClick={() => move(1)}>Next print</button>
        </div>
      )}
    </div>
  )
}
type ShoreProps = {
  onRead: () => void
  onStar: () => void
  onLeave: () => void
  collected: boolean
  still: boolean
}
export function Shore({
  onRead,
  onStar,
  onLeave,
  collected,
  still,
}: ShoreProps) {
  const [place, setPlace] = useState<Place | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const drag = useRef<{ pointer: number; x: number; left: number } | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [])
  useEffect(() => {
    const el = dialog.current
    if (!place || !el) return
    if (!el.open) el.showModal()
    return () => {
      if (el.open) el.close()
    }
  }, [place])
  function open(id: Place, button: HTMLElement) {
    opener.current = button
    if (id === 'letter' || id === 'photos' || id === 'log') onRead()
    setPlace(id)
  }
  function close() {
    dialog.current?.close()
    setPlace(null)
    opener.current?.focus({ preventScroll: true })
  }
  function startDrag(e: ReactPointerEvent<HTMLDivElement>) {
    if (
      e.pointerType === 'touch' ||
      e.button !== 0 ||
      (e.target as Element).closest('button')
    )
      return
    drag.current = {
      pointer: e.pointerId,
      x: e.clientX,
      left: e.currentTarget.scrollLeft,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const selected = places.find((p) => p.id === place)
  return (
    <section
      className={'shore-scene' + (still ? ' shore-still' : '')}
      aria-label="September shore"
    >
      <div className="shore-mast">
        <div>
          <p className="kicker">Shore journal · {monthLabel(chapter.month)}</p>
          <h1 ref={heading} tabIndex={-1}>
            {chapter.title}
          </h1>
        </div>
        <button className="brass" onClick={onLeave}>
          Return to sea
        </button>
      </div>
      <div className="shore-plate">
        <div
          className="panorama-scroll"
          aria-label="Harbor panorama, scroll sideways to explore"
          tabIndex={0}
          onScroll={(e) => {
            e.currentTarget.style.setProperty(
              '--shore-scroll',
              e.currentTarget.scrollLeft + 'px',
            )
          }}
          onPointerDown={startDrag}
          onLostPointerCapture={() => {
            drag.current = null
          }}
          onPointerCancel={() => {
            drag.current = null
          }}
          onPointerMove={(e) => {
            if (drag.current?.pointer === e.pointerId)
              e.currentTarget.scrollLeft =
                drag.current.left + drag.current.x - e.clientX
          }}
          onPointerUp={() => {
            drag.current = null
          }}
        >
          <div className="panorama-sheet">
            <HarborArt parallax={!still} />
            {places.map((p) => (
              <button
                key={p.id}
                className={`shore-pin ${p.id}-hotspot`}
                style={{ left: p.x + '%', top: p.y + '%' }}
                onClick={(e) => open(p.id, e.currentTarget)}
                aria-label={p.name}
                title={p.name}
              >
                <span>{p.symbol}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="shore-key">
          <span>Harbor panorama</span>
          <span>Pan the coast or choose a place below</span>
        </div>
      </div>
      <nav aria-label="Harbor places" className="shore-places">
        {places.map((p) => (
          <button
            key={p.id}
            className={'shore-place-' + p.id}
            onClick={(e) => open(p.id, e.currentTarget)}
          >
            <span aria-hidden="true">{p.symbol}</span>
            {p.name}
            {p.id === 'star' && collected ? ' · collected' : ''}
          </button>
        ))}
      </nav>
      {place && selected && (
        <dialog
          className="shore-dialog"
          ref={dialog}
          aria-labelledby="place-title"
          onCancel={(e) => {
            e.preventDefault()
            close()
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              const r = e.currentTarget.getBoundingClientRect()
              if (
                e.clientX < r.left ||
                e.clientX > r.right ||
                e.clientY < r.top ||
                e.clientY > r.bottom
              )
                close()
            }
          }}
        >
          <div className="shore-dialog-heading">
            <h2 id="place-title">{selected.name}</h2>
            <button autoFocus onClick={close}>
              Close
            </button>
          </div>
          {place === 'letter' && <Letter still={still} />}
          {place === 'photos' && <Photos />}
          {place === 'log' && (
            <>
              <p className="shore-draft">
                {chapter.status === 'published'
                  ? 'Monthly entry'
                  : 'Draft entry'}
              </p>
              <p>
                {chapter.status === 'published' && chapter.captainsLog
                  ? chapter.captainsLog
                  : 'The September log is waiting for its first entry.'}
              </p>
            </>
          )}
          {place === 'star' && (
            <>
              <div className="shore-star-art" aria-hidden="true">
                ✦
              </div>
              <p role="status">
                {collected
                  ? 'This harbor’s star is in your constellation.'
                  : 'A golden star rests in a hollow of the tide-worn rocks.'}
              </p>
              {!collected && (
                <button className="brass" onClick={onStar}>
                  Collect star
                </button>
              )}
            </>
          )}
          {place === 'bottle' && (
            <>
              <p className="shore-draft">
                {chapter.status === 'published' && chapter.bottles.length
                  ? 'Shore note'
                  : 'Draft shore note'}
              </p>
              <p>
                {(chapter.status === 'published' && chapter.bottles[0]?.note) ||
                  'A tiny roll of paper sits inside the sea-glass bottle. A personal note can be tucked here later.'}
              </p>
            </>
          )}
        </dialog>
      )}
    </section>
  )
}
