import {Howl} from 'howler'
// An original quiet loop of filtered surf, generated locally after an audio gesture.
function surf(){
 const rate=11025,n=rate*4,buffer=new ArrayBuffer(44+n*2),view=new DataView(buffer)
 const label=(at:number,s:string)=>[...s].forEach((c,i)=>view.setUint8(at+i,c.charCodeAt(0)))
 label(0,'RIFF');view.setUint32(4,36+n*2,true);label(8,'WAVE');label(12,'fmt ');view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,rate,true);view.setUint32(28,rate*2,true);view.setUint16(32,2,true);view.setUint16(34,16,true);label(36,'data');view.setUint32(40,n*2,true)
 let wave=0
 for(let i=0;i<n;i++){wave=.96*wave+.04*(Math.random()*2-1);view.setInt16(44+i*2,wave*24000*Math.sin(Math.PI*i/n)**2,true)}
 return URL.createObjectURL(new Blob([buffer],{type:'audio/wav'}))
}
export function playSurf(shore:boolean){const url=surf(),track=new Howl({src:[url],format:['wav'],loop:true,volume:0});track.play();track.fade(0,shore?.23:.38,750);return ()=>{track.unload();URL.revokeObjectURL(url)}}

