import '@fontsource-variable/manrope'
import './style.css'
import {makeTextures} from './textures.js'
import {createViewer} from './viewer.js'
import {createPanel} from './panel.js'
import {defaults,encode,decode,summary,projectUrl} from './catalog.js'
import {icon} from './icons.js'

const $=selector=>document.querySelector(selector)
const action=id=>$('[data-action="'+id+'"]')
const press=(id,value)=>action(id).setAttribute('aria-pressed',String(value))
const dialog=$('#modal')
const state=decode(location.hash.substring(1))||{...defaults}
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
function update(){
  viewer?.update(state)
  try{history.replaceState(null,'','#'+encode(state))}catch{}
}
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
  $('.view-tools').hidden=plans
  press('plans',plans)
  press('three',!plans)
  if(plans){
    viewer?.stop()
    if(!$('#plan').src)floor(1)
  }else viewer?.fit()
}
function floor(index){
  $('#plan').src=asset('plan-'+index+'.jpg')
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
      '<label>Код проекта</label><input id="url" aria-label="Код проекта" value="'+encode(state)+'">'+
      '<div class="modal-actions"><button class="btn secondary" data-action="import">Применить код</button><button class="btn primary" data-action="copy">'+icon('Copy',18)+'Копировать</button></div>')
    return
  }
  show('Поделиться проектом','<p>По ссылке откроется «Барн 6×9» со всеми выбранными материалами и цветами.</p>'+
    '<input id="url" readonly aria-label="Ссылка на проект"><button class="btn primary" data-action="copy">'+icon('Copy',18)+'Скопировать ссылку</button>')
  $('#url').value=location.href.split('#')[0]+'#'+encode(state)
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
    '<div class="doc-title"><div><h3>Барн 6×9 м</h3><span>96,1 м² · 2 этажа · 3 спальни</span></div><img src="'+asset('logo.svg')+'" width="95" alt="Доступный Дом СТ"></div>'+
    (snapshot?'<img class="snapshot" src="'+snapshot+'" alt="Выбранный вариант отделки дома">':'')+
    '<dl>'+summary(state).map(([label,desc])=>'<div><dt>'+label+'</dt><dd>'+desc+'</dd></div>').join('')+'</dl>'+
    '<p class="note">Модель построена по материалам каталога. Цвета и фактуры показаны ориентировочно. Уточните доступность отделки в «Доступный Дом СТ».</p>'+
    '<a href="'+projectUrl+'" target="_blank" rel="noopener">Проект на ddomst.ru '+icon('ArrowUpRight',16)+'</a></div>'+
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
    ctx.font=weight+' '+size+'px "Manrope Variable", sans-serif'
    ctx.textAlign=align
    ctx.fillText(txt,x,y)
  }
  write('Барн 6×9 м',80,119,68,800)
  write('96,1 м²   ·   2 этажа   ·   3 спальни',80,180,35,500)
  ctx.drawImage(logo,1434,60,246,123)
  ctx.drawImage(img,80,240,1600,1050)
  summary(state).forEach(([name,desc],i)=>{
    const y=1370+i*73
    write(name,80,y,34,500,'#535857')
    write(desc,1680,y,34,700,'#202623','right')
    ctx.fillStyle='#e5e9e6'
    ctx.fillRect(80,y+22,1600,2)
  })
  write('ddomst.ru',80,2141,38,800,'#06824a')
  write('Цвета и фактуры ориентировочные',860,2141,27,500,'#646767','center')
  write(encode(state),1680,2141,27,500,'#646767','right')
  const link=document.createElement('a')
  link.download='Barn-6x9-'+encode(state)+'.jpg'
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
  bigplan,sizeplan,
  three:()=>mode(false),plans:()=>mode(true),first:()=>floor(1),second:()=>floor(2),
  spin:()=>viewer?.rotate(),more:()=>viewer?.zoom(1.2),less:()=>viewer?.zoom(1/1.2),
  home:()=>viewer?.reset(),expand:()=>expand(!document.body.classList.contains('expanded')),
  share:sharing,copy,save,jpeg,print:()=>window.print(),close:()=>dialog.close(),
  import:()=>{
    const parsed=decode($('#url').value.trim())
    if(!parsed){$('#url').setCustomValidity('Проверьте код проекта');$('#url').reportValidity();return}
    Object.assign(state,parsed)
    update()
    panel.reset()
    dialog.close()
    mode(false)
  },
  reset:()=>{
    prior={...state}
    Object.assign(state,defaults)
    $('#toast').hidden=true
    panel?.reset()
    update()
    mode(false)
    viewer?.reset()
    toast('Исходные настройки восстановлены',encode(prior)!==encode(defaults))
  },
  undo:()=>{
    Object.assign(state,prior)
    panel?.reset()
    update()
    $('#toast').hidden=true
  }
}
document.addEventListener('click',e=>{
  const target=e.target.closest('[data-action]')
  if(target)actions[target.dataset.action]?.()
})
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return
  const b=dialog.getBoundingClientRect()
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!dialog.open)expand(false)
})
window.addEventListener('hashchange',()=>{
  const parsed=decode(location.hash.slice(1))
  if(parsed){Object.assign(state,parsed);panel?.reset();viewer?.update(state)}
})
async function init(){
  const textures=await makeTextures()
  panel=createPanel($('#panel'),textures.swatch,state,(key,value)=>{
    $('#toast').hidden=true
    state[key]=value
    if(!$('#floor').hidden)mode(false)
    update()
  })
  viewer=createViewer($('#view'),textures,auto)
  viewer.update(state)
  $('#loading').hidden=true
}
init().catch(error=>{
  console.error(error)
  $('#loading').innerHTML='Не удалось открыть 3D-модель. Проверьте поддержку WebGL 2 и обновите страницу.'
})
