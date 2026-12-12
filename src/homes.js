import * as T from 'three'
import {geometryKit,glassMaterial} from './build.js'
import {colorHex,effective} from './catalog.js'

const {PI,min,max,hypot}=Math
const white='#fbfaf5',anthracite='#24282b',black='#17191b'
const deckLevel=.65,split=3.54
// Opening width, sill and head measured above grade. The pitched tops of
// attic and panoramic windows are calculated against their own roof plane.
const opening={
  w:[1.44,1.30,2.88],m:[1.15,1.38,2.76],s:[.83,1.96,2.72],
  r:[.81,1.16,2.88],q:[2,1.25,2.9],v:[.99,.81,2.95],f:[1.69,.75,2.99],
  t:[1.8,1,2.9],a:[1.27,.77,2.81],b:[1.05,.68,2.89],j:[1.01,2.61,4.99],
  p:[1.96,.81,2.96],y:[2.15,1.13,2.95],d:[1.14,.65,2.88],g:[3.03,.04,2.88]
}
export function createCatalogHouse(textures,project){
  const spec=project.design
  const {root,group,material,box,beam,pole,panel,polygon,batch}=geometryKit()
  const surface=(roughness=.73)=>material(white,{roughness})
  const main=spec.blocks[0],dark=project.start.windows[1]===3
  const front=surface(),side=surface(),roof=surface(.54),edge=surface(.56)
  const base=surface(),soffit=surface(),fascia=surface(),trim=surface(),frame=surface(.5)
  const boards=surface(),timber=surface(),post=dark?anthracite:white
  const glass=glassMaterial(textures.panorama)
  const steel=material('#bdbbb2',{metalness:.4,roughness:.36})
  const glow=new T.MeshBasicMaterial({color:'#fff1c8'})
  const switches={guards:group(root),seams:group(root),rails:group(root)}
  const lamps=[]
  const oriented=(parent,x,z,i)=>group(parent,x,0,z,i*PI/2)
  function lantern(g,x,y){
    box(g,anthracite,x,y,.113,.155,.33,.173)
    for(const delta of [-.135,.135])box(g,glow,x,y+delta,.124,.144,.051,.172)
    g.updateWorldMatrix(true,false)
    lamps.push(new T.Vector3(x,y,.51).applyMatrix4(g.matrixWorld).toArray())
  }
  function entry(g,x,width,garage){
    if(garage){
      box(g,trim,x,1.456,.065,width+.185,2.912,.15)
      box(g,anthracite,x,1.411,.143,width,2.84,.06)
      for(let j=0;j<13;j++)box(g,frame,x,.114+j*.213,.172,width-.051,.207,.061)
      box(g,anthracite,x,.68,.216,.33,.058,.068)
      return
    }
    const door=group(g,x,deckLevel,0)
    box(door,trim,0,1.096,.076,width,2.207,.163)
    box(door,black,0,1.054,.155,width-.114,2.137,.085)
    box(door,'#383532',0,1.064,.194,width-.161,2.087,.041)
    for(const y of [.531,1.582]){
      box(door,'#272726',0,y,.217,width-.335,.901,.024)
      box(door,'#393939',0,y,.232,width-.422,.79,.023)
    }
    box(door,steel,-.36,1.021,.239,.062,.157,.052)
    pole(door,steel,-.36,1.048,.251,-.36,1.048,.32,.022)
    pole(door,steel,-.36,1.048,.32,-.185,1.048,.32,.02)
    box(door,black,0,.014,.196,width+.04,.033,.396)
  }
  function windowAt(g,x,w,b,t1,t2,kind){
    const l=x-w/2,r=x+w/2,h=max(t1,t2)-b
    const top=u=>t1+(t2-t1)*(u-l)/w
    polygon(g,glass,[[l,b],[r,b],[r,t2],[l,t1]],.098,(u,v)=>[(u-l)/w,(v-b)/h])
    for(const [m,s,a,z,d] of [[trim,0,.064,.094,.151],[frame,.054,.064,.121,.113],[black,.115,.013,.105,.04]]){
      box(g,m,x,b+s+a/2,z,w-2*s,a,d)
      for(const u of [l+s+a/2,r-s-a/2]){
        const end=top(u)-s
        box(g,m,u,(b+s+end)/2,z,a,end-b-s,d)
      }
      beam(g,m,l+s,top(l+s)-s-a/2,r-s,top(r-s)-s-a/2,z,a*1.14,d)
    }
    box(g,trim,x,b+.01,.131,w+.065,.044,.226)
    box(g,black,x,b-.032,.086,w+.048,.024,.138)
    const n=w>1.91&&kind!=='p'?3:w>1.1&&kind!=='a'?2:1
    for(let i=1;i<n;i++){
      const u=l+w*i/n
      box(g,black,u,(b+top(u))/2,.106,.112,top(u)-b-.2,.034)
      box(g,frame,u,(b+top(u))/2,.128,.09,top(u)-b-.143,.086)
    }
    const bar=kind==='p'||kind==='a'?min(t1,t2)-.33:b+.56
    if(h>1.93&&bar>b+.31&&bar<min(t1,t2)-.2){
      box(g,frame,x,bar,.125,w-.126,.071,.074)
    }
    if(kind==='b')box(g,steel,x+w*.34,b+.98,.193,.144,.026,.076)
  }
  function eyebrow(g,x,h){
    const points=[[x-1.11,3.24],[x+1.11,3.24],[x+1.11,h-.59],[x,h],[x-1.11,h-.59]]
    polygon(g,glass,points,.091,(u,v)=>[(u-x)/2.22+.5,(v-3.24)/(h-3.24)])
    points.forEach(([a,b],i)=>{
      const [c,d]=points[(i+1)%points.length]
      beam(g,trim,a,b,c,d,.12,.099,.141)
    })
    box(g,frame,x,(h+3.24)/2,.132,.075,h-3.24,.104)
  }
  // Under a continuous roof the extension follows the main ridge rather
  // than creating another gable. An enclosed upper floor can bridge a porch.
  const sharedRoof=b=>b!==main&&main.roof==='gable'&&main.extend?.[0]>0
  function elevation(g,index,block,len,gable,wallCode,lower=.454){
    const {h,rise}=block,L=len/2
    const shared=sharedRoof(block)
    const ridge=shared?-block.x:0
    const peak=u=>{
      if(!shared)return h+(gable?rise*(1-Math.abs(u)/L):0)
      const dx=block.x+(index===0?u:index===1?block.w/2:-block.w/2)
      return main.h+main.rise*(1-Math.abs(dx)*2/main.w)
    }
    const mat=index%2?side:front
    if(lower<1){
      panel(g,base,-L,L,.005,.456,-.007)
      box(g,anthracite,0,.45,.013,len+.024,.052,.082)
    }
    const corners=[[-L,lower],[L,lower],[L,peak(L)]]
    if(gable&&Math.abs(ridge)<L)corners.push([ridge,peak(ridge)])
    corners.push([-L,peak(-L)])
    const skin=block.accent?side:mat
    if(spec.storeys){
      panel(g,front,-L,L,.454,split,0)
      corners[0][1]=corners[1][1]=split
      box(g,anthracite,0,split,.015,len,.036,.055)
    }
    polygon(g,spec.storeys?side:skin,corners,0)
    if(spec.stripe&&block===main&&index%2===0){
      const a=spec.stripe/2
      polygon(g,side,[[-a,.45],[a,.45],[a,peak(a)],[0,peak(0)],[-a,peak(a)]],.044)
      for(const u of [-a,a])box(g,anthracite,u,(peak(a)+.46)/2,.051,.043,peak(a)-.46,.052)
    }
    for(const sign of [-1,1]){
      const end=peak(sign*L)
      box(g,post,sign*(L-.024),(end+lower)/2,.013,.116,end-lower,.085)
      if(gable&&!shared)beam(g,fascia,0,h+rise-.09,L*sign,h-.09,.045,.147,.117)
    }
    if(spec.half){
      for(const y of [.67,2.956])box(g,post,0,y,.073,len,.104,.09)
      for(let x=-L+.16;x<L;x+=1.38)box(g,post,x,(peak(x)+.45)/2,.059,.11,peak(x)-.45,.078)
      for(const s of [-1,1])beam(g,post,s*(L-.1),.68,s*(L-1.3),2.93,.058,.096,.073)
    }
    if(gable&&(block.vent||block===main&&spec.vent)){
      const y=h+rise-.69
      box(g,post,0,y,.068,.497,.451,.117)
      box(g,anthracite,0,y,.131,.379,.334,.037)
      for(let i=-2;i<=2;i++)box(g,post,0,y+i*.063,.153,.379,.032,.069).rotation.x=-.36
    }
    const rows=wallCode.split('/')
    rows.forEach((row,floor)=>{
      const list=[...row.matchAll(/([a-z])(\d+)/g)].map(([,k,s])=>[k,(Number(s)/100-.5)*len])
      list.forEach(([k,x],i)=>{
        const [width,bottom,head]=opening[k]
        const w=min(width,2*(L-Math.abs(x)-.114),
          i?x-list[i-1][1]-.121:Infinity,i+1<list.length?list[i+1][1]-x-.121:Infinity)
        if(k==='d'||k==='g'){
          entry(g,x,w,k==='g')
          const u=x+(x>0?-1:1)*(w/2+.299)
          lantern(g,u,2.452)
          return
        }
        let b=bottom+floor*2.85
        const top=u=>{
          const limit=peak(u)-.319
          if((k==='a'||k==='p'||(k==='t'&&floor))&&gable)return min(limit,k==='a'||k==='p'?4.95:7.09)
          return min(head+floor*2.85,limit)
        }
        let y1=top(x-w/2),y2=top(x+w/2)
        if(!['a','p','t'].includes(k))y1=y2=min(y1,y2)
        if(floor)b=max(3.69,min(b,min(y1,y2)-.49))
        windowAt(g,x,w,b,max(b+.42,y1),max(b+.42,y2),k)
        if(k==='y'&&gable){
          eyebrow(g,x,min(peak(x)-.37,4.61))
          for(const s of [-1,1])windowAt(g,x+s*1.59,.66,1.13,2.95,2.95,'r')
        }
        if(k==='b')lantern(g,x+(x>0?-1:1)*(w/2+.21),b+1.76)
      })
    })
  }
  // Draw a trapezoid in the roof's own plane, so ridges and hips share a
  // pitch, UV scale and eave profile. The material also identifies snow caps.
  function slope(parent,width,topWidth,run,y,high,overhang,small=false){
    const angle=Math.atan2(-run,high-y)
    const len=hypot(high-y,run),w=width/2,t=topWidth/2
    function plane(p){
      const g=group(p,0,y,overhang)
      g.rotation.x=angle
      return g
    }
    const g=plane(parent)
    const corners=[[-w,0],[w,0],[t,len]]
    if(t>.001)corners.push([-t,len])
    polygon(g,roof,corners,0)
    polygon(g,soffit,corners.slice().reverse(),-.176)
    for(const sign of [-1,1]){
      beam(g,fascia,w*sign,0,t*sign,len,-.096,.109,.163)
      beam(g,edge,w*sign,0,t*sign,len,.004,.119,.052)
    }
    box(g,fascia,0,.008,-.099,width+.06,.117,.164)
    box(g,edge,0,-.033,-.006,width+.178,.099,.063)
    pole(parent,post,-w,y-.17,overhang+.093,w,y-.17,overhang+.093,.073,12)
    if(!small){
      const guards=plane(parent.userData.guards)
      for(const z of [.085,.183])pole(guards,edge,-w+.47,.553,z,w-.47,.553,z,.021,8)
      for(let x=-w+.55;x<w-.45;x+=.83)box(guards,edge,x,.553,.081,.043,.19,.207)
    }
    const seams=plane(parent.userData.seams)
    for(let x=-w+.23;x<w-.1;x+=.48){
      const height=w-t<.01?len:len*min(1,(w-Math.abs(x))/(w-t))
      box(seams,edge,x,height/2,.016,.034,height,.056)
    }
  }
  function roofSide(x,z,i){
    const g=oriented(root,x,z,i)
    g.userData.seams=oriented(switches.seams,x,z,i)
    g.userData.guards=oriented(switches.guards,x,z,i)
    return g
  }
  function cover(x,z,w,d,type,h,rise,pad=.51,small=false){
    const W=w+pad*2,D=d+pad*2
    if(type==='flat'){
      const g=roofSide(x,z,0)
      slope(g,W,W,D,h,h+rise,D/2,small)
      for(const i of [-1,1])box(root,edge,x+i*W/2,h+.075,z,.1,.235,D)
      box(root,edge,x,h+rise-.087,z-D/2,W,.19,.152)
      return
    }
    const hip=type==='hip',cross=type==='cross'
    const span=hip?min(w,d):cross?d:w
    const ridge=hip?Math.abs(w-d):cross?w+2*pad:d+2*pad
    const y=h-pad*2*rise/span+.154,high=h+rise+.154
    for(let i=0;i<4;i++){
      if(!hip&&i%2!==(cross?0:1))continue
      const length=i%2?D:W
      const run=span/2+pad
      const radius=(i%2?W:D)/2
      slope(roofSide(x,z,i),length,hip?max(0,length-2*run):length,run,y,high,radius,small)
    }
    if(ridge>.01){
      const alongX=hip?w>d:cross
      const dx=alongX?ridge/2:0,dz=alongX?0:ridge/2
      pole(root,edge,x-dx,high,z-dz,x+dx,high,z+dz,.088,12)
    }
  }
  for(const block of spec.blocks){
    const {w,d,roof:type,h,rise,walls,tail=0,extend=[0,0,0,0]}=block
    const x=block.x-spec.cx,z=block.z-spec.cz
    for(let i=0;i<4;i++){
      if(i===2&&sharedRoof(block))continue
      const sign=i<2?1:-1
      const g=oriented(root,x+(i%2?sign*w/2:0),z+(i%2?0:sign*d/2),i)
      elevation(g,i,block,i%2?d:w,(i%2?type==='cross':type==='gable'),walls[i])
    }
    if(sharedRoof(block))continue
    const [f,r,b,l]=extend
    const pad=block.tight?.14:.505
    cover(x+(r-l)/2,z+(f-b-tail)/2,w+r+l,d+f+b+tail,type,h,rise,pad)
    if(!block.tight&&type!=='flat'){
      const end=type==='cross'?0:1
      for(const s of [-1,1]){
        const g=oriented(root,x,z,end+(s===1?0:2))
        const dist=(end?w:d)/2
        const p=-(end?d:w)/2+.173
        const y=h-rise*pad/(type==='hip'?min(w,d)/2:dist)
        const t=dist+.102
        pole(g,post,p,y,dist+pad+.089,p,y-.237,t,.052)
        pole(g,post,p,y-.237,t,p,.44,t,.052)
        pole(g,post,p,.44,t,p,.296,t+.169,.052)
      }
    }
  }
  function railing(parent,x1,x2,z,y,bars=false){
    const len=x2-x1
    if(len<.15)return
    const n=Math.ceil(len/2.1)
    for(let i=0;i<=n;i++){
      const x=x1+len*i/n
      box(parent,post,x,y+.44,z,.092,.89,.091)
      box(parent,post,x,y+.91,z,.123,.048,.125)
    }
    for(const delta of bars?[.113,.829]:[.185,.414,.644,.866]){
      box(parent,post,(x1+x2)/2,y+delta,z,len,.095,.07)
    }
    if(bars)for(let i=x1+.17;i<x2-.09;i+=.17)box(parent,post,i,y+.46,z,.054,.718,.049)
  }
  for(const p of spec.decks){
    const {w,d,face:i,step,simple=false}=p
    const x=p.cx-spec.cx,z=p.cz-spec.cz,L=w/2,D=d/2
    const g=oriented(root,x,z,i),rail=oriented(switches.rails,x,z,i)
    function deck(y){
      if(y===deckLevel){
        box(g,base,0,.233,0,w,.434,d)
        box(g,anthracite,0,.455,0,w+.023,.037,d+.014)
      }
      box(g,timber,0,y-.123,0,w+.026,.15,d+.012)
      const n=Math.ceil(d/.14)
      for(let j=0;j<n;j++)box(g,boards,0,y-.026,-D+(j+.5)*d/n,w+.062,.053,d/n-.005)
    }
    deck(deckLevel)
    const gap=p.wide?w-.21:min(1.37,w-.12)
    const a=step===false?L-.084:max(-L+.076,step-gap/2)
    const b=step===false?L-.084:min(L-.076,step+gap/2)
    if(step!==false){
      for(let j=0;j<3;j++){
        const level=(3-j)*deckLevel/4
        box(g,boards,(a+b)/2,level-.032,D+.158+.296*j,b-a,.065,.326)
        box(g,timber,(a+b)/2,level-.11,D+.235+.296*j,b-a-.026,.113,.063)
      }
      for(const u of [a+.069,b-.069]){
        beam(group(g,u,0,D,-PI/2),timber,0,.455,.873,.039,0,.133,.119)
      }
    }
    if(!simple){
      railing(rail,-L+.087,a,D-.086,deckLevel,p.bars)
      railing(rail,b,L-.087,D-.086,deckLevel,p.bars)
    }
    if(p.balcony){
      deck(split)
      box(g,soffit,0,split-.248,0,w,.114,d)
      railing(g,-L+.088,L-.088,D-.088,split)
    }
    if(p.enclosed){
      const upper={x:p.x,w,h:main.h,rise:main.rise}
      const lower=split-.19
      box(g,soffit,0,lower-.046,0,w,.095,d)
      elevation(group(g,0,0,D),0,upper,w,true,'/'+p.enclosed,lower)
      elevation(group(g,L,0,0,PI/2),1,upper,d,false,'',lower)
    }
    let top=3.12
    if(p.roof==='shed'||p.roof==='balcony'){
      const high=p.balcony?5.13:min(3.55,main.h+.026)
      top=high-min(.56,.23*d)
      slope(roofSide(x,z,i),w+.51,w+.51,d+.45,top,high,D+.337,true)
      top-=.133
    }else if(p.roof==='gable'||p.roof==='truss'){
      const rise=min(1.39,w*.235)
      cover(x,z,i%2?d:w,i%2?w:d,i%2?'cross':'gable',top,rise,.295,true)
      if(p.roof==='gable')polygon(g,front,[[-L,top-.072],[L,top-.072],[0,top+rise]],D)
      else{
        box(g,post,0,top+rise*.49,D,.115,rise,.106)
        for(const sign of [-1,1])beam(g,post,0,top,sign*w*.26,top+rise*.5,D,.094,.1)
      }
    }else if(p.roof==='hip'){
      cover(x,z,i%2?d:w,i%2?w:d,'hip',3.08,.93,.414,true)
      top=3.06
    }else if(p.roof==='span'){
      top=p.enclosed?split-.26:main.h-.086
      if(p.truss){
        box(g,post,0,top+main.rise*.5,D,.105,main.rise,.12)
        for(const s of [-1,1])beam(g,post,0,top,s*w*.285,top+main.rise*.42,D,.09,.089)
      }
    }
    for(const sign of [-1,1]){
      const u=sign*(L-.09)
      if(p.roof!=='open'){
        box(g,post,u,(deckLevel+top)/2,D-.084,.133,top-deckLevel,.143)
        box(g,post,u,deckLevel+.069,D-.084,.174,.144,.186)
        box(g,post,u,top-.119,D-.084,.177,.14,.18)
      }
      const end=group(rail,u,0,0,-PI/2)
      if(p.screen&&sign>0){
        for(let v=.827;v<top-.06;v+=.187)box(g,post,u,v,0,.066,.094,d-.125)
      }else railing(end,-D+.093,D-.085,0,deckLevel,p.bars)
      if(p.balcony)railing(group(g,u,0,0,-PI/2),-D+.085,D-.082,0,split)
    }
    if(p.roof!=='open'){
      box(g,post,0,top-.071,D-.079,w+.026,.143,.157)
      if(w>4.65&&!p.wide){
        for(const u of [-w*.219,w*.219]){
          if(step!==false&&u>a-.062&&u<b+.062)continue
          box(g,post,u,(deckLevel+top)/2,D-.082,.115,top-deckLevel,.123)
        }
      }
    }
  }

  const model=new T.Group(),parts={}
  for(const [name,node] of Object.entries(switches)){
    parts[name]=batch(node)
    root.remove(node)
    model.add(parts[name])
  }
  model.add(batch())
  function paint(m,v,brightness=1,texture=v[0]){
    const map=texture?textures.map(texture):null
    if(!!map!==!!m.map)m.needsUpdate=true
    m.map=map
    m.color.set(colorHex(v)).multiplyScalar(brightness)
  }
  function update(settings){
    const s=effective(settings),seam=s.roof[0]==='seam'
    for(const [m,v] of [[front,s.front],[side,s.side]])paint(m,v,v[0]==='brick'?1.64:1.23)
    paint(roof,s.roof,1.31,seam?null:s.roof[0])
    paint(edge,s.roof,.88,null)
    paint(soffit,s.soffits,1.22)
    paint(fascia,s.soffits,1.08,s.soffits[0]==='plank'?'grain':null)
    paint(frame,s.windows,1.07,s.windows[1]>5?'grain':null)
    trim.color.set(s.trim?colorHex(s.windows):post)
    paint(base,s.base,.99)
    paint(boards,s.porch,1.25,'grain')
    paint(timber,s.porch,1.07,'grain')
    parts.guards.visible=s.guard
    parts.rails.visible=s.rail
    parts.seams.visible=seam
  }
  return {model,roof,glass,lamps,update}
}
