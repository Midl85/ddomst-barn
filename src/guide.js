import './guide.css'
import {icon} from './icons.js'
import {projects} from './projects.js'
import {palettes} from './catalog.js'
import {paintLandscape} from './landscape.js'

// Each cue holds its position until the next movement starts. Coordinates are
// in hundredths of the stage width, including the vertical axis (100 × 62).
const steps=[
  {
    title:'Выбор дома',hint:'Нажмите «Выбрать дом», затем нажмите на карточку проекта в каталоге.',
    link:'Открыть каталог',code:'catalog',duration:6.7,still:3.6,
    moves:[[0,56,40],[1.35,32,6],[1.95,32,6],[3.5,50,35],[4.3,50,35],[5.3,80,40]],
    clicks:[1.65,4],
    cues:[[0,'Нажмите «Выбрать дом»','start',8],[1.88,'Нажмите на карточку «Барн»','catalog',8],[4.25,'Дом открыт в 3D','house',8]]
  },
  {
    title:'Вращение',hint:'Зажмите левую кнопку мыши и ведите в сторону. На телефоне проведите пальцем по дому.',
    link:'Покрутить дом',code:'barn',duration:7.1,still:3.45,
    moves:[[0,80,40],[1.25,43,35],[2.12,43,35],[2.95,38,35],[4.94,58,35],[5.54,58,35],[6.36,78,43]],
    clicks:[1.55],hold:5.25,
    cues:[[0,'Наведите курсор на дом','house',8],[1.35,'Зажмите левую кнопку мыши','house',8],
      [2.12,'Ведите мышь из стороны в сторону','drag',8],[5.25,'Отпустите кнопку мыши','house',32]]
  },
  {
    title:'Цвет фасада',hint:'В разделе «Фасад» выберите материал, затем нажмите на образец цвета.',
    link:'Подобрать цвет',code:'barn',duration:8.2,still:4.7,
    moves:[[0,44,37],[1.35,88,31],[2.1,88,31],[3.45,76,48],[4.65,76,48],[5.65,91,48],[6.35,91,48],[7.2,55,49]],
    clicks:[1.65,3.8,6],
    cues:[[0,'В разделе «Фасад» выберите сайдинг','finish',32],[1.72,'Нажмите на красный образец','finish',33],
      [3.87,'Получился цвет «Брусника»','finish',34],[4.99,'Попробуйте другой оттенок','finish',34],[6.07,'Теперь это «Морская волна»','finish',35]]
  },
  {
    title:'Планировка',hint:'Нажмите «Планировка» и выберите этаж. Чтобы передвинуть стены, нажмите «Изменить план».',
    link:'Изменить план',code:'barn~e1',duration:8,still:5.1,
    moves:[[0,50,40],[1.4,86,6],[2,86,6],[3.98,41,55],[4.9,41,55],[6.35,72,55]],
    clicks:[1.7,4.35],
    cues:[[0,'Нажмите «Планировка»','house',35],[1.84,'Перед вами первый этаж','first',35],
      [3.1,'Нажмите «2 этаж»','first',35],[4.4,'Открылся план второго этажа','second',35],[5.76,'Для правок нажмите «Изменить план»','edit',35]]
  }
]
const tones=[0,12,13,14]
function screen(asset){
  return `<div class="guide-stage" aria-hidden="true">
    <canvas width="1000" height="620"></canvas>
    <div class="guide-window">
      <img src="${asset('logo.svg')}" alt="">
      <span class="guide-picker">${icon('LayoutGrid')}Выбрать дом ${icon('ChevronDown')}</span>
      <span class="guide-3d">${icon('Box')}3D-вид</span>
      <span class="guide-plan">${icon('plan')}Планировка</span>
    </div>
    <div class="guide-photo"><img loading="lazy" src="${asset(projects.timbaxl.cover)}" alt=""><b>Тимба XL</b></div>
    <div class="guide-catalog">
      ${['timbaxl','barn','svoi'].map(id=>{
        const project=projects[id]
        return `<div><img loading="lazy" src="${asset(project.cover)}" alt=""><b>${project.name}</b>${project.area}</div>`
      }).join('')}
    </div>
    <div class="guide-model"><img loading="lazy" decoding="async" src="${asset('home/guide-orbit.webp')}" alt=""></div>
    <div class="guide-drag">${icon('MoveHorizontal')}</div>
    <div class="guide-materials">
      <strong>${icon('facade')}Фасад</strong>
      <div class="guide-finish"><span>Планкен</span><span>Сайдинг</span></div>
      <div class="guide-tones">${tones.map(i=>`<i style="background:${palettes.siding[i][1]}">${icon('Check')}</i>`).join('')}</div>
      <div class="guide-shade"></div>
    </div>
    <div class="guide-floors">
      ${projects.barn.plans.slice(0,2).map(src=>`<img loading="lazy" src="${asset(src)}" alt="">`).join('')}
      <span>1 этаж</span><span>2 этаж</span><span>${icon('PencilRuler')}Изменить план</span>
    </div>
    <div class="guide-pointer">
      <i></i>
      <svg viewBox="0 0 34 41"><path d="M3 3L31 22L20 23.5L26.6 36L19 39L13 26L4 34Z" fill="#13372f" stroke="#fff" stroke-width="2.8" stroke-linejoin="round"/></svg>
    </div>
  </div>`
}

export function guideMarkup(asset,yard){
  return `<section id="tools" aria-labelledby="guide-title">
    <div class="wrap">
      <div class="guide-main">
        <div class="guide-text">
          <div class="guide-label">${icon('Mouse',17)} Инструкция в 4 шага</div>
          <h2 id="guide-title">Возможности Студии</h2>
          <div class="guide-steps" role="group" aria-label="Шаги инструкции">
            ${steps.map(({title,hint},i)=>`<button data-step="${i}" aria-pressed="false" aria-controls="guide-player">
              <span>${i+1}</span><b>${title}</b><small>${hint}</small>
            </button>`).join('')}
          </div>
          <p class="guide-info"></p>
        </div>
        <div id="guide-player">
          ${screen(asset)}
          <div class="guide-caption">
            <svg viewBox="0 0 26 34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="1" width="22" height="32" rx="11"/><path d="M13 1A11 11 0 0 0 2 12V14H13Z" fill="currentColor"/><path d="M13 14h11"/>
            </svg>
            <span></span>
          </div>
          <div class="guide-progress"><div></div></div>
          <div class="guide-controls">
            <button class="guide-toggle"></button>
            <button class="guide-replay" title="Повторить шаг" aria-label="Повторить шаг">${icon('RotateCcw',19)}</button>
            <span></span>
            <a></a>
          </div>
        </div>
      </div>
      <div class="guide-links">
        <a href="#${yard}">${icon('Trees')}Обустроить участок ${icon('ArrowUpRight',17)}</a>
        <a href="#create">${icon('PencilRuler')}Создать дом с нуля ${icon('ArrowUpRight',17)}</a>
      </div>
    </div>
  </section>`
}

function position(moves,time){
  const next=moves.findIndex(([t])=>t>time)
  if(next<0)return moves.at(-1).slice(1)
  const [start,x,y]=moves[next-1],[end,toX,toY]=moves[next]
  const u=(time-start)/(end-start),p=u*u*(3-2*u)
  return [x+(toX-x)*p,y+(toY-y)*p]
}

export function setupGuide(root){
  const $=s=>root.querySelector(s)
  const player=$('#guide-player'),stage=$('.guide-stage'),image=$('.guide-model img')
  const pointer=$('.guide-pointer'),ring=$('.guide-pointer i'),caption=$('.guide-caption span')
  const toggle=$('.guide-toggle'),bar=$('.guide-progress div')
  const buttons=[...root.querySelectorAll('[data-step]')]
  const modal=document.querySelector('#modal')
  const preference=matchMedia('(prefers-reduced-motion: reduce)')
  let index=0,elapsed=0,playing=!preference.matches,preview=false,visible=false,ready=false,request,last

  function draw(){
    const step=steps[index],t=elapsed
    const [x,y]=position(step.moves,t)
    const [,label,view,frame]=step.cues.findLast(([start])=>start<=t)
    const shot=view==='drag'?Math.round((x-38)*1.6):frame
    const changed=stage.dataset.view!==view
    if(changed)stage.dataset.view=view
    if(caption.textContent!==label)caption.textContent=label
    if(changed||stage.dataset.frame!==String(shot)){
      stage.dataset.frame=shot
      image.style.transform=`translate(${-(shot%6)*100/6}%,${-Math.floor(shot/6)*100/6}%)`
      if(view==='finish'){
        const tone=[0,12,14][shot-33]
        $('.guide-shade').textContent=tone===undefined?'Золотой дуб':palettes.siding[tone][0]
        root.querySelectorAll('.guide-tones i').forEach((el,i)=>el.classList.toggle('picked',tones[i]===tone))
      }
    }
    const since=t-step.clicks.findLast(start=>start<=t)
    const down=since<(step.hold?step.hold-step.clicks[0]:.22)
    player.classList.toggle('pressed',down)
    pointer.style.transform=`translate(${x}cqw,${y}cqw)`
    ring.style.opacity=since<.62?1-since/.62:0
    if(since<.62)ring.style.transform=`scale(${1+since*2.7})`
    bar.style.transform=`scaleX(${t/step.duration})`
  }
  function tick(now){
    if(last)elapsed+=Math.min(.1,(now-last)/1000)
    last=now
    if(elapsed>=steps[index].duration)select((index+1)%steps.length)
    else draw()
    request=requestAnimationFrame(tick)
  }
  function sync(){
    cancelAnimationFrame(request)
    last=0
    if(playing&&ready&&visible&&!document.hidden&&!modal.open)request=requestAnimationFrame(tick)
    toggle.title=playing?'Пауза':'Воспроизвести'
    toggle.setAttribute('aria-label',toggle.title)
    toggle.innerHTML=icon(playing?'Pause':'Play',18)
  }
  function select(i,still=false){
    index=i
    const step=steps[i]
    preview=still
    elapsed=still?step.still:0
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
    $('.guide-info').textContent=step.hint
    $('.guide-controls span').textContent=`Шаг ${i+1} из ${steps.length}`
    const link=$('.guide-controls a')
    link.href='#'+step.code
    link.innerHTML=step.link+icon('ArrowUpRight',18)
    draw()
  }
  function start(i){
    playing=true
    select(i)
    sync()
  }
  toggle.addEventListener('click',()=>{
    if(preview)return start(index)
    playing=!playing
    sync()
  })
  $('.guide-replay').addEventListener('click',()=>start(index))
  buttons.forEach((button,i)=>button.addEventListener('click',()=>{
    if(preference.matches&&!playing)select(i,true)
    else start(i)
  }))
  preference.addEventListener('change',()=>{
    playing=!preference.matches
    select(index,!playing)
    sync()
  })
  document.addEventListener('visibilitychange',sync)
  new MutationObserver(sync).observe(modal,{attributes:true,attributeFilter:['open']})
  new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.4
    sync()
  },{threshold:.4}).observe(player)
  // Load before the player scrolls into view, without delaying the hero.
  const preload=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return
    preload.disconnect()
    paintLandscape($('.guide-stage canvas'),1000,false)
    const assets=[...stage.querySelectorAll('img')]
    for(const img of assets)img.loading='eager'
    Promise.allSettled(assets.map(img=>img.decode())).then(()=>{ready=true;sync()})
  },{rootMargin:'500px'})
  preload.observe(player)
  select(0,!playing)
  sync()
}
