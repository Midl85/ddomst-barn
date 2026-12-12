import {home,body,deck,designs} from './designs.js'
import {defaults} from './catalog.js'
import {metres,square} from './partitions.js'

export const starter={width:900,depth:600,levels:1,roof:0,windows:0,porch:0,terrace:0}
export const choices={
  roof:[['Барн','barn'],['Двускатная','dachnik68'],['Вальмовая','bordo'],['Плоская','sirius'],['Поперечная','individual']],
  windows:[['Панорамные','barn798'],['Классика','svoi'],['Узкие','grey'],['В пол','barnfamily']],
  porch:[['Без навеса'],['Крыльцо','individual'],['С козырьком','barn68'],['Веранда','dachnik64'],['Терраса','barn611']],
  terrace:[['Нет'],['Слева','timba'],['Справа','sapfir']]
}
export function builderKey(c){
  return 'my'+[c.width/50,c.depth/50,c.levels,c.roof,c.windows,c.porch,c.terrace].map(v=>v.toString(36)).join('')
}
export function ownHouse(id){
  if(!/^my[8-s][8-s][12][0-4][0-3][0-4][0-2]$/.test(id))return null
  const [ww,dd,levels,roof,windows,porch,terrace]=[...id.slice(2)].map(s=>parseInt(s,36))
  const width=ww*50,depth=dd*50,w=width/100,d=depth/100,up=levels===2
  const custom={width,depth,levels,roof,windows,porch,terrace}
  const type=['gable','gable','hip','flat','cross'][roof]
  const rise=roof===3 ? .18 : Math.min(3.35,(roof===4?d:roof===2?Math.min(w,d):w)*[.27,.31,.25,0,.24][roof])
  const h=up?(roof<2?5.25:6.25):3.52
  const kind=['f','w','r','v'][windows]
  const pos=w<5?18:23
  const pair=(k,at=pos)=>k+at+k+(100-at)
  const upper=up?'/'+pair(windows===0&&roof<2?'t':kind):''
  const side=pair(windows===2?'r':'w',25)+(up?'/'+pair('w',25):'')
  const front=kind+pos+'d50'+kind+(100-pos)+upper
  const back=pair(windows===0&&!up?'p':kind)+upper
  const main=body(w,d,type,h,rise,[front,side,back,side],0,0,{tight:roof===0})
  const decks=[deck(0,0,Math.min(2.15,w),.92,'open')]
  if(porch===1)decks[0]=deck(0,0,Math.min(3.75,w),1.85,'truss')
  if(porch===2)decks[0]=deck(0,0,2.52,1.58,'shed')
  if(porch===3)decks[0]=deck(0,0,w,2,roof<2&&!up?'span':'shed',0,{bars:true,truss:roof<2&&!up})
  if(porch===4)decks[0]=deck(0,0,w,3,'open',0,{wide:true})
  if(terrace)decks.push(deck(terrace===1?3:1,0,Math.min(d,6),2.75,'shed',0,{screen:true}))
  const design=home(main,'barn',decks,{angle:.56})
  // Yard collisions use the same metre-based blocks as the exterior.
  designs[id]=design
  const start={...defaults,roof:['seam',4],guard:false}
  return {id,custom,name:'Свой дом',file:'Studio-'+id,dimensions:metres(width)+'×'+metres(depth),
    area:square(width*depth*levels),floors:up?'2 этажа':'1 этаж',floorCount:levels,bedrooms:'Свой проект',
    trim:'Антрацит',zones:{front:'Передняя и задняя',side:'Боковые стены'},plans:[],planNames:[],views:[],
    start,design,camera:design.camera,url:'https://ddomst.ru/projects'}
}
