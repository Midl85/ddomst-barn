import './new-year.css'
import {icon} from './icons.js'
import {wheelArt,blueprint,rubles} from './new-year-art.js'
import {prizes,attempts,coupons,campaign,stopAngle} from './new-year-draw.js'

const motionOff=()=>matchMedia('(prefers-reduced-motion: reduce)').matches

export function giftsMarkup(){
  const odds=[...prizes].sort((a,b)=>a.amount-b.amount)
  return `<section id="gifts" aria-label="Новогодняя рулетка">
    ${blueprint}
    <div class="wrap ny-stage">
      <div class="ny-heading">
        <div class="ny-kicker">${icon('Snowflake',19)} Новый год 2027 <span>Демо</span></div>
        <h2>Рулетка подарков</h2>
        <p>Три попытки. В каждом секторе — купон <b>от 5 000 до 100 000 ₽.</b></p>
      </div>
      <div class="ny-machine">
        <button class="ny-wheel" aria-label="Вращать колесо подарков" disabled>${wheelArt()}</button>
      </div>
      <div class="ny-panel">
        <div class="ny-live" role="status" aria-live="polite" aria-atomic="true"></div>
        <button class="ny-spin" disabled>${icon('Gift',22)}<span>Крутить рулетку</span></button>
        <div class="ny-tickets" aria-label="Ваши демокупоны">
          ${Array.from({length:attempts},(_,i)=>`<button class="ny-ticket" disabled>
            <span>Купон №${i+1}</span><b>${icon('Ticket',24)}</b>
          </button>`).join('')}
        </div>
        <p class="ny-demo">Демонстрация. Купоны не дают скидку.</p>
        <details class="ny-rules">
          <summary>Правила и шансы ${icon('ChevronDown',17)}</summary>
          <p>В этом браузере доступны три вращения. Каждый результат сохраняется отдельно. Нажмите на выпавший купон, чтобы скачать его. У секторов разные шансы при каждом вращении.</p>
          <ul>${odds.map(p=>`<li>${rubles(p.amount)} <b>${(p.weight/10).toLocaleString('ru-RU')}%</b></li>`).join('')}</ul>
        </details>
      </div>
    </div>
    <div class="ny-confetti" aria-hidden="true"></div>
  </section>`
}

function celebrate(box){
  if(motionOff())return
  const colors=['#ffc451','#e94849','#88e1b5','#fff5dc','#f69f65']
  box.replaceChildren()
  const {width,height}=box.getBoundingClientRect()
  for(let i=0;i<64;i++){
    const chip=document.createElement('i')
    box.append(chip)
    chip.style.background=colors[i%colors.length]
    const end=(Math.random()-.5)*width*.98
    const peak=-(.13+Math.random()*.28)*height
    chip.animate([
      {transform:'translate(0,0) rotate(0)',opacity:1,easing:'cubic-bezier(.15,.55,.3,1)'},
      {transform:`translate(${end*.72}px,${peak}px) rotate(${i*31}deg)`,offset:.34,opacity:1,easing:'ease-in'},
      {transform:`translate(${end}px,${height*.59}px) rotate(${i*57}deg) rotateY(500deg)`,opacity:0}
    ],{duration:1350+Math.random()*1100,delay:Math.random()*210,fill:'both'}).onfinish=()=>chip.remove()
  }
}

export function setupGifts(section){
  const $=s=>section.querySelector(s)
  const spin=$('.ny-spin'),wheel=$('.ny-wheel'),rotor=$('.ny-rotor'),status=$('.ny-live')
  const tickets=Array.from(section.querySelectorAll('.ny-ticket'))
  new IntersectionObserver(([entry])=>section.classList.toggle('ny-static',!entry.isIntersecting)).observe(section)
  const channel=typeof BroadcastChannel==='function'?new BroadcastChannel(campaign):null
  let records=[],busy=false,angle=0
  function disable(value){
    spin.disabled=wheel.disabled=value
  }
  function show(next){
    records=next
    const n=records.length,left=attempts-n,latest=records.at(-1)
    angle=latest?stopAngle(latest.amount):0
    rotor.style.transform=`rotate(${angle}deg)`
    $('.ny-demo').textContent=latest?'Нажмите на купон, чтобы скачать. Демо без скидок.':'Демонстрация. Купоны не дают скидку.'
    status.innerHTML=latest?`<strong>${rubles(latest.amount)}</strong><span>Купон №${n} · ${left?'Осталось '+left+' из 3':'Все три получены'}</span>`:
      `<span>${icon('Sparkles',19)} Осталось 3 из 3 попыток</span>`
    spin.lastElementChild.textContent=left?(n?'Крутить ещё':'Крутить рулетку'):'Все попытки использованы'
    disable(!left)
    if(!left)spin.firstElementChild.outerHTML=icon('Check',22)
    tickets.forEach((card,i)=>{
      const item=records[i]
      if(!item||!card.disabled)return
      card.disabled=false
      card.lastElementChild.textContent=rubles(item.amount)
      card.firstElementChild.innerHTML=`Купон №${i+1} ${icon('Download',15)}`
      card.setAttribute('aria-label',`Скачать демокупон №${i+1} на ${rubles(item.amount)}`)
      card.title='Скачать купон в PNG'
    })
  }
  function failure(){
    disable(true)
    status.textContent='Браузер не разрешил сохранить купоны. Разрешите хранение данных сайта и обновите страницу.'
  }
  async function restore(){
    if(busy)return
    try{
      const data=await coupons()
      if(!busy&&data.records.length>=records.length)show(data.records)
    }catch{failure()}
  }
  async function play(){
    if(busy||records.length>=attempts)return
    busy=true
    disable(true)
    let draw
    try{draw=await coupons(true)}catch{busy=false;failure();return}
    const {issued,records:next}=draw
    if(issued){
      channel?.postMessage('draw')
      status.textContent='Открываем купон №'+issued.turn+'…'
      spin.lastElementChild.textContent='Рулетка крутится…'
      section.classList.add('spinning')
      if(!motionOff()){
        const delta=(stopAngle(issued.amount)-angle+360)%360
        const turn=rotor.animate([{transform:`rotate(${angle}deg)`},{transform:`rotate(${angle+1800+delta}deg)`}],
          {duration:4350,easing:'cubic-bezier(.14,.55,.19,1)',fill:'forwards'})
        await turn.finished.catch(()=>{})
        rotor.style.transform=`rotate(${stopAngle(issued.amount)}deg)`
        turn.cancel()
      }
      section.classList.remove('spinning')
      celebrate($('.ny-confetti'))
    }
    show(next)
    busy=false
    // A second tab may have committed another result while our wheel was moving.
    restore()
  }
  wheel.addEventListener('click',play)
  spin.addEventListener('click',play)
  tickets.forEach((ticket,i)=>ticket.addEventListener('click',()=>downloadCoupon(records[i])))
  if(channel)channel.onmessage=restore
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)restore()})
  restore()
}

function downloadCoupon(item){
  if(!item)return
  const canvas=document.createElement('canvas')
  canvas.width=1200
  canvas.height=620
  const ctx=canvas.getContext('2d')
  const gradient=ctx.createLinearGradient(0,0,1200,620)
  gradient.addColorStop(0,'#00644e')
  gradient.addColorStop(1,'#042f2e')
  ctx.fillStyle=gradient
  ctx.fillRect(0,0,1200,620)
  for(let i=1;i<=116;i++){
    ctx.fillStyle='#fffbda99'
    ctx.beginPath()
    ctx.arc((i*351)%1200,(i*i*73)%620,i%4+1,0,2*Math.PI)
    ctx.fill()
  }
  function panel(x,y,w,h,r,fill){
    ctx.fillStyle=fill
    ctx.beginPath()
    ctx.roundRect(x,y,w,h,r)
    ctx.fill()
  }
  function label(text,x,y,size,color,weight=600){
    ctx.fillStyle=color
    ctx.font=weight+' '+size+'px "Onest Variable",sans-serif'
    ctx.fillText(text,x,y)
  }
  panel(42,44,1116,532,28,'#fff5dc')
  const logo=document.querySelector('#landing .brand img')
  if(logo.naturalWidth)ctx.drawImage(logo,91,80,164,82)
  ctx.font='650 52px "Caveat Variable",cursive'
  ctx.fillStyle='#00644e'
  ctx.fillText('Студия',273,135)
  const red='#bd2c36',dark='#103f36'
  label('НОВЫЙ ГОД 2027',511,136,28,red,750)
  label('Демокупон №'+item.turn,92,240,40,dark)
  label(rubles(item.amount),84,367,110,dark,780)
  label('Демонстрация. Купон не даёт скидку.',92,490,34,red)
  ctx.setLineDash([12,10])
  ctx.strokeStyle='#c9b790'
  ctx.lineWidth=3
  ctx.beginPath()
  ctx.moveTo(861,44)
  ctx.lineTo(861,576)
  ctx.stroke()
  panel(904,94,208,74,16,red)
  label('ДЕМО',949,144,39,'#fff')
  label('2027',928,323,62,dark,740)
  label('Номер купона',917,435,25,dark)
  label(item.code,881,483,22,dark)
  const link=document.createElement('a')
  link.download='DDOMST-'+item.code+'.png'
  link.href=canvas.toDataURL('image/png')
  link.click()
}
