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
  }
}

export const titleFor = p=>p.name+' '+p.dimensions+' м'
export const statsFor = p=>[p.area,p.floors,p.bedrooms]
export const defaultProject = projects.barn

// Keep old Barn codes byte-for-byte compatible. Compact hashes such as
// #svoi select an unmodified design, even in the standalone HTML file.
export function projectCode(project,settings,evening=false){
  return (project===defaultProject?'':project.id+'-')+encode(settings)+(evening?'~v':'')
}
export function readProject(code){
  if(code.endsWith('~v')&&!code.slice(0,-2).includes('~')){
    const model=readProject(code.slice(0,-2))
    return model?{...model,evening:true}:null
  }
  if(Object.hasOwn(projects,code)){
    const project=projects[code]
    return {project,settings:{...project.start}}
  }
  const split=code.indexOf('-')
  const id=split<0?defaultProject.id:code.slice(0,split)
  if(!Object.hasOwn(projects,id))return null
  const settings=decode(code.slice(split+1))
  return settings?{project:projects[id],settings}:null
}
