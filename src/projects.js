import {ownHouse,starter,builderKey} from './creative.js'
import {encodeFloors,decodeFloors} from './partitions.js'
import {encodePlot,decodePlot} from './plot.js'
import {defaults,encode,decode} from './catalog.js'
import {inventory} from './inventory.js'
import {designs} from './designs.js'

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

// [main finish, colour, roof colour, contrasting trim, optional side finish]
const finishesByStyle={
  slate:['brick',9,4],coffee:['timber',4,4],ash:['brick',9,4,false,['siding',6]],
  red:['siding',12,4],blue:['siding',13,4],azure:['siding',17,6],yellow:['siding',15,4],
  teal:['siding',14,4],orange:['siding',16,4],sand:['timber',7,6],cream:['siding',1,6],
  ivory:['brick',6,6,true],granite:['brick',7,6,true],latte:['brick',8,6,true],
  sage:['siding',10,4],tan:['brick',0,4],dust:['siding',11,4],ice:['siding',6,4],
  barn:['plank',1,4,true,['metal',4]],whitebarn:['plank',6,5,true,['metal',5]],
  blackbarn:['plank',2,5,true,['metal',5]],modular:['plank',11,5,true,['metal',5]],
  modern:['plank',2,5,true,['metal',5]],graphite:['siding',5,4],
  cedar:['timber',2,4],half:['siding',0,6,true],brick:['brick',2,4],
  contrast:['siding',0,4,true,['timber',3]]
}
const numbered=(count,base)=>Array.from({length:count},(_,i)=>base+(i+1)+'.webp')
for(const [id,slug,name,dimensions,area,floors,beds,nPlans,nViews,labels] of inventory){
  const base='houses/'+id
  if(!Object.hasOwn(projects,id)){
    const design=designs[id]
    const [main,tone,roof,dark=false,contrast]=finishesByStyle[design.finish]
    const front=[main,tone]
    const start={...defaults,front,side:contrast||front,uniform:!contrast,
      roof:[design.blocks[0].tight?'seam':design.blocks[0].roof==='flat'?'metal':'tile',roof],
      windows:['pvc',dark?3:0],soffits:['perforated',dark?4:0],
      base:['stone',4],porch:['timber',dark?4:7],guard:false,trim:true,
      rail:!design.decks[0]?.wide}
    projects[id]={id,name,dimensions,area:String(area).replace('.',',')+' м²',
      floors:floors===2?'2 этажа':'1 этаж',bedrooms:beds+(beds===1?' спальня':beds===5?' спален':' спальни'),
      cover:base+'.webp',plans:numbered(nPlans,base+'-p'),file:id,url:'https://ddomst.ru/projects/'+slug,
      trim:dark?'Антрацит':'Белые',zones:design.storeys?{front:'Первый этаж',side:'Второй этаж'}:
        {front:'Передняя и задняя',side:'Боковые стены'},start,design,camera:design.camera}
  }
  const p=projects[id]
  p.views=numbered(nViews,base+'-v')
  p.planNames=labels||(nPlans===2?['1 этаж','2 этаж']:['План'])
  p.areaValue=area
  p.floorCount=floors
  p.beds=beds
  // The Sirius pages put the furnished plan under the facade thumbnails.
  if(id.startsWith('sirius')){
    p.plans.push(...p.views)
    p.planNames=[...p.planNames,'План с мебелью']
    p.views=[]
  }
}
export const titleFor = p=>p.name+' '+p.dimensions+' м'
export const statsFor = p=>[p.area,p.floors,p.bedrooms]
export const defaultProject = projects.barn

// Keep old Barn codes byte-for-byte compatible. Compact hashes such as
// #svoi select an unmodified design, even in the standalone HTML file.
export function projectCode(project,settings,evening=false,plot,plans=null,mode=''){
  const edits=plans?'~f'+encodeFloors(plans):''
  const page=mode?'~e'+mode:''
  return (project===defaultProject?'':project.id+'-')+encode(settings)+encodePlot(plot)+(evening?'~v':'')+edits+page
}
export function readProject(code){
  if(code==='create')code=builderKey(starter)+'~eb'
  const view=code.match(/~e([b12])$/)?.[1]
  if(view)code=code.slice(0,-3)
  const [base,drawing,...extra]=code.split('~f')
  if(extra.length)return null
  code=base
  const evening=code.endsWith('~v')
  const parts=(evening?code.slice(0,-2):code).split('~p')
  if(parts.length>2)return null
  const key=parts[0],split=key.indexOf('-')
  const simple=Object.hasOwn(projects,key)||key.startsWith('my')&&split<0
  const id=simple?key:split<0?defaultProject.id:key.slice(0,split)
  const project=Object.hasOwn(projects,id)?projects[id]:ownHouse(id)
  if(!project)return null
  const settings=simple?{...project.start}:decode(key.slice(split+1),project.start)
  if(!settings)return null
  const result={project,settings}
  if(drawing!==undefined){
    const plans=decodeFloors(project,drawing)
    if(!plans)return null
    result.plans=plans
  }
  if(view){
    if(view==='b'?!project.custom:Number(view)>project.floorCount)return null
    result.view=view
  }
  if(evening)result.evening=true
  if(parts.length===2){
    result.plot=decodePlot(id,parts[1])
    if(!result.plot)return null
  }
  return result
}
