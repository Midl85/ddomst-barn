import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readProject} from '../src/projects.js'

const base=process.argv[2]||'http://localhost:3000/'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']})
const page=await browser.newPage({viewport:{width:1366,height:850},reducedMotion:'reduce'})
page.setDefaultTimeout(90000)
const $=s=>page.locator(s)
const errors=[]
page.on('pageerror',e=>errors.push(e.message))
page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
const waitScene=(view,frame)=>page.waitForFunction(([view,frame])=>{
  const stage=document.querySelector('.guide-stage').dataset
  return stage.view===view&&(frame===undefined||Number(stage.frame)===frame)
},[view,frame])
const pressed=()=>page.locator('.scene-switch [aria-pressed=true]').evaluateAll(nodes=>nodes.map(el=>el.dataset.scene))
try{
  await page.goto(base+'#home')
  await $('.model-poster').waitFor()
  assert.deepEqual(await pressed(),['winter','day'])
  for(const [scene,season,light,theme] of [
    ['night','winter','night','winter-night'],['summer','summer','night','night'],
    ['day','summer','day','day'],['winter','winter','day','winter']
  ]){
    await $('[data-scene='+scene+']').click()
    assert.deepEqual(await pressed(),[season,light])
    assert.equal(await $('.intro').getAttribute('data-theme'),theme)
    const result=readProject((await $('.model-link').getAttribute('href')).slice(1))
    assert.equal(!!result.plot.winter,season==='winter')
    assert.equal(!!result.evening,light==='night')
    const source=await $('.model-poster').evaluate(async img=>{await img.decode();return img.src.slice(0,200)})
    if(!source.startsWith('data:'))assert.ok(source.endsWith('/home/'+theme+'.webp'))
  }
  console.log('Both independent switches, posters and editor links passed')
  await page.goto(base+'#tools')
  await waitScene('catalog')
  await page.waitForFunction(()=>document.querySelector('#tools').getBoundingClientRect().top<115)
  assert.equal(await $('.guide-toggle').getAttribute('aria-label'),'Воспроизвести')
  await page.evaluate(()=>Promise.all(Array.from(document.querySelectorAll('.guide-stage img'),img=>img.decode())))
  for(const [i,view,link] of [[1,'drag','barn'],[2,'finish','barn'],[3,'second','barn~e1'],[0,'catalog','catalog']]){
    await $('[data-step="'+i+'"]').click()
    await waitScene(view)
    assert.equal(await $('#guide-player a').getAttribute('href'),'#'+link)
  }
  console.log('Direct link, reduced motion and four step selectors passed')
  await page.emulateMedia({reducedMotion:'no-preference'})
  await waitScene('start')
  await waitScene('catalog')
  await $('.guide-toggle').click()
  const progress=()=>$('.guide-progress div').getAttribute('style')
  const paused=await progress()
  await page.waitForTimeout(380)
  assert.equal(await progress(),paused)
  await $('.guide-toggle').click()
  await waitScene('house',8)
  await waitScene('drag')
  const frame=await $('.guide-stage').getAttribute('data-frame')
  await page.waitForFunction(n=>document.querySelector('.guide-stage').dataset.frame!==n,frame)
  await waitScene('house',32)
  for(const shot of [32,33,34,35])await waitScene('finish',shot)
  assert.equal(await $('.guide-shade').textContent(),'Морская волна')
  for(const view of ['first','second','edit'])await waitScene(view)
  assert.equal(await $('#guide-player a').getAttribute('href'),'#barn~e1')
  await $('.guide-replay').click()
  await waitScene('house',35)
  await waitScene('first')
  await waitScene('start')
  await page.emulateMedia({reducedMotion:'reduce'})
  console.log('Animation, pause, dragging, palette, both floor plans, replay and loop passed')
  for(const width of [1440,1024,970,800,540,390,320]){
    await page.setViewportSize({width,height:844})
    const over=await page.evaluate(()=>{
      const root=document.querySelector('#landing')
      const nodes=Array.from(document.querySelectorAll('.scene-switch,.model-link,.guide-controls a,.guide-steps button,.guide-caption'))
      return root.scrollWidth-root.clientWidth>1||nodes.some(n=>{
        const {left,right}=n.getBoundingClientRect()
        return left<0||right>innerWidth+1||n.scrollWidth>n.clientWidth+1
      })
    })
    assert.equal(over,false,'Overflow at '+width)
  }
  assert.deepEqual(errors,[])
  console.log('Responsive controls passed through 320 px')
}finally{await browser.close()}
