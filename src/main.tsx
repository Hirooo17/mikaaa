import {
  StrictMode,
  useEffect,
  useSyncExternalStore,
  useRef,
  useState,
} from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/alegreya/latin-600.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import '@fontsource/caveat/latin-500.css'
import './style.css'
import { readRoute } from './lib/routes'
import { chapters } from './content/months'
import { Atlas } from './ui/Atlas'
import { Chapter } from './ui/Chapter'
import { Directory } from './ui/Directory'
import { Sailing } from './ui/Sailing'
import { Voyage } from './world/voyage'
import { Icon } from './ui/Icon'

function subscribe(update: () => void) {
  window.addEventListener('hashchange', update)
  return () => window.removeEventListener('hashchange', update)
}
function App() {
  const [voyage] = useState(() => new Voyage())
  const hash = useSyncExternalStore(subscribe, () => location.hash)
  const route = readRoute(hash)
  const previous = useRef(hash)
  useEffect(() => {
    document.title =
      (document.querySelector('h1')?.textContent ?? 'Sea atlas') +
      ' · Voyage atlas'
    if (previous.current === hash) return
    previous.current = hash
    document.querySelector('h1')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [hash])
  return (
    <>
      <button
        className="skip"
        onClick={() => document.querySelector('main')?.focus()}
      >
        Skip to content
      </button>
      <header>
        <div className="mast">
          <a className="brand" href="#/atlas">
            <img src="/bearing.svg" alt="" />
            Voyage Atlas
          </a>
          <nav aria-label="Atlas">
            <a
              href="#/atlas"
              aria-current={route.page === 'atlas' ? 'page' : undefined}
            >
              <Icon name="chart" />
              Sea chart
            </a>
            <a
              href="#/index"
              aria-current={route.page === 'index' ? 'page' : undefined}
            >
              <Icon name="book" />
              Island index
            </a>
          </nav>
        </div>
      </header>
      <main tabIndex={-1}>
        {route.page === 'atlas' ? (
          <Atlas />
        ) : route.page === 'sail' ? (
          <Sailing id={route.id} voyage={voyage} />
        ) : route.page === 'index' ? (
          <Directory />
        ) : (
          <Chapter chapter={chapters.find((c) => c.id === route.id)!} />
        )}
      </main>
      <footer>
        <span>✧</span> The Voyage of Us <span>✧</span>
      </footer>
    </>
  )
}
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
