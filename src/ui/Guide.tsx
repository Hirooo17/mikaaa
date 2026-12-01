import {useEffect,useState,useRef} from 'react'
import {motion,useReducedMotion} from 'motion/react'
import {lessons,guideCopy as copy,type Lesson} from '../content/guide'
import {config} from '../content/config'
import {advance,useProgress} from '../state/progress'
import {ports,berth,distance,type Voyage} from '../world/voyage'
import './guide.css'
const targets:Partial<Record<Lesson,string>>={move:'.ship-target',approach:'.harbor-target',dock:'.harbor-actions button',read:'.letter-hotspot',star:'.star-hotspot'}
export function Spotlight({selector}:{selector:string}){
 const ring=useRef<HTMLDivElement>(null)
 useEffect(()=>{let frame=0
 const measure=()=>{const el=document.querySelector(selector),r=el?.getBoundingClientRect(),node=ring.current
 if(node){node.hidden=!r||!r.width||!!document.querySelector('dialog[open]');if(r){node.style.transform='translate('+r.left+'px,'+r.top+'px)';node.style.width=r.width+'px';node.style.height=r.height+'px'}}
 frame=requestAnimationFrame(measure)};measure();return()=>cancelAnimationFrame(frame)
 },[selector])
 return <div ref={ring} className="lesson-ring" aria-hidden="true"/>
}
export function Guide({v,still}:{v:Voyage,still:boolean}){
 const step=useProgress(s=>s.lesson), [hint,setHint]=useState(false)
 const reduced=useReducedMotion()||still
 useEffect(()=>{
 setHint(false)
 if(step!=='move'&&step!=='approach'&&step!=='dock')return
 const origin={...v.ship}
 const timer=setInterval(()=>{
 if(step==='move'&&distance(origin,v.ship)>20)advance('move','approach')
 if(step==='approach'&&distance(v.ship,berth(ports[0]!))<=110)advance('approach','dock')
 if(step==='dock'&&distance(v.ship,berth(ports[0]!))>115)advance('dock','approach')
 },100);return()=>clearInterval(timer)
 },[v,step])
 useEffect(()=>{v.guideLight=step==='approach'||step==='dock';return()=>{v.guideLight=false}},[step,v])
 if(step==='free')return null
 const fallback=still||document.querySelector('.still-chart')!==null
 const [title,line]=lessons[step]
 const previous:Partial<Record<Lesson,Lesson>>={move:'greeting',approach:'move',dock:'approach',star:'read'}
 const selector=targets[step]
 function sail(){if(fallback){if(step==='move'){v.ship={x:v.ship.x+32,y:v.ship.y};v.observe()}else v.travel(ports[0]!)}else v.aim(berth(ports[0]!))}
 return <aside className={'guide-card '+(step==='celebrate'?'celebration':'')} aria-label={copy.guide}>
 {selector&&<Spotlight selector={fallback&&(step==='move'||step==='approach')?'.guide-primary':selector}/>}
 <motion.span aria-hidden="true" className="lantern" animate={reduced?{}:{y:[0,-4,0],rotate:step==='celebrate'?[-8,8,-8]:[-2,2,-2]}} transition={{duration:2.5,repeat:Infinity}}>✦</motion.span>
 <div><small>{copy.guide}</small><div aria-live="polite"><h2>{title}</h2><p>{step==='move'?(config.SHIP_NAME?config.SHIP_NAME+' · ':'')+(fallback?copy.still:matchMedia('(pointer:coarse)').matches?copy.touch:line):line}</p></div>
 {step==='greeting'&&<button className="brass" onClick={()=>{advance(step,'move');document.querySelector<HTMLCanvasElement>('canvas')?.focus()}}>{copy.next}</button>}
 {(step==='approach'||step==='move'&&fallback)&&<button className="brass guide-primary" onClick={sail}>{step==='move'?copy.passage:copy.pilot}</button>}
 {step==='celebrate'&&<button className="brass" onClick={()=>{advance(step,'free');location.hash='/sail'}}>{copy.finish}</button>}
 <div className="guide-tools">{previous[step]&&<button onClick={()=>advance(step,previous[step]!)}>{copy.previous}</button>}
 <button onClick={()=>setHint(!hint)} aria-expanded={hint}>{copy.hintLabel}</button><button onClick={()=>advance(step,'free')}>{copy.skip}</button></div>
 {hint&&<p>{step==='read'||step==='star'?line:copy.hint}</p>}</div></aside>
}
