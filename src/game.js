import './game.css'
import {icon} from './icons.js'
import {projects,statsFor} from './projects.js'
import {finishes,palettes,initialColor,colorName} from './catalog.js'
import {actors,cast,portrait,landscape,ground,foreground,fences,footing,pileSpots,point,paperSpots,wireSpots,fenceSpots,stamp,wallOrder} from './game-art.js'
import {gameModel} from './game-model.js'
import {phases,goals,storeKey,fresh,restore,settingsOf,designCode,nextStep,move,complete,puzzle,story,wrong,success,parts,bulbs} from './game-story.js'

const catalog=Object.values(projects)
const types=['window','plain','door']
const roofKinds=['tile','metal','seam','shingle']
const wallKinds=['siding','timber','brick','plank']
function markers(s){
  const {done,phase}=s
  const c=footing(projects[s.id])
  let spots=[],label='',content=()=>icon('Hammer',25)
  if(puzzle(s))return puzzleBoard(s)
  if(complete(s))return ''
  switch(phase){
    case 'piles':
      spots=pileSpots(c).map(point)
      label='Забить сваю'
      break
    case 'beams':
      spots=c.map(([x,z])=>point([x,z,1]))
      label='Угол'
      content=i=>done.at(-1)===i?icon('Check'):String(i+1)
      break
    case 'wind':
      spots=paperSpots
      label='Поднять чертёж'
      content=()=>icon('plan',28)
      break
    case 'fence':
      spots=fenceSpots
      label='Поставить забор'
      content=()=>icon('Plus',26)
      break
    case 'lights':
      spots=wireSpots
      label='Лампочка'
      content=i=>bulbs.indexOf(i)+1
  }
  return spots.map(([x,y],i)=>{
    const start=phase==='beams'&&done.length===4&&done[0]===i
    const used=done.includes(i)&&!start
    if(used&&phase!=='beams')return ''
    return `<button style="left:${x/10}%;top:${y/7.6}%;--delay:${-i*.26}s"
      data-hit="${i}" class="sg-mark ${start?'sg-close-loop':''}" ${used?'disabled':''}
      aria-label="${label} ${phase==='lights'?content(i):i+1}">${content(i)}</button>`
  }).join('')
}

function sampleRow(key,value,kinds){
  const [kind,pick]=value
  const title={front:'Фасад',roof:'Кровля',windows:'Окна'}[key]
  const indices=key==='windows'?[0,1,3,4,5,6,7,9]:palettes[kind].map((_,i)=>i)
  return `<div class="sg-options" data-part="${key}">
    <div><b>${title}</b><span>${colorName(value)}</span></div>
    ${kinds?`<div class="sg-chips">${kinds.map(k=>`<button data-kind="${k}" aria-pressed="${k===kind}">${finishes[k]}</button>`).join('')}</div>`:''}
    <div class="sg-colors">${indices.map(i=>{
      const [name,color]=palettes[kind][i]
      return `<button data-tone="${i}" aria-label="${title} · ${name}" title="${name}" style="background:${color}" aria-pressed="${i===pick}">${i===pick?icon('Check',18):''}</button>`
    }).join('')}</div>
  </div>`
}

function choices(s,asset){
  const {phase,id,done}=s,p=projects[id],settings=settingsOf(s)
  if(phase==='order')return `<div class="sg-card"><img src="${asset(p.cover)}" alt="">
    <div><strong>${p.name} · ${p.dimensions} м</strong><small>${statsFor(p).join(' · ')}</small>
    <button data-play="choose">Выбрать другой дом</button></div></div>`
  if(phase==='frame'&&!complete(s)){
    const index=types.indexOf(wallOrder[done.length])
    return `<div class="sg-required">Нужна секция <b>${parts[index].toLowerCase()}</b></div>
      <div class="sg-parts">${types.map((kind,i)=>`<button data-hit="${i}">${stamp(kind)}${parts[i]}</button>`).join('')}</div>`
  }
  if(phase==='roof')return sampleRow('roof',settings.roof,roofKinds)
  if(phase==='paint')return sampleRow('front',settings.front,wallKinds)+sampleRow('windows',settings.windows)
  if(phase==='fence')return `<div class="sg-chips">${fences.map(([name,color],i)=>`<button data-fence="${i}" aria-pressed="${s.fence===i}"><i style="background:${color}"></i>${name}</button>`).join('')}</div>`
  if(phase==='finish')return `<div class="sg-certificate">
      <small>${icon('Gift',19)} ДЕМОСЕРТИФИКАТ</small>
      <strong>30 000 ₽</strong>
      <span>На строительство дома</span>
      <b>Образец. Скидка не действует.</b>
    </div>
    <button class="sg-primary" data-play="download">${icon('Download')}Скачать демосертификат</button>
    <a class="sg-open" href="#${designCode(s)}">Открыть мой дом в 3D ${icon('ArrowUpRight',18)}</a>`
  return ''
}

function talk(page){
  const [name,role]=cast[page.who]
  return `<div class="sg-quote">${portrait(page.who)}<div><b>${name} <span>· ${role}</span></b><p>${page.line}</p></div></div>`
}

function task(s,page,asset){
  const {phase,done}=s
  const goal=goals[phase],ready=complete(s),count=puzzle(s)?s.turns.filter(n=>n===4).length:phase==='beams'?Math.max(0,done.length-1):done.length
  return `<div class="sg-heading"><h1>${page.title}</h1>
      ${goal?`<span class="sg-count">${count} / ${phase==='beams'?4:goal}</span>`:''}</div>
    ${talk(page)}
    <p class="sg-hint" role="status">${ready&&goal?success[phase]:page.instruction}</p>
    ${choices(s,asset)}
    ${ready&&page.action?`<button class="sg-primary" data-play="next">${page.action} ${icon('ArrowRight',19)}</button>`:''}
    ${phase==='intro'?`<small class="sg-note">Сюжетная игра · Звонок и заказ виртуальные</small>`:''}
    ${phase==='finish'?'<button class="sg-reset" data-play="reset">Сыграть заново</button>':''}`
}

function picker(page){
  return `<div class="sg-pick-top">
    <h1>${page.title}</h1>${talk(page)}
    <div class="sg-search">
      <label>${icon('Search')}<input type="search" autocomplete="off" placeholder="Название или размер" aria-label="Найти проект"></label>
      <div class="sg-chips" role="group" aria-label="Этажность">
        ${['Все','1 этаж','2 этажа'].map((text,i)=>`<button data-floors="${i}" aria-pressed="${!i}">${text}</button>`).join('')}
      </div>
      <span role="status"></span>
    </div>
  </div>
  <div class="sg-catalog"></div>`
}

function cards(items,asset){
  return items.length?items.map(p=>`<button class="sg-project" data-home="${p.id}">
    <img loading="lazy" src="${asset(p.cover)}" alt="">
    <b>${p.name} <small>${p.dimensions} м</small></b><span>${statsFor(p).join(' · ')}</span>
  </button>`).join(''):'<p>Ничего не найдено. Измените запрос или этажность.</p>'
}

function download(s){
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
  canvas.width=1280
  canvas.height=800
  const text=(message,y,size,color='#fffbec',weight=580)=>{
    ctx.font=`${weight} ${size}px "Onest Variable", Arial, sans-serif`
    ctx.fillStyle=color
    ctx.textAlign='center'
    ctx.fillText(message,640,y,1120)
  }
  const bg=ctx.createLinearGradient(0,0,1200,820)
  bg.addColorStop(0,'#1c5947')
  bg.addColorStop(1,'#0c352e')
  ctx.fillStyle=bg
  ctx.fillRect(0,0,1280,800)
  ctx.strokeStyle='#e7c787'
  ctx.lineWidth=3
  ctx.strokeRect(26,26,1228,748)
  ctx.strokeRect(36,36,1208,728)
  ctx.beginPath()
  ctx.moveTo(566,130)
  ctx.lineTo(640,76)
  ctx.lineTo(714,130)
  ctx.stroke()
  function star(x,y,r){
    ctx.fillStyle='#ffdb75'
    ctx.beginPath()
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5,rad=i%2?r*.46:r
      ctx.lineTo(x+Math.sin(a)*rad,y-Math.cos(a)*rad)
    }
    ctx.fill()
  }
  star(640,101,32)
  for(const x of [133,1147]){
    star(x,152,23)
    star(x,556,19)
    star(x-41,317,10)
    star(x+41,426,12)
  }
  text('Доступный дом СТ  ·  Студия',178,36)
  text('ДЕМОСЕРТИФИКАТ',277,53,'#ffe5ab',780)
  text('30 000 ₽',430,136,'#ffe5ab',770)
  text('На строительство дома',493,44)
  text('Игра «Дом к Новому году»  ·  Проект «'+projects[s.id].name+'»',584,32)
  text('ИГРОВОЙ ОБРАЗЕЦ. СКИДКА НЕ ДЕЙСТВУЕТ.',700,37,'#ffe5ab',750)
  const link=document.createElement('a')
  link.download='Демо — Дом к Новому году.png'
  link.href=canvas.toDataURL('image/png')
  link.click()
}

export function createGame(root,asset){
  const $=selector=>root.querySelector(selector)
  let state=fresh(),model,season,floors=0,audio,saved=true
  try{state=restore(localStorage.getItem(storeKey))}catch{saved=false}
  root.innerHTML=`<div class="sg-top">
    <div>${document.querySelector('header .brand').outerHTML}
      <div class="sg-name">${icon('Gamepad2',22)}Дом к Новому году</div>
      <button data-play="sound"></button>
      <button data-play="reset" title="Начать сначала" aria-label="Начать сначала">${icon('RotateCcw')}</button>
      <a href="#home" class="sg-exit" aria-label="Выйти на главную"><span>Выйти</span>${icon('X')}</a>
    </div></div>
    <div class="sg-wrap">
      <div class="sg-steps"><div class="sg-label"></div><div class="sg-track"></div><div class="sg-save"></div></div>
      <div class="sg-body">
        <div class="sg-board" role="group" aria-label="Игровой участок">
          <div class="sg-background"></div>
          <div class="sg-base"></div>
          <canvas hidden class="sg-model" aria-hidden="true"></canvas>
          <div class="sg-front"></div>
          <div class="sg-actors">${actors()}</div>
          <div class="sg-snow"></div>
          <div class="sg-badges"></div>
          <div class="sg-targets"></div>
          <div class="sg-fx"></div>
        </div>
        <div class="sg-task"></div>
      </div>
      <div class="sg-picker" hidden></div>
    </div>
    <dialog class="sg-confirm" aria-labelledby="sg-confirm-title">
      <h2 id="sg-confirm-title">Начать игру сначала?</h2>
      <p>Текущий прогресс в игре будет потерян. Сохранённые в Студии проекты останутся.</p>
      <button class="sg-primary" data-play="confirm">Начать сначала</button>
      <button class="sg-reset" data-play="cancel" autofocus>Продолжить игру</button>
    </dialog>`
  const board=$('.sg-board'),modal=$('.sg-confirm')
  function persist(){
    try{localStorage.setItem(storeKey,JSON.stringify(state));saved=true}catch{saved=false}
  }
  function chime(success=true){
    if(!state.sound)return
    try{
      audio??=new AudioContext()
      audio.resume()
      const notes=!success?[170,130]:state.phase==='finish'?[392,494,587,784,988]:state.phase==='piles'?[145,89]:[523,659]
      notes.forEach((value,i)=>{
        const osc=audio.createOscillator(),gain=audio.createGain(),start=audio.currentTime+i*.11
        osc.frequency.value=value
        osc.type='triangle'
        gain.gain.setValueAtTime(.08,start)
        gain.gain.exponentialRampToValueAtTime(.001,start+.28)
        osc.connect(gain).connect(audio.destination)
        osc.start(start)
        osc.stop(start+.31)
      })
    }catch{}
  }
  function filter(){
    const clean=t=>t.toLowerCase().replace(/\s+/g,'').replace(/[xх]/g,'×').replaceAll('.',',')
    const q=clean($('.sg-search input').value)
    const shown=catalog.filter(p=>(!floors||p.floorCount===floors)&&clean(p.name+' '+p.dimensions).includes(q))
    $('.sg-catalog').innerHTML=cards(shown,asset)
    $('.sg-search span').textContent=`Найдено ${shown.length} из ${catalog.length}`
  }
  function updateSound(){
    const sound=$('[data-play="sound"]')
    sound.title=state.sound?'Выключить звук':'Включить звук'
    sound.setAttribute('aria-label',sound.title)
    sound.setAttribute('aria-pressed',String(state.sound))
    sound.innerHTML=icon(state.sound?'Volume2':'VolumeX')
  }
  function paint(newPage=false){
    persist()
    const {phase,id}=state,page=story(state),step=phases.indexOf(phase)+1,p=projects[id]
    root.dataset.phase=phase
    updateSound()
    $('.sg-label').textContent=`Глава ${step} из ${phases.length}`
    $('.sg-track').innerHTML=phases.map((_,i)=>`<i class="${i<step?'sg-past':''}"></i>`).join('')
    $('.sg-save').innerHTML=saved?icon('Check',16)+'Прогресс сохранён':'Без сохранения'
    const choosing=phase==='choose'
    $('.sg-body').hidden=choosing
    $('.sg-picker').hidden=!choosing
    if(newPage)root.scrollTop=0
    if(choosing){
      floors=0
      $('.sg-picker').innerHTML=picker(page)
      filter()
      return
    }
    if(newPage){
      $('.sg-picker').replaceChildren()
      $('.sg-fx').replaceChildren()
    }
    if(page.winter!==season){
      season=page.winter
      $('.sg-background').innerHTML=landscape(season)
      $('.sg-snow').innerHTML=season?Array.from({length:44},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:-${i*.73}s;animation-duration:${4+i%6}s"></i>`).join(''):''
    }
    board.classList.toggle('sg-storm',['wind','frame','roof'].includes(phase))
    board.classList.toggle('sg-autumn',page.month==='Сентябрь')
    const settings=settingsOf(state)
    $('.sg-badges').innerHTML=`<span>${icon(page.winter?'Snowflake':phase==='wind'?'Leaf':'Sun',17)}${page.month}</span>${phase==='intro'?'':`<span>${icon('House',17)}${p.name}</span>`}`
    $('.sg-base').innerHTML=ground(state,p,settings)
    $('.sg-front').innerHTML=foreground(state)
    const home=step>=phases.indexOf('roof')+1
    $('.sg-model').hidden=!home
    if(home){
      model??=gameModel(board,p)
      model.update(settings,season)
    }
    $('.sg-targets').innerHTML=markers(state)
    $('.sg-task').innerHTML=task(state,page,asset)
    if(newPage&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      $('.sg-task').animate([{opacity:0,translate:'0 9px'},{opacity:1,translate:'0'}],{duration:280})
    }
  }

  function burst(button){
    const bounds=board.getBoundingClientRect(),at=button.getBoundingClientRect()
    const spot=document.createElement('div')
    if(puzzle(state)&&button.closest('.sg-puzzle')&&!complete(state))return
    spot.style.left=(at.x+at.width/2-bounds.x)/bounds.width*100+'%'
    spot.style.top=(at.y+at.height/2-bounds.y)/bounds.height*100+'%'
    if(state.phase==='piles')spot.className='sg-sledge'
    spot.innerHTML=icon(state.phase==='piles'?'Hammer':state.phase==='lights'?'Star':'Check',34)+
      Array.from({length:8},(_,i)=>`<i style="--a:${45*i}deg"></i>`).join('')
    $('.sg-fx').append(spot)
    setTimeout(()=>spot.remove(),730)
  }
  root.addEventListener('input',e=>{if(e.target.matches('.sg-search input'))filter()})
  root.addEventListener('click',e=>{
    const button=e.target.closest('button')
    if(!button)return
    const {play,home,hit,kind,tone,fence,floors:level}=button.dataset
    if(play==='cancel')return modal.close()
    if(play==='reset')return modal.showModal()
    if(play==='download')return download(state)
    if(play==='sound'){
      state.sound=!state.sound
      updateSound()
      persist()
      chime()
      return
    }
    if(level!=null){
      floors=Number(level)
      root.querySelectorAll('[data-floors]').forEach(n=>n.setAttribute('aria-pressed',n===button))
      filter()
      return
    }
    const prev=state.phase,turn=button.closest('.sg-puzzle')
    if(play==='confirm'){
      model?.dispose()
      model=null
      state={...fresh(),sound:state.sound}
      modal.close()
    }else if(play==='next')nextStep(state)
    else if(play==='choose')state.phase='choose'
    else if(home&&state.phase==='choose'){
      state.id=home
      state.phase='order'
    }else if(hit!=null){
      if(!move(state,+hit)){
        const hint=$('.sg-hint')
        hint.textContent=wrong[state.phase]||'Попробуйте другую отметку.'
        hint.classList.add('sg-error')
        chime(false)
        return
      }
      burst(button)
    }else if(kind||tone!=null){
      const key=button.closest('[data-part]').dataset.part
      const old=settingsOf(state)[key]
      state.finish[key]=kind?(kind===old[0]?old:[kind,initialColor[kind]]):[old[0],Number(tone)]
    }else if(fence!=null)state.fence=+fence
    else return
    chime()
    paint(prev!==state.phase)
    if(turn)root.querySelector('[data-hit="'+hit+'"]')?.classList.add('sg-turn')
    if(e.detail===0&&!modal.open){
      const next=prev!==state.phase?$('.sg-search input')||$('.sg-mark:not(:disabled)')||$('.sg-task button'):
        $('.sg-mark:not(:disabled)')||$('.sg-task .sg-primary')||$('.sg-task button')
      next?.focus({preventScroll:true})
    }
  })
  return {
    show(){
      document.title='Дом к Новому году — игра Доступный дом СТ'
      paint(true)
    },
    hide(){
      if(modal.open)modal.close()
      model?.dispose()
      model=null
      audio?.suspend()
    }
  }
}

// Four quarters of Polya's drawing. A correctly oriented piece locks in place.
function puzzleBoard(s){
  const drawing=`<rect width="200" height="200" fill="#fffbed"/>
    <path d="M99 19L123 72L182 77L137 116L151 173L100 142L48 172L62 116L17 78L79 72Z" fill="#ffcd45" stroke="#dc7c2d" stroke-width="4" stroke-linejoin="round"/>
    <path d="M100 28L101 107L26 80L81 75Z M101 108L146 164L134 114L171 81Z" fill="#ffeb7b"/>
    <path d="M27 29l13 17m3-22l4 14M160 35l12-15m-4 23 14-7M93 165v19m14-18 7 11" stroke="#ef9a3b" stroke-width="4" stroke-linecap="round"/>
    <path d="M77 98q6-10 12 0m21 0q6-10 12 0M87 116Q100 130 113 116" stroke="#7d462d" fill="none" stroke-width="4" stroke-linecap="round"/>
    <g fill="#e78256"><circle cx="73" cy="107" r="5"/><circle cx="126" cy="107" r="5"/></g>
    <path d="M26 179l1-23m-11 13 22-4m-20-5 17 16m-16 0 15-17M177 129l1-23m-11 13 22-4m-20-5 17 16m-16 0 15-17" stroke="#6bbed5" stroke-width="3" stroke-linecap="round"/>`
  return `<div class="sg-puzzle">${s.turns.map((turn,i)=>`<button data-hit="${i}" style="--turn:${turn*90}deg" aria-label="Повернуть фрагмент ${i+1}" ${turn===4?'disabled':''}>
    <svg viewBox="${i%2*100} ${Math.floor(i/2)*100} 100 100" aria-hidden="true">${drawing}</svg>
    <i>${icon(turn===4?'Check':'RotateCw',15)}</i>
  </button>`).join('')}</div>`
}
