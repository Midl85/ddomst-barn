import {canvas,randomGenerator} from './textures.js'

// A small set of ink silhouettes, stamped in successively denser layers.
// Draw only on resize or when switching the lighting, never in the 3D loop.
function fir(seed){
  const tree=canvas(240,680), pen=tree.getContext('2d')
  const rand=randomGenerator(seed)
  pen.translate(120,4)
  pen.rotate((rand()-.5)*.021)
  pen.beginPath()
  pen.moveTo(0,0)
  pen.lineTo(3.2,680)
  pen.lineTo(-3.2,680)
  pen.fill()
  pen.lineCap='round'
  const spread=.71+rand()*.28
  for(let y=10;y<625;y+=3+rand()*6){
    const sign=rand()>.5?1:-1
    const width=sign*spread*(Math.min(96,Math.pow(y/620,.7)*122)+3)*(.26+rand()*.78)
    const drop=Math.abs(width)*(.09+rand()*.68)
    pen.beginPath()
    for(let i=0;i<11;i++){
      const t=i*.1
      const x=width*t
      const v=y+drop*t-7*Math.pow(t,6)
      const length=(1.16-t)*Math.min(28,y*.25)
      pen.moveTo(x,v)
      pen.lineTo(x-width*.106,v-drop*.1+2)
      for(let j=0;j<5;j++){
        const s=(.3+rand()*.8)*length
        const u=x+sign*rand()*s
        const w=v+(rand()-.35)*s
        pen.moveTo(x,v)
        pen.lineTo(u,w)
        pen.lineTo(u+sign*(1+rand()*5),w-rand()*8)
      }
    }
    pen.lineWidth=.85+rand()*1.6
    pen.stroke()
  }
  return tree
}
let trees,grain
function paper(){
  const tile=canvas(220),ctx=tile.getContext('2d')
  const img=ctx.createImageData(220,220)
  const rand=randomGenerator(42)
  for(let i=0;i<img.data.length;i+=4){
    const value=rand()>.5?255:0
    img.data[i]=img.data[i+1]=img.data[i+2]=value
    img.data[i+3]=rand()*9
  }
  ctx.putImageData(img,0,0)
  return tile
}

export function paintLandscape(target,stageWidth,evening){
  const w=target.width,h=target.height
  if(!w||!h||stageWidth<=0)return
  const c=target.getContext('2d')
  const rand=randomGenerator(2205)
  const gradient=stops=>{
    const g=c.createLinearGradient(0,0,0,h)
    for(const [pos,color] of stops)g.addColorStop(pos,color)
    c.fillStyle=g
    c.fillRect(0,0,w,h)
  }
  const mist=(x,y,rgb,opacity,rx,ry)=>{
    c.save()
    c.translate(x,y)
    c.scale(rx,ry)
    const g=c.createRadialGradient(0,0,0,0,0,1)
    g.addColorStop(0,'rgba('+rgb+','+opacity+')')
    g.addColorStop(1,'rgba('+rgb+',0)')
    c.fillStyle=g
    c.fillRect(-1,-1,2,2)
    c.restore()
  }

  gradient(evening?[[0,'#1c344f'],[.25,'#537599'],[.45,'#d7a29a'],[.59,'#ffcb94'],[1,'#42556b']]
    :[[0,'#d8e9ef'],[.3,'#edf4f3'],[.54,'#fff9e9'],[1,'#e1e5df']])
  const skyRand=randomGenerator(782)
  if(evening){
    for(let i=0;i<165;i++){
      c.fillStyle='rgba(255,255,255,'+(skyRand()*.65)+')'
      c.beginPath()
      c.arc(skyRand()*w,skyRand()*h*.31,skyRand()*h*.0013,0,Math.PI*2)
      c.fill()
    }
    mist(stageWidth*.79,h*.235,'255,236,198',.36,h*.105,h*.105)
    c.fillStyle='#fffae5'
    c.beginPath()
    c.arc(stageWidth*.79,h*.235,h*.024,0,Math.PI*2)
    c.fill()
  }else{
    mist(stageWidth*.12,h*.31,'255,252,238',.94,h*.58,h*.52)
    for(let i=0;i<42;i++){
      const x=skyRand()*w,y=(.04+skyRand()*.32)*h
      for(let j=0;j<6;j++){
        mist(x+skyRand()*.12*w,y+skyRand()*.045*h,'255,255,255',.24,h*(.04+skyRand()*.15),h*(.012+skyRand()*.031))
      }
    }
    // A small flock in the clearing above the treeline.
    c.fillStyle='#486264b3'
    for(const [x,y,size,tilt] of [[.745,.219,.87,-.1],[.782,.186,1.08,-.32],[.812,.229,.67,.2],[.851,.206,.49,-.13]]){
      const s=size*Math.min(stageWidth*.0011,h*.0013)
      c.save()
      c.translate(stageWidth*x,h*y)
      c.rotate(tilt)
      c.scale(s,s)
      c.beginPath()
      c.moveTo(-12,-5)
      c.quadraticCurveTo(-3,-4,-.3,0)
      c.quadraticCurveTo(4,-4.7,12,-4)
      c.quadraticCurveTo(4,-3,.4,2.4)
      c.quadraticCurveTo(-5,-3,-12,-5)
      c.fill()
      c.restore()
    }
  }

  const inks=evening?['#817785','#646377','#434e67','#253950','#162c40']:['#c4d5d3','#aac2bd','#91b0a7','#709588','#446f62']
  trees??=Array.from({length:7},(_,i)=>fir(375+i*79))
  const layer=canvas(w,h)
  const ink=layer.getContext('2d')
  const size=Math.max(48,Math.min(h,stageWidth*1.03))
  const pine=(x,y,length)=>{
    const image=trees[Math.floor(rand()*trees.length)]
    const width=length*(.23+rand()*.134)
    ink.drawImage(image,x-width/2,y-length,width,length)
  }
  for(let k=0;k<inks.length;k++){
    ink.clearRect(0,0,w,h)
    if(k<3){
      // The mountain ridges turn into progressively larger pines.
      const ridge=x=>{
        const u=x/size
        return (.45+k*.055)*h-size*(.064*Math.cos(u*6.8+k*2)+.025*Math.cos(u*14+k)+.008*Math.sin(u*29+k)+.003*Math.cos(u*65))
      }
      ink.beginPath()
      ink.moveTo(0,h)
      for(let x=0;x<w+4;x+=3)ink.lineTo(x,ridge(x)+rand()*3)
      ink.lineTo(w,h)
      ink.fill()
      for(let x=0;x<w;x+=size*(.001+k*.002)){
        const length=size*(.016+k*k*.024)*(.22+rand()*.83)
        pine(x,ridge(x)+length*.24,length)
      }
    }else{
      for(let x=-size*.06;x<w+size*.1;x+=size*(.008+rand()*.028)){
        const sides=Math.pow(Math.abs(1-Math.min(1,x/stageWidth)*2),2)
        const height=(.09+(.11+.165*sides)*(k===4?1.12:.9))*(.5+rand()*.63)
        pine(x,h*(.659+rand()*.038),size*height)
      }
      if(k===4)for(const [x,length] of [[.025,.355],[.074,.29],[.953,.325],[.99,.406]])pine(x*stageWidth,.676*h,size*length)
    }
    ink.globalCompositeOperation='source-in'
    ink.fillStyle=inks[k]
    ink.fillRect(0,0,w,h)
    ink.globalCompositeOperation='source-over'
    c.globalAlpha=[.46,.56,.63,.61,.72][k]
    c.drawImage(layer,0,0)
    c.globalAlpha=1
    if(k===2)mist(stageWidth*.05,h*.5,evening?'255,205,186':'255,255,239',.55,size*.85,h*.21)
  }
  const ground=evening?'56,73,91':'236,239,231'
  gradient([[0,'transparent'],[.41,'rgba('+ground+',0)'],[.55,'rgba('+ground+',.26)'],
    [.637,'rgba('+ground+',.95)'],[.68,'rgb('+ground+')'],[1,evening?'#1e2b40':'#dfe5dc']])
  mist(stageWidth*.5,h*.76,evening?'194,170,152':'255,253,244',evening ? .29 : .95,stageWidth*.76,h*.48)
  grain??=paper()
  c.fillStyle=c.createPattern(grain,'repeat')
  c.fillRect(0,0,w,h)
}

export function scenery(bg,stage){
  let evening=false,task=0
  function redraw(){
    if(!stage.clientWidth||!stage.clientHeight)return
    const ratio=Math.min(2,1800/stage.clientWidth,1450/stage.clientHeight)
    bg.width=Math.round(bg.clientWidth*ratio)
    bg.height=Math.round(bg.clientHeight*ratio)
    paintLandscape(bg,stage.clientWidth*ratio,evening)
  }
  const observer=new ResizeObserver(()=>{
    cancelAnimationFrame(task)
    task=requestAnimationFrame(redraw)
  })
  observer.observe(stage)
  return value=>{evening=value;redraw()}
}
