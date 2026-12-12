import {designs} from './designs.js'

// The order of landscapes and objects is part of the shared link format.
export const places=['Лес','Горы','Озеро','Студия']
export const props=[
  {name:'Ель',r:.94,height:4.15,spot:[-7,-3.5]},
  {name:'Яблоня',r:1.26,height:3.72,spot:[6.5,4.5]},
  {name:'Клумба',r:.82,height:.77,spot:[-4.5,5.5]},
  {name:'Скамья',r:1.04,height:1.11,spot:[-2.5,6.5]},
  {name:'Фонарь',r:.34,height:2.55,spot:[-1,6]},
  {name:'Качели',r:1.42,height:2.36,spot:[-7,4.5]}
]
// Shared links store a 32 × 28 grid. Keep the same grid on larger plots,
// scaling only the ground and positions, so a bench stays human-sized.
export const yardScale=id=>id==='timbaxl'?1.4:designs[id]?.scale||1
export const capacity=20
export const emptyPlot=()=>({bg:0,winter:false,items:[]})
export const untouched=p=>!p||(!p.winter&&!p.bg&&!p.items.length)
export function fits(id,items,item,skip=-1){
  const {x,z,type}=item
  const scale=yardScale(id),r=props[type].r/scale
  if(Math.abs(x)>8||Math.abs(z)>7||Math.abs(x)+r>8.9||Math.abs(z)+r>7.9)return false
  if(designs[id]){
    const distance=props[type].r+.84
    const u=x*scale,v=z*scale
    if(designs[id].footprints.some(([cx,cz,w,d])=>Math.abs(u-cx)<w/2+distance&&Math.abs(v-cz)<d/2+distance))return false
    for(const door of designs[id].decks){
      if(door.step===false)continue
      const {cx,cz}=designs[id]
      const sign=door.face<2?1:-1,horizontal=door.face%2===0
      const a=u+cx-door.cx,b=v+cz-door.cz
      const along=(horizontal?a:-b)*sign,across=(horizontal?b:a)*sign
      if(Math.abs(along-door.step)<distance+(door.wide?door.w*.36:.63)&&Math.abs(across-door.d/2-.8)<distance+.62)return false
    }
  }else if(id==='timbaxl'){
    const u=x*scale,v=z*scale,d=props[type].r
    // Keep the optional carport footprint free even while it is hidden.
    if(Math.abs(u)<5.25+d&&Math.abs(v)<5.85+d)return false
    if(u<0&&u>-8.72-d&&v>-5.77-d&&v<3.68+d)return false
    if(u>0&&u<8.72+d&&v>-.22-d&&v<5.92+d)return false
    if(v>5&&v<7.36+d&&(Math.abs(u+3.475)<1.02+d||Math.abs(u-3.2)<1.28+d))return false
  }else{
    if(Math.abs(x)<5.22+r&&Math.abs(z)<3.86+r)return false
    if(z>3&&z<5.24+r&&Math.abs(x)<1.55+r)return false
    if(id==='svoi'&&z>3&&Math.abs(x-.42)<.7+r)return false
  }
  return !items.some((o,i)=>i!==skip&&Math.hypot(x-o.x,z-o.z)<(props[o.type].r+.09)/scale+r)
}
export function place(id,items,type,where=props[type].spot){
  if(items.length>=capacity)return null
  let best=null,score=Infinity
  for(let z=7;z>=-7;z-=.5)for(let x=-8;x<=8;x+=.5){
    const dist=(x-where[0])**2+(z-where[1])**2
    if(dist>=score)continue
    const item={type,x,z,turn:0}
    if(fits(id,items,item)){best=item;score=dist}
  }
  return best
}
export function arrange(id,variant){
  const designs=[
    [[0,-7,-4],[0,-7,-1],[1,6,5],[3,-3,6.5,4],[4,-1.5,6],[2,-5.5,5.5],[4,2,6],[5,7,1.5,6]],
    [[0,7,-4],[1,-7,-3],[3,4,6,5],[2,6,6],[4,2.5,6],[4,-2,6],[0,-7,4],[2,-6,6],[5,-3.5,6,4]],
    [[1,-7,2],[0,6,4.5],[0,7,1],[2,3,6],[3,-6,6,3],[4,-4.5,6],[5,-7,-3,2],[4,1.8,5.5]]
  ]
  const items=[]
  for(const [type,x,z,turn=0] of designs[variant%designs.length]){
    const item=place(id,items,type,[x,z])
    if(item)items.push({...item,turn})
  }
  return items
}
// Half-grid steps keep an entire garden compact enough to send in a URL.
export function encodePlot(p){
  if(untouched(p))return ''
  const digit=v=>v.toString(36)
  return '~p'+p.bg+Number(p.winter)+p.items.map(o=>''+o.type+digit(2*o.x+16)+digit(2*o.z+14)+o.turn).join('')
}
export function decodePlot(id,s){
  if(!/^[0-3][01]([0-5][0-9a-w][0-9a-s][0-7]){0,20}$/.test(s))return null
  const items=[]
  for(let i=2;i<s.length;i+=4){
    const o={type:+s[i],x:(parseInt(s[i+1],36)-16)/2,z:(parseInt(s[i+2],36)-14)/2,turn:+s[i+3]}
    if(!fits(id,items,o))return null
    items.push(o)
  }
  return {bg:+s[0],winter:s[1]==='1',items}
}
