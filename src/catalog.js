export const finishes = {
  plank: 'Планкен', siding: 'Сайдинг', brick: 'Хауберк', timber: 'Имитация бруса',
  metal: 'Профлист', seam: 'Фальц', stone: 'Камень', pvc: 'ПВХ', perforated: 'С перфорацией', smooth: 'Без перфорации',
  shingle: 'Гибкая черепица', tile: 'Металлочерепица'
}
const wood = [
  ['Сосна', '#edcc9d'], ['Золотой дуб','#d99654'], ['Лиственница','#c37c45'],
  ['Тик','#ad6036'], ['Орех','#865035'], ['Венге','#4f362e'],
  ['Белёный дуб','#e7dfd1'], ['Песочный','#c3ae91'], ['Серый дуб','#9e917f'],
  ['Палисандр','#74402e'], ['Графит','#48494a'], ['Чёрный','#2a2827']
]
const metal = [
  ['Белый','#f5f4ed'], ['Слоновая кость','#e4d7ba'], ['Серебристый','#a4aaad'],
  ['Серый','#6e7578'], ['Антрацит','#393e44'], ['Чёрный','#212328'],
  ['Шоколад','#523932'], ['Красное вино','#6b2935'], ['Терракота','#a9492f'],
  ['Мох','#355444'], ['Синий','#344e65'], ['Бежевый','#b39978']
]
export const palettes = {
  plank: wood, timber: wood, metal, seam: metal, shingle: metal, tile: metal,
  siding: [
    ['Пломбир','#f6f1e4'],['Сливки','#ebd6b1'],['Карамель','#c2a67d'],['Капучино','#997660'],['Каштан','#684234'],['Графит','#47484a'],
    ['Облако','#d3d5d3'],['Дымка','#a5aba9'],['Халва','#c7b9aa'],['Фисташка','#a2ac85'],['Олива','#647062'],['Голубика','#627c8d'],
    ['Брусника','#b02e30'],['Индиго','#344e7d'],['Морская волна','#238d86'],['Солнце','#e4bc45'],['Тыква','#c55c2b'],['Лазурь','#3b8cc2']
  ],
  brick: [
    ['Песчаный кирпич','#d3ae80'], ['Терракотовый кирпич','#b77553'], ['Баварский кирпич','#985137'], ['Красный кирпич','#9b432f'], ['Обожжённый кирпич','#743e34'], ['Кирпич мокко','#604137'],
    ['Белый кирпич','#e2dfd8'], ['Мраморный кирпич','#beb3a4'], ['Бежевый кирпич','#ba9379'], ['Серый кирпич','#959595'], ['Графитовый кирпич','#545052'], ['Кирпич антрацит','#363739']
  ],
  stone: [['Известняк','#d9caba'],['Песчаник','#b19b7f'],['Серый камень','#868380'],['Сланец','#5f5e5e'],['Гранит','#49474a'],['Базальт','#343334']],
  pvc: [['Белый','#f8f8f3'],['Светло-серый','#abadaf'],['Серый','#707376'],['Антрацит','#35393b'],['Чёрный','#1d1f24'],['Шоколад','#49332d'], ...wood.slice(0,6)],
  perforated: metal, smooth: metal
}
export const sections = {
  facade: {title:'Фасад', icon:'facade'}, roof:{title:'Кровля', icon:'roof', choices:['metal','seam','shingle','tile']},
  windows:{title:'Окна', icon:'windows', choices:['pvc'], color:'Ламинация рам'},
  soffits:{title:'Софиты', icon:'soffits', choices:['perforated','smooth','plank'], color:'Цвет подшивки'},
  base:{title:'Цоколь', icon:'base', choices:['stone','brick']},
  porch:{title:'Крыльцо', icon:'porch', choices:['timber'], color:'Цвет дерева'}
}
export const faces = {
  front:{title:'Фронтоны', choices:['plank','siding','brick','timber']},
  side:{title:'Боковые стены', choices:['metal','siding','brick','timber']}
}
export const defaults = {
  front:['plank',1], side:['metal',4], uniform:false,
  roof:['metal',4], windows:['pvc',3], soffits:['plank',1], base:['stone',2], porch:['timber',1],
  guard:true, rail:true, trim:false
}
export const initialColor = {plank:1,siding:0,brick:2,timber:1,metal:4,seam:4,shingle:4,tile:4,stone:2,perforated:0,smooth:0}
export function effective(state) {
  if(state.uniform==='side') return {...state,front:state.side}
  return {...state,side:state.uniform?state.front:state.side}
}
export const colorName = ([type,index]) => palettes[type][index][0]
export const colorHex = ([type,index]) => palettes[type][index][1]
export function summary(state,project) {
  const s = effective(state)
  const finish = part => finishes[part[0]]+' · '+colorName(part)
  return [
    [project.zones?.front||'Фронтоны',finish(s.front)], [project.zones?.side||(project.inserts?'Боковые стены и вставки':'Боковые стены'),finish(s.side)],
    ['Кровля', finish(s.roof)], ['Снегозадержатели', s.guard?'Есть':'Нет'],
    ['Ламинация окон', colorName(s.windows)], ['Наличники',s.trim?'В цвет окон':project.trim],
    ['Софиты',finish(s.soffits)], ['Цоколь',finish(s.base)], [s.carport==null?'Крыльцо':'Крыльцо и терраса', colorName(s.porch)],
    [s.carport==null?'Ограждение крыльца':'Перила у ступеней',s.rail?'Есть':'Нет'],
    ...(s.carport==null?[]:[['Навес для автомобиля',s.carport?'Есть':'Нет']])
  ]
}
export function encode(state){
  const kinds = Object.keys(finishes)
  const keys=Object.keys(defaults)
  if(state.carport!=null)keys.push('carport')
  return keys.map(key=> {
    const v=state[key]
    if(key==='uniform'&&v==='side')return 2
    return Array.isArray(v)?kinds.indexOf(v[0]).toString(36)+v[1].toString(36):Number(v)
  }).join('')
}
export function decode(code='',start=defaults) {
  const result = {...start}
  let i=0
  if(code.length!==encode(start).length || !/^[0-9a-z]+$/.test(code))return null
  for(const key in start){
    if(Array.isArray(start[key])){
      const type = Object.keys(finishes)[parseInt(code[i++],36)]
      const index = parseInt(code[i++],36)
      if(!(faces[key]||sections[key]).choices.includes(type)||!palettes[type]?.[index])return null
      result[key]=[type,index]
    }else{
      if(key==='uniform'&&code[i]==='2'){result[key]='side';i++;continue}
      if(!'01'.includes(code[i])) return null
      result[key]=code[i++]==='1'
    }
  }
  return result
}
