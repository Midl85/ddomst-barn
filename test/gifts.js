import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prizes,pick,stopAngle} from '../src/new-year-draw.js'

const counts=new Map()
for(let i=0;i<1000;i++){
  const amount=pick(i)
  counts.set(amount,(counts.get(amount)||0)+1)
}
assert.deepEqual([...counts.entries()].sort((a,b)=>a[0]-b[0]),[
  [5000,550],[10000,300],[20000,120],[30000,20],[50000,9],[100000,1]
])
for(const [i,p] of prizes.entries())assert.equal((i*60+stopAngle(p.amount))%360,0)
console.log('All 1,000 tickets and six stop angles verified')

const base=process.argv[2]||'http://localhost:3000/'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium', args:['--no-sandbox','--enable-unsafe-swiftshader']})
const errors=[]
async function open(context,hash=''){
  const page=await context.newPage()
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
  page.setDefaultTimeout(45000)
  await page.goto(base+hash,{waitUntil:'networkidle'})
  await page.evaluate(()=>document.fonts.ready)
  await page.waitForSelector('.ny-spin:enabled')
  return page
}
async function check(p,n){
  await p.waitForFunction(count=>document.querySelectorAll('.ny-ticket:enabled').length===count&&!document.querySelector('#gifts').classList.contains('spinning'),n)
  const {top,prize,live}=await p.evaluate(()=>{
    const labels=Array.from(document.querySelectorAll('.ny-rotor text'))
    labels.sort((a,b)=>a.getBoundingClientRect().y-b.getBoundingClientRect().y)
    return {
      top:labels[0].textContent,
      prize:Array.from(document.querySelectorAll('.ny-ticket:enabled b')).at(-1).textContent,
      live:document.querySelector('.ny-live strong')?.textContent
    }
  })
  assert.equal(prize,top)
  assert.equal(live,top)
  assert.equal(await p.isDisabled('.ny-spin'),n===3)
  assert.equal(await p.isDisabled('.ny-wheel'),n===3)
  return top
}

try{
  const desktop=await browser.newContext({viewport:{width:1366,height:850},reducedMotion:'reduce'})
  const p=await open(desktop)
  assert.equal(await p.locator('.intro').getAttribute('data-theme'),'winter')
  await p.click('.ny-invite')
  await p.waitForFunction(()=>document.querySelector('#gifts').getBoundingClientRect().top<120)
  await p.emulateMedia({reducedMotion:'no-preference'})
  await p.click('.ny-spin')
  await p.waitForSelector('#gifts.spinning')
  const animation=await p.evaluate(()=>document.querySelector('.ny-rotor').getAnimations()[0].effect.getTiming().duration)
  assert.ok(animation>3000)
  await p.evaluate(()=>{for(let i=0;i<6;i++)document.querySelector('.ny-wheel').click()})
  await check(p,1)
  await p.screenshot({path:'/tmp/ddomst-ny-one.png'})
  await p.click('.ny-wheel')
  await p.waitForSelector('#gifts.spinning')
  await p.emulateMedia({reducedMotion:'reduce'})
  await p.reload({waitUntil:'networkidle'})
  await check(p,2)
  console.log('Animated result, double-click guard and reload during spin passed')
  const other=await open(desktop,'#gifts')
  await check(other,2)
  await Promise.all([p,other].map(tab=>tab.evaluate(()=>document.querySelector('.ny-spin').click())))
  await Promise.all([p,other].map(tab=>check(tab,3)))
  const labels=await p.locator('.ny-ticket b').allTextContents()
  assert.deepEqual(labels,await other.locator('.ny-ticket b').allTextContents())
  await p.reload({waitUntil:'networkidle'})
  await check(p,3)
  assert.deepEqual(labels,await p.locator('.ny-ticket b').allTextContents())
  const files=new Set()
  for(let i=0;i<3;i++){
    const [download]=await Promise.all([p.waitForEvent('download'),p.locator('.ny-ticket').nth(i).click()])
    const file=download.suggestedFilename()
    assert.ok(file.startsWith('DDOMST-DEMO27-'+(i+1)+'-'))
    files.add(file)
    const path='/tmp/ddomst-ny-coupon-'+i+'.png'
    await download.saveAs(path)
    const png=readFileSync(path)
    assert.equal(png.readUInt32BE(16),1200)
    assert.equal(png.readUInt32BE(20),620)
  }
  assert.equal(files.size,3)
  await desktop.close()
  console.log('Cross-tab attempt limit, persistence and three coupon downloads passed')

  const phone=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'})
  const m=await open(phone,'#gifts')
  assert.ok((await m.locator('#gifts').boundingBox()).y<105)
  // Run a reproducible sequence, including the largest amount and a duplicate.
  await m.evaluate(()=>{
    const random=crypto.getRandomValues.bind(crypto)
    const tickets=[0,871,871]
    crypto.getRandomValues=array=>{
      random(array)
      if(array instanceof Uint32Array&&array.length===2)array[0]=tickets.shift()
      return array
    }
  })
  for(let i=1;i<=3;i++){
    await m.tap('.ny-spin')
    const result=await check(m,i)
    assert.equal(result.replace(/\D/g,''),i===1?'100000':'50000')
  }
  await m.screenshot({path:'/tmp/ddomst-ny-mobile.png'})
  await m.tap('.ny-rules summary')
  assert.equal(await m.locator('.ny-rules li').count(),6)
  for(const w of [320,375,430,768,980,1024]){
    await m.setViewportSize({width:w,height:820})
    for(const selector of ['.ny-wheel','.ny-tickets','.ny-spin','.ny-invite','.ny-rules']){
      const box=await m.locator(selector).boundingBox()
      assert.ok(box.x>=-1&&box.x+box.width<=w+1,selector+' outside viewport at '+w)
    }
  }
  assert.deepEqual(errors,[])
  console.log('Mobile controls, direct link, jackpot, repeat prizes and widths passed')
}finally{await browser.close()}
