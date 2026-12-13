// Original vector scenery. World and house share the same orthographic projection.
import {randomGenerator} from './textures.js'
import {colorHex} from './catalog.js'

export const angle=-.58, pitch=.52, scale=36
const co=Math.cos(angle),si=Math.sin(angle)
export function point([x,z,y=0]){
  return [500+scale*(x*co-z*si),398+scale*((x*si+z*co)*Math.sin(pitch)-y*Math.cos(pitch))]
}
export const svg=art=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 760" aria-hidden="true">${art}</svg>`
const series=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const path=(d,fill,props='')=>`<path d="${d}" fill="${fill}" ${props}/>`
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const oval=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
const place=([x,y],s,art,cls='')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${art}</g></g>`
const use=(id,x,y,s=1)=>`<use href="#sg-${id}" transform="translate(${x} ${y}) scale(${s})"/>`
const poly=(points,c,extra='')=>`<polygon points="${points.map(point).join(' ')}" fill="${c}" ${extra}/>`
const line=(from,to,c,width,extra='')=>`<path d="M${point(from)} L${point(to)}" fill="none" stroke="${c}" stroke-width="${width}" ${extra}/>`
const mix=([x,z],[a,b],n,h=0)=>[x+(a-x)*n,z+(b-z)*n,h]
const lift=([x,z],h)=>[x,z,h]
const plot=[[-9.5,-8],[9.5,-8],[9.5,8],[-9.5,8]]
const edge=(i)=>[plot[i],plot[(i+1)%4]]
const shadow='#10382e33'
const trim='#fff7d1'
const gradient=(id,a,b)=>`<linearGradient id="sg-${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
const star='M0-22 6-7 22-6 10 5 14 21 0 13-14 21-10 5-22-6-6-7Z'
const wood='#8b5639'

export const cast={
  anya:['Аня','мама','#f67556','#7c3a25'],
  misha:['Миша','папа','#2979ab','#613d2b'],
  polya:['Поля','дочка','#efab26','#a65629'],
  foreman:['Максим','прораб','#167164','#5c392e']
}
function head(person){
  const [, ,coat,hair]=cast[person]
  const girl=person==='polya',woman=person==='anya',adult=!(girl||woman)
  return `
    ${woman?oval(0,0,29,30,hair)+circle(13,-22,14,hair):''}
    ${girl?circle(-24,-8,12,hair)+circle(24,-8,12,hair)+circle(-19,-18,5,coat)+circle(19,-18,5,coat):''}
    ${circle(-21,4,6,'#eb9968')+circle(21,4,6,'#eb9968')}
    <rect x="-22" y="-22" width="44" height="46" rx="19" fill="#ffcc9e"/>
    ${path('M-22 4 Q-30-31-6-26 Q22-34 23-10 L21 1 Q15-3 10-13 Q4-4-16-5 L-22 4',hair)}
    ${adult?path('M-22 4 Q-18 17-11 13 Q0 8 11 13 Q18 17 22 4 Q21 27 0 27 Q-21 27-22 4',hair):''}
    ${oval(-14,9,5,2.7,'#f59677')+oval(14,9,5,2.7,'#f59677')}
    ${[-9,9].map(x=>oval(x,2,2.5,3.8,'#2c2825')+circle(x-1,.8,.85,'white')).join('')}
    <path d="M-5 14Q0 19 5 14" stroke="${adult?'#ffe4c0':'#ae4535'}" fill="none" stroke-width="2.2" stroke-linecap="round"/>
    ${person==='foreman'?path('M-24-10 Q-22-33 0-33Q22-33 24-10Z','#ffb623')+
      '<rect x="-28" y="-13" width="56" height="7" rx="3" fill="#ffcf4c"/><rect x="-5" y="-36" width="10" height="23" rx="4" fill="#ffda69"/>':''}`
}
export function portrait(person){
  return `<svg viewBox="-35 -37 70 70" aria-hidden="true">${oval(0,36,25,19,cast[person][2])+head(person)}</svg>`
}
function person(id){
  const color=cast[id][2]
  return `${oval(0,0,29,8,shadow)}
  <path d="M-9-33V-5H-14 M9-33V-5H14" fill="none" stroke="#2c485b" stroke-width="12" stroke-linecap="round"/>
  <rect x="-17" y="-55" width="34" height="35" rx="9" fill="${color}"/>
  <path d="M-13-48L-23-30 M13-48L23-30" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round"/>
  ${circle(-23,-28,5,'#ffcb94')+circle(23,-28,5,'#ffcb94')}
  <path d="M0-47V-23" stroke="#fff9" stroke-width="2"/>
  ${place([0,-66],.94,head(id),'sg-nod')}`
}
function puppy(){
  return `${oval(1,1,29,7,shadow)}
    <path class="sg-wag" d="M12-19Q28-18 27-36" stroke="#ad5c2c" fill="none" stroke-width="6" stroke-linecap="round"/>
    <rect x="-14" y="-28" width="31" height="24" rx="11" fill="#c37835"/>
    <rect x="-15" y="-29" width="26" height="6" rx="3" fill="#e44736"/>
    ${oval(-10,-5,6,6,'#ffefcc')+oval(9,-5,6,6,'#ffefcc')+circle(-4,-41,18,'#e69b4c')}
    ${oval(-21,-37,7,13,'#854023')+oval(13,-37,7,13,'#854023')+oval(-5,-36,10,9,'#fff2dc')}
    ${circle(-12,-44,2.6,'#241713')+circle(2,-44,2.6,'#241713')+oval(-5,-37,4.4,3.2,'#241713')+oval(-4,-28,3,4,'#ef7f7a')}`
}

function car(){
  // Small estate car with a roof rack.
  return `<g transform="skewY(-16)">
    ${oval(-4,2,117,20,shadow)}
    ${path('M-113-26L-107-57L-70-68L-49-91L35-94L74-61L110-47L109-14L-96-6Z','#993027')}
    ${path('M-99-9L-111-53L-54-87L41-88L70-54L103-42L108-15Z','#ec5d3d')}
    ${path('M-110-54L-84-92L22-94L42-85L-58-83L-90-48Z','#f98852')}
    ${path('M-107-44L-90-48L-59-81L-67-88L-95-69Z','#25465b')}
    ${path('M-81-49L-55-80H-16V-50ZM-8-80H33L61-54L-8-50Z','#28566c')}
    ${path('M-53-77H-38L-62-53H-75ZM4-77H24L-1-53H-5V-68Z','#77b2be')}
    <path d="M-94-35L86-42" stroke="#ff9764" stroke-width="3"/><path d="M-17-48V-15M66-45V-13" stroke="#bd422b" stroke-width="2"/>
    ${[-60,64].map(x=>circle(x,-12,21,'#273842')+circle(x,-12,13,'#98aeb4')+circle(x,-12,7,'#40586a')).join('')}
    ${path('M-60-90V-98H18V-90','none','stroke="#293d4d" stroke-width="5"')}
    <rect x="-58" y="-118" width="76" height="19" rx="7" fill="#e2aa5f"/>
    <path d="M-47-118v19M6-118v19" stroke="#905a30" stroke-width="5"/>
    ${path('M92-43L113-48V-18L92-12Z','#ac382a')+circle(91,-34,6,'#fff4af')+circle(110,-37,4,'#fff4af')}
    <path d="M88-15L115-21" stroke="#ced5cf" stroke-width="8" stroke-linecap="round"/>
  </g>`
}
export function carPicture(){
  return `<svg viewBox="-132 -140 264 200" aria-hidden="true">${car()}</svg>`
}

function evergreen(snow){
  return `<rect x="-7" y="-63" width="14" height="63" rx="3" fill="#804927"/>
    ${series(4,i=>{
      const r=56-i*8,h=r*1.72
      return place([0,-19-i*34],1,
        path(`M0-${h}Q-${r*.49}-${h*.43} -${r} 0 Q0 24 ${r} 0 Q${r*.4}-${h*.45} 0-${h}`,['#13634f','#19765a','#24885d','#2d9968'][i])+
        path(`M0-${h} Q-${r*.49}-${h*.43} -${r} 0 L-6-10L-9-1L${r*.22}-17Z`,snow?'#dcefff':['#239065','#38a56b','#60b96f','#8ecd62'][i])+
        (snow?path(`M0-${h} L-${r*.94}-8 Q-${r*.63} 0 -${r*.46}-16Q-2-2 12-17 Q${r*.68}-9 ${r*.89}-13Z`,'#fffef7'):''))
    })}`
}

function landscapeDefs(winter){
  return `<defs>
    ${gradient('sky',winter?'#162950':'#78ceee',winter?'#e98e7d':'#fff4bd')}
    ${gradient('lawn',winter?'#97c1d9':'#8fc95d',winter?'#dfecf7':'#6cb148')}
    ${gradient('lot',winter?'#c3d9ea':'#e0de79',winter?'#f7f8fb':'#a7d466')}
    <g id="sg-fir">${evergreen(winter)}</g>
    <g id="sg-tree">${path('M-8 0L-3-99L-34-124L3-107L30-149L7-97L9 0',wood)}
      ${circle(-25,-96,37,'#348c4f')+circle(28,-103,40,'#318254')+circle(0,-138,45,'#78bb42')+circle(-22,-139,32,'#a8cd4d')+circle(20,-110,29,'#80b545')+circle(-31,-102,28,'#62a642')}
      ${winter?oval(0,-148,53,37,'#deeefe')+oval(-30,-113,36,20,'#fff')+oval(30,-116,36,17,'#e8f4ff'):''}
    </g>
    <g id="sg-bush">${oval(0,0,35,8,shadow)+circle(-17,-10,17,'#267544')+circle(13,-11,19,'#388e4c')+circle(0,-23,18,winter?'#fff':'#74b641')}</g>
    <g id="sg-cloud">${oval(0,0,71,13,'white')+circle(-26,-6,19,'white')+circle(5,-16,26,'white')+circle(30,-9,16,'white')}</g>
  </defs>`
}
export function landscape(winter){
  const rng=randomGenerator(2703)
  const trees=[[32,375,1.24],[112,339,.76],[162,282,.9],[236,264,.63],[315,216,.6],[902,248,.68],[976,310,1.1],[906,351,.61],[939,476,.92],[27,541,.93],[71,649,1.04],[967,730,1.1]]
  return svg(`${landscapeDefs(winter)}
    <rect width="1000" height="760" fill="url(#sg-sky)"/>
    ${winter?series(56,()=>circle(rng()*1000,rng()*156,rng()*2+.7,'#fffada')):''}
    ${circle(781,105,82,'#fff7c028')+circle(781,105,59,'#fffddd3b')+circle(781,105,37,winter?'#fffada':'#ffffcf')}
    <g class="sg-clouds" opacity=".69">${use('cloud',172,102,1)+use('cloud',417,61,.64)+use('cloud',930,84,1.24)}</g>
    ${path('M0 183L115 104L214 172L258 130L331 156L484 76L604 166L686 109L810 171L902 131L1000 160V340H0Z',winter?'#526389':'#6fb9c2')}
    ${path('M404 118L484 76L549 125L492 104L478 113L460 104Z M80 128L115 104L149 128L115 117Z','#fffbe1aa')}
    ${path('M0 178Q83 136 210 169T435 167T625 171Q873 125 1000 180V260H0Z',winter?'#355579':'#459e91')}
    ${series(75,i=>use('fir',i*14,192,.1+rng()*.16))}
    ${path('M0 185Q450 170 1000 190V324H0Z',winter?'#689abe':'#64cdc9')}
    ${series(54,()=>oval(1000*rng(),186+68*rng(),rng()*26,1.55,'#fff8cd88'))}
    ${path('M0 212Q132 262 311 225T660 201Q899 263 1000 202V760H0Z','url(#sg-lawn)')}
    ${path('M-10 770L1010 437V563L317 766H-10Z',winter?'#8aa5bd':'#d6ae77')}
    ${path('M0 769L1000 443V555L315 760H0Z',winter?'#aabfd3':'#f1cb91')}
    ${series(62,()=>{const x=rng()*1000;return oval(x,796-x*.323+rng()*62,rng()*8+1,2,'#80543b21')})}
    ${poly(plot,'url(#sg-lot)','stroke="#f3f5b277" stroke-width="5"')}
    ${series(280,()=>{
      const x=rng()*1000,y=247+rng()*487
      if(y>750-x*.33&&y<882-x*.33)return ''
      return place([x,y],rng()*.7+.4,winter?oval(0,0,5,2,'#fff9'):path('M-8 0l-4-8L-4-3L0-11L3 0Z','#42874446')+(rng()>.86?circle(0,-8,4,rng()>.5?'#ffe286':'#fffac9'):''))
    })}
    ${trees.map(([x,y,s],i)=>oval(x,y,s*67,s*17,shadow)+use(i%3===0?'tree':'fir',x,y,s)+use('bush',x+43,y+8,s*.85)).join('')}
    ${use('bush',837,273,.8)+use('bush',83,478)+use('bush',845,715,1.45)}
    <path d="M575 62q12-3 20 9q6-12 18-12 M632 43q9-2 12 6q6-10 16-8 M628 82q7-4 14 4q6-10 13-8" fill="none" stroke="#276572" stroke-width="3.3" stroke-linecap="round"/>`)
}


export const fences=[['Мёд','#c07d42','#ffe0a6'],['Белый','#e2e8de','#fff'],['Графит','#485362','#8d9dab']]
export function footing(p){
  const block=p.design?.blocks[0]
  const w=block?.w||(p.id==='timbaxl'?10:9),d=block?.d||(p.id==='timbaxl'?10:6)
  const ratio=Math.max(1,w/11,d/9)
  const a=Math.max(3.9,w/ratio/2),b=Math.max(3.2,d/ratio/2)
  return [[-a,-b],[a,-b],[a,b],[-a,b]]
}
export const pileSpots=c=>[...c,mix(c[0],c[1],.5),mix(c[2],c[3],.5)]
const boxBeam=(a,b,h,thickness=12)=>line(lift(a,h-.17),lift(b,h-.17),'#80411e',thickness+1)+
  line(lift(a,h),lift(b,h),'#c57b36',thickness)+line(lift(a,h+.08),lift(b,h+.08),'#ffe098',thickness*.58)
function post(at,h){
  return line(at,lift(at,h),'#81482b',12)+line(at,lift(at,h),'#e5a450',8)+oval(...point(lift(at,h)),6,3,'#ffecba')
}
function wall(a,b,type,h){
  let out=boxBeam(a,b,h,11)
  for(const n of [0,.16,.34,.66,.84])out+=post(mix(a,b,n),h)
  if(type==='plain')out+=post(mix(a,b,.5),h)
  else{
    const c=mix(a,b,.34),d=mix(a,b,.66)
    out+=boxBeam(c,d,h-.35,8)
    if(type==='window')out+=boxBeam(c,d,1.82,8)
  }
  return out
}
export const wallOrder=['window','plain','door','window']
function foundation(state,p){
  const {phase,done}=state,c=footing(p)
  const outline=poly(c,'#63512c30','stroke="#fff9cd" stroke-width="4" stroke-dasharray="14 12"')
  if(phase==='order')return outline
  let out=outline
  pileSpots(c).forEach((a,i)=>{
    const [x,y]=point(a)
    out+=oval(x,y,23,10,shadow)
    if(phase!=='piles'||done.includes(i)){
      out+=place([x,y],1,'<path d="M-11 0V-24H11V0Q0 6-11 0" fill="#405565"/><path d="M-8 0V-22" stroke="#90a4ae" stroke-width="5"/><path d="M-19-24L3-33L19-24L-3-15Z" fill="#c6d0d5" stroke="#394857" stroke-width="3"/>')
    }
  })
  if(phase==='piles')return out
  if(phase==='beams'){
    for(let i=1;i<done.length;i++)out+=boxBeam(c[done[i-1]],c[done[i]],1)
    return out
  }
  for(let i=0;i<4;i++)out+=boxBeam(c[i],c[(i+1)%4],1)
  for(let i=1;i<=9;i++)out+=boxBeam(mix(c[0],c[1],i/10),mix(c[3],c[2],i/10),1,7)
  if(phase==='frame'){
    out+=poly(c.map(a=>lift(a,1.12)),'#edc586','stroke="#fbe6ae" stroke-width="3"')
    for(let i=1;i<16;i++)out+=line(mix(c[0],c[1],i/16,1.12),mix(c[3],c[2],i/16,1.12),'#d8a465',1.8)
    const h=p.floorCount===2?5:3.85
    for(let i=0;i<4;i++){
      const a=c[i],b=c[(i+1)%4]
      if(i<done.length){
        const piece=wall(a,b,wallOrder[i],h)
        out+=i===done.length-1?'<g class="sg-raise">'+piece+'</g>':piece
      }
      if(i===done.length)out+=poly([lift(a,1),lift(b,1),lift(b,h),lift(a,h)],'#fff8','stroke="#fffce1" stroke-width="5" stroke-dasharray="10 10"')
    }
    if(done.length===4&&p.design?.blocks[0].roof!=='flat'){
      for(let j=0;j<=4;j++){
        const a=mix(c[0],c[1],j/4),b=mix(c[3],c[2],j/4),top=mix(a,b,.5,h+2)
        out+=line(lift(a,h),top,'#a05821',13)+line(lift(a,h),top,'#ffd688',7)+
          line(lift(b,h),top,'#a05821',13)+line(lift(b,h),top,'#ffd688',7)
      }
    }
  }
  return out
}

// Lightweight architectural illustration for browsers without WebGL 2, also
// visible while textures for the real model are being decoded.
function illustration(p,settings,night){
  const c=footing(p),h=p.floorCount===2?5.8:3.5
  const flat=p.design?.blocks[0].roof==='flat',r=h+(flat?0:2.2)
  const finish=colorHex(settings.front),roof=colorHex(settings.roof),frame=colorHex(settings.windows)
  const front=c[3],right=c[2],back=c[0],far=c[1]
  function pane(a,b,t,y,w,d,door=false){
    const l=mix(a,b,t-w),u=mix(a,b,t+w)
    return poly([lift(l,y),lift(u,y),lift(u,y+d),lift(l,y+d)],door?wood:night?'#ffd373':'#80becc',`stroke="${frame}" stroke-width="6"`)+line(mix(l,u,.5,y),mix(l,u,.5,y+d),frame,4)
  }
  let out=poly([front,right,lift(right,h),lift(front,h)],finish)+
    poly([back,front,lift(front,h),mix(back,front,.5,r),lift(back,h)],finish)
  for(let j=.1;j<h;j+=.26){
    out+=line(lift(front,j),lift(right,j),'#57332242',2)+line(lift(back,j),lift(front,j),'#57332242',2)
  }
  out+=poly([front,right,lift(right,h),lift(front,h)],'#16132b38')
  for(let j=0;j<p.floorCount;j++){
    out+=pane(back,front,.25,.71+j*2.7,.16,1.86)+pane(back,front,.75,.71+j*2.7,.16,1.86)
    for(const n of [.2,.78])out+=pane(front,right,n,.91+j*2.7,.1,1.6)
  }
  out+=pane(front,right,.48,.13,.09,2.4,true)
  const ridge=[mix(back,front,.5,r),mix(far,right,.5,r)]
  for(const [a,b] of [[back,far],[front,right]]){
    out+=poly([lift(a,h),lift(b,h),ridge[1],ridge[0]],roof,'stroke="#36424a" stroke-width="6"')
    for(let i=0;i<14;i++)out+=line(mix(a,b,i/14,h),mix(...ridge,i/14,r),'#ffffff48',2)
  }
  return out
}

function fence(i,choice,lit){
  const [,color,top]=fences[choice], [a,b]=edge(i)
  let out=''
  for(const [start,end] of i===2?[[0,.44],[.59,1]]:[[0,1]]){
    const l=mix(a,b,start),r=mix(a,b,end),n=Math.ceil((end-start)*30)
    for(const h of [.31,.84])out+=line(lift(l,h),lift(r,h),'#614031',9)
    for(let j=0;j<=n;j++){
      const x=mix(l,r,j/n),height=j%6===0?1.35:1.04
      out+=line(x,lift(x,height),'#55372f',13)+line(x,lift(x,height),color,10)+oval(...point(lift(x,height)),6.4,3.8,top)
      if(lit&&j%2===0)out+=circle(...point(lift(x,height)),5,j%4?'#ff8149':'#ffe796')
    }
  }
  if(i===2){
    const l=mix(a,b,.44),r=mix(a,b,.59)
    out+=poly([l,r,lift(r,1.12),lift(l,1.12)],color,'stroke="#573620" stroke-width="4"')+line(l,lift(r,1.1),top,5)+circle(...point(lift(r,.67)),5,'#ffe267')
  }
  return out
}
export const paperSpots=[[222,234],[822,385],[316,516],[598,275]]
export const wireSpots=[[189,462],[342,523],[502,509],[654,456],[810,409]]
export const fenceSpots=plot.map((_,i)=>point(mix(...edge(i),.5,.65)))
export const stamp=(id)=>`<svg viewBox="0 0 96 84" aria-hidden="true">
  <g stroke="#99552c" stroke-width="7" stroke-linejoin="round" fill="none">
    <path d="M8 74V10H88V74Z M31 10V74 M65 10V74"/>
    <path d="${id==='window'?'M31 22H65M31 53H65':id==='door'?'M31 22H65M33 74H63':'M48 10V74'}" stroke="${id==='door'?'#99552c':'#b16b33'}"/>
    ${id==='window'?'<rect x="34" y="24" width="28" height="27" stroke="none" fill="#92d2e6"/>':id==='door'?'<path d="M35 25H61V79H35Z" fill="#ffdd96" stroke="none"/>':''}
  </g></svg>`

export function ground(state,p,settings){
  const {phase}=state,night=['lights','finish'].includes(phase)
  const building=['order','piles','beams','wind','frame'].includes(phase)
  const home=['roof','paint','fence','lights','finish'].includes(phase)
  let out=''
  if(!night)out+=poly(plot,'none','stroke="#fffadf" stroke-dasharray="17 15" stroke-width="3.5"')
  if(phase!=='fence'&&!night)for(const position of plot){
    out+=post(position,1.25)
    const [x,y]=point(lift(position,1.2))
    out+=path(`M${x} ${y}l34 4-34 10Z`,'#ed5034')
  }
  if(building)out+=foundation(state,p)
  if(home){
    out+=oval(491,408,231,96,'#10242b22')+oval(495,412,158,78,'#10242b22')
    out+=series(7,i=>poly([[-1,4+i*.62],[1,4+i*.62],[1,4.52+i*.62],[-1,4.52+i*.62]],night?'#b4c7d7':'#ead6a4'))
    for(let i=0;i<2;i++)if(night||phase==='fence'&&state.done.includes(i))out+=fence(i,state.fence,phase==='finish')
    out+=`<g class="sg-sketch">${illustration(p,settings,night)}</g>`
  }
  return svg(out)
}

function fires(x,y,delay){
  return place([x,y],1,`<g class="sg-fire" style="animation-delay:${delay}s">${series(16,i=>`<path transform="rotate(${i*22.5})" d="M0 10V54M0 61V66" stroke="${i%2?'#ffb54d':'#fffde5'}" stroke-width="4" stroke-linecap="round"/>`)}</g>`)
}
export function foreground(state){
  const {phase,done}=state,night=['lights','finish'].includes(phase),finish=phase==='finish'
  let out=''
  if(night||phase==='fence'){
    for(let i=2;i<4;i++)if(night||done.includes(i))out+=fence(i,state.fence,finish)
  }
  const building=['piles','beams','wind','frame','roof','paint'].includes(phase)
  if(building){
    for(let j=0;j<4;j++)out+=boxBeam([-8,3+j*.58],[-4.5,3+j*.58],.4+(j%2)*.12,19)
    out+=place([132,539],1,person('foreman'))
  }
  if(night){
    out+=place([186,565],1.22,evergreen(true))
    for(let i=0;i<12;i++){
      const x=184+Math.sin(i*1.83)*(20+3.4*i),y=383+i*13
      out+=circle(x,y,7,['#ed4738','#ffac30','#23956d'][i%3])
    }
    out+=`<polyline points="${wireSpots.join(' ')}" fill="none" stroke="#364b58" stroke-width="4"/>`
    wireSpots.forEach(([x,y],i)=>{
      if(finish||done.includes(i))out+=circle(x,y,32,'#ffdc6144')+circle(x,y,17,'#ffd65a')+circle(x,y,9,'#fffcad')
    })
    if(finish||done.length===wireSpots.length){
      out+=place([187,340],1.5,circle(0,0,31,'#fee07344')+path(star,'#ffe45c','stroke="#fffabd" stroke-width="3"'),'sg-star')
    }
    if(finish)out+=fires(290,130,0)+fires(630,118,.57)+fires(813,170,1.24)
  }
  if(phase==='wind')out+=series(6,i=>`<path class="sg-gust" style="animation-delay:-${i*.38}s" d="M20 ${220+i*42}q70 12 200-7t160-4" stroke="white" fill="none" stroke-linecap="round" stroke-width="5"/>`)
  return svg(out)
}
export function actors(){
  return svg(`${place([742,608],1.1,car(),'sg-drive')}
    <g class="sg-family">
      ${place([396,635],1.12,person('misha'))+place([465,650],.86,person('polya'))+place([525,609],1.06,person('anya'))}
      ${place([559,663],1.06,puppy(),'sg-dog')}
    </g>`)
}
