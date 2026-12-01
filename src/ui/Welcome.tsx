import { media } from '../content/media'
import { welcome } from '../content/welcome'
import './welcome.css'

interface WelcomeProps {
  saved: boolean
  onBegin: () => void
  onContinue: () => void
  still: boolean
  onStill: () => void
  sound: boolean
  onSound: () => void
}

function SailMark() {
  return (
    <svg viewBox="0 0 28 28" width="25" height="25" aria-hidden="true">
      <path d="M13 3v16H3Q9 12 13 3Zm3 3 8 13h-8ZM2 21h24l-5 4H8Z" fill="currentColor" />
    </svg>
  )
}

export function Welcome({ saved, onBegin, onContinue, still, onStill, sound, onSound }: WelcomeProps) {
  const artwork = media.find(item => item.id === welcome.illustrationId)
  return (
    <main className="voyage-welcome" tabIndex={-1}>
      {artwork && <img className="welcome-art" src={artwork.path + (still ? '#still' : '')} alt="" fetchPriority="high" />}
      <div aria-hidden="true" className="welcome-shade" />
      <div aria-hidden="true" className="welcome-frame" />
      <details className="welcome-settings">
        <summary>
          <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M3 6h8m4 0h6M3 12h2m4 0h12M3 18h11m4 0h3" />
            <circle cx="13" cy="6" r="2" /><circle cx="7" cy="12" r="2" /><circle cx="16" cy="18" r="2" />
          </svg>
          Settings
        </summary>
        <div className="welcome-options">
          <label><input type="checkbox" checked={still} onChange={onStill} /> Reduced motion</label>
          <label><input type="checkbox" checked={sound} onChange={onSound} /> Sound</label>
        </div>
      </details>
      <section className="welcome-copy" aria-labelledby="welcome-title">
        <p className="welcome-dedication"><span aria-hidden="true">✧</span>{welcome.dedication}</p>
        <h1 id="welcome-title" tabIndex={-1} aria-label={welcome.title}>The Voyage <em>of Us</em></h1>
        <p className="welcome-invitation">{welcome.invitation}</p>
        <div className="welcome-actions">
          <button className="welcome-begin" type="button" onClick={onBegin}><SailMark /> Begin Our Journey</button>
          {saved && <button type="button" className="welcome-continue" onClick={onContinue}>Continue Our Journey</button>}
        </div>
      </section>
    </main>
  )
}
