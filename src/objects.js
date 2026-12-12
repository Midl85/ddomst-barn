import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {geometryKit} from './build.js'
import {randomGenerator,canvas} from './textures.js'

const iron='#283236',honey='#ac6031',slat='#d99554',snow='#e5f1fb'

function radialTexture(rgb){
  const c=canvas(128),ctx=c.getContext('2d')
  const g=ctx.createRadialGradient(64,64,1,64,64,63)
  for(const [x,a] of [[0,1],[.35,.67],[1,0]])g.addColorStop(x,'rgba('+rgb+','+a+')')
  ctx.fillStyle=g
  ctx.fillRect(0,0,128,128)
  return new T.CanvasTexture(c)
}

export function makeProp(type,winter,night){
  const {root,add,box,pole,batch}=geometryKit()
  const rnd=randomGenerator(250+type)
  const {sin,cos,PI}=Math
  const ball=new T.IcosahedronGeometry(1,0)
  function tuft(x,y,z,rx,ry,rz,color){
    const clump=add(root,ball,color,x,y,z)
    clump.scale.set(rx,ry,rz)
    clump.rotation.y=rnd()*PI
    return clump
  }
  function round(x,y,z,top,bottom,h,m,n=12){
    return add(root,new T.CylinderGeometry(top,bottom,h,n),m,x,y,z)
  }
  if(type===0){
    round(0,2,0,.033,.125,4,'#604633')
    const leaves=['#214934','#296148','#3a7655','#427f54','#236953']
    for(let i=0;i<17;i++){
      const t=i/17,r=.93*(1-t)+.115,y=.68+t*3.47
      round(0,y+.04,0,r*.17,r*.61,.74,leaves[i%3],9)
      for(let j=0;j<12;j++){
        const a=i*2.39+j*PI/6
        const reach=r*(.74+rnd()*.29)
        for(let l=0;l<3;l++){
          const d=reach*(.32+l*.21)
          const b=tuft(sin(a)*d,y-d*.37+rnd()*.09,cos(a)*d,
            .095+r*.15,.1+r*.1,r*.29,leaves[(i+j+l)%5])
          b.rotation.set(.46,a,0,'YXZ')
          if(winter && l>0){
            const cap=tuft(b.position.x,b.position.y+.116,b.position.z,.093+r*.149,.11+r*.051,r*.265,snow)
            cap.rotation.copy(b.rotation)
          }
        }
      }
    }
    round(0,3.98,0,0,.19,.56,winter?snow:leaves[2])
  }else if(type===1){
    const bark='#765337'
    pole(root,bark,0,0,0,.07,1.58,-.07,.118)
    const leaves=['#658d3b','#7b9f42','#8ba54b','#547d38','#9db255']
    for(let j=0;j<14;j++){
      const a=j*2.4,r=.52+.21*rnd()
      const x=r*sin(a),z=r*cos(a),y=1.53+rnd()*.73+j*.06
      pole(root,bark,.05,1,-.05,x,y,z,.054)
      for(let k=0;k<8;k++){
        const px=x+rnd()*.8-.4,pz=z+rnd()*.8-.4,py=y+.18+rnd()*.5
        pole(root,bark,x,y,z,px,py,pz,.022)
        const radius=winter?.145:.375
        tuft(px,py,pz,radius,radius*.92,radius,winter?snow:leaves[k%5])
        if(!winter&&k<4)tuft(px+.23*sin(a),py-.17,pz+.23*cos(a),.067,.074,.067,'#db4024')
      }
    }
  }else if(type===2){
    for(let i=0;i<3;i++)round(0,.068+i*.088,0,.708,.708,.079,i===1?honey:slat,24)
    round(0,.269,0,.67,.67,.026,winter?snow:'#554339',24)
    for(let i=0;i<70;i++){
      const a=i*2.39,d=.62*Math.sqrt((i+.5)/70),x=sin(a)*d,z=cos(a)*d
      const y=.43+.19*rnd()-.12*d
      tuft(x,y-.112,z,.16,.135,.14,winter?'#365d53':i%2?'#659145':'#3e703d')
      if(winter)tuft(x,y-.02,z,.165,.099,.149,snow)
      else{
        const color=['#f5d378','#fef6e3','#e58b93','#ae80cd'][i%4]
        for(let j=0;j<5;j++)tuft(x+.052*sin(j*1.257),y,z+.052*cos(j*1.257),.042,.042,.042,color)
        tuft(x,y+.031,z,.031,.034,.031,'#eca737')
      }
    }
  }else if(type===3){
    for(const x of [-.743,.743]){
      for(const z of [-.22,.22])box(root,iron,x,.208,z,.077,.416,.077)
      box(root,iron,x,.395,0,.089,.092,.598)
      box(root,iron,x,.665,-.24,.076,.731,.075)
      box(root,iron,x,.65,0,.059,.054,.507)
      box(root,iron,x,.554,.207,.055,.21,.052)
    }
    for(let i=0;i<4;i++){
      box(root,i%2?slat:honey,0,.461,i*.146-.217,1.818,.063,.133)
      if(i<3)box(root,i%2?slat:honey,0,.637+.161*i,-.192,1.818,.135,.066)
    }
    if(winter){
      box(root,snow,0,.516,0,1.818,.055,.575)
      box(root,snow,0,1.048,-.192,1.819,.04,.085)
    }
  }else if(type===4){
    round(0,.162,0,.086,.173,.319,iron)
    round(0,1.15,0,.043,.071,1.961,iron)
    for(const h of [.28,.38,1.91])round(0,h,0,.09,.09,.062,'#ab8657')
    round(0,2.025,0,.208,.076,.15,iron,8)
    round(0,2.287,0,.174,.144,.395,new T.MeshBasicMaterial({color:night?'#ffe9a8':'#f6edd6'}),8)
    for(const i of [-1,1])for(const j of [-1,1])pole(root,iron,i*.11,2.055,j*.11,i*.124,2.485,j*.124,.012)
    round(0,2.534,0,.049,.289,.155,iron,8)
    if(winter)round(0,2.567,0,.043,.273,.148,snow,8)
    round(0,2.64,0,.015,.045,.147,iron)
  }else{
    for(const sign of [-1,1]){
      const x=sign*1.047
      for(const z of [-.73,.73]){
        pole(root,honey,x,0,z,x,2.222,0,.075)
        pole(root,iron,x,0,z,x,.214,z*.902,.083)
        pole(root,iron,sign*.721,2.145,0,sign*.721,.524,z*.326,.016)
      }
      box(root,slat,x,.864,0,.098,.094,.934)
      box(root,iron,sign*.712,.48,0,.072,.077,.63)
      box(root,iron,sign*.712,.725,-.216,.061,.49,.063)
    }
    box(root,honey,0,2.193,0,2.496,.147,.152)
    for(let i=0;i<4;i++){
      box(root,slat,0,.534,i*.148-.221,1.552,.049,.133)
      box(root,honey,0,.625+.112*i,-.175,1.55,.098,.055)
    }
    if(winter){
      box(root,snow,0,2.299,0,2.499,.066,.165)
      box(root,snow,0,.585,0,1.545,.058,.596)
    }
  }
  const model=batch()
  if(type===4&&night){
    const mat=new T.SpriteMaterial({map:radialTexture('255,182,74'),transparent:true,opacity:.65,depthWrite:false,blending:T.AdditiveBlending})
    const glow=new T.Sprite(mat)
    glow.position.y=2.28
    glow.scale.set(1.58,1.58,1)
    model.add(glow)
    const pool=new T.Mesh(new T.PlaneGeometry(4.4,4.4),new T.MeshBasicMaterial({map:mat.map,transparent:true,opacity:.6,depthWrite:false,blending:T.AdditiveBlending}))
    pool.position.y=.018
    pool.rotation.x=-PI/2
    model.add(pool)
  }
  return model
}

export function lawn(winter){
  const c=canvas(768),ctx=c.getContext('2d'),rand=randomGenerator(189)
  ctx.fillStyle=winter?'#dce7f1':'#83a75c'
  ctx.fillRect(0,0,768,768)
  for(let i=0;i<65;i++){
    const x=rand()*768,y=rand()*768
    const light=rand()>.42
    const fade=ctx.createRadialGradient(x,y,0,x,y,40+rand()*135)
    fade.addColorStop(0,winter?'#f8fcff35':light?'#e1e77c4a':'#2e663653')
    fade.addColorStop(1,winter?'#f8fcff00':light?'#e1e77c00':'#2e663600')
    ctx.fillStyle=fade
    ctx.fillRect(x-180,y-180,360,360)
  }
  for(let i=0;i<33000;i++){
    const x=rand()*768,y=rand()*768
    ctx.fillStyle=rand()<.52?'rgba(255,255,194,.19)':'rgba(24,56,28,.14)'
    ctx.globalAlpha=winter?.42:1
    ctx.fillRect(x,y,1+rand()*1.7,1+rand()*5)
  }
  const map=new T.CanvasTexture(c)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.repeat.set(3.8,3.8)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}
export function terrain(){
  const model=new T.Group()
  const maps=[lawn(false),lawn(true)]
  function layer(width,height,depth,y,color){
    const box=new T.Mesh(new RoundedBoxGeometry(width,height,depth,4,.125),new T.MeshStandardMaterial({color,roughness:.95}))
    box.position.y=y
    box.receiveShadow=true
    model.add(box)
    return box.material
  }
  const top=layer(18,.27,16,-.149,'#ffffff')
  const soil=layer(17.91,.307,15.91,-.367,'#917153')
  const blur=canvas(560,520),pen=blur.getContext('2d')
  pen.filter='blur(18px)'
  pen.fillStyle='#283638'
  pen.fillRect(61,62,440,397)
  const contact=new T.Mesh(new T.PlaneGeometry(22.4,20.8),new T.MeshBasicMaterial({map:new T.CanvasTexture(blur),transparent:true,opacity:.38,depthWrite:false}))
  contact.rotation.x=-Math.PI/2
  contact.position.y=-.543
  model.add(contact)
  return {model,set(winter){
    top.map=maps[Number(winter)]
    soil.color.set(winter?'#8a949f':'#907354')
  }}
}

// Keep the selected roof finish under a separate layer of snow.
export function roofSnow(design){
  const caps=[]
  const material=new T.MeshStandardMaterial({color:'#e4eff7',map:lawn(true),roughness:.98})
  material.userData.snow=true
  design.model.traverse(object=>{
    if(object.material!==design.roof)return
    const cap=new T.Mesh(object.geometry,material)
    cap.position.y=.057
    cap.receiveShadow=true
    caps.push({cap,parent:object.parent})
  })
  // Each cap follows the visibility of the roof it belongs to, including
  // optional additions. The meshes have already been batched in world space.
  for(const {parent,cap} of caps){
    parent.add(cap)
    cap.visible=false
  }
  return {set visible(value){for(const {cap} of caps)cap.visible=value}}
}
