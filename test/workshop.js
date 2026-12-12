import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {projects,projectCode,readProject} from '../src/projects.js'
import {ownHouse,starter,builderKey} from '../src/creative.js'
import {original,valid,rooms,walls,wallRun,moveWall,combine,divide,total,encodeFloors,decodeFloors} from '../src/partitions.js'
import {createCatalogHouse} from '../src/homes.js'
import {Box3} from 'three'

let count=0,moves=0
for(const p of Object.values(projects)){
  const bases=original(p)
  assert.equal(bases.length,p.floorCount)
  assert.deepEqual(decodeFloors(p,encodeFloors(bases)),bases)
  for(const g of bases){
    count++
    assert.ok(valid(g,g),p.id)
    for(const w of walls(g)){
      if(w.outer){
        assert.equal(moveWall(g,w,200),g)
        continue
      }
      for(const whole of [true,false]){
        const v=wallRun(g,w,whole)
        for(const pos of [-5000,5000,v.pos+10]){
          const next=moveWall(g,v,pos)
          assert.ok(valid(next,g),p.id)
          assert.equal(total(next),total(g))
          assert.equal(rooms(next).length,rooms(g).length)
          moves++
        }
      }
      const merged=combine(g,w.a,w.b)
      assert.ok(valid(merged,g))
      assert.equal(rooms(merged).length,rooms(g).length-1)
    }
    for(const {id} of rooms(g))for(const axis of [0,1]){
      const split=divide(g,id,axis)
      if(!split)continue
      assert.ok(valid(split.grid,g))
      assert.equal(rooms(split.grid).length,rooms(g).length+1)
      assert.deepEqual(combine(split.grid,split.next,id),g)
    }
  }
}
assert.equal(count,87)
const bad=original(projects.barn)
bad[0].x[1]=9999
assert.equal(decodeFloors(projects.barn,encodeFloors(bad)),null)
assert.equal(decodeFloors(projects.barn,encodeFloors(original(projects.timba))),null)
for(const invalid of ['barn~e3','barn~eb','create~f!','svoi~e2','barn~fAA','my9919999','my1g10000'])assert.equal(readProject(invalid),null)
for(let i=0;i<30;i++){
  const p=ownHouse(builderKey({...starter,width:i%2?400:1400,depth:i%2?1400:400,levels:i%2+1,roof:i%5,windows:i%4,terrace:i%3,porch:(i*3)%5}))
  const design=createCatalogHouse({map:()=>null},p)
  design.update(p.start)
  const bounds=new Box3().setFromObject(design.model)
  assert.ok([...bounds.min,...bounds.max].every(Number.isFinite),p.id)
  assert.deepEqual(readProject(projectCode(p,p.start,false,null,original(p),'b')).project.custom,p.custom)
}
console.log(count,'floors,',moves,'wall checks and 30 custom houses passed')
if(process.argv[2]==='--geometry')process.exit(0)

const base=process.argv[2]||'http://localhost:3000/'
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium', args:['--no-sandbox','--enable-unsafe-swiftshader']})
const page=await b.newPage({viewport:{width:1366,height:840},reducedMotion:'reduce',acceptDownloads:true,hasTouch:true})
page.setDefaultTimeout(50000)
const errors=[]
page.on('pageerror',err=>{errors.push(err);console.error(err.message)})
page.on('response',response=>{if(response.status()>=400)errors.push(response.status()+' '+response.url())})
const $=s=>page.locator(s)
const action=a=>$('button[data-action="'+a+'"]').click()
const tool=t=>$('button[data-tool="'+t+'"]').click()
const data=()=>readProject(page.url().split('#')[1])
const shot=async n=>{
  await page.screenshot({path:'/tmp/test-workshop-'+n+'.png'})
  console.log(n)
}
const choose=async id=>{
  await action('projects')
  await $('button[data-project="'+id+'"]').click()
}
async function drag(touch){
  const bounds=await $('#paper .upright').first().boundingBox()
  const x=bounds.x+bounds.width/2,y=bounds.y+bounds.height/2
  if(touch){
    const c=await page.context().newCDPSession(page)
    for(const [type,dx] of [['touchStart',0],['touchMove',12],['touchMove',38],['touchEnd',38]]){
      await c.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:x+dx,y}]})
    }
    await c.detach()
  }else{
    await page.mouse.move(x,y)
    await page.mouse.down()
    await page.mouse.move(x+53,y,{steps:7})
    await page.mouse.up()
  }
}
try{
  await page.goto(base+'#barn~e1',{waitUntil:'networkidle'})
  await $('#view canvas').waitFor({state:'attached'})
  await $('#board:not([hidden])').waitFor()
  assert.equal(await $('#paper [data-room]').count(),6)
  await shot('barn')
  await drag(false)
  await page.waitForFunction(()=>location.hash.includes("~f"),null,{timeout:4000})
  const first=data().plans[0]
  assert.ok(valid(first,original(projects.barn)[0]))
  assert.ok(first.x[1]>370)
  assert.equal(first.x.length,4)
  await tool('part')
  await tool('less')
  assert.equal(data().plans[0].x.length,5)
  await tool('undo')
  assert.deepEqual(data().plans[0],first)
  await tool('redo')
  await tool('undo')
  await tool('split1')
  assert.equal(await $('#paper [data-room]').count(),7)
  await $('#room-kind').selectOption('J')
  assert.ok(Object.values(data().plans[0].labels).includes('J'))
  await tool('delete')
  assert.equal(await $('#paper [data-room]').count(),6)
  await tool('undo')
  await tool('floor1')
  await tool('original')
  await $('.plan-scroll img').evaluate(img=>img.decode())
  await action('close')
  await tool('volume')
  assert.equal(await $('#volume canvas').count(),1)
  await shot('cutaway')
  await tool('flat')
  await action('share')
  const link=await $('#url').inputValue()
  assert.equal(link,page.url())
  await action('close')
  await choose('svoi')
  await choose('barn')
  assert.deepEqual(data().plans,readProject(link.split('#')[1]).plans)
  await page.goto(link,{waitUntil:'networkidle'})
  await page.reload({waitUntil:'networkidle'})
  await $('#view canvas').waitFor({state:'attached'})
  assert.equal(await $('[data-tool=floor1]').getAttribute('aria-pressed'),'true')
  await action('outside')
  await action('plans')
  await action('second')
  await action('editplan')
  assert.equal(data().view,'2')
  await tool('floor0')
  await tool('reset')
  await page.setViewportSize({width:375,height:720})
  await drag(true)
  await page.waitForFunction(()=>document.querySelector('.wall-step')?.innerText.includes('слева'))
  assert.ok(data().plans[0].x[1]>370)
  await shot('touch')
  await action('projects')
  await $('.new-project').click()
  await tool('width+')
  await tool('levels2')
  assert.equal(data().project.custom.width,950)
  await $('[data-component=roof][data-option="2"]').click()
  await $('[data-component=terrace][data-option="1"]').click()
  await $('[data-component=porch][data-option="1"]').click()
  await $('[data-component=windows][data-option="2"]').click()
  assert.deepEqual(data().project.custom,{width:950,depth:600,levels:2,roof:2,windows:2,porch:1,terrace:1})
  await shot('builder')
  await tool('draw')
  assert.equal(await $('#paper [data-room]').count(),1)
  await tool('split0')
  await $('#room-kind').selectOption('A')
  await tool('floor1')
  await $('[data-layout=barn]').click()
  await tool('shell')
  await tool('depth+')
  assert.equal(total(data().plans[0]),950*650)
  await tool('draw')
  await page.setViewportSize({width:1366,height:840})
  await shot('custom')
  const [file]=await Promise.all([page.waitForEvent('download'),tool('export')])
  assert.match(file.suggestedFilename(),/floor-2.svg$/)
  await file.saveAs('/tmp/test-workshop-floor.svg')
  await action('house')
  await $('[data-material=brick]').click()
  await action('yard')
  await $('[data-yard=arrange]').click()
  await action('edit')
  const saved=data()
  assert.ok(saved.plot.items.length>=8)
  assert.equal(saved.settings.front[0],'brick')
  await action('save')
  assert.equal(await $('.print-plan').count(),2)
  await $('.snapshot').evaluate(img=>img.decode())
  await page.pdf({path:'/tmp/test-workshop.pdf',format:'A4',printBackground:true})
  await action('close')
  await choose('timbaxl')
  await $('header [data-action=create]').click()
  await action('resume')
  assert.deepEqual(data(),saved)
  assert.deepEqual(errors,[])
  console.log('Workshop passed')
}finally{await b.close()}
