import * as T from 'three'
import {geometryKit,glassMaterial} from './build.js'
import {colorHex,effective} from './catalog.js'

// The long elevation with the entrance faces +Z. All dimensions in metres.
// The plan places the 2.50 x 1.50 porch 3.05 m from the left-hand corner.
const halfX=4.5, halfZ=3, plinth=.39, porchX=-.20
const eave=3.365, roofX=4.93, roofZ=3.48, canopyX=1.74, canopyZ=5.02
const pitch=Math.PI/6, cos=Math.cos(pitch), rise=Math.tan(pitch)
const ridge=eave+roofZ*rise, porchRidge=eave+canopyX*rise
const white='#fbfaf3', iron='#25262a', dark='#141517'

export function createSvoi(textures){
  const {root,group,material,add,box,beam,pole,panel,polygon,batch}=geometryKit()
  const surface=(roughness=.76)=>material(white,{roughness})
  const side=surface(),front=surface(),roof=surface(.68),edge=surface(.57)
  const soffit=material(white,{side:T.DoubleSide}),fascia=surface(),base=surface()
  const trim=surface(),frame=surface(.55),deck=surface(),wood=surface()
  const glass=glassMaterial(textures.panorama)
  const light=new T.MeshBasicMaterial({color:'#fff1bd'})
  const switches={guards:group(root),rails:group(root),seams:group(root)}
  const darkSteel=material('#33343a',{metalness:.18,roughness:.36})
  const chrome=material('#b9b7ac',{metalness:.32,roughness:.27})

  function windowAt(wall,x,y,w,h,split=true){
    const g=group(wall,x,y,0)
    const a=w/2,b=h/2
    panel(g,glass,-a,a,-b,b,.067,(u,v)=>[u/w+.5,v/h+.5])
    for(const s of [-1,1]){
      box(g,dark,0,s*(b-.054),.075,w,.026,.034)
      box(g,dark,s*(a-.054),0,.075,.026,h,.034)
      box(g,frame,0,s*(b-.018),.09,w,.079,.075)
      box(g,frame,s*(a-.018),0,.09,.079,h,.075)
      box(g,trim,s*(a+.061),-.036,.07,.092,h+.294,.14)
      box(g,trim,s*(a+.061),-.036,.144,.083,h+.294,.012)
    }
    if(split){
      box(g,iron,0,0,.074,.096,h-.08,.034)
      box(g,frame,0,0,.095,.075,h-.07,.072)
      box(g,frame,.021,0,.122,.016,h-.124,.033)
    }
    box(g,trim,0,-b-.052,.065,w+.144,.117,.13)
    box(g,trim,0,-b+.004,.115,w+.26,.035,.16)
    box(g,trim,0,b+.059,.077,w+.331,.105,.154)
    box(g,trim,0,b+.118,.083,w+.392,.031,.176)
    box(g,trim,0,b+.018,.081,w+.25,.03,.163)
  }
  function vent(g,x,y,w){
    box(g,'#787674',x,y,.037,w,w,.069)
    for(const d of [-1,1]){
      box(g,white,x+w*.446*d,y,.063,w*.11,w,.068)
      box(g,white,x,y+w*.446*d,.063,w,.11*w,.068)
    }
    for(let i=-2;i<=2;i++)box(g,'#efeee7',x,y+i*w*.151,.069,w*.779,w*.103,w*.11).rotation.x=-.527
  }
  function lantern(wall,x,y){
    const l=group(wall,x,y,0)
    box(l,iron,0,.13,.033,.098,.244,.065)
    pole(l,iron,0,.18,.04,0,.231,.164,.015)
    pole(l,iron,0,.231,.164,0,.161,.164,.016)
    const cap=add(l,new T.CylinderGeometry(.026,.171,.112,4),iron,0,.127,.164)
    cap.rotation.y=Math.PI/4
    box(l,light,0,-.042,.164,.151,.22,.151)
    for(const i of [-1,1])for(const j of [-1,1]){
      box(l,iron,i*.078,-.041,.164+j*.078,.018,.228,.018)
    }
    for(const iy of [-.149,.074])box(l,iron,0,iy,.164,.2,.031,.20)
    const foot=add(l,new T.CylinderGeometry(.141,.033,.066,4),iron,0,-.197,.164)
    foot.rotation.y=Math.PI/4
  }

  for(const s of [-1,1]){
    const end=group(root,s*halfX,0,0,s*Math.PI/2)
    const long=group(root,0,0,s*halfZ,s===1?0:Math.PI)
    panel(end,base,-2.962,2.962,0,plinth,-.038)
    panel(long,base,-4.462,4.462,0,plinth,-.038)
    box(end,iron,0,plinth-.009,-.008,6,.037,.119)
    box(long,iron,0,plinth-.009,-.008,9,.037,.119)
    const shoulder=ridge-halfZ*rise-.055
    polygon(end,front,[[-3,plinth],[3,plinth],[3,shoulder],[0,ridge-.055],[-3,shoulder]],0)
    panel(long,side,-halfX,halfX,plinth,shoulder,0)
    for(const sign of [-1,1]){
      const cornerHeight=shoulder-plinth-.055
      box(long,white,sign*4.462,plinth+cornerHeight/2,.006,.12,cornerHeight,.079)
      box(end,white,sign*2.961,plinth+cornerHeight/2,.006,.12,cornerHeight,.079)
      windowAt(end,sign*1.285,2.229,1.128,1.28)
      lantern(end,sign*2.408,2.503)
    }
    vent(end,0,4.635,.421)
    if(s===1){
      windowAt(long,-2.785,2.229,1.128,1.28)
      lantern(long,-.54,2.375)
    }else{
      windowAt(long,.548,2.567,.59,.614,false)
    }
  }

  // Draw a roof sheet and its lining in identical pitch coordinates.
  // Splitting the main pitch at the two valleys keeps the porch roof flush.
  function sheet(frame,points){
    polygon(frame,roof,points,0)
    polygon(frame,soffit,points,-.121,(u,v)=>[u/1.26,v/1.26])
  }
  function roofPlane(x,z,rotation){
    const plane=group(root,x,eave,z,rotation)
    plane.rotation.set(pitch-Math.PI/2,plane.rotation.y,0,"YXZ")
    return plane
  }
  function gutter(g,from,to){
    const middle=(from+to)/2, w=to-from
    box(g,fascia,middle,eave-.126,roofZ-.022,w,.219,.079)
    box(g,edge,middle,eave-.017,roofZ+.009,w,.048,.045)
    box(g,white,middle,eave-.112,roofZ+.067,w,.121,.113)
    pole(g,white,from,eave-.167,roofZ+.081,to,eave-.167,roofZ+.081,.053,12)
    box(g,white,middle,eave-.045,roofZ+.127,w,.028,.026)
    for(let x=from+.18;x<to;x+=.7)box(g,'#dcdad3',x,eave-.137,roofZ+.11,.026,.11,.053)
  }
  function drain(g,x){
    const pipe=(y,z,y2,z2)=>pole(g,white,x,y,z,x,y2,z2,.051,14)
    pipe(eave-.125,roofZ+.05,3.012,roofZ+.05)
    pipe(3.018,roofZ+.05,2.87,3.122)
    pipe(2.876,3.122,.523,3.122)
    pipe(.536,3.122,.39,3.297)
    for(const y of [.611,1.683,2.785]){
      pole(g,'#d6d5d2',x,y-.024,3.122,x,y+.024,3.122,.062,12)
      box(g,'#bbbcb6',x,y,3.039,.061,.043,.09)
    }
  }
  const span=roofZ/cos, cross=canopyX/cos
  for(const s of [-1,1]){
    const g=group(root,0,0,0,s===1?0:Math.PI)
    const plane=roofPlane(0,roofZ*s,g.rotation.y)
    const ranges=s===1?[[-roofX,porchX-canopyX],[porchX+canopyX,roofX]]:[[-roofX,roofX]]
    if(s===1){
      sheet(plane,[[-roofX,0],[porchX-canopyX,0],[porchX,cross],[porchX,span],[-roofX,span]])
      sheet(plane,[[porchX,cross],[porchX+canopyX,0],[roofX,0],[roofX,span],[porchX,span]])
    }else sheet(plane,[[-roofX,0],[roofX,0],[roofX,span],[-roofX,span]])
    for(const [a,b] of ranges){
      gutter(g,a,b)
      const guards=group(switches.guards,0,eave,s*roofZ,g.rotation.y)
      guards.rotation.set(pitch-Math.PI/2,guards.rotation.y,0,"YXZ")
      for(const z of [.068,.146])pole(guards,edge,a+.11,.568,z,b-.11,.568,z,.018)
      for(let x=a+.17;x<b-.096;x+=.698){
        box(guards,edge,x,.568,.08,.033,.081,.178)
        box(guards,edge,x,.568,.016,.063,.17,.041)
      }
    }
    const seams=group(switches.seams,0,eave,s*roofZ,g.rotation.y)
    seams.rotation.set(pitch-Math.PI/2,seams.rotation.y,0,"YXZ")
    for(let x=-roofX+.19;x<roofX;x+=.48){
      const offset=s===1?Math.max(0,canopyX-Math.abs(x-porchX))/cos:0
      box(seams,edge,x,(span+offset)/2,.022,.028,span-offset,.047)
    }
    for(const sign of [-1,1]){
      drain(g,4.315*sign)
      box(plane,fascia,sign*(roofX-.024),span/2,-.109,.064,span+.031,.176)
      box(plane,edge,sign*roofX,span/2,-.025,.072,span+.055,.088)
    }
    const canopy=roofPlane(porchX+s*canopyX,0,s*Math.PI/2)
    const start=roofZ-canopyX
    const points=[[roofZ,0],[canopyZ,0],[canopyZ,cross],[start,cross]]
    sheet(canopy,s<0?points:points.reverse().map(([u,v])=>[-u,v]))
    box(canopy,fascia,-s*(canopyZ-.021),cross/2,-.109,.068,cross+.052,.182)
    box(canopy,edge,-s*canopyZ,cross/2,-.023,.074,cross+.047,.083)
    box(canopy,fascia,-s*(roofZ+canopyZ)/2,.018,-.133,canopyZ-roofZ,.087,.188)
    box(canopy,edge,-s*(roofZ+canopyZ)/2,-.017,-.014,canopyZ-roofZ,.074,.061)
    pole(root,edge,porchX+s*canopyX,eave+.025,roofZ,porchX,porchRidge+.025,start,.045)
    const cseams=group(switches.seams,porchX+s*canopyX,eave,0,s*Math.PI/2)
    cseams.rotation.set(pitch-Math.PI/2,cseams.rotation.y,0,"YXZ")
    for(let z=canopyZ-.205;z>start;z-=.48){
      const offset=Math.max(0,roofZ-z)/cos
      box(cseams,edge,-s*z,(offset+cross)/2,.022,.028,cross-offset,.047)
    }
  }
  pole(root,edge,-roofX-.032,ridge,.0,roofX+.032,ridge,0,.082,12)
  pole(root,edge,porchX,porchRidge,roofZ-canopyX,porchX,porchRidge,canopyZ+.058,.065,12)

  // Entry, gable, deck and three steps aligned with the off-centre door.
  const entrance=group(root,porchX,0,3)
  const porch=group(entrance,0,0,1.5)
  const door=group(entrance,.559,.737,0)
  box(door,trim,0,1.077,.059,1.111,2.223,.118)
  box(door,dark,0,1.052,.101,1.026,2.116,.123)
  box(door,darkSteel,0,1.06,.153,.939,2.03,.072)
  for(const y of [.524,1.573]){
    box(door,iron,0,y,.19,.752,.825,.021)
    box(door,darkSteel,0,y,.204,.688,.744,.022)
  }
  box(door,chrome,-.385,.923,.222,.056,.209,.029)
  pole(door,chrome,-.382,.984,.221,-.382,.984,.301,.02)
  pole(door,chrome,-.382,.984,.301,-.224,.984,.301,.016)
  box(door,iron,0,.007,.098,1.107,.046,.314)

  polygon(porch,front,[[-1.512,3.107],[1.512,3.107],[1.512,3.375],[0,porchRidge-.101],[-1.512,3.375]],0)
  vent(porch,0,3.776,.294)
  box(entrance,soffit,0,3.185,.863,3.028,.105,1.914)
  for(const x of [-1.51,1.51]){
    box(entrance,fascia,x,3.223,.756,.081,.177,1.505)
  }
  box(porch,fascia,0,3.116,0,3.085,.137,.16)
  box(porch,white,0,3.04,0,2.499,.046,.127)
  panel(porch,base,-1.23,1.23,0,plinth,-.026)
  for(const s of [-1,1]){
    const end=group(entrance,1.228*s,0,0,s*Math.PI/2)
    panel(end,base,Math.min(0,-s*1.493),Math.max(0,-s*1.493),0,plinth,0)
    box(entrance,white,s*1.173,1.898,1.417,.139,2.348,.14)
    for(const y of [.764,2.995]){
      box(entrance,white,s*1.173,y,1.417,.177,.084,.173)
    }
  }
  box(entrance,iron,0,.401,.75,2.508,.046,1.527)
  for(let i=0;i<3;i++)box(entrance,wood,0,.465+i*.09,.75,2.508,.087,1.518)
  for(let i=0;i<11;i++)box(entrance,deck,0,.705,.07+i*.138,2.558,.062,.133)
  for(let i=0;i<3;i++){
    box(porch,deck,.593,.526-i*.18,.151+i*.294,1.199,.064,.315)
    box(porch,wood,.593,.438-i*.18,.255+i*.294,1.14,.129,.062)
  }
  for(const x of [.051,1.136]){
    const stringer=group(porch,x,0,0,-Math.PI/2)
    beam(stringer,wood,.0,.528,.865,.029,0,.152,.1)
  }

  const railing=group(switches.rails,porchX,0,3)
  for(const x of [-1.172,1.172])box(railing,white,x,1.183,.111,.106,.901,.104)
  box(railing,white,.014,1.18,1.439,.113,.92,.116)
  for(const x of [.014,1.172]){
    box(railing,white,x,.555,2.387,.113,1.11,.116)
    box(railing,white,x,1.12,2.387,.149,.046,.145)
  }
  for(let i=0;i<3;i++){
    const y=.965+i*.305
    box(railing,white,-.581,y,1.476,1.194,.126,.069)
    for(const x of [-1.172,1.172])box(railing,white,x,y,.762,.068,.126,1.304)
    for(const x of [.014,1.172]){
      const incline=group(railing,x,0,0,-Math.PI/2)
      beam(incline,white,1.456,y,2.396,y-.553,0,.121,.071)
    }
  }
  const model=new T.Group()
  const movable={}
  for(const [key,object] of Object.entries(switches)){
    movable[key]=batch(object)
    model.add(movable[key])
    root.remove(object)
  }
  model.add(batch())
  function finish(m,value,factor=1,texture=value[0]){
    const next=texture?textures.map(texture):null
    if(!!next!==!!m.map)m.needsUpdate=true
    m.map=next
    m.color.set(colorHex(value)).multiplyScalar(factor)
  }
  function update(settings){
    const s=effective(settings)
    finish(front,s.front,1.31)
    finish(side,s.side,1.21)
    finish(roof,s.roof,1.35,s.roof[0]==='seam'?null:s.roof[0])
    finish(edge,s.roof,.82,null)
    finish(soffit,s.soffits,1.175)
    finish(fascia,s.soffits,1.03,s.soffits[0]==='plank'?'grain':null)
    finish(frame,s.windows,1.05,s.windows[1]>5?'grain':null)
    trim.color.set(s.trim?colorHex(s.windows):white)
    finish(deck,s.porch,1.2,'grain')
    finish(wood,s.porch,1.04,'grain')
    finish(base,s.base,.972)
    movable.guards.visible=s.guard
    movable.rails.visible=s.rail
    movable.seams.visible=s.roof[0]==='seam'
  }
  return {model,update,glass,roof,lamps:[[-.54,2.36,3.55],...[-1,1].flatMap(s=>[-2.408,2.408].map(z=>[s*5.04,2.5,z]))]}
}
