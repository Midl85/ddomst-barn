import {icon} from './icons.js'
import {projects} from './projects.js'
import {kinds} from './floor-data.js'
import {original,rooms,walls,wallRun,moveWall,combine,divide,metres,square,total,resize,limit} from './partitions.js'
import {ownHouse,choices,builderKey} from './creative.js'
import {planArt} from './plan-art.js'
import {interior} from './dollhouse.js'

const btn=(tool,label,symbol='',css='',disabled=false)=>'<button class="'+css+'" data-tool="'+tool+'" title="'+label+'" aria-label="'+label+'"'+(disabled?' disabled':'')+'>'+
  (symbol?icon(symbol,18):'')+(css.includes('square-btn')?'':label)+'</button>'
const squareBtn=(tool,name,symbol,disabled=false)=>btn(tool,name,symbol,'square-btn',disabled)
const selected=on=>' aria-pressed="'+!!on+'"'
const largest=g=>rooms(g).sort((a,b)=>b.area-a.area)[0].id
const options=(kind)=>Object.entries(kinds).map(([id,[label]])=>'<option value="'+id+'"'+(kind===id?' selected':'')+'>'+label+'</option>').join('')
const areaList=g=>rooms(g).map(({id,kind,area},i)=>'<li><span>'+(i+1)+'. '+kinds[kind][0]+'</span><b>'+square(area)+'</b></li>').join('')
export function printPlans(plans){
  return plans.map((g,i)=>'<section class="print-plan"><h3>Этаж '+(i+1)+' · '+square(total(g))+'</h3>'+planArt(g)+
    '<ol>'+areaList(g)+'</ol><p>Эскиз планировки. Площади рассчитаны без вычета толщины стен.</p></section>').join('')
}

export function createWorkshop({asset,change,replace,prepare,reference,toast}){
  const $=s=>document.querySelector(s)
  const board=$('#board'),tools=$('#workshop'),paper=$('#paper'),volume=$('#volume')
  let project,plans,dirty,page='',index=0,room,wall,drag,model,spatial=false,zoom=1
  let past=[],future=[],whole=true
  const grid=()=>plans[index]
  const current=()=>rooms(grid()).find(r=>r.id===room)
  function load(p,edits,view=''){
    project=p
    plans=edits||original(p)
    whole=true
    dirty=!!edits
    index=0
    past=[]
    future=[]
    room=largest(grid())
    wall=null
    zoom=1
    spatial=false
    $('#construct-tab').hidden=!p.custom
    document.body.classList.toggle('custom-house',!!p.custom)
    show(view)
  }
  function show(next=''){
    drag=null
    if(next==='b'&&!project.custom)next=''
    if(next&&next!=='b')next=String(Math.min(project.floorCount,Math.max(1,Number(next)||1)))
    page=next
    if(next)prepare()
    const drawing=next&&next!=='b'
    tools.hidden=!next
    board.hidden=!drawing
    if(!drawing)model?.clear()
    if(next){
      $('#panel').hidden=true
      $('#yard-panel').hidden=true
    }
    for(const [key,active] of [['house',!next],['yard',false],['edit',drawing],['construct',next==='b']]){
      $('.editor-tabs [data-action='+key+']').setAttribute('aria-pressed',String(!!active))
    }
    document.body.classList.toggle('drawing-mode',!!drawing)
    tools.scrollTop=0
    if(drawing&&Number(next)-1!==index){
      index=Number(next)-1
      room=largest(grid())
      wall=null
      zoom=1
    }
    if(next)render()
  }
  const snapshot=()=>({project,plans,dirty,index,room})
  function push(before=snapshot()){
    past.push(before)
    if(past.length>60)past.shift()
    future=[]
  }
  function restore(from,to){
    if(!from.length)return
    to.push(snapshot())
    const prev=from.pop()
    const rebuild=project.id!==prev.project.id
    ;({project,plans,dirty,index,room}=prev)
    if(rebuild)replace(project)
    if(page!=='b')page=String(index+1)
    wall=null
    render()
    change()
  }
  function setGrid(g,selection=room,handle=null){
    if(g===grid())return
    push()
    plans=plans.map((item,i)=>i===index?g:item)
    room=selection
    wall=handle
    dirty=true
    render()
    change()
  }
  function build(c){
    const next=ownHouse(builderKey(c))
    if(!next||next.id===project.id)return
    const resized=original(next).map((g,i)=>plans[i]?resize(plans[i],c.width,c.depth):g)
    if(resized.some(g=>!g))return toast('Сначала увеличьте слишком узкую комнату')
    push()
    plans=resized
    index=Math.min(index,plans.length-1)
    room=largest(grid())
    wall=null
    project=next
    replace(project)
    render()
    change()
  }
  function history(){
    return '<div class="history">'+squareBtn('undo','Отменить','Undo2',!past.length)+
      squareBtn('redo','Повторить','Redo2',!future.length)+'</div>'
  }
  function shell(){
    const c=project.custom
    const stepper=(key,label)=>'<div class="size-control"><label>'+label+'</label><div>'+
      btn(key+'-','Уменьшить','Minus','square-btn',c[key]===400)+'<strong>'+metres(c[key])+' м</strong>'+
      btn(key+'+','Увеличить','Plus','square-btn',c[key]===1400)+'</div></div>'
    let html='<div class="bench-row"><h2>Соберите дом</h2>'+history()+'</div><div class="size-pair">'+
      stepper('width','Ширина')+stepper('depth','Глубина')+'</div><div class="pair levels">'+
      [1,2].map(n=>'<button data-tool="levels'+n+'"'+selected(c.levels===n)+'>'+n+(n===1?' этаж':' этажа')+'</button>').join('')+'</div>'+
      btn('draw','Планировать комнаты','plan','solid wide-btn')
    for(const [key,title] of [['roof','Форма крыши'],['windows','Окна'],['porch','Вход и терраса'],['terrace','Боковая веранда']]){
      html+='<h3>'+title+'</h3><div class="part-grid">'+choices[key].map(([label,id],i)=>{
        const source=projects[id]
        return '<button data-component="'+key+'" data-option="'+i+'"'+selected(c[key]===i)+'>'+
          (id?'<img alt="" src="'+asset(source.cover)+'">':'<i>'+icon('Minus')+'</i>')+
          '<span>'+label+(id?'<small>'+source.name+' '+source.dimensions+'</small>':'')+'</span></button>'
      }).join('')+'</div>'
    }
    tools.innerHTML=html+'<p class="fineprint">Размеры задают основной корпус. Террасы и крыльцо находятся за контуром комнат. При изменении габаритов план растягивается вместе с корпусом.</p>'
  }
  function renderPlan(g=grid(),handle=wall){
    if(spatial){
      model??=interior(volume)
      model.show(g,room)
    }else{
      paper.innerHTML=planArt(g,room,handle,true)
      const svg=paper.firstChild
      svg.style.width=svg.style.height=zoom*100+'%'
    }
  }
  function wallControls(w){
    if(!w)return ''
    const length=w.chain.at(-1).end-w.chain[0].start
    const scope=w.joined?'<div class="pair scope"><button data-tool="whole"'+selected(whole)+'>Вся стена</button>'+
      '<button data-tool="part"'+selected(!whole)+'>Участок стены</button></div>':''
    return '<div class="wall-card"><div class="bench-row"><strong>Перегородка</strong><span>'+metres(length)+' м</span></div>'+scope+
      '<div class="wall-step">'+btn('less','−10 см','', '',w.pos===w.low)+'<b>'+metres(w.pos)+' м '+(w.axis?'сверху':'слева')+'</b>'+
      btn('more','+10 см','','',w.pos===w.high)+'</div>'+btn('combine',w.joined&&whole?'Объединить две комнаты':'Убрать стену','Combine','outline wide-btn')+'</div>'
  }
  function render(){
    if(!page)return
    if(page==='b')return shell()
    const g=grid(),all=rooms(g)
    if(!g.labels[room])room=largest(g)
    const r=current()
    const size=r.area===r.w*r.h?metres(r.w)+' × '+metres(r.h)+' м':'Сложный контур'
    $('#board-head').innerHTML='<div><h2>'+project.name+' <span>'+project.dimensions+' м</span></h2>'+
      '<p>'+all.length+' помещ. · '+square(total(g))+' · Эскиз</p></div>'+
      '<div class="view-switch"><button data-tool="flat"'+selected(!spatial)+'>План</button>'+
      '<button data-tool="volume"'+selected(spatial)+'>Объём</button><button data-action="outside" title="Вернуться к дому">Фасад</button></div>'
    $('#board-foot').innerHTML='<div class="view-switch floor-switch">'+plans.map((_,i)=>
      '<button data-tool="floor'+i+'"'+selected(i===index)+'>'+(i+1)+' этаж</button>').join('')+'</div>'+
      (project.custom?btn('shell','К дому','facade','board-link'):btn('original','Оригинал','Scan','board-link'))+
      '<div class="view-switch zoom">'+squareBtn('zoomout','Отдалить','Minus')+squareBtn('fit','Вписать','Focus')+squareBtn('zoomin','Приблизить','Plus')+'</div>'
    paper.hidden=spatial
    volume.hidden=!spatial
    renderPlan()
    const ns=walls(g).filter(w=>!w.outer&&(w.a===room||w.b===room))
    const atLimit=all.length>=limit
    const horizontal=r.h>=150,vertical=r.w>=150
    tools.innerHTML='<div class="bench-row"><h2>Планировка</h2>'+history()+'</div>'+
      '<div class="room-controls"><div class="bench-row"><label for="room-kind">'+size+'</label><strong>'+square(r.area)+'</strong></div>'+
      '<select id="room-kind" aria-label="Назначение комнаты">'+options(r.kind)+'</select></div>'+wallControls(wall)+
      '<div class="bench-row add-line"><strong>Добавить комнату</strong><small>Разделить выбранную</small></div>'+
      '<div class="pair">'+btn('split0','По ширине','Columns2','solid',atLimit||!vertical)+btn('split1','По глубине','Rows2','solid',atLimit||!horizontal)+'</div>'+
      btn('delete','Убрать комнату','Trash2','remove wide-btn',!ns.length)+
      '<p class="plan-hint">'+(spatial?'Потяните объёмный план, чтобы повернуть его. Для перемещения стен выберите «План».':'Потяните за стрелки на стене или выберите её и меняйте положение с шагом 10 см. Внешний контур закреплён.')+'</p>'+
      '<h3>Помещения · '+all.length+'</h3><div class="room-list">'+all.map(({id,kind,area},i)=>
        '<button data-select="'+id+'"'+selected(id===room)+'><i style="background:'+kinds[kind][1]+'">'+(i+1)+'</i>'+
        kinds[kind][0]+'<span>'+square(area)+'</span></button>').join('')+'</div>'+
      (project.custom?'<h3>Готовая разбивка этажа</h3><div class="presets">'+['svoi','barn','individual'].map(id=>
        '<button data-layout="'+id+'">'+projects[id].name+'</button>').join('')+'</div>':'')+
      '<div class="bottom-tools">'+btn('reset','Вернуть исходный этаж','RotateCcw','outline wide-btn')+
      btn('export','Скачать план SVG','Download','outline wide-btn')+'</div>'+
      '<p class="fineprint">Эскиз без толщины стен, окон и дверей. Площади ориентировочные. Изменения несущих конструкций, лестниц и инженерных сетей требуют проверки проектировщика.</p>'
  }
  function choose(id,w=null){
    room=id
    wall=w?wallRun(grid(),w,whole):null
    tools.scrollTop=0
    render()
  }
  function nextWall(g,w,pos){
    const edge=walls(g).find(v=>v.axis===w.axis&&v.pos===pos&&v.a===w.a&&v.b===w.b&&v.start<=w.start&&v.end>=w.end)
    return edge?wallRun(g,edge,whole):null
  }
  function nudge(delta){
    const pos=Math.max(wall.low,Math.min(wall.high,wall.pos+delta))
    const g=moveWall(grid(),wall,pos)
    setGrid(g,room,nextWall(g,wall,pos))
  }
  function remove(onlyWall){
    const adjacent=walls(grid()).filter(w=>!w.outer&&(w.a===room||w.b===room))
    const w=onlyWall?wall:adjacent.sort((a,b)=>b.end-b.start-(a.end-a.start))[0]
    if(!w)return
    const other=room===w.a?w.b:w.a
    const keep=onlyWall?room:other
    setGrid(combine(grid(),onlyWall?other:room,keep),keep)
    toast('Помещения объединены')
  }
  function saveDrawing(){
    const image=planArt(grid()).replace('<svg ','<svg width="1400" height="1100" ')
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([image],{type:'image/svg+xml'}))
    a.download=project.file+'-floor-'+(index+1)+'.svg'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),2000)
  }
  function run(e){
    const node=e.target.closest('button')
    if(!node||!page||node.disabled)return
    const {tool,component,option,select,layout}=node.dataset
    const c=project.custom
    if(component)return build({...c,[component]:+option})
    if(select)return choose(select)
    if(layout){
      const basis=original(projects[layout])
      const next=resize(basis[index]||basis[0],c.width,c.depth)
      if(next)setGrid(next,largest(next))
      return
    }
    if(!tool)return
    if(tool==='undo')return restore(past,future)
    if(tool==='redo')return restore(future,past)
    if(tool==='reset'){
      const init=original(project)[index]
      return setGrid(init,largest(init))
    }
    if(tool==='export')return saveDrawing()
    if(tool==='original')return reference(index)
    if(tool==='draw'||tool==='shell'||tool.startsWith('floor')){
      show(tool==='shell'?'b':tool==='draw'?String(index+1):String(Number(tool.at(-1))+1))
      change()
      return
    }
    if(tool==='volume'||tool==='flat'){
      spatial=tool==='volume'
      if(!spatial)model?.clear()
      return render()
    }
    if(tool==='fit'||tool.startsWith('zoom')){
      const by=tool==='fit'?0:tool==='zoomin'?1.25:.8
      if(spatial)return model.zoom(by)
      const size=Math.max(1,Math.min(3,zoom*by))
      const x=(paper.scrollLeft+paper.clientWidth/2)/zoom,y=(paper.scrollTop+paper.clientHeight/2)/zoom
      zoom=size
      renderPlan()
      paper.scrollTo(x*zoom-paper.clientWidth/2,y*zoom-paper.clientHeight/2)
      return
    }
    if(tool==='whole'||tool==='part'){
      whole=tool==='whole'
      wall=wallRun(grid(),wall,whole)
      return render()
    }
    if(tool==='more'||tool==='less')return nudge(tool==='more'?10:-10)
    if(tool==='delete'||tool==='combine')return remove(tool==='combine')
    if(tool.startsWith('split')){
      const result=divide(grid(),room,+tool.at(-1))
      if(!result)return toast('Выберите другое направление или помещение')
      setGrid(result.grid,result.next)
      tools.scrollTop=0
      return
    }
    if(tool.startsWith('levels'))return build({...c,levels:+tool.at(-1)})
    const key=tool.slice(0,-1)
    if(key==='width'||key==='depth')build({...c,[key]:c[key]+(tool.endsWith('+')?50:-50)})
  }
  tools.addEventListener('change',e=>{
    if(e.target.id!=='room-kind')return
    setGrid({...grid(),labels:{...grid().labels,[room]:e.target.value}})
  })
  board.addEventListener('click',run)
  tools.addEventListener('click',run)
  function hit(e){
    const target=e.target.closest('[data-room],[data-wall]')
    if(!target)return
    const {wall:key,room:id}=target.dataset
    if(id)return {id}
    const edge=walls(grid())[Number(key)]
    if(!edge||edge.outer)return
    return {id:room===edge.b?room:edge.a,edge:wallRun(grid(),edge,whole)}
  }
  paper.addEventListener('pointerdown',e=>{
    if(e.button!==0||drag)return
    const pick=hit(e)
    if(!pick&&zoom===1)return
    const {id,edge}=pick||{id:room}
    const matrix=paper.firstChild.getScreenCTM().inverse()
    const coord=ev=>{
      const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(matrix)
      return edge?.axis?p.y:p.x
    }
    drag={id,pointer:e.pointerId,edge,coord,start:coord(e),x:e.clientX,y:e.clientY,left:paper.scrollLeft,top:paper.scrollTop}
    paper.setPointerCapture(e.pointerId)
    if(edge){
      e.preventDefault()
      choose(id,edge)
    }
  })
  paper.addEventListener('pointermove',e=>{
    if(!drag||drag.pointer!==e.pointerId)return
    if(!drag.edge){
      if(zoom>1)paper.scrollTo(drag.left+drag.x-e.clientX,drag.top+drag.y-e.clientY)
      return
    }
    const {edge,coord,start}=drag
    const pos=Math.min(edge.high,Math.max(edge.low,edge.pos+10*Math.round((coord(e)-start)/10)))
    if(pos===drag.pos)return
    drag.pos=pos
    drag.g=moveWall(grid(),edge,pos)
    drag.w=nextWall(drag.g,edge,pos)||edge
    renderPlan(drag.g,drag.w)
    const field=tools.querySelector('.wall-step b')
    if(field)field.textContent=metres(drag.w.pos)+' м '+(edge.axis?'сверху':'слева')
    const r=rooms(drag.g).find(r=>r.id===room)
    tools.querySelector('.room-controls strong').textContent=square(r.area)
    tools.querySelector('.room-controls label').textContent=r.area===r.w*r.h?metres(r.w)+' × '+metres(r.h)+' м':'Сложный контур'
  })
  function end(e){
    if(!drag||drag.pointer!==e.pointerId)return
    const last=drag
    drag=null
    if(e.type==='pointerup'){
      if(last.edge&&last.g&&last.g!==grid())return setGrid(last.g,room,last.w)
      if(!last.edge&&Math.hypot(last.x-e.clientX,last.y-e.clientY)<8)return choose(last.id)
    }
    render()
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])paper.addEventListener(name,end)
  paper.addEventListener('keydown',e=>{
    const pick=hit(e)
    if(!pick)return
    if(['Enter',' '].includes(e.key)){e.preventDefault();choose(pick.id,pick.edge)}
  })
  window.addEventListener('keydown',e=>{
    if(!page||$('#modal').open||e.target.matches('input,select'))return
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){
      e.preventDefault()
      if(e.shiftKey)restore(future,past)
      else restore(past,future)
    }
  })
  return {load,show,get page(){return page},get edits(){return dirty?plans:null},get plans(){return plans}}
}
