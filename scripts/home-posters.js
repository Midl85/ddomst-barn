// Run against the local Vite development server after changing the Barn model.
// Render all states before writing to public/, which triggers Vite's reload.
import {chromium} from 'playwright'
import {writeFileSync} from 'node:fs'

const origin=process.argv[2]||'http://localhost:3000/'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage()
  await page.route('**/frame.html',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><body></body>'}))
  await page.goto(new URL('frame.html',origin).href)
  const images=await page.evaluate(async()=>{
    const {createShowcase,openingAngle}=await import('/src/showcase.js')
    const {makeTextures}=await import('/src/textures.js')
    const canvas=document.createElement('canvas')
    const model=createShowcase(canvas,await makeTextures())
    const frames={}
    for(const theme of ['day','night','winter','winter-night']){
      model.draw(openingAngle,theme,1692)
      frames[theme]=canvas.toDataURL('image/webp',.94).split(',')[1]
    }
    model.dispose()
    return frames
  })
  for(const [theme,data] of Object.entries(images)){
    writeFileSync('public/home/'+theme+'.webp',Buffer.from(data,'base64'))
  }
}finally{await browser.close()}
