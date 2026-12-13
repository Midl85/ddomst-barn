import * as T from 'three'
import {createCatalogHouse} from './homes.js'
import {createHouse} from './house.js'
import {createTimba} from './timba.js'
import {yardScale} from './plot.js'
import {createSvoi} from './svoi.js'
import {garden} from './garden.js'
import {yardScene} from './yard.js'
import {roofSnow} from './objects.js'
import {paintLandscape} from './landscape.js'

const builders={barn:createHouse,svoi:createSvoi,timbaxl:createTimba}

export function buildModel(textures,project){
  return (builders[project.id]||createCatalogHouse)(textures,project)
}

export function createViewer(container,textures,onAuto,initialProject,onYard){
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
  renderer.shadowMap.needsUpdate=true
  const el=renderer.domElement
  el.tabIndex=0
  el.setAttribute('aria-label','3D-модель дома. Используйте стрелки для вращения, плюс и минус для масштаба.')
  container.append(el)
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(26,1,.1,190)
  // Use one WebGL context. Only construct a design when it is first opened.
  const models=new Map()
  let project,house
  const hemi=new T.HemisphereLight('#f5f8ff','#e1d8cc',1.81)
  const sun=new T.DirectionalLight('#fff0d9',2.62)
  sun.position.set(-7,10,4)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:.5,far:29})
  sun.shadow.mapSize.set(2048,2048)
  sun.shadow.normalBias=.018
  sun.shadow.bias=-.00014
  const bounce=new T.DirectionalLight('#e7efff',.68)
  bounce.position.set(6,5,-4)
  scene.add(hemi,sun,bounce)
  const lamps=new T.Group()
  scene.add(lamps)
  let plot,wide=false
  const yard=yardScene(scene,camera,el,stop,schedule,onYard)
  const start={zoom:1,offset:0}
  function startingView(){
    Object.assign(start,wide?{angle:-.56,pitch:.565}:{angle:project.camera.angle,pitch:project.camera.pitch})
    Object.assign(cameraState,start)
  }
  function landscape(data,active,index){
    const next=active||data.items.length>0
    plot=data
    if(next!==wide){
      wide=next
      stop()
      startingView()
    }
    const scale=yardScale(project.id),s=(wide?14:8)*scale
    Object.assign(sun.shadow.camera,{left:-s,right:s,top:s+1,bottom:-s,far:(wide?39:29)*scale})
    sun.shadow.camera.updateProjectionMatrix()
    sun.position.set(-7,10,4).multiplyScalar((wide?1.46:1)*scale)
    yard.update(project,plot,active,evening,index)
    house.snow.visible=data.winter
    house.garden.winter(data.winter)
    renderer.shadowMap.needsUpdate=true
    schedule()
  }
  let evening=false
  function light(value){
    evening=value
    hemi.color.set(value?'#a0b7df':'#f5f8ff')
    hemi.groundColor.set(value?'#8b7b76':'#e1d8cc')
    hemi.intensity=value ? .93 : 1.81
    sun.color.set(value?'#ffbe8e':'#fff0d9')
    sun.intensity=value ? .82 : 2.62
    bounce.color.set(value?'#acc6ff':'#e7efff')
    bounce.intensity=value?1.18:.68
    house.glass.uniforms.dusk.value=value?1:0
    lamps.visible=value
    schedule()
  }
  const cameraState={}
  let quality=1,slowFrames=0,lastDraw=0
  let auto=false,frame=0,last=0,spinning=0,w=0,h=0,anim=null
  const clamp=T.MathUtils.clamp
  function draw(){
    const {angle,pitch,zoom,offset}=cameraState
    const aspect=w/h
    const framing=project.camera
    const aimY=offset+(wide?Math.max(.25,framing.target-5.22*pitch):framing.target)
    const compact=h<550
    const clearance=compact
      ? (window.innerHeight<=550&&w>h?108:146)
      : Math.min(266,h*.338)
    // Looking down brings the garden and the far eaves into the frame.
    const tilt=Math.max(0,Math.sin(pitch)-Math.sin(framing.pitch))
    const scale=yardScale(project.id)
    const extent=framing.extent+(13.5*scale-framing.extent)*tilt*1.25
    const width=framing.width||(compact||aspect<1?13.4:15.45)
    const height=wide
      ? scale*Math.max(26.65/aspect,Math.max(12,5.25+21*Math.sin(pitch))*h/Math.max(130,h-clearance))
      : Math.max(framing.minHeight,width/aspect,extent*h/Math.max(145,h-clearance))
    const radius=(wide?46:29)*scale
    camera.position.set(radius*Math.sin(angle)*Math.cos(pitch),aimY+radius*Math.sin(pitch),radius*Math.cos(angle)*Math.cos(pitch))
    camera.lookAt(0,aimY,0)
    camera.aspect=aspect
    camera.fov=360/Math.PI*Math.atan(height/(2*zoom*radius))
    camera.updateProjectionMatrix()
    renderer.render(scene,camera)
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(run)}
  function run(now){
    const elapsed=now-last
    if(elapsed>64&&elapsed<1500&&lastDraw)slowFrames=Math.min(3,slowFrames+1)
    const dt=Math.min(.16,elapsed/1000)
    frame=0
    last=now
    if(auto)cameraState.angle+=dt*.32
    if(spinning){
      cameraState.angle+=spinning*dt
      spinning*=Math.pow(.014,dt)
      if(Math.abs(spinning)<.018)spinning=0
    }
    if(anim){
      const t=clamp((now-anim.t)/anim.d,0,1)
      for(const key in anim.to)cameraState[key]=T.MathUtils.lerp(anim.from[key],anim.to[key],1-(1-t)**3)
      if(t>=1)anim=null
    }
    const moving=!!(auto||spinning||anim||pointers.size)
    const scale=slowFrames>=2&&moving?Math.min(.85,510/Math.max(w,h)):quality
    if(scale!==renderer.getPixelRatio())renderer.setPixelRatio(scale)
    draw()
    lastDraw=moving
    if(auto||spinning||anim)schedule()
  }
  function stop(){
    anim=null
    spinning=0
    if(auto)onAuto(false)
    auto=false
    schedule()
  }
  function fit(){
    if(!container.clientWidth||!container.clientHeight)return
    w=container.clientWidth
    h=container.clientHeight
    quality=Math.min(2,Math.max(1.35,window.devicePixelRatio),Math.sqrt(2350000/(w*h)))
    renderer.setPixelRatio(quality)
    renderer.setSize(w,h)
    schedule()
  }
  new ResizeObserver(fit).observe(container)
  fit()
  function rotate(){
    const enabled=!auto
    stop()
    auto=enabled
    onAuto(enabled)
    schedule()
  }
  function tween(to,d=280){
    stop()
    anim={to,from:{...cameraState},d,t:performance.now()}
    schedule()
  }
  function reset(){
    cameraState.angle=start.angle+Math.atan2(Math.sin(cameraState.angle-start.angle),Math.cos(cameraState.angle-start.angle))
    tween(start,480)
  }
  function zoom(factor,instant=false){
    const target=clamp((anim?.to.zoom||cameraState.zoom)*factor,.68,2.52)
    if(instant){
      stop()
      cameraState.zoom=target
      if(target<=1)cameraState.offset=0
      schedule()
    }else tween({zoom:target,offset:target<=1?0:cameraState.offset})
  }
  const pointers=new Map()
  let prev=0,v=0
  const gap=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
  el.addEventListener('pointerdown',e=>{
    if(e.button!==0&&e.button!==2)return
    stop()
    pointers.set(e.pointerId,e)
    prev=e.timeStamp
    v=0
    el.setPointerCapture(e.pointerId)
    el.classList.add('drag')
  })
  el.addEventListener('pointermove',e=>{
    const point=pointers.get(e.pointerId)
    if(!point)return
    const dist=pointers.size===2?gap():0
    pointers.set(e.pointerId,e)
    const dy=e.y-point.y
    if(dist>1){
      zoom(gap()/dist,true)
      cameraState.offset=clamp(cameraState.offset+dy*.004,-2.1,2.15)
    }else if(e.buttons===2||e.shiftKey){
      cameraState.offset=clamp(cameraState.offset+dy*.012,-2.12,2.18)
    }else{
      const ax=(point.x-e.x)*5.7/w
      cameraState.angle+=ax
      cameraState.pitch=clamp(cameraState.pitch+dy*2.35/h,-.079,1.26)
      v=clamp(ax*1000/Math.max(12,e.timeStamp-prev),-2.85,2.85)
    }
    prev=e.timeStamp
    schedule()
  })
  function end(e){
    if(!pointers.has(e.pointerId))return
    pointers.delete(e.pointerId)
    if(pointers.size===0){
      el.classList.remove('drag')
      if(e.type==='pointerup'&&e.timeStamp-prev<65)spinning=v*.67
      schedule()
    }
    v=0
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(name,end)
  el.addEventListener('contextmenu',e=>e.preventDefault())
  el.addEventListener('wheel',e=>{
    e.preventDefault()
    zoom(Math.exp(-clamp(e.deltaY,-160,160)*.00124),true)
  },{passive:false})
  el.addEventListener('keydown',e=>{
    const actions={
      ArrowLeft:()=>tween({angle:cameraState.angle+.42}),
      ArrowRight:()=>tween({angle:cameraState.angle-.42}),
      ArrowUp:()=>tween({pitch:clamp(cameraState.pitch+.14,-.079,1.26)}),
      ArrowDown:()=>tween({pitch:clamp(cameraState.pitch-.14,-.079,1.26)}),
      '+':()=>zoom(1.2),'=':()=>zoom(1.2),'-':()=>zoom(1/1.2),Home:reset
    }
    if(actions[e.key]){e.preventDefault();actions[e.key]()}
  })
  function update(settings){
    house.update(settings)
    renderer.shadowMap.needsUpdate=true
    schedule()
  }
  // Keep the most recent pair for comparisons, with a bounded GPU footprint
  // even when visitors open the whole catalogue. Shared finish maps stay live.
  function release(design){
    const materials=new Set(),geometries=new Set(),maps=new Set()
    design.model.traverse(o=>{
      if(!o.isMesh)return
      geometries.add(o.geometry)
      materials.add(o.material)
      if(o.material.map&&(o.geometry.type==='PlaneGeometry'||o.material.userData.snow))maps.add(o.material.map)
    })
    for(const entry of [...materials,...geometries,...maps])entry.dispose()
    models.delete(design.id)
  }
  function choose(next){
    if(project===next)return
    stop()
    if(!models.has(next.id)){
      if(models.size>=2)release(models.values().next().value)
      const design=buildModel(textures,next)
      design.id=next.id
      design.snow=roofSnow(design)
      design.garden=garden(next.id,next.design)
      design.model.add(design.garden)
      models.set(next.id,design)
    }
    if(house)scene.remove(house.model)
    project=next
    house=models.get(project.id)
    models.delete(project.id)
    models.set(project.id,house)
    scene.add(house.model)
    lamps.clear()
    for(const position of house.lamps){
      const lamp=new T.PointLight('#ffbb65',2.55,3.2,1.7)
      lamp.position.set(...position)
      lamps.add(lamp)
    }
    light(evening)
    startingView()
    el.setAttribute('aria-label','3D-модель дома «'+project.name+'». Стрелки вращают дом, плюс и минус меняют масштаб.')
    renderer.shadowMap.needsUpdate=true
  }
  function angle(name){
    const entry=project.camera.entry||0
    const target=entry+{entry:0,rear:Math.PI,left:-Math.PI/2,right:Math.PI/2,above:0}[name]
    const axis=cameraState.angle
    const turn=Math.atan2(Math.sin(target-axis),Math.cos(target-axis))
    const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?1:520
    tween({angle:axis+turn,pitch:name==='above'?1.26:.085,offset:0,zoom:name==='above'?1.25:1},duration)
  }
  function capture(){
    const original={w,h,position:{...cameraState},ratio:renderer.getPixelRatio()}
    w=1600
    h=1050
    renderer.setPixelRatio(1)
    renderer.setSize(w,h,false)
    const mark=yard.marker.visible
    yard.marker.visible=false
    cameraState.zoom=1.008
    cameraState.offset=0
    draw()
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h
    const ctx=canvas.getContext('2d')
    paintLandscape(canvas,w,evening,plot)
    ctx.drawImage(el,0,0)
    const data=canvas.toDataURL('image/jpeg',.94)
    yard.marker.visible=mark
    w=original.w
    h=original.h
    Object.assign(cameraState,original.position)
    renderer.setPixelRatio(original.ratio)
    renderer.setSize(w,h,false)
    draw()
    return data
  }
  choose(initialProject)
  return {choose,update,reset,zoom,rotate,stop,capture,fit,angle,light,landscape}
}
