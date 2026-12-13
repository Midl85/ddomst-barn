(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function cs(n,t,e,i,s,r,o=0,a=0,l={}){return{w:n,d:t,roof:e,h:i,rise:s,walls:r,x:o,z:a,...l}}function ae(n,t,e,i,s="shed",r=0,o={}){return{face:n,x:t,w:e,d:i,roof:s,step:r,...o}}function jt(n,t,e=[],i={}){const s=[n,...i.wings||[]],{w:r,d:o}=n;for(const C of e){const I=C.face%2===0,b=C.face<2?1:-1,S=C.at??(I?o:r)/2;C.cx=I?C.x*b:(S+C.d/2)*b,C.cz=I?(S+C.d/2)*b:-C.x*b,C.width=I?C.w:C.d,C.depth=I?C.d:C.w,C.roof==="span"&&(n.extend??=[0,0,0,0],n.extend[C.face]=Math.max(n.extend[C.face],C.d))}const a=s.map(C=>[C.x,C.z,C.w,C.d,C.h]);for(const C of e)a.push([C.cx,C.cz,C.width,C.depth,C.balcony||C.enclosed?5.5:2.9]);const l=C=>[Math.min(...a.map(I=>I[C]-I[C+2]/2)),Math.max(...a.map(I=>I[C]+I[C+2]/2))],[c,u]=l(0),[h,m]=l(1),d=(c+u)/2,g=(h+m)/2;for(const C of a)C[0]-=d,C[1]-=g;const _=u-c,p=m-h,f=Math.max(...s.map(C=>C.h+C.rise)),M=Math.max(1,(_+6.6)/16,(p+6.6)/14),y=Math.hypot(_,p),x=n.walls.findIndex(C=>C.split("/")[0].includes("d")),A={entry:x<0?0:x*Math.PI/2,angle:i.angle??.49,pitch:.16,target:f*.445,minHeight:f*1.52,extent:f*1.085+y*.12,width:y*1.18+1.4};return{blocks:s,finish:t,decks:e,...i,footprints:a,cx:d,cz:g,width:_,depth:p,scale:M,camera:A}}const ie=(n,t,e,i,s,...r)=>cs(n,t,"gable",e,i,s,...r),Nn=(n,t,e,i,s,...r)=>cs(n,t,"cross",e,i,s,...r),Rn=(n,t,e,i,s,...r)=>cs(n,t,"hip",e,i,s,...r),Kt=(n,t,e,i,s,r)=>ae(0,n,t,e,i,s,r),ei=(n,t,e,i,s,r)=>ae(2,n,t,e,i,s,r),ni=(n,t,e,i,s)=>ie(n,t,e,i,s,0,0,{tight:!0}),yr={bars:!0},br={balcony:!0},Ph={screen:!0},Sr={wide:!0};function yo(n,t,e,i,s){return jt(ie(n,t-2,3.04,n*.224,[i,t>6?"s46":"",n<6?"m26m74":"w24w76",""]),e,[Kt(0,n,2,"span",s,{bars:!0,truss:!0})],{angle:-.67})}function bo(n,t,e,i,s,r,o,a={}){const l=t-i;return jt(Nn(n,l,3.38,1.88,["d"+Math.round(100*(e+.72)/n)+"w83",o,a.back||"s53","w23w72"]),s,[Kt(e/2,n-e,i,"shed",-(n-e)/2+.78),...a.decks||[]],{angle:.41,wings:[ie(e,i+.22,3.43,1.69,[r,"","",""],(e-n)/2,l/2+i/2-.11,{tail:l*.44,vent:r!=="y50"})]})}function Fa(n,t,e,i,s=!1){const r=s?.73:-.65,o=n/2+r-2,a=n/2-r-2;return jt(Nn(n,t,5.15,2.38,[s?"w14d86w96":"r09d19r86","q59/t34t65","s33j56s75","w53/t52"]),i,[Kt(-n/2+o/2,o,1.85,"shed",s?!1:0),Kt(n/2-a/2,a,1.85,"shed",s?0:!1),ae(s?3:1,-.38,t+.94,e,"hip",!1)],{wings:[ie(4,1.92,5.36,1.91,["w28w72/t28t72","","",""],r,t/2+.92,{tail:t*.44})],angle:s?.31:-.29})}function So(n,t,e,i,s,r,o="gable"){const a=n-3;return jt(cs(t,a,o,3.49,o==="hip"?1.91:1.55,[s,r,"w24w73",i]),e,[Kt(0,t,3,o==="hip"?"hip":"span",0,{wide:!0,truss:o!=="hip"}),ae(3,a*(Number(i.match(/d(\d+)/)[1])/100-.5),3,1.53,"gable",0)],{angle:-.93})}const mi={sapfir:jt(ie(8,6.65,5.1,2.71,["d23/w19","r80","w24j55r78/t24r78","r58"]),"slate",[Kt(-2.78,2.44,1.54,"shed",.51),ae(1,0,6.5,3,"shed",-2.37)],{angle:.4,wings:[ie(4.35,1.48,5.37,1.94,["f27f73/t27t73","","",""],.615,4,{tail:3.26})]}),individual:jt(Nn(12,6,3.42,1.57,["q16d58q84","q29q71","p48","q29q71"]),"coffee",[Kt(0,4.5,2,"truss",1.14)],{angle:.48}),timba:jt(ie(9,7,5.42,2.23,["d12b81/b81","j48","w33r68/w33w68","r18r53/s51"]),"ash",[Kt(3.22,2.49,2,"span",.45,br),Kt(-3.52,1.9,2,"span",0,{screen:!0}),ae(1,-1.7,3.55,3,"shed",-1),ae(3,0,6.9,2.5,"shed",!1)],{wings:[ie(4.51,2.07,6.05,1.45,["f27f73/t27t73","","",""],-.24,4.47,{tail:3.1})],angle:.42,storeys:!0}),dachnik64:yo(4,6,"red","m26d72",.9),family6:jt(Nn(15.2,9.5,3.53,2.2,["w14w32w49b70q88","w18w37","w15d34w50r66w85",""]),"coffee",[Kt(4.4,6.2,3,"gable",-.32),ei(-2.7,4.3,1.5,"gable",.18)],{angle:.68}),bordomini:jt(Rn(7.5,7.5,6.25,2.05,["w24d45w78/s24w78","w77/w77","j64","q25/q25"]),"red",[Kt(-1.48,4.55,1.7,"shed",1.04)],{angle:.55}),barn798:jt(ni(7,9.8,5.03,2.61,["f27f73/t27t73","s22s40d66","f27f73/t27t73","j51"]),"barn",[ae(1,1.57,2.65,1.48,"shed",-.53)],{stripe:1.21,angle:.6}),bordo:jt(Rn(8.5,8,6.25,2,["w18d53w69/w18w68","s12s25s80/v12v25s80","w24d68/w24j54","w68/w26w68"]),"azure",[Kt(1.19,4.52,1.61,"shed",-.94),ei(1.88,4.54,1.7,"shed",-.38)],{angle:.68}),barn68:jt(ni(6,8,4.23,2.98,["f28v71/t28a71","s21d48s80","f72/a30t72","s50"]),"whitebarn",[ae(1,-.17,2.4,1.53,"shed",0)],{stripe:.84,angle:.76}),forester:jt(Nn(9.5,5.5,3.47,1.81,["d73w89","r41","f22r52f80","w66"]),"blue",[Kt(-3.75,2,3,"shed",0),Kt(3.25,3,3,"shed",-.81)],{angle:.45,wings:[ie(4.5,3.1,3.49,1.44,["r18q50r82","","",""],-.5,4.2,{tail:2.25,vent:!0})]}),barn611:jt(ni(6,9,3.46,1.18,["v28b50v72","s51","w23w77","r20d41r80"]),"barn",[Kt(0,6,2,"span",0,Ph),ae(3,-.81,2.28,1.5,"shed",0)],{angle:-.82}),lubimy4:jt(Rn(9.5,6.53,6.23,2.16,["r08q24r40d55w81/r08q24r40b55w81","w69/w69","j41w76","w22r76/w22r76"]),"sand",[Kt(2.26,4.97,1.47,"balcony",-1.6,br)],{angle:.53}),cozymini:jt(ie(7,8,4.98,2.64,["w26w74/w32w68","","j17s43/w69","r14d36"]),"blue",[ae(3,-1.1,2.4,1.6,"shed",.44)],{angle:-.61,vent:!0}),stupino:jt(ie(9,7,5.42,2.45,["r09r22r78r91/r09r22r78r91","s58","r29d50r71/m24m77","w23b58w81"]),"granite",[ae(3,.05,6.75,3.5,"hip",1.99),ei(0,3.7,1.25,"gable",0)],{angle:.41,wings:[ie(3.45,1.26,6.14,1.46,["w27w73/w27w73","","",""],0,4.11,{tail:3.4,vent:!0})]}),forester2:jt(Nn(11,7.9,3.52,1.85,["w19w83","w23s55w81","r23d43r77","w24w54r82"]),"latte",[Kt(-3.77,3.41,3.1,"shed",!1),Kt(3.77,3.41,3.1,"shed",!1),Kt(0,4,1.09,"open",0,{at:5.96,wide:!0}),ei(-.7,2.3,1.02,"gable",0)],{wings:[ie(4.09,2.12,3.61,1.48,["a15a38a62a85","","",""],0,4.93,{tail:3.5})],angle:.39}),elba:jt(ie(8,9,4.48,3.26,["f29f71/t29t71","w28","q27r63r80/t30t70","w17d51w81"]),"cream",[ae(3,1.5,5.9,1.63,"shed",.2)],{angle:-.61}),garage:jt(Rn(12.55,8,6.34,2.11,["r14d83/r14w74","w25w77/w25w77","w22r42j65","w31w68/r62"]),"latte",[ae(3,0,8,3.92,"hip",!1,yr),Kt(4.22,4.06,2,"hip",0)],{angle:.4,wings:[Rn(4.21,2.09,6.47,1.56,["w27w73/w27w73","","",""],.07,5),Rn(4.5,8,3.48,1.13,["g50","s23s56s82","",""],8.52,0)]}),barnfamily:jt(ni(8,12,3.72,1.6,["a17a39a61a83","r50","r43r58","w12d39r53v76v88"]),"blackbarn",[Kt(0,8,3,"span",.22,{screen:!0,wide:!0}),ae(3,-1.38,2.78,1.51,"shed",0,Ph)],{angle:-.83}),comfort:bo(8,7.5,4,1.56,"sage","r16q50r84","s24w76"),family5:jt(Rn(12,9,3.49,2.08,["w15w36f72","s62","w13r31r47d62w85","b50w77"]),"cream",[ae(3,0,9,3,"hip",1.13,{screen:!0,wide:!0}),ei(1.5,2.41,1.3,"shed",0)],{angle:-.84}),comfort3:bo(8.5,10,3.94,1.47,"tan","y50","s50",{decks:[ae(3,.75,5.48,2.9,"truss",1.48)]}),cozy2:jt(ie(8,7.36,5.36,2.73,["d55w84/b56w82","s55","t26t73/t26t73","w20j56"]),"sand",[Kt(1.8,4.36,1.64,"span",-1.26,br)],{wings:[ie(3.7,1.74,5.28,1.59,["w50/w50","","",""],-2.15,4.48,{tail:3.42})],angle:.45}),dachnik66:jt(ie(6,4.04,3.09,1.33,["d61m82","m25s72","","m57"]),"dust",[Kt(1.49,3,1.96,"span",-.68,yr)],{wings:[ie(3,2,3.11,1.16,["m50","","",""],-1.5,2.99,{tail:1.91})],angle:-.6}),ruza:Fa(10.88,7.15,3.12,"orange",!0),family3:So(15,8,"tan","w13d27w57v74v88","a19a41a59a81","w20s58s76"),lubimy:jt(Nn(8.4,4.55,4.86,2.58,["d55w83","w29m73/w34w67","j48","w19w72/w22"]),"yellow",[Kt(1.87,4.65,1.5,"shed",-1.54)],{angle:.52,wings:[ie(3.75,1.58,5.43,1.91,["w51/w51","","",""],-2.32,2.99,{tail:2.28,vent:!0})]}),comfort4:bo(11,10,5.4,2.84,"sand","y50","w29w73",{back:"s46d57r67",decks:[ei(.78,1.62,.93,"open",0)]}),house68:jt(ie(6,6.5,4.83,2.79,["d58m82","j42","w30w70/w30w70","s65"]),"ice",[Kt(1.5,3,1.5,"span",-.91,{enclosed:"w50"})],{angle:.53,wings:[ie(3,1.6,4.8,1.38,["w50/w50","","",""],-1.5,3.96,{tail:2.92})]}),svetly:jt(ie(7.5,8.48,3.65,1.86,["w32d54w84","s55w82","p50","w77"]),"half",[Kt(-1.01,5.48,2.52,"truss",1.28)],{angle:.67,half:!0,vent:!0}),ruzamini:Fa(10,6,2.9,"ivory"),lubimy3:jt(Nn(9.5,6,5.18,2.52,["d54w82/b55w82","w83/j51w82","w25w69/w25w69","w27w69/w24w69"]),"dust",[Kt(2.13,5.24,2,"balcony",-1.62,br),ae(1,-1,5.26,2.87,"truss",!1)],{angle:.43,wings:[ie(4.26,2.06,5.46,1.72,["r14q50r86/q50","","",""],-2.62,3.96,{tail:2.75,vent:!0})]}),familymini:So(12.5,7.5,"orange","w19d44r59","f21b50f79","s58w82"),family7:jt(Rn(13.8,9.06,3.56,2.77,["g14f41d64v88","r57","w19w53d84","s17s33s65"]),"red",[Kt(2.01,4.11,1.94,"gable",0,yr),ei(4.8,3.86,2.1,"shed",0)],{angle:-.45}),dachnik68:yo(6,8,"yellow","m16d38m79",-.76),barn609:jt(ni(6.09,8.13,3.4,.99,["b16a39a61a83","s51v78","","r22s52"]),"blackbarn",[Kt(0,6.09,1.9,"span",-1.91,{screen:!0})],{angle:.5}),favorit:jt(Rn(9,8.32,6.23,2.07,["d21w83/f22w83","w72/w72","w42","r21s57/w21s57"]),"ivory",[Kt(-2.98,3.12,1.38,"shed",0)],{angle:-.45,wings:[ie(3.32,1.51,6.35,1.44,["j49","","",""],.03,4.84,{tail:3.4,vent:!0,accent:!0})]}),comfort2:bo(9,7.5,4.45,1.78,"coffee","y50","w29w73"),sirius:jt(cs(10,3,"flat",3.24,.16,["w14d38w58w85","","s43",""]),"modular",[Kt(1.54,6.9,1.66,"open",-2.46,Sr)],{angle:-.24}),viking:jt(Nn(9.5,6.8,5.46,2.43,["w17d42/w17r43","r20s48","j58d72/w21w85","w24w69/w24w69"]),"ivory",[Kt(-2.2,5.09,1.35,"shed",1.36),ei(2,1.76,1.03,"shed",0)],{angle:.58,wings:[ie(4.4,1.32,5.58,1.87,["r15q50r85/q50","","",""],2.55,4,{tail:3.3})]}),barn795:jt(ni(7,8,4.87,2.8,["d62/b68","r28s51m79","f28f72/t28t72","j49"]),"barn",[Kt(1.72,3.5,1.5,"span",-.74,{...br,wide:!0})],{angle:.64,wings:[ie(3.5,1.52,4.96,1.49,["f50/t50","","",""],-1.75,4.73,{tight:!0})]}),ruza2:Fa(11.25,7.3,3.35,"ash"),lubimy2:jt(Nn(9,4.94,4.83,2.73,["d53w82","r78/w24w74","j48","w21/w21"]),"orange",[Kt(2.04,4.91,1.56,"shed",-1.48)],{angle:.49,wings:[ie(4.09,1.61,5.19,1.94,["r14q50r86/q50","","",""],-2.45,3.21,{tail:2.4,vent:!0})]}),family4:jt(Nn(15,8.1,3.57,1.71,["w13d28w54w83","w19w50w81","s46s59s70","w23"]),"coffee",[Kt(-3.12,3.1,1.63,"shed",-.67)],{angle:.75}),greymini:jt(ni(8.6,12,3.66,1.99,["p50","w25w63w88","","w13r33d60r83"]),"graphite",[Kt(0,8.6,3,"shed",0,Sr),ae(3,1.2,3,1.54,"shed",0)],{angle:-.92,vent:!0}),dachnik65:yo(5,6,"blue","m24d74",1.2),barn59:jt(ni(5,9,3.48,1.23,["p27p73","d47s82","m73","r48"]),"barn",[ae(1,-.29,1.59,.66,"open",0)],{angle:.73}),family1:So(13.5,7.5,"red","w17d53w78","f21b50f79","s44r55"),grey:jt(Rn(14.5,9.4,3.61,2.15,["r14d34f61f83","r22r57r78","r15r35r49w69w84","r24r44r54"]),"contrast",[Kt(-2.33,3.43,1.78,"truss",0,Sr)],{angle:-.54,stripe:2.81}),cozy:jt(ie(8,9.5,4.87,2.7,["w26w74/w26w74","r41p55r69","j21s48w71/w71","w35d59"]),"graphite",[ae(3,.52,5.44,1.66,"shed",.39),ae(1,.41,4.73,1.24,"shed",!1)],{angle:-.69,vent:!0}),dachnikm:jt(ie(6,6,3.63,3.94,["w31w69/t31t69","d61","s65/m51","s48"]),"cedar",[ae(1,.66,1.94,1.33,"shed",-.28)],{angle:.64}),family2:So(15,8,"graphite","w14d36r46w81","w32d61","w37s64","hip"),house66:jt(ie(6,4.5,4.7,2.58,["d58m81","m63","/w32w68","m23s68"]),"graphite",[Kt(1.5,3,1.5,"span",-.94,{bars:!0,enclosed:"w50"})],{angle:.54,wings:[ie(3,1.55,4.61,1.34,["m50/w50","","",""],-1.5,2.94,{tail:2.1})]}),sirius73:jt(cs(7.3,3.2,"flat",3.33,.17,["b13r36w67","","s48",""]),"modern",[Kt(0,7.3,2.6,"span",0,Sr)],{angle:-.36}),barn69:jt(ni(6,6,3.55,1.03,["b75","r51","r31r71","s52"]),"barn",[Kt(1.5,3,3,"span",0,Sr)],{angle:.58,wings:[ie(3,3.05,3.5,1.07,["w50","","",""],-1.5,4.46,{tight:!0})]}),dachnik67:yo(6,7,"teal","m15d38m78",-.75),bordo2:jt(Rn(10,9.5,6.36,2.17,["w19d50w81/w26w72","w18w77/w18r48w77","w17j46w77","s54/s54"]),"brick",[Kt(.1,3.54,1.73,"hip",0,yr),ei(2.38,4.96,2.16,"hip",-.44,yr)],{angle:.45})},Ud=["Лес","Горы","Озеро","Студия"],qn=[{name:"Ель",r:.94,height:4.15,spot:[-7,-3.5]},{name:"Яблоня",r:1.26,height:3.72,spot:[6.5,4.5]},{name:"Клумба",r:.82,height:.77,spot:[-4.5,5.5]},{name:"Скамья",r:1.04,height:1.11,spot:[-2.5,6.5]},{name:"Фонарь",r:.34,height:2.55,spot:[-1,6]},{name:"Качели",r:1.42,height:2.36,spot:[-7,4.5]}],ma=n=>n==="timbaxl"?1.4:mi[n]?.scale||1,ff=20,Zr=()=>({bg:0,winter:!1,items:[]}),Oc=n=>!n||!n.winter&&!n.bg&&!n.items.length;function wa(n,t,e,i=-1){const{x:s,z:r,type:o}=e,a=ma(n),l=qn[o].r/a;if(Math.abs(s)>8||Math.abs(r)>7||Math.abs(s)+l>8.9||Math.abs(r)+l>7.9)return!1;if(mi[n]){const c=qn[o].r+.84,u=s*a,h=r*a;if(mi[n].footprints.some(([m,d,g,_])=>Math.abs(u-m)<g/2+c&&Math.abs(h-d)<_/2+c))return!1;for(const m of mi[n].decks){if(m.step===!1)continue;const{cx:d,cz:g}=mi[n],_=m.face<2?1:-1,p=m.face%2===0,f=u+d-m.cx,M=h+g-m.cz,y=(p?f:-M)*_,x=(p?M:f)*_;if(Math.abs(y-m.step)<c+(m.wide?m.w*.36:.63)&&Math.abs(x-m.d/2-.8)<c+.62)return!1}}else if(n==="timbaxl"){const c=s*a,u=r*a,h=qn[o].r;if(Math.abs(c)<5.25+h&&Math.abs(u)<5.85+h||c<0&&c>-8.72-h&&u>-5.77-h&&u<3.68+h||c>0&&c<8.72+h&&u>-.22-h&&u<5.92+h||u>5&&u<7.36+h&&(Math.abs(c+3.475)<1.02+h||Math.abs(c-3.2)<1.28+h))return!1}else if(Math.abs(s)<5.22+l&&Math.abs(r)<3.86+l||r>3&&r<5.24+l&&Math.abs(s)<1.55+l||n==="svoi"&&r>3&&Math.abs(s-.42)<.7+l)return!1;return!t.some((c,u)=>u!==i&&Math.hypot(s-c.x,r-c.z)<(qn[c.type].r+.09)/a+l)}function Fc(n,t,e,i=qn[e].spot){if(t.length>=ff)return null;let s=null,r=1/0;for(let o=7;o>=-7;o-=.5)for(let a=-8;a<=8;a+=.5){const l=(a-i[0])**2+(o-i[1])**2;if(l>=r)continue;const c={type:e,x:a,z:o,turn:0};wa(n,t,c)&&(s=c,r=l)}return s}function Nd(n,t){const e=[[[0,-7,-4],[0,-7,-1],[1,6,5],[3,-3,6.5,4],[4,-1.5,6],[2,-5.5,5.5],[4,2,6],[5,7,1.5,6]],[[0,7,-4],[1,-7,-3],[3,4,6,5],[2,6,6],[4,2.5,6],[4,-2,6],[0,-7,4],[2,-6,6],[5,-3.5,6,4]],[[1,-7,2],[0,6,4.5],[0,7,1],[2,3,6],[3,-6,6,3],[4,-4.5,6],[5,-7,-3,2],[4,1.8,5.5]]],i=[];for(const[s,r,o,a=0]of e[t%e.length]){const l=Fc(n,i,s,[r,o]);l&&i.push({...l,turn:a})}return i}function Ll(n){if(Oc(n))return"";const t=e=>e.toString(36);return"~p"+n.bg+Number(n.winter)+n.items.map(e=>""+e.type+t(2*e.x+16)+t(2*e.z+14)+e.turn).join("")}function Od(n,t){if(!/^[0-3][01]([0-5][0-9a-w][0-9a-s][0-7]){0,20}$/.test(t))return null;const e=[];for(let i=2;i<t.length;i+=4){const s={type:+t[i],x:(parseInt(t[i+1],36)-16)/2,z:(parseInt(t[i+2],36)-14)/2,turn:+t[i+3]};if(!wa(n,e,s))return null;e.push(s)}return{bg:+t[0],winter:t[1]==="1",items:e}}const Fd=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const zd=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];const Bd=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const kd=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];const Hd=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const Vd=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const Gd=[["path",{d:"M20 6 9 17l-5-5"}]];const Wd=[["path",{d:"m6 9 6 6 6-6"}]];const Xd=[["path",{d:"m15 18-6-6 6-6"}]];const qd=[["path",{d:"m9 18 6-6-6-6"}]];const Yd=[["path",{d:"m18 15-6-6-6 6"}]];const jd=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const $d=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 3v18"}]];const Kd=[["path",{d:"M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"m7 15 3 3"}],["path",{d:"m7 21 3-3H5a2 2 0 0 1-2-2v-2"}],["rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"}],["rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}]];const Zd=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];const Jd=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const Qd=[["path",{d:"M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z"}],["path",{d:"M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8"}],["path",{d:"M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3"}],["path",{d:"M18 6h4"}],["path",{d:"m5 10-2 8"}],["path",{d:"m7 18 2-8"}]];const tp=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];const ep=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 18v-6"}],["path",{d:"m9 15 3 3 3-3"}]];const np=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const ip=[["path",{d:"M12 7v14"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1"}]];const sp=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{d:"m18 15 4-4"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]];const rp=[["path",{d:"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"}],["path",{d:"M14 6a6 6 0 0 1 6 6v3"}],["path",{d:"M4 15v-3a6 6 0 0 1 6-6"}],["rect",{x:"2",y:"15",width:"20",height:"4",rx:"1"}]];const op=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];const ap=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"}],["path",{d:"m14 19 3 3v-5.5"}],["path",{d:"m17 22 3-3"}],["circle",{cx:"9",cy:"9",r:"2"}]];const lp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const cp=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const hp=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]];const up=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];const fp=[["path",{d:"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"}],["path",{d:"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"}]];const dp=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];const pp=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const mp=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];const gp=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const _p=[["path",{d:"M5 12h14"}]];const vp=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const xp=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const Mp=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];const yp=[["rect",{width:"16",height:"6",x:"2",y:"2",rx:"2"}],["path",{d:"M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"}],["rect",{width:"4",height:"6",x:"8",y:"16",rx:"1"}]];const bp=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const Sp=[["path",{d:"M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"}],["path",{d:"m8 6 2-2"}],["path",{d:"m18 16 2-2"}],["path",{d:"m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const wp=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const Ep=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]];const Tp=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];const Ap=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]];const Cp=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Rp=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const Pp=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 12h18"}]];const Lp=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]];const Dp=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const Ip=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];const Up=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];const Np=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const Op=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const Fp=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];const zp=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const Bp=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"M13 5v2"}],["path",{d:"M13 17v2"}],["path",{d:"M13 11v2"}]];const kp=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];const Hp=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];const Vp=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const Gp=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Wp={House:op,Hammer:sp,Drill:Qd,PaintRoller:yp,HardHat:rp,Gift:ip,Ticket:Bp,ArrowRight:Fd,ArrowUp:Bd,Menu:mp,Combine:Kd,Columns2:$d,Rows2:Pp,Redo2:Tp,PencilRuler:Sp,Search:Ip,Trees:Hp,Leaf:fp,Snowflake:Op,Sparkles:Fp,ChevronLeft:Xd,ChevronRight:qd,RotateCw:Rp,Trash2:kp,LayoutGrid:up,Moon:vp,Camera:Vd,RotateCcw:Cp,Share2:Up,Download:Jd,Box:Hd,Scan:Dp,Maximize:pp,Minimize:gp,Focus:np,Plus:wp,Minus:_p,Check:Gd,ChevronDown:Wd,ChevronUp:Yd,BedDouble:kd,Layers:cp,X:Gp,Link2:dp,Copy:Zd,ExternalLink:tp,Mouse:xp,MoveHorizontal:Mp,Printer:Ep,Ruler:Lp,Rotate3D:Ap,Pause:bp,Sun:zp,ArrowUpRight:zd,CircleHelp:jd,LayoutDashboard:hp,FileDown:ep,Info:lp,SlidersHorizontal:Np,ImageDown:ap,Undo2:Vp},Lh={facade:"M2 10.1 12 2l10 8.1 M4.3 8.5v12.7h15.4V8.5 M9.5 21.2v-8h5v8 M7.6 8.6h8.8",roof:"M1.8 13.4 8.3 4.7H16l6 8.7h-7.5L8.3 4.7 M4.2 12.2v7h15.6v-5.8 M12.8 11.6v7.6 M7.4 15h2.1 M12.5 4.8 18.5 13",windows:"M3.3 3.2h17.4v16.9H3.3z M12 3.2v16.6 M1.8 20.6h20.4 M9.2 10.5v2.6 M14.8 10.5v2.6",soffits:"M2 6.7h15.1l5 4.9H6.7L2 6.7Z M6.7 11.6V16H22v-4.4 M2 6.7V11l4.7 5 M6 6.7l4.8 4.9 M10.1 6.7l4.8 4.9 M14.2 6.7l4.7 4.9 M2 19.2h20",base:"M2 9h20v11H2z M2 14.5h20 M8.7 9v5.5 M15.3 9v5.5 M5 14.5V20 M12 14.5V20 M19 14.5V20 M5.3 9V4.2h13.4V9",porch:"M3 19.8H21V4.9h-5.8v4.9H9.4v5H3z M15.2 9.8H21 M9.4 14.8H21",plan:"M3 3h18v18H3z M3 12h6.5 M13 12h8 M13 12v4 M13 19v2 M9 3v5 M9 11v1",area:"M14 3h7v7 M21 3l-7.4 7.4 M3 14v7h7 M3 21l7.4-7.4 M3 8V3h5 M16 21h5v-5"};function kt(n,t=20){const e=Lh[n]?'<path d="'+Lh[n]+'"/>':Wp[n].map(([i,s])=>"<"+i+" "+Object.entries(s).map(([r,o])=>r+'="'+o+'"').join(" ")+"/>").join("");return'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+e+"</svg>"}function Xp(n,t,e){const i=(o,a,l,c)=>'<button data-yard="'+o+'" data-value="'+a+'" aria-pressed="'+c+'"><img src="'+t("yard/"+o+"-"+a+".webp")+'" alt=""><span>'+l+"</span></button>",s=(o,a,l,c=!1)=>'<button data-yard="'+o+'" aria-label="'+l+'" title="'+l+'"'+(c?" disabled":"")+">"+kt(a,18)+"</button>";function r(o,a,l,c){const u=o.items[l],h=o.items.length,m=(_,p,f,M)=>'<button data-yard="'+_+'" aria-pressed="'+M+'">'+kt(p,17)+f+"</button>",d=n.querySelector(".yard-scroll")?.scrollTop||0,g=n.contains(document.activeElement)?document.activeElement.dataset:null;if(n.innerHTML='<div class="yard-scroll"><h2>Окружение</h2><div class="places">'+Ud.map((_,p)=>i("place",p,_,o.bg===p)).join("")+'</div><div class="weather"><div class="zones">'+m("summer","Leaf","Лето",!o.winter)+m("winter","Snowflake","Зима",o.winter)+'</div><div class="zones">'+m("day","Sun","День",!a)+m("night","Moon","Ночь",a)+'</div></div><div class="yard-heading"><h2>На участке</h2><span>'+h+" / "+ff+'</span></div><div class="prop-list">'+qn.map(({name:_},p)=>i("item",p,_,u?.type===p)).join("")+'</div><p class="yard-help">Нажмите на предмет, чтобы добавить. Перетащите его или нажмите на свободное место на участке.</p><div class="yard-bottom"><button class="shuffle" data-yard="arrange">'+kt("Sparkles",18)+"Готовая расстановка</button>"+s("back","Undo2","Отменить действие",!c)+s("clear","Trash2","Убрать все предметы",!h)+"</div></div>"+(u?'<div class="item-tools"><div class="step-item">'+s("previous","ChevronLeft","Предыдущий предмет")+'<strong aria-live="polite">'+qn[u.type].name+"</strong>"+s("next","ChevronRight","Следующий предмет")+"</div>"+s("rotate","RotateCw","Повернуть на 45°")+s("copy","Copy","Дублировать")+s("remove","Trash2","Удалить")+"</div>":""),n.querySelector(".yard-scroll").scrollTop=d<30?0:d,g?.yard){const _='[data-yard="'+g.yard+'"]'+(g.value?'[data-value="'+g.value+'"]':"");n.querySelector(_)?.focus({preventScroll:!0})}}return n.addEventListener("click",o=>{const a=o.target.closest("[data-yard]");a&&e(a.dataset.yard,Number(a.dataset.value))}),{render:r}}const zc="180",Js={ROTATE:0,DOLLY:1,PAN:2},js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qp=0,Dh=1,Yp=2,df=1,Ea=2,hi=3,Bi=0,cn=1,mn=2,Ni=0,Qs=1,Jr=2,Ih=3,Uh=4,jp=5,ss=100,$p=101,Kp=102,Zp=103,Jp=104,Qp=200,t0=201,e0=202,n0=203,Dl=204,Il=205,i0=206,s0=207,r0=208,o0=209,a0=210,l0=211,c0=212,h0=213,u0=214,Ul=0,Nl=1,Ol=2,sr=3,Fl=4,zl=5,Bl=6,kl=7,Bc=0,f0=1,d0=2,Oi=0,p0=1,m0=2,g0=3,_0=4,v0=5,x0=6,M0=7,pf=300,rr=301,or=302,Hl=303,Vl=304,Ta=306,ar=1e3,os=1001,Gl=1002,Bn=1003,y0=1004,wo=1005,Yn=1006,za=1007,as=1008,Kn=1009,mf=1010,gf=1011,Qr=1012,kc=1013,hs=1014,gi=1015,vo=1016,Hc=1017,Vc=1018,to=1020,_f=35902,vf=35899,xf=1021,Mf=1022,zn=1023,eo=1026,no=1027,yf=1028,Gc=1029,bf=1030,Wc=1031,Xc=1033,la=33776,ca=33777,ha=33778,ua=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,jl=36196,$l=37492,Kl=37496,Zl=37808,Jl=37809,Ql=37810,tc=37811,ec=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,lc=37819,cc=37820,hc=37821,uc=36492,fc=36494,dc=36495,pc=36283,mc=36284,gc=36285,_c=36286,b0=3200,S0=3201,qc=0,w0=1,Di="",en="srgb",lr="srgb-linear",ga="linear",he="srgb",bs=7680,Nh=519,E0=512,T0=513,A0=514,Sf=515,C0=516,R0=517,P0=518,L0=519,vc=35044,Oh="300 es",jn=2e3,_a=2001;class vs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fh=1234567;const Xr=Math.PI/180,io=180/Math.PI;function $n(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function Yc(n,t){return(n%t+t)%t}function D0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function I0(n,t,e){return n!==t?(e-n)/(t-n):0}function qr(n,t,e){return(1-e)*n+e*t}function U0(n,t,e,i){return qr(n,t,1-Math.exp(-e*i))}function N0(n,t=1){return t-Math.abs(Yc(n,t*2)-t)}function O0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function F0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function z0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function B0(n,t){return n+Math.random()*(t-n)}function k0(n){return n*(.5-Math.random())}function H0(n){n!==void 0&&(Fh=n);let t=Fh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function V0(n){return n*Xr}function G0(n){return n*io}function W0(n){return(n&n-1)===0&&n!==0}function X0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function q0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Y0(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),m=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*h,l*m,a*c);break;case"YZY":n.set(l*m,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*m,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function On(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const va={DEG2RAD:Xr,RAD2DEG:io,generateUUID:$n,clamp:te,euclideanModulo:Yc,mapLinear:D0,inverseLerp:I0,lerp:qr,damp:U0,pingpong:N0,smoothstep:O0,smootherstep:F0,randInt:z0,randFloat:B0,randFloatSpread:k0,seededRandom:H0,degToRad:V0,radToDeg:G0,isPowerOfTwo:W0,ceilPowerOfTwo:X0,floorPowerOfTwo:q0,setQuaternionFromProperEuler:Y0,normalize:le,denormalize:On};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class us{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const m=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=m,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==m||c!==d||u!==g){let p=1-a;const f=l*m+c*d+u*g+h*_,M=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const T=Math.sqrt(y),A=Math.atan2(T,f*M);p=Math.sin(p*A)/T,a=Math.sin(a*A)/T}const x=a*M;if(l=l*p+m*x,c=c*p+d*x,u=u*p+g*x,h=h*p+_*x,p===1-a){const T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],m=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*d-c*m,t[e+1]=l*g+u*m+c*h-a*d,t[e+2]=c*g+u*d+a*m-l*h,t[e+3]=u*g-a*h-l*m-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),m=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=m*u*h+c*d*g,this._y=c*d*h-m*u*g,this._z=c*u*g+m*d*h,this._w=c*u*h-m*d*g;break;case"YXZ":this._x=m*u*h+c*d*g,this._y=c*d*h-m*u*g,this._z=c*u*g-m*d*h,this._w=c*u*h+m*d*g;break;case"ZXY":this._x=m*u*h-c*d*g,this._y=c*d*h+m*u*g,this._z=c*u*g+m*d*h,this._w=c*u*h-m*d*g;break;case"ZYX":this._x=m*u*h-c*d*g,this._y=c*d*h+m*u*g,this._z=c*u*g-m*d*h,this._w=c*u*h+m*d*g;break;case"YZX":this._x=m*u*h+c*d*g,this._y=c*d*h+m*u*g,this._z=c*u*g-m*d*h,this._w=c*u*h-m*d*g;break;case"XZY":this._x=m*u*h-c*d*g,this._y=c*d*h-m*u*g,this._z=c*u*g+m*d*h,this._w=c*u*h+m*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],m=i+a+h;if(m>0){const d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,m=Math.sin(e*u)/c;return this._w=o*h+this._w*m,this._x=i*h+this._x*m,this._y=s*h+this._y*m,this._z=r*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,i=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ba.copy(this).projectOnVector(t),this.sub(Ba)}reflect(t){return this.sub(Ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ba=new q,zh=new us;class Zt{constructor(t,e,i,s,r,o,a,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],m=i[2],d=i[5],g=i[8],_=s[0],p=s[3],f=s[6],M=s[1],y=s[4],x=s[7],T=s[2],A=s[5],C=s[8];return r[0]=o*_+a*M+l*T,r[3]=o*p+a*y+l*A,r[6]=o*f+a*x+l*C,r[1]=c*_+u*M+h*T,r[4]=c*p+u*y+h*A,r[7]=c*f+u*x+h*C,r[2]=m*_+d*M+g*T,r[5]=m*p+d*y+g*A,r[8]=m*f+d*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,m=a*l-u*r,d=c*r-o*l,g=e*h+i*m+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*c-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=m*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ka.makeScale(t,e)),this}rotate(t){return this.premultiply(ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ka=new Zt;function wf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function so(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function j0(){const n=so("canvas");return n.style.display="block",n}const Bh={};function ro(n){n in Bh||(Bh[n]=!0,console.warn(n))}function $0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const kh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function K0(){const n={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[lr]:{primaries:t,whitePoint:i,transfer:ga,toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:i,transfer:he,toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}const se=K0();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ss;class Z0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ss===void 0&&(Ss=so("canvas")),Ss.width=t.width,Ss.height=t.height;const s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ss}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=so("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vi(e[i]/255)*255):e[i]=vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let J0=0;class jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=$n(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ha(s[o].image)):r.push(Ha(s[o]))}else r=Ha(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ha(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Z0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Q0=0;const Va=new q;class je extends vs{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,i=os,s=os,r=Yn,o=as,a=zn,l=Kn,c=je.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=$n(),this.name="",this.source=new jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Va).x}get height(){return this.source.getSize(Va).y}get depth(){return this.source.getSize(Va).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ar:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case Gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ar:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case Gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=pf;je.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,i=0,s=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],m=l[1],d=l[5],g=l[9],_=l[2],p=l[6],f=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(d+1)/2,T=(f+1)/2,A=(u+m)/4,C=(h+_)/4,I=(g+p)/4;return y>x&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=C/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=I/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=C/r,s=I/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(m-u)*(m-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-_)/M,this.z=(m-u)/M,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class tm extends vs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new je(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new jc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fs extends tm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ef extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class em extends je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gr{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Eo.copy(i.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),To.subVectors(this.max,wr),ws.subVectors(t.a,wr),Es.subVectors(t.b,wr),Ts.subVectors(t.c,wr),Si.subVectors(Es,ws),wi.subVectors(Ts,Es),Ki.subVectors(ws,Ts);let e=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Ki.z,Ki.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Ki.z,0,-Ki.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Ki.y,Ki.x,0];return!Ga(e,ws,Es,Ts,To)||(e=[1,0,0,0,1,0,0,0,1],!Ga(e,ws,Es,Ts,To))?!1:(Ao.crossVectors(Si,wi),e=[Ao.x,Ao.y,Ao.z],Ga(e,ws,Es,Ts,To))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ii=[new q,new q,new q,new q,new q,new q,new q,new q],Pn=new q,Eo=new gr,ws=new q,Es=new q,Ts=new q,Si=new q,wi=new q,Ki=new q,wr=new q,To=new q,Ao=new q,Zi=new q;function Ga(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zi.fromArray(n,r);const a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),u=i.dot(Zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const nm=new gr,Er=new q,Wa=new q;class Aa{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):nm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);const e=Er.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Er,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(Wa)),this.expandByPoint(Er.copy(t.center).sub(Wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const si=new q,Xa=new q,Co=new q,Ei=new q,qa=new q,Ro=new q,Ya=new q;class Ca{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Xa.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(Xa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Co),a=Ei.dot(this.direction),l=-Ei.dot(Co),c=Ei.lengthSq(),u=Math.abs(1-o*o);let h,m,d,g;if(u>0)if(h=o*l-a,m=o*a-l,g=r*u,h>=0)if(m>=-g)if(m<=g){const _=1/u;h*=_,m*=_,d=h*(h+o*m+2*a)+m*(o*h+m+2*l)+c}else m=r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*l)+c;else m=-r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*l)+c;else m<=-g?(h=Math.max(0,-(-o*r+a)),m=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+m*(m+2*l)+c):m<=g?(h=0,m=Math.min(Math.max(-r,-l),r),d=m*(m+2*l)+c):(h=Math.max(0,-(o*r+a)),m=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+m*(m+2*l)+c);else m=o>0?-r:r,h=Math.max(0,-(o*m+a)),d=-h*h+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Xa).addScaledVector(Co,m),d}intersectSphere(t,e){si.subVectors(t.center,this.origin);const i=si.dot(this.direction),s=si.dot(si)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(i=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(i=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),u>=0?(r=(t.min.y-m.y)*u,o=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,o=(t.min.y-m.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-m.z)*h,l=(t.max.z-m.z)*h):(a=(t.max.z-m.z)*h,l=(t.min.z-m.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,i,s,r){qa.subVectors(e,t),Ro.subVectors(i,t),Ya.crossVectors(qa,Ro);let o=this.direction.dot(Ya),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,t);const l=a*this.direction.dot(Ro.crossVectors(Ei,Ro));if(l<0)return null;const c=a*this.direction.dot(qa.cross(Ei));if(c<0||l+c>o)return null;const u=-a*Ei.dot(Ya);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,i,s,r,o,a,l,c,u,h,m,d,g,_,p){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,m,d,g,_,p)}set(t,e,i,s,r,o,a,l,c,u,h,m,d,g,_,p){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=m,f[3]=d,f[7]=g,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const m=o*u,d=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=m-_*c,e[9]=-a*l,e[2]=_-m*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){const m=l*u,d=l*h,g=c*u,_=c*h;e[0]=m+_*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=_+m*a,e[10]=o*l}else if(t.order==="ZXY"){const m=l*u,d=l*h,g=c*u,_=c*h;e[0]=m-_*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=_-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const m=o*u,d=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=g*c-d,e[8]=m*c+_,e[1]=l*h,e[5]=_*c+m,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const m=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-m*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+g,e[10]=m-_*h}else if(t.order==="XZY"){const m=o*l,d=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=m*h+_,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=_*h+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,sm)}lookAt(t,e,i){const s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ti.crossVectors(i,fn),Ti.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ti.crossVectors(i,fn)),Ti.normalize(),Po.crossVectors(fn,Ti),s[0]=Ti.x,s[4]=Po.x,s[8]=fn.x,s[1]=Ti.y,s[5]=Po.y,s[9]=fn.y,s[2]=Ti.z,s[6]=Po.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],m=i[9],d=i[13],g=i[2],_=i[6],p=i[10],f=i[14],M=i[3],y=i[7],x=i[11],T=i[15],A=s[0],C=s[4],I=s[8],b=s[12],S=s[1],O=s[5],B=s[9],Z=s[13],it=s[2],W=s[6],V=s[10],tt=s[14],nt=s[3],pt=s[7],mt=s[11],_t=s[15];return r[0]=o*A+a*S+l*it+c*nt,r[4]=o*C+a*O+l*W+c*pt,r[8]=o*I+a*B+l*V+c*mt,r[12]=o*b+a*Z+l*tt+c*_t,r[1]=u*A+h*S+m*it+d*nt,r[5]=u*C+h*O+m*W+d*pt,r[9]=u*I+h*B+m*V+d*mt,r[13]=u*b+h*Z+m*tt+d*_t,r[2]=g*A+_*S+p*it+f*nt,r[6]=g*C+_*O+p*W+f*pt,r[10]=g*I+_*B+p*V+f*mt,r[14]=g*b+_*Z+p*tt+f*_t,r[3]=M*A+y*S+x*it+T*nt,r[7]=M*C+y*O+x*W+T*pt,r[11]=M*I+y*B+x*V+T*mt,r[15]=M*b+y*Z+x*tt+T*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],m=t[10],d=t[14],g=t[3],_=t[7],p=t[11],f=t[15];return g*(+r*l*h-s*c*h-r*a*m+i*c*m+s*a*d-i*l*d)+_*(+e*l*d-e*c*m+r*o*m-s*o*d+s*c*u-r*l*u)+p*(+e*c*h-e*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+f*(-s*a*u-e*l*h+e*a*m+s*o*h-i*o*m+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],m=t[10],d=t[11],g=t[12],_=t[13],p=t[14],f=t[15],M=h*p*c-_*m*c+_*l*d-a*p*d-h*l*f+a*m*f,y=g*m*c-u*p*c-g*l*d+o*p*d+u*l*f-o*m*f,x=u*_*c-g*h*c+g*a*d-o*_*d-u*a*f+o*h*f,T=g*h*l-u*_*l-g*a*m+o*_*m+u*a*p-o*h*p,A=e*M+i*y+s*x+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=M*C,t[1]=(_*m*r-h*p*r-_*s*d+i*p*d+h*s*f-i*m*f)*C,t[2]=(a*p*r-_*l*r+_*s*c-i*p*c-a*s*f+i*l*f)*C,t[3]=(h*l*r-a*m*r-h*s*c+i*m*c+a*s*d-i*l*d)*C,t[4]=y*C,t[5]=(u*p*r-g*m*r+g*s*d-e*p*d-u*s*f+e*m*f)*C,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*f-e*l*f)*C,t[7]=(o*m*r-u*l*r+u*s*c-e*m*c-o*s*d+e*l*d)*C,t[8]=x*C,t[9]=(g*h*r-u*_*r-g*i*d+e*_*d+u*i*f-e*h*f)*C,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*f+e*a*f)*C,t[11]=(u*a*r-o*h*r-u*i*c+e*h*c+o*i*d-e*a*d)*C,t[12]=T*C,t[13]=(u*_*s-g*h*s+g*i*m-e*_*m-u*i*p+e*h*p)*C,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*p-e*a*p)*C,t[15]=(o*h*s-u*a*s+u*i*l-e*h*l-o*i*m+e*a*m)*C,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,m=r*c,d=r*u,g=r*h,_=o*u,p=o*h,f=a*h,M=l*c,y=l*u,x=l*h,T=i.x,A=i.y,C=i.z;return s[0]=(1-(_+f))*T,s[1]=(d+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(m+f))*A,s[6]=(p+M)*A,s[7]=0,s[8]=(g+y)*C,s[9]=(p-M)*C,s[10]=(1-(m+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=As.set(s[0],s[1],s[2]).length();const o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);const c=1/r,u=1/o,h=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,e.setFromRotationMatrix(Ln),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=jn,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(i-s),m=(e+t)/(e-t),d=(i+s)/(i-s);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===jn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===_a)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=jn,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-s),m=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===jn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===_a)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const As=new q,Ln=new me,im=new q(0,0,0),sm=new q(1,1,1),Ti=new q,Po=new q,fn=new q,Vh=new me,Gh=new us;class kn{constructor(t=0,e=0,i=0,s=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class $c{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rm=0;const Wh=new q,Cs=new us,ri=new me,Lo=new q,Tr=new q,om=new q,am=new us,Xh=new q(1,0,0),qh=new q(0,1,0),Yh=new q(0,0,1),jh={type:"added"},lm={type:"removed"},Rs={type:"childadded",child:null},ja={type:"childremoved",child:null};class Oe extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new q,e=new kn,i=new us,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Zt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Lo.copy(t):Lo.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Tr,Lo,this.up):ri.lookAt(Lo,Tr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(ri),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lm),ja.child=t,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),m=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Oe.DEFAULT_UP=new q(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new q,oi=new q,$a=new q,ai=new q,Ps=new q,Ls=new q,$h=new q,Ka=new q,Za=new q,Ja=new q,Qa=new fe,tl=new fe,el=new fe;class Tn{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Dn.subVectors(t,e),s.cross(Dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Dn.subVectors(s,e),oi.subVectors(i,e),$a.subVectors(t,e);const o=Dn.dot(Dn),a=Dn.dot(oi),l=Dn.dot($a),c=oi.dot(oi),u=oi.dot($a),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const m=1/h,d=(c*l-a*u)*m,g=(o*u-a*l)*m;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Qa.setScalar(0),tl.setScalar(0),el.setScalar(0),Qa.fromBufferAttribute(t,e),tl.fromBufferAttribute(t,i),el.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qa,r.x),o.addScaledVector(tl,r.y),o.addScaledVector(el,r.z),o}static isFrontFacing(t,e,i,s){return Dn.subVectors(i,e),oi.subVectors(t,e),Dn.cross(oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Dn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Ps.subVectors(s,i),Ls.subVectors(r,i),Ka.subVectors(t,i);const l=Ps.dot(Ka),c=Ls.dot(Ka);if(l<=0&&c<=0)return e.copy(i);Za.subVectors(t,s);const u=Ps.dot(Za),h=Ls.dot(Za);if(u>=0&&h<=u)return e.copy(s);const m=l*h-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Ps,o);Ja.subVectors(t,r);const d=Ps.dot(Ja),g=Ls.dot(Ja);if(g>=0&&d<=g)return e.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ls,a);const p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return $h.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector($h,a);const f=1/(p+_+m);return o=_*f,a=m*f,e.copy(i).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Do={h:0,s:0,l:0};function nl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=Yc(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=nl(o,r,t+1/3),this.g=nl(o,r,t),this.b=nl(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const i=Tf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return se.workingToColorSpace(Xe.copy(this),t),Math.round(te(Xe.r*255,0,255))*65536+Math.round(te(Xe.g*255,0,255))*256+Math.round(te(Xe.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Xe.copy(this),e);const i=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=en){se.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,i=Xe.g,s=Xe.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Do);const i=qr(Ai.h,Do.h,e),s=qr(Ai.s,Do.s,e),r=qr(Ai.l,Do.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new Jt;Jt.NAMES=Tf;let cm=0;class Wi extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Qs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Il,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(i.blending=this.blending),this.side!==Bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dl&&(i.blendSrc=this.blendSrc),this.blendDst!==Il&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class gn extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new q,Io=new bt;let hm=0;class An{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vc,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vc&&(t.usage=this.usage),t}}class Af extends An{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Cf extends An{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class re extends An{constructor(t,e,i){super(new Float32Array(t),e,i)}}let um=0;const xn=new me,il=new Oe,Ds=new q,dn=new gr,Ar=new gr,Be=new q;class Le extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wf(t)?Cf:Af)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return il.lookAt(t),il.updateMatrix(),this.applyMatrix4(il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Aa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(dn.min,Ar.min),dn.expandByPoint(Be),Be.addVectors(dn.max,Ar.max),dn.expandByPoint(Be)):(dn.expandByPoint(Ar.min),dn.expandByPoint(Ar.max))}dn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Be.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(t,c),Be.add(Ds)),s=Math.max(s,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new q,l[I]=new q;const c=new q,u=new q,h=new q,m=new bt,d=new bt,g=new bt,_=new q,p=new q;function f(I,b,S){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),m.fromBufferAttribute(r,I),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(m),g.sub(m);const O=1/(d.x*g.y-g.x*d.y);isFinite(O)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(O),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(O),a[I].add(_),a[b].add(_),a[S].add(_),l[I].add(p),l[b].add(p),l[S].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,b=M.length;I<b;++I){const S=M[I],O=S.start,B=S.count;for(let Z=O,it=O+B;Z<it;Z+=3)f(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}const y=new q,x=new q,T=new q,A=new q;function C(I){T.fromBufferAttribute(s,I),A.copy(T);const b=a[I];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),x.crossVectors(A,b);const O=x.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,O)}for(let I=0,b=M.length;I<b;++I){const S=M[I],O=S.start,B=S.count;for(let Z=O,it=O+B;Z<it;Z+=3)C(t.getX(Z+0)),C(t.getX(Z+1)),C(t.getX(Z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,d=i.count;m<d;m++)i.setXYZ(m,0,0,0);const s=new q,r=new q,o=new q,a=new q,l=new q,c=new q,u=new q,h=new q;if(t)for(let m=0,d=t.count;m<d;m+=3){const g=t.getX(m+0),_=t.getX(m+1),p=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,m=new c.constructor(l.length*u);let d=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let f=0;f<u;f++)m[g++]=c[d++]}return new An(m,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const m=c[u],d=t(m,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let m=0,d=h.length;m<d;m++)u.push(h[m].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kh=new me,Ji=new Ca,Uo=new Aa,Zh=new q,No=new q,Oo=new q,Fo=new q,sl=new q,zo=new q,Jh=new q,Bo=new q;class Te extends Oe{constructor(t=new Le,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(sl.fromBufferAttribute(h,t),o?zo.addScaledVector(sl,u):zo.addScaledVector(sl.sub(e),u))}e.add(zo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(Uo.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Uo,Zh)===null||Ji.origin.distanceToSquared(Zh)>(t.far-t.near)**2))&&(Kh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(Kh),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){const p=m[g],f=o[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=M,T=y;x<T;x+=3){const A=a.getX(x),C=a.getX(x+1),I=a.getX(x+2);s=ko(this,f,t,i,c,u,h,A,C,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,f=_;p<f;p+=3){const M=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);s=ko(this,o,t,i,c,u,h,M,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){const p=m[g],f=o[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=M,T=y;x<T;x+=3){const A=x,C=x+1,I=x+2;s=ko(this,f,t,i,c,u,h,A,C,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,f=_;p<f;p+=3){const M=p,y=p+1,x=p+2;s=ko(this,o,t,i,c,u,h,M,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function fm(n,t,e,i,s,r,o,a){let l;if(t.side===cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Bi,a),l===null)return null;Bo.copy(a),Bo.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:n}}function ko(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,No),n.getVertexPosition(l,Oo),n.getVertexPosition(c,Fo);const u=fm(n,t,e,i,No,Oo,Fo,Jh);if(u){const h=new q;Tn.getBarycoord(Jh,No,Oo,Fo,h),s&&(u.uv=Tn.getInterpolatedAttribute(s,a,l,c,h,new bt)),r&&(u.uv1=Tn.getInterpolatedAttribute(r,a,l,c,h,new bt)),o&&(u.normal=Tn.getInterpolatedAttribute(o,a,l,c,h,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const m={a,b:l,c,normal:new q,materialIndex:0};Tn.getNormal(No,Oo,Fo,m.normal),u.face=m,u.barycoord=h}return u}class xs extends Le{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let m=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(h,2));function g(_,p,f,M,y,x,T,A,C,I,b){const S=x/C,O=T/I,B=x/2,Z=T/2,it=A/2,W=C+1,V=I+1;let tt=0,nt=0;const pt=new q;for(let mt=0;mt<V;mt++){const _t=mt*O-Z;for(let Tt=0;Tt<W;Tt++){const Pt=Tt*S-B;pt[_]=Pt*M,pt[p]=_t*y,pt[f]=it,c.push(pt.x,pt.y,pt.z),pt[_]=0,pt[p]=0,pt[f]=A>0?1:-1,u.push(pt.x,pt.y,pt.z),h.push(Tt/C),h.push(1-mt/I),tt+=1}}for(let mt=0;mt<I;mt++)for(let _t=0;_t<C;_t++){const Tt=m+_t+W*mt,Pt=m+_t+W*(mt+1),xt=m+(_t+1)+W*(mt+1),$=m+(_t+1)+W*mt;l.push(Tt,Pt,$),l.push(Pt,xt,$),nt+=6}a.addGroup(d,nt,b),d+=nt,m+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Qe(n){const t={};for(let e=0;e<n.length;e++){const i=cr(n[e]);for(const s in i)t[s]=i[s]}return t}function dm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const pm={clone:cr,merge:Qe};var mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xi extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Pf extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new q,Qh=new bt,tu=new bt;class ln extends Pf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,tu),e.subVectors(tu,Qh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Is=-90,Us=1;class _m extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(Is,Us,t,e);s.layers=this.layers,this.add(s);const r=new ln(Is,Us,t,e);r.layers=this.layers,this.add(r);const o=new ln(Is,Us,t,e);o.layers=this.layers,this.add(o);const a=new ln(Is,Us,t,e);a.layers=this.layers,this.add(a);const l=new ln(Is,Us,t,e);l.layers=this.layers,this.add(l);const c=new ln(Is,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,m,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Lf extends je{constructor(t=[],e=rr,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vm extends fs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Lf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xs(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Ni});r.uniforms.tEquirect.value=e;const o=new Te(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=Yn),new _m(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Ne extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xm={type:"move"};class rl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,i),f=this._getHandJoint(c,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&m>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Kc extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Mm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vc,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ke=new q;class xa{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Df extends Wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ns;const Cr=new q,Os=new q,Fs=new q,zs=new bt,Rr=new bt,If=new me,Ho=new q,Pr=new q,Vo=new q,eu=new bt,ol=new bt,nu=new bt;class ym extends Oe{constructor(t=new Df){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Mm(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new xa(i,3,0,!1)),Ns.setAttribute("uv",new xa(i,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),If.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Fs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Go(Ho.set(-.5,-.5,0),Fs,o,Os,s,r),Go(Pr.set(.5,-.5,0),Fs,o,Os,s,r),Go(Vo.set(.5,.5,0),Fs,o,Os,s,r),eu.set(0,0),ol.set(1,0),nu.set(1,1);let a=t.ray.intersectTriangle(Ho,Pr,Vo,!1,Cr);if(a===null&&(Go(Pr.set(-.5,.5,0),Fs,o,Os,s,r),ol.set(0,1),a=t.ray.intersectTriangle(Ho,Vo,Pr,!1,Cr),a===null))return;const l=t.ray.origin.distanceTo(Cr);l<t.near||l>t.far||e.push({distance:l,point:Cr.clone(),uv:Tn.getInterpolation(Cr,Ho,Pr,Vo,eu,ol,nu,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Go(n,t,e,i,s,r){zs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Rr.x=r*zs.x-s*zs.y,Rr.y=s*zs.x+r*zs.y):Rr.copy(zs),n.copy(t),n.x+=Rr.x,n.y+=Rr.y,n.applyMatrix4(If)}const al=new q,bm=new q,Sm=new Zt;class fi{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=al.subVectors(i,e).cross(bm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(al),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Sm.getNormalMatrix(t),s=this.coplanarPoint(al).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new Aa,wm=new bt(.5,.5),Wo=new q;class Zc{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],m=r[6],d=r[7],g=r[8],_=r[9],p=r[10],f=r[11],M=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-o,d-u,f-g,T-M).normalize(),s[1].setComponents(c+o,d+u,f+g,T+M).normalize(),s[2].setComponents(c+a,d+h,f+_,T+y).normalize(),s[3].setComponents(c-a,d-h,f-_,T-y).normalize(),i)s[4].setComponents(l,m,p,x).normalize(),s[5].setComponents(c-l,d-m,f-p,T-x).normalize();else if(s[4].setComponents(c-l,d-m,f-p,T-x).normalize(),e===jn)s[5].setComponents(c+l,d+m,f+p,T+x).normalize();else if(e===_a)s[5].setComponents(l,m,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);const e=wm.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Wo.x=s.normal.x>0?t.max.x:t.min.x,Wo.y=s.normal.y>0?t.max.y:t.min.y,Wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Uf extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const iu=new me,xc=new Ca,Xo=new Aa,qo=new q;class Em extends Oe{constructor(t=new Le,e=new Uf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,t.ray.intersectsSphere(Xo)===!1)return;iu.copy(s).invert(),xc.copy(t.ray).applyMatrix4(iu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const m=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=m,_=d;g<_;g++){const p=c.getX(g);qo.fromBufferAttribute(h,p),su(qo,p,l,s,t,e,this)}}else{const m=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=m,_=d;g<_;g++)qo.fromBufferAttribute(h,g),su(qo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function su(n,t,e,i,s,r,o){const a=xc.distanceSqToPoint(n);if(a<e){const l=new q;xc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ms extends je{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nf extends je{constructor(t,e,i=hs,s,r,o,a=Bn,l=Bn,c,u=eo,h=1){if(u!==eo&&u!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:t,height:e,depth:h};super(m,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Of extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Mi extends Le{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],m=[],d=[];let g=0;const _=[],p=i/2;let f=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new re(h,3)),this.setAttribute("normal",new re(m,3)),this.setAttribute("uv",new re(d,2));function M(){const x=new q,T=new q;let A=0;const C=(e-t)/i;for(let I=0;I<=r;I++){const b=[],S=I/r,O=S*(e-t)+t;for(let B=0;B<=s;B++){const Z=B/s,it=Z*l+a,W=Math.sin(it),V=Math.cos(it);T.x=O*W,T.y=-S*i+p,T.z=O*V,h.push(T.x,T.y,T.z),x.set(W,C,V).normalize(),m.push(x.x,x.y,x.z),d.push(Z,1-S),b.push(g++)}_.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){const S=_[b][I],O=_[b+1][I],B=_[b+1][I+1],Z=_[b][I+1];(t>0||b!==0)&&(u.push(S,O,Z),A+=3),(e>0||b!==r-1)&&(u.push(O,B,Z),A+=3)}c.addGroup(f,A,0),f+=A}function y(x){const T=g,A=new bt,C=new q;let I=0;const b=x===!0?t:e,S=x===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,p*S,0),m.push(0,S,0),d.push(.5,.5),g++;const O=g;for(let B=0;B<=s;B++){const it=B/s*l+a,W=Math.cos(it),V=Math.sin(it);C.x=b*V,C.y=p*S,C.z=b*W,h.push(C.x,C.y,C.z),m.push(0,S,0),A.x=W*.5+.5,A.y=V*.5*S+.5,d.push(A.x,A.y),g++}for(let B=0;B<s;B++){const Z=T+B,it=O+B;x===!0?u.push(it,it+1,Z):u.push(it+1,it,Z),I+=3}c.addGroup(f,I,x===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ra extends Le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new q,x=new q,T=new q;for(let A=0;A<e.length;A+=3)d(e[A+0],y),d(e[A+1],x),d(e[A+2],T),l(y,x,T,M)}function l(M,y,x,T){const A=T+1,C=[];for(let I=0;I<=A;I++){C[I]=[];const b=M.clone().lerp(x,I/A),S=y.clone().lerp(x,I/A),O=A-I;for(let B=0;B<=O;B++)B===0&&I===A?C[I][B]=b:C[I][B]=b.clone().lerp(S,B/O)}for(let I=0;I<A;I++)for(let b=0;b<2*(A-I)-1;b++){const S=Math.floor(b/2);b%2===0?(m(C[I][S+1]),m(C[I+1][S]),m(C[I][S])):(m(C[I][S+1]),m(C[I+1][S+1]),m(C[I+1][S]))}}function c(M){const y=new q;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){const M=new q;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const x=p(M)/2/Math.PI+.5,T=f(M)/Math.PI+.5;o.push(x,1-T)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){const y=o[M+0],x=o[M+2],T=o[M+4],A=Math.max(y,x,T),C=Math.min(y,x,T);A>.9&&C<.1&&(y<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function m(M){r.push(M.x,M.y,M.z)}function d(M,y){const x=M*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const M=new q,y=new q,x=new q,T=new q,A=new bt,C=new bt,I=new bt;for(let b=0,S=0;b<r.length;b+=9,S+=6){M.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),A.set(o[S+0],o[S+1]),C.set(o[S+2],o[S+3]),I.set(o[S+4],o[S+5]),T.copy(M).add(y).add(x).divideScalar(3);const O=p(T);_(A,S+0,M,O),_(C,S+2,y,O),_(I,S+4,x,O)}}function _(M,y,x,T){T<0&&M.x===1&&(o[y]=M.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ra(t.vertices,t.indices,t.radius,t.details)}}class Jc extends Ra{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jc(t.radius,t.detail)}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],m=i[s+1]-u,d=(o-u)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new q);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new q,s=[],r=[],o=[],a=new q,l=new me;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new q)}r[0]=new q,o[0]=new q;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),m<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(te(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(te(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qc extends Qn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,d=c-this.aY;l=m*u-d*h+this.aX,c=m*h+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Tm extends Qc{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function th(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let m=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;m*=u,d*=u,s(o,a,m,d)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Yo=new q,ll=new th,cl=new th,hl=new th;class Am extends Qn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new q){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Yo.subVectors(s[0],s[1]).add(s[0]),c=Yo);const h=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Yo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Yo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(m),d),p=Math.pow(m.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),ll.initNonuniformCatmullRom(c.x,h.x,m.x,u.x,g,_,p),cl.initNonuniformCatmullRom(c.y,h.y,m.y,u.y,g,_,p),hl.initNonuniformCatmullRom(c.z,h.z,m.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(ll.initCatmullRom(c.x,h.x,m.x,u.x,this.tension),cl.initCatmullRom(c.y,h.y,m.y,u.y,this.tension),hl.initCatmullRom(c.z,h.z,m.z,u.z,this.tension));return i.set(ll.calc(l),cl.calc(l),hl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ru(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Cm(n,t){const e=1-n;return e*e*t}function Rm(n,t){return 2*(1-n)*n*t}function Pm(n,t){return n*n*t}function Yr(n,t,e,i){return Cm(n,t)+Rm(n,e)+Pm(n,i)}function Lm(n,t){const e=1-n;return e*e*e*t}function Dm(n,t){const e=1-n;return 3*e*e*n*t}function Im(n,t){return 3*(1-n)*n*n*t}function Um(n,t){return n*n*n*t}function jr(n,t,e,i,s){return Lm(n,t)+Dm(n,e)+Im(n,i)+Um(n,s)}class Ff extends Qn{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(jr(t,s.x,r.x,o.x,a.x),jr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nm extends Qn{constructor(t=new q,e=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new q){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(jr(t,s.x,r.x,o.x,a.x),jr(t,s.y,r.y,o.y,a.y),jr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zf extends Qn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Om extends Qn{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bf extends Qn{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fm extends Qn{constructor(t=new q,e=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new q){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y),Yr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kf extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(ru(a,l.x,c.x,u.x,h.x),ru(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new bt().fromArray(s))}return this}}var Mc=Object.freeze({__proto__:null,ArcCurve:Tm,CatmullRomCurve3:Am,CubicBezierCurve:Ff,CubicBezierCurve3:Nm,EllipseCurve:Qc,LineCurve:zf,LineCurve3:Om,QuadraticBezierCurve:Bf,QuadraticBezierCurve3:Fm,SplineCurve:kf});class zm extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new Mc[s.type]().fromJSON(s))}return this}}class ou extends zm{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new zf(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new Bf(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Ff(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new kf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new Qc(t,e,i,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Hf extends ou{constructor(t){super(t),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new ou().fromJSON(s))}return this}}function Bm(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Vf(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Wm(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let m=e;m<s;m+=e){const d=n[m],g=n[m+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return oo(r,o,e,a,l,c,0),o}function Vf(n,t,e,i,s){let r;if(s===e1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=au(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=au(o/i|0,n[o],n[o+1],r);return r&&hr(r,r.next)&&(lo(r),r=r.next),r}function ds(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(hr(e,e.next)||be(e.prev,e,e.next)===0)){if(lo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function oo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&$m(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Hm(n,i,s,r):km(n)){t.push(l.i,n.i,c.i),lo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Vm(ds(n),t),oo(n,t,e,i,s,r,2)):o===2&&Gm(n,t,e,i,s,r):oo(ds(n),t,e,i,s,r,1);break}}}function km(n){const t=n.prev,e=n,i=n.next;if(be(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),m=Math.max(s,r,o),d=Math.max(a,l,c);let g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=m&&g.y>=h&&g.y<=d&&Hr(s,a,r,l,o,c,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Hm(n,t,e,i){const s=n.prev,r=n,o=n.next;if(be(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,m=o.y,d=Math.min(a,l,c),g=Math.min(u,h,m),_=Math.max(a,l,c),p=Math.max(u,h,m),f=yc(d,g,t,e,i),M=yc(_,p,t,e,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=f&&x&&x.z<=M;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Hr(a,u,l,h,c,m,y.x,y.y)&&be(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Hr(a,u,l,h,c,m,x.x,x.y)&&be(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=f;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Hr(a,u,l,h,c,m,y.x,y.y)&&be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==o&&Hr(a,u,l,h,c,m,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Vm(n,t){let e=n;do{const i=e.prev,s=e.next.next;!hr(i,s)&&Wf(i,e,e.next,s)&&ao(i,s)&&ao(s,i)&&(t.push(i.i,e.i,s.i),lo(e),lo(e.next),e=n=s),e=e.next}while(e!==n);return ds(e)}function Gm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jm(o,a)){let l=Xf(o,a);o=ds(o,o.next),l=ds(l,l.next),oo(o,t,e,i,s,r,0),oo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Wm(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Vf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Zm(c))}s.sort(Xm);for(let r=0;r<s.length;r++)e=qm(s[r],e);return e}function Xm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function qm(n,t){const e=Ym(n,t);if(!e)return t;const i=Xf(e,n);return ds(i,i.next),ds(e,e.next)}function Ym(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(hr(n,e))return e;do{if(hr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Gf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const h=Math.abs(s-e.y)/(i-e.x);ao(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&jm(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function jm(n,t){return be(n.prev,n,t.prev)<0&&be(t.next,n,n.next)<0}function $m(n,t,e,i){let s=n;do s.z===0&&(s.z=yc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Km(s)}function Km(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function yc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Zm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Gf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Hr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Gf(n,t,e,i,s,r,o,a)}function Jm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Qm(n,t)&&(ao(n,t)&&ao(t,n)&&t1(n,t)&&(be(n.prev,n,t.prev)||be(n,t.prev,t))||hr(n,t)&&be(n.prev,n,n.next)>0&&be(t.prev,t,t.next)>0)}function be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function hr(n,t){return n.x===t.x&&n.y===t.y}function Wf(n,t,e,i){const s=$o(be(n,t,e)),r=$o(be(n,t,i)),o=$o(be(e,i,n)),a=$o(be(e,i,t));return!!(s!==r&&o!==a||s===0&&jo(n,e,t)||r===0&&jo(n,i,t)||o===0&&jo(e,n,i)||a===0&&jo(e,t,i))}function jo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function $o(n){return n>0?1:n<0?-1:0}function Qm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Wf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ao(n,t){return be(n.prev,n,n.next)<0?be(n,t,n.next)>=0&&be(n,n.prev,t)>=0:be(n,t,n.prev)<0||be(n,n.next,t)<0}function t1(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xf(n,t){const e=bc(n.i,n.x,n.y),i=bc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function au(n,t,e,i){const s=bc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function lo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class n1{static triangulate(t,e,i=2){return Bm(t,e,i)}}class $s{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return $s.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];lu(t),cu(i,t);let o=t.length;e.forEach(lu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,cu(i,e[l]);const a=n1.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function lu(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function cu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class eh extends Le{constructor(t=new Hf([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:i1;let y,x=!1,T,A,C,I;f&&(y=f.getSpacedPoints(u),x=!0,m=!1,T=f.computeFrenetFrames(u,!1),A=new q,C=new q,I=new q),m||(p=0,d=0,g=0,_=0);const b=a.extractPoints(c);let S=b.shape;const O=b.holes;if(!$s.isClockWise(S)){S=S.reverse();for(let P=0,N=O.length;P<N;P++){const k=O[P];$s.isClockWise(k)&&(O[P]=k.reverse())}}function Z(P){const k=10000000000000001e-36;let G=P[0];for(let j=1;j<=P.length;j++){const F=j%P.length,Y=P[F],st=Y.x-G.x,ct=Y.y-G.y,R=st*st+ct*ct,w=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(G.x),Math.abs(G.y)),J=k*w*w;if(R<=J){P.splice(F,1),j--;continue}G=Y}}Z(S),O.forEach(Z);const it=O.length,W=S;for(let P=0;P<it;P++){const N=O[P];S=S.concat(N)}function V(P,N,k){return N||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(N,k)}const tt=S.length;function nt(P,N,k){let G,j,F;const Y=P.x-N.x,st=P.y-N.y,ct=k.x-P.x,R=k.y-P.y,w=Y*Y+st*st,J=Y*R-st*ct;if(Math.abs(J)>Number.EPSILON){const et=Math.sqrt(w),ht=Math.sqrt(ct*ct+R*R),X=N.x-st/et,rt=N.y+Y/et,ut=k.x-R/ht,Mt=k.y+ct/ht,St=((ut-X)*R-(Mt-rt)*ct)/(Y*R-st*ct);G=X+Y*St-P.x,j=rt+st*St-P.y;const gt=G*G+j*j;if(gt<=2)return new bt(G,j);F=Math.sqrt(gt/2)}else{let et=!1;Y>Number.EPSILON?ct>Number.EPSILON&&(et=!0):Y<-Number.EPSILON?ct<-Number.EPSILON&&(et=!0):Math.sign(st)===Math.sign(R)&&(et=!0),et?(G=-st,j=Y,F=Math.sqrt(w)):(G=Y,j=st,F=Math.sqrt(w/2))}return new bt(G/F,j/F)}const pt=[];for(let P=0,N=W.length,k=N-1,G=P+1;P<N;P++,k++,G++)k===N&&(k=0),G===N&&(G=0),pt[P]=nt(W[P],W[k],W[G]);const mt=[];let _t,Tt=pt.concat();for(let P=0,N=it;P<N;P++){const k=O[P];_t=[];for(let G=0,j=k.length,F=j-1,Y=G+1;G<j;G++,F++,Y++)F===j&&(F=0),Y===j&&(Y=0),_t[G]=nt(k[G],k[F],k[Y]);mt.push(_t),Tt=Tt.concat(_t)}let Pt;if(p===0)Pt=$s.triangulateShape(W,O);else{const P=[],N=[];for(let k=0;k<p;k++){const G=k/p,j=d*Math.cos(G*Math.PI/2),F=g*Math.sin(G*Math.PI/2)+_;for(let Y=0,st=W.length;Y<st;Y++){const ct=V(W[Y],pt[Y],F);z(ct.x,ct.y,-j),G===0&&P.push(ct)}for(let Y=0,st=it;Y<st;Y++){const ct=O[Y];_t=mt[Y];const R=[];for(let w=0,J=ct.length;w<J;w++){const et=V(ct[w],_t[w],F);z(et.x,et.y,-j),G===0&&R.push(et)}G===0&&N.push(R)}}Pt=$s.triangulateShape(P,N)}const xt=Pt.length,$=g+_;for(let P=0;P<tt;P++){const N=m?V(S[P],Tt[P],$):S[P];x?(C.copy(T.normals[0]).multiplyScalar(N.x),A.copy(T.binormals[0]).multiplyScalar(N.y),I.copy(y[0]).add(C).add(A),z(I.x,I.y,I.z)):z(N.x,N.y,0)}for(let P=1;P<=u;P++)for(let N=0;N<tt;N++){const k=m?V(S[N],Tt[N],$):S[N];x?(C.copy(T.normals[P]).multiplyScalar(k.x),A.copy(T.binormals[P]).multiplyScalar(k.y),I.copy(y[P]).add(C).add(A),z(I.x,I.y,I.z)):z(k.x,k.y,h/u*P)}for(let P=p-1;P>=0;P--){const N=P/p,k=d*Math.cos(N*Math.PI/2),G=g*Math.sin(N*Math.PI/2)+_;for(let j=0,F=W.length;j<F;j++){const Y=V(W[j],pt[j],G);z(Y.x,Y.y,h+k)}for(let j=0,F=O.length;j<F;j++){const Y=O[j];_t=mt[j];for(let st=0,ct=Y.length;st<ct;st++){const R=V(Y[st],_t[st],G);x?z(R.x,R.y+y[u-1].y,y[u-1].x+k):z(R.x,R.y,h+k)}}}U(),H();function U(){const P=s.length/3;if(m){let N=0,k=tt*N;for(let G=0;G<xt;G++){const j=Pt[G];K(j[2]+k,j[1]+k,j[0]+k)}N=u+p*2,k=tt*N;for(let G=0;G<xt;G++){const j=Pt[G];K(j[0]+k,j[1]+k,j[2]+k)}}else{for(let N=0;N<xt;N++){const k=Pt[N];K(k[2],k[1],k[0])}for(let N=0;N<xt;N++){const k=Pt[N];K(k[0]+tt*u,k[1]+tt*u,k[2]+tt*u)}}i.addGroup(P,s.length/3-P,0)}function H(){const P=s.length/3;let N=0;lt(W,N),N+=W.length;for(let k=0,G=O.length;k<G;k++){const j=O[k];lt(j,N),N+=j.length}i.addGroup(P,s.length/3-P,1)}function lt(P,N){let k=P.length;for(;--k>=0;){const G=k;let j=k-1;j<0&&(j=P.length-1);for(let F=0,Y=u+p*2;F<Y;F++){const st=tt*F,ct=tt*(F+1),R=N+G+st,w=N+j+st,J=N+j+ct,et=N+G+ct;L(R,w,J,et)}}}function z(P,N,k){l.push(P),l.push(N),l.push(k)}function K(P,N,k){E(P),E(N),E(k);const G=s.length/3,j=M.generateTopUV(i,s,G-3,G-2,G-1);v(j[0]),v(j[1]),v(j[2])}function L(P,N,k,G){E(P),E(N),E(G),E(N),E(k),E(G);const j=s.length/3,F=M.generateSideWallUV(i,s,j-6,j-3,j-2,j-1);v(F[0]),v(F[1]),v(F[3]),v(F[1]),v(F[2]),v(F[3])}function E(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function v(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return s1(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Mc[s.type]().fromJSON(s)),new eh(i,t.options)}}const i1={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],m=t[s*3],d=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],f=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-h),new bt(m,1-g),new bt(_,1-f)]:[new bt(a,1-l),new bt(u,1-h),new bt(d,1-g),new bt(p,1-f)]}};function s1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class co extends Ra{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new co(t.radius,t.detail)}}class Xi extends Le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,m=e/l,d=[],g=[],_=[],p=[];for(let f=0;f<u;f++){const M=f*m-o;for(let y=0;y<c;y++){const x=y*h-r;g.push(x,-M,0),_.push(0,0,1),p.push(y/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){const y=M+c*f,x=M+c*(f+1),T=M+1+c*(f+1),A=M+1+c*f;d.push(y,x,A),d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class nh extends Le{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const m=(e-t)/s,d=new q,g=new bt;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const f=r+p/i*o;d.x=h*Math.cos(f),d.y=h*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=m}for(let _=0;_<s;_++){const p=_*(i+1);for(let f=0;f<i;f++){const M=f+p,y=M,x=M+i+1,T=M+i+2,A=M+1;a.push(y,x,A),a.push(x,T,A)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ih extends Le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new q,m=new q,d=[],g=[],_=[],p=[];for(let f=0;f<=i;f++){const M=[],y=f/i;let x=0;f===0&&o===0?x=.5/e:f===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const A=T/e;h.x=-t*Math.cos(s+A*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),m.copy(h).normalize(),_.push(m.x,m.y,m.z),p.push(A+x,1-y),M.push(c++)}u.push(M)}for(let f=0;f<i;f++)for(let M=0;M<e;M++){const y=u[f][M+1],x=u[f][M],T=u[f+1][M],A=u[f+1][M+1];(f!==0||o>0)&&d.push(y,x,A),(f!==i-1||l<Math.PI)&&d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ih(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class sh extends Le{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new q,h=new q,m=new q;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const _=g/s*r,p=d/i*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(_),h.y=(t+e*Math.cos(p))*Math.sin(_),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(h,u).normalize(),l.push(m.x,m.y,m.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,f=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(_,p,M),o.push(p,f,M)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ur extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qf extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class r1 extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class o1 extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ul={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class a1{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=c.length;h<m;h+=2){const d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const l1=new a1;class Yf{constructor(t){this.manager=t!==void 0?t:l1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Yf.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bs=new WeakMap;class c1 extends Yf{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ul.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Bs.get(o);h===void 0&&(h=[],Bs.set(o,h)),h.push({onLoad:e,onError:s})}return o}const a=so("img");function l(){u(),e&&e(this);const h=Bs.get(this)||[];for(let m=0;m<h.length;m++){const d=h[m];d.onLoad&&d.onLoad(this)}Bs.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),ul.remove(`image:${t}`);const m=Bs.get(this)||[];for(let d=0;d<m.length;d++){const g=m[d];g.onError&&g.onError(h)}Bs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ul.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class rh extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class oh extends rh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const fl=new me,hu=new q,uu=new q;class jf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zc,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(hu),uu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uu),e.updateMatrixWorld(),fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const fu=new me,Lr=new q,dl=new q;class h1 extends jf{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Lr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Lr),dl.copy(i.position),dl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(dl),i.updateMatrixWorld(),s.makeTranslation(-Lr.x,-Lr.y,-Lr.z),fu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fu,i.coordinateSystem,i.reversedDepth)}}class $f extends rh{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new h1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ah extends Pf{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class u1 extends jf{constructor(){super(new ah(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ho extends rh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new u1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class f1 extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const du=new me;class d1{constructor(t,e,i=0,s=1/0){this.ray=new Ca(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new $c,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return du.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(du),this}intersectObject(t,e=!0,i=[]){return Sc(t,this,i,e),i.sort(pu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Sc(t[s],this,i,e);return i.sort(pu),i}}function pu(n,t){return n.distance-t.distance}function Sc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Sc(r[o],t,e,!0)}}class mu{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class p1 extends vs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function gu(n,t,e,i){const s=m1(i);switch(e){case xf:return n*t;case yf:return n*t/s.components*s.byteLength;case Gc:return n*t/s.components*s.byteLength;case bf:return n*t*2/s.components*s.byteLength;case Wc:return n*t*2/s.components*s.byteLength;case Mf:return n*t*3/s.components*s.byteLength;case zn:return n*t*4/s.components*s.byteLength;case Xc:return n*t*4/s.components*s.byteLength;case la:case ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:case Yl:return Math.max(n,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(n,8)*Math.max(t,8)/2;case jl:case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case uc:case fc:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case gc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m1(n){switch(n){case Kn:case mf:return{byteLength:1,components:1};case Qr:case gf:case vo:return{byteLength:2,components:1};case Hc:case Vc:return{byteLength:2,components:4};case hs:case kc:case gi:return{byteLength:4,components:1};case _f:case vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zc);function Kf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function g1(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let m=0;for(let d=1;d<h.length;d++){const g=h[m],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++m,h[m]=_)}h.length=m+1;for(let d=0,g=h.length;d<g;d++){const _=h[d];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var _1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v1=`#ifdef USE_ALPHAHASH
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
#endif`,x1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S1=`#ifdef USE_AOMAP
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
#endif`,w1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E1=`#ifdef USE_BATCHING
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
#endif`,T1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P1=`#ifdef USE_IRIDESCENCE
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
#endif`,L1=`#ifdef USE_BUMPMAP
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,F1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,B1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k1=`#define PI 3.141592653589793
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
} // validated`,H1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V1=`vec3 transformedNormal = objectNormal;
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
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",j1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q1=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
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
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,mg=`struct PhysicalMaterial {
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
}`,gg=`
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,s_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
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
}`,S_=`#if DEPTH_PACKING == 3200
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
}`,w_=`#define DISTANCE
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
}`,E_=`#define DISTANCE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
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
}`,R_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,I_=`#define LAMBERT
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
}`,U_=`#define MATCAP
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
}`,N_=`#define MATCAP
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
}`,O_=`#define NORMAL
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
}`,F_=`#define NORMAL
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
}`,z_=`#define PHONG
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
}`,B_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,H_=`#define STANDARD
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
}`,V_=`#define TOON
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
}`,G_=`#define TOON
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
}`,W_=`uniform float size;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,Y_=`uniform vec3 color;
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
}`,j_=`uniform float rotation;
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
}`,$_=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:_1,alphahash_pars_fragment:v1,alphamap_fragment:x1,alphamap_pars_fragment:M1,alphatest_fragment:y1,alphatest_pars_fragment:b1,aomap_fragment:S1,aomap_pars_fragment:w1,batching_pars_vertex:E1,batching_vertex:T1,begin_vertex:A1,beginnormal_vertex:C1,bsdfs:R1,iridescence_fragment:P1,bumpmap_pars_fragment:L1,clipping_planes_fragment:D1,clipping_planes_pars_fragment:I1,clipping_planes_pars_vertex:U1,clipping_planes_vertex:N1,color_fragment:O1,color_pars_fragment:F1,color_pars_vertex:z1,color_vertex:B1,common:k1,cube_uv_reflection_fragment:H1,defaultnormal_vertex:V1,displacementmap_pars_vertex:G1,displacementmap_vertex:W1,emissivemap_fragment:X1,emissivemap_pars_fragment:q1,colorspace_fragment:Y1,colorspace_pars_fragment:j1,envmap_fragment:$1,envmap_common_pars_fragment:K1,envmap_pars_fragment:Z1,envmap_pars_vertex:J1,envmap_physical_pars_fragment:cg,envmap_vertex:Q1,fog_vertex:tg,fog_pars_vertex:eg,fog_fragment:ng,fog_pars_fragment:ig,gradientmap_pars_fragment:sg,lightmap_pars_fragment:rg,lights_lambert_fragment:og,lights_lambert_pars_fragment:ag,lights_pars_begin:lg,lights_toon_fragment:hg,lights_toon_pars_fragment:ug,lights_phong_fragment:fg,lights_phong_pars_fragment:dg,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:_g,lights_fragment_end:vg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:bg,map_fragment:Sg,map_pars_fragment:wg,map_particle_fragment:Eg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Rg,morphcolor_vertex:Pg,morphnormal_vertex:Lg,morphtarget_pars_vertex:Dg,morphtarget_vertex:Ig,normal_fragment_begin:Ug,normal_fragment_maps:Ng,normal_pars_fragment:Og,normal_pars_vertex:Fg,normal_vertex:zg,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Hg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Gg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:qg,project_vertex:Yg,dithering_fragment:jg,dithering_pars_fragment:$g,roughnessmap_fragment:Kg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:Qg,shadowmap_vertex:t_,shadowmask_pars_fragment:e_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:s_,skinnormal_vertex:r_,specularmap_fragment:o_,specularmap_pars_fragment:a_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:f_,uv_pars_vertex:d_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:__,backgroundCube_vert:v_,backgroundCube_frag:x_,cube_vert:M_,cube_frag:y_,depth_vert:b_,depth_frag:S_,distanceRGBA_vert:w_,distanceRGBA_frag:E_,equirect_vert:T_,equirect_frag:A_,linedashed_vert:C_,linedashed_frag:R_,meshbasic_vert:P_,meshbasic_frag:L_,meshlambert_vert:D_,meshlambert_frag:I_,meshmatcap_vert:U_,meshmatcap_frag:N_,meshnormal_vert:O_,meshnormal_frag:F_,meshphong_vert:z_,meshphong_frag:B_,meshphysical_vert:k_,meshphysical_frag:H_,meshtoon_vert:V_,meshtoon_frag:G_,points_vert:W_,points_frag:X_,shadow_vert:q_,shadow_frag:Y_,sprite_vert:j_,sprite_frag:$_},Dt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Xn={basic:{uniforms:Qe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Qe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Qe([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Qe([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Qe([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Qe([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Qe([Dt.points,Dt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Qe([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Qe([Dt.common,Dt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Qe([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Qe([Dt.sprite,Dt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Qe([Dt.common,Dt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Qe([Dt.lights,Dt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Xn.physical={uniforms:Qe([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Ko={r:0,b:0,g:0},ts=new kn,K_=new me;function Z_(n,t,e,i,s,r,o){const a=new Jt(0);let l=r===!0?0:1,c,u,h=null,m=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const T=g(y);T===null?f(a,l):T&&T.isColor&&(f(T,1),x=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Ta)?(u===void 0&&(u=new Te(new xs(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:cr(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ts.copy(x.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(K_.makeRotationFromEuler(ts)),u.material.toneMapped=se.getTransfer(T.colorSpace)!==he,(h!==T||m!==T.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,m=T.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Te(new Xi(2,2),new xi({name:"BackgroundMaterial",uniforms:cr(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=se.getTransfer(T.colorSpace)!==he,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||m!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,m=T.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,x){y.getRGB(Ko,Rf(n)),i.buffers.color.setClear(Ko.r,Ko.g,Ko.b,x,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:_,addToRenderList:p,dispose:M}}function J_(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null);let r=s,o=!1;function a(S,O,B,Z,it){let W=!1;const V=h(Z,B,O);r!==V&&(r=V,c(r.object)),W=d(S,Z,B,it),W&&g(S,Z,B,it),it!==null&&t.update(it,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(S,O,B,Z),it!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,O,B){const Z=B.wireframe===!0;let it=i[S.id];it===void 0&&(it={},i[S.id]=it);let W=it[O.id];W===void 0&&(W={},it[O.id]=W);let V=W[Z];return V===void 0&&(V=m(l()),W[Z]=V),V}function m(S){const O=[],B=[],Z=[];for(let it=0;it<e;it++)O[it]=0,B[it]=0,Z[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:B,attributeDivisors:Z,object:S,attributes:{},index:null}}function d(S,O,B,Z){const it=r.attributes,W=O.attributes;let V=0;const tt=B.getAttributes();for(const nt in tt)if(tt[nt].location>=0){const mt=it[nt];let _t=W[nt];if(_t===void 0&&(nt==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),nt==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor)),mt===void 0||mt.attribute!==_t||_t&&mt.data!==_t.data)return!0;V++}return r.attributesNum!==V||r.index!==Z}function g(S,O,B,Z){const it={},W=O.attributes;let V=0;const tt=B.getAttributes();for(const nt in tt)if(tt[nt].location>=0){let mt=W[nt];mt===void 0&&(nt==="instanceMatrix"&&S.instanceMatrix&&(mt=S.instanceMatrix),nt==="instanceColor"&&S.instanceColor&&(mt=S.instanceColor));const _t={};_t.attribute=mt,mt&&mt.data&&(_t.data=mt.data),it[nt]=_t,V++}r.attributes=it,r.attributesNum=V,r.index=Z}function _(){const S=r.newAttributes;for(let O=0,B=S.length;O<B;O++)S[O]=0}function p(S){f(S,0)}function f(S,O){const B=r.newAttributes,Z=r.enabledAttributes,it=r.attributeDivisors;B[S]=1,Z[S]===0&&(n.enableVertexAttribArray(S),Z[S]=1),it[S]!==O&&(n.vertexAttribDivisor(S,O),it[S]=O)}function M(){const S=r.newAttributes,O=r.enabledAttributes;for(let B=0,Z=O.length;B<Z;B++)O[B]!==S[B]&&(n.disableVertexAttribArray(B),O[B]=0)}function y(S,O,B,Z,it,W,V){V===!0?n.vertexAttribIPointer(S,O,B,it,W):n.vertexAttribPointer(S,O,B,Z,it,W)}function x(S,O,B,Z){_();const it=Z.attributes,W=B.getAttributes(),V=O.defaultAttributeValues;for(const tt in W){const nt=W[tt];if(nt.location>=0){let pt=it[tt];if(pt===void 0&&(tt==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),tt==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor)),pt!==void 0){const mt=pt.normalized,_t=pt.itemSize,Tt=t.get(pt);if(Tt===void 0)continue;const Pt=Tt.buffer,xt=Tt.type,$=Tt.bytesPerElement,U=xt===n.INT||xt===n.UNSIGNED_INT||pt.gpuType===kc;if(pt.isInterleavedBufferAttribute){const H=pt.data,lt=H.stride,z=pt.offset;if(H.isInstancedInterleavedBuffer){for(let K=0;K<nt.locationSize;K++)f(nt.location+K,H.meshPerAttribute);S.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let K=0;K<nt.locationSize;K++)p(nt.location+K);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let K=0;K<nt.locationSize;K++)y(nt.location+K,_t/nt.locationSize,xt,mt,lt*$,(z+_t/nt.locationSize*K)*$,U)}else{if(pt.isInstancedBufferAttribute){for(let H=0;H<nt.locationSize;H++)f(nt.location+H,pt.meshPerAttribute);S.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let H=0;H<nt.locationSize;H++)p(nt.location+H);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let H=0;H<nt.locationSize;H++)y(nt.location+H,_t/nt.locationSize,xt,mt,_t*$,_t/nt.locationSize*H*$,U)}}else if(V!==void 0){const mt=V[tt];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(nt.location,mt);break;case 3:n.vertexAttrib3fv(nt.location,mt);break;case 4:n.vertexAttrib4fv(nt.location,mt);break;default:n.vertexAttrib1fv(nt.location,mt)}}}}M()}function T(){I();for(const S in i){const O=i[S];for(const B in O){const Z=O[B];for(const it in Z)u(Z[it].object),delete Z[it];delete O[B]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const O=i[S.id];for(const B in O){const Z=O[B];for(const it in Z)u(Z[it].object),delete Z[it];delete O[B]}delete i[S.id]}function C(S){for(const O in i){const B=i[O];if(B[S.id]===void 0)continue;const Z=B[S.id];for(const it in Z)u(Z[it].object),delete Z[it];delete B[S.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function Q_(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,i,1)}function l(c,u,h,m){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],m[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,m,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*m[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function t2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==zn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===vo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Kn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==gi&&!I)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:A}}function e2(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new fi,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){const d=h.length!==0||m||i!==0||s;return s=m,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){e=u(h,m,0)},this.setState=function(h,m,d){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{const M=r?0:i,y=M*4;let x=f.clippingState||null;l.value=x,x=u(g,m,y,d);for(let T=0;T!==y;++T)x[T]=e[T];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,m,d,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const f=d+_*4,M=m.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<f)&&(p=new Float32Array(f));for(let y=0,x=d;y!==_;++y,x+=4)o.copy(h[y]).applyMatrix4(M,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function n2(n){let t=new WeakMap;function e(o,a){return a===Hl?o.mapping=rr:a===Vl&&(o.mapping=or),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Hl||a===Vl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new vm(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Ks=4,_u=[.125,.215,.35,.446,.526,.582],rs=20,pl=new ah,vu=new Jt;let ml=null,gl=0,_l=0,vl=!1;const is=(1+Math.sqrt(5))/2,ks=1/is,xu=[new q(-is,ks,0),new q(is,ks,0),new q(-ks,0,is),new q(ks,0,is),new q(0,is,-ks),new q(0,is,ks),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],i2=new q;class Mu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=i2}=r;ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ml,gl,_l),this._renderer.xr.enabled=vl,t.scissorTest=!1,Zo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rr||t.mapping===or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:vo,format:zn,colorSpace:lr,depthBuffer:!1},s=yu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yu(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s2(r)),this._blurMaterial=r2(r,t,e)}return s}_compileMaterial(t){const e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,pl)}_sceneToCubeUV(t,e,i,s,r){const l=new ln(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,d=h.toneMapping;h.getClearColor(vu),h.toneMapping=Oi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new gn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),p=new Te(new xs,_);let f=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,f=!0):(_.color.copy(vu),f=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));const T=this._cubeSize;Zo(s,x*T,y>2?T:0,T,T),h.setRenderTarget(s),f&&h.render(p,l),h.render(t,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=m,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===rr||t.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Zo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,pl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xu[(s-r-1)%xu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Te(this._lodPlanes[s],c),m=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*rs-1),_=r/g,p=isFinite(r)?1+Math.floor(u*_):rs;p>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${rs}`);const f=[];let M=0;for(let C=0;C<rs;++C){const I=C/_,b=Math.exp(-I*I/2);f.push(b),C===0?M+=b:C<p&&(M+=2*b)}for(let C=0;C<f.length;C++)f[C]=f[C]/M;m.envMap.value=t.texture,m.samples.value=p,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);const{_lodMax:y}=this;m.dTheta.value=g,m.mipInt.value=y-i;const x=this._sizeLods[s],T=3*x*(s>y-Ks?s-y+Ks:0),A=4*(this._cubeSize-x);Zo(e,T,A,3*x,2*x),l.setRenderTarget(e),l.render(h,pl)}}function s2(n){const t=[],e=[],i=[];let s=n;const r=n-Ks+1+_u.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ks?l=_u[o-n+Ks-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,m=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,p=2,f=1,M=new Float32Array(_*g*d),y=new Float32Array(p*g*d),x=new Float32Array(f*g*d);for(let A=0;A<d;A++){const C=A%3*2/3-1,I=A>2?0:-1,b=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];M.set(b,_*g*A),y.set(m,p*g*A);const S=[A,A,A,A,A,A];x.set(S,f*g*A)}const T=new Le;T.setAttribute("position",new An(M,_)),T.setAttribute("uv",new An(y,p)),T.setAttribute("faceIndex",new An(x,f)),t.push(T),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function yu(n,t,e){const i=new fs(n,t,e);return i.texture.mapping=Ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function r2(n,t,e){const i=new Float32Array(rs),s=new q(0,1,0);return new xi({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function bu(){return new xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Su(){return new xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function lh(){return`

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
	`}function o2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Hl||l===Vl,u=l===rr||l===or;if(c||u){let h=t.get(a);const m=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new Mu(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Mu(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function a2(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ro("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function l2(n,t,e,i){const s={},r=new WeakMap;function o(h){const m=h.target;m.index!==null&&t.remove(m.index);for(const g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];const d=r.get(m);d&&(t.remove(d),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(h,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function l(h){const m=h.attributes;for(const d in m)t.update(m[d],n.ARRAY_BUFFER)}function c(h){const m=[],d=h.index,g=h.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let y=0,x=M.length;y<x;y+=3){const T=M[y+0],A=M[y+1],C=M[y+2];m.push(T,A,A,C,C,T)}}else if(g!==void 0){const M=g.array;_=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const T=y+0,A=y+1,C=y+2;m.push(T,A,A,C,C,T)}}else return;const p=new(wf(m)?Cf:Af)(m,1);p.version=_;const f=r.get(h);f&&t.remove(f),r.set(h,p)}function u(h){const m=r.get(h);if(m){const d=h.index;d!==null&&m.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function c2(n,t,e){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,d){n.drawElements(i,d,r,m*o),e.update(d,i,1)}function c(m,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,m*o,g),e.update(d,i,g))}function u(m,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,m,0,g);let p=0;for(let f=0;f<g;f++)p+=d[f];e.update(p,i,1)}function h(m,d,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<m.length;f++)c(m[f]/o,d[f],_[f]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,m,0,_,0,g);let f=0;for(let M=0;M<g;M++)f+=d[M]*_[M];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function h2(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function u2(n,t,e){const i=new WeakMap,s=new fe;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let m=i.get(a);if(m===void 0||m.count!==h){let S=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var d=S;m!==void 0&&m.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),p===!0&&(x=3);let T=a.attributes.position.count*x,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const C=new Float32Array(T*A*4*h),I=new Ef(C,T,A,h);I.type=gi,I.needsUpdate=!0;const b=x*4;for(let O=0;O<h;O++){const B=f[O],Z=M[O],it=y[O],W=T*A*4*O;for(let V=0;V<B.count;V++){const tt=V*b;g===!0&&(s.fromBufferAttribute(B,V),C[W+tt+0]=s.x,C[W+tt+1]=s.y,C[W+tt+2]=s.z,C[W+tt+3]=0),_===!0&&(s.fromBufferAttribute(Z,V),C[W+tt+4]=s.x,C[W+tt+5]=s.y,C[W+tt+6]=s.z,C[W+tt+7]=0),p===!0&&(s.fromBufferAttribute(it,V),C[W+tt+8]=s.x,C[W+tt+9]=s.y,C[W+tt+10]=s.z,C[W+tt+11]=it.itemSize===4?s.w:1)}}m={count:h,texture:I,size:new bt(T,A)},i.set(a,m),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function f2(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Zf=new je,wu=new Nf(1,1),Jf=new Ef,Qf=new em,td=new Lf,Eu=[],Tu=[],Au=new Float32Array(16),Cu=new Float32Array(9),Ru=new Float32Array(4);function _r(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Eu[s];if(r===void 0&&(r=new Float32Array(s),Eu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Pa(n,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function d2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function p2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function m2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function g2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function _2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,i))return;Ru.set(i),n.uniformMatrix2fv(this.addr,!1,Ru),ze(e,i)}}function v2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,i))return;Cu.set(i),n.uniformMatrix3fv(this.addr,!1,Cu),ze(e,i)}}function x2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,i))return;Au.set(i),n.uniformMatrix4fv(this.addr,!1,Au),ze(e,i)}}function M2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function y2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function b2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function S2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function w2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function E2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function T2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function A2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function C2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(wu.compareFunction=Sf,r=wu):r=Zf,e.setTexture2D(t||r,s)}function R2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qf,s)}function P2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||td,s)}function L2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jf,s)}function D2(n){switch(n){case 5126:return d2;case 35664:return p2;case 35665:return m2;case 35666:return g2;case 35674:return _2;case 35675:return v2;case 35676:return x2;case 5124:case 35670:return M2;case 35667:case 35671:return y2;case 35668:case 35672:return b2;case 35669:case 35673:return S2;case 5125:return w2;case 36294:return E2;case 36295:return T2;case 36296:return A2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return R2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return L2}}function I2(n,t){n.uniform1fv(this.addr,t)}function U2(n,t){const e=_r(t,this.size,2);n.uniform2fv(this.addr,e)}function N2(n,t){const e=_r(t,this.size,3);n.uniform3fv(this.addr,e)}function O2(n,t){const e=_r(t,this.size,4);n.uniform4fv(this.addr,e)}function F2(n,t){const e=_r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function z2(n,t){const e=_r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function B2(n,t){const e=_r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function k2(n,t){n.uniform1iv(this.addr,t)}function H2(n,t){n.uniform2iv(this.addr,t)}function V2(n,t){n.uniform3iv(this.addr,t)}function G2(n,t){n.uniform4iv(this.addr,t)}function W2(n,t){n.uniform1uiv(this.addr,t)}function X2(n,t){n.uniform2uiv(this.addr,t)}function q2(n,t){n.uniform3uiv(this.addr,t)}function Y2(n,t){n.uniform4uiv(this.addr,t)}function j2(n,t,e){const i=this.cache,s=t.length,r=Pa(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Zf,r[o])}function $2(n,t,e){const i=this.cache,s=t.length,r=Pa(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qf,r[o])}function K2(n,t,e){const i=this.cache,s=t.length,r=Pa(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||td,r[o])}function Z2(n,t,e){const i=this.cache,s=t.length,r=Pa(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jf,r[o])}function J2(n){switch(n){case 5126:return I2;case 35664:return U2;case 35665:return N2;case 35666:return O2;case 35674:return F2;case 35675:return z2;case 35676:return B2;case 5124:case 35670:return k2;case 35667:case 35671:return H2;case 35668:case 35672:return V2;case 35669:case 35673:return G2;case 5125:return W2;case 36294:return X2;case 36295:return q2;case 36296:return Y2;case 35678:case 36198:case 36298:case 36306:case 35682:return j2;case 35679:case 36299:case 36307:return $2;case 35680:case 36300:case 36308:case 36293:return K2;case 36289:case 36303:case 36311:case 36292:return Z2}}class Q2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=D2(e.type)}}class tv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J2(e.type)}}class ev{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const xl=/(\w+)(\])?(\[|\.)?/g;function Pu(n,t){n.seq.push(t),n.map[t.id]=t}function nv(n,t,e){const i=n.name,s=i.length;for(xl.lastIndex=0;;){const r=xl.exec(i),o=xl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pu(e,c===void 0?new Q2(a,n,t):new tv(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new ev(a),Pu(e,h)),e=h}}}class fa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);nv(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Lu(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const iv=37297;let sv=0;function rv(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Du=new Zt;function ov(n){se._getMatrix(Du,se.workingColorSpace,n);const t=`mat3( ${Du.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case ga:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Iu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+rv(n.getShaderSource(t),a)}else return r}function av(n,t){const e=ov(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lv(n,t){let e;switch(t){case p0:e="Linear";break;case m0:e="Reinhard";break;case g0:e="Cineon";break;case _0:e="ACESFilmic";break;case x0:e="AgX";break;case M0:e="Neutral";break;case v0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Jo=new q;function cv(){se.getLuminanceCoefficients(Jo);const n=Jo.x.toFixed(4),t=Jo.y.toFixed(4),e=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function uv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function fv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Vr(n){return n!==""}function Uu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(n){return n.replace(dv,mv)}const pv=new Map;function mv(n,t){let e=Qt[t];if(e===void 0){const i=pv.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return wc(e)}const gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(n){return n.replace(gv,_v)}function _v(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function vv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===df?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ea?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function xv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case or:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===or&&(t="ENVMAP_MODE_REFRACTION"),t}function yv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bc:t="ENVMAP_BLENDING_MULTIPLY";break;case f0:t="ENVMAP_BLENDING_MIX";break;case d0:t="ENVMAP_BLENDING_ADD";break}return t}function bv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Sv(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=vv(e),c=xv(e),u=Mv(e),h=yv(e),m=bv(e),d=hv(e),g=uv(r),_=s.createProgram();let p,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vr).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vr).join(`
`),f.length>0&&(f+=`
`)):(p=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),f=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Oi?lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,av("linearToOutputTexel",e.outputColorSpace),cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),o=wc(o),o=Uu(o,e),o=Nu(o,e),a=wc(a),a=Uu(a,e),a=Nu(a,e),o=Ou(o),a=Ou(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===Oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=M+p+o,x=M+f+a,T=Lu(s,s.VERTEX_SHADER,y),A=Lu(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(O){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(_)||"",Z=s.getShaderInfoLog(T)||"",it=s.getShaderInfoLog(A)||"",W=B.trim(),V=Z.trim(),tt=it.trim();let nt=!0,pt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(nt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,A);else{const mt=Iu(s,T,"vertex"),_t=Iu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+W+`
`+mt+`
`+_t)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(V===""||tt==="")&&(pt=!1);pt&&(O.diagnostics={runnable:nt,programLog:W,vertexShader:{log:V,prefix:p},fragmentShader:{log:tt,prefix:f}})}s.deleteShader(T),s.deleteShader(A),I=new fa(s,_),b=fv(s,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,iv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}let wv=0;class Ev{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Tv(t),e.set(t,i)),i}}class Tv{constructor(t){this.id=wv++,this.code=t,this.usedTimes=0}}function Av(n,t,e,i,s,r,o){const a=new $c,l=new Ev,c=new Set,u=[],h=s.logarithmicDepthBuffer,m=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,S,O,B,Z){const it=B.fog,W=Z.geometry,V=b.isMeshStandardMaterial?B.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),nt=tt&&tt.mapping===Ta?tt.image.height:null,pt=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const mt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_t=mt!==void 0?mt.length:0;let Tt=0;W.morphAttributes.position!==void 0&&(Tt=1),W.morphAttributes.normal!==void 0&&(Tt=2),W.morphAttributes.color!==void 0&&(Tt=3);let Pt,xt,$,U;if(pt){const oe=Xn[pt];Pt=oe.vertexShader,xt=oe.fragmentShader}else Pt=b.vertexShader,xt=b.fragmentShader,l.update(b),$=l.getVertexShaderID(b),U=l.getFragmentShaderID(b);const H=n.getRenderTarget(),lt=n.state.buffers.depth.getReversed(),z=Z.isInstancedMesh===!0,K=Z.isBatchedMesh===!0,L=!!b.map,E=!!b.matcap,v=!!tt,P=!!b.aoMap,N=!!b.lightMap,k=!!b.bumpMap,G=!!b.normalMap,j=!!b.displacementMap,F=!!b.emissiveMap,Y=!!b.metalnessMap,st=!!b.roughnessMap,ct=b.anisotropy>0,R=b.clearcoat>0,w=b.dispersion>0,J=b.iridescence>0,et=b.sheen>0,ht=b.transmission>0,X=ct&&!!b.anisotropyMap,rt=R&&!!b.clearcoatMap,ut=R&&!!b.clearcoatNormalMap,Mt=R&&!!b.clearcoatRoughnessMap,St=J&&!!b.iridescenceMap,gt=J&&!!b.iridescenceThicknessMap,Ct=et&&!!b.sheenColorMap,Wt=et&&!!b.sheenRoughnessMap,Bt=!!b.specularMap,Lt=!!b.specularColorMap,qt=!!b.specularIntensityMap,Q=ht&&!!b.transmissionMap,wt=ht&&!!b.thicknessMap,At=!!b.gradientMap,Ut=!!b.alphaMap,yt=b.alphaTest>0,vt=!!b.alphaHash,zt=!!b.extensions;let $t=Oi;b.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&($t=n.toneMapping);const pe={shaderID:pt,shaderType:b.type,shaderName:b.name,vertexShader:Pt,fragmentShader:xt,defines:b.defines,customVertexShaderID:$,customFragmentShaderID:U,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:K,batchingColor:K&&Z._colorsTexture!==null,instancing:z,instancingColor:z&&Z.instanceColor!==null,instancingMorph:z&&Z.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:lr,alphaToCoverage:!!b.alphaToCoverage,map:L,matcap:E,envMap:v,envMapMode:v&&tt.mapping,envMapCubeUVHeight:nt,aoMap:P,lightMap:N,bumpMap:k,normalMap:G,displacementMap:m&&j,emissiveMap:F,normalMapObjectSpace:G&&b.normalMapType===w0,normalMapTangentSpace:G&&b.normalMapType===qc,metalnessMap:Y,roughnessMap:st,anisotropy:ct,anisotropyMap:X,clearcoat:R,clearcoatMap:rt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Mt,dispersion:w,iridescence:J,iridescenceMap:St,iridescenceThicknessMap:gt,sheen:et,sheenColorMap:Ct,sheenRoughnessMap:Wt,specularMap:Bt,specularColorMap:Lt,specularIntensityMap:qt,transmission:ht,transmissionMap:Q,thicknessMap:wt,gradientMap:At,opaque:b.transparent===!1&&b.blending===Qs&&b.alphaToCoverage===!1,alphaMap:Ut,alphaTest:yt,alphaHash:vt,combine:b.combine,mapUv:L&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:N&&_(b.lightMap.channel),bumpMapUv:k&&_(b.bumpMap.channel),normalMapUv:G&&_(b.normalMap.channel),displacementMapUv:j&&_(b.displacementMap.channel),emissiveMapUv:F&&_(b.emissiveMap.channel),metalnessMapUv:Y&&_(b.metalnessMap.channel),roughnessMapUv:st&&_(b.roughnessMap.channel),anisotropyMapUv:X&&_(b.anisotropyMap.channel),clearcoatMapUv:rt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ut&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&_(b.sheenRoughnessMap.channel),specularMapUv:Bt&&_(b.specularMap.channel),specularColorMapUv:Lt&&_(b.specularColorMap.channel),specularIntensityMapUv:qt&&_(b.specularIntensityMap.channel),transmissionMapUv:Q&&_(b.transmissionMap.channel),thicknessMapUv:wt&&_(b.thicknessMap.channel),alphaMapUv:Ut&&_(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(G||ct),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!W.attributes.uv&&(L||Ut),fog:!!it,useFog:b.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:lt,skinning:Z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Tt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:$t,decodeVideoTexture:L&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:F&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mn,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:zt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&b.extensions.multiDraw===!0||K)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function f(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const O in b.defines)S.push(O),S.push(b.defines[O]);return b.isRawShaderMaterial===!1&&(M(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function M(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const S=g[b.type];let O;if(S){const B=Xn[S];O=pm.clone(B.uniforms)}else O=b.uniforms;return O}function T(b,S){let O;for(let B=0,Z=u.length;B<Z;B++){const it=u[B];if(it.cacheKey===S){O=it,++O.usedTimes;break}}return O===void 0&&(O=new Sv(n,S,b,r),u.push(O)),O}function A(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function C(b){l.remove(b)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:I}}function Cv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Rv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function zu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,m,d,g,_,p){let f=n[t];return f===void 0?(f={id:h.id,object:h,geometry:m,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},n[t]=f):(f.id=h.id,f.object=h,f.geometry=m,f.material=d,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=p),t++,f}function a(h,m,d,g,_,p){const f=o(h,m,d,g,_,p);d.transmission>0?i.push(f):d.transparent===!0?s.push(f):e.push(f)}function l(h,m,d,g,_,p){const f=o(h,m,d,g,_,p);d.transmission>0?i.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function c(h,m){e.length>1&&e.sort(h||Rv),i.length>1&&i.sort(m||zu),s.length>1&&s.sort(m||zu)}function u(){for(let h=t,m=n.length;h<m;h++){const d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Pv(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Bu,n.set(i,[o])):s>=r.length?(o=new Bu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Lv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new Jt};break;case"SpotLight":e={position:new q,direction:new q,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function Dv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Iv=0;function Uv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Nv(n){const t=new Lv,e=Dv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const s=new q,r=new me,o=new me;function a(c){let u=0,h=0,m=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,_=0,p=0,f=0,M=0,y=0,x=0,T=0,A=0,C=0;c.sort(Uv);for(let b=0,S=c.length;b<S;b++){const O=c[b],B=O.color,Z=O.intensity,it=O.distance,W=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)u+=B.r*Z,h+=B.g*Z,m+=B.b*Z;else if(O.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(O.sh.coefficients[V],Z);C++}else if(O.isDirectionalLight){const V=t.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const tt=O.shadow,nt=e.get(O);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,i.directionalShadow[d]=nt,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=O.shadow.matrix,M++}i.directional[d]=V,d++}else if(O.isSpotLight){const V=t.get(O);V.position.setFromMatrixPosition(O.matrixWorld),V.color.copy(B).multiplyScalar(Z),V.distance=it,V.coneCos=Math.cos(O.angle),V.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),V.decay=O.decay,i.spot[_]=V;const tt=O.shadow;if(O.map&&(i.spotLightMap[T]=O.map,T++,tt.updateMatrices(O),O.castShadow&&A++),i.spotLightMatrix[_]=tt.matrix,O.castShadow){const nt=e.get(O);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,i.spotShadow[_]=nt,i.spotShadowMap[_]=W,x++}_++}else if(O.isRectAreaLight){const V=t.get(O);V.color.copy(B).multiplyScalar(Z),V.halfWidth.set(O.width*.5,0,0),V.halfHeight.set(0,O.height*.5,0),i.rectArea[p]=V,p++}else if(O.isPointLight){const V=t.get(O);if(V.color.copy(O.color).multiplyScalar(O.intensity),V.distance=O.distance,V.decay=O.decay,O.castShadow){const tt=O.shadow,nt=e.get(O);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,nt.shadowCameraNear=tt.camera.near,nt.shadowCameraFar=tt.camera.far,i.pointShadow[g]=nt,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=O.shadow.matrix,y++}i.point[g]=V,g++}else if(O.isHemisphereLight){const V=t.get(O);V.skyColor.copy(O.color).multiplyScalar(Z),V.groundColor.copy(O.groundColor).multiplyScalar(Z),i.hemi[f]=V,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=m;const I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==p||I.hemiLength!==f||I.numDirectionalShadows!==M||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==T||I.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,I.directionalLength=d,I.pointLength=g,I.spotLength=_,I.rectAreaLength=p,I.hemiLength=f,I.numDirectionalShadows=M,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=T,I.numLightProbes=C,i.version=Iv++)}function l(c,u){let h=0,m=0,d=0,g=0,_=0;const p=u.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const y=c[f];if(y.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),h++}else if(y.isSpotLight){const x=i.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=i.point[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function ku(n){const t=new Nv(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ov(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ku(n),t.set(s,[a])):r>=o.length?(a=new ku(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const Fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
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
}`;function Bv(n,t,e){let i=new Zc;const s=new bt,r=new bt,o=new fe,a=new r1({depthPacking:S0}),l=new o1,c={},u=e.maxTextureSize,h={[Bi]:cn,[cn]:Bi,[mn]:mn},m=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Fv,fragmentShader:zv}),d=m.clone();d.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Te(g,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=df;let f=this.type;this.render=function(A,C,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ni),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const Z=f!==hi&&this.type===hi,it=f===hi&&this.type!==hi;for(let W=0,V=A.length;W<V;W++){const tt=A[W],nt=tt.shadow;if(nt===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;s.copy(nt.mapSize);const pt=nt.getFrameExtents();if(s.multiply(pt),r.copy(nt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/pt.x),s.x=r.x*pt.x,nt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/pt.y),s.y=r.y*pt.y,nt.mapSize.y=r.y)),nt.map===null||Z===!0||it===!0){const _t=this.type!==hi?{minFilter:Bn,magFilter:Bn}:{};nt.map!==null&&nt.map.dispose(),nt.map=new fs(s.x,s.y,_t),nt.map.texture.name=tt.name+".shadowMap",nt.camera.updateProjectionMatrix()}n.setRenderTarget(nt.map),n.clear();const mt=nt.getViewportCount();for(let _t=0;_t<mt;_t++){const Tt=nt.getViewport(_t);o.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),B.viewport(o),nt.updateMatrices(tt,_t),i=nt.getFrustum(),x(C,I,nt.camera,tt,this.type)}nt.isPointLightShadow!==!0&&this.type===hi&&M(nt,I),nt.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(b,S,O)};function M(A,C){const I=t.update(_);m.defines.VSM_SAMPLES!==A.blurSamples&&(m.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new fs(s.x,s.y)),m.uniforms.shadow_pass.value=A.map.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,I,m,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,I,d,_,null)}function y(A,C,I,b){let S=null;const O=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)S=O;else if(S=I.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const B=S.uuid,Z=C.uuid;let it=c[B];it===void 0&&(it={},c[B]=it);let W=it[Z];W===void 0&&(W=S.clone(),it[Z]=W,C.addEventListener("dispose",T)),S=W}if(S.visible=C.visible,S.wireframe=C.wireframe,b===hi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const B=n.properties.get(S);B.light=I}return S}function x(A,C,I,b,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===hi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);const Z=t.update(A),it=A.material;if(Array.isArray(it)){const W=Z.groups;for(let V=0,tt=W.length;V<tt;V++){const nt=W[V],pt=it[nt.materialIndex];if(pt&&pt.visible){const mt=y(A,pt,b,S);A.onBeforeShadow(n,A,C,I,Z,mt,nt),n.renderBufferDirect(I,null,Z,mt,A,nt),A.onAfterShadow(n,A,C,I,Z,mt,nt)}}}else if(it.visible){const W=y(A,it,b,S);A.onBeforeShadow(n,A,C,I,Z,W,null),n.renderBufferDirect(I,null,Z,W,A,null),A.onAfterShadow(n,A,C,I,Z,W,null)}}const B=A.children;for(let Z=0,it=B.length;Z<it;Z++)x(B[Z],C,I,b,S)}function T(A){A.target.removeEventListener("dispose",T);for(const I in c){const b=c[I],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const kv={[Ul]:Nl,[Ol]:Bl,[Fl]:kl,[sr]:zl,[Nl]:Ul,[Bl]:Ol,[kl]:Fl,[zl]:sr};function Hv(n,t){function e(){let Q=!1;const wt=new fe;let At=null;const Ut=new fe(0,0,0,0);return{setMask:function(yt){At!==yt&&!Q&&(n.colorMask(yt,yt,yt,yt),At=yt)},setLocked:function(yt){Q=yt},setClear:function(yt,vt,zt,$t,pe){pe===!0&&(yt*=$t,vt*=$t,zt*=$t),wt.set(yt,vt,zt,$t),Ut.equals(wt)===!1&&(n.clearColor(yt,vt,zt,$t),Ut.copy(wt))},reset:function(){Q=!1,At=null,Ut.set(-1,0,0,0)}}}function i(){let Q=!1,wt=!1,At=null,Ut=null,yt=null;return{setReversed:function(vt){if(wt!==vt){const zt=t.get("EXT_clip_control");vt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),wt=vt;const $t=yt;yt=null,this.setClear($t)}},getReversed:function(){return wt},setTest:function(vt){vt?H(n.DEPTH_TEST):lt(n.DEPTH_TEST)},setMask:function(vt){At!==vt&&!Q&&(n.depthMask(vt),At=vt)},setFunc:function(vt){if(wt&&(vt=kv[vt]),Ut!==vt){switch(vt){case Ul:n.depthFunc(n.NEVER);break;case Nl:n.depthFunc(n.ALWAYS);break;case Ol:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case zl:n.depthFunc(n.GEQUAL);break;case Bl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=vt}},setLocked:function(vt){Q=vt},setClear:function(vt){yt!==vt&&(wt&&(vt=1-vt),n.clearDepth(vt),yt=vt)},reset:function(){Q=!1,At=null,Ut=null,yt=null,wt=!1}}}function s(){let Q=!1,wt=null,At=null,Ut=null,yt=null,vt=null,zt=null,$t=null,pe=null;return{setTest:function(oe){Q||(oe?H(n.STENCIL_TEST):lt(n.STENCIL_TEST))},setMask:function(oe){wt!==oe&&!Q&&(n.stencilMask(oe),wt=oe)},setFunc:function(oe,ti,Vn){(At!==oe||Ut!==ti||yt!==Vn)&&(n.stencilFunc(oe,ti,Vn),At=oe,Ut=ti,yt=Vn)},setOp:function(oe,ti,Vn){(vt!==oe||zt!==ti||$t!==Vn)&&(n.stencilOp(oe,ti,Vn),vt=oe,zt=ti,$t=Vn)},setLocked:function(oe){Q=oe},setClear:function(oe){pe!==oe&&(n.clearStencil(oe),pe=oe)},reset:function(){Q=!1,wt=null,At=null,Ut=null,yt=null,vt=null,zt=null,$t=null,pe=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},m=new WeakMap,d=[],g=null,_=!1,p=null,f=null,M=null,y=null,x=null,T=null,A=null,C=new Jt(0,0,0),I=0,b=!1,S=null,O=null,B=null,Z=null,it=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,tt=0;const nt=n.getParameter(n.VERSION);nt.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),V=tt>=1):nt.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),V=tt>=2);let pt=null,mt={};const _t=n.getParameter(n.SCISSOR_BOX),Tt=n.getParameter(n.VIEWPORT),Pt=new fe().fromArray(_t),xt=new fe().fromArray(Tt);function $(Q,wt,At,Ut){const yt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(Q,vt),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let zt=0;zt<At;zt++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(wt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(wt+zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return vt}const U={};U[n.TEXTURE_2D]=$(n.TEXTURE_2D,n.TEXTURE_2D,1),U[n.TEXTURE_CUBE_MAP]=$(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[n.TEXTURE_2D_ARRAY]=$(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),U[n.TEXTURE_3D]=$(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(sr),k(!1),G(Dh),H(n.CULL_FACE),P(Ni);function H(Q){u[Q]!==!0&&(n.enable(Q),u[Q]=!0)}function lt(Q){u[Q]!==!1&&(n.disable(Q),u[Q]=!1)}function z(Q,wt){return h[Q]!==wt?(n.bindFramebuffer(Q,wt),h[Q]=wt,Q===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=wt),Q===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=wt),!0):!1}function K(Q,wt){let At=d,Ut=!1;if(Q){At=m.get(wt),At===void 0&&(At=[],m.set(wt,At));const yt=Q.textures;if(At.length!==yt.length||At[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,zt=yt.length;vt<zt;vt++)At[vt]=n.COLOR_ATTACHMENT0+vt;At.length=yt.length,Ut=!0}}else At[0]!==n.BACK&&(At[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(At)}function L(Q){return g!==Q?(n.useProgram(Q),g=Q,!0):!1}const E={[ss]:n.FUNC_ADD,[$p]:n.FUNC_SUBTRACT,[Kp]:n.FUNC_REVERSE_SUBTRACT};E[Zp]=n.MIN,E[Jp]=n.MAX;const v={[Qp]:n.ZERO,[t0]:n.ONE,[e0]:n.SRC_COLOR,[Dl]:n.SRC_ALPHA,[a0]:n.SRC_ALPHA_SATURATE,[r0]:n.DST_COLOR,[i0]:n.DST_ALPHA,[n0]:n.ONE_MINUS_SRC_COLOR,[Il]:n.ONE_MINUS_SRC_ALPHA,[o0]:n.ONE_MINUS_DST_COLOR,[s0]:n.ONE_MINUS_DST_ALPHA,[l0]:n.CONSTANT_COLOR,[c0]:n.ONE_MINUS_CONSTANT_COLOR,[h0]:n.CONSTANT_ALPHA,[u0]:n.ONE_MINUS_CONSTANT_ALPHA};function P(Q,wt,At,Ut,yt,vt,zt,$t,pe,oe){if(Q===Ni){_===!0&&(lt(n.BLEND),_=!1);return}if(_===!1&&(H(n.BLEND),_=!0),Q!==jp){if(Q!==p||oe!==b){if((f!==ss||x!==ss)&&(n.blendEquation(n.FUNC_ADD),f=ss,x=ss),oe)switch(Q){case Qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jr:n.blendFunc(n.ONE,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ih:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}M=null,y=null,T=null,A=null,C.set(0,0,0),I=0,p=Q,b=oe}return}yt=yt||wt,vt=vt||At,zt=zt||Ut,(wt!==f||yt!==x)&&(n.blendEquationSeparate(E[wt],E[yt]),f=wt,x=yt),(At!==M||Ut!==y||vt!==T||zt!==A)&&(n.blendFuncSeparate(v[At],v[Ut],v[vt],v[zt]),M=At,y=Ut,T=vt,A=zt),($t.equals(C)===!1||pe!==I)&&(n.blendColor($t.r,$t.g,$t.b,pe),C.copy($t),I=pe),p=Q,b=!1}function N(Q,wt){Q.side===mn?lt(n.CULL_FACE):H(n.CULL_FACE);let At=Q.side===cn;wt&&(At=!At),k(At),Q.blending===Qs&&Q.transparent===!1?P(Ni):P(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);const Ut=Q.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),F(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):lt(n.SAMPLE_ALPHA_TO_COVERAGE)}function k(Q){S!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),S=Q)}function G(Q){Q!==qp?(H(n.CULL_FACE),Q!==O&&(Q===Dh?n.cullFace(n.BACK):Q===Yp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):lt(n.CULL_FACE),O=Q}function j(Q){Q!==B&&(V&&n.lineWidth(Q),B=Q)}function F(Q,wt,At){Q?(H(n.POLYGON_OFFSET_FILL),(Z!==wt||it!==At)&&(n.polygonOffset(wt,At),Z=wt,it=At)):lt(n.POLYGON_OFFSET_FILL)}function Y(Q){Q?H(n.SCISSOR_TEST):lt(n.SCISSOR_TEST)}function st(Q){Q===void 0&&(Q=n.TEXTURE0+W-1),pt!==Q&&(n.activeTexture(Q),pt=Q)}function ct(Q,wt,At){At===void 0&&(pt===null?At=n.TEXTURE0+W-1:At=pt);let Ut=mt[At];Ut===void 0&&(Ut={type:void 0,texture:void 0},mt[At]=Ut),(Ut.type!==Q||Ut.texture!==wt)&&(pt!==At&&(n.activeTexture(At),pt=At),n.bindTexture(Q,wt||U[Q]),Ut.type=Q,Ut.texture=wt)}function R(){const Q=mt[pt];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function et(){try{n.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ht(){try{n.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function rt(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ut(){try{n.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Mt(){try{n.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function St(){try{n.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function gt(){try{n.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ct(Q){Pt.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),Pt.copy(Q))}function Wt(Q){xt.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),xt.copy(Q))}function Bt(Q,wt){let At=c.get(wt);At===void 0&&(At=new WeakMap,c.set(wt,At));let Ut=At.get(Q);Ut===void 0&&(Ut=n.getUniformBlockIndex(wt,Q.name),At.set(Q,Ut))}function Lt(Q,wt){const Ut=c.get(wt).get(Q);l.get(wt)!==Ut&&(n.uniformBlockBinding(wt,Ut,Q.__bindingPointIndex),l.set(wt,Ut))}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},pt=null,mt={},h={},m=new WeakMap,d=[],g=null,_=!1,p=null,f=null,M=null,y=null,x=null,T=null,A=null,C=new Jt(0,0,0),I=0,b=!1,S=null,O=null,B=null,Z=null,it=null,Pt.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:lt,bindFramebuffer:z,drawBuffers:K,useProgram:L,setBlending:P,setMaterial:N,setFlipSided:k,setCullFace:G,setLineWidth:j,setPolygonOffset:F,setScissorTest:Y,activeTexture:st,bindTexture:ct,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:J,texImage2D:St,texImage3D:gt,updateUBOMapping:Bt,uniformBlockBinding:Lt,texStorage2D:ut,texStorage3D:Mt,texSubImage2D:et,texSubImage3D:ht,compressedTexSubImage2D:X,compressedTexSubImage3D:rt,scissor:Ct,viewport:Wt,reset:qt}}function Vv(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,u=new WeakMap;let h;const m=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return d?new OffscreenCanvas(R,w):so("canvas")}function _(R,w,J){let et=1;const ht=ct(R);if((ht.width>J||ht.height>J)&&(et=J/Math.max(ht.width,ht.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const X=Math.floor(et*ht.width),rt=Math.floor(et*ht.height);h===void 0&&(h=g(X,rt));const ut=w?g(X,rt):h;return ut.width=X,ut.height=rt,ut.getContext("2d").drawImage(R,0,0,X,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+X+"x"+rt+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),R;return R}function p(R){return R.generateMipmaps}function f(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,w,J,et,ht=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=w;if(w===n.RED&&(J===n.FLOAT&&(X=n.R32F),J===n.HALF_FLOAT&&(X=n.R16F),J===n.UNSIGNED_BYTE&&(X=n.R8)),w===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.R8UI),J===n.UNSIGNED_SHORT&&(X=n.R16UI),J===n.UNSIGNED_INT&&(X=n.R32UI),J===n.BYTE&&(X=n.R8I),J===n.SHORT&&(X=n.R16I),J===n.INT&&(X=n.R32I)),w===n.RG&&(J===n.FLOAT&&(X=n.RG32F),J===n.HALF_FLOAT&&(X=n.RG16F),J===n.UNSIGNED_BYTE&&(X=n.RG8)),w===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RG8UI),J===n.UNSIGNED_SHORT&&(X=n.RG16UI),J===n.UNSIGNED_INT&&(X=n.RG32UI),J===n.BYTE&&(X=n.RG8I),J===n.SHORT&&(X=n.RG16I),J===n.INT&&(X=n.RG32I)),w===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RGB8UI),J===n.UNSIGNED_SHORT&&(X=n.RGB16UI),J===n.UNSIGNED_INT&&(X=n.RGB32UI),J===n.BYTE&&(X=n.RGB8I),J===n.SHORT&&(X=n.RGB16I),J===n.INT&&(X=n.RGB32I)),w===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),J===n.UNSIGNED_INT&&(X=n.RGBA32UI),J===n.BYTE&&(X=n.RGBA8I),J===n.SHORT&&(X=n.RGBA16I),J===n.INT&&(X=n.RGBA32I)),w===n.RGB&&(J===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),w===n.RGBA){const rt=ht?ga:se.getTransfer(et);J===n.FLOAT&&(X=n.RGBA32F),J===n.HALF_FLOAT&&(X=n.RGBA16F),J===n.UNSIGNED_BYTE&&(X=rt===he?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(R,w){let J;return R?w===null||w===hs||w===to?J=n.DEPTH24_STENCIL8:w===gi?J=n.DEPTH32F_STENCIL8:w===Qr&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hs||w===to?J=n.DEPTH_COMPONENT24:w===gi?J=n.DEPTH_COMPONENT32F:w===Qr&&(J=n.DEPTH_COMPONENT16),J}function T(R,w){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Bn&&R.minFilter!==Yn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function A(R){const w=R.target;w.removeEventListener("dispose",A),I(w),w.isVideoTexture&&u.delete(w)}function C(R){const w=R.target;w.removeEventListener("dispose",C),S(w)}function I(R){const w=i.get(R);if(w.__webglInit===void 0)return;const J=R.source,et=m.get(J);if(et){const ht=et[w.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&b(R),Object.keys(et).length===0&&m.delete(J)}i.remove(R)}function b(R){const w=i.get(R);n.deleteTexture(w.__webglTexture);const J=R.source,et=m.get(J);delete et[w.__cacheKey],o.memory.textures--}function S(R){const w=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let ht=0;ht<w.__webglFramebuffer[et].length;ht++)n.deleteFramebuffer(w.__webglFramebuffer[et][ht]);else n.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)n.deleteFramebuffer(w.__webglFramebuffer[et]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const J=R.textures;for(let et=0,ht=J.length;et<ht;et++){const X=i.get(J[et]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(J[et])}i.remove(R)}let O=0;function B(){O=0}function Z(){const R=O;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),O+=1,R}function it(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function W(R,w){const J=i.get(R);if(R.isVideoTexture&&Y(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&J.__version!==R.version){const et=R.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(J,R,w);return}}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+w)}function V(R,w){const J=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){U(J,R,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+w)}function tt(R,w){const J=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){U(J,R,w);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+w)}function nt(R,w){const J=i.get(R);if(R.version>0&&J.__version!==R.version){H(J,R,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+w)}const pt={[ar]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[Gl]:n.MIRRORED_REPEAT},mt={[Bn]:n.NEAREST,[y0]:n.NEAREST_MIPMAP_NEAREST,[wo]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[za]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},_t={[E0]:n.NEVER,[L0]:n.ALWAYS,[T0]:n.LESS,[Sf]:n.LEQUAL,[A0]:n.EQUAL,[P0]:n.GEQUAL,[C0]:n.GREATER,[R0]:n.NOTEQUAL};function Tt(R,w){if(w.type===gi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Yn||w.magFilter===za||w.magFilter===wo||w.magFilter===as||w.minFilter===Yn||w.minFilter===za||w.minFilter===wo||w.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,pt[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,pt[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,pt[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,mt[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,mt[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,_t[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Bn||w.minFilter!==wo&&w.minFilter!==as||w.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Pt(R,w){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",A));const et=w.source;let ht=m.get(et);ht===void 0&&(ht={},m.set(et,ht));const X=it(w);if(X!==R.__cacheKey){ht[X]===void 0&&(ht[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ht[X].usedTimes++;const rt=ht[R.__cacheKey];rt!==void 0&&(ht[R.__cacheKey].usedTimes--,rt.usedTimes===0&&b(w)),R.__cacheKey=X,R.__webglTexture=ht[X].texture}return J}function xt(R,w,J){return Math.floor(Math.floor(R/J)/w)}function $(R,w,J,et){const X=R.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,J,et,w.data);else{X.sort((gt,Ct)=>gt.start-Ct.start);let rt=0;for(let gt=1;gt<X.length;gt++){const Ct=X[rt],Wt=X[gt],Bt=Ct.start+Ct.count,Lt=xt(Wt.start,w.width,4),qt=xt(Ct.start,w.width,4);Wt.start<=Bt+1&&Lt===qt&&xt(Wt.start+Wt.count-1,w.width,4)===Lt?Ct.count=Math.max(Ct.count,Wt.start+Wt.count-Ct.start):(++rt,X[rt]=Wt)}X.length=rt+1;const ut=n.getParameter(n.UNPACK_ROW_LENGTH),Mt=n.getParameter(n.UNPACK_SKIP_PIXELS),St=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let gt=0,Ct=X.length;gt<Ct;gt++){const Wt=X[gt],Bt=Math.floor(Wt.start/4),Lt=Math.ceil(Wt.count/4),qt=Bt%w.width,Q=Math.floor(Bt/w.width),wt=Lt,At=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(n.TEXTURE_2D,0,qt,Q,wt,At,J,et,w.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ut),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function U(R,w,J){let et=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(et=n.TEXTURE_3D);const ht=Pt(R,w),X=w.source;e.bindTexture(et,R.__webglTexture,n.TEXTURE0+J);const rt=i.get(X);if(X.version!==rt.__version||ht===!0){e.activeTexture(n.TEXTURE0+J);const ut=se.getPrimaries(se.workingColorSpace),Mt=w.colorSpace===Di?null:se.getPrimaries(w.colorSpace),St=w.colorSpace===Di||ut===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let gt=_(w.image,!1,s.maxTextureSize);gt=st(w,gt);const Ct=r.convert(w.format,w.colorSpace),Wt=r.convert(w.type);let Bt=y(w.internalFormat,Ct,Wt,w.colorSpace,w.isVideoTexture);Tt(et,w);let Lt;const qt=w.mipmaps,Q=w.isVideoTexture!==!0,wt=rt.__version===void 0||ht===!0,At=X.dataReady,Ut=T(w,gt);if(w.isDepthTexture)Bt=x(w.format===no,w.type),wt&&(Q?e.texStorage2D(n.TEXTURE_2D,1,Bt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,Bt,gt.width,gt.height,0,Ct,Wt,null));else if(w.isDataTexture)if(qt.length>0){Q&&wt&&e.texStorage2D(n.TEXTURE_2D,Ut,Bt,qt[0].width,qt[0].height);for(let yt=0,vt=qt.length;yt<vt;yt++)Lt=qt[yt],Q?At&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Lt.width,Lt.height,Ct,Wt,Lt.data):e.texImage2D(n.TEXTURE_2D,yt,Bt,Lt.width,Lt.height,0,Ct,Wt,Lt.data);w.generateMipmaps=!1}else Q?(wt&&e.texStorage2D(n.TEXTURE_2D,Ut,Bt,gt.width,gt.height),At&&$(w,gt,Ct,Wt)):e.texImage2D(n.TEXTURE_2D,0,Bt,gt.width,gt.height,0,Ct,Wt,gt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Q&&wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Bt,qt[0].width,qt[0].height,gt.depth);for(let yt=0,vt=qt.length;yt<vt;yt++)if(Lt=qt[yt],w.format!==zn)if(Ct!==null)if(Q){if(At)if(w.layerUpdates.size>0){const zt=gu(Lt.width,Lt.height,w.format,w.type);for(const $t of w.layerUpdates){const pe=Lt.data.subarray($t*zt/Lt.data.BYTES_PER_ELEMENT,($t+1)*zt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,$t,Lt.width,Lt.height,1,Ct,pe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Lt.width,Lt.height,gt.depth,Ct,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,Bt,Lt.width,Lt.height,gt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?At&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Lt.width,Lt.height,gt.depth,Ct,Wt,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,Bt,Lt.width,Lt.height,gt.depth,0,Ct,Wt,Lt.data)}else{Q&&wt&&e.texStorage2D(n.TEXTURE_2D,Ut,Bt,qt[0].width,qt[0].height);for(let yt=0,vt=qt.length;yt<vt;yt++)Lt=qt[yt],w.format!==zn?Ct!==null?Q?At&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,Lt.width,Lt.height,Ct,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,Bt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?At&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Lt.width,Lt.height,Ct,Wt,Lt.data):e.texImage2D(n.TEXTURE_2D,yt,Bt,Lt.width,Lt.height,0,Ct,Wt,Lt.data)}else if(w.isDataArrayTexture)if(Q){if(wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Bt,gt.width,gt.height,gt.depth),At)if(w.layerUpdates.size>0){const yt=gu(gt.width,gt.height,w.format,w.type);for(const vt of w.layerUpdates){const zt=gt.data.subarray(vt*yt/gt.data.BYTES_PER_ELEMENT,(vt+1)*yt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,vt,gt.width,gt.height,1,Ct,Wt,zt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Wt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,gt.width,gt.height,gt.depth,0,Ct,Wt,gt.data);else if(w.isData3DTexture)Q?(wt&&e.texStorage3D(n.TEXTURE_3D,Ut,Bt,gt.width,gt.height,gt.depth),At&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Wt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,gt.width,gt.height,gt.depth,0,Ct,Wt,gt.data);else if(w.isFramebufferTexture){if(wt)if(Q)e.texStorage2D(n.TEXTURE_2D,Ut,Bt,gt.width,gt.height);else{let yt=gt.width,vt=gt.height;for(let zt=0;zt<Ut;zt++)e.texImage2D(n.TEXTURE_2D,zt,Bt,yt,vt,0,Ct,Wt,null),yt>>=1,vt>>=1}}else if(qt.length>0){if(Q&&wt){const yt=ct(qt[0]);e.texStorage2D(n.TEXTURE_2D,Ut,Bt,yt.width,yt.height)}for(let yt=0,vt=qt.length;yt<vt;yt++)Lt=qt[yt],Q?At&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Ct,Wt,Lt):e.texImage2D(n.TEXTURE_2D,yt,Bt,Ct,Wt,Lt);w.generateMipmaps=!1}else if(Q){if(wt){const yt=ct(gt);e.texStorage2D(n.TEXTURE_2D,Ut,Bt,yt.width,yt.height)}At&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Wt,gt)}else e.texImage2D(n.TEXTURE_2D,0,Bt,Ct,Wt,gt);p(w)&&f(et),rt.__version=X.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function H(R,w,J){if(w.image.length!==6)return;const et=Pt(R,w),ht=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+J);const X=i.get(ht);if(ht.version!==X.__version||et===!0){e.activeTexture(n.TEXTURE0+J);const rt=se.getPrimaries(se.workingColorSpace),ut=w.colorSpace===Di?null:se.getPrimaries(w.colorSpace),Mt=w.colorSpace===Di||rt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const St=w.isCompressedTexture||w.image[0].isCompressedTexture,gt=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let vt=0;vt<6;vt++)!St&&!gt?Ct[vt]=_(w.image[vt],!0,s.maxCubemapSize):Ct[vt]=gt?w.image[vt].image:w.image[vt],Ct[vt]=st(w,Ct[vt]);const Wt=Ct[0],Bt=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),qt=y(w.internalFormat,Bt,Lt,w.colorSpace),Q=w.isVideoTexture!==!0,wt=X.__version===void 0||et===!0,At=ht.dataReady;let Ut=T(w,Wt);Tt(n.TEXTURE_CUBE_MAP,w);let yt;if(St){Q&&wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,qt,Wt.width,Wt.height);for(let vt=0;vt<6;vt++){yt=Ct[vt].mipmaps;for(let zt=0;zt<yt.length;zt++){const $t=yt[zt];w.format!==zn?Bt!==null?Q?At&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt,0,0,$t.width,$t.height,Bt,$t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt,qt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt,0,0,$t.width,$t.height,Bt,Lt,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt,qt,$t.width,$t.height,0,Bt,Lt,$t.data)}}}else{if(yt=w.mipmaps,Q&&wt){yt.length>0&&Ut++;const vt=ct(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,qt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(gt){Q?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Ct[vt].width,Ct[vt].height,Bt,Lt,Ct[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,qt,Ct[vt].width,Ct[vt].height,0,Bt,Lt,Ct[vt].data);for(let zt=0;zt<yt.length;zt++){const pe=yt[zt].image[vt].image;Q?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt+1,0,0,pe.width,pe.height,Bt,Lt,pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt+1,qt,pe.width,pe.height,0,Bt,Lt,pe.data)}}else{Q?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Bt,Lt,Ct[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,qt,Bt,Lt,Ct[vt]);for(let zt=0;zt<yt.length;zt++){const $t=yt[zt];Q?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt+1,0,0,Bt,Lt,$t.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,zt+1,qt,Bt,Lt,$t.image[vt])}}}p(w)&&f(n.TEXTURE_CUBE_MAP),X.__version=ht.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function lt(R,w,J,et,ht,X){const rt=r.convert(J.format,J.colorSpace),ut=r.convert(J.type),Mt=y(J.internalFormat,rt,ut,J.colorSpace),St=i.get(w),gt=i.get(J);if(gt.__renderTarget=w,!St.__hasExternalTextures){const Ct=Math.max(1,w.width>>X),Wt=Math.max(1,w.height>>X);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,X,Mt,Ct,Wt,w.depth,0,rt,ut,null):e.texImage2D(ht,X,Mt,Ct,Wt,0,rt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),F(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,ht,gt.__webglTexture,0,j(w)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,ht,gt.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function z(R,w,J){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){const et=w.depthTexture,ht=et&&et.isDepthTexture?et.type:null,X=x(w.stencilBuffer,ht),rt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=j(w);F(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,X,w.width,w.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,X,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,X,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,R)}else{const et=w.textures;for(let ht=0;ht<et.length;ht++){const X=et[ht],rt=r.convert(X.format,X.colorSpace),ut=r.convert(X.type),Mt=y(X.internalFormat,rt,ut,X.colorSpace),St=j(w);J&&F(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,Mt,w.width,w.height):F(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,Mt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=i.get(w.depthTexture);et.__renderTarget=w,(!et.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);const ht=et.__webglTexture,X=j(w);if(w.depthTexture.format===eo)F(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ht,0);else if(w.depthTexture.format===no)F(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function L(R){const w=i.get(R),J=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const et=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),et){const ht=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,et.removeEventListener("dispose",ht)};et.addEventListener("dispose",ht),w.__depthDisposeCallback=ht}w.__boundDepthTexture=et}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");const et=R.texture.mipmaps;et&&et.length>0?K(w.__webglFramebuffer[0],R):K(w.__webglFramebuffer,R)}else if(J){w.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[et]),w.__webglDepthbuffer[et]===void 0)w.__webglDepthbuffer[et]=n.createRenderbuffer(),z(w.__webglDepthbuffer[et],R,!1);else{const ht=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=w.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,X)}}else{const et=R.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),z(w.__webglDepthbuffer,R,!1);else{const ht=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function E(R,w,J){const et=i.get(R);w!==void 0&&lt(et.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&L(R)}function v(R){const w=R.texture,J=i.get(R),et=i.get(w);R.addEventListener("dispose",C);const ht=R.textures,X=R.isWebGLCubeRenderTarget===!0,rt=ht.length>1;if(rt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=w.version,o.memory.textures++),X){J.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer[ut]=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)J.__webglFramebuffer[ut][Mt]=n.createFramebuffer()}else J.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)J.__webglFramebuffer[ut]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(rt)for(let ut=0,Mt=ht.length;ut<Mt;ut++){const St=i.get(ht[ut]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&F(R)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ut=0;ut<ht.length;ut++){const Mt=ht[ut];J.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[ut]);const St=r.convert(Mt.format,Mt.colorSpace),gt=r.convert(Mt.type),Ct=y(Mt.internalFormat,St,gt,Mt.colorSpace,R.isXRRenderTarget===!0),Wt=j(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Ct,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,J.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),z(J.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),Tt(n.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)lt(J.__webglFramebuffer[ut][Mt],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Mt);else lt(J.__webglFramebuffer[ut],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);p(w)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(rt){for(let ut=0,Mt=ht.length;ut<Mt;ut++){const St=ht[ut],gt=i.get(St);let Ct=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ct=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,gt.__webglTexture),Tt(Ct,St),lt(J.__webglFramebuffer,R,St,n.COLOR_ATTACHMENT0+ut,Ct,0),p(St)&&f(Ct)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,et.__webglTexture),Tt(ut,w),w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)lt(J.__webglFramebuffer[Mt],R,w,n.COLOR_ATTACHMENT0,ut,Mt);else lt(J.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,ut,0);p(w)&&f(ut),e.unbindTexture()}R.depthBuffer&&L(R)}function P(R){const w=R.textures;for(let J=0,et=w.length;J<et;J++){const ht=w[J];if(p(ht)){const X=M(R),rt=i.get(ht).__webglTexture;e.bindTexture(X,rt),f(X),e.unbindTexture()}}}const N=[],k=[];function G(R){if(R.samples>0){if(F(R)===!1){const w=R.textures,J=R.width,et=R.height;let ht=n.COLOR_BUFFER_BIT;const X=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=i.get(R),ut=w.length>1;if(ut)for(let St=0;St<w.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer);const Mt=R.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let St=0;St<w.length;St++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,rt.__webglColorRenderbuffer[St]);const gt=i.get(w[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,J,et,0,0,J,et,ht,n.NEAREST),l===!0&&(N.length=0,k.length=0,N.push(n.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.resolveDepthBuffer===!1&&(N.push(X),k.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,N))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let St=0;St<w.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,rt.__webglColorRenderbuffer[St]);const gt=i.get(w[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function j(R){return Math.min(s.maxSamples,R.samples)}function F(R){const w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Y(R){const w=o.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function st(R,w){const J=R.colorSpace,et=R.format,ht=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==lr&&J!==Di&&(se.getTransfer(J)===he?(et!==zn||ht!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),w}function ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=tt,this.setTextureCube=nt,this.rebindTextures=E,this.setupRenderTarget=v,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=L,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=F}function Gv(n,t){function e(i,s=Di){let r;const o=se.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===Hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_f)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mf)return n.BYTE;if(i===gf)return n.SHORT;if(i===Qr)return n.UNSIGNED_SHORT;if(i===kc)return n.INT;if(i===hs)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===vo)return n.HALF_FLOAT;if(i===xf)return n.ALPHA;if(i===Mf)return n.RGB;if(i===zn)return n.RGBA;if(i===eo)return n.DEPTH_COMPONENT;if(i===no)return n.DEPTH_STENCIL;if(i===yf)return n.RED;if(i===Gc)return n.RED_INTEGER;if(i===bf)return n.RG;if(i===Wc)return n.RG_INTEGER;if(i===Xc)return n.RGBA_INTEGER;if(i===la||i===ca||i===ha||i===ua)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wl||i===Xl||i===ql||i===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===$l||i===Kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===$l)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Zl||i===Jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Zl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ql)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ac)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uc||i===fc||i===dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===uc)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pc||i===mc||i===gc||i===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===to?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xv=`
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

}`;class qv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Of(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new xi({vertexShader:Wv,fragmentShader:Xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yv extends vs{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,m=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",p=new qv,f={},M=e.getContextAttributes();let y=null,x=null;const T=[],A=[],C=new bt;let I=null;const b=new ln;b.viewport=new fe;const S=new ln;S.viewport=new fe;const O=[b,S],B=new f1;let Z=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let H=T[U];return H===void 0&&(H=new rl,T[U]=H),H.getTargetRaySpace()},this.getControllerGrip=function(U){let H=T[U];return H===void 0&&(H=new rl,T[U]=H),H.getGripSpace()},this.getHand=function(U){let H=T[U];return H===void 0&&(H=new rl,T[U]=H),H.getHandSpace()};function W(U){const H=A.indexOf(U.inputSource);if(H===-1)return;const lt=T[H];lt!==void 0&&(lt.update(U.inputSource,U.frame,c||o),lt.dispatchEvent({type:U.type,data:U.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",tt);for(let U=0;U<T.length;U++){const H=A[U];H!==null&&(A[U]=null,T[U].disconnect(H))}Z=null,it=null,p.reset();for(const U in f)delete f[U];t.setRenderTarget(y),d=null,m=null,h=null,s=null,x=null,$.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,z=null,K=null;M.depth&&(K=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=M.stencil?no:eo,z=M.stencil?to:hs);const L={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};h=this.getBinding(),m=h.createProjectionLayer(L),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),x=new fs(m.textureWidth,m.textureHeight,{format:zn,type:Kn,depthTexture:new Nf(m.textureWidth,m.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const lt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new fs(d.framebufferWidth,d.framebufferHeight,{format:zn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(U){for(let H=0;H<U.removed.length;H++){const lt=U.removed[H],z=A.indexOf(lt);z>=0&&(A[z]=null,T[z].disconnect(lt))}for(let H=0;H<U.added.length;H++){const lt=U.added[H];let z=A.indexOf(lt);if(z===-1){for(let L=0;L<T.length;L++)if(L>=A.length){A.push(lt),z=L;break}else if(A[L]===null){A[L]=lt,z=L;break}if(z===-1)break}const K=T[z];K&&K.connect(lt)}}const nt=new q,pt=new q;function mt(U,H,lt){nt.setFromMatrixPosition(H.matrixWorld),pt.setFromMatrixPosition(lt.matrixWorld);const z=nt.distanceTo(pt),K=H.projectionMatrix.elements,L=lt.projectionMatrix.elements,E=K[14]/(K[10]-1),v=K[14]/(K[10]+1),P=(K[9]+1)/K[5],N=(K[9]-1)/K[5],k=(K[8]-1)/K[0],G=(L[8]+1)/L[0],j=E*k,F=E*G,Y=z/(-k+G),st=Y*-k;if(H.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(st),U.translateZ(Y),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),K[10]===-1)U.projectionMatrix.copy(H.projectionMatrix),U.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const ct=E+Y,R=v+Y,w=j-st,J=F+(z-st),et=P*v/R*ct,ht=N*v/R*ct;U.projectionMatrix.makePerspective(w,J,et,ht,ct,R),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function _t(U,H){H===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(H.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let H=U.near,lt=U.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(lt=p.depthFar)),B.near=S.near=b.near=H,B.far=S.far=b.far=lt,(Z!==B.near||it!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),Z=B.near,it=B.far),B.layers.mask=U.layers.mask|6,b.layers.mask=B.layers.mask&3,S.layers.mask=B.layers.mask&5;const z=U.parent,K=B.cameras;_t(B,z);for(let L=0;L<K.length;L++)_t(K[L],z);K.length===2?mt(B,b,S):B.projectionMatrix.copy(b.projectionMatrix),Tt(U,B,z)};function Tt(U,H,lt){lt===null?U.matrix.copy(H.matrixWorld):(U.matrix.copy(lt.matrixWorld),U.matrix.invert(),U.matrix.multiply(H.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(H.projectionMatrix),U.projectionMatrixInverse.copy(H.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=io*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(m===null&&d===null))return l},this.setFoveation=function(U){l=U,m!==null&&(m.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(U){return f[U]};let Pt=null;function xt(U,H){if(u=H.getViewerPose(c||o),g=H,u!==null){const lt=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let z=!1;lt.length!==B.cameras.length&&(B.cameras.length=0,z=!0);for(let v=0;v<lt.length;v++){const P=lt[v];let N=null;if(d!==null)N=d.getViewport(P);else{const G=h.getViewSubImage(m,P);N=G.viewport,v===0&&(t.setRenderTargetTextures(x,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(x))}let k=O[v];k===void 0&&(k=new ln,k.layers.enable(v),k.viewport=new fe,O[v]=k),k.matrix.fromArray(P.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(P.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(N.x,N.y,N.width,N.height),v===0&&(B.matrix.copy(k.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),z===!0&&B.cameras.push(k)}const K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const v=h.getDepthInformation(lt[0]);v&&v.isValid&&v.texture&&p.init(v,s.renderState)}if(K&&K.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let v=0;v<lt.length;v++){const P=lt[v].camera;if(P){let N=f[P];N||(N=new Of,f[P]=N);const k=h.getCameraImage(P);N.sourceTexture=k}}}}for(let lt=0;lt<T.length;lt++){const z=A[lt],K=T[lt];z!==null&&K!==void 0&&K.update(z,H,c||o)}Pt&&Pt(U,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}const $=new Kf;$.setAnimationLoop(xt),this.setAnimationLoop=function(U){Pt=U},this.dispose=function(){}}}const es=new kn,jv=new me;function $v(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Rf(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,M,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f)):f.isMeshStandardMaterial?(r(p,f),m(p,f),f.isMeshPhysicalMaterial&&d(p,f,x)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),_(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,M,y):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===cn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===cn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const M=t.get(f),y=M.envMap,x=M.envMapRotation;y&&(p.envMap.value=y,es.copy(x),es.x*=-1,es.y*=-1,es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),p.envMapRotation.value.setFromMatrix4(jv.makeRotationFromEuler(es)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,M,y){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*M,p.scale.value=y*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function m(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,M){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){const M=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Kv(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const x=y.program;i.uniformBlockBinding(M,x)}function c(M,y){let x=s[M.id];x===void 0&&(g(M),x=u(M),s[M.id]=x,M.addEventListener("dispose",p));const T=y.program;i.updateUBOMapping(M,T);const A=t.render.frame;r[M.id]!==A&&(m(M),r[M.id]=A)}function u(M){const y=h();M.__bindingPointIndex=y;const x=n.createBuffer(),T=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(M){const y=s[M.id],x=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,C=x.length;A<C;A++){const I=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,S=I.length;b<S;b++){const O=I[b];if(d(O,A,b,T)===!0){const B=O.__offset,Z=Array.isArray(O.value)?O.value:[O.value];let it=0;for(let W=0;W<Z.length;W++){const V=Z[W],tt=_(V);typeof V=="number"||typeof V=="boolean"?(O.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,B+it,O.__data)):V.isMatrix3?(O.__data[0]=V.elements[0],O.__data[1]=V.elements[1],O.__data[2]=V.elements[2],O.__data[3]=0,O.__data[4]=V.elements[3],O.__data[5]=V.elements[4],O.__data[6]=V.elements[5],O.__data[7]=0,O.__data[8]=V.elements[6],O.__data[9]=V.elements[7],O.__data[10]=V.elements[8],O.__data[11]=0):(V.toArray(O.__data,it),it+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,y,x,T){const A=M.value,C=y+"_"+x;if(T[C]===void 0)return typeof A=="number"||typeof A=="boolean"?T[C]=A:T[C]=A.clone(),!0;{const I=T[C];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return T[C]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(M){const y=M.uniforms;let x=0;const T=16;for(let C=0,I=y.length;C<I;C++){const b=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,O=b.length;S<O;S++){const B=b[S],Z=Array.isArray(B.value)?B.value:[B.value];for(let it=0,W=Z.length;it<W;it++){const V=Z[it],tt=_(V),nt=x%T,pt=nt%tt.boundary,mt=nt+pt;x+=pt,mt!==0&&T-mt<tt.storage&&(x+=T-mt),B.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=tt.storage}}}const A=x%T;return A>0&&(x+=T-A),M.__size=x,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function p(M){const y=M.target;y.removeEventListener("dispose",p);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}class ch{constructor(t={}){const{canvas:e=j0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,f=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=en;let A=0,C=0,I=null,b=-1,S=null;const O=new fe,B=new fe;let Z=null;const it=new Jt(0);let W=0,V=e.width,tt=e.height,nt=1,pt=null,mt=null;const _t=new fe(0,0,V,tt),Tt=new fe(0,0,V,tt);let Pt=!1;const xt=new Zc;let $=!1,U=!1;const H=new me,lt=new q,z=new fe,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let L=!1;function E(){return I===null?nt:1}let v=i;function P(D,ot){return e.getContext(D,ot)}try{const D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zc}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",yt,!1),v===null){const ot="webgl2";if(v=P(ot,D),v===null)throw P(ot)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let N,k,G,j,F,Y,st,ct,R,w,J,et,ht,X,rt,ut,Mt,St,gt,Ct,Wt,Bt,Lt,qt;function Q(){N=new a2(v),N.init(),Bt=new Gv(v,N),k=new t2(v,N,t,Bt),G=new Hv(v,N),k.reversedDepthBuffer&&m&&G.buffers.depth.setReversed(!0),j=new h2(v),F=new Cv,Y=new Vv(v,N,G,F,k,Bt,j),st=new n2(x),ct=new o2(x),R=new g1(v),Lt=new J_(v,R),w=new l2(v,R,j,Lt),J=new f2(v,w,R,j),gt=new u2(v,k,Y),ut=new e2(F),et=new Av(x,st,ct,N,k,Lt,ut),ht=new $v(x,F),X=new Pv,rt=new Ov(N),St=new Z_(x,st,ct,G,J,d,l),Mt=new Bv(x,J,k),qt=new Kv(v,j,k,G),Ct=new Q_(v,N,j),Wt=new c2(v,N,j),j.programs=et.programs,x.capabilities=k,x.extensions=N,x.properties=F,x.renderLists=X,x.shadowMap=Mt,x.state=G,x.info=j}Q();const wt=new Yv(x,v);this.xr=wt,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){const D=N.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=N.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(D){D!==void 0&&(nt=D,this.setSize(V,tt,!1))},this.getSize=function(D){return D.set(V,tt)},this.setSize=function(D,ot,ft=!0){if(wt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=D,tt=ot,e.width=Math.floor(D*nt),e.height=Math.floor(ot*nt),ft===!0&&(e.style.width=D+"px",e.style.height=ot+"px"),this.setViewport(0,0,D,ot)},this.getDrawingBufferSize=function(D){return D.set(V*nt,tt*nt).floor()},this.setDrawingBufferSize=function(D,ot,ft){V=D,tt=ot,nt=ft,e.width=Math.floor(D*ft),e.height=Math.floor(ot*ft),this.setViewport(0,0,D,ot)},this.getCurrentViewport=function(D){return D.copy(O)},this.getViewport=function(D){return D.copy(_t)},this.setViewport=function(D,ot,ft,dt){D.isVector4?_t.set(D.x,D.y,D.z,D.w):_t.set(D,ot,ft,dt),G.viewport(O.copy(_t).multiplyScalar(nt).round())},this.getScissor=function(D){return D.copy(Tt)},this.setScissor=function(D,ot,ft,dt){D.isVector4?Tt.set(D.x,D.y,D.z,D.w):Tt.set(D,ot,ft,dt),G.scissor(B.copy(Tt).multiplyScalar(nt).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(D){G.setScissorTest(Pt=D)},this.setOpaqueSort=function(D){pt=D},this.setTransparentSort=function(D){mt=D},this.getClearColor=function(D){return D.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(D=!0,ot=!0,ft=!0){let dt=0;if(D){let at=!1;if(I!==null){const Et=I.texture.format;at=Et===Xc||Et===Wc||Et===Gc}if(at){const Et=I.texture.type,It=Et===Kn||Et===hs||Et===Qr||Et===to||Et===Hc||Et===Vc,Ft=St.getClearColor(),Nt=St.getClearAlpha(),Xt=Ft.r,Yt=Ft.g,Ht=Ft.b;It?(g[0]=Xt,g[1]=Yt,g[2]=Ht,g[3]=Nt,v.clearBufferuiv(v.COLOR,0,g)):(_[0]=Xt,_[1]=Yt,_[2]=Ht,_[3]=Nt,v.clearBufferiv(v.COLOR,0,_))}else dt|=v.COLOR_BUFFER_BIT}ot&&(dt|=v.DEPTH_BUFFER_BIT),ft&&(dt|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),St.dispose(),X.dispose(),rt.dispose(),F.dispose(),st.dispose(),ct.dispose(),J.dispose(),Lt.dispose(),qt.dispose(),et.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Vn),wt.removeEventListener("sessionend",wh),ji.stop()};function At(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const D=j.autoReset,ot=Mt.enabled,ft=Mt.autoUpdate,dt=Mt.needsUpdate,at=Mt.type;Q(),j.autoReset=D,Mt.enabled=ot,Mt.autoUpdate=ft,Mt.needsUpdate=dt,Mt.type=at}function yt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function vt(D){const ot=D.target;ot.removeEventListener("dispose",vt),zt(ot)}function zt(D){$t(D),F.remove(D)}function $t(D){const ot=F.get(D).programs;ot!==void 0&&(ot.forEach(function(ft){et.releaseProgram(ft)}),D.isShaderMaterial&&et.releaseShaderCache(D))}this.renderBufferDirect=function(D,ot,ft,dt,at,Et){ot===null&&(ot=K);const It=at.isMesh&&at.matrixWorld.determinant()<0,Ft=Cd(D,ot,ft,dt,at);G.setMaterial(dt,It);let Nt=ft.index,Xt=1;if(dt.wireframe===!0){if(Nt=w.getWireframeAttribute(ft),Nt===void 0)return;Xt=2}const Yt=ft.drawRange,Ht=ft.attributes.position;let ee=Yt.start*Xt,ce=(Yt.start+Yt.count)*Xt;Et!==null&&(ee=Math.max(ee,Et.start*Xt),ce=Math.min(ce,(Et.start+Et.count)*Xt)),Nt!==null?(ee=Math.max(ee,0),ce=Math.min(ce,Nt.count)):Ht!=null&&(ee=Math.max(ee,0),ce=Math.min(ce,Ht.count));const Se=ce-ee;if(Se<0||Se===1/0)return;Lt.setup(at,dt,Ft,ft,Nt);let ge,de=Ct;if(Nt!==null&&(ge=R.get(Nt),de=Wt,de.setIndex(ge)),at.isMesh)dt.wireframe===!0?(G.setLineWidth(dt.wireframeLinewidth*E()),de.setMode(v.LINES)):de.setMode(v.TRIANGLES);else if(at.isLine){let Gt=dt.linewidth;Gt===void 0&&(Gt=1),G.setLineWidth(Gt*E()),at.isLineSegments?de.setMode(v.LINES):at.isLineLoop?de.setMode(v.LINE_LOOP):de.setMode(v.LINE_STRIP)}else at.isPoints?de.setMode(v.POINTS):at.isSprite&&de.setMode(v.TRIANGLES);if(at.isBatchedMesh)if(at._multiDrawInstances!==null)ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount,at._multiDrawInstances);else if(N.get("WEBGL_multi_draw"))de.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{const Gt=at._multiDrawStarts,xe=at._multiDrawCounts,ne=at._multiDrawCount,hn=Nt?R.get(Nt).bytesPerElement:1,ys=F.get(dt).currentProgram.getUniforms();for(let un=0;un<ne;un++)ys.setValue(v,"_gl_DrawID",un),de.render(Gt[un]/hn,xe[un])}else if(at.isInstancedMesh)de.renderInstances(ee,Se,at.count);else if(ft.isInstancedBufferGeometry){const Gt=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,xe=Math.min(ft.instanceCount,Gt);de.renderInstances(ee,Se,xe)}else de.render(ee,Se)};function pe(D,ot,ft){D.transparent===!0&&D.side===mn&&D.forceSinglePass===!1?(D.side=cn,D.needsUpdate=!0,Mo(D,ot,ft),D.side=Bi,D.needsUpdate=!0,Mo(D,ot,ft),D.side=mn):Mo(D,ot,ft)}this.compile=function(D,ot,ft=null){ft===null&&(ft=D),f=rt.get(ft),f.init(ot),y.push(f),ft.traverseVisible(function(at){at.isLight&&at.layers.test(ot.layers)&&(f.pushLight(at),at.castShadow&&f.pushShadow(at))}),D!==ft&&D.traverseVisible(function(at){at.isLight&&at.layers.test(ot.layers)&&(f.pushLight(at),at.castShadow&&f.pushShadow(at))}),f.setupLights();const dt=new Set;return D.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;const Et=at.material;if(Et)if(Array.isArray(Et))for(let It=0;It<Et.length;It++){const Ft=Et[It];pe(Ft,ft,at),dt.add(Ft)}else pe(Et,ft,at),dt.add(Et)}),f=y.pop(),dt},this.compileAsync=function(D,ot,ft=null){const dt=this.compile(D,ot,ft);return new Promise(at=>{function Et(){if(dt.forEach(function(It){F.get(It).currentProgram.isReady()&&dt.delete(It)}),dt.size===0){at(D);return}setTimeout(Et,10)}N.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let oe=null;function ti(D){oe&&oe(D)}function Vn(){ji.stop()}function wh(){ji.start()}const ji=new Kf;ji.setAnimationLoop(ti),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(D){oe=D,wt.setAnimationLoop(D),D===null?ji.stop():ji.start()},wt.addEventListener("sessionstart",Vn),wt.addEventListener("sessionend",wh),this.render=function(D,ot){if(ot!==void 0&&ot.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ot.parent===null&&ot.matrixWorldAutoUpdate===!0&&ot.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(ot),ot=wt.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,ot,I),f=rt.get(D,y.length),f.init(ot),y.push(f),H.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),xt.setFromProjectionMatrix(H,jn,ot.reversedDepth),U=this.localClippingEnabled,$=ut.init(this.clippingPlanes,U),p=X.get(D,M.length),p.init(),M.push(p),wt.enabled===!0&&wt.isPresenting===!0){const Et=x.xr.getDepthSensingMesh();Et!==null&&Na(Et,ot,-1/0,x.sortObjects)}Na(D,ot,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(pt,mt),L=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,L&&St.addToRenderList(p,D),this.info.render.frame++,$===!0&&ut.beginShadows();const ft=f.state.shadowsArray;Mt.render(ft,D,ot),$===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const dt=p.opaque,at=p.transmissive;if(f.setupLights(),ot.isArrayCamera){const Et=ot.cameras;if(at.length>0)for(let It=0,Ft=Et.length;It<Ft;It++){const Nt=Et[It];Th(dt,at,D,Nt)}L&&St.render(D);for(let It=0,Ft=Et.length;It<Ft;It++){const Nt=Et[It];Eh(p,D,Nt,Nt.viewport)}}else at.length>0&&Th(dt,at,D,ot),L&&St.render(D),Eh(p,D,ot);I!==null&&C===0&&(Y.updateMultisampleRenderTarget(I),Y.updateRenderTargetMipmap(I)),D.isScene===!0&&D.onAfterRender(x,D,ot),Lt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(f=y[y.length-1],$===!0&&ut.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Na(D,ot,ft,dt){if(D.visible===!1)return;if(D.layers.test(ot.layers)){if(D.isGroup)ft=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ot);else if(D.isLight)f.pushLight(D),D.castShadow&&f.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||xt.intersectsSprite(D)){dt&&z.setFromMatrixPosition(D.matrixWorld).applyMatrix4(H);const It=J.update(D),Ft=D.material;Ft.visible&&p.push(D,It,Ft,ft,z.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||xt.intersectsObject(D))){const It=J.update(D),Ft=D.material;if(dt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),z.copy(D.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),z.copy(It.boundingSphere.center)),z.applyMatrix4(D.matrixWorld).applyMatrix4(H)),Array.isArray(Ft)){const Nt=It.groups;for(let Xt=0,Yt=Nt.length;Xt<Yt;Xt++){const Ht=Nt[Xt],ee=Ft[Ht.materialIndex];ee&&ee.visible&&p.push(D,It,ee,ft,z.z,Ht)}}else Ft.visible&&p.push(D,It,Ft,ft,z.z,null)}}const Et=D.children;for(let It=0,Ft=Et.length;It<Ft;It++)Na(Et[It],ot,ft,dt)}function Eh(D,ot,ft,dt){const at=D.opaque,Et=D.transmissive,It=D.transparent;f.setupLightsView(ft),$===!0&&ut.setGlobalState(x.clippingPlanes,ft),dt&&G.viewport(O.copy(dt)),at.length>0&&xo(at,ot,ft),Et.length>0&&xo(Et,ot,ft),It.length>0&&xo(It,ot,ft),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function Th(D,ot,ft,dt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[dt.id]===void 0&&(f.state.transmissionRenderTarget[dt.id]=new fs(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")||N.has("EXT_color_buffer_float")?vo:Kn,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const Et=f.state.transmissionRenderTarget[dt.id],It=dt.viewport||O;Et.setSize(It.z*x.transmissionResolutionScale,It.w*x.transmissionResolutionScale);const Ft=x.getRenderTarget(),Nt=x.getActiveCubeFace(),Xt=x.getActiveMipmapLevel();x.setRenderTarget(Et),x.getClearColor(it),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),L&&St.render(ft);const Yt=x.toneMapping;x.toneMapping=Oi;const Ht=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),f.setupLightsView(dt),$===!0&&ut.setGlobalState(x.clippingPlanes,dt),xo(D,ft,dt),Y.updateMultisampleRenderTarget(Et),Y.updateRenderTargetMipmap(Et),N.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let ce=0,Se=ot.length;ce<Se;ce++){const ge=ot[ce],de=ge.object,Gt=ge.geometry,xe=ge.material,ne=ge.group;if(xe.side===mn&&de.layers.test(dt.layers)){const hn=xe.side;xe.side=cn,xe.needsUpdate=!0,Ah(de,ft,dt,Gt,xe,ne),xe.side=hn,xe.needsUpdate=!0,ee=!0}}ee===!0&&(Y.updateMultisampleRenderTarget(Et),Y.updateRenderTargetMipmap(Et))}x.setRenderTarget(Ft,Nt,Xt),x.setClearColor(it,W),Ht!==void 0&&(dt.viewport=Ht),x.toneMapping=Yt}function xo(D,ot,ft){const dt=ot.isScene===!0?ot.overrideMaterial:null;for(let at=0,Et=D.length;at<Et;at++){const It=D[at],Ft=It.object,Nt=It.geometry,Xt=It.group;let Yt=It.material;Yt.allowOverride===!0&&dt!==null&&(Yt=dt),Ft.layers.test(ft.layers)&&Ah(Ft,ot,ft,Nt,Yt,Xt)}}function Ah(D,ot,ft,dt,at,Et){D.onBeforeRender(x,ot,ft,dt,at,Et),D.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),at.onBeforeRender(x,ot,ft,dt,D,Et),at.transparent===!0&&at.side===mn&&at.forceSinglePass===!1?(at.side=cn,at.needsUpdate=!0,x.renderBufferDirect(ft,ot,dt,at,D,Et),at.side=Bi,at.needsUpdate=!0,x.renderBufferDirect(ft,ot,dt,at,D,Et),at.side=mn):x.renderBufferDirect(ft,ot,dt,at,D,Et),D.onAfterRender(x,ot,ft,dt,at,Et)}function Mo(D,ot,ft){ot.isScene!==!0&&(ot=K);const dt=F.get(D),at=f.state.lights,Et=f.state.shadowsArray,It=at.state.version,Ft=et.getParameters(D,at.state,Et,ot,ft),Nt=et.getProgramCacheKey(Ft);let Xt=dt.programs;dt.environment=D.isMeshStandardMaterial?ot.environment:null,dt.fog=ot.fog,dt.envMap=(D.isMeshStandardMaterial?ct:st).get(D.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&D.envMap===null?ot.environmentRotation:D.envMapRotation,Xt===void 0&&(D.addEventListener("dispose",vt),Xt=new Map,dt.programs=Xt);let Yt=Xt.get(Nt);if(Yt!==void 0){if(dt.currentProgram===Yt&&dt.lightsStateVersion===It)return Rh(D,Ft),Yt}else Ft.uniforms=et.getUniforms(D),D.onBeforeCompile(Ft,x),Yt=et.acquireProgram(Ft,Nt),Xt.set(Nt,Yt),dt.uniforms=Ft.uniforms;const Ht=dt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ht.clippingPlanes=ut.uniform),Rh(D,Ft),dt.needsLights=Pd(D),dt.lightsStateVersion=It,dt.needsLights&&(Ht.ambientLightColor.value=at.state.ambient,Ht.lightProbe.value=at.state.probe,Ht.directionalLights.value=at.state.directional,Ht.directionalLightShadows.value=at.state.directionalShadow,Ht.spotLights.value=at.state.spot,Ht.spotLightShadows.value=at.state.spotShadow,Ht.rectAreaLights.value=at.state.rectArea,Ht.ltc_1.value=at.state.rectAreaLTC1,Ht.ltc_2.value=at.state.rectAreaLTC2,Ht.pointLights.value=at.state.point,Ht.pointLightShadows.value=at.state.pointShadow,Ht.hemisphereLights.value=at.state.hemi,Ht.directionalShadowMap.value=at.state.directionalShadowMap,Ht.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Ht.spotShadowMap.value=at.state.spotShadowMap,Ht.spotLightMatrix.value=at.state.spotLightMatrix,Ht.spotLightMap.value=at.state.spotLightMap,Ht.pointShadowMap.value=at.state.pointShadowMap,Ht.pointShadowMatrix.value=at.state.pointShadowMatrix),dt.currentProgram=Yt,dt.uniformsList=null,Yt}function Ch(D){if(D.uniformsList===null){const ot=D.currentProgram.getUniforms();D.uniformsList=fa.seqWithValue(ot.seq,D.uniforms)}return D.uniformsList}function Rh(D,ot){const ft=F.get(D);ft.outputColorSpace=ot.outputColorSpace,ft.batching=ot.batching,ft.batchingColor=ot.batchingColor,ft.instancing=ot.instancing,ft.instancingColor=ot.instancingColor,ft.instancingMorph=ot.instancingMorph,ft.skinning=ot.skinning,ft.morphTargets=ot.morphTargets,ft.morphNormals=ot.morphNormals,ft.morphColors=ot.morphColors,ft.morphTargetsCount=ot.morphTargetsCount,ft.numClippingPlanes=ot.numClippingPlanes,ft.numIntersection=ot.numClipIntersection,ft.vertexAlphas=ot.vertexAlphas,ft.vertexTangents=ot.vertexTangents,ft.toneMapping=ot.toneMapping}function Cd(D,ot,ft,dt,at){ot.isScene!==!0&&(ot=K),Y.resetTextureUnits();const Et=ot.fog,It=dt.isMeshStandardMaterial?ot.environment:null,Ft=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:lr,Nt=(dt.isMeshStandardMaterial?ct:st).get(dt.envMap||It),Xt=dt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,Yt=!!ft.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Ht=!!ft.morphAttributes.position,ee=!!ft.morphAttributes.normal,ce=!!ft.morphAttributes.color;let Se=Oi;dt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Se=x.toneMapping);const ge=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,de=ge!==void 0?ge.length:0,Gt=F.get(dt),xe=f.state.lights;if($===!0&&(U===!0||D!==S)){const $e=D===S&&dt.id===b;ut.setState(dt,D,$e)}let ne=!1;dt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==xe.state.version||Gt.outputColorSpace!==Ft||at.isBatchedMesh&&Gt.batching===!1||!at.isBatchedMesh&&Gt.batching===!0||at.isBatchedMesh&&Gt.batchingColor===!0&&at.colorTexture===null||at.isBatchedMesh&&Gt.batchingColor===!1&&at.colorTexture!==null||at.isInstancedMesh&&Gt.instancing===!1||!at.isInstancedMesh&&Gt.instancing===!0||at.isSkinnedMesh&&Gt.skinning===!1||!at.isSkinnedMesh&&Gt.skinning===!0||at.isInstancedMesh&&Gt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Gt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Gt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Gt.instancingMorph===!1&&at.morphTexture!==null||Gt.envMap!==Nt||dt.fog===!0&&Gt.fog!==Et||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ut.numPlanes||Gt.numIntersection!==ut.numIntersection)||Gt.vertexAlphas!==Xt||Gt.vertexTangents!==Yt||Gt.morphTargets!==Ht||Gt.morphNormals!==ee||Gt.morphColors!==ce||Gt.toneMapping!==Se||Gt.morphTargetsCount!==de)&&(ne=!0):(ne=!0,Gt.__version=dt.version);let hn=Gt.currentProgram;ne===!0&&(hn=Mo(dt,ot,at));let ys=!1,un=!1,Mr=!1;const Me=hn.getUniforms(),_n=Gt.uniforms;if(G.useProgram(hn.program)&&(ys=!0,un=!0,Mr=!0),dt.id!==b&&(b=dt.id,un=!0),ys||S!==D){G.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Me.setValue(v,"projectionMatrix",D.projectionMatrix),Me.setValue(v,"viewMatrix",D.matrixWorldInverse);const rn=Me.map.cameraPosition;rn!==void 0&&rn.setValue(v,lt.setFromMatrixPosition(D.matrixWorld)),k.logarithmicDepthBuffer&&Me.setValue(v,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Me.setValue(v,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,un=!0,Mr=!0)}if(at.isSkinnedMesh){Me.setOptional(v,at,"bindMatrix"),Me.setOptional(v,at,"bindMatrixInverse");const $e=at.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Me.setValue(v,"boneTexture",$e.boneTexture,Y))}at.isBatchedMesh&&(Me.setOptional(v,at,"batchingTexture"),Me.setValue(v,"batchingTexture",at._matricesTexture,Y),Me.setOptional(v,at,"batchingIdTexture"),Me.setValue(v,"batchingIdTexture",at._indirectTexture,Y),Me.setOptional(v,at,"batchingColorTexture"),at._colorsTexture!==null&&Me.setValue(v,"batchingColorTexture",at._colorsTexture,Y));const vn=ft.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&gt.update(at,ft,hn),(un||Gt.receiveShadow!==at.receiveShadow)&&(Gt.receiveShadow=at.receiveShadow,Me.setValue(v,"receiveShadow",at.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(_n.envMap.value=Nt,_n.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&ot.environment!==null&&(_n.envMapIntensity.value=ot.environmentIntensity),un&&(Me.setValue(v,"toneMappingExposure",x.toneMappingExposure),Gt.needsLights&&Rd(_n,Mr),Et&&dt.fog===!0&&ht.refreshFogUniforms(_n,Et),ht.refreshMaterialUniforms(_n,dt,nt,tt,f.state.transmissionRenderTarget[D.id]),fa.upload(v,Ch(Gt),_n,Y)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(fa.upload(v,Ch(Gt),_n,Y),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Me.setValue(v,"center",at.center),Me.setValue(v,"modelViewMatrix",at.modelViewMatrix),Me.setValue(v,"normalMatrix",at.normalMatrix),Me.setValue(v,"modelMatrix",at.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){const $e=dt.uniformsGroups;for(let rn=0,Oa=$e.length;rn<Oa;rn++){const $i=$e[rn];qt.update($i,hn),qt.bind($i,hn)}}return hn}function Rd(D,ot){D.ambientLightColor.needsUpdate=ot,D.lightProbe.needsUpdate=ot,D.directionalLights.needsUpdate=ot,D.directionalLightShadows.needsUpdate=ot,D.pointLights.needsUpdate=ot,D.pointLightShadows.needsUpdate=ot,D.spotLights.needsUpdate=ot,D.spotLightShadows.needsUpdate=ot,D.rectAreaLights.needsUpdate=ot,D.hemisphereLights.needsUpdate=ot}function Pd(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(D,ot,ft){const dt=F.get(D);dt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),F.get(D.texture).__webglTexture=ot,F.get(D.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ft,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,ot){const ft=F.get(D);ft.__webglFramebuffer=ot,ft.__useDefaultFramebuffer=ot===void 0};const Ld=v.createFramebuffer();this.setRenderTarget=function(D,ot=0,ft=0){I=D,A=ot,C=ft;let dt=!0,at=null,Et=!1,It=!1;if(D){const Nt=F.get(D);if(Nt.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(v.FRAMEBUFFER,null),dt=!1;else if(Nt.__webglFramebuffer===void 0)Y.setupRenderTarget(D);else if(Nt.__hasExternalTextures)Y.rebindTextures(D,F.get(D.texture).__webglTexture,F.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Ht=D.depthTexture;if(Nt.__boundDepthTexture!==Ht){if(Ht!==null&&F.has(Ht)&&(D.width!==Ht.image.width||D.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(D)}}const Xt=D.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(It=!0);const Yt=F.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Yt[ot])?at=Yt[ot][ft]:at=Yt[ot],Et=!0):D.samples>0&&Y.useMultisampledRTT(D)===!1?at=F.get(D).__webglMultisampledFramebuffer:Array.isArray(Yt)?at=Yt[ft]:at=Yt,O.copy(D.viewport),B.copy(D.scissor),Z=D.scissorTest}else O.copy(_t).multiplyScalar(nt).floor(),B.copy(Tt).multiplyScalar(nt).floor(),Z=Pt;if(ft!==0&&(at=Ld),G.bindFramebuffer(v.FRAMEBUFFER,at)&&dt&&G.drawBuffers(D,at),G.viewport(O),G.scissor(B),G.setScissorTest(Z),Et){const Nt=F.get(D.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Nt.__webglTexture,ft)}else if(It){const Nt=ot;for(let Xt=0;Xt<D.textures.length;Xt++){const Yt=F.get(D.textures[Xt]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+Xt,Yt.__webglTexture,ft,Nt)}}else if(D!==null&&ft!==0){const Nt=F.get(D.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Nt.__webglTexture,ft)}b=-1},this.readRenderTargetPixels=function(D,ot,ft,dt,at,Et,It,Ft=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=F.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt){G.bindFramebuffer(v.FRAMEBUFFER,Nt);try{const Xt=D.textures[Ft],Yt=Xt.format,Ht=Xt.type;if(!k.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!k.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ot>=0&&ot<=D.width-dt&&ft>=0&&ft<=D.height-at&&(D.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Ft),v.readPixels(ot,ft,dt,at,Bt.convert(Yt),Bt.convert(Ht),Et))}finally{const Xt=I!==null?F.get(I).__webglFramebuffer:null;G.bindFramebuffer(v.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(D,ot,ft,dt,at,Et,It,Ft=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=F.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(Nt=Nt[It]),Nt)if(ot>=0&&ot<=D.width-dt&&ft>=0&&ft<=D.height-at){G.bindFramebuffer(v.FRAMEBUFFER,Nt);const Xt=D.textures[Ft],Yt=Xt.format,Ht=Xt.type;if(!k.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!k.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,ee),v.bufferData(v.PIXEL_PACK_BUFFER,Et.byteLength,v.STREAM_READ),D.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Ft),v.readPixels(ot,ft,dt,at,Bt.convert(Yt),Bt.convert(Ht),0);const ce=I!==null?F.get(I).__webglFramebuffer:null;G.bindFramebuffer(v.FRAMEBUFFER,ce);const Se=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await $0(v,Se,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,ee),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,Et),v.deleteBuffer(ee),v.deleteSync(Se),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,ot=null,ft=0){const dt=Math.pow(2,-ft),at=Math.floor(D.image.width*dt),Et=Math.floor(D.image.height*dt),It=ot!==null?ot.x:0,Ft=ot!==null?ot.y:0;Y.setTexture2D(D,0),v.copyTexSubImage2D(v.TEXTURE_2D,ft,0,0,It,Ft,at,Et),G.unbindTexture()};const Dd=v.createFramebuffer(),Id=v.createFramebuffer();this.copyTextureToTexture=function(D,ot,ft=null,dt=null,at=0,Et=null){Et===null&&(at!==0?(ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=at,at=0):Et=0);let It,Ft,Nt,Xt,Yt,Ht,ee,ce,Se;const ge=D.isCompressedTexture?D.mipmaps[Et]:D.image;if(ft!==null)It=ft.max.x-ft.min.x,Ft=ft.max.y-ft.min.y,Nt=ft.isBox3?ft.max.z-ft.min.z:1,Xt=ft.min.x,Yt=ft.min.y,Ht=ft.isBox3?ft.min.z:0;else{const vn=Math.pow(2,-at);It=Math.floor(ge.width*vn),Ft=Math.floor(ge.height*vn),D.isDataArrayTexture?Nt=ge.depth:D.isData3DTexture?Nt=Math.floor(ge.depth*vn):Nt=1,Xt=0,Yt=0,Ht=0}dt!==null?(ee=dt.x,ce=dt.y,Se=dt.z):(ee=0,ce=0,Se=0);const de=Bt.convert(ot.format),Gt=Bt.convert(ot.type);let xe;ot.isData3DTexture?(Y.setTexture3D(ot,0),xe=v.TEXTURE_3D):ot.isDataArrayTexture||ot.isCompressedArrayTexture?(Y.setTexture2DArray(ot,0),xe=v.TEXTURE_2D_ARRAY):(Y.setTexture2D(ot,0),xe=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,ot.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,ot.unpackAlignment);const ne=v.getParameter(v.UNPACK_ROW_LENGTH),hn=v.getParameter(v.UNPACK_IMAGE_HEIGHT),ys=v.getParameter(v.UNPACK_SKIP_PIXELS),un=v.getParameter(v.UNPACK_SKIP_ROWS),Mr=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,ge.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ge.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Xt),v.pixelStorei(v.UNPACK_SKIP_ROWS,Yt),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Ht);const Me=D.isDataArrayTexture||D.isData3DTexture,_n=ot.isDataArrayTexture||ot.isData3DTexture;if(D.isDepthTexture){const vn=F.get(D),$e=F.get(ot),rn=F.get(vn.__renderTarget),Oa=F.get($e.__renderTarget);G.bindFramebuffer(v.READ_FRAMEBUFFER,rn.__webglFramebuffer),G.bindFramebuffer(v.DRAW_FRAMEBUFFER,Oa.__webglFramebuffer);for(let $i=0;$i<Nt;$i++)Me&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,F.get(D).__webglTexture,at,Ht+$i),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,F.get(ot).__webglTexture,Et,Se+$i)),v.blitFramebuffer(Xt,Yt,It,Ft,ee,ce,It,Ft,v.DEPTH_BUFFER_BIT,v.NEAREST);G.bindFramebuffer(v.READ_FRAMEBUFFER,null),G.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(at!==0||D.isRenderTargetTexture||F.has(D)){const vn=F.get(D),$e=F.get(ot);G.bindFramebuffer(v.READ_FRAMEBUFFER,Dd),G.bindFramebuffer(v.DRAW_FRAMEBUFFER,Id);for(let rn=0;rn<Nt;rn++)Me?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,vn.__webglTexture,at,Ht+rn):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,vn.__webglTexture,at),_n?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,$e.__webglTexture,Et,Se+rn):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,$e.__webglTexture,Et),at!==0?v.blitFramebuffer(Xt,Yt,It,Ft,ee,ce,It,Ft,v.COLOR_BUFFER_BIT,v.NEAREST):_n?v.copyTexSubImage3D(xe,Et,ee,ce,Se+rn,Xt,Yt,It,Ft):v.copyTexSubImage2D(xe,Et,ee,ce,Xt,Yt,It,Ft);G.bindFramebuffer(v.READ_FRAMEBUFFER,null),G.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else _n?D.isDataTexture||D.isData3DTexture?v.texSubImage3D(xe,Et,ee,ce,Se,It,Ft,Nt,de,Gt,ge.data):ot.isCompressedArrayTexture?v.compressedTexSubImage3D(xe,Et,ee,ce,Se,It,Ft,Nt,de,ge.data):v.texSubImage3D(xe,Et,ee,ce,Se,It,Ft,Nt,de,Gt,ge):D.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,Et,ee,ce,It,Ft,de,Gt,ge.data):D.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,Et,ee,ce,ge.width,ge.height,de,ge.data):v.texSubImage2D(v.TEXTURE_2D,Et,ee,ce,It,Ft,de,Gt,ge);v.pixelStorei(v.UNPACK_ROW_LENGTH,ne),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,hn),v.pixelStorei(v.UNPACK_SKIP_PIXELS,ys),v.pixelStorei(v.UNPACK_SKIP_ROWS,un),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Mr),Et===0&&ot.generateMipmaps&&v.generateMipmap(xe),G.unbindTexture()},this.initRenderTarget=function(D){F.get(D).__webglFramebuffer===void 0&&Y.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Y.setTextureCube(D,0):D.isData3DTexture?Y.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Y.setTexture2DArray(D,0):Y.setTexture2D(D,0),G.unbindTexture()},this.resetState=function(){A=0,C=0,I=null,G.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const er={plank:"Планкен",siding:"Сайдинг",brick:"Хауберк",timber:"Имитация бруса",metal:"Профлист",seam:"Фальц",stone:"Камень",pvc:"ПВХ",perforated:"С перфорацией",smooth:"Без перфорации",shingle:"Гибкая черепица",tile:"Металлочерепица"},Ml=[["Сосна","#edcc9d"],["Золотой дуб","#d99654"],["Лиственница","#c37c45"],["Тик","#ad6036"],["Орех","#865035"],["Венге","#4f362e"],["Белёный дуб","#e7dfd1"],["Песочный","#c3ae91"],["Серый дуб","#9e917f"],["Палисандр","#74402e"],["Графит","#48494a"],["Чёрный","#2a2827"]],Hs=[["Белый","#f5f4ed"],["Слоновая кость","#e4d7ba"],["Серебристый","#a4aaad"],["Серый","#6e7578"],["Антрацит","#393e44"],["Чёрный","#212328"],["Шоколад","#523932"],["Красное вино","#6b2935"],["Терракота","#a9492f"],["Мох","#355444"],["Синий","#344e65"],["Бежевый","#b39978"]],La={plank:Ml,timber:Ml,metal:Hs,seam:Hs,shingle:Hs,tile:Hs,siding:[["Пломбир","#f6f1e4"],["Сливки","#ebd6b1"],["Карамель","#c2a67d"],["Капучино","#997660"],["Каштан","#684234"],["Графит","#47484a"],["Облако","#d3d5d3"],["Дымка","#a5aba9"],["Халва","#c7b9aa"],["Фисташка","#a2ac85"],["Олива","#647062"],["Голубика","#627c8d"],["Брусника","#b02e30"],["Индиго","#344e7d"],["Морская волна","#238d86"],["Солнце","#e4bc45"],["Тыква","#c55c2b"],["Лазурь","#3b8cc2"]],brick:[["Песчаный кирпич","#d3ae80"],["Терракотовый кирпич","#b77553"],["Баварский кирпич","#985137"],["Красный кирпич","#9b432f"],["Обожжённый кирпич","#743e34"],["Кирпич мокко","#604137"],["Белый кирпич","#e2dfd8"],["Мраморный кирпич","#beb3a4"],["Бежевый кирпич","#ba9379"],["Серый кирпич","#959595"],["Графитовый кирпич","#545052"],["Кирпич антрацит","#363739"]],stone:[["Известняк","#d9caba"],["Песчаник","#b19b7f"],["Серый камень","#868380"],["Сланец","#5f5e5e"],["Гранит","#49474a"],["Базальт","#343334"]],pvc:[["Белый","#f8f8f3"],["Светло-серый","#abadaf"],["Серый","#707376"],["Антрацит","#35393b"],["Чёрный","#1d1f24"],["Шоколад","#49332d"],...Ml.slice(0,6)],perforated:Hs,smooth:Hs},Ec={facade:{title:"Фасад",icon:"facade"},roof:{title:"Кровля",icon:"roof",choices:["metal","seam","shingle","tile"]},windows:{title:"Окна",icon:"windows",choices:["pvc"],color:"Ламинация рам"},soffits:{title:"Софиты",icon:"soffits",choices:["perforated","smooth","plank"],color:"Цвет подшивки"},base:{title:"Цоколь",icon:"base",choices:["stone","brick"]},porch:{title:"Крыльцо",icon:"porch",choices:["timber"],color:"Цвет дерева"}},Tc={front:{title:"Фронтоны",choices:["plank","siding","brick","timber"]},side:{title:"Боковые стены",choices:["metal","siding","brick","timber"]}},Fi={front:["plank",1],side:["metal",4],uniform:!1,roof:["metal",4],windows:["pvc",3],soffits:["plank",1],base:["stone",2],porch:["timber",1],guard:!0,rail:!0,trim:!1},Zv={plank:1,siding:0,brick:2,timber:1,metal:4,seam:4,shingle:4,tile:4,stone:2,perforated:0,smooth:0};function vr(n){return n.uniform==="side"?{...n,front:n.side}:{...n,side:n.uniform?n.front:n.side}}const ls=([n,t])=>La[n][t][0],Zn=([n,t])=>La[n][t][1];function ed(n,t){const e=vr(n),i=s=>er[s[0]]+" · "+ls(s);return[[t.zones?.front||"Фронтоны",i(e.front)],[t.zones?.side||(t.inserts?"Боковые стены и вставки":"Боковые стены"),i(e.side)],["Кровля",i(e.roof)],["Снегозадержатели",e.guard?"Есть":"Нет"],["Ламинация окон",ls(e.windows)],["Наличники",e.trim?"В цвет окон":t.trim],["Софиты",i(e.soffits)],["Цоколь",i(e.base)],[e.carport==null?"Крыльцо":"Крыльцо и терраса",ls(e.porch)],[e.carport==null?"Ограждение крыльца":"Перила у ступеней",e.rail?"Есть":"Нет"],...e.carport==null?[]:[["Навес для автомобиля",e.carport?"Есть":"Нет"]]]}function ps(n){const t=Object.keys(er),e=Object.keys(Fi);return n.carport!=null&&e.push("carport"),e.map(i=>{const s=n[i];return i==="uniform"&&s==="side"?2:Array.isArray(s)?t.indexOf(s[0]).toString(36)+s[1].toString(36):Number(s)}).join("")}function Jv(n="",t=Fi){const e={...t};let i=0;if(n.length!==ps(t).length||!/^[0-9a-z]+$/.test(n))return null;for(const s in t)if(Array.isArray(t[s])){const r=Object.keys(er)[parseInt(n[i++],36)],o=parseInt(n[i++],36);if(!(Tc[s]||Ec[s]).choices.includes(r)||!La[r]?.[o])return null;e[s]=[r,o]}else{if(s==="uniform"&&n[i]==="2"){e[s]="side",i++;continue}if(!"01".includes(n[i]))return null;e[s]=n[i++]==="1"}return e}function yi(n=1234){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Hn(n,t=n){const e=document.createElement("canvas");return e.width=n,e.height=t,e}const Dr=(n,t,e,i,s=1)=>n.fillStyle="rgba("+[t,e,i,s].join(",")+")";function Hu(n,t,e,i){n.drawImage(t,0,0,n.canvas.width,n.canvas.height);const s=n.getImageData(0,0,n.canvas.width,n.canvas.height),r=s.data;for(let o=0;o<r.length;o+=4){const a=211+(r[o]*.32+r[o+1]*.6+r[o+2]*.08-e)*i;r[o]=r[o+1]=r[o+2]=a}n.putImageData(s,0,0)}function Qo(n,t,e){const i=n.getImageData(0,0,n.canvas.width,n.canvas.height),s=i.data;for(let r=0;r<s.length;r+=4){const o=(t()+t()-1)*e;for(let a=0;a<3;a++)s[r+a]+=o}n.putImageData(i,0,0)}function Qv(n,t){const i=Hn(1024),s=i.getContext("2d"),r=yi();if(s.fillStyle="#eee",s.fillRect(0,0,1024,1024),n==="plank"||n==="timber"||n==="grain"){if(n==="timber"&&(s.translate(0,1024),s.rotate(-Math.PI/2)),Hu(s,t.wood,101,1.63),n==="grain")return i;const o=1024/16;for(let a=0;a<1024;a+=o){const l=s.createLinearGradient(a,0,a+o,0);l.addColorStop(0,"rgba(24,12,8,.95)"),l.addColorStop(.025,"rgba(40,22,12,.7)"),l.addColorStop(.045,"rgba(68,55,28,.32)"),l.addColorStop(.075,"rgba(68,55,28,.035)"),l.addColorStop(.94,"rgba(68,55,28,0)"),l.addColorStop(.976,"rgba(255,255,255,.52)"),l.addColorStop(1,"rgba(37,25,15,.88)"),Dr(s,60,48,36,r()*.106),s.fillRect(a,0,o,1024),s.fillStyle=l,s.fillRect(a,0,o,1024)}}else if(n==="stone")Hu(s,t.stone,169,1.62);else if(n==="brick"||n==="sand"){const o=n==="sand";s.fillStyle=o?"#c5b9ab":"#514e4a",s.fillRect(0,0,1024,1024);const a=128,l=51.2;for(let c=0;c<20;c++)for(let u=-1;u<8;u++){const h=o?186+r()*66:148+r()*105,m=a*(u+c%2*.5),d=c*l;Dr(s,h+r()*8,h,h-r()*12),s.fillRect(m+1.6,d+2.7,a-3,l-3),Dr(s,255,255,255,.35),s.fillRect(m+1.6,d+l-2,a-3,1.7),Dr(s,0,0,0,.26),s.fillRect(m+1.6,d+2,a-3,3)}Qo(s,r,o?86:138)}else if(n==="tile"){for(let o=0;o<13;o++){const a=78.76923076923077,l=o*a,c=s.createLinearGradient(l,0,l+a,0);for(const[u,h]of[[0,"#757575"],[.11,"#fcfcfc"],[.46,"#dedede"],[.76,"#b1b1b1"],[.91,"#878787"],[1,"#686868"]])c.addColorStop(u,h);s.fillStyle=c,s.fillRect(l,0,a+1,1024)}for(let o=0;o<7;o++){const a=o*1024/7,l=s.createLinearGradient(0,a,0,a+1024/7);for(const[c,u]of[[0,"#080808c7"],[.12,"#0808084a"],[.44,"#08080810"],[.95,"#ffffff0d"],[1,"#ffffff45"]])l.addColorStop(c,u);s.fillStyle=l,s.fillRect(0,a,1024,1024/7+1)}Qo(s,r,16)}else if(n==="shingle"){s.fillStyle="#504f50",s.fillRect(0,0,1024,1024);for(let l=16;l>=-1;l--)for(let c=-1;c<8;c++){const u=128*(c+(l&1)*.5),h=l*64,m=183+r()*65;s.beginPath(),s.moveTo(u+2,h),s.lineTo(u+128-2,h),s.lineTo(u+128-2,h+64*.68),s.lineTo(u+128*.76,h+64*1.03),s.lineTo(u+128*.24,h+64*1.03),s.lineTo(u+2,h+64*.68),s.closePath(),s.lineWidth=7,s.strokeStyle="#4b4c4e",s.stroke();const d=s.createLinearGradient(u,h,u,h+64);for(const[g,_]of[[0,.5],[.23,.8],[.44,.98],[.92,1],[1,.85]]){const p=Math.round(m*_);d.addColorStop(g,"rgb("+[p,p,p].join(",")+")")}s.fillStyle=d,s.fill()}Qo(s,r,96)}else if(n==="siding"){for(let o=0;o<1024;o+=64){const a=s.createLinearGradient(0,o,0,o+64);for(const[l,c]of[[0,"#444"],[.043,"#828282"],[.115,"#bdbdbd"],[.32,"#d9d9d9"],[.94,"#e6e6e6"],[.99,"#fff"],[1,"#eee"]])a.addColorStop(l,c);s.fillStyle=a,s.fillRect(0,o,1024,64)}for(let o=0;o<4700;o++)Dr(s,55,55,52,r()*.064),s.fillRect(r()*1024,r()*1024,r()*170,1)}else{const o=n==="seam",a=o?1024/5:1024/12;for(let l=0;l<Math.round(1024/a);l++){const c=l*a,u=s.createLinearGradient(c,0,c+a,0);for(const[h,m]of[[0,"#676767"],[.04,"#939393"],[.12,"#cdcdcd"],[.65,"#e6e6e6"],[.84,"#e8e8e8"],[.89,"#fafafa"],[.94,"#898989"],[1,"#666"]])u.addColorStop(o?h*.45+(h>.5?.55:0):h,m);if(s.fillStyle=u,s.fillRect(c,0,a+1,1024),n==="perforated"){s.fillStyle="#666";for(let h=0;h<1024;h+=8)for(let m=1;m<11;m++)s.fillRect(c+m*7,h,3,4)}}Qo(s,r,13)}return i}async function nd(){const n=new c1,[t,e,i]=await Promise.all(["japanese_cedar_planks","rock_wall_06","pine_picnic"].map(c=>{const u="maps/"+c+".webp";return n.loadAsync(window.BARN_ASSETS?.[u]||"./"+u)})),s={},r={},o=new je(i);o.colorSpace=en,o.wrapS=ar,o.needsUpdate=!0;function a(c){if(s[c])return s[c];const u=new Ms(Qv(c,{wood:t,stone:e}));return u.wrapS=u.wrapT=ar,u.colorSpace=en,u.anisotropy=8,s[c]=u,u}function l(c,u=!1){const h=c[0]==="pvc"?c[1]>=6?"grain":"plain":c[0],m=Zn(c),d=h+m+u;if(r[d])return r[d];const g=Hn(u?360:136,u?284:136),_=g.getContext("2d"),{width:p,height:f}=g;if(_.fillStyle=m,_.fillRect(0,0,p,f),h!=="plain"){const y=a(!u&&["plank","timber"].includes(h)?"grain":h).image;_.save(),_.globalCompositeOperation="multiply",_.translate(p/2,f/2),u&&_.rotate(["plank","seam","metal","perforated","smooth"].includes(h)?.34:-.19),!u&&h==="timber"&&_.rotate(Math.PI/2);const x=u?h==="brick"?2.28:h==="seam"?1.68:3.58:h==="brick"?2.05:["siding","seam","metal","perforated","smooth"].includes(h)?4.5:h==="stone"?2:3.8;_.drawImage(y,-p*x*.43,-p*x*.62,p*x,p*x),_.restore()}const M=_.createLinearGradient(0,0,p,f);return M.addColorStop(0,"rgba(255,255,255,.2)"),M.addColorStop(.6,"rgba(255,255,255,.026)"),M.addColorStop(1,"rgba(0,0,0,.08)"),_.fillStyle=M,_.fillRect(0,0,p,f),r[d]=g.toDataURL("image/webp",.94)}return{map:a,panorama:o,swatch:l}}function tx(n){const t=Hn(240,680),e=t.getContext("2d"),i=yi(n);e.translate(120,4),e.rotate((i()-.5)*.021),e.beginPath(),e.moveTo(0,0),e.lineTo(3.2,680),e.lineTo(-3.2,680),e.fill(),e.lineCap="round";const s=.71+i()*.28;for(let r=10;r<625;r+=3+i()*6){const o=i()>.5?1:-1,a=o*s*(Math.min(96,Math.pow(r/620,.7)*122)+3)*(.26+i()*.78),l=Math.abs(a)*(.09+i()*.68);e.beginPath();for(let c=0;c<11;c++){const u=c*.1,h=a*u,m=r+l*u-7*Math.pow(u,6),d=(1.16-u)*Math.min(28,r*.25);e.moveTo(h,m),e.lineTo(h-a*.106,m-l*.1+2);for(let g=0;g<5;g++){const _=(.3+i()*.8)*d,p=h+o*i()*_,f=m+(i()-.35)*_;e.moveTo(h,m),e.lineTo(p,f),e.lineTo(p+o*(1+i()*5),f-i()*8)}}e.lineWidth=.85+i()*1.6,e.stroke()}return t}let yl,Vu;function ex(){const n=Hn(220),t=n.getContext("2d"),e=t.createImageData(220,220),i=yi(42);for(let s=0;s<e.data.length;s+=4){const r=i()>.5?255:0;e.data[s]=e.data[s+1]=e.data[s+2]=r,e.data[s+3]=i()*9}return t.putImageData(e,0,0),n}function hh(n,t,e,{bg:i=0,winter:s=!1}={}){const r=n.width,o=n.height;if(!r||!o||t<=0)return;const a=n.getContext("2d"),l=yi(2205),c=M=>{const y=a.createLinearGradient(0,0,0,o);for(const[x,T]of M)y.addColorStop(x,T);a.fillStyle=y,a.fillRect(0,0,r,o)},u=(M,y,x,T,A,C)=>{a.save(),a.translate(M,y),a.scale(A,C);const I=a.createRadialGradient(0,0,0,0,0,1);I.addColorStop(0,"rgba("+x+","+T+")"),I.addColorStop(1,"rgba("+x+",0)"),a.fillStyle=I,a.fillRect(-1,-1,2,2),a.restore()};if(c(e?[[0,"#1c344f"],[.25,"#537599"],[.45,"#d7a29a"],[.59,"#ffcb94"],[1,"#42556b"]]:[[0,"#d8e9ef"],[.3,"#edf4f3"],[.54,"#fff9e9"],[1,"#e1e5df"]]),i===3){c(e?[[0,"#1b2b44"],[.56,"#465970"],[1,"#192b43"]]:[[0,s?"#dce7f1":"#eeefec"],[.51,"#ffffff"],[1,s?"#e9f2fb":"#e3e5e0"]]);return}s&&!e&&c([[0,"#cadff1"],[.5,"#fcfdff"],[1,"#d7e7f3"]]);const h=yi(782);if(e){for(let M=0;M<165;M++)a.fillStyle="rgba(255,255,255,"+h()*.65+")",a.beginPath(),a.arc(h()*r,h()*o*.31,h()*o*.0013,0,Math.PI*2),a.fill();u(t*.79,o*.235,"255,236,198",.36,o*.105,o*.105),a.fillStyle="#fffae5",a.beginPath(),a.arc(t*.79,o*.235,o*.024,0,Math.PI*2),a.fill()}else{u(t*.12,o*.31,"255,252,238",.94,o*.58,o*.52);for(let M=0;M<42;M++){const y=h()*r,x=(.04+h()*.32)*o;for(let T=0;T<6;T++)u(y+h()*.12*r,x+h()*.045*o,"255,255,255",.24,o*(.04+h()*.15),o*(.012+h()*.031))}a.fillStyle="#486264b3";for(const[M,y,x,T]of[[.745,.219,.87,-.1],[.782,.186,1.08,-.32],[.812,.229,.67,.2],[.851,.206,.49,-.13]]){const A=x*Math.min(t*.0011,o*.0013);a.save(),a.translate(t*M,o*y),a.rotate(T),a.scale(A,A),a.beginPath(),a.moveTo(-12,-5),a.quadraticCurveTo(-3,-4,-.3,0),a.quadraticCurveTo(4,-4.7,12,-4),a.quadraticCurveTo(4,-3,.4,2.4),a.quadraticCurveTo(-5,-3,-12,-5),a.fill(),a.restore()}}const m=e?["#817785","#646377","#434e67","#253950","#162c40"]:["#c4d5d3","#aac2bd","#91b0a7","#709588","#446f62"];s&&!e&&m.splice(0,5,"#b3cde4","#9bb9cc","#7499b0","#62899a","#416777"),yl??=Array.from({length:7},(M,y)=>tx(375+y*79));const d=Hn(r,o),g=d.getContext("2d"),_=Math.max(48,Math.min(o,t*1.03)),p=(M,y,x)=>{const T=yl[Math.floor(l()*yl.length)],A=x*(.23+l()*.134);g.drawImage(T,M-A/2,y-x,A,x)};if(i===1){const M=[[-.16,.5],[.015,.344],[.085,.25],[.152,.336],[.232,.292],[.35,.49],[.55,.378],[.72,.445],[.885,.262],[.936,.32],[1.025,.22],[1.32,.47],[1.6,.27],[2,.45]];for(let y=1;y<M.length;y++){const[x,T]=M[y-1],[A,C]=M[y],I=x*t,b=A*t,S=C>T;a.beginPath(),a.moveTo(I,o*.66);for(let O=0;O<=32;O++)a.lineTo(I+(b-I)*O/32,(T+(C-T)*O/32+l()*.009)*o);a.lineTo(b,o*.66),a.fillStyle=e?S?"#485671":"#687894":S?"#99b1bc":"#b8cbd1",a.fill(),a.save(),a.clip(),a.beginPath(),a.moveTo(I,0),a.lineTo(b,0);for(let O=20;O>=0;O--){const B=(s?.383:.32)+l()*.039;a.lineTo(I+(b-I)*O/20,B*o)}a.fillStyle=e?"#b8b8cb":S?"#d4e4ee":"#f9fcff",a.fill(),a.restore()}}for(let M=0;M<m.length;M++){if(g.clearRect(0,0,r,o),M<3||i===2){const y=x=>{const T=x/_;return i===2?(.418+M*.02)*o-_*(.022*Math.cos(T*11+M)+.02*Math.sin(T*19+M)):(.45+M*.055)*o-_*(.064*Math.cos(T*6.8+M*2)+.025*Math.cos(T*14+M)+.008*Math.sin(T*29+M)+.003*Math.cos(T*65))};g.beginPath(),g.moveTo(0,o);for(let x=0;x<r+4;x+=3)g.lineTo(x,y(x)+l()*3);g.lineTo(r,o),g.fill();for(let x=0;x<r;x+=_*(.001+M*.002)){const T=_*(i===2?.014+M*.012:.016+M*M*.024)*(.22+l()*.83);p(x,y(x)+T*.24,T)}}else{for(let y=-_*.06;y<r+_*.1;y+=_*(.008+l()*.028)){const T=(.09+(.11+.165*Math.pow(Math.abs(1-Math.min(1,y/t)*2),2))*(M===4?1.12:.9))*(.5+l()*.63);p(y,o*(.659+l()*.038),_*T*(i===1?.59:1))}if(M===4)for(const[y,x]of[[.025,.355],[.074,.29],[.953,.325],[.99,.406]])p(y*t,.676*o,_*x*(i===1?.58:1))}if(g.globalCompositeOperation="source-in",s){const y=g.createLinearGradient(0,o*.27,0,o*.62);y.addColorStop(0,e?"#9caec9":"#f5fbff"),y.addColorStop(.4,e?"#7086a5":"#c6d9e8"),y.addColorStop(.88,m[M]),g.fillStyle=y}else g.fillStyle=m[M];g.fillRect(0,0,r,o),g.globalCompositeOperation="source-over",a.globalAlpha=[.46,.56,.63,.61,.72][M],a.drawImage(d,0,0),a.globalAlpha=1,M===2&&u(t*.05,o*.5,e?"255,205,186":"255,255,239",.55,_*.85,o*.21)}if(i===2){const M=Math.round(o*.498);a.save(),a.translate(0,M*2),a.scale(1,-1),a.drawImage(n,0,0,r,M,0,0,r,M),a.restore(),a.fillStyle=e?"#49608299":s?"#cbdeedcc":"#6aaaca8f",a.fillRect(0,M,r,o-M);for(let y=0;y<690;y++)a.fillStyle="rgba(255,255,255,"+l()*.48+")",a.fillRect(l()*r,M+l()*o*.12,l()*r*.052,.4+l()*1.7)}const f=s?e?"94,119,150":"247,251,255":e?"56,73,91":"236,239,231";if(c([[0,"transparent"],[.41,"rgba("+f+",0)"],[.55,"rgba("+f+",.26)"],[.637,"rgba("+f+",.95)"],[.68,"rgb("+f+")"],[1,s?e?"#3b4e6c":"#d9e7f1":e?"#1e2b40":"#dfe5dc"]]),u(t*.5,o*.76,e?"194,170,152":"255,253,244",e?.29:.95,t*.76,o*.48),s)for(let M=0;M<560;M++)a.fillStyle="rgba(255,255,255,"+(.34+l()*.59)+")",a.beginPath(),a.arc(l()*r,l()*o*.84,Math.max(.4,l()*_*.003),0,Math.PI*2),a.fill();Vu??=ex(),a.fillStyle=a.createPattern(Vu,"repeat"),a.fillRect(0,0,r,o)}function nx(n,t){let e=!1,i=0,s=0,r=!1;function o(){if(!t.clientWidth||!t.clientHeight)return;const l=Math.min(2,1800/t.clientWidth,1450/t.clientHeight);n.width=Math.round(n.clientWidth*l),n.height=Math.round(n.clientHeight*l),hh(n,t.clientWidth*l,e,{bg:s,winter:r})}return new ResizeObserver(()=>{cancelAnimationFrame(i),i=requestAnimationFrame(o)}).observe(t),(l,c)=>{e===l&&c.bg===s&&r===c.winter||(e=l,s=c.bg,r=c.winter,o())}}const ki={X:["Комната","#f7eedc"],A:["Спальня","#f6e5d6"],O:["Кухня-гостиная","#f4e3bf"],L:["Гостиная","#f7ebcb"],K:["Кухня","#e3ebd2"],H:["Холл","#eef1e8"],I:["Прихожая","#e5ece5"],T:["Тамбур","#e5ece5"],W:["Санузел","#d9ebf6"],Q:["Ванная","#cbe3f4"],G:["Гардеробная","#ebe2f4"],P:["Кладовая","#ebe4dc"],N:["Кабинет","#dce9e6"],M:["Котельная","#d4e7e2"],U:["Постирочная","#daedef"],R:["Гараж","#e4e6ed"],S:["Лестница","#ecece9"],J:["Детская","#f2dfe5"],Z:["Столовая","#f5e5bb"],F:["Мастерская","#e3e1ef"],B:["Сауна","#edd9c4"]},ix={C:"A",D:"A",E:"A",V:"A",Y:"X",w:"W",h:"H",g:"G",t:"T",p:"P",n:"N",m:"M",l:"L",q:"Q"},Rt=(n,t,e)=>[n,t,e.split(" ")],Gu=(n,t,e,i)=>Rt([t,e,n],[245,355,i,600],"OSK OHK OHW OTW"),Wu=(n,t,e,i=600)=>Rt([t,e,n],[Math.round(i*.44),Math.round(i*.65),i],"XSY XHY XWY"),Xu=Rt([450,660,950],[220,260,390,600,800],"KSW KHW LHA LTA L.."),qu=Rt([450,660,950],[210,285,340,455,600,800],"ASW AHW AHD CHD CPD C.."),sx=Rt([330,530,600,830,1200],[275,390,500,680,800],"AWwMO AHHHO CHHHO CTDDO CTDDO"),Yu=n=>Rt([300,600],[Math.round(n*.47),n-135,n],"LK LX TX"),ju=Rt([285,380,530,590,800],[300,410,505,700],"AACCC DHHWW DHHSS DHHSS"),rx={svoi:[Rt([340,550,900],[195,300,410,600],"XWO XHO YHO YTO")],sapfir:[Rt([195,300,410,800],[295,340,440,650,800],"WHSK WHSL WHLL TTLL ..LL"),Rt([200,300,420,800],[220,450,670,800],"WWSA CHHA CCDD ..DD")],individual:[Rt([375,640,820,1200],[300,410,600],"KLLA CLLD CWID")],timba:[Rt([200,310,450,620,650,900],[290,480,750,900],"MMWWAA TTTHSS .OOOOO .OOO.."),Rt([200,320,450,600,650,900],[300,500,700,795,900],"AACCCC WWHHSS GDDDDD .DDDDD .DDD..")],dachnik64:[Rt([400],[400],"X")],family6:[Rt([410,610,870,935,1220,1520],[375,395,510,580,740,950],"LLAACD LLHHHD LLHHHD KMTWEE KMTWEE KMTwEE")],bordomini:[Rt([245,270,420,750],[375,565,750],"KKLL SHHA WWTA"),Rt([185,300,420,750],[375,565,750],"AACC SHHD WWWD")],barn798:[Rt([215,350,410,620,700],[380,520,610,770,980],"KLLLL WHHHS WHSSS TTAAA MMAAA"),Rt([215,280,410,700],[390,610,980],"AACC WHHS GDDD")],bordo:[Rt([300,490,630,680,850],[380,590,650,800],"LLKKK ASHHW ASTTM ASTTM"),Rt([310,440,520,655,850],[380,520,600,800],"AACCC DHHHW DSHHW DSSww")],barn68:[Gu(800,300,500,450),Wu(800,300,500,480)],forester:[Rt([200,350,400,605,650,950],[220,340,610,870],"AAWWCC AAHHCC TLLLLK .LLLL.")],barn611:[Rt([335,550,900],[180,300,410,600],"XWO XHO YHO YTO")],lubimy4:[Xu,qu],cozymini:[Rt([400,480,580,800],[230,275,345,500,700],"ATTM AHHM AHHW OOOW OOOS"),ju],stupino:[Rt([280,500,610,900],[100,165,245,400,500,700,800],".TTM OTTM OTTW OSHW LSHA LLLA .LL."),Rt([280,500,610,900],[120,180,330,600,700],"AHHW ASHW ASHC ADDC .DD.")],forester2:[Rt([220,340,760,885,1100],[290,500,800,960],"MWAAC TLLHw KLLDD ..L..")],elba:[Rt([225,295,415,515,800],[325,540,900],"MMWAA TTHSS OOOOO"),Rt([280,400,510,800],[345,555,900],"AACC WHHS DDEE")],garage:[Rt([350,575,795,1250,1700],[305,500,800,1e3],"KSMAR KLLAR WLLTR .LL.."),Rt([350,575,795,1250],[300,400,510,800,1e3],"ASGC AHHC AHHD WHHD .NN.")],barnfamily:[Rt([360,570,630,880,1200],[260,450,520,800],"AWMMO AHHHO CHDDO CTDDO")],comfort:[Rt([400,570,800],[315,650,800],"KAA LHW L..")],family5:[Rt([440,650,820,1e3,1200],[380,540,900],"LAACC LHHHW KMwTD")],comfort3:[Rt([460,605,650,1e3],[215,375,610,760],"KWWA KHHA LTHC L...")],cozy2:[Rt([255,340,520,800],[345,550,750,900],"LLLK SHHW AATM AA.."),Rt([255,340,520,800],[345,550,750,900],"AACC SHHG DDHW DD..")],dachnik66:[Rt([165,310,600],[265,440,600],"KKL WHL HH.")],ruza:[Rt([350,570,790,1150],[180,275,465,690,900],"MSWA KSWA KLLA KLLT .LL."),Rt([350,560,790,1150],[230,355,700,900],"ASWC AHHC GHHD .HH.")],family3:[sx],timbaxl:[Rt([195,310,445,575,640,890],[335,565,800,865,1015],"MWWAAA TTHSSS TOOOOO .OOOOO .OOO.."),Rt([195,310,445,575,640,890],[345,565,800,865,1015],"AAACCC WWHSSS QDDGGG .DDGGG .DD...")],lubimy:[Rt([370,555,840],[250,490,600],"KSW LHX L.."),Rt([385,565,840],[220,290,410,515,600],"ASC AHC DHC DPC D..")],comfort4:[Rt([295,415,435,675,850,1e3],[350,570,765,1050],"AAACC. WHHHT. MMMLLL KKKLLL")],house68:[Rt([175,310,410,600],[410,545,620,660,800],"KKAA WHHS MHHS MHHH MM.."),Rt([175,300,410,600],[400,570,800],"AACC WHHS DDDD")],svetly:[Rt([320,400,525,650,725,1100],[240,345,420,515,575,750],"LLWwAA LLHHHA KGGHHC KGGTHC KMMTTC KMMTTC")],ruzamini:[Rt([300,500,700,1e3],[240,405,600,750],"ASWO ALLO TLLO .LL."),Rt([300,495,700,1e3],[235,440,620],"ASWC AHHC G..g")],lubimy3:[Xu,qu],familymini:[Rt([350,510,650,1e3],[190,390,470,750],"AWWO AHHO CHHO CTMO")],family7:[Rt([390,650,720,945,1100,1380],[270,315,500,620,870,950,1100],".OOOAA ROOOAA RMMOGW RCCHHW RCCTTD .CCTTD .CC..D")],dachnik68:[Yu(600)],barn609:[Rt([170,475,515,813],[125,300,609],"TWWX OOOX OOOY")],favorit:[Rt([425,580,680,850,970],[320,590,665,900],"OAAA. OHHHH OHHH. MWWT."),Rt([425,580,850,970],[315,440,460,590,690,900],"AAC. AHSS AHSS DHHH DHN. DWN.")],comfort2:[Rt([335,400,575,900],[180,305,420,605,750],"KKWA KKHA LLHC LLTC LL..")],sirius:[Rt([300,500,1e3],[160,300],"XWO XTO")],viking:[Rt([210,345,400,500,690,800],[440,625,950],"KKLLLL SHHHT. MWWAA."),Rt([220,310,380,510,700,800],[435,625,950],"AACCCC SHHHP. WWDDD.")],barn795:[Rt([235,310,500,700],[375,570,800,950],"LLLK SHHW AATM AA.."),Rt([235,310,350,500,700],[375,570,800,950],"XXYYY SHHHW DDDDP DD...")],ruza2:[Rt([185,350,565,790,1150],[300,330,440,680,880],"MISWA MKLLA KKLLA KKLLT ..LL."),Rt([350,555,790,1150],[230,355,475,700,900],"ASWC AHHC AHHD GEED .EE.")],lubimy2:[Rt([390,590,900],[245,380,540,650],"KSW LHA LTA L.."),Rt([390,590,900],[240,315,425,550,650],"ASC AHC DHC DPC D..")],family4:[Rt([335,455,565,645,750,990,1500],[265,405,440,595,810],"AWWwMKK AHHHHHL CHGGDDL CHGGDDL CTGGDDL")],greymini:[Rt([365,610,640,790,1200],[335,405,480,655,715,860],"ACCCO AHHHO DHHHO DWWTO DwwTO DwwTM")],dachnik65:[Rt([290,500],[245,400],"XK XH")],barn59:[Rt([300,570,690,900],[295,500],"OXYY OHHW")],family1:[Rt([320,450,530,650,740,1050],[290,435,750],"AMWWKK AHHHLL CCTTLL")],grey:[Rt([280,390,555,595,815,1e3,1060,1160,1450],[365,565,725,940],"AALLLLLCC WHLLLLLhw DDTUUMMEE DDTGGMMEE")],cozy:[Rt([395,575,800],[155,270,355,475,515,660,850,950],".TM KTM KHW KHW LHW LHS LLS LL."),ju],barn:[Gu(900,370,570,460),Wu(900,365,550)],dachnikm:[Rt([290,600],[95,180,265,600],"WS WT OT OO"),Rt([255,500,575],[95,195,600],"HSS HHH AAA")],family2:[Rt([335,530,835,1200],[275,355,475,535,800],"AWCO AHCO DHHO DTMO DTMO")],house66:[Rt([175,310,600],[230,415,440,600],"KKL WHL SHL SH."),Rt([195,300,600],[420,600],"AAC SHH")],sirius73:[Rt([225,730],[170,320],"WO HO")],barn69:[Rt([310,510,900],[180,300,400,600],"OWX OHX OHY .HY")],dachnik67:[Yu(500)],bordo2:[Rt([345,535,610,795,900],[410,620,770,1e3],"KLLLL WHHSS GTHAA MTTAA"),Rt([345,430,530,630,900],[300,430,645,1e3],"AGGGC AHHHC WHHSS DDEEE")]},Ac="0123456789abcdefghijklmnopqrstuv",Da=24,Ma=n=>[...new Set(n)].sort((t,e)=>t-e),fr=n=>[...new Set(n.join(""))].filter(t=>t!=="."),Cc=n=>Array.from(n[0],(t,e)=>n.map(i=>i[e]).join("")),ox=(n,t)=>t?[n.y,n.x,Cc(n.rows)]:[n.x,n.y,n.rows],uo=n=>!!n&&n!==".";function uh(n,t,e,i){function s(r,o){const a=[0],l=[];for(let c=0;c<o.length;c++)o[c]!==l.at(-1)?(a.push(r[c+1]),l.push(o[c])):a[a.length-1]=r[c+1];return[a,l]}return[t,e]=s(t,e),[n,e]=s(n,Cc(e)),{x:n,y:t,rows:Cc(e),labels:Object.fromEntries(fr(e).map(r=>[r,i[r]]))}}function Rc([n,t,e]){const i=fr(e),s=Object.fromEntries(i.map((r,o)=>[Ac[o],ix[r]||r]));return uh([0,...n],[0,...t],e.map(r=>Array.from(r,o=>o==="."?o:Ac[i.indexOf(o)]).join("")),s)}function Gr(n){return n.custom?Array.from({length:n.floorCount},()=>Rc([[n.custom.width],[n.custom.depth],["X"]])):rx[n.id].map(Rc)}const $u=(n,t)=>n.findIndex(e=>e>t)-1;function id(n,t,e){const i=t.slice(0,-1).map(s=>$u(n.x,s));return e.slice(0,-1).map(s=>i.map(r=>n.rows[$u(n.y,s)][r]).join(""))}function ax(n,t){if(n.x.at(-1)!==t.x.at(-1)||n.y.at(-1)!==t.y.at(-1))return!1;const e=Ma([...n.x,...t.x]),i=Ma([...n.y,...t.y]),s=r=>id(r,e,i).join("").replace(/[^.]/g,"#");return s(n)===s(t)}function sd(n){const t=n.map(i=>[...i]),e=new Set;for(let i=0;i<t.length;i++)for(let s=0;s<t[i].length;s++){const r=t[i][s];if(!uo(r))continue;if(e.has(r))return!1;e.add(r);const o=[[s,i]];for(;o.length;){const[a,l]=o.pop();t[l]?.[a]===r&&(t[l][a]=null,o.push([a+1,l],[a-1,l],[a,l+1],[a,l-1]))}}return!0}function rd(n,t){const{x:e,y:i,rows:s,labels:r}=n,o=a=>Array.isArray(a)&&a.length>=2&&a.length<=64&&a[0]===0&&a.every((l,c)=>Number.isInteger(l)&&(!c||l>a[c-1]));return o(e)&&o(i)&&Array.isArray(s)&&s.length===i.length-1&&s.every(a=>typeof a=="string"&&a.length===e.length-1&&/^[.0-9a-v]+$/.test(a))&&fr(s).length<=Da&&fr(s).every(a=>typeof r[a]=="string"&&Object.hasOwn(ki,r[a]))&&ax(n,t)&&sd(s)}function Ku(n,t,e){const i=(r,o)=>r.map(a=>Math.round(a*o/r.at(-1))),s={...n,x:i(n.x,t),y:i(n.y,e)};return rd(s,Rc([[t],[e],["X"]]))?s:null}function fh(n,t){n.rows.forEach((e,i)=>Array.from(e,(s,r)=>{uo(s)&&t(s,n.x[r],n.y[i],n.x[r+1],n.y[i+1])}))}function zi(n){const t={};return fh(n,(e,i,s,r,o)=>{const a=t[e]??={id:e,kind:n.labels[e],area:0,score:0};a.area+=(r-i)*(o-s)}),n.rows.forEach((e,i)=>Array.from(e,(s,r)=>{if(!uo(s))return;const o=t[s],a=n.x[r],l=n.y[i];let c=e.length;for(let u=i;u<n.rows.length&&n.rows[u][r]===s;u++){let h=r;for(;h<c&&n.rows[u][h]===s;)h++;c=h;const m=n.x[h]-a,d=n.y[u+1]-l,g=m*d*Math.min(m/d,1.8,d/m*3);g>o.score&&Object.assign(o,{x:a,y:l,w:m,h:d,score:g})}})),Object.values(t)}function Ii(n){const t=[];for(const e of[0,1]){const[i,s,r]=ox(n,e);for(let o=0;o<i.length;o++){let a;for(let l=0;l<r.length;l++){const c=r[l][o-1]||".",u=r[l][o]||".";if(c===u){a=null;continue}const h=!uo(c)||!uo(u);let m=o,d=o;for(;m>0&&r[l][m-1]===c;)m--;for(;d<r[l].length&&r[l][d]===u;)d++;const g=Math.min(i[o],i[m]+75),_=Math.max(i[o],i[d]-75);a&&a.a===c&&a.b===u?(a.end=s[l+1],a.low=Math.max(a.low,g),a.high=Math.min(a.high,_)):(a={axis:e,pos:i[o],start:s[l],end:s[l+1],outer:h,a:c,b:u,low:g,high:_},t.push(a))}}}return t}function od(n,t,e,i,s){const r=t?n.x:Ma([...n.x,e]),o=t?Ma([...n.y,e]):n.y;if(r.length>64||o.length>64)return n;const a=id(n,r,o).map((l,c)=>Array.from(l,(u,h)=>t?s(u,o[c],r[h]):s(u,r[h],o[c])).join(""));return sd(a)?uh(r,o,a,i):n}function ta(n,t,e){if(t.outer)return t;const i=Ii(n).filter(l=>!l.outer&&l.axis===t.axis&&l.pos===t.pos),s=i.findIndex(l=>l.start===t.start);if(s<0)return t;let r=s,o=s;for(;r>0&&i[r-1].end===i[r].start;)r--;for(;o<i.length-1&&i[o].end===i[o+1].start;)o++;const a=e?i.slice(r,o+1):[i[s]];return{...i[s],chain:a,joined:o>r,low:Math.max(...a.map(l=>l.low)),high:Math.min(...a.map(l=>l.high))}}function Zu(n,t,e){if(t.outer||!Number.isFinite(e))return n;const i=Math.max(t.low,Math.min(t.high,Math.round(e)));if(t.pos===i)return n;const s=Math.min(i,t.pos),r=Math.max(i,t.pos);return od(n,t.axis,i,n.labels,(o,a,l)=>{if(a<s||a>=r)return o;const c=(t.chain||[t]).find(u=>l>=u.start&&l<u.end);return c&&(o===c.a||o===c.b)?i>t.pos?c.a:c.b:o})}function lx(n,t,e,i="X"){const s=zi(n).find(h=>h.id===t),r=Object.keys(n.labels);if(!s||r.length>=Da||!Object.hasOwn(ki,i))return null;const o=[...Ac].find(h=>!r.includes(h)),a=e?s.y:s.x,l=e?s.h:s.w;if(l<150)return null;const c=Math.round(a+l/2),u=od(n,e,c,{...n.labels,[o]:i},(h,m)=>h===t&&m>=c?o:h);return u===n?null:{grid:u,next:o}}function cx(n,t,e){return Ii(n).some(i=>!i.outer&&(i.a===t&&i.b===e||i.a===e&&i.b===t))?uh(n.x,n.y,n.rows.map(i=>i.replaceAll(t,e)),n.labels):n}const En=n=>String(+(n/100).toFixed(2)).replace(".",","),_i=n=>String(+(n/1e4).toFixed(2)).replace(".",",")+" м²",ad=n=>zi(n).reduce((t,e)=>t+e.area,0);function hx(n){const t=n.map(({x:e,y:i,rows:s,labels:r})=>[e,i,s,fr(s).map(o=>r[o]).join("")]);return btoa(JSON.stringify(t)).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function ux(n,t){try{if(!t||t.length>24e3||!/^[a-zA-Z0-9_-]+$/.test(t))return null;const e=JSON.parse(atob(t.replaceAll("-","+").replaceAll("_","/"))),i=Gr(n);if(!Array.isArray(e)||e.length!==i.length)return null;const s=e.map(([r,o,a,l])=>{if(typeof l!="string"||l.length>Da)throw Error();const c=Object.fromEntries(fr(a).map((u,h)=>[u,l[h]]));return{x:r,y:o,rows:a,labels:c}});return s.every((r,o)=>rd(r,i[o]))?s:null}catch{return null}}const ld={width:900,depth:600,levels:1,roof:0,windows:0,porch:0,terrace:0},fx={roof:[["Барн","barn"],["Двускатная","dachnik68"],["Вальмовая","bordo"],["Плоская","sirius"],["Поперечная","individual"]],windows:[["Панорамные","barn798"],["Классика","svoi"],["Узкие","grey"],["В пол","barnfamily"]],porch:[["Без навеса"],["Крыльцо","individual"],["С козырьком","barn68"],["Веранда","dachnik64"],["Терраса","barn611"]],terrace:[["Нет"],["Слева","timba"],["Справа","sapfir"]]};function dh(n){return"my"+[n.width/50,n.depth/50,n.levels,n.roof,n.windows,n.porch,n.terrace].map(t=>t.toString(36)).join("")}function ph(n){if(!/^my[8-s][8-s][12][0-4][0-3][0-4][0-2]$/.test(n))return null;const[t,e,i,s,r,o,a]=[...n.slice(2)].map(B=>parseInt(B,36)),l=t*50,c=e*50,u=l/100,h=c/100,m=i===2,d={width:l,depth:c,levels:i,roof:s,windows:r,porch:o,terrace:a},g=["gable","gable","hip","flat","cross"][s],_=s===3?.18:Math.min(3.35,(s===4?h:s===2?Math.min(u,h):u)*[.27,.31,.25,0,.24][s]),p=m?s<2?5.25:6.25:3.52,f=["f","w","r","v"][r],M=u<5?18:23,y=(B,Z=M)=>B+Z+B+(100-Z),x=m?"/"+y(r===0&&s<2?"t":f):"",T=y(r===2?"r":"w",25)+(m?"/"+y("w",25):""),A=f+M+"d50"+f+(100-M)+x,C=y(r===0&&!m?"p":f)+x,I=cs(u,h,g,p,_,[A,T,C,T],0,0,{tight:s===0}),b=[ae(0,0,Math.min(2.15,u),.92,"open")];o===1&&(b[0]=ae(0,0,Math.min(3.75,u),1.85,"truss")),o===2&&(b[0]=ae(0,0,2.52,1.58,"shed")),o===3&&(b[0]=ae(0,0,u,2,s<2&&!m?"span":"shed",0,{bars:!0,truss:s<2&&!m})),o===4&&(b[0]=ae(0,0,u,3,"open",0,{wide:!0})),a&&b.push(ae(a===1?3:1,0,Math.min(h,6),2.75,"shed",0,{screen:!0}));const S=jt(I,"barn",b,{angle:.56});mi[n]=S;const O={...Fi,roof:["seam",4],guard:!1};return{id:n,custom:d,name:"Свой дом",file:"Studio-"+n,dimensions:En(l)+"×"+En(c),area:_i(l*c*i),floors:m?"2 этажа":"1 этаж",floorCount:i,bedrooms:"Свой проект",trim:"Антрацит",zones:{front:"Передняя и задняя",side:"Боковые стены"},plans:[],planNames:[],views:[],start:O,design:S,camera:S.camera,url:"https://ddomst.ru/projects"}}const dx=[["sapfir","dom-karkasnyi-8x8-sapfir","Сапфир","8×8",127.2,2,3,2,4],["individual","dom-karkasnyi-6x12-individualnyi","Индивидуальный","6×12",74.2,1,3,1,4],["timba","dom-karkasnyi-9x9-timba","Тимба","9×9",149,2,5,2,4],["dachnik64","dom-karkasnyi-6x4-dacnik","Дачник","6×4",22.06,1,1,1,4],["family6","dom-karkasnyi-152x14-semeinyi-6","Семейный-6","15,2×14",157.4,1,4,1,4],["bordomini","dom-karkasnyi-75x75-bordo-mini","Бордо мини","7,5×7,5",103.8,2,4,2,4],["barn798","dom-karkasnyi-7x98-barn","Барн","7×9,8",117.8,2,4,2,4],["bordo","dom-karkasnyi-85x80-bordo","Бордо","8,5×8",134.1,2,4,2,4],["barn68","dom-karkasnyi-6x8-barn","Барн","6×8",76.7,2,3,2,4],["forester","dom-karkasnyi-95x85-forester","Форестер","9,5×8,5",72.6,1,2,1,4],["barn611","dom-karkasnyi-6x11-barn","Барн","6×11",62.3,1,2,1,4],["lubimy4","dom-karkasnyi-8x95-liubimyi-4","Любимый-4","8×9,5",130,2,4,2,4],["cozymini","dom-karkasnyi-7x8-uiutnyi-mini","Уютный мини","7×8",99.7,2,4,2,4],["stupino","dom-karkasnyi-8x9-stupino","Ступино","8×9",140.3,2,4,2,4],["forester2","dom-karkasnyi-110x110-forester-2","Форестер-2","11×11",111.9,1,3,2,4,["План","Объёмный план"]],["elba","dom-karkasnyi-8x9-elba","Эльба","8×9",146.6,2,5,2,4],["garage","dom-karkasnyi-10x21-s-garazom-i-terrasoi","С гаражом и террасой","10×21",269.9,2,5,2,4],["barnfamily","dom-karkasnyi-15x8-barn-semeinyi","Барн — Семейный","15×8",120,1,3,1,3],["comfort","dom-karkasnyi-75x8-komfortnyi","Комфортный","7,5×8",48.3,1,1,1,4],["family5","dom-karkasnyi-9x15-semeinyi-5","Семейный-5","9×15",125.9,1,3,1,4],["comfort3","dom-karkasnyi-85x10-komfortnyi-3-s-terrasoi","Комфортный-3 с террасой","8,5×10",94.05,1,2,1,4],["cozy2","dom-karkasnyi-80x90-uiutnyi-2","Уютный-2","8×9",123.6,2,4,2,4],["dachnik66","dom-karkasnyi-6x6-dacnik","Дачник","6×6",31.77,1,1,1,4],["ruza","dom-karkasnyi-140x90-ruza","Руза","14×9",189,2,4,2,4],["family3","dom-karkasnyi-15x8-semeinyi-3","Семейный-3","15×8",115.8,1,3,2,4,["Вариант 1","Вариант 2"]],["timbaxl","dom-karkasnyi-89x1015-timba-xl","Тимба XL","8,9×10,15",161.4,2,4,2,4],["lubimy","dom-karkasnyi-6x84-liubimyi","Любимый","6×8,4",85.24,2,4,2,4],["comfort4","dom-karkasnyi-10x11-komfortnyi-4","Комфортный-4","10×11",100.5,1,2,1,4],["house68","dom-karkasnyi-6x8","Каркасный дом","6×8",82.7,2,4,2,4],["svetly","dom-karkasnyi-11x75-svetlyi","Светлый","11×7,5",90.5,1,2,2,4,["План","Объёмный план"]],["ruzamini","dom-karkasnyi-75x10-ruza-mini","Руза-мини","7,5×10",132.9,2,3,2,4],["lubimy3","dom-karkasnyi-8x95-liubimyi-3","Любимый-3","8×9,5",136,2,4,2,4],["familymini","dom-karkasnyi-125x75-semeinyi-mini","Семейный мини","12,5×7,5",89,1,2,1,4],["family7","dom-karkasnyi-138x110-semeinyi-7","Семейный-7","13,8×11",126.5,1,3,1,4],["dachnik68","dom-karkasnyi-6x8-dacnik","Дачник","6×8",44.2,1,1,1,4],["svoi","dom-karkasnyi-6x9-dlia-svoix","для СВОих","6×9",52,1,2,1,4],["barn609","dom-karkasnyi-609x1023-barn","Барн","6,09×10,23",54.2,1,2,1,4],["favorit","dom-karkasnyi-97x90-favorit","Фаворит","9,7×9",138.5,2,4,2,4],["comfort2","dom-karkasnyi-75x9-komfortnyi-2","Комфортный-2","7,5×9",60.95,1,2,1,4],["sirius","dom-karkasnyi-3x10-sirius","Сириус","3×10",25.1,1,1,1,1],["viking","dom-karkasnyi-8x95-viking","Викинг","8×9,5",131.3,2,4,2,4],["barn795","dom-karkasnyi-7x95-barn","Барн","7×9,5",110.4,2,3,2,4],["ruza2","dom-karkasnyi-146x91-ruza-2","Руза-2","14,6×9,1",201,2,5,2,4],["lubimy2","dom-karkasnyi-65x90-liubimyi-2","Любимый-2","6,5×9",99.2,2,4,2,4],["family4","dom-karkasnyi-15x81-semeinyi-4","Семейный-4","15×8,1",115.6,1,3,1,4],["greymini","dom-karkasnyi-15x86-grei-mini","Грей мини","15×8,6",118.4,1,3,1,4],["dachnik65","dom-karkasnyi-6x5-dacnik","Дачник","6×5",27.38,1,1,1,4],["barn59","dom-karkasnyi-50x90-barn-odnoetaznyi","Барн","5×9",38.6,1,2,1,4],["family1","dom-karkasnyi-135x75-semeinyi-1","Семейный-1","13,5×7,5",99.7,1,2,1,4],["grey","dom-karkasnyi-145x94-grei","Грей","14,5×9,4",116.6,1,4,1,4],["cozy","dom-karkasnyi-80x95-uiutnyi","Уютный","8×9,5",107,2,3,2,4],["barn","dom-karkasnyi-6x9-barn","Барн","6×9",96.1,2,3,2,4],["dachnikm","dom-karkasnyi-60x60-dacnik-m","Дачник-М","6×6",57.56,2,2,2,4],["family2","dom-karkasnyi-15x8-semeinyi-2","Семейный-2","15×8",115.9,1,3,1,4],["house66","dom-karkasnyi-6x6","Каркасный дом","6×6",60.7,2,2,2,4],["sirius73","dom-karkasnyi-73x58-s-terrasoi-sirius","Сириус с террасой","7,3×5,8",38.25,1,1,2,1,["План","Объёмный план"]],["barn69","dom-karkasnyi-60x90-barn-odnoetaznyi","Барн","6×9",47.08,1,2,1,4],["dachnik67","dom-karkasnyi-6x7-dacnik","Дачник","6×7",38.17,1,1,1,4],["bordo2","dom-karkasnyi-100x95-bordo-2","Бордо-2","10×9,5",182.2,2,5,2,4]],sn={barn:{id:"barn",name:"Барн",dimensions:"6×9",area:"96,1 м²",floors:"2 этажа",bedrooms:"3 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-6x9-barn",cover:"projects/barn.webp",plans:["plan-1.jpg","plan-2.jpg"],file:"Barn-6x9",start:Fi,inserts:!0,trim:"Чёрные",camera:{angle:-.982,pitch:.156,target:2.98,minHeight:11.82,extent:9.12}},svoi:{id:"svoi",name:"для СВОих",dimensions:"6×9",area:"52 м²",floors:"1 этаж",bedrooms:"2 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-6x9-dlia-svoix",cover:"projects/svoi.webp",plans:["plan-svoi.jpg"],file:"Svoi-6x9",inserts:!1,trim:"Белые",start:{...Fi,front:["siding",2],side:["siding",2],uniform:!0,roof:["shingle",4],windows:["pvc",0],soffits:["perforated",0],base:["stone",4],porch:["timber",4],guard:!1,trim:!0},camera:{angle:-.785,pitch:.176,target:2.25,minHeight:9.94,extent:7.7}},timbaxl:{id:"timbaxl",name:"Тимба XL",dimensions:"8,9×10,15",area:"161,4 м²",floors:"2 этажа",bedrooms:"4 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-89x1015-timba-xl",cover:"projects/timbaxl.webp",plans:["plan-timba-1.jpg","plan-timba-2.jpg"],file:"Timba-XL",inserts:!1,trim:"Белые",zones:{front:"Первый этаж",side:"Второй этаж"},start:{...Fi,front:["brick",0],side:["siding",5],roof:["tile",4],windows:["pvc",0],soffits:["perforated",0],base:["brick",10],porch:["timber",0],guard:!1,trim:!0,carport:!0},camera:{angle:.33,pitch:.156,target:3.34,minHeight:12.4,extent:10.46,width:22.3}}},px={slate:["brick",9,4],coffee:["timber",4,4],ash:["brick",9,4,!1,["siding",6]],red:["siding",12,4],blue:["siding",13,4],azure:["siding",17,6],yellow:["siding",15,4],teal:["siding",14,4],orange:["siding",16,4],sand:["timber",7,6],cream:["siding",1,6],ivory:["brick",6,6,!0],granite:["brick",7,6,!0],latte:["brick",8,6,!0],sage:["siding",10,4],tan:["brick",0,4],dust:["siding",11,4],ice:["siding",6,4],barn:["plank",1,4,!0,["metal",4]],whitebarn:["plank",6,5,!0,["metal",5]],blackbarn:["plank",2,5,!0,["metal",5]],modular:["plank",11,5,!0,["metal",5]],modern:["plank",2,5,!0,["metal",5]],graphite:["siding",5,4],cedar:["timber",2,4],half:["siding",0,6,!0],brick:["brick",2,4],contrast:["siding",0,4,!0,["timber",3]]},Ju=(n,t)=>Array.from({length:n},(e,i)=>t+(i+1)+".webp");for(const[n,t,e,i,s,r,o,a,l,c]of dx){const u="houses/"+n;if(!Object.hasOwn(sn,n)){const m=mi[n],[d,g,_,p=!1,f]=px[m.finish],M=[d,g],y={...Fi,front:M,side:f||M,uniform:!f,roof:[m.blocks[0].tight?"seam":m.blocks[0].roof==="flat"?"metal":"tile",_],windows:["pvc",p?3:0],soffits:["perforated",p?4:0],base:["stone",4],porch:["timber",p?4:7],guard:!1,trim:!0,rail:!m.decks[0]?.wide};sn[n]={id:n,name:e,dimensions:i,area:String(s).replace(".",",")+" м²",floors:r===2?"2 этажа":"1 этаж",bedrooms:o+(o===1?" спальня":o===5?" спален":" спальни"),cover:u+".webp",plans:Ju(a,u+"-p"),file:n,url:"https://ddomst.ru/projects/"+t,trim:p?"Антрацит":"Белые",zones:m.storeys?{front:"Первый этаж",side:"Второй этаж"}:{front:"Передняя и задняя",side:"Боковые стены"},start:y,design:m,camera:m.camera}}const h=sn[n];h.views=Ju(l,u+"-v"),h.planNames=c||(a===2?["1 этаж","2 этаж"]:["План"]),h.areaValue=s,h.floorCount=r,h.beds=o,n.startsWith("sirius")&&(h.plans.push(...h.views),h.planNames=[...h.planNames,"План с мебелью"],h.views=[])}const dr=n=>n.name+" "+n.dimensions+" м",mh=n=>[n.area,n.floors,n.bedrooms],fo=sn.barn;function cd(n,t,e=!1,i,s=null,r=""){const o=s?"~f"+hx(s):"",a=r?"~e"+r:"";return(n===fo?"":n.id+"-")+ps(t)+Ll(i)+(e?"~v":"")+o+a}function ms(n){n==="create"&&(n=dh(ld)+"~eb");const t=n.match(/~e([b12])$/)?.[1];t&&(n=n.slice(0,-3));const[e,i,...s]=n.split("~f");if(s.length)return null;n=e;const r=n.endsWith("~v"),o=(r?n.slice(0,-2):n).split("~p");if(o.length>2)return null;const a=o[0],l=a.indexOf("-"),c=Object.hasOwn(sn,a)||a.startsWith("my")&&l<0,u=c?a:l<0?fo.id:a.slice(0,l),h=Object.hasOwn(sn,u)?sn[u]:ph(u);if(!h)return null;const m=c?{...h.start}:Jv(a.slice(l+1),h.start);if(!m)return null;const d={project:h,settings:m};if(i!==void 0){const g=ux(h,i);if(!g)return null;d.plans=g}if(t){if(t==="b"?!h.custom:Number(t)>h.floorCount)return null;d.view=t}return r&&(d.evening=!0),o.length===2&&(d.plot=Od(u,o[1]),!d.plot)?null:d}const bl="#263e39",Sl="#087855";function Pc(n){return n.axis?[n.start,n.pos,n.end,n.pos]:[n.pos,n.start,n.pos,n.end]}function Lc(n,t="",e=null,i=!1){const s=n.x.at(-1),r=n.y.at(-1),o=Math.max(570,s,r)/900,a=64*o,l=9*o,c=15*o,u=['<svg xmlns="http://www.w3.org/2000/svg" class="blueprint" role="group" aria-label="Схема этажа" viewBox="'+[-a,-a,s+a*1.35,r+a*1.35].join(" ")+'" font-family="Onest Variable, Arial, sans-serif">'],h=(p,f,M,y="")=>'<path d="M'+p[0]+" "+p[1]+"L"+p[2]+" "+p[3]+'" stroke="'+f+'" stroke-width="'+M+'" '+y+"/>";function m(p,f){u.push('<g transform="'+f+'" stroke="#739187" stroke-width="'+o*1.3+'">','<path d="M0 0H'+p+"M0 "+-12*o+"v"+24*o+"M"+p+" "+-12*o+"v"+24*o+'"/>','<rect x="'+(p/2-o*59)+'" y="'+-17*o+'" width="'+o*118+'" height="'+o*34+'" fill="#eff5f1" rx="'+11*o+'" stroke="none"/>','<text text-anchor="middle" x="'+p/2+'" y="'+8*o+'" font-size="'+o*23+'" fill="#436459" stroke="none" font-weight="570">'+En(p)+" м</text></g>")}m(s,"translate(0 "+-37*o+")"),m(r,"translate("+-37*o+" "+r+") rotate(-90)");const d=zi(n),g={};fh(n,(p,f,M,y,x)=>g[p]=(g[p]||"")+"M"+f+" "+M+"H"+y+"V"+x+"H"+f+"Z");for(const[p,f]of d.entries()){const[M,y]=ki[f.kind],x=t===f.id,T=M+" · "+_i(f.area);u.push('<path d="'+g[f.id]+'" fill="'+(x?"#c2ebd5":y)+'" data-room="'+f.id+'" '+(i?'role="button" tabindex="0" aria-label="'+T+'" aria-pressed="'+x+'"':"")+"><title>"+T+"</title></path>");const A=f.x+f.w/2,C=f.y+f.h/2,I=Math.min((i&&globalThis.innerWidth<590?30:24)*o,f.h*.3,(f.w-19*o)/(Math.max(7,M.length)*.56)),b=I<15*o,S=b?Math.min(25*o,f.w*.43,f.h*.4):I;u.push('<g pointer-events="none" text-anchor="middle" transform="translate('+A+" "+C+')" fill="'+(x?"#00593f":bl)+'" font-size="'+S+'">'),b?u.push('<text y="'+S*.32+'" font-weight="680">'+(p+1)+"</text>"):u.push('<text y="'+-S*.28+'" font-weight="650">'+M+'</text><text y="'+S*1.02+'" font-size="'+S*.91+'" opacity=".85">'+_i(f.area)+"</text>"),u.push("</g>")}const _=Ii(n);for(const p of _)u.push(h(Pc(p),bl,p.outer?c:l,'stroke-linecap="square" pointer-events="none"'));if(i)for(const[p,f]of _.entries()){if(f.outer)continue;const M=Pc(f),y=(M[0]+M[2])/2,x=(M[1]+M[3])/2,T=e&&e.axis===f.axis&&e.pos===f.pos&&(e.chain||[e]).some(C=>C.start===f.start),A=T?Sl:"#668b7d";u.push('<g data-wall="'+p+'" role="button" tabindex="0" aria-label="Перегородка '+En(f.end-f.start)+' м" class="'+(f.axis?"across":"upright")+'">',h(M,"transparent",42*o),h(M,T?"#04965b":bl,T?l*1.48:l)),f.end-f.start>=52*o&&u.push('<g transform="translate('+y+" "+x+") rotate("+(f.axis?90:0)+") scale("+o+')">','<rect x="-20" y="-13" width="40" height="26" rx="12" stroke="'+A+'" fill="'+(T?Sl:"white")+'" stroke-width="2"/>','<path d="M-5 -5L-11 0L-5 5M5 -5L11 0L5 5" stroke="'+(T?"white":Sl)+'" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'),u.push("</g>")}return u.push("</svg>"),u.join("")}const Qu={type:"change"},gh={type:"start"},hd={type:"end"},ea=new Ca,tf=new fi,mx=Math.cos(70*va.DEG2RAD),De=new q,on=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},wl=1e-6;class gx extends p1{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Js.ROTATE,MIDDLE:Js.DOLLY,RIGHT:Js.PAN},this.touches={ONE:js.ROTATE,TWO:js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new us,this._lastTargetPosition=new q,this._quat=new us().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mu,this._sphericalDelta=new mu,this._scale=1,this._panOffset=new q,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new q,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vx.bind(this),this._onPointerDown=_x.bind(this),this._onPointerUp=xx.bind(this),this._onContextMenu=Tx.bind(this),this._onMouseWheel=bx.bind(this),this._onKeyDown=Sx.bind(this),this._onTouchStart=wx.bind(this),this._onTouchMove=Ex.bind(this),this._onMouseDown=Mx.bind(this),this._onMouseMove=yx.bind(this),this._interceptControlDown=Ax.bind(this),this._interceptControlUp=Cx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qu),this.update(),this.state=ue.NONE}update(t=null){const e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=on:i>Math.PI&&(i-=on),s<-Math.PI?s+=on:s>Math.PI&&(s-=on),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=De.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ea.origin.copy(this.object.position),ea.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ea.direction))<mx?this.object.lookAt(this.target):(tf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ea.intersectPlane(tf,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>wl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>wl||this._lastTargetPosition.distanceToSquared(this.target)>wl?(this.dispatchEvent(Qu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?on/60*this.autoRotateSpeed*t:on/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;De.copy(s).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function _x(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function vx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function xx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hd),this.state=ue.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Mx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ue.DOLLY;break;case Js.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ue.ROTATE}break;case Js.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(gh)}function yx(n){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function bx(n){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(n.preventDefault(),this.dispatchEvent(gh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(hd))}function Sx(n){this.enabled!==!1&&this._handleKeyDown(n)}function wx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case js.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ue.TOUCH_ROTATE;break;case js.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ue.TOUCH_DOLLY_PAN;break;case js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(gh)}function Ex(n){switch(this._trackPointer(n),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ue.NONE}}function Tx(n){this.enabled!==!1&&n.preventDefault()}function Ax(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Rx(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Le;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let m=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let m=0;m<n.length;++m){const d=n[m].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[m].attributes.position.count}l.setIndex(h)}for(const u in r){const h=ef(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<h;++m){const d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][m]);const g=ef(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function ef(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new An(o,e,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let m=0,d=u.count;m<d;m++)for(let g=0;g<e;g++){const _=u.getComponent(m,g);a.setComponent(m+h,g,_)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const Px=new xs;function qi(){const n=new Ne,t=new Map;function e(h,m={}){return m.map||Object.keys(m).length?new ur({color:h,...m}):(t.has(h)||t.set(h,new ur({color:h})),t.get(h))}function i(h,m=0,d=0,g=0,_=0){const p=new Ne;return h.add(p),p.position.set(m,d,g),p.rotation.y=_,p}function s(h,m,d,g=0,_=0,p=0){const f=new Te(m,typeof d=="string"?e(d):d);return f.position.set(g,_,p),h.add(f),f}function r(h,m,d,g,_,p,f,M){const y=s(h,Px,m,d,g,_);return y.scale.set(p,f,M),y}function o(h,m,d,g,_,p,f,M,y){const x=r(h,m,(d+_)/2,(g+p)/2,f,Math.hypot(d-_,g-p),M,y);return x.rotation.z=Math.atan2(p-g,_-d),x}function a(h,m,d,g,_,p,f,M,y,x=10){const T=new q(p-d,f-g,M-_),A=s(h,new Mi(y,y,T.length(),x),m,(d+p)/2,(g+f)/2,(_+M)/2);return A.quaternion.setFromUnitVectors(new q(0,1,0),T.normalize()),A}function l(h,m,d,g,_=(p,f)=>[p/2.4,f/2.4]){const p=[],f=[],M=[];d.forEach(([x,T],A)=>{p.push(x,T,g),f.push(..._(x,T)),A>=2&&M.push(0,A-1,A)});const y=new Le;return y.setAttribute("position",new re(p,3)),y.setAttribute("uv",new re(f,2)),y.setIndex(M),y.computeVertexNormals(),s(h,y,m)}function c(h,m,d,g,_,p,f,M){return l(h,m,[[d,_],[g,_],[g,p],[d,p]],f,M)}function u(h=n){h.updateWorldMatrix(!0,!0);const m=new Map,d=new Ne;return h.traverse(g=>{if(!g.isMesh)return;const _=g.material;m.has(_)||m.set(_,[]);let p=g.geometry;p=p.index?p.toNonIndexed():p.clone(),p.applyMatrix4(g.matrixWorld),m.get(_).push(p)}),m.forEach((g,_)=>{const p=new Te(Rx(g),_);p.castShadow=p.receiveShadow=!_.transparent,d.add(p),g.forEach(f=>f.dispose())}),d}return{root:n,material:e,group:i,add:s,box:r,beam:o,pole:a,polygon:l,panel:c,batch:u}}function Ia(n){return new xi({uniforms:{panorama:{value:n},dusk:{value:0}},vertexShader:`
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
      }`})}function Lx(n){const t=new ch({alpha:!0,antialias:!0}),e=new Kc,i=new ah(-1,1,1,-1,.1,180),s=t.domElement;t.setPixelRatio(Math.min(2,window.devicePixelRatio)),s.setAttribute("aria-label","Объёмный план этажа. Потяните, чтобы повернуть."),n.append(s);const r=new gx(i,s);i.position.set(13,25,20),r.maxPolarAngle=1.34,r.minPolarAngle=.08,r.enablePan=!1,r.minZoom=.65,r.maxZoom=4.5,r.update();const o=new ho("#fff8e6",2.03);o.position.set(6,13,7),o.castShadow=!0,o.shadow.mapSize.set(1536,1536),Object.assign(o.shadow.camera,{top:16,bottom:-16,left:-16,right:16,near:.1,far:48}),o.shadow.normalBias=.011,o.shadow.bias=-15e-5,t.shadowMap.enabled=!0,t.shadowMap.type=Ea,e.add(o,new oh("#fcffff","#cee1ea",1.73));let a,l=10;function c(){const d=n.clientWidth,g=n.clientHeight;if(!d||!g||!a)return;const _=l*1.07*Math.max(1,g/d)/2;Object.assign(i,{left:-_*d/g,right:_*d/g,top:_,bottom:-_}),i.updateProjectionMatrix(),(s.clientWidth!==d||s.clientHeight!==g)&&t.setSize(d,g),t.render(e,i)}new ResizeObserver(c).observe(n),r.addEventListener("change",c);function h(){a&&(e.remove(a),a.traverse(d=>{d.isMesh&&(d.geometry.dispose(),d.material.dispose())}),a=null)}function m(d,g){h();const{root:_,box:p,batch:f}=qi(),M=d.x.at(-1),y=d.y.at(-1);l=Math.hypot(M,y)/100+1.55,fh(d,(x,T,A,C,I)=>{const b=(C-T)/100,S=(I-A)/100,O=(T+C-M)/200,B=(A+I-y)/200;p(_,"#445954",O,-.137,B,b,.23,S),p(_,g===x?"#98ddb9":ki[d.labels[x]][1],O,-.02,B,b,.04,S)});for(const x of Ii(d)){const[T,A,C,I]=Pc(x),b=(C-T)/100,S=(I-A)/100,O=x.outer?.165:.105,B=x.outer?1.19:1.04,Z=(T+C-M)/200,it=(A+I-y)/200;p(_,"#f8f6ec",Z,B/2,it,b+O,B,S+O),p(_,x.outer?"#233e38":"#53746b",Z,B,it,b+O+.004,.043,S+O+.004)}a=f(),e.add(a),c()}return{show:m,clear:h,zoom(d){i.zoom=d?va.clamp(i.zoom*d,.65,4.5):1,c()}}}const an=(n,t,e="",i="",s=!1)=>'<button class="'+i+'" data-tool="'+n+'" title="'+t+'" aria-label="'+t+'"'+(s?" disabled":"")+">"+(e?kt(e,18):"")+(i.includes("square-btn")?"":t)+"</button>",Ir=(n,t,e,i=!1)=>an(n,t,e,"square-btn",i),Ri=n=>' aria-pressed="'+!!n+'"',Vs=n=>zi(n).sort((t,e)=>e.area-t.area)[0].id,Dx=n=>Object.entries(ki).map(([t,[e]])=>'<option value="'+t+'"'+(n===t?" selected":"")+">"+e+"</option>").join(""),Ix=n=>zi(n).map(({id:t,kind:e,area:i},s)=>"<li><span>"+(s+1)+". "+ki[e][0]+"</span><b>"+_i(i)+"</b></li>").join("");function Ux(n){return n.map((t,e)=>'<section class="print-plan"><h3>Этаж '+(e+1)+" · "+_i(ad(t))+"</h3>"+Lc(t)+"<ol>"+Ix(t)+"</ol><p>Эскиз планировки. Площади рассчитаны без вычета толщины стен.</p></section>").join("")}function Nx({asset:n,change:t,replace:e,prepare:i,reference:s,toast:r}){const o=L=>document.querySelector(L),a=o("#board"),l=o("#workshop"),c=o("#paper"),u=o("#volume");let h,m,d,g="",_=0,p,f,M,y,x=!1,T=1,A=[],C=[],I=!0;const b=()=>m[_],S=()=>zi(b()).find(L=>L.id===p);function O(L,E,v=""){h=L,m=E||Gr(L),I=!0,d=!!E,_=0,A=[],C=[],p=Vs(b()),f=null,T=1,x=!1,o("#construct-tab").hidden=!L.custom,document.body.classList.toggle("custom-house",!!L.custom),B(v)}function B(L=""){M=null,L==="b"&&!h.custom&&(L=""),L&&L!=="b"&&(L=String(Math.min(h.floorCount,Math.max(1,Number(L)||1)))),g=L,L&&i();const E=L&&L!=="b";l.hidden=!L,a.hidden=!E,E||y?.clear(),L&&(o("#panel").hidden=!0,o("#yard-panel").hidden=!0);for(const[v,P]of[["house",!L],["yard",!1],["edit",E],["construct",L==="b"]])o(".editor-tabs [data-action="+v+"]").setAttribute("aria-pressed",String(!!P));document.body.classList.toggle("drawing-mode",!!E),l.scrollTop=0,E&&Number(L)-1!==_&&(_=Number(L)-1,p=Vs(b()),f=null,T=1),L&&Tt()}const Z=()=>({project:h,plans:m,dirty:d,index:_,room:p});function it(L=Z()){A.push(L),A.length>60&&A.shift(),C=[]}function W(L,E){if(!L.length)return;E.push(Z());const v=L.pop(),P=h.id!==v.project.id;({project:h,plans:m,dirty:d,index:_,room:p}=v),P&&e(h),g!=="b"&&(g=String(_+1)),f=null,Tt(),t()}function V(L,E=p,v=null){L!==b()&&(it(),m=m.map((P,N)=>N===_?L:P),p=E,f=v,d=!0,Tt(),t())}function tt(L){const E=ph(dh(L));if(!E||E.id===h.id)return;const v=Gr(E).map((P,N)=>m[N]?Ku(m[N],L.width,L.depth):P);if(v.some(P=>!P))return r("Сначала увеличьте слишком узкую комнату");it(),m=v,_=Math.min(_,m.length-1),p=Vs(b()),f=null,h=E,e(h),Tt(),t()}function nt(){return'<div class="history">'+Ir("undo","Отменить","Undo2",!A.length)+Ir("redo","Повторить","Redo2",!C.length)+"</div>"}function pt(){const L=h.custom,E=(P,N)=>'<div class="size-control"><label>'+N+"</label><div>"+an(P+"-","Уменьшить","Minus","square-btn",L[P]===400)+"<strong>"+En(L[P])+" м</strong>"+an(P+"+","Увеличить","Plus","square-btn",L[P]===1400)+"</div></div>";let v='<div class="bench-row"><h2>Соберите дом</h2>'+nt()+'</div><div class="size-pair">'+E("width","Ширина")+E("depth","Глубина")+'</div><div class="pair levels">'+[1,2].map(P=>'<button data-tool="levels'+P+'"'+Ri(L.levels===P)+">"+P+(P===1?" этаж":" этажа")+"</button>").join("")+"</div>"+an("draw","Планировать комнаты","plan","solid wide-btn");for(const[P,N]of[["roof","Форма крыши"],["windows","Окна"],["porch","Вход и терраса"],["terrace","Боковая веранда"]])v+="<h3>"+N+'</h3><div class="part-grid">'+fx[P].map(([k,G],j)=>{const F=sn[G];return'<button data-component="'+P+'" data-option="'+j+'"'+Ri(L[P]===j)+">"+(G?'<img alt="" src="'+n(F.cover)+'">':"<i>"+kt("Minus")+"</i>")+"<span>"+k+(G?"<small>"+F.name+" "+F.dimensions+"</small>":"")+"</span></button>"}).join("")+"</div>";l.innerHTML=v+'<p class="fineprint">Размеры задают основной корпус. Террасы и крыльцо находятся за контуром комнат. При изменении габаритов план растягивается вместе с корпусом.</p>'}function mt(L=b(),E=f){if(x)y??=Lx(u),y.show(L,p);else{c.innerHTML=Lc(L,p,E,!0);const v=c.firstChild;v.style.width=v.style.height=T*100+"%"}}function _t(L){if(!L)return"";const E=L.chain.at(-1).end-L.chain[0].start,v=L.joined?'<div class="pair scope"><button data-tool="whole"'+Ri(I)+'>Вся стена</button><button data-tool="part"'+Ri(!I)+">Участок стены</button></div>":"";return'<div class="wall-card"><div class="bench-row"><strong>Перегородка</strong><span>'+En(E)+" м</span></div>"+v+'<div class="wall-step">'+an("less","−10 см","","",L.pos===L.low)+"<b>"+En(L.pos)+" м "+(L.axis?"сверху":"слева")+"</b>"+an("more","+10 см","","",L.pos===L.high)+"</div>"+an("combine",L.joined&&I?"Объединить две комнаты":"Убрать стену","Combine","outline wide-btn")+"</div>"}function Tt(){if(!g)return;if(g==="b")return pt();const L=b(),E=zi(L);L.labels[p]||(p=Vs(L));const v=S(),P=v.area===v.w*v.h?En(v.w)+" × "+En(v.h)+" м":"Сложный контур";o("#board-head").innerHTML="<div><h2>"+h.name+" <span>"+h.dimensions+" м</span></h2><p>"+E.length+" помещ. · "+_i(ad(L))+' · Эскиз</p></div><div class="view-switch"><button data-tool="flat"'+Ri(!x)+'>План</button><button data-tool="volume"'+Ri(x)+'>Объём</button><button data-action="outside" title="Вернуться к дому">Фасад</button></div>',o("#board-foot").innerHTML='<div class="view-switch floor-switch">'+m.map((F,Y)=>'<button data-tool="floor'+Y+'"'+Ri(Y===_)+">"+(Y+1)+" этаж</button>").join("")+"</div>"+(h.custom?an("shell","К дому","facade","board-link"):an("original","Оригинал","Scan","board-link"))+'<div class="view-switch zoom">'+Ir("zoomout","Отдалить","Minus")+Ir("fit","Вписать","Focus")+Ir("zoomin","Приблизить","Plus")+"</div>",c.hidden=x,u.hidden=!x,mt();const N=Ii(L).filter(F=>!F.outer&&(F.a===p||F.b===p)),k=E.length>=Da,G=v.h>=150,j=v.w>=150;l.innerHTML='<div class="bench-row"><h2>Планировка</h2>'+nt()+'</div><div class="room-controls"><div class="bench-row"><label for="room-kind">'+P+"</label><strong>"+_i(v.area)+'</strong></div><select id="room-kind" aria-label="Назначение комнаты">'+Dx(v.kind)+"</select></div>"+_t(f)+'<div class="bench-row add-line"><strong>Добавить комнату</strong><small>Разделить выбранную</small></div><div class="pair">'+an("split0","По ширине","Columns2","solid",k||!j)+an("split1","По глубине","Rows2","solid",k||!G)+"</div>"+an("delete","Убрать комнату","Trash2","remove wide-btn",!N.length)+'<p class="plan-hint">'+(x?"Потяните объёмный план, чтобы повернуть его. Для перемещения стен выберите «План».":"Потяните за стрелки на стене или выберите её и меняйте положение с шагом 10 см. Внешний контур закреплён.")+"</p><h3>Помещения · "+E.length+'</h3><div class="room-list">'+E.map(({id:F,kind:Y,area:st},ct)=>'<button data-select="'+F+'"'+Ri(F===p)+'><i style="background:'+ki[Y][1]+'">'+(ct+1)+"</i>"+ki[Y][0]+"<span>"+_i(st)+"</span></button>").join("")+"</div>"+(h.custom?'<h3>Готовая разбивка этажа</h3><div class="presets">'+["svoi","barn","individual"].map(F=>'<button data-layout="'+F+'">'+sn[F].name+"</button>").join("")+"</div>":"")+'<div class="bottom-tools">'+an("reset","Вернуть исходный этаж","RotateCcw","outline wide-btn")+an("export","Скачать план SVG","Download","outline wide-btn")+'</div><p class="fineprint">Эскиз без толщины стен, окон и дверей. Площади ориентировочные. Изменения несущих конструкций, лестниц и инженерных сетей требуют проверки проектировщика.</p>'}function Pt(L,E=null){p=L,f=E?ta(b(),E,I):null,l.scrollTop=0,Tt()}function xt(L,E,v){const P=Ii(L).find(N=>N.axis===E.axis&&N.pos===v&&N.a===E.a&&N.b===E.b&&N.start<=E.start&&N.end>=E.end);return P?ta(L,P,I):null}function $(L){const E=Math.max(f.low,Math.min(f.high,f.pos+L)),v=Zu(b(),f,E);V(v,p,xt(v,f,E))}function U(L){const E=Ii(b()).filter(k=>!k.outer&&(k.a===p||k.b===p)),v=L?f:E.sort((k,G)=>G.end-G.start-(k.end-k.start))[0];if(!v)return;const P=p===v.a?v.b:v.a,N=L?p:P;V(cx(b(),L?P:p,N),N),r("Помещения объединены")}function H(){const L=Lc(b()).replace("<svg ",'<svg width="1400" height="1100" '),E=document.createElement("a");E.href=URL.createObjectURL(new Blob([L],{type:"image/svg+xml"})),E.download=h.file+"-floor-"+(_+1)+".svg",E.click(),setTimeout(()=>URL.revokeObjectURL(E.href),2e3)}function lt(L){const E=L.target.closest("button");if(!E||!g||E.disabled)return;const{tool:v,component:P,option:N,select:k,layout:G}=E.dataset,j=h.custom;if(P)return tt({...j,[P]:+N});if(k)return Pt(k);if(G){const Y=Gr(sn[G]),st=Ku(Y[_]||Y[0],j.width,j.depth);st&&V(st,Vs(st));return}if(!v)return;if(v==="undo")return W(A,C);if(v==="redo")return W(C,A);if(v==="reset"){const Y=Gr(h)[_];return V(Y,Vs(Y))}if(v==="export")return H();if(v==="original")return s(_);if(v==="draw"||v==="shell"||v.startsWith("floor")){B(v==="shell"?"b":String(v==="draw"?_+1:Number(v.at(-1))+1)),t();return}if(v==="volume"||v==="flat")return x=v==="volume",x||y?.clear(),Tt();if(v==="fit"||v.startsWith("zoom")){const Y=v==="fit"?0:v==="zoomin"?1.25:.8;if(x)return y.zoom(Y);const st=Math.max(1,Math.min(3,T*Y)),ct=(c.scrollLeft+c.clientWidth/2)/T,R=(c.scrollTop+c.clientHeight/2)/T;T=st,mt(),c.scrollTo(ct*T-c.clientWidth/2,R*T-c.clientHeight/2);return}if(v==="whole"||v==="part")return I=v==="whole",f=ta(b(),f,I),Tt();if(v==="more"||v==="less")return $(v==="more"?10:-10);if(v==="delete"||v==="combine")return U(v==="combine");if(v.startsWith("split")){const Y=lx(b(),p,+v.at(-1));if(!Y)return r("Выберите другое направление или помещение");V(Y.grid,Y.next),l.scrollTop=0;return}if(v.startsWith("levels"))return tt({...j,levels:+v.at(-1)});const F=v.slice(0,-1);(F==="width"||F==="depth")&&tt({...j,[F]:j[F]+(v.endsWith("+")?50:-50)})}l.addEventListener("change",L=>{L.target.id==="room-kind"&&V({...b(),labels:{...b().labels,[p]:L.target.value}})}),a.addEventListener("click",lt),l.addEventListener("click",lt);function z(L){const E=L.target.closest("[data-room],[data-wall]");if(!E)return;const{wall:v,room:P}=E.dataset;if(P)return{id:P};const N=Ii(b())[Number(v)];if(!(!N||N.outer))return{id:p===N.b?p:N.a,edge:ta(b(),N,I)}}c.addEventListener("pointerdown",L=>{if(L.button!==0||M)return;const E=z(L);if(!E&&T===1)return;const{id:v,edge:P}=E||{id:p},N=c.firstChild.getScreenCTM().inverse(),k=G=>{const j=new DOMPoint(G.clientX,G.clientY).matrixTransform(N);return P?.axis?j.y:j.x};M={id:v,pointer:L.pointerId,edge:P,coord:k,start:k(L),x:L.clientX,y:L.clientY,left:c.scrollLeft,top:c.scrollTop},c.setPointerCapture(L.pointerId),P&&(L.preventDefault(),Pt(v,P))}),c.addEventListener("pointermove",L=>{if(!M||M.pointer!==L.pointerId)return;if(!M.edge){T>1&&c.scrollTo(M.left+M.x-L.clientX,M.top+M.y-L.clientY);return}const{edge:E,coord:v,start:P}=M,N=Math.min(E.high,Math.max(E.low,E.pos+10*Math.round((v(L)-P)/10)));if(N===M.pos)return;M.pos=N,M.g=Zu(b(),E,N),M.w=xt(M.g,E,N)||E,mt(M.g,M.w);const k=l.querySelector(".wall-step b");k&&(k.textContent=En(M.w.pos)+" м "+(E.axis?"сверху":"слева"));const G=zi(M.g).find(j=>j.id===p);l.querySelector(".room-controls strong").textContent=_i(G.area),l.querySelector(".room-controls label").textContent=G.area===G.w*G.h?En(G.w)+" × "+En(G.h)+" м":"Сложный контур"});function K(L){if(!M||M.pointer!==L.pointerId)return;const E=M;if(M=null,L.type==="pointerup"){if(E.edge&&E.g&&E.g!==b())return V(E.g,p,E.w);if(!E.edge&&Math.hypot(E.x-L.clientX,E.y-L.clientY)<8)return Pt(E.id)}Tt()}for(const L of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(L,K);return c.addEventListener("keydown",L=>{const E=z(L);E&&["Enter"," "].includes(L.key)&&(L.preventDefault(),Pt(E.id,E.edge))}),window.addEventListener("keydown",L=>{!g||o("#modal").open||L.target.matches("input,select")||(L.metaKey||L.ctrlKey)&&L.key.toLowerCase()==="z"&&(L.preventDefault(),L.shiftKey?W(C,A):W(A,C))}),{load:O,show:B,get page(){return g},get edits(){return d?m:null},get plans(){return m}}}const $r=Object.values(sn),Dc=n=>n.toLowerCase().replaceAll("ё","е").replaceAll("хл","xl").replace(/(\d)\s*(?:на|[xх×*])\s*(?=\d)/g,"$1×").replace(/[,]/g,".").replace(/(\d+\.\d+|\d+)(?=×|\s|$)/g,t=>String(Number(t))).replace(/[^a-zа-я0-9×.]+/g," ").trim(),Ox=new Map($r.map(n=>[n,Dc([n.name,n.dimensions,n.dimensions.split("×").reverse().join("×"),n.id,n.url.split("/").pop(),n.area,n.design?.blocks.some(t=>t.walls[0].includes("g"))?"гараж":""].join(" "))]));function Fx({query:n="",floors:t="",beds:e="",area:i="",sort:s=""}){const r=Dc(n).split(" "),o=$r.filter(a=>{if(t&&a.floorCount!==Number(t)||e&&Math.min(4,a.beds)!==Number(e)||i==="small"&&a.areaValue>=100||i==="medium"&&(a.areaValue<100||a.areaValue>=150)||i==="large"&&a.areaValue<150)return!1;const l=Ox.get(a);return r.every(c=>c.includes("×")?l.split(" ").includes(c):r.length>1&&/^\d$/.test(c)?Dc(a.name).split(" ").includes(c):l.includes(c))});return(s==="asc"||s==="desc")&&o.sort((a,l)=>(a.areaValue-l.areaValue)*(s==="asc"?1:-1)),s==="name"&&o.sort((a,l)=>a.name.localeCompare(l.name,"ru",{numeric:!0})||a.areaValue-l.areaValue),o}function na(n,t,e){return'<label class="picker-select"><select name="'+n+'" aria-label="'+t+'"><option value="">'+t+"</option>"+e.map(([i,s])=>'<option value="'+i+'">'+s+"</option>").join("")+"</select>"+kt("ChevronDown",16)+"</label>"}let nf={};function zx(n,t,e,i,s){const r='<form class="picker-tools"><label class="search">'+kt("Search",19)+'<input type="search" name="query" aria-label="Поиск домов" placeholder="Название или размер" autocomplete="off"></label>'+na("floors","Этажи",[[1,"1 этаж"],[2,"2 этажа"]])+na("beds","Спальни",[[1,"1 спальня"],[2,"2 спальни"],[3,"3 спальни"],[4,"4 и более"]])+na("area","Площадь",[["small","До 100 м²"],["medium","100–149 м²"],["large","От 150 м²"]])+na("sort","Сортировка",[["name","По названию"],["asc","Сначала компактные"],["desc","Сначала просторные"]])+'<button type="reset" title="Сбросить фильтры" aria-label="Сбросить фильтры">'+kt("RotateCcw",18)+"</button></form>";e('Выберите дом <span class="result-count" aria-live="polite"></span><button class="new-project" data-action="create">'+kt("Plus",17)+"Свой дом</button>",r+'<div class="picker-scroll"><div class="project-cards"></div><div class="no-projects" hidden>Подходящих домов нет<button class="btn secondary" type="button">Сбросить фильтры</button></div></div>',"catalog");const o=n.querySelector("form"),a=n.querySelector(".project-cards"),l=n.querySelector(".no-projects");if(location.hash!=="#catalog")for(const[u,h]of Object.entries(nf))o.elements.namedItem(u).value=h;function c(){const u=Object.fromEntries(new FormData(o)),h=Fx(u);nf=h.length?u:{},n.querySelector(".result-count").textContent=h.length===$r.length?$r.length:h.length+" из "+$r.length,!u.sort&&h.includes(t)&&h.unshift(h.splice(h.indexOf(t),1)[0]),l.hidden=h.length!==0,o.querySelector("[type=reset]").disabled=!Object.values(u).some(Boolean),a.innerHTML=h.map((m,d)=>{const g=m===t;return'<button class="project-card" data-action="choose" data-project="'+m.id+'" aria-pressed="'+g+'"><img loading="'+(d<6?"eager":"lazy")+'" decoding="async" src="'+i(m.cover)+'" alt="">'+(g?'<span class="selected">'+kt("Check",14)+"Выбран</span>":"")+'<span class="name">'+m.name+" <span>"+m.dimensions+' м</span></span><span class="stats">'+s(m)+"</span></button>"}).join(""),a.parentElement.scrollTop=0}o.addEventListener("submit",u=>{u.preventDefault(),a.childElementCount===1&&a.firstElementChild.click()}),o.addEventListener("input",c),o.addEventListener("reset",u=>{u.preventDefault();for(const h of o.querySelectorAll("input,select"))h.value="";c()}),l.querySelector("button").onclick=()=>o.reset(),c()}function Bx(n,t,e,i){const s=[t.cover,...t.views],r=s.map((c,u)=>u===0?"Обложка":(t.id==="barnfamily"?"Вид ":"Фасад ")+u);e(dr(t),'<div class="source-image plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб изображения"><img alt=""></button></div><div class="view-strip">'+s.map((c,u)=>'<button data-slide="'+u+'"><img alt="" src="'+i(c)+'">'+r[u]+"</button>").join("")+'</div><a href="'+t.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+kt("ArrowUpRight",16)+"</a>","sources");const o=n.querySelector(".source-image img"),a=[...n.querySelectorAll("[data-slide]")];function l(c){o.closest(".source-image").classList.remove("zoomed"),o.src=i(s[c]),o.alt=r[c]+" · "+t.name,a.forEach((u,h)=>u.setAttribute("aria-pressed",String(h===c)))}a.forEach((c,u)=>c.onclick=()=>l(u)),l(s.length>1?1:0)}const{PI:Ur,min:Ve,max:Gs,hypot:kx}=Math,sf="#fbfaf5",li="#24282b",Nr="#17191b",Mn=.65,ci=3.54,Hx={w:[1.44,1.3,2.88],m:[1.15,1.38,2.76],s:[.83,1.96,2.72],r:[.81,1.16,2.88],q:[2,1.25,2.9],v:[.99,.81,2.95],f:[1.69,.75,2.99],t:[1.8,1,2.9],a:[1.27,.77,2.81],b:[1.05,.68,2.89],j:[1.01,2.61,4.99],p:[1.96,.81,2.96],y:[2.15,1.13,2.95],d:[1.14,.65,2.88],g:[3.03,.04,2.88]};function Vx(n,t){const e=t.design,{root:i,group:s,material:r,box:o,beam:a,pole:l,panel:c,polygon:u,batch:h}=qi(),m=(E=.73)=>r(sf,{roughness:E}),d=e.blocks[0],g=t.start.windows[1]===3,_=m(),p=m(),f=m(.54),M=m(.56),y=m(),x=m(),T=m(),A=m(),C=m(.5),I=m(),b=m(),S=g?li:sf,O=Ia(n.panorama),B=r("#bdbbb2",{metalness:.4,roughness:.36}),Z=new gn({color:"#fff1c8"}),it={guards:s(i),seams:s(i),rails:s(i)},W=[],V=(E,v,P,N)=>s(E,v,0,P,N*Ur/2);function tt(E,v,P){o(E,li,v,P,.113,.155,.33,.173);for(const N of[-.135,.135])o(E,Z,v,P+N,.124,.144,.051,.172);E.updateWorldMatrix(!0,!1),W.push(new q(v,P,.51).applyMatrix4(E.matrixWorld).toArray())}function nt(E,v,P,N){if(N){o(E,A,v,1.456,.065,P+.185,2.912,.15),o(E,li,v,1.411,.143,P,2.84,.06);for(let G=0;G<13;G++)o(E,C,v,.114+G*.213,.172,P-.051,.207,.061);o(E,li,v,.68,.216,.33,.058,.068);return}const k=s(E,v,Mn,0);o(k,A,0,1.096,.076,P,2.207,.163),o(k,Nr,0,1.054,.155,P-.114,2.137,.085),o(k,"#383532",0,1.064,.194,P-.161,2.087,.041);for(const G of[.531,1.582])o(k,"#272726",0,G,.217,P-.335,.901,.024),o(k,"#393939",0,G,.232,P-.422,.79,.023);o(k,B,-.36,1.021,.239,.062,.157,.052),l(k,B,-.36,1.048,.251,-.36,1.048,.32,.022),l(k,B,-.36,1.048,.32,-.185,1.048,.32,.02),o(k,Nr,0,.014,.196,P+.04,.033,.396)}function pt(E,v,P,N,k,G,j){const F=v-P/2,Y=v+P/2,st=Gs(k,G)-N,ct=J=>k+(G-k)*(J-F)/P;u(E,O,[[F,N],[Y,N],[Y,G],[F,k]],.098,(J,et)=>[(J-F)/P,(et-N)/st]);for(const[J,et,ht,X,rt]of[[A,0,.064,.094,.151],[C,.054,.064,.121,.113],[Nr,.115,.013,.105,.04]]){o(E,J,v,N+et+ht/2,X,P-2*et,ht,rt);for(const ut of[F+et+ht/2,Y-et-ht/2]){const Mt=ct(ut)-et;o(E,J,ut,(N+et+Mt)/2,X,ht,Mt-N-et,rt)}a(E,J,F+et,ct(F+et)-et-ht/2,Y-et,ct(Y-et)-et-ht/2,X,ht*1.14,rt)}o(E,A,v,N+.01,.131,P+.065,.044,.226),o(E,Nr,v,N-.032,.086,P+.048,.024,.138);const R=P>1.91&&j!=="p"?3:P>1.1&&j!=="a"?2:1;for(let J=1;J<R;J++){const et=F+P*J/R;o(E,Nr,et,(N+ct(et))/2,.106,.112,ct(et)-N-.2,.034),o(E,C,et,(N+ct(et))/2,.128,.09,ct(et)-N-.143,.086)}const w=j==="p"||j==="a"?Ve(k,G)-.33:N+.56;st>1.93&&w>N+.31&&w<Ve(k,G)-.2&&o(E,C,v,w,.125,P-.126,.071,.074),j==="b"&&o(E,B,v+P*.34,N+.98,.193,.144,.026,.076)}function mt(E,v,P){const N=[[v-1.11,3.24],[v+1.11,3.24],[v+1.11,P-.59],[v,P],[v-1.11,P-.59]];u(E,O,N,.091,(k,G)=>[(k-v)/2.22+.5,(G-3.24)/(P-3.24)]),N.forEach(([k,G],j)=>{const[F,Y]=N[(j+1)%N.length];a(E,A,k,G,F,Y,.12,.099,.141)}),o(E,C,v,(P+3.24)/2,.132,.075,P-3.24,.104)}const _t=E=>E!==d&&d.roof==="gable"&&d.extend?.[0]>0;function Tt(E,v,P,N,k,G,j=.454){const{h:F,rise:Y}=P,st=N/2,ct=_t(P),R=ct?-P.x:0,w=rt=>{if(!ct)return F+(k?Y*(1-Math.abs(rt)/st):0);const ut=P.x+(v===0?rt:v===1?P.w/2:-P.w/2);return d.h+d.rise*(1-Math.abs(ut)*2/d.w)},J=v%2?p:_;j<1&&(c(E,y,-st,st,.005,.456,-.007),o(E,li,0,.45,.013,N+.024,.052,.082));const et=[[-st,j],[st,j],[st,w(st)]];k&&Math.abs(R)<st&&et.push([R,w(R)]),et.push([-st,w(-st)]);const ht=P.accent?p:J;if(e.storeys&&(c(E,_,-st,st,.454,ci,0),et[0][1]=et[1][1]=ci,o(E,li,0,ci,.015,N,.036,.055)),u(E,e.storeys?p:ht,et,0),e.stripe&&P===d&&v%2===0){const rt=e.stripe/2;u(E,p,[[-rt,.45],[rt,.45],[rt,w(rt)],[0,w(0)],[-rt,w(rt)]],.044);for(const ut of[-rt,rt])o(E,li,ut,(w(rt)+.46)/2,.051,.043,w(rt)-.46,.052)}for(const rt of[-1,1]){const ut=w(rt*st);o(E,S,rt*(st-.024),(ut+j)/2,.013,.116,ut-j,.085),k&&!ct&&a(E,T,0,F+Y-.09,st*rt,F-.09,.045,.147,.117)}if(e.half){for(const rt of[.67,2.956])o(E,S,0,rt,.073,N,.104,.09);for(let rt=-st+.16;rt<st;rt+=1.38)o(E,S,rt,(w(rt)+.45)/2,.059,.11,w(rt)-.45,.078);for(const rt of[-1,1])a(E,S,rt*(st-.1),.68,rt*(st-1.3),2.93,.058,.096,.073)}if(k&&(P.vent||P===d&&e.vent)){const rt=F+Y-.69;o(E,S,0,rt,.068,.497,.451,.117),o(E,li,0,rt,.131,.379,.334,.037);for(let ut=-2;ut<=2;ut++)o(E,S,0,rt+ut*.063,.153,.379,.032,.069).rotation.x=-.36}G.split("/").forEach((rt,ut)=>{const Mt=[...rt.matchAll(/([a-z])(\d+)/g)].map(([,St,gt])=>[St,(Number(gt)/100-.5)*N]);Mt.forEach(([St,gt],Ct)=>{const[Wt,Bt,Lt]=Hx[St],qt=Ve(Wt,2*(st-Math.abs(gt)-.114),Ct?gt-Mt[Ct-1][1]-.121:1/0,Ct+1<Mt.length?Mt[Ct+1][1]-gt-.121:1/0);if(St==="d"||St==="g"){nt(E,gt,qt,St==="g");const yt=gt+(gt>0?-1:1)*(qt/2+.299);tt(E,yt,2.452);return}let Q=Bt+ut*2.85;const wt=yt=>{const vt=w(yt)-.319;return(St==="a"||St==="p"||St==="t"&&ut)&&k?Ve(vt,St==="a"||St==="p"?4.95:7.09):Ve(Lt+ut*2.85,vt)};let At=wt(gt-qt/2),Ut=wt(gt+qt/2);if(["a","p","t"].includes(St)||(At=Ut=Ve(At,Ut)),ut&&(Q=Gs(3.69,Ve(Q,Ve(At,Ut)-.49))),pt(E,gt,qt,Q,Gs(Q+.42,At),Gs(Q+.42,Ut),St),St==="y"&&k){mt(E,gt,Ve(w(gt)-.37,4.61));for(const yt of[-1,1])pt(E,gt+yt*1.59,.66,1.13,2.95,2.95,"r")}St==="b"&&tt(E,gt+(gt>0?-1:1)*(qt/2+.21),Q+1.76)})})}function Pt(E,v,P,N,k,G,j,F=!1){const Y=Math.atan2(-N,G-k),st=kx(G-k,N),ct=v/2,R=P/2;function w(X){const rt=s(X,0,k,j);return rt.rotation.x=Y,rt}const J=w(E),et=[[-ct,0],[ct,0],[R,st]];R>.001&&et.push([-R,st]),u(J,f,et,0),u(J,x,et.slice().reverse(),-.176);for(const X of[-1,1])a(J,T,ct*X,0,R*X,st,-.096,.109,.163),a(J,M,ct*X,0,R*X,st,.004,.119,.052);if(o(J,T,0,.008,-.099,v+.06,.117,.164),o(J,M,0,-.033,-.006,v+.178,.099,.063),l(E,S,-ct,k-.17,j+.093,ct,k-.17,j+.093,.073,12),!F){const X=w(E.userData.guards);for(const rt of[.085,.183])l(X,M,-ct+.47,.553,rt,ct-.47,.553,rt,.021,8);for(let rt=-ct+.55;rt<ct-.45;rt+=.83)o(X,M,rt,.553,.081,.043,.19,.207)}const ht=w(E.userData.seams);for(let X=-ct+.23;X<ct-.1;X+=.48){const rt=ct-R<.01?st:st*Ve(1,(ct-Math.abs(X))/(ct-R));o(ht,M,X,rt/2,.016,.034,rt,.056)}}function xt(E,v,P){const N=V(i,E,v,P);return N.userData.seams=V(it.seams,E,v,P),N.userData.guards=V(it.guards,E,v,P),N}function $(E,v,P,N,k,G,j,F=.51,Y=!1){const st=P+F*2,ct=N+F*2;if(k==="flat"){const rt=xt(E,v,0);Pt(rt,st,st,ct,G,G+j,ct/2,Y);for(const ut of[-1,1])o(i,M,E+ut*st/2,G+.075,v,.1,.235,ct);o(i,M,E,G+j-.087,v-ct/2,st,.19,.152);return}const R=k==="hip",w=k==="cross",J=R?Ve(P,N):w?N:P,et=R?Math.abs(P-N):w?P+2*F:N+2*F,ht=G-F*2*j/J+.154,X=G+j+.154;for(let rt=0;rt<4;rt++){if(!R&&rt%2!==(w?0:1))continue;const ut=rt%2?ct:st,Mt=J/2+F,St=(rt%2?st:ct)/2;Pt(xt(E,v,rt),ut,R?Gs(0,ut-2*Mt):ut,Mt,ht,X,St,Y)}if(et>.01){const rt=R?P>N:w,ut=rt?et/2:0,Mt=rt?0:et/2;l(i,M,E-ut,X,v-Mt,E+ut,X,v+Mt,.088,12)}}for(const E of e.blocks){const{w:v,d:P,roof:N,h:k,rise:G,walls:j,tail:F=0,extend:Y=[0,0,0,0]}=E,st=E.x-e.cx,ct=E.z-e.cz;for(let X=0;X<4;X++){if(X===2&&_t(E))continue;const rt=X<2?1:-1,ut=V(i,st+(X%2?rt*v/2:0),ct+(X%2?0:rt*P/2),X);Tt(ut,X,E,X%2?P:v,X%2?N==="cross":N==="gable",j[X])}if(_t(E))continue;const[R,w,J,et]=Y,ht=E.tight?.14:.505;if($(st+(w-et)/2,ct+(R-J-F)/2,v+w+et,P+R+J+F,N,k,G,ht),!E.tight&&N!=="flat"){const X=N==="cross"?0:1;for(const rt of[-1,1]){const ut=V(i,st,ct,X+(rt===1?0:2)),Mt=(X?v:P)/2,St=-(X?P:v)/2+.173,gt=k-G*ht/(N==="hip"?Ve(v,P)/2:Mt),Ct=Mt+.102;l(ut,S,St,gt,Mt+ht+.089,St,gt-.237,Ct,.052),l(ut,S,St,gt-.237,Ct,St,.44,Ct,.052),l(ut,S,St,.44,Ct,St,.296,Ct+.169,.052)}}}function U(E,v,P,N,k,G=!1){const j=P-v;if(j<.15)return;const F=Math.ceil(j/2.1);for(let Y=0;Y<=F;Y++){const st=v+j*Y/F;o(E,S,st,k+.44,N,.092,.89,.091),o(E,S,st,k+.91,N,.123,.048,.125)}for(const Y of G?[.113,.829]:[.185,.414,.644,.866])o(E,S,(v+P)/2,k+Y,N,j,.095,.07);if(G)for(let Y=v+.17;Y<P-.09;Y+=.17)o(E,S,Y,k+.46,N,.054,.718,.049)}for(const E of e.decks){let w=function(rt){rt===Mn&&(o(ct,y,0,.233,0,v,.434,P),o(ct,li,0,.455,0,v+.023,.037,P+.014)),o(ct,b,0,rt-.123,0,v+.026,.15,P+.012);const ut=Math.ceil(P/.14);for(let Mt=0;Mt<ut;Mt++)o(ct,I,0,rt-.026,-st+(Mt+.5)*P/ut,v+.062,.053,P/ut-.005)};var L=w;const{w:v,d:P,face:N,step:k,simple:G=!1}=E,j=E.cx-e.cx,F=E.cz-e.cz,Y=v/2,st=P/2,ct=V(i,j,F,N),R=V(it.rails,j,F,N);w(Mn);const J=E.wide?v-.21:Ve(1.37,v-.12),et=k===!1?Y-.084:Gs(-Y+.076,k-J/2),ht=k===!1?Y-.084:Ve(Y-.076,k+J/2);if(k!==!1){for(let rt=0;rt<3;rt++){const ut=(3-rt)*Mn/4;o(ct,I,(et+ht)/2,ut-.032,st+.158+.296*rt,ht-et,.065,.326),o(ct,b,(et+ht)/2,ut-.11,st+.235+.296*rt,ht-et-.026,.113,.063)}for(const rt of[et+.069,ht-.069])a(s(ct,rt,0,st,-Ur/2),b,0,.455,.873,.039,0,.133,.119)}if(G||(U(R,-Y+.087,et,st-.086,Mn,E.bars),U(R,ht,Y-.087,st-.086,Mn,E.bars)),E.balcony&&(w(ci),o(ct,x,0,ci-.248,0,v,.114,P),U(ct,-Y+.088,Y-.088,st-.088,ci)),E.enclosed){const rt={x:E.x,w:v,h:d.h,rise:d.rise},ut=ci-.19;o(ct,x,0,ut-.046,0,v,.095,P),Tt(s(ct,0,0,st),0,rt,v,!0,"/"+E.enclosed,ut),Tt(s(ct,Y,0,0,Ur/2),1,rt,P,!1,"",ut)}let X=3.12;if(E.roof==="shed"||E.roof==="balcony"){const rt=E.balcony?5.13:Ve(3.55,d.h+.026);X=rt-Ve(.56,.23*P),Pt(xt(j,F,N),v+.51,v+.51,P+.45,X,rt,st+.337,!0),X-=.133}else if(E.roof==="gable"||E.roof==="truss"){const rt=Ve(1.39,v*.235);if($(j,F,N%2?P:v,N%2?v:P,N%2?"cross":"gable",X,rt,.295,!0),E.roof==="gable")u(ct,_,[[-Y,X-.072],[Y,X-.072],[0,X+rt]],st);else{o(ct,S,0,X+rt*.49,st,.115,rt,.106);for(const ut of[-1,1])a(ct,S,0,X,ut*v*.26,X+rt*.5,st,.094,.1)}}else if(E.roof==="hip")$(j,F,N%2?P:v,N%2?v:P,"hip",3.08,.93,.414,!0),X=3.06;else if(E.roof==="span"&&(X=E.enclosed?ci-.26:d.h-.086,E.truss)){o(ct,S,0,X+d.rise*.5,st,.105,d.rise,.12);for(const rt of[-1,1])a(ct,S,0,X,rt*v*.285,X+d.rise*.42,st,.09,.089)}for(const rt of[-1,1]){const ut=rt*(Y-.09);E.roof!=="open"&&(o(ct,S,ut,(Mn+X)/2,st-.084,.133,X-Mn,.143),o(ct,S,ut,Mn+.069,st-.084,.174,.144,.186),o(ct,S,ut,X-.119,st-.084,.177,.14,.18));const Mt=s(R,ut,0,0,-Ur/2);if(E.screen&&rt>0)for(let St=.827;St<X-.06;St+=.187)o(ct,S,ut,St,0,.066,.094,P-.125);else U(Mt,-st+.093,st-.085,0,Mn,E.bars);E.balcony&&U(s(ct,ut,0,0,-Ur/2),-st+.085,st-.082,0,ci)}if(E.roof!=="open"&&(o(ct,S,0,X-.071,st-.079,v+.026,.143,.157),v>4.65&&!E.wide))for(const rt of[-v*.219,v*.219])k!==!1&&rt>et-.062&&rt<ht+.062||o(ct,S,rt,(Mn+X)/2,st-.082,.115,X-Mn,.123)}const H=new Ne,lt={};for(const[E,v]of Object.entries(it))lt[E]=h(v),i.remove(v),H.add(lt[E]);H.add(h());function z(E,v,P=1,N=v[0]){const k=N?n.map(N):null;!!k!=!!E.map&&(E.needsUpdate=!0),E.map=k,E.color.set(Zn(v)).multiplyScalar(P)}function K(E){const v=vr(E),P=v.roof[0]==="seam";for(const[N,k]of[[_,v.front],[p,v.side]])z(N,k,k[0]==="brick"?1.64:1.23);z(f,v.roof,1.31,P?null:v.roof[0]),z(M,v.roof,.88,null),z(x,v.soffits,1.22),z(T,v.soffits,1.08,v.soffits[0]==="plank"?"grain":null),z(C,v.windows,1.07,v.windows[1]>5?"grain":null),A.color.set(v.trim?Zn(v.windows):S),z(y,v.base,.99),z(I,v.porch,1.25,"grain"),z(b,v.porch,1.07,"grain"),lt.guards.visible=v.guard,lt.rails.visible=v.rail,lt.seams.visible=P}return{model:H,roof:f,glass:O,lamps:W,update:K}}const qe=4.52,Li=7.02,Ie=.51,ud=(Li-qe)/3,Or=n=>Li-Math.abs(n)*ud,Fr="#1e2023",Ws="#101216",ke="#2c2d30";function fd(n){const{root:t,group:e,material:i,box:s,beam:r,pole:o,panel:a,polygon:l,batch:c}=qi(),u=new Ne,h=e(t),m=n.map("grain"),d=Ia(n.panorama),g=(L=.74)=>i("#ffffff",{roughness:L,map:m}),_=g(),p=g(),f=g(.57),M=g(),y=g(),x=g(.48),T=g(),A=g(.58),C=i(Fr,{roughness:.65}),I=g(),b=g(),S=g(),O=g(.52),B=i("#acada6",{metalness:.28,roughness:.29}),Z=new gn({color:"#fff4c4"});function it(L,E,v,P,N,k=N,G=!1,j=!1,F=0){const Y=e(L,0,0,F),st=v-E,ct=Math.max(N,k)-P,R=(E+v)/2,w=ht=>N+(k-N)*(ht-E)/st;function J(ht,X,rt,ut,Mt){s(Y,ht,R,P+X/2+Mt,rt,st-2*Mt,X,ut);for(const St of[E+Mt+X/2,v-Mt-X/2]){const gt=w(St)-Mt;s(Y,ht,St,(P+Mt+gt)/2,rt,X,gt-P-Mt,ut)}r(Y,ht,E+Mt,w(E+Mt)-X/2-Mt,v-Mt,w(v-Mt)-X/2-Mt,rt,X*1.1,ut)}if(l(Y,d,[[E,P],[v,P],[v,k],[E,N]],.075,(ht,X)=>[(ht-E)/st,(X-P)/ct]),J(C,.064,.088,.135,0),J(x,.073,.102,.089,.056),J(Ws,.016,.093,.055,.123),s(Y,C,R,P-.004,.103,st+.06,.03,.21),s(Y,Ws,R,P-.03,.065,st+.024,.022,.1),G){const ht=w(R)-.055;s(Y,x,R,(P+ht)/2,.11,.103,ht-P-.08,.086);for(const X of[-.055,.055])s(Y,Ws,R+X,(P+ht)/2,.087,.013,ht-P-.098,.037)}if(j){const ht=w(R)-.135,X=k>N?v:E;s(Y,x,(X+R)/2,ht,.112,Math.abs(R-X)-.075,.07,.07)}}for(const L of[-1,1]){const E=e(t,L*4.5,0,0,L*Math.PI/2),v=L===-1?.4:-.4,P=v-.62,N=v+.62;a(E,y,-2.945,2.945,0,Ie,-.045),l(E,_,[[-3,Ie],[3,Ie],[3,qe],[0,Li],[-3,qe]],0);const k=e(h,L*4.5,0,0,L*Math.PI/2);l(k,p,[[P,Ie],[N,Ie],[N,Or(N)],[0,Li],[P,Or(P)]],.048);for(const G of[P,N])s(k,b,G,(Or(G)+Ie)/2,.033,.044,Or(G)-Ie,.066);s(E,ke,0,Ie-.003,-.002,6.03,.045,.112);for(const G of[-1,1]){const j=G*3;s(E,I,j,(qe+Ie)/2,.074,.096,qe-Ie,.15),r(E,S,0,Li-.048,j*1.014,qe-.08,.101,.148,.22),r(E,A,0,Li+.059,j*1.029,qe+.059-.078,.19,.107,.06),s(E,A,j*1.018,qe-.006,.19,.061,.113,.063)}L===-1?(it(E,-1.98,P-.012,1.19,3.126,3.126,!0),it(E,N+.012,1.995,1.19,3.126),it(E,-1.98,P-.012,3.81,4.84,6.3,!0,!0),it(E,N+.012,1.995,3.81,5.63,4.84)):(it(E,N+.012,1.995,1.19,3.126,3.126,!0),it(E,N+.012,1.995,3.81,6.3,4.84,!0,!0),it(E,-1.98,P-.012,3.81,4.84,5.63))}for(const L of[-1,1]){const E=e(t,0,0,3*L,L===1?0:Math.PI);a(E,y,-4.455,4.455,0,Ie,-.055),a(E,p,-4.5,4.5,Ie,qe,0),s(E,ke,0,Ie-.01,0,9,.044,.095),s(E,b,0,qe-.035,0,9.045,.075,.096);for(const G of[-4.47,4.47])s(E,b,G,(qe+Ie)/2,.03,.084,qe-Ie,.056);L===1?(it(E,-3.22,-1.705,2.21,2.927,2.927,!0,0,.03),it(E,1.92,3.432,2.21,2.927,2.927,!0,0,.03)):it(E,-.73,.574,2.46,3.128,3.128,!0,0,.03);const v=e(E,0,qe,0);v.rotation.x=-Math.atan(1/ud);const P=Math.hypot(3,Li-qe);s(v,S,0,P/2-.046,-.016,9.36,P+.11,.132),a(v,f,-4.706,4.706,-.105,P+.084,.055),s(v,A,0,-.071,.009,9.42,.09,.121);for(const G of[-4.682,4.682])s(v,A,G,P/2,.055,.066,P+.222,.057);const N=e(v);for(let G=-9;G<=9;G++)s(N,O,G*.48,P/2,.08,.032,P+.18,.061);const k=e(v);for(let G=-7;G<=7;G++){const j=G*.629;s(k,A,j,.744,.091,.071,.285,.068),s(k,A,j,.745,.167,.031,.083,.194),s(k,A,j,.806,.171,.033,.235,.034).rotation.x=-.8}for(const G of[.154,.23])o(k,A,-4.55,.724,G,4.55,.724,G,.022);u.add(c(k),c(N)),v.remove(k,N)}s(t,A,0,Li+.093,0,9.46,.092,.146);const W=e(t,.18,0,3);function V(){const L=e(W);s(L,Ws,0,1.644,.075,1.153,2.283,.166),s(L,ke,0,1.655,.144,1.039,2.125,.095),s(L,Fr,0,1.66,.196,.958,2.048,.033);for(let E=0;E<6;E++)s(L,Ws,0,.94+E*.273,.213,.923,.008,.01);s(L,B,-.393,1.57,.225,.045,.194,.024),o(L,B,-.397,1.62,.224,-.397,1.62,.302,.022),o(L,B,-.397,1.62,.298,-.263,1.62,.298,.019),s(L,ke,0,.573,.19,1.11,.042,.119);for(const E of[-.773,.773]){s(L,Ws,E,2.315,.096,.156,.351,.17),s(L,Z,E,2.31,.099,.16,.148,.173);for(const v of[-1,1])s(L,Fr,E+.069*v,2.31,.175,.026,.29,.033)}}V(),s(W,ke,0,.223,.741,1.98,.424,1.477),a(W,y,-.986,.986,0,.455,1.498);for(const L of[-1,1]){const E=e(W,L*.996,0,0,L*Math.PI/2);a(E,y,Math.min(-1.5*L,0),Math.max(-1.5*L,0),0,.456,0)}for(let L=0;L<11;L++)s(W,T,0,.5,.07+L*.138,2.058,.096,.133);for(const L of[-.915,.915])s(W,T,L,1.838,1.418,.15,2.58,.15),s(W,T,L,3.05,1.42,.19,.12,.19),s(W,ke,L,.607,1.42,.167,.113,.169);s(W,T,0,3.146,1.418,2.383,.151,.156);const tt=e(W,0,3.608,0);tt.rotation.x=.248,s(tt,M,0,-.075,.96,2.44,.15,1.97),s(tt,f,0,.029,.957,2.54,.063,2.054);const nt=e(tt);for(let L=-6;L<=6;L++)s(nt,A,.197*L,.062,.957,.027,.036,2.054);const pt=c(nt);tt.remove(nt);for(const L of[-1,1])s(tt,A,L*1.246,.023,.975,.06,.122,2.035),s(tt,S,L*1.206,-.104,.974,.055,.119,1.99);s(tt,S,0,-.105,1.93,2.452,.116,.068),s(tt,A,0,.016,1.98,2.55,.109,.066),o(tt,ke,-1.276,-.019,2.051,1.277,-.019,2.051,.061),o(W,ke,1.104,3.091,1.971,1.104,2.961,1.971,.05),o(W,ke,1.104,2.975,1.971,1.104,2.78,1.49,.05),o(W,ke,1.104,2.806,1.49,1.104,.21,1.49,.05),o(W,ke,1.104,.225,1.49,1.104,.145,1.691,.051);for(const L of[.5,1.642,2.7])o(W,Fr,1.104,L-.02,1.49,1.104,L+.022,1.49,.064);for(let L=0;L<3;L++)s(W,T,-1.179-.298*L,.382-.135*L,.75,.314,.065,1.516),s(W,ke,-1.168-.298*L,.335-.135*L,.75,.27,.055,1.51);for(const L of[.128,1.397])r(W,ke,-1,.37,-1.873,-.018,L,.113,.105);const mt=e(W);for(let L=0;L<4;L++){const E=.747+L*.212;s(mt,ke,0,E,1.506,1.96,.14,.069),s(mt,ke,.967,E,.721,.069,.14,1.38),r(mt,ke,-.944,E,-1.926,E-.423,1.505,.124,.068)}s(mt,ke,-1.913,.565,1.504,.088,1.068,.088),s(mt,ke,.949,.986,.088,.085,.936,.085);const _t=c(mt);W.remove(mt);const Tt=e(t);for(const L of[-1,1]){const E=e(Tt,0,0,L*3,L===1?0:Math.PI);for(let P=-22;P<=22;P++)s(E,b,.2*P-.016,(Ie+qe)/2,.011,.016,qe-Ie,.029);const v=e(Tt,L*4.5,0,0,L*Math.PI/2);for(let P=-3;P<=3;P++){const N=P*.2-.4*L-.012,k=Or(N)-Ie;s(v,b,N,k/2+Ie,.059,.015,k,.031)}}const Pt=c(h);t.remove(h);const xt=c(Tt);t.remove(Tt);const[$,U,H,lt]=u.children;u.add(c(),xt,_t,Pt,pt);function z(L,E,v=1,P=E[0]){const N=P?n.map(P):null;!!N!=!!L.map&&(L.needsUpdate=!0),L.map=N,L.color.set(Zn(E)).multiplyScalar(v)}function K(L){const E=vr(L);z(_,E.front,1.21),z(p,E.side,1.13),z(b,E.side,.91,null),z(f,E.roof,1.14,E.roof[0]==="seam"?null:E.roof[0]),z(O,E.roof,1.04,null),z(A,E.roof,.81,null),z(I,E.front,1.02,E.front[0]==="plank"?"grain":null),z(M,E.soffits,1.125),z(S,E.soffits,1.04,E.soffits[0]==="plank"?"grain":E.soffits[0]),z(T,E.porch,1.05,"grain"),z(y,E.base,.825),z(x,E.windows,.99,E.windows[1]>5?"grain":null),C.color.set(E.trim?Zn(E.windows):Fr),$.visible=H.visible=E.guard,U.visible=lt.visible=E.roof[0]==="seam",pt.visible=["metal","seam"].includes(E.roof[0]),_t.visible=E.rail,xt.visible=E.side[0]==="metal",Pt.visible=!E.uniform&&(E.side[0]!==E.front[0]||E.side[1]!==E.front[1])}return{model:u,update:K,glass:d,roof:f,lamps:[[-.59,2.31,3.54],[.95,2.31,3.54],[.16,2.79,4.24]]}}const Ze=4.45,we=5.075,Xs=we-2.15,El=we-4.61,ns=we-1.5,qs=.35,In=.705,yn=3.665,da=7.79,po=.45,Tl=Math.atan(po),Gx=Math.hypot(1,po),Un=n=>da-po*Math.abs(n),_e="#fbfaf5",Pi="#2b2c31",ia="#18191c";function Wx(n){const{root:t,group:e,material:i,box:s,beam:r,pole:o,panel:a,polygon:l,batch:c}=qi(),u=($=.74)=>i(_e,{roughness:$}),h=u(),m=u(),d=u(),g=u(),_=u(),p=u(.52),f=u(.53),M=u(),y=u(),x=Ia(n.panorama),T=u(.52),A=u(),C=i("#bebeb6",{roughness:.36,metalness:.3}),I=new gn({color:"#fff6d3"}),b={rails:e(t),guards:e(t),seams:e(t),carport:e(t),carSeams:e(t),carGuards:e(t)};function S($,U,H,lt,z,K=z,L=0,E=0,v=!1){const P=H-U,N=Math.max(z,K)-lt,k=(U+H)/2,G=j=>z+(K-z)*(j-U)/P;l($,x,[[U,lt],[H,lt],[H,K],[U,z]],.076,(j,F)=>[(j-U)/P,(F-lt)/N]);for(const[j,F,Y,st,ct]of[[A,.059,.073,.135,0],[T,.062,.105,.086,.049],[ia,.013,.089,.041,.108]]){s($,j,k,lt+F/2+ct,Y,P-2*ct,F,st);for(const R of[U+ct+F/2,H-ct-F/2]){const w=G(R)-ct;s($,j,R,(lt+ct+w)/2,Y,F,w-lt-ct,st)}r($,j,U+ct,G(U+ct)-F/2-ct,H-ct,G(H-ct)-F/2-ct,Y,F*1.1,st)}if(s($,A,k,lt,.108,P+.054,.029,.225),s($,Pi,k,lt-.029,.065,P+.02,.02,.098),L){const j=U+P*L,F=G(j)-.066;if(s($,ia,j,(lt+F)/2,.086,.1,F-lt-.09,.038),s($,T,j,(lt+F)/2,.108,.078,F-lt-.08,.091),v){const Y=K>z?H:U;s($,T,(j+Y)/2,G(j)-.132,.107,Math.abs(j-Y)-.075,.068,.075)}}E&&(s($,ia,k,E,.085,P-.14,.091,.032),s($,T,k,E,.106,P-.15,.065,.08))}function O($,U,H,lt,z=lt,K=!1){a($,d,U,H,0,qs,0),s($,Pi,(U+H)/2,qs,.002,H-U,.044,.089),a($,h,U,H,qs,yn,0,(E,v)=>[E/2.26,v/1.88]);const L=[[H,z]];K&&L.push([0,Un(0)-.055]),l($,m,[[U,yn],[H,yn],...L,[U,lt]],0),s($,Pi,(U+H)/2,yn,.014,H-U,.031,.048);for(const[E,v]of[[U,lt],[H,z]])s($,_e,E,(v+yn)/2,.015,.087,v-yn,.064)}const B=e(t,0,0,we),Z=e(t,0,0,-we,Math.PI),it=e(t,0,0,Xs),W=e(t,0,0,ns);for(const[$,U,H]of[[B,-2.5,1.95],[Z,-Ze,Ze],[it,-Ze,-2.5],[W,1.95,Ze]])O($,U,H,Un(U)-.055,Un(H)-.055,U<0&&H>0);for(const[$,U,H]of[[-2.01,-.23,.4],[.2,1.42,0]])S(B,$,U,1.12,3.126,3.126,H,1.688),S(B,$,U,4.117,Un($)-.57,Un(U)-.57,H,4.71);for(const[$,U]of[[-2.36,-.56],[.56,2.36]])S(Z,$,U,4.151,Un($)-.56,Un(U)-.56,.5,4.72,!0);S(Z,-2.36,-.56,1.11,3.12,3.12,.41,1.67);for(const $ of[1.01,2.756])S(Z,$-.44,$+.44,1.595,3.12);for(const $ of[-1,1]){const U=e(t,$*Ze,0,0,$*Math.PI/2);$>0?(O(U,-ns,we,Un(Ze)-.055),S(U,.124,1.01,3.056,4.882)):(O(U,-we,Xs,Un(Ze)-.055),S(U,-1.035,-.185,1.58,3.08));const H=$>0?1.95:-2.5,lt=e(t,H,0,0,$*Math.PI/2);if(O(lt,$>0?-we:Xs,$>0?-ns:we,Un(H)-.055),$>0)for(const z of[In,yn])S(lt,-4.86,-3.82,z+.013,z+2.28,z+2.28,0,z+.61),s(lt,C,-3.983,z+.994,.164,.149,.032,.058)}const V=e(it,-3.342,In,0);s(V,ia,0,1.095,.055,1.144,2.21,.13),s(V,Pi,0,1.066,.118,1.037,2.136,.122),s(V,"#393839",0,1.061,.177,.976,2.069,.048);for(let $=0;$<5;$++)s(V,Pi,0,.331+$*.336,.201,.966,.009,.009);s(V,C,-.388,1,.212,.059,.196,.035),o(V,C,-.388,1.036,.22,-.388,1.036,.309,.019),o(V,C,-.388,1.036,.309,-.215,1.036,.309,.019);for(const[$,U]of[[it,-4.105],[W,2.35],[W,4.08]]){s($,Pi,U,2.638,.084,.144,.319,.161);for(const H of[2.499,2.777])s($,I,U,H,.095,.15,.044,.164)}function tt($,U,H,lt,z,K=!1){const L=U-$,E=lt-H,v=($+U)/2,P=(H+lt)/2;if(!K){const j=e(t,0,0,lt);a(j,d,$,U,0,qs,0);for(const[F,Y]of[[$,-1],[U,1]]){const st=e(t,F,0,P,Y*Math.PI/2);a(st,d,-E/2,E/2,0,qs,0)}s(t,Pi,v,qs,P,L+.024,.035,E+.027)}const N=K?y:_;for(let j=0;j<3;j++)s(t,N,v,z-.102-j*.109,P,L,.105,E);s(t,Pi,v,z-.056,P,L+.032,.025,E+.032);const k=Math.ceil(E/.138),G=E/k;for(let j=0;j<k;j++)s(t,g,v,z-.022,H+(j+.5)*G,L+.024,.044,G-.005)}tt(-Ze,-2.5,Xs,we,In),tt(1.95,Ze,ns,we,In),tt(Ze,7.95,El,we,In),tt(1.95,Ze,ns,we,yn,!0),s(t,y,3.215,yn-.207,we+.018,2.601,.308,.085),s(t,M,3.2,yn-.392,(we+ns)/2,2.5,.04,1.51);for(const[$,U]of[[-Ze,-2.5],[1.95,Ze]]){const H=($+U)/2,lt=U-$;for(let z=0;z<3;z++){const K=In*(3-z)/4,L=we+.158+z*.3;s(t,g,H,K-.034,L,lt,.068,.342),s(t,_,H,K-.105,L+.11,lt-.079,.081,.05)}for(const z of[-1,1]){const K=H+z*(lt/2-.078),L=e(t,K,0,we,-Math.PI/2);r(L,_,-.024,.491,.869,.043,0,.152,.108);const E=e(b.rails,K,0,we,-Math.PI/2);for(const[v,P]of[[0,In],[.883,.169]])s(E,_e,v,P+.422,0,.09,.859,.094),s(E,_e,v,P+.858,0,.115,.035,.114);for(let v=0;v<4;v++)r(E,_e,0,.913+.188*v,.883,.377+.188*v,0,.092,.057)}}function nt($,U,H,lt,z,K,L=0,E=2){const v=e(t,$,lt,U,L),P=z*K+.05;for(let N=0;N<=E;N++)s(v,_e,N*H/E,P/2,0,.098,P,.095);for(let N=0;N<z;N++)s(v,_e,H/2,.132+N*K,.046,H+.06,.117,.05);s(v,_e,H/2,P,.004,H+.123,.047,.118)}nt(2.023,4.99,2.353,yn,4,.21,0,1),nt(4.376,4.99,1.36,yn,4,.21,Math.PI/2,1),nt(4.501,4.996,3.362,In,4,.21),nt(7.86,4.995,4.45,In,4,.21,Math.PI/2),nt(4.5,El+.074,3.37,In,10,.21);for(let $=0;$<25;$++)s(t,_e,-4.39,.853+.185*$,3.983,.065,.101,2.104);for(const $ of[-4.396,4.399])s(t,_e,$,3.129,5.01,.135,4.895,.137),s(t,_e,$,3.127,$<0?Xs+.045:ns+.045,.119,4.888,.116);const pt=b.carport;s(pt,"#7c7972",-6.284,-.019,-1.075,3.669,.085,8.29);for(let $=0;$<6;$++)for(let U=0;U<14;U++){const H=["#b8b5ae","#bab7b0","#b3b0a9"][($*7+U*U+2*$*U)%3];s(pt,H,-7.795+$*.605,.037,-4.91+U*.59,.6,.035,.583)}function mt($,U,H,lt,z,K,L=!1){const E=L?b.carport:t,v=L?b.carGuards:b.guards,P=L?b.carSeams:b.seams,N=lt-(H-U)*po,k=(H-U)*Gx,G=(z+K)/2,j=K-z,F=(U+H)/2*$,Y=a(E,p,-j/2,j/2,0,k,0);Y.position.set(H*$,N,G),Y.rotation.set(Tl-Math.PI/2,$*Math.PI/2,0,"YXZ");function st(X,rt,ut,Mt,St){s(E,X,F,(lt+N)/2+rt,ut,k,Mt,St).rotation.z=-$*Tl}st(M,-.127,G,.195,j-.04);for(const X of[z,K])st(y,-.125,X,.206,.113),st(f,-.014,X,.073,.145);s(E,y,H*$,N-.133,G,.098,.193,j+.084),s(E,f,H*$,N-.024,G,.119,.052,j+.158);const ct=$*(H+.107);o(E,_e,ct,N-.169,z-.06,ct,N-.169,K+.06,.083,12);for(let X=0;X<j;X+=.89)s(E,_e,$*(H+.06),N-.199,z+.12+X,.145,.045,.045);const R=$*(U?8.028:4.573),w=z+.738,J=N-.382;o(E,_e,ct,N-.165,w,ct,J,w,.055),o(E,_e,ct,J,w,R,J-.186,w,.055),o(E,_e,R,J-.186,w,R,.445,w,.055),o(E,_e,R,.445,w,R+.164*$,.317,w,.056);for(let X=0;X<j/.495;X++){const rt=z+.193+X*.495;if(rt>K-.064)break;s(P,f,F,(lt+N)/2+.023,rt,k,.058,.032).rotation.z=-$*Tl}const et=$*(H-.55),ht=N+.55*po;for(const X of[.095,.184])o(v,f,et,ht+X,z+.2,et,ht+X,K-.2,.019);for(let X=z+.35;X<K-.22;X+=.768)s(v,f,et,ht+.087,X,.093,.23,.033)}for(const $ of[-1,1]){mt($,0,5.31,da,-5.725,5.725);const U=$===-1,H=U?b.carport:t,lt=U?-we:El,z=U?Xs:we,K=(lt+z)/2,L=z-lt;mt($,Ze,8.588,4.92,lt-.597,z+.626,U);const E=U?4:1;for(let v=0;v<=E;v++){const P=lt+.074+(L-.148)*v/E,N=U?.114:In;s(H,_e,$*7.884,(N+3.146)/2,P,.156,3.146-N,.162),s(H,_e,$*7.884,2.955,P,.207,.195,.214),U&&s(H,"#747679",$*7.884,.123,P,.197,.246,.197)}s(H,_e,$*7.884,2.963,K,.181,.202,L+.635),s(H,_e,$*4.538,4.546,K,.177,.198,L+.122);for(const v of[.1,.51,.91])s(t,_e,$*Ze,5.236,-we+v*2*we,.178,.174,.198);for(const v of[1.926,4.414])s(t,_e,v*$,Un(v)-.259,0,.166,.193,11.599)}o(t,f,0,da,-5.823,0,da,5.823,.112,12);const _t=new Ne,Tt={};for(const[$,U]of Object.entries(b))Tt[$]=c(U),t.remove(U),_t.add(Tt[$]);_t.add(c());function Pt($,U,H=1,lt=U[0]){const z=lt?n.map(lt):null;!!z!=!!$.map&&($.needsUpdate=!0),$.map=z,$.color.set(Zn(U)).multiplyScalar(H)}function xt($){const U=vr($),H=U.roof[0]==="seam";for(const[lt,z]of[[h,U.front],[m,U.side]]){const K=z[0]==="brick"&&z[1]===0,L=z[0]==="brick"?1.55:z[0]==="siding"&&z[1]===5?.78:1.26;Pt(lt,z,K?1.98:L,K?"sand":z[0]),K&&lt.color.multiply(new Jt(1,1.14,1.38))}Pt(p,U.roof,1.33,H?null:U.roof[0]),Pt(f,U.roof,.85,null),Pt(T,U.windows,1.07,U.windows[1]>5?"grain":null),A.color.set(U.trim?Zn(U.windows):_e),Pt(M,U.soffits,1.23),Pt(y,U.soffits,1.08,U.soffits[0]==="plank"?"grain":null),Pt(d,U.base),Pt(g,U.porch,1.17,"grain"),Pt(_,U.porch,1.03,"grain"),Tt.rails.visible=U.rail,Tt.carport.visible=U.carport,Tt.guards.visible=U.guard,Tt.seams.visible=H,Tt.carGuards.visible=U.carport&&U.guard,Tt.carSeams.visible=U.carport&&H}return{model:_t,update:xt,glass:x,roof:p,lamps:[[-4.07,2.713,3.344],[2.45,2.69,4.013],[4.12,2.705,4.03],[6.76,2.706,2.56]]}}const Al=4.5,rf=3,bn=.39,Ge=-.2,tn=3.365,He=4.93,ve=3.48,wn=1.74,Gn=5.02,Zs=Math.PI/6,sa=Math.cos(Zs),_h=Math.tan(Zs),ra=tn+ve*_h,oa=tn+wn*_h,Ce="#fbfaf3",pn="#25262a",Cl="#141517";function Xx(n){const{root:t,group:e,material:i,add:s,box:r,beam:o,pole:a,panel:l,polygon:c,batch:u}=qi(),h=(z=.76)=>i(Ce,{roughness:z}),m=h(),d=h(),g=h(.68),_=h(.57),p=i(Ce,{side:mn}),f=h(),M=h(),y=h(),x=h(.55),T=h(),A=h(),C=Ia(n.panorama),I=new gn({color:"#fff1bd"}),b={guards:e(t),rails:e(t),seams:e(t)},S=i("#33343a",{metalness:.18,roughness:.36}),O=i("#b9b7ac",{metalness:.32,roughness:.27});function B(z,K,L,E,v,P=!0){const N=e(z,K,L,0),k=E/2,G=v/2;l(N,C,-k,k,-G,G,.067,(j,F)=>[j/E+.5,F/v+.5]);for(const j of[-1,1])r(N,Cl,0,j*(G-.054),.075,E,.026,.034),r(N,Cl,j*(k-.054),0,.075,.026,v,.034),r(N,x,0,j*(G-.018),.09,E,.079,.075),r(N,x,j*(k-.018),0,.09,.079,v,.075),r(N,y,j*(k+.061),-.036,.07,.092,v+.294,.14),r(N,y,j*(k+.061),-.036,.144,.083,v+.294,.012);P&&(r(N,pn,0,0,.074,.096,v-.08,.034),r(N,x,0,0,.095,.075,v-.07,.072),r(N,x,.021,0,.122,.016,v-.124,.033)),r(N,y,0,-G-.052,.065,E+.144,.117,.13),r(N,y,0,-G+.004,.115,E+.26,.035,.16),r(N,y,0,G+.059,.077,E+.331,.105,.154),r(N,y,0,G+.118,.083,E+.392,.031,.176),r(N,y,0,G+.018,.081,E+.25,.03,.163)}function Z(z,K,L,E){r(z,"#787674",K,L,.037,E,E,.069);for(const v of[-1,1])r(z,Ce,K+E*.446*v,L,.063,E*.11,E,.068),r(z,Ce,K,L+E*.446*v,.063,E,.11*E,.068);for(let v=-2;v<=2;v++)r(z,"#efeee7",K,L+v*E*.151,.069,E*.779,E*.103,E*.11).rotation.x=-.527}function it(z,K,L){const E=e(z,K,L,0);r(E,pn,0,.13,.033,.098,.244,.065),a(E,pn,0,.18,.04,0,.231,.164,.015),a(E,pn,0,.231,.164,0,.161,.164,.016);const v=s(E,new Mi(.026,.171,.112,4),pn,0,.127,.164);v.rotation.y=Math.PI/4,r(E,I,0,-.042,.164,.151,.22,.151);for(const N of[-1,1])for(const k of[-1,1])r(E,pn,N*.078,-.041,.164+k*.078,.018,.228,.018);for(const N of[-.149,.074])r(E,pn,0,N,.164,.2,.031,.2);const P=s(E,new Mi(.141,.033,.066,4),pn,0,-.197,.164);P.rotation.y=Math.PI/4}for(const z of[-1,1]){const K=e(t,z*Al,0,0,z*Math.PI/2),L=e(t,0,0,z*rf,z===1?0:Math.PI);l(K,M,-2.962,2.962,0,bn,-.038),l(L,M,-4.462,4.462,0,bn,-.038),r(K,pn,0,bn-.009,-.008,6,.037,.119),r(L,pn,0,bn-.009,-.008,9,.037,.119);const E=ra-rf*_h-.055;c(K,d,[[-3,bn],[3,bn],[3,E],[0,ra-.055],[-3,E]],0),l(L,m,-Al,Al,bn,E,0);for(const v of[-1,1]){const P=E-bn-.055;r(L,Ce,v*4.462,bn+P/2,.006,.12,P,.079),r(K,Ce,v*2.961,bn+P/2,.006,.12,P,.079),B(K,v*1.285,2.229,1.128,1.28),it(K,v*2.408,2.503)}Z(K,0,4.635,.421),z===1?(B(L,-2.785,2.229,1.128,1.28),it(L,-.54,2.375)):B(L,.548,2.567,.59,.614,!1)}function W(z,K){c(z,g,K,0),c(z,p,K,-.121,(L,E)=>[L/1.26,E/1.26])}function V(z,K,L){const E=e(t,z,tn,K,L);return E.rotation.set(Zs-Math.PI/2,E.rotation.y,0,"YXZ"),E}function tt(z,K,L){const E=(K+L)/2,v=L-K;r(z,f,E,tn-.126,ve-.022,v,.219,.079),r(z,_,E,tn-.017,ve+.009,v,.048,.045),r(z,Ce,E,tn-.112,ve+.067,v,.121,.113),a(z,Ce,K,tn-.167,ve+.081,L,tn-.167,ve+.081,.053,12),r(z,Ce,E,tn-.045,ve+.127,v,.028,.026);for(let P=K+.18;P<L;P+=.7)r(z,"#dcdad3",P,tn-.137,ve+.11,.026,.11,.053)}function nt(z,K){const L=(E,v,P,N)=>a(z,Ce,K,E,v,K,P,N,.051,14);L(tn-.125,ve+.05,3.012,ve+.05),L(3.018,ve+.05,2.87,3.122),L(2.876,3.122,.523,3.122),L(.536,3.122,.39,3.297);for(const E of[.611,1.683,2.785])a(z,"#d6d5d2",K,E-.024,3.122,K,E+.024,3.122,.062,12),r(z,"#bbbcb6",K,E,3.039,.061,.043,.09)}const pt=ve/sa,mt=wn/sa;for(const z of[-1,1]){const K=e(t,0,0,0,z===1?0:Math.PI),L=V(0,ve*z,K.rotation.y),E=z===1?[[-He,Ge-wn],[Ge+wn,He]]:[[-He,He]];z===1?(W(L,[[-He,0],[Ge-wn,0],[Ge,mt],[Ge,pt],[-He,pt]]),W(L,[[Ge,mt],[Ge+wn,0],[He,0],[He,pt],[Ge,pt]])):W(L,[[-He,0],[He,0],[He,pt],[-He,pt]]);for(const[j,F]of E){tt(K,j,F);const Y=e(b.guards,0,tn,z*ve,K.rotation.y);Y.rotation.set(Zs-Math.PI/2,Y.rotation.y,0,"YXZ");for(const st of[.068,.146])a(Y,_,j+.11,.568,st,F-.11,.568,st,.018);for(let st=j+.17;st<F-.096;st+=.698)r(Y,_,st,.568,.08,.033,.081,.178),r(Y,_,st,.568,.016,.063,.17,.041)}const v=e(b.seams,0,tn,z*ve,K.rotation.y);v.rotation.set(Zs-Math.PI/2,v.rotation.y,0,"YXZ");for(let j=-He+.19;j<He;j+=.48){const F=z===1?Math.max(0,wn-Math.abs(j-Ge))/sa:0;r(v,_,j,(pt+F)/2,.022,.028,pt-F,.047)}for(const j of[-1,1])nt(K,4.315*j),r(L,f,j*(He-.024),pt/2,-.109,.064,pt+.031,.176),r(L,_,j*He,pt/2,-.025,.072,pt+.055,.088);const P=V(Ge+z*wn,0,z*Math.PI/2),N=ve-wn,k=[[ve,0],[Gn,0],[Gn,mt],[N,mt]];W(P,z<0?k:k.reverse().map(([j,F])=>[-j,F])),r(P,f,-z*(Gn-.021),mt/2,-.109,.068,mt+.052,.182),r(P,_,-z*Gn,mt/2,-.023,.074,mt+.047,.083),r(P,f,-z*(ve+Gn)/2,.018,-.133,Gn-ve,.087,.188),r(P,_,-z*(ve+Gn)/2,-.017,-.014,Gn-ve,.074,.061),a(t,_,Ge+z*wn,tn+.025,ve,Ge,oa+.025,N,.045);const G=e(b.seams,Ge+z*wn,tn,0,z*Math.PI/2);G.rotation.set(Zs-Math.PI/2,G.rotation.y,0,"YXZ");for(let j=Gn-.205;j>N;j-=.48){const F=Math.max(0,ve-j)/sa;r(G,_,-z*j,(F+mt)/2,.022,.028,mt-F,.047)}}a(t,_,-He-.032,ra,0,He+.032,ra,0,.082,12),a(t,_,Ge,oa,ve-wn,Ge,oa,Gn+.058,.065,12);const _t=e(t,Ge,0,3),Tt=e(_t,0,0,1.5),Pt=e(_t,.559,.737,0);r(Pt,y,0,1.077,.059,1.111,2.223,.118),r(Pt,Cl,0,1.052,.101,1.026,2.116,.123),r(Pt,S,0,1.06,.153,.939,2.03,.072);for(const z of[.524,1.573])r(Pt,pn,0,z,.19,.752,.825,.021),r(Pt,S,0,z,.204,.688,.744,.022);r(Pt,O,-.385,.923,.222,.056,.209,.029),a(Pt,O,-.382,.984,.221,-.382,.984,.301,.02),a(Pt,O,-.382,.984,.301,-.224,.984,.301,.016),r(Pt,pn,0,.007,.098,1.107,.046,.314),c(Tt,d,[[-1.512,3.107],[1.512,3.107],[1.512,3.375],[0,oa-.101],[-1.512,3.375]],0),Z(Tt,0,3.776,.294),r(_t,p,0,3.185,.863,3.028,.105,1.914);for(const z of[-1.51,1.51])r(_t,f,z,3.223,.756,.081,.177,1.505);r(Tt,f,0,3.116,0,3.085,.137,.16),r(Tt,Ce,0,3.04,0,2.499,.046,.127),l(Tt,M,-1.23,1.23,0,bn,-.026);for(const z of[-1,1]){const K=e(_t,1.228*z,0,0,z*Math.PI/2);l(K,M,Math.min(0,-z*1.493),Math.max(0,-z*1.493),0,bn,0),r(_t,Ce,z*1.173,1.898,1.417,.139,2.348,.14);for(const L of[.764,2.995])r(_t,Ce,z*1.173,L,1.417,.177,.084,.173)}r(_t,pn,0,.401,.75,2.508,.046,1.527);for(let z=0;z<3;z++)r(_t,A,0,.465+z*.09,.75,2.508,.087,1.518);for(let z=0;z<11;z++)r(_t,T,0,.705,.07+z*.138,2.558,.062,.133);for(let z=0;z<3;z++)r(Tt,T,.593,.526-z*.18,.151+z*.294,1.199,.064,.315),r(Tt,A,.593,.438-z*.18,.255+z*.294,1.14,.129,.062);for(const z of[.051,1.136]){const K=e(Tt,z,0,0,-Math.PI/2);o(K,A,0,.528,.865,.029,0,.152,.1)}const xt=e(b.rails,Ge,0,3);for(const z of[-1.172,1.172])r(xt,Ce,z,1.183,.111,.106,.901,.104);r(xt,Ce,.014,1.18,1.439,.113,.92,.116);for(const z of[.014,1.172])r(xt,Ce,z,.555,2.387,.113,1.11,.116),r(xt,Ce,z,1.12,2.387,.149,.046,.145);for(let z=0;z<3;z++){const K=.965+z*.305;r(xt,Ce,-.581,K,1.476,1.194,.126,.069);for(const L of[-1.172,1.172])r(xt,Ce,L,K,.762,.068,.126,1.304);for(const L of[.014,1.172]){const E=e(xt,L,0,0,-Math.PI/2);o(E,Ce,1.456,K,2.396,K-.553,0,.121,.071)}}const $=new Ne,U={};for(const[z,K]of Object.entries(b))U[z]=u(K),$.add(U[z]),t.remove(K);$.add(u());function H(z,K,L=1,E=K[0]){const v=E?n.map(E):null;!!v!=!!z.map&&(z.needsUpdate=!0),z.map=v,z.color.set(Zn(K)).multiplyScalar(L)}function lt(z){const K=vr(z);H(d,K.front,1.31),H(m,K.side,1.21),H(g,K.roof,1.35,K.roof[0]==="seam"?null:K.roof[0]),H(_,K.roof,.82,null),H(p,K.soffits,1.175),H(f,K.soffits,1.03,K.soffits[0]==="plank"?"grain":null),H(x,K.windows,1.05,K.windows[1]>5?"grain":null),y.color.set(K.trim?Zn(K.windows):Ce),H(T,K.porch,1.2,"grain"),H(A,K.porch,1.04,"grain"),H(M,K.base,.972),U.guards.visible=K.guard,U.rails.visible=K.rail,U.seams.visible=K.roof[0]==="seam"}return{model:$,update:lt,glass:C,roof:g,lamps:[[-.54,2.36,3.55],...[-1,1].flatMap(z=>[-2.408,2.408].map(K=>[z*5.04,2.5,K]))]}}const zr=new q;function Sn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;zr.copy(t),zr[i]=0,zr.normalize();const c=.5*o/(o+a),u=1-zr.angleTo(n)/l;return Math.sign(zr[e])===1?u*c:a/(o+a)+c+c*(1-u)}class Ui extends xs{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new q,c=new q,u=new q(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,m=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,_=new q,p=.5/o;for(let f=0,M=0;f<h.length;f+=3,M+=2)switch(l.fromArray(h,f),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[f+0]=u.x*Math.sign(l.x)+c.x*r,h[f+1]=u.y*Math.sign(l.y)+c.y*r,h[f+2]=u.z*Math.sign(l.z)+c.z*r,m[f+0]=c.x,m[f+1]=c.y,m[f+2]=c.z,Math.floor(f/g)){case 0:_.set(1,0,0),d[M+0]=Sn(_,c,"z","y",r,i),d[M+1]=1-Sn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),d[M+0]=1-Sn(_,c,"z","y",r,i),d[M+1]=1-Sn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),d[M+0]=1-Sn(_,c,"x","z",r,t),d[M+1]=Sn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),d[M+0]=1-Sn(_,c,"x","z",r,t),d[M+1]=1-Sn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),d[M+0]=1-Sn(_,c,"x","y",r,t),d[M+1]=1-Sn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),d[M+0]=Sn(_,c,"x","y",r,t),d[M+1]=1-Sn(_,c,"y","x",r,e);break}}static fromJSON(t){return new Ui(t.width,t.height,t.depth,t.segments,t.radius)}}function dd(n,t){const{root:e,add:i,material:s,batch:r}=qi(),o=n==="svoi",a=new Ne,l=yi(25892),{sin:c,cos:u,PI:h}=Math,m=Hn(t?1024:1536),d=m.getContext("2d"),g=t?Math.max(t.width,t.depth)+10:24,_=m.width/g;d.scale(_,_),d.translate(g/2,g/2);function p(xt,$,U,H,lt,z,K=0){d.save(),d.filter="blur("+lt*_+"px)",d.translate(xt,$),d.rotate(K),d.fillStyle="rgba(40,34,25,"+z+")",d.fillRect(-U/2,-H/2,U,H),d.restore()}const f=n==="timbaxl",M=s("#bfbdb4",{roughness:.93}),y=[];if(t){for(const[$,U,H,lt]of t.footprints)p($+.49,U-.25,H+.64,lt+.63,.91,.26),p($,U,H+.14,lt+.16,.286,.53),p($,U,H+.04,lt+.04,.063,.63);const xt=new Ui(1.22,.078,.426,2,.022);for(const $ of t.decks){if($.step===!1)continue;const U=$.face*h/2,H=$.step;for(let lt=0;lt<3;lt++){const z=$.d/2+1.184+.49*lt,K=$.cx-t.cx+u(U)*H+c(U)*z,L=$.cz-t.cz+u(U)*z-c(U)*H;i(e,xt,M,K,.018,L).rotation.y=U,p(K,L,1.26,.446,.057,.59,U),y.push([K,L])}}}else if(f){p(1.05,-.46,10.96,11.86,1.3,.24,-.05);for(const[$,U,H,lt]of[[0,0,8.94,10.18],[6.196,2.77,3.51,4.63]])p($+.34,U-.18,H+.37,lt+.37,.62,.48),p($,U,H,lt,.112,.72);const xt=new Ui(1.56,.078,.43,2,.028);for(const $ of[-3.475,3.2]){p($,5.52,2.1,1.12,.144,.45);for(let U=0;U<3;U++){const H=6.294+.493*U;i(e,xt,M,$,.018,H),p($,H,1.57,.44,.049,.52)}}}else if(p(1.59,-.76,10.96,7.86,1.37,.158,-.093),p(.63,-.43,9.6,6.59,.66,.205),p(.26,-.14,9.03,6.05,.34,.23),p(0,0,9.15,6.23,.39,.39),p(0,0,9,6.04,.082,.72),p(-.16,3.8,3.17,1.68,.37,.31),p(o?-.2:.12,3.78,o?2.54:2.1,1.56,.057,.69),o){p(.416,4.96,1.24,1.03,.12,.55);const xt=new Ui(1.29,.077,.46,2,.022);for(let $=0;$<3;$++){const U=5.61+.526*$;i(e,xt,M,.42,.018,U),p(.42,U,1.3,.47,.045,.58)}}else{const xt=new Ui(.49,.077,1.24,2,.022);for(let $=0;$<5;$++){const U=-1.978-.56*$;i(e,xt,M,U,.018,3.77),p(U,3.77,.494,1.27,.048,.58)}}const x=s("#383a36",{roughness:.69}),T=["#88837b","#9c988e","#b9b6aa","#7e7b73","#cbc8bd"];function A(xt,$,U){const H=i(e,new Jc(U,0),T[Math.floor(l()*5)],xt,.017,$);H.rotation.set(l(),l()*6,l()),H.scale.set(1,.5+l()*.52,.6+l()*.45)}const C=[],I=[];function b(xt,$,U,H,lt=1){C.push(...xt,...$,...U);for(const z of[.57,.81,1.11])I.push(H.r*z*lt,H.g*z*lt,H.b*z*lt)}function S(xt,$,U,H,lt,z,K,L,E){const v=u(H),P=c(H),N=K*P,k=-K*v,G=[xt+N*.6,$,U+k*.6],j=[xt-N*.6,$,U-k*.6],F=xt+v*lt*.34,Y=U+P*lt*.34,st=[F+N,$+z*.63,Y+k],ct=[F-N,$+z*.63,Y-k],R=[xt+lt*v,$+z*E,U+lt*P];b(G,j,st,L,.57),b(j,ct,st,L,.76),b(st,ct,R,L,1.12)}const O=[],B=["#465028","#727e3f","#8d9551","#a19854","#aba65c","#626b34"].map(xt=>new Jt(xt));function Z(xt,$,U,H=0,lt=!1){for(let z=0;z<(lt?320:108);z++){const K=l()*2*h,L=l(),E=(.46+l()*.55)*(1-L*.32),v=B[Math.floor(l()*B.length)];if(S(xt+U*L*u(K)*.132,H,$+U*L*c(K)*.132,K,L*U*.71,U*E,(lt?.014:.011)*U,v,1.12-L*L*.65),z<14){const P=l()*.59;S(xt,H,$,K,U*P,U*(.92+l()*.36),.003*U,v,1.02)}}H||p(xt,$,U*.66,U*.66,U*.19,.66)}const it=["#303e19","#445221","#64712b","#81923a","#98a441","#65732a","#425f22"].map(xt=>new Jt(xt));function W(xt,$,U,H=0){O.push({x:xt,y:H,z:$,r:U});const lt=i(e,new co(U*.83,1),"#29351a",xt,H+U*.49,$);lt.scale.y=.886;for(let z=0;z<1350;z++){const K=l()*2*h,L=l()*1.55-.55,E=Math.sqrt(1-L*L),v=U*(.82+.21*l()),P=xt+v*E*u(K),N=$+v*E*c(K),k=H+U*.5+.9*v*L,G=it[Math.floor(l()*7)].clone().multiplyScalar(.38+L*.76+l()*.57),j=U*(l()-.5)*.216,F=U*(l()-.5)*.217;b([P+j,k,N+F],[P-j,k-U*.017,N-F],[P+.125*U*u(K),k+U*(.085+l()*.13),N+.125*U*c(K)],G)}H||p(xt,$,U*1.95,U*1.95,U*.45,.67)}function V(xt,$,U,H=1){const lt=u(U),z=c(U),K=(L,E)=>[xt+(lt*L+z*E)*H,$+(z*L-lt*E)*H];for(let L=0;L<34;L++){const[E,v]=K(l()*2.2-1.08,l()*.61-.28);A(E,v,(.02+l()*.077)*H)}p(xt,$,2.1*H,.52*H,.138,.31,U),W(...K(-.13,-.018),.416*H),W(...K(.406,-.063),.234*H),Z(...K(-.694,-.07),.61*H),Z(...K(.069,.317),.318*H),Z(...K(.752,.005),.44*H),Z(...K(-.438,.294),.246*H);for(let L=0;L<9;L++)Z(...K(l()*1.7-.85,l()*.24+.175),(.095+l()*.125)*H)}if(t){const xt=[];for(const[$,U,H,lt]of t.footprints)for(const z of[0,1,3,2]){const K=z*h/2;for(const L of[-1,1]){const E=L*((z%2?lt:H)/2-1.11),v=(z%2?H:lt)/2+.53,P=$+u(K)*E+c(K)*v,N=U+u(K)*v-c(K)*E;xt.length>=8||y.some(([k,G])=>Math.hypot(k-P,G-N)<1.86)||xt.some(([k,G])=>Math.hypot(k-P,G-N)<1.91)||t.footprints.some(([k,G,j,F])=>Math.abs(P-k)<j/2+.39&&Math.abs(N-G)<F/2+.39)||t.blocks.some(k=>k.walls[0].includes("g")&&Math.abs(N-(k.z-t.cz+k.d/2))<1.4&&P<k.x-t.cx-k.w/2+4.05)||(xt.push([P,N]),V(P,N,h-K,.84+l()*.16))}}}else if(f)V(-1.379,5.539,h,.976),V(.693,5.525,h,1.068),V(5.632,5.586,h,1.07),V(7.451,5.544,h,.874),V(8.389,3.86,h/2,.872),V(4.966,-2.36,h/2,1.16),V(-4.926,4.16,-h/2,.902),V(-2.885,-5.562,0,1.1),V(2.612,-5.58,0,.92);else{V(-4.986,1.65,-h/2,1.09),V(-4.906,-1.84,-h/2,.83),W(-4.912,-2.523,.254);for(let xt=0;xt<115;xt++){const $=l()*5.92-2.96,U=-4.485-l()*.255;A(U,$,.026+l()*.063),xt%12===0&&Z(U,$,l()*.256+.051)}p(-4.54,0,.33,5.87,.096,.4),V(2.372,3.526,h,.932),V(4.128,3.477,h,.846),Z(3.469,3.432,.775),W(4.228,3.536,.502),W(3.722,3.837,.258),V(4.921,-.7,h/2,.83),V(-2.586,-3.466,0,.98),V(3.03,-3.412,0,.72),o&&(V(-2.797,3.503,h,1.01),W(-1.9,3.876,.31),Z(-1.693,4.14,.43),Z(1.53,4.47,.53),W(1.74,4.245,.32),W(-1.27,4.854,.405),p(-.62,4.958,.4,.4,.075,.52))}if(!t){const xt=f?2.395:o?-.62:-.432,$=f?4.636:o?4.958:3.532,U=f?3.665:o?0:.55;i(e,new Mi(.197,.136,.359,24),x,xt,U+.181,$),i(e,new Mi(.207,.205,.046,24),x,xt,U+.35,$),Z(xt,$,.462,U+.35,!0)}const tt=new Le;tt.setAttribute("position",new re(C,3)),tt.setAttribute("color",new re(I,3)),tt.computeVertexNormals();const nt=new Te(tt,new qf({side:mn,vertexColors:!0}));nt.castShadow=nt.receiveShadow=!0,a.add(nt,r());const pt=new Te(new Xi(g,g),new gn({map:new Ms(m),transparent:!0,depthWrite:!1}));pt.rotation.x=-h/2,a.add(pt);const mt=new Ne,_t=new co(1,1),Tt=s("#e9f4ff");for(const{x:xt,y:$,z:U,r:H}of O)i(mt,_t,Tt,xt,$+H*.99,U).scale.set(.98*H,H*.61,.979*H);const Pt=r(mt);return a.add(Pt),a.winter=xt=>{Pt.visible=xt,nt.material.color.set(xt?"#a1bcc5":"#ffffff"),M.color.set(xt?"#abb5ba":"#bfbdb4")},a}const Je="#283236",Ys="#ac6031",Br="#d99554",Wn="#e5f1fb";function qx(n){const t=Hn(128),e=t.getContext("2d"),i=e.createRadialGradient(64,64,1,64,64,63);for(const[s,r]of[[0,1],[.35,.67],[1,0]])i.addColorStop(s,"rgba("+n+","+r+")");return e.fillStyle=i,e.fillRect(0,0,128,128),new Ms(t)}function pd(n,t,e){const{root:i,add:s,box:r,pole:o,batch:a}=qi(),l=yi(250+n),{sin:c,cos:u,PI:h}=Math,m=new co(1,0);function d(p,f,M,y,x,T,A){const C=s(i,m,A,p,f,M);return C.scale.set(y,x,T),C.rotation.y=l()*h,C}function g(p,f,M,y,x,T,A,C=12){return s(i,new Mi(y,x,T,C),A,p,f,M)}if(n===0){g(0,2,0,.033,.125,4,"#604633");const p=["#214934","#296148","#3a7655","#427f54","#236953"];for(let f=0;f<17;f++){const M=f/17,y=.93*(1-M)+.115,x=.68+M*3.47;g(0,x+.04,0,y*.17,y*.61,.74,p[f%3],9);for(let T=0;T<12;T++){const A=f*2.39+T*h/6,C=y*(.74+l()*.29);for(let I=0;I<3;I++){const b=C*(.32+I*.21),S=d(c(A)*b,x-b*.37+l()*.09,u(A)*b,.095+y*.15,.1+y*.1,y*.29,p[(f+T+I)%5]);S.rotation.set(.46,A,0,"YXZ"),t&&I>0&&d(S.position.x,S.position.y+.116,S.position.z,.093+y*.149,.11+y*.051,y*.265,Wn).rotation.copy(S.rotation)}}}g(0,3.98,0,0,.19,.56,t?Wn:p[2])}else if(n===1){const p="#765337";o(i,p,0,0,0,.07,1.58,-.07,.118);const f=["#658d3b","#7b9f42","#8ba54b","#547d38","#9db255"];for(let M=0;M<14;M++){const y=M*2.4,x=.52+.21*l(),T=x*c(y),A=x*u(y),C=1.53+l()*.73+M*.06;o(i,p,.05,1,-.05,T,C,A,.054);for(let I=0;I<8;I++){const b=T+l()*.8-.4,S=A+l()*.8-.4,O=C+.18+l()*.5;o(i,p,T,C,A,b,O,S,.022);const B=t?.145:.375;d(b,O,S,B,B*.92,B,t?Wn:f[I%5]),!t&&I<4&&d(b+.23*c(y),O-.17,S+.23*u(y),.067,.074,.067,"#db4024")}}}else if(n===2){for(let p=0;p<3;p++)g(0,.068+p*.088,0,.708,.708,.079,p===1?Ys:Br,24);g(0,.269,0,.67,.67,.026,t?Wn:"#554339",24);for(let p=0;p<70;p++){const f=p*2.39,M=.62*Math.sqrt((p+.5)/70),y=c(f)*M,x=u(f)*M,T=.43+.19*l()-.12*M;if(d(y,T-.112,x,.16,.135,.14,t?"#365d53":p%2?"#659145":"#3e703d"),t)d(y,T-.02,x,.165,.099,.149,Wn);else{const A=["#f5d378","#fef6e3","#e58b93","#ae80cd"][p%4];for(let C=0;C<5;C++)d(y+.052*c(C*1.257),T,x+.052*u(C*1.257),.042,.042,.042,A);d(y,T+.031,x,.031,.034,.031,"#eca737")}}}else if(n===3){for(const p of[-.743,.743]){for(const f of[-.22,.22])r(i,Je,p,.208,f,.077,.416,.077);r(i,Je,p,.395,0,.089,.092,.598),r(i,Je,p,.665,-.24,.076,.731,.075),r(i,Je,p,.65,0,.059,.054,.507),r(i,Je,p,.554,.207,.055,.21,.052)}for(let p=0;p<4;p++)r(i,p%2?Br:Ys,0,.461,p*.146-.217,1.818,.063,.133),p<3&&r(i,p%2?Br:Ys,0,.637+.161*p,-.192,1.818,.135,.066);t&&(r(i,Wn,0,.516,0,1.818,.055,.575),r(i,Wn,0,1.048,-.192,1.819,.04,.085))}else if(n===4){g(0,.162,0,.086,.173,.319,Je),g(0,1.15,0,.043,.071,1.961,Je);for(const p of[.28,.38,1.91])g(0,p,0,.09,.09,.062,"#ab8657");g(0,2.025,0,.208,.076,.15,Je,8),g(0,2.287,0,.174,.144,.395,new gn({color:e?"#ffe9a8":"#f6edd6"}),8);for(const p of[-1,1])for(const f of[-1,1])o(i,Je,p*.11,2.055,f*.11,p*.124,2.485,f*.124,.012);g(0,2.534,0,.049,.289,.155,Je,8),t&&g(0,2.567,0,.043,.273,.148,Wn,8),g(0,2.64,0,.015,.045,.147,Je)}else{for(const p of[-1,1]){const f=p*1.047;for(const M of[-.73,.73])o(i,Ys,f,0,M,f,2.222,0,.075),o(i,Je,f,0,M,f,.214,M*.902,.083),o(i,Je,p*.721,2.145,0,p*.721,.524,M*.326,.016);r(i,Br,f,.864,0,.098,.094,.934),r(i,Je,p*.712,.48,0,.072,.077,.63),r(i,Je,p*.712,.725,-.216,.061,.49,.063)}r(i,Ys,0,2.193,0,2.496,.147,.152);for(let p=0;p<4;p++)r(i,Br,0,.534,p*.148-.221,1.552,.049,.133),r(i,Ys,0,.625+.112*p,-.175,1.55,.098,.055);t&&(r(i,Wn,0,2.299,0,2.499,.066,.165),r(i,Wn,0,.585,0,1.545,.058,.596))}const _=a();if(n===4&&e){const p=new Df({map:qx("255,182,74"),transparent:!0,opacity:.65,depthWrite:!1,blending:Jr}),f=new ym(p);f.position.y=2.28,f.scale.set(1.58,1.58,1),_.add(f);const M=new Te(new Xi(4.4,4.4),new gn({map:p.map,transparent:!0,opacity:.6,depthWrite:!1,blending:Jr}));M.position.y=.018,M.rotation.x=-h/2,_.add(M)}return _}function ya(n){const t=Hn(768),e=t.getContext("2d"),i=yi(189);e.fillStyle=n?"#dce7f1":"#83a75c",e.fillRect(0,0,768,768);for(let r=0;r<65;r++){const o=i()*768,a=i()*768,l=i()>.42,c=e.createRadialGradient(o,a,0,o,a,40+i()*135);c.addColorStop(0,n?"#f8fcff35":l?"#e1e77c4a":"#2e663653"),c.addColorStop(1,n?"#f8fcff00":l?"#e1e77c00":"#2e663600"),e.fillStyle=c,e.fillRect(o-180,a-180,360,360)}for(let r=0;r<33e3;r++){const o=i()*768,a=i()*768;e.fillStyle=i()<.52?"rgba(255,255,194,.19)":"rgba(24,56,28,.14)",e.globalAlpha=n?.42:1,e.fillRect(o,a,1+i()*1.7,1+i()*5)}const s=new Ms(t);return s.wrapS=s.wrapT=ar,s.repeat.set(3.8,3.8),s.colorSpace=en,s.anisotropy=4,s}function Yx(){const n=new Ne,t=[ya(!1),ya(!0)];function e(l,c,u,h,m){const d=new Te(new Ui(l,c,u,4,.125),new ur({color:m,roughness:.95}));return d.position.y=h,d.receiveShadow=!0,n.add(d),d.material}const i=e(18,.27,16,-.149,"#ffffff"),s=e(17.91,.307,15.91,-.367,"#917153"),r=Hn(560,520),o=r.getContext("2d");o.filter="blur(18px)",o.fillStyle="#283638",o.fillRect(61,62,440,397);const a=new Te(new Xi(22.4,20.8),new gn({map:new Ms(r),transparent:!0,opacity:.38,depthWrite:!1}));return a.rotation.x=-Math.PI/2,a.position.y=-.543,n.add(a),{model:n,set(l){i.map=t[Number(l)],s.color.set(l?"#8a949f":"#907354")}}}function md(n){const t=[],e=new ur({color:"#e4eff7",map:ya(!0),roughness:.98});e.userData.snow=!0,n.model.traverse(i=>{if(i.material!==n.roof)return;const s=new Te(i.geometry,e);s.position.y=.057,s.receiveShadow=!0,t.push({cap:s,parent:i.parent})});for(const{parent:i,cap:s}of t)i.add(s),s.visible=!1;return{set visible(i){for(const{cap:s}of t)s.visible=i}}}function jx(n,t,e,i,s,r){const o=new Map,a=new Ne,l=new Te(new nh(.89,1,64),new gn({color:"#fffcc8",side:mn}));l.rotation.x=-Math.PI/2,l.visible=!1,n.add(a,l);const c=new d1,u=new fi(new q(0,1,0),0),h=new q,m=new gr;let d=!1,g=null,_,p,f=1,M=-1,y,x;function T(B){M=B;const Z=_.items[B];l.visible=d&&!!Z,l.visible&&(l.scale.setScalar(qn[Z.type].r+.19),l.position.set(Z.x*f,.04,Z.z*f),l.material.color.set("#fffcc8"))}function A(B,Z,it,W,V){d=it,_=Z,p=B.id,f=ma(p);const tt=it||_.items.length>0;tt&&!g&&(g=Yx(),n.add(g.model)),g&&(g.model.visible=tt,g.model.scale.set(f,1,f),g.set(_.winter));for(const[nt,pt]of _.items.entries()){const mt=pt.type+"-"+_.winter+"-"+(pt.type===4&&W);o.has(mt)||o.set(mt,pd(pt.type,_.winter,W)),a.children[nt]||a.add(new Ne);const _t=a.children[nt];_t.name!==mt&&(_t.clear(),_t.name=mt,_t.add(o.get(mt).clone())),_t.position.set(pt.x*f,0,pt.z*f),_t.rotation.y=pt.turn*Math.PI/4}for(;a.children.length>_.items.length;)a.remove(a.children.at(-1));T(V)}function C(B){const Z=e.getBoundingClientRect();return c.setFromCamera({x:(B.clientX-Z.left)*2/Z.width-1,y:1-(B.clientY-Z.top)*2/Z.height},t),c.ray}function I(B){let Z=1/0,it=-1;function W(V,tt,nt,pt,mt){m.min.set(V,0,tt),m.max.set(nt,mt,pt),B.intersectBox(m,h)&&(Z=Math.min(Z,h.distanceTo(B.origin)))}if(mi[p])for(const[V,tt,nt,pt,mt]of mi[p].footprints)W(V-nt/2,tt-pt/2,V+nt/2,tt+pt/2,mt);else p==="timbaxl"?(W(-4.45,-5.075,4.45,5.075,5.59),W(4.45,.465,7.95,5.075,3.25)):W(-4.52,-3.04,4.52,3.04,p==="barn"?5.31:3.85);return _.items.forEach(({x:V,z:tt,type:nt},pt)=>{const mt=qn[nt].r;m.min.set(V*f-mt,0,tt*f-mt),m.max.set(V*f+mt,qn[nt].height,tt*f+mt),B.intersectBox(m,h)&&h.distanceTo(B.origin)<Z&&(Z=h.distanceTo(B.origin),it=pt)}),it}const b=B=>Math.round(B*2/f)/2;function S(B,Z=0,it=0){if(!B.intersectPlane(u,h)||!_.items[M])return null;const W={..._.items[M],x:b(h.x+Z),z:b(h.z+it)};return wa(p,_.items,W,M)?W:null}e.addEventListener("pointerdown",B=>{if(!d||B.button!==0)return;if(!B.isPrimary){x=null;return}const Z=C(B),it=I(Z);if(x=null,it<0){x={x:B.clientX,y:B.clientY,id:B.pointerId};return}if(!Z.intersectPlane(u,h))return;B.stopImmediatePropagation(),i();const W=_.items[it];y={id:B.pointerId,dx:W.x*f-h.x,dz:W.z*f-h.z},e.setPointerCapture(B.pointerId),e.classList.add("drag"),T(it),r("select",it)},!0),e.addEventListener("pointermove",B=>{if(x&&Math.hypot(B.clientX-x.x,B.clientY-x.y)>5&&(x=null),!(!y||y.id!==B.pointerId||!d)){if(B.stopImmediatePropagation(),y.item=S(C(B),y.dx,y.dz),l.material.color.set(y.item?"#fffcc8":"#fa754e"),y.item){const{x:Z,z:it}=y.item;a.children[M].position.set(Z*f,0,it*f),l.position.set(Z*f,.04,it*f)}s()}},!0);function O(B){if(y&&y.id===B.pointerId){const Z=y.item;y=null,e.classList.remove("drag"),B.type==="pointerup"&&Z?r("move",Z):r("select",M)}else if(d&&x?.id===B.pointerId&&B.type==="pointerup"&&M!==-1){const Z=S(C(B));Z?r("move",Z):r("select",-1)}x=null}for(const B of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(B,O,!0);return{update:A,marker:l}}const $x={barn:fd,svoi:Xx,timbaxl:Wx};function Kx(n,t,e,i,s){const r=new ch({antialias:!0,alpha:!0,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=Ea,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;const o=r.domElement;o.tabIndex=0,o.setAttribute("aria-label","3D-модель дома. Используйте стрелки для вращения, плюс и минус для масштаба."),n.append(o);const a=new Kc,l=new ln(26,1,.1,190),c=new Map;let u,h;const m=new oh("#f5f8ff","#e1d8cc",1.81),d=new ho("#fff0d9",2.62);d.position.set(-7,10,4),d.castShadow=!0,Object.assign(d.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:.5,far:29}),d.shadow.mapSize.set(2048,2048),d.shadow.normalBias=.018,d.shadow.bias=-14e-5;const g=new ho("#e7efff",.68);g.position.set(6,5,-4),a.add(m,d,g);const _=new Ne;a.add(_);let p,f=!1;const M=jx(a,l,o,Pt,_t,s),y={zoom:1,offset:0};function x(){Object.assign(y,f?{angle:-.56,pitch:.565}:{angle:u.camera.angle,pitch:u.camera.pitch}),Object.assign(I,y)}function T(F,Y,st){const ct=Y||F.items.length>0;p=F,ct!==f&&(f=ct,Pt(),x());const R=ma(u.id),w=(f?14:8)*R;Object.assign(d.shadow.camera,{left:-w,right:w,top:w+1,bottom:-w,far:(f?39:29)*R}),d.shadow.camera.updateProjectionMatrix(),d.position.set(-7,10,4).multiplyScalar((f?1.46:1)*R),M.update(u,p,Y,A,st),h.snow.visible=F.winter,h.garden.winter(F.winter),r.shadowMap.needsUpdate=!0,_t()}let A=!1;function C(F){A=F,m.color.set(F?"#a0b7df":"#f5f8ff"),m.groundColor.set(F?"#8b7b76":"#e1d8cc"),m.intensity=F?.93:1.81,d.color.set(F?"#ffbe8e":"#fff0d9"),d.intensity=F?.82:2.62,g.color.set(F?"#acc6ff":"#e7efff"),g.intensity=F?1.18:.68,h.glass.uniforms.dusk.value=F?1:0,_.visible=F,_t()}const I={};let b=1,S=0,O=0,B=!1,Z=0,it=0,W=0,V=0,tt=0,nt=null;const pt=va.clamp;function mt(){const{angle:F,pitch:Y,zoom:st,offset:ct}=I,R=V/tt,w=u.camera,J=ct+(f?Math.max(.25,w.target-5.22*Y):w.target),et=tt<550,ht=et?window.innerHeight<=550&&V>tt?108:146:Math.min(266,tt*.338),X=Math.max(0,Math.sin(Y)-Math.sin(w.pitch)),rt=ma(u.id),ut=w.extent+(13.5*rt-w.extent)*X*1.25,Mt=w.width||(et||R<1?13.4:15.45),St=f?rt*Math.max(26.65/R,Math.max(12,5.25+21*Math.sin(Y))*tt/Math.max(130,tt-ht)):Math.max(w.minHeight,Mt/R,ut*tt/Math.max(145,tt-ht)),gt=(f?46:29)*rt;l.position.set(gt*Math.sin(F)*Math.cos(Y),J+gt*Math.sin(Y),gt*Math.cos(F)*Math.cos(Y)),l.lookAt(0,J,0),l.aspect=R,l.fov=360/Math.PI*Math.atan(St/(2*st*gt)),l.updateProjectionMatrix(),r.render(a,l)}function _t(){Z||(Z=requestAnimationFrame(Tt))}function Tt(F){const Y=F-it;Y>64&&Y<1500&&O&&(S=Math.min(3,S+1));const st=Math.min(.16,Y/1e3);if(Z=0,it=F,B&&(I.angle+=st*.32),W&&(I.angle+=W*st,W*=Math.pow(.014,st),Math.abs(W)<.018&&(W=0)),nt){const w=pt((F-nt.t)/nt.d,0,1);for(const J in nt.to)I[J]=va.lerp(nt.from[J],nt.to[J],1-(1-w)**3);w>=1&&(nt=null)}const ct=!!(B||W||nt||z.size),R=S>=2&&ct?Math.min(.85,510/Math.max(V,tt)):b;R!==r.getPixelRatio()&&r.setPixelRatio(R),mt(),O=ct,(B||W||nt)&&_t()}function Pt(){nt=null,W=0,B&&e(!1),B=!1,_t()}function xt(){!n.clientWidth||!n.clientHeight||(V=n.clientWidth,tt=n.clientHeight,b=Math.min(2,Math.max(1.35,window.devicePixelRatio),Math.sqrt(235e4/(V*tt))),r.setPixelRatio(b),r.setSize(V,tt),_t())}new ResizeObserver(xt).observe(n),xt();function $(){const F=!B;Pt(),B=F,e(F),_t()}function U(F,Y=280){Pt(),nt={to:F,from:{...I},d:Y,t:performance.now()},_t()}function H(){I.angle=y.angle+Math.atan2(Math.sin(I.angle-y.angle),Math.cos(I.angle-y.angle)),U(y,480)}function lt(F,Y=!1){const st=pt((nt?.to.zoom||I.zoom)*F,.68,2.52);Y?(Pt(),I.zoom=st,st<=1&&(I.offset=0),_t()):U({zoom:st,offset:st<=1?0:I.offset})}const z=new Map;let K=0,L=0;const E=()=>{const[F,Y]=z.values();return Math.hypot(F.x-Y.x,F.y-Y.y)};o.addEventListener("pointerdown",F=>{F.button!==0&&F.button!==2||(Pt(),z.set(F.pointerId,F),K=F.timeStamp,L=0,o.setPointerCapture(F.pointerId),o.classList.add("drag"))}),o.addEventListener("pointermove",F=>{const Y=z.get(F.pointerId);if(!Y)return;const st=z.size===2?E():0;z.set(F.pointerId,F);const ct=F.y-Y.y;if(st>1)lt(E()/st,!0),I.offset=pt(I.offset+ct*.004,-2.1,2.15);else if(F.buttons===2||F.shiftKey)I.offset=pt(I.offset+ct*.012,-2.12,2.18);else{const R=(Y.x-F.x)*5.7/V;I.angle+=R,I.pitch=pt(I.pitch+ct*2.35/tt,-.079,1.26),L=pt(R*1e3/Math.max(12,F.timeStamp-K),-2.85,2.85)}K=F.timeStamp,_t()});function v(F){z.has(F.pointerId)&&(z.delete(F.pointerId),z.size===0&&(o.classList.remove("drag"),F.type==="pointerup"&&F.timeStamp-K<65&&(W=L*.67),_t()),L=0)}for(const F of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(F,v);o.addEventListener("contextmenu",F=>F.preventDefault()),o.addEventListener("wheel",F=>{F.preventDefault(),lt(Math.exp(-pt(F.deltaY,-160,160)*.00124),!0)},{passive:!1}),o.addEventListener("keydown",F=>{const Y={ArrowLeft:()=>U({angle:I.angle+.42}),ArrowRight:()=>U({angle:I.angle-.42}),ArrowUp:()=>U({pitch:pt(I.pitch+.14,-.079,1.26)}),ArrowDown:()=>U({pitch:pt(I.pitch-.14,-.079,1.26)}),"+":()=>lt(1.2),"=":()=>lt(1.2),"-":()=>lt(.8333333333333334),Home:H};Y[F.key]&&(F.preventDefault(),Y[F.key]())});function P(F){h.update(F),r.shadowMap.needsUpdate=!0,_t()}function N(F){const Y=new Set,st=new Set,ct=new Set;F.model.traverse(R=>{R.isMesh&&(st.add(R.geometry),Y.add(R.material),R.material.map&&(R.geometry.type==="PlaneGeometry"||R.material.userData.snow)&&ct.add(R.material.map))});for(const R of[...Y,...st,...ct])R.dispose();c.delete(F.id)}function k(F){if(u!==F){if(Pt(),!c.has(F.id)){c.size>=2&&N(c.values().next().value);const Y=($x[F.id]||Vx)(t,F);Y.id=F.id,Y.snow=md(Y),Y.garden=dd(F.id,F.design),Y.model.add(Y.garden),c.set(F.id,Y)}h&&a.remove(h.model),u=F,h=c.get(u.id),c.delete(u.id),c.set(u.id,h),a.add(h.model),_.clear();for(const Y of h.lamps){const st=new $f("#ffbb65",2.55,3.2,1.7);st.position.set(...Y),_.add(st)}C(A),x(),o.setAttribute("aria-label","3D-модель дома «"+u.name+"». Стрелки вращают дом, плюс и минус меняют масштаб."),r.shadowMap.needsUpdate=!0}}function G(F){const st=(u.camera.entry||0)+{entry:0,rear:Math.PI,left:-Math.PI/2,right:Math.PI/2,above:0}[F],ct=I.angle,R=Math.atan2(Math.sin(st-ct),Math.cos(st-ct)),w=matchMedia("(prefers-reduced-motion: reduce)").matches?1:520;U({angle:ct+R,pitch:F==="above"?1.26:.085,offset:0,zoom:F==="above"?1.25:1},w)}function j(){const F={w:V,h:tt,position:{...I},ratio:r.getPixelRatio()};V=1600,tt=1050,r.setPixelRatio(1),r.setSize(V,tt,!1);const Y=M.marker.visible;M.marker.visible=!1,I.zoom=1.008,I.offset=0,mt();const st=document.createElement("canvas");st.width=V,st.height=tt;const ct=st.getContext("2d");hh(st,V,A,p),ct.drawImage(o,0,0);const R=st.toDataURL("image/jpeg",.94);return M.marker.visible=Y,V=F.w,tt=F.h,Object.assign(I,F.position),r.setPixelRatio(F.ratio),r.setSize(V,tt,!1),mt(),R}return k(i),{choose:k,update:P,reset:H,zoom:lt,rotate:$,stop:Pt,capture:j,fit:xt,angle:G,light:C,landscape:T}}function Zx(n,t,e,i,s){let r="facade",o="front",a={};const l=()=>e.uniform?e.uniform==="side"?"side":"front":o,c=(g,_)=>a[g+_]??Zv[_]??0;function u(g,_=!1){return'<span class="texture" style="background-color:'+Zn(g)+";background-image:url("+t(g,_)+')"></span>'}function h(g,_){return'<button class="switch" data-toggle="'+g+'" role="switch" aria-checked="'+!!e[g]+'">'+_+"<span></span></button>"}function m(g){const _=g==="facade",p=_?l():g,{choices:f,color:M}=Tc[p]||Ec[g],[y,x]=e[p],T=[];return _&&!e.uniform&&(T.push('<div class="zones" role="group" aria-label="Зона фасада">'+Object.entries(Tc).map(([A,C])=>'<button data-zone="'+A+'" aria-pressed="'+(A===p)+'">'+(i.zones?.[A]||C.title)+"</button>").join("")+"</div>"),i.inserts&&o==="side"&&T.push('<p class="side-note">Вместе с боковыми стенами меняются вертикальные вставки на фронтонах.</p>')),f.length>1&&(_&&e.uniform&&T.push('<p class="label">Материал всего фасада</p>'),_||T.push('<p class="label">'+(g==="soffits"?"Тип подшивки":"Материал")+"</p>"),T.push('<div role="group" aria-label="Материал" class="materials" style="--count:'+f.length+'">'+f.map(A=>{const C=A===y,I=[A,C?x:c(p,A)];return'<button class="sample" data-material="'+A+'" aria-pressed="'+C+'"><span class="sample-pic">'+u(I,!0)+(C?'<span class="check">'+kt("Check",13)+"</span>":"")+'</span><span class="material-name">'+(A==="tile"?"Металло&shy;черепица":er[A])+"</span></button>"}).join("")+"</div>")),T.push('<div class="label">'+(M||"Цвет")+'<span aria-live="polite">'+ls(e[p])+"</span></div>"),T.push('<div class="palette" role="group" aria-label="Цвет">'+La[y].map(([A],C)=>'<button class="tone" data-color="'+C+'" aria-label="'+A+'" title="'+A+'" aria-pressed="'+(C===x)+'">'+u([y,C])+(C===x?kt("Check",19):"")+"</button>").join("")+"</div>"),_&&T.push(h("uniform","Один материал на весь фасад")),g==="roof"&&T.push(h("guard","Снегозадержатели")),g==="windows"&&T.push(h("trim","Наличники в цвет рам")),g==="porch"&&(T.push(h("rail",e.carport==null?"Ограждение крыльца":"Перила у ступеней")),e.carport!=null&&T.push(h("carport","Навес для автомобиля"))),'<div class="options">'+T.join("")+"</div>"}function d(g="",_=!1){const p=vr(e);if(n.innerHTML=Object.entries(Ec).map(([f,{title:M,icon:y}])=>{const x=f===r;f==="porch"&&e.carport!=null&&(M="Терраса и навес");const T=f==="facade"?p.front:p[f],A=f==="windows"?ls(T):er[T[0]]+" · "+ls(T),C=["windows","porch"].includes(f)?ls(T):er[T[0]];return'<section class="section '+(x?"open":"")+'"><button class="section-head" data-section="'+f+'" aria-expanded="'+x+'">'+kt(y,23)+"<span>"+M+"</span>"+(x?"":'<span class="choice" title="'+A+'"><span>'+C+"</span>"+u(T)+"</span>")+kt(x?"ChevronUp":"ChevronDown",19)+"</button>"+(x?m(f):"")+"</section>"}).join(""),g&&n.querySelector(g)?.focus({preventScroll:!0}),_){const f=n.querySelector(".open");if(f){const{top:M,bottom:y}=f.getBoundingClientRect(),x=n.getBoundingClientRect();(M<x.top||y>x.bottom)&&(n.scrollTop+=M-x.top)}}}return n.addEventListener("click",g=>{const _=g.target.closest("button");if(!_)return;const{section:p,material:f,color:M,zone:y,toggle:x}=_.dataset,T=r==="facade"?l():r;let A="";p?(r=r===p?"":p,A='[data-section="'+p+'"]'):y?(o=y,A='[data-zone="'+y+'"]'):f?(a[T+e[T][0]]=e[T][1],s(T,[f,c(T,f)]),A='[data-material="'+f+'"]'):M!=null?(s(T,[e[T][0],+M]),A='[data-color="'+M+'"]'):x&&(x==="uniform"&&(o=l()),s(x,x==="uniform"&&o==="side"&&!e.uniform?"side":!e[x]),A='[data-toggle="'+x+'"]'),d(A,!!p||!!y)}),d(),{reset(g=i){i=g,o="front",a={},r="facade",d(),n.scrollTop=0}}}const mo=[{amount:1e5,weight:1,symbol:"House"},{amount:5e3,weight:550,symbol:"Hammer"},{amount:3e4,weight:20,symbol:"Drill"},{amount:1e4,weight:300,symbol:"PaintRoller"},{amount:5e4,weight:9,symbol:"HardHat"},{amount:2e4,weight:120,symbol:"PencilRuler"}],ba=3;function Jx(n){for(const t of mo){if(n<t.weight)return t.amount;n-=t.weight}throw new RangeError("Ticket outside the draw")}const Rl=n=>(360-mo.findIndex(t=>t.amount===n)*360/mo.length)%360;function Qx(n){const t=new Uint32Array(2);do crypto.getRandomValues(t);while(t[0]>=4294967e3);const e="DEMO27-"+n+"-"+t[1].toString(16).padStart(8,"0").toUpperCase();return{turn:n,amount:Jx(t[0]%1e3),code:e}}const gd="ddomst.barn.demo.newyear.2027";let tM;function eM(){return tM??=new Promise((n,t)=>{const e=indexedDB.open(gd,1);e.onupgradeneeded=()=>e.result.createObjectStore("coupons",{keyPath:"turn"}),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function of(n=!1){const t=await eM();return new Promise((e,i)=>{const s=t.transaction("coupons",n?"readwrite":"readonly"),r=s.objectStore("coupons"),o=r.getAll();let a,l;o.onsuccess=()=>{a=o.result,n&&a.length<ba&&(l=Qx(a.length+1),r.add(l),a.push(l))},s.oncomplete=()=>e({records:a,issued:l}),s.onabort=()=>i(s.error)})}const nr=n=>n.toLocaleString("ru-RU")+" ₽",Wr=(n,t)=>Array.from({length:n},(e,i)=>t(i)).join("");function nM(){const n=Wr(35,i=>{const s=Math.round(14+9*Math.sin(i/35*Math.PI)+3*Math.cos(i*1.83)),r=i*2;return`<path fill="${["#20644e","#458568","#0e523e","#327861"][i%4]}" d="M${r} 0l${s} -${s-8} -${s-6} ${s-8} ${s-2} ${s-6}Z"/>`}),t=Wr(9,i=>`<use href="#ny-sprig" transform="translate(${i*19-12} ${4-i}) rotate(${i%2?54-i*3:83-i*9}) scale(${1.13-i*.045})"/>`),e=(i,s,r,o=!1)=>`<g class="bauble" style="transform-origin:${i}px 0;animation-delay:-${i/70}s">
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
          ${Wr(10,i=>`<circle cx="${i*18+5}" cy="${14+Math.sin(i)*10}" r="3" fill="#fff9bd"/>`)}
        </g>
      </defs>
      <use href="#ny-spray"/>
    </svg>
    <svg viewBox="0 0 244 140"><use href="#ny-spray"/></svg>
  </div>
  <div class="snow-drift" aria-hidden="true">${Wr(40,i=>`<i style="left:${i*37.59%100}%;width:${i%4+3}px;animation-delay:-${i*17%19}s;animation-duration:${8+i*7%11}s"></i>`)}</div>`}function aa(n,t){return`<linearGradient id="ny-${n}" x2=".28" y2="1">${t.map((e,i)=>`<stop offset="${i/(t.length-1)}" stop-color="${e}"/>`).join("")}</linearGradient>`}function iM(){const n=["prize","berry","pine","berry","pine","berry"],t=mo.map(({amount:e,symbol:i},s)=>`
    <g transform="rotate(${s*60})" color="${s?"#fff3be":"#70401a"}" fill="${s?"#fff9e2":"#613711"}">
      <path d="M0 0L-104 -180.133A208 208 0 0 1 104 -180.133Z" fill="url(#ny-${n[s]})" stroke="#f8d48d" stroke-width="2"/>
      <text y="-140" text-anchor="middle" font-size="${s?25:23}" font-weight="760" letter-spacing="-0.85">${nr(e)}</text>
      <g transform="translate(-16 -123)">${kt(i,32)}</g>
      <path d="M-39 -173h24m30 0h24" stroke="currentColor" opacity=".45"/>
      <path d="M0 -182l2 7 7 2 -7 2 -2 7 -2 -7 -7 -2 7 -2Z"/>
    </g>`).join("");return`<svg class="ny-dial" viewBox="0 0 500 512" aria-hidden="true">
    <defs>
      ${aa("brass",["#fff5b4","#d9973e","#ffe391","#ae561e","#ffe89c"])}
      ${aa("prize",["#ffedab","#f5bd4e","#ffda7c"])}
      ${aa("pine",["#177560","#03513f","#003f35"])}
      ${aa("berry",["#ed4f3f","#c62635","#9e1931"])}
      <radialGradient id="ny-halo"><stop stop-color="#fc8"/><stop offset="1" stop-color="#fb6" stop-opacity="0"/></radialGradient>
      <radialGradient id="ny-lamp"><stop stop-color="white"/><stop offset=".48" stop-color="#fff5b4"/><stop offset="1" stop-color="#fa9a27"/></radialGradient>
      <radialGradient id="ny-shade"><stop offset=".25" stop-color="#391303" stop-opacity=".45"/><stop offset=".5" stop-color="#391303" stop-opacity="0"/><stop offset=".89" stop-color="#391303" stop-opacity="0"/><stop offset="1" stop-color="#391303" stop-opacity=".36"/></radialGradient>
    </defs>
    <g transform="translate(250 260)">
      <circle r="238" cy="6" fill="#89492b" stroke="#562e24" stroke-width="4"/>
      <circle r="238" fill="url(#ny-brass)" stroke="#ffedb5" stroke-width="2"/>
      <circle r="228" fill="#794120" stroke="#fff4b1" stroke-width="2"/>
      <circle r="213" fill="#6a2c17" stroke="url(#ny-brass)" stroke-width="9"/>
      ${Wr(36,e=>`<g transform="rotate(${e*10+5})"><circle r="14" cy="-221" fill="url(#ny-halo)" class="ny-light"/><circle r="6" cy="-221" fill="url(#ny-lamp)"/><circle cy="-221" r="3" fill="#ffffdf"/></g>`)}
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
  </svg>`}const sM=`<svg class="ny-lines" viewBox="0 0 900 390" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
  <path d="M22 358H890M760 361V175L656 77 550 175V358M760 175l-103-85-107 85M657 77l-312 0-99 100 304-2M257 178v179M541 179v180M644 358V111M664 358V112M588 201l43-37v74h-43zM724 201l-43-37v74h43zM587 265h43v76h-43zM682 265h43v76h-43zM403 355v-76h40v76M372 264h108v12H372zM376 276v81M465 276v81M285 207h47v39h-47zM492 207h26v39h-26z"/>
  <path d="M246 33v143M760 33v142M657 34v54M246 55H760M245 48v14M657 48v14M760 48v14M780 77h40M780 178h40M802 77v280M797 172l10 10M797 71l10 10M797 351l10 10"/>
  <path stroke-dasharray="10 9" d="M110 77h691M110 177h691M657 10v380M550 16v374M257 22v358"/>
</svg>`,_d=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function rM(){const n=[...mo].sort((t,e)=>t.amount-e.amount);return`<section id="gifts" aria-label="Новогодняя рулетка">
    ${sM}
    <div class="wrap ny-stage">
      <div class="ny-heading">
        <div class="ny-kicker">${kt("Snowflake",19)} Новый год 2027 <span>Демо</span></div>
        <h2>Рулетка подарков</h2>
        <p>Три попытки. В каждом секторе — купон <b>от 5 000 до 100 000 ₽.</b></p>
      </div>
      <div class="ny-machine">
        <button class="ny-wheel" aria-label="Вращать колесо подарков" disabled>${iM()}</button>
      </div>
      <div class="ny-panel">
        <div class="ny-live" role="status" aria-live="polite" aria-atomic="true"></div>
        <button class="ny-spin" disabled>${kt("Gift",22)}<span>Крутить рулетку</span></button>
        <div class="ny-tickets" aria-label="Ваши демокупоны">
          ${Array.from({length:ba},(t,e)=>`<button class="ny-ticket" disabled>
            <span>Купон №${e+1}</span><b>${kt("Ticket",24)}</b>
          </button>`).join("")}
        </div>
        <p class="ny-demo">Демонстрация. Купоны не дают скидку.</p>
        <details class="ny-rules">
          <summary>Правила и шансы ${kt("ChevronDown",17)}</summary>
          <p>В этом браузере доступны три вращения. Каждый результат сохраняется отдельно. Нажмите на выпавший купон, чтобы скачать его. У секторов разные шансы при каждом вращении.</p>
          <ul>${n.map(t=>`<li>${nr(t.amount)} <b>${(t.weight/10).toLocaleString("ru-RU")}%</b></li>`).join("")}</ul>
        </details>
      </div>
    </div>
    <div class="ny-confetti" aria-hidden="true"></div>
  </section>`}function oM(n){if(_d())return;const t=["#ffc451","#e94849","#88e1b5","#fff5dc","#f69f65"];n.replaceChildren();const{width:e,height:i}=n.getBoundingClientRect();for(let s=0;s<64;s++){const r=document.createElement("i");n.append(r),r.style.background=t[s%t.length];const o=(Math.random()-.5)*e*.98,a=-(.13+Math.random()*.28)*i;r.animate([{transform:"translate(0,0) rotate(0)",opacity:1,easing:"cubic-bezier(.15,.55,.3,1)"},{transform:`translate(${o*.72}px,${a}px) rotate(${s*31}deg)`,offset:.34,opacity:1,easing:"ease-in"},{transform:`translate(${o}px,${i*.59}px) rotate(${s*57}deg) rotateY(500deg)`,opacity:0}],{duration:1350+Math.random()*1100,delay:Math.random()*210,fill:"both"}).onfinish=()=>r.remove()}}function aM(n){const t=p=>n.querySelector(p),e=t(".ny-spin"),i=t(".ny-wheel"),s=t(".ny-rotor"),r=t(".ny-live"),o=Array.from(n.querySelectorAll(".ny-ticket"));new IntersectionObserver(([p])=>n.classList.toggle("ny-static",!p.isIntersecting)).observe(n);const a=typeof BroadcastChannel=="function"?new BroadcastChannel(gd):null;let l=[],c=!1,u=0;function h(p){e.disabled=i.disabled=p}function m(p){l=p;const f=l.length,M=ba-f,y=l.at(-1);u=y?Rl(y.amount):0,s.style.transform=`rotate(${u}deg)`,t(".ny-demo").textContent=y?"Нажмите на купон, чтобы скачать. Демо без скидок.":"Демонстрация. Купоны не дают скидку.",r.innerHTML=y?`<strong>${nr(y.amount)}</strong><span>Купон №${f} · ${M?"Осталось "+M+" из 3":"Все три получены"}</span>`:`<span>${kt("Sparkles",19)} Осталось 3 из 3 попыток</span>`,e.lastElementChild.textContent=M?f?"Крутить ещё":"Крутить рулетку":"Все попытки использованы",h(!M),M||(e.firstElementChild.outerHTML=kt("Check",22)),o.forEach((x,T)=>{const A=l[T];!A||!x.disabled||(x.disabled=!1,x.lastElementChild.textContent=nr(A.amount),x.firstElementChild.innerHTML=`Купон №${T+1} ${kt("Download",15)}`,x.setAttribute("aria-label",`Скачать демокупон №${T+1} на ${nr(A.amount)}`),x.title="Скачать купон в PNG")})}function d(){h(!0),r.textContent="Браузер не разрешил сохранить купоны. Разрешите хранение данных сайта и обновите страницу."}async function g(){if(!c)try{const p=await of();!c&&p.records.length>=l.length&&m(p.records)}catch{d()}}async function _(){if(c||l.length>=ba)return;c=!0,h(!0);let p;try{p=await of(!0)}catch{c=!1,d();return}const{issued:f,records:M}=p;if(f){if(a?.postMessage("draw"),r.textContent="Открываем купон №"+f.turn+"…",e.lastElementChild.textContent="Рулетка крутится…",n.classList.add("spinning"),!_d()){const y=(Rl(f.amount)-u+360)%360,x=s.animate([{transform:`rotate(${u}deg)`},{transform:`rotate(${u+1800+y}deg)`}],{duration:4350,easing:"cubic-bezier(.14,.55,.19,1)",fill:"forwards"});await x.finished.catch(()=>{}),s.style.transform=`rotate(${Rl(f.amount)}deg)`,x.cancel()}n.classList.remove("spinning"),oM(t(".ny-confetti"))}m(M),c=!1,g()}i.addEventListener("click",_),e.addEventListener("click",_),o.forEach((p,f)=>p.addEventListener("click",()=>lM(l[f]))),a&&(a.onmessage=g),document.addEventListener("visibilitychange",()=>{document.hidden||g()}),g()}function lM(n){if(!n)return;const t=document.createElement("canvas");t.width=1200,t.height=620;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,1200,620);i.addColorStop(0,"#00644e"),i.addColorStop(1,"#042f2e"),e.fillStyle=i,e.fillRect(0,0,1200,620);for(let u=1;u<=116;u++)e.fillStyle="#fffbda99",e.beginPath(),e.arc(u*351%1200,u*u*73%620,u%4+1,0,2*Math.PI),e.fill();function s(u,h,m,d,g,_){e.fillStyle=_,e.beginPath(),e.roundRect(u,h,m,d,g),e.fill()}function r(u,h,m,d,g,_=600){e.fillStyle=g,e.font=_+" "+d+'px "Onest Variable",sans-serif',e.fillText(u,h,m)}s(42,44,1116,532,28,"#fff5dc");const o=document.querySelector("#landing .brand img");o.naturalWidth&&e.drawImage(o,91,80,164,82),e.font='650 52px "Caveat Variable",cursive',e.fillStyle="#00644e",e.fillText("Студия",273,135);const a="#bd2c36",l="#103f36";r("НОВЫЙ ГОД 2027",511,136,28,a,750),r("Демокупон №"+n.turn,92,240,40,l),r(nr(n.amount),84,367,110,l,780),r("Демонстрация. Купон не даёт скидку.",92,490,34,a),e.setLineDash([12,10]),e.strokeStyle="#c9b790",e.lineWidth=3,e.beginPath(),e.moveTo(861,44),e.lineTo(861,576),e.stroke(),s(904,94,208,74,16,a),r("ДЕМО",949,144,39,"#fff"),r("2027",928,323,62,l,740),r("Номер купона",917,435,25,l),r(n.code,881,483,22,l);const c=document.createElement("a");c.download="DDOMST-"+n.code+".png",c.href=t.toDataURL("image/png"),c.click()}function cM(n){const{root:t,group:e,material:i,add:s,box:r,batch:o,pole:a}=qi(),l=i("#bf1829",{metalness:.18,roughness:.27}),c=i("#ffc149",{metalness:.33,roughness:.26,emissive:"#733306"}),u=i("#006545"),h=i("#fff3cd"),m=new gn({color:"#fff4ad"}),d=[],g=new ih(1,10,7),_=(b,S,O,B,Z)=>s(t,g,B,b,S,O).scale.setScalar(Z);function p(b,S,O,B){_(b,S,O,m,B),d.push(b,S,O)}function f(b,S,O,B,Z=1){let it;for(let W=0;W<=O;W++){const V=W/O,[tt,nt,pt]=b.map((_t,Tt)=>_t*(1-V)+S[Tt]*V),mt=[tt,nt-B*Math.abs(Math.sin(V*Z*Math.PI)),pt];it&&a(t,"#233c2f",...it,...mt,.014,5),p(mt[0],mt[1]-.042,mt[2],.062),it=mt}}for(const b of[-1,1]){for(const S of[-1,1])f([4.76*b,7.06,0],[4.76*b,4.52,3.11*S],14,.065);f([-4.63,4.48,3.15*b],[4.63,4.48,3.15*b],36,.24,4)}f([-1.07,3.1,5],[1.43,3.1,5],10,.12,2);for(let b=0;b<26;b++){const S=2*Math.PI*b/26,O=.18+.32*Math.cos(S),B=2+.32*Math.sin(S);_(O,B,3.26,b%2?u:"#16452e",.115),b%3===0&&_(O,B,3.37,b%2?l:c,.056)}for(const b of[-1,1])r(t,l,.18+b*.09,2.32,3.39,.18,.12,.08).rotation.z=b*.34;for(const[b,S,O,B]of[[-6.53,-4.59,6.86,1.55],[5.91,4.93,6.04,1.26]]){const Z=new Hf;for(let W=0;W<10;W++){const V=W%2?.185:.415,tt=W*Math.PI/5;Z[W?"lineTo":"moveTo"](Math.sin(tt)*V,Math.cos(tt)*V)}Z.closePath();const it=new eh(Z,{depth:.085,bevelThickness:.036,bevelSize:.034,bevelSegments:1});s(t,it,c,b,O+.13,S).rotation.y=-.91;for(let W=0;W<76;W++){const V=W/76,tt=V*8*Math.PI,nt=B*(.94-V*.85),pt=[b+nt*Math.cos(tt),O*(.18+V*.76),S+nt*Math.sin(tt)];W%3===0?_(...pt,W%2?l:c,.145-.052*V):p(...pt,.062)}}function M(b,S,O,B,Z,it){const W=e(t,b,0,S,B);W.scale.setScalar(O),r(W,Z,0,.4,0,1,.8,1),r(W,Z,0,.83,0,1.054,.16,1.054),r(W,it,0,.46,0,.17,.93,1.065),r(W,it,0,.46,0,1.065,.935,.17);for(const V of[-1,1]){const tt=s(W,new sh(.164,.045,5,14),it,.16*V,1.045,0);tt.scale.y=.57,tt.rotation.z=V*.53}s(W,g,it,0,1,0).scale.setScalar(.095)}M(-5.92,-2,1.04,-.23,l,c),M(-6.87,-1.62,.65,.25,h,l),M(4.72,5.47,.85,.39,l,h),M(4.51,6.13,.53,-.17,c,l),M(-2.39,5.56,.95,.12,l,c),M(-3.23,5.82,.69,-.32,u,h),M(-2.86,6.27,.45,.26,h,l);const y=o();if(n)for(const b of y.children)b.castShadow=!1;const x=Hn(48),T=x.getContext("2d"),A=T.createRadialGradient(24,24,0,24,24,24);for(const[b,S]of[[0,1],[.22,.7],[.55,.18],[1,0]])A.addColorStop(b,"rgba(255,166,45,"+S+")");T.fillStyle=A,T.fillRect(0,0,48,48);const C=new Le;C.setAttribute("position",new re(d,3));const I=new Em(C,new Uf({map:new Ms(x),size:3.1,depthWrite:!1,transparent:!0,blending:Jr}));return y.add(I),y}const af=-.91,vd={...Fi,roof:["seam",4],guard:!1},hM=(n=!1)=>({bg:0,winter:n,items:[[0,-7,-5,0],[0,-7.5,-2,0],[0,-5,-5.5,0],[0,6,5.5,0],[0,7.5,3,0],[0,6.5,-4,0],[0,6.5,-1.5,0],[4,-6,2.5,0],[3,3,6,4],[4,.5,6,0],[2,-3,6,0],[2,-7,1.5,0]].map(([t,e,i,s])=>({type:t,x:e,z:i,turn:s}))});function uM(n,t){const e=[],i=[],s=yi(983),r=["#1b4435","#286447","#487942","#385e33","#609050"].map(u=>new Jt(u)),o=new Jt("#edf6ff");function a(u,h,m,d,g,_,p,f,M){const y=Math.cos(d),x=Math.sin(d),T=[u,h,m],A=[u+y*g*.63-p*x,h-_*.65,m+x*g*.63+p*y],C=[u+y*g*.63+p*x,h-_*.65,m+x*g*.63-p*y],I=[u+y*g,h-_,m+x*g],b=[u+y*g*.54,h-_*.42+p*.75,m+x*g*.54];for(const[S,O]of[[T,.47],[A,.86],[b,1],[b,1],[A,.8],[I,1.25],[b,1],[I,1.3],[C,.77],[T,.47],[b,1],[C,.9]])e.push(...S),i.push(f.r*O*M,f.g*O*M,f.b*O*M)}for(const[u,h,m,d]of[[-6.53,-4.59,6.86,1.55],[-6.93,-2.61,4.52,1.09],[-4.82,-5.3,4.8,1.14],[5.82,-4.51,5.1,1.53],[6.62,-2.22,4.32,.99],[5.91,4.93,6.04,1.26],[6.89,3.54,4.03,1.14],[5,5.46,3.4,.91]]){const g=Math.floor(m*(t?3.7:5.7));for(let _=0;_<g;_++){const p=_/g,f=m*(.135+p*.865),M=d*(1.015-p)**.81,y=6+Math.floor((1-p)*5);for(let x=0;x<y;x++){const T=_*2.39+x*6.28/y+s()*.23,A=M*(.54+s()*.5),C=A*(.15+s()*.25),I=r[Math.floor(s()*5)];a(u,f,h,T,A,C,.23*A,I,.85);for(let b=0;b<(t?5:7);b++){const S=.25+b*(t?.12:.086),O=n&&s()>.14?o:I;a(u+Math.cos(T)*S*A,f+.038-S*C,h+Math.sin(T)*S*A,T+(b%2?1:-1)*(.46+s()*.79),A*(1-S)*.67,C*.5-.062,.113*A+.015,O,.82+s()*.33)}}}}const l=new Le;l.setAttribute("position",new re(e,3)),l.setAttribute("color",new re(i,3)),l.computeVertexNormals();const c=new Te(l,new qf({vertexColors:!0,side:mn}));return c.castShadow=c.receiveShadow=!0,c}function fM(n,t,e){const i=new Ne;function s(h,m,d,g,_,p){const f=new Te(new Ui(h,d,m,4,_),new ur(p));return f.position.y=g,f.receiveShadow=!0,i.add(f),f}const r=ya(n);r.repeat.set(3.2,2.8),s(15.85,13.45,.29,-.16,.145,{map:r}),s(15.78,13.38,.39,-.395,.16,{color:n?"#a2b3c1":"#93795c"}),s(15.67,13.27,.13,-.593,.062,{color:n?"#798e9e":"#715e48"});const o=Hn(1024,940),a=o.getContext("2d");a.translate(512,470),a.scale(1024/23,940/21);function l(h,m,d,g,_){a.save(),a.translate(h,m),a.scale(d,g);const p=a.createRadialGradient(0,0,0,0,0,1);p.addColorStop(0,"rgba(22,39,26,"+_+")"),p.addColorStop(.63,"rgba(22,39,26,"+_*.48+")"),p.addColorStop(1,"rgba(22,39,26,0)"),a.fillStyle=p,a.fillRect(-1,-1,2,2),a.restore()}for(let h=0;h<5;h++){const m=s(.496,1.25,.079,.019,.027,{color:"#c6c3b4"});m.position.set(-4.78-.56*h,.019,3.77),l(m.position.x,3.77,.62,.9,.42)}i.add(uM(n,e)),n&&i.add(cM(e));for(const[h,m]of[[-6.53,-4.59],[-6.93,-2.61],[-4.82,-5.3],[5.82,-4.51],[6.62,-2.22],[5.91,4.93],[6.89,3.54],[5,5.46]]){const d=new Te(new Mi(.065,.13,2,8),new ur({color:"#664331"}));d.position.set(h,1,m),i.add(d),l(h,m,1.93,1.86,.87)}const c=new Map;for(const[h,m,d,g,_]of[[3,2.52,5.63,Math.PI,1.25],[2,-2.48,5.68,0,1],[2,-6.73,.9,0,.98],[4,.54,5.75,0,.94],[4,-5.7,2.5,0,.82]]){if(n&&h===2&&m>-4){l(m,d,1.65,1.1,.69);continue}c.has(h)||c.set(h,pd(h,n,t));const p=c.get(h).clone();p.position.set(m,0,d),p.scale.setScalar(_),p.rotation.y=g,i.add(p),l(m,d,h===3?1.69:1,1,.65)}const u=new Te(new Xi(23,21),new gn({map:new Ms(o),transparent:!0,depthWrite:!1}));return u.rotation.x=-Math.PI/2,i.add(u),i}function dM(n,t){const e=performance.now(),i=new ch({canvas:n,alpha:!0,antialias:!0});i.shadowMap.enabled=!0,i.shadowMap.type=Ea,i.shadowMap.autoUpdate=!1;const s=new Kc,r=new ln(20,1.5,.1,120),o=fd(t),a=dd("barn");o.update(vd);const l=md(o),c=new oh("#f0f9ff","#ebd9c5",1.68),u=new ho("#fff0d6",2.92);u.position.set(-12,18,8),u.castShadow=!0,Object.assign(u.shadow.camera,{left:-12,right:12,bottom:-12,top:12,near:.5,far:48});const h=n.isConnected&&performance.now()-e>500;u.shadow.mapSize.setScalar(h?1024:2048),u.shadow.normalBias=.018,u.shadow.bias=-15e-5;const m=new ho("#ccedff",.7);m.position.set(6,5,-4);const d=new Ne;for(const M of o.lamps){const y=new $f("#ffbb60",3.3,3.4,1.7);y.position.set(...M),d.add(y)}s.add(c,u,m,o.model,a,d);let g,_;function p(M){const y=new Set;M.traverse(x=>{!x.isMesh&&!x.isSprite&&!x.isPoints||(y.add(x.geometry),y.add(x.material),x.material.map&&y.add(x.material.map))});for(const x of y)x.dispose()}function f(M,y,x){if(y!==g){_&&(s.remove(_),p(_)),g=y;const b=g==="night",S=g==="winter";_=fM(S,b,h),s.add(_),l.visible=S,a.winter(S),u.color.set(b?"#ffcd96":"#fff0d6"),c.color.set(b?"#9ab5ef":"#f0f9ff"),c.groundColor.set(b?"#9998b8":"#ebd9c5"),u.intensity=b?.67:2.86,c.intensity=b?1.1:1.72,m.intensity=b?1.65:.8,o.glass.uniforms.dusk.value=b?1:S?.86:0,d.visible=b,i.shadowMap.needsUpdate=!0}h&&(x=Math.min(x,620));const T=Math.round(x*2/3);(n.width!==x||n.height!==T)&&i.setSize(x,T,!1);const A=.345,C=45,I=1.31;r.position.set(C*Math.cos(A)*Math.sin(M),I+C*Math.sin(A),C*Math.cos(A)*Math.cos(M)),r.lookAt(0,I,0),r.fov=360/Math.PI*Math.atan(7.42/C),r.updateProjectionMatrix(),i.render(s,r)}return{draw:f,dispose(){p(s),u.shadow.dispose(),i.dispose()}}}const vh=n=>cd(sn.barn,vd,n==="night",hM(n==="winter")),pM=[["day","Sun","День"],["night","Moon","Ночь"],["winter","Snowflake","Зима"]],lf=[["plan","Планировка","Перетащите перегородку, разделите комнату на две или объедините соседние. Площадь помещений пересчитается сразу.","workshop","barn~e1","Изменить планировку"],["facade","Отделка дома","Примерьте сайдинг, фасадную плитку или имитацию бруса. Подберите к ним цвет кровли, окон и подшивки свесов.","evening","barn~v","Подобрать отделку"],["Trees","Участок","Посадите ели и яблони, поставьте качели, зажгите фонари. Посмотрите, как сад будет выглядеть в снегу.","yard",vh("day"),"Обустроить участок"],["PencilRuler","Дом с нуля","Задайте размеры и этажность, выберите форму крыши, окна и веранду. Затем спланируйте комнаты на каждом этаже.","creative","create","Создать дом"]],mM=[["С чего начать?","Откройте каталог и укажите площадь, этажность и число спален. Выберите дом и потяните за него мышью или пальцем, чтобы рассмотреть со всех сторон. Для своего проекта нажмите «Создать с нуля»."],["Можно ли менять стены в готовом доме?","В редакторе планировки можно перемещать внутренние перегородки, добавлять и объединять комнаты. Внешний контур дома остаётся прежним. Если нужны другие размеры, начните проект с нуля."],["Как сохранить дом и показать близким?","В редакторе нажмите «Поделиться» и скопируйте ссылку. Она сохранит отделку, участок и изменения планировки. Через «Сохранить» можно скачать изображение или распечатать проект в PDF."],["Можно ли строить дом по такой планировке?","Это эскиз для обсуждения с проектировщиком. Расположение проёмов, лестниц, несущих конструкций и инженерных сетей нужно проверить перед строительством."]],gM=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Pl=()=>gM()?"instant":"smooth",cf=`<a class="company-site" href="https://ddomst.ru/" target="_blank" rel="noopener">ddomst.ru ${kt("ArrowUpRight",16)}</a>`,xd="ddomst.recent.v1";function _M(n){try{localStorage.setItem(xd,n)}catch{}}function vM(n){return["barn","timbaxl","sapfir","svoi","forester","viking","barnfamily","cozy","grey","timba","sirius","elba"].map(e=>{const i=sn[e];return`<a class="house-card" href="#${e}">
      <div class="house-cover"><img loading="lazy" decoding="async" src="${n(i.cover)}" alt="">
        <span>${kt("Box",16)} 3D</span></div>
      <h3>${i.name} <small>${i.dimensions} м</small>${kt("ArrowUpRight",21)}</h3>
      <div class="house-facts">${mh(i).map((s,r)=>`<span>${kt(["area","Layers","BedDouble"][r],17)}${s}</span>`).join("")}</div>
    </a>`}).join("")}function xM(n,t){const e=document.querySelector("header .brand").outerHTML,i=d=>n.querySelector(d),s=d=>n.querySelectorAll(d);n.innerHTML=`
    <div class="front-bar" role="banner">
      <div class="wrap">
        ${e}
        <div class="front-links" role="navigation" aria-label="На главной" id="front-links">
          <button data-jump="gifts" class="ny-nav">${kt("Gift",18)}Подарки</button>
          <button data-jump="examples">Проекты домов</button>
          <button data-jump="tools">Возможности</button>
          <button data-jump="help">Как это работает</button>
          ${cf}
        </div>
        <a class="front-start" href="#barn"><span>Открыть Студию</span>${kt("ArrowUpRight",19)}</a>
        <button class="front-menu" aria-label="Меню" aria-expanded="false" aria-controls="front-links">${kt("Menu",23)}</button>
      </div>
    </div>
    <div role="main">
      <section class="intro" data-theme="winter">
        <canvas class="front-forest" width="1728" height="864" aria-hidden="true"></canvas>
        <div class="draft-grid"></div>
        ${nM()}
        <div class="wrap">
          <div class="front-copy">
            <div class="eyebrow">${kt("Snowflake",19)}Новый год 2027</div>
            <h1>Создайте дом<br><span>своей мечты<svg viewBox="0 0 360 25" aria-hidden="true">
              <path d="M2 19Q90 -1 236 4Q305 6 346 16Q364 20 351 21Q239 4 136 12Q58 16 6 24Q1 25 2 19Z" fill="currentColor"/>
              <path d="M92 21Q195 5 331 19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg></span></h1>
            <p>Выберите готовый проект или начните с нуля. Меняйте планировку, подбирайте отделку и обустраивайте участок в 3D.</p>
            <div class="front-actions">
              <a class="solid-link" href="#catalog">${kt("LayoutGrid")}Выбрать дом</a>
              <a class="light-link" href="#create">${kt("Plus",22)}Создать с нуля</a>
            </div>
            <button class="ny-invite" data-jump="gifts">
              <span class="ny-present">${kt("Gift",29)}</span>
              <span><b>Купоны до 100 000 ₽</b><small>Рулетка подарков · Демо</small></span>
              ${kt("ArrowRight",22)}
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
                ${pM.map(([d,g,_])=>`<button data-scene="${d}" aria-pressed="${d==="winter"}">${kt(g,18)}${_}</button>`).join("")}
                <button class="demo-spin" aria-label="Автовращение дома" aria-pressed="false"></button>
              </div>
              <a class="model-link" href="#${vh("winter")}" aria-label="Открыть Барн 6 на 9 в редакторе">Барн 6×9 ${kt("ArrowUpRight",18)}</a>
            </div>
          </div>
        </div>
      </section>

      ${rM()}
      <section class="wrap examples" id="examples">
        <div class="front-row">
          <h2>Проекты домов</h2>
          <a class="more-houses" href="#catalog">Весь каталог <span>${Object.keys(sn).length}</span>${kt("ArrowRight",20)}</a>
          <div class="slide-control">
            <button data-slide-home="-1" aria-label="Предыдущие дома">${kt("ChevronLeft")}</button>
            <button data-slide-home="1" aria-label="Следующие дома">${kt("ChevronRight")}</button>
          </div>
        </div>
        <div class="house-list">${vM(t)}</div>
      </section>

      <section id="tools">
        <div class="wrap">
          <div>
            <h2>Возможности Студии</h2>
            <div class="feature-list">${lf.map(([d,g,_,,p,f],M)=>`
              <div class="tool-item">
                <button aria-controls="feature-${M}" data-feature="${M}">${kt(d,23)}${g}${kt("ChevronDown",19)}</button>
                <div id="feature-${M}" hidden><p>${_}</p>
                  <a href="#${p}">${f}${kt("ArrowRight",19)}</a>
                </div>
              </div>`).join("")}
            </div>
          </div>
          <a class="feature-image"><img loading="lazy" alt=""></a>
        </div>
      </section>
      <section class="wrap" id="help">
        <h2>Как это работает</h2>
        <div>${mM.map(([d,g])=>`<details><summary>${d}${kt("Plus",23)}</summary><p>${g}</p></details>`).join("")}</div>
      </section>
    </div>
    <div class="front-footer" role="contentinfo">
      <div class="wrap">${e}${cf}<button data-jump="top">Наверх ${kt("ArrowUp",18)}</button></div>
    </div>`,aM(i("#gifts"));const r=i(".front-menu");function o(d){r.setAttribute("aria-expanded",d),i(".front-links").classList.toggle("open",d),r.innerHTML=kt(d?"X":"Menu",23)}const a=i(".house-list"),[l,c]=s("[data-slide-home]");function u(){l.disabled=a.scrollLeft<2,c.disabled=a.scrollWidth-a.clientWidth-a.scrollLeft<2}function h(d){const[,,,g,_,p]=lf[d];for(const M of s("[data-feature]")){const y=M.dataset.feature===d;M.setAttribute("aria-expanded",y),M.nextElementSibling.hidden=!y}const f=i(".feature-image");f.href="#"+_,f.setAttribute("aria-label",p),f.firstChild.src=t("home/"+g+".webp")}h("0"),a.addEventListener("scroll",u),new ResizeObserver(u).observe(a),n.addEventListener("keydown",d=>{d.key==="Escape"&&r.getAttribute("aria-expanded")==="true"&&(o(!1),r.focus())}),n.addEventListener("click",d=>{const g=d.target.closest("button,a");if(g===r)return o(r.getAttribute("aria-expanded")==="false");if(r.getAttribute("aria-expanded")==="true"&&o(!1),!g)return;const{jump:_,slideHome:p,feature:f}=g.dataset;_==="top"||g.classList.contains("brand")?(d.preventDefault(),n.scrollTo({top:0,behavior:Pl()})):_&&i("#"+_).scrollIntoView({behavior:Pl()}),p&&a.scrollBy({left:p*(a.children[1].offsetLeft-a.children[0].offsetLeft),behavior:Pl()}),f&&h(f)});const m=MM(n,t);return{show(){location.hash==="#home"&&(n.scrollTop=0),location.hash==="#gifts"&&i("#gifts").scrollIntoView(),document.title="Доступный дом СТ Студия — 3D-конструктор домов";let d="";try{d=localStorage.getItem(xd)||""}catch{}const g=d&&ms(d);i(".front-start").href=g?"#"+d:"#barn",i(".front-start span").textContent=g?"Продолжить проект":"Открыть Студию",m.show()},hide(){o(!1),m.hide()}}}function MM(n,t){const e=n.querySelector(".model-turn"),i=e.querySelector("canvas"),s=e.querySelector("img"),r=n.querySelector(".turn-note"),o=n.querySelector(".front-forest"),a=n.querySelectorAll("[data-scene]");let l="winter",c=af,u,h,m,d,g,_=!1,p=!1;const f=n.querySelector(".demo-spin"),M=document.querySelector("#modal"),y=matchMedia("(prefers-reduced-motion: reduce)");let x=!1,T=!1,A=0;const C=n.querySelector("#gifts"),I=()=>_&&T&&!document.hidden&&!M.open&&!C.classList.contains("spinning");function b(V=performance.now()){if(h=0,!d||!I()||!e.clientWidth)return;if(x){const nt=V-A;if(A&&nt<32)return S();A&&(c+=Math.min(nt,250)*2*Math.PI/6e4),A=V}const tt=u?Math.min(e.clientWidth,850):Math.min(x?1100:1700,Math.ceil(e.clientWidth*Math.max(1.6,devicePixelRatio)));d.draw(c,l,tt),s.hidden||(i.hidden=!1,s.hidden=!0,e.removeAttribute("aria-busy")),x&&S()}function S(){!h&&I()&&(h=requestAnimationFrame(b))}function O(){A=0,I()?d?S():x&&W(0):(cancelAnimationFrame(h),h=0)}function B(V){x=V,f.setAttribute("aria-pressed",String(x)),f.title=x?"Остановить вращение":"Включить вращение",f.innerHTML=kt(x?"Pause":"Rotate3D",18),O()}new IntersectionObserver(([V])=>{T=V.isIntersecting,O()}).observe(e),document.addEventListener("visibilitychange",O),new MutationObserver(O).observe(C,{attributes:!0,attributeFilter:["class"]}),new MutationObserver(O).observe(M,{attributes:!0,attributeFilter:["open"]}),y.addEventListener("change",()=>B(!y.matches)),f.addEventListener("click",()=>B(!x));function Z(){if(!o.clientWidth)return;const V=Math.min(2,1800/o.clientWidth,1024/o.clientHeight);o.width=Math.round(o.clientWidth*V),o.height=Math.round(o.clientHeight*V),hh(o,o.width*(l==="night"?1.19:1.12),l==="night",{winter:l==="winter"})}new ResizeObserver(Z).observe(o);function it(V){l=V,n.querySelector(".intro").dataset.theme=l,n.querySelector(".model-link").href="#"+vh(l),a.forEach(tt=>tt.setAttribute("aria-pressed",tt.dataset.scene===l)),Z(),A=0,d?S():s.src=t("home/"+l+".webp")}function W(V){if(!p){if(c+=V,d)return S();g||(e.setAttribute("aria-busy","true"),g=nd().then(tt=>{if(!I()){e.removeAttribute("aria-busy");return}d=dM(i,tt),b()}).catch(()=>{p=!0,x=!1,f.hidden=!0,e.removeAttribute("aria-busy"),r.hidden=!0,e.removeAttribute("tabindex"),e.setAttribute("aria-label","Предпросмотр дома Барн"),e.style.cursor="default"}).finally(()=>{g=null}))}}for(const V of a)V.addEventListener("click",()=>it(V.dataset.scene));return r.addEventListener("click",()=>{B(!1),W(Math.PI/4)}),e.addEventListener("pointerdown",V=>{!V.isPrimary||V.button!==0||p||(x&&B(!1),e.setPointerCapture(V.pointerId),u={id:V.pointerId,x:V.clientX})}),e.addEventListener("pointermove",V=>{if(u?.id!==V.pointerId)return;const tt=V.clientX-u.x;tt&&(u.x=V.clientX,W(-tt*5/e.clientWidth))}),e.addEventListener("lostpointercapture",()=>{u=null,S()}),e.addEventListener("keydown",V=>{["ArrowLeft","ArrowRight"].includes(V.key)&&(V.preventDefault(),x&&B(!1),W(V.key==="ArrowRight"?.24:-.24))}),new ResizeObserver(()=>{clearTimeout(m),_&&d&&(m=setTimeout(S,160))}).observe(e),{show(){_||(_=!0,B(!y.matches))},hide(){_=!1,u=null,O(),d&&(d.dispose(),d=null,c=af,s.src=t("home/"+l+".webp"),s.hidden=!1,i.hidden=!0),e.removeAttribute("aria-busy")}}}const Md=()=>!location.hash||location.hash==="#home"||location.hash==="#gifts",xr=()=>document.body.classList.contains("landing"),Vt=n=>document.querySelector(n),nn=n=>Vt('[data-action="'+n+'"]'),Cn=(n,t)=>nn(n).setAttribute("aria-pressed",String(t)),Ae=Vt("#modal"),Hi=ms(location.hash.slice(1));let Ot=Hi?.project||fo;const Ye=Hi?.settings||{...Ot.start},hf=new Map;let Ee=Hi?.plot||Zr(),gs=!1,Ue=-1,Jn=!!Hi?.evening;const yM=nx(Vt("#scenery"),Vt(".stage"));let Re,Vi="";const pr=()=>cd(Ot,Ye,Jn,Ee,Re?.edits,Re?.page),yd="ddomst.custom.v1";try{Vi=localStorage.getItem(yd)||""}catch{}function bd(){if(Ot.custom){Vi=pr();try{localStorage.setItem(yd,Vi)}catch{}}}let go,ye,uf,ui;const bM=location.protocol==="file:",Yi=n=>window.BARN_ASSETS?.[n]||"./"+n;document.querySelectorAll("[data-icon]").forEach(n=>n.replaceWith(document.createRange().createContextualFragment(kt(n.dataset.icon))));const SM=Xp(Vt("#yard-panel"),Yi,wd);let pi=[],wM=0;function _s(){yM(Jn,Ee),ye?.landscape(Ee,gs,Ue),gs&&SM.render(Ee,Jn,Ue,pi.length>0)}function Ua(n=!0){Re?.page&&(Re.show(""),Vt("#panel").hidden=!1,ye?.fit(),n&&bi())}function ir(n){Ua(),Sd(n)}function Sd(n){n&&!Vt("#floor").hidden&&Fn(!1),gs=n,n||(Ue=-1),Cn("house",!n),Cn("yard",n),Vt("#panel").hidden=n,Vt("#yard-panel").hidden=!n,Vt("#toast").hidden=!0,_s()}function wd(n,t){if(!gs)return;if(Vt("#floor").hidden||Fn(!1),n==="day"||n==="night")return di(n==="night");const e=Ee.items.length;if(["select","next","previous"].includes(n)){Ue=n==="select"?t:(Ue+(n==="next"?1:-1)+e)%e,_s();return}const i={plot:Ee,selected:Ue},s={...Ee,items:Ee.items.slice()},r=Ee.items[Ue];if(n==="back"){if(!pi.length)return;const o=pi.pop();Ee=o.plot,Ue=o.selected}else{if((n==="summer"||n==="winter")&&(s.winter=n==="winter"),n==="place"&&(s.bg=t),n==="clear"&&(s.items=[],Ue=-1),n==="arrange"&&(s.items=Nd(Ot.id,wM++),Ue=-1),n==="item"||n==="copy"){const o=Fc(Ot.id,s.items,n==="copy"?r.type:t,n==="copy"?[r.x,r.z]:void 0);if(!o)return xh("Нет свободного места для предмета");n==="copy"&&(o.turn=r.turn),Ue=s.items.push(o)-1}n==="rotate"&&(s.items[Ue]={...r,turn:(r.turn+1)%8}),n==="remove"&&(s.items.splice(Ue,1),Ue=-1),n==="move"&&(s.items[Ue]=t),Ll(s)!==Ll(Ee)&&(pi.push(i),pi.length>60&&pi.shift()),Ee=s}Vt("#toast").hidden=!0,_s(),bi()}function xh(n,t=!1){clearTimeout(uf),Vt("#toast").innerHTML=n+(t?'<button data-action="undo">Отменить</button>':""),Vt("#toast").hidden=!1,uf=setTimeout(()=>Vt("#toast").hidden=!0,4200)}function bi(n=!1){ye?.update(Ye);try{bd();const t=n&&!Re.page&&!Re.edits&&Oc(Ee)&&ps(Ye)===ps(Ot.start)?Ot.id+(Jn?"~v":""):pr();history[n?"pushState":"replaceState"](null,"","#"+t),_M(t)}catch{}}function Mh(){const n=mh(Ot);if(Re?.edits||Ot.custom){const t=Re.plans.reduce((i,s)=>i+Object.keys(s.labels).length,0),e=t%100>=11&&t%100<=14?"помещений":t%10===1?"помещение":[2,3,4].includes(t%10)?"помещения":"помещений";n[2]=t+" "+e}return n}function Ed(n,t=!1){const e=["area","Layers",t&&(n.custom||Re.edits)?"plan":"BedDouble"];return(t?Mh():mh(n)).map((i,s)=>"<span>"+kt(e[s],18)+i+"</span>").join("")}function yh(){Vt(".details .stats").innerHTML=Ed(Ot,!0)}function bh(){document.title=dr(Ot)+" — Доступный дом СТ Студия",Vt(".details h1").innerHTML=Ot.name+' <span class="dimensions">'+Ot.dimensions+'<span class="unit"> м</span></span>',document.body.classList.toggle("long-title",dr(Ot).length>=19),document.body.classList.toggle("long-name",Ot.name.length>=13);for(const[n,t]of["first","second","third"].entries())nn(t).hidden=n>=Ot.plans.length,nn(t).textContent=Ot.planNames[n]||"";nn("sources").lastChild.textContent=Ot.views.length?"Фасады":"Обложка",Vt("#floor .modes").hidden=Ot.plans.length===1,Vt("#floor").classList.toggle("single",Ot.plans.length===1),document.body.dataset.project=Ot.id}function Sa(){zx(Ae,xr()?null:Ot,Gi,Yi,Ed)}function mr(n,t,e=!1,i,s,r){const o=Re?.edits;Ua(!1),(n.custom||r)&&Fn(!1),Ae.open&&Ae.close(),n!==Ot&&!Ot.custom&&hf.set(Ot.id,{settings:{...Ye},plot:Ee,edits:o}),Ot=n;const l=hf.get(Ot.id);delete Ye.carport,Object.assign(Ye,t||l?.settings||Ot.start),Ee=i||(t?Zr():l?.plot||{...Ee,items:[]}),Ue=-1,pi=[],ui=null,Vt("#toast").hidden=!0,bh(),Vt("#plan").removeAttribute("src"),Vt("#floor").hidden||Kr(1),ye?.choose(Ot),_s(),go?.reset(Ot),Re.load(Ot,t?s:l?.edits,r),yh(),gs&&!r&&(Cn("house",!1),Cn("yard",!0)),e?bi(!0):ye?.update(Ye)}function EM(n){const t=sn[n.dataset.project];if(xr())return location.replace("#"+t.id);if(t===Ot)return Ae.close();mr(t,null,!0)}function TM(){gs&&Sd(!1),Vt("#floor").hidden||Fn(!1),ye?.stop(),Vt("#toast").hidden=!0}function AM(n){Ot=n;const t=[];for(const e of Ee.items)if(wa(n.id,t,e))t.push(e);else{const i=Fc(n.id,t,e.type,[e.x,e.z]);i&&(i.turn=e.turn)}Ee={...Ee,items:t},Ue=-1,pi=[],ui=null,bh(),ye?.choose(n),_s(),go?.reset(Ot)}function CM(n){const t=Yi(Ot.plans[n]);Gi(Ot.name+" · "+Ot.planNames[n],'<div class="plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб плана"><img src="'+t+'" alt="Исходный план"></button></div>',"enlarged")}function kr(n){Re.show(n),bi()}function Ic(){Ae.open&&Ae.close();const n=ph(dh(ld));mr(n,{...n.start},!0,Zr(),null,"b")}function Td(){if(xr())return location.replace("#create");if(!Vi||!ms(Vi)?.project.custom)return Ic();Ae.open&&Ae.close(),Gi("Свой дом",'<p>В этом браузере есть свой проект. Новый дом заменит его черновик. Для хранения нескольких вариантов сохраните ссылки на них.</p><div class="modal-actions"><button class="btn secondary" data-action="blank">С нуля</button><button class="btn primary" data-action="resume">Продолжить</button></div>')}Re=Nx({asset:Yi,change:()=>{yh(),bi()},replace:AM,prepare:TM,reference:CM,toast:xh});bh();Re.load(Ot,Hi?.plans,Hi?.view);yh();function di(n,t=!0){Jn=n,document.body.classList.toggle("evening",n),Cn("day",!n),Cn("dusk",n),ye?.light(n),_s(),t&&bi()}function _o(n){Vt("#angles-menu").hidden=!n,nn("angles").setAttribute("aria-expanded",String(n))}di(Jn,!1);Hi?.plot&&!Hi.view&&ir(!0);function RM(n){const t=nn("spin");t.firstChild.replaceWith(document.createRange().createContextualFragment(kt(n?"Pause":"Rotate3D"))),t.dataset.tip=n?"Остановить":"Автовращение",t.setAttribute("aria-label",t.dataset.tip),Cn("spin",n)}function Fn(n){n&&gs&&ir(!1),n&&(Vt("#toast").hidden=!0),Vt("#floor").hidden=!n,Vt(".dock").hidden=n,document.body.classList.toggle("plan-mode",n),Cn("plans",n),Cn("three",!n),n?(ye?.stop(),Vt("#plan").src||Kr(1)):ye?.fit()}function Kr(n){Ot.plans[n-1]&&(Vt("#plan").src=Yi(Ot.plans[n-1]),Vt("#plan").alt=Ot.planNames[n-1]+" · "+Ot.name,Cn("third",n===3),Cn("first",n===1),Cn("second",n===2))}function Sh(n){document.body.classList.toggle("expanded",n),nn("expand").innerHTML=kt(n?"Minimize":"Maximize"),nn("expand").dataset.tip=n?"Свернуть":"Развернуть",nn("expand").setAttribute("aria-label",nn("expand").dataset.tip),ye?.fit()}function Gi(n,t,e=""){ye?.stop(),Ae.className=e,Ae.innerHTML='<div class="modal-head"><h2 id="modal-heading">'+n+'</h2><button class="close" data-action="close" aria-label="Закрыть">'+kt("X")+"</button></div>"+t,Ae.showModal(),Ae.scrollTop=0}function PM(){if(bM){Gi("Поделиться проектом",'<p>Сохраните изображение с выбранными материалами или отправьте код проекта вместе с файлом конструктора.</p><label>Код проекта</label><input id="url" aria-label="Код проекта" value="'+pr()+'"><div class="modal-actions"><button class="btn secondary" data-action="import">Применить код</button><button class="btn primary" data-action="copy">'+kt("Copy",18)+"Копировать</button></div>");return}Gi("Поделиться проектом","<p>По ссылке откроется дом «"+Ot.name+'» с планировкой, отделкой, участком и освещением.</p><input id="url" readonly aria-label="Ссылка на проект"><button class="btn primary" data-action="copy">'+kt("Copy",18)+"Скопировать ссылку</button>"),Vt("#url").value=location.href.split("#")[0]+"#"+pr()}async function LM(){const n=Vt("#url");n.select();try{await navigator.clipboard.writeText(n.value)}catch{if(!document.execCommand("copy")){nn("copy").innerHTML="Скопируйте выделенный текст";return}}nn("copy").innerHTML=kt("Check")+"Скопировано"}function DM(){const n=Re.edits||(Re.page||Ot.custom?Re.plans:null),t=ye?.capture();Gi("Сохранить проект",'<div class="doc"><div class="doc-title"><div><strong>Доступный дом СТ Студия</strong><h3>'+dr(Ot)+"</h3><span>"+Mh().join(" · ")+'</span></div><img src="'+Yi("logo.svg")+'" width="95" alt="Доступный Дом СТ"></div>'+(t?'<img class="snapshot" src="'+t+'" alt="Выбранный вариант отделки дома">':"")+"<dl>"+ed(Ye,Ot).map(([e,i])=>"<div><dt>"+e+"</dt><dd>"+i+"</dd></div>").join("")+'</dl><p class="note">Форма дома, цвета и фактуры показаны ориентировочно. Сверяйте размеры с чертежами проекта. Уточните доступность отделки в «Доступный Дом СТ».</p>'+(Ot.custom?"":'<a href="'+Ot.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+kt("ArrowUpRight",16)+"</a>")+(n?Ux(n):"")+'</div><div class="modal-actions"><button class="btn secondary" data-action="print">'+kt("Printer",18)+"Печать / PDF</button>"+(t?'<button class="btn primary" data-action="jpeg">'+kt("Download",18)+"Скачать JPG</button>":"")+"</div>","save")}async function IM(){const n=Vt(".snapshot"),t=Vt(".doc-title img");await Promise.all([n.decode(),t.decode(),document.fonts.ready]);const e=document.createElement("canvas");e.width=1760,e.height=2210;const i=e.getContext("2d");i.fillStyle="white",i.fillRect(0,0,e.width,e.height);function s(l,c,u,h,m=600,d="#212922",g="left"){i.fillStyle=d,i.font=m+" "+h+'px "Onest Variable", sans-serif',i.textAlign=g,i.fillText(l,c,u)}s(dr(Ot),80,119,dr(Ot).length>27?56:68,800),s(Mh().join("   ·   "),80,180,35,500),i.drawImage(t,1434,60,246,123),i.drawImage(n,80,240,1600,1050);const r=ed(Ye,Ot);r.forEach(([l,c],u)=>{const h=1370+u*730/r.length;s(l,80,h,34,500,"#535857"),s(c,1680,h,34,700,"#202623","right"),i.fillStyle="#e5e9e6",i.fillRect(80,h+22,1600,2)}),s("Доступный дом СТ Студия",80,2141,32,735,"#076349"),s("Цвета и фактуры ориентировочные",860,2141,27,500,"#646767","center");const o=Re.edits||Ot.custom||Re.page?"Планировка в PDF":pr();o.length>29?(i.fillStyle="#646767",i.font='500 23px "Onest Variable", sans-serif',i.textAlign="right",o.match(/.{1,34}/g).forEach((c,u)=>i.fillText(c,1680,2104+26*u))):s(o,1680,2141,27,500,"#646767","right");const a=document.createElement("a");a.download=Ot.file+"-"+ps(Ye)+(Jn?"-vecher":"")+".jpg",a.href=e.toDataURL("image/jpeg",.946),a.click()}function UM(){const n=Vt("#plan");Gi(n.alt,'<div class="plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб плана"><img src="'+n.src+'" alt="'+n.alt+'"></button></div>',"enlarged")}function NM(){const n=Vt(".plan-scroll");n.classList.toggle("zoomed")&&(n.scrollLeft=(n.scrollWidth-n.clientWidth)/2,n.scrollTop=(n.scrollHeight-n.clientHeight)*(n.classList.contains("source-image")?.68:.5))}const OM={create:Td,blank:Ic,resume:()=>{const n=ms(Vi);if(!n?.project.custom)return Ic();di(!!n.evening,!1),mr(n.project,n.settings,!0,n.plot||Zr(),n.plans,n.view||"b")},outside:()=>{Ot.custom?kr("b"):ir(!1)},edit:()=>kr("1"),construct:()=>kr("b"),editplan:()=>kr(Ot.floorCount===2&&nn("second").getAttribute("aria-pressed")==="true"?"2":"1"),house:()=>{ir(!1),Fn(!1)},yard:()=>ir(!0),day:()=>di(!1),dusk:()=>di(!0),angles:()=>_o(Vt("#angles-menu").hidden),angle:n=>{ye?.angle(n.dataset.angle),_o(!1),nn("angles").focus({preventScroll:!0})},projects:Sa,choose:EM,bigplan:UM,sizeplan:NM,third:()=>Kr(3),sources:()=>Bx(Ae,Ot,Gi,Yi),three:()=>Fn(!1),plans:()=>{if(Ot.custom)return kr("1");Ua(),Fn(!0)},first:()=>Kr(1),second:()=>Kr(2),spin:()=>ye?.rotate(),more:()=>ye?.zoom(1.2),less:()=>ye?.zoom(1/1.2),home:()=>ye?.reset(),expand:()=>Sh(!document.body.classList.contains("expanded")),share:PM,copy:LM,save:DM,jpeg:IM,print:()=>window.print(),close:()=>Ae.close(),import:()=>{const n=ms(Vt("#url").value.trim());if(!n){Vt("#url").setCustomValidity("Проверьте код проекта"),Vt("#url").reportValidity();return}di(!!n.evening,!1),mr(n.project,n.settings,!0,n.plot,n.plans,n.view),Fn(!1)},reset:()=>{if(Re.page&&Re.page!=="b")return Vt("#workshop [data-tool=reset]").click();ui={settings:{...Ye},plot:Ee,evening:Jn},Ee=Zr(),Ue=-1,pi=[],di(!1,!1),Object.assign(Ye,Ot.start),Vt("#toast").hidden=!0,go?.reset(),bi(),Fn(!1),ye?.reset(),xh("Исходные настройки восстановлены",ps(ui.settings)!==ps(Ot.start)||!Oc(ui.plot)||ui.evening)},undo:()=>{Object.assign(Ye,ui.settings),Ee=ui.plot,Ue=-1,di(ui.evening,!1),go?.reset(),bi(),Vt("#toast").hidden=!0}};document.addEventListener("click",n=>{n.target.closest(".angles")||_o(!1);const t=n.target.closest("[data-action]");t&&OM[t.dataset.action]?.(t)});Ae.addEventListener("click",n=>{if(n.target!==Ae)return;const t=Ae.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&Ae.close()});document.addEventListener("keydown",n=>{n.key==="Escape"&&!Vt("#angles-menu").hidden?(_o(!1),nn("angles").focus()):n.key==="Escape"&&!Ae.open&&Sh(!1)});Ae.addEventListener("close",()=>{location.hash==="#catalog"&&(xr()?history.back():history.replaceState(null,"","#"+pr()))});let Uc,pa=!1;function Ad(){Ae.open&&Ae.close(),ye?.stop(),Ua(!1),Sh(!1),_o(!1),document.body.classList.add("landing"),Uc??=xM(Vt("#landing"),Yi),Uc.show()}window.addEventListener("hashchange",()=>{if(Md())return Ad();const n=xr();if(n&&location.hash==="#catalog")return Sa();if(n&&(Uc.hide(),document.body.classList.remove("landing"),Fn(!1)),location.hash==="#catalog")return Nc(),Sa();const t=ms(location.hash.slice(1));!!t?.evening!==Jn&&di(!!t?.evening,!1),t?mr(t.project,t.settings,!1,t.plot,t.plans,t.view):mr(fo,fo.start),t?.view||ir(!!t?.plot),n&&location.hash==="#create"&&ms(Vi)?.project.custom&&Td(),Nc()});async function FM(){const n=await nd();if(xr()){pa=!1;return}go=Zx(Vt("#panel"),n.swatch,Ye,Ot,(t,e)=>{Vt("#toast").hidden=!0,Ye[t]=e,Vt("#floor").hidden||Fn(!1),bi()}),ye=Kx(Vt("#view"),n,RM,Ot,wd),ye.light(Jn),_s(),ye.update(Ye),Vt("#loading").hidden=!0}function Nc(){Ot.custom&&!Vi&&bd(),!pa&&(pa=!0,FM().catch(n=>{pa=!1,console.error(n),Vt("#loading").innerHTML="Не удалось открыть 3D-модель. Проверьте поддержку WebGL 2 и обновите страницу."}))}Md()?Ad():(location.hash==="#catalog"&&Sa(),Nc());
