// Dimensions in metres, +Z faces the viewer. Width and depth describe the
// enclosed part, so a veranda contained in the stated dimensions is split off.
// The four elevations run clockwise from the front. Each letter is an opening
// (see homes.js), its number the centre in percent from the left as seen from
// outside. A slash separates storeys. Heights are estimated from elevations.
export function body(w,d,roof,h,rise,walls,x=0,z=0,extra={}){
  return {w,d,roof,h,rise,walls,x,z,...extra}
}
export function deck(face,x,w,d,roof='shed',step=0,opts={}){
  return {face,x,w,d,roof,step,...opts}
}
export function home(main,finish,decks=[],options={}){
  const blocks=[main,...(options.wings||[])]
  const {w,d}=main
  for(const p of decks){
    const horizontal=p.face%2===0
    const sign=p.face<2?1:-1
    const start=p.at??(horizontal?d:w)/2
    p.cx=horizontal?p.x*sign:(start+p.d/2)*sign
    p.cz=horizontal?(start+p.d/2)*sign:-p.x*sign
    p.width=horizontal?p.w:p.d
    p.depth=horizontal?p.d:p.w
    if(p.roof==='span'){
      main.extend??=[0,0,0,0]
      main.extend[p.face]=Math.max(main.extend[p.face],p.d)
    }
  }
  const footprints=blocks.map(b=>[b.x,b.z,b.w,b.d,b.h])
  for(const p of decks)footprints.push([p.cx,p.cz,p.width,p.depth,p.balcony||p.enclosed?5.5:2.9])
  const bounds=i=>[Math.min(...footprints.map(b=>b[i]-b[i+2]/2)),Math.max(...footprints.map(b=>b[i]+b[i+2]/2))]
  const [left,right]=bounds(0),[back,front]=bounds(1)
  const cx=(left+right)/2,cz=(back+front)/2
  for(const f of footprints){f[0]-=cx;f[1]-=cz}
  const width=right-left,depth=front-back
  const height=Math.max(...blocks.map(b=>b.h+b.rise))
  const scale=Math.max(1,(width+6.6)/16,(depth+6.6)/14)
  const diagonal=Math.hypot(width,depth)
  const door=main.walls.findIndex(w=>w.split('/')[0].includes('d'))
  const entry=door<0?0:door*Math.PI/2
  const camera={entry,angle:options.angle??.49,pitch:.16,target:height*.445,
    minHeight:height*1.52,extent:height*1.085+diagonal*.12,width:diagonal*1.18+1.4}
  return {blocks,finish,decks,...options,footprints,cx,cz,width,depth,scale,camera}
}
const g=(w,d,h,r,faces,...rest)=>body(w,d,'gable',h,r,faces,...rest)
const cross=(w,d,h,r,faces,...rest)=>body(w,d,'cross',h,r,faces,...rest)
const hip=(w,d,h,r,faces,...rest)=>body(w,d,'hip',h,r,faces,...rest)
const front=(x,w,d,roof,step,opts)=>deck(0,x,w,d,roof,step,opts)
const back=(x,w,d,roof,step,opts)=>deck(2,x,w,d,roof,step,opts)
const barn=(w,d,h,r,faces)=>g(w,d,h,r,faces,0,0,{tight:true})
const bar={bars:true}
const two={balcony:true}
const screen={screen:true}
const wide={wide:true}
function cottage(w,d,finish,face,step){
  return home(g(w,d-2,3.04,w*.224,[face,d>6?'s46':'',w<6?'m26m74':'w24w76','']),finish,
    [front(0,w,2,'span',step,{bars:true,truss:true})],{angle:-.67})
}
// Front bay projects past a recessed entrance. Its roof runs back to the
// intersecting ridge. For the one-storey houses the porch is under the eave.
function comfy(w,d,wing,porch,paint,bay,side,other={}){
  const depth=d-porch
  return home(cross(w,depth,3.38,1.88,['d'+Math.round(100*(wing+.72)/w)+'w83',side,other.back||'s53','w23w72']),paint,
    [front(wing/2,w-wing,porch,'shed',-(w-wing)/2+.78),...(other.decks||[])],
    {angle:.41,wings:[g(wing,porch+.22,3.43,1.69,[bay,'','',''],(wing-w)/2,depth/2+porch/2-.11,{tail:depth*.44,vent:bay!=='y50'})]})
}
function ruza(w,d,ext,paint,entryRight=false){
  const x=entryRight?.73:-.65
  const left=w/2+x-2,right=w/2-x-2
  return home(cross(w,d,5.15,2.38,[entryRight?'w14d86w96':'r09d19r86','q59/t34t65','s33j56s75','w53/t52']),paint,
    [front(-w/2+left/2,left,1.85,'shed',entryRight?false:0),front(w/2-right/2,right,1.85,'shed',entryRight?0:false),
      deck(entryRight?3:1,-.38,d+.94,ext,'hip',false)],
    {wings:[g(4,1.92,5.36,1.91,['w28w72/t28t72','','',''],x,d/2+.92,{tail:d*.44})],angle:entryRight?.31:-.29})
}
function family(w,d,paint,doors,ends,side,roof='gable'){
  const depth=w-3
  return home(body(d,depth,roof,3.49,roof==='hip'?1.91:1.55,[ends,side,'w24w73',doors]),paint,
    [front(0,d,3,roof==='hip'?'hip':'span',0,{wide:true,truss:roof!=='hip'}),
      deck(3,depth*(Number(doors.match(/d(\d+)/)[1])/100-.5),3,1.53,'gable',0)],{angle:-.93})
}

export const designs={
  sapfir:home(g(8,6.65,5.1,2.71,['d23/w19','r80','w24j55r78/t24r78','r58']),'slate',
    [front(-2.78,2.44,1.54,'shed',.51),deck(1,0,6.5,3,'shed',-2.37)],
    {angle:.4,wings:[g(4.35,1.48,5.37,1.94,['f27f73/t27t73','','',''],.615,4,{tail:3.26})]}),
  individual:home(cross(12,6,3.42,1.57,['q16d58q84','q29q71','p48','q29q71']),'coffee',
    [front(0,4.5,2,'truss',1.14)],{angle:.48}),
  timba:home(g(9,7,5.42,2.23,['d12b81/b81','j48','w33r68/w33w68','r18r53/s51']),'ash',
    [front(3.22,2.49,2,'span',.45,two),front(-3.52,1.9,2,'span',0,{screen:true}),
     deck(1,-1.7,3.55,3,'shed',-1),deck(3,0,6.9,2.5,'shed',false)],
    {wings:[g(4.51,2.07,6.05,1.45,['f27f73/t27t73','','',''],-.24,4.47,{tail:3.1})],angle:.42,storeys:true}),
  dachnik64:cottage(4,6,'red','m26d72',.9),
  family6:home(cross(15.2,9.5,3.53,2.2,['w14w32w49b70q88','w18w37','w15d34w50r66w85','']),'coffee',
    [front(4.4,6.2,3,'gable',-.32),back(-2.7,4.3,1.5,'gable',.18)],{angle:.68}),
  bordomini:home(hip(7.5,7.5,6.25,2.05,['w24d45w78/s24w78','w77/w77','j64','q25/q25']),'red',
    [front(-1.48,4.55,1.7,'shed',1.04)],{angle:.55}),
  barn798:home(barn(7,9.8,5.03,2.61,['f27f73/t27t73','s22s40d66','f27f73/t27t73','j51']),'barn',
    [deck(1,1.57,2.65,1.48,'shed',-.53)],{stripe:1.21,angle:.6}),
  bordo:home(hip(8.5,8,6.25,2,['w18d53w69/w18w68','s12s25s80/v12v25s80','w24d68/w24j54','w68/w26w68']),'azure',
    [front(1.19,4.52,1.61,'shed',-.94),back(1.88,4.54,1.7,'shed',-.38)],{angle:.68}),
  barn68:home(barn(6,8,4.23,2.98,['f28v71/t28a71','s21d48s80','f72/a30t72','s50']),'whitebarn',
    [deck(1,-.17,2.4,1.53,'shed',0)],{stripe:.84,angle:.76}),
  forester:home(cross(9.5,5.5,3.47,1.81,['d73w89','r41','f22r52f80','w66']),'blue',
    [front(-3.75,2,3,'shed',0),front(3.25,3,3,'shed',-.81)],
    {angle:.45,wings:[g(4.5,3.1,3.49,1.44,['r18q50r82','','',''],-.5,4.2,{tail:2.25,vent:true})]}),
  barn611:home(barn(6,9,3.46,1.18,['v28b50v72','s51','w23w77','r20d41r80']),'barn',
    [front(0,6,2,'span',0,screen),deck(3,-.81,2.28,1.5,'shed',0)],{angle:-.82}),
  lubimy4:home(hip(9.5,6.53,6.23,2.16,['r08q24r40d55w81/r08q24r40b55w81','w69/w69','j41w76','w22r76/w22r76']),'sand',
    [front(2.26,4.97,1.47,'balcony',-1.6,two)],{angle:.53}),
  cozymini:home(g(7,8,4.98,2.64,['w26w74/w32w68','','j17s43/w69','r14d36']),'blue',
    [deck(3,-1.1,2.4,1.6,'shed',.44)],{angle:-.61,vent:true}),
  stupino:home(g(9,7,5.42,2.45,['r09r22r78r91/r09r22r78r91','s58','r29d50r71/m24m77','w23b58w81']),'granite',
    [deck(3,.05,6.75,3.5,'hip',1.99),back(0,3.7,1.25,'gable',0)],
    {angle:.41,wings:[g(3.45,1.26,6.14,1.46,['w27w73/w27w73','','',''],0,4.11,{tail:3.4,vent:true})]}),
  forester2:home(cross(11,7.9,3.52,1.85,['w19w83','w23s55w81','r23d43r77','w24w54r82']),'latte',
    [front(-3.77,3.41,3.1,'shed',false),front(3.77,3.41,3.1,'shed',false),front(0,4,1.09,'open',0,{at:5.96,wide:true}),back(-.7,2.3,1.02,'gable',0)],
    {wings:[g(4.09,2.12,3.61,1.48,['a15a38a62a85','','',''],0,4.93,{tail:3.5})],angle:.39}),
  elba:home(g(8,9,4.48,3.26,['f29f71/t29t71','w28','q27r63r80/t30t70','w17d51w81']),'cream',
    [deck(3,1.5,5.9,1.63,'shed',.2)],{angle:-.61}),
  garage:home(hip(12.55,8,6.34,2.11,['r14d83/r14w74','w25w77/w25w77','w22r42j65','w31w68/r62']),'latte',
    [deck(3,0,8,3.92,'hip',false,bar),front(4.22,4.06,2,'hip',0)],
    {angle:.4,wings:[hip(4.21,2.09,6.47,1.56,['w27w73/w27w73','','',''],.07,5),
      hip(4.5,8,3.48,1.13,['g50','s23s56s82','',''],8.52,0)]}),
  barnfamily:home(barn(8,12,3.72,1.6,['a17a39a61a83','r50','r43r58','w12d39r53v76v88']),'blackbarn',
    [front(0,8,3,'span',.22,{screen:true,wide:true}),deck(3,-1.38,2.78,1.51,'shed',0,screen)],{angle:-.83}),
  comfort:comfy(8,7.5,4,1.56,'sage','r16q50r84','s24w76'),
  family5:home(hip(12,9,3.49,2.08,['w15w36f72','s62','w13r31r47d62w85','b50w77']),'cream',
    [deck(3,0,9,3,'hip',1.13,{screen:true,wide:true}),back(1.5,2.41,1.3,'shed',0)],{angle:-.84}),
  comfort3:comfy(8.5,10,3.94,1.47,'tan','y50','s50',{decks:[deck(3,.75,5.48,2.9,'truss',1.48)]}),
  cozy2:home(g(8,7.36,5.36,2.73,['d55w84/b56w82','s55','t26t73/t26t73','w20j56']),'sand',
    [front(1.8,4.36,1.64,'span',-1.26,two)],{wings:[g(3.7,1.74,5.28,1.59,['w50/w50','','',''],-2.15,4.48,{tail:3.42})],angle:.45}),
  dachnik66:home(g(6,4.04,3.09,1.33,['d61m82','m25s72','','m57']),'dust',
    [front(1.49,3,1.96,'span',-.68,bar)],{wings:[g(3,2,3.11,1.16,['m50','','',''],-1.5,2.99,{tail:1.91})],angle:-.6}),
  ruza:ruza(10.88,7.15,3.12,'orange',true),
  family3:family(15,8,'tan','w13d27w57v74v88','a19a41a59a81','w20s58s76'),
  lubimy:home(cross(8.4,4.55,4.86,2.58,['d55w83','w29m73/w34w67','j48','w19w72/w22']),'yellow',
    [front(1.87,4.65,1.5,'shed',-1.54)],{angle:.52,wings:[g(3.75,1.58,5.43,1.91,['w51/w51','','',''],-2.32,2.99,{tail:2.28,vent:true})]}),
  comfort4:comfy(11,10,5.4,2.84,'sand','y50','w29w73',{back:'s46d57r67',decks:[back(.78,1.62,.93,'open',0)]}),
  house68:home(g(6,6.5,4.83,2.79,['d58m82','j42','w30w70/w30w70','s65']),'ice',
    [front(1.5,3,1.5,'span',-.91,{enclosed:'w50'})],{angle:.53,wings:[g(3,1.6,4.8,1.38,['w50/w50','','',''],-1.5,3.96,{tail:2.92})]}),
  svetly:home(g(7.5,8.48,3.65,1.86,['w32d54w84','s55w82','p50','w77']),'half',
    [front(-1.01,5.48,2.52,'truss',1.28)],{angle:.67,half:true,vent:true}),
  ruzamini:ruza(10,6,2.9,'ivory'),
  lubimy3:home(cross(9.5,6,5.18,2.52,['d54w82/b55w82','w83/j51w82','w25w69/w25w69','w27w69/w24w69']),'dust',
    [front(2.13,5.24,2,'balcony',-1.62,two),deck(1,-1,5.26,2.87,'truss',false)],{angle:.43,wings:[g(4.26,2.06,5.46,1.72,['r14q50r86/q50','','',''],-2.62,3.96,{tail:2.75,vent:true})]}),
  familymini:family(12.5,7.5,'orange','w19d44r59','f21b50f79','s58w82'),
  family7:home(hip(13.8,9.06,3.56,2.77,['g14f41d64v88','r57','w19w53d84','s17s33s65']),'red',
    [front(2.01,4.11,1.94,'gable',0,bar),back(4.8,3.86,2.1,'shed',0)],{angle:-.45}),
  dachnik68:cottage(6,8,'yellow','m16d38m79',-.76),
  barn609:home(barn(6.09,8.13,3.4,.99,['b16a39a61a83','s51v78','','r22s52']),'blackbarn',
    [front(0,6.09,1.9,'span',-1.91,{screen:true})],{angle:.5}),
  favorit:home(hip(9,8.32,6.23,2.07,['d21w83/f22w83','w72/w72','w42','r21s57/w21s57']),'ivory',
    [front(-2.98,3.12,1.38,'shed',0)],{angle:-.45,wings:[g(3.32,1.51,6.35,1.44,['j49','','',''],.03,4.84,{tail:3.4,vent:true,accent:true})]}),
  comfort2:comfy(9,7.5,4.45,1.78,'coffee','y50','w29w73'),
  sirius:home(body(10,3,'flat',3.24,.16,['w14d38w58w85','','s43','']),'modular',
    [front(1.54,6.9,1.66,'open',-2.46,wide)],{angle:-.24}),
  viking:home(cross(9.5,6.8,5.46,2.43,['w17d42/w17r43','r20s48','j58d72/w21w85','w24w69/w24w69']),'ivory',
    [front(-2.2,5.09,1.35,'shed',1.36),back(2,1.76,1.03,'shed',0)],{angle:.58,wings:[g(4.4,1.32,5.58,1.87,['r15q50r85/q50','','',''],2.55,4,{tail:3.3})]}),
  barn795:home(barn(7,8,4.87,2.8,['d62/b68','r28s51m79','f28f72/t28t72','j49']),'barn',
    [front(1.72,3.5,1.5,'span',-.74,{...two,wide:true})],
    {angle:.64,wings:[g(3.5,1.52,4.96,1.49,['f50/t50','','',''],-1.75,4.73,{tight:true})]}),
  ruza2:ruza(11.25,7.3,3.35,'ash'),
  lubimy2:home(cross(9,4.94,4.83,2.73,['d53w82','r78/w24w74','j48','w21/w21']),'orange',
    [front(2.04,4.91,1.56,'shed',-1.48)],{angle:.49,wings:[g(4.09,1.61,5.19,1.94,['r14q50r86/q50','','',''],-2.45,3.21,{tail:2.4,vent:true})]}),
  family4:home(cross(15,8.1,3.57,1.71,['w13d28w54w83','w19w50w81','s46s59s70','w23']),'coffee',
    [front(-3.12,3.1,1.63,'shed',-.67)],{angle:.75}),
  greymini:home(barn(8.6,12,3.66,1.99,['p50','w25w63w88','','w13r33d60r83']),'graphite',
    [front(0,8.6,3,'shed',0,wide),deck(3,1.2,3,1.54,'shed',0)],{angle:-.92,vent:true}),
  dachnik65:cottage(5,6,'blue','m24d74',1.2),
  barn59:home(barn(5,9,3.48,1.23,['p27p73','d47s82','m73','r48']),'barn',
    [deck(1,-.29,1.59,.66,'open',0)],{angle:.73}),
  family1:family(13.5,7.5,'red','w17d53w78','f21b50f79','s44r55'),
  grey:home(hip(14.5,9.4,3.61,2.15,['r14d34f61f83','r22r57r78','r15r35r49w69w84','r24r44r54']),'contrast',
    [front(-2.33,3.43,1.78,'truss',0,wide)],{angle:-.54,stripe:2.81}),
  cozy:home(g(8,9.5,4.87,2.7,['w26w74/w26w74','r41p55r69','j21s48w71/w71','w35d59']),'graphite',
    [deck(3,.52,5.44,1.66,'shed',.39),deck(1,.41,4.73,1.24,'shed',false)],{angle:-.69,vent:true}),
  dachnikm:home(g(6,6,3.63,3.94,['w31w69/t31t69','d61','s65/m51','s48']),'cedar',
    [deck(1,.66,1.94,1.33,'shed',-.28)],{angle:.64}),
  family2:family(15,8,'graphite','w14d36r46w81','w32d61','w37s64','hip'),
  house66:home(g(6,4.5,4.7,2.58,['d58m81','m63','/w32w68','m23s68']),'graphite',
    [front(1.5,3,1.5,'span',-.94,{bars:true,enclosed:'w50'})],{angle:.54,wings:[g(3,1.55,4.61,1.34,['m50/w50','','',''],-1.5,2.94,{tail:2.1})]}),
  sirius73:home(body(7.3,3.2,'flat',3.33,.17,['b13r36w67','','s48','']),'modern',
    [front(0,7.3,2.6,'span',0,wide)],{angle:-.36}),
  barn69:home(barn(6,6,3.55,1.03,['b75','r51','r31r71','s52']),'barn',
    [front(1.5,3,3,'span',0,wide)],{angle:.58,wings:[g(3,3.05,3.5,1.07,['w50','','',''],-1.5,4.46,{tight:true})]}),
  dachnik67:cottage(6,7,'teal','m15d38m78',-.75),
  bordo2:home(hip(10,9.5,6.36,2.17,['w19d50w81/w26w72','w18w77/w18r48w77','w17j46w77','s54/s54']),'brick',
    [front(.1,3.54,1.73,'hip',0,bar),back(2.38,4.96,2.16,'hip',-.44,bar)],{angle:.45})
}
