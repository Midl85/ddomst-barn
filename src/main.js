import '@fontsource-variable/onest'
import '@fontsource-variable/caveat'
import {scenery} from './landscape.js'
import './style.css'
import {makeTextures} from './textures.js'
import {createViewer} from './viewer.js'
import {createPanel} from './panel.js'
import {encode,summary} from './catalog.js'
import {projects,defaultProject,titleFor,statsFor,projectCode,readProject} from './projects.js'
import {icon} from './icons.js'

const $=selector=>document.querySelector(selector)
const action=id=>$('[data-action="'+id+'"]')
const press=(id,value)=>action(id).setAttribute('aria-pressed',String(value))
const dialog=$('#modal')
const initial=readProject(location.hash.slice(1))
let project=initial?.project||defaultProject
const state=initial?.settings||{...project.start}
const selections=new Map()
let evening=!!initial?.evening
const landscape=scenery($('#scenery'),$('.stage'))
const currentCode=()=>projectCode(project,state,evening)
let panel,viewer,toastTimer,prior
const fileUrl=location.protocol==='file:'
const asset=file=>window.BARN_ASSETS?.[file]||'./'+file
document.querySelectorAll('[data-icon]').forEach(i=>i.replaceWith(document.createRange().createContextualFragment(icon(i.dataset.icon))))
function toast(message,undo=false){
  clearTimeout(toastTimer)
  $('#toast').innerHTML=message+(undo?'<button data-action="undo">Отменить</button>':'')
  $('#toast').hidden=false
  toastTimer=setTimeout(()=>$('#toast').hidden=true,4200)
}
function update(push=false){
  viewer?.update(state)
  try{
    const code=push&&encode(state)===encode(project.start)?project.id+(evening?'~v':''):currentCode()
    const method=push?'pushState':'replaceState'
    history[method](null,'','#'+code)
  }catch{}
}

function stats(project){
  const marks=['area','Layers','BedDouble']
  return statsFor(project).map((text,index)=>'<span>'+icon(marks[index],18)+text+'</span>').join('')
}
function describe(){
  document.title=titleFor(project)+' — Доступный дом СТ Студия'
  $('.details h1').innerHTML=project.name+' '+project.dimensions+'<span class="unit"> м</span>'
  $('.details .stats').innerHTML=stats(project)
  $('#floor .modes').hidden=project.plans.length===1
  $('#floor').classList.toggle('single',project.plans.length===1)
  document.body.dataset.project=project.id
}
function catalog(){
  const cards=Object.values(projects).map(p=>{
    const current=p===project
    return '<button class="project-card" data-action="choose" data-project="'+p.id+'" aria-pressed="'+current+'">'+
      '<img src="'+asset(p.cover)+'" alt="">'+
      (current?'<span class="selected">'+icon('Check',14)+'Выбран</span>':'')+
      '<span class="name">'+titleFor(p)+'</span><span class="stats">'+stats(p)+'</span></button>'
  })
  show('Выберите дом','<div class="project-cards">'+cards.join('')+'</div>','catalog')
}
function loadProject(next,settings,push=false){
  if(dialog.open)dialog.close()
  const changed=next!==project
  if(changed)selections.set(project.id,{...state})
  project=next
  Object.assign(state,settings||selections.get(project.id)||project.start)
  prior=null
  $('#toast').hidden=true
  describe()
  $('#plan').removeAttribute('src')
  if(!$('#floor').hidden)floor(1)
  viewer?.choose(project)
  panel?.reset(project)
  if(push)update(true)
  else viewer?.update(state)
}
function choose(button){
  const next=projects[button.dataset.project]
  if(next===project)return dialog.close()
  loadProject(next,null,true)
}
describe()
function lighting(value,write=true){
  evening=value
  document.body.classList.toggle('evening',value)
  press('day',!value)
  press('dusk',value)
  landscape(value)
  viewer?.light(value)
  if(write)update()
}
function angles(open){
  $('#angles-menu').hidden=!open
  action('angles').setAttribute('aria-expanded',String(open))
}
if(evening)lighting(true,false)

function auto(active){
  const btn=action('spin')
  btn.firstChild.replaceWith(document.createRange().createContextualFragment(icon(active?'Pause':'Rotate3D')))
  btn.dataset.tip=active?'Остановить':'Автовращение'
  btn.setAttribute('aria-label',btn.dataset.tip)
  press('spin',active)
}
function mode(plans){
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
  $('#plan').alt=index===1?'План первого этажа':'План второго этажа'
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
  show('Поделиться проектом','<p>По ссылке откроется дом «'+project.name+'» со всеми выбранными материалами и цветами.</p>'+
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
  const snapshot=viewer?.capture()
  show('Сохранить проект','<div class="doc">'+
    '<div class="doc-title"><div><strong>Доступный дом СТ Студия</strong><h3>'+titleFor(project)+'</h3><span>'+statsFor(project).join(' · ')+'</span></div><img src="'+asset('logo.svg')+'" width="95" alt="Доступный Дом СТ"></div>'+
    (snapshot?'<img class="snapshot" src="'+snapshot+'" alt="Выбранный вариант отделки дома">':'')+
    '<dl>'+summary(state,project).map(([label,desc])=>'<div><dt>'+label+'</dt><dd>'+desc+'</dd></div>').join('')+'</dl>'+
    '<p class="note">Модель построена по материалам каталога. Цвета и фактуры показаны ориентировочно. Уточните доступность отделки в «Доступный Дом СТ».</p>'+
    '<a href="'+project.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+icon('ArrowUpRight',16)+'</a></div>'+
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
  write(titleFor(project),80,119,68,800)
  write(statsFor(project).join('   ·   '),80,180,35,500)
  ctx.drawImage(logo,1434,60,246,123)
  ctx.drawImage(img,80,240,1600,1050)
  summary(state,project).forEach(([name,desc],i)=>{
    const y=1370+i*73
    write(name,80,y,34,500,'#535857')
    write(desc,1680,y,34,700,'#202623','right')
    ctx.fillStyle='#e5e9e6'
    ctx.fillRect(80,y+22,1600,2)
  })
  write('Доступный дом СТ Студия',80,2141,32,735,'#076349')
  write('Цвета и фактуры ориентировочные',860,2141,27,500,'#646767','center')
  write(currentCode(),1680,2141,27,500,'#646767','right')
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
    box.scrollTop=(box.scrollHeight-box.clientHeight)/2
  }
}
const actions={
  day:()=>lighting(false),dusk:()=>lighting(true),
  angles:()=>angles($('#angles-menu').hidden),
  angle:button=>{
    viewer?.angle(button.dataset.angle)
    angles(false)
    action('angles').focus({preventScroll:true})
  },
  projects:catalog,choose,bigplan,sizeplan,
  three:()=>mode(false),plans:()=>mode(true),first:()=>floor(1),second:()=>floor(2),
  spin:()=>viewer?.rotate(),more:()=>viewer?.zoom(1.2),less:()=>viewer?.zoom(1/1.2),
  home:()=>viewer?.reset(),expand:()=>expand(!document.body.classList.contains('expanded')),
  share:sharing,copy,save,jpeg,print:()=>window.print(),close:()=>dialog.close(),
  import:()=>{
    const parsed=readProject($('#url').value.trim())
    if(!parsed){$('#url').setCustomValidity('Проверьте код проекта');$('#url').reportValidity();return}
    lighting(!!parsed.evening,false)
    loadProject(parsed.project,parsed.settings,true)
    mode(false)
  },
  reset:()=>{
    prior={...state}
    Object.assign(state,project.start)
    $('#toast').hidden=true
    panel?.reset()
    update()
    mode(false)
    viewer?.reset()
    toast('Исходные настройки восстановлены',encode(prior)!==encode(project.start))
  },
  undo:()=>{
    Object.assign(state,prior)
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
window.addEventListener('hashchange',()=>{
  const parsed=readProject(location.hash.slice(1))
  if(!!parsed?.evening!==evening)lighting(!!parsed?.evening,false)
  if(parsed)loadProject(parsed.project,parsed.settings)
  else loadProject(defaultProject,defaultProject.start)
})
async function init(){
  const textures=await makeTextures()
  panel=createPanel($('#panel'),textures.swatch,state,project,(key,value)=>{
    $('#toast').hidden=true
    state[key]=value
    if(!$('#floor').hidden)mode(false)
    update()
  })
  viewer=createViewer($('#view'),textures,auto,project)
  viewer.light(evening)
  viewer.update(state)
  $('#loading').hidden=true
}
init().catch(error=>{
  console.error(error)
  $('#loading').innerHTML='Не удалось открыть 3D-модель. Проверьте поддержку WebGL 2 и обновите страницу.'
})
