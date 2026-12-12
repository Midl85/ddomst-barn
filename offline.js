import {readFileSync,writeFileSync} from 'node:fs'
import {places,props} from './src/plot.js'
import {projects} from './src/projects.js'
const read=file=>readFileSync('dist/'+file)
const mime={svg:'image/svg+xml',webp:'image/webp',jpg:'image/jpeg',woff2:'font/woff2'}
function data(file){
  return 'data:'+mime[file.split('.').pop()]+';base64,'+read(file).toString('base64')
}
const images=[...places.map((_,i)=>'yard/place-'+i+'.webp'),...props.map((_,i)=>'yard/item-'+i+'.webp'),'logo.svg','studio.svg',...Object.values(projects).flatMap(p=>[p.cover,...p.plans]),'maps/japanese_cedar_planks.webp','maps/rock_wall_06.webp','maps/pine_picnic.webp']
const assets=Object.fromEntries(images.map(name=>[name,data(name)]))
const html=read('index.html').toString()
const app=html.replace(/<script [^>]+src="\.\/(assets\/[^"]+.js)"><\/script>/,(_,path)=>{
  const js=read(path).toString().replaceAll('</script','<\\/script')
  return '<script type="module">window.BARN_ASSETS='+JSON.stringify(assets)+';\n'+js+'</script>'
}).replace(/<link rel="stylesheet" [^>]+href="\.\/(assets\/[^"]+.css)">/,(_,path)=>{
  const style=read(path).toString().replace(/url\(\.\/([^)]+.woff2)\)/g,(_,name)=>'url('+data('assets/'+name)+')')
  return '<style>'+style+'</style>'
}).replaceAll('"./studio.svg"','"'+assets['studio.svg']+'"')
const licenses=['three','lucide','@fontsource-variable/onest','@fontsource-variable/caveat'].map(name=>name+'\n'+readFileSync('node_modules/'+name+'/LICENSE','utf8')).join('\n\n')
writeFileSync('dist/LICENSES.txt',licenses)
writeFileSync('DDOMST-6x9.html',app+'\n<!--\n'+licenses.replaceAll('--','—')+'\n-->')
