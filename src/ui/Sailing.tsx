import { useCallback, useEffect, useRef, useState } from 'react'
import { config } from '../content/config'
import { monthLabel } from '../lib/routes'
import {
  Voyage,
  ports,
  WIDTH,
  HEIGHT,
  berth,
  daysTogether,
  normalized,
  nightAmount,
  clamp,
} from '../world/voyage'
import type { Port } from '../world/voyage'
import './sailing.css'
import {useProgress,advance,checkpoint,restart} from '../state/progress'
import {Guide} from './Guide'
import {guideCopy} from '../content/guide'

type Panel = 'Destinations' | 'Journal' | 'Settings' | 'Help'
export function Sailing({
  id,
  voyage: v,
}: {
  id?: string | undefined
  voyage: Voyage
}) {
  const lesson=useProgress(s=>s.lesson),stars=useProgress(s=>s.stars.length)
  const guided=lesson!=='free'
  useEffect(
    () => () => {
      v.paused = false
      checkpoint(v)
      v.stop()
    },
    [v],
  )
  const host = useRef<HTMLDivElement>(null),
    dialog = useRef<HTMLDialogElement>(null)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [still, setStill] = useState(
    () => v.stillPreference ?? matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)
  const [ms, setMs] = useState(0)
  const [, refresh] = useState(0)
  const update = useCallback(() => refresh((n) => n + 1), [])
  const [status, say] = useState('')
  const staticMode = still || failed
  useEffect(() => {
    const p = ports.find((p) => p.chapter.id === id)
    if (p) {
      v.travel(p)
      update()
    }
  }, [id, v, update])
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const changed = () => setStill(v.stillPreference ?? media.matches)
    media.addEventListener('change', changed)
    return () => media.removeEventListener('change', changed)
  }, [v])
  useEffect(() => {
    if (staticMode || !host.current) return
    const controller = new AbortController(),
      element = host.current
    setReady(false)
    import('../world/sea')
      .then(async ({ mountSea }) => {
        if (controller.signal.aborted) return
        await mountSea(
          element,
          v,
          controller.signal,
          () => setFailed(true),
          (timing) => {
            setMs(timing)
            update()
          },
        )
        if (!controller.signal.aborted) setReady(true)
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true)
      })
    return () => {
      controller.abort()
      v.release()
    }
  }, [staticMode, v, update])
  const open = useCallback(
    (which: Panel) => {
      v.release()
      v.paused = true
      setPanel(which)
    },
    [v],
  )
  const close = () => {
    dialog.current?.close()
    setPanel(null)
    v.paused = false
  }
  useEffect(() => {
    if (panel && !dialog.current?.open) dialog.current?.showModal()
  }, [panel])
  const anchor = useCallback(() => {
    if (!v.near && !v.anchored) return
    v.anchor()
    if(v.anchored&&v.nearest===ports[0]&&useProgress.getState().lesson==='dock'){
      advance('dock','read');location.hash='/shore/2025-09'
    }
    say(v.anchored ? 'Anchored at ' + v.nearest.chapter.title : 'Anchor raised')
    update()
    navigator.vibrate?.(15)
  }, [v, update])
  useEffect(() => {
    const abort = new AbortController(),
      opts = { signal: abort.signal }
    const movement = [
      'arrowup',
      'arrowdown',
      'arrowleft',
      'arrowright',
      'w',
      'a',
      's',
      'd',
    ]
    const reset = () => {
      v.release()
      v.target = null
    }
    window.addEventListener('blur', reset, opts)
    window.addEventListener(
      'keydown',
      (e) => {
        const k = e.key.toLowerCase()
        if (
          e.altKey ||
          e.ctrlKey ||
          e.metaKey ||
          e.shiftKey ||
          e.isComposing ||
          dialog.current?.open ||
          (e.target instanceof HTMLElement &&
            e.target.closest('input,textarea,select,[contenteditable=true]'))
        )
          return
        if (['m', 'j', 'escape'].includes(k)) {
          if (!e.repeat)
            open(
              k === 'm' ? 'Destinations' : k === 'j' ? 'Journal' : 'Settings',
            )
          e.preventDefault()
          return
        }
        if (e.target instanceof HTMLElement && e.target.closest('a,button'))
          return
        if (k === ' ') {
          e.preventDefault()
          if (!e.repeat) anchor()
        }
        if (!staticMode && movement.includes(k)) {
          e.preventDefault()
          v.keys.add(k)
        }
      },
      opts,
    )
    window.addEventListener(
      'keyup',
      (e) => v.keys.delete(e.key.toLowerCase()),
      opts,
    )
    window.addEventListener(
      'focusin',
      (e) => {
        if (
          e.target instanceof HTMLElement &&
          e.target.closest('input,button,select,dialog,a')
        )
          reset()
      },
      opts,
    )
    return () => abort.abort()
  }, [open, anchor, staticMode, v])
  const travel = (p: Port, pilot = false, focusCanvas = true) => {
    close()
    if (pilot && !staticMode) {
      v.aim(berth(p))
      say('Course set for ' + p.chapter.title)
    } else {
      v.travel(p)
      say('Arrived at ' + p.chapter.title)
    }
    update()
    if (focusCanvas)
      host.current?.querySelector('canvas')?.focus({ preventScroll: true })
  }
  const current = v.nearest,
    index = ports.indexOf(current)
  const bearing = (Math.round((v.heading * 180) / Math.PI) + 90 + 360) % 360
  const days = daysTogether(config.START_DATE, config.timezone)
  const joystick = (el: HTMLElement, x: number, y: number) => {
    const box = el.getBoundingClientRect()
    v.stick = normalized({
      x: (x - box.left - box.width / 2) / (box.width * 0.36),
      y: (y - box.top - box.height / 2) / (box.height * 0.36),
    })
    el.style.setProperty('--dx', v.stick.x * 22 + 'px')
    el.style.setProperty('--dy', v.stick.y * 22 + 'px')
  }
  const release = (el: HTMLElement) => {
    v.stick = { x: 0, y: 0 }
    el.style.removeProperty('--dx')
    el.style.removeProperty('--dy')
  }
  return (
    <section className={'helm '+(guided?'guided '+lesson+'-step':'')} aria-label="Sailing deck">
      <div className="deck-head">
        <div>
          <p className="kicker">The Memory Current</p>
          <h1 tabIndex={-1}>Sailing waters</h1>
        </div>
        <div className="deck-actions">
          <button onClick={()=>open('Help')}>{guideCopy.help}</button>
          {(['Destinations', 'Journal', 'Settings'] as const).map((p) => (
            <button key={p} onClick={() => open(p)}>
              {p}
            </button>
          ))}
        </div>
      </div>
      <div className="ocean-window">
        <div ref={host} className="water-view" />
        {guided&&<><i className="world-target ship-target"/><i className="world-target harbor-target"/></>}
        {staticMode && (
          <img
            className="still-chart"
            src="/media/chart.svg"
            alt="Illustrated chart of the opening waters"
          />
        )}
        <div className="port-card">
          <small>
            {monthLabel(current.chapter.month)} ·{' '}
            {v.anchored ? 'At anchor' : 'Coastal waters'}
          </small>
          <h2>{current.chapter.title}</h2>
          <p>
            {current.chapter.theme.biome} · {current.chapter.theme.weather}
          </p>
        </div>
        <div
          className="rose"
          aria-label={'Compass bearing ' + bearing + ' degrees'}
        >
          <b>N</b>
          <i style={{ transform: 'rotate(' + bearing + 'deg)' }}>◆</i>
          <span>{bearing}°</span>
        </div>
        {!staticMode && (
          <div
            className="stick"
            aria-hidden="true"
            onPointerDown={(e) => {
              if (!e.isPrimary) return
              e.currentTarget.setPointerCapture(e.pointerId)
              joystick(e.currentTarget, e.clientX, e.clientY)
            }}
            onPointerMove={(e) => {
              if (e.currentTarget.hasPointerCapture(e.pointerId))
                joystick(e.currentTarget, e.clientX, e.clientY)
            }}
            onLostPointerCapture={(e) => release(e.currentTarget)}
            onPointerCancel={(e) => release(e.currentTarget)}
          >
            <i />
          </div>
        )}
        <div className="harbor-actions">
          {(v.near || v.anchored) && (
            <button className="brass" onClick={anchor}>
              {v.anchored ? 'Weigh anchor' : 'Drop anchor'}
            </button>
          )}
          {v.anchored && (
            <a href={'#/chapter/' + current.chapter.id}>Chapter notes</a>
          )}
          {v.anchored&&index===0&&<a href="#/shore/2025-09">Step ashore</a>}
        </div>
      </div>
      <div className="instruments">
        <button
          className="mini-map"
          aria-label="Open destination map"
          onClick={() => open('Destinations')}
        >
          <svg
            viewBox={'0 0 ' + WIDTH + ' ' + HEIGHT}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polyline
              points={ports.map((p) => p.x + ',' + p.y).join(' ')}
              fill="none"
              stroke="#c0b98c"
              strokeWidth="24"
            />
            {ports.map((p) => (
              <circle
                key={p.chapter.id}
                cx={p.x}
                cy={p.y}
                r="64"
                fill={v.seen.has(p.chapter.id) ? '#f5cd82' : '#7fa59c'}
              />
            ))}
            <circle
              cx={v.ship.x}
              cy={v.ship.y}
              r="105"
              fill="#fff8df"
              stroke="#183e40"
              strokeWidth="38"
            />
          </svg>
        </button>
        <label className="scrub">
          Chapter timeline{' '}
          <span>
            {index + 1} / {ports.length}
          </span>
          <input
            type="range"
            min="1"
            max={ports.length}
            value={index + 1}
            aria-valuetext={monthLabel(current.chapter.month)}
            onChange={(e) =>
              travel(ports[Number(e.target.value) - 1]!, false, false)
            }
          />
        </label>
        <div className="navigation-readout">
          <b>
            {v.seen.size} / {ports.length} charted
          </b>
          <span>
            {nightAmount(v.elapsed) > 0.55 ? 'Night watch' : 'Day watch'} ·{' '}
            {Math.round(v.speed)} units/s
          </span>
        </div>
      </div>
      <p className="deck-help">
        {failed
          ? 'Graphics unavailable. Use Destinations or the timeline to travel.'
          : still
            ? 'Still chart mode. Use Destinations or the timeline to travel.'
            : ready
              ? 'Steer with WASD, arrows or the helm. Tap water to plot a course. Scroll to zoom.'
              : 'Unfolding the sea chart…'}
      </p>
      <p role="status" className="sr-only">
        {status}
      </p>
      <div className="passage-log">
        {config.SHIP_NAME && <b>{config.SHIP_NAME}</b>}
        <span>Days at sea together · {days ?? 'Start date awaits'}</span>
        <span>Stars · {stars} / {ports.length}</span>
      </div>
      <dialog
        ref={dialog}
        aria-label={panel ?? 'Sailing controls'}
        onClose={() => {
          setPanel(null)
          v.paused = false
        }}
      >
        <div className="dialog-head">
          <h2>{panel}</h2>
          <button onClick={close}>Close</button>
        </div>
        {panel === 'Destinations' && (
          <div className="ports">
            {ports.map((p) => (
              <button key={p.chapter.id} onClick={() => travel(p)}>
                <small>{monthLabel(p.chapter.month)}</small>
                {p.chapter.title}
              </button>
            ))}
          </div>
        )}
        {panel==='Help'&&<button onClick={()=>{close();restart(v)}}>{guideCopy.replay}</button>}
        {panel === 'Journal' && (
          <>
            <p>Days at sea together · {days ?? 'Start date awaits'}</p>
            <p>Collected stars · {stars} / {ports.length}</p>
            <h3>Charted harbors</h3>
            {ports
              .filter((p) => v.seen.has(p.chapter.id))
              .map((p) => (
                <button key={p.chapter.id} onClick={() => travel(p, true)}>
                  Set sail for {p.chapter.title}
                </button>
              ))}
          </>
        )}
        {panel === 'Settings' && (
          <>
            <label><input type="checkbox" checked={useProgress.getState().sound} onChange={e=>{useProgress.setState({sound:e.target.checked});update()}}/>Ocean sound</label>
            <label>
              <input
                type="checkbox"
                checked={still}
                onChange={(e) => {
                  v.stop()
                  v.stillPreference = e.target.checked
                  useProgress.setState({still:e.target.checked})
                  setStill(e.target.checked)
                }}
              />{' '}
              Still chart navigation
            </label>
            {!staticMode && (
              <label>
                Chart zoom
                <input
                  type="range"
                  min=".65"
                  max="2.2"
                  step=".01"
                  value={v.zoom}
                  onChange={(e) => {
                    v.zoom = clamp(Number(e.target.value), 0.65, 2.2)
                    update()
                  }}
                />
              </label>
            )}
            <p>
              M opens destinations. J opens the journal. Space drops or raises
              anchor. Escape opens settings or closes a panel.
            </p>
            <p>
              Frame interval ·{' '}
              {ready && !staticMode && ms > 0 ? ms.toFixed(1) + ' ms' : '—'}
            </p>
          </>
        )}
      </dialog>
      {guided&&<Guide v={v} still={staticMode}/>}
    </section>
  )
}
