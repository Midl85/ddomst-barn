import * as T from 'three'
import {makeProp,terrain} from './objects.js'
import {designs} from './designs.js'
import {fits,props,yardScale} from './plot.js'

export function yardScene(scene,camera,el,stop,draw,change){
  const models=new Map(),items=new T.Group()
  const marker=new T.Mesh(new T.RingGeometry(.89,1,64),new T.MeshBasicMaterial({color:'#fffcc8',side:T.DoubleSide}))
  marker.rotation.x=-Math.PI/2
  marker.visible=false
  scene.add(items,marker)
  const raycaster=new T.Raycaster(),floor=new T.Plane(new T.Vector3(0,1,0),0)
  const pos=new T.Vector3(),box=new T.Box3()
  let editing=false,land=null,plot,id,scale=1,selected=-1,drag,tap
  function select(index){
    selected=index
    const o=plot.items[index]
    marker.visible=editing&&!!o
    if(marker.visible){
      marker.scale.setScalar(props[o.type].r+.19)
      marker.position.set(o.x*scale,.04,o.z*scale)
      marker.material.color.set('#fffcc8')
    }
  }
  function update(project,data,active,night,index){
    editing=active
    plot=data
    id=project.id
    scale=yardScale(id)
    const wide=active||plot.items.length>0
    if(wide&&!land){
      land=terrain()
      scene.add(land.model)
    }
    if(land){
      land.model.visible=wide
      land.model.scale.set(scale,1,scale)
      land.set(plot.winter)
    }
    for(const [i,o] of plot.items.entries()){
      const key=o.type+'-'+plot.winter+'-'+(o.type===4&&night)
      if(!models.has(key))models.set(key,makeProp(o.type,plot.winter,night))
      if(!items.children[i])items.add(new T.Group())
      const obj=items.children[i]
      if(obj.name!==key){
        obj.clear()
        obj.name=key
        obj.add(models.get(key).clone())
      }
      obj.position.set(o.x*scale,0,o.z*scale)
      obj.rotation.y=o.turn*Math.PI/4
    }
    while(items.children.length>plot.items.length)items.remove(items.children.at(-1))
    select(index)
  }
  function cast(e){
    const rect=el.getBoundingClientRect()
    raycaster.setFromCamera({x:(e.clientX-rect.left)*2/rect.width-1,y:1-(e.clientY-rect.top)*2/rect.height},camera)
    return raycaster.ray
  }
  function pick(ray){
    let nearest=Infinity,index=-1
    function block(x1,z1,x2,z2,height){
      box.min.set(x1,0,z1)
      box.max.set(x2,height,z2)
      if(ray.intersectBox(box,pos))nearest=Math.min(nearest,pos.distanceTo(ray.origin))
    }
    if(designs[id]){
      for(const [x,z,w,d,h] of designs[id].footprints)block(x-w/2,z-d/2,x+w/2,z+d/2,h)
    }else if(id==='timbaxl'){
      block(-4.45,-5.075,4.45,5.075,5.59)
      block(4.45,.465,7.95,5.075,3.25)
    }else block(-4.52,-3.04,4.52,3.04,id==='barn'?5.31:3.85)
    plot.items.forEach(({x,z,type},i)=>{
      const r=props[type].r
      box.min.set(x*scale-r,0,z*scale-r)
      box.max.set(x*scale+r,props[type].height,z*scale+r)
      if(ray.intersectBox(box,pos)&&pos.distanceTo(ray.origin)<nearest){
        nearest=pos.distanceTo(ray.origin)
        index=i
      }
    })
    return index
  }
  const snap=v=>Math.round(v*2/scale)/2
  function target(ray,dx=0,dz=0){
    if(!ray.intersectPlane(floor,pos)||!plot.items[selected])return null
    const item={...plot.items[selected],x:snap(pos.x+dx),z:snap(pos.z+dz)}
    return fits(id,plot.items,item,selected)?item:null
  }
  el.addEventListener('pointerdown',e=>{
    if(!editing||e.button!==0)return
    if(!e.isPrimary){tap=null;return}
    const ray=cast(e),index=pick(ray)
    tap=null
    if(index<0){
      tap={x:e.clientX,y:e.clientY,id:e.pointerId}
      return
    }
    if(!ray.intersectPlane(floor,pos))return
    e.stopImmediatePropagation()
    stop()
    const o=plot.items[index]
    drag={id:e.pointerId,dx:o.x*scale-pos.x,dz:o.z*scale-pos.z}
    el.setPointerCapture(e.pointerId)
    el.classList.add('drag')
    select(index)
    change('select',index)
  },true)
  el.addEventListener('pointermove',e=>{
    if(tap&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>5)tap=null
    if(!drag||drag.id!==e.pointerId||!editing)return
    e.stopImmediatePropagation()
    drag.item=target(cast(e),drag.dx,drag.dz)
    marker.material.color.set(drag.item?'#fffcc8':'#fa754e')
    if(drag.item){
      const {x,z}=drag.item
      items.children[selected].position.set(x*scale,0,z*scale)
      marker.position.set(x*scale,.04,z*scale)
    }
    draw()
  },true)
  function release(e){
    if(drag&&drag.id===e.pointerId){
      const item=drag.item
      drag=null
      el.classList.remove('drag')
      if(e.type==='pointerup'&&item)change('move',item)
      else change('select',selected)
    }else if(editing&&tap?.id===e.pointerId&&e.type==='pointerup'&&selected!==-1){
      const o=target(cast(e))
      if(o)change('move',o)
      else change('select',-1)
    }
    tap=null
  }
  for(const name of ['pointerup','lostpointercapture','pointercancel'])el.addEventListener(name,release,true)
  return {update,marker}
}
