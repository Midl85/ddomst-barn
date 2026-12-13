import * as T from 'three'
import {geometryKit} from './build.js'
import {canvas} from './textures.js'

// All positions are in the Barn's coordinate system, including the porch and both gables.
export function holidayDecor(compact){
  const {root,group,material,add,box,batch,pole}=geometryKit()
  const red=material('#bf1829',{metalness:.18,roughness:.27})
  const gold=material('#ffc149',{metalness:.33,roughness:.26,emissive:'#733306'})
  const pine=material('#006545'),ivory=material('#fff3cd')
  const warm=new T.MeshBasicMaterial({color:'#fff4ad'})
  const bulbs=[],sphere=new T.SphereGeometry(1,10,7)
  const ball=(x,y,z,m,r)=>add(root,sphere,m,x,y,z).scale.setScalar(r)
  function light(x,y,z,r){
    ball(x,y,z,warm,r)
    bulbs.push(x,y,z)
  }
  function strand(from,to,count,sag,loops=1){
    let prev
    for(let i=0;i<=count;i++){
      const t=i/count
      const [x,y,z]=from.map((v,k)=>v*(1-t)+to[k]*t)
      const point=[x,y-sag*Math.abs(Math.sin(t*loops*Math.PI)),z]
      if(prev)pole(root,'#233c2f',...prev,...point,.014,5)
      light(point[0],point[1]-.042,point[2],.062)
      prev=point
    }
  }
  for(const s of [-1,1]){
    for(const k of [-1,1])strand([4.76*s,7.06,0],[4.76*s,4.52,3.11*k],14,.065)
    strand([-4.63,4.48,3.15*s],[4.63,4.48,3.15*s],36,.24,4)
  }
  strand([-1.07,3.1,5],[1.43,3.1,5],10,.12,2)
  // Pine wreath with berries and a bow.
  for(let i=0;i<26;i++){
    const a=2*Math.PI*i/26,x=.18+.32*Math.cos(a),y=2+.32*Math.sin(a)
    ball(x,y,3.26,i%2?pine:'#16452e',.115)
    if(i%3===0)ball(x,y,3.37,i%2?red:gold,.056)
  }
  for(const k of [-1,1])box(root,red,.18+k*.09,2.32,3.39,.18,.12,.08).rotation.z=k*.34
  // A low-poly gold star and ornaments on the two trees flanking the house.
  for(const [x,z,height,radius] of [[-6.53,-4.59,6.86,1.55],[5.91,4.93,6.04,1.26]]){
    const star=new T.Shape()
    for(let i=0;i<10;i++){
      const r=i%2?.185:.415,a=i*Math.PI/5
      star[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)
    }
    star.closePath()
    const topper=new T.ExtrudeGeometry(star,{depth:.085,bevelThickness:.036,bevelSize:.034,bevelSegments:1})
    add(root,topper,gold,x,height+.13,z).rotation.y=-.91
    for(let i=0;i<76;i++){
      const t=i/76,a=t*8*Math.PI,r=radius*(.94-t*.85)
      const p=[x+r*Math.cos(a),height*(.18+t*.76),z+r*Math.sin(a)]
      if(i%3===0)ball(...p,i%2?red:gold,.145-.052*t)
      else light(...p,.062)
    }
  }
  function gift(x,z,size,angle,color,ribbon){
    const g=group(root,x,0,z,angle)
    g.scale.setScalar(size)
    box(g,color,0,.4,0,1,.8,1)
    box(g,color,0,.83,0,1.054,.16,1.054)
    box(g,ribbon,0,.46,0,.17,.93,1.065)
    box(g,ribbon,0,.46,0,1.065,.935,.17)
    for(const k of [-1,1]){
      const bow=add(g,new T.TorusGeometry(.164,.045,5,14),ribbon,.16*k,1.045,0)
      bow.scale.y=.57
      bow.rotation.z=k*.53
    }
    add(g,sphere,ribbon,0,1,0).scale.setScalar(.095)
  }
  gift(-5.92,-2,1.04,-.23,red,gold)
  gift(-6.87,-1.62,.65,.25,ivory,red)
  gift(4.72,5.47,.85,.39,red,ivory)
  gift(4.51,6.13,.53,-.17,gold,red)
  gift(-2.39,5.56,.95,.12,red,gold)
  gift(-3.23,5.82,.69,-.32,pine,ivory)
  gift(-2.86,6.27,.45,.26,ivory,red)
  const model=batch()
  if(compact)for(const piece of model.children)piece.castShadow=false
  const c=canvas(48),ctx=c.getContext('2d')
  const glow=ctx.createRadialGradient(24,24,0,24,24,24)
  for(const [stop,alpha] of [[0,1],[.22,.7],[.55,.18],[1,0]])glow.addColorStop(stop,'rgba(255,166,45,'+alpha+')')
  ctx.fillStyle=glow
  ctx.fillRect(0,0,48,48)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(bulbs,3))
  const halos=new T.Points(geo,new T.PointsMaterial({map:new T.CanvasTexture(c),size:3.1,depthWrite:false,transparent:true,blending:T.AdditiveBlending}))
  model.add(halos)
  return model
}
