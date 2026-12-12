import {icon} from './icons.js'
import {sections,faces,finishes,palettes,colorName,colorHex,initialColor,effective} from './catalog.js'

export function createPanel(container,swatch,state,project,change){
  let active='facade', zone='front'
  let selected={}
  const currentZone=()=>state.uniform?(state.uniform==='side'?'side':'front'):zone
  const pref=(part,kind)=>selected[part+kind]??initialColor[kind]??0
  function preview(value,big=false){
    return '<span class="texture" style="background-color:'+colorHex(value)+';background-image:url('+swatch(value,big)+')"></span>'
  }
  function toggle(key,label){
    return '<button class="switch" data-toggle="'+key+'" role="switch" aria-checked="'+!!state[key]+'">'+label+'<span></span></button>'
  }
  function options(key){
    const isWall=key==='facade', part=isWall?currentZone():key
    const {choices,color}=faces[part]||sections[key]
    const [kind,pick]=state[part]
    const html=[]
    if(isWall&&!state.uniform){
      html.push('<div class="zones" role="group" aria-label="Зона фасада">'+
        Object.entries(faces).map(([id,f])=>'<button data-zone="'+id+'" aria-pressed="'+(id===part)+'">'+(project.zones?.[id]||f.title)+'</button>').join('')+'</div>')
      if(project.inserts&&zone==='side')html.push('<p class="side-note">Вместе с боковыми стенами меняются вертикальные вставки на фронтонах.</p>')
    }
    if(choices.length>1){
      if(isWall&&state.uniform)html.push('<p class="label">Материал всего фасада</p>')
      if(!isWall)html.push('<p class="label">'+(key==='soffits'?'Тип подшивки':'Материал')+'</p>')
      html.push('<div role="group" aria-label="Материал" class="materials" style="--count:'+choices.length+'">'+choices.map(id=>{
        const isCurrent=id===kind
        const thumb=[id,isCurrent?pick:pref(part,id)]
        return '<button class="sample" data-material="'+id+'" aria-pressed="'+isCurrent+'">'+
          '<span class="sample-pic">'+preview(thumb,true)+(isCurrent?'<span class="check">'+icon('Check',13)+'</span>':'')+'</span>'+
          '<span class="material-name">'+(id==='tile'?'Металло&shy;черепица':finishes[id])+'</span></button>'
      }).join('')+'</div>')
    }
    html.push('<div class="label">'+(color||'Цвет')+'<span aria-live="polite">'+colorName(state[part])+'</span></div>')
    html.push('<div class="palette" role="group" aria-label="Цвет">'+palettes[kind].map(([name],index)=>
      '<button class="tone" data-color="'+index+'" aria-label="'+name+'" title="'+name+'" aria-pressed="'+(index===pick)+'">'+preview([kind,index])+
      (index===pick?icon('Check',19):'')+'</button>').join('')+'</div>')
    if(isWall)html.push(toggle('uniform','Один материал на весь фасад'))
    if(key==='roof')html.push(toggle('guard','Снегозадержатели'))
    if(key==='windows')html.push(toggle('trim','Наличники в цвет рам'))
    if(key==='porch'){
      html.push(toggle('rail',state.carport==null?'Ограждение крыльца':'Перила у ступеней'))
      if(state.carport!=null)html.push(toggle('carport','Навес для автомобиля'))
    }
    return '<div class="options">'+html.join('')+'</div>'
  }
  function render(focus='',scroll=false){
    const s=effective(state)
    container.innerHTML=Object.entries(sections).map(([key,{title,icon:symbol}])=>{
      const open=key===active
      if(key==='porch'&&state.carport!=null)title='Терраса и навес'
      const value=key==='facade'?s.front:s[key]
      const text=key==='windows'?colorName(value):finishes[value[0]]+' · '+colorName(value)
      const description=['windows','porch'].includes(key)?colorName(value):finishes[value[0]]
      return '<section class="section '+(open?'open':'')+'">'+
        '<button class="section-head" data-section="'+key+'" aria-expanded="'+open+'">'+icon(symbol,23)+'<span>'+title+'</span>'+
        (!open?'<span class="choice" title="'+text+'"><span>'+description+'</span>'+preview(value)+'</span>':'')+icon(open?'ChevronUp':'ChevronDown',19)+'</button>'+
        (open?options(key):'')+'</section>'
    }).join('')
    if(focus)container.querySelector(focus)?.focus({preventScroll:true})
    if(scroll){
      const section=container.querySelector('.open')
      if(section){
        const {top,bottom}=section.getBoundingClientRect()
        const rect=container.getBoundingClientRect()
        if(top<rect.top||bottom>rect.bottom)container.scrollTop+=top-rect.top
      }
    }
  }
  container.addEventListener('click',e=>{
    const button=e.target.closest('button')
    if(!button)return
    const {section,material,color,zone:target,toggle}=button.dataset
    const part=active==='facade'?currentZone():active
    let focus=''
    if(section){
      active=active===section?'':section
      focus='[data-section="'+section+'"]'
    }else if(target){
      zone=target
      focus='[data-zone="'+target+'"]'
    }else if(material){
      selected[part+state[part][0]]=state[part][1]
      change(part,[material,pref(part,material)])
      focus='[data-material="'+material+'"]'
    }else if(color!=null){
      change(part,[state[part][0],+color])
      focus='[data-color="'+color+'"]'
    }else if(toggle){
      if(toggle==='uniform')zone=currentZone()
      change(toggle,toggle==='uniform'&&zone==='side'&&!state.uniform?'side':!state[toggle])
      focus='[data-toggle="'+toggle+'"]'
    }
    render(focus,!!section||!!target)
  })
  render()
  return {reset(next=project){
    project=next
    zone='front'
    selected={}
    active='facade'
    render()
    container.scrollTop=0
  }}
}
