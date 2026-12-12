import {places,props,capacity} from './plot.js'
import {icon} from './icons.js'

export function yardPanel(container,asset,change){
  const tile=(kind,i,label,active)=>'<button data-yard="'+kind+'" data-value="'+i+'" aria-pressed="'+active+'">'+
    '<img src="'+asset('yard/'+kind+'-'+i+'.webp')+'" alt=""><span>'+label+'</span></button>'
  const tool=(id,image,label,disabled=false)=>'<button data-yard="'+id+'" aria-label="'+label+'" title="'+label+'"'+(disabled?' disabled':'')+'>'+icon(image,18)+'</button>'
  function render(plot,night,selection,canUndo){
    const item=plot.items[selection],count=plot.items.length
    const tab=(id,image,label,active)=>'<button data-yard="'+id+'" aria-pressed="'+active+'">'+icon(image,17)+label+'</button>'
    const y=container.querySelector('.yard-scroll')?.scrollTop||0
    const focus=container.contains(document.activeElement)?document.activeElement.dataset:null
    container.innerHTML='<div class="yard-scroll"><h2>Окружение</h2>'+
      '<div class="places">'+places.map((name,i)=>tile('place',i,name,plot.bg===i)).join('')+'</div>'+
      '<div class="weather"><div class="zones">'+tab('summer','Leaf','Лето',!plot.winter)+tab('winter','Snowflake','Зима',plot.winter)+'</div>'+
      '<div class="zones">'+tab('day','Sun','День',!night)+tab('night','Moon','Ночь',night)+'</div></div>'+
      '<div class="yard-heading"><h2>На участке</h2><span>'+count+' / '+capacity+'</span></div>'+
      '<div class="prop-list">'+props.map(({name},i)=>tile('item',i,name,item?.type===i)).join('')+'</div>'+
      '<p class="yard-help">Нажмите на предмет, чтобы добавить. Перетащите его или нажмите на свободное место на участке.</p>'+
      '<div class="yard-bottom"><button class="shuffle" data-yard="arrange">'+icon('Sparkles',18)+'Готовая расстановка</button>'+
      tool('back','Undo2','Отменить действие',!canUndo)+tool('clear','Trash2','Убрать все предметы',!count)+'</div></div>'+
      (item?'<div class="item-tools"><div class="step-item">'+tool('previous','ChevronLeft','Предыдущий предмет')+
      '<strong aria-live="polite">'+props[item.type].name+'</strong>'+tool('next','ChevronRight','Следующий предмет')+'</div>'+
      tool('rotate','RotateCw','Повернуть на 45°')+tool('copy','Copy','Дублировать')+tool('remove','Trash2','Удалить')+'</div>':'')
    container.querySelector('.yard-scroll').scrollTop=y<30?0:y
    if(focus?.yard){
      const find='[data-yard="'+focus.yard+'"]'+(focus.value?'[data-value="'+focus.value+'"]':'')
      container.querySelector(find)?.focus({preventScroll:true})
    }
  }
  container.addEventListener('click',e=>{
    const button=e.target.closest('[data-yard]')
    if(button)change(button.dataset.yard,Number(button.dataset.value))
  })
  return {render}
}
