import {kinds} from './floor-data.js'
import {walls,rooms,eachCell,metres,square} from './partitions.js'

const ink='#263e39',green='#087855'
export function line(w){
  return w.axis?[w.start,w.pos,w.end,w.pos]:[w.pos,w.start,w.pos,w.end]
}
// Everything in the drawing (including hit targets) shares one centimetre
// coordinate system. The DOM screen transform handles pan, zoom and rotation.
export function planArt(g,selected='',active=null,edit=false){
  const w=g.x.at(-1),d=g.y.at(-1),s=Math.max(570,w,d)/900
  const pad=64*s,thin=9*s,outer=15*s
  const out=['<svg xmlns="http://www.w3.org/2000/svg" class="blueprint" role="group" aria-label="Схема этажа" viewBox="'+
    [-pad,-pad,w+pad*1.35,d+pad*1.35].join(' ')+'" font-family="Onest Variable, Arial, sans-serif">']
  const path=(coords,color,width,extra='')=>'<path d="M'+coords[0]+' '+coords[1]+'L'+coords[2]+' '+coords[3]+'" stroke="'+color+'" stroke-width="'+width+'" '+extra+'/>'
  function dimension(len,transform){
    out.push('<g transform="'+transform+'" stroke="#739187" stroke-width="'+s*1.3+'">',
      '<path d="M0 0H'+len+'M0 '+(-12*s)+'v'+(24*s)+'M'+len+' '+(-12*s)+'v'+(24*s)+'"/>',
      '<rect x="'+(len/2-s*59)+'" y="'+(-17*s)+'" width="'+(s*118)+'" height="'+(s*34)+'" fill="#eff5f1" rx="'+(11*s)+'" stroke="none"/>',
      '<text text-anchor="middle" x="'+len/2+'" y="'+(8*s)+'" font-size="'+(s*23)+'" fill="#436459" stroke="none" font-weight="570">'+metres(len)+' м</text></g>')
  }
  dimension(w,'translate(0 '+(-37*s)+')')
  dimension(d,'translate('+(-37*s)+' '+d+') rotate(-90)')
  const data=rooms(g)
  const paths={}
  eachCell(g,(id,x,y,x1,y1)=>paths[id]=(paths[id]||'')+'M'+x+' '+y+'H'+x1+'V'+y1+'H'+x+'Z')
  for(const [i,r] of data.entries()){
    const [label,tone]=kinds[r.kind],chosen=selected===r.id
    const name=label+' · '+square(r.area)
    out.push('<path d="'+paths[r.id]+'" fill="'+(chosen?'#c2ebd5':tone)+'" data-room="'+r.id+'" '+
      (edit?'role="button" tabindex="0" aria-label="'+name+'" aria-pressed="'+chosen+'"':'')+'><title>'+name+'</title></path>')
    const center=r.x+r.w/2,middle=r.y+r.h/2
    const size=Math.min((edit&&globalThis.innerWidth<590?30:24)*s,r.h*.30,(r.w-19*s)/(Math.max(7,label.length)*.56))
    const small=size<15*s
    const fs=small?Math.min(25*s,r.w*.43,r.h*.4):size
    out.push('<g pointer-events="none" text-anchor="middle" transform="translate('+center+' '+middle+')" fill="'+(chosen?'#00593f':ink)+'" font-size="'+fs+'">')
    if(small)out.push('<text y="'+fs*.32+'" font-weight="680">'+(i+1)+'</text>')
    else out.push('<text y="'+(-fs*.28)+'" font-weight="650">'+label+'</text><text y="'+(fs*1.02)+'" font-size="'+fs*.91+'" opacity=".85">'+square(r.area)+'</text>')
    out.push('</g>')
  }
  const lines=walls(g)
  for(const w of lines)out.push(path(line(w),ink,w.outer?outer:thin,'stroke-linecap="square" pointer-events="none"'))
  if(edit)for(const [i,w] of lines.entries()){
    if(w.outer)continue
    const coords=line(w),x=(coords[0]+coords[2])/2,y=(coords[1]+coords[3])/2
    const chosen=active&&active.axis===w.axis&&active.pos===w.pos&&
      (active.chain||[active]).some(v=>v.start===w.start)
    const color=chosen?green:'#668b7d'
    out.push('<g data-wall="'+i+'" role="button" tabindex="0" aria-label="Перегородка '+metres(w.end-w.start)+' м" class="'+(w.axis?'across':'upright')+'">',
      path(coords,'transparent',42*s),path(coords,chosen?'#04965b':ink,chosen?thin*1.48:thin))
    if(w.end-w.start>=52*s)out.push('<g transform="translate('+x+' '+y+') rotate('+(w.axis?90:0)+') scale('+s+')">',
      '<rect x="-20" y="-13" width="40" height="26" rx="12" stroke="'+color+'" fill="'+(chosen?green:'white')+'" stroke-width="2"/>',
      '<path d="M-5 -5L-11 0L-5 5M5 -5L11 0L5 5" stroke="'+(chosen?'white':green)+'" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>')
    out.push('</g>')
  }
  out.push('</svg>')
  return out.join('')
}
