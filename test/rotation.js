import {chromium} from 'playwright'
import assert from 'node:assert/strict'

const base=process.argv[2]||'http://localhost:3000/'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
const page=await browser.newPage({viewport:{width:1180,height:760},reducedMotion:'reduce'})
page.setDefaultTimeout(90000)
const errors=[]
page.on('pageerror',err=>errors.push(err.message))
const click=selector=>page.locator(selector).evaluate(el=>el.click())
const size=canvas=>canvas.evaluate(el=>[el.width,el.height])
// Slow frames used to trigger a permanent low-resolution mode on every move.
const tick=()=>page.clock.fastForward(115)

async function check(canvas,button,label){
  const idle=await size(canvas)
  const {x,y,width,height}=await canvas.boundingBox()
  assert.ok(idle[0]>=width&&idle[1]>=height,label+' resting resolution')
  await click(button)
  assert.equal(await page.getAttribute(button,'aria-pressed'),'true')
  for(let i=0;i<4;i++){
    await tick()
    assert.deepEqual(await size(canvas),idle,label+' automatic rotation')
  }
  await click(button)
  assert.equal(await page.getAttribute(button,'aria-pressed'),'false')
  await tick()
  assert.deepEqual(await size(canvas),idle,label+' stop')

  await page.mouse.move(x+width*.35,y+height*.48)
  await page.mouse.down()
  for(const offset of [.42,.47,.54]){
    await page.mouse.move(x+width*offset,y+height*.48)
    await tick()
    assert.deepEqual(await size(canvas),idle,label+' drag')
  }
  await page.mouse.up()
  await tick()
  assert.deepEqual(await size(canvas),idle,label+' release')
  console.log(label,idle.join('×'),'at rest, during rotation and after release')
}
try{
  const time=new Date()
  await page.clock.install({time})
  await page.clock.pauseAt(new Date(+time+1000))
  await page.goto(base+'#barn')
  const editor=page.locator('#view canvas')
  await editor.waitFor({state:'attached'})
  await tick()
  await check(editor,'[data-action="spin"]','Barn')
  await page.setViewportSize({width:390,height:844})
  await page.goto(base+'#sapfir')
  await page.locator('body[data-project="sapfir"]').waitFor()
  await tick()
  await check(editor,'[data-action="spin"]','Sapfir, mobile layout')

  await page.setViewportSize({width:1440,height:900})
  await page.goto(base+'#home')
  await page.locator('.model-turn').waitFor()
  await click('.turn-note')
  const hero=page.locator('.model-turn canvas')
  await hero.waitFor()
  await tick()
  await check(hero,'.demo-spin','Home')
  assert.deepEqual(errors,[])
}finally{await browser.close()}
