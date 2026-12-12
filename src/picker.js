import {projects,titleFor} from './projects.js'
import {icon} from './icons.js'

const all=Object.values(projects)
const normalize=value=>value.toLowerCase().replaceAll('ё','е').replaceAll('хл','xl')
  .replace(/(\d)\s*(?:на|[xх×*])\s*(?=\d)/g,'$1×').replace(/[,]/g,'.')
  .replace(/(\d+\.\d+|\d+)(?=×|\s|$)/g,n=>String(Number(n))).replace(/[^a-zа-я0-9×.]+/g,' ').trim()
const index=new Map(all.map(p=>[p,normalize([p.name,p.dimensions,p.dimensions.split('×').reverse().join('×'),
  p.id,p.url.split('/').pop(),p.area,p.design?.blocks.some(b=>b.walls[0].includes('g'))?'гараж':''].join(' '))]))
export function searchHouses({query='',floors='',beds='',area='',sort=''}){
  const words=normalize(query).split(' ')
  const rows=all.filter(p=>{
    if(floors&&p.floorCount!==Number(floors))return false
    if(beds&&Math.min(4,p.beds)!==Number(beds))return false
    if(area==='small'&&p.areaValue>=100||area==='medium'&&(p.areaValue<100||p.areaValue>=150)||area==='large'&&p.areaValue<150)return false
    const text=index.get(p)
    return words.every(w=>{
      if(w.includes('×'))return text.split(' ').includes(w)
      if(words.length>1&&/^\d$/.test(w))return normalize(p.name).split(' ').includes(w)
      return text.includes(w)
    })
  })
  if(sort==='asc'||sort==='desc')rows.sort((a,b)=>(a.areaValue-b.areaValue)*(sort==='asc'?1:-1))
  if(sort==='name')rows.sort((a,b)=>a.name.localeCompare(b.name,'ru',{numeric:true})||a.areaValue-b.areaValue)
  return rows
}
function menu(key,label,values){
  return '<label class="picker-select"><select name="'+key+'" aria-label="'+label+'"><option value="">'+label+'</option>'+
    values.map(([value,name])=>'<option value="'+value+'">'+name+'</option>').join('')+'</select>'+icon('ChevronDown',16)+'</label>'
}
// Keep search and sort while comparing several houses in the same tab.
let lastFilters={}
export function showCatalog(dialog,project,show,asset,stats){
  const bar='<form class="picker-tools"><label class="search">'+icon('Search',19)+
    '<input type="search" name="query" aria-label="Поиск домов" placeholder="Название или размер" autocomplete="off"></label>'+
    menu('floors','Этажи',[[1,'1 этаж'],[2,'2 этажа']])+
    menu('beds','Спальни',[[1,'1 спальня'],[2,'2 спальни'],[3,'3 спальни'],[4,'4 и более']])+
    menu('area','Площадь',[['small','До 100 м²'],['medium','100–149 м²'],['large','От 150 м²']])+
    menu('sort','Сортировка',[['name','По названию'],['asc','Сначала компактные'],['desc','Сначала просторные']])+
    '<button type="reset" title="Сбросить фильтры" aria-label="Сбросить фильтры">'+icon('RotateCcw',18)+'</button></form>'
  show('Выберите дом <span class="result-count" aria-live="polite"></span><button class="new-project" data-action="create">'+icon('Plus',17)+'Свой дом</button>',bar+
    '<div class="picker-scroll"><div class="project-cards"></div><div class="no-projects" hidden>Подходящих домов нет<button class="btn secondary" type="button">Сбросить фильтры</button></div></div>','catalog')
  const controls=dialog.querySelector('form'),grid=dialog.querySelector('.project-cards')
  const empty=dialog.querySelector('.no-projects')
  if(location.hash!=='#catalog'){
    for(const [key,value] of Object.entries(lastFilters))controls.elements.namedItem(key).value=value
  }
  function refresh(){
    const filters=Object.fromEntries(new FormData(controls))
    const found=searchHouses(filters)
    lastFilters=found.length?filters:{}
    dialog.querySelector('.result-count').textContent=found.length===all.length?all.length:found.length+' из '+all.length
    if(!filters.sort&&found.includes(project))found.unshift(found.splice(found.indexOf(project),1)[0])
    empty.hidden=found.length!==0
    controls.querySelector('[type=reset]').disabled=!Object.values(filters).some(Boolean)
    grid.innerHTML=found.map((p,i)=>{
      const current=p===project
      return '<button class="project-card" data-action="choose" data-project="'+p.id+'" aria-pressed="'+current+'">'+
        '<img loading="'+(i<6?'eager':'lazy')+'" decoding="async" src="'+asset(p.cover)+'" alt="">'+
        (current?'<span class="selected">'+icon('Check',14)+'Выбран</span>':'')+
        '<span class="name">'+p.name+' <span>'+p.dimensions+' м</span></span><span class="stats">'+stats(p)+'</span></button>'
    }).join('')
    grid.parentElement.scrollTop=0
  }
  controls.addEventListener('submit',e=>{e.preventDefault();if(grid.childElementCount===1)grid.firstElementChild.click()})
  controls.addEventListener('input',refresh)
  controls.addEventListener('reset',e=>{
    e.preventDefault()
    for(const input of controls.querySelectorAll('input,select'))input.value=''
    refresh()
  })
  empty.querySelector('button').onclick=()=>controls.reset()
  refresh()
}

// Original elevations are kept separate from the interactive approximation.
export function showViews(dialog,project,show,asset){
  const slides=[project.cover,...project.views]
  const labels=slides.map((_,i)=>i===0?'Обложка':(project.id==='barnfamily'?'Вид ':'Фасад ')+i)
  show(titleFor(project),'<div class="source-image plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб изображения"><img alt=""></button></div>'+
    '<div class="view-strip">'+slides.map((path,i)=>'<button data-slide="'+i+'"><img alt="" src="'+asset(path)+'">'+labels[i]+'</button>').join('')+'</div>'+
    '<a href="'+project.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+icon('ArrowUpRight',16)+'</a>','sources')
  const image=dialog.querySelector('.source-image img'),buttons=[...dialog.querySelectorAll('[data-slide]')]
  function choose(i){
    image.closest('.source-image').classList.remove('zoomed')
    image.src=asset(slides[i])
    image.alt=labels[i]+' · '+project.name
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))
  }
  buttons.forEach((b,i)=>b.onclick=()=>choose(i))
  choose(slides.length>1?1:0)
}
