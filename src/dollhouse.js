import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {geometryKit} from './build.js'
import {walls,eachCell} from './partitions.js'
import {kinds} from './floor-data.js'
import {line} from './plan-art.js'

// A dedicated orthographic cutaway. Only redraw when the orbit or plan changes.
export function interior(container){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,180)
  const el=renderer.domElement
  renderer.setPixelRatio(Math.min(2,window.devicePixelRatio))
  el.setAttribute('aria-label','Объёмный план этажа. Потяните, чтобы повернуть.')
  container.append(el)
  const orbit=new OrbitControls(camera,el)
  camera.position.set(13,25,20)
  orbit.maxPolarAngle=1.34
  orbit.minPolarAngle=.08
  orbit.enablePan=false
  orbit.minZoom=.65
  orbit.maxZoom=4.5
  orbit.update()
  const sun=new T.DirectionalLight('#fff8e6',2.03)
  sun.position.set(6,13,7)
  sun.castShadow=true
  sun.shadow.mapSize.set(1536,1536)
  Object.assign(sun.shadow.camera,{top:16,bottom:-16,left:-16,right:16,near:.1,far:48})
  sun.shadow.normalBias=.011
  sun.shadow.bias=-.00015
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  scene.add(sun,new T.HemisphereLight('#fcffff','#cee1ea',1.73))
  let model,size=10
  function draw(){
    const w=container.clientWidth,h=container.clientHeight
    if(!w||!h||!model)return
    const y=size*1.07*Math.max(1,h/w)/2
    Object.assign(camera,{left:-y*w/h,right:y*w/h,top:y,bottom:-y})
    camera.updateProjectionMatrix()
    if(el.clientWidth!==w||el.clientHeight!==h)renderer.setSize(w,h)
    renderer.render(scene,camera)
  }
  const resize=new ResizeObserver(draw)
  resize.observe(container)
  orbit.addEventListener('change',draw)
  function clear(){
    if(!model)return
    scene.remove(model)
    model.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})
    model=null
  }
  function show(g,selected){
    clear()
    const {root,box,batch}=geometryKit()
    const width=g.x.at(-1),depth=g.y.at(-1)
    size=Math.hypot(width,depth)/100+1.55
    eachCell(g,(id,x,y,x1,y1)=>{
      const w=(x1-x)/100,d=(y1-y)/100,cx=(x+x1-width)/200,cz=(y+y1-depth)/200
      box(root,'#445954',cx,-.137,cz,w,.23,d)
      box(root,selected===id?'#98ddb9':kinds[g.labels[id]][1],cx,-.02,cz,w,.04,d)
    })
    for(const wall of walls(g)){
      const [x,y,x1,y1]=line(wall),widthX=(x1-x)/100,depthZ=(y1-y)/100
      const thickness=wall.outer ? .165 : .105,h=wall.outer?1.19:1.04
      const cx=(x+x1-width)/200,cz=(y+y1-depth)/200
      box(root,'#f8f6ec',cx,h/2,cz,widthX+thickness,h,depthZ+thickness)
      box(root,wall.outer?'#233e38':'#53746b',cx,h,cz,widthX+thickness+.004,.043,depthZ+thickness+.004)
    }
    model=batch()
    scene.add(model)
    draw()
  }
  return {show,clear,zoom(factor){
    camera.zoom=factor?T.MathUtils.clamp(camera.zoom*factor,.65,4.5):1
    draw()
  }}
}
