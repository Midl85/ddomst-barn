import * as T from 'three'
import {geometryKit,glassMaterial} from './build.js'
import {colorHex,effective} from './catalog.js'

// The 8.90 × 10.15 m heated volume faces +Z. The two 3.50 m extensions
// are outside that outline. Elevation heights are estimates from the drawings.
const X=4.45, Z=5.075, entry=Z-2.15, terrace=Z-4.61, balcony=Z-1.5
const plinth=.35, deckY=.705, level=3.665, ridge=7.79, slope=.45
const pitch=Math.atan(slope), hyp=Math.hypot(1,slope)
const peak=x=>ridge-slope*Math.abs(x)
const white='#fbfaf5', iron='#2b2c31', seal='#18191c'

export function createTimba(textures){
  const {root,group,material,box,beam,pole,panel,polygon,batch}=geometryKit()
  const surface=(roughness=.74)=>material(white,{roughness})
  const lower=surface(),upper=surface(),base=surface(),deck=surface(),timber=surface()
  const roof=surface(.52),edge=surface(.53),soffit=surface(),fascia=surface()
  const glass=glassMaterial(textures.panorama),frame=surface(.52),trim=surface()
  const metal=material('#bebeb6',{roughness:.36,metalness:.3})
  const glow=new T.MeshBasicMaterial({color:'#fff6d3'})
  const switches={rails:group(root),guards:group(root),seams:group(root),
    carport:group(root),carSeams:group(root),carGuards:group(root)}

  // Window heads run parallel to the gable. The lower transom continues
  // across both panes, with a second short transom on the tall rear sashes.
  function windowAt(parent,l,r,b,t1,t2=t1,split=0,bar=0,high=false){
    const w=r-l,h=Math.max(t1,t2)-b,c=(l+r)/2
    const top=x=>t1+(t2-t1)*(x-l)/w
    polygon(parent,glass,[[l,b],[r,b],[r,t2],[l,t1]],.076,(x,y)=>[(x-l)/w,(y-b)/h])
    for(const [m,a,z,d,s] of [[trim,.059,.073,.135,0],[frame,.062,.105,.086,.049],[seal,.013,.089,.041,.108]]){
      box(parent,m,c,b+a/2+s,z,w-2*s,a,d)
      for(const x of [l+s+a/2,r-s-a/2]){
        const yt=top(x)-s
        box(parent,m,x,(b+s+yt)/2,z,a,yt-b-s,d)
      }
      beam(parent,m,l+s,top(l+s)-a/2-s,r-s,top(r-s)-a/2-s,z,a*1.1,d)
    }
    box(parent,trim,c,b,.108,w+.054,.029,.225)
    box(parent,iron,c,b-.029,.065,w+.02,.02,.098)
    if(split){
      const x=l+w*split,t=top(x)-.066
      box(parent,seal,x,(b+t)/2,.086,.10,t-b-.09,.038)
      box(parent,frame,x,(b+t)/2,.108,.078,t-b-.08,.091)
      if(high){
        const x2=t2>t1?r:l
        box(parent,frame,(x+x2)/2,top(x)-.132,.107,Math.abs(x-x2)-.075,.068,.075)
      }
    }
    if(bar){
      box(parent,seal,c,bar,.085,w-.14,.091,.032)
      box(parent,frame,c,bar,.106,w-.15,.065,.08)
    }
  }
  function wall(parent,l,r,y1,y2=y1,gable=false){
    panel(parent,base,l,r,0,plinth,0)
    box(parent,iron,(l+r)/2,plinth,.002,r-l,.044,.089)
    panel(parent,lower,l,r,plinth,level,0,(x,y)=>[x/2.26,y/1.88])
    const top=[[r,y2]]
    if(gable)top.push([0,peak(0)-.055])
    polygon(parent,upper,[[l,level],[r,level],...top,[l,y1]],0)
    box(parent,iron,(l+r)/2,level,.014,r-l,.031,.048)
    for(const [x,y] of [[l,y1],[r,y2]]){
      box(parent,white,x,(y+level)/2,.015,.087,y-level,.064)
    }
  }
  const front=group(root,0,0,Z),back=group(root,0,0,-Z,Math.PI)
  const porch=group(root,0,0,entry),recess=group(root,0,0,balcony)
  for(const [wallGroup,l,r] of [[front,-2.5,1.95],[back,-X,X],[porch,-X,-2.5],[recess,1.95,X]]){
    wall(wallGroup,l,r,peak(l)-.055,peak(r)-.055,l<0&&r>0)
  }
  for(const [l,r,split] of [[-2.01,-.23,.4],[.2,1.42,0]]){
    windowAt(front,l,r,1.12,3.126,3.126,split,1.688)
    windowAt(front,l,r,4.117,peak(l)-.57,peak(r)-.57,split,4.71)
  }
  for(const [l,r] of [[-2.36,-.56],[.56,2.36]]){
    windowAt(back,l,r,4.151,peak(l)-.56,peak(r)-.56,.5,4.72,true)
  }
  windowAt(back,-2.36,-.56,1.11,3.12,3.12,.41,1.67)
  for(const x of [1.01,2.756])windowAt(back,x-.44,x+.44,1.595,3.12)
  for(const sign of [-1,1]){
    const side=group(root,sign*X,0,0,sign*Math.PI/2)
    if(sign>0){
      wall(side,-balcony,Z,peak(X)-.055)
      windowAt(side,.124,1.01,3.056,4.882)
    }else{
      wall(side,-Z,entry,peak(X)-.055)
      windowAt(side,-1.035,-.185,1.58,3.08)
    }
    const x=sign>0?1.95:-2.5
    const inset=group(root,x,0,0,sign*Math.PI/2)
    wall(inset,sign>0?-Z:entry,sign>0?-balcony:Z,peak(x)-.055)
    if(sign>0){
      for(const y of [deckY,level]){
        windowAt(inset,-4.86,-3.82,y+.013,y+2.28,y+2.28,0,y+.61)
        box(inset,metal,-3.983,y+.994,.164,.149,.032,.058)
      }
    }
  }
  // The door is recessed behind an open, double-height slatted screen.
  const door=group(porch,-3.342,deckY,0)
  box(door,seal,0,1.095,.055,1.144,2.21,.13)
  box(door,iron,0,1.066,.118,1.037,2.136,.122)
  box(door,'#393839',0,1.061,.177,.976,2.069,.048)
  for(let i=0;i<5;i++)box(door,iron,0,.331+i*.336,.201,.966,.009,.009)
  box(door,metal,-.388,1,.212,.059,.196,.035)
  pole(door,metal,-.388,1.036,.22,-.388,1.036,.309,.019)
  pole(door,metal,-.388,1.036,.309,-.215,1.036,.309,.019)
  for(const [parent,x] of [[porch,-4.105],[recess,2.35],[recess,4.08]]){
    box(parent,iron,x,2.638,.084,.144,.319,.161)
    for(const y of [2.499,2.777])box(parent,glow,x,y,.095,.15,.044,.164)
  }

  function platform(l,r,z1,z2,y,raised=false){
    const w=r-l,d=z2-z1,x=(l+r)/2,z=(z1+z2)/2
    if(!raised){
      const edge=group(root,0,0,z2)
      panel(edge,base,l,r,0,plinth,0)
      for(const [u,sign] of [[l,-1],[r,1]]){
        const end=group(root,u,0,z,sign*Math.PI/2)
        panel(end,base,-d/2,d/2,0,plinth,0)
      }
      box(root,iron,x,plinth,z,w+.024,.035,d+.027)
    }
    const face=raised?fascia:timber
    for(let i=0;i<3;i++)box(root,face,x,y-.102-i*.109,z,w,.105,d)
    box(root,iron,x,y-.056,z,w+.032,.025,d+.032)
    const n=Math.ceil(d/.138),step=d/n
    for(let i=0;i<n;i++)box(root,deck,x,y-.022,z1+(i+.5)*step,w+.024,.044,step-.005)
  }
  platform(-X,-2.5,entry,Z,deckY)
  platform(1.95,X,balcony,Z,deckY)
  platform(X,7.95,terrace,Z,deckY)
  platform(1.95,X,balcony,Z,level,true)
  box(root,fascia,3.215,level-.207,Z+.018,2.601,.308,.085)
  box(root,soffit,3.2,level-.392,(Z+balcony)/2,2.5,.04,1.51)
  for(const [left,right] of [[-X,-2.5],[1.95,X]]){
    const mid=(left+right)/2,w=right-left
    for(let i=0;i<3;i++){
      const y=deckY*(3-i)/4,z=Z+.158+i*.30
      box(root,deck,mid,y-.034,z,w,.068,.342)
      box(root,timber,mid,y-.105,z+.11,w-.079,.081,.05)
    }
    for(const side of [-1,1]){
      const x=mid+side*(w/2-.078)
      const g=group(root,x,0,Z,-Math.PI/2)
      beam(g,timber,-.024,.491,.869,.043,0,.152,.108)
      const rails=group(switches.rails,x,0,Z,-Math.PI/2)
      for(const [u,y] of [[0,deckY],[.883,.169]]){
        box(rails,white,u,y+.422,0,.09,.859,.094)
        box(rails,white,u,y+.858,0,.115,.035,.114)
      }
      for(let i=0;i<4;i++)beam(rails,white,0,.913+.188*i,.883,.377+.188*i,0,.092,.057)
    }
  }
  function fence(x,z,length,y,count,interval,angle=0,sections=2){
    const fence=group(root,x,y,z,angle)
    const h=count*interval+.05
    for(let i=0;i<=sections;i++)box(fence,white,i*length/sections,h/2,0,.098,h,.095)
    for(let i=0;i<count;i++)box(fence,white,length/2,.132+i*interval,.046,length+.06,.117,.05)
    box(fence,white,length/2,h,.004,length+.123,.047,.118)
  }
  fence(2.023,4.99,2.353,level,4,.21,0,1)
  fence(4.376,4.99,1.36,level,4,.21,Math.PI/2,1)
  fence(4.501,4.996,3.362,deckY,4,.21)
  fence(7.86,4.995,4.45,deckY,4,.21,Math.PI/2)
  fence(4.5,terrace+.074,3.37,deckY,10,.21)
  for(let i=0;i<25;i++)box(root,white,-4.39,.853+.185*i,3.983,.065,.101,2.104)
  for(const x of [-4.396,4.399]){
    box(root,white,x,3.129,5.01,.135,4.895,.137)
    box(root,white,x,3.127,x<0?entry+.045:balcony+.045,.119,4.888,.116)
  }

  // Modular paving also receives the shadows from the canopy posts.
  const pad=switches.carport
  box(pad,'#7c7972',-6.284,-.019,-1.075,3.669,.085,8.29)
  for(let i=0;i<6;i++)for(let j=0;j<14;j++){
    const color=['#b8b5ae','#bab7b0','#b3b0a9'][(i*7+j*j+2*i*j)%3]
    box(pad,color,-7.795+i*.605,.037,-4.91+j*.59,.6,.035,.583)
  }

  // A common roof plane for the gables, terrace and optional carport.
  // Local X runs along the gutter and local Y goes up to the ridge.
  function plane(sign,start,end,high,z1,z2,optional=false){
    const parent=optional?switches.carport:root
    const guards=optional?switches.carGuards:switches.guards
    const seams=optional?switches.carSeams:switches.seams
    const low=high-(end-start)*slope,span=(end-start)*hyp
    const z=(z1+z2)/2,d=z2-z1,x=(start+end)/2*sign
    const surface=panel(parent,roof,-d/2,d/2,0,span,0)
    surface.position.set(end*sign,low,z)
    surface.rotation.set(pitch-Math.PI/2,sign*Math.PI/2,0,'YXZ')
    function rafter(m,offset,u,h,depth){
      box(parent,m,x,(high+low)/2+offset,u,span,h,depth).rotation.z=-sign*pitch
    }
    rafter(soffit,-.127,z,.195,d-.04)
    for(const u of [z1,z2]){
      rafter(fascia,-.125,u,.206,.113)
      rafter(edge,-.014,u,.073,.145)
    }
    box(parent,fascia,end*sign,low-.133,z,.098,.193,d+.084)
    box(parent,edge,end*sign,low-.024,z,.119,.052,d+.158)
    const gutter=sign*(end+.107)
    pole(parent,white,gutter,low-.169,z1-.06,gutter,low-.169,z2+.06,.083,12)
    for(let i=0;i<d;i+=.89)box(parent,white,sign*(end+.06),low-.199,z1+.12+i,.145,.045,.045)
    const downX=sign*(start?8.028:4.573),u=z1+.738
    const downY=low-.382
    pole(parent,white,gutter,low-.165,u,gutter,downY,u,.055)
    pole(parent,white,gutter,downY,u,downX,downY-.186,u,.055)
    pole(parent,white,downX,downY-.186,u,downX,.445,u,.055)
    pole(parent,white,downX,.445,u,downX+.164*sign,.317,u,.056)
    for(let i=0;i<d/.495;i++){
      const u=z1+.193+i*.495
      if(u>z2-.064)break
      box(seams,edge,x,(high+low)/2+.023,u,span,.058,.032).rotation.z=-sign*pitch
    }
    const railX=sign*(end-.55),railY=low+.55*slope
    for(const h of [.095,.184])pole(guards,edge,railX,railY+h,z1+.2,railX,railY+h,z2-.2,.019)
    for(let i=z1+.35;i<z2-.22;i+=.768)box(guards,edge,railX,railY+.087,i,.093,.23,.033)
  }
  for(const sign of [-1,1]){
    plane(sign,0,5.31,ridge,-5.725,5.725)
    const optional=sign===-1,parent=optional?switches.carport:root
    const near=optional?-Z:terrace,far=optional?entry:Z
    const z=(near+far)/2,length=far-near
    plane(sign,X,8.588,4.92,near-.597,far+.626,optional)
    const n=optional?4:1
    for(let i=0;i<=n;i++){
      const u=near+.074+(length-.148)*i/n
      const start=optional?.114:deckY
      box(parent,white,sign*7.884,(start+3.146)/2,u,.156,3.146-start,.162)
      box(parent,white,sign*7.884,2.955,u,.207,.195,.214)
      if(optional)box(parent,'#747679',sign*7.884,.123,u,.197,.246,.197)
    }
    box(parent,white,sign*7.884,2.963,z,.181,.202,length+.635)
    box(parent,white,sign*4.538,4.546,z,.177,.198,length+.122)
    for(const k of [.1,.51,.91]){
      box(root,white,sign*X,5.236,-Z+k*2*Z,.178,.174,.198)
    }
    for(const x of [1.926,4.414])box(root,white,x*sign,peak(x)-.259,0,.166,.193,11.599)
  }
  pole(root,edge,0,ridge,-5.823,0,ridge,5.823,.112,12)

  const model=new T.Group(),parts={}
  for(const [key,g] of Object.entries(switches)){
    parts[key]=batch(g)
    root.remove(g)
    model.add(parts[key])
  }
  model.add(batch())
  function finish(m,value,factor=1,texture=value[0]){
    const map=texture?textures.map(texture):null
    if(!!map!==!!m.map)m.needsUpdate=true
    m.map=map
    m.color.set(colorHex(value)).multiplyScalar(factor)
  }
  function update(settings){
    const s=effective(settings),seam=s.roof[0]==='seam'
    for(const [m,v] of [[lower,s.front],[upper,s.side]]){
      const sand=v[0]==='brick'&&v[1]===0
      const factor=v[0]==='brick'?1.55:v[0]==='siding'&&v[1]===5?.78:1.26
      finish(m,v,sand?1.98:factor,sand?'sand':v[0])
      if(sand)m.color.multiply(new T.Color(1,1.14,1.38))
    }
    finish(roof,s.roof,1.33,seam?null:s.roof[0])
    finish(edge,s.roof,.85,null)
    finish(frame,s.windows,1.07,s.windows[1]>5?'grain':null)
    trim.color.set(s.trim?colorHex(s.windows):white)
    finish(soffit,s.soffits,1.23)
    finish(fascia,s.soffits,1.08,s.soffits[0]==='plank'?'grain':null)
    finish(base,s.base)
    finish(deck,s.porch,1.17,'grain')
    finish(timber,s.porch,1.03,'grain')
    parts.rails.visible=s.rail
    parts.carport.visible=s.carport
    parts.guards.visible=s.guard
    parts.seams.visible=seam
    parts.carGuards.visible=s.carport&&s.guard
    parts.carSeams.visible=s.carport&&seam
  }
  return {model,update,glass,roof,lamps:[[-4.07,2.713,3.344],[2.45,2.69,4.013],[4.12,2.705,4.03],[6.76,2.706,2.56]]}
}
