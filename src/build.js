import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// Build in metres in the coordinate system of each elevation. Batch the fixed
// parts by finish, so a change of colour usually only changes one material.
const unit=new T.BoxGeometry()
export function geometryKit(){
  const root=new T.Group()
  const solids=new Map()
  function material(color,extra={}){
    if(extra.map||Object.keys(extra).length) return new T.MeshStandardMaterial({color,...extra})
    if(!solids.has(color))solids.set(color,new T.MeshStandardMaterial({color}))
    return solids.get(color)
  }
  function group(parent,x=0,y=0,z=0,angle=0) {
    const g=new T.Group()
    parent.add(g)
    g.position.set(x,y,z)
    g.rotation.y=angle
    return g
  }
  function add(p,geo,m,x=0,y=0,z=0) {
    const obj = new T.Mesh(geo,typeof m==='string'?material(m):m)
    obj.position.set(x,y,z)
    p.add(obj)
    return obj
  }
  function box(p,m,x,y,z,w,h,d){
    const obj=add(p,unit,m,x,y,z)
    obj.scale.set(w,h,d)
    return obj
  }
  function beam(p,m,x1,y1,x2,y2,z,h,d){
    const obj=box(p,m,(x1+x2)/2,(y1+y2)/2,z,Math.hypot(x1-x2,y1-y2),h,d)
    obj.rotation.z=Math.atan2(y2-y1,x2-x1)
    return obj
  }
  function pole(p,m,x1,y1,z1,x2,y2,z2,r,n=10){
    const dir=new T.Vector3(x2-x1,y2-y1,z2-z1)
    const obj=add(p,new T.CylinderGeometry(r,r,dir.length(),n),m,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2)
    obj.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize())
    return obj
  }
  function polygon(p,m,points,z,uv=(x,y)=>[x/2.4,y/2.4]){
    const position=[],coord=[],index=[]
    points.forEach(([x,y],i)=>{
      position.push(x,y,z)
      coord.push(...uv(x,y))
      if(i>=2)index.push(0,i-1,i)
    })
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(position,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(coord,2))
    g.setIndex(index)
    g.computeVertexNormals()
    return add(p,g,m)
  }
  function panel(p,m,x1,x2,y1,y2,z,uv){
    return polygon(p,m,[[x1,y1],[x2,y1],[x2,y2],[x1,y2]],z,uv)
  }
  function batch(parent=root){
    parent.updateWorldMatrix(true,true)
    const groups=new Map()
    const result=new T.Group()
    parent.traverse(node=>{
      if(!node.isMesh)return
      const mat=node.material
      if(!groups.has(mat))groups.set(mat,[])
      let geo=node.geometry
      geo=geo.index?geo.toNonIndexed():geo.clone()
      geo.applyMatrix4(node.matrixWorld)
      groups.get(mat).push(geo)
    })
    groups.forEach((geos,mat)=>{
      const mesh=new T.Mesh(mergeGeometries(geos),mat)
      mesh.castShadow=mesh.receiveShadow=!mat.transparent
      result.add(mesh)
      geos.forEach(g=>g.dispose())
    })
    return result
  }
  return {root,material,group,add,box,beam,pole,polygon,panel,batch}
}

export function glassMaterial(panorama){
  // Reflection of a panoramic environment over pleated curtains, in the
  // window's local UV space. The reflection follows the camera on all sides.
  return new T.ShaderMaterial({
    uniforms:{panorama:{value:panorama},dusk:{value:0}},
    vertexShader:`
      varying vec3 pos;
      varying vec3 norm;
      varying vec2 coord;
      void main(){
        vec4 v=modelMatrix*vec4(position,1.);
        pos=v.xyz;
        norm=mat3(modelMatrix)*normal;
        coord=uv;
        gl_Position=projectionMatrix*viewMatrix*v;
      }`,
    fragmentShader:`
      uniform sampler2D panorama;
      uniform float dusk;
      varying vec3 pos;
      varying vec3 norm;
      varying vec2 coord;
      void main(){
        vec3 cam=normalize(pos-cameraPosition);
        vec3 n=normalize(norm);
        vec3 r=reflect(cam,n);
        vec2 uv=vec2(atan(r.z,r.x)*.15915494+.54,asin(clamp(r.y+.04,-1.,1.))*.31830989+.555);
        vec3 trees=texture2D(panorama,uv,-2.0).rgb;
        trees=pow(trees,vec3(1.22));
        trees=mix(trees,vec3(.19,.28,.46),.065+.18*coord.y);
        float farView = 1.-max(0.,dot(n,-cam));
        float u=coord.x+.016*sin(coord.y*2.+1.);
        float d=abs(u-.48);
        float shade=smoothstep(.15,.168,d);
        float wave=sin(u*71.+sin(u*52.)*1.6)*.27+sin(u*153.)*.137+.72;
        float edge=smoothstep(.0,.13,min(min(coord.y,1.-coord.y),min(coord.x,1.-coord.x)));
        vec3 curtain=mix(vec3(.026,.029,.035),vec3(.38,.343,.303)*wave,shade);
        vec3 color=curtain*(.3+.38*edge)+trees*vec3(.34,.43,.58)*(.7+farView);
        color+=vec3(.016,.03,.046)*(.5+coord.y)+.05*farView;
        vec3 ambient=vec3(.26,.12,.038)+vec3(.93,.51,.145)*wave;
        vec3 lamp=mix(vec3(.91,.48,.155),ambient,shade);
        lamp*=.51+.48*edge+.24*coord.y;
        color=mix(color,lamp+trees*.13,dusk);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  })
}
