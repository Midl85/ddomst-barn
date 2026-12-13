import * as T from 'three'
import {makeTextures} from './textures.js'
import {buildModel} from './viewer.js'
import {roofSnow} from './objects.js'
import {angle,pitch,scale} from './game-art.js'

// One stationary camera, aligned with the lot. Render only when a finish or
// lighting changes. The SVG illustration remains usable without WebGL.
export function gameModel(board,project){
  const scene=new T.Scene()
  const canvas=board.querySelector('.sg-model')
  let renderer,house,current,night,disposed=false,request=0,loading=false
  const ambient=new T.HemisphereLight('#fff8eb','#dee3ff',2.1)
  const sun=new T.DirectionalLight('#fff6df',2.6)
  sun.position.set(-7,12,6)
  const camera=new T.OrthographicCamera(-500/scale,500/scale,398/scale,-362/scale,.1,110)
  camera.position.set(45*Math.cos(pitch)*Math.sin(angle),45*Math.sin(pitch),45*Math.cos(pitch)*Math.cos(angle))
  camera.lookAt(0,0,0)
  async function draw(){
    request=0
    if(loading||disposed)return
    try{
      if(!house){
        loading=true
        const textures=await makeTextures()
        if(disposed)return
        const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
        if(!context)return
        renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
        renderer.setSize(1000,760,false)
        house=buildModel(textures,project)
        house.snow=roofSnow(house)
        const box=new T.Box3().setFromObject(house.model),dim=box.getSize(new T.Vector3())
        const center=box.getCenter(new T.Vector3())
        const zoom=Math.min(11.9/dim.x,10.4/dim.z,7.6/dim.y,1.42)
        house.model.scale.setScalar(zoom)
        house.model.position.set(-center.x*zoom,0,-center.z*zoom)
        scene.add(house.model,ambient,sun)
        loading=false
      }
      ambient.color.set(night?'#b4cdfc':'#fff8eb')
      ambient.intensity=night?1.3:2.1
      sun.intensity=night?1:2.6
      house.glass.uniforms.dusk.value=Number(night)
      house.snow.visible=night
      house.update(current)
      renderer.render(scene,camera)
      board.classList.add('sg-rendered')
    }catch{
      board.classList.remove('sg-rendered')
    }
  }
  function dispose(){
    disposed=true
    cancelAnimationFrame(request)
    board.classList.remove('sg-rendered')
    const resources=new Set()
    scene.traverse(o=>{
      if(!o.isMesh)return
      resources.add(o.geometry)
      resources.add(o.material)
      if(o.material.map)resources.add(o.material.map)
    })
    for(const entry of resources)entry.dispose()
    renderer?.dispose()
  }
  return {dispose,update(settings,evening){
    if(night===evening&&JSON.stringify(current)===JSON.stringify(settings))return
    current=settings
    night=evening
    if(!request)request=requestAnimationFrame(draw)
  }}
}
