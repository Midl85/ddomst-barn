// Build a 6×6 sprite from the actual model. The guide needs no second WebGL context.
import * as T from 'three'
import {createHouse} from '../src/house.js'
import {garden} from '../src/garden.js'
import {makeTextures} from '../src/textures.js'
import {defaults} from '../src/catalog.js'

export async function renderGuide(){
  const w=560,h=400,r=29,pitch=.17,y=2.92
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(360/Math.PI*Math.atan(5.1/r),w/h,.1,100)
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true})
  renderer.setSize(w,h,false)
  Object.assign(renderer.shadowMap,{enabled:true,type:T.PCFSoftShadowMap,autoUpdate:false,needsUpdate:true})
  const house=createHouse(await makeTextures()),plants=garden('barn')
  house.update(defaults)
  plants.winter(false)
  const hemi=new T.HemisphereLight('#f5f8ff','#e1d8cc',1.81)
  const sun=new T.DirectionalLight('#fff0d9',2.62)
  sun.position.set(-7,10,4)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:.5,far:29})
  sun.shadow.mapSize.set(1024,1024)
  sun.shadow.normalBias=.018
  sun.shadow.bias=-.00014
  const bounce=new T.DirectionalLight('#e7efff',.68)
  bounce.position.set(6,5,-4)
  scene.add(hemi,sun,bounce,house.model,plants)
  const sheet=document.createElement('canvas'),ctx=sheet.getContext('2d')
  sheet.width=w*6
  sheet.height=h*6
  for(let i=0;i<36;i++){
    // Finish the drag facing the gable so changes to the cladding are easy to see.
    const angle=-.72-Math.min(i,32)*1.06/32
    if(i>32)house.update({...defaults,front:['siding',[0,12,14][i-33]]})
    camera.position.set(r*Math.cos(pitch)*Math.sin(angle),y+r*Math.sin(pitch),r*Math.cos(pitch)*Math.cos(angle))
    camera.lookAt(0,y,0)
    renderer.render(scene,camera)
    ctx.drawImage(renderer.domElement,i%6*w,Math.floor(i/6)*h)
  }
  renderer.dispose()
  return sheet.toDataURL('image/webp',.88).split(',')[1]
}
