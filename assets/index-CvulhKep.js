(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function Es(n,t,e,i,s,r,o=0,a=0,l={}){return{w:n,d:t,roof:e,h:i,rise:s,walls:r,x:o,z:a,...l}}function ce(n,t,e,i,s="shed",r=0,o={}){return{face:n,x:t,w:e,d:i,roof:s,step:r,...o}}function jt(n,t,e=[],i={}){const s=[n,...i.wings||[]],{w:r,d:o}=n;for(const A of e){const D=A.face%2===0,b=A.face<2?1:-1,S=A.at??(D?o:r)/2;A.cx=D?A.x*b:(S+A.d/2)*b,A.cz=D?(S+A.d/2)*b:-A.x*b,A.width=D?A.w:A.d,A.depth=D?A.d:A.w,A.roof==="span"&&(n.extend??=[0,0,0,0],n.extend[A.face]=Math.max(n.extend[A.face],A.d))}const a=s.map(A=>[A.x,A.z,A.w,A.d,A.h]);for(const A of e)a.push([A.cx,A.cz,A.width,A.depth,A.balcony||A.enclosed?5.5:2.9]);const l=A=>[Math.min(...a.map(D=>D[A]-D[A+2]/2)),Math.max(...a.map(D=>D[A]+D[A+2]/2))],[c,h]=l(0),[u,p]=l(1),m=(c+h)/2,g=(u+p)/2;for(const A of a)A[0]-=m,A[1]-=g;const _=h-c,d=p-u,f=Math.max(...s.map(A=>A.h+A.rise)),x=Math.max(1,(_+6.6)/16,(d+6.6)/14),y=Math.hypot(_,d),v=n.walls.findIndex(A=>A.split("/")[0].includes("d")),C={entry:v<0?0:v*Math.PI/2,angle:i.angle??.49,pitch:.16,target:f*.445,minHeight:f*1.52,extent:f*1.085+y*.12,width:y*1.18+1.4};return{blocks:s,finish:t,decks:e,...i,footprints:a,cx:m,cz:g,width:_,depth:d,scale:x,camera:C}}const re=(n,t,e,i,s,...r)=>Es(n,t,"gable",e,i,s,...r),$n=(n,t,e,i,s,...r)=>Es(n,t,"cross",e,i,s,...r),zn=(n,t,e,i,s,...r)=>Es(n,t,"hip",e,i,s,...r),Jt=(n,t,e,i,s,r)=>ce(0,n,t,e,i,s,r),ui=(n,t,e,i,s,r)=>ce(2,n,t,e,i,s,r),fi=(n,t,e,i,s)=>re(n,t,e,i,s,0,0,{tight:!0}),$r={bars:!0},Xr={balcony:!0},mu={screen:!0},qr={wide:!0};function Xo(n,t,e,i,s){return jt(re(n,t-2,3.04,n*.224,[i,t>6?"s46":"",n<6?"m26m74":"w24w76",""]),e,[Jt(0,n,2,"span",s,{bars:!0,truss:!0})],{angle:-.67})}function qo(n,t,e,i,s,r,o,a={}){const l=t-i;return jt($n(n,l,3.38,1.88,["d"+Math.round(100*(e+.72)/n)+"w83",o,a.back||"s53","w23w72"]),s,[Jt(e/2,n-e,i,"shed",-(n-e)/2+.78),...a.decks||[]],{angle:.41,wings:[re(e,i+.22,3.43,1.69,[r,"","",""],(e-n)/2,l/2+i/2-.11,{tail:l*.44,vent:r!=="y50"})]})}function xl(n,t,e,i,s=!1){const r=s?.73:-.65,o=n/2+r-2,a=n/2-r-2;return jt($n(n,t,5.15,2.38,[s?"w14d86w96":"r09d19r86","q59/t34t65","s33j56s75","w53/t52"]),i,[Jt(-n/2+o/2,o,1.85,"shed",s?!1:0),Jt(n/2-a/2,a,1.85,"shed",s?0:!1),ce(s?3:1,-.38,t+.94,e,"hip",!1)],{wings:[re(4,1.92,5.36,1.91,["w28w72/t28t72","","",""],r,t/2+.92,{tail:t*.44})],angle:s?.31:-.29})}function jo(n,t,e,i,s,r,o="gable"){const a=n-3;return jt(Es(t,a,o,3.49,o==="hip"?1.91:1.55,[s,r,"w24w73",i]),e,[Jt(0,t,3,o==="hip"?"hip":"span",0,{wide:!0,truss:o!=="hip"}),ce(3,a*(Number(i.match(/d(\d+)/)[1])/100-.5),3,1.53,"gable",0)],{angle:-.93})}const Ai={sapfir:jt(re(8,6.65,5.1,2.71,["d23/w19","r80","w24j55r78/t24r78","r58"]),"slate",[Jt(-2.78,2.44,1.54,"shed",.51),ce(1,0,6.5,3,"shed",-2.37)],{angle:.4,wings:[re(4.35,1.48,5.37,1.94,["f27f73/t27t73","","",""],.615,4,{tail:3.26})]}),individual:jt($n(12,6,3.42,1.57,["q16d58q84","q29q71","p48","q29q71"]),"coffee",[Jt(0,4.5,2,"truss",1.14)],{angle:.48}),timba:jt(re(9,7,5.42,2.23,["d12b81/b81","j48","w33r68/w33w68","r18r53/s51"]),"ash",[Jt(3.22,2.49,2,"span",.45,Xr),Jt(-3.52,1.9,2,"span",0,{screen:!0}),ce(1,-1.7,3.55,3,"shed",-1),ce(3,0,6.9,2.5,"shed",!1)],{wings:[re(4.51,2.07,6.05,1.45,["f27f73/t27t73","","",""],-.24,4.47,{tail:3.1})],angle:.42,storeys:!0}),dachnik64:Xo(4,6,"red","m26d72",.9),family6:jt($n(15.2,9.5,3.53,2.2,["w14w32w49b70q88","w18w37","w15d34w50r66w85",""]),"coffee",[Jt(4.4,6.2,3,"gable",-.32),ui(-2.7,4.3,1.5,"gable",.18)],{angle:.68}),bordomini:jt(zn(7.5,7.5,6.25,2.05,["w24d45w78/s24w78","w77/w77","j64","q25/q25"]),"red",[Jt(-1.48,4.55,1.7,"shed",1.04)],{angle:.55}),barn798:jt(fi(7,9.8,5.03,2.61,["f27f73/t27t73","s22s40d66","f27f73/t27t73","j51"]),"barn",[ce(1,1.57,2.65,1.48,"shed",-.53)],{stripe:1.21,angle:.6}),bordo:jt(zn(8.5,8,6.25,2,["w18d53w69/w18w68","s12s25s80/v12v25s80","w24d68/w24j54","w68/w26w68"]),"azure",[Jt(1.19,4.52,1.61,"shed",-.94),ui(1.88,4.54,1.7,"shed",-.38)],{angle:.68}),barn68:jt(fi(6,8,4.23,2.98,["f28v71/t28a71","s21d48s80","f72/a30t72","s50"]),"whitebarn",[ce(1,-.17,2.4,1.53,"shed",0)],{stripe:.84,angle:.76}),forester:jt($n(9.5,5.5,3.47,1.81,["d73w89","r41","f22r52f80","w66"]),"blue",[Jt(-3.75,2,3,"shed",0),Jt(3.25,3,3,"shed",-.81)],{angle:.45,wings:[re(4.5,3.1,3.49,1.44,["r18q50r82","","",""],-.5,4.2,{tail:2.25,vent:!0})]}),barn611:jt(fi(6,9,3.46,1.18,["v28b50v72","s51","w23w77","r20d41r80"]),"barn",[Jt(0,6,2,"span",0,mu),ce(3,-.81,2.28,1.5,"shed",0)],{angle:-.82}),lubimy4:jt(zn(9.5,6.53,6.23,2.16,["r08q24r40d55w81/r08q24r40b55w81","w69/w69","j41w76","w22r76/w22r76"]),"sand",[Jt(2.26,4.97,1.47,"balcony",-1.6,Xr)],{angle:.53}),cozymini:jt(re(7,8,4.98,2.64,["w26w74/w32w68","","j17s43/w69","r14d36"]),"blue",[ce(3,-1.1,2.4,1.6,"shed",.44)],{angle:-.61,vent:!0}),stupino:jt(re(9,7,5.42,2.45,["r09r22r78r91/r09r22r78r91","s58","r29d50r71/m24m77","w23b58w81"]),"granite",[ce(3,.05,6.75,3.5,"hip",1.99),ui(0,3.7,1.25,"gable",0)],{angle:.41,wings:[re(3.45,1.26,6.14,1.46,["w27w73/w27w73","","",""],0,4.11,{tail:3.4,vent:!0})]}),forester2:jt($n(11,7.9,3.52,1.85,["w19w83","w23s55w81","r23d43r77","w24w54r82"]),"latte",[Jt(-3.77,3.41,3.1,"shed",!1),Jt(3.77,3.41,3.1,"shed",!1),Jt(0,4,1.09,"open",0,{at:5.96,wide:!0}),ui(-.7,2.3,1.02,"gable",0)],{wings:[re(4.09,2.12,3.61,1.48,["a15a38a62a85","","",""],0,4.93,{tail:3.5})],angle:.39}),elba:jt(re(8,9,4.48,3.26,["f29f71/t29t71","w28","q27r63r80/t30t70","w17d51w81"]),"cream",[ce(3,1.5,5.9,1.63,"shed",.2)],{angle:-.61}),garage:jt(zn(12.55,8,6.34,2.11,["r14d83/r14w74","w25w77/w25w77","w22r42j65","w31w68/r62"]),"latte",[ce(3,0,8,3.92,"hip",!1,$r),Jt(4.22,4.06,2,"hip",0)],{angle:.4,wings:[zn(4.21,2.09,6.47,1.56,["w27w73/w27w73","","",""],.07,5),zn(4.5,8,3.48,1.13,["g50","s23s56s82","",""],8.52,0)]}),barnfamily:jt(fi(8,12,3.72,1.6,["a17a39a61a83","r50","r43r58","w12d39r53v76v88"]),"blackbarn",[Jt(0,8,3,"span",.22,{screen:!0,wide:!0}),ce(3,-1.38,2.78,1.51,"shed",0,mu)],{angle:-.83}),comfort:qo(8,7.5,4,1.56,"sage","r16q50r84","s24w76"),family5:jt(zn(12,9,3.49,2.08,["w15w36f72","s62","w13r31r47d62w85","b50w77"]),"cream",[ce(3,0,9,3,"hip",1.13,{screen:!0,wide:!0}),ui(1.5,2.41,1.3,"shed",0)],{angle:-.84}),comfort3:qo(8.5,10,3.94,1.47,"tan","y50","s50",{decks:[ce(3,.75,5.48,2.9,"truss",1.48)]}),cozy2:jt(re(8,7.36,5.36,2.73,["d55w84/b56w82","s55","t26t73/t26t73","w20j56"]),"sand",[Jt(1.8,4.36,1.64,"span",-1.26,Xr)],{wings:[re(3.7,1.74,5.28,1.59,["w50/w50","","",""],-2.15,4.48,{tail:3.42})],angle:.45}),dachnik66:jt(re(6,4.04,3.09,1.33,["d61m82","m25s72","","m57"]),"dust",[Jt(1.49,3,1.96,"span",-.68,$r)],{wings:[re(3,2,3.11,1.16,["m50","","",""],-1.5,2.99,{tail:1.91})],angle:-.6}),ruza:xl(10.88,7.15,3.12,"orange",!0),family3:jo(15,8,"tan","w13d27w57v74v88","a19a41a59a81","w20s58s76"),lubimy:jt($n(8.4,4.55,4.86,2.58,["d55w83","w29m73/w34w67","j48","w19w72/w22"]),"yellow",[Jt(1.87,4.65,1.5,"shed",-1.54)],{angle:.52,wings:[re(3.75,1.58,5.43,1.91,["w51/w51","","",""],-2.32,2.99,{tail:2.28,vent:!0})]}),comfort4:qo(11,10,5.4,2.84,"sand","y50","w29w73",{back:"s46d57r67",decks:[ui(.78,1.62,.93,"open",0)]}),house68:jt(re(6,6.5,4.83,2.79,["d58m82","j42","w30w70/w30w70","s65"]),"ice",[Jt(1.5,3,1.5,"span",-.91,{enclosed:"w50"})],{angle:.53,wings:[re(3,1.6,4.8,1.38,["w50/w50","","",""],-1.5,3.96,{tail:2.92})]}),svetly:jt(re(7.5,8.48,3.65,1.86,["w32d54w84","s55w82","p50","w77"]),"half",[Jt(-1.01,5.48,2.52,"truss",1.28)],{angle:.67,half:!0,vent:!0}),ruzamini:xl(10,6,2.9,"ivory"),lubimy3:jt($n(9.5,6,5.18,2.52,["d54w82/b55w82","w83/j51w82","w25w69/w25w69","w27w69/w24w69"]),"dust",[Jt(2.13,5.24,2,"balcony",-1.62,Xr),ce(1,-1,5.26,2.87,"truss",!1)],{angle:.43,wings:[re(4.26,2.06,5.46,1.72,["r14q50r86/q50","","",""],-2.62,3.96,{tail:2.75,vent:!0})]}),familymini:jo(12.5,7.5,"orange","w19d44r59","f21b50f79","s58w82"),family7:jt(zn(13.8,9.06,3.56,2.77,["g14f41d64v88","r57","w19w53d84","s17s33s65"]),"red",[Jt(2.01,4.11,1.94,"gable",0,$r),ui(4.8,3.86,2.1,"shed",0)],{angle:-.45}),dachnik68:Xo(6,8,"yellow","m16d38m79",-.76),barn609:jt(fi(6.09,8.13,3.4,.99,["b16a39a61a83","s51v78","","r22s52"]),"blackbarn",[Jt(0,6.09,1.9,"span",-1.91,{screen:!0})],{angle:.5}),favorit:jt(zn(9,8.32,6.23,2.07,["d21w83/f22w83","w72/w72","w42","r21s57/w21s57"]),"ivory",[Jt(-2.98,3.12,1.38,"shed",0)],{angle:-.45,wings:[re(3.32,1.51,6.35,1.44,["j49","","",""],.03,4.84,{tail:3.4,vent:!0,accent:!0})]}),comfort2:qo(9,7.5,4.45,1.78,"coffee","y50","w29w73"),sirius:jt(Es(10,3,"flat",3.24,.16,["w14d38w58w85","","s43",""]),"modular",[Jt(1.54,6.9,1.66,"open",-2.46,qr)],{angle:-.24}),viking:jt($n(9.5,6.8,5.46,2.43,["w17d42/w17r43","r20s48","j58d72/w21w85","w24w69/w24w69"]),"ivory",[Jt(-2.2,5.09,1.35,"shed",1.36),ui(2,1.76,1.03,"shed",0)],{angle:.58,wings:[re(4.4,1.32,5.58,1.87,["r15q50r85/q50","","",""],2.55,4,{tail:3.3})]}),barn795:jt(fi(7,8,4.87,2.8,["d62/b68","r28s51m79","f28f72/t28t72","j49"]),"barn",[Jt(1.72,3.5,1.5,"span",-.74,{...Xr,wide:!0})],{angle:.64,wings:[re(3.5,1.52,4.96,1.49,["f50/t50","","",""],-1.75,4.73,{tight:!0})]}),ruza2:xl(11.25,7.3,3.35,"ash"),lubimy2:jt($n(9,4.94,4.83,2.73,["d53w82","r78/w24w74","j48","w21/w21"]),"orange",[Jt(2.04,4.91,1.56,"shed",-1.48)],{angle:.49,wings:[re(4.09,1.61,5.19,1.94,["r14q50r86/q50","","",""],-2.45,3.21,{tail:2.4,vent:!0})]}),family4:jt($n(15,8.1,3.57,1.71,["w13d28w54w83","w19w50w81","s46s59s70","w23"]),"coffee",[Jt(-3.12,3.1,1.63,"shed",-.67)],{angle:.75}),greymini:jt(fi(8.6,12,3.66,1.99,["p50","w25w63w88","","w13r33d60r83"]),"graphite",[Jt(0,8.6,3,"shed",0,qr),ce(3,1.2,3,1.54,"shed",0)],{angle:-.92,vent:!0}),dachnik65:Xo(5,6,"blue","m24d74",1.2),barn59:jt(fi(5,9,3.48,1.23,["p27p73","d47s82","m73","r48"]),"barn",[ce(1,-.29,1.59,.66,"open",0)],{angle:.73}),family1:jo(13.5,7.5,"red","w17d53w78","f21b50f79","s44r55"),grey:jt(zn(14.5,9.4,3.61,2.15,["r14d34f61f83","r22r57r78","r15r35r49w69w84","r24r44r54"]),"contrast",[Jt(-2.33,3.43,1.78,"truss",0,qr)],{angle:-.54,stripe:2.81}),cozy:jt(re(8,9.5,4.87,2.7,["w26w74/w26w74","r41p55r69","j21s48w71/w71","w35d59"]),"graphite",[ce(3,.52,5.44,1.66,"shed",.39),ce(1,.41,4.73,1.24,"shed",!1)],{angle:-.69,vent:!0}),dachnikm:jt(re(6,6,3.63,3.94,["w31w69/t31t69","d61","s65/m51","s48"]),"cedar",[ce(1,.66,1.94,1.33,"shed",-.28)],{angle:.64}),family2:jo(15,8,"graphite","w14d36r46w81","w32d61","w37s64","hip"),house66:jt(re(6,4.5,4.7,2.58,["d58m81","m63","/w32w68","m23s68"]),"graphite",[Jt(1.5,3,1.5,"span",-.94,{bars:!0,enclosed:"w50"})],{angle:.54,wings:[re(3,1.55,4.61,1.34,["m50/w50","","",""],-1.5,2.94,{tail:2.1})]}),sirius73:jt(Es(7.3,3.2,"flat",3.33,.17,["b13r36w67","","s48",""]),"modern",[Jt(0,7.3,2.6,"span",0,qr)],{angle:-.36}),barn69:jt(fi(6,6,3.55,1.03,["b75","r51","r31r71","s52"]),"barn",[Jt(1.5,3,3,"span",0,qr)],{angle:.58,wings:[re(3,3.05,3.5,1.07,["w50","","",""],-1.5,4.46,{tight:!0})]}),dachnik67:Xo(6,7,"teal","m15d38m78",-.75),bordo2:jt(zn(10,9.5,6.36,2.17,["w19d50w81/w26w72","w18w77/w18r48w77","w17j46w77","s54/s54"]),"brick",[Jt(.1,3.54,1.73,"hip",0,$r),ui(2.38,4.96,2.16,"hip",-.44,$r)],{angle:.45})},Fp=["Лес","Горы","Озеро","Студия"],ni=[{name:"Ель",r:.94,height:4.15,spot:[-7,-3.5]},{name:"Яблоня",r:1.26,height:3.72,spot:[6.5,4.5]},{name:"Клумба",r:.82,height:.77,spot:[-4.5,5.5]},{name:"Скамья",r:1.04,height:1.11,spot:[-2.5,6.5]},{name:"Фонарь",r:.34,height:2.55,spot:[-1,6]},{name:"Качели",r:1.42,height:2.36,spot:[-7,4.5]}],Va=n=>n==="timbaxl"?1.4:Ai[n]?.scale||1,ed=20,So=()=>({bg:0,winter:!1,items:[]}),wh=n=>!n||!n.winter&&!n.bg&&!n.items.length;function tl(n,t,e,i=-1){const{x:s,z:r,type:o}=e,a=Va(n),l=ni[o].r/a;if(Math.abs(s)>8||Math.abs(r)>7||Math.abs(s)+l>8.9||Math.abs(r)+l>7.9)return!1;if(Ai[n]){const c=ni[o].r+.84,h=s*a,u=r*a;if(Ai[n].footprints.some(([p,m,g,_])=>Math.abs(h-p)<g/2+c&&Math.abs(u-m)<_/2+c))return!1;for(const p of Ai[n].decks){if(p.step===!1)continue;const{cx:m,cz:g}=Ai[n],_=p.face<2?1:-1,d=p.face%2===0,f=h+m-p.cx,x=u+g-p.cz,y=(d?f:-x)*_,v=(d?x:f)*_;if(Math.abs(y-p.step)<c+(p.wide?p.w*.36:.63)&&Math.abs(v-p.d/2-.8)<c+.62)return!1}}else if(n==="timbaxl"){const c=s*a,h=r*a,u=ni[o].r;if(Math.abs(c)<5.25+u&&Math.abs(h)<5.85+u||c<0&&c>-8.72-u&&h>-5.77-u&&h<3.68+u||c>0&&c<8.72+u&&h>-.22-u&&h<5.92+u||h>5&&h<7.36+u&&(Math.abs(c+3.475)<1.02+u||Math.abs(c-3.2)<1.28+u))return!1}else if(Math.abs(s)<5.22+l&&Math.abs(r)<3.86+l||r>3&&r<5.24+l&&Math.abs(s)<1.55+l||n==="svoi"&&r>3&&Math.abs(s-.42)<.7+l)return!1;return!t.some((c,h)=>h!==i&&Math.hypot(s-c.x,r-c.z)<(ni[c.type].r+.09)/a+l)}function Eh(n,t,e,i=ni[e].spot){if(t.length>=ed)return null;let s=null,r=1/0;for(let o=7;o>=-7;o-=.5)for(let a=-8;a<=8;a+=.5){const l=(a-i[0])**2+(o-i[1])**2;if(l>=r)continue;const c={type:e,x:a,z:o,turn:0};tl(n,t,c)&&(s=c,r=l)}return s}function kp(n,t){const e=[[[0,-7,-4],[0,-7,-1],[1,6,5],[3,-3,6.5,4],[4,-1.5,6],[2,-5.5,5.5],[4,2,6],[5,7,1.5,6]],[[0,7,-4],[1,-7,-3],[3,4,6,5],[2,6,6],[4,2.5,6],[4,-2,6],[0,-7,4],[2,-6,6],[5,-3.5,6,4]],[[1,-7,2],[0,6,4.5],[0,7,1],[2,3,6],[3,-6,6,3],[4,-4.5,6],[5,-7,-3,2],[4,1.8,5.5]]],i=[];for(const[s,r,o,a=0]of e[t%e.length]){const l=Eh(n,i,s,[r,o]);l&&i.push({...l,turn:a})}return i}function gc(n){if(wh(n))return"";const t=e=>e.toString(36);return"~p"+n.bg+Number(n.winter)+n.items.map(e=>""+e.type+t(2*e.x+16)+t(2*e.z+14)+e.turn).join("")}function zp(n,t){if(!/^[0-3][01]([0-5][0-9a-w][0-9a-s][0-7]){0,20}$/.test(t))return null;const e=[];for(let i=2;i<t.length;i+=4){const s={type:+t[i],x:(parseInt(t[i+1],36)-16)/2,z:(parseInt(t[i+2],36)-14)/2,turn:+t[i+3]};if(!tl(n,e,s))return null;e.push(s)}return{bg:+t[0],winter:t[1]==="1",items:e}}const Hp=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const Bp=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];const Vp=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const Gp=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];const Wp=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const $p=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const Xp=[["path",{d:"M20 6 9 17l-5-5"}]];const qp=[["path",{d:"m6 9 6 6 6-6"}]];const jp=[["path",{d:"m15 18-6-6 6-6"}]];const Yp=[["path",{d:"m9 18 6-6-6-6"}]];const Zp=[["path",{d:"m18 15-6-6-6 6"}]];const Kp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const Jp=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 3v18"}]];const Qp=[["path",{d:"M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"m7 15 3 3"}],["path",{d:"m7 21 3-3H5a2 2 0 0 1-2-2v-2"}],["rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"}],["rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}]];const t0=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];const e0=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const n0=[["path",{d:"M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z"}],["path",{d:"M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8"}],["path",{d:"M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3"}],["path",{d:"M18 6h4"}],["path",{d:"m5 10-2 8"}],["path",{d:"m7 18 2-8"}]];const i0=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];const s0=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 18v-6"}],["path",{d:"m9 15 3 3 3-3"}]];const r0=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const o0=[["line",{x1:"6",x2:"10",y1:"11",y2:"11"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5"}]];const a0=[["path",{d:"M12 7v14"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1"}]];const l0=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{d:"m18 15 4-4"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]];const c0=[["path",{d:"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"}],["path",{d:"M14 6a6 6 0 0 1 6 6v3"}],["path",{d:"M4 15v-3a6 6 0 0 1 6-6"}],["rect",{x:"2",y:"15",width:"20",height:"4",rx:"1"}]];const h0=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];const u0=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"}],["path",{d:"m14 19 3 3v-5.5"}],["path",{d:"m17 22 3-3"}],["circle",{cx:"9",cy:"9",r:"2"}]];const f0=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const d0=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const p0=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]];const m0=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];const g0=[["path",{d:"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"}],["path",{d:"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"}]];const _0=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];const v0=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const x0=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];const M0=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const y0=[["path",{d:"M5 12h14"}]];const b0=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const S0=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const w0=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];const E0=[["rect",{width:"16",height:"6",x:"2",y:"2",rx:"2"}],["path",{d:"M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"}],["rect",{width:"4",height:"6",x:"8",y:"16",rx:"1"}]];const T0=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const A0=[["path",{d:"M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"}],["path",{d:"m8 6 2-2"}],["path",{d:"m18 16 2-2"}],["path",{d:"m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const C0=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const R0=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const L0=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]];const P0=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];const D0=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]];const I0=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const U0=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const N0=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 12h18"}]];const O0=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]];const F0=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const k0=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];const z0=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];const H0=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const B0=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const V0=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];const G0=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"}]];const W0=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const $0=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"M13 5v2"}],["path",{d:"M13 17v2"}],["path",{d:"M13 11v2"}]];const X0=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];const q0=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];const j0=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const Y0=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const Z0=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];const K0=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],J0={Gamepad2:o0,Volume2:Y0,VolumeX:Z0,Star:G0,House:h0,Hammer:l0,Drill:n0,PaintRoller:E0,HardHat:c0,Gift:a0,Ticket:$0,ArrowRight:Hp,ArrowUp:Vp,Menu:x0,Combine:Qp,Columns2:Jp,Rows2:N0,Redo2:P0,PencilRuler:A0,Search:k0,Trees:q0,Leaf:g0,Snowflake:B0,Sparkles:V0,ChevronLeft:jp,ChevronRight:Yp,RotateCw:U0,Trash2:X0,LayoutGrid:m0,Moon:b0,Camera:$p,RotateCcw:I0,Share2:z0,Download:e0,Box:Wp,Scan:F0,Maximize:v0,Minimize:M0,Focus:r0,Plus:R0,Minus:y0,Check:Xp,ChevronDown:qp,ChevronUp:Zp,BedDouble:Gp,Layers:d0,X:K0,Link2:_0,Copy:t0,ExternalLink:i0,Mouse:S0,MoveHorizontal:w0,Printer:L0,Ruler:O0,Rotate3D:D0,Play:C0,Pause:T0,Sun:W0,ArrowUpRight:Bp,CircleHelp:Kp,LayoutDashboard:p0,FileDown:s0,Info:f0,SlidersHorizontal:H0,ImageDown:u0,Undo2:j0},gu={facade:"M2 10.1 12 2l10 8.1 M4.3 8.5v12.7h15.4V8.5 M9.5 21.2v-8h5v8 M7.6 8.6h8.8",roof:"M1.8 13.4 8.3 4.7H16l6 8.7h-7.5L8.3 4.7 M4.2 12.2v7h15.6v-5.8 M12.8 11.6v7.6 M7.4 15h2.1 M12.5 4.8 18.5 13",windows:"M3.3 3.2h17.4v16.9H3.3z M12 3.2v16.6 M1.8 20.6h20.4 M9.2 10.5v2.6 M14.8 10.5v2.6",soffits:"M2 6.7h15.1l5 4.9H6.7L2 6.7Z M6.7 11.6V16H22v-4.4 M2 6.7V11l4.7 5 M6 6.7l4.8 4.9 M10.1 6.7l4.8 4.9 M14.2 6.7l4.7 4.9 M2 19.2h20",base:"M2 9h20v11H2z M2 14.5h20 M8.7 9v5.5 M15.3 9v5.5 M5 14.5V20 M12 14.5V20 M19 14.5V20 M5.3 9V4.2h13.4V9",porch:"M3 19.8H21V4.9h-5.8v4.9H9.4v5H3z M15.2 9.8H21 M9.4 14.8H21",plan:"M3 3h18v18H3z M3 12h6.5 M13 12h8 M13 12v4 M13 19v2 M9 3v5 M9 11v1",area:"M14 3h7v7 M21 3l-7.4 7.4 M3 14v7h7 M3 21l7.4-7.4 M3 8V3h5 M16 21h5v-5"};function wt(n,t=20){const e=gu[n]?'<path d="'+gu[n]+'"/>':J0[n].map(([i,s])=>"<"+i+" "+Object.entries(s).map(([r,o])=>r+'="'+o+'"').join(" ")+"/>").join("");return'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+e+"</svg>"}function Q0(n,t,e){const i=(o,a,l,c)=>'<button data-yard="'+o+'" data-value="'+a+'" aria-pressed="'+c+'"><img src="'+t("yard/"+o+"-"+a+".webp")+'" alt=""><span>'+l+"</span></button>",s=(o,a,l,c=!1)=>'<button data-yard="'+o+'" aria-label="'+l+'" title="'+l+'"'+(c?" disabled":"")+">"+wt(a,18)+"</button>";function r(o,a,l,c){const h=o.items[l],u=o.items.length,p=(_,d,f,x)=>'<button data-yard="'+_+'" aria-pressed="'+x+'">'+wt(d,17)+f+"</button>",m=n.querySelector(".yard-scroll")?.scrollTop||0,g=n.contains(document.activeElement)?document.activeElement.dataset:null;if(n.innerHTML='<div class="yard-scroll"><h2>Окружение</h2><div class="places">'+Fp.map((_,d)=>i("place",d,_,o.bg===d)).join("")+'</div><div class="weather"><div class="zones">'+p("summer","Leaf","Лето",!o.winter)+p("winter","Snowflake","Зима",o.winter)+'</div><div class="zones">'+p("day","Sun","День",!a)+p("night","Moon","Ночь",a)+'</div></div><div class="yard-heading"><h2>На участке</h2><span>'+u+" / "+ed+'</span></div><div class="prop-list">'+ni.map(({name:_},d)=>i("item",d,_,h?.type===d)).join("")+'</div><p class="yard-help">Нажмите на предмет, чтобы добавить. Перетащите его или нажмите на свободное место на участке.</p><div class="yard-bottom"><button class="shuffle" data-yard="arrange">'+wt("Sparkles",18)+"Готовая расстановка</button>"+s("back","Undo2","Отменить действие",!c)+s("clear","Trash2","Убрать все предметы",!u)+"</div></div>"+(h?'<div class="item-tools"><div class="step-item">'+s("previous","ChevronLeft","Предыдущий предмет")+'<strong aria-live="polite">'+ni[h.type].name+"</strong>"+s("next","ChevronRight","Следующий предмет")+"</div>"+s("rotate","RotateCw","Повернуть на 45°")+s("copy","Copy","Дублировать")+s("remove","Trash2","Удалить")+"</div>":""),n.querySelector(".yard-scroll").scrollTop=m<30?0:m,g?.yard){const _='[data-yard="'+g.yard+'"]'+(g.value?'[data-value="'+g.value+'"]':"");n.querySelector(_)?.focus({preventScroll:!0})}}return n.addEventListener("click",o=>{const a=o.target.closest("[data-yard]");a&&e(a.dataset.yard,Number(a.dataset.value))}),{render:r}}const Th="180",vr={ROTATE:0,DOLLY:1,PAN:2},fr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},tm=0,_u=1,em=2,nd=1,el=2,yi=3,Ji=0,mn=1,yn=2,ji=0,xr=1,wo=2,vu=3,xu=4,nm=5,vs=100,im=101,sm=102,rm=103,om=104,am=200,lm=201,cm=202,hm=203,_c=204,vc=205,um=206,fm=207,dm=208,pm=209,mm=210,gm=211,_m=212,vm=213,xm=214,xc=0,Mc=1,yc=2,Sr=3,bc=4,Sc=5,wc=6,Ec=7,Ah=0,Mm=1,ym=2,Yi=0,bm=1,Sm=2,wm=3,Em=4,Tm=5,Am=6,Cm=7,id=300,wr=301,Er=302,Tc=303,Ac=304,nl=306,Tr=1e3,Ms=1001,Cc=1002,Yn=1003,Rm=1004,Yo=1005,ii=1006,Ml=1007,ys=1008,oi=1009,sd=1010,rd=1011,Eo=1012,Ch=1013,Ts=1014,Ci=1015,Bo=1016,Rh=1017,Lh=1018,To=1020,od=35902,ad=35899,ld=1021,cd=1022,jn=1023,Ao=1026,Co=1027,hd=1028,Ph=1029,ud=1030,Dh=1031,Ih=1033,Ia=33776,Ua=33777,Na=33778,Oa=33779,Rc=35840,Lc=35841,Pc=35842,Dc=35843,Ic=36196,Uc=37492,Nc=37496,Oc=37808,Fc=37809,kc=37810,zc=37811,Hc=37812,Bc=37813,Vc=37814,Gc=37815,Wc=37816,$c=37817,Xc=37818,qc=37819,jc=37820,Yc=37821,Zc=36492,Kc=36494,Jc=36495,Qc=36283,th=36284,eh=36285,nh=36286,Lm=3200,Pm=3201,Uh=0,Dm=1,Wi="",cn="srgb",Ar="srgb-linear",Ga="linear",de="srgb",zs=7680,Mu=519,Im=512,Um=513,Nm=514,fd=515,Om=516,Fm=517,km=518,zm=519,ih=35044,yu="300 es",si=2e3,Wa=2001;class Is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bu=1234567;const go=Math.PI/180,Ro=180/Math.PI;function ri(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function Nh(n,t){return(n%t+t)%t}function Hm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Bm(n,t,e){return n!==t?(e-n)/(t-n):0}function _o(n,t,e){return(1-e)*n+e*t}function Vm(n,t,e,i){return _o(n,t,1-Math.exp(-e*i))}function Gm(n,t=1){return t-Math.abs(Nh(n,t*2)-t)}function Wm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function $m(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Xm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function qm(n,t){return n+Math.random()*(t-n)}function jm(n){return n*(.5-Math.random())}function Ym(n){n!==void 0&&(bu=n);let t=bu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zm(n){return n*go}function Km(n){return n*Ro}function Jm(n){return(n&n-1)===0&&n!==0}function Qm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function t1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function e1(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),p=o((t-i)/2),m=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*m,a*c);break;case"YXY":n.set(l*m,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function he(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const $a={DEG2RAD:go,RAD2DEG:Ro,generateUUID:ri,clamp:ne,euclideanModulo:Nh,mapLinear:Hm,inverseLerp:Bm,lerp:_o,damp:Vm,pingpong:Gm,smoothstep:Wm,smootherstep:$m,randInt:Xm,randFloat:qm,randFloatSpread:jm,seededRandom:Ym,degToRad:Zm,radToDeg:Km,isPowerOfTwo:Jm,ceilPowerOfTwo:Qm,floorPowerOfTwo:t1,setQuaternionFromProperEuler:e1,normalize:he,denormalize:Xn};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class As{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const p=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==p||c!==m||h!==g){let d=1-a;const f=l*p+c*m+h*g+u*_,x=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const T=Math.sqrt(y),C=Math.atan2(T,f*x);d=Math.sin(d*C)/T,a=Math.sin(a*C)/T}const v=a*x;if(l=l*d+p*v,c=c*d+m*v,h=h*d+g*v,u=u*d+_*v,d===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],p=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*m-c*p,t[e+1]=l*g+h*p+c*u-a*m,t[e+2]=c*g+h*m+a*p-l*u,t[e+3]=h*g-a*u-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),p=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*m*g,this._y=c*m*u-p*h*g,this._z=c*h*g+p*m*u,this._w=c*h*u-p*m*g;break;case"YXZ":this._x=p*h*u+c*m*g,this._y=c*m*u-p*h*g,this._z=c*h*g-p*m*u,this._w=c*h*u+p*m*g;break;case"ZXY":this._x=p*h*u-c*m*g,this._y=c*m*u+p*h*g,this._z=c*h*g+p*m*u,this._w=c*h*u-p*m*g;break;case"ZYX":this._x=p*h*u-c*m*g,this._y=c*m*u+p*h*g,this._z=c*h*g-p*m*u,this._w=c*h*u+p*m*g;break;case"YZX":this._x=p*h*u+c*m*g,this._y=c*m*u+p*h*g,this._z=c*h*g-p*m*u,this._w=c*h*u-p*m*g;break;case"XZY":this._x=p*h*u-c*m*g,this._y=c*m*u-p*h*g,this._z=c*h*g+p*m*u,this._w=c*h*u+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>u){const m=2*Math.sqrt(1+i-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){const m=2*Math.sqrt(1+a-i-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(t=0,e=0,i=0){$.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Su.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yl.copy(this).projectOnVector(t),this.sub(yl)}reflect(t){return this.sub(yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yl=new $,Su=new As;class Qt{constructor(t,e,i,s,r,o,a,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],m=i[5],g=i[8],_=s[0],d=s[3],f=s[6],x=s[1],y=s[4],v=s[7],T=s[2],C=s[5],A=s[8];return r[0]=o*_+a*x+l*T,r[3]=o*d+a*y+l*C,r[6]=o*f+a*v+l*A,r[1]=c*_+h*x+u*T,r[4]=c*d+h*y+u*C,r[7]=c*f+h*v+u*A,r[2]=p*_+m*x+g*T,r[5]=p*d+m*y+g*C,r[8]=p*f+m*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,m=c*r-o*l,g=e*u+i*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(bl.makeScale(t,e)),this}rotate(t){return this.premultiply(bl.makeRotation(-t)),this}translate(t,e){return this.premultiply(bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const bl=new Qt;function dd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function n1(){const n=Lo("canvas");return n.style.display="block",n}const wu={};function Po(n){n in wu||(wu[n]=!0,console.warn(n))}function i1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Eu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function s1(){const n={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ar]:{primaries:t,whitePoint:i,transfer:Ga,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:de,toXYZ:Eu,fromXYZ:Tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}const oe=s1();function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Hs;class r1{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Hs===void 0&&(Hs=Lo("canvas")),Hs.width=t.width,Hs.height=t.height;const s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Hs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Li(e[i]/255)*255):e[i]=Li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let o1=0;class Oh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sl(s[o].image)):r.push(Sl(s[o]))}else r=Sl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Sl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?r1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let a1=0;const wl=new $;class en extends Is{constructor(t=en.DEFAULT_IMAGE,e=en.DEFAULT_MAPPING,i=Ms,s=Ms,r=ii,o=ys,a=jn,l=oi,c=en.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=ri(),this.name="",this.source=new Oh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wl).x}get height(){return this.source.getSize(wl).y}get depth(){return this.source.getSize(wl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tr:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case Cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tr:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case Cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=id;en.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,i=0,s=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],m=l[5],g=l[9],_=l[2],d=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(m+1)/2,T=(f+1)/2,C=(h+p)/4,A=(u+_)/4,D=(g+d)/4;return y>v&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=C/i,r=A/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=C/s,r=D/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=A/r,s=D/r),this.set(i,s,r,e),this}let x=Math.sqrt((d-g)*(d-g)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(d-g)/x,this.y=(u-_)/x,this.z=(p-h)/x,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class l1 extends Is{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new en(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Oh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cs extends l1{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class pd extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class c1 extends en{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Us{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jr),Ko.subVectors(this.max,jr),Bs.subVectors(t.a,jr),Vs.subVectors(t.b,jr),Gs.subVectors(t.c,jr),Ni.subVectors(Vs,Bs),Oi.subVectors(Gs,Vs),hs.subVectors(Bs,Gs);let e=[0,-Ni.z,Ni.y,0,-Oi.z,Oi.y,0,-hs.z,hs.y,Ni.z,0,-Ni.x,Oi.z,0,-Oi.x,hs.z,0,-hs.x,-Ni.y,Ni.x,0,-Oi.y,Oi.x,0,-hs.y,hs.x,0];return!El(e,Bs,Vs,Gs,Ko)||(e=[1,0,0,0,1,0,0,0,1],!El(e,Bs,Vs,Gs,Ko))?!1:(Jo.crossVectors(Ni,Oi),e=[Jo.x,Jo.y,Jo.z],El(e,Bs,Vs,Gs,Ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const di=[new $,new $,new $,new $,new $,new $,new $,new $],Hn=new $,Zo=new Us,Bs=new $,Vs=new $,Gs=new $,Ni=new $,Oi=new $,hs=new $,jr=new $,Ko=new $,Jo=new $,us=new $;function El(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){us.fromArray(n,r);const a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=i.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const h1=new Us,Yr=new $,Tl=new $;class il{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):h1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);const e=Yr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Yr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Tl)),this.expandByPoint(Yr.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const pi=new $,Al=new $,Qo=new $,Fi=new $,Cl=new $,ta=new $,Rl=new $;class sl{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Al.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(Al);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Qo),a=Fi.dot(this.direction),l=-Fi.dot(Qo),c=Fi.lengthSq(),h=Math.abs(1-o*o);let u,p,m,g;if(h>0)if(u=o*l-a,p=o*a-l,g=r*h,u>=0)if(p>=-g)if(p<=g){const _=1/h;u*=_,p*=_,m=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Al).addScaledVector(Qo,p),m}intersectSphere(t,e){pi.subVectors(t.center,this.origin);const i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,i,s,r){Cl.subVectors(e,t),ta.subVectors(i,t),Rl.crossVectors(Cl,ta);let o=this.direction.dot(Rl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);const l=a*this.direction.dot(ta.crossVectors(Fi,ta));if(l<0)return null;const c=a*this.direction.dot(Cl.cross(Fi));if(c<0||l+c>o)return null;const h=-a*Fi.dot(Rl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Me{constructor(t,e,i,s,r,o,a,l,c,h,u,p,m,g,_,d){Me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,p,m,g,_,d)}set(t,e,i,s,r,o,a,l,c,h,u,p,m,g,_,d){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=m,f[7]=g,f[11]=_,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=o*h,m=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=m+g*c,e[5]=p-_*c,e[9]=-a*l,e[2]=_-p*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*h,m=l*u,g=c*h,_=c*u;e[0]=p+_*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=_+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*h,m=l*u,g=c*h,_=c*u;e[0]=p-_*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=_-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*h,m=o*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-m,e[8]=p*c+_,e[1]=l*u,e[5]=_*c+p,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,m=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-p*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*u+g,e[10]=p-_*u}else if(t.order==="XZY"){const p=o*l,m=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+_,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=_*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(u1,t,f1)}lookAt(t,e,i){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),ki.crossVectors(i,vn),ki.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),ki.crossVectors(i,vn)),ki.normalize(),ea.crossVectors(vn,ki),s[0]=ki.x,s[4]=ea.x,s[8]=vn.x,s[1]=ki.y,s[5]=ea.y,s[9]=vn.y,s[2]=ki.z,s[6]=ea.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],m=i[13],g=i[2],_=i[6],d=i[10],f=i[14],x=i[3],y=i[7],v=i[11],T=i[15],C=s[0],A=s[4],D=s[8],b=s[12],S=s[1],U=s[5],k=s[9],G=s[13],K=s[2],W=s[6],Y=s[10],ot=s[14],et=s[3],at=s[7],ft=s[11],vt=s[15];return r[0]=o*C+a*S+l*K+c*et,r[4]=o*A+a*U+l*W+c*at,r[8]=o*D+a*k+l*Y+c*ft,r[12]=o*b+a*G+l*ot+c*vt,r[1]=h*C+u*S+p*K+m*et,r[5]=h*A+u*U+p*W+m*at,r[9]=h*D+u*k+p*Y+m*ft,r[13]=h*b+u*G+p*ot+m*vt,r[2]=g*C+_*S+d*K+f*et,r[6]=g*A+_*U+d*W+f*at,r[10]=g*D+_*k+d*Y+f*ft,r[14]=g*b+_*G+d*ot+f*vt,r[3]=x*C+y*S+v*K+T*et,r[7]=x*A+y*U+v*W+T*at,r[11]=x*D+y*k+v*Y+T*ft,r[15]=x*b+y*G+v*ot+T*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],m=t[14],g=t[3],_=t[7],d=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*a*p+i*c*p+s*a*m-i*l*m)+_*(+e*l*m-e*c*p+r*o*p-s*o*m+s*c*h-r*l*h)+d*(+e*c*u-e*a*m-r*o*u+i*o*m+r*a*h-i*c*h)+f*(-s*a*h-e*l*u+e*a*p+s*o*u-i*o*p+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],m=t[11],g=t[12],_=t[13],d=t[14],f=t[15],x=u*d*c-_*p*c+_*l*m-a*d*m-u*l*f+a*p*f,y=g*p*c-h*d*c-g*l*m+o*d*m+h*l*f-o*p*f,v=h*_*c-g*u*c+g*a*m-o*_*m-h*a*f+o*u*f,T=g*u*l-h*_*l-g*a*p+o*_*p+h*a*d-o*u*d,C=e*x+i*y+s*v+r*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return t[0]=x*A,t[1]=(_*p*r-u*d*r-_*s*m+i*d*m+u*s*f-i*p*f)*A,t[2]=(a*d*r-_*l*r+_*s*c-i*d*c-a*s*f+i*l*f)*A,t[3]=(u*l*r-a*p*r-u*s*c+i*p*c+a*s*m-i*l*m)*A,t[4]=y*A,t[5]=(h*d*r-g*p*r+g*s*m-e*d*m-h*s*f+e*p*f)*A,t[6]=(g*l*r-o*d*r-g*s*c+e*d*c+o*s*f-e*l*f)*A,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*m+e*l*m)*A,t[8]=v*A,t[9]=(g*u*r-h*_*r-g*i*m+e*_*m+h*i*f-e*u*f)*A,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*f+e*a*f)*A,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*m-e*a*m)*A,t[12]=T*A,t[13]=(h*_*s-g*u*s+g*i*p-e*_*p-h*i*d+e*u*d)*A,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*d-e*a*d)*A,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*p+e*a*p)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,m=r*h,g=r*u,_=o*h,d=o*u,f=a*u,x=l*c,y=l*h,v=l*u,T=i.x,C=i.y,A=i.z;return s[0]=(1-(_+f))*T,s[1]=(m+v)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(m-v)*C,s[5]=(1-(p+f))*C,s[6]=(d+x)*C,s[7]=0,s[8]=(g+y)*A,s[9]=(d-x)*A,s[10]=(1-(p+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ws.set(s[0],s[1],s[2]).length();const o=Ws.set(s[4],s[5],s[6]).length(),a=Ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);const c=1/r,h=1/o,u=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,e.setFromRotationMatrix(Bn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=si,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),m=(i+s)/(i-s);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===si)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Wa)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=si,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-s),p=-(e+t)/(e-t),m=-(i+s)/(i-s);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===si)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Wa)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ws=new $,Bn=new Me,u1=new $(0,0,0),f1=new $(1,1,1),ki=new $,ea=new $,vn=new $,Au=new Me,Cu=new As;class Zn{constructor(t=0,e=0,i=0,s=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Au,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class Fh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let d1=0;const Ru=new $,$s=new As,mi=new Me,na=new $,Zr=new $,p1=new $,m1=new As,Lu=new $(1,0,0),Pu=new $(0,1,0),Du=new $(0,0,1),Iu={type:"added"},g1={type:"removed"},Xs={type:"childadded",child:null},Ll={type:"childremoved",child:null};class Ve extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new $,e=new Zn,i=new As,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Qt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Pu,t)}rotateZ(t){return this.rotateOnAxis(Du,t)}translateOnAxis(t,e){return Ru.copy(t).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Pu,t)}translateZ(t){return this.translateOnAxis(Du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?na.copy(t):na.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Zr,na,this.up):mi.lookAt(na,Zr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(mi),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(g1),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,p1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,m1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ve.DEFAULT_UP=new $(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new $,gi=new $,Pl=new $,_i=new $,qs=new $,js=new $,Uu=new $,Dl=new $,Il=new $,Ul=new $,Nl=new ge,Ol=new ge,Fl=new ge;class Un{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),gi.subVectors(i,e),Pl.subVectors(t,e);const o=Vn.dot(Vn),a=Vn.dot(gi),l=Vn.dot(Pl),c=gi.dot(gi),h=gi.dot(Pl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const p=1/u,m=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Nl.setScalar(0),Ol.setScalar(0),Fl.setScalar(0),Nl.fromBufferAttribute(t,e),Ol.fromBufferAttribute(t,i),Fl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nl,r.x),o.addScaledVector(Ol,r.y),o.addScaledVector(Fl,r.z),o}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),gi.subVectors(t,e),Vn.cross(gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Vn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Un.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;qs.subVectors(s,i),js.subVectors(r,i),Dl.subVectors(t,i);const l=qs.dot(Dl),c=js.dot(Dl);if(l<=0&&c<=0)return e.copy(i);Il.subVectors(t,s);const h=qs.dot(Il),u=js.dot(Il);if(h>=0&&u<=h)return e.copy(s);const p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(qs,o);Ul.subVectors(t,r);const m=qs.dot(Ul),g=js.dot(Ul);if(g>=0&&m<=g)return e.copy(r);const _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(js,a);const d=h*g-m*u;if(d<=0&&u-h>=0&&m-g>=0)return Uu.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(Uu,a);const f=1/(d+_+p);return o=_*f,a=p*f,e.copy(i).addScaledVector(qs,o).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},ia={h:0,s:0,l:0};function kl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class te{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=Nh(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=kl(o,r,t+1/3),this.g=kl(o,r,t),this.b=kl(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const i=md[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return oe.workingToColorSpace(Je.copy(this),t),Math.round(ne(Je.r*255,0,255))*65536+Math.round(ne(Je.g*255,0,255))*256+Math.round(ne(Je.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(Je.copy(this),e);const i=Je.r,s=Je.g,r=Je.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=cn){oe.workingToColorSpace(Je.copy(this),t);const e=Je.r,i=Je.g,s=Je.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(ia);const i=_o(zi.h,ia.h,e),s=_o(zi.s,ia.s,e),r=_o(zi.l,ia.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new te;te.NAMES=md;let _1=0;class rs extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=xr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_c,this.blendDst=vc,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_c&&(i.blendSrc=this.blendSrc),this.blendDst!==vc&&(i.blendDst=this.blendDst),this.blendEquation!==vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class wn extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new $,sa=new bt;let v1=0;class On{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:v1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ih,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ih&&(t.usage=this.usage),t}}class gd extends On{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class _d extends On{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ae extends On{constructor(t,e,i){super(new Float32Array(t),e,i)}}let x1=0;const An=new Me,zl=new Ve,Ys=new $,xn=new Us,Kr=new Us,$e=new $;class Fe extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dd(t)?_d:gd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,i){return An.makeTranslation(t,e,i),this.applyMatrix4(An),this}scale(t,e,i){return An.makeScale(t,e,i),this.applyMatrix4(An),this}lookAt(t){return zl.lookAt(t),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];xn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new il);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){const i=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(xn.min,Kr.min),xn.expandByPoint($e),$e.addVectors(xn.max,Kr.max),xn.expandByPoint($e)):(xn.expandByPoint(Kr.min),xn.expandByPoint(Kr.max))}xn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(t,c),$e.add(Ys)),s=Math.max(s,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new On(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new $,l[D]=new $;const c=new $,h=new $,u=new $,p=new bt,m=new bt,g=new bt,_=new $,d=new $;function f(D,b,S){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),p.fromBufferAttribute(r,D),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),m.sub(p),g.sub(p);const U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(U),d.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(U),a[D].add(_),a[b].add(_),a[S].add(_),l[D].add(d),l[b].add(d),l[S].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let D=0,b=x.length;D<b;++D){const S=x[D],U=S.start,k=S.count;for(let G=U,K=U+k;G<K;G+=3)f(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const y=new $,v=new $,T=new $,C=new $;function A(D){T.fromBufferAttribute(s,D),C.copy(T);const b=a[D];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(C,b);const U=v.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,U)}for(let D=0,b=x.length;D<b;++D){const S=x[D],U=S.start,k=S.count;for(let G=U,K=U+k;G<K;G+=3)A(t.getX(G+0)),A(t.getX(G+1)),A(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,u=new $;if(t)for(let p=0,m=t.count;p<m;p+=3){const g=t.getX(p+0),_=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h);let m=0,g=0;for(let _=0,d=l.length;_<d;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*h;for(let f=0;f<h;f++)p[g++]=c[m++]}return new On(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const p=c[h],m=t(p,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){const m=c[u];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let p=0,m=u.length;p<m;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nu=new Me,fs=new sl,ra=new il,Ou=new $,oa=new $,aa=new $,la=new $,Hl=new $,ca=new $,Fu=new $,ha=new $;class Ie extends Ve{constructor(t=new Fe,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Hl.fromBufferAttribute(u,t),o?ca.addScaledVector(Hl,h):ca.addScaledVector(Hl.sub(e),h))}e.add(ca)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(ra.containsPoint(fs.origin)===!1&&(fs.intersectSphere(ra,Ou)===null||fs.origin.distanceToSquared(Ou)>(t.far-t.near)**2))&&(Nu.copy(r).invert(),fs.copy(t.ray).applyMatrix4(Nu),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const d=p[g],f=o[d.materialIndex],x=Math.max(d.start,m.start),y=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let v=x,T=y;v<T;v+=3){const C=a.getX(v),A=a.getX(v+1),D=a.getX(v+2);s=ua(this,f,t,i,c,h,u,C,A,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let d=g,f=_;d<f;d+=3){const x=a.getX(d),y=a.getX(d+1),v=a.getX(d+2);s=ua(this,o,t,i,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=p.length;g<_;g++){const d=p[g],f=o[d.materialIndex],x=Math.max(d.start,m.start),y=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let v=x,T=y;v<T;v+=3){const C=v,A=v+1,D=v+2;s=ua(this,f,t,i,c,h,u,C,A,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let d=g,f=_;d<f;d+=3){const x=d,y=d+1,v=d+2;s=ua(this,o,t,i,c,h,u,x,y,v),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function M1(n,t,e,i,s,r,o,a){let l;if(t.side===mn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ji,a),l===null)return null;ha.copy(a),ha.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:n}}function ua(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,oa),n.getVertexPosition(l,aa),n.getVertexPosition(c,la);const h=M1(n,t,e,i,oa,aa,la,Fu);if(h){const u=new $;Un.getBarycoord(Fu,oa,aa,la,u),s&&(h.uv=Un.getInterpolatedAttribute(s,a,l,c,u,new bt)),r&&(h.uv1=Un.getInterpolatedAttribute(r,a,l,c,u,new bt)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,l,c,u,new $),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new $,materialIndex:0};Un.getNormal(oa,aa,la,p.normal),h.face=p,h.barycoord=u}return h}class Ns extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let p=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function g(_,d,f,x,y,v,T,C,A,D,b){const S=v/A,U=T/D,k=v/2,G=T/2,K=C/2,W=A+1,Y=D+1;let ot=0,et=0;const at=new $;for(let ft=0;ft<Y;ft++){const vt=ft*U-G;for(let Et=0;Et<W;Et++){const Pt=Et*S-k;at[_]=Pt*x,at[d]=vt*y,at[f]=K,c.push(at.x,at.y,at.z),at[_]=0,at[d]=0,at[f]=C>0?1:-1,h.push(at.x,at.y,at.z),u.push(Et/A),u.push(1-ft/D),ot+=1}}for(let ft=0;ft<D;ft++)for(let vt=0;vt<A;vt++){const Et=p+vt+W*ft,Pt=p+vt+W*(ft+1),xt=p+(vt+1)+W*(ft+1),q=p+(vt+1)+W*ft;l.push(Et,Pt,q),l.push(Pt,xt,q),et+=6}a.addGroup(m,et,b),m+=et,p+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ns(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Cr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function an(n){const t={};for(let e=0;e<n.length;e++){const i=Cr(n[e]);for(const s in i)t[s]=i[s]}return t}function y1(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function vd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const b1={clone:Cr,merge:an};var S1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pi extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S1,this.fragmentShader=w1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cr(t.uniforms),this.uniformsGroups=y1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class xd extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new $,ku=new bt,zu=new bt;class pn extends xd{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,ku,zu),e.subVectors(zu,ku)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(go*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zs=-90,Ks=1;class E1 extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(Zs,Ks,t,e);s.layers=this.layers,this.add(s);const r=new pn(Zs,Ks,t,e);r.layers=this.layers,this.add(r);const o=new pn(Zs,Ks,t,e);o.layers=this.layers,this.add(o);const a=new pn(Zs,Ks,t,e);a.layers=this.layers,this.add(a);const l=new pn(Zs,Ks,t,e);l.layers=this.layers,this.add(l);const c=new pn(Zs,Ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,p,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Md extends en{constructor(t=[],e=wr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class T1 extends Cs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Md(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ns(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:Cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:ji});r.uniforms.tEquirect.value=e;const o=new Ie(s,r),a=e.minFilter;return e.minFilter===ys&&(e.minFilter=ii),new E1(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Be extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const A1={type:"move"};class Bl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const d=e.getJointPose(_,i),f=this._getHandJoint(c,_);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(A1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class rl extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class C1{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ih,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new $;class Xa{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=he(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),i=he(i,this.array),s=he(s,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new On(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yd extends rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Js;const Jr=new $,Qs=new $,tr=new $,er=new bt,Qr=new bt,bd=new Me,fa=new $,to=new $,da=new $,Hu=new bt,Vl=new bt,Bu=new bt;class R1 extends Ve{constructor(t=new yd){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new C1(e,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new Xa(i,3,0,!1)),Js.setAttribute("uv",new Xa(i,2,3,!1))}this.geometry=Js,this.material=t,this.center=new bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),bd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-tr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;pa(fa.set(-.5,-.5,0),tr,o,Qs,s,r),pa(to.set(.5,-.5,0),tr,o,Qs,s,r),pa(da.set(.5,.5,0),tr,o,Qs,s,r),Hu.set(0,0),Vl.set(1,0),Bu.set(1,1);let a=t.ray.intersectTriangle(fa,to,da,!1,Jr);if(a===null&&(pa(to.set(-.5,.5,0),tr,o,Qs,s,r),Vl.set(0,1),a=t.ray.intersectTriangle(fa,da,to,!1,Jr),a===null))return;const l=t.ray.origin.distanceTo(Jr);l<t.near||l>t.far||e.push({distance:l,point:Jr.clone(),uv:Un.getInterpolation(Jr,fa,to,da,Hu,Vl,Bu,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function pa(n,t,e,i,s,r){er.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Qr.x=r*er.x-s*er.y,Qr.y=s*er.x+r*er.y):Qr.copy(er),n.copy(t),n.x+=Qr.x,n.y+=Qr.y,n.applyMatrix4(bd)}const Gl=new $,L1=new $,P1=new Qt;class Si{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Gl.subVectors(i,e).cross(L1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Gl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||P1.getNormalMatrix(t),s=this.coplanarPoint(Gl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new il,D1=new bt(.5,.5),ma=new $;class kh{constructor(t=new Si,e=new Si,i=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],m=r[7],g=r[8],_=r[9],d=r[10],f=r[11],x=r[12],y=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,m-h,f-g,T-x).normalize(),s[1].setComponents(c+o,m+h,f+g,T+x).normalize(),s[2].setComponents(c+a,m+u,f+_,T+y).normalize(),s[3].setComponents(c-a,m-u,f-_,T-y).normalize(),i)s[4].setComponents(l,p,d,v).normalize(),s[5].setComponents(c-l,m-p,f-d,T-v).normalize();else if(s[4].setComponents(c-l,m-p,f-d,T-v).normalize(),e===si)s[5].setComponents(c+l,m+p,f+d,T+v).normalize();else if(e===Wa)s[5].setComponents(l,p,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);const e=D1.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Sd extends rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Vu=new Me,sh=new sl,ga=new il,_a=new $;class I1 extends Ve{constructor(t=new Fe,e=new Sd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Vu.copy(s).invert(),sh.copy(t.ray).applyMatrix4(Vu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=p,_=m;g<_;g++){const d=c.getX(g);_a.fromBufferAttribute(u,d),Gu(_a,d,l,s,t,e,this)}}else{const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=p,_=m;g<_;g++)_a.fromBufferAttribute(u,g),Gu(_a,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Gu(n,t,e,i,s,r,o){const a=sh.distanceSqToPoint(n);if(a<e){const l=new $;sh.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Os extends en{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wd extends en{constructor(t,e,i=Ts,s,r,o,a=Yn,l=Yn,c,h=Ao,u=1){if(h!==Ao&&h!==Co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:u};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ed extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Di extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],p=[],m=[];let g=0;const _=[],d=i/2;let f=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(p,3)),this.setAttribute("uv",new ae(m,2));function x(){const v=new $,T=new $;let C=0;const A=(e-t)/i;for(let D=0;D<=r;D++){const b=[],S=D/r,U=S*(e-t)+t;for(let k=0;k<=s;k++){const G=k/s,K=G*l+a,W=Math.sin(K),Y=Math.cos(K);T.x=U*W,T.y=-S*i+d,T.z=U*Y,u.push(T.x,T.y,T.z),v.set(W,A,Y).normalize(),p.push(v.x,v.y,v.z),m.push(G,1-S),b.push(g++)}_.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){const S=_[b][D],U=_[b+1][D],k=_[b+1][D+1],G=_[b][D+1];(t>0||b!==0)&&(h.push(S,U,G),C+=3),(e>0||b!==r-1)&&(h.push(U,k,G),C+=3)}c.addGroup(f,C,0),f+=C}function y(v){const T=g,C=new bt,A=new $;let D=0;const b=v===!0?t:e,S=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,d*S,0),p.push(0,S,0),m.push(.5,.5),g++;const U=g;for(let k=0;k<=s;k++){const K=k/s*l+a,W=Math.cos(K),Y=Math.sin(K);A.x=b*Y,A.y=d*S,A.z=b*W,u.push(A.x,A.y,A.z),p.push(0,S,0),C.x=W*.5+.5,C.y=Y*.5*S+.5,m.push(C.x,C.y),g++}for(let k=0;k<s;k++){const G=T+k,K=U+k;v===!0?h.push(K,K+1,G):h.push(K+1,K,G),D+=3}c.addGroup(f,D,v===!0?1:2),f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ol extends Fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new $,v=new $,T=new $;for(let C=0;C<e.length;C+=3)m(e[C+0],y),m(e[C+1],v),m(e[C+2],T),l(y,v,T,x)}function l(x,y,v,T){const C=T+1,A=[];for(let D=0;D<=C;D++){A[D]=[];const b=x.clone().lerp(v,D/C),S=y.clone().lerp(v,D/C),U=C-D;for(let k=0;k<=U;k++)k===0&&D===C?A[D][k]=b:A[D][k]=b.clone().lerp(S,k/U)}for(let D=0;D<C;D++)for(let b=0;b<2*(C-D)-1;b++){const S=Math.floor(b/2);b%2===0?(p(A[D][S+1]),p(A[D+1][S]),p(A[D][S])):(p(A[D][S+1]),p(A[D+1][S+1]),p(A[D+1][S]))}}function c(x){const y=new $;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const x=new $;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const v=d(x)/2/Math.PI+.5,T=f(x)/Math.PI+.5;o.push(v,1-T)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){const y=o[x+0],v=o[x+2],T=o[x+4],C=Math.max(y,v,T),A=Math.min(y,v,T);C>.9&&A<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function m(x,y){const v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const x=new $,y=new $,v=new $,T=new $,C=new bt,A=new bt,D=new bt;for(let b=0,S=0;b<r.length;b+=9,S+=6){x.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),C.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),T.copy(x).add(y).add(v).divideScalar(3);const U=d(T);_(C,S+0,x,U),_(A,S+2,y,U),_(D,S+4,v,U)}}function _(x,y,v,T){T<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=T/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ol(t.vertices,t.indices,t.radius,t.details)}}class zh extends ol{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zh(t.radius,t.detail)}}class ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],p=i[s+1]-h,m=(o-h)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new $,s=[],r=[],o=[],a=new $,l=new Me;for(let m=0;m<=t;m++){const g=m/t;s[m]=this.getTangentAt(g,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ne(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ne(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hh extends ci{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*h-m*u+this.aX,c=p*u+m*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class U1 extends Hh{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Bh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,m*=h,s(o,a,p,m)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const va=new $,Wl=new Bh,$l=new Bh,Xl=new Bh;class N1 extends ci{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new $){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(va.subVectors(s[0],s[1]).add(s[0]),c=va);const u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),m),_=Math.pow(u.distanceToSquared(p),m),d=Math.pow(p.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),d<1e-4&&(d=_),Wl.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,_,d),$l.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,_,d),Xl.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,_,d)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),$l.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Xl.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(Wl.calc(l),$l.calc(l),Xl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Wu(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function O1(n,t){const e=1-n;return e*e*t}function F1(n,t){return 2*(1-n)*n*t}function k1(n,t){return n*n*t}function vo(n,t,e,i){return O1(n,t)+F1(n,e)+k1(n,i)}function z1(n,t){const e=1-n;return e*e*e*t}function H1(n,t){const e=1-n;return 3*e*e*n*t}function B1(n,t){return 3*(1-n)*n*n*t}function V1(n,t){return n*n*n*t}function xo(n,t,e,i,s){return z1(n,t)+H1(n,e)+B1(n,i)+V1(n,s)}class Td extends ci{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class G1 extends ci{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xo(t,s.x,r.x,o.x,a.x),xo(t,s.y,r.y,o.y,a.y),xo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ad extends ci{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class W1 extends ci{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cd extends ci{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(vo(t,s.x,r.x,o.x),vo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $1 extends ci{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(vo(t,s.x,r.x,o.x),vo(t,s.y,r.y,o.y),vo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rd extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Wu(a,l.x,c.x,h.x,u.x),Wu(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new bt().fromArray(s))}return this}}var rh=Object.freeze({__proto__:null,ArcCurve:U1,CatmullRomCurve3:N1,CubicBezierCurve:Td,CubicBezierCurve3:G1,EllipseCurve:Hh,LineCurve:Ad,LineCurve3:W1,QuadraticBezierCurve:Cd,QuadraticBezierCurve3:$1,SplineCurve:Rd});class X1 extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rh[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new rh[s.type]().fromJSON(s))}return this}}class $u extends X1{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Ad(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Cd(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Td(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Rd(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new Hh(t,e,i,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ld extends $u{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new $u().fromJSON(s))}return this}}function q1(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Pd(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=J1(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let p=e;p<s;p+=e){const m=n[p],g=n[p+1];m<a&&(a=m),g<l&&(l=g),m>h&&(h=m),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Do(r,o,e,a,l,c,0),o}function Pd(n,t,e,i,s){let r;if(s===cg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Xu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Xu(o/i|0,n[o],n[o+1],r);return r&&Rr(r,r.next)&&(Uo(r),r=r.next),r}function Rs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Rr(e,e.next)||Re(e.prev,e,e.next)===0)){if(Uo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Do(n,t,e,i,s,r,o){if(!n)return;!o&&r&&ig(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Y1(n,i,s,r):j1(n)){t.push(l.i,n.i,c.i),Uo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Z1(Rs(n),t),Do(n,t,e,i,s,r,2)):o===2&&K1(n,t,e,i,s,r):Do(Rs(n),t,e,i,s,r,1);break}}}function j1(n){const t=n.prev,e=n,i=n.next;if(Re(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),m=Math.max(a,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=m&&uo(s,a,r,l,o,c,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Y1(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Re(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,m=Math.min(a,l,c),g=Math.min(h,u,p),_=Math.max(a,l,c),d=Math.max(h,u,p),f=oh(m,g,t,e,i),x=oh(_,d,t,e,i);let y=n.prevZ,v=n.nextZ;for(;y&&y.z>=f&&v&&v.z<=x;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&uo(a,h,l,u,c,p,y.x,y.y)&&Re(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=m&&v.x<=_&&v.y>=g&&v.y<=d&&v!==s&&v!==o&&uo(a,h,l,u,c,p,v.x,v.y)&&Re(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=f;){if(y.x>=m&&y.x<=_&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&uo(a,h,l,u,c,p,y.x,y.y)&&Re(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=d&&v!==s&&v!==o&&uo(a,h,l,u,c,p,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Z1(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Rr(i,s)&&Id(i,e,e.next,s)&&Io(i,s)&&Io(s,i)&&(t.push(i.i,e.i,s.i),Uo(e),Uo(e.next),e=n=s),e=e.next}while(e!==n);return Rs(e)}function K1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&og(o,a)){let l=Ud(o,a);o=Rs(o,o.next),l=Rs(l,l.next),Do(o,t,e,i,s,r,0),Do(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function J1(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Pd(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(rg(c))}s.sort(Q1);for(let r=0;r<s.length;r++)e=tg(s[r],e);return e}function Q1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function tg(n,t){const e=eg(n,t);if(!e)return t;const i=Ud(e,n);return Rs(i,i.next),Rs(e,e.next)}function eg(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Rr(n,e))return e;do{if(Rr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Dd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);Io(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&ng(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function ng(n,t){return Re(n.prev,n,t.prev)<0&&Re(t.next,n,n.next)<0}function ig(n,t,e,i){let s=n;do s.z===0&&(s.z=oh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,sg(s)}function sg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function oh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function rg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Dd(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function uo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Dd(n,t,e,i,s,r,o,a)}function og(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ag(n,t)&&(Io(n,t)&&Io(t,n)&&lg(n,t)&&(Re(n.prev,n,t.prev)||Re(n,t.prev,t))||Rr(n,t)&&Re(n.prev,n,n.next)>0&&Re(t.prev,t,t.next)>0)}function Re(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Rr(n,t){return n.x===t.x&&n.y===t.y}function Id(n,t,e,i){const s=Ma(Re(n,t,e)),r=Ma(Re(n,t,i)),o=Ma(Re(e,i,n)),a=Ma(Re(e,i,t));return!!(s!==r&&o!==a||s===0&&xa(n,e,t)||r===0&&xa(n,i,t)||o===0&&xa(e,n,i)||a===0&&xa(e,t,i))}function xa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ma(n){return n>0?1:n<0?-1:0}function ag(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Id(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Io(n,t){return Re(n.prev,n,n.next)<0?Re(n,t,n.next)>=0&&Re(n,n.prev,t)>=0:Re(n,t,n.prev)<0||Re(n,n.next,t)<0}function lg(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ud(n,t){const e=ah(n.i,n.x,n.y),i=ah(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Xu(n,t,e,i){const s=ah(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Uo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ah(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class hg{static triangulate(t,e,i=2){return q1(t,e,i)}}class dr{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return dr.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];qu(t),ju(i,t);let o=t.length;e.forEach(qu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ju(i,e[l]);const a=hg.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function qu(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ju(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Vh extends Fe{constructor(t=new Ld([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:ug;let y,v=!1,T,C,A,D;f&&(y=f.getSpacedPoints(h),v=!0,p=!1,T=f.computeFrenetFrames(h,!1),C=new $,A=new $,D=new $),p||(d=0,m=0,g=0,_=0);const b=a.extractPoints(c);let S=b.shape;const U=b.holes;if(!dr.isClockWise(S)){S=S.reverse();for(let R=0,F=U.length;R<F;R++){const L=U[R];dr.isClockWise(L)&&(U[R]=L.reverse())}}function G(R){const L=10000000000000001e-36;let z=R[0];for(let V=1;V<=R.length;V++){const j=V%R.length,Q=R[j],ct=Q.x-z.x,dt=Q.y-z.y,I=ct*ct+dt*dt,E=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(z.x),Math.abs(z.y)),J=L*E*E;if(I<=J){R.splice(j,1),V--;continue}z=Q}}G(S),U.forEach(G);const K=U.length,W=S;for(let R=0;R<K;R++){const F=U[R];S=S.concat(F)}function Y(R,F,L){return F||console.error("THREE.ExtrudeGeometry: vec does not exist"),R.clone().addScaledVector(F,L)}const ot=S.length;function et(R,F,L){let z,V,j;const Q=R.x-F.x,ct=R.y-F.y,dt=L.x-R.x,I=L.y-R.y,E=Q*Q+ct*ct,J=Q*I-ct*dt;if(Math.abs(J)>Number.EPSILON){const nt=Math.sqrt(E),ht=Math.sqrt(dt*dt+I*I),X=F.x-ct/nt,st=F.y+Q/nt,ut=L.x-I/ht,Mt=L.y+dt/ht,St=((ut-X)*I-(Mt-st)*dt)/(Q*I-ct*dt);z=X+Q*St-R.x,V=st+ct*St-R.y;const gt=z*z+V*V;if(gt<=2)return new bt(z,V);j=Math.sqrt(gt/2)}else{let nt=!1;Q>Number.EPSILON?dt>Number.EPSILON&&(nt=!0):Q<-Number.EPSILON?dt<-Number.EPSILON&&(nt=!0):Math.sign(ct)===Math.sign(I)&&(nt=!0),nt?(z=-ct,V=Q,j=Math.sqrt(E)):(z=Q,V=ct,j=Math.sqrt(E/2))}return new bt(z/j,V/j)}const at=[];for(let R=0,F=W.length,L=F-1,z=R+1;R<F;R++,L++,z++)L===F&&(L=0),z===F&&(z=0),at[R]=et(W[R],W[L],W[z]);const ft=[];let vt,Et=at.concat();for(let R=0,F=K;R<F;R++){const L=U[R];vt=[];for(let z=0,V=L.length,j=V-1,Q=z+1;z<V;z++,j++,Q++)j===V&&(j=0),Q===V&&(Q=0),vt[z]=et(L[z],L[j],L[Q]);ft.push(vt),Et=Et.concat(vt)}let Pt;if(d===0)Pt=dr.triangulateShape(W,U);else{const R=[],F=[];for(let L=0;L<d;L++){const z=L/d,V=m*Math.cos(z*Math.PI/2),j=g*Math.sin(z*Math.PI/2)+_;for(let Q=0,ct=W.length;Q<ct;Q++){const dt=Y(W[Q],at[Q],j);H(dt.x,dt.y,-V),z===0&&R.push(dt)}for(let Q=0,ct=K;Q<ct;Q++){const dt=U[Q];vt=ft[Q];const I=[];for(let E=0,J=dt.length;E<J;E++){const nt=Y(dt[E],vt[E],j);H(nt.x,nt.y,-V),z===0&&I.push(nt)}z===0&&F.push(I)}}Pt=dr.triangulateShape(R,F)}const xt=Pt.length,q=g+_;for(let R=0;R<ot;R++){const F=p?Y(S[R],Et[R],q):S[R];v?(A.copy(T.normals[0]).multiplyScalar(F.x),C.copy(T.binormals[0]).multiplyScalar(F.y),D.copy(y[0]).add(A).add(C),H(D.x,D.y,D.z)):H(F.x,F.y,0)}for(let R=1;R<=h;R++)for(let F=0;F<ot;F++){const L=p?Y(S[F],Et[F],q):S[F];v?(A.copy(T.normals[R]).multiplyScalar(L.x),C.copy(T.binormals[R]).multiplyScalar(L.y),D.copy(y[R]).add(A).add(C),H(D.x,D.y,D.z)):H(L.x,L.y,u/h*R)}for(let R=d-1;R>=0;R--){const F=R/d,L=m*Math.cos(F*Math.PI/2),z=g*Math.sin(F*Math.PI/2)+_;for(let V=0,j=W.length;V<j;V++){const Q=Y(W[V],at[V],z);H(Q.x,Q.y,u+L)}for(let V=0,j=U.length;V<j;V++){const Q=U[V];vt=ft[V];for(let ct=0,dt=Q.length;ct<dt;ct++){const I=Y(Q[ct],vt[ct],z);v?H(I.x,I.y+y[h-1].y,y[h-1].x+L):H(I.x,I.y,u+L)}}}O(),B();function O(){const R=s.length/3;if(p){let F=0,L=ot*F;for(let z=0;z<xt;z++){const V=Pt[z];Z(V[2]+L,V[1]+L,V[0]+L)}F=h+d*2,L=ot*F;for(let z=0;z<xt;z++){const V=Pt[z];Z(V[0]+L,V[1]+L,V[2]+L)}}else{for(let F=0;F<xt;F++){const L=Pt[F];Z(L[2],L[1],L[0])}for(let F=0;F<xt;F++){const L=Pt[F];Z(L[0]+ot*h,L[1]+ot*h,L[2]+ot*h)}}i.addGroup(R,s.length/3-R,0)}function B(){const R=s.length/3;let F=0;lt(W,F),F+=W.length;for(let L=0,z=U.length;L<z;L++){const V=U[L];lt(V,F),F+=V.length}i.addGroup(R,s.length/3-R,1)}function lt(R,F){let L=R.length;for(;--L>=0;){const z=L;let V=L-1;V<0&&(V=R.length-1);for(let j=0,Q=h+d*2;j<Q;j++){const ct=ot*j,dt=ot*(j+1),I=F+z+ct,E=F+V+ct,J=F+V+dt,nt=F+z+dt;P(I,E,J,nt)}}}function H(R,F,L){l.push(R),l.push(F),l.push(L)}function Z(R,F,L){w(R),w(F),w(L);const z=s.length/3,V=x.generateTopUV(i,s,z-3,z-2,z-1);M(V[0]),M(V[1]),M(V[2])}function P(R,F,L,z){w(R),w(F),w(z),w(F),w(L),w(z);const V=s.length/3,j=x.generateSideWallUV(i,s,V-6,V-3,V-2,V-1);M(j[0]),M(j[1]),M(j[3]),M(j[1]),M(j[2]),M(j[3])}function w(R){s.push(l[R*3+0]),s.push(l[R*3+1]),s.push(l[R*3+2])}function M(R){r.push(R.x),r.push(R.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return fg(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rh[s.type]().fromJSON(s)),new Vh(i,t.options)}}const ug={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],p=t[s*3],m=t[s*3+1],g=t[s*3+2],_=t[r*3],d=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-u),new bt(p,1-g),new bt(_,1-f)]:[new bt(a,1-l),new bt(h,1-u),new bt(m,1-g),new bt(d,1-f)]}};function fg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class No extends ol{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new No(t.radius,t.detail)}}class os extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,m=[],g=[],_=[],d=[];for(let f=0;f<h;f++){const x=f*p-o;for(let y=0;y<c;y++){const v=y*u-r;g.push(v,-x,0),_.push(0,0,1),d.push(y/a),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){const y=x+c*f,v=x+c*(f+1),T=x+1+c*(f+1),C=x+1+c*f;m.push(y,v,C),m.push(v,T,C)}this.setIndex(m),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new os(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gh extends Fe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const p=(e-t)/s,m=new $,g=new bt;for(let _=0;_<=s;_++){for(let d=0;d<=i;d++){const f=r+d/i*o;m.x=u*Math.cos(f),m.y=u*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=p}for(let _=0;_<s;_++){const d=_*(i+1);for(let f=0;f<i;f++){const x=f+d,y=x,v=x+i+1,T=x+i+2,C=x+1;a.push(y,v,C),a.push(v,T,C)}}this.setIndex(a),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wh extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new $,p=new $,m=[],g=[],_=[],d=[];for(let f=0;f<=i;f++){const x=[],y=f/i;let v=0;f===0&&o===0?v=.5/e:f===i&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const C=T/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),d.push(C+v,1-y),x.push(c++)}h.push(x)}for(let f=0;f<i;f++)for(let x=0;x<e;x++){const y=h[f][x+1],v=h[f][x],T=h[f+1][x],C=h[f+1][x+1];(f!==0||o>0)&&m.push(y,v,C),(f!==i-1||l<Math.PI)&&m.push(v,T,C)}this.setIndex(m),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $h extends Fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new $,u=new $,p=new $;for(let m=0;m<=i;m++)for(let g=0;g<=s;g++){const _=g/s*r,d=m/i*Math.PI*2;u.x=(t+e*Math.cos(d))*Math.cos(_),u.y=(t+e*Math.cos(d))*Math.sin(_),u.z=e*Math.sin(d),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){const _=(s+1)*m+g-1,d=(s+1)*(m-1)+g-1,f=(s+1)*(m-1)+g,x=(s+1)*m+g;o.push(_,d,x),o.push(d,f,x)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $h(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Lr extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nd extends rs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class dg extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pg extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ql={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class mg{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){const m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const gg=new mg;class Od{constructor(t){this.manager=t!==void 0?t:gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Od.DEFAULT_MATERIAL_NAME="__DEFAULT";const nr=new WeakMap;class _g extends Od{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ql.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=nr.get(o);u===void 0&&(u=[],nr.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Lo("img");function l(){h(),e&&e(this);const u=nr.get(this)||[];for(let p=0;p<u.length;p++){const m=u[p];m.onLoad&&m.onLoad(this)}nr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),ql.remove(`image:${t}`);const p=nr.get(this)||[];for(let m=0;m<p.length;m++){const g=p[m];g.onError&&g.onError(u)}nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ql.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class Xh extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class al extends Xh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const jl=new Me,Yu=new $,Zu=new $;class Fd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kh,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yu),Zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zu),e.updateMatrixWorld(),jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ku=new Me,eo=new $,Yl=new $;class vg extends Fd{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),eo.setFromMatrixPosition(t.matrixWorld),i.position.copy(eo),Yl.copy(i.position),Yl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Yl),i.updateMatrixWorld(),s.makeTranslation(-eo.x,-eo.y,-eo.z),Ku.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku,i.coordinateSystem,i.reversedDepth)}}class kd extends Xh{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new vg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ll extends xd{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class xg extends Fd{constructor(){super(new ll(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pr extends Xh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new xg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Mg extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Ju=new Me;class yg{constructor(t,e,i=0,s=1/0){this.ray=new sl(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Fh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ju.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ju),this}intersectObject(t,e=!0,i=[]){return lh(t,this,i,e),i.sort(Qu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)lh(t[s],this,i,e);return i.sort(Qu),i}}function Qu(n,t){return n.distance-t.distance}function lh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)lh(r[o],t,e,!0)}}class tf{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class bg extends Is{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function ef(n,t,e,i){const s=Sg(i);switch(e){case ld:return n*t;case hd:return n*t/s.components*s.byteLength;case Ph:return n*t/s.components*s.byteLength;case ud:return n*t*2/s.components*s.byteLength;case Dh:return n*t*2/s.components*s.byteLength;case cd:return n*t*3/s.components*s.byteLength;case jn:return n*t*4/s.components*s.byteLength;case Ih:return n*t*4/s.components*s.byteLength;case Ia:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Na:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Dc:return Math.max(n,16)*Math.max(t,8)/4;case Rc:case Pc:return Math.max(n,8)*Math.max(t,8)/2;case Ic:case Uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case zc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zc:case Kc:case Jc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Qc:case th:return Math.ceil(n/4)*Math.ceil(t/4)*8;case eh:case nh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sg(n){switch(n){case oi:case sd:return{byteLength:1,components:1};case Eo:case rd:case Bo:return{byteLength:2,components:1};case Rh:case Lh:return{byteLength:2,components:4};case Ts:case Ch:case Ci:return{byteLength:4,components:1};case od:case ad:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Th}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Th);function zd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function wg(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<u.length;m++){const g=u[p],_=u[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,u[p]=_)}u.length=p+1;for(let m=0,g=u.length;m<g;m++){const _=u[m];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,jg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Yg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Zg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e2="gl_FragColor = linearToOutputTexel( gl_FragColor );",n2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,s2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,o2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,l2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,d2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,v2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,S2=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,w2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,E2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,T2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,U2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,B2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,G2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,W2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,j2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,t_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,l_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,c_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,h_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,f_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,p_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,__=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,x_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,S_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const w_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,P_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,D_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,I_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,F_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,k_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,z_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,B_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,G_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,X_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Y_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Q_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ev=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ee={alphahash_fragment:Eg,alphahash_pars_fragment:Tg,alphamap_fragment:Ag,alphamap_pars_fragment:Cg,alphatest_fragment:Rg,alphatest_pars_fragment:Lg,aomap_fragment:Pg,aomap_pars_fragment:Dg,batching_pars_vertex:Ig,batching_vertex:Ug,begin_vertex:Ng,beginnormal_vertex:Og,bsdfs:Fg,iridescence_fragment:kg,bumpmap_pars_fragment:zg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Gg,color_fragment:Wg,color_pars_fragment:$g,color_pars_vertex:Xg,color_vertex:qg,common:jg,cube_uv_reflection_fragment:Yg,defaultnormal_vertex:Zg,displacementmap_pars_vertex:Kg,displacementmap_vertex:Jg,emissivemap_fragment:Qg,emissivemap_pars_fragment:t2,colorspace_fragment:e2,colorspace_pars_fragment:n2,envmap_fragment:i2,envmap_common_pars_fragment:s2,envmap_pars_fragment:r2,envmap_pars_vertex:o2,envmap_physical_pars_fragment:_2,envmap_vertex:a2,fog_vertex:l2,fog_pars_vertex:c2,fog_fragment:h2,fog_pars_fragment:u2,gradientmap_pars_fragment:f2,lightmap_pars_fragment:d2,lights_lambert_fragment:p2,lights_lambert_pars_fragment:m2,lights_pars_begin:g2,lights_toon_fragment:v2,lights_toon_pars_fragment:x2,lights_phong_fragment:M2,lights_phong_pars_fragment:y2,lights_physical_fragment:b2,lights_physical_pars_fragment:S2,lights_fragment_begin:w2,lights_fragment_maps:E2,lights_fragment_end:T2,logdepthbuf_fragment:A2,logdepthbuf_pars_fragment:C2,logdepthbuf_pars_vertex:R2,logdepthbuf_vertex:L2,map_fragment:P2,map_pars_fragment:D2,map_particle_fragment:I2,map_particle_pars_fragment:U2,metalnessmap_fragment:N2,metalnessmap_pars_fragment:O2,morphinstance_vertex:F2,morphcolor_vertex:k2,morphnormal_vertex:z2,morphtarget_pars_vertex:H2,morphtarget_vertex:B2,normal_fragment_begin:V2,normal_fragment_maps:G2,normal_pars_fragment:W2,normal_pars_vertex:$2,normal_vertex:X2,normalmap_pars_fragment:q2,clearcoat_normal_fragment_begin:j2,clearcoat_normal_fragment_maps:Y2,clearcoat_pars_fragment:Z2,iridescence_pars_fragment:K2,opaque_fragment:J2,packing:Q2,premultiplied_alpha_fragment:t_,project_vertex:e_,dithering_fragment:n_,dithering_pars_fragment:i_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:r_,shadowmap_pars_fragment:o_,shadowmap_pars_vertex:a_,shadowmap_vertex:l_,shadowmask_pars_fragment:c_,skinbase_vertex:h_,skinning_pars_vertex:u_,skinning_vertex:f_,skinnormal_vertex:d_,specularmap_fragment:p_,specularmap_pars_fragment:m_,tonemapping_fragment:g_,tonemapping_pars_fragment:__,transmission_fragment:v_,transmission_pars_fragment:x_,uv_pars_fragment:M_,uv_pars_vertex:y_,uv_vertex:b_,worldpos_vertex:S_,background_vert:w_,background_frag:E_,backgroundCube_vert:T_,backgroundCube_frag:A_,cube_vert:C_,cube_frag:R_,depth_vert:L_,depth_frag:P_,distanceRGBA_vert:D_,distanceRGBA_frag:I_,equirect_vert:U_,equirect_frag:N_,linedashed_vert:O_,linedashed_frag:F_,meshbasic_vert:k_,meshbasic_frag:z_,meshlambert_vert:H_,meshlambert_frag:B_,meshmatcap_vert:V_,meshmatcap_frag:G_,meshnormal_vert:W_,meshnormal_frag:$_,meshphong_vert:X_,meshphong_frag:q_,meshphysical_vert:j_,meshphysical_frag:Y_,meshtoon_vert:Z_,meshtoon_frag:K_,points_vert:J_,points_frag:Q_,shadow_vert:tv,shadow_frag:ev,sprite_vert:nv,sprite_frag:iv},It={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ei={basic:{uniforms:an([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:an([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:an([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:an([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:an([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new te(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:an([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:an([It.points,It.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:an([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:an([It.common,It.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:an([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:an([It.sprite,It.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:an([It.common,It.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:an([It.lights,It.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};ei.physical={uniforms:an([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const ya={r:0,b:0,g:0},ps=new Zn,sv=new Me;function rv(n,t,e,i,s,r,o){const a=new te(0);let l=r===!0?0:1,c,h,u=null,p=0,m=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1;const T=g(y);T===null?f(a,l):T&&T.isColor&&(f(T,1),v=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(y,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===nl)?(h===void 0&&(h=new Ie(new Ns(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Cr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ps.copy(v.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(ps)),h.material.toneMapped=oe.getTransfer(T.colorSpace)!==de,(u!==T||p!==T.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,p=T.version,m=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ie(new os(2,2),new Pi({name:"BackgroundMaterial",uniforms:Cr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=oe.getTransfer(T.colorSpace)!==de,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||p!==T.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,p=T.version,m=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,v){y.getRGB(ya,vd(n)),i.buffers.color.setClear(ya.r,ya.g,ya.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:_,addToRenderList:d,dispose:x}}function ov(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,o=!1;function a(S,U,k,G,K){let W=!1;const Y=u(G,k,U);r!==Y&&(r=Y,c(r.object)),W=m(S,G,k,K),W&&g(S,G,k,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(S,U,k,G),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,U,k){const G=k.wireframe===!0;let K=i[S.id];K===void 0&&(K={},i[S.id]=K);let W=K[U.id];W===void 0&&(W={},K[U.id]=W);let Y=W[G];return Y===void 0&&(Y=p(l()),W[G]=Y),Y}function p(S){const U=[],k=[],G=[];for(let K=0;K<e;K++)U[K]=0,k[K]=0,G[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:G,object:S,attributes:{},index:null}}function m(S,U,k,G){const K=r.attributes,W=U.attributes;let Y=0;const ot=k.getAttributes();for(const et in ot)if(ot[et].location>=0){const ft=K[et];let vt=W[et];if(vt===void 0&&(et==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),et==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),ft===void 0||ft.attribute!==vt||vt&&ft.data!==vt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==G}function g(S,U,k,G){const K={},W=U.attributes;let Y=0;const ot=k.getAttributes();for(const et in ot)if(ot[et].location>=0){let ft=W[et];ft===void 0&&(et==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),et==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor));const vt={};vt.attribute=ft,ft&&ft.data&&(vt.data=ft.data),K[et]=vt,Y++}r.attributes=K,r.attributesNum=Y,r.index=G}function _(){const S=r.newAttributes;for(let U=0,k=S.length;U<k;U++)S[U]=0}function d(S){f(S,0)}function f(S,U){const k=r.newAttributes,G=r.enabledAttributes,K=r.attributeDivisors;k[S]=1,G[S]===0&&(n.enableVertexAttribArray(S),G[S]=1),K[S]!==U&&(n.vertexAttribDivisor(S,U),K[S]=U)}function x(){const S=r.newAttributes,U=r.enabledAttributes;for(let k=0,G=U.length;k<G;k++)U[k]!==S[k]&&(n.disableVertexAttribArray(k),U[k]=0)}function y(S,U,k,G,K,W,Y){Y===!0?n.vertexAttribIPointer(S,U,k,K,W):n.vertexAttribPointer(S,U,k,G,K,W)}function v(S,U,k,G){_();const K=G.attributes,W=k.getAttributes(),Y=U.defaultAttributeValues;for(const ot in W){const et=W[ot];if(et.location>=0){let at=K[ot];if(at===void 0&&(ot==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),ot==="instanceColor"&&S.instanceColor&&(at=S.instanceColor)),at!==void 0){const ft=at.normalized,vt=at.itemSize,Et=t.get(at);if(Et===void 0)continue;const Pt=Et.buffer,xt=Et.type,q=Et.bytesPerElement,O=xt===n.INT||xt===n.UNSIGNED_INT||at.gpuType===Ch;if(at.isInterleavedBufferAttribute){const B=at.data,lt=B.stride,H=at.offset;if(B.isInstancedInterleavedBuffer){for(let Z=0;Z<et.locationSize;Z++)f(et.location+Z,B.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Z=0;Z<et.locationSize;Z++)d(et.location+Z);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let Z=0;Z<et.locationSize;Z++)y(et.location+Z,vt/et.locationSize,xt,ft,lt*q,(H+vt/et.locationSize*Z)*q,O)}else{if(at.isInstancedBufferAttribute){for(let B=0;B<et.locationSize;B++)f(et.location+B,at.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let B=0;B<et.locationSize;B++)d(et.location+B);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let B=0;B<et.locationSize;B++)y(et.location+B,vt/et.locationSize,xt,ft,vt*q,vt/et.locationSize*B*q,O)}}else if(Y!==void 0){const ft=Y[ot];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(et.location,ft);break;case 3:n.vertexAttrib3fv(et.location,ft);break;case 4:n.vertexAttrib4fv(et.location,ft);break;default:n.vertexAttrib1fv(et.location,ft)}}}}x()}function T(){D();for(const S in i){const U=i[S];for(const k in U){const G=U[k];for(const K in G)h(G[K].object),delete G[K];delete U[k]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;const U=i[S.id];for(const k in U){const G=U[k];for(const K in G)h(G[K].object),delete G[K];delete U[k]}delete i[S.id]}function A(S){for(const U in i){const k=i[U];if(k[S.id]===void 0)continue;const G=k[S.id];for(const K in G)h(G[K].object),delete G[K];delete k[S.id]}}function D(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:d,disableUnusedAttributes:x}}function av(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,i,1)}function l(c,h,u,p){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*p[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==jn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const D=A===Bo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==oi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ci&&!D)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:T,maxSamples:C}}function cv(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Si,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const m=u.length!==0||p||i!==0||s;return s=p,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,m){const g=u.clippingPlanes,_=u.clipIntersection,d=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{const x=r?0:i,y=x*4;let v=f.clippingState||null;l.value=v,v=h(g,p,y,m);for(let T=0;T!==y;++T)v[T]=e[T];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,m,g){const _=u!==null?u.length:0;let d=null;if(_!==0){if(d=l.value,g!==!0||d===null){const f=m+_*4,x=p.matrixWorldInverse;a.getNormalMatrix(x),(d===null||d.length<f)&&(d=new Float32Array(f));for(let y=0,v=m;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(d,v),d[v+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function hv(n){let t=new WeakMap;function e(o,a){return a===Tc?o.mapping=wr:a===Ac&&(o.mapping=Er),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Tc||a===Ac)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new T1(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const pr=4,nf=[.125,.215,.35,.446,.526,.582],xs=20,Zl=new ll,sf=new te;let Kl=null,Jl=0,Ql=0,tc=!1;const _s=(1+Math.sqrt(5))/2,ir=1/_s,rf=[new $(-_s,ir,0),new $(_s,ir,0),new $(-ir,0,_s),new $(ir,0,_s),new $(0,_s,-ir),new $(0,_s,ir),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],uv=new $;class of{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=uv}=r;Kl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kl,Jl,Ql),this._renderer.xr.enabled=tc,t.scissorTest=!1,ba(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wr||t.mapping===Er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:Bo,format:jn,colorSpace:Ar,depthBuffer:!1},s=af(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fv(r)),this._blurMaterial=dv(r,t,e)}return s}_compileMaterial(t){const e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Zl)}_sceneToCubeUV(t,e,i,s,r){const l=new pn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,m=u.toneMapping;u.getClearColor(sf),u.toneMapping=Yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new wn({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),d=new Ie(new Ns,_);let f=!1;const x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,f=!0):(_.color.copy(sf),f=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));const T=this._cubeSize;ba(s,v*T,y>2?T:0,T,T),u.setRenderTarget(s),f&&u.render(d,l),u.render(t,l)}d.geometry.dispose(),d.material.dispose(),u.toneMapping=m,u.autoClear=p,t.background=x}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===wr||t.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ba(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Zl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rf[(s-r-1)%rf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ie(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*xs-1),_=r/g,d=isFinite(r)?1+Math.floor(h*_):xs;d>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${xs}`);const f=[];let x=0;for(let A=0;A<xs;++A){const D=A/_,b=Math.exp(-D*D/2);f.push(b),A===0?x+=b:A<d&&(x+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/x;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-i;const v=this._sizeLods[s],T=3*v*(s>y-pr?s-y+pr:0),C=4*(this._cubeSize-v);ba(e,T,C,3*v,2*v),l.setRenderTarget(e),l.render(u,Zl)}}function fv(n){const t=[],e=[],i=[];let s=n;const r=n-pr+1+nf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-pr?l=nf[o-n+pr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,_=3,d=2,f=1,x=new Float32Array(_*g*m),y=new Float32Array(d*g*m),v=new Float32Array(f*g*m);for(let C=0;C<m;C++){const A=C%3*2/3-1,D=C>2?0:-1,b=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];x.set(b,_*g*C),y.set(p,d*g*C);const S=[C,C,C,C,C,C];v.set(S,f*g*C)}const T=new Fe;T.setAttribute("position",new On(x,_)),T.setAttribute("uv",new On(y,d)),T.setAttribute("faceIndex",new On(v,f)),t.push(T),s>pr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function af(n,t,e){const i=new Cs(n,t,e);return i.texture.mapping=nl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ba(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function dv(n,t,e){const i=new Float32Array(xs),s=new $(0,1,0);return new Pi({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function lf(){return new Pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function cf(){return new Pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function qh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function pv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Tc||l===Ac,h=l===wr||l===Er;if(c||h){let u=t.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new of(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new of(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function mv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Po("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function gv(n,t,e,i){const s={},r=new WeakMap;function o(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];const m=r.get(p);m&&(t.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(u){const p=u.attributes;for(const m in p)t.update(p[m],n.ARRAY_BUFFER)}function c(u){const p=[],m=u.index,g=u.attributes.position;let _=0;if(m!==null){const x=m.array;_=m.version;for(let y=0,v=x.length;y<v;y+=3){const T=x[y+0],C=x[y+1],A=x[y+2];p.push(T,C,C,A,A,T)}}else if(g!==void 0){const x=g.array;_=g.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const T=y+0,C=y+1,A=y+2;p.push(T,C,C,A,A,T)}}else return;const d=new(dd(p)?_d:gd)(p,1);d.version=_;const f=r.get(u);f&&t.remove(f),r.set(u,d)}function h(u){const p=r.get(u);if(p){const m=u.index;m!==null&&p.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function _v(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){n.drawElements(i,m,r,p*o),e.update(m,i,1)}function c(p,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,p*o,g),e.update(m,i,g))}function h(p,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,g);let d=0;for(let f=0;f<g;f++)d+=m[f];e.update(d,i,1)}function u(p,m,g,_){if(g===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<p.length;f++)c(p[f]/o,m[f],_[f]);else{d.multiDrawElementsInstancedWEBGL(i,m,0,r,p,0,_,0,g);let f=0;for(let x=0;x<g;x++)f+=m[x]*_[x];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function xv(n,t,e){const i=new WeakMap,s=new ge;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let p=i.get(a);if(p===void 0||p.count!==u){let S=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var m=S;p!==void 0&&p.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),d===!0&&(v=3);let T=a.attributes.position.count*v,C=1;T>t.maxTextureSize&&(C=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*C*4*u),D=new pd(A,T,C,u);D.type=Ci,D.needsUpdate=!0;const b=v*4;for(let U=0;U<u;U++){const k=f[U],G=x[U],K=y[U],W=T*C*4*U;for(let Y=0;Y<k.count;Y++){const ot=Y*b;g===!0&&(s.fromBufferAttribute(k,Y),A[W+ot+0]=s.x,A[W+ot+1]=s.y,A[W+ot+2]=s.z,A[W+ot+3]=0),_===!0&&(s.fromBufferAttribute(G,Y),A[W+ot+4]=s.x,A[W+ot+5]=s.y,A[W+ot+6]=s.z,A[W+ot+7]=0),d===!0&&(s.fromBufferAttribute(K,Y),A[W+ot+8]=s.x,A[W+ot+9]=s.y,A[W+ot+10]=s.z,A[W+ot+11]=K.itemSize===4?s.w:1)}}p={count:u,texture:D,size:new bt(T,C)},i.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let d=0;d<c.length;d++)g+=c[d];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Mv(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Hd=new en,hf=new wd(1,1),Bd=new pd,Vd=new c1,Gd=new Md,uf=[],ff=[],df=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function zr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function cl(n,t){let e=ff[t];e===void 0&&(e=new Int32Array(t),ff[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function yv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function bv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function Sv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function wv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function Ev(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;mf.set(i),n.uniformMatrix2fv(this.addr,!1,mf),We(e,i)}}function Tv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;pf.set(i),n.uniformMatrix3fv(this.addr,!1,pf),We(e,i)}}function Av(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,i))return;df.set(i),n.uniformMatrix4fv(this.addr,!1,df),We(e,i)}}function Cv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Rv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function Lv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function Pv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function Dv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Iv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function Uv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function Nv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function Ov(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hf.compareFunction=fd,r=hf):r=Hd,e.setTexture2D(t||r,s)}function Fv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vd,s)}function kv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Gd,s)}function zv(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bd,s)}function Hv(n){switch(n){case 5126:return yv;case 35664:return bv;case 35665:return Sv;case 35666:return wv;case 35674:return Ev;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Cv;case 35667:case 35671:return Rv;case 35668:case 35672:return Lv;case 35669:case 35673:return Pv;case 5125:return Dv;case 36294:return Iv;case 36295:return Uv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return zv}}function Bv(n,t){n.uniform1fv(this.addr,t)}function Vv(n,t){const e=zr(t,this.size,2);n.uniform2fv(this.addr,e)}function Gv(n,t){const e=zr(t,this.size,3);n.uniform3fv(this.addr,e)}function Wv(n,t){const e=zr(t,this.size,4);n.uniform4fv(this.addr,e)}function $v(n,t){const e=zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Xv(n,t){const e=zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function qv(n,t){const e=zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function jv(n,t){n.uniform1iv(this.addr,t)}function Yv(n,t){n.uniform2iv(this.addr,t)}function Zv(n,t){n.uniform3iv(this.addr,t)}function Kv(n,t){n.uniform4iv(this.addr,t)}function Jv(n,t){n.uniform1uiv(this.addr,t)}function Qv(n,t){n.uniform2uiv(this.addr,t)}function tx(n,t){n.uniform3uiv(this.addr,t)}function ex(n,t){n.uniform4uiv(this.addr,t)}function nx(n,t,e){const i=this.cache,s=t.length,r=cl(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hd,r[o])}function ix(n,t,e){const i=this.cache,s=t.length,r=cl(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vd,r[o])}function sx(n,t,e){const i=this.cache,s=t.length,r=cl(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gd,r[o])}function rx(n,t,e){const i=this.cache,s=t.length,r=cl(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bd,r[o])}function ox(n){switch(n){case 5126:return Bv;case 35664:return Vv;case 35665:return Gv;case 35666:return Wv;case 35674:return $v;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return jv;case 35667:case 35671:return Yv;case 35668:case 35672:return Zv;case 35669:case 35673:return Kv;case 5125:return Jv;case 36294:return Qv;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}class ax{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hv(e.type)}}class lx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ox(e.type)}}class cx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const ec=/(\w+)(\])?(\[|\.)?/g;function gf(n,t){n.seq.push(t),n.map[t.id]=t}function hx(n,t,e){const i=n.name,s=i.length;for(ec.lastIndex=0;;){const r=ec.exec(i),o=ec.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gf(e,c===void 0?new ax(a,n,t):new lx(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new cx(a),gf(e,u)),e=u}}}class Fa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);hx(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function _f(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const ux=37297;let fx=0;function dx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const vf=new Qt;function px(n){oe._getMatrix(vf,oe.workingColorSpace,n);const t=`mat3( ${vf.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Ga:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function xf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+dx(n.getShaderSource(t),a)}else return r}function mx(n,t){const e=px(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gx(n,t){let e;switch(t){case bm:e="Linear";break;case Sm:e="Reinhard";break;case wm:e="Cineon";break;case Em:e="ACESFilmic";break;case Am:e="AgX";break;case Cm:e="Neutral";break;case Tm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Sa=new $;function _x(){oe.getLuminanceCoefficients(Sa);const n=Sa.x.toFixed(4),t=Sa.y.toFixed(4),e=Sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function xx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Mx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function fo(n){return n!==""}function Mf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(n){return n.replace(yx,Sx)}const bx=new Map;function Sx(n,t){let e=ee[t];if(e===void 0){const i=bx.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ch(e)}const wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace(wx,Ex)}function Ex(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===el?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ax(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case wr:case Er:t="ENVMAP_TYPE_CUBE";break;case nl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Er&&(t="ENVMAP_MODE_REFRACTION"),t}function Rx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ah:t="ENVMAP_BLENDING_MULTIPLY";break;case Mm:t="ENVMAP_BLENDING_MIX";break;case ym:t="ENVMAP_BLENDING_ADD";break}return t}function Lx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Px(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Tx(e),c=Ax(e),h=Cx(e),u=Rx(e),p=Lx(e),m=vx(e),g=xx(r),_=s.createProgram();let d,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fo).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fo).join(`
`),f.length>0&&(f+=`
`)):(d=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),f=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?ee.tonemapping_pars_fragment:"",e.toneMapping!==Yi?gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,mx("linearToOutputTexel",e.outputColorSpace),_x(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fo).join(`
`)),o=ch(o),o=Mf(o,e),o=yf(o,e),a=ch(a),a=Mf(a,e),a=yf(a,e),o=bf(o),a=bf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",e.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=x+d+o,v=x+f+a,T=_f(s,s.VERTEX_SHADER,y),C=_f(s,s.FRAGMENT_SHADER,v);s.attachShader(_,T),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(U){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(T)||"",K=s.getShaderInfoLog(C)||"",W=k.trim(),Y=G.trim(),ot=K.trim();let et=!0,at=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(et=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,C);else{const ft=xf(s,T,"vertex"),vt=xf(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+W+`
`+ft+`
`+vt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(Y===""||ot==="")&&(at=!1);at&&(U.diagnostics={runnable:et,programLog:W,vertexShader:{log:Y,prefix:d},fragmentShader:{log:ot,prefix:f}})}s.deleteShader(T),s.deleteShader(C),D=new Fa(s,_),b=Mx(s,_)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,ux)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=C,this}let Dx=0;class Ix{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Ux(t),e.set(t,i)),i}}class Ux{constructor(t){this.id=Dx++,this.code=t,this.usedTimes=0}}function Nx(n,t,e,i,s,r,o){const a=new Fh,l=new Ix,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function d(b,S,U,k,G){const K=k.fog,W=G.geometry,Y=b.isMeshStandardMaterial?k.environment:null,ot=(b.isMeshStandardMaterial?e:t).get(b.envMap||Y),et=ot&&ot.mapping===nl?ot.image.height:null,at=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const ft=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,vt=ft!==void 0?ft.length:0;let Et=0;W.morphAttributes.position!==void 0&&(Et=1),W.morphAttributes.normal!==void 0&&(Et=2),W.morphAttributes.color!==void 0&&(Et=3);let Pt,xt,q,O;if(at){const le=ei[at];Pt=le.vertexShader,xt=le.fragmentShader}else Pt=b.vertexShader,xt=b.fragmentShader,l.update(b),q=l.getVertexShaderID(b),O=l.getFragmentShaderID(b);const B=n.getRenderTarget(),lt=n.state.buffers.depth.getReversed(),H=G.isInstancedMesh===!0,Z=G.isBatchedMesh===!0,P=!!b.map,w=!!b.matcap,M=!!ot,R=!!b.aoMap,F=!!b.lightMap,L=!!b.bumpMap,z=!!b.normalMap,V=!!b.displacementMap,j=!!b.emissiveMap,Q=!!b.metalnessMap,ct=!!b.roughnessMap,dt=b.anisotropy>0,I=b.clearcoat>0,E=b.dispersion>0,J=b.iridescence>0,nt=b.sheen>0,ht=b.transmission>0,X=dt&&!!b.anisotropyMap,st=I&&!!b.clearcoatMap,ut=I&&!!b.clearcoatNormalMap,Mt=I&&!!b.clearcoatRoughnessMap,St=J&&!!b.iridescenceMap,gt=J&&!!b.iridescenceThicknessMap,Rt=nt&&!!b.sheenColorMap,Wt=nt&&!!b.sheenRoughnessMap,Ht=!!b.specularMap,Dt=!!b.specularColorMap,Xt=!!b.specularIntensityMap,tt=ht&&!!b.transmissionMap,Tt=ht&&!!b.thicknessMap,Ct=!!b.gradientMap,Nt=!!b.alphaMap,yt=b.alphaTest>0,_t=!!b.alphaHash,zt=!!b.extensions;let Zt=Yi;b.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Zt=n.toneMapping);const xe={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:Pt,fragmentShader:xt,defines:b.defines,customVertexShaderID:q,customFragmentShaderID:O,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Z,batchingColor:Z&&G._colorsTexture!==null,instancing:H,instancingColor:H&&G.instanceColor!==null,instancingMorph:H&&G.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:B===null?n.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ar,alphaToCoverage:!!b.alphaToCoverage,map:P,matcap:w,envMap:M,envMapMode:M&&ot.mapping,envMapCubeUVHeight:et,aoMap:R,lightMap:F,bumpMap:L,normalMap:z,displacementMap:p&&V,emissiveMap:j,normalMapObjectSpace:z&&b.normalMapType===Dm,normalMapTangentSpace:z&&b.normalMapType===Uh,metalnessMap:Q,roughnessMap:ct,anisotropy:dt,anisotropyMap:X,clearcoat:I,clearcoatMap:st,clearcoatNormalMap:ut,clearcoatRoughnessMap:Mt,dispersion:E,iridescence:J,iridescenceMap:St,iridescenceThicknessMap:gt,sheen:nt,sheenColorMap:Rt,sheenRoughnessMap:Wt,specularMap:Ht,specularColorMap:Dt,specularIntensityMap:Xt,transmission:ht,transmissionMap:tt,thicknessMap:Tt,gradientMap:Ct,opaque:b.transparent===!1&&b.blending===xr&&b.alphaToCoverage===!1,alphaMap:Nt,alphaTest:yt,alphaHash:_t,combine:b.combine,mapUv:P&&_(b.map.channel),aoMapUv:R&&_(b.aoMap.channel),lightMapUv:F&&_(b.lightMap.channel),bumpMapUv:L&&_(b.bumpMap.channel),normalMapUv:z&&_(b.normalMap.channel),displacementMapUv:V&&_(b.displacementMap.channel),emissiveMapUv:j&&_(b.emissiveMap.channel),metalnessMapUv:Q&&_(b.metalnessMap.channel),roughnessMapUv:ct&&_(b.roughnessMap.channel),anisotropyMapUv:X&&_(b.anisotropyMap.channel),clearcoatMapUv:st&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ut&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&_(b.sheenRoughnessMap.channel),specularMapUv:Ht&&_(b.specularMap.channel),specularColorMapUv:Dt&&_(b.specularColorMap.channel),specularIntensityMapUv:Xt&&_(b.specularIntensityMap.channel),transmissionMapUv:tt&&_(b.transmissionMap.channel),thicknessMapUv:Tt&&_(b.thicknessMap.channel),alphaMapUv:Nt&&_(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(z||dt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!W.attributes.uv&&(P||Nt),fog:!!K,useFog:b.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:G.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Zt,decodeVideoTexture:P&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===de,decodeVideoTextureEmissive:j&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===de,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yn,flipSided:b.side===mn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:zt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&b.extensions.multiDraw===!0||Z)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}function f(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const U in b.defines)S.push(U),S.push(b.defines[U]);return b.isRawShaderMaterial===!1&&(x(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const S=g[b.type];let U;if(S){const k=ei[S];U=b1.clone(k.uniforms)}else U=b.uniforms;return U}function T(b,S){let U;for(let k=0,G=h.length;k<G;k++){const K=h[k];if(K.cacheKey===S){U=K,++U.usedTimes;break}}return U===void 0&&(U=new Px(n,S,b,r),h.push(U)),U}function C(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function D(){l.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:v,acquireProgram:T,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:D}}function Ox(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Fx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function wf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ef(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,p,m,g,_,d){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:d},n[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=d),t++,f}function a(u,p,m,g,_,d){const f=o(u,p,m,g,_,d);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(u,p,m,g,_,d){const f=o(u,p,m,g,_,d);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,p){e.length>1&&e.sort(u||Fx),i.length>1&&i.sort(p||wf),s.length>1&&s.sort(p||wf)}function h(){for(let u=t,p=n.length;u<p;u++){const m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function kx(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Ef,n.set(i,[o])):s>=r.length?(o=new Ef,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function zx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new $,color:new te};break;case"SpotLight":e={position:new $,direction:new $,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function Hx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Bx=0;function Vx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Gx(n){const t=new zx,e=Hx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);const s=new $,r=new Me,o=new Me;function a(c){let h=0,u=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,_=0,d=0,f=0,x=0,y=0,v=0,T=0,C=0,A=0;c.sort(Vx);for(let b=0,S=c.length;b<S;b++){const U=c[b],k=U.color,G=U.intensity,K=U.distance,W=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=k.r*G,u+=k.g*G,p+=k.b*G;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(U.sh.coefficients[Y],G);A++}else if(U.isDirectionalLight){const Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const ot=U.shadow,et=e.get(U);et.shadowIntensity=ot.intensity,et.shadowBias=ot.bias,et.shadowNormalBias=ot.normalBias,et.shadowRadius=ot.radius,et.shadowMapSize=ot.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=U.shadow.matrix,x++}i.directional[m]=Y,m++}else if(U.isSpotLight){const Y=t.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(k).multiplyScalar(G),Y.distance=K,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,i.spot[_]=Y;const ot=U.shadow;if(U.map&&(i.spotLightMap[T]=U.map,T++,ot.updateMatrices(U),U.castShadow&&C++),i.spotLightMatrix[_]=ot.matrix,U.castShadow){const et=e.get(U);et.shadowIntensity=ot.intensity,et.shadowBias=ot.bias,et.shadowNormalBias=ot.normalBias,et.shadowRadius=ot.radius,et.shadowMapSize=ot.mapSize,i.spotShadow[_]=et,i.spotShadowMap[_]=W,v++}_++}else if(U.isRectAreaLight){const Y=t.get(U);Y.color.copy(k).multiplyScalar(G),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),i.rectArea[d]=Y,d++}else if(U.isPointLight){const Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){const ot=U.shadow,et=e.get(U);et.shadowIntensity=ot.intensity,et.shadowBias=ot.bias,et.shadowNormalBias=ot.normalBias,et.shadowRadius=ot.radius,et.shadowMapSize=ot.mapSize,et.shadowCameraNear=ot.camera.near,et.shadowCameraFar=ot.camera.far,i.pointShadow[g]=et,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=U.shadow.matrix,y++}i.point[g]=Y,g++}else if(U.isHemisphereLight){const Y=t.get(U);Y.skyColor.copy(U.color).multiplyScalar(G),Y.groundColor.copy(U.groundColor).multiplyScalar(G),i.hemi[f]=Y,f++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;const D=i.hash;(D.directionalLength!==m||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==d||D.hemiLength!==f||D.numDirectionalShadows!==x||D.numPointShadows!==y||D.numSpotShadows!==v||D.numSpotMaps!==T||D.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=d,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+T-C,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,D.directionalLength=m,D.pointLength=g,D.spotLength=_,D.rectAreaLength=d,D.hemiLength=f,D.numDirectionalShadows=x,D.numPointShadows=y,D.numSpotShadows=v,D.numSpotMaps=T,D.numLightProbes=A,i.version=Bx++)}function l(c,h){let u=0,p=0,m=0,g=0,_=0;const d=h.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){const y=c[f];if(y.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),u++}else if(y.isSpotLight){const v=i.spot[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(d),m++}else if(y.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),o.identity(),r.copy(y.matrixWorld),r.premultiply(d),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=i.point[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(d),_++}}}return{setup:a,setupView:l,state:i}}function Tf(n){const t=new Gx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Wx(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Tf(n),t.set(s,[a])):r>=o.length?(a=new Tf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const $x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function qx(n,t,e){let i=new kh;const s=new bt,r=new bt,o=new ge,a=new dg({depthPacking:Pm}),l=new pg,c={},h=e.maxTextureSize,u={[Ji]:mn,[mn]:Ji,[yn]:yn},p=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:$x,fragmentShader:Xx}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ie(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let f=this.type;this.render=function(C,A,D){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||C.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ji),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=f!==yi&&this.type===yi,K=f===yi&&this.type!==yi;for(let W=0,Y=C.length;W<Y;W++){const ot=C[W],et=ot.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);const at=et.getFrameExtents();if(s.multiply(at),r.copy(et.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,et.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,et.mapSize.y=r.y)),et.map===null||G===!0||K===!0){const vt=this.type!==yi?{minFilter:Yn,magFilter:Yn}:{};et.map!==null&&et.map.dispose(),et.map=new Cs(s.x,s.y,vt),et.map.texture.name=ot.name+".shadowMap",et.camera.updateProjectionMatrix()}n.setRenderTarget(et.map),n.clear();const ft=et.getViewportCount();for(let vt=0;vt<ft;vt++){const Et=et.getViewport(vt);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),k.viewport(o),et.updateMatrices(ot,vt),i=et.getFrustum(),v(A,D,et.camera,ot,this.type)}et.isPointLightShadow!==!0&&this.type===yi&&x(et,D),et.needsUpdate=!1}f=this.type,d.needsUpdate=!1,n.setRenderTarget(b,S,U)};function x(C,A){const D=t.update(_);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Cs(s.x,s.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(A,null,D,p,_,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(A,null,D,m,_,null)}function y(C,A,D,b){let S=null;const U=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)S=U;else if(S=D.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const k=S.uuid,G=A.uuid;let K=c[k];K===void 0&&(K={},c[k]=K);let W=K[G];W===void 0&&(W=S.clone(),K[G]=W,A.addEventListener("dispose",T)),S=W}if(S.visible=A.visible,S.wireframe=A.wireframe,b===yi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const k=n.properties.get(S);k.light=D}return S}function v(C,A,D,b,S){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===yi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);const G=t.update(C),K=C.material;if(Array.isArray(K)){const W=G.groups;for(let Y=0,ot=W.length;Y<ot;Y++){const et=W[Y],at=K[et.materialIndex];if(at&&at.visible){const ft=y(C,at,b,S);C.onBeforeShadow(n,C,A,D,G,ft,et),n.renderBufferDirect(D,null,G,ft,C,et),C.onAfterShadow(n,C,A,D,G,ft,et)}}}else if(K.visible){const W=y(C,K,b,S);C.onBeforeShadow(n,C,A,D,G,W,null),n.renderBufferDirect(D,null,G,W,C,null),C.onAfterShadow(n,C,A,D,G,W,null)}}const k=C.children;for(let G=0,K=k.length;G<K;G++)v(k[G],A,D,b,S)}function T(C){C.target.removeEventListener("dispose",T);for(const D in c){const b=c[D],S=C.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const jx={[xc]:Mc,[yc]:wc,[bc]:Ec,[Sr]:Sc,[Mc]:xc,[wc]:yc,[Ec]:bc,[Sc]:Sr};function Yx(n,t){function e(){let tt=!1;const Tt=new ge;let Ct=null;const Nt=new ge(0,0,0,0);return{setMask:function(yt){Ct!==yt&&!tt&&(n.colorMask(yt,yt,yt,yt),Ct=yt)},setLocked:function(yt){tt=yt},setClear:function(yt,_t,zt,Zt,xe){xe===!0&&(yt*=Zt,_t*=Zt,zt*=Zt),Tt.set(yt,_t,zt,Zt),Nt.equals(Tt)===!1&&(n.clearColor(yt,_t,zt,Zt),Nt.copy(Tt))},reset:function(){tt=!1,Ct=null,Nt.set(-1,0,0,0)}}}function i(){let tt=!1,Tt=!1,Ct=null,Nt=null,yt=null;return{setReversed:function(_t){if(Tt!==_t){const zt=t.get("EXT_clip_control");_t?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),Tt=_t;const Zt=yt;yt=null,this.setClear(Zt)}},getReversed:function(){return Tt},setTest:function(_t){_t?B(n.DEPTH_TEST):lt(n.DEPTH_TEST)},setMask:function(_t){Ct!==_t&&!tt&&(n.depthMask(_t),Ct=_t)},setFunc:function(_t){if(Tt&&(_t=jx[_t]),Nt!==_t){switch(_t){case xc:n.depthFunc(n.NEVER);break;case Mc:n.depthFunc(n.ALWAYS);break;case yc:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case bc:n.depthFunc(n.EQUAL);break;case Sc:n.depthFunc(n.GEQUAL);break;case wc:n.depthFunc(n.GREATER);break;case Ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=_t}},setLocked:function(_t){tt=_t},setClear:function(_t){yt!==_t&&(Tt&&(_t=1-_t),n.clearDepth(_t),yt=_t)},reset:function(){tt=!1,Ct=null,Nt=null,yt=null,Tt=!1}}}function s(){let tt=!1,Tt=null,Ct=null,Nt=null,yt=null,_t=null,zt=null,Zt=null,xe=null;return{setTest:function(le){tt||(le?B(n.STENCIL_TEST):lt(n.STENCIL_TEST))},setMask:function(le){Tt!==le&&!tt&&(n.stencilMask(le),Tt=le)},setFunc:function(le,hi,Jn){(Ct!==le||Nt!==hi||yt!==Jn)&&(n.stencilFunc(le,hi,Jn),Ct=le,Nt=hi,yt=Jn)},setOp:function(le,hi,Jn){(_t!==le||zt!==hi||Zt!==Jn)&&(n.stencilOp(le,hi,Jn),_t=le,zt=hi,Zt=Jn)},setLocked:function(le){tt=le},setClear:function(le){xe!==le&&(n.clearStencil(le),xe=le)},reset:function(){tt=!1,Tt=null,Ct=null,Nt=null,yt=null,_t=null,zt=null,Zt=null,xe=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},p=new WeakMap,m=[],g=null,_=!1,d=null,f=null,x=null,y=null,v=null,T=null,C=null,A=new te(0,0,0),D=0,b=!1,S=null,U=null,k=null,G=null,K=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ot=0;const et=n.getParameter(n.VERSION);et.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(et)[1]),Y=ot>=1):et.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),Y=ot>=2);let at=null,ft={};const vt=n.getParameter(n.SCISSOR_BOX),Et=n.getParameter(n.VIEWPORT),Pt=new ge().fromArray(vt),xt=new ge().fromArray(Et);function q(tt,Tt,Ct,Nt){const yt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(tt,_t),n.texParameteri(tt,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(tt,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<Ct;zt++)tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?n.texImage3D(Tt,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(Tt+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return _t}const O={};O[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),B(n.DEPTH_TEST),o.setFunc(Sr),L(!1),z(_u),B(n.CULL_FACE),R(ji);function B(tt){h[tt]!==!0&&(n.enable(tt),h[tt]=!0)}function lt(tt){h[tt]!==!1&&(n.disable(tt),h[tt]=!1)}function H(tt,Tt){return u[tt]!==Tt?(n.bindFramebuffer(tt,Tt),u[tt]=Tt,tt===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Tt),tt===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Z(tt,Tt){let Ct=m,Nt=!1;if(tt){Ct=p.get(Tt),Ct===void 0&&(Ct=[],p.set(Tt,Ct));const yt=tt.textures;if(Ct.length!==yt.length||Ct[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,zt=yt.length;_t<zt;_t++)Ct[_t]=n.COLOR_ATTACHMENT0+_t;Ct.length=yt.length,Nt=!0}}else Ct[0]!==n.BACK&&(Ct[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(Ct)}function P(tt){return g!==tt?(n.useProgram(tt),g=tt,!0):!1}const w={[vs]:n.FUNC_ADD,[im]:n.FUNC_SUBTRACT,[sm]:n.FUNC_REVERSE_SUBTRACT};w[rm]=n.MIN,w[om]=n.MAX;const M={[am]:n.ZERO,[lm]:n.ONE,[cm]:n.SRC_COLOR,[_c]:n.SRC_ALPHA,[mm]:n.SRC_ALPHA_SATURATE,[dm]:n.DST_COLOR,[um]:n.DST_ALPHA,[hm]:n.ONE_MINUS_SRC_COLOR,[vc]:n.ONE_MINUS_SRC_ALPHA,[pm]:n.ONE_MINUS_DST_COLOR,[fm]:n.ONE_MINUS_DST_ALPHA,[gm]:n.CONSTANT_COLOR,[_m]:n.ONE_MINUS_CONSTANT_COLOR,[vm]:n.CONSTANT_ALPHA,[xm]:n.ONE_MINUS_CONSTANT_ALPHA};function R(tt,Tt,Ct,Nt,yt,_t,zt,Zt,xe,le){if(tt===ji){_===!0&&(lt(n.BLEND),_=!1);return}if(_===!1&&(B(n.BLEND),_=!0),tt!==nm){if(tt!==d||le!==b){if((f!==vs||v!==vs)&&(n.blendEquation(n.FUNC_ADD),f=vs,v=vs),le)switch(tt){case xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wo:n.blendFunc(n.ONE,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}else switch(tt){case xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}x=null,y=null,T=null,C=null,A.set(0,0,0),D=0,d=tt,b=le}return}yt=yt||Tt,_t=_t||Ct,zt=zt||Nt,(Tt!==f||yt!==v)&&(n.blendEquationSeparate(w[Tt],w[yt]),f=Tt,v=yt),(Ct!==x||Nt!==y||_t!==T||zt!==C)&&(n.blendFuncSeparate(M[Ct],M[Nt],M[_t],M[zt]),x=Ct,y=Nt,T=_t,C=zt),(Zt.equals(A)===!1||xe!==D)&&(n.blendColor(Zt.r,Zt.g,Zt.b,xe),A.copy(Zt),D=xe),d=tt,b=!1}function F(tt,Tt){tt.side===yn?lt(n.CULL_FACE):B(n.CULL_FACE);let Ct=tt.side===mn;Tt&&(Ct=!Ct),L(Ct),tt.blending===xr&&tt.transparent===!1?R(ji):R(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),o.setFunc(tt.depthFunc),o.setTest(tt.depthTest),o.setMask(tt.depthWrite),r.setMask(tt.colorWrite);const Nt=tt.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(tt.stencilWriteMask),a.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),a.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),j(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?B(n.SAMPLE_ALPHA_TO_COVERAGE):lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function L(tt){S!==tt&&(tt?n.frontFace(n.CW):n.frontFace(n.CCW),S=tt)}function z(tt){tt!==tm?(B(n.CULL_FACE),tt!==U&&(tt===_u?n.cullFace(n.BACK):tt===em?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):lt(n.CULL_FACE),U=tt}function V(tt){tt!==k&&(Y&&n.lineWidth(tt),k=tt)}function j(tt,Tt,Ct){tt?(B(n.POLYGON_OFFSET_FILL),(G!==Tt||K!==Ct)&&(n.polygonOffset(Tt,Ct),G=Tt,K=Ct)):lt(n.POLYGON_OFFSET_FILL)}function Q(tt){tt?B(n.SCISSOR_TEST):lt(n.SCISSOR_TEST)}function ct(tt){tt===void 0&&(tt=n.TEXTURE0+W-1),at!==tt&&(n.activeTexture(tt),at=tt)}function dt(tt,Tt,Ct){Ct===void 0&&(at===null?Ct=n.TEXTURE0+W-1:Ct=at);let Nt=ft[Ct];Nt===void 0&&(Nt={type:void 0,texture:void 0},ft[Ct]=Nt),(Nt.type!==tt||Nt.texture!==Tt)&&(at!==Ct&&(n.activeTexture(Ct),at=Ct),n.bindTexture(tt,Tt||O[tt]),Nt.type=tt,Nt.texture=Tt)}function I(){const tt=ft[at];tt!==void 0&&tt.type!==void 0&&(n.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function nt(){try{n.texSubImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function ht(){try{n.texSubImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function st(){try{n.compressedTexSubImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function ut(){try{n.texStorage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Mt(){try{n.texStorage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function St(){try{n.texImage2D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function gt(){try{n.texImage3D(...arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Rt(tt){Pt.equals(tt)===!1&&(n.scissor(tt.x,tt.y,tt.z,tt.w),Pt.copy(tt))}function Wt(tt){xt.equals(tt)===!1&&(n.viewport(tt.x,tt.y,tt.z,tt.w),xt.copy(tt))}function Ht(tt,Tt){let Ct=c.get(Tt);Ct===void 0&&(Ct=new WeakMap,c.set(Tt,Ct));let Nt=Ct.get(tt);Nt===void 0&&(Nt=n.getUniformBlockIndex(Tt,tt.name),Ct.set(tt,Nt))}function Dt(tt,Tt){const Nt=c.get(Tt).get(tt);l.get(Tt)!==Nt&&(n.uniformBlockBinding(Tt,Nt,tt.__bindingPointIndex),l.set(Tt,Nt))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},at=null,ft={},u={},p=new WeakMap,m=[],g=null,_=!1,d=null,f=null,x=null,y=null,v=null,T=null,C=null,A=new te(0,0,0),D=0,b=!1,S=null,U=null,k=null,G=null,K=null,Pt.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:B,disable:lt,bindFramebuffer:H,drawBuffers:Z,useProgram:P,setBlending:R,setMaterial:F,setFlipSided:L,setCullFace:z,setLineWidth:V,setPolygonOffset:j,setScissorTest:Q,activeTexture:ct,bindTexture:dt,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:J,texImage2D:St,texImage3D:gt,updateUBOMapping:Ht,uniformBlockBinding:Dt,texStorage2D:ut,texStorage3D:Mt,texSubImage2D:nt,texSubImage3D:ht,compressedTexSubImage2D:X,compressedTexSubImage3D:st,scissor:Rt,viewport:Wt,reset:Xt}}function Zx(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap;let u;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return m?new OffscreenCanvas(I,E):Lo("canvas")}function _(I,E,J){let nt=1;const ht=dt(I);if((ht.width>J||ht.height>J)&&(nt=J/Math.max(ht.width,ht.height)),nt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const X=Math.floor(nt*ht.width),st=Math.floor(nt*ht.height);u===void 0&&(u=g(X,st));const ut=E?g(X,st):u;return ut.width=X,ut.height=st,ut.getContext("2d").drawImage(I,0,0,X,st),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+X+"x"+st+")."),ut}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),I;return I}function d(I){return I.generateMipmaps}function f(I){n.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,E,J,nt,ht=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let X=E;if(E===n.RED&&(J===n.FLOAT&&(X=n.R32F),J===n.HALF_FLOAT&&(X=n.R16F),J===n.UNSIGNED_BYTE&&(X=n.R8)),E===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.R8UI),J===n.UNSIGNED_SHORT&&(X=n.R16UI),J===n.UNSIGNED_INT&&(X=n.R32UI),J===n.BYTE&&(X=n.R8I),J===n.SHORT&&(X=n.R16I),J===n.INT&&(X=n.R32I)),E===n.RG&&(J===n.FLOAT&&(X=n.RG32F),J===n.HALF_FLOAT&&(X=n.RG16F),J===n.UNSIGNED_BYTE&&(X=n.RG8)),E===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RG8UI),J===n.UNSIGNED_SHORT&&(X=n.RG16UI),J===n.UNSIGNED_INT&&(X=n.RG32UI),J===n.BYTE&&(X=n.RG8I),J===n.SHORT&&(X=n.RG16I),J===n.INT&&(X=n.RG32I)),E===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RGB8UI),J===n.UNSIGNED_SHORT&&(X=n.RGB16UI),J===n.UNSIGNED_INT&&(X=n.RGB32UI),J===n.BYTE&&(X=n.RGB8I),J===n.SHORT&&(X=n.RGB16I),J===n.INT&&(X=n.RGB32I)),E===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),J===n.UNSIGNED_INT&&(X=n.RGBA32UI),J===n.BYTE&&(X=n.RGBA8I),J===n.SHORT&&(X=n.RGBA16I),J===n.INT&&(X=n.RGBA32I)),E===n.RGB&&(J===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),E===n.RGBA){const st=ht?Ga:oe.getTransfer(nt);J===n.FLOAT&&(X=n.RGBA32F),J===n.HALF_FLOAT&&(X=n.RGBA16F),J===n.UNSIGNED_BYTE&&(X=st===de?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(I,E){let J;return I?E===null||E===Ts||E===To?J=n.DEPTH24_STENCIL8:E===Ci?J=n.DEPTH32F_STENCIL8:E===Eo&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ts||E===To?J=n.DEPTH_COMPONENT24:E===Ci?J=n.DEPTH_COMPONENT32F:E===Eo&&(J=n.DEPTH_COMPONENT16),J}function T(I,E){return d(I)===!0||I.isFramebufferTexture&&I.minFilter!==Yn&&I.minFilter!==ii?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function C(I){const E=I.target;E.removeEventListener("dispose",C),D(E),E.isVideoTexture&&h.delete(E)}function A(I){const E=I.target;E.removeEventListener("dispose",A),S(E)}function D(I){const E=i.get(I);if(E.__webglInit===void 0)return;const J=I.source,nt=p.get(J);if(nt){const ht=nt[E.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&b(I),Object.keys(nt).length===0&&p.delete(J)}i.remove(I)}function b(I){const E=i.get(I);n.deleteTexture(E.__webglTexture);const J=I.source,nt=p.get(J);delete nt[E.__cacheKey],o.memory.textures--}function S(I){const E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let ht=0;ht<E.__webglFramebuffer[nt].length;ht++)n.deleteFramebuffer(E.__webglFramebuffer[nt][ht]);else n.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)n.deleteFramebuffer(E.__webglFramebuffer[nt]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const J=I.textures;for(let nt=0,ht=J.length;nt<ht;nt++){const X=i.get(J[nt]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(J[nt])}i.remove(I)}let U=0;function k(){U=0}function G(){const I=U;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),U+=1,I}function K(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function W(I,E){const J=i.get(I);if(I.isVideoTexture&&Q(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){const nt=I.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(J,I,E);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+E)}function Y(I,E){const J=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){O(J,I,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+E)}function ot(I,E){const J=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){O(J,I,E);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+E)}function et(I,E){const J=i.get(I);if(I.version>0&&J.__version!==I.version){B(J,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+E)}const at={[Tr]:n.REPEAT,[Ms]:n.CLAMP_TO_EDGE,[Cc]:n.MIRRORED_REPEAT},ft={[Yn]:n.NEAREST,[Rm]:n.NEAREST_MIPMAP_NEAREST,[Yo]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[Ml]:n.LINEAR_MIPMAP_NEAREST,[ys]:n.LINEAR_MIPMAP_LINEAR},vt={[Im]:n.NEVER,[zm]:n.ALWAYS,[Um]:n.LESS,[fd]:n.LEQUAL,[Nm]:n.EQUAL,[km]:n.GEQUAL,[Om]:n.GREATER,[Fm]:n.NOTEQUAL};function Et(I,E){if(E.type===Ci&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ii||E.magFilter===Ml||E.magFilter===Yo||E.magFilter===ys||E.minFilter===ii||E.minFilter===Ml||E.minFilter===Yo||E.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,at[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,at[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,at[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ft[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ft[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Yn||E.minFilter!==Yo&&E.minFilter!==ys||E.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Pt(I,E){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",C));const nt=E.source;let ht=p.get(nt);ht===void 0&&(ht={},p.set(nt,ht));const X=K(E);if(X!==I.__cacheKey){ht[X]===void 0&&(ht[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ht[X].usedTimes++;const st=ht[I.__cacheKey];st!==void 0&&(ht[I.__cacheKey].usedTimes--,st.usedTimes===0&&b(E)),I.__cacheKey=X,I.__webglTexture=ht[X].texture}return J}function xt(I,E,J){return Math.floor(Math.floor(I/J)/E)}function q(I,E,J,nt){const X=I.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,J,nt,E.data);else{X.sort((gt,Rt)=>gt.start-Rt.start);let st=0;for(let gt=1;gt<X.length;gt++){const Rt=X[st],Wt=X[gt],Ht=Rt.start+Rt.count,Dt=xt(Wt.start,E.width,4),Xt=xt(Rt.start,E.width,4);Wt.start<=Ht+1&&Dt===Xt&&xt(Wt.start+Wt.count-1,E.width,4)===Dt?Rt.count=Math.max(Rt.count,Wt.start+Wt.count-Rt.start):(++st,X[st]=Wt)}X.length=st+1;const ut=n.getParameter(n.UNPACK_ROW_LENGTH),Mt=n.getParameter(n.UNPACK_SKIP_PIXELS),St=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let gt=0,Rt=X.length;gt<Rt;gt++){const Wt=X[gt],Ht=Math.floor(Wt.start/4),Dt=Math.ceil(Wt.count/4),Xt=Ht%E.width,tt=Math.floor(Ht/E.width),Tt=Dt,Ct=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(n.TEXTURE_2D,0,Xt,tt,Tt,Ct,J,nt,E.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ut),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function O(I,E,J){let nt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=n.TEXTURE_3D);const ht=Pt(I,E),X=E.source;e.bindTexture(nt,I.__webglTexture,n.TEXTURE0+J);const st=i.get(X);if(X.version!==st.__version||ht===!0){e.activeTexture(n.TEXTURE0+J);const ut=oe.getPrimaries(oe.workingColorSpace),Mt=E.colorSpace===Wi?null:oe.getPrimaries(E.colorSpace),St=E.colorSpace===Wi||ut===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let gt=_(E.image,!1,s.maxTextureSize);gt=ct(E,gt);const Rt=r.convert(E.format,E.colorSpace),Wt=r.convert(E.type);let Ht=y(E.internalFormat,Rt,Wt,E.colorSpace,E.isVideoTexture);Et(nt,E);let Dt;const Xt=E.mipmaps,tt=E.isVideoTexture!==!0,Tt=st.__version===void 0||ht===!0,Ct=X.dataReady,Nt=T(E,gt);if(E.isDepthTexture)Ht=v(E.format===Co,E.type),Tt&&(tt?e.texStorage2D(n.TEXTURE_2D,1,Ht,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,Ht,gt.width,gt.height,0,Rt,Wt,null));else if(E.isDataTexture)if(Xt.length>0){tt&&Tt&&e.texStorage2D(n.TEXTURE_2D,Nt,Ht,Xt[0].width,Xt[0].height);for(let yt=0,_t=Xt.length;yt<_t;yt++)Dt=Xt[yt],tt?Ct&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Dt.width,Dt.height,Rt,Wt,Dt.data):e.texImage2D(n.TEXTURE_2D,yt,Ht,Dt.width,Dt.height,0,Rt,Wt,Dt.data);E.generateMipmaps=!1}else tt?(Tt&&e.texStorage2D(n.TEXTURE_2D,Nt,Ht,gt.width,gt.height),Ct&&q(E,gt,Rt,Wt)):e.texImage2D(n.TEXTURE_2D,0,Ht,gt.width,gt.height,0,Rt,Wt,gt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){tt&&Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,Ht,Xt[0].width,Xt[0].height,gt.depth);for(let yt=0,_t=Xt.length;yt<_t;yt++)if(Dt=Xt[yt],E.format!==jn)if(Rt!==null)if(tt){if(Ct)if(E.layerUpdates.size>0){const zt=ef(Dt.width,Dt.height,E.format,E.type);for(const Zt of E.layerUpdates){const xe=Dt.data.subarray(Zt*zt/Dt.data.BYTES_PER_ELEMENT,(Zt+1)*zt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,Zt,Dt.width,Dt.height,1,Rt,xe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Dt.width,Dt.height,gt.depth,Rt,Dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,Ht,Dt.width,Dt.height,gt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?Ct&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Dt.width,Dt.height,gt.depth,Rt,Wt,Dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,Ht,Dt.width,Dt.height,gt.depth,0,Rt,Wt,Dt.data)}else{tt&&Tt&&e.texStorage2D(n.TEXTURE_2D,Nt,Ht,Xt[0].width,Xt[0].height);for(let yt=0,_t=Xt.length;yt<_t;yt++)Dt=Xt[yt],E.format!==jn?Rt!==null?tt?Ct&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,Dt.width,Dt.height,Rt,Dt.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,Ht,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?Ct&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Dt.width,Dt.height,Rt,Wt,Dt.data):e.texImage2D(n.TEXTURE_2D,yt,Ht,Dt.width,Dt.height,0,Rt,Wt,Dt.data)}else if(E.isDataArrayTexture)if(tt){if(Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,Ht,gt.width,gt.height,gt.depth),Ct)if(E.layerUpdates.size>0){const yt=ef(gt.width,gt.height,E.format,E.type);for(const _t of E.layerUpdates){const zt=gt.data.subarray(_t*yt/gt.data.BYTES_PER_ELEMENT,(_t+1)*yt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_t,gt.width,gt.height,1,Rt,Wt,zt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Rt,Wt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,gt.width,gt.height,gt.depth,0,Rt,Wt,gt.data);else if(E.isData3DTexture)tt?(Tt&&e.texStorage3D(n.TEXTURE_3D,Nt,Ht,gt.width,gt.height,gt.depth),Ct&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Rt,Wt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,gt.width,gt.height,gt.depth,0,Rt,Wt,gt.data);else if(E.isFramebufferTexture){if(Tt)if(tt)e.texStorage2D(n.TEXTURE_2D,Nt,Ht,gt.width,gt.height);else{let yt=gt.width,_t=gt.height;for(let zt=0;zt<Nt;zt++)e.texImage2D(n.TEXTURE_2D,zt,Ht,yt,_t,0,Rt,Wt,null),yt>>=1,_t>>=1}}else if(Xt.length>0){if(tt&&Tt){const yt=dt(Xt[0]);e.texStorage2D(n.TEXTURE_2D,Nt,Ht,yt.width,yt.height)}for(let yt=0,_t=Xt.length;yt<_t;yt++)Dt=Xt[yt],tt?Ct&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Rt,Wt,Dt):e.texImage2D(n.TEXTURE_2D,yt,Ht,Rt,Wt,Dt);E.generateMipmaps=!1}else if(tt){if(Tt){const yt=dt(gt);e.texStorage2D(n.TEXTURE_2D,Nt,Ht,yt.width,yt.height)}Ct&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,Wt,gt)}else e.texImage2D(n.TEXTURE_2D,0,Ht,Rt,Wt,gt);d(E)&&f(nt),st.__version=X.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function B(I,E,J){if(E.image.length!==6)return;const nt=Pt(I,E),ht=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+J);const X=i.get(ht);if(ht.version!==X.__version||nt===!0){e.activeTexture(n.TEXTURE0+J);const st=oe.getPrimaries(oe.workingColorSpace),ut=E.colorSpace===Wi?null:oe.getPrimaries(E.colorSpace),Mt=E.colorSpace===Wi||st===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const St=E.isCompressedTexture||E.image[0].isCompressedTexture,gt=E.image[0]&&E.image[0].isDataTexture,Rt=[];for(let _t=0;_t<6;_t++)!St&&!gt?Rt[_t]=_(E.image[_t],!0,s.maxCubemapSize):Rt[_t]=gt?E.image[_t].image:E.image[_t],Rt[_t]=ct(E,Rt[_t]);const Wt=Rt[0],Ht=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type),Xt=y(E.internalFormat,Ht,Dt,E.colorSpace),tt=E.isVideoTexture!==!0,Tt=X.__version===void 0||nt===!0,Ct=ht.dataReady;let Nt=T(E,Wt);Et(n.TEXTURE_CUBE_MAP,E);let yt;if(St){tt&&Tt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Xt,Wt.width,Wt.height);for(let _t=0;_t<6;_t++){yt=Rt[_t].mipmaps;for(let zt=0;zt<yt.length;zt++){const Zt=yt[zt];E.format!==jn?Ht!==null?tt?Ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,Zt.width,Zt.height,Ht,Zt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,Xt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,0,0,Zt.width,Zt.height,Ht,Dt,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt,Xt,Zt.width,Zt.height,0,Ht,Dt,Zt.data)}}}else{if(yt=E.mipmaps,tt&&Tt){yt.length>0&&Nt++;const _t=dt(Rt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Xt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(gt){tt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Rt[_t].width,Rt[_t].height,Ht,Dt,Rt[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Xt,Rt[_t].width,Rt[_t].height,0,Ht,Dt,Rt[_t].data);for(let zt=0;zt<yt.length;zt++){const xe=yt[zt].image[_t].image;tt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,xe.width,xe.height,Ht,Dt,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,Xt,xe.width,xe.height,0,Ht,Dt,xe.data)}}else{tt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Ht,Dt,Rt[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Xt,Ht,Dt,Rt[_t]);for(let zt=0;zt<yt.length;zt++){const Zt=yt[zt];tt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,0,0,Ht,Dt,Zt.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,zt+1,Xt,Ht,Dt,Zt.image[_t])}}}d(E)&&f(n.TEXTURE_CUBE_MAP),X.__version=ht.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function lt(I,E,J,nt,ht,X){const st=r.convert(J.format,J.colorSpace),ut=r.convert(J.type),Mt=y(J.internalFormat,st,ut,J.colorSpace),St=i.get(E),gt=i.get(J);if(gt.__renderTarget=E,!St.__hasExternalTextures){const Rt=Math.max(1,E.width>>X),Wt=Math.max(1,E.height>>X);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,X,Mt,Rt,Wt,E.depth,0,st,ut,null):e.texImage2D(ht,X,Mt,Rt,Wt,0,st,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),j(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,ht,gt.__webglTexture,0,V(E)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,ht,gt.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function H(I,E,J){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){const nt=E.depthTexture,ht=nt&&nt.isDepthTexture?nt.type:null,X=v(E.stencilBuffer,ht),st=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=V(E);j(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,X,E.width,E.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,X,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,X,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,I)}else{const nt=E.textures;for(let ht=0;ht<nt.length;ht++){const X=nt[ht],st=r.convert(X.format,X.colorSpace),ut=r.convert(X.type),Mt=y(X.internalFormat,st,ut,X.colorSpace),St=V(E);J&&j(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,Mt,E.width,E.height):j(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,Mt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Z(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=i.get(E.depthTexture);nt.__renderTarget=E,(!nt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),W(E.depthTexture,0);const ht=nt.__webglTexture,X=V(E);if(E.depthTexture.format===Ao)j(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(E.depthTexture.format===Co)j(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function P(I){const E=i.get(I),J=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const nt=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){const ht=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",ht)};nt.addEventListener("dispose",ht),E.__depthDisposeCallback=ht}E.__boundDepthTexture=nt}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");const nt=I.texture.mipmaps;nt&&nt.length>0?Z(E.__webglFramebuffer[0],I):Z(E.__webglFramebuffer,I)}else if(J){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=n.createRenderbuffer(),H(E.__webglDepthbuffer[nt],I,!1);else{const ht=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,X)}}else{const nt=I.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),H(E.__webglDepthbuffer,I,!1);else{const ht=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function w(I,E,J){const nt=i.get(I);E!==void 0&&lt(nt.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&P(I)}function M(I){const E=I.texture,J=i.get(I),nt=i.get(E);I.addEventListener("dispose",A);const ht=I.textures,X=I.isWebGLCubeRenderTarget===!0,st=ht.length>1;if(st||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=E.version,o.memory.textures++),X){J.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[ut]=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)J.__webglFramebuffer[ut][Mt]=n.createFramebuffer()}else J.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let ut=0;ut<E.mipmaps.length;ut++)J.__webglFramebuffer[ut]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(st)for(let ut=0,Mt=ht.length;ut<Mt;ut++){const St=i.get(ht[ut]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&j(I)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ut=0;ut<ht.length;ut++){const Mt=ht[ut];J.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[ut]);const St=r.convert(Mt.format,Mt.colorSpace),gt=r.convert(Mt.type),Rt=y(Mt.internalFormat,St,gt,Mt.colorSpace,I.isXRRenderTarget===!0),Wt=V(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Rt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,J.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),H(J.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Et(n.TEXTURE_CUBE_MAP,E);for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)lt(J.__webglFramebuffer[ut][Mt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Mt);else lt(J.__webglFramebuffer[ut],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);d(E)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let ut=0,Mt=ht.length;ut<Mt;ut++){const St=ht[ut],gt=i.get(St);let Rt=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Rt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Rt,gt.__webglTexture),Et(Rt,St),lt(J.__webglFramebuffer,I,St,n.COLOR_ATTACHMENT0+ut,Rt,0),d(St)&&f(Rt)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ut=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,nt.__webglTexture),Et(ut,E),E.mipmaps&&E.mipmaps.length>0)for(let Mt=0;Mt<E.mipmaps.length;Mt++)lt(J.__webglFramebuffer[Mt],I,E,n.COLOR_ATTACHMENT0,ut,Mt);else lt(J.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,ut,0);d(E)&&f(ut),e.unbindTexture()}I.depthBuffer&&P(I)}function R(I){const E=I.textures;for(let J=0,nt=E.length;J<nt;J++){const ht=E[J];if(d(ht)){const X=x(I),st=i.get(ht).__webglTexture;e.bindTexture(X,st),f(X),e.unbindTexture()}}}const F=[],L=[];function z(I){if(I.samples>0){if(j(I)===!1){const E=I.textures,J=I.width,nt=I.height;let ht=n.COLOR_BUFFER_BIT;const X=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=i.get(I),ut=E.length>1;if(ut)for(let St=0;St<E.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer);const Mt=I.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let St=0;St<E.length;St++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,st.__webglColorRenderbuffer[St]);const gt=i.get(E[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,J,nt,0,0,J,nt,ht,n.NEAREST),l===!0&&(F.length=0,L.length=0,F.push(n.COLOR_ATTACHMENT0+St),I.depthBuffer&&I.resolveDepthBuffer===!1&&(F.push(X),L.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,F))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let St=0;St<E.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,st.__webglColorRenderbuffer[St]);const gt=i.get(E[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,st.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function V(I){return Math.min(s.maxSamples,I.samples)}function j(I){const E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Q(I){const E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function ct(I,E){const J=I.colorSpace,nt=I.format,ht=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Ar&&J!==Wi&&(oe.getTransfer(J)===de?(nt!==jn||ht!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),E}function dt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=W,this.setTexture2DArray=Y,this.setTexture3D=ot,this.setTextureCube=et,this.rebindTextures=w,this.setupRenderTarget=M,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=P,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=j}function Kx(n,t){function e(i,s=Wi){let r;const o=oe.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===Rh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===od)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ad)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sd)return n.BYTE;if(i===rd)return n.SHORT;if(i===Eo)return n.UNSIGNED_SHORT;if(i===Ch)return n.INT;if(i===Ts)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Bo)return n.HALF_FLOAT;if(i===ld)return n.ALPHA;if(i===cd)return n.RGB;if(i===jn)return n.RGBA;if(i===Ao)return n.DEPTH_COMPONENT;if(i===Co)return n.DEPTH_STENCIL;if(i===hd)return n.RED;if(i===Ph)return n.RED_INTEGER;if(i===ud)return n.RG;if(i===Dh)return n.RG_INTEGER;if(i===Ih)return n.RGBA_INTEGER;if(i===Ia||i===Ua||i===Na||i===Oa)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rc||i===Lc||i===Pc||i===Dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ic||i===Uc||i===Nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ic||i===Uc)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Oc||i===Fc||i===kc||i===zc||i===Hc||i===Bc||i===Vc||i===Gc||i===Wc||i===$c||i===Xc||i===qc||i===jc||i===Yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Oc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$c)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zc||i===Kc||i===Jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zc)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qc||i===th||i===eh||i===nh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===To?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class tM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Ed(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Pi({vertexShader:Jx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eM extends Is{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,m=null,g=null;const _=typeof XRWebGLBinding<"u",d=new tM,f={},x=e.getContextAttributes();let y=null,v=null;const T=[],C=[],A=new bt;let D=null;const b=new pn;b.viewport=new ge;const S=new pn;S.viewport=new ge;const U=[b,S],k=new Mg;let G=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let B=T[O];return B===void 0&&(B=new Bl,T[O]=B),B.getTargetRaySpace()},this.getControllerGrip=function(O){let B=T[O];return B===void 0&&(B=new Bl,T[O]=B),B.getGripSpace()},this.getHand=function(O){let B=T[O];return B===void 0&&(B=new Bl,T[O]=B),B.getHandSpace()};function W(O){const B=C.indexOf(O.inputSource);if(B===-1)return;const lt=T[B];lt!==void 0&&(lt.update(O.inputSource,O.frame,c||o),lt.dispatchEvent({type:O.type,data:O.inputSource}))}function Y(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ot);for(let O=0;O<T.length;O++){const B=C[O];B!==null&&(C[O]=null,T[O].disconnect(B))}G=null,K=null,d.reset();for(const O in f)delete f[O];t.setRenderTarget(y),m=null,p=null,u=null,s=null,v=null,q.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ot),x.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,H=null,Z=null;x.depth&&(Z=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=x.stencil?Co:Ao,H=x.stencil?To:Ts);const P={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(P),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new Cs(p.textureWidth,p.textureHeight,{format:jn,type:oi,depthTexture:new wd(p.textureWidth,p.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const lt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Cs(m.framebufferWidth,m.framebufferHeight,{format:jn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ot(O){for(let B=0;B<O.removed.length;B++){const lt=O.removed[B],H=C.indexOf(lt);H>=0&&(C[H]=null,T[H].disconnect(lt))}for(let B=0;B<O.added.length;B++){const lt=O.added[B];let H=C.indexOf(lt);if(H===-1){for(let P=0;P<T.length;P++)if(P>=C.length){C.push(lt),H=P;break}else if(C[P]===null){C[P]=lt,H=P;break}if(H===-1)break}const Z=T[H];Z&&Z.connect(lt)}}const et=new $,at=new $;function ft(O,B,lt){et.setFromMatrixPosition(B.matrixWorld),at.setFromMatrixPosition(lt.matrixWorld);const H=et.distanceTo(at),Z=B.projectionMatrix.elements,P=lt.projectionMatrix.elements,w=Z[14]/(Z[10]-1),M=Z[14]/(Z[10]+1),R=(Z[9]+1)/Z[5],F=(Z[9]-1)/Z[5],L=(Z[8]-1)/Z[0],z=(P[8]+1)/P[0],V=w*L,j=w*z,Q=H/(-L+z),ct=Q*-L;if(B.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(ct),O.translateZ(Q),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),Z[10]===-1)O.projectionMatrix.copy(B.projectionMatrix),O.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{const dt=w+Q,I=M+Q,E=V-ct,J=j+(H-ct),nt=R*M/I*dt,ht=F*M/I*dt;O.projectionMatrix.makePerspective(E,J,nt,ht,dt,I),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function vt(O,B){B===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(B.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let B=O.near,lt=O.far;d.texture!==null&&(d.depthNear>0&&(B=d.depthNear),d.depthFar>0&&(lt=d.depthFar)),k.near=S.near=b.near=B,k.far=S.far=b.far=lt,(G!==k.near||K!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,K=k.far),k.layers.mask=O.layers.mask|6,b.layers.mask=k.layers.mask&3,S.layers.mask=k.layers.mask&5;const H=O.parent,Z=k.cameras;vt(k,H);for(let P=0;P<Z.length;P++)vt(Z[P],H);Z.length===2?ft(k,b,S):k.projectionMatrix.copy(b.projectionMatrix),Et(O,k,H)};function Et(O,B,lt){lt===null?O.matrix.copy(B.matrixWorld):(O.matrix.copy(lt.matrixWorld),O.matrix.invert(),O.matrix.multiply(B.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(B.projectionMatrix),O.projectionMatrixInverse.copy(B.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ro*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(O){l=O,p!==null&&(p.fixedFoveation=O),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=O)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(k)},this.getCameraTexture=function(O){return f[O]};let Pt=null;function xt(O,B){if(h=B.getViewerPose(c||o),g=B,h!==null){const lt=h.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let H=!1;lt.length!==k.cameras.length&&(k.cameras.length=0,H=!0);for(let M=0;M<lt.length;M++){const R=lt[M];let F=null;if(m!==null)F=m.getViewport(R);else{const z=u.getViewSubImage(p,R);F=z.viewport,M===0&&(t.setRenderTargetTextures(v,z.colorTexture,z.depthStencilTexture),t.setRenderTarget(v))}let L=U[M];L===void 0&&(L=new pn,L.layers.enable(M),L.viewport=new ge,U[M]=L),L.matrix.fromArray(R.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(R.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(F.x,F.y,F.width,F.height),M===0&&(k.matrix.copy(L.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),H===!0&&k.cameras.push(L)}const Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const M=u.getDepthInformation(lt[0]);M&&M.isValid&&M.texture&&d.init(M,s.renderState)}if(Z&&Z.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let M=0;M<lt.length;M++){const R=lt[M].camera;if(R){let F=f[R];F||(F=new Ed,f[R]=F);const L=u.getCameraImage(R);F.sourceTexture=L}}}}for(let lt=0;lt<T.length;lt++){const H=C[lt],Z=T[lt];H!==null&&Z!==void 0&&Z.update(H,B,c||o)}Pt&&Pt(O,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),g=null}const q=new zd;q.setAnimationLoop(xt),this.setAnimationLoop=function(O){Pt=O},this.dispose=function(){}}}const ms=new Zn,nM=new Me;function iM(n,t){function e(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,vd(n)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,x,y,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(d,f):f.isMeshToonMaterial?(r(d,f),u(d,f)):f.isMeshPhongMaterial?(r(d,f),h(d,f)):f.isMeshStandardMaterial?(r(d,f),p(d,f),f.isMeshPhysicalMaterial&&m(d,f,v)):f.isMeshMatcapMaterial?(r(d,f),g(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),_(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&a(d,f)):f.isPointsMaterial?l(d,f,x,y):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,e(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,e(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===mn&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,e(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===mn&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,e(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,e(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);const x=t.get(f),y=x.envMap,v=x.envMapRotation;y&&(d.envMap.value=y,ms.copy(v),ms.x*=-1,ms.y*=-1,ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),d.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(ms)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,e(f.map,d.mapTransform))}function a(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,x,y){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*x,d.scale.value=y*.5,f.map&&(d.map.value=f.map,e(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,e(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function h(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function u(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function p(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function m(d,f,x){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===mn&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,f){f.matcap&&(d.matcap.value=f.matcap)}function _(d,f){const x=t.get(f).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sM(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const v=y.program;i.uniformBlockBinding(x,v)}function c(x,y){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",d));const T=y.program;i.updateUBOMapping(x,T);const C=t.render.frame;r[x.id]!==C&&(p(x),r[x.id]=C)}function h(x){const y=u();x.__bindingPointIndex=y;const v=n.createBuffer(),T=x.__size,C=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){const y=s[x.id],v=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let C=0,A=v.length;C<A;C++){const D=Array.isArray(v[C])?v[C]:[v[C]];for(let b=0,S=D.length;b<S;b++){const U=D[b];if(m(U,C,b,T)===!0){const k=U.__offset,G=Array.isArray(U.value)?U.value:[U.value];let K=0;for(let W=0;W<G.length;W++){const Y=G[W],ot=_(Y);typeof Y=="number"||typeof Y=="boolean"?(U.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,k+K,U.__data)):Y.isMatrix3?(U.__data[0]=Y.elements[0],U.__data[1]=Y.elements[1],U.__data[2]=Y.elements[2],U.__data[3]=0,U.__data[4]=Y.elements[3],U.__data[5]=Y.elements[4],U.__data[6]=Y.elements[5],U.__data[7]=0,U.__data[8]=Y.elements[6],U.__data[9]=Y.elements[7],U.__data[10]=Y.elements[8],U.__data[11]=0):(Y.toArray(U.__data,K),K+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,y,v,T){const C=x.value,A=y+"_"+v;if(T[A]===void 0)return typeof C=="number"||typeof C=="boolean"?T[A]=C:T[A]=C.clone(),!0;{const D=T[A];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return T[A]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function g(x){const y=x.uniforms;let v=0;const T=16;for(let A=0,D=y.length;A<D;A++){const b=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,U=b.length;S<U;S++){const k=b[S],G=Array.isArray(k.value)?k.value:[k.value];for(let K=0,W=G.length;K<W;K++){const Y=G[K],ot=_(Y),et=v%T,at=et%ot.boundary,ft=et+at;v+=at,ft!==0&&T-ft<ot.storage&&(v+=T-ft),k.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=ot.storage}}}const C=v%T;return C>0&&(v+=T-C),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function d(x){const y=x.target;y.removeEventListener("dispose",d);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(const x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}class hl{constructor(t={}){const{canvas:e=n1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let d=null,f=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=cn;let C=0,A=0,D=null,b=-1,S=null;const U=new ge,k=new ge;let G=null;const K=new te(0);let W=0,Y=e.width,ot=e.height,et=1,at=null,ft=null;const vt=new ge(0,0,Y,ot),Et=new ge(0,0,Y,ot);let Pt=!1;const xt=new kh;let q=!1,O=!1;const B=new Me,lt=new $,H=new ge,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let P=!1;function w(){return D===null?et:1}let M=i;function R(N,it){return e.getContext(N,it)}try{const N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Th}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),M===null){const it="webgl2";if(M=R(it,N),M===null)throw R(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let F,L,z,V,j,Q,ct,dt,I,E,J,nt,ht,X,st,ut,Mt,St,gt,Rt,Wt,Ht,Dt,Xt;function tt(){F=new mv(M),F.init(),Ht=new Kx(M,F),L=new lv(M,F,t,Ht),z=new Yx(M,F),L.reversedDepthBuffer&&p&&z.buffers.depth.setReversed(!0),V=new vv(M),j=new Ox,Q=new Zx(M,F,z,j,L,Ht,V),ct=new hv(v),dt=new pv(v),I=new wg(M),Dt=new ov(M,I),E=new gv(M,I,V,Dt),J=new Mv(M,E,I,V),gt=new xv(M,L,Q),ut=new cv(j),nt=new Nx(v,ct,dt,F,L,Dt,ut),ht=new iM(v,j),X=new kx,st=new Wx(F),St=new rv(v,ct,dt,z,J,m,l),Mt=new qx(v,J,L),Xt=new sM(M,V,L,z),Rt=new av(M,F,V),Wt=new _v(M,F,V),V.programs=nt.programs,v.capabilities=L,v.extensions=F,v.properties=j,v.renderLists=X,v.shadowMap=Mt,v.state=z,v.info=V}tt();const Tt=new eM(v,M);this.xr=Tt,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){const N=F.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=F.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(N){N!==void 0&&(et=N,this.setSize(Y,ot,!1))},this.getSize=function(N){return N.set(Y,ot)},this.setSize=function(N,it,pt=!0){if(Tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=N,ot=it,e.width=Math.floor(N*et),e.height=Math.floor(it*et),pt===!0&&(e.style.width=N+"px",e.style.height=it+"px"),this.setViewport(0,0,N,it)},this.getDrawingBufferSize=function(N){return N.set(Y*et,ot*et).floor()},this.setDrawingBufferSize=function(N,it,pt){Y=N,ot=it,et=pt,e.width=Math.floor(N*pt),e.height=Math.floor(it*pt),this.setViewport(0,0,N,it)},this.getCurrentViewport=function(N){return N.copy(U)},this.getViewport=function(N){return N.copy(vt)},this.setViewport=function(N,it,pt,mt){N.isVector4?vt.set(N.x,N.y,N.z,N.w):vt.set(N,it,pt,mt),z.viewport(U.copy(vt).multiplyScalar(et).round())},this.getScissor=function(N){return N.copy(Et)},this.setScissor=function(N,it,pt,mt){N.isVector4?Et.set(N.x,N.y,N.z,N.w):Et.set(N,it,pt,mt),z.scissor(k.copy(Et).multiplyScalar(et).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(N){z.setScissorTest(Pt=N)},this.setOpaqueSort=function(N){at=N},this.setTransparentSort=function(N){ft=N},this.getClearColor=function(N){return N.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(N=!0,it=!0,pt=!0){let mt=0;if(N){let rt=!1;if(D!==null){const At=D.texture.format;rt=At===Ih||At===Dh||At===Ph}if(rt){const At=D.texture.type,Ut=At===oi||At===Ts||At===Eo||At===To||At===Rh||At===Lh,kt=St.getClearColor(),Ot=St.getClearAlpha(),$t=kt.r,qt=kt.g,Vt=kt.b;Ut?(g[0]=$t,g[1]=qt,g[2]=Vt,g[3]=Ot,M.clearBufferuiv(M.COLOR,0,g)):(_[0]=$t,_[1]=qt,_[2]=Vt,_[3]=Ot,M.clearBufferiv(M.COLOR,0,_))}else mt|=M.COLOR_BUFFER_BIT}it&&(mt|=M.DEPTH_BUFFER_BIT),pt&&(mt|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),M.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),St.dispose(),X.dispose(),st.dispose(),j.dispose(),ct.dispose(),dt.dispose(),J.dispose(),Dt.dispose(),Xt.dispose(),nt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Jn),Tt.removeEventListener("sessionend",cu),ls.stop()};function Ct(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const N=V.autoReset,it=Mt.enabled,pt=Mt.autoUpdate,mt=Mt.needsUpdate,rt=Mt.type;tt(),V.autoReset=N,Mt.enabled=it,Mt.autoUpdate=pt,Mt.needsUpdate=mt,Mt.type=rt}function yt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function _t(N){const it=N.target;it.removeEventListener("dispose",_t),zt(it)}function zt(N){Zt(N),j.remove(N)}function Zt(N){const it=j.get(N).programs;it!==void 0&&(it.forEach(function(pt){nt.releaseProgram(pt)}),N.isShaderMaterial&&nt.releaseShaderCache(N))}this.renderBufferDirect=function(N,it,pt,mt,rt,At){it===null&&(it=Z);const Ut=rt.isMesh&&rt.matrixWorld.determinant()<0,kt=Pp(N,it,pt,mt,rt);z.setMaterial(mt,Ut);let Ot=pt.index,$t=1;if(mt.wireframe===!0){if(Ot=E.getWireframeAttribute(pt),Ot===void 0)return;$t=2}const qt=pt.drawRange,Vt=pt.attributes.position;let ie=qt.start*$t,fe=(qt.start+qt.count)*$t;At!==null&&(ie=Math.max(ie,At.start*$t),fe=Math.min(fe,(At.start+At.count)*$t)),Ot!==null?(ie=Math.max(ie,0),fe=Math.min(fe,Ot.count)):Vt!=null&&(ie=Math.max(ie,0),fe=Math.min(fe,Vt.count));const Le=fe-ie;if(Le<0||Le===1/0)return;Dt.setup(rt,mt,kt,pt,Ot);let ye,_e=Rt;if(Ot!==null&&(ye=I.get(Ot),_e=Wt,_e.setIndex(ye)),rt.isMesh)mt.wireframe===!0?(z.setLineWidth(mt.wireframeLinewidth*w()),_e.setMode(M.LINES)):_e.setMode(M.TRIANGLES);else if(rt.isLine){let Gt=mt.linewidth;Gt===void 0&&(Gt=1),z.setLineWidth(Gt*w()),rt.isLineSegments?_e.setMode(M.LINES):rt.isLineLoop?_e.setMode(M.LINE_LOOP):_e.setMode(M.LINE_STRIP)}else rt.isPoints?_e.setMode(M.POINTS):rt.isSprite&&_e.setMode(M.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)Po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(F.get("WEBGL_multi_draw"))_e.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const Gt=rt._multiDrawStarts,Ae=rt._multiDrawCounts,se=rt._multiDrawCount,gn=Ot?I.get(Ot).bytesPerElement:1,ks=j.get(mt).currentProgram.getUniforms();for(let _n=0;_n<se;_n++)ks.setValue(M,"_gl_DrawID",_n),_e.render(Gt[_n]/gn,Ae[_n])}else if(rt.isInstancedMesh)_e.renderInstances(ie,Le,rt.count);else if(pt.isInstancedBufferGeometry){const Gt=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Ae=Math.min(pt.instanceCount,Gt);_e.renderInstances(ie,Le,Ae)}else _e.render(ie,Le)};function xe(N,it,pt){N.transparent===!0&&N.side===yn&&N.forceSinglePass===!1?(N.side=mn,N.needsUpdate=!0,$o(N,it,pt),N.side=Ji,N.needsUpdate=!0,$o(N,it,pt),N.side=yn):$o(N,it,pt)}this.compile=function(N,it,pt=null){pt===null&&(pt=N),f=st.get(pt),f.init(it),y.push(f),pt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(it.layers)&&(f.pushLight(rt),rt.castShadow&&f.pushShadow(rt))}),N!==pt&&N.traverseVisible(function(rt){rt.isLight&&rt.layers.test(it.layers)&&(f.pushLight(rt),rt.castShadow&&f.pushShadow(rt))}),f.setupLights();const mt=new Set;return N.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const At=rt.material;if(At)if(Array.isArray(At))for(let Ut=0;Ut<At.length;Ut++){const kt=At[Ut];xe(kt,pt,rt),mt.add(kt)}else xe(At,pt,rt),mt.add(At)}),f=y.pop(),mt},this.compileAsync=function(N,it,pt=null){const mt=this.compile(N,it,pt);return new Promise(rt=>{function At(){if(mt.forEach(function(Ut){j.get(Ut).currentProgram.isReady()&&mt.delete(Ut)}),mt.size===0){rt(N);return}setTimeout(At,10)}F.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let le=null;function hi(N){le&&le(N)}function Jn(){ls.stop()}function cu(){ls.start()}const ls=new zd;ls.setAnimationLoop(hi),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(N){le=N,Tt.setAnimationLoop(N),N===null?ls.stop():ls.start()},Tt.addEventListener("sessionstart",Jn),Tt.addEventListener("sessionend",cu),this.render=function(N,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(it),it=Tt.getCamera()),N.isScene===!0&&N.onBeforeRender(v,N,it,D),f=st.get(N,y.length),f.init(it),y.push(f),B.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),xt.setFromProjectionMatrix(B,si,it.reversedDepth),O=this.localClippingEnabled,q=ut.init(this.clippingPlanes,O),d=X.get(N,x.length),d.init(),x.push(d),Tt.enabled===!0&&Tt.isPresenting===!0){const At=v.xr.getDepthSensingMesh();At!==null&&_l(At,it,-1/0,v.sortObjects)}_l(N,it,0,v.sortObjects),d.finish(),v.sortObjects===!0&&d.sort(at,ft),P=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,P&&St.addToRenderList(d,N),this.info.render.frame++,q===!0&&ut.beginShadows();const pt=f.state.shadowsArray;Mt.render(pt,N,it),q===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const mt=d.opaque,rt=d.transmissive;if(f.setupLights(),it.isArrayCamera){const At=it.cameras;if(rt.length>0)for(let Ut=0,kt=At.length;Ut<kt;Ut++){const Ot=At[Ut];uu(mt,rt,N,Ot)}P&&St.render(N);for(let Ut=0,kt=At.length;Ut<kt;Ut++){const Ot=At[Ut];hu(d,N,Ot,Ot.viewport)}}else rt.length>0&&uu(mt,rt,N,it),P&&St.render(N),hu(d,N,it);D!==null&&A===0&&(Q.updateMultisampleRenderTarget(D),Q.updateRenderTargetMipmap(D)),N.isScene===!0&&N.onAfterRender(v,N,it),Dt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(f=y[y.length-1],q===!0&&ut.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?d=x[x.length-1]:d=null};function _l(N,it,pt,mt){if(N.visible===!1)return;if(N.layers.test(it.layers)){if(N.isGroup)pt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(it);else if(N.isLight)f.pushLight(N),N.castShadow&&f.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||xt.intersectsSprite(N)){mt&&H.setFromMatrixPosition(N.matrixWorld).applyMatrix4(B);const Ut=J.update(N),kt=N.material;kt.visible&&d.push(N,Ut,kt,pt,H.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||xt.intersectsObject(N))){const Ut=J.update(N),kt=N.material;if(mt&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),H.copy(N.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),H.copy(Ut.boundingSphere.center)),H.applyMatrix4(N.matrixWorld).applyMatrix4(B)),Array.isArray(kt)){const Ot=Ut.groups;for(let $t=0,qt=Ot.length;$t<qt;$t++){const Vt=Ot[$t],ie=kt[Vt.materialIndex];ie&&ie.visible&&d.push(N,Ut,ie,pt,H.z,Vt)}}else kt.visible&&d.push(N,Ut,kt,pt,H.z,null)}}const At=N.children;for(let Ut=0,kt=At.length;Ut<kt;Ut++)_l(At[Ut],it,pt,mt)}function hu(N,it,pt,mt){const rt=N.opaque,At=N.transmissive,Ut=N.transparent;f.setupLightsView(pt),q===!0&&ut.setGlobalState(v.clippingPlanes,pt),mt&&z.viewport(U.copy(mt)),rt.length>0&&Wo(rt,it,pt),At.length>0&&Wo(At,it,pt),Ut.length>0&&Wo(Ut,it,pt),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function uu(N,it,pt,mt){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[mt.id]===void 0&&(f.state.transmissionRenderTarget[mt.id]=new Cs(1,1,{generateMipmaps:!0,type:F.has("EXT_color_buffer_half_float")||F.has("EXT_color_buffer_float")?Bo:oi,minFilter:ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const At=f.state.transmissionRenderTarget[mt.id],Ut=mt.viewport||U;At.setSize(Ut.z*v.transmissionResolutionScale,Ut.w*v.transmissionResolutionScale);const kt=v.getRenderTarget(),Ot=v.getActiveCubeFace(),$t=v.getActiveMipmapLevel();v.setRenderTarget(At),v.getClearColor(K),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),P&&St.render(pt);const qt=v.toneMapping;v.toneMapping=Yi;const Vt=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),f.setupLightsView(mt),q===!0&&ut.setGlobalState(v.clippingPlanes,mt),Wo(N,pt,mt),Q.updateMultisampleRenderTarget(At),Q.updateRenderTargetMipmap(At),F.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let fe=0,Le=it.length;fe<Le;fe++){const ye=it[fe],_e=ye.object,Gt=ye.geometry,Ae=ye.material,se=ye.group;if(Ae.side===yn&&_e.layers.test(mt.layers)){const gn=Ae.side;Ae.side=mn,Ae.needsUpdate=!0,fu(_e,pt,mt,Gt,Ae,se),Ae.side=gn,Ae.needsUpdate=!0,ie=!0}}ie===!0&&(Q.updateMultisampleRenderTarget(At),Q.updateRenderTargetMipmap(At))}v.setRenderTarget(kt,Ot,$t),v.setClearColor(K,W),Vt!==void 0&&(mt.viewport=Vt),v.toneMapping=qt}function Wo(N,it,pt){const mt=it.isScene===!0?it.overrideMaterial:null;for(let rt=0,At=N.length;rt<At;rt++){const Ut=N[rt],kt=Ut.object,Ot=Ut.geometry,$t=Ut.group;let qt=Ut.material;qt.allowOverride===!0&&mt!==null&&(qt=mt),kt.layers.test(pt.layers)&&fu(kt,it,pt,Ot,qt,$t)}}function fu(N,it,pt,mt,rt,At){N.onBeforeRender(v,it,pt,mt,rt,At),N.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),rt.onBeforeRender(v,it,pt,mt,N,At),rt.transparent===!0&&rt.side===yn&&rt.forceSinglePass===!1?(rt.side=mn,rt.needsUpdate=!0,v.renderBufferDirect(pt,it,mt,rt,N,At),rt.side=Ji,rt.needsUpdate=!0,v.renderBufferDirect(pt,it,mt,rt,N,At),rt.side=yn):v.renderBufferDirect(pt,it,mt,rt,N,At),N.onAfterRender(v,it,pt,mt,rt,At)}function $o(N,it,pt){it.isScene!==!0&&(it=Z);const mt=j.get(N),rt=f.state.lights,At=f.state.shadowsArray,Ut=rt.state.version,kt=nt.getParameters(N,rt.state,At,it,pt),Ot=nt.getProgramCacheKey(kt);let $t=mt.programs;mt.environment=N.isMeshStandardMaterial?it.environment:null,mt.fog=it.fog,mt.envMap=(N.isMeshStandardMaterial?dt:ct).get(N.envMap||mt.environment),mt.envMapRotation=mt.environment!==null&&N.envMap===null?it.environmentRotation:N.envMapRotation,$t===void 0&&(N.addEventListener("dispose",_t),$t=new Map,mt.programs=$t);let qt=$t.get(Ot);if(qt!==void 0){if(mt.currentProgram===qt&&mt.lightsStateVersion===Ut)return pu(N,kt),qt}else kt.uniforms=nt.getUniforms(N),N.onBeforeCompile(kt,v),qt=nt.acquireProgram(kt,Ot),$t.set(Ot,qt),mt.uniforms=kt.uniforms;const Vt=mt.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Vt.clippingPlanes=ut.uniform),pu(N,kt),mt.needsLights=Ip(N),mt.lightsStateVersion=Ut,mt.needsLights&&(Vt.ambientLightColor.value=rt.state.ambient,Vt.lightProbe.value=rt.state.probe,Vt.directionalLights.value=rt.state.directional,Vt.directionalLightShadows.value=rt.state.directionalShadow,Vt.spotLights.value=rt.state.spot,Vt.spotLightShadows.value=rt.state.spotShadow,Vt.rectAreaLights.value=rt.state.rectArea,Vt.ltc_1.value=rt.state.rectAreaLTC1,Vt.ltc_2.value=rt.state.rectAreaLTC2,Vt.pointLights.value=rt.state.point,Vt.pointLightShadows.value=rt.state.pointShadow,Vt.hemisphereLights.value=rt.state.hemi,Vt.directionalShadowMap.value=rt.state.directionalShadowMap,Vt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Vt.spotShadowMap.value=rt.state.spotShadowMap,Vt.spotLightMatrix.value=rt.state.spotLightMatrix,Vt.spotLightMap.value=rt.state.spotLightMap,Vt.pointShadowMap.value=rt.state.pointShadowMap,Vt.pointShadowMatrix.value=rt.state.pointShadowMatrix),mt.currentProgram=qt,mt.uniformsList=null,qt}function du(N){if(N.uniformsList===null){const it=N.currentProgram.getUniforms();N.uniformsList=Fa.seqWithValue(it.seq,N.uniforms)}return N.uniformsList}function pu(N,it){const pt=j.get(N);pt.outputColorSpace=it.outputColorSpace,pt.batching=it.batching,pt.batchingColor=it.batchingColor,pt.instancing=it.instancing,pt.instancingColor=it.instancingColor,pt.instancingMorph=it.instancingMorph,pt.skinning=it.skinning,pt.morphTargets=it.morphTargets,pt.morphNormals=it.morphNormals,pt.morphColors=it.morphColors,pt.morphTargetsCount=it.morphTargetsCount,pt.numClippingPlanes=it.numClippingPlanes,pt.numIntersection=it.numClipIntersection,pt.vertexAlphas=it.vertexAlphas,pt.vertexTangents=it.vertexTangents,pt.toneMapping=it.toneMapping}function Pp(N,it,pt,mt,rt){it.isScene!==!0&&(it=Z),Q.resetTextureUnits();const At=it.fog,Ut=mt.isMeshStandardMaterial?it.environment:null,kt=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ar,Ot=(mt.isMeshStandardMaterial?dt:ct).get(mt.envMap||Ut),$t=mt.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,qt=!!pt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),Vt=!!pt.morphAttributes.position,ie=!!pt.morphAttributes.normal,fe=!!pt.morphAttributes.color;let Le=Yi;mt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Le=v.toneMapping);const ye=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,_e=ye!==void 0?ye.length:0,Gt=j.get(mt),Ae=f.state.lights;if(q===!0&&(O===!0||N!==S)){const nn=N===S&&mt.id===b;ut.setState(mt,N,nn)}let se=!1;mt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Ae.state.version||Gt.outputColorSpace!==kt||rt.isBatchedMesh&&Gt.batching===!1||!rt.isBatchedMesh&&Gt.batching===!0||rt.isBatchedMesh&&Gt.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&Gt.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&Gt.instancing===!1||!rt.isInstancedMesh&&Gt.instancing===!0||rt.isSkinnedMesh&&Gt.skinning===!1||!rt.isSkinnedMesh&&Gt.skinning===!0||rt.isInstancedMesh&&Gt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Gt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Gt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Gt.instancingMorph===!1&&rt.morphTexture!==null||Gt.envMap!==Ot||mt.fog===!0&&Gt.fog!==At||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ut.numPlanes||Gt.numIntersection!==ut.numIntersection)||Gt.vertexAlphas!==$t||Gt.vertexTangents!==qt||Gt.morphTargets!==Vt||Gt.morphNormals!==ie||Gt.morphColors!==fe||Gt.toneMapping!==Le||Gt.morphTargetsCount!==_e)&&(se=!0):(se=!0,Gt.__version=mt.version);let gn=Gt.currentProgram;se===!0&&(gn=$o(mt,it,rt));let ks=!1,_n=!1,Wr=!1;const Ce=gn.getUniforms(),En=Gt.uniforms;if(z.useProgram(gn.program)&&(ks=!0,_n=!0,Wr=!0),mt.id!==b&&(b=mt.id,_n=!0),ks||S!==N){z.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Ce.setValue(M,"projectionMatrix",N.projectionMatrix),Ce.setValue(M,"viewMatrix",N.matrixWorldInverse);const un=Ce.map.cameraPosition;un!==void 0&&un.setValue(M,lt.setFromMatrixPosition(N.matrixWorld)),L.logarithmicDepthBuffer&&Ce.setValue(M,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&Ce.setValue(M,"isOrthographic",N.isOrthographicCamera===!0),S!==N&&(S=N,_n=!0,Wr=!0)}if(rt.isSkinnedMesh){Ce.setOptional(M,rt,"bindMatrix"),Ce.setOptional(M,rt,"bindMatrixInverse");const nn=rt.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ce.setValue(M,"boneTexture",nn.boneTexture,Q))}rt.isBatchedMesh&&(Ce.setOptional(M,rt,"batchingTexture"),Ce.setValue(M,"batchingTexture",rt._matricesTexture,Q),Ce.setOptional(M,rt,"batchingIdTexture"),Ce.setValue(M,"batchingIdTexture",rt._indirectTexture,Q),Ce.setOptional(M,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Ce.setValue(M,"batchingColorTexture",rt._colorsTexture,Q));const Tn=pt.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&gt.update(rt,pt,gn),(_n||Gt.receiveShadow!==rt.receiveShadow)&&(Gt.receiveShadow=rt.receiveShadow,Ce.setValue(M,"receiveShadow",rt.receiveShadow)),mt.isMeshGouraudMaterial&&mt.envMap!==null&&(En.envMap.value=Ot,En.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),mt.isMeshStandardMaterial&&mt.envMap===null&&it.environment!==null&&(En.envMapIntensity.value=it.environmentIntensity),_n&&(Ce.setValue(M,"toneMappingExposure",v.toneMappingExposure),Gt.needsLights&&Dp(En,Wr),At&&mt.fog===!0&&ht.refreshFogUniforms(En,At),ht.refreshMaterialUniforms(En,mt,et,ot,f.state.transmissionRenderTarget[N.id]),Fa.upload(M,du(Gt),En,Q)),mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(Fa.upload(M,du(Gt),En,Q),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&Ce.setValue(M,"center",rt.center),Ce.setValue(M,"modelViewMatrix",rt.modelViewMatrix),Ce.setValue(M,"normalMatrix",rt.normalMatrix),Ce.setValue(M,"modelMatrix",rt.matrixWorld),mt.isShaderMaterial||mt.isRawShaderMaterial){const nn=mt.uniformsGroups;for(let un=0,vl=nn.length;un<vl;un++){const cs=nn[un];Xt.update(cs,gn),Xt.bind(cs,gn)}}return gn}function Dp(N,it){N.ambientLightColor.needsUpdate=it,N.lightProbe.needsUpdate=it,N.directionalLights.needsUpdate=it,N.directionalLightShadows.needsUpdate=it,N.pointLights.needsUpdate=it,N.pointLightShadows.needsUpdate=it,N.spotLights.needsUpdate=it,N.spotLightShadows.needsUpdate=it,N.rectAreaLights.needsUpdate=it,N.hemisphereLights.needsUpdate=it}function Ip(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(N,it,pt){const mt=j.get(N);mt.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,mt.__autoAllocateDepthBuffer===!1&&(mt.__useRenderToTexture=!1),j.get(N.texture).__webglTexture=it,j.get(N.depthTexture).__webglTexture=mt.__autoAllocateDepthBuffer?void 0:pt,mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,it){const pt=j.get(N);pt.__webglFramebuffer=it,pt.__useDefaultFramebuffer=it===void 0};const Up=M.createFramebuffer();this.setRenderTarget=function(N,it=0,pt=0){D=N,C=it,A=pt;let mt=!0,rt=null,At=!1,Ut=!1;if(N){const Ot=j.get(N);if(Ot.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(M.FRAMEBUFFER,null),mt=!1;else if(Ot.__webglFramebuffer===void 0)Q.setupRenderTarget(N);else if(Ot.__hasExternalTextures)Q.rebindTextures(N,j.get(N.texture).__webglTexture,j.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const Vt=N.depthTexture;if(Ot.__boundDepthTexture!==Vt){if(Vt!==null&&j.has(Vt)&&(N.width!==Vt.image.width||N.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(N)}}const $t=N.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Ut=!0);const qt=j.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(qt[it])?rt=qt[it][pt]:rt=qt[it],At=!0):N.samples>0&&Q.useMultisampledRTT(N)===!1?rt=j.get(N).__webglMultisampledFramebuffer:Array.isArray(qt)?rt=qt[pt]:rt=qt,U.copy(N.viewport),k.copy(N.scissor),G=N.scissorTest}else U.copy(vt).multiplyScalar(et).floor(),k.copy(Et).multiplyScalar(et).floor(),G=Pt;if(pt!==0&&(rt=Up),z.bindFramebuffer(M.FRAMEBUFFER,rt)&&mt&&z.drawBuffers(N,rt),z.viewport(U),z.scissor(k),z.setScissorTest(G),At){const Ot=j.get(N.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ot.__webglTexture,pt)}else if(Ut){const Ot=it;for(let $t=0;$t<N.textures.length;$t++){const qt=j.get(N.textures[$t]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+$t,qt.__webglTexture,pt,Ot)}}else if(N!==null&&pt!==0){const Ot=j.get(N.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ot.__webglTexture,pt)}b=-1},this.readRenderTargetPixels=function(N,it,pt,mt,rt,At,Ut,kt=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=j.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot){z.bindFramebuffer(M.FRAMEBUFFER,Ot);try{const $t=N.textures[kt],qt=$t.format,Vt=$t.type;if(!L.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!L.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=N.width-mt&&pt>=0&&pt<=N.height-rt&&(N.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+kt),M.readPixels(it,pt,mt,rt,Ht.convert(qt),Ht.convert(Vt),At))}finally{const $t=D!==null?j.get(D).__webglFramebuffer:null;z.bindFramebuffer(M.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(N,it,pt,mt,rt,At,Ut,kt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=j.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot)if(it>=0&&it<=N.width-mt&&pt>=0&&pt<=N.height-rt){z.bindFramebuffer(M.FRAMEBUFFER,Ot);const $t=N.textures[kt],qt=$t.format,Vt=$t.type;if(!L.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!L.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,ie),M.bufferData(M.PIXEL_PACK_BUFFER,At.byteLength,M.STREAM_READ),N.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+kt),M.readPixels(it,pt,mt,rt,Ht.convert(qt),Ht.convert(Vt),0);const fe=D!==null?j.get(D).__webglFramebuffer:null;z.bindFramebuffer(M.FRAMEBUFFER,fe);const Le=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await i1(M,Le,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,ie),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,At),M.deleteBuffer(ie),M.deleteSync(Le),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,it=null,pt=0){const mt=Math.pow(2,-pt),rt=Math.floor(N.image.width*mt),At=Math.floor(N.image.height*mt),Ut=it!==null?it.x:0,kt=it!==null?it.y:0;Q.setTexture2D(N,0),M.copyTexSubImage2D(M.TEXTURE_2D,pt,0,0,Ut,kt,rt,At),z.unbindTexture()};const Np=M.createFramebuffer(),Op=M.createFramebuffer();this.copyTextureToTexture=function(N,it,pt=null,mt=null,rt=0,At=null){At===null&&(rt!==0?(Po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=rt,rt=0):At=0);let Ut,kt,Ot,$t,qt,Vt,ie,fe,Le;const ye=N.isCompressedTexture?N.mipmaps[At]:N.image;if(pt!==null)Ut=pt.max.x-pt.min.x,kt=pt.max.y-pt.min.y,Ot=pt.isBox3?pt.max.z-pt.min.z:1,$t=pt.min.x,qt=pt.min.y,Vt=pt.isBox3?pt.min.z:0;else{const Tn=Math.pow(2,-rt);Ut=Math.floor(ye.width*Tn),kt=Math.floor(ye.height*Tn),N.isDataArrayTexture?Ot=ye.depth:N.isData3DTexture?Ot=Math.floor(ye.depth*Tn):Ot=1,$t=0,qt=0,Vt=0}mt!==null?(ie=mt.x,fe=mt.y,Le=mt.z):(ie=0,fe=0,Le=0);const _e=Ht.convert(it.format),Gt=Ht.convert(it.type);let Ae;it.isData3DTexture?(Q.setTexture3D(it,0),Ae=M.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(Q.setTexture2DArray(it,0),Ae=M.TEXTURE_2D_ARRAY):(Q.setTexture2D(it,0),Ae=M.TEXTURE_2D),M.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,it.flipY),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),M.pixelStorei(M.UNPACK_ALIGNMENT,it.unpackAlignment);const se=M.getParameter(M.UNPACK_ROW_LENGTH),gn=M.getParameter(M.UNPACK_IMAGE_HEIGHT),ks=M.getParameter(M.UNPACK_SKIP_PIXELS),_n=M.getParameter(M.UNPACK_SKIP_ROWS),Wr=M.getParameter(M.UNPACK_SKIP_IMAGES);M.pixelStorei(M.UNPACK_ROW_LENGTH,ye.width),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,ye.height),M.pixelStorei(M.UNPACK_SKIP_PIXELS,$t),M.pixelStorei(M.UNPACK_SKIP_ROWS,qt),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Vt);const Ce=N.isDataArrayTexture||N.isData3DTexture,En=it.isDataArrayTexture||it.isData3DTexture;if(N.isDepthTexture){const Tn=j.get(N),nn=j.get(it),un=j.get(Tn.__renderTarget),vl=j.get(nn.__renderTarget);z.bindFramebuffer(M.READ_FRAMEBUFFER,un.__webglFramebuffer),z.bindFramebuffer(M.DRAW_FRAMEBUFFER,vl.__webglFramebuffer);for(let cs=0;cs<Ot;cs++)Ce&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,j.get(N).__webglTexture,rt,Vt+cs),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,j.get(it).__webglTexture,At,Le+cs)),M.blitFramebuffer($t,qt,Ut,kt,ie,fe,Ut,kt,M.DEPTH_BUFFER_BIT,M.NEAREST);z.bindFramebuffer(M.READ_FRAMEBUFFER,null),z.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(rt!==0||N.isRenderTargetTexture||j.has(N)){const Tn=j.get(N),nn=j.get(it);z.bindFramebuffer(M.READ_FRAMEBUFFER,Np),z.bindFramebuffer(M.DRAW_FRAMEBUFFER,Op);for(let un=0;un<Ot;un++)Ce?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Tn.__webglTexture,rt,Vt+un):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Tn.__webglTexture,rt),En?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,nn.__webglTexture,At,Le+un):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,nn.__webglTexture,At),rt!==0?M.blitFramebuffer($t,qt,Ut,kt,ie,fe,Ut,kt,M.COLOR_BUFFER_BIT,M.NEAREST):En?M.copyTexSubImage3D(Ae,At,ie,fe,Le+un,$t,qt,Ut,kt):M.copyTexSubImage2D(Ae,At,ie,fe,$t,qt,Ut,kt);z.bindFramebuffer(M.READ_FRAMEBUFFER,null),z.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else En?N.isDataTexture||N.isData3DTexture?M.texSubImage3D(Ae,At,ie,fe,Le,Ut,kt,Ot,_e,Gt,ye.data):it.isCompressedArrayTexture?M.compressedTexSubImage3D(Ae,At,ie,fe,Le,Ut,kt,Ot,_e,ye.data):M.texSubImage3D(Ae,At,ie,fe,Le,Ut,kt,Ot,_e,Gt,ye):N.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,At,ie,fe,Ut,kt,_e,Gt,ye.data):N.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,At,ie,fe,ye.width,ye.height,_e,ye.data):M.texSubImage2D(M.TEXTURE_2D,At,ie,fe,Ut,kt,_e,Gt,ye);M.pixelStorei(M.UNPACK_ROW_LENGTH,se),M.pixelStorei(M.UNPACK_IMAGE_HEIGHT,gn),M.pixelStorei(M.UNPACK_SKIP_PIXELS,ks),M.pixelStorei(M.UNPACK_SKIP_ROWS,_n),M.pixelStorei(M.UNPACK_SKIP_IMAGES,Wr),At===0&&it.generateMipmaps&&M.generateMipmap(Ae),z.unbindTexture()},this.initRenderTarget=function(N){j.get(N).__webglFramebuffer===void 0&&Q.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Q.setTextureCube(N,0):N.isData3DTexture?Q.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Q.setTexture2DArray(N,0):Q.setTexture2D(N,0),z.unbindTexture()},this.resetState=function(){C=0,A=0,D=null,z.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const Ss={plank:"Планкен",siding:"Сайдинг",brick:"Хауберк",timber:"Имитация бруса",metal:"Профлист",seam:"Фальц",stone:"Камень",pvc:"ПВХ",perforated:"С перфорацией",smooth:"Без перфорации",shingle:"Гибкая черепица",tile:"Металлочерепица"},nc=[["Сосна","#edcc9d"],["Золотой дуб","#d99654"],["Лиственница","#c37c45"],["Тик","#ad6036"],["Орех","#865035"],["Венге","#4f362e"],["Белёный дуб","#e7dfd1"],["Песочный","#c3ae91"],["Серый дуб","#9e917f"],["Палисандр","#74402e"],["Графит","#48494a"],["Чёрный","#2a2827"]],sr=[["Белый","#f5f4ed"],["Слоновая кость","#e4d7ba"],["Серебристый","#a4aaad"],["Серый","#6e7578"],["Антрацит","#393e44"],["Чёрный","#212328"],["Шоколад","#523932"],["Красное вино","#6b2935"],["Терракота","#a9492f"],["Мох","#355444"],["Синий","#344e65"],["Бежевый","#b39978"]],Qi={plank:nc,timber:nc,metal:sr,seam:sr,shingle:sr,tile:sr,siding:[["Пломбир","#f6f1e4"],["Сливки","#ebd6b1"],["Карамель","#c2a67d"],["Капучино","#997660"],["Каштан","#684234"],["Графит","#47484a"],["Облако","#d3d5d3"],["Дымка","#a5aba9"],["Халва","#c7b9aa"],["Фисташка","#a2ac85"],["Олива","#647062"],["Голубика","#627c8d"],["Брусника","#b02e30"],["Индиго","#344e7d"],["Морская волна","#238d86"],["Солнце","#e4bc45"],["Тыква","#c55c2b"],["Лазурь","#3b8cc2"]],brick:[["Песчаный кирпич","#d3ae80"],["Терракотовый кирпич","#b77553"],["Баварский кирпич","#985137"],["Красный кирпич","#9b432f"],["Обожжённый кирпич","#743e34"],["Кирпич мокко","#604137"],["Белый кирпич","#e2dfd8"],["Мраморный кирпич","#beb3a4"],["Бежевый кирпич","#ba9379"],["Серый кирпич","#959595"],["Графитовый кирпич","#545052"],["Кирпич антрацит","#363739"]],stone:[["Известняк","#d9caba"],["Песчаник","#b19b7f"],["Серый камень","#868380"],["Сланец","#5f5e5e"],["Гранит","#49474a"],["Базальт","#343334"]],pvc:[["Белый","#f8f8f3"],["Светло-серый","#abadaf"],["Серый","#707376"],["Антрацит","#35393b"],["Чёрный","#1d1f24"],["Шоколад","#49332d"],...nc.slice(0,6)],perforated:sr,smooth:sr},hh={facade:{title:"Фасад",icon:"facade"},roof:{title:"Кровля",icon:"roof",choices:["metal","seam","shingle","tile"]},windows:{title:"Окна",icon:"windows",choices:["pvc"],color:"Ламинация рам"},soffits:{title:"Софиты",icon:"soffits",choices:["perforated","smooth","plank"],color:"Цвет подшивки"},base:{title:"Цоколь",icon:"base",choices:["stone","brick"]},porch:{title:"Крыльцо",icon:"porch",choices:["timber"],color:"Цвет дерева"}},uh={front:{title:"Фронтоны",choices:["plank","siding","brick","timber"]},side:{title:"Боковые стены",choices:["metal","siding","brick","timber"]}},Zi={front:["plank",1],side:["metal",4],uniform:!1,roof:["metal",4],windows:["pvc",3],soffits:["plank",1],base:["stone",2],porch:["timber",1],guard:!0,rail:!0,trim:!1},Wd={plank:1,siding:0,brick:2,timber:1,metal:4,seam:4,shingle:4,tile:4,stone:2,perforated:0,smooth:0};function Hr(n){return n.uniform==="side"?{...n,front:n.side}:{...n,side:n.uniform?n.front:n.side}}const $i=([n,t])=>Qi[n][t][0],Sn=([n,t])=>Qi[n][t][1];function $d(n,t){const e=Hr(n),i=s=>Ss[s[0]]+" · "+$i(s);return[[t.zones?.front||"Фронтоны",i(e.front)],[t.zones?.side||(t.inserts?"Боковые стены и вставки":"Боковые стены"),i(e.side)],["Кровля",i(e.roof)],["Снегозадержатели",e.guard?"Есть":"Нет"],["Ламинация окон",$i(e.windows)],["Наличники",e.trim?"В цвет окон":t.trim],["Софиты",i(e.soffits)],["Цоколь",i(e.base)],[e.carport==null?"Крыльцо":"Крыльцо и терраса",$i(e.porch)],[e.carport==null?"Ограждение крыльца":"Перила у ступеней",e.rail?"Есть":"Нет"],...e.carport==null?[]:[["Навес для автомобиля",e.carport?"Есть":"Нет"]]]}function Ls(n){const t=Object.keys(Ss),e=Object.keys(Zi);return n.carport!=null&&e.push("carport"),e.map(i=>{const s=n[i];return i==="uniform"&&s==="side"?2:Array.isArray(s)?t.indexOf(s[0]).toString(36)+s[1].toString(36):Number(s)}).join("")}function rM(n="",t=Zi){const e={...t};let i=0;if(n.length!==Ls(t).length||!/^[0-9a-z]+$/.test(n))return null;for(const s in t)if(Array.isArray(t[s])){const r=Object.keys(Ss)[parseInt(n[i++],36)],o=parseInt(n[i++],36);if(!(uh[s]||hh[s]).choices.includes(r)||!Qi[r]?.[o])return null;e[s]=[r,o]}else{if(s==="uniform"&&n[i]==="2"){e[s]="side",i++;continue}if(!"01".includes(n[i]))return null;e[s]=n[i++]==="1"}return e}function ai(n=1234){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Kn(n,t=n){const e=document.createElement("canvas");return e.width=n,e.height=t,e}const no=(n,t,e,i,s=1)=>n.fillStyle="rgba("+[t,e,i,s].join(",")+")";function Af(n,t,e,i){n.drawImage(t,0,0,n.canvas.width,n.canvas.height);const s=n.getImageData(0,0,n.canvas.width,n.canvas.height),r=s.data;for(let o=0;o<r.length;o+=4){const a=211+(r[o]*.32+r[o+1]*.6+r[o+2]*.08-e)*i;r[o]=r[o+1]=r[o+2]=a}n.putImageData(s,0,0)}function wa(n,t,e){const i=n.getImageData(0,0,n.canvas.width,n.canvas.height),s=i.data;for(let r=0;r<s.length;r+=4){const o=(t()+t()-1)*e;for(let a=0;a<3;a++)s[r+a]+=o}n.putImageData(i,0,0)}function oM(n,t){const i=Kn(1024),s=i.getContext("2d"),r=ai();if(s.fillStyle="#eee",s.fillRect(0,0,1024,1024),n==="plank"||n==="timber"||n==="grain"){if(n==="timber"&&(s.translate(0,1024),s.rotate(-Math.PI/2)),Af(s,t.wood,101,1.63),n==="grain")return i;const o=1024/16;for(let a=0;a<1024;a+=o){const l=s.createLinearGradient(a,0,a+o,0);l.addColorStop(0,"rgba(24,12,8,.95)"),l.addColorStop(.025,"rgba(40,22,12,.7)"),l.addColorStop(.045,"rgba(68,55,28,.32)"),l.addColorStop(.075,"rgba(68,55,28,.035)"),l.addColorStop(.94,"rgba(68,55,28,0)"),l.addColorStop(.976,"rgba(255,255,255,.52)"),l.addColorStop(1,"rgba(37,25,15,.88)"),no(s,60,48,36,r()*.106),s.fillRect(a,0,o,1024),s.fillStyle=l,s.fillRect(a,0,o,1024)}}else if(n==="stone")Af(s,t.stone,169,1.62);else if(n==="brick"||n==="sand"){const o=n==="sand";s.fillStyle=o?"#c5b9ab":"#514e4a",s.fillRect(0,0,1024,1024);const a=128,l=51.2;for(let c=0;c<20;c++)for(let h=-1;h<8;h++){const u=o?186+r()*66:148+r()*105,p=a*(h+c%2*.5),m=c*l;no(s,u+r()*8,u,u-r()*12),s.fillRect(p+1.6,m+2.7,a-3,l-3),no(s,255,255,255,.35),s.fillRect(p+1.6,m+l-2,a-3,1.7),no(s,0,0,0,.26),s.fillRect(p+1.6,m+2,a-3,3)}wa(s,r,o?86:138)}else if(n==="tile"){for(let o=0;o<13;o++){const a=78.76923076923077,l=o*a,c=s.createLinearGradient(l,0,l+a,0);for(const[h,u]of[[0,"#757575"],[.11,"#fcfcfc"],[.46,"#dedede"],[.76,"#b1b1b1"],[.91,"#878787"],[1,"#686868"]])c.addColorStop(h,u);s.fillStyle=c,s.fillRect(l,0,a+1,1024)}for(let o=0;o<7;o++){const a=o*1024/7,l=s.createLinearGradient(0,a,0,a+1024/7);for(const[c,h]of[[0,"#080808c7"],[.12,"#0808084a"],[.44,"#08080810"],[.95,"#ffffff0d"],[1,"#ffffff45"]])l.addColorStop(c,h);s.fillStyle=l,s.fillRect(0,a,1024,1024/7+1)}wa(s,r,16)}else if(n==="shingle"){s.fillStyle="#504f50",s.fillRect(0,0,1024,1024);for(let l=16;l>=-1;l--)for(let c=-1;c<8;c++){const h=128*(c+(l&1)*.5),u=l*64,p=183+r()*65;s.beginPath(),s.moveTo(h+2,u),s.lineTo(h+128-2,u),s.lineTo(h+128-2,u+64*.68),s.lineTo(h+128*.76,u+64*1.03),s.lineTo(h+128*.24,u+64*1.03),s.lineTo(h+2,u+64*.68),s.closePath(),s.lineWidth=7,s.strokeStyle="#4b4c4e",s.stroke();const m=s.createLinearGradient(h,u,h,u+64);for(const[g,_]of[[0,.5],[.23,.8],[.44,.98],[.92,1],[1,.85]]){const d=Math.round(p*_);m.addColorStop(g,"rgb("+[d,d,d].join(",")+")")}s.fillStyle=m,s.fill()}wa(s,r,96)}else if(n==="siding"){for(let o=0;o<1024;o+=64){const a=s.createLinearGradient(0,o,0,o+64);for(const[l,c]of[[0,"#444"],[.043,"#828282"],[.115,"#bdbdbd"],[.32,"#d9d9d9"],[.94,"#e6e6e6"],[.99,"#fff"],[1,"#eee"]])a.addColorStop(l,c);s.fillStyle=a,s.fillRect(0,o,1024,64)}for(let o=0;o<4700;o++)no(s,55,55,52,r()*.064),s.fillRect(r()*1024,r()*1024,r()*170,1)}else{const o=n==="seam",a=o?1024/5:1024/12;for(let l=0;l<Math.round(1024/a);l++){const c=l*a,h=s.createLinearGradient(c,0,c+a,0);for(const[u,p]of[[0,"#676767"],[.04,"#939393"],[.12,"#cdcdcd"],[.65,"#e6e6e6"],[.84,"#e8e8e8"],[.89,"#fafafa"],[.94,"#898989"],[1,"#666"]])h.addColorStop(o?u*.45+(u>.5?.55:0):u,p);if(s.fillStyle=h,s.fillRect(c,0,a+1,1024),n==="perforated"){s.fillStyle="#666";for(let u=0;u<1024;u+=8)for(let p=1;p<11;p++)s.fillRect(c+p*7,u,3,4)}}wa(s,r,13)}return i}async function jh(){const n=new _g,[t,e,i]=await Promise.all(["japanese_cedar_planks","rock_wall_06","pine_picnic"].map(c=>{const h="maps/"+c+".webp";return n.loadAsync(window.BARN_ASSETS?.[h]||"./"+h)})),s={},r={},o=new en(i);o.colorSpace=cn,o.wrapS=Tr,o.needsUpdate=!0;function a(c){if(s[c])return s[c];const h=new Os(oM(c,{wood:t,stone:e}));return h.wrapS=h.wrapT=Tr,h.colorSpace=cn,h.anisotropy=8,s[c]=h,h}function l(c,h=!1){const u=c[0]==="pvc"?c[1]>=6?"grain":"plain":c[0],p=Sn(c),m=u+p+h;if(r[m])return r[m];const g=Kn(h?360:136,h?284:136),_=g.getContext("2d"),{width:d,height:f}=g;if(_.fillStyle=p,_.fillRect(0,0,d,f),u!=="plain"){const y=a(!h&&["plank","timber"].includes(u)?"grain":u).image;_.save(),_.globalCompositeOperation="multiply",_.translate(d/2,f/2),h&&_.rotate(["plank","seam","metal","perforated","smooth"].includes(u)?.34:-.19),!h&&u==="timber"&&_.rotate(Math.PI/2);const v=h?u==="brick"?2.28:u==="seam"?1.68:3.58:u==="brick"?2.05:["siding","seam","metal","perforated","smooth"].includes(u)?4.5:u==="stone"?2:3.8;_.drawImage(y,-d*v*.43,-d*v*.62,d*v,d*v),_.restore()}const x=_.createLinearGradient(0,0,d,f);return x.addColorStop(0,"rgba(255,255,255,.2)"),x.addColorStop(.6,"rgba(255,255,255,.026)"),x.addColorStop(1,"rgba(0,0,0,.08)"),_.fillStyle=x,_.fillRect(0,0,d,f),r[m]=g.toDataURL("image/webp",.94)}return{map:a,panorama:o,swatch:l}}function aM(n){const t=Kn(240,680),e=t.getContext("2d"),i=ai(n);e.translate(120,4),e.rotate((i()-.5)*.021),e.beginPath(),e.moveTo(0,0),e.lineTo(3.2,680),e.lineTo(-3.2,680),e.fill(),e.lineCap="round";const s=.71+i()*.28;for(let r=10;r<625;r+=3+i()*6){const o=i()>.5?1:-1,a=o*s*(Math.min(96,Math.pow(r/620,.7)*122)+3)*(.26+i()*.78),l=Math.abs(a)*(.09+i()*.68);e.beginPath();for(let c=0;c<11;c++){const h=c*.1,u=a*h,p=r+l*h-7*Math.pow(h,6),m=(1.16-h)*Math.min(28,r*.25);e.moveTo(u,p),e.lineTo(u-a*.106,p-l*.1+2);for(let g=0;g<5;g++){const _=(.3+i()*.8)*m,d=u+o*i()*_,f=p+(i()-.35)*_;e.moveTo(u,p),e.lineTo(d,f),e.lineTo(d+o*(1+i()*5),f-i()*8)}}e.lineWidth=.85+i()*1.6,e.stroke()}return t}let ic,Cf;function lM(){const n=Kn(220),t=n.getContext("2d"),e=t.createImageData(220,220),i=ai(42);for(let s=0;s<e.data.length;s+=4){const r=i()>.5?255:0;e.data[s]=e.data[s+1]=e.data[s+2]=r,e.data[s+3]=i()*9}return t.putImageData(e,0,0),n}function ul(n,t,e,{bg:i=0,winter:s=!1}={}){const r=n.width,o=n.height;if(!r||!o||t<=0)return;const a=n.getContext("2d"),l=ai(2205),c=x=>{const y=a.createLinearGradient(0,0,0,o);for(const[v,T]of x)y.addColorStop(v,T);a.fillStyle=y,a.fillRect(0,0,r,o)},h=(x,y,v,T,C,A)=>{a.save(),a.translate(x,y),a.scale(C,A);const D=a.createRadialGradient(0,0,0,0,0,1);D.addColorStop(0,"rgba("+v+","+T+")"),D.addColorStop(1,"rgba("+v+",0)"),a.fillStyle=D,a.fillRect(-1,-1,2,2),a.restore()};if(c(e?[[0,"#1c344f"],[.25,"#537599"],[.45,"#d7a29a"],[.59,"#ffcb94"],[1,"#42556b"]]:[[0,"#d8e9ef"],[.3,"#edf4f3"],[.54,"#fff9e9"],[1,"#e1e5df"]]),i===3){c(e?[[0,"#1b2b44"],[.56,"#465970"],[1,"#192b43"]]:[[0,s?"#dce7f1":"#eeefec"],[.51,"#ffffff"],[1,s?"#e9f2fb":"#e3e5e0"]]);return}s&&!e&&c([[0,"#cadff1"],[.5,"#fcfdff"],[1,"#d7e7f3"]]);const u=ai(782);if(e){for(let x=0;x<165;x++)a.fillStyle="rgba(255,255,255,"+u()*.65+")",a.beginPath(),a.arc(u()*r,u()*o*.31,u()*o*.0013,0,Math.PI*2),a.fill();h(t*.79,o*.235,"255,236,198",.36,o*.105,o*.105),a.fillStyle="#fffae5",a.beginPath(),a.arc(t*.79,o*.235,o*.024,0,Math.PI*2),a.fill()}else{h(t*.12,o*.31,"255,252,238",.94,o*.58,o*.52);for(let x=0;x<42;x++){const y=u()*r,v=(.04+u()*.32)*o;for(let T=0;T<6;T++)h(y+u()*.12*r,v+u()*.045*o,"255,255,255",.24,o*(.04+u()*.15),o*(.012+u()*.031))}a.fillStyle="#486264b3";for(const[x,y,v,T]of[[.745,.219,.87,-.1],[.782,.186,1.08,-.32],[.812,.229,.67,.2],[.851,.206,.49,-.13]]){const C=v*Math.min(t*.0011,o*.0013);a.save(),a.translate(t*x,o*y),a.rotate(T),a.scale(C,C),a.beginPath(),a.moveTo(-12,-5),a.quadraticCurveTo(-3,-4,-.3,0),a.quadraticCurveTo(4,-4.7,12,-4),a.quadraticCurveTo(4,-3,.4,2.4),a.quadraticCurveTo(-5,-3,-12,-5),a.fill(),a.restore()}}const p=e?["#817785","#646377","#434e67","#253950","#162c40"]:["#c4d5d3","#aac2bd","#91b0a7","#709588","#446f62"];s&&!e&&p.splice(0,5,"#b3cde4","#9bb9cc","#7499b0","#62899a","#416777"),ic??=Array.from({length:7},(x,y)=>aM(375+y*79));const m=Kn(r,o),g=m.getContext("2d"),_=Math.max(48,Math.min(o,t*1.03)),d=(x,y,v)=>{const T=ic[Math.floor(l()*ic.length)],C=v*(.23+l()*.134);g.drawImage(T,x-C/2,y-v,C,v)};if(i===1){const x=[[-.16,.5],[.015,.344],[.085,.25],[.152,.336],[.232,.292],[.35,.49],[.55,.378],[.72,.445],[.885,.262],[.936,.32],[1.025,.22],[1.32,.47],[1.6,.27],[2,.45]];for(let y=1;y<x.length;y++){const[v,T]=x[y-1],[C,A]=x[y],D=v*t,b=C*t,S=A>T;a.beginPath(),a.moveTo(D,o*.66);for(let U=0;U<=32;U++)a.lineTo(D+(b-D)*U/32,(T+(A-T)*U/32+l()*.009)*o);a.lineTo(b,o*.66),a.fillStyle=e?S?"#485671":"#687894":S?"#99b1bc":"#b8cbd1",a.fill(),a.save(),a.clip(),a.beginPath(),a.moveTo(D,0),a.lineTo(b,0);for(let U=20;U>=0;U--){const k=(s?.383:.32)+l()*.039;a.lineTo(D+(b-D)*U/20,k*o)}a.fillStyle=e?"#b8b8cb":S?"#d4e4ee":"#f9fcff",a.fill(),a.restore()}}for(let x=0;x<p.length;x++){if(g.clearRect(0,0,r,o),x<3||i===2){const y=v=>{const T=v/_;return i===2?(.418+x*.02)*o-_*(.022*Math.cos(T*11+x)+.02*Math.sin(T*19+x)):(.45+x*.055)*o-_*(.064*Math.cos(T*6.8+x*2)+.025*Math.cos(T*14+x)+.008*Math.sin(T*29+x)+.003*Math.cos(T*65))};g.beginPath(),g.moveTo(0,o);for(let v=0;v<r+4;v+=3)g.lineTo(v,y(v)+l()*3);g.lineTo(r,o),g.fill();for(let v=0;v<r;v+=_*(.001+x*.002)){const T=_*(i===2?.014+x*.012:.016+x*x*.024)*(.22+l()*.83);d(v,y(v)+T*.24,T)}}else{for(let y=-_*.06;y<r+_*.1;y+=_*(.008+l()*.028)){const T=(.09+(.11+.165*Math.pow(Math.abs(1-Math.min(1,y/t)*2),2))*(x===4?1.12:.9))*(.5+l()*.63);d(y,o*(.659+l()*.038),_*T*(i===1?.59:1))}if(x===4)for(const[y,v]of[[.025,.355],[.074,.29],[.953,.325],[.99,.406]])d(y*t,.676*o,_*v*(i===1?.58:1))}if(g.globalCompositeOperation="source-in",s){const y=g.createLinearGradient(0,o*.27,0,o*.62);y.addColorStop(0,e?"#9caec9":"#f5fbff"),y.addColorStop(.4,e?"#7086a5":"#c6d9e8"),y.addColorStop(.88,p[x]),g.fillStyle=y}else g.fillStyle=p[x];g.fillRect(0,0,r,o),g.globalCompositeOperation="source-over",a.globalAlpha=[.46,.56,.63,.61,.72][x],a.drawImage(m,0,0),a.globalAlpha=1,x===2&&h(t*.05,o*.5,e?"255,205,186":"255,255,239",.55,_*.85,o*.21)}if(i===2){const x=Math.round(o*.498);a.save(),a.translate(0,x*2),a.scale(1,-1),a.drawImage(n,0,0,r,x,0,0,r,x),a.restore(),a.fillStyle=e?"#49608299":s?"#cbdeedcc":"#6aaaca8f",a.fillRect(0,x,r,o-x);for(let y=0;y<690;y++)a.fillStyle="rgba(255,255,255,"+l()*.48+")",a.fillRect(l()*r,x+l()*o*.12,l()*r*.052,.4+l()*1.7)}const f=s?e?"94,119,150":"247,251,255":e?"56,73,91":"236,239,231";if(c([[0,"transparent"],[.41,"rgba("+f+",0)"],[.55,"rgba("+f+",.26)"],[.637,"rgba("+f+",.95)"],[.68,"rgb("+f+")"],[1,s?e?"#3b4e6c":"#d9e7f1":e?"#1e2b40":"#dfe5dc"]]),h(t*.5,o*.76,e?"194,170,152":"255,253,244",e?.29:.95,t*.76,o*.48),s)for(let x=0;x<560;x++)a.fillStyle="rgba(255,255,255,"+(.34+l()*.59)+")",a.beginPath(),a.arc(l()*r,l()*o*.84,Math.max(.4,l()*_*.003),0,Math.PI*2),a.fill();Cf??=lM(),a.fillStyle=a.createPattern(Cf,"repeat"),a.fillRect(0,0,r,o)}function cM(n,t){let e=!1,i=0,s=0,r=!1;function o(){if(!t.clientWidth||!t.clientHeight)return;const l=Math.min(2,1800/t.clientWidth,1450/t.clientHeight);n.width=Math.round(n.clientWidth*l),n.height=Math.round(n.clientHeight*l),ul(n,t.clientWidth*l,e,{bg:s,winter:r})}return new ResizeObserver(()=>{cancelAnimationFrame(i),i=requestAnimationFrame(o)}).observe(t),(l,c)=>{e===l&&c.bg===s&&r===c.winter||(e=l,s=c.bg,r=c.winter,o())}}const ts={X:["Комната","#f7eedc"],A:["Спальня","#f6e5d6"],O:["Кухня-гостиная","#f4e3bf"],L:["Гостиная","#f7ebcb"],K:["Кухня","#e3ebd2"],H:["Холл","#eef1e8"],I:["Прихожая","#e5ece5"],T:["Тамбур","#e5ece5"],W:["Санузел","#d9ebf6"],Q:["Ванная","#cbe3f4"],G:["Гардеробная","#ebe2f4"],P:["Кладовая","#ebe4dc"],N:["Кабинет","#dce9e6"],M:["Котельная","#d4e7e2"],U:["Постирочная","#daedef"],R:["Гараж","#e4e6ed"],S:["Лестница","#ecece9"],J:["Детская","#f2dfe5"],Z:["Столовая","#f5e5bb"],F:["Мастерская","#e3e1ef"],B:["Сауна","#edd9c4"]},hM={C:"A",D:"A",E:"A",V:"A",Y:"X",w:"W",h:"H",g:"G",t:"T",p:"P",n:"N",m:"M",l:"L",q:"Q"},Lt=(n,t,e)=>[n,t,e.split(" ")],Rf=(n,t,e,i)=>Lt([t,e,n],[245,355,i,600],"OSK OHK OHW OTW"),Lf=(n,t,e,i=600)=>Lt([t,e,n],[Math.round(i*.44),Math.round(i*.65),i],"XSY XHY XWY"),Pf=Lt([450,660,950],[220,260,390,600,800],"KSW KHW LHA LTA L.."),Df=Lt([450,660,950],[210,285,340,455,600,800],"ASW AHW AHD CHD CPD C.."),uM=Lt([330,530,600,830,1200],[275,390,500,680,800],"AWwMO AHHHO CHHHO CTDDO CTDDO"),If=n=>Lt([300,600],[Math.round(n*.47),n-135,n],"LK LX TX"),Uf=Lt([285,380,530,590,800],[300,410,505,700],"AACCC DHHWW DHHSS DHHSS"),fM={svoi:[Lt([340,550,900],[195,300,410,600],"XWO XHO YHO YTO")],sapfir:[Lt([195,300,410,800],[295,340,440,650,800],"WHSK WHSL WHLL TTLL ..LL"),Lt([200,300,420,800],[220,450,670,800],"WWSA CHHA CCDD ..DD")],individual:[Lt([375,640,820,1200],[300,410,600],"KLLA CLLD CWID")],timba:[Lt([200,310,450,620,650,900],[290,480,750,900],"MMWWAA TTTHSS .OOOOO .OOO.."),Lt([200,320,450,600,650,900],[300,500,700,795,900],"AACCCC WWHHSS GDDDDD .DDDDD .DDD..")],dachnik64:[Lt([400],[400],"X")],family6:[Lt([410,610,870,935,1220,1520],[375,395,510,580,740,950],"LLAACD LLHHHD LLHHHD KMTWEE KMTWEE KMTwEE")],bordomini:[Lt([245,270,420,750],[375,565,750],"KKLL SHHA WWTA"),Lt([185,300,420,750],[375,565,750],"AACC SHHD WWWD")],barn798:[Lt([215,350,410,620,700],[380,520,610,770,980],"KLLLL WHHHS WHSSS TTAAA MMAAA"),Lt([215,280,410,700],[390,610,980],"AACC WHHS GDDD")],bordo:[Lt([300,490,630,680,850],[380,590,650,800],"LLKKK ASHHW ASTTM ASTTM"),Lt([310,440,520,655,850],[380,520,600,800],"AACCC DHHHW DSHHW DSSww")],barn68:[Rf(800,300,500,450),Lf(800,300,500,480)],forester:[Lt([200,350,400,605,650,950],[220,340,610,870],"AAWWCC AAHHCC TLLLLK .LLLL.")],barn611:[Lt([335,550,900],[180,300,410,600],"XWO XHO YHO YTO")],lubimy4:[Pf,Df],cozymini:[Lt([400,480,580,800],[230,275,345,500,700],"ATTM AHHM AHHW OOOW OOOS"),Uf],stupino:[Lt([280,500,610,900],[100,165,245,400,500,700,800],".TTM OTTM OTTW OSHW LSHA LLLA .LL."),Lt([280,500,610,900],[120,180,330,600,700],"AHHW ASHW ASHC ADDC .DD.")],forester2:[Lt([220,340,760,885,1100],[290,500,800,960],"MWAAC TLLHw KLLDD ..L..")],elba:[Lt([225,295,415,515,800],[325,540,900],"MMWAA TTHSS OOOOO"),Lt([280,400,510,800],[345,555,900],"AACC WHHS DDEE")],garage:[Lt([350,575,795,1250,1700],[305,500,800,1e3],"KSMAR KLLAR WLLTR .LL.."),Lt([350,575,795,1250],[300,400,510,800,1e3],"ASGC AHHC AHHD WHHD .NN.")],barnfamily:[Lt([360,570,630,880,1200],[260,450,520,800],"AWMMO AHHHO CHDDO CTDDO")],comfort:[Lt([400,570,800],[315,650,800],"KAA LHW L..")],family5:[Lt([440,650,820,1e3,1200],[380,540,900],"LAACC LHHHW KMwTD")],comfort3:[Lt([460,605,650,1e3],[215,375,610,760],"KWWA KHHA LTHC L...")],cozy2:[Lt([255,340,520,800],[345,550,750,900],"LLLK SHHW AATM AA.."),Lt([255,340,520,800],[345,550,750,900],"AACC SHHG DDHW DD..")],dachnik66:[Lt([165,310,600],[265,440,600],"KKL WHL HH.")],ruza:[Lt([350,570,790,1150],[180,275,465,690,900],"MSWA KSWA KLLA KLLT .LL."),Lt([350,560,790,1150],[230,355,700,900],"ASWC AHHC GHHD .HH.")],family3:[uM],timbaxl:[Lt([195,310,445,575,640,890],[335,565,800,865,1015],"MWWAAA TTHSSS TOOOOO .OOOOO .OOO.."),Lt([195,310,445,575,640,890],[345,565,800,865,1015],"AAACCC WWHSSS QDDGGG .DDGGG .DD...")],lubimy:[Lt([370,555,840],[250,490,600],"KSW LHX L.."),Lt([385,565,840],[220,290,410,515,600],"ASC AHC DHC DPC D..")],comfort4:[Lt([295,415,435,675,850,1e3],[350,570,765,1050],"AAACC. WHHHT. MMMLLL KKKLLL")],house68:[Lt([175,310,410,600],[410,545,620,660,800],"KKAA WHHS MHHS MHHH MM.."),Lt([175,300,410,600],[400,570,800],"AACC WHHS DDDD")],svetly:[Lt([320,400,525,650,725,1100],[240,345,420,515,575,750],"LLWwAA LLHHHA KGGHHC KGGTHC KMMTTC KMMTTC")],ruzamini:[Lt([300,500,700,1e3],[240,405,600,750],"ASWO ALLO TLLO .LL."),Lt([300,495,700,1e3],[235,440,620],"ASWC AHHC G..g")],lubimy3:[Pf,Df],familymini:[Lt([350,510,650,1e3],[190,390,470,750],"AWWO AHHO CHHO CTMO")],family7:[Lt([390,650,720,945,1100,1380],[270,315,500,620,870,950,1100],".OOOAA ROOOAA RMMOGW RCCHHW RCCTTD .CCTTD .CC..D")],dachnik68:[If(600)],barn609:[Lt([170,475,515,813],[125,300,609],"TWWX OOOX OOOY")],favorit:[Lt([425,580,680,850,970],[320,590,665,900],"OAAA. OHHHH OHHH. MWWT."),Lt([425,580,850,970],[315,440,460,590,690,900],"AAC. AHSS AHSS DHHH DHN. DWN.")],comfort2:[Lt([335,400,575,900],[180,305,420,605,750],"KKWA KKHA LLHC LLTC LL..")],sirius:[Lt([300,500,1e3],[160,300],"XWO XTO")],viking:[Lt([210,345,400,500,690,800],[440,625,950],"KKLLLL SHHHT. MWWAA."),Lt([220,310,380,510,700,800],[435,625,950],"AACCCC SHHHP. WWDDD.")],barn795:[Lt([235,310,500,700],[375,570,800,950],"LLLK SHHW AATM AA.."),Lt([235,310,350,500,700],[375,570,800,950],"XXYYY SHHHW DDDDP DD...")],ruza2:[Lt([185,350,565,790,1150],[300,330,440,680,880],"MISWA MKLLA KKLLA KKLLT ..LL."),Lt([350,555,790,1150],[230,355,475,700,900],"ASWC AHHC AHHD GEED .EE.")],lubimy2:[Lt([390,590,900],[245,380,540,650],"KSW LHA LTA L.."),Lt([390,590,900],[240,315,425,550,650],"ASC AHC DHC DPC D..")],family4:[Lt([335,455,565,645,750,990,1500],[265,405,440,595,810],"AWWwMKK AHHHHHL CHGGDDL CHGGDDL CTGGDDL")],greymini:[Lt([365,610,640,790,1200],[335,405,480,655,715,860],"ACCCO AHHHO DHHHO DWWTO DwwTO DwwTM")],dachnik65:[Lt([290,500],[245,400],"XK XH")],barn59:[Lt([300,570,690,900],[295,500],"OXYY OHHW")],family1:[Lt([320,450,530,650,740,1050],[290,435,750],"AMWWKK AHHHLL CCTTLL")],grey:[Lt([280,390,555,595,815,1e3,1060,1160,1450],[365,565,725,940],"AALLLLLCC WHLLLLLhw DDTUUMMEE DDTGGMMEE")],cozy:[Lt([395,575,800],[155,270,355,475,515,660,850,950],".TM KTM KHW KHW LHW LHS LLS LL."),Uf],barn:[Rf(900,370,570,460),Lf(900,365,550)],dachnikm:[Lt([290,600],[95,180,265,600],"WS WT OT OO"),Lt([255,500,575],[95,195,600],"HSS HHH AAA")],family2:[Lt([335,530,835,1200],[275,355,475,535,800],"AWCO AHCO DHHO DTMO DTMO")],house66:[Lt([175,310,600],[230,415,440,600],"KKL WHL SHL SH."),Lt([195,300,600],[420,600],"AAC SHH")],sirius73:[Lt([225,730],[170,320],"WO HO")],barn69:[Lt([310,510,900],[180,300,400,600],"OWX OHX OHY .HY")],dachnik67:[If(500)],bordo2:[Lt([345,535,610,795,900],[410,620,770,1e3],"KLLLL WHHSS GTHAA MTTAA"),Lt([345,430,530,630,900],[300,430,645,1e3],"AGGGC AHHHC WHHSS DDEEE")]},fh="0123456789abcdefghijklmnopqrstuv",fl=24,qa=n=>[...new Set(n)].sort((t,e)=>t-e),Dr=n=>[...new Set(n.join(""))].filter(t=>t!=="."),dh=n=>Array.from(n[0],(t,e)=>n.map(i=>i[e]).join("")),dM=(n,t)=>t?[n.y,n.x,dh(n.rows)]:[n.x,n.y,n.rows],Oo=n=>!!n&&n!==".";function Yh(n,t,e,i){function s(r,o){const a=[0],l=[];for(let c=0;c<o.length;c++)o[c]!==l.at(-1)?(a.push(r[c+1]),l.push(o[c])):a[a.length-1]=r[c+1];return[a,l]}return[t,e]=s(t,e),[n,e]=s(n,dh(e)),{x:n,y:t,rows:dh(e),labels:Object.fromEntries(Dr(e).map(r=>[r,i[r]]))}}function ph([n,t,e]){const i=Dr(e),s=Object.fromEntries(i.map((r,o)=>[fh[o],hM[r]||r]));return Yh([0,...n],[0,...t],e.map(r=>Array.from(r,o=>o==="."?o:fh[i.indexOf(o)]).join("")),s)}function po(n){return n.custom?Array.from({length:n.floorCount},()=>ph([[n.custom.width],[n.custom.depth],["X"]])):fM[n.id].map(ph)}const Nf=(n,t)=>n.findIndex(e=>e>t)-1;function Xd(n,t,e){const i=t.slice(0,-1).map(s=>Nf(n.x,s));return e.slice(0,-1).map(s=>i.map(r=>n.rows[Nf(n.y,s)][r]).join(""))}function pM(n,t){if(n.x.at(-1)!==t.x.at(-1)||n.y.at(-1)!==t.y.at(-1))return!1;const e=qa([...n.x,...t.x]),i=qa([...n.y,...t.y]),s=r=>Xd(r,e,i).join("").replace(/[^.]/g,"#");return s(n)===s(t)}function qd(n){const t=n.map(i=>[...i]),e=new Set;for(let i=0;i<t.length;i++)for(let s=0;s<t[i].length;s++){const r=t[i][s];if(!Oo(r))continue;if(e.has(r))return!1;e.add(r);const o=[[s,i]];for(;o.length;){const[a,l]=o.pop();t[l]?.[a]===r&&(t[l][a]=null,o.push([a+1,l],[a-1,l],[a,l+1],[a,l-1]))}}return!0}function jd(n,t){const{x:e,y:i,rows:s,labels:r}=n,o=a=>Array.isArray(a)&&a.length>=2&&a.length<=64&&a[0]===0&&a.every((l,c)=>Number.isInteger(l)&&(!c||l>a[c-1]));return o(e)&&o(i)&&Array.isArray(s)&&s.length===i.length-1&&s.every(a=>typeof a=="string"&&a.length===e.length-1&&/^[.0-9a-v]+$/.test(a))&&Dr(s).length<=fl&&Dr(s).every(a=>typeof r[a]=="string"&&Object.hasOwn(ts,r[a]))&&pM(n,t)&&qd(s)}function Of(n,t,e){const i=(r,o)=>r.map(a=>Math.round(a*o/r.at(-1))),s={...n,x:i(n.x,t),y:i(n.y,e)};return jd(s,ph([[t],[e],["X"]]))?s:null}function Zh(n,t){n.rows.forEach((e,i)=>Array.from(e,(s,r)=>{Oo(s)&&t(s,n.x[r],n.y[i],n.x[r+1],n.y[i+1])}))}function Ki(n){const t={};return Zh(n,(e,i,s,r,o)=>{const a=t[e]??={id:e,kind:n.labels[e],area:0,score:0};a.area+=(r-i)*(o-s)}),n.rows.forEach((e,i)=>Array.from(e,(s,r)=>{if(!Oo(s))return;const o=t[s],a=n.x[r],l=n.y[i];let c=e.length;for(let h=i;h<n.rows.length&&n.rows[h][r]===s;h++){let u=r;for(;u<c&&n.rows[h][u]===s;)u++;c=u;const p=n.x[u]-a,m=n.y[h+1]-l,g=p*m*Math.min(p/m,1.8,m/p*3);g>o.score&&Object.assign(o,{x:a,y:l,w:p,h:m,score:g})}})),Object.values(t)}function Xi(n){const t=[];for(const e of[0,1]){const[i,s,r]=dM(n,e);for(let o=0;o<i.length;o++){let a;for(let l=0;l<r.length;l++){const c=r[l][o-1]||".",h=r[l][o]||".";if(c===h){a=null;continue}const u=!Oo(c)||!Oo(h);let p=o,m=o;for(;p>0&&r[l][p-1]===c;)p--;for(;m<r[l].length&&r[l][m]===h;)m++;const g=Math.min(i[o],i[p]+75),_=Math.max(i[o],i[m]-75);a&&a.a===c&&a.b===h?(a.end=s[l+1],a.low=Math.max(a.low,g),a.high=Math.min(a.high,_)):(a={axis:e,pos:i[o],start:s[l],end:s[l+1],outer:u,a:c,b:h,low:g,high:_},t.push(a))}}}return t}function Yd(n,t,e,i,s){const r=t?n.x:qa([...n.x,e]),o=t?qa([...n.y,e]):n.y;if(r.length>64||o.length>64)return n;const a=Xd(n,r,o).map((l,c)=>Array.from(l,(h,u)=>t?s(h,o[c],r[u]):s(h,r[u],o[c])).join(""));return qd(a)?Yh(r,o,a,i):n}function Ea(n,t,e){if(t.outer)return t;const i=Xi(n).filter(l=>!l.outer&&l.axis===t.axis&&l.pos===t.pos),s=i.findIndex(l=>l.start===t.start);if(s<0)return t;let r=s,o=s;for(;r>0&&i[r-1].end===i[r].start;)r--;for(;o<i.length-1&&i[o].end===i[o+1].start;)o++;const a=e?i.slice(r,o+1):[i[s]];return{...i[s],chain:a,joined:o>r,low:Math.max(...a.map(l=>l.low)),high:Math.min(...a.map(l=>l.high))}}function Ff(n,t,e){if(t.outer||!Number.isFinite(e))return n;const i=Math.max(t.low,Math.min(t.high,Math.round(e)));if(t.pos===i)return n;const s=Math.min(i,t.pos),r=Math.max(i,t.pos);return Yd(n,t.axis,i,n.labels,(o,a,l)=>{if(a<s||a>=r)return o;const c=(t.chain||[t]).find(h=>l>=h.start&&l<h.end);return c&&(o===c.a||o===c.b)?i>t.pos?c.a:c.b:o})}function mM(n,t,e,i="X"){const s=Ki(n).find(u=>u.id===t),r=Object.keys(n.labels);if(!s||r.length>=fl||!Object.hasOwn(ts,i))return null;const o=[...fh].find(u=>!r.includes(u)),a=e?s.y:s.x,l=e?s.h:s.w;if(l<150)return null;const c=Math.round(a+l/2),h=Yd(n,e,c,{...n.labels,[o]:i},(u,p)=>u===t&&p>=c?o:u);return h===n?null:{grid:h,next:o}}function gM(n,t,e){return Xi(n).some(i=>!i.outer&&(i.a===t&&i.b===e||i.a===e&&i.b===t))?Yh(n.x,n.y,n.rows.map(i=>i.replaceAll(t,e)),n.labels):n}const In=n=>String(+(n/100).toFixed(2)).replace(".",","),Ri=n=>String(+(n/1e4).toFixed(2)).replace(".",",")+" м²",Zd=n=>Ki(n).reduce((t,e)=>t+e.area,0);function _M(n){const t=n.map(({x:e,y:i,rows:s,labels:r})=>[e,i,s,Dr(s).map(o=>r[o]).join("")]);return btoa(JSON.stringify(t)).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function vM(n,t){try{if(!t||t.length>24e3||!/^[a-zA-Z0-9_-]+$/.test(t))return null;const e=JSON.parse(atob(t.replaceAll("-","+").replaceAll("_","/"))),i=po(n);if(!Array.isArray(e)||e.length!==i.length)return null;const s=e.map(([r,o,a,l])=>{if(typeof l!="string"||l.length>fl)throw Error();const c=Object.fromEntries(Dr(a).map((h,u)=>[h,l[u]]));return{x:r,y:o,rows:a,labels:c}});return s.every((r,o)=>jd(r,i[o]))?s:null}catch{return null}}const Kd={width:900,depth:600,levels:1,roof:0,windows:0,porch:0,terrace:0},xM={roof:[["Барн","barn"],["Двускатная","dachnik68"],["Вальмовая","bordo"],["Плоская","sirius"],["Поперечная","individual"]],windows:[["Панорамные","barn798"],["Классика","svoi"],["Узкие","grey"],["В пол","barnfamily"]],porch:[["Без навеса"],["Крыльцо","individual"],["С козырьком","barn68"],["Веранда","dachnik64"],["Терраса","barn611"]],terrace:[["Нет"],["Слева","timba"],["Справа","sapfir"]]};function Kh(n){return"my"+[n.width/50,n.depth/50,n.levels,n.roof,n.windows,n.porch,n.terrace].map(t=>t.toString(36)).join("")}function Jh(n){if(!/^my[8-s][8-s][12][0-4][0-3][0-4][0-2]$/.test(n))return null;const[t,e,i,s,r,o,a]=[...n.slice(2)].map(k=>parseInt(k,36)),l=t*50,c=e*50,h=l/100,u=c/100,p=i===2,m={width:l,depth:c,levels:i,roof:s,windows:r,porch:o,terrace:a},g=["gable","gable","hip","flat","cross"][s],_=s===3?.18:Math.min(3.35,(s===4?u:s===2?Math.min(h,u):h)*[.27,.31,.25,0,.24][s]),d=p?s<2?5.25:6.25:3.52,f=["f","w","r","v"][r],x=h<5?18:23,y=(k,G=x)=>k+G+k+(100-G),v=p?"/"+y(r===0&&s<2?"t":f):"",T=y(r===2?"r":"w",25)+(p?"/"+y("w",25):""),C=f+x+"d50"+f+(100-x)+v,A=y(r===0&&!p?"p":f)+v,D=Es(h,u,g,d,_,[C,T,A,T],0,0,{tight:s===0}),b=[ce(0,0,Math.min(2.15,h),.92,"open")];o===1&&(b[0]=ce(0,0,Math.min(3.75,h),1.85,"truss")),o===2&&(b[0]=ce(0,0,2.52,1.58,"shed")),o===3&&(b[0]=ce(0,0,h,2,s<2&&!p?"span":"shed",0,{bars:!0,truss:s<2&&!p})),o===4&&(b[0]=ce(0,0,h,3,"open",0,{wide:!0})),a&&b.push(ce(a===1?3:1,0,Math.min(u,6),2.75,"shed",0,{screen:!0}));const S=jt(D,"barn",b,{angle:.56});Ai[n]=S;const U={...Zi,roof:["seam",4],guard:!1};return{id:n,custom:m,name:"Свой дом",file:"Studio-"+n,dimensions:In(l)+"×"+In(c),area:Ri(l*c*i),floors:p?"2 этажа":"1 этаж",floorCount:i,bedrooms:"Свой проект",trim:"Антрацит",zones:{front:"Передняя и задняя",side:"Боковые стены"},plans:[],planNames:[],views:[],start:U,design:S,camera:S.camera,url:"https://ddomst.ru/projects"}}const MM=[["sapfir","dom-karkasnyi-8x8-sapfir","Сапфир","8×8",127.2,2,3,2,4],["individual","dom-karkasnyi-6x12-individualnyi","Индивидуальный","6×12",74.2,1,3,1,4],["timba","dom-karkasnyi-9x9-timba","Тимба","9×9",149,2,5,2,4],["dachnik64","dom-karkasnyi-6x4-dacnik","Дачник","6×4",22.06,1,1,1,4],["family6","dom-karkasnyi-152x14-semeinyi-6","Семейный-6","15,2×14",157.4,1,4,1,4],["bordomini","dom-karkasnyi-75x75-bordo-mini","Бордо мини","7,5×7,5",103.8,2,4,2,4],["barn798","dom-karkasnyi-7x98-barn","Барн","7×9,8",117.8,2,4,2,4],["bordo","dom-karkasnyi-85x80-bordo","Бордо","8,5×8",134.1,2,4,2,4],["barn68","dom-karkasnyi-6x8-barn","Барн","6×8",76.7,2,3,2,4],["forester","dom-karkasnyi-95x85-forester","Форестер","9,5×8,5",72.6,1,2,1,4],["barn611","dom-karkasnyi-6x11-barn","Барн","6×11",62.3,1,2,1,4],["lubimy4","dom-karkasnyi-8x95-liubimyi-4","Любимый-4","8×9,5",130,2,4,2,4],["cozymini","dom-karkasnyi-7x8-uiutnyi-mini","Уютный мини","7×8",99.7,2,4,2,4],["stupino","dom-karkasnyi-8x9-stupino","Ступино","8×9",140.3,2,4,2,4],["forester2","dom-karkasnyi-110x110-forester-2","Форестер-2","11×11",111.9,1,3,2,4,["План","Объёмный план"]],["elba","dom-karkasnyi-8x9-elba","Эльба","8×9",146.6,2,5,2,4],["garage","dom-karkasnyi-10x21-s-garazom-i-terrasoi","С гаражом и террасой","10×21",269.9,2,5,2,4],["barnfamily","dom-karkasnyi-15x8-barn-semeinyi","Барн — Семейный","15×8",120,1,3,1,3],["comfort","dom-karkasnyi-75x8-komfortnyi","Комфортный","7,5×8",48.3,1,1,1,4],["family5","dom-karkasnyi-9x15-semeinyi-5","Семейный-5","9×15",125.9,1,3,1,4],["comfort3","dom-karkasnyi-85x10-komfortnyi-3-s-terrasoi","Комфортный-3 с террасой","8,5×10",94.05,1,2,1,4],["cozy2","dom-karkasnyi-80x90-uiutnyi-2","Уютный-2","8×9",123.6,2,4,2,4],["dachnik66","dom-karkasnyi-6x6-dacnik","Дачник","6×6",31.77,1,1,1,4],["ruza","dom-karkasnyi-140x90-ruza","Руза","14×9",189,2,4,2,4],["family3","dom-karkasnyi-15x8-semeinyi-3","Семейный-3","15×8",115.8,1,3,2,4,["Вариант 1","Вариант 2"]],["timbaxl","dom-karkasnyi-89x1015-timba-xl","Тимба XL","8,9×10,15",161.4,2,4,2,4],["lubimy","dom-karkasnyi-6x84-liubimyi","Любимый","6×8,4",85.24,2,4,2,4],["comfort4","dom-karkasnyi-10x11-komfortnyi-4","Комфортный-4","10×11",100.5,1,2,1,4],["house68","dom-karkasnyi-6x8","Каркасный дом","6×8",82.7,2,4,2,4],["svetly","dom-karkasnyi-11x75-svetlyi","Светлый","11×7,5",90.5,1,2,2,4,["План","Объёмный план"]],["ruzamini","dom-karkasnyi-75x10-ruza-mini","Руза-мини","7,5×10",132.9,2,3,2,4],["lubimy3","dom-karkasnyi-8x95-liubimyi-3","Любимый-3","8×9,5",136,2,4,2,4],["familymini","dom-karkasnyi-125x75-semeinyi-mini","Семейный мини","12,5×7,5",89,1,2,1,4],["family7","dom-karkasnyi-138x110-semeinyi-7","Семейный-7","13,8×11",126.5,1,3,1,4],["dachnik68","dom-karkasnyi-6x8-dacnik","Дачник","6×8",44.2,1,1,1,4],["svoi","dom-karkasnyi-6x9-dlia-svoix","для СВОих","6×9",52,1,2,1,4],["barn609","dom-karkasnyi-609x1023-barn","Барн","6,09×10,23",54.2,1,2,1,4],["favorit","dom-karkasnyi-97x90-favorit","Фаворит","9,7×9",138.5,2,4,2,4],["comfort2","dom-karkasnyi-75x9-komfortnyi-2","Комфортный-2","7,5×9",60.95,1,2,1,4],["sirius","dom-karkasnyi-3x10-sirius","Сириус","3×10",25.1,1,1,1,1],["viking","dom-karkasnyi-8x95-viking","Викинг","8×9,5",131.3,2,4,2,4],["barn795","dom-karkasnyi-7x95-barn","Барн","7×9,5",110.4,2,3,2,4],["ruza2","dom-karkasnyi-146x91-ruza-2","Руза-2","14,6×9,1",201,2,5,2,4],["lubimy2","dom-karkasnyi-65x90-liubimyi-2","Любимый-2","6,5×9",99.2,2,4,2,4],["family4","dom-karkasnyi-15x81-semeinyi-4","Семейный-4","15×8,1",115.6,1,3,1,4],["greymini","dom-karkasnyi-15x86-grei-mini","Грей мини","15×8,6",118.4,1,3,1,4],["dachnik65","dom-karkasnyi-6x5-dacnik","Дачник","6×5",27.38,1,1,1,4],["barn59","dom-karkasnyi-50x90-barn-odnoetaznyi","Барн","5×9",38.6,1,2,1,4],["family1","dom-karkasnyi-135x75-semeinyi-1","Семейный-1","13,5×7,5",99.7,1,2,1,4],["grey","dom-karkasnyi-145x94-grei","Грей","14,5×9,4",116.6,1,4,1,4],["cozy","dom-karkasnyi-80x95-uiutnyi","Уютный","8×9,5",107,2,3,2,4],["barn","dom-karkasnyi-6x9-barn","Барн","6×9",96.1,2,3,2,4],["dachnikm","dom-karkasnyi-60x60-dacnik-m","Дачник-М","6×6",57.56,2,2,2,4],["family2","dom-karkasnyi-15x8-semeinyi-2","Семейный-2","15×8",115.9,1,3,1,4],["house66","dom-karkasnyi-6x6","Каркасный дом","6×6",60.7,2,2,2,4],["sirius73","dom-karkasnyi-73x58-s-terrasoi-sirius","Сириус с террасой","7,3×5,8",38.25,1,1,2,1,["План","Объёмный план"]],["barn69","dom-karkasnyi-60x90-barn-odnoetaznyi","Барн","6×9",47.08,1,2,1,4],["dachnik67","dom-karkasnyi-6x7-dacnik","Дачник","6×7",38.17,1,1,1,4],["bordo2","dom-karkasnyi-100x95-bordo-2","Бордо-2","10×9,5",182.2,2,5,2,4]],ve={barn:{id:"barn",name:"Барн",dimensions:"6×9",area:"96,1 м²",floors:"2 этажа",bedrooms:"3 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-6x9-barn",cover:"projects/barn.webp",plans:["plan-1.jpg","plan-2.jpg"],file:"Barn-6x9",start:Zi,inserts:!0,trim:"Чёрные",camera:{angle:-.982,pitch:.156,target:2.98,minHeight:11.82,extent:9.12}},svoi:{id:"svoi",name:"для СВОих",dimensions:"6×9",area:"52 м²",floors:"1 этаж",bedrooms:"2 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-6x9-dlia-svoix",cover:"projects/svoi.webp",plans:["plan-svoi.jpg"],file:"Svoi-6x9",inserts:!1,trim:"Белые",start:{...Zi,front:["siding",2],side:["siding",2],uniform:!0,roof:["shingle",4],windows:["pvc",0],soffits:["perforated",0],base:["stone",4],porch:["timber",4],guard:!1,trim:!0},camera:{angle:-.785,pitch:.176,target:2.25,minHeight:9.94,extent:7.7}},timbaxl:{id:"timbaxl",name:"Тимба XL",dimensions:"8,9×10,15",area:"161,4 м²",floors:"2 этажа",bedrooms:"4 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-89x1015-timba-xl",cover:"projects/timbaxl.webp",plans:["plan-timba-1.jpg","plan-timba-2.jpg"],file:"Timba-XL",inserts:!1,trim:"Белые",zones:{front:"Первый этаж",side:"Второй этаж"},start:{...Zi,front:["brick",0],side:["siding",5],roof:["tile",4],windows:["pvc",0],soffits:["perforated",0],base:["brick",10],porch:["timber",0],guard:!1,trim:!0,carport:!0},camera:{angle:.33,pitch:.156,target:3.34,minHeight:12.4,extent:10.46,width:22.3}}},yM={slate:["brick",9,4],coffee:["timber",4,4],ash:["brick",9,4,!1,["siding",6]],red:["siding",12,4],blue:["siding",13,4],azure:["siding",17,6],yellow:["siding",15,4],teal:["siding",14,4],orange:["siding",16,4],sand:["timber",7,6],cream:["siding",1,6],ivory:["brick",6,6,!0],granite:["brick",7,6,!0],latte:["brick",8,6,!0],sage:["siding",10,4],tan:["brick",0,4],dust:["siding",11,4],ice:["siding",6,4],barn:["plank",1,4,!0,["metal",4]],whitebarn:["plank",6,5,!0,["metal",5]],blackbarn:["plank",2,5,!0,["metal",5]],modular:["plank",11,5,!0,["metal",5]],modern:["plank",2,5,!0,["metal",5]],graphite:["siding",5,4],cedar:["timber",2,4],half:["siding",0,6,!0],brick:["brick",2,4],contrast:["siding",0,4,!0,["timber",3]]},kf=(n,t)=>Array.from({length:n},(e,i)=>t+(i+1)+".webp");for(const[n,t,e,i,s,r,o,a,l,c]of MM){const h="houses/"+n;if(!Object.hasOwn(ve,n)){const p=Ai[n],[m,g,_,d=!1,f]=yM[p.finish],x=[m,g],y={...Zi,front:x,side:f||x,uniform:!f,roof:[p.blocks[0].tight?"seam":p.blocks[0].roof==="flat"?"metal":"tile",_],windows:["pvc",d?3:0],soffits:["perforated",d?4:0],base:["stone",4],porch:["timber",d?4:7],guard:!1,trim:!0,rail:!p.decks[0]?.wide};ve[n]={id:n,name:e,dimensions:i,area:String(s).replace(".",",")+" м²",floors:r===2?"2 этажа":"1 этаж",bedrooms:o+(o===1?" спальня":o===5?" спален":" спальни"),cover:h+".webp",plans:kf(a,h+"-p"),file:n,url:"https://ddomst.ru/projects/"+t,trim:d?"Антрацит":"Белые",zones:p.storeys?{front:"Первый этаж",side:"Второй этаж"}:{front:"Передняя и задняя",side:"Боковые стены"},start:y,design:p,camera:p.camera}}const u=ve[n];u.views=kf(l,h+"-v"),u.planNames=c||(a===2?["1 этаж","2 этаж"]:["План"]),u.areaValue=s,u.floorCount=r,u.beds=o,n.startsWith("sirius")&&(u.plans.push(...u.views),u.planNames=[...u.planNames,"План с мебелью"],u.views=[])}const Ir=n=>n.name+" "+n.dimensions+" м",Vo=n=>[n.area,n.floors,n.bedrooms],Fo=ve.barn;function Qh(n,t,e=!1,i,s=null,r=""){const o=s?"~f"+_M(s):"",a=r?"~e"+r:"";return(n===Fo?"":n.id+"-")+Ls(t)+gc(i)+(e?"~v":"")+o+a}function es(n){n==="create"&&(n=Kh(Kd)+"~eb");const t=n.match(/~e([b12])$/)?.[1];t&&(n=n.slice(0,-3));const[e,i,...s]=n.split("~f");if(s.length)return null;n=e;const r=n.endsWith("~v"),o=(r?n.slice(0,-2):n).split("~p");if(o.length>2)return null;const a=o[0],l=a.indexOf("-"),c=Object.hasOwn(ve,a)||a.startsWith("my")&&l<0,h=c?a:l<0?Fo.id:a.slice(0,l),u=Object.hasOwn(ve,h)?ve[h]:Jh(h);if(!u)return null;const p=c?{...u.start}:rM(a.slice(l+1),u.start);if(!p)return null;const m={project:u,settings:p};if(i!==void 0){const g=vM(u,i);if(!g)return null;m.plans=g}if(t){if(t==="b"?!u.custom:Number(t)>u.floorCount)return null;m.view=t}return r&&(m.evening=!0),o.length===2&&(m.plot=zp(h,o[1]),!m.plot)?null:m}const sc="#263e39",rc="#087855";function mh(n){return n.axis?[n.start,n.pos,n.end,n.pos]:[n.pos,n.start,n.pos,n.end]}function gh(n,t="",e=null,i=!1){const s=n.x.at(-1),r=n.y.at(-1),o=Math.max(570,s,r)/900,a=64*o,l=9*o,c=15*o,h=['<svg xmlns="http://www.w3.org/2000/svg" class="blueprint" role="group" aria-label="Схема этажа" viewBox="'+[-a,-a,s+a*1.35,r+a*1.35].join(" ")+'" font-family="Onest Variable, Arial, sans-serif">'],u=(d,f,x,y="")=>'<path d="M'+d[0]+" "+d[1]+"L"+d[2]+" "+d[3]+'" stroke="'+f+'" stroke-width="'+x+'" '+y+"/>";function p(d,f){h.push('<g transform="'+f+'" stroke="#739187" stroke-width="'+o*1.3+'">','<path d="M0 0H'+d+"M0 "+-12*o+"v"+24*o+"M"+d+" "+-12*o+"v"+24*o+'"/>','<rect x="'+(d/2-o*59)+'" y="'+-17*o+'" width="'+o*118+'" height="'+o*34+'" fill="#eff5f1" rx="'+11*o+'" stroke="none"/>','<text text-anchor="middle" x="'+d/2+'" y="'+8*o+'" font-size="'+o*23+'" fill="#436459" stroke="none" font-weight="570">'+In(d)+" м</text></g>")}p(s,"translate(0 "+-37*o+")"),p(r,"translate("+-37*o+" "+r+") rotate(-90)");const m=Ki(n),g={};Zh(n,(d,f,x,y,v)=>g[d]=(g[d]||"")+"M"+f+" "+x+"H"+y+"V"+v+"H"+f+"Z");for(const[d,f]of m.entries()){const[x,y]=ts[f.kind],v=t===f.id,T=x+" · "+Ri(f.area);h.push('<path d="'+g[f.id]+'" fill="'+(v?"#c2ebd5":y)+'" data-room="'+f.id+'" '+(i?'role="button" tabindex="0" aria-label="'+T+'" aria-pressed="'+v+'"':"")+"><title>"+T+"</title></path>");const C=f.x+f.w/2,A=f.y+f.h/2,D=Math.min((i&&globalThis.innerWidth<590?30:24)*o,f.h*.3,(f.w-19*o)/(Math.max(7,x.length)*.56)),b=D<15*o,S=b?Math.min(25*o,f.w*.43,f.h*.4):D;h.push('<g pointer-events="none" text-anchor="middle" transform="translate('+C+" "+A+')" fill="'+(v?"#00593f":sc)+'" font-size="'+S+'">'),b?h.push('<text y="'+S*.32+'" font-weight="680">'+(d+1)+"</text>"):h.push('<text y="'+-S*.28+'" font-weight="650">'+x+'</text><text y="'+S*1.02+'" font-size="'+S*.91+'" opacity=".85">'+Ri(f.area)+"</text>"),h.push("</g>")}const _=Xi(n);for(const d of _)h.push(u(mh(d),sc,d.outer?c:l,'stroke-linecap="square" pointer-events="none"'));if(i)for(const[d,f]of _.entries()){if(f.outer)continue;const x=mh(f),y=(x[0]+x[2])/2,v=(x[1]+x[3])/2,T=e&&e.axis===f.axis&&e.pos===f.pos&&(e.chain||[e]).some(A=>A.start===f.start),C=T?rc:"#668b7d";h.push('<g data-wall="'+d+'" role="button" tabindex="0" aria-label="Перегородка '+In(f.end-f.start)+' м" class="'+(f.axis?"across":"upright")+'">',u(x,"transparent",42*o),u(x,T?"#04965b":sc,T?l*1.48:l)),f.end-f.start>=52*o&&h.push('<g transform="translate('+y+" "+v+") rotate("+(f.axis?90:0)+") scale("+o+')">','<rect x="-20" y="-13" width="40" height="26" rx="12" stroke="'+C+'" fill="'+(T?rc:"white")+'" stroke-width="2"/>','<path d="M-5 -5L-11 0L-5 5M5 -5L11 0L5 5" stroke="'+(T?"white":rc)+'" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'),h.push("</g>")}return h.push("</svg>"),h.join("")}const zf={type:"change"},tu={type:"start"},Jd={type:"end"},Ta=new sl,Hf=new Si,bM=Math.cos(70*$a.DEG2RAD),ke=new $,fn=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},oc=1e-6;class SM extends bg{constructor(t,e=null){super(t,e),this.state=me.NONE,this.target=new $,this.cursor=new $,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vr.ROTATE,MIDDLE:vr.DOLLY,RIGHT:vr.PAN},this.touches={ONE:fr.ROTATE,TWO:fr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new $,this._lastQuaternion=new As,this._lastTargetPosition=new $,this._quat=new As().setFromUnitVectors(t.up,new $(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new tf,this._sphericalDelta=new tf,this._scale=1,this._panOffset=new $,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new $,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=EM.bind(this),this._onPointerDown=wM.bind(this),this._onPointerUp=TM.bind(this),this._onContextMenu=IM.bind(this),this._onMouseWheel=RM.bind(this),this._onKeyDown=LM.bind(this),this._onTouchStart=PM.bind(this),this._onTouchMove=DM.bind(this),this._onMouseDown=AM.bind(this),this._onMouseMove=CM.bind(this),this._interceptControlDown=UM.bind(this),this._interceptControlUp=NM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zf),this.update(),this.state=me.NONE}update(t=null){const e=this.object.position;ke.copy(e).sub(this.target),ke.applyQuaternion(this._quat),this._spherical.setFromVector3(ke),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=fn:i>Math.PI&&(i-=fn),s<-Math.PI?s+=fn:s>Math.PI&&(s-=fn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ke.setFromSpherical(this._spherical),ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=ke.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new $(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new $(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ta.origin.copy(this.object.position),Ta.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ta.direction))<bM?this.object.lookAt(this.target):(Hf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ta.intersectPlane(Hf,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>oc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>oc||this._lastTargetPosition.distanceToSquared(this.target)>oc?(this.dispatchEvent(zf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?fn/60*this.autoRotateSpeed*t:fn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ke.setFromMatrixColumn(e,0),ke.multiplyScalar(-t),this._panOffset.add(ke)}_panUp(t,e){this.screenSpacePanning===!0?ke.setFromMatrixColumn(e,1):(ke.setFromMatrixColumn(e,0),ke.crossVectors(this.object.up,ke)),ke.multiplyScalar(t),this._panOffset.add(ke)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;ke.copy(s).sub(this.target);let r=ke.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function wM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function EM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function TM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jd),this.state=me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function AM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=me.DOLLY;break;case vr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}break;case vr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(tu)}function CM(n){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function RM(n){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(n.preventDefault(),this.dispatchEvent(tu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Jd))}function LM(n){this.enabled!==!1&&this._handleKeyDown(n)}function PM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case fr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=me.TOUCH_ROTATE;break;case fr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case fr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=me.TOUCH_DOLLY_PAN;break;case fr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(tu)}function DM(n){switch(this._trackPointer(n),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=me.NONE}}function IM(n){this.enabled!==!1&&n.preventDefault()}function UM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function NM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function OM(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Fe;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m])}if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0;const u=[];for(let p=0;p<n.length;++p){const m=n[p].index;for(let g=0;g<m.count;++g)u.push(m.getX(g)+h);h+=n[p].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Bf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){const m=[];for(let _=0;_<o[h].length;++_)m.push(o[h][_][p]);const g=Bf(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Bf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new On(o,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let p=0,m=h.count;p<m;p++)for(let g=0;g<e;g++){const _=h.getComponent(p,g);a.setComponent(p+u,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const FM=new Ns;function as(){const n=new Be,t=new Map;function e(u,p={}){return p.map||Object.keys(p).length?new Lr({color:u,...p}):(t.has(u)||t.set(u,new Lr({color:u})),t.get(u))}function i(u,p=0,m=0,g=0,_=0){const d=new Be;return u.add(d),d.position.set(p,m,g),d.rotation.y=_,d}function s(u,p,m,g=0,_=0,d=0){const f=new Ie(p,typeof m=="string"?e(m):m);return f.position.set(g,_,d),u.add(f),f}function r(u,p,m,g,_,d,f,x){const y=s(u,FM,p,m,g,_);return y.scale.set(d,f,x),y}function o(u,p,m,g,_,d,f,x,y){const v=r(u,p,(m+_)/2,(g+d)/2,f,Math.hypot(m-_,g-d),x,y);return v.rotation.z=Math.atan2(d-g,_-m),v}function a(u,p,m,g,_,d,f,x,y,v=10){const T=new $(d-m,f-g,x-_),C=s(u,new Di(y,y,T.length(),v),p,(m+d)/2,(g+f)/2,(_+x)/2);return C.quaternion.setFromUnitVectors(new $(0,1,0),T.normalize()),C}function l(u,p,m,g,_=(d,f)=>[d/2.4,f/2.4]){const d=[],f=[],x=[];m.forEach(([v,T],C)=>{d.push(v,T,g),f.push(..._(v,T)),C>=2&&x.push(0,C-1,C)});const y=new Fe;return y.setAttribute("position",new ae(d,3)),y.setAttribute("uv",new ae(f,2)),y.setIndex(x),y.computeVertexNormals(),s(u,y,p)}function c(u,p,m,g,_,d,f,x){return l(u,p,[[m,_],[g,_],[g,d],[m,d]],f,x)}function h(u=n){u.updateWorldMatrix(!0,!0);const p=new Map,m=new Be;return u.traverse(g=>{if(!g.isMesh)return;const _=g.material;p.has(_)||p.set(_,[]);let d=g.geometry;d=d.index?d.toNonIndexed():d.clone(),d.applyMatrix4(g.matrixWorld),p.get(_).push(d)}),p.forEach((g,_)=>{const d=new Ie(OM(g),_);d.castShadow=d.receiveShadow=!_.transparent,m.add(d),g.forEach(f=>f.dispose())}),m}return{root:n,material:e,group:i,add:s,box:r,beam:o,pole:a,polygon:l,panel:c,batch:h}}function dl(n){return new Pi({uniforms:{panorama:{value:n},dusk:{value:0}},vertexShader:`
      varying vec3 pos;
      varying vec3 norm;
      varying vec2 coord;
      void main(){
        vec4 v=modelMatrix*vec4(position,1.);
        pos=v.xyz;
        norm=mat3(modelMatrix)*normal;
        coord=uv;
        gl_Position=projectionMatrix*viewMatrix*v;
      }`,fragmentShader:`
      uniform sampler2D panorama;
      uniform float dusk;
      varying vec3 pos;
      varying vec3 norm;
      varying vec2 coord;
      void main(){
        vec3 cam=normalize(pos-cameraPosition);
        vec3 n=normalize(norm);
        vec3 r=reflect(cam,n);
        vec2 uv=vec2(atan(r.z,r.x)*.15915494+.54,asin(clamp(r.y+.04,-1.,1.))*.31830989+.555);
        vec3 trees=texture2D(panorama,uv,-2.0).rgb;
        trees=pow(trees,vec3(1.22));
        trees=mix(trees,vec3(.19,.28,.46),.065+.18*coord.y);
        float farView = 1.-max(0.,dot(n,-cam));
        float u=coord.x+.016*sin(coord.y*2.+1.);
        float d=abs(u-.48);
        float shade=smoothstep(.15,.168,d);
        float wave=sin(u*71.+sin(u*52.)*1.6)*.27+sin(u*153.)*.137+.72;
        float edge=smoothstep(.0,.13,min(min(coord.y,1.-coord.y),min(coord.x,1.-coord.x)));
        vec3 curtain=mix(vec3(.026,.029,.035),vec3(.38,.343,.303)*wave,shade);
        vec3 color=curtain*(.3+.38*edge)+trees*vec3(.34,.43,.58)*(.7+farView);
        color+=vec3(.016,.03,.046)*(.5+coord.y)+.05*farView;
        vec3 ambient=vec3(.26,.12,.038)+vec3(.93,.51,.145)*wave;
        vec3 lamp=mix(vec3(.91,.48,.155),ambient,shade);
        lamp*=.51+.48*edge+.24*coord.y;
        color=mix(color,lamp+trees*.13,dusk);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`})}function kM(n){const t=new hl({alpha:!0,antialias:!0}),e=new rl,i=new ll(-1,1,1,-1,.1,180),s=t.domElement;t.setPixelRatio(Math.min(2,window.devicePixelRatio)),s.setAttribute("aria-label","Объёмный план этажа. Потяните, чтобы повернуть."),n.append(s);const r=new SM(i,s);i.position.set(13,25,20),r.maxPolarAngle=1.34,r.minPolarAngle=.08,r.enablePan=!1,r.minZoom=.65,r.maxZoom=4.5,r.update();const o=new Pr("#fff8e6",2.03);o.position.set(6,13,7),o.castShadow=!0,o.shadow.mapSize.set(1536,1536),Object.assign(o.shadow.camera,{top:16,bottom:-16,left:-16,right:16,near:.1,far:48}),o.shadow.normalBias=.011,o.shadow.bias=-15e-5,t.shadowMap.enabled=!0,t.shadowMap.type=el,e.add(o,new al("#fcffff","#cee1ea",1.73));let a,l=10;function c(){const m=n.clientWidth,g=n.clientHeight;if(!m||!g||!a)return;const _=l*1.07*Math.max(1,g/m)/2;Object.assign(i,{left:-_*m/g,right:_*m/g,top:_,bottom:-_}),i.updateProjectionMatrix(),(s.clientWidth!==m||s.clientHeight!==g)&&t.setSize(m,g),t.render(e,i)}new ResizeObserver(c).observe(n),r.addEventListener("change",c);function u(){a&&(e.remove(a),a.traverse(m=>{m.isMesh&&(m.geometry.dispose(),m.material.dispose())}),a=null)}function p(m,g){u();const{root:_,box:d,batch:f}=as(),x=m.x.at(-1),y=m.y.at(-1);l=Math.hypot(x,y)/100+1.55,Zh(m,(v,T,C,A,D)=>{const b=(A-T)/100,S=(D-C)/100,U=(T+A-x)/200,k=(C+D-y)/200;d(_,"#445954",U,-.137,k,b,.23,S),d(_,g===v?"#98ddb9":ts[m.labels[v]][1],U,-.02,k,b,.04,S)});for(const v of Xi(m)){const[T,C,A,D]=mh(v),b=(A-T)/100,S=(D-C)/100,U=v.outer?.165:.105,k=v.outer?1.19:1.04,G=(T+A-x)/200,K=(C+D-y)/200;d(_,"#f8f6ec",G,k/2,K,b+U,k,S+U),d(_,v.outer?"#233e38":"#53746b",G,k,K,b+U+.004,.043,S+U+.004)}a=f(),e.add(a),c()}return{show:p,clear:u,zoom(m){i.zoom=m?$a.clamp(i.zoom*m,.65,4.5):1,c()}}}const dn=(n,t,e="",i="",s=!1)=>'<button class="'+i+'" data-tool="'+n+'" title="'+t+'" aria-label="'+t+'"'+(s?" disabled":"")+">"+(e?wt(e,18):"")+(i.includes("square-btn")?"":t)+"</button>",io=(n,t,e,i=!1)=>dn(n,t,e,"square-btn",i),Bi=n=>' aria-pressed="'+!!n+'"',rr=n=>Ki(n).sort((t,e)=>e.area-t.area)[0].id,zM=n=>Object.entries(ts).map(([t,[e]])=>'<option value="'+t+'"'+(n===t?" selected":"")+">"+e+"</option>").join(""),HM=n=>Ki(n).map(({id:t,kind:e,area:i},s)=>"<li><span>"+(s+1)+". "+ts[e][0]+"</span><b>"+Ri(i)+"</b></li>").join("");function BM(n){return n.map((t,e)=>'<section class="print-plan"><h3>Этаж '+(e+1)+" · "+Ri(Zd(t))+"</h3>"+gh(t)+"<ol>"+HM(t)+"</ol><p>Эскиз планировки. Площади рассчитаны без вычета толщины стен.</p></section>").join("")}function VM({asset:n,change:t,replace:e,prepare:i,reference:s,toast:r}){const o=P=>document.querySelector(P),a=o("#board"),l=o("#workshop"),c=o("#paper"),h=o("#volume");let u,p,m,g="",_=0,d,f,x,y,v=!1,T=1,C=[],A=[],D=!0;const b=()=>p[_],S=()=>Ki(b()).find(P=>P.id===d);function U(P,w,M=""){u=P,p=w||po(P),D=!0,m=!!w,_=0,C=[],A=[],d=rr(b()),f=null,T=1,v=!1,o("#construct-tab").hidden=!P.custom,document.body.classList.toggle("custom-house",!!P.custom),k(M)}function k(P=""){x=null,P==="b"&&!u.custom&&(P=""),P&&P!=="b"&&(P=String(Math.min(u.floorCount,Math.max(1,Number(P)||1)))),g=P,P&&i();const w=P&&P!=="b";l.hidden=!P,a.hidden=!w,w||y?.clear(),P&&(o("#panel").hidden=!0,o("#yard-panel").hidden=!0);for(const[M,R]of[["house",!P],["yard",!1],["edit",w],["construct",P==="b"]])o(".editor-tabs [data-action="+M+"]").setAttribute("aria-pressed",String(!!R));document.body.classList.toggle("drawing-mode",!!w),l.scrollTop=0,w&&Number(P)-1!==_&&(_=Number(P)-1,d=rr(b()),f=null,T=1),P&&Et()}const G=()=>({project:u,plans:p,dirty:m,index:_,room:d});function K(P=G()){C.push(P),C.length>60&&C.shift(),A=[]}function W(P,w){if(!P.length)return;w.push(G());const M=P.pop(),R=u.id!==M.project.id;({project:u,plans:p,dirty:m,index:_,room:d}=M),R&&e(u),g!=="b"&&(g=String(_+1)),f=null,Et(),t()}function Y(P,w=d,M=null){P!==b()&&(K(),p=p.map((R,F)=>F===_?P:R),d=w,f=M,m=!0,Et(),t())}function ot(P){const w=Jh(Kh(P));if(!w||w.id===u.id)return;const M=po(w).map((R,F)=>p[F]?Of(p[F],P.width,P.depth):R);if(M.some(R=>!R))return r("Сначала увеличьте слишком узкую комнату");K(),p=M,_=Math.min(_,p.length-1),d=rr(b()),f=null,u=w,e(u),Et(),t()}function et(){return'<div class="history">'+io("undo","Отменить","Undo2",!C.length)+io("redo","Повторить","Redo2",!A.length)+"</div>"}function at(){const P=u.custom,w=(R,F)=>'<div class="size-control"><label>'+F+"</label><div>"+dn(R+"-","Уменьшить","Minus","square-btn",P[R]===400)+"<strong>"+In(P[R])+" м</strong>"+dn(R+"+","Увеличить","Plus","square-btn",P[R]===1400)+"</div></div>";let M='<div class="bench-row"><h2>Соберите дом</h2>'+et()+'</div><div class="size-pair">'+w("width","Ширина")+w("depth","Глубина")+'</div><div class="pair levels">'+[1,2].map(R=>'<button data-tool="levels'+R+'"'+Bi(P.levels===R)+">"+R+(R===1?" этаж":" этажа")+"</button>").join("")+"</div>"+dn("draw","Планировать комнаты","plan","solid wide-btn");for(const[R,F]of[["roof","Форма крыши"],["windows","Окна"],["porch","Вход и терраса"],["terrace","Боковая веранда"]])M+="<h3>"+F+'</h3><div class="part-grid">'+xM[R].map(([L,z],V)=>{const j=ve[z];return'<button data-component="'+R+'" data-option="'+V+'"'+Bi(P[R]===V)+">"+(z?'<img alt="" src="'+n(j.cover)+'">':"<i>"+wt("Minus")+"</i>")+"<span>"+L+(z?"<small>"+j.name+" "+j.dimensions+"</small>":"")+"</span></button>"}).join("")+"</div>";l.innerHTML=M+'<p class="fineprint">Размеры задают основной корпус. Террасы и крыльцо находятся за контуром комнат. При изменении габаритов план растягивается вместе с корпусом.</p>'}function ft(P=b(),w=f){if(v)y??=kM(h),y.show(P,d);else{c.innerHTML=gh(P,d,w,!0);const M=c.firstChild;M.style.width=M.style.height=T*100+"%"}}function vt(P){if(!P)return"";const w=P.chain.at(-1).end-P.chain[0].start,M=P.joined?'<div class="pair scope"><button data-tool="whole"'+Bi(D)+'>Вся стена</button><button data-tool="part"'+Bi(!D)+">Участок стены</button></div>":"";return'<div class="wall-card"><div class="bench-row"><strong>Перегородка</strong><span>'+In(w)+" м</span></div>"+M+'<div class="wall-step">'+dn("less","−10 см","","",P.pos===P.low)+"<b>"+In(P.pos)+" м "+(P.axis?"сверху":"слева")+"</b>"+dn("more","+10 см","","",P.pos===P.high)+"</div>"+dn("combine",P.joined&&D?"Объединить две комнаты":"Убрать стену","Combine","outline wide-btn")+"</div>"}function Et(){if(!g)return;if(g==="b")return at();const P=b(),w=Ki(P);P.labels[d]||(d=rr(P));const M=S(),R=M.area===M.w*M.h?In(M.w)+" × "+In(M.h)+" м":"Сложный контур";o("#board-head").innerHTML="<div><h2>"+u.name+" <span>"+u.dimensions+" м</span></h2><p>"+w.length+" помещ. · "+Ri(Zd(P))+' · Эскиз</p></div><div class="view-switch"><button data-tool="flat"'+Bi(!v)+'>План</button><button data-tool="volume"'+Bi(v)+'>Объём</button><button data-action="outside" title="Вернуться к дому">Фасад</button></div>',o("#board-foot").innerHTML='<div class="view-switch floor-switch">'+p.map((j,Q)=>'<button data-tool="floor'+Q+'"'+Bi(Q===_)+">"+(Q+1)+" этаж</button>").join("")+"</div>"+(u.custom?dn("shell","К дому","facade","board-link"):dn("original","Оригинал","Scan","board-link"))+'<div class="view-switch zoom">'+io("zoomout","Отдалить","Minus")+io("fit","Вписать","Focus")+io("zoomin","Приблизить","Plus")+"</div>",c.hidden=v,h.hidden=!v,ft();const F=Xi(P).filter(j=>!j.outer&&(j.a===d||j.b===d)),L=w.length>=fl,z=M.h>=150,V=M.w>=150;l.innerHTML='<div class="bench-row"><h2>Планировка</h2>'+et()+'</div><div class="room-controls"><div class="bench-row"><label for="room-kind">'+R+"</label><strong>"+Ri(M.area)+'</strong></div><select id="room-kind" aria-label="Назначение комнаты">'+zM(M.kind)+"</select></div>"+vt(f)+'<div class="bench-row add-line"><strong>Добавить комнату</strong><small>Разделить выбранную</small></div><div class="pair">'+dn("split0","По ширине","Columns2","solid",L||!V)+dn("split1","По глубине","Rows2","solid",L||!z)+"</div>"+dn("delete","Убрать комнату","Trash2","remove wide-btn",!F.length)+'<p class="plan-hint">'+(v?"Потяните объёмный план, чтобы повернуть его. Для перемещения стен выберите «План».":"Потяните за стрелки на стене или выберите её и меняйте положение с шагом 10 см. Внешний контур закреплён.")+"</p><h3>Помещения · "+w.length+'</h3><div class="room-list">'+w.map(({id:j,kind:Q,area:ct},dt)=>'<button data-select="'+j+'"'+Bi(j===d)+'><i style="background:'+ts[Q][1]+'">'+(dt+1)+"</i>"+ts[Q][0]+"<span>"+Ri(ct)+"</span></button>").join("")+"</div>"+(u.custom?'<h3>Готовая разбивка этажа</h3><div class="presets">'+["svoi","barn","individual"].map(j=>'<button data-layout="'+j+'">'+ve[j].name+"</button>").join("")+"</div>":"")+'<div class="bottom-tools">'+dn("reset","Вернуть исходный этаж","RotateCcw","outline wide-btn")+dn("export","Скачать план SVG","Download","outline wide-btn")+'</div><p class="fineprint">Эскиз без толщины стен, окон и дверей. Площади ориентировочные. Изменения несущих конструкций, лестниц и инженерных сетей требуют проверки проектировщика.</p>'}function Pt(P,w=null){d=P,f=w?Ea(b(),w,D):null,l.scrollTop=0,Et()}function xt(P,w,M){const R=Xi(P).find(F=>F.axis===w.axis&&F.pos===M&&F.a===w.a&&F.b===w.b&&F.start<=w.start&&F.end>=w.end);return R?Ea(P,R,D):null}function q(P){const w=Math.max(f.low,Math.min(f.high,f.pos+P)),M=Ff(b(),f,w);Y(M,d,xt(M,f,w))}function O(P){const w=Xi(b()).filter(L=>!L.outer&&(L.a===d||L.b===d)),M=P?f:w.sort((L,z)=>z.end-z.start-(L.end-L.start))[0];if(!M)return;const R=d===M.a?M.b:M.a,F=P?d:R;Y(gM(b(),P?R:d,F),F),r("Помещения объединены")}function B(){const P=gh(b()).replace("<svg ",'<svg width="1400" height="1100" '),w=document.createElement("a");w.href=URL.createObjectURL(new Blob([P],{type:"image/svg+xml"})),w.download=u.file+"-floor-"+(_+1)+".svg",w.click(),setTimeout(()=>URL.revokeObjectURL(w.href),2e3)}function lt(P){const w=P.target.closest("button");if(!w||!g||w.disabled)return;const{tool:M,component:R,option:F,select:L,layout:z}=w.dataset,V=u.custom;if(R)return ot({...V,[R]:+F});if(L)return Pt(L);if(z){const Q=po(ve[z]),ct=Of(Q[_]||Q[0],V.width,V.depth);ct&&Y(ct,rr(ct));return}if(!M)return;if(M==="undo")return W(C,A);if(M==="redo")return W(A,C);if(M==="reset"){const Q=po(u)[_];return Y(Q,rr(Q))}if(M==="export")return B();if(M==="original")return s(_);if(M==="draw"||M==="shell"||M.startsWith("floor")){k(M==="shell"?"b":String(M==="draw"?_+1:Number(M.at(-1))+1)),t();return}if(M==="volume"||M==="flat")return v=M==="volume",v||y?.clear(),Et();if(M==="fit"||M.startsWith("zoom")){const Q=M==="fit"?0:M==="zoomin"?1.25:.8;if(v)return y.zoom(Q);const ct=Math.max(1,Math.min(3,T*Q)),dt=(c.scrollLeft+c.clientWidth/2)/T,I=(c.scrollTop+c.clientHeight/2)/T;T=ct,ft(),c.scrollTo(dt*T-c.clientWidth/2,I*T-c.clientHeight/2);return}if(M==="whole"||M==="part")return D=M==="whole",f=Ea(b(),f,D),Et();if(M==="more"||M==="less")return q(M==="more"?10:-10);if(M==="delete"||M==="combine")return O(M==="combine");if(M.startsWith("split")){const Q=mM(b(),d,+M.at(-1));if(!Q)return r("Выберите другое направление или помещение");Y(Q.grid,Q.next),l.scrollTop=0;return}if(M.startsWith("levels"))return ot({...V,levels:+M.at(-1)});const j=M.slice(0,-1);(j==="width"||j==="depth")&&ot({...V,[j]:V[j]+(M.endsWith("+")?50:-50)})}l.addEventListener("change",P=>{P.target.id==="room-kind"&&Y({...b(),labels:{...b().labels,[d]:P.target.value}})}),a.addEventListener("click",lt),l.addEventListener("click",lt);function H(P){const w=P.target.closest("[data-room],[data-wall]");if(!w)return;const{wall:M,room:R}=w.dataset;if(R)return{id:R};const F=Xi(b())[Number(M)];if(!(!F||F.outer))return{id:d===F.b?d:F.a,edge:Ea(b(),F,D)}}c.addEventListener("pointerdown",P=>{if(P.button!==0||x)return;const w=H(P);if(!w&&T===1)return;const{id:M,edge:R}=w||{id:d},F=c.firstChild.getScreenCTM().inverse(),L=z=>{const V=new DOMPoint(z.clientX,z.clientY).matrixTransform(F);return R?.axis?V.y:V.x};x={id:M,pointer:P.pointerId,edge:R,coord:L,start:L(P),x:P.clientX,y:P.clientY,left:c.scrollLeft,top:c.scrollTop},c.setPointerCapture(P.pointerId),R&&(P.preventDefault(),Pt(M,R))}),c.addEventListener("pointermove",P=>{if(!x||x.pointer!==P.pointerId)return;if(!x.edge){T>1&&c.scrollTo(x.left+x.x-P.clientX,x.top+x.y-P.clientY);return}const{edge:w,coord:M,start:R}=x,F=Math.min(w.high,Math.max(w.low,w.pos+10*Math.round((M(P)-R)/10)));if(F===x.pos)return;x.pos=F,x.g=Ff(b(),w,F),x.w=xt(x.g,w,F)||w,ft(x.g,x.w);const L=l.querySelector(".wall-step b");L&&(L.textContent=In(x.w.pos)+" м "+(w.axis?"сверху":"слева"));const z=Ki(x.g).find(V=>V.id===d);l.querySelector(".room-controls strong").textContent=Ri(z.area),l.querySelector(".room-controls label").textContent=z.area===z.w*z.h?In(z.w)+" × "+In(z.h)+" м":"Сложный контур"});function Z(P){if(!x||x.pointer!==P.pointerId)return;const w=x;if(x=null,P.type==="pointerup"){if(w.edge&&w.g&&w.g!==b())return Y(w.g,d,w.w);if(!w.edge&&Math.hypot(w.x-P.clientX,w.y-P.clientY)<8)return Pt(w.id)}Et()}for(const P of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(P,Z);return c.addEventListener("keydown",P=>{const w=H(P);w&&["Enter"," "].includes(P.key)&&(P.preventDefault(),Pt(w.id,w.edge))}),window.addEventListener("keydown",P=>{!g||o("#modal").open||P.target.matches("input,select")||(P.metaKey||P.ctrlKey)&&P.key.toLowerCase()==="z"&&(P.preventDefault(),P.shiftKey?W(A,C):W(C,A))}),{load:U,show:k,get page(){return g},get edits(){return m?p:null},get plans(){return p}}}const Mo=Object.values(ve),_h=n=>n.toLowerCase().replaceAll("ё","е").replaceAll("хл","xl").replace(/(\d)\s*(?:на|[xх×*])\s*(?=\d)/g,"$1×").replace(/[,]/g,".").replace(/(\d+\.\d+|\d+)(?=×|\s|$)/g,t=>String(Number(t))).replace(/[^a-zа-я0-9×.]+/g," ").trim(),GM=new Map(Mo.map(n=>[n,_h([n.name,n.dimensions,n.dimensions.split("×").reverse().join("×"),n.id,n.url.split("/").pop(),n.area,n.design?.blocks.some(t=>t.walls[0].includes("g"))?"гараж":""].join(" "))]));function WM({query:n="",floors:t="",beds:e="",area:i="",sort:s=""}){const r=_h(n).split(" "),o=Mo.filter(a=>{if(t&&a.floorCount!==Number(t)||e&&Math.min(4,a.beds)!==Number(e)||i==="small"&&a.areaValue>=100||i==="medium"&&(a.areaValue<100||a.areaValue>=150)||i==="large"&&a.areaValue<150)return!1;const l=GM.get(a);return r.every(c=>c.includes("×")?l.split(" ").includes(c):r.length>1&&/^\d$/.test(c)?_h(a.name).split(" ").includes(c):l.includes(c))});return(s==="asc"||s==="desc")&&o.sort((a,l)=>(a.areaValue-l.areaValue)*(s==="asc"?1:-1)),s==="name"&&o.sort((a,l)=>a.name.localeCompare(l.name,"ru",{numeric:!0})||a.areaValue-l.areaValue),o}function Aa(n,t,e){return'<label class="picker-select"><select name="'+n+'" aria-label="'+t+'"><option value="">'+t+"</option>"+e.map(([i,s])=>'<option value="'+i+'">'+s+"</option>").join("")+"</select>"+wt("ChevronDown",16)+"</label>"}let Vf={};function $M(n,t,e,i,s){const r='<form class="picker-tools"><label class="search">'+wt("Search",19)+'<input type="search" name="query" aria-label="Поиск домов" placeholder="Название или размер" autocomplete="off"></label>'+Aa("floors","Этажи",[[1,"1 этаж"],[2,"2 этажа"]])+Aa("beds","Спальни",[[1,"1 спальня"],[2,"2 спальни"],[3,"3 спальни"],[4,"4 и более"]])+Aa("area","Площадь",[["small","До 100 м²"],["medium","100–149 м²"],["large","От 150 м²"]])+Aa("sort","Сортировка",[["name","По названию"],["asc","Сначала компактные"],["desc","Сначала просторные"]])+'<button type="reset" title="Сбросить фильтры" aria-label="Сбросить фильтры">'+wt("RotateCcw",18)+"</button></form>";e('Выберите дом <span class="result-count" aria-live="polite"></span><button class="new-project" data-action="create">'+wt("Plus",17)+"Свой дом</button>",r+'<div class="picker-scroll"><div class="project-cards"></div><div class="no-projects" hidden>Подходящих домов нет<button class="btn secondary" type="button">Сбросить фильтры</button></div></div>',"catalog");const o=n.querySelector("form"),a=n.querySelector(".project-cards"),l=n.querySelector(".no-projects");if(location.hash!=="#catalog")for(const[h,u]of Object.entries(Vf))o.elements.namedItem(h).value=u;function c(){const h=Object.fromEntries(new FormData(o)),u=WM(h);Vf=u.length?h:{},n.querySelector(".result-count").textContent=u.length===Mo.length?Mo.length:u.length+" из "+Mo.length,!h.sort&&u.includes(t)&&u.unshift(u.splice(u.indexOf(t),1)[0]),l.hidden=u.length!==0,o.querySelector("[type=reset]").disabled=!Object.values(h).some(Boolean),a.innerHTML=u.map((p,m)=>{const g=p===t;return'<button class="project-card" data-action="choose" data-project="'+p.id+'" aria-pressed="'+g+'"><img loading="'+(m<6?"eager":"lazy")+'" decoding="async" src="'+i(p.cover)+'" alt="">'+(g?'<span class="selected">'+wt("Check",14)+"Выбран</span>":"")+'<span class="name">'+p.name+" <span>"+p.dimensions+' м</span></span><span class="stats">'+s(p)+"</span></button>"}).join(""),a.parentElement.scrollTop=0}o.addEventListener("submit",h=>{h.preventDefault(),a.childElementCount===1&&a.firstElementChild.click()}),o.addEventListener("input",c),o.addEventListener("reset",h=>{h.preventDefault();for(const u of o.querySelectorAll("input,select"))u.value="";c()}),l.querySelector("button").onclick=()=>o.reset(),c()}function XM(n,t,e,i){const s=[t.cover,...t.views],r=s.map((c,h)=>h===0?"Обложка":(t.id==="barnfamily"?"Вид ":"Фасад ")+h);e(Ir(t),'<div class="source-image plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб изображения"><img alt=""></button></div><div class="view-strip">'+s.map((c,h)=>'<button data-slide="'+h+'"><img alt="" src="'+i(c)+'">'+r[h]+"</button>").join("")+'</div><a href="'+t.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+wt("ArrowUpRight",16)+"</a>","sources");const o=n.querySelector(".source-image img"),a=[...n.querySelectorAll("[data-slide]")];function l(c){o.closest(".source-image").classList.remove("zoomed"),o.src=i(s[c]),o.alt=r[c]+" · "+t.name,a.forEach((h,u)=>h.setAttribute("aria-pressed",String(u===c)))}a.forEach((c,h)=>c.onclick=()=>l(h)),l(s.length>1?1:0)}const{PI:so,min:Ye,max:or,hypot:qM}=Math,Gf="#fbfaf5",vi="#24282b",ro="#17191b",Cn=.65,xi=3.54,jM={w:[1.44,1.3,2.88],m:[1.15,1.38,2.76],s:[.83,1.96,2.72],r:[.81,1.16,2.88],q:[2,1.25,2.9],v:[.99,.81,2.95],f:[1.69,.75,2.99],t:[1.8,1,2.9],a:[1.27,.77,2.81],b:[1.05,.68,2.89],j:[1.01,2.61,4.99],p:[1.96,.81,2.96],y:[2.15,1.13,2.95],d:[1.14,.65,2.88],g:[3.03,.04,2.88]};function YM(n,t){const e=t.design,{root:i,group:s,material:r,box:o,beam:a,pole:l,panel:c,polygon:h,batch:u}=as(),p=(w=.73)=>r(Gf,{roughness:w}),m=e.blocks[0],g=t.start.windows[1]===3,_=p(),d=p(),f=p(.54),x=p(.56),y=p(),v=p(),T=p(),C=p(),A=p(.5),D=p(),b=p(),S=g?vi:Gf,U=dl(n.panorama),k=r("#bdbbb2",{metalness:.4,roughness:.36}),G=new wn({color:"#fff1c8"}),K={guards:s(i),seams:s(i),rails:s(i)},W=[],Y=(w,M,R,F)=>s(w,M,0,R,F*so/2);function ot(w,M,R){o(w,vi,M,R,.113,.155,.33,.173);for(const F of[-.135,.135])o(w,G,M,R+F,.124,.144,.051,.172);w.updateWorldMatrix(!0,!1),W.push(new $(M,R,.51).applyMatrix4(w.matrixWorld).toArray())}function et(w,M,R,F){if(F){o(w,C,M,1.456,.065,R+.185,2.912,.15),o(w,vi,M,1.411,.143,R,2.84,.06);for(let z=0;z<13;z++)o(w,A,M,.114+z*.213,.172,R-.051,.207,.061);o(w,vi,M,.68,.216,.33,.058,.068);return}const L=s(w,M,Cn,0);o(L,C,0,1.096,.076,R,2.207,.163),o(L,ro,0,1.054,.155,R-.114,2.137,.085),o(L,"#383532",0,1.064,.194,R-.161,2.087,.041);for(const z of[.531,1.582])o(L,"#272726",0,z,.217,R-.335,.901,.024),o(L,"#393939",0,z,.232,R-.422,.79,.023);o(L,k,-.36,1.021,.239,.062,.157,.052),l(L,k,-.36,1.048,.251,-.36,1.048,.32,.022),l(L,k,-.36,1.048,.32,-.185,1.048,.32,.02),o(L,ro,0,.014,.196,R+.04,.033,.396)}function at(w,M,R,F,L,z,V){const j=M-R/2,Q=M+R/2,ct=or(L,z)-F,dt=J=>L+(z-L)*(J-j)/R;h(w,U,[[j,F],[Q,F],[Q,z],[j,L]],.098,(J,nt)=>[(J-j)/R,(nt-F)/ct]);for(const[J,nt,ht,X,st]of[[C,0,.064,.094,.151],[A,.054,.064,.121,.113],[ro,.115,.013,.105,.04]]){o(w,J,M,F+nt+ht/2,X,R-2*nt,ht,st);for(const ut of[j+nt+ht/2,Q-nt-ht/2]){const Mt=dt(ut)-nt;o(w,J,ut,(F+nt+Mt)/2,X,ht,Mt-F-nt,st)}a(w,J,j+nt,dt(j+nt)-nt-ht/2,Q-nt,dt(Q-nt)-nt-ht/2,X,ht*1.14,st)}o(w,C,M,F+.01,.131,R+.065,.044,.226),o(w,ro,M,F-.032,.086,R+.048,.024,.138);const I=R>1.91&&V!=="p"?3:R>1.1&&V!=="a"?2:1;for(let J=1;J<I;J++){const nt=j+R*J/I;o(w,ro,nt,(F+dt(nt))/2,.106,.112,dt(nt)-F-.2,.034),o(w,A,nt,(F+dt(nt))/2,.128,.09,dt(nt)-F-.143,.086)}const E=V==="p"||V==="a"?Ye(L,z)-.33:F+.56;ct>1.93&&E>F+.31&&E<Ye(L,z)-.2&&o(w,A,M,E,.125,R-.126,.071,.074),V==="b"&&o(w,k,M+R*.34,F+.98,.193,.144,.026,.076)}function ft(w,M,R){const F=[[M-1.11,3.24],[M+1.11,3.24],[M+1.11,R-.59],[M,R],[M-1.11,R-.59]];h(w,U,F,.091,(L,z)=>[(L-M)/2.22+.5,(z-3.24)/(R-3.24)]),F.forEach(([L,z],V)=>{const[j,Q]=F[(V+1)%F.length];a(w,C,L,z,j,Q,.12,.099,.141)}),o(w,A,M,(R+3.24)/2,.132,.075,R-3.24,.104)}const vt=w=>w!==m&&m.roof==="gable"&&m.extend?.[0]>0;function Et(w,M,R,F,L,z,V=.454){const{h:j,rise:Q}=R,ct=F/2,dt=vt(R),I=dt?-R.x:0,E=st=>{if(!dt)return j+(L?Q*(1-Math.abs(st)/ct):0);const ut=R.x+(M===0?st:M===1?R.w/2:-R.w/2);return m.h+m.rise*(1-Math.abs(ut)*2/m.w)},J=M%2?d:_;V<1&&(c(w,y,-ct,ct,.005,.456,-.007),o(w,vi,0,.45,.013,F+.024,.052,.082));const nt=[[-ct,V],[ct,V],[ct,E(ct)]];L&&Math.abs(I)<ct&&nt.push([I,E(I)]),nt.push([-ct,E(-ct)]);const ht=R.accent?d:J;if(e.storeys&&(c(w,_,-ct,ct,.454,xi,0),nt[0][1]=nt[1][1]=xi,o(w,vi,0,xi,.015,F,.036,.055)),h(w,e.storeys?d:ht,nt,0),e.stripe&&R===m&&M%2===0){const st=e.stripe/2;h(w,d,[[-st,.45],[st,.45],[st,E(st)],[0,E(0)],[-st,E(st)]],.044);for(const ut of[-st,st])o(w,vi,ut,(E(st)+.46)/2,.051,.043,E(st)-.46,.052)}for(const st of[-1,1]){const ut=E(st*ct);o(w,S,st*(ct-.024),(ut+V)/2,.013,.116,ut-V,.085),L&&!dt&&a(w,T,0,j+Q-.09,ct*st,j-.09,.045,.147,.117)}if(e.half){for(const st of[.67,2.956])o(w,S,0,st,.073,F,.104,.09);for(let st=-ct+.16;st<ct;st+=1.38)o(w,S,st,(E(st)+.45)/2,.059,.11,E(st)-.45,.078);for(const st of[-1,1])a(w,S,st*(ct-.1),.68,st*(ct-1.3),2.93,.058,.096,.073)}if(L&&(R.vent||R===m&&e.vent)){const st=j+Q-.69;o(w,S,0,st,.068,.497,.451,.117),o(w,vi,0,st,.131,.379,.334,.037);for(let ut=-2;ut<=2;ut++)o(w,S,0,st+ut*.063,.153,.379,.032,.069).rotation.x=-.36}z.split("/").forEach((st,ut)=>{const Mt=[...st.matchAll(/([a-z])(\d+)/g)].map(([,St,gt])=>[St,(Number(gt)/100-.5)*F]);Mt.forEach(([St,gt],Rt)=>{const[Wt,Ht,Dt]=jM[St],Xt=Ye(Wt,2*(ct-Math.abs(gt)-.114),Rt?gt-Mt[Rt-1][1]-.121:1/0,Rt+1<Mt.length?Mt[Rt+1][1]-gt-.121:1/0);if(St==="d"||St==="g"){et(w,gt,Xt,St==="g");const yt=gt+(gt>0?-1:1)*(Xt/2+.299);ot(w,yt,2.452);return}let tt=Ht+ut*2.85;const Tt=yt=>{const _t=E(yt)-.319;return(St==="a"||St==="p"||St==="t"&&ut)&&L?Ye(_t,St==="a"||St==="p"?4.95:7.09):Ye(Dt+ut*2.85,_t)};let Ct=Tt(gt-Xt/2),Nt=Tt(gt+Xt/2);if(["a","p","t"].includes(St)||(Ct=Nt=Ye(Ct,Nt)),ut&&(tt=or(3.69,Ye(tt,Ye(Ct,Nt)-.49))),at(w,gt,Xt,tt,or(tt+.42,Ct),or(tt+.42,Nt),St),St==="y"&&L){ft(w,gt,Ye(E(gt)-.37,4.61));for(const yt of[-1,1])at(w,gt+yt*1.59,.66,1.13,2.95,2.95,"r")}St==="b"&&ot(w,gt+(gt>0?-1:1)*(Xt/2+.21),tt+1.76)})})}function Pt(w,M,R,F,L,z,V,j=!1){const Q=Math.atan2(-F,z-L),ct=qM(z-L,F),dt=M/2,I=R/2;function E(X){const st=s(X,0,L,V);return st.rotation.x=Q,st}const J=E(w),nt=[[-dt,0],[dt,0],[I,ct]];I>.001&&nt.push([-I,ct]),h(J,f,nt,0),h(J,v,nt.slice().reverse(),-.176);for(const X of[-1,1])a(J,T,dt*X,0,I*X,ct,-.096,.109,.163),a(J,x,dt*X,0,I*X,ct,.004,.119,.052);if(o(J,T,0,.008,-.099,M+.06,.117,.164),o(J,x,0,-.033,-.006,M+.178,.099,.063),l(w,S,-dt,L-.17,V+.093,dt,L-.17,V+.093,.073,12),!j){const X=E(w.userData.guards);for(const st of[.085,.183])l(X,x,-dt+.47,.553,st,dt-.47,.553,st,.021,8);for(let st=-dt+.55;st<dt-.45;st+=.83)o(X,x,st,.553,.081,.043,.19,.207)}const ht=E(w.userData.seams);for(let X=-dt+.23;X<dt-.1;X+=.48){const st=dt-I<.01?ct:ct*Ye(1,(dt-Math.abs(X))/(dt-I));o(ht,x,X,st/2,.016,.034,st,.056)}}function xt(w,M,R){const F=Y(i,w,M,R);return F.userData.seams=Y(K.seams,w,M,R),F.userData.guards=Y(K.guards,w,M,R),F}function q(w,M,R,F,L,z,V,j=.51,Q=!1){const ct=R+j*2,dt=F+j*2;if(L==="flat"){const st=xt(w,M,0);Pt(st,ct,ct,dt,z,z+V,dt/2,Q);for(const ut of[-1,1])o(i,x,w+ut*ct/2,z+.075,M,.1,.235,dt);o(i,x,w,z+V-.087,M-dt/2,ct,.19,.152);return}const I=L==="hip",E=L==="cross",J=I?Ye(R,F):E?F:R,nt=I?Math.abs(R-F):E?R+2*j:F+2*j,ht=z-j*2*V/J+.154,X=z+V+.154;for(let st=0;st<4;st++){if(!I&&st%2!==(E?0:1))continue;const ut=st%2?dt:ct,Mt=J/2+j,St=(st%2?ct:dt)/2;Pt(xt(w,M,st),ut,I?or(0,ut-2*Mt):ut,Mt,ht,X,St,Q)}if(nt>.01){const st=I?R>F:E,ut=st?nt/2:0,Mt=st?0:nt/2;l(i,x,w-ut,X,M-Mt,w+ut,X,M+Mt,.088,12)}}for(const w of e.blocks){const{w:M,d:R,roof:F,h:L,rise:z,walls:V,tail:j=0,extend:Q=[0,0,0,0]}=w,ct=w.x-e.cx,dt=w.z-e.cz;for(let X=0;X<4;X++){if(X===2&&vt(w))continue;const st=X<2?1:-1,ut=Y(i,ct+(X%2?st*M/2:0),dt+(X%2?0:st*R/2),X);Et(ut,X,w,X%2?R:M,X%2?F==="cross":F==="gable",V[X])}if(vt(w))continue;const[I,E,J,nt]=Q,ht=w.tight?.14:.505;if(q(ct+(E-nt)/2,dt+(I-J-j)/2,M+E+nt,R+I+J+j,F,L,z,ht),!w.tight&&F!=="flat"){const X=F==="cross"?0:1;for(const st of[-1,1]){const ut=Y(i,ct,dt,X+(st===1?0:2)),Mt=(X?M:R)/2,St=-(X?R:M)/2+.173,gt=L-z*ht/(F==="hip"?Ye(M,R)/2:Mt),Rt=Mt+.102;l(ut,S,St,gt,Mt+ht+.089,St,gt-.237,Rt,.052),l(ut,S,St,gt-.237,Rt,St,.44,Rt,.052),l(ut,S,St,.44,Rt,St,.296,Rt+.169,.052)}}}function O(w,M,R,F,L,z=!1){const V=R-M;if(V<.15)return;const j=Math.ceil(V/2.1);for(let Q=0;Q<=j;Q++){const ct=M+V*Q/j;o(w,S,ct,L+.44,F,.092,.89,.091),o(w,S,ct,L+.91,F,.123,.048,.125)}for(const Q of z?[.113,.829]:[.185,.414,.644,.866])o(w,S,(M+R)/2,L+Q,F,V,.095,.07);if(z)for(let Q=M+.17;Q<R-.09;Q+=.17)o(w,S,Q,L+.46,F,.054,.718,.049)}for(const w of e.decks){let E=function(st){st===Cn&&(o(dt,y,0,.233,0,M,.434,R),o(dt,vi,0,.455,0,M+.023,.037,R+.014)),o(dt,b,0,st-.123,0,M+.026,.15,R+.012);const ut=Math.ceil(R/.14);for(let Mt=0;Mt<ut;Mt++)o(dt,D,0,st-.026,-ct+(Mt+.5)*R/ut,M+.062,.053,R/ut-.005)};var P=E;const{w:M,d:R,face:F,step:L,simple:z=!1}=w,V=w.cx-e.cx,j=w.cz-e.cz,Q=M/2,ct=R/2,dt=Y(i,V,j,F),I=Y(K.rails,V,j,F);E(Cn);const J=w.wide?M-.21:Ye(1.37,M-.12),nt=L===!1?Q-.084:or(-Q+.076,L-J/2),ht=L===!1?Q-.084:Ye(Q-.076,L+J/2);if(L!==!1){for(let st=0;st<3;st++){const ut=(3-st)*Cn/4;o(dt,D,(nt+ht)/2,ut-.032,ct+.158+.296*st,ht-nt,.065,.326),o(dt,b,(nt+ht)/2,ut-.11,ct+.235+.296*st,ht-nt-.026,.113,.063)}for(const st of[nt+.069,ht-.069])a(s(dt,st,0,ct,-so/2),b,0,.455,.873,.039,0,.133,.119)}if(z||(O(I,-Q+.087,nt,ct-.086,Cn,w.bars),O(I,ht,Q-.087,ct-.086,Cn,w.bars)),w.balcony&&(E(xi),o(dt,v,0,xi-.248,0,M,.114,R),O(dt,-Q+.088,Q-.088,ct-.088,xi)),w.enclosed){const st={x:w.x,w:M,h:m.h,rise:m.rise},ut=xi-.19;o(dt,v,0,ut-.046,0,M,.095,R),Et(s(dt,0,0,ct),0,st,M,!0,"/"+w.enclosed,ut),Et(s(dt,Q,0,0,so/2),1,st,R,!1,"",ut)}let X=3.12;if(w.roof==="shed"||w.roof==="balcony"){const st=w.balcony?5.13:Ye(3.55,m.h+.026);X=st-Ye(.56,.23*R),Pt(xt(V,j,F),M+.51,M+.51,R+.45,X,st,ct+.337,!0),X-=.133}else if(w.roof==="gable"||w.roof==="truss"){const st=Ye(1.39,M*.235);if(q(V,j,F%2?R:M,F%2?M:R,F%2?"cross":"gable",X,st,.295,!0),w.roof==="gable")h(dt,_,[[-Q,X-.072],[Q,X-.072],[0,X+st]],ct);else{o(dt,S,0,X+st*.49,ct,.115,st,.106);for(const ut of[-1,1])a(dt,S,0,X,ut*M*.26,X+st*.5,ct,.094,.1)}}else if(w.roof==="hip")q(V,j,F%2?R:M,F%2?M:R,"hip",3.08,.93,.414,!0),X=3.06;else if(w.roof==="span"&&(X=w.enclosed?xi-.26:m.h-.086,w.truss)){o(dt,S,0,X+m.rise*.5,ct,.105,m.rise,.12);for(const st of[-1,1])a(dt,S,0,X,st*M*.285,X+m.rise*.42,ct,.09,.089)}for(const st of[-1,1]){const ut=st*(Q-.09);w.roof!=="open"&&(o(dt,S,ut,(Cn+X)/2,ct-.084,.133,X-Cn,.143),o(dt,S,ut,Cn+.069,ct-.084,.174,.144,.186),o(dt,S,ut,X-.119,ct-.084,.177,.14,.18));const Mt=s(I,ut,0,0,-so/2);if(w.screen&&st>0)for(let St=.827;St<X-.06;St+=.187)o(dt,S,ut,St,0,.066,.094,R-.125);else O(Mt,-ct+.093,ct-.085,0,Cn,w.bars);w.balcony&&O(s(dt,ut,0,0,-so/2),-ct+.085,ct-.082,0,xi)}if(w.roof!=="open"&&(o(dt,S,0,X-.071,ct-.079,M+.026,.143,.157),M>4.65&&!w.wide))for(const st of[-M*.219,M*.219])L!==!1&&st>nt-.062&&st<ht+.062||o(dt,S,st,(Cn+X)/2,ct-.082,.115,X-Cn,.123)}const B=new Be,lt={};for(const[w,M]of Object.entries(K))lt[w]=u(M),i.remove(M),B.add(lt[w]);B.add(u());function H(w,M,R=1,F=M[0]){const L=F?n.map(F):null;!!L!=!!w.map&&(w.needsUpdate=!0),w.map=L,w.color.set(Sn(M)).multiplyScalar(R)}function Z(w){const M=Hr(w),R=M.roof[0]==="seam";for(const[F,L]of[[_,M.front],[d,M.side]])H(F,L,L[0]==="brick"?1.64:1.23);H(f,M.roof,1.31,R?null:M.roof[0]),H(x,M.roof,.88,null),H(v,M.soffits,1.22),H(T,M.soffits,1.08,M.soffits[0]==="plank"?"grain":null),H(A,M.windows,1.07,M.windows[1]>5?"grain":null),C.color.set(M.trim?Sn(M.windows):S),H(y,M.base,.99),H(D,M.porch,1.25,"grain"),H(b,M.porch,1.07,"grain"),lt.guards.visible=M.guard,lt.rails.visible=M.rail,lt.seams.visible=R}return{model:B,roof:f,glass:U,lamps:W,update:Z}}const Qe=4.52,Gi=7.02,ze=.51,Qd=(Gi-Qe)/3,oo=n=>Gi-Math.abs(n)*Qd,ao="#1e2023",ar="#101216",Xe="#2c2d30";function tp(n){const{root:t,group:e,material:i,box:s,beam:r,pole:o,panel:a,polygon:l,batch:c}=as(),h=new Be,u=e(t),p=n.map("grain"),m=dl(n.panorama),g=(P=.74)=>i("#ffffff",{roughness:P,map:p}),_=g(),d=g(),f=g(.57),x=g(),y=g(),v=g(.48),T=g(),C=g(.58),A=i(ao,{roughness:.65}),D=g(),b=g(),S=g(),U=g(.52),k=i("#acada6",{metalness:.28,roughness:.29}),G=new wn({color:"#fff4c4"});function K(P,w,M,R,F,L=F,z=!1,V=!1,j=0){const Q=e(P,0,0,j),ct=M-w,dt=Math.max(F,L)-R,I=(w+M)/2,E=ht=>F+(L-F)*(ht-w)/ct;function J(ht,X,st,ut,Mt){s(Q,ht,I,R+X/2+Mt,st,ct-2*Mt,X,ut);for(const St of[w+Mt+X/2,M-Mt-X/2]){const gt=E(St)-Mt;s(Q,ht,St,(R+Mt+gt)/2,st,X,gt-R-Mt,ut)}r(Q,ht,w+Mt,E(w+Mt)-X/2-Mt,M-Mt,E(M-Mt)-X/2-Mt,st,X*1.1,ut)}if(l(Q,m,[[w,R],[M,R],[M,L],[w,F]],.075,(ht,X)=>[(ht-w)/ct,(X-R)/dt]),J(A,.064,.088,.135,0),J(v,.073,.102,.089,.056),J(ar,.016,.093,.055,.123),s(Q,A,I,R-.004,.103,ct+.06,.03,.21),s(Q,ar,I,R-.03,.065,ct+.024,.022,.1),z){const ht=E(I)-.055;s(Q,v,I,(R+ht)/2,.11,.103,ht-R-.08,.086);for(const X of[-.055,.055])s(Q,ar,I+X,(R+ht)/2,.087,.013,ht-R-.098,.037)}if(V){const ht=E(I)-.135,X=L>F?M:w;s(Q,v,(X+I)/2,ht,.112,Math.abs(I-X)-.075,.07,.07)}}for(const P of[-1,1]){const w=e(t,P*4.5,0,0,P*Math.PI/2),M=P===-1?.4:-.4,R=M-.62,F=M+.62;a(w,y,-2.945,2.945,0,ze,-.045),l(w,_,[[-3,ze],[3,ze],[3,Qe],[0,Gi],[-3,Qe]],0);const L=e(u,P*4.5,0,0,P*Math.PI/2);l(L,d,[[R,ze],[F,ze],[F,oo(F)],[0,Gi],[R,oo(R)]],.048);for(const z of[R,F])s(L,b,z,(oo(z)+ze)/2,.033,.044,oo(z)-ze,.066);s(w,Xe,0,ze-.003,-.002,6.03,.045,.112);for(const z of[-1,1]){const V=z*3;s(w,D,V,(Qe+ze)/2,.074,.096,Qe-ze,.15),r(w,S,0,Gi-.048,V*1.014,Qe-.08,.101,.148,.22),r(w,C,0,Gi+.059,V*1.029,Qe+.059-.078,.19,.107,.06),s(w,C,V*1.018,Qe-.006,.19,.061,.113,.063)}P===-1?(K(w,-1.98,R-.012,1.19,3.126,3.126,!0),K(w,F+.012,1.995,1.19,3.126),K(w,-1.98,R-.012,3.81,4.84,6.3,!0,!0),K(w,F+.012,1.995,3.81,5.63,4.84)):(K(w,F+.012,1.995,1.19,3.126,3.126,!0),K(w,F+.012,1.995,3.81,6.3,4.84,!0,!0),K(w,-1.98,R-.012,3.81,4.84,5.63))}for(const P of[-1,1]){const w=e(t,0,0,3*P,P===1?0:Math.PI);a(w,y,-4.455,4.455,0,ze,-.055),a(w,d,-4.5,4.5,ze,Qe,0),s(w,Xe,0,ze-.01,0,9,.044,.095),s(w,b,0,Qe-.035,0,9.045,.075,.096);for(const z of[-4.47,4.47])s(w,b,z,(Qe+ze)/2,.03,.084,Qe-ze,.056);P===1?(K(w,-3.22,-1.705,2.21,2.927,2.927,!0,0,.03),K(w,1.92,3.432,2.21,2.927,2.927,!0,0,.03)):K(w,-.73,.574,2.46,3.128,3.128,!0,0,.03);const M=e(w,0,Qe,0);M.rotation.x=-Math.atan(1/Qd);const R=Math.hypot(3,Gi-Qe);s(M,S,0,R/2-.046,-.016,9.36,R+.11,.132),a(M,f,-4.706,4.706,-.105,R+.084,.055),s(M,C,0,-.071,.009,9.42,.09,.121);for(const z of[-4.682,4.682])s(M,C,z,R/2,.055,.066,R+.222,.057);const F=e(M);for(let z=-9;z<=9;z++)s(F,U,z*.48,R/2,.08,.032,R+.18,.061);const L=e(M);for(let z=-7;z<=7;z++){const V=z*.629;s(L,C,V,.744,.091,.071,.285,.068),s(L,C,V,.745,.167,.031,.083,.194),s(L,C,V,.806,.171,.033,.235,.034).rotation.x=-.8}for(const z of[.154,.23])o(L,C,-4.55,.724,z,4.55,.724,z,.022);h.add(c(L),c(F)),M.remove(L,F)}s(t,C,0,Gi+.093,0,9.46,.092,.146);const W=e(t,.18,0,3);function Y(){const P=e(W);s(P,ar,0,1.644,.075,1.153,2.283,.166),s(P,Xe,0,1.655,.144,1.039,2.125,.095),s(P,ao,0,1.66,.196,.958,2.048,.033);for(let w=0;w<6;w++)s(P,ar,0,.94+w*.273,.213,.923,.008,.01);s(P,k,-.393,1.57,.225,.045,.194,.024),o(P,k,-.397,1.62,.224,-.397,1.62,.302,.022),o(P,k,-.397,1.62,.298,-.263,1.62,.298,.019),s(P,Xe,0,.573,.19,1.11,.042,.119);for(const w of[-.773,.773]){s(P,ar,w,2.315,.096,.156,.351,.17),s(P,G,w,2.31,.099,.16,.148,.173);for(const M of[-1,1])s(P,ao,w+.069*M,2.31,.175,.026,.29,.033)}}Y(),s(W,Xe,0,.223,.741,1.98,.424,1.477),a(W,y,-.986,.986,0,.455,1.498);for(const P of[-1,1]){const w=e(W,P*.996,0,0,P*Math.PI/2);a(w,y,Math.min(-1.5*P,0),Math.max(-1.5*P,0),0,.456,0)}for(let P=0;P<11;P++)s(W,T,0,.5,.07+P*.138,2.058,.096,.133);for(const P of[-.915,.915])s(W,T,P,1.838,1.418,.15,2.58,.15),s(W,T,P,3.05,1.42,.19,.12,.19),s(W,Xe,P,.607,1.42,.167,.113,.169);s(W,T,0,3.146,1.418,2.383,.151,.156);const ot=e(W,0,3.608,0);ot.rotation.x=.248,s(ot,x,0,-.075,.96,2.44,.15,1.97),s(ot,f,0,.029,.957,2.54,.063,2.054);const et=e(ot);for(let P=-6;P<=6;P++)s(et,C,.197*P,.062,.957,.027,.036,2.054);const at=c(et);ot.remove(et);for(const P of[-1,1])s(ot,C,P*1.246,.023,.975,.06,.122,2.035),s(ot,S,P*1.206,-.104,.974,.055,.119,1.99);s(ot,S,0,-.105,1.93,2.452,.116,.068),s(ot,C,0,.016,1.98,2.55,.109,.066),o(ot,Xe,-1.276,-.019,2.051,1.277,-.019,2.051,.061),o(W,Xe,1.104,3.091,1.971,1.104,2.961,1.971,.05),o(W,Xe,1.104,2.975,1.971,1.104,2.78,1.49,.05),o(W,Xe,1.104,2.806,1.49,1.104,.21,1.49,.05),o(W,Xe,1.104,.225,1.49,1.104,.145,1.691,.051);for(const P of[.5,1.642,2.7])o(W,ao,1.104,P-.02,1.49,1.104,P+.022,1.49,.064);for(let P=0;P<3;P++)s(W,T,-1.179-.298*P,.382-.135*P,.75,.314,.065,1.516),s(W,Xe,-1.168-.298*P,.335-.135*P,.75,.27,.055,1.51);for(const P of[.128,1.397])r(W,Xe,-1,.37,-1.873,-.018,P,.113,.105);const ft=e(W);for(let P=0;P<4;P++){const w=.747+P*.212;s(ft,Xe,0,w,1.506,1.96,.14,.069),s(ft,Xe,.967,w,.721,.069,.14,1.38),r(ft,Xe,-.944,w,-1.926,w-.423,1.505,.124,.068)}s(ft,Xe,-1.913,.565,1.504,.088,1.068,.088),s(ft,Xe,.949,.986,.088,.085,.936,.085);const vt=c(ft);W.remove(ft);const Et=e(t);for(const P of[-1,1]){const w=e(Et,0,0,P*3,P===1?0:Math.PI);for(let R=-22;R<=22;R++)s(w,b,.2*R-.016,(ze+Qe)/2,.011,.016,Qe-ze,.029);const M=e(Et,P*4.5,0,0,P*Math.PI/2);for(let R=-3;R<=3;R++){const F=R*.2-.4*P-.012,L=oo(F)-ze;s(M,b,F,L/2+ze,.059,.015,L,.031)}}const Pt=c(u);t.remove(u);const xt=c(Et);t.remove(Et);const[q,O,B,lt]=h.children;h.add(c(),xt,vt,Pt,at);function H(P,w,M=1,R=w[0]){const F=R?n.map(R):null;!!F!=!!P.map&&(P.needsUpdate=!0),P.map=F,P.color.set(Sn(w)).multiplyScalar(M)}function Z(P){const w=Hr(P);H(_,w.front,1.21),H(d,w.side,1.13),H(b,w.side,.91,null),H(f,w.roof,1.14,w.roof[0]==="seam"?null:w.roof[0]),H(U,w.roof,1.04,null),H(C,w.roof,.81,null),H(D,w.front,1.02,w.front[0]==="plank"?"grain":null),H(x,w.soffits,1.125),H(S,w.soffits,1.04,w.soffits[0]==="plank"?"grain":w.soffits[0]),H(T,w.porch,1.05,"grain"),H(y,w.base,.825),H(v,w.windows,.99,w.windows[1]>5?"grain":null),A.color.set(w.trim?Sn(w.windows):ao),q.visible=B.visible=w.guard,O.visible=lt.visible=w.roof[0]==="seam",at.visible=["metal","seam"].includes(w.roof[0]),vt.visible=w.rail,xt.visible=w.side[0]==="metal",Pt.visible=!w.uniform&&(w.side[0]!==w.front[0]||w.side[1]!==w.front[1])}return{model:h,update:Z,glass:m,roof:f,lamps:[[-.59,2.31,3.54],[.95,2.31,3.54],[.16,2.79,4.24]]}}const rn=4.45,Pe=5.075,lr=Pe-2.15,ac=Pe-4.61,gs=Pe-1.5,cr=.35,Gn=.705,Rn=3.665,ka=7.79,ko=.45,lc=Math.atan(ko),ZM=Math.hypot(1,ko),Wn=n=>ka-ko*Math.abs(n),Se="#fbfaf5",Vi="#2b2c31",Ca="#18191c";function KM(n){const{root:t,group:e,material:i,box:s,beam:r,pole:o,panel:a,polygon:l,batch:c}=as(),h=(q=.74)=>i(Se,{roughness:q}),u=h(),p=h(),m=h(),g=h(),_=h(),d=h(.52),f=h(.53),x=h(),y=h(),v=dl(n.panorama),T=h(.52),C=h(),A=i("#bebeb6",{roughness:.36,metalness:.3}),D=new wn({color:"#fff6d3"}),b={rails:e(t),guards:e(t),seams:e(t),carport:e(t),carSeams:e(t),carGuards:e(t)};function S(q,O,B,lt,H,Z=H,P=0,w=0,M=!1){const R=B-O,F=Math.max(H,Z)-lt,L=(O+B)/2,z=V=>H+(Z-H)*(V-O)/R;l(q,v,[[O,lt],[B,lt],[B,Z],[O,H]],.076,(V,j)=>[(V-O)/R,(j-lt)/F]);for(const[V,j,Q,ct,dt]of[[C,.059,.073,.135,0],[T,.062,.105,.086,.049],[Ca,.013,.089,.041,.108]]){s(q,V,L,lt+j/2+dt,Q,R-2*dt,j,ct);for(const I of[O+dt+j/2,B-dt-j/2]){const E=z(I)-dt;s(q,V,I,(lt+dt+E)/2,Q,j,E-lt-dt,ct)}r(q,V,O+dt,z(O+dt)-j/2-dt,B-dt,z(B-dt)-j/2-dt,Q,j*1.1,ct)}if(s(q,C,L,lt,.108,R+.054,.029,.225),s(q,Vi,L,lt-.029,.065,R+.02,.02,.098),P){const V=O+R*P,j=z(V)-.066;if(s(q,Ca,V,(lt+j)/2,.086,.1,j-lt-.09,.038),s(q,T,V,(lt+j)/2,.108,.078,j-lt-.08,.091),M){const Q=Z>H?B:O;s(q,T,(V+Q)/2,z(V)-.132,.107,Math.abs(V-Q)-.075,.068,.075)}}w&&(s(q,Ca,L,w,.085,R-.14,.091,.032),s(q,T,L,w,.106,R-.15,.065,.08))}function U(q,O,B,lt,H=lt,Z=!1){a(q,m,O,B,0,cr,0),s(q,Vi,(O+B)/2,cr,.002,B-O,.044,.089),a(q,u,O,B,cr,Rn,0,(w,M)=>[w/2.26,M/1.88]);const P=[[B,H]];Z&&P.push([0,Wn(0)-.055]),l(q,p,[[O,Rn],[B,Rn],...P,[O,lt]],0),s(q,Vi,(O+B)/2,Rn,.014,B-O,.031,.048);for(const[w,M]of[[O,lt],[B,H]])s(q,Se,w,(M+Rn)/2,.015,.087,M-Rn,.064)}const k=e(t,0,0,Pe),G=e(t,0,0,-Pe,Math.PI),K=e(t,0,0,lr),W=e(t,0,0,gs);for(const[q,O,B]of[[k,-2.5,1.95],[G,-rn,rn],[K,-rn,-2.5],[W,1.95,rn]])U(q,O,B,Wn(O)-.055,Wn(B)-.055,O<0&&B>0);for(const[q,O,B]of[[-2.01,-.23,.4],[.2,1.42,0]])S(k,q,O,1.12,3.126,3.126,B,1.688),S(k,q,O,4.117,Wn(q)-.57,Wn(O)-.57,B,4.71);for(const[q,O]of[[-2.36,-.56],[.56,2.36]])S(G,q,O,4.151,Wn(q)-.56,Wn(O)-.56,.5,4.72,!0);S(G,-2.36,-.56,1.11,3.12,3.12,.41,1.67);for(const q of[1.01,2.756])S(G,q-.44,q+.44,1.595,3.12);for(const q of[-1,1]){const O=e(t,q*rn,0,0,q*Math.PI/2);q>0?(U(O,-gs,Pe,Wn(rn)-.055),S(O,.124,1.01,3.056,4.882)):(U(O,-Pe,lr,Wn(rn)-.055),S(O,-1.035,-.185,1.58,3.08));const B=q>0?1.95:-2.5,lt=e(t,B,0,0,q*Math.PI/2);if(U(lt,q>0?-Pe:lr,q>0?-gs:Pe,Wn(B)-.055),q>0)for(const H of[Gn,Rn])S(lt,-4.86,-3.82,H+.013,H+2.28,H+2.28,0,H+.61),s(lt,A,-3.983,H+.994,.164,.149,.032,.058)}const Y=e(K,-3.342,Gn,0);s(Y,Ca,0,1.095,.055,1.144,2.21,.13),s(Y,Vi,0,1.066,.118,1.037,2.136,.122),s(Y,"#393839",0,1.061,.177,.976,2.069,.048);for(let q=0;q<5;q++)s(Y,Vi,0,.331+q*.336,.201,.966,.009,.009);s(Y,A,-.388,1,.212,.059,.196,.035),o(Y,A,-.388,1.036,.22,-.388,1.036,.309,.019),o(Y,A,-.388,1.036,.309,-.215,1.036,.309,.019);for(const[q,O]of[[K,-4.105],[W,2.35],[W,4.08]]){s(q,Vi,O,2.638,.084,.144,.319,.161);for(const B of[2.499,2.777])s(q,D,O,B,.095,.15,.044,.164)}function ot(q,O,B,lt,H,Z=!1){const P=O-q,w=lt-B,M=(q+O)/2,R=(B+lt)/2;if(!Z){const V=e(t,0,0,lt);a(V,m,q,O,0,cr,0);for(const[j,Q]of[[q,-1],[O,1]]){const ct=e(t,j,0,R,Q*Math.PI/2);a(ct,m,-w/2,w/2,0,cr,0)}s(t,Vi,M,cr,R,P+.024,.035,w+.027)}const F=Z?y:_;for(let V=0;V<3;V++)s(t,F,M,H-.102-V*.109,R,P,.105,w);s(t,Vi,M,H-.056,R,P+.032,.025,w+.032);const L=Math.ceil(w/.138),z=w/L;for(let V=0;V<L;V++)s(t,g,M,H-.022,B+(V+.5)*z,P+.024,.044,z-.005)}ot(-rn,-2.5,lr,Pe,Gn),ot(1.95,rn,gs,Pe,Gn),ot(rn,7.95,ac,Pe,Gn),ot(1.95,rn,gs,Pe,Rn,!0),s(t,y,3.215,Rn-.207,Pe+.018,2.601,.308,.085),s(t,x,3.2,Rn-.392,(Pe+gs)/2,2.5,.04,1.51);for(const[q,O]of[[-rn,-2.5],[1.95,rn]]){const B=(q+O)/2,lt=O-q;for(let H=0;H<3;H++){const Z=Gn*(3-H)/4,P=Pe+.158+H*.3;s(t,g,B,Z-.034,P,lt,.068,.342),s(t,_,B,Z-.105,P+.11,lt-.079,.081,.05)}for(const H of[-1,1]){const Z=B+H*(lt/2-.078),P=e(t,Z,0,Pe,-Math.PI/2);r(P,_,-.024,.491,.869,.043,0,.152,.108);const w=e(b.rails,Z,0,Pe,-Math.PI/2);for(const[M,R]of[[0,Gn],[.883,.169]])s(w,Se,M,R+.422,0,.09,.859,.094),s(w,Se,M,R+.858,0,.115,.035,.114);for(let M=0;M<4;M++)r(w,Se,0,.913+.188*M,.883,.377+.188*M,0,.092,.057)}}function et(q,O,B,lt,H,Z,P=0,w=2){const M=e(t,q,lt,O,P),R=H*Z+.05;for(let F=0;F<=w;F++)s(M,Se,F*B/w,R/2,0,.098,R,.095);for(let F=0;F<H;F++)s(M,Se,B/2,.132+F*Z,.046,B+.06,.117,.05);s(M,Se,B/2,R,.004,B+.123,.047,.118)}et(2.023,4.99,2.353,Rn,4,.21,0,1),et(4.376,4.99,1.36,Rn,4,.21,Math.PI/2,1),et(4.501,4.996,3.362,Gn,4,.21),et(7.86,4.995,4.45,Gn,4,.21,Math.PI/2),et(4.5,ac+.074,3.37,Gn,10,.21);for(let q=0;q<25;q++)s(t,Se,-4.39,.853+.185*q,3.983,.065,.101,2.104);for(const q of[-4.396,4.399])s(t,Se,q,3.129,5.01,.135,4.895,.137),s(t,Se,q,3.127,q<0?lr+.045:gs+.045,.119,4.888,.116);const at=b.carport;s(at,"#7c7972",-6.284,-.019,-1.075,3.669,.085,8.29);for(let q=0;q<6;q++)for(let O=0;O<14;O++){const B=["#b8b5ae","#bab7b0","#b3b0a9"][(q*7+O*O+2*q*O)%3];s(at,B,-7.795+q*.605,.037,-4.91+O*.59,.6,.035,.583)}function ft(q,O,B,lt,H,Z,P=!1){const w=P?b.carport:t,M=P?b.carGuards:b.guards,R=P?b.carSeams:b.seams,F=lt-(B-O)*ko,L=(B-O)*ZM,z=(H+Z)/2,V=Z-H,j=(O+B)/2*q,Q=a(w,d,-V/2,V/2,0,L,0);Q.position.set(B*q,F,z),Q.rotation.set(lc-Math.PI/2,q*Math.PI/2,0,"YXZ");function ct(X,st,ut,Mt,St){s(w,X,j,(lt+F)/2+st,ut,L,Mt,St).rotation.z=-q*lc}ct(x,-.127,z,.195,V-.04);for(const X of[H,Z])ct(y,-.125,X,.206,.113),ct(f,-.014,X,.073,.145);s(w,y,B*q,F-.133,z,.098,.193,V+.084),s(w,f,B*q,F-.024,z,.119,.052,V+.158);const dt=q*(B+.107);o(w,Se,dt,F-.169,H-.06,dt,F-.169,Z+.06,.083,12);for(let X=0;X<V;X+=.89)s(w,Se,q*(B+.06),F-.199,H+.12+X,.145,.045,.045);const I=q*(O?8.028:4.573),E=H+.738,J=F-.382;o(w,Se,dt,F-.165,E,dt,J,E,.055),o(w,Se,dt,J,E,I,J-.186,E,.055),o(w,Se,I,J-.186,E,I,.445,E,.055),o(w,Se,I,.445,E,I+.164*q,.317,E,.056);for(let X=0;X<V/.495;X++){const st=H+.193+X*.495;if(st>Z-.064)break;s(R,f,j,(lt+F)/2+.023,st,L,.058,.032).rotation.z=-q*lc}const nt=q*(B-.55),ht=F+.55*ko;for(const X of[.095,.184])o(M,f,nt,ht+X,H+.2,nt,ht+X,Z-.2,.019);for(let X=H+.35;X<Z-.22;X+=.768)s(M,f,nt,ht+.087,X,.093,.23,.033)}for(const q of[-1,1]){ft(q,0,5.31,ka,-5.725,5.725);const O=q===-1,B=O?b.carport:t,lt=O?-Pe:ac,H=O?lr:Pe,Z=(lt+H)/2,P=H-lt;ft(q,rn,8.588,4.92,lt-.597,H+.626,O);const w=O?4:1;for(let M=0;M<=w;M++){const R=lt+.074+(P-.148)*M/w,F=O?.114:Gn;s(B,Se,q*7.884,(F+3.146)/2,R,.156,3.146-F,.162),s(B,Se,q*7.884,2.955,R,.207,.195,.214),O&&s(B,"#747679",q*7.884,.123,R,.197,.246,.197)}s(B,Se,q*7.884,2.963,Z,.181,.202,P+.635),s(B,Se,q*4.538,4.546,Z,.177,.198,P+.122);for(const M of[.1,.51,.91])s(t,Se,q*rn,5.236,-Pe+M*2*Pe,.178,.174,.198);for(const M of[1.926,4.414])s(t,Se,M*q,Wn(M)-.259,0,.166,.193,11.599)}o(t,f,0,ka,-5.823,0,ka,5.823,.112,12);const vt=new Be,Et={};for(const[q,O]of Object.entries(b))Et[q]=c(O),t.remove(O),vt.add(Et[q]);vt.add(c());function Pt(q,O,B=1,lt=O[0]){const H=lt?n.map(lt):null;!!H!=!!q.map&&(q.needsUpdate=!0),q.map=H,q.color.set(Sn(O)).multiplyScalar(B)}function xt(q){const O=Hr(q),B=O.roof[0]==="seam";for(const[lt,H]of[[u,O.front],[p,O.side]]){const Z=H[0]==="brick"&&H[1]===0,P=H[0]==="brick"?1.55:H[0]==="siding"&&H[1]===5?.78:1.26;Pt(lt,H,Z?1.98:P,Z?"sand":H[0]),Z&&lt.color.multiply(new te(1,1.14,1.38))}Pt(d,O.roof,1.33,B?null:O.roof[0]),Pt(f,O.roof,.85,null),Pt(T,O.windows,1.07,O.windows[1]>5?"grain":null),C.color.set(O.trim?Sn(O.windows):Se),Pt(x,O.soffits,1.23),Pt(y,O.soffits,1.08,O.soffits[0]==="plank"?"grain":null),Pt(m,O.base),Pt(g,O.porch,1.17,"grain"),Pt(_,O.porch,1.03,"grain"),Et.rails.visible=O.rail,Et.carport.visible=O.carport,Et.guards.visible=O.guard,Et.seams.visible=B,Et.carGuards.visible=O.carport&&O.guard,Et.carSeams.visible=O.carport&&B}return{model:vt,update:xt,glass:v,roof:d,lamps:[[-4.07,2.713,3.344],[2.45,2.69,4.013],[4.12,2.705,4.03],[6.76,2.706,2.56]]}}const cc=4.5,Wf=3,Ln=.39,Ze=-.2,ln=3.365,qe=4.93,we=3.48,Dn=1.74,Qn=5.02,mr=Math.PI/6,Ra=Math.cos(mr),eu=Math.tan(mr),La=ln+we*eu,Pa=ln+Dn*eu,Ue="#fbfaf3",Mn="#25262a",hc="#141517";function JM(n){const{root:t,group:e,material:i,add:s,box:r,beam:o,pole:a,panel:l,polygon:c,batch:h}=as(),u=(H=.76)=>i(Ue,{roughness:H}),p=u(),m=u(),g=u(.68),_=u(.57),d=i(Ue,{side:yn}),f=u(),x=u(),y=u(),v=u(.55),T=u(),C=u(),A=dl(n.panorama),D=new wn({color:"#fff1bd"}),b={guards:e(t),rails:e(t),seams:e(t)},S=i("#33343a",{metalness:.18,roughness:.36}),U=i("#b9b7ac",{metalness:.32,roughness:.27});function k(H,Z,P,w,M,R=!0){const F=e(H,Z,P,0),L=w/2,z=M/2;l(F,A,-L,L,-z,z,.067,(V,j)=>[V/w+.5,j/M+.5]);for(const V of[-1,1])r(F,hc,0,V*(z-.054),.075,w,.026,.034),r(F,hc,V*(L-.054),0,.075,.026,M,.034),r(F,v,0,V*(z-.018),.09,w,.079,.075),r(F,v,V*(L-.018),0,.09,.079,M,.075),r(F,y,V*(L+.061),-.036,.07,.092,M+.294,.14),r(F,y,V*(L+.061),-.036,.144,.083,M+.294,.012);R&&(r(F,Mn,0,0,.074,.096,M-.08,.034),r(F,v,0,0,.095,.075,M-.07,.072),r(F,v,.021,0,.122,.016,M-.124,.033)),r(F,y,0,-z-.052,.065,w+.144,.117,.13),r(F,y,0,-z+.004,.115,w+.26,.035,.16),r(F,y,0,z+.059,.077,w+.331,.105,.154),r(F,y,0,z+.118,.083,w+.392,.031,.176),r(F,y,0,z+.018,.081,w+.25,.03,.163)}function G(H,Z,P,w){r(H,"#787674",Z,P,.037,w,w,.069);for(const M of[-1,1])r(H,Ue,Z+w*.446*M,P,.063,w*.11,w,.068),r(H,Ue,Z,P+w*.446*M,.063,w,.11*w,.068);for(let M=-2;M<=2;M++)r(H,"#efeee7",Z,P+M*w*.151,.069,w*.779,w*.103,w*.11).rotation.x=-.527}function K(H,Z,P){const w=e(H,Z,P,0);r(w,Mn,0,.13,.033,.098,.244,.065),a(w,Mn,0,.18,.04,0,.231,.164,.015),a(w,Mn,0,.231,.164,0,.161,.164,.016);const M=s(w,new Di(.026,.171,.112,4),Mn,0,.127,.164);M.rotation.y=Math.PI/4,r(w,D,0,-.042,.164,.151,.22,.151);for(const F of[-1,1])for(const L of[-1,1])r(w,Mn,F*.078,-.041,.164+L*.078,.018,.228,.018);for(const F of[-.149,.074])r(w,Mn,0,F,.164,.2,.031,.2);const R=s(w,new Di(.141,.033,.066,4),Mn,0,-.197,.164);R.rotation.y=Math.PI/4}for(const H of[-1,1]){const Z=e(t,H*cc,0,0,H*Math.PI/2),P=e(t,0,0,H*Wf,H===1?0:Math.PI);l(Z,x,-2.962,2.962,0,Ln,-.038),l(P,x,-4.462,4.462,0,Ln,-.038),r(Z,Mn,0,Ln-.009,-.008,6,.037,.119),r(P,Mn,0,Ln-.009,-.008,9,.037,.119);const w=La-Wf*eu-.055;c(Z,m,[[-3,Ln],[3,Ln],[3,w],[0,La-.055],[-3,w]],0),l(P,p,-cc,cc,Ln,w,0);for(const M of[-1,1]){const R=w-Ln-.055;r(P,Ue,M*4.462,Ln+R/2,.006,.12,R,.079),r(Z,Ue,M*2.961,Ln+R/2,.006,.12,R,.079),k(Z,M*1.285,2.229,1.128,1.28),K(Z,M*2.408,2.503)}G(Z,0,4.635,.421),H===1?(k(P,-2.785,2.229,1.128,1.28),K(P,-.54,2.375)):k(P,.548,2.567,.59,.614,!1)}function W(H,Z){c(H,g,Z,0),c(H,d,Z,-.121,(P,w)=>[P/1.26,w/1.26])}function Y(H,Z,P){const w=e(t,H,ln,Z,P);return w.rotation.set(mr-Math.PI/2,w.rotation.y,0,"YXZ"),w}function ot(H,Z,P){const w=(Z+P)/2,M=P-Z;r(H,f,w,ln-.126,we-.022,M,.219,.079),r(H,_,w,ln-.017,we+.009,M,.048,.045),r(H,Ue,w,ln-.112,we+.067,M,.121,.113),a(H,Ue,Z,ln-.167,we+.081,P,ln-.167,we+.081,.053,12),r(H,Ue,w,ln-.045,we+.127,M,.028,.026);for(let R=Z+.18;R<P;R+=.7)r(H,"#dcdad3",R,ln-.137,we+.11,.026,.11,.053)}function et(H,Z){const P=(w,M,R,F)=>a(H,Ue,Z,w,M,Z,R,F,.051,14);P(ln-.125,we+.05,3.012,we+.05),P(3.018,we+.05,2.87,3.122),P(2.876,3.122,.523,3.122),P(.536,3.122,.39,3.297);for(const w of[.611,1.683,2.785])a(H,"#d6d5d2",Z,w-.024,3.122,Z,w+.024,3.122,.062,12),r(H,"#bbbcb6",Z,w,3.039,.061,.043,.09)}const at=we/Ra,ft=Dn/Ra;for(const H of[-1,1]){const Z=e(t,0,0,0,H===1?0:Math.PI),P=Y(0,we*H,Z.rotation.y),w=H===1?[[-qe,Ze-Dn],[Ze+Dn,qe]]:[[-qe,qe]];H===1?(W(P,[[-qe,0],[Ze-Dn,0],[Ze,ft],[Ze,at],[-qe,at]]),W(P,[[Ze,ft],[Ze+Dn,0],[qe,0],[qe,at],[Ze,at]])):W(P,[[-qe,0],[qe,0],[qe,at],[-qe,at]]);for(const[V,j]of w){ot(Z,V,j);const Q=e(b.guards,0,ln,H*we,Z.rotation.y);Q.rotation.set(mr-Math.PI/2,Q.rotation.y,0,"YXZ");for(const ct of[.068,.146])a(Q,_,V+.11,.568,ct,j-.11,.568,ct,.018);for(let ct=V+.17;ct<j-.096;ct+=.698)r(Q,_,ct,.568,.08,.033,.081,.178),r(Q,_,ct,.568,.016,.063,.17,.041)}const M=e(b.seams,0,ln,H*we,Z.rotation.y);M.rotation.set(mr-Math.PI/2,M.rotation.y,0,"YXZ");for(let V=-qe+.19;V<qe;V+=.48){const j=H===1?Math.max(0,Dn-Math.abs(V-Ze))/Ra:0;r(M,_,V,(at+j)/2,.022,.028,at-j,.047)}for(const V of[-1,1])et(Z,4.315*V),r(P,f,V*(qe-.024),at/2,-.109,.064,at+.031,.176),r(P,_,V*qe,at/2,-.025,.072,at+.055,.088);const R=Y(Ze+H*Dn,0,H*Math.PI/2),F=we-Dn,L=[[we,0],[Qn,0],[Qn,ft],[F,ft]];W(R,H<0?L:L.reverse().map(([V,j])=>[-V,j])),r(R,f,-H*(Qn-.021),ft/2,-.109,.068,ft+.052,.182),r(R,_,-H*Qn,ft/2,-.023,.074,ft+.047,.083),r(R,f,-H*(we+Qn)/2,.018,-.133,Qn-we,.087,.188),r(R,_,-H*(we+Qn)/2,-.017,-.014,Qn-we,.074,.061),a(t,_,Ze+H*Dn,ln+.025,we,Ze,Pa+.025,F,.045);const z=e(b.seams,Ze+H*Dn,ln,0,H*Math.PI/2);z.rotation.set(mr-Math.PI/2,z.rotation.y,0,"YXZ");for(let V=Qn-.205;V>F;V-=.48){const j=Math.max(0,we-V)/Ra;r(z,_,-H*V,(j+ft)/2,.022,.028,ft-j,.047)}}a(t,_,-qe-.032,La,0,qe+.032,La,0,.082,12),a(t,_,Ze,Pa,we-Dn,Ze,Pa,Qn+.058,.065,12);const vt=e(t,Ze,0,3),Et=e(vt,0,0,1.5),Pt=e(vt,.559,.737,0);r(Pt,y,0,1.077,.059,1.111,2.223,.118),r(Pt,hc,0,1.052,.101,1.026,2.116,.123),r(Pt,S,0,1.06,.153,.939,2.03,.072);for(const H of[.524,1.573])r(Pt,Mn,0,H,.19,.752,.825,.021),r(Pt,S,0,H,.204,.688,.744,.022);r(Pt,U,-.385,.923,.222,.056,.209,.029),a(Pt,U,-.382,.984,.221,-.382,.984,.301,.02),a(Pt,U,-.382,.984,.301,-.224,.984,.301,.016),r(Pt,Mn,0,.007,.098,1.107,.046,.314),c(Et,m,[[-1.512,3.107],[1.512,3.107],[1.512,3.375],[0,Pa-.101],[-1.512,3.375]],0),G(Et,0,3.776,.294),r(vt,d,0,3.185,.863,3.028,.105,1.914);for(const H of[-1.51,1.51])r(vt,f,H,3.223,.756,.081,.177,1.505);r(Et,f,0,3.116,0,3.085,.137,.16),r(Et,Ue,0,3.04,0,2.499,.046,.127),l(Et,x,-1.23,1.23,0,Ln,-.026);for(const H of[-1,1]){const Z=e(vt,1.228*H,0,0,H*Math.PI/2);l(Z,x,Math.min(0,-H*1.493),Math.max(0,-H*1.493),0,Ln,0),r(vt,Ue,H*1.173,1.898,1.417,.139,2.348,.14);for(const P of[.764,2.995])r(vt,Ue,H*1.173,P,1.417,.177,.084,.173)}r(vt,Mn,0,.401,.75,2.508,.046,1.527);for(let H=0;H<3;H++)r(vt,C,0,.465+H*.09,.75,2.508,.087,1.518);for(let H=0;H<11;H++)r(vt,T,0,.705,.07+H*.138,2.558,.062,.133);for(let H=0;H<3;H++)r(Et,T,.593,.526-H*.18,.151+H*.294,1.199,.064,.315),r(Et,C,.593,.438-H*.18,.255+H*.294,1.14,.129,.062);for(const H of[.051,1.136]){const Z=e(Et,H,0,0,-Math.PI/2);o(Z,C,0,.528,.865,.029,0,.152,.1)}const xt=e(b.rails,Ze,0,3);for(const H of[-1.172,1.172])r(xt,Ue,H,1.183,.111,.106,.901,.104);r(xt,Ue,.014,1.18,1.439,.113,.92,.116);for(const H of[.014,1.172])r(xt,Ue,H,.555,2.387,.113,1.11,.116),r(xt,Ue,H,1.12,2.387,.149,.046,.145);for(let H=0;H<3;H++){const Z=.965+H*.305;r(xt,Ue,-.581,Z,1.476,1.194,.126,.069);for(const P of[-1.172,1.172])r(xt,Ue,P,Z,.762,.068,.126,1.304);for(const P of[.014,1.172]){const w=e(xt,P,0,0,-Math.PI/2);o(w,Ue,1.456,Z,2.396,Z-.553,0,.121,.071)}}const q=new Be,O={};for(const[H,Z]of Object.entries(b))O[H]=h(Z),q.add(O[H]),t.remove(Z);q.add(h());function B(H,Z,P=1,w=Z[0]){const M=w?n.map(w):null;!!M!=!!H.map&&(H.needsUpdate=!0),H.map=M,H.color.set(Sn(Z)).multiplyScalar(P)}function lt(H){const Z=Hr(H);B(m,Z.front,1.31),B(p,Z.side,1.21),B(g,Z.roof,1.35,Z.roof[0]==="seam"?null:Z.roof[0]),B(_,Z.roof,.82,null),B(d,Z.soffits,1.175),B(f,Z.soffits,1.03,Z.soffits[0]==="plank"?"grain":null),B(v,Z.windows,1.05,Z.windows[1]>5?"grain":null),y.color.set(Z.trim?Sn(Z.windows):Ue),B(T,Z.porch,1.2,"grain"),B(C,Z.porch,1.04,"grain"),B(x,Z.base,.972),O.guards.visible=Z.guard,O.rails.visible=Z.rail,O.seams.visible=Z.roof[0]==="seam"}return{model:q,update:lt,glass:A,roof:g,lamps:[[-.54,2.36,3.55],...[-1,1].flatMap(H=>[-2.408,2.408].map(Z=>[H*5.04,2.5,Z]))]}}const lo=new $;function Pn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;lo.copy(t),lo[i]=0,lo.normalize();const c=.5*o/(o+a),h=1-lo.angleTo(n)/l;return Math.sign(lo[e])===1?h*c:a/(o+a)+c+c*(1-h)}class qi extends Ns{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new $,c=new $,h=new $(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,m=this.attributes.uv.array,g=u.length/6,_=new $,d=.5/o;for(let f=0,x=0;f<u.length;f+=3,x+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/g)){case 0:_.set(1,0,0),m[x+0]=Pn(_,c,"z","y",r,i),m[x+1]=1-Pn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),m[x+0]=1-Pn(_,c,"z","y",r,i),m[x+1]=1-Pn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),m[x+0]=1-Pn(_,c,"x","z",r,t),m[x+1]=Pn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),m[x+0]=1-Pn(_,c,"x","z",r,t),m[x+1]=1-Pn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),m[x+0]=1-Pn(_,c,"x","y",r,t),m[x+1]=1-Pn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),m[x+0]=Pn(_,c,"x","y",r,t),m[x+1]=1-Pn(_,c,"y","x",r,e);break}}static fromJSON(t){return new qi(t.width,t.height,t.depth,t.segments,t.radius)}}function ep(n,t){const{root:e,add:i,material:s,batch:r}=as(),o=n==="svoi",a=new Be,l=ai(25892),{sin:c,cos:h,PI:u}=Math,p=Kn(t?1024:1536),m=p.getContext("2d"),g=t?Math.max(t.width,t.depth)+10:24,_=p.width/g;m.scale(_,_),m.translate(g/2,g/2);function d(xt,q,O,B,lt,H,Z=0){m.save(),m.filter="blur("+lt*_+"px)",m.translate(xt,q),m.rotate(Z),m.fillStyle="rgba(40,34,25,"+H+")",m.fillRect(-O/2,-B/2,O,B),m.restore()}const f=n==="timbaxl",x=s("#bfbdb4",{roughness:.93}),y=[];if(t){for(const[q,O,B,lt]of t.footprints)d(q+.49,O-.25,B+.64,lt+.63,.91,.26),d(q,O,B+.14,lt+.16,.286,.53),d(q,O,B+.04,lt+.04,.063,.63);const xt=new qi(1.22,.078,.426,2,.022);for(const q of t.decks){if(q.step===!1)continue;const O=q.face*u/2,B=q.step;for(let lt=0;lt<3;lt++){const H=q.d/2+1.184+.49*lt,Z=q.cx-t.cx+h(O)*B+c(O)*H,P=q.cz-t.cz+h(O)*H-c(O)*B;i(e,xt,x,Z,.018,P).rotation.y=O,d(Z,P,1.26,.446,.057,.59,O),y.push([Z,P])}}}else if(f){d(1.05,-.46,10.96,11.86,1.3,.24,-.05);for(const[q,O,B,lt]of[[0,0,8.94,10.18],[6.196,2.77,3.51,4.63]])d(q+.34,O-.18,B+.37,lt+.37,.62,.48),d(q,O,B,lt,.112,.72);const xt=new qi(1.56,.078,.43,2,.028);for(const q of[-3.475,3.2]){d(q,5.52,2.1,1.12,.144,.45);for(let O=0;O<3;O++){const B=6.294+.493*O;i(e,xt,x,q,.018,B),d(q,B,1.57,.44,.049,.52)}}}else if(d(1.59,-.76,10.96,7.86,1.37,.158,-.093),d(.63,-.43,9.6,6.59,.66,.205),d(.26,-.14,9.03,6.05,.34,.23),d(0,0,9.15,6.23,.39,.39),d(0,0,9,6.04,.082,.72),d(-.16,3.8,3.17,1.68,.37,.31),d(o?-.2:.12,3.78,o?2.54:2.1,1.56,.057,.69),o){d(.416,4.96,1.24,1.03,.12,.55);const xt=new qi(1.29,.077,.46,2,.022);for(let q=0;q<3;q++){const O=5.61+.526*q;i(e,xt,x,.42,.018,O),d(.42,O,1.3,.47,.045,.58)}}else{const xt=new qi(.49,.077,1.24,2,.022);for(let q=0;q<5;q++){const O=-1.978-.56*q;i(e,xt,x,O,.018,3.77),d(O,3.77,.494,1.27,.048,.58)}}const v=s("#383a36",{roughness:.69}),T=["#88837b","#9c988e","#b9b6aa","#7e7b73","#cbc8bd"];function C(xt,q,O){const B=i(e,new zh(O,0),T[Math.floor(l()*5)],xt,.017,q);B.rotation.set(l(),l()*6,l()),B.scale.set(1,.5+l()*.52,.6+l()*.45)}const A=[],D=[];function b(xt,q,O,B,lt=1){A.push(...xt,...q,...O);for(const H of[.57,.81,1.11])D.push(B.r*H*lt,B.g*H*lt,B.b*H*lt)}function S(xt,q,O,B,lt,H,Z,P,w){const M=h(B),R=c(B),F=Z*R,L=-Z*M,z=[xt+F*.6,q,O+L*.6],V=[xt-F*.6,q,O-L*.6],j=xt+M*lt*.34,Q=O+R*lt*.34,ct=[j+F,q+H*.63,Q+L],dt=[j-F,q+H*.63,Q-L],I=[xt+lt*M,q+H*w,O+lt*R];b(z,V,ct,P,.57),b(V,dt,ct,P,.76),b(ct,dt,I,P,1.12)}const U=[],k=["#465028","#727e3f","#8d9551","#a19854","#aba65c","#626b34"].map(xt=>new te(xt));function G(xt,q,O,B=0,lt=!1){for(let H=0;H<(lt?320:108);H++){const Z=l()*2*u,P=l(),w=(.46+l()*.55)*(1-P*.32),M=k[Math.floor(l()*k.length)];if(S(xt+O*P*h(Z)*.132,B,q+O*P*c(Z)*.132,Z,P*O*.71,O*w,(lt?.014:.011)*O,M,1.12-P*P*.65),H<14){const R=l()*.59;S(xt,B,q,Z,O*R,O*(.92+l()*.36),.003*O,M,1.02)}}B||d(xt,q,O*.66,O*.66,O*.19,.66)}const K=["#303e19","#445221","#64712b","#81923a","#98a441","#65732a","#425f22"].map(xt=>new te(xt));function W(xt,q,O,B=0){U.push({x:xt,y:B,z:q,r:O});const lt=i(e,new No(O*.83,1),"#29351a",xt,B+O*.49,q);lt.scale.y=.886;for(let H=0;H<1350;H++){const Z=l()*2*u,P=l()*1.55-.55,w=Math.sqrt(1-P*P),M=O*(.82+.21*l()),R=xt+M*w*h(Z),F=q+M*w*c(Z),L=B+O*.5+.9*M*P,z=K[Math.floor(l()*7)].clone().multiplyScalar(.38+P*.76+l()*.57),V=O*(l()-.5)*.216,j=O*(l()-.5)*.217;b([R+V,L,F+j],[R-V,L-O*.017,F-j],[R+.125*O*h(Z),L+O*(.085+l()*.13),F+.125*O*c(Z)],z)}B||d(xt,q,O*1.95,O*1.95,O*.45,.67)}function Y(xt,q,O,B=1){const lt=h(O),H=c(O),Z=(P,w)=>[xt+(lt*P+H*w)*B,q+(H*P-lt*w)*B];for(let P=0;P<34;P++){const[w,M]=Z(l()*2.2-1.08,l()*.61-.28);C(w,M,(.02+l()*.077)*B)}d(xt,q,2.1*B,.52*B,.138,.31,O),W(...Z(-.13,-.018),.416*B),W(...Z(.406,-.063),.234*B),G(...Z(-.694,-.07),.61*B),G(...Z(.069,.317),.318*B),G(...Z(.752,.005),.44*B),G(...Z(-.438,.294),.246*B);for(let P=0;P<9;P++)G(...Z(l()*1.7-.85,l()*.24+.175),(.095+l()*.125)*B)}if(t){const xt=[];for(const[q,O,B,lt]of t.footprints)for(const H of[0,1,3,2]){const Z=H*u/2;for(const P of[-1,1]){const w=P*((H%2?lt:B)/2-1.11),M=(H%2?B:lt)/2+.53,R=q+h(Z)*w+c(Z)*M,F=O+h(Z)*M-c(Z)*w;xt.length>=8||y.some(([L,z])=>Math.hypot(L-R,z-F)<1.86)||xt.some(([L,z])=>Math.hypot(L-R,z-F)<1.91)||t.footprints.some(([L,z,V,j])=>Math.abs(R-L)<V/2+.39&&Math.abs(F-z)<j/2+.39)||t.blocks.some(L=>L.walls[0].includes("g")&&Math.abs(F-(L.z-t.cz+L.d/2))<1.4&&R<L.x-t.cx-L.w/2+4.05)||(xt.push([R,F]),Y(R,F,u-Z,.84+l()*.16))}}}else if(f)Y(-1.379,5.539,u,.976),Y(.693,5.525,u,1.068),Y(5.632,5.586,u,1.07),Y(7.451,5.544,u,.874),Y(8.389,3.86,u/2,.872),Y(4.966,-2.36,u/2,1.16),Y(-4.926,4.16,-u/2,.902),Y(-2.885,-5.562,0,1.1),Y(2.612,-5.58,0,.92);else{Y(-4.986,1.65,-u/2,1.09),Y(-4.906,-1.84,-u/2,.83),W(-4.912,-2.523,.254);for(let xt=0;xt<115;xt++){const q=l()*5.92-2.96,O=-4.485-l()*.255;C(O,q,.026+l()*.063),xt%12===0&&G(O,q,l()*.256+.051)}d(-4.54,0,.33,5.87,.096,.4),Y(2.372,3.526,u,.932),Y(4.128,3.477,u,.846),G(3.469,3.432,.775),W(4.228,3.536,.502),W(3.722,3.837,.258),Y(4.921,-.7,u/2,.83),Y(-2.586,-3.466,0,.98),Y(3.03,-3.412,0,.72),o&&(Y(-2.797,3.503,u,1.01),W(-1.9,3.876,.31),G(-1.693,4.14,.43),G(1.53,4.47,.53),W(1.74,4.245,.32),W(-1.27,4.854,.405),d(-.62,4.958,.4,.4,.075,.52))}if(!t){const xt=f?2.395:o?-.62:-.432,q=f?4.636:o?4.958:3.532,O=f?3.665:o?0:.55;i(e,new Di(.197,.136,.359,24),v,xt,O+.181,q),i(e,new Di(.207,.205,.046,24),v,xt,O+.35,q),G(xt,q,.462,O+.35,!0)}const ot=new Fe;ot.setAttribute("position",new ae(A,3)),ot.setAttribute("color",new ae(D,3)),ot.computeVertexNormals();const et=new Ie(ot,new Nd({side:yn,vertexColors:!0}));et.castShadow=et.receiveShadow=!0,a.add(et,r());const at=new Ie(new os(g,g),new wn({map:new Os(p),transparent:!0,depthWrite:!1}));at.rotation.x=-u/2,a.add(at);const ft=new Be,vt=new No(1,1),Et=s("#e9f4ff");for(const{x:xt,y:q,z:O,r:B}of U)i(ft,vt,Et,xt,q+B*.99,O).scale.set(.98*B,B*.61,.979*B);const Pt=r(ft);return a.add(Pt),a.winter=xt=>{Pt.visible=xt,et.material.color.set(xt?"#a1bcc5":"#ffffff"),x.color.set(xt?"#abb5ba":"#bfbdb4")},a}const on="#283236",hr="#ac6031",co="#d99554",ti="#e5f1fb";function QM(n){const t=Kn(128),e=t.getContext("2d"),i=e.createRadialGradient(64,64,1,64,64,63);for(const[s,r]of[[0,1],[.35,.67],[1,0]])i.addColorStop(s,"rgba("+n+","+r+")");return e.fillStyle=i,e.fillRect(0,0,128,128),new Os(t)}function np(n,t,e){const{root:i,add:s,box:r,pole:o,batch:a}=as(),l=ai(250+n),{sin:c,cos:h,PI:u}=Math,p=new No(1,0);function m(d,f,x,y,v,T,C){const A=s(i,p,C,d,f,x);return A.scale.set(y,v,T),A.rotation.y=l()*u,A}function g(d,f,x,y,v,T,C,A=12){return s(i,new Di(y,v,T,A),C,d,f,x)}if(n===0){g(0,2,0,.033,.125,4,"#604633");const d=["#214934","#296148","#3a7655","#427f54","#236953"];for(let f=0;f<17;f++){const x=f/17,y=.93*(1-x)+.115,v=.68+x*3.47;g(0,v+.04,0,y*.17,y*.61,.74,d[f%3],9);for(let T=0;T<12;T++){const C=f*2.39+T*u/6,A=y*(.74+l()*.29);for(let D=0;D<3;D++){const b=A*(.32+D*.21),S=m(c(C)*b,v-b*.37+l()*.09,h(C)*b,.095+y*.15,.1+y*.1,y*.29,d[(f+T+D)%5]);S.rotation.set(.46,C,0,"YXZ"),t&&D>0&&m(S.position.x,S.position.y+.116,S.position.z,.093+y*.149,.11+y*.051,y*.265,ti).rotation.copy(S.rotation)}}}g(0,3.98,0,0,.19,.56,t?ti:d[2])}else if(n===1){const d="#765337";o(i,d,0,0,0,.07,1.58,-.07,.118);const f=["#658d3b","#7b9f42","#8ba54b","#547d38","#9db255"];for(let x=0;x<14;x++){const y=x*2.4,v=.52+.21*l(),T=v*c(y),C=v*h(y),A=1.53+l()*.73+x*.06;o(i,d,.05,1,-.05,T,A,C,.054);for(let D=0;D<8;D++){const b=T+l()*.8-.4,S=C+l()*.8-.4,U=A+.18+l()*.5;o(i,d,T,A,C,b,U,S,.022);const k=t?.145:.375;m(b,U,S,k,k*.92,k,t?ti:f[D%5]),!t&&D<4&&m(b+.23*c(y),U-.17,S+.23*h(y),.067,.074,.067,"#db4024")}}}else if(n===2){for(let d=0;d<3;d++)g(0,.068+d*.088,0,.708,.708,.079,d===1?hr:co,24);g(0,.269,0,.67,.67,.026,t?ti:"#554339",24);for(let d=0;d<70;d++){const f=d*2.39,x=.62*Math.sqrt((d+.5)/70),y=c(f)*x,v=h(f)*x,T=.43+.19*l()-.12*x;if(m(y,T-.112,v,.16,.135,.14,t?"#365d53":d%2?"#659145":"#3e703d"),t)m(y,T-.02,v,.165,.099,.149,ti);else{const C=["#f5d378","#fef6e3","#e58b93","#ae80cd"][d%4];for(let A=0;A<5;A++)m(y+.052*c(A*1.257),T,v+.052*h(A*1.257),.042,.042,.042,C);m(y,T+.031,v,.031,.034,.031,"#eca737")}}}else if(n===3){for(const d of[-.743,.743]){for(const f of[-.22,.22])r(i,on,d,.208,f,.077,.416,.077);r(i,on,d,.395,0,.089,.092,.598),r(i,on,d,.665,-.24,.076,.731,.075),r(i,on,d,.65,0,.059,.054,.507),r(i,on,d,.554,.207,.055,.21,.052)}for(let d=0;d<4;d++)r(i,d%2?co:hr,0,.461,d*.146-.217,1.818,.063,.133),d<3&&r(i,d%2?co:hr,0,.637+.161*d,-.192,1.818,.135,.066);t&&(r(i,ti,0,.516,0,1.818,.055,.575),r(i,ti,0,1.048,-.192,1.819,.04,.085))}else if(n===4){g(0,.162,0,.086,.173,.319,on),g(0,1.15,0,.043,.071,1.961,on);for(const d of[.28,.38,1.91])g(0,d,0,.09,.09,.062,"#ab8657");g(0,2.025,0,.208,.076,.15,on,8),g(0,2.287,0,.174,.144,.395,new wn({color:e?"#ffe9a8":"#f6edd6"}),8);for(const d of[-1,1])for(const f of[-1,1])o(i,on,d*.11,2.055,f*.11,d*.124,2.485,f*.124,.012);g(0,2.534,0,.049,.289,.155,on,8),t&&g(0,2.567,0,.043,.273,.148,ti,8),g(0,2.64,0,.015,.045,.147,on)}else{for(const d of[-1,1]){const f=d*1.047;for(const x of[-.73,.73])o(i,hr,f,0,x,f,2.222,0,.075),o(i,on,f,0,x,f,.214,x*.902,.083),o(i,on,d*.721,2.145,0,d*.721,.524,x*.326,.016);r(i,co,f,.864,0,.098,.094,.934),r(i,on,d*.712,.48,0,.072,.077,.63),r(i,on,d*.712,.725,-.216,.061,.49,.063)}r(i,hr,0,2.193,0,2.496,.147,.152);for(let d=0;d<4;d++)r(i,co,0,.534,d*.148-.221,1.552,.049,.133),r(i,hr,0,.625+.112*d,-.175,1.55,.098,.055);t&&(r(i,ti,0,2.299,0,2.499,.066,.165),r(i,ti,0,.585,0,1.545,.058,.596))}const _=a();if(n===4&&e){const d=new yd({map:QM("255,182,74"),transparent:!0,opacity:.65,depthWrite:!1,blending:wo}),f=new R1(d);f.position.y=2.28,f.scale.set(1.58,1.58,1),_.add(f);const x=new Ie(new os(4.4,4.4),new wn({map:d.map,transparent:!0,opacity:.6,depthWrite:!1,blending:wo}));x.position.y=.018,x.rotation.x=-u/2,_.add(x)}return _}function ja(n){const t=Kn(768),e=t.getContext("2d"),i=ai(189);e.fillStyle=n?"#dce7f1":"#83a75c",e.fillRect(0,0,768,768);for(let r=0;r<65;r++){const o=i()*768,a=i()*768,l=i()>.42,c=e.createRadialGradient(o,a,0,o,a,40+i()*135);c.addColorStop(0,n?"#f8fcff35":l?"#e1e77c4a":"#2e663653"),c.addColorStop(1,n?"#f8fcff00":l?"#e1e77c00":"#2e663600"),e.fillStyle=c,e.fillRect(o-180,a-180,360,360)}for(let r=0;r<33e3;r++){const o=i()*768,a=i()*768;e.fillStyle=i()<.52?"rgba(255,255,194,.19)":"rgba(24,56,28,.14)",e.globalAlpha=n?.42:1,e.fillRect(o,a,1+i()*1.7,1+i()*5)}const s=new Os(t);return s.wrapS=s.wrapT=Tr,s.repeat.set(3.8,3.8),s.colorSpace=cn,s.anisotropy=4,s}function ty(){const n=new Be,t=[ja(!1),ja(!0)];function e(l,c,h,u,p){const m=new Ie(new qi(l,c,h,4,.125),new Lr({color:p,roughness:.95}));return m.position.y=u,m.receiveShadow=!0,n.add(m),m.material}const i=e(18,.27,16,-.149,"#ffffff"),s=e(17.91,.307,15.91,-.367,"#917153"),r=Kn(560,520),o=r.getContext("2d");o.filter="blur(18px)",o.fillStyle="#283638",o.fillRect(61,62,440,397);const a=new Ie(new os(22.4,20.8),new wn({map:new Os(r),transparent:!0,opacity:.38,depthWrite:!1}));return a.rotation.x=-Math.PI/2,a.position.y=-.543,n.add(a),{model:n,set(l){i.map=t[Number(l)],s.color.set(l?"#8a949f":"#907354")}}}function nu(n){const t=[],e=new Lr({color:"#e4eff7",map:ja(!0),roughness:.98});e.userData.snow=!0,n.model.traverse(i=>{if(i.material!==n.roof)return;const s=new Ie(i.geometry,e);s.position.y=.057,s.receiveShadow=!0,t.push({cap:s,parent:i.parent})});for(const{parent:i,cap:s}of t)i.add(s),s.visible=!1;return{set visible(i){for(const{cap:s}of t)s.visible=i}}}function ey(n,t,e,i,s,r){const o=new Map,a=new Be,l=new Ie(new Gh(.89,1,64),new wn({color:"#fffcc8",side:yn}));l.rotation.x=-Math.PI/2,l.visible=!1,n.add(a,l);const c=new yg,h=new Si(new $(0,1,0),0),u=new $,p=new Us;let m=!1,g=null,_,d,f=1,x=-1,y,v;function T(k){x=k;const G=_.items[k];l.visible=m&&!!G,l.visible&&(l.scale.setScalar(ni[G.type].r+.19),l.position.set(G.x*f,.04,G.z*f),l.material.color.set("#fffcc8"))}function C(k,G,K,W,Y){m=K,_=G,d=k.id,f=Va(d);const ot=K||_.items.length>0;ot&&!g&&(g=ty(),n.add(g.model)),g&&(g.model.visible=ot,g.model.scale.set(f,1,f),g.set(_.winter));for(const[et,at]of _.items.entries()){const ft=at.type+"-"+_.winter+"-"+(at.type===4&&W);o.has(ft)||o.set(ft,np(at.type,_.winter,W)),a.children[et]||a.add(new Be);const vt=a.children[et];vt.name!==ft&&(vt.clear(),vt.name=ft,vt.add(o.get(ft).clone())),vt.position.set(at.x*f,0,at.z*f),vt.rotation.y=at.turn*Math.PI/4}for(;a.children.length>_.items.length;)a.remove(a.children.at(-1));T(Y)}function A(k){const G=e.getBoundingClientRect();return c.setFromCamera({x:(k.clientX-G.left)*2/G.width-1,y:1-(k.clientY-G.top)*2/G.height},t),c.ray}function D(k){let G=1/0,K=-1;function W(Y,ot,et,at,ft){p.min.set(Y,0,ot),p.max.set(et,ft,at),k.intersectBox(p,u)&&(G=Math.min(G,u.distanceTo(k.origin)))}if(Ai[d])for(const[Y,ot,et,at,ft]of Ai[d].footprints)W(Y-et/2,ot-at/2,Y+et/2,ot+at/2,ft);else d==="timbaxl"?(W(-4.45,-5.075,4.45,5.075,5.59),W(4.45,.465,7.95,5.075,3.25)):W(-4.52,-3.04,4.52,3.04,d==="barn"?5.31:3.85);return _.items.forEach(({x:Y,z:ot,type:et},at)=>{const ft=ni[et].r;p.min.set(Y*f-ft,0,ot*f-ft),p.max.set(Y*f+ft,ni[et].height,ot*f+ft),k.intersectBox(p,u)&&u.distanceTo(k.origin)<G&&(G=u.distanceTo(k.origin),K=at)}),K}const b=k=>Math.round(k*2/f)/2;function S(k,G=0,K=0){if(!k.intersectPlane(h,u)||!_.items[x])return null;const W={..._.items[x],x:b(u.x+G),z:b(u.z+K)};return tl(d,_.items,W,x)?W:null}e.addEventListener("pointerdown",k=>{if(!m||k.button!==0)return;if(!k.isPrimary){v=null;return}const G=A(k),K=D(G);if(v=null,K<0){v={x:k.clientX,y:k.clientY,id:k.pointerId};return}if(!G.intersectPlane(h,u))return;k.stopImmediatePropagation(),i();const W=_.items[K];y={id:k.pointerId,dx:W.x*f-u.x,dz:W.z*f-u.z},e.setPointerCapture(k.pointerId),e.classList.add("drag"),T(K),r("select",K)},!0),e.addEventListener("pointermove",k=>{if(v&&Math.hypot(k.clientX-v.x,k.clientY-v.y)>5&&(v=null),!(!y||y.id!==k.pointerId||!m)){if(k.stopImmediatePropagation(),y.item=S(A(k),y.dx,y.dz),l.material.color.set(y.item?"#fffcc8":"#fa754e"),y.item){const{x:G,z:K}=y.item;a.children[x].position.set(G*f,0,K*f),l.position.set(G*f,.04,K*f)}s()}},!0);function U(k){if(y&&y.id===k.pointerId){const G=y.item;y=null,e.classList.remove("drag"),k.type==="pointerup"&&G?r("move",G):r("select",x)}else if(m&&v?.id===k.pointerId&&k.type==="pointerup"&&x!==-1){const G=S(A(k));G?r("move",G):r("select",-1)}v=null}for(const k of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(k,U,!0);return{update:C,marker:l}}const ny={barn:tp,svoi:JM,timbaxl:KM};function ip(n,t){return(ny[t.id]||YM)(n,t)}function iy(n,t,e,i,s){const r=new hl({antialias:!0,alpha:!0,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=el,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;const o=r.domElement;o.tabIndex=0,o.setAttribute("aria-label","3D-модель дома. Используйте стрелки для вращения, плюс и минус для масштаба."),n.append(o);const a=new rl,l=new pn(26,1,.1,190),c=new Map;let h,u;const p=new al("#f5f8ff","#e1d8cc",1.81),m=new Pr("#fff0d9",2.62);m.position.set(-7,10,4),m.castShadow=!0,Object.assign(m.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:.5,far:29}),m.shadow.mapSize.set(2048,2048),m.shadow.normalBias=.018,m.shadow.bias=-14e-5;const g=new Pr("#e7efff",.68);g.position.set(6,5,-4),a.add(p,m,g);const _=new Be;a.add(_);let d,f=!1;const x=ey(a,l,o,ft,et,s),y={zoom:1,offset:0};function v(){Object.assign(y,f?{angle:-.56,pitch:.565}:{angle:h.camera.angle,pitch:h.camera.pitch}),Object.assign(D,y)}function T(L,z,V){const j=z||L.items.length>0;d=L,j!==f&&(f=j,ft(),v());const Q=Va(h.id),ct=(f?14:8)*Q;Object.assign(m.shadow.camera,{left:-ct,right:ct,top:ct+1,bottom:-ct,far:(f?39:29)*Q}),m.shadow.camera.updateProjectionMatrix(),m.position.set(-7,10,4).multiplyScalar((f?1.46:1)*Q),x.update(h,d,z,C,V),u.snow.visible=L.winter,u.garden.winter(L.winter),r.shadowMap.needsUpdate=!0,et()}let C=!1;function A(L){C=L,p.color.set(L?"#a0b7df":"#f5f8ff"),p.groundColor.set(L?"#8b7b76":"#e1d8cc"),p.intensity=L?.93:1.81,m.color.set(L?"#ffbe8e":"#fff0d9"),m.intensity=L?.82:2.62,g.color.set(L?"#acc6ff":"#e7efff"),g.intensity=L?1.18:.68,u.glass.uniforms.dusk.value=L?1:0,_.visible=L,et()}const D={};let b=!1,S=0,U=0,k=0,G=0,K=0,W=null;const Y=$a.clamp;function ot(){const{angle:L,pitch:z,zoom:V,offset:j}=D,Q=G/K,ct=h.camera,dt=j+(f?Math.max(.25,ct.target-5.22*z):ct.target),I=K<550,E=I?window.innerHeight<=550&&G>K?108:146:Math.min(266,K*.338),J=Math.max(0,Math.sin(z)-Math.sin(ct.pitch)),nt=Va(h.id),ht=ct.extent+(13.5*nt-ct.extent)*J*1.25,X=ct.width||(I||Q<1?13.4:15.45),st=f?nt*Math.max(26.65/Q,Math.max(12,5.25+21*Math.sin(z))*K/Math.max(130,K-E)):Math.max(ct.minHeight,X/Q,ht*K/Math.max(145,K-E)),ut=(f?46:29)*nt;l.position.set(ut*Math.sin(L)*Math.cos(z),dt+ut*Math.sin(z),ut*Math.cos(L)*Math.cos(z)),l.lookAt(0,dt,0),l.aspect=Q,l.fov=360/Math.PI*Math.atan(st/(2*V*ut)),l.updateProjectionMatrix(),r.render(a,l)}function et(){S||(S=requestAnimationFrame(at))}function at(L){const z=Math.min(.16,(L-U)/1e3);if(S=0,U=L,b&&(D.angle+=z*.32),k&&(D.angle+=k*z,k*=Math.pow(.014,z),Math.abs(k)<.018&&(k=0)),W){const V=Y((L-W.t)/W.d,0,1);for(const j in W.to)D[j]=$a.lerp(W.from[j],W.to[j],1-(1-V)**3);V>=1&&(W=null)}ot(),(b||k||W)&&et()}function ft(){W=null,k=0,b&&e(!1),b=!1,et()}function vt(){if(!n.clientWidth||!n.clientHeight)return;G=n.clientWidth,K=n.clientHeight;const L=Math.min(2,Math.max(1.35,window.devicePixelRatio),Math.sqrt(235e4/(G*K)));L!==r.getPixelRatio()&&r.setPixelRatio(L),r.setSize(G,K),et()}new ResizeObserver(vt).observe(n),vt();function Et(){const L=!b;ft(),b=L,e(L),et()}function Pt(L,z=280){ft(),W={to:L,from:{...D},d:z,t:performance.now()},et()}function xt(){D.angle=y.angle+Math.atan2(Math.sin(D.angle-y.angle),Math.cos(D.angle-y.angle)),Pt(y,480)}function q(L,z=!1){const V=Y((W?.to.zoom||D.zoom)*L,.68,2.52);z?(ft(),D.zoom=V,V<=1&&(D.offset=0),et()):Pt({zoom:V,offset:V<=1?0:D.offset})}const O=new Map;let B=0,lt=0;const H=()=>{const[L,z]=O.values();return Math.hypot(L.x-z.x,L.y-z.y)};o.addEventListener("pointerdown",L=>{L.button!==0&&L.button!==2||(ft(),O.set(L.pointerId,L),B=L.timeStamp,lt=0,o.setPointerCapture(L.pointerId),o.classList.add("drag"))}),o.addEventListener("pointermove",L=>{const z=O.get(L.pointerId);if(!z)return;const V=O.size===2?H():0;O.set(L.pointerId,L);const j=L.y-z.y;if(V>1)q(H()/V,!0),D.offset=Y(D.offset+j*.004,-2.1,2.15);else if(L.buttons===2||L.shiftKey)D.offset=Y(D.offset+j*.012,-2.12,2.18);else{const Q=(z.x-L.x)*5.7/G;D.angle+=Q,D.pitch=Y(D.pitch+j*2.35/K,-.079,1.26),lt=Y(Q*1e3/Math.max(12,L.timeStamp-B),-2.85,2.85)}B=L.timeStamp,et()});function Z(L){O.has(L.pointerId)&&(O.delete(L.pointerId),O.size===0&&(o.classList.remove("drag"),L.type==="pointerup"&&L.timeStamp-B<65&&(k=lt*.67),et()),lt=0)}for(const L of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(L,Z);o.addEventListener("contextmenu",L=>L.preventDefault()),o.addEventListener("wheel",L=>{L.preventDefault(),q(Math.exp(-Y(L.deltaY,-160,160)*.00124),!0)},{passive:!1}),o.addEventListener("keydown",L=>{const z={ArrowLeft:()=>Pt({angle:D.angle+.42}),ArrowRight:()=>Pt({angle:D.angle-.42}),ArrowUp:()=>Pt({pitch:Y(D.pitch+.14,-.079,1.26)}),ArrowDown:()=>Pt({pitch:Y(D.pitch-.14,-.079,1.26)}),"+":()=>q(1.2),"=":()=>q(1.2),"-":()=>q(.8333333333333334),Home:xt};z[L.key]&&(L.preventDefault(),z[L.key]())});function P(L){u.update(L),r.shadowMap.needsUpdate=!0,et()}function w(L){const z=new Set,V=new Set,j=new Set;L.model.traverse(Q=>{Q.isMesh&&(V.add(Q.geometry),z.add(Q.material),Q.material.map&&(Q.geometry.type==="PlaneGeometry"||Q.material.userData.snow)&&j.add(Q.material.map))});for(const Q of[...z,...V,...j])Q.dispose();c.delete(L.id)}function M(L){if(h!==L){if(ft(),!c.has(L.id)){c.size>=2&&w(c.values().next().value);const z=ip(t,L);z.id=L.id,z.snow=nu(z),z.garden=ep(L.id,L.design),z.model.add(z.garden),c.set(L.id,z)}u&&a.remove(u.model),h=L,u=c.get(h.id),c.delete(h.id),c.set(h.id,u),a.add(u.model),_.clear();for(const z of u.lamps){const V=new kd("#ffbb65",2.55,3.2,1.7);V.position.set(...z),_.add(V)}A(C),v(),o.setAttribute("aria-label","3D-модель дома «"+h.name+"». Стрелки вращают дом, плюс и минус меняют масштаб."),r.shadowMap.needsUpdate=!0}}function R(L){const V=(h.camera.entry||0)+{entry:0,rear:Math.PI,left:-Math.PI/2,right:Math.PI/2,above:0}[L],j=D.angle,Q=Math.atan2(Math.sin(V-j),Math.cos(V-j)),ct=matchMedia("(prefers-reduced-motion: reduce)").matches?1:520;Pt({angle:j+Q,pitch:L==="above"?1.26:.085,offset:0,zoom:L==="above"?1.25:1},ct)}function F(){const L={w:G,h:K,position:{...D},ratio:r.getPixelRatio()};G=1600,K=1050,r.setPixelRatio(1),r.setSize(G,K,!1);const z=x.marker.visible;x.marker.visible=!1,D.zoom=1.008,D.offset=0,ot();const V=document.createElement("canvas");V.width=G,V.height=K;const j=V.getContext("2d");ul(V,G,C,d),j.drawImage(o,0,0);const Q=V.toDataURL("image/jpeg",.94);return x.marker.visible=z,G=L.w,K=L.h,Object.assign(D,L.position),r.setPixelRatio(L.ratio),r.setSize(G,K,!1),ot(),Q}return M(i),{choose:M,update:P,reset:xt,zoom:q,rotate:Et,stop:ft,capture:F,fit:vt,angle:R,light:A,landscape:T}}function sy(n,t,e,i,s){let r="facade",o="front",a={};const l=()=>e.uniform?e.uniform==="side"?"side":"front":o,c=(g,_)=>a[g+_]??Wd[_]??0;function h(g,_=!1){return'<span class="texture" style="background-color:'+Sn(g)+";background-image:url("+t(g,_)+')"></span>'}function u(g,_){return'<button class="switch" data-toggle="'+g+'" role="switch" aria-checked="'+!!e[g]+'">'+_+"<span></span></button>"}function p(g){const _=g==="facade",d=_?l():g,{choices:f,color:x}=uh[d]||hh[g],[y,v]=e[d],T=[];return _&&!e.uniform&&(T.push('<div class="zones" role="group" aria-label="Зона фасада">'+Object.entries(uh).map(([C,A])=>'<button data-zone="'+C+'" aria-pressed="'+(C===d)+'">'+(i.zones?.[C]||A.title)+"</button>").join("")+"</div>"),i.inserts&&o==="side"&&T.push('<p class="side-note">Вместе с боковыми стенами меняются вертикальные вставки на фронтонах.</p>')),f.length>1&&(_&&e.uniform&&T.push('<p class="label">Материал всего фасада</p>'),_||T.push('<p class="label">'+(g==="soffits"?"Тип подшивки":"Материал")+"</p>"),T.push('<div role="group" aria-label="Материал" class="materials" style="--count:'+f.length+'">'+f.map(C=>{const A=C===y,D=[C,A?v:c(d,C)];return'<button class="sample" data-material="'+C+'" aria-pressed="'+A+'"><span class="sample-pic">'+h(D,!0)+(A?'<span class="check">'+wt("Check",13)+"</span>":"")+'</span><span class="material-name">'+(C==="tile"?"Металло&shy;черепица":Ss[C])+"</span></button>"}).join("")+"</div>")),T.push('<div class="label">'+(x||"Цвет")+'<span aria-live="polite">'+$i(e[d])+"</span></div>"),T.push('<div class="palette" role="group" aria-label="Цвет">'+Qi[y].map(([C],A)=>'<button class="tone" data-color="'+A+'" aria-label="'+C+'" title="'+C+'" aria-pressed="'+(A===v)+'">'+h([y,A])+(A===v?wt("Check",19):"")+"</button>").join("")+"</div>"),_&&T.push(u("uniform","Один материал на весь фасад")),g==="roof"&&T.push(u("guard","Снегозадержатели")),g==="windows"&&T.push(u("trim","Наличники в цвет рам")),g==="porch"&&(T.push(u("rail",e.carport==null?"Ограждение крыльца":"Перила у ступеней")),e.carport!=null&&T.push(u("carport","Навес для автомобиля"))),'<div class="options">'+T.join("")+"</div>"}function m(g="",_=!1){const d=Hr(e);if(n.innerHTML=Object.entries(hh).map(([f,{title:x,icon:y}])=>{const v=f===r;f==="porch"&&e.carport!=null&&(x="Терраса и навес");const T=f==="facade"?d.front:d[f],C=f==="windows"?$i(T):Ss[T[0]]+" · "+$i(T),A=["windows","porch"].includes(f)?$i(T):Ss[T[0]];return'<section class="section '+(v?"open":"")+'"><button class="section-head" data-section="'+f+'" aria-expanded="'+v+'">'+wt(y,23)+"<span>"+x+"</span>"+(v?"":'<span class="choice" title="'+C+'"><span>'+A+"</span>"+h(T)+"</span>")+wt(v?"ChevronUp":"ChevronDown",19)+"</button>"+(v?p(f):"")+"</section>"}).join(""),g&&n.querySelector(g)?.focus({preventScroll:!0}),_){const f=n.querySelector(".open");if(f){const{top:x,bottom:y}=f.getBoundingClientRect(),v=n.getBoundingClientRect();(x<v.top||y>v.bottom)&&(n.scrollTop+=x-v.top)}}}return n.addEventListener("click",g=>{const _=g.target.closest("button");if(!_)return;const{section:d,material:f,color:x,zone:y,toggle:v}=_.dataset,T=r==="facade"?l():r;let C="";d?(r=r===d?"":d,C='[data-section="'+d+'"]'):y?(o=y,C='[data-zone="'+y+'"]'):f?(a[T+e[T][0]]=e[T][1],s(T,[f,c(T,f)]),C='[data-material="'+f+'"]'):x!=null?(s(T,[e[T][0],+x]),C='[data-color="'+x+'"]'):v&&(v==="uniform"&&(o=l()),s(v,v==="uniform"&&o==="side"&&!e.uniform?"side":!e[v]),C='[data-toggle="'+v+'"]'),m(C,!!d||!!y)}),m(),{reset(g=i){i=g,o="front",a={},r="facade",m(),n.scrollTop=0}}}const Ya=-.58,yo=.52,gr=36,$f=Math.cos(Ya),Xf=Math.sin(Ya);function Fn([n,t,e=0]){return[500+gr*(n*$f-t*Xf),398+gr*((n*Xf+t*$f)*Math.sin(yo)-e*Math.cos(yo))]}const pl=n=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 760" aria-hidden="true">${n}</svg>`,Ei=(n,t)=>Array.from({length:n},(e,i)=>t(i)).join(""),be=(n,t,e="")=>`<path d="${n}" fill="${t}" ${e}/>`,Kt=(n,t,e,i)=>`<circle cx="${n}" cy="${t}" r="${e}" fill="${i}"/>`,ue=(n,t,e,i,s)=>`<ellipse cx="${n}" cy="${t}" rx="${e}" ry="${i}" fill="${s}"/>`,bn=([n,t],e,i,s="")=>`<g transform="translate(${n} ${t}) scale(${e})"><g class="${s}">${i}</g></g>`,Mi=(n,t,e,i=1)=>`<use href="#sg-${n}" transform="translate(${t} ${e}) scale(${i})"/>`,Nn=(n,t,e="")=>`<polygon points="${n.map(Fn).join(" ")}" fill="${t}" ${e}/>`,je=(n,t,e,i,s="")=>`<path d="M${Fn(n)} L${Fn(t)}" fill="none" stroke="${e}" stroke-width="${i}" ${s}/>`,pe=([n,t],[e,i],s,r=0)=>[n+(e-n)*s,t+(i-t)*s,r],Yt=([n,t],e)=>[n,t,e],Ur=[[-9.5,-8],[9.5,-8],[9.5,8],[-9.5,8]],sp=n=>[Ur[n],Ur[(n+1)%4]],Br="#10382e33",uc=(n,t,e)=>`<linearGradient id="sg-${n}" x2="0" y2="1"><stop stop-color="${t}"/><stop offset="1" stop-color="${e}"/></linearGradient>`,ry="M0-22 6-7 22-6 10 5 14 21 0 13-14 21-10 5-22-6-6-7Z",rp="#8b5639",ml={anya:["Аня","мама","#f67556","#7c3a25"],misha:["Миша","папа","#2979ab","#613d2b"],polya:["Поля","дочка","#efab26","#a65629"],foreman:["Максим","прораб","#167164","#5c392e"]};function op(n){const[,,t,e]=ml[n],i=n==="polya",s=n==="anya",r=!(i||s);return`
    ${s?ue(0,0,29,30,e)+Kt(13,-22,14,e):""}
    ${i?Kt(-24,-8,12,e)+Kt(24,-8,12,e)+Kt(-19,-18,5,t)+Kt(19,-18,5,t):""}
    ${Kt(-21,4,6,"#eb9968")+Kt(21,4,6,"#eb9968")}
    <rect x="-22" y="-22" width="44" height="46" rx="19" fill="#ffcc9e"/>
    ${be("M-22 4 Q-30-31-6-26 Q22-34 23-10 L21 1 Q15-3 10-13 Q4-4-16-5 L-22 4",e)}
    ${r?be("M-22 4 Q-18 17-11 13 Q0 8 11 13 Q18 17 22 4 Q21 27 0 27 Q-21 27-22 4",e):""}
    ${ue(-14,9,5,2.7,"#f59677")+ue(14,9,5,2.7,"#f59677")}
    ${[-9,9].map(o=>ue(o,2,2.5,3.8,"#2c2825")+Kt(o-1,.8,.85,"white")).join("")}
    <path d="M-5 14Q0 19 5 14" stroke="${r?"#ffe4c0":"#ae4535"}" fill="none" stroke-width="2.2" stroke-linecap="round"/>
    ${n==="foreman"?be("M-24-10 Q-22-33 0-33Q22-33 24-10Z","#ffb623")+'<rect x="-28" y="-13" width="56" height="7" rx="3" fill="#ffcf4c"/><rect x="-5" y="-36" width="10" height="23" rx="4" fill="#ffda69"/>':""}`}function oy(n){return`<svg viewBox="-35 -37 70 70" aria-hidden="true">${ue(0,36,25,19,ml[n][2])+op(n)}</svg>`}function za(n){const t=ml[n][2];return`${ue(0,0,29,8,Br)}
  <path d="M-9-33V-5H-14 M9-33V-5H14" fill="none" stroke="#2c485b" stroke-width="12" stroke-linecap="round"/>
  <rect x="-17" y="-55" width="34" height="35" rx="9" fill="${t}"/>
  <path d="M-13-48L-23-30 M13-48L23-30" fill="none" stroke="${t}" stroke-width="10" stroke-linecap="round"/>
  ${Kt(-23,-28,5,"#ffcb94")+Kt(23,-28,5,"#ffcb94")}
  <path d="M0-47V-23" stroke="#fff9" stroke-width="2"/>
  ${bn([0,-66],.94,op(n),"sg-nod")}`}function ay(){return`${ue(1,1,29,7,Br)}
    <path class="sg-wag" d="M12-19Q28-18 27-36" stroke="#ad5c2c" fill="none" stroke-width="6" stroke-linecap="round"/>
    <rect x="-14" y="-28" width="31" height="24" rx="11" fill="#c37835"/>
    <rect x="-15" y="-29" width="26" height="6" rx="3" fill="#e44736"/>
    ${ue(-10,-5,6,6,"#ffefcc")+ue(9,-5,6,6,"#ffefcc")+Kt(-4,-41,18,"#e69b4c")}
    ${ue(-21,-37,7,13,"#854023")+ue(13,-37,7,13,"#854023")+ue(-5,-36,10,9,"#fff2dc")}
    ${Kt(-12,-44,2.6,"#241713")+Kt(2,-44,2.6,"#241713")+ue(-5,-37,4.4,3.2,"#241713")+ue(-4,-28,3,4,"#ef7f7a")}`}function ap(){return`<g transform="skewY(-16)">
    ${ue(-4,2,117,20,Br)}
    ${be("M-113-26L-107-57L-70-68L-49-91L35-94L74-61L110-47L109-14L-96-6Z","#993027")}
    ${be("M-99-9L-111-53L-54-87L41-88L70-54L103-42L108-15Z","#ec5d3d")}
    ${be("M-110-54L-84-92L22-94L42-85L-58-83L-90-48Z","#f98852")}
    ${be("M-107-44L-90-48L-59-81L-67-88L-95-69Z","#25465b")}
    ${be("M-81-49L-55-80H-16V-50ZM-8-80H33L61-54L-8-50Z","#28566c")}
    ${be("M-53-77H-38L-62-53H-75ZM4-77H24L-1-53H-5V-68Z","#77b2be")}
    <path d="M-94-35L86-42" stroke="#ff9764" stroke-width="3"/><path d="M-17-48V-15M66-45V-13" stroke="#bd422b" stroke-width="2"/>
    ${[-60,64].map(n=>Kt(n,-12,21,"#273842")+Kt(n,-12,13,"#98aeb4")+Kt(n,-12,7,"#40586a")).join("")}
    ${be("M-60-90V-98H18V-90","none",'stroke="#293d4d" stroke-width="5"')}
    <rect x="-58" y="-118" width="76" height="19" rx="7" fill="#e2aa5f"/>
    <path d="M-47-118v19M6-118v19" stroke="#905a30" stroke-width="5"/>
    ${be("M92-43L113-48V-18L92-12Z","#ac382a")+Kt(91,-34,6,"#fff4af")+Kt(110,-37,4,"#fff4af")}
    <path d="M88-15L115-21" stroke="#ced5cf" stroke-width="8" stroke-linecap="round"/>
  </g>`}function ly(){return`<svg viewBox="-132 -140 264 200" aria-hidden="true">${ap()}</svg>`}function lp(n){return`<rect x="-7" y="-63" width="14" height="63" rx="3" fill="#804927"/>
    ${Ei(4,t=>{const e=56-t*8,i=e*1.72;return bn([0,-19-t*34],1,be(`M0-${i}Q-${e*.49}-${i*.43} -${e} 0 Q0 24 ${e} 0 Q${e*.4}-${i*.45} 0-${i}`,["#13634f","#19765a","#24885d","#2d9968"][t])+be(`M0-${i} Q-${e*.49}-${i*.43} -${e} 0 L-6-10L-9-1L${e*.22}-17Z`,n?"#dcefff":["#239065","#38a56b","#60b96f","#8ecd62"][t])+(n?be(`M0-${i} L-${e*.94}-8 Q-${e*.63} 0 -${e*.46}-16Q-2-2 12-17 Q${e*.68}-9 ${e*.89}-13Z`,"#fffef7"):""))})}`}function cy(n){return`<defs>
    ${uc("sky",n?"#162950":"#78ceee",n?"#e98e7d":"#fff4bd")}
    ${uc("lawn",n?"#97c1d9":"#8fc95d",n?"#dfecf7":"#6cb148")}
    ${uc("lot",n?"#c3d9ea":"#e0de79",n?"#f7f8fb":"#a7d466")}
    <g id="sg-fir">${lp(n)}</g>
    <g id="sg-tree">${be("M-8 0L-3-99L-34-124L3-107L30-149L7-97L9 0",rp)}
      ${Kt(-25,-96,37,"#348c4f")+Kt(28,-103,40,"#318254")+Kt(0,-138,45,"#78bb42")+Kt(-22,-139,32,"#a8cd4d")+Kt(20,-110,29,"#80b545")+Kt(-31,-102,28,"#62a642")}
      ${n?ue(0,-148,53,37,"#deeefe")+ue(-30,-113,36,20,"#fff")+ue(30,-116,36,17,"#e8f4ff"):""}
    </g>
    <g id="sg-bush">${ue(0,0,35,8,Br)+Kt(-17,-10,17,"#267544")+Kt(13,-11,19,"#388e4c")+Kt(0,-23,18,n?"#fff":"#74b641")}</g>
    <g id="sg-cloud">${ue(0,0,71,13,"white")+Kt(-26,-6,19,"white")+Kt(5,-16,26,"white")+Kt(30,-9,16,"white")}</g>
  </defs>`}function hy(n){const t=ai(2703),e=[[32,375,1.24],[112,339,.76],[162,282,.9],[236,264,.63],[315,216,.6],[902,248,.68],[976,310,1.1],[906,351,.61],[939,476,.92],[27,541,.93],[71,649,1.04],[967,730,1.1]];return pl(`${cy(n)}
    <rect width="1000" height="760" fill="url(#sg-sky)"/>
    ${n?Ei(56,()=>Kt(t()*1e3,t()*156,t()*2+.7,"#fffada")):""}
    ${Kt(781,105,82,"#fff7c028")+Kt(781,105,59,"#fffddd3b")+Kt(781,105,37,n?"#fffada":"#ffffcf")}
    <g class="sg-clouds" opacity=".69">${Mi("cloud",172,102,1)+Mi("cloud",417,61,.64)+Mi("cloud",930,84,1.24)}</g>
    ${be("M0 183L115 104L214 172L258 130L331 156L484 76L604 166L686 109L810 171L902 131L1000 160V340H0Z",n?"#526389":"#6fb9c2")}
    ${be("M404 118L484 76L549 125L492 104L478 113L460 104Z M80 128L115 104L149 128L115 117Z","#fffbe1aa")}
    ${be("M0 178Q83 136 210 169T435 167T625 171Q873 125 1000 180V260H0Z",n?"#355579":"#459e91")}
    ${Ei(75,i=>Mi("fir",i*14,192,.1+t()*.16))}
    ${be("M0 185Q450 170 1000 190V324H0Z",n?"#689abe":"#64cdc9")}
    ${Ei(54,()=>ue(1e3*t(),186+68*t(),t()*26,1.55,"#fff8cd88"))}
    ${be("M0 212Q132 262 311 225T660 201Q899 263 1000 202V760H0Z","url(#sg-lawn)")}
    ${be("M-10 770L1010 437V563L317 766H-10Z",n?"#8aa5bd":"#d6ae77")}
    ${be("M0 769L1000 443V555L315 760H0Z",n?"#aabfd3":"#f1cb91")}
    ${Ei(62,()=>{const i=t()*1e3;return ue(i,796-i*.323+t()*62,t()*8+1,2,"#80543b21")})}
    ${Nn(Ur,"url(#sg-lot)",'stroke="#f3f5b277" stroke-width="5"')}
    ${Ei(280,()=>{const i=t()*1e3,s=247+t()*487;return s>750-i*.33&&s<882-i*.33?"":bn([i,s],t()*.7+.4,n?ue(0,0,5,2,"#fff9"):be("M-8 0l-4-8L-4-3L0-11L3 0Z","#42874446")+(t()>.86?Kt(0,-8,4,t()>.5?"#ffe286":"#fffac9"):""))})}
    ${e.map(([i,s,r],o)=>ue(i,s,r*67,r*17,Br)+Mi(o%3===0?"tree":"fir",i,s,r)+Mi("bush",i+43,s+8,r*.85)).join("")}
    ${Mi("bush",837,273,.8)+Mi("bush",83,478)+Mi("bush",845,715,1.45)}
    <path d="M575 62q12-3 20 9q6-12 18-12 M632 43q9-2 12 6q6-10 16-8 M628 82q7-4 14 4q6-10 13-8" fill="none" stroke="#276572" stroke-width="3.3" stroke-linecap="round"/>`)}const cp=[["Мёд","#c07d42","#ffe0a6"],["Белый","#e2e8de","#fff"],["Графит","#485362","#8d9dab"]];function iu(n){const t=n.design?.blocks[0],e=t?.w||(n.id==="timbaxl"?10:9),i=t?.d||(n.id==="timbaxl"?10:6),s=Math.max(1,e/11,i/9),r=Math.max(3.9,e/s/2),o=Math.max(3.2,i/s/2);return[[-r,-o],[r,-o],[r,o],[-r,o]]}const hp=n=>[...n,pe(n[0],n[1],.5),pe(n[2],n[3],.5)],ws=(n,t,e,i=12)=>je(Yt(n,e-.17),Yt(t,e-.17),"#80411e",i+1)+je(Yt(n,e),Yt(t,e),"#c57b36",i)+je(Yt(n,e+.08),Yt(t,e+.08),"#ffe098",i*.58);function vh(n,t){return je(n,Yt(n,t),"#81482b",12)+je(n,Yt(n,t),"#e5a450",8)+ue(...Fn(Yt(n,t)),6,3,"#ffecba")}function uy(n,t,e,i){let s=ws(n,t,i,11);for(const r of[0,.16,.34,.66,.84])s+=vh(pe(n,t,r),i);if(e==="plain")s+=vh(pe(n,t,.5),i);else{const r=pe(n,t,.34),o=pe(n,t,.66);s+=ws(r,o,i-.35,8),e==="window"&&(s+=ws(r,o,1.82,8))}return s}const su=["window","plain","door","window"];function fy(n,t){const{phase:e,done:i}=n,s=iu(t),r=Nn(s,"#63512c30",'stroke="#fff9cd" stroke-width="4" stroke-dasharray="14 12"');if(e==="order")return r;let o=r;if(hp(s).forEach((a,l)=>{const[c,h]=Fn(a);o+=ue(c,h,23,10,Br),(e!=="piles"||i.includes(l))&&(o+=bn([c,h],1,'<path d="M-11 0V-24H11V0Q0 6-11 0" fill="#405565"/><path d="M-8 0V-22" stroke="#90a4ae" stroke-width="5"/><path d="M-19-24L3-33L19-24L-3-15Z" fill="#c6d0d5" stroke="#394857" stroke-width="3"/>'))}),e==="piles")return o;if(e==="beams"){for(let a=1;a<i.length;a++)o+=ws(s[i[a-1]],s[i[a]],1);return o}for(let a=0;a<4;a++)o+=ws(s[a],s[(a+1)%4],1);for(let a=1;a<=9;a++)o+=ws(pe(s[0],s[1],a/10),pe(s[3],s[2],a/10),1,7);if(e==="frame"){o+=Nn(s.map(l=>Yt(l,1.12)),"#edc586",'stroke="#fbe6ae" stroke-width="3"');for(let l=1;l<16;l++)o+=je(pe(s[0],s[1],l/16,1.12),pe(s[3],s[2],l/16,1.12),"#d8a465",1.8);const a=t.floorCount===2?5:3.85;for(let l=0;l<4;l++){const c=s[l],h=s[(l+1)%4];if(l<i.length){const u=uy(c,h,su[l],a);o+=l===i.length-1?'<g class="sg-raise">'+u+"</g>":u}l===i.length&&(o+=Nn([Yt(c,1),Yt(h,1),Yt(h,a),Yt(c,a)],"#fff8",'stroke="#fffce1" stroke-width="5" stroke-dasharray="10 10"'))}if(i.length===4&&t.design?.blocks[0].roof!=="flat")for(let l=0;l<=4;l++){const c=pe(s[0],s[1],l/4),h=pe(s[3],s[2],l/4),u=pe(c,h,.5,a+2);o+=je(Yt(c,a),u,"#a05821",13)+je(Yt(c,a),u,"#ffd688",7)+je(Yt(h,a),u,"#a05821",13)+je(Yt(h,a),u,"#ffd688",7)}}return o}function dy(n,t,e){const i=iu(n),s=n.floorCount===2?5.8:3.5,r=n.design?.blocks[0].roof==="flat",o=s+(r?0:2.2),a=Sn(t.front),l=Sn(t.roof),c=Sn(t.windows),h=i[3],u=i[2],p=i[0],m=i[1];function g(f,x,y,v,T,C,A=!1){const D=pe(f,x,y-T),b=pe(f,x,y+T);return Nn([Yt(D,v),Yt(b,v),Yt(b,v+C),Yt(D,v+C)],A?rp:e?"#ffd373":"#80becc",`stroke="${c}" stroke-width="6"`)+je(pe(D,b,.5,v),pe(D,b,.5,v+C),c,4)}let _=Nn([h,u,Yt(u,s),Yt(h,s)],a)+Nn([p,h,Yt(h,s),pe(p,h,.5,o),Yt(p,s)],a);for(let f=.1;f<s;f+=.26)_+=je(Yt(h,f),Yt(u,f),"#57332242",2)+je(Yt(p,f),Yt(h,f),"#57332242",2);_+=Nn([h,u,Yt(u,s),Yt(h,s)],"#16132b38");for(let f=0;f<n.floorCount;f++){_+=g(p,h,.25,.71+f*2.7,.16,1.86)+g(p,h,.75,.71+f*2.7,.16,1.86);for(const x of[.2,.78])_+=g(h,u,x,.91+f*2.7,.1,1.6)}_+=g(h,u,.48,.13,.09,2.4,!0);const d=[pe(p,h,.5,o),pe(m,u,.5,o)];for(const[f,x]of[[p,m],[h,u]]){_+=Nn([Yt(f,s),Yt(x,s),d[1],d[0]],l,'stroke="#36424a" stroke-width="6"');for(let y=0;y<14;y++)_+=je(pe(f,x,y/14,s),pe(...d,y/14,o),"#ffffff48",2)}return _}function up(n,t,e){const[,i,s]=cp[t],[r,o]=sp(n);let a="";for(const[l,c]of n===2?[[0,.44],[.59,1]]:[[0,1]]){const h=pe(r,o,l),u=pe(r,o,c),p=Math.ceil((c-l)*30);for(const m of[.31,.84])a+=je(Yt(h,m),Yt(u,m),"#614031",9);for(let m=0;m<=p;m++){const g=pe(h,u,m/p),_=m%6===0?1.35:1.04;a+=je(g,Yt(g,_),"#55372f",13)+je(g,Yt(g,_),i,10)+ue(...Fn(Yt(g,_)),6.4,3.8,s),e&&m%2===0&&(a+=Kt(...Fn(Yt(g,_)),5,m%4?"#ff8149":"#ffe796"))}}if(n===2){const l=pe(r,o,.44),c=pe(r,o,.59);a+=Nn([l,c,Yt(c,1.12),Yt(l,1.12)],i,'stroke="#573620" stroke-width="4"')+je(l,Yt(c,1.1),s,5)+Kt(...Fn(Yt(c,.67)),5,"#ffe267")}return a}const py=[[222,234],[822,385],[316,516],[598,275]],Ha=[[189,462],[342,523],[502,509],[654,456],[810,409]],my=Ur.map((n,t)=>Fn(pe(...sp(t),.5,.65))),gy=n=>`<svg viewBox="0 0 96 84" aria-hidden="true">
  <g stroke="#99552c" stroke-width="7" stroke-linejoin="round" fill="none">
    <path d="M8 74V10H88V74Z M31 10V74 M65 10V74"/>
    <path d="${n==="window"?"M31 22H65M31 53H65":n==="door"?"M31 22H65M33 74H63":"M48 10V74"}" stroke="${n==="door"?"#99552c":"#b16b33"}"/>
    ${n==="window"?'<rect x="34" y="24" width="28" height="27" stroke="none" fill="#92d2e6"/>':n==="door"?'<path d="M35 25H61V79H35Z" fill="#ffdd96" stroke="none"/>':""}
  </g></svg>`;function _y(n,t,e){const{phase:i}=n,s=["lights","finish"].includes(i),r=["order","piles","beams","wind","frame"].includes(i),o=["roof","paint","fence","lights","finish"].includes(i);let a="";if(s||(a+=Nn(Ur,"none",'stroke="#fffadf" stroke-dasharray="17 15" stroke-width="3.5"')),i!=="fence"&&!s)for(const l of Ur){a+=vh(l,1.25);const[c,h]=Fn(Yt(l,1.2));a+=be(`M${c} ${h}l34 4-34 10Z`,"#ed5034")}if(r&&(a+=fy(n,t)),o){a+=ue(491,408,231,96,"#10242b22")+ue(495,412,158,78,"#10242b22"),a+=Ei(7,l=>Nn([[-1,4+l*.62],[1,4+l*.62],[1,4.52+l*.62],[-1,4.52+l*.62]],s?"#b4c7d7":"#ead6a4"));for(let l=0;l<2;l++)(s||i==="fence"&&n.done.includes(l))&&(a+=up(l,n.fence,i==="finish"));a+=`<g class="sg-sketch">${dy(t,e,s)}</g>`}return pl(a)}function fc(n,t,e){return bn([n,t],1,`<g class="sg-fire" style="animation-delay:${e}s">${Ei(16,i=>`<path transform="rotate(${i*22.5})" d="M0 10V54M0 61V66" stroke="${i%2?"#ffb54d":"#fffde5"}" stroke-width="4" stroke-linecap="round"/>`)}</g>`)}function vy(n){const{phase:t,done:e}=n,i=["lights","finish"].includes(t),s=t==="finish";let r="";if(i||t==="fence")for(let a=2;a<4;a++)(i||e.includes(a))&&(r+=up(a,n.fence,s));if(["piles","beams","wind","frame","roof","paint"].includes(t)){for(let a=0;a<4;a++)r+=ws([-8,3+a*.58],[-4.5,3+a*.58],.4+a%2*.12,19);r+=bn([132,539],1,za("foreman"))}if(i){r+=bn([186,565],1.22,lp(!0));for(let a=0;a<12;a++){const l=184+Math.sin(a*1.83)*(20+3.4*a),c=383+a*13;r+=Kt(l,c,7,["#ed4738","#ffac30","#23956d"][a%3])}r+=`<polyline points="${Ha.join(" ")}" fill="none" stroke="#364b58" stroke-width="4"/>`,Ha.forEach(([a,l],c)=>{(s||e.includes(c))&&(r+=Kt(a,l,32,"#ffdc6144")+Kt(a,l,17,"#ffd65a")+Kt(a,l,9,"#fffcad"))}),(s||e.length===Ha.length)&&(r+=bn([187,340],1.5,Kt(0,0,31,"#fee07344")+be(ry,"#ffe45c",'stroke="#fffabd" stroke-width="3"'),"sg-star")),s&&(r+=fc(290,130,0)+fc(630,118,.57)+fc(813,170,1.24))}return t==="wind"&&(r+=Ei(6,a=>`<path class="sg-gust" style="animation-delay:-${a*.38}s" d="M20 ${220+a*42}q70 12 200-7t160-4" stroke="white" fill="none" stroke-linecap="round" stroke-width="5"/>`)),pl(r)}function xy(){return pl(`${bn([742,608],1.1,ap(),"sg-drive")}
    <g class="sg-family">
      ${bn([396,635],1.12,za("misha"))+bn([465,650],.86,za("polya"))+bn([525,609],1.06,za("anya"))}
      ${bn([559,663],1.06,ay(),"sg-dog")}
    </g>`)}function My(n,t){const e=new rl,i=n.querySelector(".sg-model");let s,r,o,a,l=!1,c=0,h=!1;const u=new al("#fff8eb","#dee3ff",2.1),p=new Pr("#fff6df",2.6);p.position.set(-7,12,6);const m=new ll(-500/gr,500/gr,398/gr,-362/gr,.1,110);m.position.set(45*Math.cos(yo)*Math.sin(Ya),45*Math.sin(yo),45*Math.cos(yo)*Math.cos(Ya)),m.lookAt(0,0,0);async function g(){if(c=0,!(h||l))try{if(!r){h=!0;const d=await jh();if(l)return;const f=i.getContext("webgl2",{alpha:!0,antialias:!0});if(!f)return;s=new hl({canvas:i,context:f,alpha:!0,antialias:!0}),s.setSize(1e3,760,!1),r=ip(d,t),r.snow=nu(r);const x=new Us().setFromObject(r.model),y=x.getSize(new $),v=x.getCenter(new $),T=Math.min(11.9/y.x,10.4/y.z,7.6/y.y,1.42);r.model.scale.setScalar(T),r.model.position.set(-v.x*T,0,-v.z*T),e.add(r.model,u,p),h=!1}u.color.set(a?"#b4cdfc":"#fff8eb"),u.intensity=a?1.3:2.1,p.intensity=a?1:2.6,r.glass.uniforms.dusk.value=Number(a),r.snow.visible=a,r.update(o),s.render(e,m),n.classList.add("sg-rendered")}catch{n.classList.remove("sg-rendered")}}function _(){l=!0,cancelAnimationFrame(c),n.classList.remove("sg-rendered");const d=new Set;e.traverse(f=>{f.isMesh&&(d.add(f.geometry),d.add(f.material),f.material.map&&d.add(f.material.map))});for(const f of d)f.dispose();s?.dispose()}return{dispose:_,update(d,f){a===f&&JSON.stringify(o)===JSON.stringify(d)||(o=d,a=f,c||(c=requestAnimationFrame(g)))}}}const bs=["intro","choose","order","piles","beams","wind","frame","roof","paint","fence","lights","finish"],Nr={piles:6,beams:5,wind:4,frame:4,fence:4,lights:5},xh="ddomst.house-game.v1",_r=()=>({phase:"intro",id:"barn",done:[],turns:[1,3,2,1],fence:0,finish:{},sound:!1}),Za=n=>({...ve[n.id].start,...n.finish,...n.finish.front?{uniform:!0}:{}}),fp=n=>Qh(ve[n.id],Za(n)),Fs=n=>n.phase==="wind"&&n.done.length===Nr.wind,Vr=n=>!Nr[n.phase]||n.done.length===Nr[n.phase]&&(!Fs(n)||n.turns.every(t=>t%4===0));function yy(n){!Vr(n)||n.phase==="finish"||n.phase==="choose"||(n.phase=bs[bs.indexOf(n.phase)+1],n.done=[])}function dp(n,t){const{done:e,phase:i}=n;if(!Nr[i]||Vr(n)||!Number.isInteger(t)||t<0)return!1;if(Fs(n))return t>3||n.turns[t]===4?!1:(n.turns[t]++,!0);if(i==="beams"){if(t>3||e.length&&Math.abs(t-e.at(-1))%2!==1||(e.length===4?t!==e[0]:e.includes(t)))return!1}else if(i==="frame"){if(["window","plain","door"][t]!==su[e.length])return!1}else if(i==="lights"){if(t!==mp[e.length])return!1}else if(e.includes(t)||t>=Nr[i])return!1;return e.push(t),!0}function pp(n){try{const t=JSON.parse(n);if(!t||!bs.includes(t.phase)||!Object.hasOwn(ve,t.id)||!Array.isArray(t.done))return _r();const e={..._r(),id:t.id,phase:t.phase,sound:t.sound===!0};[0,1,2].includes(t.fence)&&(e.fence=t.fence);for(const s of["front","windows","roof"]){const r=t.finish?.[s];Array.isArray(r)&&r.length===2&&Number.isInteger(r[1])&&typeof r[0]=="string"&&(e.finish[s]=r)}const i=es(fp(e));if(!i||Object.keys(e.finish).some(s=>String(e.finish[s])!==String(i.settings[s])))return _r();for(const s of t.done)if(!dp(e,s)){e.done=[];break}return Fs(e)&&Array.isArray(t.turns)&&t.turns.length===4&&t.turns.every((s,r)=>Number.isInteger(s)&&s>=e.turns[r]&&s<=4)&&(e.turns=t.turns),e}catch{return _r()}}const mp=[2,0,4,1,3],qf=["С окном","Глухая","С дверью"],by={beams:"Брус идёт по краю. Выберите соседний свободный угол.",frame:"Эта секция сюда не встанет. Посмотрите, какой нужен проём.",lights:"Лампочки перепутались! Нажмите следующий номер по порядку."},Sy={piles:"Все шесть свай на месте. Теперь свяжем их брусом.",beams:"Контур замкнут! Основание дома готово.",wind:"Рисунок спасён! По нему мы смастерим звезду для ёлки.",frame:"Стены подняты. Успели до дождя!",fence:"Калитка закрывается. Финик может бегать во дворе!",lights:"Звезда горит! Семья приглашает вас на новоселье."};function wy(n){const t=ve[n.id],e=["lights","finish"].includes(n.phase),i=["roof","paint","fence"].includes(n.phase),s=e?"31 декабря":i?"Сентябрь":["wind","frame"].includes(n.phase)?"Июль":"Июнь",r={intro:["Дом к Новому году","polya","Пап, а можно в этот раз поставить ёлку прямо во дворе? Я сама сделаю звезду!","Аня, Миша и их дочка Поля впервые приехали на свой участок. С ними щенок Финик. Помогите семье построить дом до первой зимы.","Позвонить в «Доступный дом СТ»"],choose:["Выберите проект","foreman","Добрый день! Это Максим, прораб «Доступного дома СТ». Давайте посмотрим дома для вашей семьи.","Выберите проект из каталога. Крышу и отделку подберём на стройке.",""],order:["Заказ для семьи","anya",`Мне нравится «${t.name}». Уже представляю, как мы вместе наряжаем ёлку во дворе!`,"Заказ оформляется только в игре. Никаких заявок мы не отправим.","Заказать дом в игре"],piles:["Забейте сваи","foreman","Бригада на месте! Сначала поставим опоры. Поля, посчитаешь, сколько их?","Нажмите на каждую отметку с молотком на участке.","Перейти к обвязке"],beams:["Соберите обвязку","misha","Первый брус я помогу поднять. Давай соединим все углы и замкнём контур дома.",n.done.length===4?"Нажмите на первый угол ещё раз, чтобы замкнуть контур.":"Нажимайте на углы по очереди вдоль края. Через центр пройти нельзя.","Принять работу"],wind:Fs(n)?["Секрет Поли","polya","Я рисовала звезду для нашей ёлки на четырёх листах. Поможешь их сложить?","Нажимайте на части рисунка, чтобы поворачивать их. Верная часть закрепится в зелёной рамке.","Собрать каркас"]:["Чертежи улетели!","polya","Ветер унёс папку Максима, а там мой секретный рисунок! Финик, ищи!","Найдите на участке четыре белых листа и нажмите на каждый из них.",""],frame:["Поднимите стены","foreman","Вижу тучи над озером. Успеем собрать каркас до дождя, если не перепутаем секции.","Для подсвеченной стены выберите подходящую секцию.","Накрыть дом крышей"],roof:["Выберите кровлю","anya","Слышите, по крыше уже стучат первые капли! А какой цвет лучше смотрится на фоне леса?","Примерьте материал и цвет кровли прямо на доме.","Закрепить кровлю"],paint:["Придайте дому цвет","polya","Хочу узнавать наш дом с другого берега. Можно я выберу цвет стен, а ты подберёшь окна?","Выберите отделку фасада и цвет оконных рам.","Закончить отделку"],fence:["Поставьте забор","misha","Финик опять побежал за белкой! Давай оградим двор и оставим калитку у дороги.","Выберите цвет и нажмите на четыре метки по краям участка.","Встретить первый снег"],lights:["Зажгите звезду","polya","Помните мой рисунок? Мы с папой сделали звезду. Осталось зажечь гирлянду!","Нажимайте на лампочки в порядке от 1 до 5.","Передать ключи семье"],finish:["С новосельем!","polya","Смотри, нашу звезду видно с того берега! Это самый лучший Новый год. Спасибо!",`Семья встретила Новый год в доме «${t.name}».`,""]},[o,a,l,c,h]=r[n.phase];return{title:o,who:a,line:l,instruction:c,action:h,month:s,winter:e}}const jf=Object.values(ve),Yf=["window","plain","door"],Ey=["tile","metal","seam","shingle"],Ty=["siding","timber","brick","plank"];function Ay(n){const{done:t,phase:e}=n,i=iu(ve[n.id]);let s=[],r="",o=()=>wt("Hammer",25);if(Fs(n))return Uy(n);if(Vr(n))return"";switch(e){case"piles":s=hp(i).map(Fn),r="Забить сваю";break;case"beams":s=i.map(([a,l])=>Fn([a,l,1])),r="Угол",o=a=>t.at(-1)===a?wt("Check"):String(a+1);break;case"wind":s=py,r="Поднять чертёж",o=()=>wt("plan",28);break;case"fence":s=my,r="Поставить забор",o=()=>wt("Plus",26);break;case"lights":s=Ha,r="Лампочка",o=a=>mp.indexOf(a)+1}return s.map(([a,l],c)=>{const h=e==="beams"&&t.length===4&&t[0]===c,u=t.includes(c)&&!h;return u&&e!=="beams"?"":`<button style="left:${a/10}%;top:${l/7.6}%;--delay:${-c*.26}s"
      data-hit="${c}" class="sg-mark ${h?"sg-close-loop":""}" ${u?"disabled":""}
      aria-label="${r} ${e==="lights"?o(c):c+1}">${o(c)}</button>`}).join("")}function dc(n,t,e){const[i,s]=t,r={front:"Фасад",roof:"Кровля",windows:"Окна"}[n],o=n==="windows"?[0,1,3,4,5,6,7,9]:Qi[i].map((a,l)=>l);return`<div class="sg-options" data-part="${n}">
    <div><b>${r}</b><span>${$i(t)}</span></div>
    ${e?`<div class="sg-chips">${e.map(a=>`<button data-kind="${a}" aria-pressed="${a===i}">${Ss[a]}</button>`).join("")}</div>`:""}
    <div class="sg-colors">${o.map(a=>{const[l,c]=Qi[i][a];return`<button data-tone="${a}" aria-label="${r} · ${l}" title="${l}" style="background:${c}" aria-pressed="${a===s}">${a===s?wt("Check",18):""}</button>`}).join("")}</div>
  </div>`}function Cy(n,t){const{phase:e,id:i,done:s}=n,r=ve[i],o=Za(n);if(e==="order")return`<div class="sg-card"><img src="${t(r.cover)}" alt="">
    <div><strong>${r.name} · ${r.dimensions} м</strong><small>${Vo(r).join(" · ")}</small>
    <button data-play="choose">Выбрать другой дом</button></div></div>`;if(e==="frame"&&!Vr(n)){const a=Yf.indexOf(su[s.length]);return`<div class="sg-required">Нужна секция <b>${qf[a].toLowerCase()}</b></div>
      <div class="sg-parts">${Yf.map((l,c)=>`<button data-hit="${c}">${gy(l)}${qf[c]}</button>`).join("")}</div>`}return e==="roof"?dc("roof",o.roof,Ey):e==="paint"?dc("front",o.front,Ty)+dc("windows",o.windows):e==="fence"?`<div class="sg-chips">${cp.map(([a,l],c)=>`<button data-fence="${c}" aria-pressed="${n.fence===c}"><i style="background:${l}"></i>${a}</button>`).join("")}</div>`:e==="finish"?`<div class="sg-certificate">
      <small>${wt("Gift",19)} ДЕМОСЕРТИФИКАТ</small>
      <strong>30 000 ₽</strong>
      <span>На строительство дома</span>
      <b>Образец. Скидка не действует.</b>
    </div>
    <button class="sg-primary" data-play="download">${wt("Download")}Скачать демосертификат</button>
    <a class="sg-open" href="#${fp(n)}">Открыть мой дом в 3D ${wt("ArrowUpRight",18)}</a>`:""}function gp(n){const[t,e]=ml[n.who];return`<div class="sg-quote">${oy(n.who)}<div><b>${t} <span>· ${e}</span></b><p>${n.line}</p></div></div>`}function Ry(n,t,e){const{phase:i,done:s}=n,r=Nr[i],o=Vr(n),a=Fs(n)?n.turns.filter(l=>l===4).length:i==="beams"?Math.max(0,s.length-1):s.length;return`<div class="sg-heading"><h1>${t.title}</h1>
      ${r?`<span class="sg-count">${a} / ${i==="beams"?4:r}</span>`:""}</div>
    ${gp(t)}
    <p class="sg-hint" role="status">${o&&r?Sy[i]:t.instruction}</p>
    ${Cy(n,e)}
    ${o&&t.action?`<button class="sg-primary" data-play="next">${t.action} ${wt("ArrowRight",19)}</button>`:""}
    ${i==="intro"?'<small class="sg-note">Сюжетная игра · Звонок и заказ виртуальные</small>':""}
    ${i==="finish"?'<button class="sg-reset" data-play="reset">Сыграть заново</button>':""}`}function Ly(n){return`<div class="sg-pick-top">
    <h1>${n.title}</h1>${gp(n)}
    <div class="sg-search">
      <label>${wt("Search")}<input type="search" autocomplete="off" placeholder="Название или размер" aria-label="Найти проект"></label>
      <div class="sg-chips" role="group" aria-label="Этажность">
        ${["Все","1 этаж","2 этажа"].map((t,e)=>`<button data-floors="${e}" aria-pressed="${!e}">${t}</button>`).join("")}
      </div>
      <span role="status"></span>
    </div>
  </div>
  <div class="sg-catalog"></div>`}function Py(n,t){return n.length?n.map(e=>`<button class="sg-project" data-home="${e.id}">
    <img loading="lazy" src="${t(e.cover)}" alt="">
    <b>${e.name} <small>${e.dimensions} м</small></b><span>${Vo(e).join(" · ")}</span>
  </button>`).join(""):"<p>Ничего не найдено. Измените запрос или этажность.</p>"}function Dy(n){const t=document.createElement("canvas"),e=t.getContext("2d");t.width=1280,t.height=800;const i=(a,l,c,h="#fffbec",u=580)=>{e.font=`${u} ${c}px "Onest Variable", Arial, sans-serif`,e.fillStyle=h,e.textAlign="center",e.fillText(a,640,l,1120)},s=e.createLinearGradient(0,0,1200,820);s.addColorStop(0,"#1c5947"),s.addColorStop(1,"#0c352e"),e.fillStyle=s,e.fillRect(0,0,1280,800),e.strokeStyle="#e7c787",e.lineWidth=3,e.strokeRect(26,26,1228,748),e.strokeRect(36,36,1208,728),e.beginPath(),e.moveTo(566,130),e.lineTo(640,76),e.lineTo(714,130),e.stroke();function r(a,l,c){e.fillStyle="#ffdb75",e.beginPath();for(let h=0;h<10;h++){const u=h*Math.PI/5,p=h%2?c*.46:c;e.lineTo(a+Math.sin(u)*p,l-Math.cos(u)*p)}e.fill()}r(640,101,32);for(const a of[133,1147])r(a,152,23),r(a,556,19),r(a-41,317,10),r(a+41,426,12);i("Доступный дом СТ  ·  Студия",178,36),i("ДЕМОСЕРТИФИКАТ",277,53,"#ffe5ab",780),i("30 000 ₽",430,136,"#ffe5ab",770),i("На строительство дома",493,44),i("Игра «Дом к Новому году»  ·  Проект «"+ve[n.id].name+"»",584,32),i("ИГРОВОЙ ОБРАЗЕЦ. СКИДКА НЕ ДЕЙСТВУЕТ.",700,37,"#ffe5ab",750);const o=document.createElement("a");o.download="Демо — Дом к Новому году.png",o.href=t.toDataURL("image/png"),o.click()}function Iy(n,t){const e=f=>n.querySelector(f);let i=_r(),s,r,o=0,a,l=!0;try{i=pp(localStorage.getItem(xh))}catch{l=!1}n.innerHTML=`<div class="sg-top">
    <div>${document.querySelector("header .brand").outerHTML}
      <div class="sg-name">${wt("Gamepad2",22)}Дом к Новому году</div>
      <button data-play="sound"></button>
      <button data-play="reset" title="Начать сначала" aria-label="Начать сначала">${wt("RotateCcw")}</button>
      <a href="#home" class="sg-exit" aria-label="Выйти на главную"><span>Выйти</span>${wt("X")}</a>
    </div></div>
    <div class="sg-wrap">
      <div class="sg-steps"><div class="sg-label"></div><div class="sg-track"></div><div class="sg-save"></div></div>
      <div class="sg-body">
        <div class="sg-board" role="group" aria-label="Игровой участок">
          <div class="sg-background"></div>
          <div class="sg-base"></div>
          <canvas hidden class="sg-model" aria-hidden="true"></canvas>
          <div class="sg-front"></div>
          <div class="sg-actors">${xy()}</div>
          <div class="sg-snow"></div>
          <div class="sg-badges"></div>
          <div class="sg-targets"></div>
          <div class="sg-fx"></div>
        </div>
        <div class="sg-task"></div>
      </div>
      <div class="sg-picker" hidden></div>
    </div>
    <dialog class="sg-confirm" aria-labelledby="sg-confirm-title">
      <h2 id="sg-confirm-title">Начать игру сначала?</h2>
      <p>Текущий прогресс в игре будет потерян. Сохранённые в Студии проекты останутся.</p>
      <button class="sg-primary" data-play="confirm">Начать сначала</button>
      <button class="sg-reset" data-play="cancel" autofocus>Продолжить игру</button>
    </dialog>`;const c=e(".sg-board"),h=e(".sg-confirm");function u(){try{localStorage.setItem(xh,JSON.stringify(i)),l=!0}catch{l=!1}}function p(f=!0){if(i.sound)try{a??=new AudioContext,a.resume(),(f?i.phase==="finish"?[392,494,587,784,988]:i.phase==="piles"?[145,89]:[523,659]:[170,130]).forEach((y,v)=>{const T=a.createOscillator(),C=a.createGain(),A=a.currentTime+v*.11;T.frequency.value=y,T.type="triangle",C.gain.setValueAtTime(.08,A),C.gain.exponentialRampToValueAtTime(.001,A+.28),T.connect(C).connect(a.destination),T.start(A),T.stop(A+.31)})}catch{}}function m(){const f=v=>v.toLowerCase().replace(/\s+/g,"").replace(/[xх]/g,"×").replaceAll(".",","),x=f(e(".sg-search input").value),y=jf.filter(v=>(!o||v.floorCount===o)&&f(v.name+" "+v.dimensions).includes(x));e(".sg-catalog").innerHTML=Py(y,t),e(".sg-search span").textContent=`Найдено ${y.length} из ${jf.length}`}function g(){const f=e('[data-play="sound"]');f.title=i.sound?"Выключить звук":"Включить звук",f.setAttribute("aria-label",f.title),f.setAttribute("aria-pressed",String(i.sound)),f.innerHTML=wt(i.sound?"Volume2":"VolumeX")}function _(f=!1){u();const{phase:x,id:y}=i,v=wy(i),T=bs.indexOf(x)+1,C=ve[y];n.dataset.phase=x,g(),e(".sg-label").textContent=`Глава ${T} из ${bs.length}`,e(".sg-track").innerHTML=bs.map((S,U)=>`<i class="${U<T?"sg-past":""}"></i>`).join(""),e(".sg-save").innerHTML=l?wt("Check",16)+"Прогресс сохранён":"Без сохранения";const A=x==="choose";if(e(".sg-body").hidden=A,e(".sg-picker").hidden=!A,f&&(n.scrollTop=0),A){o=0,e(".sg-picker").innerHTML=Ly(v),m();return}f&&(e(".sg-picker").replaceChildren(),e(".sg-fx").replaceChildren()),v.winter!==r&&(r=v.winter,e(".sg-background").innerHTML=hy(r),e(".sg-snow").innerHTML=r?Array.from({length:44},(S,U)=>`<i style="left:${U*37%100}%;animation-delay:-${U*.73}s;animation-duration:${4+U%6}s"></i>`).join(""):""),c.classList.toggle("sg-storm",["wind","frame","roof"].includes(x)),c.classList.toggle("sg-autumn",v.month==="Сентябрь");const D=Za(i);e(".sg-badges").innerHTML=`<span>${wt(v.winter?"Snowflake":x==="wind"?"Leaf":"Sun",17)}${v.month}</span>${x==="intro"?"":`<span>${wt("House",17)}${C.name}</span>`}`,e(".sg-base").innerHTML=_y(i,C,D),e(".sg-front").innerHTML=vy(i);const b=T>=bs.indexOf("roof")+1;e(".sg-model").hidden=!b,b&&(s??=My(c,C),s.update(D,r)),e(".sg-targets").innerHTML=Ay(i),e(".sg-task").innerHTML=Ry(i,v,t),f&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&e(".sg-task").animate([{opacity:0,translate:"0 9px"},{opacity:1,translate:"0"}],{duration:280})}function d(f){const x=c.getBoundingClientRect(),y=f.getBoundingClientRect(),v=document.createElement("div");Fs(i)&&f.closest(".sg-puzzle")&&!Vr(i)||(v.style.left=(y.x+y.width/2-x.x)/x.width*100+"%",v.style.top=(y.y+y.height/2-x.y)/x.height*100+"%",i.phase==="piles"&&(v.className="sg-sledge"),v.innerHTML=wt(i.phase==="piles"?"Hammer":i.phase==="lights"?"Star":"Check",34)+Array.from({length:8},(T,C)=>`<i style="--a:${45*C}deg"></i>`).join(""),e(".sg-fx").append(v),setTimeout(()=>v.remove(),730))}return n.addEventListener("input",f=>{f.target.matches(".sg-search input")&&m()}),n.addEventListener("click",f=>{const x=f.target.closest("button");if(!x)return;const{play:y,home:v,hit:T,kind:C,tone:A,fence:D,floors:b}=x.dataset;if(y==="cancel")return h.close();if(y==="reset")return h.showModal();if(y==="download")return Dy(i);if(y==="sound"){i.sound=!i.sound,g(),u(),p();return}if(b!=null){o=Number(b),n.querySelectorAll("[data-floors]").forEach(k=>k.setAttribute("aria-pressed",k===x)),m();return}const S=i.phase,U=x.closest(".sg-puzzle");if(y==="confirm")s?.dispose(),s=null,i={..._r(),sound:i.sound},h.close();else if(y==="next")yy(i);else if(y==="choose")i.phase="choose";else if(v&&i.phase==="choose")i.id=v,i.phase="order";else if(T!=null){if(!dp(i,+T)){const k=e(".sg-hint");k.textContent=by[i.phase]||"Попробуйте другую отметку.",k.classList.add("sg-error"),p(!1);return}d(x)}else if(C||A!=null){const k=x.closest("[data-part]").dataset.part,G=Za(i)[k];i.finish[k]=C?C===G[0]?G:[C,Wd[C]]:[G[0],Number(A)]}else if(D!=null)i.fence=+D;else return;p(),_(S!==i.phase),U&&n.querySelector('[data-hit="'+T+'"]')?.classList.add("sg-turn"),f.detail===0&&!h.open&&(S!==i.phase?e(".sg-search input")||e(".sg-mark:not(:disabled)")||e(".sg-task button"):e(".sg-mark:not(:disabled)")||e(".sg-task .sg-primary")||e(".sg-task button"))?.focus({preventScroll:!0})}),{show(){document.title="Дом к Новому году — игра Доступный дом СТ",_(!0)},hide(){h.open&&h.close(),s?.dispose(),s=null,a?.suspend()}}}function Uy(n){const t=`<rect width="200" height="200" fill="#fffbed"/>
    <path d="M99 19L123 72L182 77L137 116L151 173L100 142L48 172L62 116L17 78L79 72Z" fill="#ffcd45" stroke="#dc7c2d" stroke-width="4" stroke-linejoin="round"/>
    <path d="M100 28L101 107L26 80L81 75Z M101 108L146 164L134 114L171 81Z" fill="#ffeb7b"/>
    <path d="M27 29l13 17m3-22l4 14M160 35l12-15m-4 23 14-7M93 165v19m14-18 7 11" stroke="#ef9a3b" stroke-width="4" stroke-linecap="round"/>
    <path d="M77 98q6-10 12 0m21 0q6-10 12 0M87 116Q100 130 113 116" stroke="#7d462d" fill="none" stroke-width="4" stroke-linecap="round"/>
    <g fill="#e78256"><circle cx="73" cy="107" r="5"/><circle cx="126" cy="107" r="5"/></g>
    <path d="M26 179l1-23m-11 13 22-4m-20-5 17 16m-16 0 15-17M177 129l1-23m-11 13 22-4m-20-5 17 16m-16 0 15-17" stroke="#6bbed5" stroke-width="3" stroke-linecap="round"/>`;return`<div class="sg-puzzle">${n.turns.map((e,i)=>`<button data-hit="${i}" style="--turn:${e*90}deg" aria-label="Повернуть фрагмент ${i+1}" ${e===4?"disabled":""}>
    <svg viewBox="${i%2*100} ${Math.floor(i/2)*100} 100 100" aria-hidden="true">${t}</svg>
    <i>${wt(e===4?"Check":"RotateCw",15)}</i>
  </button>`).join("")}</div>`}const ur=[{title:"Выбор дома",hint:"Нажмите «Выбрать дом», затем нажмите на карточку проекта в каталоге.",link:"Открыть каталог",code:"catalog",duration:6.7,still:3.6,moves:[[0,56,40],[1.35,32,6],[1.95,32,6],[3.5,50,35],[4.3,50,35],[5.3,80,40]],clicks:[1.65,4],cues:[[0,"Нажмите «Выбрать дом»","start",8],[1.88,"Нажмите на карточку «Барн»","catalog",8],[4.25,"Дом открыт в 3D","house",8]]},{title:"Вращение",hint:"Зажмите левую кнопку мыши и ведите в сторону. На телефоне проведите пальцем по дому.",link:"Покрутить дом",code:"barn",duration:7.1,still:3.45,moves:[[0,80,40],[1.25,43,35],[2.12,43,35],[2.95,38,35],[4.94,58,35],[5.54,58,35],[6.36,78,43]],clicks:[1.55],hold:5.25,cues:[[0,"Наведите курсор на дом","house",8],[1.35,"Зажмите левую кнопку мыши","house",8],[2.12,"Ведите мышь из стороны в сторону","drag",8],[5.25,"Отпустите кнопку мыши","house",32]]},{title:"Цвет фасада",hint:"В разделе «Фасад» выберите материал, затем нажмите на образец цвета.",link:"Подобрать цвет",code:"barn",duration:8.2,still:4.7,moves:[[0,44,37],[1.35,88,31],[2.1,88,31],[3.45,76,48],[4.65,76,48],[5.65,91,48],[6.35,91,48],[7.2,55,49]],clicks:[1.65,3.8,6],cues:[[0,"В разделе «Фасад» выберите сайдинг","finish",32],[1.72,"Нажмите на красный образец","finish",33],[3.87,"Получился цвет «Брусника»","finish",34],[4.99,"Попробуйте другой оттенок","finish",34],[6.07,"Теперь это «Морская волна»","finish",35]]},{title:"Планировка",hint:"Нажмите «Планировка» и выберите этаж. Чтобы передвинуть стены, нажмите «Изменить план».",link:"Изменить план",code:"barn~e1",duration:8,still:5.1,moves:[[0,50,40],[1.4,86,6],[2,86,6],[3.98,41,55],[4.9,41,55],[6.35,72,55]],clicks:[1.7,4.35],cues:[[0,"Нажмите «Планировка»","house",35],[1.84,"Перед вами первый этаж","first",35],[3.1,"Нажмите «2 этаж»","first",35],[4.4,"Открылся план второго этажа","second",35],[5.76,"Для правок нажмите «Изменить план»","edit",35]]}],_p=[0,12,13,14];function Ny(n){return`<div class="guide-stage" aria-hidden="true">
    <canvas width="1000" height="620"></canvas>
    <div class="guide-window">
      <img src="${n("logo.svg")}" alt="">
      <span class="guide-picker">${wt("LayoutGrid")}Выбрать дом ${wt("ChevronDown")}</span>
      <span class="guide-3d">${wt("Box")}3D-вид</span>
      <span class="guide-plan">${wt("plan")}Планировка</span>
    </div>
    <div class="guide-photo"><img loading="lazy" src="${n(ve.timbaxl.cover)}" alt=""><b>Тимба XL</b></div>
    <div class="guide-catalog">
      ${["timbaxl","barn","svoi"].map(t=>{const e=ve[t];return`<div><img loading="lazy" src="${n(e.cover)}" alt=""><b>${e.name}</b>${e.area}</div>`}).join("")}
    </div>
    <div class="guide-model"><img loading="lazy" decoding="async" src="${n("home/guide-orbit.webp")}" alt=""></div>
    <div class="guide-drag">${wt("MoveHorizontal")}</div>
    <div class="guide-materials">
      <strong>${wt("facade")}Фасад</strong>
      <div class="guide-finish"><span>Планкен</span><span>Сайдинг</span></div>
      <div class="guide-tones">${_p.map(t=>`<i style="background:${Qi.siding[t][1]}">${wt("Check")}</i>`).join("")}</div>
      <div class="guide-shade"></div>
    </div>
    <div class="guide-floors">
      ${ve.barn.plans.slice(0,2).map(t=>`<img loading="lazy" src="${n(t)}" alt="">`).join("")}
      <span>1 этаж</span><span>2 этаж</span><span>${wt("PencilRuler")}Изменить план</span>
    </div>
    <div class="guide-pointer">
      <i></i>
      <svg viewBox="0 0 34 41"><path d="M3 3L31 22L20 23.5L26.6 36L19 39L13 26L4 34Z" fill="#13372f" stroke="#fff" stroke-width="2.8" stroke-linejoin="round"/></svg>
    </div>
  </div>`}function Oy(n,t){return`<section id="tools" aria-labelledby="guide-title">
    <div class="wrap">
      <div class="guide-main">
        <div class="guide-text">
          <div class="guide-label">${wt("Mouse",17)} Инструкция в 4 шага</div>
          <h2 id="guide-title">Возможности Студии</h2>
          <div class="guide-steps" role="group" aria-label="Шаги инструкции">
            ${ur.map(({title:e,hint:i},s)=>`<button data-step="${s}" aria-pressed="false" aria-controls="guide-player">
              <span>${s+1}</span><b>${e}</b><small>${i}</small>
            </button>`).join("")}
          </div>
          <p class="guide-info"></p>
        </div>
        <div id="guide-player">
          ${Ny(n)}
          <div class="guide-caption">
            <svg viewBox="0 0 26 34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="1" width="22" height="32" rx="11"/><path d="M13 1A11 11 0 0 0 2 12V14H13Z" fill="currentColor"/><path d="M13 14h11"/>
            </svg>
            <span></span>
          </div>
          <div class="guide-progress"><div></div></div>
          <div class="guide-controls">
            <button class="guide-toggle"></button>
            <button class="guide-replay" title="Повторить шаг" aria-label="Повторить шаг">${wt("RotateCcw",19)}</button>
            <span></span>
            <a></a>
          </div>
        </div>
      </div>
      <div class="guide-links">
        <a href="#${t}">${wt("Trees")}Обустроить участок ${wt("ArrowUpRight",17)}</a>
        <a href="#create">${wt("PencilRuler")}Создать дом с нуля ${wt("ArrowUpRight",17)}</a>
      </div>
    </div>
  </section>`}function Fy(n,t){const e=n.findIndex(([u])=>u>t);if(e<0)return n.at(-1).slice(1);const[i,s,r]=n[e-1],[o,a,l]=n[e],c=(t-i)/(o-i),h=c*c*(3-2*c);return[s+(a-s)*h,r+(l-r)*h]}function ky(n){const t=U=>n.querySelector(U),e=t("#guide-player"),i=t(".guide-stage"),s=t(".guide-model img"),r=t(".guide-pointer"),o=t(".guide-pointer i"),a=t(".guide-caption span"),l=t(".guide-toggle"),c=t(".guide-progress div"),h=[...n.querySelectorAll("[data-step]")],u=document.querySelector("#modal"),p=matchMedia("(prefers-reduced-motion: reduce)");let m=0,g=0,_=!p.matches,d=!1,f=!1,x=!1,y,v;function T(){const U=ur[m],k=g,[G,K]=Fy(U.moves,k),[,W,Y,ot]=U.cues.findLast(([Et])=>Et<=k),et=Y==="drag"?Math.round((G-38)*1.6):ot,at=i.dataset.view!==Y;if(at&&(i.dataset.view=Y),a.textContent!==W&&(a.textContent=W),(at||i.dataset.frame!==String(et))&&(i.dataset.frame=et,s.style.transform=`translate(${-(et%6)*100/6}%,${-Math.floor(et/6)*100/6}%)`,Y==="finish")){const Et=[0,12,14][et-33];t(".guide-shade").textContent=Et===void 0?"Золотой дуб":Qi.siding[Et][0],n.querySelectorAll(".guide-tones i").forEach((Pt,xt)=>Pt.classList.toggle("picked",_p[xt]===Et))}const ft=k-U.clicks.findLast(Et=>Et<=k),vt=ft<(U.hold?U.hold-U.clicks[0]:.22);e.classList.toggle("pressed",vt),r.style.transform=`translate(${G}cqw,${K}cqw)`,o.style.opacity=ft<.62?1-ft/.62:0,ft<.62&&(o.style.transform=`scale(${1+ft*2.7})`),c.style.transform=`scaleX(${k/U.duration})`}function C(U){v&&(g+=Math.min(.1,(U-v)/1e3)),v=U,g>=ur[m].duration?D((m+1)%ur.length):T(),y=requestAnimationFrame(C)}function A(){cancelAnimationFrame(y),v=0,_&&x&&f&&!document.hidden&&!u.open&&(y=requestAnimationFrame(C)),l.title=_?"Пауза":"Воспроизвести",l.setAttribute("aria-label",l.title),l.innerHTML=wt(_?"Pause":"Play",18)}function D(U,k=!1){m=U;const G=ur[U];d=k,g=k?G.still:0,h.forEach((W,Y)=>W.setAttribute("aria-pressed",Y===U)),t(".guide-info").textContent=G.hint,t(".guide-controls span").textContent=`Шаг ${U+1} из ${ur.length}`;const K=t(".guide-controls a");K.href="#"+G.code,K.innerHTML=G.link+wt("ArrowUpRight",18),T()}function b(U){_=!0,D(U),A()}l.addEventListener("click",()=>{if(d)return b(m);_=!_,A()}),t(".guide-replay").addEventListener("click",()=>b(m)),h.forEach((U,k)=>U.addEventListener("click",()=>{p.matches&&!_?D(k,!0):b(k)})),p.addEventListener("change",()=>{_=!p.matches,D(m,!_),A()}),document.addEventListener("visibilitychange",A),new MutationObserver(A).observe(u,{attributes:!0,attributeFilter:["open"]}),new IntersectionObserver(([U])=>{f=U.intersectionRatio>=.4,A()},{threshold:.4}).observe(e);const S=new IntersectionObserver(([U])=>{if(!U.isIntersecting)return;S.disconnect(),ul(t(".guide-stage canvas"),1e3,!1);const k=[...i.querySelectorAll("img")];for(const G of k)G.loading="eager";Promise.allSettled(k.map(G=>G.decode())).then(()=>{x=!0,A()})},{rootMargin:"500px"});S.observe(e),D(0,!_),A()}const zo=[{amount:1e5,weight:1,symbol:"House"},{amount:5e3,weight:550,symbol:"Hammer"},{amount:3e4,weight:20,symbol:"Drill"},{amount:1e4,weight:300,symbol:"PaintRoller"},{amount:5e4,weight:9,symbol:"HardHat"},{amount:2e4,weight:120,symbol:"PencilRuler"}],Ka=3;function zy(n){for(const t of zo){if(n<t.weight)return t.amount;n-=t.weight}throw new RangeError("Ticket outside the draw")}const pc=n=>(360-zo.findIndex(t=>t.amount===n)*360/zo.length)%360;function Hy(n){const t=new Uint32Array(2);do crypto.getRandomValues(t);while(t[0]>=4294967e3);const e="DEMO27-"+n+"-"+t[1].toString(16).padStart(8,"0").toUpperCase();return{turn:n,amount:zy(t[0]%1e3),code:e}}const vp="ddomst.barn.demo.newyear.2027";let By;function Vy(){return By??=new Promise((n,t)=>{const e=indexedDB.open(vp,1);e.onupgradeneeded=()=>e.result.createObjectStore("coupons",{keyPath:"turn"}),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function Zf(n=!1){const t=await Vy();return new Promise((e,i)=>{const s=t.transaction("coupons",n?"readwrite":"readonly"),r=s.objectStore("coupons"),o=r.getAll();let a,l;o.onsuccess=()=>{a=o.result,n&&a.length<Ka&&(l=Hy(a.length+1),r.add(l),a.push(l))},s.oncomplete=()=>e({records:a,issued:l}),s.onabort=()=>i(s.error)})}const yr=n=>n.toLocaleString("ru-RU")+" ₽",mo=(n,t)=>Array.from({length:n},(e,i)=>t(i)).join("");function Gy(){const n=mo(35,i=>{const s=Math.round(14+9*Math.sin(i/35*Math.PI)+3*Math.cos(i*1.83)),r=i*2;return`<path fill="${["#20644e","#458568","#0e523e","#327861"][i%4]}" d="M${r} 0l${s} -${s-8} -${s-6} ${s-8} ${s-2} ${s-6}Z"/>`}),t=mo(9,i=>`<use href="#ny-sprig" transform="translate(${i*19-12} ${4-i}) rotate(${i%2?54-i*3:83-i*9}) scale(${1.13-i*.045})"/>`),e=(i,s,r,o=!1)=>`<g class="bauble" style="transform-origin:${i}px 0;animation-delay:-${i/70}s">
    <path d="M${i} 0V${s}" stroke="#c89d50" stroke-width="1.5"/>
    <rect x="${i-5}" y="${s-r-5}" width="10" height="9" rx="2" fill="#c18a32"/>
    <circle cx="${i}" cy="${s}" r="${r}" fill="url(#ny-${o?"yellow":"red"})"/>
    <path fill="none" stroke="#fff5ce" opacity=".8" d="M${i-r*.72} ${s}q${r*.72} ${r*.5} ${r*1.44} 0M${i-r*.66} ${s+4}q${r*.66} ${r*.5} ${r*1.32} 0"/>
  </g>`;return`<div class="ny-trim" aria-hidden="true">
    <svg viewBox="0 0 244 140">
      <defs>
        <radialGradient id="ny-red" cx=".28" cy=".25" r=".74"><stop stop-color="#ffb59b"/><stop offset=".25" stop-color="#f84b40"/><stop offset=".75" stop-color="#bc102c"/><stop offset="1" stop-color="#7c142c"/></radialGradient>
        <radialGradient id="ny-yellow" cx=".28" cy=".25" r=".74"><stop stop-color="white"/><stop offset=".3" stop-color="#ffe89a"/><stop offset=".74" stop-color="#efac39"/><stop offset="1" stop-color="#ae6717"/></radialGradient>
        <g id="ny-sprig"><path stroke="#124d37" stroke-width="3" d="M0 0H82"/>${n}</g>
        <g id="ny-spray">${e(36,109,18)}${e(104,67,13,!0)}${e(157,50,9)}${t}
          ${mo(10,i=>`<circle cx="${i*18+5}" cy="${14+Math.sin(i)*10}" r="3" fill="#fff9bd"/>`)}
        </g>
      </defs>
      <use href="#ny-spray"/>
    </svg>
    <svg viewBox="0 0 244 140"><use href="#ny-spray"/></svg>
  </div>
  <div class="snow-drift" aria-hidden="true">${mo(40,i=>`<i style="left:${i*37.59%100}%;width:${i%4+3}px;animation-delay:-${i*17%19}s;animation-duration:${8+i*7%11}s"></i>`)}</div>`}function Da(n,t){return`<linearGradient id="ny-${n}" x2=".28" y2="1">${t.map((e,i)=>`<stop offset="${i/(t.length-1)}" stop-color="${e}"/>`).join("")}</linearGradient>`}function Wy(){const n=["prize","berry","pine","berry","pine","berry"],t=zo.map(({amount:e,symbol:i},s)=>`
    <g transform="rotate(${s*60})" color="${s?"#fff3be":"#70401a"}" fill="${s?"#fff9e2":"#613711"}">
      <path d="M0 0L-104 -180.133A208 208 0 0 1 104 -180.133Z" fill="url(#ny-${n[s]})" stroke="#f8d48d" stroke-width="2"/>
      <text y="-140" text-anchor="middle" font-size="${s?25:23}" font-weight="760" letter-spacing="-0.85">${yr(e)}</text>
      <g transform="translate(-16 -123)">${wt(i,32)}</g>
      <path d="M-39 -173h24m30 0h24" stroke="currentColor" opacity=".45"/>
      <path d="M0 -182l2 7 7 2 -7 2 -2 7 -2 -7 -7 -2 7 -2Z"/>
    </g>`).join("");return`<svg class="ny-dial" viewBox="0 0 500 512" aria-hidden="true">
    <defs>
      ${Da("brass",["#fff5b4","#d9973e","#ffe391","#ae561e","#ffe89c"])}
      ${Da("prize",["#ffedab","#f5bd4e","#ffda7c"])}
      ${Da("pine",["#177560","#03513f","#003f35"])}
      ${Da("berry",["#ed4f3f","#c62635","#9e1931"])}
      <radialGradient id="ny-halo"><stop stop-color="#fc8"/><stop offset="1" stop-color="#fb6" stop-opacity="0"/></radialGradient>
      <radialGradient id="ny-lamp"><stop stop-color="white"/><stop offset=".48" stop-color="#fff5b4"/><stop offset="1" stop-color="#fa9a27"/></radialGradient>
      <radialGradient id="ny-shade"><stop offset=".25" stop-color="#391303" stop-opacity=".45"/><stop offset=".5" stop-color="#391303" stop-opacity="0"/><stop offset=".89" stop-color="#391303" stop-opacity="0"/><stop offset="1" stop-color="#391303" stop-opacity=".36"/></radialGradient>
    </defs>
    <g transform="translate(250 260)">
      <circle r="238" cy="6" fill="#89492b" stroke="#562e24" stroke-width="4"/>
      <circle r="238" fill="url(#ny-brass)" stroke="#ffedb5" stroke-width="2"/>
      <circle r="228" fill="#794120" stroke="#fff4b1" stroke-width="2"/>
      <circle r="213" fill="#6a2c17" stroke="url(#ny-brass)" stroke-width="9"/>
      ${mo(36,e=>`<g transform="rotate(${e*10+5})"><circle r="14" cy="-221" fill="url(#ny-halo)" class="ny-light"/><circle r="6" cy="-221" fill="url(#ny-lamp)"/><circle cy="-221" r="3" fill="#ffffdf"/></g>`)}
      <g class="ny-rotor">${t}<circle r="208" fill="url(#ny-shade)"/></g>
      <circle cy="3" r="67" fill="#461e12" opacity=".55"/>
      <circle r="65" fill="url(#ny-brass)" stroke="#fff2b0" stroke-width="2"/>
      <circle r="54" fill="#063d35" stroke="#a86225" stroke-width="3"/>
      <circle r="49" fill="none" stroke="#ffe096" stroke-dasharray="2 6" opacity=".55"/>
      <g transform="rotate(-8)">
        <path d="M-27 3H27V31L0 36 -27 31Z" fill="url(#ny-berry)"/>
        <path d="M-5 3H5V35L0 36 -5 35Z" fill="#fff1ba"/>
        <path d="M-30 3Q-29-24-11-26L-8-30H8L11-26Q30-19 30 3Z" fill="url(#ny-prize)" stroke="#df8e16" stroke-width="2"/>
        <path d="M-8 -7V-27Q-8 -31-5 -31H5Q8 -31 8 -27V-7M-22 -7Q-21 -15 -15 -19M22 -7Q21 -15 15 -19" fill="none" stroke="#c27a1b" stroke-width="3" stroke-linecap="round"/>
        <path d="M-35-1H35V5Q0 10 -35 5Z" fill="#ffe584" stroke="#de981f" stroke-width="2"/>
      </g>
    </g>
    <g class="ny-pin">
      <path d="M225 33a25 25 0 0 1 50 0q0 11-25 46-25-35-25-46" fill="#542215" opacity=".55"/>
      <path d="M225 29a25 25 0 0 1 50 0q0 11-25 45-25-34-25-45" fill="url(#ny-berry)" stroke="url(#ny-brass)" stroke-width="5"/>
      <circle cx="250" cy="29" r="11" fill="url(#ny-brass)"/><path d="M245 34l10-10" stroke="#995328" stroke-width="3"/>
    </g>
  </svg>`}const $y=`<svg class="ny-lines" viewBox="0 0 900 390" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
  <path d="M22 358H890M760 361V175L656 77 550 175V358M760 175l-103-85-107 85M657 77l-312 0-99 100 304-2M257 178v179M541 179v180M644 358V111M664 358V112M588 201l43-37v74h-43zM724 201l-43-37v74h43zM587 265h43v76h-43zM682 265h43v76h-43zM403 355v-76h40v76M372 264h108v12H372zM376 276v81M465 276v81M285 207h47v39h-47zM492 207h26v39h-26z"/>
  <path d="M246 33v143M760 33v142M657 34v54M246 55H760M245 48v14M657 48v14M760 48v14M780 77h40M780 178h40M802 77v280M797 172l10 10M797 71l10 10M797 351l10 10"/>
  <path stroke-dasharray="10 9" d="M110 77h691M110 177h691M657 10v380M550 16v374M257 22v358"/>
</svg>`,xp=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function Xy(){const n=[...zo].sort((t,e)=>t.amount-e.amount);return`<section id="gifts" aria-label="Новогодняя рулетка">
    ${$y}
    <div class="wrap ny-stage">
      <div class="ny-heading">
        <div class="ny-kicker">${wt("Snowflake",19)} Новый год 2027 <span>Демо</span></div>
        <h2>Рулетка подарков</h2>
        <p>Три попытки. В каждом секторе — купон <b>от 5 000 до 100 000 ₽.</b></p>
      </div>
      <div class="ny-machine">
        <button class="ny-wheel" aria-label="Вращать колесо подарков" disabled>${Wy()}</button>
      </div>
      <div class="ny-panel">
        <div class="ny-live" role="status" aria-live="polite" aria-atomic="true"></div>
        <button class="ny-spin" disabled>${wt("Gift",22)}<span>Крутить рулетку</span></button>
        <div class="ny-tickets" aria-label="Ваши демокупоны">
          ${Array.from({length:Ka},(t,e)=>`<button class="ny-ticket" disabled>
            <span>Купон №${e+1}</span><b>${wt("Ticket",24)}</b>
          </button>`).join("")}
        </div>
        <p class="ny-demo">Демонстрация. Купоны не дают скидку.</p>
        <details class="ny-rules">
          <summary>Правила и шансы ${wt("ChevronDown",17)}</summary>
          <p>В этом браузере доступны три вращения. Каждый результат сохраняется отдельно. Нажмите на выпавший купон, чтобы скачать его. У секторов разные шансы при каждом вращении.</p>
          <ul>${n.map(t=>`<li>${yr(t.amount)} <b>${(t.weight/10).toLocaleString("ru-RU")}%</b></li>`).join("")}</ul>
        </details>
      </div>
    </div>
    <div class="ny-confetti" aria-hidden="true"></div>
  </section>`}function qy(n){if(xp())return;const t=["#ffc451","#e94849","#88e1b5","#fff5dc","#f69f65"];n.replaceChildren();const{width:e,height:i}=n.getBoundingClientRect();for(let s=0;s<64;s++){const r=document.createElement("i");n.append(r),r.style.background=t[s%t.length];const o=(Math.random()-.5)*e*.98,a=-(.13+Math.random()*.28)*i;r.animate([{transform:"translate(0,0) rotate(0)",opacity:1,easing:"cubic-bezier(.15,.55,.3,1)"},{transform:`translate(${o*.72}px,${a}px) rotate(${s*31}deg)`,offset:.34,opacity:1,easing:"ease-in"},{transform:`translate(${o}px,${i*.59}px) rotate(${s*57}deg) rotateY(500deg)`,opacity:0}],{duration:1350+Math.random()*1100,delay:Math.random()*210,fill:"both"}).onfinish=()=>r.remove()}}function jy(n){const t=d=>n.querySelector(d),e=t(".ny-spin"),i=t(".ny-wheel"),s=t(".ny-rotor"),r=t(".ny-live"),o=Array.from(n.querySelectorAll(".ny-ticket"));new IntersectionObserver(([d])=>n.classList.toggle("ny-static",!d.isIntersecting)).observe(n);const a=typeof BroadcastChannel=="function"?new BroadcastChannel(vp):null;let l=[],c=!1,h=0;function u(d){e.disabled=i.disabled=d}function p(d){l=d;const f=l.length,x=Ka-f,y=l.at(-1);h=y?pc(y.amount):0,s.style.transform=`rotate(${h}deg)`,t(".ny-demo").textContent=y?"Нажмите на купон, чтобы скачать. Демо без скидок.":"Демонстрация. Купоны не дают скидку.",r.innerHTML=y?`<strong>${yr(y.amount)}</strong><span>Купон №${f} · ${x?"Осталось "+x+" из 3":"Все три получены"}</span>`:`<span>${wt("Sparkles",19)} Осталось 3 из 3 попыток</span>`,e.lastElementChild.textContent=x?f?"Крутить ещё":"Крутить рулетку":"Все попытки использованы",u(!x),x||(e.firstElementChild.outerHTML=wt("Check",22)),o.forEach((v,T)=>{const C=l[T];!C||!v.disabled||(v.disabled=!1,v.lastElementChild.textContent=yr(C.amount),v.firstElementChild.innerHTML=`Купон №${T+1} ${wt("Download",15)}`,v.setAttribute("aria-label",`Скачать демокупон №${T+1} на ${yr(C.amount)}`),v.title="Скачать купон в PNG")})}function m(){u(!0),r.textContent="Браузер не разрешил сохранить купоны. Разрешите хранение данных сайта и обновите страницу."}async function g(){if(!c)try{const d=await Zf();!c&&d.records.length>=l.length&&p(d.records)}catch{m()}}async function _(){if(c||l.length>=Ka)return;c=!0,u(!0);let d;try{d=await Zf(!0)}catch{c=!1,m();return}const{issued:f,records:x}=d;if(f){if(a?.postMessage("draw"),r.textContent="Открываем купон №"+f.turn+"…",e.lastElementChild.textContent="Рулетка крутится…",n.classList.add("spinning"),!xp()){const y=(pc(f.amount)-h+360)%360,v=s.animate([{transform:`rotate(${h}deg)`},{transform:`rotate(${h+1800+y}deg)`}],{duration:4350,easing:"cubic-bezier(.14,.55,.19,1)",fill:"forwards"});await v.finished.catch(()=>{}),s.style.transform=`rotate(${pc(f.amount)}deg)`,v.cancel()}n.classList.remove("spinning"),qy(t(".ny-confetti"))}p(x),c=!1,g()}i.addEventListener("click",_),e.addEventListener("click",_),o.forEach((d,f)=>d.addEventListener("click",()=>Yy(l[f]))),a&&(a.onmessage=g),document.addEventListener("visibilitychange",()=>{document.hidden||g()}),g()}function Yy(n){if(!n)return;const t=document.createElement("canvas");t.width=1200,t.height=620;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,1200,620);i.addColorStop(0,"#00644e"),i.addColorStop(1,"#042f2e"),e.fillStyle=i,e.fillRect(0,0,1200,620);for(let h=1;h<=116;h++)e.fillStyle="#fffbda99",e.beginPath(),e.arc(h*351%1200,h*h*73%620,h%4+1,0,2*Math.PI),e.fill();function s(h,u,p,m,g,_){e.fillStyle=_,e.beginPath(),e.roundRect(h,u,p,m,g),e.fill()}function r(h,u,p,m,g,_=600){e.fillStyle=g,e.font=_+" "+m+'px "Onest Variable",sans-serif',e.fillText(h,u,p)}s(42,44,1116,532,28,"#fff5dc");const o=document.querySelector("#landing .brand img");o.naturalWidth&&e.drawImage(o,91,80,164,82),e.font='650 52px "Caveat Variable",cursive',e.fillStyle="#00644e",e.fillText("Студия",273,135);const a="#bd2c36",l="#103f36";r("НОВЫЙ ГОД 2027",511,136,28,a,750),r("Демокупон №"+n.turn,92,240,40,l),r(yr(n.amount),84,367,110,l,780),r("Демонстрация. Купон не даёт скидку.",92,490,34,a),e.setLineDash([12,10]),e.strokeStyle="#c9b790",e.lineWidth=3,e.beginPath(),e.moveTo(861,44),e.lineTo(861,576),e.stroke(),s(904,94,208,74,16,a),r("ДЕМО",949,144,39,"#fff"),r("2027",928,323,62,l,740),r("Номер купона",917,435,25,l),r(n.code,881,483,22,l);const c=document.createElement("a");c.download="DDOMST-"+n.code+".png",c.href=t.toDataURL("image/png"),c.click()}function Zy(n){const{root:t,group:e,material:i,add:s,box:r,batch:o,pole:a}=as(),l=i("#bf1829",{metalness:.18,roughness:.27}),c=i("#ffc149",{metalness:.33,roughness:.26,emissive:"#733306"}),h=i("#006545"),u=i("#fff3cd"),p=new wn({color:"#fff4ad"}),m=[],g=new Wh(1,10,7),_=(b,S,U,k,G)=>s(t,g,k,b,S,U).scale.setScalar(G);function d(b,S,U,k){_(b,S,U,p,k),m.push(b,S,U)}function f(b,S,U,k,G=1){let K;for(let W=0;W<=U;W++){const Y=W/U,[ot,et,at]=b.map((vt,Et)=>vt*(1-Y)+S[Et]*Y),ft=[ot,et-k*Math.abs(Math.sin(Y*G*Math.PI)),at];K&&a(t,"#233c2f",...K,...ft,.014,5),d(ft[0],ft[1]-.042,ft[2],.062),K=ft}}for(const b of[-1,1]){for(const S of[-1,1])f([4.76*b,7.06,0],[4.76*b,4.52,3.11*S],14,.065);f([-4.63,4.48,3.15*b],[4.63,4.48,3.15*b],36,.24,4)}f([-1.07,3.1,5],[1.43,3.1,5],10,.12,2);for(let b=0;b<26;b++){const S=2*Math.PI*b/26,U=.18+.32*Math.cos(S),k=2+.32*Math.sin(S);_(U,k,3.26,b%2?h:"#16452e",.115),b%3===0&&_(U,k,3.37,b%2?l:c,.056)}for(const b of[-1,1])r(t,l,.18+b*.09,2.32,3.39,.18,.12,.08).rotation.z=b*.34;for(const[b,S,U,k]of[[-6.53,-4.59,6.86,1.55],[5.91,4.93,6.04,1.26]]){const G=new Ld;for(let W=0;W<10;W++){const Y=W%2?.185:.415,ot=W*Math.PI/5;G[W?"lineTo":"moveTo"](Math.sin(ot)*Y,Math.cos(ot)*Y)}G.closePath();const K=new Vh(G,{depth:.085,bevelThickness:.036,bevelSize:.034,bevelSegments:1});s(t,K,c,b,U+.13,S).rotation.y=-.91;for(let W=0;W<76;W++){const Y=W/76,ot=Y*8*Math.PI,et=k*(.94-Y*.85),at=[b+et*Math.cos(ot),U*(.18+Y*.76),S+et*Math.sin(ot)];W%3===0?_(...at,W%2?l:c,.145-.052*Y):d(...at,.062)}}function x(b,S,U,k,G,K){const W=e(t,b,0,S,k);W.scale.setScalar(U),r(W,G,0,.4,0,1,.8,1),r(W,G,0,.83,0,1.054,.16,1.054),r(W,K,0,.46,0,.17,.93,1.065),r(W,K,0,.46,0,1.065,.935,.17);for(const Y of[-1,1]){const ot=s(W,new $h(.164,.045,5,14),K,.16*Y,1.045,0);ot.scale.y=.57,ot.rotation.z=Y*.53}s(W,g,K,0,1,0).scale.setScalar(.095)}x(-5.92,-2,1.04,-.23,l,c),x(-6.87,-1.62,.65,.25,u,l),x(4.72,5.47,.85,.39,l,u),x(4.51,6.13,.53,-.17,c,l),x(-2.39,5.56,.95,.12,l,c),x(-3.23,5.82,.69,-.32,h,u),x(-2.86,6.27,.45,.26,u,l);const y=o();if(n)for(const b of y.children)b.castShadow=!1;const v=Kn(48),T=v.getContext("2d"),C=T.createRadialGradient(24,24,0,24,24,24);for(const[b,S]of[[0,1],[.22,.7],[.55,.18],[1,0]])C.addColorStop(b,"rgba(255,166,45,"+S+")");T.fillStyle=C,T.fillRect(0,0,48,48);const A=new Fe;A.setAttribute("position",new ae(m,3));const D=new I1(A,new Sd({map:new Os(v),size:3.1,depthWrite:!1,transparent:!0,blending:wo}));return y.add(D),y}const Kf=-.91,Mp={...Zi,roof:["seam",4],guard:!1},Ky=(n=!1)=>({bg:0,winter:n,items:[[0,-7,-5,0],[0,-7.5,-2,0],[0,-5,-5.5,0],[0,6,5.5,0],[0,7.5,3,0],[0,6.5,-4,0],[0,6.5,-1.5,0],[4,-6,2.5,0],[3,3,6,4],[4,.5,6,0],[2,-3,6,0],[2,-7,1.5,0]].map(([t,e,i,s])=>({type:t,x:e,z:i,turn:s}))});function Jy(n,t){const e=[],i=[],s=ai(983),r=["#1b4435","#286447","#487942","#385e33","#609050"].map(h=>new te(h)),o=new te("#edf6ff");function a(h,u,p,m,g,_,d,f,x){const y=Math.cos(m),v=Math.sin(m),T=[h,u,p],C=[h+y*g*.63-d*v,u-_*.65,p+v*g*.63+d*y],A=[h+y*g*.63+d*v,u-_*.65,p+v*g*.63-d*y],D=[h+y*g,u-_,p+v*g],b=[h+y*g*.54,u-_*.42+d*.75,p+v*g*.54];for(const[S,U]of[[T,.47],[C,.86],[b,1],[b,1],[C,.8],[D,1.25],[b,1],[D,1.3],[A,.77],[T,.47],[b,1],[A,.9]])e.push(...S),i.push(f.r*U*x,f.g*U*x,f.b*U*x)}for(const[h,u,p,m]of[[-6.53,-4.59,6.86,1.55],[-6.93,-2.61,4.52,1.09],[-4.82,-5.3,4.8,1.14],[5.82,-4.51,5.1,1.53],[6.62,-2.22,4.32,.99],[5.91,4.93,6.04,1.26],[6.89,3.54,4.03,1.14],[5,5.46,3.4,.91]]){const g=Math.floor(p*(t?3.7:5.7));for(let _=0;_<g;_++){const d=_/g,f=p*(.135+d*.865),x=m*(1.015-d)**.81,y=6+Math.floor((1-d)*5);for(let v=0;v<y;v++){const T=_*2.39+v*6.28/y+s()*.23,C=x*(.54+s()*.5),A=C*(.15+s()*.25),D=r[Math.floor(s()*5)];a(h,f,u,T,C,A,.23*C,D,.85);for(let b=0;b<(t?5:7);b++){const S=.25+b*(t?.12:.086),U=n&&s()>.14?o:D;a(h+Math.cos(T)*S*C,f+.038-S*A,u+Math.sin(T)*S*C,T+(b%2?1:-1)*(.46+s()*.79),C*(1-S)*.67,A*.5-.062,.113*C+.015,U,.82+s()*.33)}}}}const l=new Fe;l.setAttribute("position",new ae(e,3)),l.setAttribute("color",new ae(i,3)),l.computeVertexNormals();const c=new Ie(l,new Nd({vertexColors:!0,side:yn}));return c.castShadow=c.receiveShadow=!0,c}function Qy(n,t,e){const i=new Be;function s(u,p,m,g,_,d){const f=new Ie(new qi(u,m,p,4,_),new Lr(d));return f.position.y=g,f.receiveShadow=!0,i.add(f),f}const r=ja(n);r.repeat.set(3.2,2.8),s(15.85,13.45,.29,-.16,.145,{map:r}),s(15.78,13.38,.39,-.395,.16,{color:n?"#a2b3c1":"#93795c"}),s(15.67,13.27,.13,-.593,.062,{color:n?"#798e9e":"#715e48"});const o=Kn(1024,940),a=o.getContext("2d");a.translate(512,470),a.scale(1024/23,940/21);function l(u,p,m,g,_){a.save(),a.translate(u,p),a.scale(m,g);const d=a.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,"rgba(22,39,26,"+_+")"),d.addColorStop(.63,"rgba(22,39,26,"+_*.48+")"),d.addColorStop(1,"rgba(22,39,26,0)"),a.fillStyle=d,a.fillRect(-1,-1,2,2),a.restore()}for(let u=0;u<5;u++){const p=s(.496,1.25,.079,.019,.027,{color:"#c6c3b4"});p.position.set(-4.78-.56*u,.019,3.77),l(p.position.x,3.77,.62,.9,.42)}i.add(Jy(n,e)),n&&i.add(Zy(e));for(const[u,p]of[[-6.53,-4.59],[-6.93,-2.61],[-4.82,-5.3],[5.82,-4.51],[6.62,-2.22],[5.91,4.93],[6.89,3.54],[5,5.46]]){const m=new Ie(new Di(.065,.13,2,8),new Lr({color:"#664331"}));m.position.set(u,1,p),i.add(m),l(u,p,1.93,1.86,.87)}const c=new Map;for(const[u,p,m,g,_]of[[3,2.52,5.63,Math.PI,1.25],[2,-2.48,5.68,0,1],[2,-6.73,.9,0,.98],[4,.54,5.75,0,.94],[4,-5.7,2.5,0,.82]]){if(n&&u===2&&p>-4){l(p,m,1.65,1.1,.69);continue}c.has(u)||c.set(u,np(u,n,t));const d=c.get(u).clone();d.position.set(p,0,m),d.scale.setScalar(_),d.rotation.y=g,i.add(d),l(p,m,u===3?1.69:1,1,.65)}const h=new Ie(new os(23,21),new wn({map:new Os(o),transparent:!0,depthWrite:!1}));return h.rotation.x=-Math.PI/2,i.add(h),i}function t3(n,t){const e=performance.now(),i=new hl({canvas:n,alpha:!0,antialias:!0});i.shadowMap.enabled=!0,i.shadowMap.type=el,i.shadowMap.autoUpdate=!1;const s=new rl,r=new pn(20,1.5,.1,120),o=tp(t),a=ep("barn");o.update(Mp);const l=nu(o),c=new al("#f0f9ff","#ebd9c5",1.68),h=new Pr("#fff0d6",2.92);h.position.set(-12,18,8),h.castShadow=!0,Object.assign(h.shadow.camera,{left:-12,right:12,bottom:-12,top:12,near:.5,far:48});const u=n.isConnected&&performance.now()-e>500;h.shadow.mapSize.setScalar(u?1024:2048),h.shadow.normalBias=.018,h.shadow.bias=-15e-5;const p=new Pr("#ccedff",.7);p.position.set(6,5,-4);const m=new Be;for(const x of o.lamps){const y=new kd("#ffbb60",3.3,3.4,1.7);y.position.set(...x),m.add(y)}s.add(c,h,p,o.model,a,m);let g,_;function d(x){const y=new Set;x.traverse(v=>{!v.isMesh&&!v.isSprite&&!v.isPoints||(y.add(v.geometry),y.add(v.material),v.material.map&&y.add(v.material.map))});for(const v of y)v.dispose()}function f(x,y,v){if(y!==g){_&&(s.remove(_),d(_)),g=y;const b=g==="night"||g==="winter-night",S=g==="winter"||g==="winter-night";_=Qy(S,b,u),s.add(_),l.visible=S,a.winter(S),h.color.set(b?"#ffcd96":"#fff0d6"),c.color.set(b?"#9ab5ef":"#f0f9ff"),c.groundColor.set(b?"#9998b8":"#ebd9c5"),h.intensity=b?.67:2.86,c.intensity=b?1.1:1.72,p.intensity=b?1.65:.8,o.glass.uniforms.dusk.value=b?1:S?.86:0,m.visible=b,i.shadowMap.needsUpdate=!0}const T=Math.round(v*2/3);(n.width!==v||n.height!==T)&&i.setSize(v,T,!1);const C=.345,A=45,D=1.31;r.position.set(A*Math.cos(C)*Math.sin(x),D+A*Math.sin(C),A*Math.cos(C)*Math.cos(x)),r.lookAt(0,D,0),r.fov=360/Math.PI*Math.atan(7.42/A),r.updateProjectionMatrix(),i.render(s,r)}return{draw:f,dispose(){d(s),h.shadow.dispose(),i.dispose()}}}const Mh=(n="winter",t="day")=>Qh(ve.barn,Mp,t==="night",Ky(n==="winter")),e3=[["Время года",["winter","Snowflake","Зима"],["summer","Leaf","Лето"]],["Время суток",["day","Sun","День"],["night","Moon","Ночь"]]],n3=[["С чего начать?","Откройте каталог и укажите площадь, этажность и число спален. Выберите дом и потяните за него мышью или пальцем, чтобы рассмотреть со всех сторон. Для своего проекта нажмите «Создать с нуля»."],["Можно ли менять стены в готовом доме?","В редакторе планировки можно перемещать внутренние перегородки, добавлять и объединять комнаты. Внешний контур дома остаётся прежним. Если нужны другие размеры, начните проект с нуля."],["Как сохранить дом и показать близким?","В редакторе нажмите «Поделиться» и скопируйте ссылку. Она сохранит отделку, участок и изменения планировки. Через «Сохранить» можно скачать изображение или распечатать проект в PDF."],["Можно ли строить дом по такой планировке?","Это эскиз для обсуждения с проектировщиком. Расположение проёмов, лестниц, несущих конструкций и инженерных сетей нужно проверить перед строительством."]],i3=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,mc=()=>i3()?"instant":"smooth",Jf=`<a class="company-site" href="https://ddomst.ru/" target="_blank" rel="noopener">ddomst.ru ${wt("ArrowUpRight",16)}</a>`,yp="ddomst.recent.v1";function s3(n){try{localStorage.setItem(yp,n)}catch{}}function r3(n){return["barn","timbaxl","sapfir","svoi","forester","viking","barnfamily","cozy","grey","timba","sirius","elba"].map(e=>{const i=ve[e];return`<a class="house-card" href="#${e}">
      <div class="house-cover"><img loading="lazy" decoding="async" src="${n(i.cover)}" alt="">
        <span>${wt("Box",16)} 3D</span></div>
      <h3>${i.name} <small>${i.dimensions} м</small>${wt("ArrowUpRight",21)}</h3>
      <div class="house-facts">${Vo(i).map((s,r)=>`<span>${wt(["area","Layers","BedDouble"][r],17)}${s}</span>`).join("")}</div>
    </a>`}).join("")}function o3(n,t){const e=document.querySelector("header .brand").outerHTML,i=p=>n.querySelector(p),s=p=>n.querySelectorAll(p);n.innerHTML=`
    <div class="front-bar" role="banner">
      <div class="wrap">
        ${e}
        <div class="front-links" role="navigation" aria-label="На главной" id="front-links">
          <a class="sg-nav" href="#game">${wt("Gamepad2",20)}Игра</a>
          <button data-jump="gifts" class="ny-nav">${wt("Gift",18)}Подарки</button>
          <button data-jump="tools">Возможности</button>
          <button data-jump="examples">Проекты домов</button>
          <button data-jump="help">Как это работает</button>
          ${Jf}
        </div>
        <a class="front-start" href="#barn"><span>Открыть Студию</span>${wt("ArrowUpRight",19)}</a>
        <button class="front-menu" aria-label="Меню" aria-expanded="false" aria-controls="front-links">${wt("Menu",23)}</button>
      </div>
    </div>
    <div role="main">
      <section class="intro" data-theme="winter" data-season="winter" data-light="day">
        <canvas class="front-forest" width="1728" height="864" aria-hidden="true"></canvas>
        <div class="draft-grid"></div>
        ${Gy()}
        <div class="wrap">
          <div class="front-copy">
            <div class="eyebrow">${wt("Snowflake",19)}Новый год 2027</div>
            <h1>Создайте дом<br><span>своей мечты<svg viewBox="0 0 360 25" aria-hidden="true">
              <path d="M2 19Q90 -1 236 4Q305 6 346 16Q364 20 351 21Q239 4 136 12Q58 16 6 24Q1 25 2 19Z" fill="currentColor"/>
              <path d="M92 21Q195 5 331 19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg></span></h1>
            <p>Выберите готовый проект или начните с нуля. Меняйте планировку, подбирайте отделку и обустраивайте участок в 3D.</p>
            <div class="front-actions">
              <a class="solid-link" href="#catalog">${wt("LayoutGrid")}Выбрать дом</a>
              <a class="light-link" href="#create">${wt("Plus",22)}Создать с нуля</a>
            </div>
            <button class="ny-invite" data-jump="gifts">
              <span class="ny-present">${wt("Gift",29)}</span>
              <span><b>Купоны до 100 000 ₽</b><small>Рулетка подарков · Демо</small></span>
              ${wt("ArrowRight",22)}
            </button>
          </div>
          <div class="demo">
            <div class="model-base">
              <div class="model-turn" role="group" aria-label="Модель дома Барн 6 на 9. Потяните в сторону или нажмите стрелку для вращения." tabindex="0">
                <img class="model-poster" draggable="false" src="${t("home/winter.webp")}" fetchpriority="high" alt="Барн 6×9 с деревянным фасадом и елями во дворе">
                <canvas hidden aria-hidden="true"></canvas>
              </div>
              <button class="turn-note" aria-label="Повернуть дом">
                Покрутите дом
                <svg viewBox="0 0 92 44" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.1" aria-hidden="true">
                  <path d="M3 4C7 38 55 49 87 20M69 21Q86 19 88 17Q89 20 84 34"/>
                </svg>
              </button>
            </div>
            <div class="model-controls">
              <div class="scene-switch" role="group" aria-label="Вид участка">
                ${e3.map(([p,...m])=>`<div role="group" aria-label="${p}">
                  ${m.map(([g,_,d],f)=>`<button data-scene="${g}" aria-pressed="${f===0}">${wt(_,18)}${d}</button>`).join("")}
                </div>`).join("")}
                <button class="demo-spin" aria-label="Автовращение дома" aria-pressed="false"></button>
              </div>
              <a class="model-link" href="#${Mh()}" aria-label="Открыть Барн 6 на 9 в редакторе">Барн 6×9 ${wt("ArrowUpRight",18)}</a>
            </div>
          </div>
        </div>
      </section>

      <a class="sg-invite" href="#game">
        <div class="wrap">
          ${ly()}
          <div><small>${wt("Gamepad2",18)} Сюжетная игра</small>
            <b>Дом к Новому году</b>
            <p>Постройте дом для семьи — от первой сваи до новоселья.</p>
          </div>
          <span><strong>Начать игру</strong>${wt("ArrowRight",21)}</span>
        </div>
      </a>
      ${Xy()}
      ${Oy(t,Mh("summer"))}
      <section class="wrap examples" id="examples">
        <div class="front-row">
          <h2>Проекты домов</h2>
          <a class="more-houses" href="#catalog">Весь каталог <span>${Object.keys(ve).length}</span>${wt("ArrowRight",20)}</a>
          <div class="slide-control">
            <button data-slide-home="-1" aria-label="Предыдущие дома">${wt("ChevronLeft")}</button>
            <button data-slide-home="1" aria-label="Следующие дома">${wt("ChevronRight")}</button>
          </div>
        </div>
        <div class="house-list">${r3(t)}</div>
      </section>

      <section class="wrap" id="help">
        <h2>Как это работает</h2>
        <div>${n3.map(([p,m])=>`<details><summary>${p}${wt("Plus",23)}</summary><p>${m}</p></details>`).join("")}</div>
      </section>
    </div>
    <div class="front-footer" role="contentinfo">
      <div class="wrap">${e}${Jf}<button data-jump="top">Наверх ${wt("ArrowUp",18)}</button></div>
    </div>`,jy(i("#gifts")),ky(i("#tools"));const r=i(".front-menu");function o(p){r.setAttribute("aria-expanded",p),i(".front-links").classList.toggle("open",p),r.innerHTML=wt(p?"X":"Menu",23)}const a=i(".house-list"),[l,c]=s("[data-slide-home]");function h(){l.disabled=a.scrollLeft<2,c.disabled=a.scrollWidth-a.clientWidth-a.scrollLeft<2}a.addEventListener("scroll",h),new ResizeObserver(h).observe(a),n.addEventListener("keydown",p=>{p.key==="Escape"&&r.getAttribute("aria-expanded")==="true"&&(o(!1),r.focus())}),n.addEventListener("click",p=>{const m=p.target.closest("button,a");if(m===r)return o(r.getAttribute("aria-expanded")==="false");if(r.getAttribute("aria-expanded")==="true"&&o(!1),!m)return;const{jump:g,slideHome:_}=m.dataset;g==="top"||m.classList.contains("brand")?(p.preventDefault(),n.scrollTo({top:0,behavior:mc()})):g&&i("#"+g).scrollIntoView({behavior:mc()}),_&&a.scrollBy({left:_*(a.children[1].offsetLeft-a.children[0].offsetLeft),behavior:mc()})});const u=a3(n,t);return{show(){location.hash==="#home"&&(n.scrollTop=0),["#gifts","#tools"].includes(location.hash)&&i(location.hash).scrollIntoView(),document.title="Доступный дом СТ Студия — 3D-конструктор домов";let p="";try{p=localStorage.getItem(yp)||""}catch{}const m=p&&es(p);i(".front-start").href=m?"#"+p:"#barn",i(".front-start span").textContent=m?"Продолжить проект":"Открыть Студию";try{const g=pp(localStorage.getItem(xh)).phase;i(".sg-invite strong").textContent=g==="intro"?"Начать игру":g==="finish"?"Мой подарок":"Продолжить игру"}catch{}u.show()},hide(){o(!1),u.hide()}}}function a3(n,t){const e=n.querySelector(".model-turn"),i=e.querySelector("canvas"),s=e.querySelector("img"),r=n.querySelector(".turn-note"),o=n.querySelector(".front-forest"),a=n.querySelectorAll("[data-scene]"),l=n.querySelector(".intro");let c="winter",h="day",u="winter",p=Kf,m,g,_,d,f,x=!1,y=!1;const v=n.querySelector(".demo-spin"),T=document.querySelector("#modal"),C=matchMedia("(prefers-reduced-motion: reduce)");let A=!1,D=!1,b=0;const S=n.querySelector("#gifts"),U=()=>x&&D&&!document.hidden&&!T.open&&!S.classList.contains("spinning");function k(at=performance.now()){if(g=0,!d||!U()||!e.clientWidth)return;if(A){const vt=at-b;if(b&&vt<32)return G();b&&(p+=Math.min(vt,250)*2*Math.PI/6e4),b=at}const ft=Math.min(1700,Math.ceil(e.clientWidth*Math.max(1.6,devicePixelRatio)));d.draw(p,u,ft),s.hidden||(i.hidden=!1,s.hidden=!0,e.removeAttribute("aria-busy")),A&&G()}function G(){!g&&U()&&(g=requestAnimationFrame(k))}function K(){b=0,U()?d?G():A&&et(0):(cancelAnimationFrame(g),g=0)}function W(at){A=at,v.setAttribute("aria-pressed",String(A)),v.title=A?"Остановить вращение":"Включить вращение",v.innerHTML=wt(A?"Pause":"Rotate3D",18),K()}new IntersectionObserver(([at])=>{D=at.isIntersecting,K()}).observe(e),document.addEventListener("visibilitychange",K),new MutationObserver(K).observe(S,{attributes:!0,attributeFilter:["class"]}),new MutationObserver(K).observe(T,{attributes:!0,attributeFilter:["open"]}),C.addEventListener("change",()=>W(!C.matches)),v.addEventListener("click",()=>W(!A));function Y(){if(!o.clientWidth)return;const at=Math.min(2,1800/o.clientWidth,1024/o.clientHeight);o.width=Math.round(o.clientWidth*at),o.height=Math.round(o.clientHeight*at),ul(o,o.width*(h==="night"?1.19:1.12),h==="night",{winter:c==="winter"})}new ResizeObserver(Y).observe(o);function ot(at){at===c||at===h||(at==="winter"||at==="summer"?c=at:h=at,u=c==="summer"?h:h==="night"?"winter-night":"winter",Object.assign(l.dataset,{season:c,light:h,theme:u}),n.querySelector(".model-link").href="#"+Mh(c,h),a.forEach(ft=>ft.setAttribute("aria-pressed",[c,h].includes(ft.dataset.scene))),Y(),b=0,d?G():s.src=t("home/"+u+".webp"))}function et(at){if(!y){if(p+=at,d)return G();f||(e.setAttribute("aria-busy","true"),f=jh().then(ft=>{if(!U()){e.removeAttribute("aria-busy");return}d=t3(i,ft),k()}).catch(()=>{y=!0,A=!1,v.hidden=!0,e.removeAttribute("aria-busy"),r.hidden=!0,e.removeAttribute("tabindex"),e.setAttribute("aria-label","Предпросмотр дома Барн"),e.style.cursor="default"}).finally(()=>{f=null}))}}for(const at of a)at.addEventListener("click",()=>ot(at.dataset.scene));return r.addEventListener("click",()=>{W(!1),et(Math.PI/4)}),e.addEventListener("pointerdown",at=>{!at.isPrimary||at.button!==0||y||(A&&W(!1),e.setPointerCapture(at.pointerId),m={id:at.pointerId,x:at.clientX})}),e.addEventListener("pointermove",at=>{if(m?.id!==at.pointerId)return;const ft=at.clientX-m.x;ft&&(m.x=at.clientX,et(-ft*5/e.clientWidth))}),e.addEventListener("lostpointercapture",()=>{m=null}),e.addEventListener("keydown",at=>{["ArrowLeft","ArrowRight"].includes(at.key)&&(at.preventDefault(),A&&W(!1),et(at.key==="ArrowRight"?.24:-.24))}),new ResizeObserver(()=>{clearTimeout(_),x&&d&&(_=setTimeout(G,160))}).observe(e),{show(){x||(x=!0,W(!C.matches))},hide(){x=!1,m=null,K(),d&&(d.dispose(),d=null,p=Kf,s.src=t("home/"+u+".webp"),s.hidden=!1,i.hidden=!0),e.removeAttribute("aria-busy")}}}const bp=()=>["","#home","#gifts","#tools"].includes(location.hash),Gr=()=>document.body.classList.contains("landing"),Bt=n=>document.querySelector(n),hn=n=>Bt('[data-action="'+n+'"]'),kn=(n,t)=>hn(n).setAttribute("aria-pressed",String(t)),Te=Bt("#modal"),ns=es(location.hash.slice(1));let Ft=ns?.project||Fo;const tn=ns?.settings||{...Ft.start},Qf=new Map;let De=ns?.plot||So(),Ps=!1,He=-1,li=!!ns?.evening;const l3=cM(Bt("#scenery"),Bt(".stage"));let Ne,is="";const Or=()=>Qh(Ft,tn,li,De,Ne?.edits,Ne?.page),Sp="ddomst.custom.v1";try{is=localStorage.getItem(Sp)||""}catch{}function wp(){if(Ft.custom){is=Or();try{localStorage.setItem(Sp,is)}catch{}}}let Ho,Ee,td,bi;const c3=location.protocol==="file:",Ui=n=>window.BARN_ASSETS?.[n]||"./"+n;document.querySelectorAll("[data-icon]").forEach(n=>n.replaceWith(document.createRange().createContextualFragment(wt(n.dataset.icon))));const h3=Q0(Bt("#yard-panel"),Ui,Tp);let Ti=[],u3=0;function Ds(){l3(li,De),Ee?.landscape(De,Ps,He),Ps&&h3.render(De,li,He,Ti.length>0)}function Go(n=!0){Ne?.page&&(Ne.show(""),Bt("#panel").hidden=!1,Ee?.fit(),n&&Ii())}function br(n){Go(),Ep(n)}function Ep(n){n&&!Bt("#floor").hidden&&qn(!1),Ps=n,n||(He=-1),kn("house",!n),kn("yard",n),Bt("#panel").hidden=n,Bt("#yard-panel").hidden=!n,Bt("#toast").hidden=!0,Ds()}function Tp(n,t){if(!Ps)return;if(Bt("#floor").hidden||qn(!1),n==="day"||n==="night")return wi(n==="night");const e=De.items.length;if(["select","next","previous"].includes(n)){He=n==="select"?t:(He+(n==="next"?1:-1)+e)%e,Ds();return}const i={plot:De,selected:He},s={...De,items:De.items.slice()},r=De.items[He];if(n==="back"){if(!Ti.length)return;const o=Ti.pop();De=o.plot,He=o.selected}else{if((n==="summer"||n==="winter")&&(s.winter=n==="winter"),n==="place"&&(s.bg=t),n==="clear"&&(s.items=[],He=-1),n==="arrange"&&(s.items=kp(Ft.id,u3++),He=-1),n==="item"||n==="copy"){const o=Eh(Ft.id,s.items,n==="copy"?r.type:t,n==="copy"?[r.x,r.z]:void 0);if(!o)return ru("Нет свободного места для предмета");n==="copy"&&(o.turn=r.turn),He=s.items.push(o)-1}n==="rotate"&&(s.items[He]={...r,turn:(r.turn+1)%8}),n==="remove"&&(s.items.splice(He,1),He=-1),n==="move"&&(s.items[He]=t),gc(s)!==gc(De)&&(Ti.push(i),Ti.length>60&&Ti.shift()),De=s}Bt("#toast").hidden=!0,Ds(),Ii()}function ru(n,t=!1){clearTimeout(td),Bt("#toast").innerHTML=n+(t?'<button data-action="undo">Отменить</button>':""),Bt("#toast").hidden=!1,td=setTimeout(()=>Bt("#toast").hidden=!0,4200)}function Ii(n=!1){Ee?.update(tn);try{wp();const t=n&&!Ne.page&&!Ne.edits&&wh(De)&&Ls(tn)===Ls(Ft.start)?Ft.id+(li?"~v":""):Or();history[n?"pushState":"replaceState"](null,"","#"+t),s3(t)}catch{}}function ou(){const n=Vo(Ft);if(Ne?.edits||Ft.custom){const t=Ne.plans.reduce((i,s)=>i+Object.keys(s.labels).length,0),e=t%100>=11&&t%100<=14?"помещений":t%10===1?"помещение":[2,3,4].includes(t%10)?"помещения":"помещений";n[2]=t+" "+e}return n}function Ap(n,t=!1){const e=["area","Layers",t&&(n.custom||Ne.edits)?"plan":"BedDouble"];return(t?ou():Vo(n)).map((i,s)=>"<span>"+wt(e[s],18)+i+"</span>").join("")}function au(){Bt(".details .stats").innerHTML=Ap(Ft,!0)}function lu(){document.title=Ir(Ft)+" — Доступный дом СТ Студия",Bt(".details h1").innerHTML=Ft.name+' <span class="dimensions">'+Ft.dimensions+'<span class="unit"> м</span></span>',document.body.classList.toggle("long-title",Ir(Ft).length>=19),document.body.classList.toggle("long-name",Ft.name.length>=13);for(const[n,t]of["first","second","third"].entries())hn(t).hidden=n>=Ft.plans.length,hn(t).textContent=Ft.planNames[n]||"";hn("sources").lastChild.textContent=Ft.views.length?"Фасады":"Обложка",Bt("#floor .modes").hidden=Ft.plans.length===1,Bt("#floor").classList.toggle("single",Ft.plans.length===1),document.body.dataset.project=Ft.id}function Ja(){$M(Te,Gr()?null:Ft,ss,Ui,Ap)}function Fr(n,t,e=!1,i,s,r){const o=Ne?.edits;Go(!1),(n.custom||r)&&qn(!1),Te.open&&Te.close(),n!==Ft&&!Ft.custom&&Qf.set(Ft.id,{settings:{...tn},plot:De,edits:o}),Ft=n;const l=Qf.get(Ft.id);delete tn.carport,Object.assign(tn,t||l?.settings||Ft.start),De=i||(t?So():l?.plot||{...De,items:[]}),He=-1,Ti=[],bi=null,Bt("#toast").hidden=!0,lu(),Bt("#plan").removeAttribute("src"),Bt("#floor").hidden||bo(1),Ee?.choose(Ft),Ds(),Ho?.reset(Ft),Ne.load(Ft,t?s:l?.edits,r),au(),Ps&&!r&&(kn("house",!1),kn("yard",!0)),e?Ii(!0):Ee?.update(tn)}function f3(n){const t=ve[n.dataset.project];if(Gr())return location.replace("#"+t.id);if(t===Ft)return Te.close();Fr(t,null,!0)}function d3(){Ps&&Ep(!1),Bt("#floor").hidden||qn(!1),Ee?.stop(),Bt("#toast").hidden=!0}function p3(n){Ft=n;const t=[];for(const e of De.items)if(tl(n.id,t,e))t.push(e);else{const i=Eh(n.id,t,e.type,[e.x,e.z]);i&&(i.turn=e.turn)}De={...De,items:t},He=-1,Ti=[],bi=null,lu(),Ee?.choose(n),Ds(),Ho?.reset(Ft)}function m3(n){const t=Ui(Ft.plans[n]);ss(Ft.name+" · "+Ft.planNames[n],'<div class="plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб плана"><img src="'+t+'" alt="Исходный план"></button></div>',"enlarged")}function ho(n){Ne.show(n),Ii()}function yh(){Te.open&&Te.close();const n=Jh(Kh(Kd));Fr(n,{...n.start},!0,So(),null,"b")}function Cp(){if(Gr())return location.replace("#create");if(!is||!es(is)?.project.custom)return yh();Te.open&&Te.close(),ss("Свой дом",'<p>В этом браузере есть свой проект. Новый дом заменит его черновик. Для хранения нескольких вариантов сохраните ссылки на них.</p><div class="modal-actions"><button class="btn secondary" data-action="blank">С нуля</button><button class="btn primary" data-action="resume">Продолжить</button></div>')}Ne=VM({asset:Ui,change:()=>{au(),Ii()},replace:p3,prepare:d3,reference:m3,toast:ru});lu();Ne.load(Ft,ns?.plans,ns?.view);au();function wi(n,t=!0){li=n,document.body.classList.toggle("evening",n),kn("day",!n),kn("dusk",n),Ee?.light(n),Ds(),t&&Ii()}function kr(n){Bt("#angles-menu").hidden=!n,hn("angles").setAttribute("aria-expanded",String(n))}wi(li,!1);ns?.plot&&!ns.view&&br(!0);function g3(n){const t=hn("spin");t.firstChild.replaceWith(document.createRange().createContextualFragment(wt(n?"Pause":"Rotate3D"))),t.dataset.tip=n?"Остановить":"Автовращение",t.setAttribute("aria-label",t.dataset.tip),kn("spin",n)}function qn(n){n&&Ps&&br(!1),n&&(Bt("#toast").hidden=!0),Bt("#floor").hidden=!n,Bt(".dock").hidden=n,document.body.classList.toggle("plan-mode",n),kn("plans",n),kn("three",!n),n?(Ee?.stop(),Bt("#plan").src||bo(1)):Ee?.fit()}function bo(n){Ft.plans[n-1]&&(Bt("#plan").src=Ui(Ft.plans[n-1]),Bt("#plan").alt=Ft.planNames[n-1]+" · "+Ft.name,kn("third",n===3),kn("first",n===1),kn("second",n===2))}function gl(n){document.body.classList.toggle("expanded",n),hn("expand").innerHTML=wt(n?"Minimize":"Maximize"),hn("expand").dataset.tip=n?"Свернуть":"Развернуть",hn("expand").setAttribute("aria-label",hn("expand").dataset.tip),Ee?.fit()}function ss(n,t,e=""){Ee?.stop(),Te.className=e,Te.innerHTML='<div class="modal-head"><h2 id="modal-heading">'+n+'</h2><button class="close" data-action="close" aria-label="Закрыть">'+wt("X")+"</button></div>"+t,Te.showModal(),Te.scrollTop=0}function _3(){if(c3){ss("Поделиться проектом",'<p>Сохраните изображение с выбранными материалами или отправьте код проекта вместе с файлом конструктора.</p><label>Код проекта</label><input id="url" aria-label="Код проекта" value="'+Or()+'"><div class="modal-actions"><button class="btn secondary" data-action="import">Применить код</button><button class="btn primary" data-action="copy">'+wt("Copy",18)+"Копировать</button></div>");return}ss("Поделиться проектом","<p>По ссылке откроется дом «"+Ft.name+'» с планировкой, отделкой, участком и освещением.</p><input id="url" readonly aria-label="Ссылка на проект"><button class="btn primary" data-action="copy">'+wt("Copy",18)+"Скопировать ссылку</button>"),Bt("#url").value=location.href.split("#")[0]+"#"+Or()}async function v3(){const n=Bt("#url");n.select();try{await navigator.clipboard.writeText(n.value)}catch{if(!document.execCommand("copy")){hn("copy").innerHTML="Скопируйте выделенный текст";return}}hn("copy").innerHTML=wt("Check")+"Скопировано"}function x3(){const n=Ne.edits||(Ne.page||Ft.custom?Ne.plans:null),t=Ee?.capture();ss("Сохранить проект",'<div class="doc"><div class="doc-title"><div><strong>Доступный дом СТ Студия</strong><h3>'+Ir(Ft)+"</h3><span>"+ou().join(" · ")+'</span></div><img src="'+Ui("logo.svg")+'" width="95" alt="Доступный Дом СТ"></div>'+(t?'<img class="snapshot" src="'+t+'" alt="Выбранный вариант отделки дома">':"")+"<dl>"+$d(tn,Ft).map(([e,i])=>"<div><dt>"+e+"</dt><dd>"+i+"</dd></div>").join("")+'</dl><p class="note">Форма дома, цвета и фактуры показаны ориентировочно. Сверяйте размеры с чертежами проекта. Уточните доступность отделки в «Доступный Дом СТ».</p>'+(Ft.custom?"":'<a href="'+Ft.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+wt("ArrowUpRight",16)+"</a>")+(n?BM(n):"")+'</div><div class="modal-actions"><button class="btn secondary" data-action="print">'+wt("Printer",18)+"Печать / PDF</button>"+(t?'<button class="btn primary" data-action="jpeg">'+wt("Download",18)+"Скачать JPG</button>":"")+"</div>","save")}async function M3(){const n=Bt(".snapshot"),t=Bt(".doc-title img");await Promise.all([n.decode(),t.decode(),document.fonts.ready]);const e=document.createElement("canvas");e.width=1760,e.height=2210;const i=e.getContext("2d");i.fillStyle="white",i.fillRect(0,0,e.width,e.height);function s(l,c,h,u,p=600,m="#212922",g="left"){i.fillStyle=m,i.font=p+" "+u+'px "Onest Variable", sans-serif',i.textAlign=g,i.fillText(l,c,h)}s(Ir(Ft),80,119,Ir(Ft).length>27?56:68,800),s(ou().join("   ·   "),80,180,35,500),i.drawImage(t,1434,60,246,123),i.drawImage(n,80,240,1600,1050);const r=$d(tn,Ft);r.forEach(([l,c],h)=>{const u=1370+h*730/r.length;s(l,80,u,34,500,"#535857"),s(c,1680,u,34,700,"#202623","right"),i.fillStyle="#e5e9e6",i.fillRect(80,u+22,1600,2)}),s("Доступный дом СТ Студия",80,2141,32,735,"#076349"),s("Цвета и фактуры ориентировочные",860,2141,27,500,"#646767","center");const o=Ne.edits||Ft.custom||Ne.page?"Планировка в PDF":Or();o.length>29?(i.fillStyle="#646767",i.font='500 23px "Onest Variable", sans-serif',i.textAlign="right",o.match(/.{1,34}/g).forEach((c,h)=>i.fillText(c,1680,2104+26*h))):s(o,1680,2141,27,500,"#646767","right");const a=document.createElement("a");a.download=Ft.file+"-"+Ls(tn)+(li?"-vecher":"")+".jpg",a.href=e.toDataURL("image/jpeg",.946),a.click()}function y3(){const n=Bt("#plan");ss(n.alt,'<div class="plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб плана"><img src="'+n.src+'" alt="'+n.alt+'"></button></div>',"enlarged")}function b3(){const n=Bt(".plan-scroll");n.classList.toggle("zoomed")&&(n.scrollLeft=(n.scrollWidth-n.clientWidth)/2,n.scrollTop=(n.scrollHeight-n.clientHeight)*(n.classList.contains("source-image")?.68:.5))}const S3={create:Cp,blank:yh,resume:()=>{const n=es(is);if(!n?.project.custom)return yh();wi(!!n.evening,!1),Fr(n.project,n.settings,!0,n.plot||So(),n.plans,n.view||"b")},outside:()=>{Ft.custom?ho("b"):br(!1)},edit:()=>ho("1"),construct:()=>ho("b"),editplan:()=>ho(Ft.floorCount===2&&hn("second").getAttribute("aria-pressed")==="true"?"2":"1"),house:()=>{br(!1),qn(!1)},yard:()=>br(!0),day:()=>wi(!1),dusk:()=>wi(!0),angles:()=>kr(Bt("#angles-menu").hidden),angle:n=>{Ee?.angle(n.dataset.angle),kr(!1),hn("angles").focus({preventScroll:!0})},projects:Ja,choose:f3,bigplan:y3,sizeplan:b3,third:()=>bo(3),sources:()=>XM(Te,Ft,ss,Ui),three:()=>qn(!1),plans:()=>{if(Ft.custom)return ho("1");Go(),qn(!0)},first:()=>bo(1),second:()=>bo(2),spin:()=>Ee?.rotate(),more:()=>Ee?.zoom(1.2),less:()=>Ee?.zoom(1/1.2),home:()=>Ee?.reset(),expand:()=>gl(!document.body.classList.contains("expanded")),share:_3,copy:v3,save:x3,jpeg:M3,print:()=>window.print(),close:()=>Te.close(),import:()=>{const n=es(Bt("#url").value.trim());if(!n){Bt("#url").setCustomValidity("Проверьте код проекта"),Bt("#url").reportValidity();return}wi(!!n.evening,!1),Fr(n.project,n.settings,!0,n.plot,n.plans,n.view),qn(!1)},reset:()=>{if(Ne.page&&Ne.page!=="b")return Bt("#workshop [data-tool=reset]").click();bi={settings:{...tn},plot:De,evening:li},De=So(),He=-1,Ti=[],wi(!1,!1),Object.assign(tn,Ft.start),Bt("#toast").hidden=!0,Ho?.reset(),Ii(),qn(!1),Ee?.reset(),ru("Исходные настройки восстановлены",Ls(bi.settings)!==Ls(Ft.start)||!wh(bi.plot)||bi.evening)},undo:()=>{Object.assign(tn,bi.settings),De=bi.plot,He=-1,wi(bi.evening,!1),Ho?.reset(),Ii(),Bt("#toast").hidden=!0}};document.addEventListener("click",n=>{n.target.closest(".angles")||kr(!1);const t=n.target.closest("[data-action]");t&&S3[t.dataset.action]?.(t)});Te.addEventListener("click",n=>{if(n.target!==Te)return;const t=Te.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&Te.close()});document.addEventListener("keydown",n=>{n.key==="Escape"&&!Bt("#angles-menu").hidden?(kr(!1),hn("angles").focus()):n.key==="Escape"&&!Te.open&&gl(!1)});Te.addEventListener("close",()=>{location.hash==="#catalog"&&(Gr()?history.back():history.replaceState(null,"","#"+Or()))});let Qa,bh,Ba=!1;function Rp(){Te.open&&Te.close(),Ee?.stop(),Go(!1),gl(!1),kr(!1),Qa?.hide(),document.body.classList.add("landing"),Bt("#landing").hidden=!0,Bt("#game").hidden=!1,bh??=Iy(Bt("#game"),Ui),bh.show()}function Lp(){Te.open&&Te.close(),Ee?.stop(),Go(!1),gl(!1),kr(!1),document.body.classList.add("landing"),Qa??=o3(Bt("#landing"),Ui),Qa.show()}window.addEventListener("hashchange",()=>{if(location.hash==="#game")return Rp();if(Bt("#game").hidden||(bh.hide(),Bt("#game").hidden=!0,Bt("#landing").hidden=!1),bp())return Lp();const n=Gr();if(n&&location.hash==="#catalog")return Ja();if(n&&(Qa?.hide(),document.body.classList.remove("landing"),qn(!1)),location.hash==="#catalog")return Sh(),Ja();const t=es(location.hash.slice(1));!!t?.evening!==li&&wi(!!t?.evening,!1),t?Fr(t.project,t.settings,!1,t.plot,t.plans,t.view):Fr(Fo,Fo.start),t?.view||br(!!t?.plot),n&&location.hash==="#create"&&es(is)?.project.custom&&Cp(),Sh()});async function w3(){const n=await jh();if(Gr()){Ba=!1;return}Ho=sy(Bt("#panel"),n.swatch,tn,Ft,(t,e)=>{Bt("#toast").hidden=!0,tn[t]=e,Bt("#floor").hidden||qn(!1),Ii()}),Ee=iy(Bt("#view"),n,g3,Ft,Tp),Ee.light(li),Ds(),Ee.update(tn),Bt("#loading").hidden=!0}function Sh(){Ft.custom&&!is&&wp(),!Ba&&(Ba=!0,w3().catch(n=>{Ba=!1,console.error(n),Bt("#loading").innerHTML="Не удалось открыть 3D-модель. Проверьте поддержку WebGL 2 и обновите страницу."}))}location.hash==="#game"?Rp():bp()?Lp():(location.hash==="#catalog"&&Ja(),Sh());
