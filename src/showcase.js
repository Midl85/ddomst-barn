import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {createHouse} from './house.js'
import {holidayDecor} from './holiday-house.js'
import {garden} from './garden.js'
import {makeProp,lawn,roofSnow} from './objects.js'
import {randomGenerator,canvas} from './textures.js'
import {defaults} from './catalog.js'

export const openingAngle=-.91
export const demoFinish={...defaults,roof:['seam',4],guard:false}
export const demoPlot=(winter=false)=>({bg:0,winter,items:[
  [0,-7,-5,0],[0,-7.5,-2,0],[0,-5,-5.5,0],[0,6,5.5,0],[0,7.5,3,0],
  [0,6.5,-4,0],[0,6.5,-1.5,0],[4,-6,2.5,0],[3,3,6,4],[4,.5,6,0],[2,-3,6,0],[2,-7,1.5,0]
].map(([type,x,z,turn])=>({type,x,z,turn}))})

// The landing is an architectural model on a trimmed base. The house itself
// uses the very same gables, openings, textures and shaders as the editor.
function spruces(winter,compact){
  const pos=[],rgb=[],rnd=randomGenerator(983)
  const greens=['#1b4435','#286447','#487942','#385e33','#609050'].map(c=>new T.Color(c))
  const snow=new T.Color('#edf6ff')
  function branch(x,y,z,theta,r,dip,w,tint,factor){
    const c=Math.cos(theta),s=Math.sin(theta)
    const a=[x,y,z],b=[x+c*r*.63-w*s,y-dip*.65,z+s*r*.63+w*c],
      d=[x+c*r*.63+w*s,y-dip*.65,z+s*r*.63-w*c],
      tip=[x+c*r,y-dip,z+s*r],mid=[x+c*r*.54,y-dip*.42+w*.75,z+s*r*.54]
    for(const [v,k] of [[a,.47],[b,.86],[mid,1],[mid,1],[b,.8],[tip,1.25],[mid,1],[tip,1.3],[d,.77],[a,.47],[mid,1],[d,.9]]){
      pos.push(...v)
      rgb.push(tint.r*k*factor,tint.g*k*factor,tint.b*k*factor)
    }
  }
  for(const [x,z,height,rad] of [[-6.53,-4.59,6.86,1.55],[-6.93,-2.61,4.52,1.09],[-4.82,-5.3,4.8,1.14],
    [5.82,-4.51,5.1,1.53],[6.62,-2.22,4.32,.99],[5.91,4.93,6.04,1.26],[6.89,3.54,4.03,1.14],[5,5.46,3.4,.91]]){
    const layers=Math.floor(height*(compact?3.7:5.7))
    for(let i=0;i<layers;i++){
      const t=i/layers,y=height*(.135+t*.865),radius=rad*(1.015-t)**.81
      const n=6+Math.floor((1-t)*5)
      for(let j=0;j<n;j++){
        const theta=i*2.39+j*6.28/n+rnd()*.23
        const reach=radius*(.54+rnd()*.5),drop=reach*(.15+rnd()*.25)
        const tint=greens[Math.floor(rnd()*5)]
        branch(x,y,z,theta,reach,drop,.23*reach,tint,.85)
        for(let l=0;l<(compact?5:7);l++){
          const p=.25+l*(compact?.12:.086)
          const color=winter&&rnd()>.14?snow:tint
          branch(x+Math.cos(theta)*p*reach,y+.038-p*drop,z+Math.sin(theta)*p*reach,
            theta+(l%2?1:-1)*(.46+rnd()*.79),reach*(1-p)*.67,drop*.5-.062,.113*reach+.015,color,.82+rnd()*.33)
        }
      }
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geo.computeVertexNormals()
  const trees=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
  trees.castShadow=trees.receiveShadow=true
  return trees
}
function setting(winter,night,compact){
  const group=new T.Group()
  function layer(width,depth,h,y,r,m){
    const mesh=new T.Mesh(new RoundedBoxGeometry(width,h,depth,4,r),new T.MeshStandardMaterial(m))
    mesh.position.y=y
    mesh.receiveShadow=true
    group.add(mesh)
    return mesh
  }
  const surface=lawn(winter)
  surface.repeat.set(3.2,2.8)
  layer(15.85,13.45,.29,-.16,.145,{map:surface})
  layer(15.78,13.38,.39,-.395,.16,{color:winter?'#a2b3c1':'#93795c'})
  layer(15.67,13.27,.13,-.593,.062,{color:winter?'#798e9e':'#715e48'})
  const shadows=canvas(1024,940),pen=shadows.getContext('2d')
  pen.translate(512,470)
  pen.scale(1024/23,940/21)
  function shadow(x,z,rx,rz,a){
    pen.save()
    pen.translate(x,z)
    pen.scale(rx,rz)
    const g=pen.createRadialGradient(0,0,0,0,0,1)
    g.addColorStop(0,'rgba(22,39,26,'+a+')')
    g.addColorStop(.63,'rgba(22,39,26,'+a*.48+')')
    g.addColorStop(1,'rgba(22,39,26,0)')
    pen.fillStyle=g
    pen.fillRect(-1,-1,2,2)
    pen.restore()
  }
  for(let i=0;i<5;i++){
    const slab=layer(.496,1.25,.079,.019,.027,{color:'#c6c3b4'})
    slab.position.set(-4.78-.56*i,.019,3.77)
    shadow(slab.position.x,3.77,.62,.9,.42)
  }
  group.add(spruces(winter,compact))
  if(winter)group.add(holidayDecor(compact))
  for(const [x,z] of [[-6.53,-4.59],[-6.93,-2.61],[-4.82,-5.3],[5.82,-4.51],[6.62,-2.22],[5.91,4.93],[6.89,3.54],[5,5.46]]){
    const trunk=new T.Mesh(new T.CylinderGeometry(.065,.13,2,8),new T.MeshStandardMaterial({color:'#664331'}))
    trunk.position.set(x,1,z)
    group.add(trunk)
    shadow(x,z,1.93,1.86,.87)
  }
  const props=new Map()
  for(const [type,x,z,angle,size] of [[3,2.52,5.63,Math.PI,1.25],[2,-2.48,5.68,0,1],[2,-6.73,.9,0,.98],[4,.54,5.75,0,.94],[4,-5.7,2.5,0,.82]]){
    if(winter&&type===2&&x>-4){shadow(x,z,1.65,1.1,.69);continue}
    if(!props.has(type))props.set(type,makeProp(type,winter,night))
    const node=props.get(type).clone()
    node.position.set(x,0,z)
    node.scale.setScalar(size)
    node.rotation.y=angle
    group.add(node)
    shadow(x,z,type===3?1.69:1,1,.65)
  }
  const ao=new T.Mesh(new T.PlaneGeometry(23,21),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadows),transparent:true,depthWrite:false}))
  ao.rotation.x=-Math.PI/2
  group.add(ao)
  return group
}

export function createShowcase(el,textures){
  const start=performance.now()
  const renderer=new T.WebGLRenderer({canvas:el,alpha:true,antialias:true})
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(20,1.5,.1,120)
  const house=createHouse(textures),plants=garden('barn')
  house.update(demoFinish)
  const snow=roofSnow(house)
  const sky=new T.HemisphereLight('#f0f9ff','#ebd9c5',1.68)
  const sun=new T.DirectionalLight('#fff0d6',2.92)
  sun.position.set(-12,18,8)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-12,right:12,bottom:-12,top:12,near:.5,far:48})
  // Keep the full-detail posters. Use fewer branches and a smaller shadow map
  // on slow renderers where building just the house takes over half a second.
  const compact=el.isConnected&&performance.now()-start>500
  sun.shadow.mapSize.setScalar(compact?1024:2048)
  sun.shadow.normalBias=.018
  sun.shadow.bias=-.00015
  const rim=new T.DirectionalLight('#ccedff',.7)
  rim.position.set(6,5,-4)
  const lights=new T.Group()
  for(const pos of house.lamps){
    const lamp=new T.PointLight('#ffbb60',3.3,3.4,1.7)
    lamp.position.set(...pos)
    lights.add(lamp)
  }
  scene.add(sky,sun,rim,house.model,plants,lights)
  let mode,plot
  function free(node){
    const resources=new Set()
    node.traverse(o=>{
      if(!o.isMesh&&!o.isSprite&&!o.isPoints)return
      resources.add(o.geometry)
      resources.add(o.material)
      if(o.material.map)resources.add(o.material.map)
    })
    for(const resource of resources)resource.dispose()
  }
  function draw(angle,theme,width){
    if(theme!==mode){
      if(plot){scene.remove(plot);free(plot)}
      mode=theme
      const night=mode==='night'||mode==='winter-night',winter=mode==='winter'||mode==='winter-night'
      plot=setting(winter,night,compact)
      scene.add(plot)
      snow.visible=winter
      plants.winter(winter)
      sun.color.set(night?'#ffcd96':'#fff0d6')
      sky.color.set(night?'#9ab5ef':'#f0f9ff')
      sky.groundColor.set(night?'#9998b8':'#ebd9c5')
      sun.intensity=night?.67:2.86
      sky.intensity=night?1.1:1.72
      rim.intensity=night?1.65:.8
      house.glass.uniforms.dusk.value=night?1:winter?.86:0
      lights.visible=night
      renderer.shadowMap.needsUpdate=true
    }
    if(compact)width=Math.min(width,620)
    const h=Math.round(width*2/3)
    if(el.width!==width||el.height!==h)renderer.setSize(width,h,false)
    const pitch=.345,r=45,y=1.31
    camera.position.set(r*Math.cos(pitch)*Math.sin(angle),y+r*Math.sin(pitch),r*Math.cos(pitch)*Math.cos(angle))
    camera.lookAt(0,y,0)
    camera.fov=360/Math.PI*Math.atan(7.42/r)
    camera.updateProjectionMatrix()
    renderer.render(scene,camera)
  }
  return {draw,dispose(){
    free(scene)
    sun.shadow.dispose()
    renderer.dispose()
  }}
}
