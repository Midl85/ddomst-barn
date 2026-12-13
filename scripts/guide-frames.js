// Run with the local Vite origin as the first argument after changing Барн.
import {chromium} from 'playwright'
import {writeFileSync} from 'node:fs'

const origin=process.argv[2]||'http://localhost:3000/'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage()
  await page.route('**/frame.html',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><body></body>'}))
  await page.goto(new URL('frame.html',origin).href)
  const data=await page.evaluate(async()=>{
    const {renderGuide}=await import('/scripts/guide-render.js')
    return renderGuide()
  })
  writeFileSync('public/home/guide-orbit.webp',Buffer.from(data,'base64'))
}finally{await browser.close()}
