import {drawings,kinds,alias} from './floor-data.js'

// One cell belongs to exactly one room, or to the immutable outside mask.
// Grid lines subdivide only at corners, even for irregular rooms.
const alphabet='0123456789abcdefghijklmnopqrstuv'
export const limit=24
const uniq=list=>[...new Set(list)].sort((a,b)=>a-b)
const keys=rows=>[...new Set(rows.join(''))].filter(c=>c!=='.')
const swap=rows=>Array.from(rows[0],(_,i)=>rows.map(row=>row[i]).join(''))
const parts=(grid,axis)=>axis?[grid.y,grid.x,swap(grid.rows)]:[grid.x,grid.y,grid.rows]
const isArea=c=>!!c&&c!=='.'
function tidy(x,y,rows,labels){
  function compact(coords,lines){
    const cuts=[0],out=[]
    for(let i=0;i<lines.length;i++){
      if(lines[i]!==out.at(-1)){
        cuts.push(coords[i+1])
        out.push(lines[i])
      }else cuts[cuts.length-1]=coords[i+1]
    }
    return [cuts,out]
  }
  ;[y,rows]=compact(y,rows)
  ;[x,rows]=compact(x,swap(rows))
  return {x,y,rows:swap(rows),labels:Object.fromEntries(keys(rows).map(id=>[id,labels[id]]))}
}
export function template([xs,ys,rows]){
  const codes=keys(rows)
  const labels=Object.fromEntries(codes.map((k,i)=>[alphabet[i],alias[k]||k]))
  return tidy([0,...xs],[0,...ys],rows.map(r=>Array.from(r,c=>c==='.'?c:alphabet[codes.indexOf(c)]).join('')),labels)
}
export function original(p){
  if(p.custom)return Array.from({length:p.floorCount},()=>template([[p.custom.width],[p.custom.depth],['X']]))
  return drawings[p.id].map(template)
}
const idx=(cuts,x)=>cuts.findIndex(n=>n>x)-1
function resample(g,x,y){
  const indices=x.slice(0,-1).map(a=>idx(g.x,a))
  return y.slice(0,-1).map(b=>indices.map(i=>g.rows[idx(g.y,b)][i]).join(''))
}
export function sameOutline(a,b){
  if(a.x.at(-1)!==b.x.at(-1)||a.y.at(-1)!==b.y.at(-1))return false
  const x=uniq([...a.x,...b.x]),y=uniq([...a.y,...b.y])
  const mask=g=>resample(g,x,y).join('').replace(/[^.]/g,'#')
  return mask(a)===mask(b)
}
function connected(rows){
  const cells=rows.map(row=>[...row]),seen=new Set()
  for(let j=0;j<cells.length;j++)for(let i=0;i<cells[j].length;i++){
    const c=cells[j][i]
    if(!isArea(c))continue
    if(seen.has(c))return false
    seen.add(c)
    const queue=[[i,j]]
    while(queue.length){
      const [x,y]=queue.pop()
      if(cells[y]?.[x]!==c)continue
      cells[y][x]=null
      queue.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])
    }
  }
  return true
}
export function valid(g,outline){
  const {x,y,rows,labels}=g
  const coords=a=>Array.isArray(a)&&a.length>=2&&a.length<=64&&a[0]===0&&
    a.every((v,i)=>Number.isInteger(v)&&(!i||v>a[i-1]))
  return coords(x)&&coords(y)&&Array.isArray(rows)&&rows.length===y.length-1&&
    rows.every(r=>typeof r==='string'&&r.length===x.length-1&&/^[.0-9a-v]+$/.test(r))&&
    keys(rows).length<=limit&&keys(rows).every(id=>typeof labels[id]==='string'&&Object.hasOwn(kinds,labels[id]))&&
    sameOutline(g,outline)&&connected(rows)
}
export function resize(g,w,d){
  const scale=(list,size)=>list.map(v=>Math.round(v*size/list.at(-1)))
  const next={...g,x:scale(g.x,w),y:scale(g.y,d)}
  if(!valid(next,template([[w],[d],['X']])))return null
  return next
}
export function eachCell(g,cb){
  g.rows.forEach((row,j)=>Array.from(row,(id,i)=>{
    if(isArea(id))cb(id,g.x[i],g.y[j],g.x[i+1],g.y[j+1])
  }))
}
// Accumulate a real area and locate a large inscribed rectangle for the label.
export function rooms(g){
  const result={}
  eachCell(g,(id,x,y,x1,y1)=>{
    const r=result[id]??={id,kind:g.labels[id],area:0,score:0}
    r.area+=(x1-x)*(y1-y)
  })
  g.rows.forEach((row,j)=>Array.from(row,(id,i)=>{
    if(!isArea(id))return
    const r=result[id],x=g.x[i],y=g.y[j]
    let end=row.length
    for(let k=j;k<g.rows.length&&g.rows[k][i]===id;k++){
      let m=i
      while(m<end&&g.rows[k][m]===id)m++
      end=m
      const w=g.x[m]-x,h=g.y[k+1]-y
      const score=w*h*Math.min(w/h,1.8,h/w*3)
      if(score>r.score)Object.assign(r,{x,y,w,h,score})
    }
  }))
  return Object.values(result)
}
export function walls(g){
  const out=[]
  for(const axis of [0,1]){
    const [x,y,rows]=parts(g,axis)
    for(let i=0;i<x.length;i++){
      let last
      for(let j=0;j<rows.length;j++){
        const a=rows[j][i-1]||'.',b=rows[j][i]||'.'
        if(a===b){last=null;continue}
        const outer=!isArea(a)||!isArea(b)
        let l=i,r=i
        while(l>0&&rows[j][l-1]===a)l--
        while(r<rows[j].length&&rows[j][r]===b)r++
        const low=Math.min(x[i],x[l]+75),high=Math.max(x[i],x[r]-75)
        if(last&&last.a===a&&last.b===b){
          last.end=y[j+1]
          last.low=Math.max(last.low,low)
          last.high=Math.min(last.high,high)
        }else{
          last={axis,pos:x[i],start:y[j],end:y[j+1],outer,a,b,low,high}
          out.push(last)
        }
      }
    }
  }
  return out
}
function edit(g,axis,cut,labels,change){
  const x=axis?g.x:uniq([...g.x,cut]),y=axis?uniq([...g.y,cut]):g.y
  if(x.length>64||y.length>64)return g
  const rows=resample(g,x,y).map((row,j)=>Array.from(row,(id,i)=>
    axis?change(id,y[j],x[i]):change(id,x[i],y[j])).join(''))
  return connected(rows)?tidy(x,y,rows,labels):g
}
// A straight run can cross multiple T junctions. Move every member by
// the same offset, respecting the tightest pair of rooms along the run.
export function wallRun(g,w,whole){
  if(w.outer)return w
  const lines=walls(g).filter(v=>!v.outer&&v.axis===w.axis&&v.pos===w.pos)
  const at=lines.findIndex(v=>v.start===w.start)
  if(at<0)return w
  let l=at,r=at
  while(l>0&&lines[l-1].end===lines[l].start)l--
  while(r<lines.length-1&&lines[r].end===lines[r+1].start)r++
  const chain=whole?lines.slice(l,r+1):[lines[at]]
  return {...lines[at],chain,joined:r>l,
    low:Math.max(...chain.map(v=>v.low)),high:Math.min(...chain.map(v=>v.high))}
}
export function moveWall(g,w,to){
  if(w.outer||!Number.isFinite(to))return g
  const p=Math.max(w.low,Math.min(w.high,Math.round(to)))
  if(w.pos===p)return g
  const left=Math.min(p,w.pos),right=Math.max(p,w.pos)
  return edit(g,w.axis,p,g.labels,(id,x,y)=>{
    if(x<left||x>=right)return id
    const segment=(w.chain||[w]).find(v=>y>=v.start&&y<v.end)
    return segment&&(id===segment.a||id===segment.b)?(p>w.pos?segment.a:segment.b):id
  })
}
export function divide(g,id,axis,kind='X'){
  const r=rooms(g).find(r=>r.id===id)
  const codes=Object.keys(g.labels)
  if(!r||codes.length>=limit||!Object.hasOwn(kinds,kind))return null
  const next=[...alphabet].find(c=>!codes.includes(c))
  const position=axis?r.y:r.x,len=axis?r.h:r.w
  if(len<150)return null
  const cut=Math.round(position+len/2)
  const grid=edit(g,axis,cut,{...g.labels,[next]:kind},(k,x)=>k===id&&x>=cut?next:k)
  if(grid===g)return null
  return {grid,next}
}
export function combine(g,drop,keep){
  if(!walls(g).some(w=>!w.outer&&(w.a===drop&&w.b===keep||w.a===keep&&w.b===drop)))return g
  return tidy(g.x,g.y,g.rows.map(row=>row.replaceAll(drop,keep)),g.labels)
}
export const metres=n=>String(+(n/100).toFixed(2)).replace('.',',')
export const square=n=>String(+(n/10000).toFixed(2)).replace('.',',')+' м²'
export const total=g=>rooms(g).reduce((a,r)=>a+r.area,0)

// Short, self-contained links. All names are dictionary codes. A received
// drawing must cover exactly the source contour, including recesses.
export function encodeFloors(plans){
  const raw=plans.map(({x,y,rows,labels})=>[x,y,rows,keys(rows).map(k=>labels[k]).join('')])
  return btoa(JSON.stringify(raw)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
}
export function decodeFloors(p,value){
  try{
    if(!value||value.length>24000||!/^[a-zA-Z0-9_-]+$/.test(value))return null
    const raw=JSON.parse(atob(value.replaceAll('-','+').replaceAll('_','/')))
    const basis=original(p)
    if(!Array.isArray(raw)||raw.length!==basis.length)return null
    const result=raw.map(([x,y,rows,types])=>{
      if(typeof types!=='string'||types.length>limit)throw Error()
      const labels=Object.fromEntries(keys(rows).map((id,i)=>[id,types[i]]))
      return {x,y,rows,labels}
    })
    return result.every((g,i)=>valid(g,basis[i]))?result:null
  }catch{return null}
}
