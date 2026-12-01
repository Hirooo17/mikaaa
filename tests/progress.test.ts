import {expect,it} from 'vitest'
import {cleanSave,useProgress,starId,collect,advance} from '../src/state/progress'
it('sanitizes malformed saves and filters unknown rewards and chart cells',()=>{
 expect(cleanSave(null).started).toBe(false)
 const s=cleanSave({lesson:'invalid',stars:[starId,starId,'unknown'],ship:{x:-200,y:Infinity},seen:['unknown','2025-09'],fog:[1,1,-1,null]})
 expect(s.lesson).toBe('free');expect(s.stars).toEqual([starId]);expect(s.ship.x).toBeGreaterThan(0);expect(s.seen).toEqual(['2025-09']);expect(s.fog).toEqual([1])
})
it('advances only the current lesson and awards the harbor star once',()=>{
 useProgress.setState({lesson:'read',stars:[]});advance('move','approach');expect(useProgress.getState().lesson).toBe('read')
 advance('read','star');collect();collect()
 expect(useProgress.getState().lesson).toBe('celebrate');expect(useProgress.getState().stars).toEqual([starId])
})
