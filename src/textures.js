import * as T from 'three'
import {colorHex} from './catalog.js'

export function randomGenerator(seed=1234){
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
}
export function canvas(w,h=w){
  const c=document.createElement('canvas')
  c.width=w
  c.height=h
  return c
}

const paint = (ctx,r,g,b,a=1)=>ctx.fillStyle='rgba('+[r,g,b,a].join(',')+')'
function grayscale(ctx,source,mean,contrast){
  ctx.drawImage(source,0,0,ctx.canvas.width,ctx.canvas.height)
  const data = ctx.getImageData(0,0,ctx.canvas.width,ctx.canvas.height)
  const p=data.data
  for(let i=0;i<p.length;i+=4){
    const l=211+(p[i]*.32+p[i+1]*.6+p[i+2]*.08-mean)*contrast
    p[i]=p[i+1]=p[i+2]=l
  }
  ctx.putImageData(data,0,0)
}
function noise(ctx,rng,level) {
  const img=ctx.getImageData(0,0,ctx.canvas.width,ctx.canvas.height)
  const data=img.data
  for(let i=0;i<data.length;i+=4){
    const shade=(rng()+rng()-1)*level
    for(let k=0;k<3;k++)data[i+k]+=shade
  }
  ctx.putImageData(img,0,0)
}
function pattern(kind,images){
  const n=1024, c=canvas(n), ctx=c.getContext('2d'), rand=randomGenerator()
  ctx.fillStyle='#eee'
  ctx.fillRect(0,0,n,n)
  if(kind==='plank'||kind==='timber'||kind==='grain'){
    if(kind==='timber'){
      ctx.translate(0,n)
      ctx.rotate(-Math.PI/2)
    }
    grayscale(ctx,images.wood,101,1.63)
    if(kind==='grain')return c
    const width=n/16
    for(let i=0;i<n;i+=width){
      const shadow=ctx.createLinearGradient(i,0,i+width,0)
      shadow.addColorStop(0,'rgba(24,12,8,.95)')
      shadow.addColorStop(.025,'rgba(40,22,12,.7)')
      shadow.addColorStop(.045,'rgba(68,55,28,.32)')
      shadow.addColorStop(.075,'rgba(68,55,28,.035)')
      shadow.addColorStop(.94,'rgba(68,55,28,0)')
      shadow.addColorStop(.976,'rgba(255,255,255,.52)')
      shadow.addColorStop(1,'rgba(37,25,15,.88)')
      paint(ctx,60,48,36,rand()*.106)
      ctx.fillRect(i,0,width,n)
      ctx.fillStyle=shadow
      ctx.fillRect(i,0,width,n)
    }
  }else if(kind==='stone'){
    grayscale(ctx,images.stone,169,1.62)
  }else if(kind==='brick'||kind==='sand'){
    const sand=kind==='sand'
    ctx.fillStyle=sand?'#c5b9ab':'#514e4a'
    ctx.fillRect(0,0,n,n)
    const w=128,h=51.2
    for(let row=0;row<20;row++)for(let col=-1;col<8;col++){
      const b=sand?186+rand()*66:148+rand()*105
      const x=w*(col+(row%2)*.5), y=row*h
      paint(ctx,b+rand()*8,b,b-rand()*12)
      ctx.fillRect(x+1.6,y+2.7,w-3,h-3)
      paint(ctx,255,255,255,.35)
      ctx.fillRect(x+1.6,y+h-2,w-3,1.7)
      paint(ctx,0,0,0,.26)
      ctx.fillRect(x+1.6,y+2,w-3,3)
    }
    noise(ctx,rand,sand?86:138)
  }else if(kind==='tile'){
    // Rolled metal tiles with vertical ribs and an overlap across each course.
    for(let i=0;i<13;i++){
      const w=n/13,x=i*w,g=ctx.createLinearGradient(x,0,x+w,0)
      for(const [p,col] of [[0,'#757575'],[.11,'#fcfcfc'],[.46,'#dedede'],[.76,'#b1b1b1'],[.91,'#878787'],[1,'#686868']])g.addColorStop(p,col)
      ctx.fillStyle=g
      ctx.fillRect(x,0,w+1,n)
    }
    for(let i=0;i<7;i++){
      const y=i*n/7,g=ctx.createLinearGradient(0,y,0,y+n/7)
      for(const [p,col] of [[0,'#080808c7'],[.12,'#0808084a'],[.44,'#08080810'],[.95,'#ffffff0d'],[1,'#ffffff45']])g.addColorStop(p,col)
      ctx.fillStyle=g
      ctx.fillRect(0,y,n,n/7+1)
    }
    noise(ctx,rand,16)
  }else if(kind==='shingle'){
    // Stagger the tabs by half a module and allow each course to overlap
    // the one below it. The outer rows and columns wrap at the texture edge.
    const w=n/8,h=n/16
    ctx.fillStyle='#504f50'
    ctx.fillRect(0,0,n,n)
    for(let row=16;row>=-1;row--)for(let col=-1;col<8;col++){
      const x=w*(col+(row&1)*.5), y=row*h
      const value=183+rand()*65
      ctx.beginPath()
      ctx.moveTo(x+2,y)
      ctx.lineTo(x+w-2,y)
      ctx.lineTo(x+w-2,y+h*.68)
      ctx.lineTo(x+w*.76,y+h*1.03)
      ctx.lineTo(x+w*.24,y+h*1.03)
      ctx.lineTo(x+2,y+h*.68)
      ctx.closePath()
      ctx.lineWidth=7
      ctx.strokeStyle='#4b4c4e'
      ctx.stroke()
      const gradient=ctx.createLinearGradient(x,y,x,y+h)
      for(const [t,factor] of [[0,.5],[.23,.8],[.44,.98],[.92,1],[1,.85]]){
        const l=Math.round(value*factor)
        gradient.addColorStop(t,'rgb('+[l,l,l].join(',')+')')
      }
      ctx.fillStyle=gradient
      ctx.fill()
    }
    noise(ctx,rand,96)
  }else if(kind==='siding'){
    for(let y=0;y<n;y+=64){
      const shadow=ctx.createLinearGradient(0,y,0,y+64)
      for(const [p,clr] of [[0,'#444'],[.043,'#828282'],[.115,'#bdbdbd'],[.32,'#d9d9d9'],[.94,'#e6e6e6'],[.99,'#fff'],[1,'#eee']])shadow.addColorStop(p,clr)
      ctx.fillStyle=shadow
      ctx.fillRect(0,y,n,64)
    }
    for(let i=0;i<4700;i++){
      paint(ctx,55,55,52,rand()*.064)
      ctx.fillRect(rand()*n,rand()*n,rand()*170,1)
    }
  }else{
    const seam=kind==='seam'
    const step=seam?n/5:n/12
    for(let i=0;i<Math.round(n/step);i++){
      const x=i*step,g=ctx.createLinearGradient(x,0,x+step,0)
      for(const [t,col] of [[0,'#676767'],[.04,'#939393'],[.12,'#cdcdcd'],[.65,'#e6e6e6'],[.84,'#e8e8e8'],[.89,'#fafafa'],[.94,'#898989'],[1,'#666']]){
        g.addColorStop(seam?t*.45+(t>.5?.55:0):t,col)
      }
      ctx.fillStyle=g
      ctx.fillRect(x,0,step+1,n)
      if(kind==='perforated'){
        ctx.fillStyle='#666'
        for(let y=0;y<n;y+=8)for(let k=1;k<11;k++)ctx.fillRect(x+k*7,y,3,4)
      }
    }
    noise(ctx,rand,13)
  }
  return c
}

export async function makeTextures(){
  const loader=new T.ImageLoader()
  const [wood,stone,sky]=await Promise.all(['japanese_cedar_planks','rock_wall_06','pine_picnic'].map(file=>{
    const path='maps/'+file+'.webp'
    return loader.loadAsync(window.BARN_ASSETS?.[path]||'./'+path)
  }))
  const maps={}, cache={}
  const panorama=new T.Texture(sky)
  panorama.colorSpace=T.SRGBColorSpace
  panorama.wrapS=T.RepeatWrapping
  panorama.needsUpdate=true
  function map(kind){
    if(maps[kind]) return maps[kind]
    const tex=new T.CanvasTexture(pattern(kind,{wood,stone}))
    tex.wrapS=tex.wrapT=T.RepeatWrapping
    tex.colorSpace=T.SRGBColorSpace
    tex.anisotropy=8
    maps[kind]=tex
    return tex
  }
  function swatch(v,hero=false){
    const kind=v[0]==='pvc'?(v[1]>=6?'grain':'plain'):v[0]
    const color=colorHex(v)
    const key=kind+color+hero
    if(cache[key])return cache[key]
    const c=canvas(hero?360:136,hero?284:136)
    const ctx=c.getContext('2d')
    const {width:w,height:h}=c
    ctx.fillStyle=color
    ctx.fillRect(0,0,w,h)
    if(kind!=='plain'){
      const tex=map(!hero&&['plank','timber'].includes(kind)?'grain':kind).image
      ctx.save()
      ctx.globalCompositeOperation='multiply'
      ctx.translate(w/2,h/2)
      if(hero)ctx.rotate(['plank','seam','metal','perforated','smooth'].includes(kind)?.34:-.19)
      if(!hero&&kind==='timber')ctx.rotate(Math.PI/2)
      const scale=hero?(kind==='brick'?2.28:kind==='seam'?1.68:3.58):(kind==='brick'?2.05:['siding','seam','metal','perforated','smooth'].includes(kind)?4.5:kind==='stone'?2:3.8)
      ctx.drawImage(tex,-w*scale*.43,-w*scale*.62,w*scale,w*scale)
      ctx.restore()
    }
    const l=ctx.createLinearGradient(0,0,w,h)
    l.addColorStop(0,'rgba(255,255,255,.2)')
    l.addColorStop(.6,'rgba(255,255,255,.026)')
    l.addColorStop(1,'rgba(0,0,0,.08)')
    ctx.fillStyle=l
    ctx.fillRect(0,0,w,h)
    return cache[key]=c.toDataURL('image/webp',.94)
  }
  return {map,panorama,swatch}
}
