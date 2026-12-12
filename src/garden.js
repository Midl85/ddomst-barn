import * as T from 'three'
import {randomGenerator,canvas} from './textures.js'
import {geometryKit} from './build.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

export function garden(projectId,design){
  const {root,add,material,batch}=geometryKit()
  const frontSteps=projectId==='svoi'
  const scene=new T.Group()
  const rng=randomGenerator(25892)
  const {sin,cos,PI}=Math
  // Bake contact shading into a transparent floor. No visible edge to the studio.
  const floor=canvas(design?1024:1536),c=floor.getContext('2d')
  const size=design?Math.max(design.width,design.depth)+10:24
  const pixels=floor.width/size
  c.scale(pixels,pixels)
  c.translate(size/2,size/2)
  function shadow(x,z,w,d,blur,strength,rotation=0){
    c.save()
    c.filter='blur('+blur*pixels+'px)'
    c.translate(x,z)
    c.rotate(rotation)
    c.fillStyle='rgba(40,34,25,'+strength+')'
    c.fillRect(-w/2,-d/2,w,d)
    c.restore()
  }
  const timba=projectId==='timbaxl',stone=material('#bfbdb4',{roughness:.93})
  const paths=[]
  if(design){
    for(const [x,z,w,d] of design.footprints){
      shadow(x+.49,z-.25,w+.64,d+.63,.91,.26)
      shadow(x,z,w+.14,d+.16,.286,.53)
      shadow(x,z,w+.04,d+.04,.063,.63)
    }
    const slab=new RoundedBoxGeometry(1.22,.078,.426,2,.022)
    for(const deck of design.decks){
      if(deck.step===false)continue
      const angle=deck.face*PI/2,u=deck.step
      for(let j=0;j<3;j++){
        const v=deck.d/2+1.184+.49*j
        const x=deck.cx-design.cx+cos(angle)*u+sin(angle)*v
        const z=deck.cz-design.cz+cos(angle)*v-sin(angle)*u
        add(root,slab,stone,x,.018,z).rotation.y=angle
        shadow(x,z,1.26,.446,.057,.59,angle)
        paths.push([x,z])
      }
    }
  }else if(timba){
    shadow(1.05,-.46,10.96,11.86,1.3,.24,-.05)
    for(const [x,z,w,d] of [[0,0,8.94,10.18],[6.196,2.77,3.51,4.63]]){
      shadow(x+.34,z-.18,w+.37,d+.37,.62,.48)
      shadow(x,z,w,d,.112,.72)
    }
    const slab=new RoundedBoxGeometry(1.56,.078,.43,2,.028)
    for(const x of [-3.475,3.2]){
      shadow(x,5.52,2.1,1.12,.144,.45)
      for(let i=0;i<3;i++){
        const z=6.294+.493*i
        add(root,slab,stone,x,.018,z)
        shadow(x,z,1.57,.44,.049,.52)
      }
    }
  }else{
    shadow(1.59,-.76,10.96,7.86,1.37,.158,-.093)
    shadow(.63,-.43,9.6,6.59,.66,.205)
    shadow(.26,-.14,9.03,6.05,.34,.23)
    shadow(0,0,9.15,6.23,.39,.39)
    shadow(0,0,9,6.04,.082,.72)
    shadow(-.16,3.8,3.17,1.68,.37,.31)
    shadow(frontSteps?-.2:.12,3.78,frontSteps?2.54:2.1,1.56,.057,.69)
    if(frontSteps){
      shadow(.416,4.96,1.24,1.03,.12,.55)
      const slab=new RoundedBoxGeometry(1.29,.077,.46,2,.022)
      for(let i=0;i<3;i++){
        const z=5.61+.526*i
        add(root,slab,stone,.42,.018,z)
        shadow(.42,z,1.3,.47,.045,.58)
      }
    }else{
      const slab=new RoundedBoxGeometry(.49,.077,1.24,2,.022)
      for(let i=0;i<5;i++){
        const x=-1.978-.56*i
        add(root,slab,stone,x,.018,3.77)
        shadow(x,3.77,.494,1.27,.048,.58)
      }
    }
  }
  const planter=material('#383a36',{roughness:.69})
  const rockShades=['#88837b','#9c988e','#b9b6aa','#7e7b73','#cbc8bd']
  function rock(x,z,r){
    const obj=add(root,new T.DodecahedronGeometry(r,0),rockShades[Math.floor(rng()*5)],x,.017,z)
    obj.rotation.set(rng(),rng()*6,rng())
    obj.scale.set(1,.5+rng()*.52,.6+rng()*.45)
  }
  const pos=[],rgb=[]
  function triangle(a,b,d,color,k=1){
    pos.push(...a,...b,...d)
    for(const f of [.57, .81, 1.11])rgb.push(color.r*f*k,color.g*f*k,color.b*f*k)
  }
  function blade(x,y,z,angle,r,h,width,col,lean){
    const ax=cos(angle),az=sin(angle)
    const dx=width*az,dz=-width*ax
    const a=[x+dx*.6,y,z+dz*.6],b=[x-dx*.6,y,z-dz*.6]
    const tx=x+ax*r*.34,tz=z+az*r*.34
    const d=[tx+dx,y+h*.63,tz+dz],e=[tx-dx,y+h*.63,tz-dz]
    const f=[x+r*ax,y+h*lean,z+r*az]
    triangle(a,b,d,col,.57)
    triangle(b,e,d,col,.76)
    triangle(d,e,f,col,1.12)
  }
  const caps=[]
  const colors=['#465028','#727e3f','#8d9551','#a19854','#aba65c','#626b34'].map(x=>new T.Color(x))
  function grass(x,z,s,y=0,large=false){
    for(let i=0;i<(large?320:108);i++){
      const angle=rng()*2*PI,r=rng()
      const h=(.46+rng()*.55)*(1-r*.32)
      const col=colors[Math.floor(rng()*colors.length)]
      blade(x+s*r*cos(angle)*.132,y,z+s*r*sin(angle)*.132,angle,r*s*.71,s*h,(large?.014:.011)*s,col,1.12-r*r*.65)
      if(i<14){
        const stalk=rng()*.59
        blade(x,y,z,angle,s*stalk,s*(.92+rng()*.36),.003*s,col,1.02)
      }
    }
    if(!y)shadow(x,z,s*.66,s*.66,s*.19,.66)
  }
  const shrubs=['#303e19','#445221','#64712b','#81923a','#98a441','#65732a','#425f22'].map(x=>new T.Color(x))
  function bush(x,z,r,y=0){
    caps.push({x,y,z,r})
    const bg=add(root,new T.IcosahedronGeometry(r*.83,1),'#29351a',x,y+r*.49,z)
    bg.scale.y=.886
    for(let i=0;i<1350;i++){
      const a=rng()*2*PI,t=rng()*1.55-.55
      const cosT=Math.sqrt(1-t*t)
      const rad=r*(.82+.21*rng())
      const xx=x+rad*cosT*cos(a),zz=z+rad*cosT*sin(a),yy=y+r*.5+.9*rad*t
      const col=shrubs[Math.floor(rng()*7)].clone().multiplyScalar(.38+t*.76+rng()*.57)
      const dx=r*(rng()-.5)*.216,dz=r*(rng()-.5)*.217
      triangle([xx+dx,yy,zz+dz],[xx-dx,yy-r*.017,zz-dz],
        [xx+.125*r*cos(a), yy+r*(.085+rng()*.13), zz+.125*r*sin(a)],col)
    }
    if(!y)shadow(x,z,r*1.95,r*1.95,r*.45,.67)
  }
  function border(x,z,dir,scale=1){
    const a=cos(dir),b=sin(dir)
    const place=(u,v)=>[x+(a*u+b*v)*scale,z+(b*u-a*v)*scale]
    for(let i=0;i<34;i++){
      const [rx,rz]=place(rng()*2.2-1.08,rng()*.61-.28)
      rock(rx,rz,(.02+rng()*.077)*scale)
    }
    shadow(x,z,2.1*scale,.52*scale,.138,.31,dir)
    bush(...place(-.13,-.018),.416*scale)
    bush(...place(.406,-.063),.234*scale)
    grass(...place(-.694,-.07),.61*scale)
    grass(...place(.069,.317),.318*scale)
    grass(...place(.752,.005),.44*scale)
    grass(...place(-.438,.294),.246*scale)
    for(let i=0;i<9;i++)grass(...place(rng()*1.7-.85,rng()*.24+.175),(.095+rng()*.125)*scale)
  }
  if(design){
    const planted=[]
    // Test planting beds against all the projecting bays, stairs and decks.
    for(const [cx,cz,w,d] of design.footprints){
      for(const face of [0,1,3,2]){
        const a=face*PI/2
        for(const sign of [-1,1]){
          const u=sign*((face%2?d:w)/2-1.11),v=(face%2?w:d)/2+.53
          const x=cx+cos(a)*u+sin(a)*v,z=cz+cos(a)*v-sin(a)*u
          if(planted.length>=8||paths.some(([px,pz])=>Math.hypot(px-x,pz-z)<1.86))continue
          if(planted.some(([px,pz])=>Math.hypot(px-x,pz-z)<1.91))continue
          if(design.footprints.some(([px,pz,pw,pd])=>Math.abs(x-px)<pw/2+.39&&Math.abs(z-pz)<pd/2+.39))continue
          if(design.blocks.some(b=>b.walls[0].includes('g')&&Math.abs(z-(b.z-design.cz+b.d/2))<1.4&&x<b.x-design.cx-b.w/2+4.05))continue
          planted.push([x,z])
          border(x,z,PI-a,.84+rng()*.16)
        }
      }
    }
  }else if(timba){
    border(-1.379,5.539,PI,.976)
    border(.693,5.525,PI,1.068)
    border(5.632,5.586,PI,1.07)
    border(7.451,5.544,PI,.874)
    border(8.389,3.86,PI/2,.872)
    border(4.966,-2.36,PI/2,1.16)
    border(-4.926,4.16,-PI/2,.902)
    border(-2.885,-5.562,0,1.10)
    border(2.612,-5.58,0,.92)
  }else{
    border(-4.986,1.65,-PI/2,1.09)
    border(-4.906,-1.84,-PI/2,.83)
    bush(-4.912,-2.523,.254)
    for(let i=0;i<115;i++){
      const z=rng()*5.92-2.96,x=-4.485-rng()*.255
      rock(x,z,.026+rng()*.063)
      if(i%12===0)grass(x,z,rng()*.256+.051)
    }
    shadow(-4.54,0,.33,5.87,.096,.4)
    border(2.372,3.526,PI,.932)
    border(4.128,3.477,PI,.846)
    grass(3.469,3.432,.775)
    bush(4.228,3.536,.502)
    bush(3.722,3.837,.258)
    border(4.921,-.7,PI/2,.83)
    border(-2.586,-3.466,0,.98)
    border(3.03,-3.412,0,.72)
    if(frontSteps){
      border(-2.797,3.503,PI,1.01)
      bush(-1.9,3.876,.31)
      grass(-1.693,4.14,.43)
      grass(1.53,4.47,.53)
      bush(1.74,4.245,.32)
      bush(-1.27,4.854,.405)
      shadow(-.62,4.958,.4,.4,.075,.52)
    }
  }
  if(!design){
    const potX=timba?2.395:frontSteps?-.62:-.432
    const potZ=timba?4.636:frontSteps?4.958:3.532
    const potY=timba?3.665:frontSteps?0:.55
    add(root,new T.CylinderGeometry(.197,.136,.359,24),planter,potX,potY+.181,potZ)
    add(root,new T.CylinderGeometry(.207,.205,.046,24),planter,potX,potY+.35,potZ)
    grass(potX,potZ,.462,potY+.35,true)
  }
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geom.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geom.computeVertexNormals()
  const plant=new T.Mesh(geom,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}))
  plant.castShadow=plant.receiveShadow=true
  scene.add(plant,batch())
  const ao=new T.Mesh(new T.PlaneGeometry(size,size),new T.MeshBasicMaterial({map:new T.CanvasTexture(floor),transparent:true,depthWrite:false}))
  ao.rotation.x=-PI/2
  scene.add(ao)
  const snow=new T.Group()
  const capGeo=new T.IcosahedronGeometry(1,1)
  const white=material('#e9f4ff')
  for(const {x,y,z,r} of caps){
    const cap=add(snow,capGeo,white,x,y+r*.99,z)
    cap.scale.set(.98*r,r*.61,.979*r)
  }
  const cover=batch(snow)
  scene.add(cover)
  scene.winter=value=>{
    cover.visible=value
    plant.material.color.set(value?'#a1bcc5':'#ffffff')
    stone.color.set(value?'#abb5ba':'#bfbdb4')
  }
  return scene
}
