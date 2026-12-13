import './landing.css'
import {winterTrim} from './new-year-art.js'
import {giftsMarkup,setupGifts} from './new-year.js'
import {icon} from './icons.js'
import {projects,projectCode,statsFor,readProject} from './projects.js'
import {paintLandscape} from './landscape.js'
import {makeTextures} from './textures.js'
import {demoFinish,demoPlot,openingAngle,createShowcase} from './showcase.js'

const demoCode=theme=>projectCode(projects.barn,demoFinish,theme==='night',demoPlot(theme==='winter'))
const scenes=[['day','Sun','День'],['night','Moon','Ночь'],['winter','Snowflake','Зима']]
const features=[
  ['plan','Планировка','Перетащите перегородку, разделите комнату на две или объедините соседние. Площадь помещений пересчитается сразу.','workshop','barn~e1','Изменить планировку'],
  ['facade','Отделка дома','Примерьте сайдинг, фасадную плитку или имитацию бруса. Подберите к ним цвет кровли, окон и подшивки свесов.','evening','barn~v','Подобрать отделку'],
  ['Trees','Участок','Посадите ели и яблони, поставьте качели, зажгите фонари. Посмотрите, как сад будет выглядеть в снегу.','yard',demoCode('day'),'Обустроить участок'],
  ['PencilRuler','Дом с нуля','Задайте размеры и этажность, выберите форму крыши, окна и веранду. Затем спланируйте комнаты на каждом этаже.','creative','create','Создать дом']
]
const answers=[
  ['С чего начать?', 'Откройте каталог и укажите площадь, этажность и число спален. Выберите дом и потяните за него мышью или пальцем, чтобы рассмотреть со всех сторон. Для своего проекта нажмите «Создать с нуля».'],
  ['Можно ли менять стены в готовом доме?', 'В редакторе планировки можно перемещать внутренние перегородки, добавлять и объединять комнаты. Внешний контур дома остаётся прежним. Если нужны другие размеры, начните проект с нуля.'],
  ['Как сохранить дом и показать близким?', 'В редакторе нажмите «Поделиться» и скопируйте ссылку. Она сохранит отделку, участок и изменения планировки. Через «Сохранить» можно скачать изображение или распечатать проект в PDF.'],
  ['Можно ли строить дом по такой планировке?', 'Это эскиз для обсуждения с проектировщиком. Расположение проёмов, лестниц, несущих конструкций и инженерных сетей нужно проверить перед строительством.']
]
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const motion=()=>reduced()?'instant':'smooth'
const company=`<a class="company-site" href="https://ddomst.ru/" target="_blank" rel="noopener">ddomst.ru ${icon('ArrowUpRight',16)}</a>`
const recentKey='ddomst.recent.v1'
export function rememberRecent(code){
  try{localStorage.setItem(recentKey,code)}catch{}
}

function cards(asset){
  const featured=['barn','timbaxl','sapfir','svoi','forester','viking','barnfamily','cozy','grey','timba','sirius','elba']
  return featured.map(id=>{
    const p=projects[id]
    return `<a class="house-card" href="#${id}">
      <div class="house-cover"><img loading="lazy" decoding="async" src="${asset(p.cover)}" alt="">
        <span>${icon('Box',16)} 3D</span></div>
      <h3>${p.name} <small>${p.dimensions} м</small>${icon('ArrowUpRight',21)}</h3>
      <div class="house-facts">${statsFor(p).map((text,i)=>`<span>${icon(['area','Layers','BedDouble'][i],17)}${text}</span>`).join('')}</div>
    </a>`
  }).join('')
}

export function createLanding(root,asset){
  const logo=document.querySelector('header .brand').outerHTML
  const $=selector=>root.querySelector(selector)
  const all=selector=>root.querySelectorAll(selector)
  root.innerHTML=`
    <div class="front-bar" role="banner">
      <div class="wrap">
        ${logo}
        <div class="front-links" role="navigation" aria-label="На главной" id="front-links">
          <button data-jump="gifts" class="ny-nav">${icon('Gift',18)}Подарки</button>
          <button data-jump="examples">Проекты домов</button>
          <button data-jump="tools">Возможности</button>
          <button data-jump="help">Как это работает</button>
          ${company}
        </div>
        <a class="front-start" href="#barn"><span>Открыть Студию</span>${icon('ArrowUpRight',19)}</a>
        <button class="front-menu" aria-label="Меню" aria-expanded="false" aria-controls="front-links">${icon('Menu',23)}</button>
      </div>
    </div>
    <div role="main">
      <section class="intro" data-theme="winter">
        <canvas class="front-forest" width="1728" height="864" aria-hidden="true"></canvas>
        <div class="draft-grid"></div>
        ${winterTrim()}
        <div class="wrap">
          <div class="front-copy">
            <div class="eyebrow">${icon('Snowflake',19)}Новый год 2027</div>
            <h1>Создайте дом<br><span>своей мечты<svg viewBox="0 0 360 25" aria-hidden="true">
              <path d="M2 19Q90 -1 236 4Q305 6 346 16Q364 20 351 21Q239 4 136 12Q58 16 6 24Q1 25 2 19Z" fill="currentColor"/>
              <path d="M92 21Q195 5 331 19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg></span></h1>
            <p>Выберите готовый проект или начните с нуля. Меняйте планировку, подбирайте отделку и обустраивайте участок в 3D.</p>
            <div class="front-actions">
              <a class="solid-link" href="#catalog">${icon('LayoutGrid')}Выбрать дом</a>
              <a class="light-link" href="#create">${icon('Plus',22)}Создать с нуля</a>
            </div>
            <button class="ny-invite" data-jump="gifts">
              <span class="ny-present">${icon('Gift',29)}</span>
              <span><b>Купоны до 100 000 ₽</b><small>Рулетка подарков · Демо</small></span>
              ${icon('ArrowRight',22)}
            </button>
          </div>
          <div class="demo">
            <div class="model-base">
              <div class="model-turn" role="group" aria-label="Модель дома Барн 6 на 9. Потяните в сторону или нажмите стрелку для вращения." tabindex="0">
                <img class="model-poster" draggable="false" src="${asset('home/winter.webp')}" fetchpriority="high" alt="Барн 6×9 с деревянным фасадом и елями во дворе">
                <canvas hidden aria-hidden="true"></canvas>
              </div>
              <button class="turn-note" aria-label="Повернуть дом">
                Покрутите дом
                <svg viewBox="0 0 92 44" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.1" aria-hidden="true">
                  <path d="M3 4C7 38 55 49 87 20M69 21Q86 19 88 17Q89 20 84 34"/>
                </svg>
              </button>
            </div>
            <div class="model-controls">
              <div class="scene-switch" role="group" aria-label="Вид участка">
                ${scenes.map(([id,symbol,name])=>`<button data-scene="${id}" aria-pressed="${id==='winter'}">${icon(symbol,18)}${name}</button>`).join('')}
                <button class="demo-spin" aria-label="Автовращение дома" aria-pressed="false"></button>
              </div>
              <a class="model-link" href="#${demoCode('winter')}" aria-label="Открыть Барн 6 на 9 в редакторе">Барн 6×9 ${icon('ArrowUpRight',18)}</a>
            </div>
          </div>
        </div>
      </section>

      ${giftsMarkup()}
      <section class="wrap examples" id="examples">
        <div class="front-row">
          <h2>Проекты домов</h2>
          <a class="more-houses" href="#catalog">Весь каталог <span>${Object.keys(projects).length}</span>${icon('ArrowRight',20)}</a>
          <div class="slide-control">
            <button data-slide-home="-1" aria-label="Предыдущие дома">${icon('ChevronLeft')}</button>
            <button data-slide-home="1" aria-label="Следующие дома">${icon('ChevronRight')}</button>
          </div>
        </div>
        <div class="house-list">${cards(asset)}</div>
      </section>

      <section id="tools">
        <div class="wrap">
          <div>
            <h2>Возможности Студии</h2>
            <div class="feature-list">${features.map(([symbol,name,desc,,code,link],i)=>`
              <div class="tool-item">
                <button aria-controls="feature-${i}" data-feature="${i}">${icon(symbol,23)}${name}${icon('ChevronDown',19)}</button>
                <div id="feature-${i}" hidden><p>${desc}</p>
                  <a href="#${code}">${link}${icon('ArrowRight',19)}</a>
                </div>
              </div>`).join('')}
            </div>
          </div>
          <a class="feature-image"><img loading="lazy" alt=""></a>
        </div>
      </section>
      <section class="wrap" id="help">
        <h2>Как это работает</h2>
        <div>${answers.map(([question,answer])=>`<details><summary>${question}${icon('Plus',23)}</summary><p>${answer}</p></details>`).join('')}</div>
      </section>
    </div>
    <div class="front-footer" role="contentinfo">
      <div class="wrap">${logo}${company}<button data-jump="top">Наверх ${icon('ArrowUp',18)}</button></div>
    </div>`

  setupGifts($('#gifts'))
  const menu=$('.front-menu')
  function openMenu(on){
    menu.setAttribute('aria-expanded',on)
    $('.front-links').classList.toggle('open',on)
    menu.innerHTML=icon(on?'X':'Menu',23)
  }
  const track=$('.house-list')
  const [prev,next]=all('[data-slide-home]')
  function arrows(){
    prev.disabled=track.scrollLeft<2
    next.disabled=track.scrollWidth-track.clientWidth-track.scrollLeft<2
  }
  function feature(index){
    const [,,,img,code,link]=features[index]
    for(const button of all('[data-feature]')){
      const on=button.dataset.feature===index
      button.setAttribute('aria-expanded',on)
      button.nextElementSibling.hidden=!on
    }
    const preview=$('.feature-image')
    preview.href='#'+code
    preview.setAttribute('aria-label',link)
    preview.firstChild.src=asset('home/'+img+'.webp')
  }
  feature('0')
  track.addEventListener('scroll',arrows)
  new ResizeObserver(arrows).observe(track)
  root.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){
      openMenu(false)
      menu.focus()
    }
  })
  root.addEventListener('click',e=>{
    const button=e.target.closest('button,a')
    if(button===menu)return openMenu(menu.getAttribute('aria-expanded')==='false')
    if(menu.getAttribute('aria-expanded')==='true')openMenu(false)
    if(!button)return
    const {jump,slideHome,feature:index}=button.dataset
    if(jump==='top'||button.classList.contains('brand')){
      e.preventDefault()
      root.scrollTo({top:0,behavior:motion()})
    }else if(jump)$('#'+jump).scrollIntoView({behavior:motion()})
    if(slideHome)track.scrollBy({left:slideHome*(track.children[1].offsetLeft-track.children[0].offsetLeft),behavior:motion()})
    if(index)feature(index)
  })
  const demo=setupDemo(root,asset)
  return {
    show(){
      if(location.hash==='#home')root.scrollTop=0
      if(location.hash==='#gifts')$('#gifts').scrollIntoView()
      document.title='Доступный дом СТ Студия — 3D-конструктор домов'
      let code=''
      try{code=localStorage.getItem(recentKey)||''}catch{}
      const recent=code&&readProject(code)
      $('.front-start').href=recent?'#'+code:'#barn'
      $('.front-start span').textContent=recent?'Продолжить проект':'Открыть Студию'
      demo.show()
    },
    hide(){openMenu(false);demo.hide()}
  }
}

function setupDemo(root,asset){
  const area=root.querySelector('.model-turn')
  const canvas=area.querySelector('canvas'),poster=area.querySelector('img')
  const note=root.querySelector('.turn-note'),forest=root.querySelector('.front-forest')
  const switches=root.querySelectorAll('[data-scene]')
  let theme='winter',angle=openingAngle,drag,frame,settle,model,pending,active=false,failed=false
  const spin=root.querySelector('.demo-spin'),dialog=document.querySelector('#modal')
  const motionPreference=matchMedia('(prefers-reduced-motion: reduce)')
  let auto=false,visible=false,last=0
  const gifts=root.querySelector('#gifts')
  const canDraw=()=>active&&visible&&!document.hidden&&!dialog.open&&!gifts.classList.contains('spinning')
  function render(now=performance.now()){
    frame=0
    if(!model||!canDraw()||!area.clientWidth)return
    if(auto){
      // One turn per minute, independent of screen refresh rate.
      const elapsed=now-last
      if(last&&elapsed<32)return queue()
      if(last)angle+=Math.min(elapsed,250)*2*Math.PI/60000
      last=now
    }
    const width=drag?Math.min(area.clientWidth,850):Math.min(auto?1100:1700,Math.ceil(area.clientWidth*Math.max(1.6,devicePixelRatio)))
    model.draw(angle,theme,width)
    if(!poster.hidden){
      canvas.hidden=false
      poster.hidden=true
      area.removeAttribute('aria-busy')
    }
    if(auto)queue()
  }
  function queue(){
    if(!frame&&canDraw())frame=requestAnimationFrame(render)
  }
  function sync(){
    last=0
    if(!canDraw()){
      cancelAnimationFrame(frame)
      frame=0
    }else if(model)queue()
    else if(auto)turn(0)
  }
  function setAuto(enabled){
    auto=enabled
    spin.setAttribute('aria-pressed',String(auto))
    spin.title=auto?'Остановить вращение':'Включить вращение'
    spin.innerHTML=icon(auto?'Pause':'Rotate3D',18)
    sync()
  }
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    sync()
  }).observe(area)
  document.addEventListener('visibilitychange',sync)
  new MutationObserver(sync).observe(gifts,{attributes:true,attributeFilter:['class']})
  new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']})
  motionPreference.addEventListener('change',()=>setAuto(!motionPreference.matches))
  spin.addEventListener('click',()=>setAuto(!auto))
  function backdrop(){
    if(!forest.clientWidth)return
    const scale=Math.min(2,1800/forest.clientWidth,1024/forest.clientHeight)
    forest.width=Math.round(forest.clientWidth*scale)
    forest.height=Math.round(forest.clientHeight*scale)
    paintLandscape(forest,forest.width*(theme==='night'?1.19:1.12),theme==='night',{winter:theme==='winter'})
  }
  new ResizeObserver(backdrop).observe(forest)
  function changeTheme(value){
    theme=value
    root.querySelector('.intro').dataset.theme=theme
    root.querySelector('.model-link').href='#'+demoCode(theme)
    switches.forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.scene===theme))
    backdrop()
    last=0
    if(model)queue()
    else poster.src=asset('home/'+theme+'.webp')
  }
  function turn(delta){
    if(failed)return
    angle+=delta
    if(model)return queue()
    if(pending)return
    area.setAttribute('aria-busy','true')
    pending=makeTextures().then(textures=>{
      if(!canDraw()){area.removeAttribute('aria-busy');return}
      model=createShowcase(canvas,textures)
      render()
    }).catch(()=>{
      failed=true
      auto=false
      spin.hidden=true
      area.removeAttribute('aria-busy')
      note.hidden=true
      area.removeAttribute('tabindex')
      area.setAttribute('aria-label','Предпросмотр дома Барн')
      area.style.cursor='default'
    }).finally(()=>{pending=null})
  }
  for(const btn of switches)btn.addEventListener('click',()=>changeTheme(btn.dataset.scene))
  note.addEventListener('click',()=>{setAuto(false);turn(Math.PI/4)})
  area.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||failed)return
    if(auto)setAuto(false)
    area.setPointerCapture(e.pointerId)
    drag={id:e.pointerId,x:e.clientX}
  })
  area.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId)return
    const dx=e.clientX-drag.x
    if(!dx)return
    drag.x=e.clientX
    turn(-dx*5/area.clientWidth)
  })
  area.addEventListener('lostpointercapture',()=>{drag=null;queue()})
  area.addEventListener('keydown',e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault()
      if(auto)setAuto(false)
      turn(e.key==='ArrowRight'?.24:-.24)
    }
  })
  new ResizeObserver(()=>{
    clearTimeout(settle)
    if(active&&model)settle=setTimeout(queue,160)
  }).observe(area)
  return {
    show(){
      if(active)return
      active=true
      setAuto(!motionPreference.matches)
    },
    hide(){
      active=false
      drag=null
      sync()
      if(model){
        model.dispose()
        model=null
        angle=openingAngle
        poster.src=asset('home/'+theme+'.webp')
        poster.hidden=false
        canvas.hidden=true
      }
      area.removeAttribute('aria-busy')
    }
  }
}
