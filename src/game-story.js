import {projects,projectCode,readProject} from './projects.js'
import {wallOrder} from './game-art.js'

export const phases=['intro','choose','order','piles','beams','wind','frame','roof','paint','fence','lights','finish']
export const goals={piles:6,beams:5,wind:4,frame:4,fence:4,lights:5}
export const storeKey='ddomst.house-game.v1'
export const fresh=()=>({phase:'intro',id:'barn',done:[],turns:[1,3,2,1],fence:0,finish:{},sound:false})
export const settingsOf=s=>({...projects[s.id].start,...s.finish,...(s.finish.front?{uniform:true}:{})})
export const designCode=s=>projectCode(projects[s.id],settingsOf(s))
export const puzzle=s=>s.phase==='wind'&&s.done.length===goals.wind
export const complete=s=>!goals[s.phase]||s.done.length===goals[s.phase]&&(!puzzle(s)||s.turns.every(n=>n%4===0))
export function nextStep(s){
  if(!complete(s)||s.phase==='finish'||s.phase==='choose')return
  s.phase=phases[phases.indexOf(s.phase)+1]
  s.done=[]
}
export function move(s,i){
  const {done,phase}=s
  if(!goals[phase]||complete(s)||!Number.isInteger(i)||i<0)return false
  if(puzzle(s)){
    if(i>3||s.turns[i]===4)return false
    s.turns[i]++
    return true
  }
  if(phase==='beams'){
    if(i>3||done.length&&Math.abs(i-done.at(-1))%2!==1)return false
    if(done.length===4?i!==done[0]:done.includes(i))return false
  }else if(phase==='frame'){
    if(['window','plain','door'][i]!==wallOrder[done.length])return false
  }else if(phase==='lights'){
    if(i!==bulbs[done.length])return false
  }else if(done.includes(i)||i>=goals[phase])return false
  done.push(i)
  return true
}
export function restore(raw){
  try{
    const v=JSON.parse(raw)
    if(!v||!phases.includes(v.phase)||!Object.hasOwn(projects,v.id)||!Array.isArray(v.done))return fresh()
    const s={...fresh(),id:v.id,phase:v.phase,sound:v.sound===true}
    if([0,1,2].includes(v.fence))s.fence=v.fence
    for(const key of ['front','windows','roof']){
      const choice=v.finish?.[key]
      if(Array.isArray(choice)&&choice.length===2&&Number.isInteger(choice[1])&&typeof choice[0]==='string')s.finish[key]=choice
    }
    const result=readProject(designCode(s))
    if(!result||Object.keys(s.finish).some(k=>String(s.finish[k])!==String(result.settings[k])))return fresh()
    for(const i of v.done)if(!move(s,i)){s.done=[];break}
    if(puzzle(s)&&Array.isArray(v.turns)&&v.turns.length===4&&v.turns.every((t,i)=>Number.isInteger(t)&&t>=s.turns[i]&&t<=4))s.turns=v.turns
    return s
  }catch{return fresh()}
}
export const bulbs=[2,0,4,1,3]
export const parts=['С окном','Глухая','С дверью']
export const wrong={
  beams:'Брус идёт по краю. Выберите соседний свободный угол.',
  frame:'Эта секция сюда не встанет. Посмотрите, какой нужен проём.',
  lights:'Лампочки перепутались! Нажмите следующий номер по порядку.'
}
export const success={
  piles:'Все шесть свай на месте. Теперь свяжем их брусом.',
  beams:'Контур замкнут! Основание дома готово.',
  wind:'Рисунок спасён! По нему мы смастерим звезду для ёлки.',
  frame:'Стены подняты. Успели до дождя!',
  fence:'Калитка закрывается. Финик может бегать во дворе!',
  lights:'Звезда горит! Семья приглашает вас на новоселье.'
}
export function story(s){
  const p=projects[s.id]
  const winter=['lights','finish'].includes(s.phase)
  const autumn=['roof','paint','fence'].includes(s.phase)
  const month=winter?'31 декабря':autumn?'Сентябрь':['wind','frame'].includes(s.phase)?'Июль':'Июнь'
  const pages={
    intro:['Дом к Новому году','polya','Пап, а можно в этот раз поставить ёлку прямо во дворе? Я сама сделаю звезду!','Аня, Миша и их дочка Поля впервые приехали на свой участок. С ними щенок Финик. Помогите семье построить дом до первой зимы.','Позвонить в «Доступный дом СТ»'],
    choose:['Выберите проект','foreman','Добрый день! Это Максим, прораб «Доступного дома СТ». Давайте посмотрим дома для вашей семьи.','Выберите проект из каталога. Крышу и отделку подберём на стройке.',''],
    order:['Заказ для семьи','anya',`Мне нравится «${p.name}». Уже представляю, как мы вместе наряжаем ёлку во дворе!`,'Заказ оформляется только в игре. Никаких заявок мы не отправим.','Заказать дом в игре'],
    piles:['Забейте сваи','foreman','Бригада на месте! Сначала поставим опоры. Поля, посчитаешь, сколько их?','Нажмите на каждую отметку с молотком на участке.','Перейти к обвязке'],
    beams:['Соберите обвязку','misha','Первый брус я помогу поднять. Давай соединим все углы и замкнём контур дома.',s.done.length===4?'Нажмите на первый угол ещё раз, чтобы замкнуть контур.':'Нажимайте на углы по очереди вдоль края. Через центр пройти нельзя.','Принять работу'],
    wind:puzzle(s)?
      ['Секрет Поли','polya','Я рисовала звезду для нашей ёлки на четырёх листах. Поможешь их сложить?','Нажимайте на части рисунка, чтобы поворачивать их. Верная часть закрепится в зелёной рамке.','Собрать каркас']:
      ['Чертежи улетели!','polya','Ветер унёс папку Максима, а там мой секретный рисунок! Финик, ищи!','Найдите на участке четыре белых листа и нажмите на каждый из них.',''],
    frame:['Поднимите стены','foreman','Вижу тучи над озером. Успеем собрать каркас до дождя, если не перепутаем секции.','Для подсвеченной стены выберите подходящую секцию.','Накрыть дом крышей'],
    roof:['Выберите кровлю','anya','Слышите, по крыше уже стучат первые капли! А какой цвет лучше смотрится на фоне леса?','Примерьте материал и цвет кровли прямо на доме.','Закрепить кровлю'],
    paint:['Придайте дому цвет','polya','Хочу узнавать наш дом с другого берега. Можно я выберу цвет стен, а ты подберёшь окна?','Выберите отделку фасада и цвет оконных рам.','Закончить отделку'],
    fence:['Поставьте забор','misha','Финик опять побежал за белкой! Давай оградим двор и оставим калитку у дороги.','Выберите цвет и нажмите на четыре метки по краям участка.','Встретить первый снег'],
    lights:['Зажгите звезду','polya','Помните мой рисунок? Мы с папой сделали звезду. Осталось зажечь гирлянду!','Нажимайте на лампочки в порядке от 1 до 5.','Передать ключи семье'],
    finish:['С новосельем!','polya','Смотри, нашу звезду видно с того берега! Это самый лучший Новый год. Спасибо!',`Семья встретила Новый год в доме «${p.name}».`,'']
  }
  const [title,who,line,instruction,action]=pages[s.phase]
  return {title,who,line,instruction,action,month,winter}
}
