import {create} from 'zustand'
import {persist,createJSONStorage} from 'zustand/middleware'
import {lessons,type Lesson} from '../content/guide'
import {ports,WIDTH,HEIGHT,CELL,berth,type Point,type Voyage} from '../world/voyage'
export const starId=ports[0]!.chapter.constellationStar
const initial={started:false,lesson:'free' as Lesson,shore:false,stars:[] as string[],ship:berth(ports[0]!),seen:[] as string[],fog:[] as number[],sound:false,still:null as boolean|null}
type Save=typeof initial
export function cleanSave(raw:unknown):Save{
 const s:Partial<Save>=typeof raw==='object'&&raw!==null?raw:{}
 const p=s.ship
 return {...initial,started:s.started===true,lesson:s.lesson&&Object.hasOwn(lessons,s.lesson)?s.lesson:'free',shore:s.shore===true,
 stars:Array.isArray(s.stars)&&s.stars.includes(starId)?[starId]:[],sound:s.sound===true,still:typeof s.still==='boolean'?s.still:null,
 ship:p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.x>=12&&p.y>=12&&p.x<=WIDTH-12&&p.y<=HEIGHT-12?p:initial.ship,
 seen:ports.map(p=>p.chapter.id).filter(id=>Array.isArray(s.seen)&&s.seen.includes(id)),
 fog:Array.isArray(s.fog)?[...new Set(s.fog.filter(n=>Number.isInteger(n)&&n>=0&&n<WIDTH*HEIGHT/CELL**2))]:[]}
}
export const useProgress=create<Save>()(persist(()=>({...initial}),{
 name:'voyage.public.progress',version:1,storage:createJSONStorage(()=>({
 getItem:k=>{try{return localStorage.getItem(k)}catch{return null}},
 setItem:(k,v)=>{try{localStorage.setItem(k,v)}catch{/* Continue device session in memory. */}},
 removeItem:k=>{try{localStorage.removeItem(k)}catch{/* Storage denied. */}}
 })),merge:raw=>cleanSave(raw),migrate:(raw,version)=>version===0?cleanSave(raw):initial,
}))
export function checkpoint(v:Voyage){
 const previous=useProgress.getState()
 if(!previous.started||v.ship.x===previous.ship.x&&v.ship.y===previous.ship.y&&previous.fog.length===v.fog.size&&previous.seen.length===v.seen.size)return
 useProgress.setState({ship:{...v.ship},seen:[...v.seen],fog:[...v.fog]})
}
export function restore(v:Voyage){const s=useProgress.getState();v.ship={...s.ship};v.seen=new Set(s.seen);v.fog=new Set(s.fog);v.stillPreference=s.still;v.observe()}
export function advance(from:Lesson,to:Lesson){if(useProgress.getState().lesson===from)useProgress.setState({lesson:to})}
export function collect(){const s=useProgress.getState();useProgress.setState({stars:[starId],lesson:s.lesson==='star'?'celebrate':s.lesson})}
export function restart(v:Voyage){
 v.travel(ports[0]!);v.ship=startingPoint();v.observe()
 useProgress.setState({started:true,lesson:'greeting',shore:false});checkpoint(v)
 location.hash='/sail'
}
export function startingPoint():Point{const p=berth(ports[0]!);return {x:p.x-165,y:p.y+115}}

