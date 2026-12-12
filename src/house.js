import * as T from 'three'
import {colorHex,effective} from './catalog.js'
import {geometryKit,glassMaterial} from './build.js'

const eave=4.52, ridge=7.02, plinth=.51, slope=(ridge-eave)/3
const skinHeight=x=>ridge-Math.abs(x)*slope
const dark='#1e2023', rubber='#101216', iron='#2c2d30'
export function createHouse(textures){
  const {root,group,material,box,beam,pole,panel,polygon,batch}=geometryKit()
  const main=new T.Group()
  const inserts=group(root)
  const wood=textures.map('grain')
  const glass=glassMaterial(textures.panorama)
  const surface=(roughness=.74)=>material('#ffffff',{roughness,map:wood})
  const front=surface(),side=surface(),roof=surface(.57),soffit=surface(),base=surface()
  const windowFrame=surface(.48),porch=surface(),edge=surface(.58)
  const trim=material(dark,{roughness:.65}), endCap=surface(), sideEdge=surface()
  const under=surface(),roofSeam=surface(.52)
  const fineMetal=material('#acada6',{metalness:.28,roughness:.29})
  const glow=new T.MeshBasicMaterial({color:'#fff4c4'})
  // Window openings on the gable ends are different widths. The upper panes
  // follow the pitch of the roof. Small windows on the long sides are level.
  function windowAt(parent,l,r,b,t1,t2=t1,split=false,transom=false,depth=0){
    const g=group(parent,0,0,depth)
    const w=r-l,h=Math.max(t1,t2)-b,c=(l+r)/2
    const top=x=>t1+(t2-t1)*(x-l)/w
    function frame(m,a,z,d,s){
      box(g,m,c,b+a/2+s,z,w-2*s,a,d)
      for(const x of [l+s+a/2,r-s-a/2]){
        const yt=top(x)-s
        box(g,m,x,(b+s+yt)/2,z,a,yt-b-s,d)
      }
      beam(g,m,l+s,top(l+s)-a/2-s,r-s,top(r-s)-a/2-s,z,a*1.1,d)
    }
    const corners=[[l,b],[r,b],[r,t2],[l,t1]]
    polygon(g,glass,corners,.075,(x,y)=>[(x-l)/w,(y-b)/h])
    frame(trim,.064,.088,.135,0)
    frame(windowFrame,.073,.102,.089,.056)
    frame(rubber,.016,.093,.055,.123)
    box(g,trim,c,b-.004,.103,w+.06,.03,.21)
    box(g,rubber,c,b-.03,.065,w+.024,.022,.1)
    if(split){
      const high=top(c)-.055
      box(g,windowFrame,c,(b+high)/2,.11,.103,high-b-.08,.086)
      for(const dx of [-.055,.055])box(g,rubber,c+dx,(b+high)/2,.087,.013,high-b-.098,.037)
    }
    if(transom){
      const y=top(c)-.135
      const x2=t2>t1?r:l
      box(g,windowFrame,(x2+c)/2,y,.112,Math.abs(c-x2)-.075,.07,.07)
    }
  }

  for(const sign of [-1,1]){
    const g=group(root,sign*4.5,0,0,sign*Math.PI/2)
    const offset=sign===-1?.4:-.4
    const l=offset-.62,r=offset+.62
    panel(g,base,-2.945,2.945,0,plinth,-.045)
    polygon(g,front,[[-3,plinth],[3,plinth],[3,eave],[0,ridge],[-3,eave]],0)
    const inset=group(inserts,sign*4.5,0,0,sign*Math.PI/2)
    polygon(inset,side,[[l,plinth],[r,plinth],[r,skinHeight(r)],[0,ridge],[l,skinHeight(l)]],.048)
    for(const x of [l,r])box(inset,sideEdge,x, (skinHeight(x)+plinth)/2,.033,.044,skinHeight(x)-plinth,.066)
    box(g,iron,0,plinth-.003,-.002,6.03,.045,.112)
    for(const k of [-1,1]){
      const x=k*3
      box(g,endCap,x,(eave+plinth)/2,.074,.096,eave-plinth,.15)
      beam(g,under,0,ridge-.048,x*1.014,eave-.08,.101,.148,.22)
      beam(g,edge,0,ridge+.059,x*1.029,eave+.059-.078,.19,.107,.06)
      box(g,edge,x*1.018,eave-.006,.19,.061,.113,.063)
    }
    if(sign===-1){
      windowAt(g,-1.98,l-.012,1.19,3.126,3.126,true)
      windowAt(g,r+.012,1.995,1.19,3.126)
      windowAt(g,-1.98,l-.012,3.81,4.84,6.30,true,true)
      windowAt(g,r+.012,1.995,3.81,5.63,4.84)
    }else{
      windowAt(g,r+.012,1.995,1.19,3.126,3.126,true)
      windowAt(g,r+.012,1.995,3.81,6.30,4.84,true,true)
      windowAt(g,-1.98,l-.012,3.81,4.84,5.63)
    }
  }
  for(const s of [-1,1]){
    const g=group(root,0,0,3*s,s===1?0:Math.PI)
    panel(g,base,-4.455,4.455,0,plinth,-.055)
    panel(g,side,-4.5,4.5,plinth,eave,0)
    box(g,iron,0,plinth-.01,0,9,.044,.095)
    box(g,sideEdge,0,eave-.035,0,9.045,.075,.096)
    for(const x of [-4.47,4.47])box(g,sideEdge,x,(eave+plinth)/2,.03,.084,eave-plinth,.056)
    if(s===1){
      windowAt(g,-3.22,-1.705,2.21,2.927,2.927,true,.0,.03)
      windowAt(g,1.92,3.432,2.21,2.927,2.927,true,.0,.03)
    }else windowAt(g,-.73,.574,2.46,3.128,3.128,true,.0,.03)
    // Local Y runs along the roof pitch. All sheets and snow rails share it.
    const plane=group(g,0,eave,0)
    plane.rotation.x=-Math.atan(1/slope)
    const span=Math.hypot(3,ridge-eave)
    box(plane,under,0,span/2-.046,-.016,9.36,span+.11,.132)
    panel(plane,roof,-4.706,4.706,-.105,span+.084,.055)
    box(plane,edge,0,-.071,.009,9.42,.09,.121)
    for(const x of [-4.682,4.682])box(plane,edge,x,span/2,.055,.066,span+.222,.057)
    const seams=group(plane)
    for(let i=-9;i<=9;i++)box(seams,roofSeam,i*.48,span/2,.08,.032,span+.18,.061)
    const guard=group(plane)
    for(let i=-7;i<=7;i++){
      const x=i*.629
      box(guard,edge,x,.744,.091,.071,.285,.068)
      box(guard,edge,x,.745,.167,.031,.083,.194)
      box(guard,edge,x,.806,.171,.033,.235,.034).rotation.x=-.8
    }
    for(const z of [.154,.23])pole(guard,edge,-4.55,.724,z,4.55,.724,z,.022)
    main.add(batch(guard),batch(seams))
    plane.remove(guard,seams)
  }
  box(root,edge,0,ridge+.093,0,9.46,.092,.146)

  // The side entrance and 2 x 1.5 m porch on the long elevation.
  const entrance=group(root,.18,0,3)
  function door(){
    const g=group(entrance)
    box(g,rubber,0,1.644,.075,1.153,2.283,.166)
    box(g,iron,0,1.655,.144,1.039,2.125,.095)
    box(g,dark,0,1.66,.196,.958,2.048,.033)
    for(let i=0;i<6;i++)box(g,rubber,0,.94+i*.273,.213,.923,.008,.01)
    box(g,fineMetal,-.393,1.57,.225,.045,.194,.024)
    pole(g,fineMetal,-.397,1.62,.224,-.397,1.62,.302,.022)
    pole(g,fineMetal,-.397,1.62,.298,-.263,1.62,.298,.019)
    box(g,iron,0,.573,.19,1.11,.042,.119)
    for(const x of [-.773,.773]){
      box(g,rubber,x,2.315,.096,.156,.351,.17)
      box(g,glow,x,2.31,.099,.16,.148,.173)
      for(const k of [-1,1])box(g,dark,x+.069*k,2.31,.175,.026,.29,.033)
    }
  }
  door()
  box(entrance,iron,0,.223,.741,1.98,.424,1.477)
  panel(entrance,base,-.986,.986,0,.455,1.498)
  for(const a of [-1,1]){
    const face=group(entrance,a*.996,0,0,a*Math.PI/2)
    panel(face,base,Math.min(-1.5*a,0),Math.max(-1.5*a,0),0,.456,0)
  }
  for(let i=0;i<11;i++)box(entrance,porch,0,.50,.07+i*.138,2.058,.096,.133)
  for(const x of [-.915,.915]){
    box(entrance,porch,x,1.838,1.418,.15,2.58,.15)
    box(entrance,porch,x,3.05,1.42,.19,.12,.19)
    box(entrance,iron,x,.607,1.42,.167,.113,.169)
  }
  box(entrance,porch,0,3.146,1.418,2.383,.151,.156)
  const canopy=group(entrance,0,3.608,0)
  canopy.rotation.x=.248
  box(canopy,soffit,0,-.075,.96,2.44,.15,1.97)
  box(canopy,roof,0,.029,.957,2.54,.063,2.054)
  const canopyRibs=group(canopy)
  for(let i=-6;i<=6;i++)box(canopyRibs,edge,.197*i,.062,.957,.027,.036,2.054)
  const canopyFluting=batch(canopyRibs)
  canopy.remove(canopyRibs)
  for(const k of [-1,1]){
    box(canopy,edge,k*1.246,.023,.975,.06,.122,2.035)
    box(canopy,under,k*1.206,-.104,.974,.055,.119,1.99)
  }
  box(canopy,under,0,-.105,1.93,2.452,.116,.068)
  box(canopy,edge,0,.016,1.98,2.55,.109,.066)
  pole(canopy,iron,-1.276,-.019,2.051,1.277,-.019,2.051,.061)
  pole(entrance,iron,1.104,3.091,1.971,1.104,2.961,1.971,.05)
  pole(entrance,iron,1.104,2.975,1.971,1.104,2.78,1.49,.05)
  pole(entrance,iron,1.104,2.806,1.49,1.104,.21,1.49,.05)
  pole(entrance,iron,1.104,.225,1.49,1.104,.145,1.691,.051)
  for(const y of [.5,1.642,2.7])pole(entrance,dark,1.104,y-.02,1.49,1.104,y+.022,1.49,.064)
  for(let i=0;i<3;i++){
    box(entrance,porch,-1.179-.298*i,.382-.135*i,.75,.314,.065,1.516)
    box(entrance,iron,-1.168-.298*i,.335-.135*i,.75,.27,.055,1.51)
  }
  for(const z of [.128,1.397])beam(entrance,iron,-1,.37,-1.873,-.018,z,.113,.105)
  const rails=group(entrance)
  for(let i=0;i<4;i++){
    const y=.747+i*.212
    box(rails,iron,.0,y,1.506,1.96,.14,.069)
    box(rails,iron,.967,y,.721,.069,.14,1.38)
    beam(rails,iron,-.944,y,-1.926,y-.423,1.505,.124,.068)
  }
  box(rails,iron,-1.913,.565,1.504,.088,1.068,.088)
  box(rails,iron,.949,.986,.088,.085,.936,.085)
  const railing=batch(rails)
  entrance.remove(rails)

  const ribs=group(root)
  for(const s of [-1,1]){
    const xWall=group(ribs,0,0,s*3,s===1?0:Math.PI)
    for(let i=-22;i<=22;i++)box(xWall,sideEdge,.20*i-.016,(plinth+eave)/2,.011,.016,eave-plinth,.029)
    const gable=group(ribs,s*4.5,0,0,s*Math.PI/2)
    for(let i=-3;i<=3;i++){
      const x=i*.2-.4*s-.012, h=skinHeight(x)-plinth
      box(gable,sideEdge,x,h/2+plinth,.059,.015,h,.031)
    }
  }
  const stripes=batch(inserts)
  root.remove(inserts)
  const fluting=batch(ribs)
  root.remove(ribs)
  const [guard1,seams1,guard2,seams2]=main.children
  main.add(batch(),fluting,railing,stripes,canopyFluting)
  function setFinish(m,v,factor=1,texture=v[0]){
    const map=texture?textures.map(texture):null
    if(!!map!==!!m.map)m.needsUpdate=true
    m.map=map
    m.color.set(colorHex(v)).multiplyScalar(factor)
  }
  function update(state){
    const s=effective(state)
    setFinish(front,s.front,1.21)
    setFinish(side,s.side,1.13)
    setFinish(sideEdge,s.side,.91,null)
    setFinish(roof,s.roof,1.14,s.roof[0]==='seam'?null:s.roof[0])
    setFinish(roofSeam,s.roof,1.04,null)
    setFinish(edge,s.roof,.81,null)
    setFinish(endCap,s.front,1.02,s.front[0]==='plank'?'grain':null)
    setFinish(soffit,s.soffits,1.125)
    setFinish(under,s.soffits,1.04,s.soffits[0]==='plank'?'grain':s.soffits[0])
    setFinish(porch,s.porch,1.05,'grain')
    setFinish(base,s.base,.825)
    setFinish(windowFrame,s.windows,.99,s.windows[1]>5?'grain':null)
    trim.color.set(s.trim?colorHex(s.windows):dark)
    guard1.visible=guard2.visible=s.guard
    seams1.visible=seams2.visible=s.roof[0]==='seam'
    canopyFluting.visible=['metal','seam'].includes(s.roof[0])
    railing.visible=s.rail
    fluting.visible=s.side[0]==='metal'
    stripes.visible=!s.uniform && (s.side[0]!==s.front[0] || s.side[1]!==s.front[1])
  }
  return {model:main,update,glass,roof,lamps:[[-.59,2.31,3.54],[.95,2.31,3.54],[.16,2.79,4.24]]}
}
