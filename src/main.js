import '@fontsource-variable/onest'
import '@fontsource-variable/caveat'
import {emptyPlot,encodePlot,untouched,place,arrange,fits} from './plot.js'
import {yardPanel} from './yard-panel.js'
import {scenery} from './landscape.js'
import './style.css'
import './picker.css'
import './workshop.css'
import {createWorkshop,printPlans} from './workshop.js'
import {builderKey,starter,ownHouse} from './creative.js'
import {showCatalog,showViews} from './picker.js'
import {makeTextures} from './textures.js'
import {createViewer} from './viewer.js'
import {createPanel} from './panel.js'
import {encode,summary} from './catalog.js'
import {projects,defaultProject,titleFor,statsFor,projectCode,readProject} from './projects.js'
import {icon} from './icons.js'
import {createGame} from './game.js'
import {createLanding,rememberRecent} from './landing.js'

const isHome=()=>['','#home','#gifts','#tools'].includes(location.hash)
const onLanding=()=>document.body.classList.contains('landing')
const $=selector=>document.querySelector(selector)
const action=id=>$('[data-action="'+id+'"]')
const press=(id,value)=>action(id).setAttribute('aria-pressed',String(value))
const dialog=$('#modal')
const initial=readProject(location.hash.slice(1))
let project=initial?.project||defaultProject
const state=initial?.settings||{...project.start}
const selections=new Map()
let plot=initial?.plot||emptyPlot(),editing=false,selected=-1
let evening=!!initial?.evening
const landscape=scenery($('#scenery'),$('.stage'))
let workshop,ownCode=''
const currentCode=()=>projectCode(project,state,evening,plot,workshop?.edits,workshop?.page)
const storage='ddomst.custom.v1'
try{ownCode=localStorage.getItem(storage)||''}catch{}
function rememberCustom(){
  if(!project.custom)return
  ownCode=currentCode()
  try{localStorage.setItem(storage,ownCode)}catch{}
}
let panel,viewer,toastTimer,prior
const fileUrl=location.protocol==='file:'
const asset=file=>window.BARN_ASSETS?.[file]||'./'+file
document.querySelectorAll('[data-icon]').forEach(i=>i.replaceWith(document.createRange().createContextualFragment(icon(i.dataset.icon))))
const yard=yardPanel($('#yard-panel'),asset,changeYard)
let yardHistory=[],variant=0
function drawYard(){
  landscape(evening,plot)
  viewer?.landscape(plot,editing,selected)
  if(editing)yard.render(plot,evening,selected,yardHistory.length>0)
}
function closeWorkshop(write=true){
  if(!workshop?.page)return
  workshop.show('')
  $('#panel').hidden=false
  viewer?.fit()
  if(write)update()
}
function editYard(value){
  closeWorkshop()
  editYardInternal(value)
}
function editYardInternal(value){
  if(value&&!$('#floor').hidden)mode(false)
  editing=value
  if(!value)selected=-1
  press('house',!value)
  press('yard',value)
  $('#panel').hidden=value
  $('#yard-panel').hidden=!value
  $('#toast').hidden=true
  drawYard()
}
function changeYard(action,value){
  if(!editing)return
  if(!$('#floor').hidden)mode(false)
  if(action==='day'||action==='night')return lighting(action==='night')
  const count=plot.items.length
  if(['select','next','previous'].includes(action)){
    selected=action==='select'?value:(selected+(action==='next'?1:-1)+count)%count
    drawYard()
    return
  }
  const last={plot,selected}
  const next={...plot,items:plot.items.slice()}
  const current=plot.items[selected]
  if(action==='back'){
    if(!yardHistory.length)return
    const saved=yardHistory.pop()
    plot=saved.plot
    selected=saved.selected
  }else{
    if(action==='summer'||action==='winter')next.winter=action==='winter'
    if(action==='place')next.bg=value
    if(action==='clear'){
      next.items=[]
      selected=-1
    }
    if(action==='arrange'){
      next.items=arrange(project.id,variant++)
      selected=-1
    }
    if(action==='item'||action==='copy'){
      const created=place(project.id,next.items,action==='copy'?current.type:value,action==='copy'?[current.x,current.z]:undefined)
      if(!created)return toast('Нет свободного места для предмета')
      if(action==='copy')created.turn=current.turn
      selected=next.items.push(created)-1
    }
    if(action==='rotate')next.items[selected]={...current,turn:(current.turn+1)%8}
    if(action==='remove'){
      next.items.splice(selected,1)
      selected=-1
    }
    if(action==='move')next.items[selected]=value
    if(encodePlot(next)!==encodePlot(plot)){
      yardHistory.push(last)
      if(yardHistory.length>60)yardHistory.shift()
    }
    plot=next
  }
  $('#toast').hidden=true
  drawYard()
  update()
}
function toast(message,undo=false){
  clearTimeout(toastTimer)
  $('#toast').innerHTML=message+(undo?'<button data-action="undo">Отменить</button>':'')
  $('#toast').hidden=false
  toastTimer=setTimeout(()=>$('#toast').hidden=true,4200)
}
function update(push=false){
  viewer?.update(state)
  try{
    rememberCustom()
    const code=push&&!workshop.page&&!workshop.edits&&untouched(plot)&&encode(state)===encode(project.start)?project.id+(evening?'~v':''):currentCode()
    const method=push?'pushState':'replaceState'
    history[method](null,'','#'+code)
    rememberRecent(code)
  }catch{}
}

function detailStats(){
  const info=statsFor(project)
  if(workshop?.edits||project.custom){
    const n=workshop.plans.reduce((sum,g)=>sum+Object.keys(g.labels).length,0)
    const word=n%100>=11&&n%100<=14?'помещений':n%10===1?'помещение':[2,3,4].includes(n%10)?'помещения':'помещений'
    info[2]=n+' '+word
  }
  return info
}
function stats(project,live=false){
  const marks=['area','Layers',live&&(project.custom||workshop.edits)?'plan':'BedDouble']
  return (live?detailStats():statsFor(project)).map((text,index)=>'<span>'+icon(marks[index],18)+text+'</span>').join('')
}
function updateStats(){
  $('.details .stats').innerHTML=stats(project,true)
}
function describe(){
  document.title=titleFor(project)+' — Доступный дом СТ Студия'
  $('.details h1').innerHTML=project.name+' <span class="dimensions">'+project.dimensions+'<span class="unit"> м</span></span>'
  document.body.classList.toggle('long-title',titleFor(project).length>=19)
  document.body.classList.toggle('long-name',project.name.length>=13)
  for(const [i,key] of ['first','second','third'].entries()){
    action(key).hidden=i>=project.plans.length
    action(key).textContent=project.planNames[i]||''
  }
  action('sources').lastChild.textContent=project.views.length?'Фасады':'Обложка'
  $('#floor .modes').hidden=project.plans.length===1
  $('#floor').classList.toggle('single',project.plans.length===1)
  document.body.dataset.project=project.id
}
function catalog(){
  showCatalog(dialog,onLanding()?null:project,show,asset,stats)
}
function loadProject(next,settings,push=false,requestedPlot,edits,view){
  const oldDrawing=workshop?.edits
  closeWorkshop(false)
  if(next.custom||view)mode(false)
  if(dialog.open)dialog.close()
  const changed=next!==project
  if(changed&&!project.custom)selections.set(project.id,{settings:{...state},plot,edits:oldDrawing})
  project=next
  const remembered=selections.get(project.id)
  delete state.carport
  Object.assign(state,settings||remembered?.settings||project.start)
  plot=requestedPlot||(settings?emptyPlot():remembered?.plot||{...plot,items:[]})
  selected=-1
  yardHistory=[]
  prior=null
  $('#toast').hidden=true
  describe()
  $('#plan').removeAttribute('src')
  if(!$('#floor').hidden)floor(1)
  viewer?.choose(project)
  drawYard()
  panel?.reset(project)
  workshop.load(project,settings?edits:remembered?.edits,view)
  updateStats()
  if(editing&&!view){press('house',false);press('yard',true)}
  if(push)update(true)
  else viewer?.update(state)
}
function choose(button){
  const next=projects[button.dataset.project]
  if(onLanding())return location.replace('#'+next.id)
  if(next===project)return dialog.close()
  loadProject(next,null,true)
}
function prepare(){
  if(editing)editYardInternal(false)
  if(!$('#floor').hidden)mode(false)
  viewer?.stop()
  $('#toast').hidden=true
}
function replaceShell(next){
  project=next
  const items=[]
  for(const item of plot.items){
    if(fits(next.id,items,item))items.push(item)
    else{
      const moved=place(next.id,items,item.type,[item.x,item.z])
      if(moved)moved.turn=item.turn
    }
  }
  plot={...plot,items}
  selected=-1
  yardHistory=[]
  prior=null
  describe()
  viewer?.choose(next)
  drawYard()
  panel?.reset(project)
}
function reference(i){
  const url=asset(project.plans[i])
  show(project.name+' · '+project.planNames[i],'<div class="plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб плана"><img src="'+url+'" alt="Исходный план"></button></div>','enlarged')
}
function enter(page){
  workshop.show(page)
  update()
}
function startHouse(){
  if(dialog.open)dialog.close()
  const p=ownHouse(builderKey(starter))
  loadProject(p,{...p.start},true,emptyPlot(),null,'b')
}
function newHouse(){
  if(onLanding())return location.replace('#create')
  if(!ownCode||!readProject(ownCode)?.project.custom)return startHouse()
  if(dialog.open)dialog.close()
  show('Свой дом','<p>В этом браузере есть свой проект. Новый дом заменит его черновик. Для хранения нескольких вариантов сохраните ссылки на них.</p>'+
    '<div class="modal-actions"><button class="btn secondary" data-action="blank">С нуля</button><button class="btn primary" data-action="resume">Продолжить</button></div>')
}
workshop=createWorkshop({asset,change:()=>{updateStats();update()},replace:replaceShell,prepare,reference,toast})
describe()
workshop.load(project,initial?.plans,initial?.view)
updateStats()
function lighting(value,write=true){
  evening=value
  document.body.classList.toggle('evening',value)
  press('day',!value)
  press('dusk',value)
  viewer?.light(value)
  drawYard()
  if(write)update()
}
function angles(open){
  $('#angles-menu').hidden=!open
  action('angles').setAttribute('aria-expanded',String(open))
}
lighting(evening,false)
if(initial?.plot&&!initial.view)editYard(true)

function auto(active){
  const btn=action('spin')
  btn.firstChild.replaceWith(document.createRange().createContextualFragment(icon(active?'Pause':'Rotate3D')))
  btn.dataset.tip=active?'Остановить':'Автовращение'
  btn.setAttribute('aria-label',btn.dataset.tip)
  press('spin',active)
}
function mode(plans){
  if(plans&&editing)editYard(false)
  if(plans)$('#toast').hidden=true
  $('#floor').hidden=!plans
  $('.dock').hidden=plans
  document.body.classList.toggle('plan-mode',plans)
  press('plans',plans)
  press('three',!plans)
  if(plans){
    viewer?.stop()
    if(!$('#plan').src)floor(1)
  }else viewer?.fit()
}
function floor(index){
  if(!project.plans[index-1])return
  $('#plan').src=asset(project.plans[index-1])
  $('#plan').alt=project.planNames[index-1]+' · '+project.name
  press('third',index===3)
  press('first',index===1)
  press('second',index===2)
}
function expand(value){
  document.body.classList.toggle('expanded',value)
  action('expand').innerHTML=icon(value?'Minimize':'Maximize')
  action('expand').dataset.tip=value?'Свернуть':'Развернуть'
  action('expand').setAttribute('aria-label',action('expand').dataset.tip)
  viewer?.fit()
}
function show(title,html,extra=''){
  viewer?.stop()
  dialog.className=extra
  dialog.innerHTML='<div class="modal-head"><h2 id="modal-heading">'+title+'</h2><button class="close" data-action="close" aria-label="Закрыть">'+icon('X')+'</button></div>'+html
  dialog.showModal()
  dialog.scrollTop=0
}
function sharing(){
  if(fileUrl){
    show('Поделиться проектом','<p>Сохраните изображение с выбранными материалами или отправьте код проекта вместе с файлом конструктора.</p>'+
      '<label>Код проекта</label><input id="url" aria-label="Код проекта" value="'+currentCode()+'">'+
      '<div class="modal-actions"><button class="btn secondary" data-action="import">Применить код</button><button class="btn primary" data-action="copy">'+icon('Copy',18)+'Копировать</button></div>')
    return
  }
  show('Поделиться проектом','<p>По ссылке откроется дом «'+project.name+'» с планировкой, отделкой, участком и освещением.</p>'+
    '<input id="url" readonly aria-label="Ссылка на проект"><button class="btn primary" data-action="copy">'+icon('Copy',18)+'Скопировать ссылку</button>')
  $('#url').value=location.href.split('#')[0]+'#'+currentCode()
}
async function copy(){
  const url=$('#url')
  url.select()
  try{
    await navigator.clipboard.writeText(url.value)
  }catch{
    if(!document.execCommand('copy')){
      action('copy').innerHTML='Скопируйте выделенный текст'
      return
    }
  }
  action('copy').innerHTML=icon('Check')+'Скопировано'
}
function save(){
  const plans=workshop.edits||((workshop.page||project.custom)?workshop.plans:null)
  const snapshot=viewer?.capture()
  show('Сохранить проект','<div class="doc">'+
    '<div class="doc-title"><div><strong>Доступный дом СТ Студия</strong><h3>'+titleFor(project)+'</h3><span>'+detailStats().join(' · ')+'</span></div><img src="'+asset('logo.svg')+'" width="95" alt="Доступный Дом СТ"></div>'+
    (snapshot?'<img class="snapshot" src="'+snapshot+'" alt="Выбранный вариант отделки дома">':'')+
    '<dl>'+summary(state,project).map(([label,desc])=>'<div><dt>'+label+'</dt><dd>'+desc+'</dd></div>').join('')+'</dl>'+
    '<p class="note">Форма дома, цвета и фактуры показаны ориентировочно. Сверяйте размеры с чертежами проекта. Уточните доступность отделки в «Доступный Дом СТ».</p>'+
    (project.custom?'':'<a href="'+project.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+icon('ArrowUpRight',16)+'</a>')+
    (plans?printPlans(plans):'')+'</div>'+
    '<div class="modal-actions"><button class="btn secondary" data-action="print">'+icon('Printer',18)+'Печать / PDF</button>'+
    (snapshot?'<button class="btn primary" data-action="jpeg">'+icon('Download',18)+'Скачать JPG</button>':'')+'</div>','save')
}
async function jpeg(){
  const img=$('.snapshot'),logo=$('.doc-title img')
  await Promise.all([img.decode(),logo.decode(),document.fonts.ready])
  const canvas=document.createElement('canvas')
  canvas.width=1760
  canvas.height=2210
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='white'
  ctx.fillRect(0,0,canvas.width,canvas.height)
  function write(txt,x,y,size,weight=600,color='#212922',align='left'){
    ctx.fillStyle=color
    ctx.font=weight+' '+size+'px "Onest Variable", sans-serif'
    ctx.textAlign=align
    ctx.fillText(txt,x,y)
  }
  write(titleFor(project),80,119,titleFor(project).length>27?56:68,800)
  write(detailStats().join('   ·   '),80,180,35,500)
  ctx.drawImage(logo,1434,60,246,123)
  ctx.drawImage(img,80,240,1600,1050)
  const rows=summary(state,project)
  rows.forEach(([name,desc],i)=>{
    const y=1370+i*730/rows.length
    write(name,80,y,34,500,'#535857')
    write(desc,1680,y,34,700,'#202623','right')
    ctx.fillStyle='#e5e9e6'
    ctx.fillRect(80,y+22,1600,2)
  })
  write('Доступный дом СТ Студия',80,2141,32,735,'#076349')
  write('Цвета и фактуры ориентировочные',860,2141,27,500,'#646767','center')
  const code=workshop.edits||project.custom||workshop.page?'Планировка в PDF':currentCode()
  if(code.length>29){
    ctx.fillStyle='#646767'
    ctx.font='500 23px "Onest Variable", sans-serif'
    ctx.textAlign='right'
    const lines=code.match(/.{1,34}/g)
    lines.forEach((line,i)=>ctx.fillText(line,1680,2104+26*i))
  }else write(code,1680,2141,27,500,'#646767','right')
  const link=document.createElement('a')
  link.download=project.file+'-'+encode(state)+(evening?'-vecher':'')+'.jpg'
  link.href=canvas.toDataURL('image/jpeg',.946)
  link.click()
}
function bigplan(){
  const plan=$('#plan')
  show(plan.alt,'<div class="plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб плана"><img src="'+plan.src+'" alt="'+plan.alt+'"></button></div>','enlarged')
}
function sizeplan(){
  const box=$('.plan-scroll')
  const large=box.classList.toggle('zoomed')
  if(large){
    box.scrollLeft=(box.scrollWidth-box.clientWidth)/2
    box.scrollTop=(box.scrollHeight-box.clientHeight)*(box.classList.contains('source-image') ? .68 : .5)
  }
}
const actions={
  create:newHouse,blank:startHouse,resume:()=>{
    const saved=readProject(ownCode)
    if(!saved?.project.custom)return startHouse()
    lighting(!!saved.evening,false)
    loadProject(saved.project,saved.settings,true,saved.plot||emptyPlot(),saved.plans,saved.view||'b')
  },
  outside:()=>{if(project.custom)enter('b');else editYard(false)},
  edit:()=>enter('1'),construct:()=>enter('b'),
  editplan:()=>enter(project.floorCount===2&&action('second').getAttribute('aria-pressed')==='true'?'2':'1'),
  house:()=>{editYard(false);mode(false)},yard:()=>editYard(true),
  day:()=>lighting(false),dusk:()=>lighting(true),
  angles:()=>angles($('#angles-menu').hidden),
  angle:button=>{
    viewer?.angle(button.dataset.angle)
    angles(false)
    action('angles').focus({preventScroll:true})
  },
  projects:catalog,choose,bigplan,sizeplan,third:()=>floor(3),
  sources:()=>showViews(dialog,project,show,asset),
  three:()=>mode(false),plans:()=>{if(project.custom)return enter('1');closeWorkshop();mode(true)},first:()=>floor(1),second:()=>floor(2),
  spin:()=>viewer?.rotate(),more:()=>viewer?.zoom(1.2),less:()=>viewer?.zoom(1/1.2),
  home:()=>viewer?.reset(),expand:()=>expand(!document.body.classList.contains('expanded')),
  share:sharing,copy,save,jpeg,print:()=>window.print(),close:()=>dialog.close(),
  import:()=>{
    const parsed=readProject($('#url').value.trim())
    if(!parsed){$('#url').setCustomValidity('Проверьте код проекта');$('#url').reportValidity();return}
    lighting(!!parsed.evening,false)
    loadProject(parsed.project,parsed.settings,true,parsed.plot,parsed.plans,parsed.view)
    mode(false)
  },
  reset:()=>{
    if(workshop.page&&workshop.page!=='b')return $('#workshop [data-tool=reset]').click()
    prior={settings:{...state},plot,evening}
    plot=emptyPlot()
    selected=-1
    yardHistory=[]
    lighting(false,false)
    Object.assign(state,project.start)
    $('#toast').hidden=true
    panel?.reset()
    update()
    mode(false)
    viewer?.reset()
    toast('Исходные настройки восстановлены',encode(prior.settings)!==encode(project.start)||!untouched(prior.plot)||prior.evening)
  },
  undo:()=>{
    Object.assign(state,prior.settings)
    plot=prior.plot
    selected=-1
    lighting(prior.evening,false)
    panel?.reset()
    update()
    $('#toast').hidden=true
  }
}
document.addEventListener('click',e=>{
  if(!e.target.closest('.angles'))angles(false)
  const target=e.target.closest('[data-action]')
  if(target)actions[target.dataset.action]?.(target)
})
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return
  const b=dialog.getBoundingClientRect()
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('#angles-menu').hidden){
    angles(false)
    action('angles').focus()
  }else if(e.key==='Escape'&&!dialog.open)expand(false)
})
dialog.addEventListener('close',()=>{
  if(location.hash!=='#catalog')return
  if(onLanding())history.back()
  else history.replaceState(null,'','#'+currentCode())
})
let landing,game,started=false
function showGame(){
  if(dialog.open)dialog.close()
  viewer?.stop()
  closeWorkshop(false)
  expand(false)
  angles(false)
  landing?.hide()
  document.body.classList.add('landing')
  $('#landing').hidden=true
  $('#game').hidden=false
  game??=createGame($('#game'),asset)
  game.show()
}
function showHome(){
  if(dialog.open)dialog.close()
  viewer?.stop()
  closeWorkshop(false)
  expand(false)
  angles(false)
  document.body.classList.add('landing')
  landing??=createLanding($('#landing'),asset)
  landing.show()
}
window.addEventListener('hashchange',()=>{
  if(location.hash==='#game')return showGame()
  if(!$('#game').hidden){
    game.hide()
    $('#game').hidden=true
    $('#landing').hidden=false
  }
  if(isHome())return showHome()
  const fromHome=onLanding()
  // Keep the landing under the picker until the visitor chooses a house.
  if(fromHome&&location.hash==='#catalog')return catalog()
  if(fromHome){
    landing?.hide()
    document.body.classList.remove('landing')
    mode(false)
  }
  if(location.hash==='#catalog'){
    startEditor()
    return catalog()
  }
  const parsed=readProject(location.hash.slice(1))
  if(!!parsed?.evening!==evening)lighting(!!parsed?.evening,false)
  if(parsed)loadProject(parsed.project,parsed.settings,false,parsed.plot,parsed.plans,parsed.view)
  else loadProject(defaultProject,defaultProject.start)
  if(!parsed?.view)editYard(!!parsed?.plot)
  if(fromHome&&location.hash==='#create'&&readProject(ownCode)?.project.custom)newHouse()
  startEditor()
})
async function init(){
  const textures=await makeTextures()
  if(onLanding()){started=false;return}
  panel=createPanel($('#panel'),textures.swatch,state,project,(key,value)=>{
    $('#toast').hidden=true
    state[key]=value
    if(!$('#floor').hidden)mode(false)
    update()
  })
  viewer=createViewer($('#view'),textures,auto,project,changeYard)
  viewer.light(evening)
  drawYard()
  viewer.update(state)
  $('#loading').hidden=true
}
function startEditor(){
  if(project.custom&&!ownCode)rememberCustom()
  if(started)return
  started=true
  init().catch(error=>{
    started=false
    console.error(error)
    $('#loading').innerHTML='Не удалось открыть 3D-модель. Проверьте поддержку WebGL 2 и обновите страницу.'
  })
}
if(location.hash==='#game')showGame()
else if(isHome())showHome()
else{
  if(location.hash==='#catalog')catalog()
  startEditor()
}
