import {
  StrictMode, lazy,Suspense,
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

import {Welcome} from './ui/Welcome'
import {Guide} from './ui/Guide'
import {useProgress,checkpoint,restart,restore,collect,advance} from './state/progress'
import {ports} from './world/voyage'
const Shore=lazy(()=>import('./islands/Shore').then(m=>({default:m.Shore})))
function subscribe(update: () => void) {
  window.addEventListener('hashchange', update)
  return () => window.removeEventListener('hashchange', update)
}
function App() {
  const [voyage] = useState(() => {const v=new Voyage();restore(v);return v})
  const hash = useSyncExternalStore(subscribe, () => location.hash)
  const route = readRoute(hash)
  const page=route.page
  const started=useProgress(s=>s.started),lesson=useProgress(s=>s.lesson),stars=useProgress(s=>s.stars.length),sound=useProgress(s=>s.sound), preference=useProgress(s=>s.still)
  const still=preference??matchMedia('(prefers-reduced-motion: reduce)').matches
  const [unlocked,unlock]=useState(false)
  useEffect(()=>{
    const activate=()=>unlock(true)
    window.addEventListener('pointerdown',activate,{once:true});window.addEventListener('keydown',activate,{once:true})
    return ()=>{window.removeEventListener('pointerdown',activate);window.removeEventListener('keydown',activate)}
  },[])
  useEffect(()=>{
    if(!sound||!unlocked)return
    let cancelled=false,stop:(()=>void)|undefined
    import('./audio/ambience').then(({playSurf})=>{if(!cancelled)stop=playSurf(page==='shore')}).catch(()=>{})
    return()=>{cancelled=true;stop?.()}
  },[page,sound,unlocked])
  useEffect(()=>{
    if(page!=='sail'&&page!=='shore')return
    if(page==='shore')voyage.travel(ports[0]!)
    useProgress.setState({started:true,shore:page==='shore'})
    const step=useProgress.getState().lesson
    if(page==='sail'&&['read','star','celebrate'].includes(step))useProgress.setState({lesson:'approach'})
    if(page==='shore'&&!['read','star','celebrate','free'].includes(step))useProgress.setState({lesson:'read'})
    const save=()=>checkpoint(voyage)
    const timer=setInterval(save,1500);window.addEventListener('pagehide',save)
    return()=>{clearInterval(timer);window.removeEventListener('pagehide',save);save()}
  },[page,voyage])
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
  if(route.page==='welcome')return <Welcome saved={started} onBegin={()=>restart(voyage)} onContinue={()=>{location.hash=useProgress.getState().shore?'/shore/2025-09':'/sail'}} still={still} onStill={()=>{voyage.stillPreference=!still;useProgress.setState({still:!still})}} sound={sound} onSound={()=>useProgress.setState({sound:!sound})}/>
  return (
    <>
      <button
        className="skip"
        onClick={() => document.querySelector('main')?.focus()}
      >
        Skip to content
      </button>
      <header hidden={lesson!=='free'&&(page==='sail'||page==='shore')}>
        <div className="mast">
          <a className="brand" href="#/atlas">
            <img src="/bearing.svg" alt="" />
            Voyage Atlas
          </a>
          <nav aria-label="Atlas"><a href="#/welcome">Home</a>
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
        {route.page==='shore'?<div className={'shore-enter '+(still?'still-shore':'')}><Suspense fallback={<p>Coming ashore…</p>}><Shore onRead={()=>advance('read',stars?'celebrate':'star')} onStar={collect} collected={stars>0} still={still} onLeave={()=>{location.hash='/sail'}}/></Suspense>{lesson!=='free'&&<Guide v={voyage} still={still}/>}</div>:route.page === 'atlas' ? (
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
