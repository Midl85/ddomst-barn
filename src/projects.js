import {encodePlot,decodePlot} from './plot.js'
import {defaults,encode,decode} from './catalog.js'

export const projects = {
  barn:{
    id:'barn', name:'Барн', dimensions:'6×9', area:'96,1 м²', floors:'2 этажа', bedrooms:'3 спальни',
    url:'https://ddomst.ru/projects/dom-karkasnyi-6x9-barn',
    cover:'projects/barn.webp', plans:['plan-1.jpg','plan-2.jpg'],
    file:'Barn-6x9', start:defaults, inserts:true, trim:'Чёрные',
    camera:{angle:-.982, pitch:.156, target:2.98, minHeight:11.82, extent:9.12}
  },
  svoi:{
    id:'svoi', name:'для СВОих', dimensions:'6×9', area:'52 м²', floors:'1 этаж', bedrooms:'2 спальни',
    url:'https://ddomst.ru/projects/dom-karkasnyi-6x9-dlia-svoix',
    cover:'projects/svoi.webp', plans:['plan-svoi.jpg'],
    file:'Svoi-6x9', inserts:false, trim:'Белые',
    start:{
      ...defaults, front:['siding',2], side:['siding',2], uniform:true,
      roof:['shingle',4], windows:['pvc',0], soffits:['perforated',0],
      base:['stone',4], porch:['timber',4], guard:false, trim:true
    },
    camera:{angle:-.785, pitch:.176, target:2.25, minHeight:9.94, extent:7.7}
  },
  timbaxl:{
    id:'timbaxl', name:'Тимба XL', dimensions:'8,9×10,15', area:'161,4 м²', floors:'2 этажа', bedrooms:'4 спальни',
    url:'https://ddomst.ru/projects/dom-karkasnyi-89x1015-timba-xl',
    cover:'projects/timbaxl.webp', plans:['plan-timba-1.jpg','plan-timba-2.jpg'],
    file:'Timba-XL', inserts:false, trim:'Белые',
    zones:{front:'Первый этаж',side:'Второй этаж'},
    start:{
      ...defaults, front:['brick',0], side:['siding',5], roof:['tile',4], windows:['pvc',0],
      soffits:['perforated',0], base:['brick',10], porch:['timber',0],
      guard:false, trim:true, carport:true
    },
    camera:{angle:.33,pitch:.156,target:3.34,minHeight:12.4,extent:10.46,width:22.3}
  }
}

export const titleFor = p=>p.name+' '+p.dimensions+' м'
export const statsFor = p=>[p.area,p.floors,p.bedrooms]
export const defaultProject = projects.barn

// Keep old Barn codes byte-for-byte compatible. Compact hashes such as
// #svoi select an unmodified design, even in the standalone HTML file.
export function projectCode(project,settings,evening=false,plot){
  return (project===defaultProject?'':project.id+'-')+encode(settings)+encodePlot(plot)+(evening?'~v':'')
}
export function readProject(code){
  const evening=code.endsWith('~v')
  const parts=(evening?code.slice(0,-2):code).split('~p')
  if(parts.length>2)return null
  const key=parts[0],split=key.indexOf('-')
  const simple=Object.hasOwn(projects,key)
  const id=simple?key:split<0?defaultProject.id:key.slice(0,split)
  if(!Object.hasOwn(projects,id))return null
  const project=projects[id]
  const settings=simple?{...project.start}:decode(key.slice(split+1),project.start)
  if(!settings)return null
  const result={project,settings}
  if(evening)result.evening=true
  if(parts.length===2){
    result.plot=decodePlot(id,parts[1])
    if(!result.plot)return null
  }
  return result
}
