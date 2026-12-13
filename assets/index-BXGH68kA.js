(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function cs(n,t,e,i,s,r,o=0,a=0,l={}){return{w:n,d:t,roof:e,h:i,rise:s,walls:r,x:o,z:a,...l}}function ae(n,t,e,i,s="shed",r=0,o={}){return{face:n,x:t,w:e,d:i,roof:s,step:r,...o}}function jt(n,t,e=[],i={}){const s=[n,...i.wings||[]],{w:r,d:o}=n;for(const A of e){const I=A.face%2===0,b=A.face<2?1:-1,S=A.at??(I?o:r)/2;A.cx=I?A.x*b:(S+A.d/2)*b,A.cz=I?(S+A.d/2)*b:-A.x*b,A.width=I?A.w:A.d,A.depth=I?A.d:A.w,A.roof==="span"&&(n.extend??=[0,0,0,0],n.extend[A.face]=Math.max(n.extend[A.face],A.d))}const a=s.map(A=>[A.x,A.z,A.w,A.d,A.h]);for(const A of e)a.push([A.cx,A.cz,A.width,A.depth,A.balcony||A.enclosed?5.5:2.9]);const l=A=>[Math.min(...a.map(I=>I[A]-I[A+2]/2)),Math.max(...a.map(I=>I[A]+I[A+2]/2))],[c,u]=l(0),[h,m]=l(1),p=(c+u)/2,g=(h+m)/2;for(const A of a)A[0]-=p,A[1]-=g;const _=u-c,d=m-h,f=Math.max(...s.map(A=>A.h+A.rise)),M=Math.max(1,(_+6.6)/16,(d+6.6)/14),y=Math.hypot(_,d),x=n.walls.findIndex(A=>A.split("/")[0].includes("d")),C={entry:x<0?0:x*Math.PI/2,angle:i.angle??.49,pitch:.16,target:f*.445,minHeight:f*1.52,extent:f*1.085+y*.12,width:y*1.18+1.4};return{blocks:s,finish:t,decks:e,...i,footprints:a,cx:p,cz:g,width:_,depth:d,scale:M,camera:C}}const ie=(n,t,e,i,s,...r)=>cs(n,t,"gable",e,i,s,...r),Nn=(n,t,e,i,s,...r)=>cs(n,t,"cross",e,i,s,...r),Rn=(n,t,e,i,s,...r)=>cs(n,t,"hip",e,i,s,...r),Kt=(n,t,e,i,s,r)=>ae(0,n,t,e,i,s,r),ei=(n,t,e,i,s,r)=>ae(2,n,t,e,i,s,r),ni=(n,t,e,i,s)=>ie(n,t,e,i,s,0,0,{tight:!0}),Sr={bars:!0},wr={balcony:!0},Lh={screen:!0},Er={wide:!0};function So(n,t,e,i,s){return jt(ie(n,t-2,3.04,n*.224,[i,t>6?"s46":"",n<6?"m26m74":"w24w76",""]),e,[Kt(0,n,2,"span",s,{bars:!0,truss:!0})],{angle:-.67})}function wo(n,t,e,i,s,r,o,a={}){const l=t-i;return jt(Nn(n,l,3.38,1.88,["d"+Math.round(100*(e+.72)/n)+"w83",o,a.back||"s53","w23w72"]),s,[Kt(e/2,n-e,i,"shed",-(n-e)/2+.78),...a.decks||[]],{angle:.41,wings:[ie(e,i+.22,3.43,1.69,[r,"","",""],(e-n)/2,l/2+i/2-.11,{tail:l*.44,vent:r!=="y50"})]})}function ka(n,t,e,i,s=!1){const r=s?.73:-.65,o=n/2+r-2,a=n/2-r-2;return jt(Nn(n,t,5.15,2.38,[s?"w14d86w96":"r09d19r86","q59/t34t65","s33j56s75","w53/t52"]),i,[Kt(-n/2+o/2,o,1.85,"shed",s?!1:0),Kt(n/2-a/2,a,1.85,"shed",s?0:!1),ae(s?3:1,-.38,t+.94,e,"hip",!1)],{wings:[ie(4,1.92,5.36,1.91,["w28w72/t28t72","","",""],r,t/2+.92,{tail:t*.44})],angle:s?.31:-.29})}function Eo(n,t,e,i,s,r,o="gable"){const a=n-3;return jt(cs(t,a,o,3.49,o==="hip"?1.91:1.55,[s,r,"w24w73",i]),e,[Kt(0,t,3,o==="hip"?"hip":"span",0,{wide:!0,truss:o!=="hip"}),ae(3,a*(Number(i.match(/d(\d+)/)[1])/100-.5),3,1.53,"gable",0)],{angle:-.93})}const mi={sapfir:jt(ie(8,6.65,5.1,2.71,["d23/w19","r80","w24j55r78/t24r78","r58"]),"slate",[Kt(-2.78,2.44,1.54,"shed",.51),ae(1,0,6.5,3,"shed",-2.37)],{angle:.4,wings:[ie(4.35,1.48,5.37,1.94,["f27f73/t27t73","","",""],.615,4,{tail:3.26})]}),individual:jt(Nn(12,6,3.42,1.57,["q16d58q84","q29q71","p48","q29q71"]),"coffee",[Kt(0,4.5,2,"truss",1.14)],{angle:.48}),timba:jt(ie(9,7,5.42,2.23,["d12b81/b81","j48","w33r68/w33w68","r18r53/s51"]),"ash",[Kt(3.22,2.49,2,"span",.45,wr),Kt(-3.52,1.9,2,"span",0,{screen:!0}),ae(1,-1.7,3.55,3,"shed",-1),ae(3,0,6.9,2.5,"shed",!1)],{wings:[ie(4.51,2.07,6.05,1.45,["f27f73/t27t73","","",""],-.24,4.47,{tail:3.1})],angle:.42,storeys:!0}),dachnik64:So(4,6,"red","m26d72",.9),family6:jt(Nn(15.2,9.5,3.53,2.2,["w14w32w49b70q88","w18w37","w15d34w50r66w85",""]),"coffee",[Kt(4.4,6.2,3,"gable",-.32),ei(-2.7,4.3,1.5,"gable",.18)],{angle:.68}),bordomini:jt(Rn(7.5,7.5,6.25,2.05,["w24d45w78/s24w78","w77/w77","j64","q25/q25"]),"red",[Kt(-1.48,4.55,1.7,"shed",1.04)],{angle:.55}),barn798:jt(ni(7,9.8,5.03,2.61,["f27f73/t27t73","s22s40d66","f27f73/t27t73","j51"]),"barn",[ae(1,1.57,2.65,1.48,"shed",-.53)],{stripe:1.21,angle:.6}),bordo:jt(Rn(8.5,8,6.25,2,["w18d53w69/w18w68","s12s25s80/v12v25s80","w24d68/w24j54","w68/w26w68"]),"azure",[Kt(1.19,4.52,1.61,"shed",-.94),ei(1.88,4.54,1.7,"shed",-.38)],{angle:.68}),barn68:jt(ni(6,8,4.23,2.98,["f28v71/t28a71","s21d48s80","f72/a30t72","s50"]),"whitebarn",[ae(1,-.17,2.4,1.53,"shed",0)],{stripe:.84,angle:.76}),forester:jt(Nn(9.5,5.5,3.47,1.81,["d73w89","r41","f22r52f80","w66"]),"blue",[Kt(-3.75,2,3,"shed",0),Kt(3.25,3,3,"shed",-.81)],{angle:.45,wings:[ie(4.5,3.1,3.49,1.44,["r18q50r82","","",""],-.5,4.2,{tail:2.25,vent:!0})]}),barn611:jt(ni(6,9,3.46,1.18,["v28b50v72","s51","w23w77","r20d41r80"]),"barn",[Kt(0,6,2,"span",0,Lh),ae(3,-.81,2.28,1.5,"shed",0)],{angle:-.82}),lubimy4:jt(Rn(9.5,6.53,6.23,2.16,["r08q24r40d55w81/r08q24r40b55w81","w69/w69","j41w76","w22r76/w22r76"]),"sand",[Kt(2.26,4.97,1.47,"balcony",-1.6,wr)],{angle:.53}),cozymini:jt(ie(7,8,4.98,2.64,["w26w74/w32w68","","j17s43/w69","r14d36"]),"blue",[ae(3,-1.1,2.4,1.6,"shed",.44)],{angle:-.61,vent:!0}),stupino:jt(ie(9,7,5.42,2.45,["r09r22r78r91/r09r22r78r91","s58","r29d50r71/m24m77","w23b58w81"]),"granite",[ae(3,.05,6.75,3.5,"hip",1.99),ei(0,3.7,1.25,"gable",0)],{angle:.41,wings:[ie(3.45,1.26,6.14,1.46,["w27w73/w27w73","","",""],0,4.11,{tail:3.4,vent:!0})]}),forester2:jt(Nn(11,7.9,3.52,1.85,["w19w83","w23s55w81","r23d43r77","w24w54r82"]),"latte",[Kt(-3.77,3.41,3.1,"shed",!1),Kt(3.77,3.41,3.1,"shed",!1),Kt(0,4,1.09,"open",0,{at:5.96,wide:!0}),ei(-.7,2.3,1.02,"gable",0)],{wings:[ie(4.09,2.12,3.61,1.48,["a15a38a62a85","","",""],0,4.93,{tail:3.5})],angle:.39}),elba:jt(ie(8,9,4.48,3.26,["f29f71/t29t71","w28","q27r63r80/t30t70","w17d51w81"]),"cream",[ae(3,1.5,5.9,1.63,"shed",.2)],{angle:-.61}),garage:jt(Rn(12.55,8,6.34,2.11,["r14d83/r14w74","w25w77/w25w77","w22r42j65","w31w68/r62"]),"latte",[ae(3,0,8,3.92,"hip",!1,Sr),Kt(4.22,4.06,2,"hip",0)],{angle:.4,wings:[Rn(4.21,2.09,6.47,1.56,["w27w73/w27w73","","",""],.07,5),Rn(4.5,8,3.48,1.13,["g50","s23s56s82","",""],8.52,0)]}),barnfamily:jt(ni(8,12,3.72,1.6,["a17a39a61a83","r50","r43r58","w12d39r53v76v88"]),"blackbarn",[Kt(0,8,3,"span",.22,{screen:!0,wide:!0}),ae(3,-1.38,2.78,1.51,"shed",0,Lh)],{angle:-.83}),comfort:wo(8,7.5,4,1.56,"sage","r16q50r84","s24w76"),family5:jt(Rn(12,9,3.49,2.08,["w15w36f72","s62","w13r31r47d62w85","b50w77"]),"cream",[ae(3,0,9,3,"hip",1.13,{screen:!0,wide:!0}),ei(1.5,2.41,1.3,"shed",0)],{angle:-.84}),comfort3:wo(8.5,10,3.94,1.47,"tan","y50","s50",{decks:[ae(3,.75,5.48,2.9,"truss",1.48)]}),cozy2:jt(ie(8,7.36,5.36,2.73,["d55w84/b56w82","s55","t26t73/t26t73","w20j56"]),"sand",[Kt(1.8,4.36,1.64,"span",-1.26,wr)],{wings:[ie(3.7,1.74,5.28,1.59,["w50/w50","","",""],-2.15,4.48,{tail:3.42})],angle:.45}),dachnik66:jt(ie(6,4.04,3.09,1.33,["d61m82","m25s72","","m57"]),"dust",[Kt(1.49,3,1.96,"span",-.68,Sr)],{wings:[ie(3,2,3.11,1.16,["m50","","",""],-1.5,2.99,{tail:1.91})],angle:-.6}),ruza:ka(10.88,7.15,3.12,"orange",!0),family3:Eo(15,8,"tan","w13d27w57v74v88","a19a41a59a81","w20s58s76"),lubimy:jt(Nn(8.4,4.55,4.86,2.58,["d55w83","w29m73/w34w67","j48","w19w72/w22"]),"yellow",[Kt(1.87,4.65,1.5,"shed",-1.54)],{angle:.52,wings:[ie(3.75,1.58,5.43,1.91,["w51/w51","","",""],-2.32,2.99,{tail:2.28,vent:!0})]}),comfort4:wo(11,10,5.4,2.84,"sand","y50","w29w73",{back:"s46d57r67",decks:[ei(.78,1.62,.93,"open",0)]}),house68:jt(ie(6,6.5,4.83,2.79,["d58m82","j42","w30w70/w30w70","s65"]),"ice",[Kt(1.5,3,1.5,"span",-.91,{enclosed:"w50"})],{angle:.53,wings:[ie(3,1.6,4.8,1.38,["w50/w50","","",""],-1.5,3.96,{tail:2.92})]}),svetly:jt(ie(7.5,8.48,3.65,1.86,["w32d54w84","s55w82","p50","w77"]),"half",[Kt(-1.01,5.48,2.52,"truss",1.28)],{angle:.67,half:!0,vent:!0}),ruzamini:ka(10,6,2.9,"ivory"),lubimy3:jt(Nn(9.5,6,5.18,2.52,["d54w82/b55w82","w83/j51w82","w25w69/w25w69","w27w69/w24w69"]),"dust",[Kt(2.13,5.24,2,"balcony",-1.62,wr),ae(1,-1,5.26,2.87,"truss",!1)],{angle:.43,wings:[ie(4.26,2.06,5.46,1.72,["r14q50r86/q50","","",""],-2.62,3.96,{tail:2.75,vent:!0})]}),familymini:Eo(12.5,7.5,"orange","w19d44r59","f21b50f79","s58w82"),family7:jt(Rn(13.8,9.06,3.56,2.77,["g14f41d64v88","r57","w19w53d84","s17s33s65"]),"red",[Kt(2.01,4.11,1.94,"gable",0,Sr),ei(4.8,3.86,2.1,"shed",0)],{angle:-.45}),dachnik68:So(6,8,"yellow","m16d38m79",-.76),barn609:jt(ni(6.09,8.13,3.4,.99,["b16a39a61a83","s51v78","","r22s52"]),"blackbarn",[Kt(0,6.09,1.9,"span",-1.91,{screen:!0})],{angle:.5}),favorit:jt(Rn(9,8.32,6.23,2.07,["d21w83/f22w83","w72/w72","w42","r21s57/w21s57"]),"ivory",[Kt(-2.98,3.12,1.38,"shed",0)],{angle:-.45,wings:[ie(3.32,1.51,6.35,1.44,["j49","","",""],.03,4.84,{tail:3.4,vent:!0,accent:!0})]}),comfort2:wo(9,7.5,4.45,1.78,"coffee","y50","w29w73"),sirius:jt(cs(10,3,"flat",3.24,.16,["w14d38w58w85","","s43",""]),"modular",[Kt(1.54,6.9,1.66,"open",-2.46,Er)],{angle:-.24}),viking:jt(Nn(9.5,6.8,5.46,2.43,["w17d42/w17r43","r20s48","j58d72/w21w85","w24w69/w24w69"]),"ivory",[Kt(-2.2,5.09,1.35,"shed",1.36),ei(2,1.76,1.03,"shed",0)],{angle:.58,wings:[ie(4.4,1.32,5.58,1.87,["r15q50r85/q50","","",""],2.55,4,{tail:3.3})]}),barn795:jt(ni(7,8,4.87,2.8,["d62/b68","r28s51m79","f28f72/t28t72","j49"]),"barn",[Kt(1.72,3.5,1.5,"span",-.74,{...wr,wide:!0})],{angle:.64,wings:[ie(3.5,1.52,4.96,1.49,["f50/t50","","",""],-1.75,4.73,{tight:!0})]}),ruza2:ka(11.25,7.3,3.35,"ash"),lubimy2:jt(Nn(9,4.94,4.83,2.73,["d53w82","r78/w24w74","j48","w21/w21"]),"orange",[Kt(2.04,4.91,1.56,"shed",-1.48)],{angle:.49,wings:[ie(4.09,1.61,5.19,1.94,["r14q50r86/q50","","",""],-2.45,3.21,{tail:2.4,vent:!0})]}),family4:jt(Nn(15,8.1,3.57,1.71,["w13d28w54w83","w19w50w81","s46s59s70","w23"]),"coffee",[Kt(-3.12,3.1,1.63,"shed",-.67)],{angle:.75}),greymini:jt(ni(8.6,12,3.66,1.99,["p50","w25w63w88","","w13r33d60r83"]),"graphite",[Kt(0,8.6,3,"shed",0,Er),ae(3,1.2,3,1.54,"shed",0)],{angle:-.92,vent:!0}),dachnik65:So(5,6,"blue","m24d74",1.2),barn59:jt(ni(5,9,3.48,1.23,["p27p73","d47s82","m73","r48"]),"barn",[ae(1,-.29,1.59,.66,"open",0)],{angle:.73}),family1:Eo(13.5,7.5,"red","w17d53w78","f21b50f79","s44r55"),grey:jt(Rn(14.5,9.4,3.61,2.15,["r14d34f61f83","r22r57r78","r15r35r49w69w84","r24r44r54"]),"contrast",[Kt(-2.33,3.43,1.78,"truss",0,Er)],{angle:-.54,stripe:2.81}),cozy:jt(ie(8,9.5,4.87,2.7,["w26w74/w26w74","r41p55r69","j21s48w71/w71","w35d59"]),"graphite",[ae(3,.52,5.44,1.66,"shed",.39),ae(1,.41,4.73,1.24,"shed",!1)],{angle:-.69,vent:!0}),dachnikm:jt(ie(6,6,3.63,3.94,["w31w69/t31t69","d61","s65/m51","s48"]),"cedar",[ae(1,.66,1.94,1.33,"shed",-.28)],{angle:.64}),family2:Eo(15,8,"graphite","w14d36r46w81","w32d61","w37s64","hip"),house66:jt(ie(6,4.5,4.7,2.58,["d58m81","m63","/w32w68","m23s68"]),"graphite",[Kt(1.5,3,1.5,"span",-.94,{bars:!0,enclosed:"w50"})],{angle:.54,wings:[ie(3,1.55,4.61,1.34,["m50/w50","","",""],-1.5,2.94,{tail:2.1})]}),sirius73:jt(cs(7.3,3.2,"flat",3.33,.17,["b13r36w67","","s48",""]),"modern",[Kt(0,7.3,2.6,"span",0,Er)],{angle:-.36}),barn69:jt(ni(6,6,3.55,1.03,["b75","r51","r31r71","s52"]),"barn",[Kt(1.5,3,3,"span",0,Er)],{angle:.58,wings:[ie(3,3.05,3.5,1.07,["w50","","",""],-1.5,4.46,{tight:!0})]}),dachnik67:So(6,7,"teal","m15d38m78",-.75),bordo2:jt(Rn(10,9.5,6.36,2.17,["w19d50w81/w26w72","w18w77/w18r48w77","w17j46w77","s54/s54"]),"brick",[Kt(.1,3.54,1.73,"hip",0,Sr),ei(2.38,4.96,2.16,"hip",-.44,Sr)],{angle:.45})},Nd=["Лес","Горы","Озеро","Студия"],qn=[{name:"Ель",r:.94,height:4.15,spot:[-7,-3.5]},{name:"Яблоня",r:1.26,height:3.72,spot:[6.5,4.5]},{name:"Клумба",r:.82,height:.77,spot:[-4.5,5.5]},{name:"Скамья",r:1.04,height:1.11,spot:[-2.5,6.5]},{name:"Фонарь",r:.34,height:2.55,spot:[-1,6]},{name:"Качели",r:1.42,height:2.36,spot:[-7,4.5]}],_a=n=>n==="timbaxl"?1.4:mi[n]?.scale||1,ff=20,Qr=()=>({bg:0,winter:!1,items:[]}),kc=n=>!n||!n.winter&&!n.bg&&!n.items.length;function Ta(n,t,e,i=-1){const{x:s,z:r,type:o}=e,a=_a(n),l=qn[o].r/a;if(Math.abs(s)>8||Math.abs(r)>7||Math.abs(s)+l>8.9||Math.abs(r)+l>7.9)return!1;if(mi[n]){const c=qn[o].r+.84,u=s*a,h=r*a;if(mi[n].footprints.some(([m,p,g,_])=>Math.abs(u-m)<g/2+c&&Math.abs(h-p)<_/2+c))return!1;for(const m of mi[n].decks){if(m.step===!1)continue;const{cx:p,cz:g}=mi[n],_=m.face<2?1:-1,d=m.face%2===0,f=u+p-m.cx,M=h+g-m.cz,y=(d?f:-M)*_,x=(d?M:f)*_;if(Math.abs(y-m.step)<c+(m.wide?m.w*.36:.63)&&Math.abs(x-m.d/2-.8)<c+.62)return!1}}else if(n==="timbaxl"){const c=s*a,u=r*a,h=qn[o].r;if(Math.abs(c)<5.25+h&&Math.abs(u)<5.85+h||c<0&&c>-8.72-h&&u>-5.77-h&&u<3.68+h||c>0&&c<8.72+h&&u>-.22-h&&u<5.92+h||u>5&&u<7.36+h&&(Math.abs(c+3.475)<1.02+h||Math.abs(c-3.2)<1.28+h))return!1}else if(Math.abs(s)<5.22+l&&Math.abs(r)<3.86+l||r>3&&r<5.24+l&&Math.abs(s)<1.55+l||n==="svoi"&&r>3&&Math.abs(s-.42)<.7+l)return!1;return!t.some((c,u)=>u!==i&&Math.hypot(s-c.x,r-c.z)<(qn[c.type].r+.09)/a+l)}function Bc(n,t,e,i=qn[e].spot){if(t.length>=ff)return null;let s=null,r=1/0;for(let o=7;o>=-7;o-=.5)for(let a=-8;a<=8;a+=.5){const l=(a-i[0])**2+(o-i[1])**2;if(l>=r)continue;const c={type:e,x:a,z:o,turn:0};Ta(n,t,c)&&(s=c,r=l)}return s}function Od(n,t){const e=[[[0,-7,-4],[0,-7,-1],[1,6,5],[3,-3,6.5,4],[4,-1.5,6],[2,-5.5,5.5],[4,2,6],[5,7,1.5,6]],[[0,7,-4],[1,-7,-3],[3,4,6,5],[2,6,6],[4,2.5,6],[4,-2,6],[0,-7,4],[2,-6,6],[5,-3.5,6,4]],[[1,-7,2],[0,6,4.5],[0,7,1],[2,3,6],[3,-6,6,3],[4,-4.5,6],[5,-7,-3,2],[4,1.8,5.5]]],i=[];for(const[s,r,o,a=0]of e[t%e.length]){const l=Bc(n,i,s,[r,o]);l&&i.push({...l,turn:a})}return i}function Il(n){if(kc(n))return"";const t=e=>e.toString(36);return"~p"+n.bg+Number(n.winter)+n.items.map(e=>""+e.type+t(2*e.x+16)+t(2*e.z+14)+e.turn).join("")}function Fd(n,t){if(!/^[0-3][01]([0-5][0-9a-w][0-9a-s][0-7]){0,20}$/.test(t))return null;const e=[];for(let i=2;i<t.length;i+=4){const s={type:+t[i],x:(parseInt(t[i+1],36)-16)/2,z:(parseInt(t[i+2],36)-14)/2,turn:+t[i+3]};if(!Ta(n,e,s))return null;e.push(s)}return{bg:+t[0],winter:t[1]==="1",items:e}}const zd=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const kd=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];const Bd=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const Hd=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];const Vd=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const Gd=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const Wd=[["path",{d:"M20 6 9 17l-5-5"}]];const Xd=[["path",{d:"m6 9 6 6 6-6"}]];const qd=[["path",{d:"m15 18-6-6 6-6"}]];const Yd=[["path",{d:"m9 18 6-6-6-6"}]];const jd=[["path",{d:"m18 15-6-6-6 6"}]];const $d=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const Kd=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 3v18"}]];const Zd=[["path",{d:"M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"m7 15 3 3"}],["path",{d:"m7 21 3-3H5a2 2 0 0 1-2-2v-2"}],["rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"}],["rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}]];const Jd=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];const Qd=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const tp=[["path",{d:"M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z"}],["path",{d:"M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8"}],["path",{d:"M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3"}],["path",{d:"M18 6h4"}],["path",{d:"m5 10-2 8"}],["path",{d:"m7 18 2-8"}]];const ep=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];const np=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 18v-6"}],["path",{d:"m9 15 3 3 3-3"}]];const ip=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const sp=[["path",{d:"M12 7v14"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1"}]];const rp=[["path",{d:"m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9"}],["path",{d:"m18 15 4-4"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"}]];const op=[["path",{d:"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"}],["path",{d:"M14 6a6 6 0 0 1 6 6v3"}],["path",{d:"M4 15v-3a6 6 0 0 1 6-6"}],["rect",{x:"2",y:"15",width:"20",height:"4",rx:"1"}]];const ap=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];const lp=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"}],["path",{d:"m14 19 3 3v-5.5"}],["path",{d:"m17 22 3-3"}],["circle",{cx:"9",cy:"9",r:"2"}]];const cp=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const hp=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const up=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]];const fp=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];const dp=[["path",{d:"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"}],["path",{d:"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"}]];const pp=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];const mp=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const gp=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];const _p=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const vp=[["path",{d:"M5 12h14"}]];const xp=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Mp=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const yp=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];const bp=[["rect",{width:"16",height:"6",x:"2",y:"2",rx:"2"}],["path",{d:"M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"}],["rect",{width:"4",height:"6",x:"8",y:"16",rx:"1"}]];const Sp=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const wp=[["path",{d:"M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"}],["path",{d:"m8 6 2-2"}],["path",{d:"m18 16 2-2"}],["path",{d:"m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const Ep=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const Tp=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const Ap=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]];const Cp=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];const Rp=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]];const Pp=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Lp=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const Dp=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 12h18"}]];const Ip=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]];const Up=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const Np=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];const Op=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];const Fp=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const zp=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const kp=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];const Bp=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const Hp=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"M13 5v2"}],["path",{d:"M13 17v2"}],["path",{d:"M13 11v2"}]];const Vp=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];const Gp=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];const Wp=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const Xp=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],qp={House:ap,Hammer:rp,Drill:tp,PaintRoller:bp,HardHat:op,Gift:sp,Ticket:Hp,ArrowRight:zd,ArrowUp:Bd,Menu:gp,Combine:Zd,Columns2:Kd,Rows2:Dp,Redo2:Cp,PencilRuler:wp,Search:Np,Trees:Gp,Leaf:dp,Snowflake:zp,Sparkles:kp,ChevronLeft:qd,ChevronRight:Yd,RotateCw:Lp,Trash2:Vp,LayoutGrid:fp,Moon:xp,Camera:Gd,RotateCcw:Pp,Share2:Op,Download:Qd,Box:Vd,Scan:Up,Maximize:mp,Minimize:_p,Focus:ip,Plus:Tp,Minus:vp,Check:Wd,ChevronDown:Xd,ChevronUp:jd,BedDouble:Hd,Layers:hp,X:Xp,Link2:pp,Copy:Jd,ExternalLink:ep,Mouse:Mp,MoveHorizontal:yp,Printer:Ap,Ruler:Ip,Rotate3D:Rp,Play:Ep,Pause:Sp,Sun:Bp,ArrowUpRight:kd,CircleHelp:$d,LayoutDashboard:up,FileDown:np,Info:cp,SlidersHorizontal:Fp,ImageDown:lp,Undo2:Wp},Dh={facade:"M2 10.1 12 2l10 8.1 M4.3 8.5v12.7h15.4V8.5 M9.5 21.2v-8h5v8 M7.6 8.6h8.8",roof:"M1.8 13.4 8.3 4.7H16l6 8.7h-7.5L8.3 4.7 M4.2 12.2v7h15.6v-5.8 M12.8 11.6v7.6 M7.4 15h2.1 M12.5 4.8 18.5 13",windows:"M3.3 3.2h17.4v16.9H3.3z M12 3.2v16.6 M1.8 20.6h20.4 M9.2 10.5v2.6 M14.8 10.5v2.6",soffits:"M2 6.7h15.1l5 4.9H6.7L2 6.7Z M6.7 11.6V16H22v-4.4 M2 6.7V11l4.7 5 M6 6.7l4.8 4.9 M10.1 6.7l4.8 4.9 M14.2 6.7l4.7 4.9 M2 19.2h20",base:"M2 9h20v11H2z M2 14.5h20 M8.7 9v5.5 M15.3 9v5.5 M5 14.5V20 M12 14.5V20 M19 14.5V20 M5.3 9V4.2h13.4V9",porch:"M3 19.8H21V4.9h-5.8v4.9H9.4v5H3z M15.2 9.8H21 M9.4 14.8H21",plan:"M3 3h18v18H3z M3 12h6.5 M13 12h8 M13 12v4 M13 19v2 M9 3v5 M9 11v1",area:"M14 3h7v7 M21 3l-7.4 7.4 M3 14v7h7 M3 21l7.4-7.4 M3 8V3h5 M16 21h5v-5"};function Ut(n,t=20){const e=Dh[n]?'<path d="'+Dh[n]+'"/>':qp[n].map(([i,s])=>"<"+i+" "+Object.entries(s).map(([r,o])=>r+'="'+o+'"').join(" ")+"/>").join("");return'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+e+"</svg>"}function Yp(n,t,e){const i=(o,a,l,c)=>'<button data-yard="'+o+'" data-value="'+a+'" aria-pressed="'+c+'"><img src="'+t("yard/"+o+"-"+a+".webp")+'" alt=""><span>'+l+"</span></button>",s=(o,a,l,c=!1)=>'<button data-yard="'+o+'" aria-label="'+l+'" title="'+l+'"'+(c?" disabled":"")+">"+Ut(a,18)+"</button>";function r(o,a,l,c){const u=o.items[l],h=o.items.length,m=(_,d,f,M)=>'<button data-yard="'+_+'" aria-pressed="'+M+'">'+Ut(d,17)+f+"</button>",p=n.querySelector(".yard-scroll")?.scrollTop||0,g=n.contains(document.activeElement)?document.activeElement.dataset:null;if(n.innerHTML='<div class="yard-scroll"><h2>Окружение</h2><div class="places">'+Nd.map((_,d)=>i("place",d,_,o.bg===d)).join("")+'</div><div class="weather"><div class="zones">'+m("summer","Leaf","Лето",!o.winter)+m("winter","Snowflake","Зима",o.winter)+'</div><div class="zones">'+m("day","Sun","День",!a)+m("night","Moon","Ночь",a)+'</div></div><div class="yard-heading"><h2>На участке</h2><span>'+h+" / "+ff+'</span></div><div class="prop-list">'+qn.map(({name:_},d)=>i("item",d,_,u?.type===d)).join("")+'</div><p class="yard-help">Нажмите на предмет, чтобы добавить. Перетащите его или нажмите на свободное место на участке.</p><div class="yard-bottom"><button class="shuffle" data-yard="arrange">'+Ut("Sparkles",18)+"Готовая расстановка</button>"+s("back","Undo2","Отменить действие",!c)+s("clear","Trash2","Убрать все предметы",!h)+"</div></div>"+(u?'<div class="item-tools"><div class="step-item">'+s("previous","ChevronLeft","Предыдущий предмет")+'<strong aria-live="polite">'+qn[u.type].name+"</strong>"+s("next","ChevronRight","Следующий предмет")+"</div>"+s("rotate","RotateCw","Повернуть на 45°")+s("copy","Copy","Дублировать")+s("remove","Trash2","Удалить")+"</div>":""),n.querySelector(".yard-scroll").scrollTop=p<30?0:p,g?.yard){const _='[data-yard="'+g.yard+'"]'+(g.value?'[data-value="'+g.value+'"]':"");n.querySelector(_)?.focus({preventScroll:!0})}}return n.addEventListener("click",o=>{const a=o.target.closest("[data-yard]");a&&e(a.dataset.yard,Number(a.dataset.value))}),{render:r}}const Hc="180",Qs={ROTATE:0,DOLLY:1,PAN:2},$s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jp=0,Ih=1,$p=2,df=1,Aa=2,hi=3,ki=0,cn=1,mn=2,Ni=0,tr=1,to=2,Uh=3,Nh=4,Kp=5,ss=100,Zp=101,Jp=102,Qp=103,t0=104,e0=200,n0=201,i0=202,s0=203,Ul=204,Nl=205,r0=206,o0=207,a0=208,l0=209,c0=210,h0=211,u0=212,f0=213,d0=214,Ol=0,Fl=1,zl=2,rr=3,kl=4,Bl=5,Hl=6,Vl=7,Vc=0,p0=1,m0=2,Oi=0,g0=1,_0=2,v0=3,x0=4,M0=5,y0=6,b0=7,pf=300,or=301,ar=302,Gl=303,Wl=304,Ca=306,lr=1e3,os=1001,Xl=1002,kn=1003,S0=1004,To=1005,Yn=1006,Ba=1007,as=1008,Kn=1009,mf=1010,gf=1011,eo=1012,Gc=1013,hs=1014,gi=1015,Mo=1016,Wc=1017,Xc=1018,no=1020,_f=35902,vf=35899,xf=1021,Mf=1022,zn=1023,io=1026,so=1027,yf=1028,qc=1029,bf=1030,Yc=1031,jc=1033,ha=33776,ua=33777,fa=33778,da=33779,ql=35840,Yl=35841,jl=35842,$l=35843,Kl=36196,Zl=37492,Jl=37496,Ql=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,fc=37821,dc=36492,pc=36494,mc=36495,gc=36283,_c=36284,vc=36285,xc=36286,w0=3200,E0=3201,$c=0,T0=1,Di="",nn="srgb",cr="srgb-linear",va="linear",he="srgb",bs=7680,Oh=519,A0=512,C0=513,R0=514,Sf=515,P0=516,L0=517,D0=518,I0=519,Mc=35044,Fh="300 es",jn=2e3,xa=2001;class vs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zh=1234567;const Yr=Math.PI/180,ro=180/Math.PI;function $n(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function Kc(n,t){return(n%t+t)%t}function U0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function N0(n,t,e){return n!==t?(e-n)/(t-n):0}function jr(n,t,e){return(1-e)*n+e*t}function O0(n,t,e,i){return jr(n,t,1-Math.exp(-e*i))}function F0(n,t=1){return t-Math.abs(Kc(n,t*2)-t)}function z0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function k0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function B0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function H0(n,t){return n+Math.random()*(t-n)}function V0(n){return n*(.5-Math.random())}function G0(n){n!==void 0&&(zh=n);let t=zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function W0(n){return n*Yr}function X0(n){return n*ro}function q0(n){return(n&n-1)===0&&n!==0}function Y0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function j0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $0(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),m=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*h,l*m,a*c);break;case"YZY":n.set(l*m,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*m,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function On(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ma={DEG2RAD:Yr,RAD2DEG:ro,generateUUID:$n,clamp:te,euclideanModulo:Kc,mapLinear:U0,inverseLerp:N0,lerp:jr,damp:O0,pingpong:F0,smoothstep:z0,smootherstep:k0,randInt:B0,randFloat:H0,randFloatSpread:V0,seededRandom:G0,degToRad:W0,radToDeg:X0,isPowerOfTwo:q0,ceilPowerOfTwo:Y0,floorPowerOfTwo:j0,setQuaternionFromProperEuler:$0,normalize:le,denormalize:On};class bt{constructor(t=0,e=0){bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class us{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const m=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=m,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==m||c!==p||u!==g){let d=1-a;const f=l*m+c*p+u*g+h*_,M=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){const T=Math.sqrt(y),C=Math.atan2(T,f*M);d=Math.sin(d*C)/T,a=Math.sin(a*C)/T}const x=a*M;if(l=l*d+m*x,c=c*d+p*x,u=u*d+g*x,h=h*d+_*x,d===1-a){const T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],m=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*p-c*m,t[e+1]=l*g+u*m+c*h-a*p,t[e+2]=c*g+u*p+a*m-l*h,t[e+3]=u*g-a*h-l*m-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),m=l(i/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=m*u*h+c*p*g,this._y=c*p*h-m*u*g,this._z=c*u*g+m*p*h,this._w=c*u*h-m*p*g;break;case"YXZ":this._x=m*u*h+c*p*g,this._y=c*p*h-m*u*g,this._z=c*u*g-m*p*h,this._w=c*u*h+m*p*g;break;case"ZXY":this._x=m*u*h-c*p*g,this._y=c*p*h+m*u*g,this._z=c*u*g+m*p*h,this._w=c*u*h-m*p*g;break;case"ZYX":this._x=m*u*h-c*p*g,this._y=c*p*h+m*u*g,this._z=c*u*g-m*p*h,this._w=c*u*h+m*p*g;break;case"YZX":this._x=m*u*h+c*p*g,this._y=c*p*h+m*u*g,this._z=c*u*g-m*p*h,this._w=c*u*h-m*p*g;break;case"XZY":this._x=m*u*h-c*p*g,this._y=c*p*h-m*u*g,this._z=c*u*g+m*p*h,this._w=c*u*h+m*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],m=i+a+h;if(m>0){const p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,m=Math.sin(e*u)/c;return this._w=o*h+this._w*m,this._x=i*h+this._x*m,this._y=s*h+this._y*m,this._z=r*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,i=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ha=new q,kh=new us;class Zt{constructor(t,e,i,s,r,o,a,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],m=i[2],p=i[5],g=i[8],_=s[0],d=s[3],f=s[6],M=s[1],y=s[4],x=s[7],T=s[2],C=s[5],A=s[8];return r[0]=o*_+a*M+l*T,r[3]=o*d+a*y+l*C,r[6]=o*f+a*x+l*A,r[1]=c*_+u*M+h*T,r[4]=c*d+u*y+h*C,r[7]=c*f+u*x+h*A,r[2]=m*_+p*M+g*T,r[5]=m*d+p*y+g*C,r[8]=m*f+p*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,m=a*l-u*r,p=c*r-o*l,g=e*h+i*m+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*c-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=m*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Va.makeScale(t,e)),this}rotate(t){return this.premultiply(Va.makeRotation(-t)),this}translate(t,e){return this.premultiply(Va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Va=new Zt;function wf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function K0(){const n=oo("canvas");return n.style.display="block",n}const Bh={};function ao(n){n in Bh||(Bh[n]=!0,console.warn(n))}function Z0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Hh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J0(){const n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ao("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ao("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:t,whitePoint:i,transfer:va,toXYZ:Hh,fromXYZ:Vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:i,transfer:he,toXYZ:Hh,fromXYZ:Vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}const se=J0();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ss;class Q0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ss===void 0&&(Ss=oo("canvas")),Ss.width=t.width,Ss.height=t.height;const s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ss}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vi(e[i]/255)*255):e[i]=vi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tm=0;class Zc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=$n(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ga(s[o].image)):r.push(Ga(s[o]))}else r=Ga(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Ga(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Q0.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let em=0;const Wa=new q;class $e extends vs{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,i=os,s=os,r=Yn,o=as,a=zn,l=Kn,c=$e.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=$n(),this.name="",this.source=new Zc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wa).x}get height(){return this.source.getSize(Wa).y}get depth(){return this.source.getSize(Wa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lr:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case Xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lr:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case Xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=pf;$e.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,i=0,s=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],m=l[1],p=l[5],g=l[9],_=l[2],d=l[6],f=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+_)<.1&&Math.abs(g+d)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(p+1)/2,T=(f+1)/2,C=(u+m)/4,A=(h+_)/4,I=(g+d)/4;return y>x&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=C/i,r=A/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=C/s,r=I/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=A/r,s=I/r),this.set(i,s,r,e),this}let M=Math.sqrt((d-g)*(d-g)+(h-_)*(h-_)+(m-u)*(m-u));return Math.abs(M)<.001&&(M=1),this.x=(d-g)/M,this.y=(h-_)/M,this.z=(m-u)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nm extends vs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new $e(s);this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fs extends nm{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ef extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class im extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _r{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ao.copy(i.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),Co.subVectors(this.max,Tr),ws.subVectors(t.a,Tr),Es.subVectors(t.b,Tr),Ts.subVectors(t.c,Tr),Si.subVectors(Es,ws),wi.subVectors(Ts,Es),Ki.subVectors(ws,Ts);let e=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Ki.z,Ki.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Ki.z,0,-Ki.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Ki.y,Ki.x,0];return!Xa(e,ws,Es,Ts,Co)||(e=[1,0,0,0,1,0,0,0,1],!Xa(e,ws,Es,Ts,Co))?!1:(Ro.crossVectors(Si,wi),e=[Ro.x,Ro.y,Ro.z],Xa(e,ws,Es,Ts,Co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ii=[new q,new q,new q,new q,new q,new q,new q,new q],Pn=new q,Ao=new _r,ws=new q,Es=new q,Ts=new q,Si=new q,wi=new q,Ki=new q,Tr=new q,Co=new q,Ro=new q,Zi=new q;function Xa(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Zi.fromArray(n,r);const a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),u=i.dot(Zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const sm=new _r,Ar=new q,qa=new q;class Ra{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):sm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);const e=Ar.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ar,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(qa)),this.expandByPoint(Ar.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const si=new q,Ya=new q,Po=new q,Ei=new q,ja=new q,Lo=new q,$a=new q;class Pa{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ya.copy(t).add(e).multiplyScalar(.5),Po.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(Ya);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Po),a=Ei.dot(this.direction),l=-Ei.dot(Po),c=Ei.lengthSq(),u=Math.abs(1-o*o);let h,m,p,g;if(u>0)if(h=o*l-a,m=o*a-l,g=r*u,h>=0)if(m>=-g)if(m<=g){const _=1/u;h*=_,m*=_,p=h*(h+o*m+2*a)+m*(o*h+m+2*l)+c}else m=r,h=Math.max(0,-(o*m+a)),p=-h*h+m*(m+2*l)+c;else m=-r,h=Math.max(0,-(o*m+a)),p=-h*h+m*(m+2*l)+c;else m<=-g?(h=Math.max(0,-(-o*r+a)),m=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+m*(m+2*l)+c):m<=g?(h=0,m=Math.min(Math.max(-r,-l),r),p=m*(m+2*l)+c):(h=Math.max(0,-(o*r+a)),m=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+m*(m+2*l)+c);else m=o>0?-r:r,h=Math.max(0,-(o*m+a)),p=-h*h+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ya).addScaledVector(Po,m),p}intersectSphere(t,e){si.subVectors(t.center,this.origin);const i=si.dot(this.direction),s=si.dot(si)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(i=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(i=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),u>=0?(r=(t.min.y-m.y)*u,o=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,o=(t.min.y-m.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-m.z)*h,l=(t.max.z-m.z)*h):(a=(t.max.z-m.z)*h,l=(t.min.z-m.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,i,s,r){ja.subVectors(e,t),Lo.subVectors(i,t),$a.crossVectors(ja,Lo);let o=this.direction.dot($a),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,t);const l=a*this.direction.dot(Lo.crossVectors(Ei,Lo));if(l<0)return null;const c=a*this.direction.dot(ja.cross(Ei));if(c<0||l+c>o)return null;const u=-a*Ei.dot($a);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,i,s,r,o,a,l,c,u,h,m,p,g,_,d){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,m,p,g,_,d)}set(t,e,i,s,r,o,a,l,c,u,h,m,p,g,_,d){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=m,f[3]=p,f[7]=g,f[11]=_,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const m=o*u,p=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=m-_*c,e[9]=-a*l,e[2]=_-m*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const m=l*u,p=l*h,g=c*u,_=c*h;e[0]=m+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-g,e[6]=_+m*a,e[10]=o*l}else if(t.order==="ZXY"){const m=l*u,p=l*h,g=c*u,_=c*h;e[0]=m-_*a,e[4]=-o*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*u,e[9]=_-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const m=o*u,p=o*h,g=a*u,_=a*h;e[0]=l*u,e[4]=g*c-p,e[8]=m*c+_,e[1]=l*h,e[5]=_*c+m,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const m=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-m*h,e[8]=g*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+g,e[10]=m-_*h}else if(t.order==="XZY"){const m=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=m*h+_,e[5]=o*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*u,e[10]=_*h+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rm,t,om)}lookAt(t,e,i){const s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ti.crossVectors(i,fn),Ti.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ti.crossVectors(i,fn)),Ti.normalize(),Do.crossVectors(fn,Ti),s[0]=Ti.x,s[4]=Do.x,s[8]=fn.x,s[1]=Ti.y,s[5]=Do.y,s[9]=fn.y,s[2]=Ti.z,s[6]=Do.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],m=i[9],p=i[13],g=i[2],_=i[6],d=i[10],f=i[14],M=i[3],y=i[7],x=i[11],T=i[15],C=s[0],A=s[4],I=s[8],b=s[12],S=s[1],U=s[5],z=s[9],W=s[13],et=s[2],V=s[6],Y=s[10],it=s[14],tt=s[3],rt=s[7],dt=s[11],_t=s[15];return r[0]=o*C+a*S+l*et+c*tt,r[4]=o*A+a*U+l*V+c*rt,r[8]=o*I+a*z+l*Y+c*dt,r[12]=o*b+a*W+l*it+c*_t,r[1]=u*C+h*S+m*et+p*tt,r[5]=u*A+h*U+m*V+p*rt,r[9]=u*I+h*z+m*Y+p*dt,r[13]=u*b+h*W+m*it+p*_t,r[2]=g*C+_*S+d*et+f*tt,r[6]=g*A+_*U+d*V+f*rt,r[10]=g*I+_*z+d*Y+f*dt,r[14]=g*b+_*W+d*it+f*_t,r[3]=M*C+y*S+x*et+T*tt,r[7]=M*A+y*U+x*V+T*rt,r[11]=M*I+y*z+x*Y+T*dt,r[15]=M*b+y*W+x*it+T*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],m=t[10],p=t[14],g=t[3],_=t[7],d=t[11],f=t[15];return g*(+r*l*h-s*c*h-r*a*m+i*c*m+s*a*p-i*l*p)+_*(+e*l*p-e*c*m+r*o*m-s*o*p+s*c*u-r*l*u)+d*(+e*c*h-e*a*p-r*o*h+i*o*p+r*a*u-i*c*u)+f*(-s*a*u-e*l*h+e*a*m+s*o*h-i*o*m+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],m=t[10],p=t[11],g=t[12],_=t[13],d=t[14],f=t[15],M=h*d*c-_*m*c+_*l*p-a*d*p-h*l*f+a*m*f,y=g*m*c-u*d*c-g*l*p+o*d*p+u*l*f-o*m*f,x=u*_*c-g*h*c+g*a*p-o*_*p-u*a*f+o*h*f,T=g*h*l-u*_*l-g*a*m+o*_*m+u*a*d-o*h*d,C=e*M+i*y+s*x+r*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return t[0]=M*A,t[1]=(_*m*r-h*d*r-_*s*p+i*d*p+h*s*f-i*m*f)*A,t[2]=(a*d*r-_*l*r+_*s*c-i*d*c-a*s*f+i*l*f)*A,t[3]=(h*l*r-a*m*r-h*s*c+i*m*c+a*s*p-i*l*p)*A,t[4]=y*A,t[5]=(u*d*r-g*m*r+g*s*p-e*d*p-u*s*f+e*m*f)*A,t[6]=(g*l*r-o*d*r-g*s*c+e*d*c+o*s*f-e*l*f)*A,t[7]=(o*m*r-u*l*r+u*s*c-e*m*c-o*s*p+e*l*p)*A,t[8]=x*A,t[9]=(g*h*r-u*_*r-g*i*p+e*_*p+u*i*f-e*h*f)*A,t[10]=(o*_*r-g*a*r+g*i*c-e*_*c-o*i*f+e*a*f)*A,t[11]=(u*a*r-o*h*r-u*i*c+e*h*c+o*i*p-e*a*p)*A,t[12]=T*A,t[13]=(u*_*s-g*h*s+g*i*m-e*_*m-u*i*d+e*h*d)*A,t[14]=(g*a*s-o*_*s-g*i*l+e*_*l+o*i*d-e*a*d)*A,t[15]=(o*h*s-u*a*s+u*i*l-e*h*l-o*i*m+e*a*m)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,m=r*c,p=r*u,g=r*h,_=o*u,d=o*h,f=a*h,M=l*c,y=l*u,x=l*h,T=i.x,C=i.y,A=i.z;return s[0]=(1-(_+f))*T,s[1]=(p+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(p-x)*C,s[5]=(1-(m+f))*C,s[6]=(d+M)*C,s[7]=0,s[8]=(g+y)*A,s[9]=(d-M)*A,s[10]=(1-(m+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=As.set(s[0],s[1],s[2]).length();const o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);const c=1/r,u=1/o,h=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=u,Ln.elements[5]*=u,Ln.elements[6]*=u,Ln.elements[8]*=h,Ln.elements[9]*=h,Ln.elements[10]*=h,e.setFromRotationMatrix(Ln),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=jn,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(i-s),m=(e+t)/(e-t),p=(i+s)/(i-s);let g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===jn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===xa)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=jn,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-s),m=-(e+t)/(e-t),p=-(i+s)/(i-s);let g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===jn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===xa)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const As=new q,Ln=new me,rm=new q(0,0,0),om=new q(1,1,1),Ti=new q,Do=new q,fn=new q,Gh=new me,Wh=new us;class Bn{constructor(t=0,e=0,i=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],m=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class Jc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let am=0;const Xh=new q,Cs=new us,ri=new me,Io=new q,Cr=new q,lm=new q,cm=new us,qh=new q(1,0,0),Yh=new q(0,1,0),jh=new q(0,0,1),$h={type:"added"},hm={type:"removed"},Rs={type:"childadded",child:null},Ka={type:"childremoved",child:null};class Oe extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new q,e=new Bn,i=new us,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Zt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Io.copy(t):Io.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Cr,Io,this.up):ri.lookAt(Io,Cr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(ri),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hm),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),m=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Oe.DEFAULT_UP=new q(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new q,oi=new q,Za=new q,ai=new q,Ps=new q,Ls=new q,Kh=new q,Ja=new q,Qa=new q,tl=new q,el=new fe,nl=new fe,il=new fe;class Tn{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Dn.subVectors(t,e),s.cross(Dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Dn.subVectors(s,e),oi.subVectors(i,e),Za.subVectors(t,e);const o=Dn.dot(Dn),a=Dn.dot(oi),l=Dn.dot(Za),c=oi.dot(oi),u=oi.dot(Za),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const m=1/h,p=(c*l-a*u)*m,g=(o*u-a*l)*m;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return el.setScalar(0),nl.setScalar(0),il.setScalar(0),el.fromBufferAttribute(t,e),nl.fromBufferAttribute(t,i),il.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(el,r.x),o.addScaledVector(nl,r.y),o.addScaledVector(il,r.z),o}static isFrontFacing(t,e,i,s){return Dn.subVectors(i,e),oi.subVectors(t,e),Dn.cross(oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Dn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Ps.subVectors(s,i),Ls.subVectors(r,i),Ja.subVectors(t,i);const l=Ps.dot(Ja),c=Ls.dot(Ja);if(l<=0&&c<=0)return e.copy(i);Qa.subVectors(t,s);const u=Ps.dot(Qa),h=Ls.dot(Qa);if(u>=0&&h<=u)return e.copy(s);const m=l*h-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Ps,o);tl.subVectors(t,r);const p=Ps.dot(tl),g=Ls.dot(tl);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ls,a);const d=u*g-p*h;if(d<=0&&h-u>=0&&p-g>=0)return Kh.subVectors(r,s),a=(h-u)/(h-u+(p-g)),e.copy(s).addScaledVector(Kh,a);const f=1/(d+_+m);return o=_*f,a=m*f,e.copy(i).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function sl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Jt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=Kc(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=sl(o,r,t+1/3),this.g=sl(o,r,t),this.b=sl(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const i=Tf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return se.workingToColorSpace(qe.copy(this),t),Math.round(te(qe.r*255,0,255))*65536+Math.round(te(qe.g*255,0,255))*256+Math.round(te(qe.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(qe.copy(this),e);const i=qe.r,s=qe.g,r=qe.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=nn){se.workingToColorSpace(qe.copy(this),t);const e=qe.r,i=qe.g,s=qe.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Uo);const i=jr(Ai.h,Uo.h,e),s=jr(Ai.s,Uo.s,e),r=jr(Ai.l,Uo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Jt;Jt.NAMES=Tf;let um=0;class Wi extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=tr,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Nl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ul&&(i.blendSrc=this.blendSrc),this.blendDst!==Nl&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class gn extends Wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new q,No=new bt;let fm=0;class An{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Mc,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mc&&(t.usage=this.usage),t}}class Af extends An{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Cf extends An{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class re extends An{constructor(t,e,i){super(new Float32Array(t),e,i)}}let dm=0;const xn=new me,rl=new Oe,Ds=new q,dn=new _r,Rr=new _r,ke=new q;class Le extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wf(t)?Cf:Af)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return rl.lookAt(t),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ra);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(dn.min,Rr.min),dn.expandByPoint(ke),ke.addVectors(dn.max,Rr.max),dn.expandByPoint(ke)):(dn.expandByPoint(Rr.min),dn.expandByPoint(Rr.max))}dn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ke.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(t,c),ke.add(Ds)),s=Math.max(s,i.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new q,l[I]=new q;const c=new q,u=new q,h=new q,m=new bt,p=new bt,g=new bt,_=new q,d=new q;function f(I,b,S){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),m.fromBufferAttribute(r,I),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),u.sub(c),h.sub(c),p.sub(m),g.sub(m);const U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(U),d.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(U),a[I].add(_),a[b].add(_),a[S].add(_),l[I].add(d),l[b].add(d),l[S].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,b=M.length;I<b;++I){const S=M[I],U=S.start,z=S.count;for(let W=U,et=U+z;W<et;W+=3)f(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const y=new q,x=new q,T=new q,C=new q;function A(I){T.fromBufferAttribute(s,I),C.copy(T);const b=a[I];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),x.crossVectors(C,b);const U=x.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,U)}for(let I=0,b=M.length;I<b;++I){const S=M[I],U=S.start,z=S.count;for(let W=U,et=U+z;W<et;W+=3)A(t.getX(W+0)),A(t.getX(W+1)),A(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,p=i.count;m<p;m++)i.setXYZ(m,0,0,0);const s=new q,r=new q,o=new q,a=new q,l=new q,c=new q,u=new q,h=new q;if(t)for(let m=0,p=t.count;m<p;m+=3){const g=t.getX(m+0),_=t.getX(m+1),d=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,d),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,d),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let m=0,p=e.count;m<p;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,m=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,d=l.length;_<d;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let f=0;f<u;f++)m[g++]=c[p++]}return new An(m,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const m=c[u],p=t(m,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){const p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let m=0,p=h.length;m<p;m++)u.push(h[m].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zh=new me,Ji=new Pa,Oo=new Ra,Jh=new q,Fo=new q,zo=new q,ko=new q,ol=new q,Bo=new q,Qh=new q,Ho=new q;class Te extends Oe{constructor(t=new Le,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(ol.fromBufferAttribute(h,t),o?Bo.addScaledVector(ol,u):Bo.addScaledVector(ol.sub(e),u))}e.add(Bo)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(Oo.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Oo,Jh)===null||Ji.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&(Zh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(Zh),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,m=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){const d=m[g],f=o[d.materialIndex],M=Math.max(d.start,p.start),y=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let x=M,T=y;x<T;x+=3){const C=a.getX(x),A=a.getX(x+1),I=a.getX(x+2);s=Vo(this,f,t,i,c,u,h,C,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let d=g,f=_;d<f;d+=3){const M=a.getX(d),y=a.getX(d+1),x=a.getX(d+2);s=Vo(this,o,t,i,c,u,h,M,y,x),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){const d=m[g],f=o[d.materialIndex],M=Math.max(d.start,p.start),y=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let x=M,T=y;x<T;x+=3){const C=x,A=x+1,I=x+2;s=Vo(this,f,t,i,c,u,h,C,A,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let d=g,f=_;d<f;d+=3){const M=d,y=d+1,x=d+2;s=Vo(this,o,t,i,c,u,h,M,y,x),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function pm(n,t,e,i,s,r,o,a){let l;if(t.side===cn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ki,a),l===null)return null;Ho.copy(a),Ho.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ho);return c<e.near||c>e.far?null:{distance:c,point:Ho.clone(),object:n}}function Vo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Fo),n.getVertexPosition(l,zo),n.getVertexPosition(c,ko);const u=pm(n,t,e,i,Fo,zo,ko,Qh);if(u){const h=new q;Tn.getBarycoord(Qh,Fo,zo,ko,h),s&&(u.uv=Tn.getInterpolatedAttribute(s,a,l,c,h,new bt)),r&&(u.uv1=Tn.getInterpolatedAttribute(r,a,l,c,h,new bt)),o&&(u.normal=Tn.getInterpolatedAttribute(o,a,l,c,h,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const m={a,b:l,c,normal:new q,materialIndex:0};Tn.getNormal(Fo,zo,ko,m.normal),u.face=m,u.barycoord=h}return u}class xs extends Le{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let m=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(h,2));function g(_,d,f,M,y,x,T,C,A,I,b){const S=x/A,U=T/I,z=x/2,W=T/2,et=C/2,V=A+1,Y=I+1;let it=0,tt=0;const rt=new q;for(let dt=0;dt<Y;dt++){const _t=dt*U-W;for(let wt=0;wt<V;wt++){const Pt=wt*S-z;rt[_]=Pt*M,rt[d]=_t*y,rt[f]=et,c.push(rt.x,rt.y,rt.z),rt[_]=0,rt[d]=0,rt[f]=C>0?1:-1,u.push(rt.x,rt.y,rt.z),h.push(wt/A),h.push(1-dt/I),it+=1}}for(let dt=0;dt<I;dt++)for(let _t=0;_t<A;_t++){const wt=m+_t+V*dt,Pt=m+_t+V*(dt+1),xt=m+(_t+1)+V*(dt+1),K=m+(_t+1)+V*dt;l.push(wt,Pt,K),l.push(Pt,xt,K),tt+=6}a.addGroup(p,tt,b),p+=tt,m+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function hr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function tn(n){const t={};for(let e=0;e<n.length;e++){const i=hr(n[e]);for(const s in i)t[s]=i[s]}return t}function mm(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rf(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const gm={clone:hr,merge:tn};var _m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xi extends Wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=mm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Pf extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new q,tu=new bt,eu=new bt;class ln extends Pf{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Is=-90,Us=1;class xm extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ln(Is,Us,t,e);s.layers=this.layers,this.add(s);const r=new ln(Is,Us,t,e);r.layers=this.layers,this.add(r);const o=new ln(Is,Us,t,e);o.layers=this.layers,this.add(o);const a=new ln(Is,Us,t,e);a.layers=this.layers,this.add(a);const l=new ln(Is,Us,t,e);l.layers=this.layers,this.add(l);const c=new ln(Is,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,m,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Lf extends $e{constructor(t=[],e=or,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Mm extends fs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Lf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xs(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:cn,blending:Ni});r.uniforms.tEquirect.value=e;const o=new Te(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=Yn),new xm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Ne extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ym={type:"move"};class al{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const d=e.getJointPose(_,i),f=this._getHandJoint(c,_);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&m>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Qc extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class bm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mc,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ze=new q;class ya{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ya(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Df extends Wi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ns;const Pr=new q,Os=new q,Fs=new q,zs=new bt,Lr=new bt,If=new me,Go=new q,Dr=new q,Wo=new q,nu=new bt,ll=new bt,iu=new bt;class Sm extends Oe{constructor(t=new Df){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new bm(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new ya(i,3,0,!1)),Ns.setAttribute("uv",new ya(i,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),If.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Fs.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;Xo(Go.set(-.5,-.5,0),Fs,o,Os,s,r),Xo(Dr.set(.5,-.5,0),Fs,o,Os,s,r),Xo(Wo.set(.5,.5,0),Fs,o,Os,s,r),nu.set(0,0),ll.set(1,0),iu.set(1,1);let a=t.ray.intersectTriangle(Go,Dr,Wo,!1,Pr);if(a===null&&(Xo(Dr.set(-.5,.5,0),Fs,o,Os,s,r),ll.set(0,1),a=t.ray.intersectTriangle(Go,Wo,Dr,!1,Pr),a===null))return;const l=t.ray.origin.distanceTo(Pr);l<t.near||l>t.far||e.push({distance:l,point:Pr.clone(),uv:Tn.getInterpolation(Pr,Go,Dr,Wo,nu,ll,iu,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Xo(n,t,e,i,s,r){zs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Lr.x=r*zs.x-s*zs.y,Lr.y=s*zs.x+r*zs.y):Lr.copy(zs),n.copy(t),n.x+=Lr.x,n.y+=Lr.y,n.applyMatrix4(If)}const cl=new q,wm=new q,Em=new Zt;class fi{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=cl.subVectors(i,e).cross(wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(cl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Em.getNormalMatrix(t),s=this.coplanarPoint(cl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qi=new Ra,Tm=new bt(.5,.5),qo=new q;class th{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=jn,i=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],m=r[6],p=r[7],g=r[8],_=r[9],d=r[10],f=r[11],M=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-o,p-u,f-g,T-M).normalize(),s[1].setComponents(c+o,p+u,f+g,T+M).normalize(),s[2].setComponents(c+a,p+h,f+_,T+y).normalize(),s[3].setComponents(c-a,p-h,f-_,T-y).normalize(),i)s[4].setComponents(l,m,d,x).normalize(),s[5].setComponents(c-l,p-m,f-d,T-x).normalize();else if(s[4].setComponents(c-l,p-m,f-d,T-x).normalize(),e===jn)s[5].setComponents(c+l,p+m,f+d,T+x).normalize();else if(e===xa)s[5].setComponents(l,m,d,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);const e=Tm.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(qo.x=s.normal.x>0?t.max.x:t.min.x,qo.y=s.normal.y>0?t.max.y:t.min.y,qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Uf extends Wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const su=new me,yc=new Pa,Yo=new Ra,jo=new q;class Am extends Oe{constructor(t=new Le,e=new Uf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;su.copy(s).invert(),yc.copy(t.ray).applyMatrix4(su);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const m=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=m,_=p;g<_;g++){const d=c.getX(g);jo.fromBufferAttribute(h,d),ru(jo,d,l,s,t,e,this)}}else{const m=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=m,_=p;g<_;g++)jo.fromBufferAttribute(h,g),ru(jo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ru(n,t,e,i,s,r,o){const a=yc.distanceSqToPoint(n);if(a<e){const l=new q;yc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ms extends $e{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nf extends $e{constructor(t,e,i=hs,s,r,o,a=kn,l=kn,c,u=io,h=1){if(u!==io&&u!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:t,height:e,depth:h};super(m,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Of extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Mi extends Le{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],m=[],p=[];let g=0;const _=[],d=i/2;let f=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new re(h,3)),this.setAttribute("normal",new re(m,3)),this.setAttribute("uv",new re(p,2));function M(){const x=new q,T=new q;let C=0;const A=(e-t)/i;for(let I=0;I<=r;I++){const b=[],S=I/r,U=S*(e-t)+t;for(let z=0;z<=s;z++){const W=z/s,et=W*l+a,V=Math.sin(et),Y=Math.cos(et);T.x=U*V,T.y=-S*i+d,T.z=U*Y,h.push(T.x,T.y,T.z),x.set(V,A,Y).normalize(),m.push(x.x,x.y,x.z),p.push(W,1-S),b.push(g++)}_.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){const S=_[b][I],U=_[b+1][I],z=_[b+1][I+1],W=_[b][I+1];(t>0||b!==0)&&(u.push(S,U,W),C+=3),(e>0||b!==r-1)&&(u.push(U,z,W),C+=3)}c.addGroup(f,C,0),f+=C}function y(x){const T=g,C=new bt,A=new q;let I=0;const b=x===!0?t:e,S=x===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,d*S,0),m.push(0,S,0),p.push(.5,.5),g++;const U=g;for(let z=0;z<=s;z++){const et=z/s*l+a,V=Math.cos(et),Y=Math.sin(et);A.x=b*Y,A.y=d*S,A.z=b*V,h.push(A.x,A.y,A.z),m.push(0,S,0),C.x=V*.5+.5,C.y=Y*.5*S+.5,p.push(C.x,C.y),g++}for(let z=0;z<s;z++){const W=T+z,et=U+z;x===!0?u.push(et,et+1,W):u.push(et+1,et,W),I+=3}c.addGroup(f,I,x===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class La extends Le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new q,x=new q,T=new q;for(let C=0;C<e.length;C+=3)p(e[C+0],y),p(e[C+1],x),p(e[C+2],T),l(y,x,T,M)}function l(M,y,x,T){const C=T+1,A=[];for(let I=0;I<=C;I++){A[I]=[];const b=M.clone().lerp(x,I/C),S=y.clone().lerp(x,I/C),U=C-I;for(let z=0;z<=U;z++)z===0&&I===C?A[I][z]=b:A[I][z]=b.clone().lerp(S,z/U)}for(let I=0;I<C;I++)for(let b=0;b<2*(C-I)-1;b++){const S=Math.floor(b/2);b%2===0?(m(A[I][S+1]),m(A[I+1][S]),m(A[I][S])):(m(A[I][S+1]),m(A[I+1][S+1]),m(A[I+1][S]))}}function c(M){const y=new q;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){const M=new q;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const x=d(M)/2/Math.PI+.5,T=f(M)/Math.PI+.5;o.push(x,1-T)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){const y=o[M+0],x=o[M+2],T=o[M+4],C=Math.max(y,x,T),A=Math.min(y,x,T);C>.9&&A<.1&&(y<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function m(M){r.push(M.x,M.y,M.z)}function p(M,y){const x=M*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const M=new q,y=new q,x=new q,T=new q,C=new bt,A=new bt,I=new bt;for(let b=0,S=0;b<r.length;b+=9,S+=6){M.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),C.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),I.set(o[S+4],o[S+5]),T.copy(M).add(y).add(x).divideScalar(3);const U=d(T);_(C,S+0,M,U),_(A,S+2,y,U),_(I,S+4,x,U)}}function _(M,y,x,T){T<0&&M.x===1&&(o[y]=M.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function d(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new La(t.vertices,t.indices,t.radius,t.details)}}class eh extends La{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new eh(t.radius,t.detail)}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],m=i[s+1]-u,p=(o-u)/m;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new q);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new q,s=[],r=[],o=[],a=new q,l=new me;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new q)}r[0]=new q,o[0]=new q;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),m<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(te(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(te(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class nh extends Qn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,p=c-this.aY;l=m*u-p*h+this.aX,c=m*h+p*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Cm extends nh{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ih(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let m=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;m*=u,p*=u,s(o,a,m,p)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const $o=new q,hl=new ih,ul=new ih,fl=new ih;class Rm extends Qn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new q){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:($o.subVectors(s[0],s[1]).add(s[0]),c=$o);const h=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:($o.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$o),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(m),p),d=Math.pow(m.distanceToSquared(u),p);_<1e-4&&(_=1),g<1e-4&&(g=_),d<1e-4&&(d=_),hl.initNonuniformCatmullRom(c.x,h.x,m.x,u.x,g,_,d),ul.initNonuniformCatmullRom(c.y,h.y,m.y,u.y,g,_,d),fl.initNonuniformCatmullRom(c.z,h.z,m.z,u.z,g,_,d)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(c.x,h.x,m.x,u.x,this.tension),ul.initCatmullRom(c.y,h.y,m.y,u.y,this.tension),fl.initCatmullRom(c.z,h.z,m.z,u.z,this.tension));return i.set(hl.calc(l),ul.calc(l),fl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ou(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Pm(n,t){const e=1-n;return e*e*t}function Lm(n,t){return 2*(1-n)*n*t}function Dm(n,t){return n*n*t}function $r(n,t,e,i){return Pm(n,t)+Lm(n,e)+Dm(n,i)}function Im(n,t){const e=1-n;return e*e*e*t}function Um(n,t){const e=1-n;return 3*e*e*n*t}function Nm(n,t){return 3*(1-n)*n*n*t}function Om(n,t){return n*n*n*t}function Kr(n,t,e,i,s){return Im(n,t)+Um(n,e)+Nm(n,i)+Om(n,s)}class Ff extends Qn{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fm extends Qn{constructor(t=new q,e=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new q){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Kr(t,s.x,r.x,o.x,a.x),Kr(t,s.y,r.y,o.y,a.y),Kr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zf extends Qn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zm extends Qn{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kf extends Qn{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set($r(t,s.x,r.x,o.x),$r(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class km extends Qn{constructor(t=new q,e=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new q){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set($r(t,s.x,r.x,o.x),$r(t,s.y,r.y,o.y),$r(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bf extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(ou(a,l.x,c.x,u.x,h.x),ou(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new bt().fromArray(s))}return this}}var bc=Object.freeze({__proto__:null,ArcCurve:Cm,CatmullRomCurve3:Rm,CubicBezierCurve:Ff,CubicBezierCurve3:Fm,EllipseCurve:nh,LineCurve:zf,LineCurve3:zm,QuadraticBezierCurve:kf,QuadraticBezierCurve3:km,SplineCurve:Bf});class Bm extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new bc[s.type]().fromJSON(s))}return this}}class au extends Bm{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new zf(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new kf(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new Ff(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Bf(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new nh(t,e,i,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Hf extends au{constructor(t){super(t),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new au().fromJSON(s))}return this}}function Hm(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Vf(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=qm(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let m=e;m<s;m+=e){const p=n[m],g=n[m+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return lo(r,o,e,a,l,c,0),o}function Vf(n,t,e,i,s){let r;if(s===i1(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=lu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=lu(o/i|0,n[o],n[o+1],r);return r&&ur(r,r.next)&&(ho(r),r=r.next),r}function ds(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ur(e,e.next)||be(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function lo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Zm(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Gm(n,i,s,r):Vm(n)){t.push(l.i,n.i,c.i),ho(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Wm(ds(n),t),lo(n,t,e,i,s,r,2)):o===2&&Xm(n,t,e,i,s,r):lo(ds(n),t,e,i,s,r,1);break}}}function Vm(n){const t=n.prev,e=n,i=n.next;if(be(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),m=Math.max(s,r,o),p=Math.max(a,l,c);let g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=m&&g.y>=h&&g.y<=p&&Gr(s,a,r,l,o,c,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gm(n,t,e,i){const s=n.prev,r=n,o=n.next;if(be(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,m=o.y,p=Math.min(a,l,c),g=Math.min(u,h,m),_=Math.max(a,l,c),d=Math.max(u,h,m),f=Sc(p,g,t,e,i),M=Sc(_,d,t,e,i);let y=n.prevZ,x=n.nextZ;for(;y&&y.z>=f&&x&&x.z<=M;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&Gr(a,u,l,h,c,m,y.x,y.y)&&be(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=d&&x!==s&&x!==o&&Gr(a,u,l,h,c,m,x.x,x.y)&&be(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=f;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&Gr(a,u,l,h,c,m,y.x,y.y)&&be(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=M;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=d&&x!==s&&x!==o&&Gr(a,u,l,h,c,m,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Wm(n,t){let e=n;do{const i=e.prev,s=e.next.next;!ur(i,s)&&Wf(i,e,e.next,s)&&co(i,s)&&co(s,i)&&(t.push(i.i,e.i,s.i),ho(e),ho(e.next),e=n=s),e=e.next}while(e!==n);return ds(e)}function Xm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t1(o,a)){let l=Xf(o,a);o=ds(o,o.next),l=ds(l,l.next),lo(o,t,e,i,s,r,0),lo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function qm(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Vf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Qm(c))}s.sort(Ym);for(let r=0;r<s.length;r++)e=jm(s[r],e);return e}function Ym(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function jm(n,t){const e=$m(n,t);if(!e)return t;const i=Xf(e,n);return ds(i,i.next),ds(e,e.next)}function $m(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(ur(n,e))return e;do{if(ur(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Gf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){const h=Math.abs(s-e.y)/(i-e.x);co(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Km(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Km(n,t){return be(n.prev,n,t.prev)<0&&be(t.next,n,n.next)<0}function Zm(n,t,e,i){let s=n;do s.z===0&&(s.z=Sc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Jm(s)}function Jm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Sc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Qm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Gf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Gr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Gf(n,t,e,i,s,r,o,a)}function t1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!e1(n,t)&&(co(n,t)&&co(t,n)&&n1(n,t)&&(be(n.prev,n,t.prev)||be(n,t.prev,t))||ur(n,t)&&be(n.prev,n,n.next)>0&&be(t.prev,t,t.next)>0)}function be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ur(n,t){return n.x===t.x&&n.y===t.y}function Wf(n,t,e,i){const s=Zo(be(n,t,e)),r=Zo(be(n,t,i)),o=Zo(be(e,i,n)),a=Zo(be(e,i,t));return!!(s!==r&&o!==a||s===0&&Ko(n,e,t)||r===0&&Ko(n,i,t)||o===0&&Ko(e,n,i)||a===0&&Ko(e,t,i))}function Ko(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Zo(n){return n>0?1:n<0?-1:0}function e1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Wf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function co(n,t){return be(n.prev,n,n.next)<0?be(n,t,n.next)>=0&&be(n,n.prev,t)>=0:be(n,t,n.prev)<0||be(n,n.next,t)<0}function n1(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xf(n,t){const e=wc(n.i,n.x,n.y),i=wc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function lu(n,t,e,i){const s=wc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i1(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class s1{static triangulate(t,e,i=2){return Hm(t,e,i)}}class Ks{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Ks.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];cu(t),hu(i,t);let o=t.length;e.forEach(cu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,hu(i,e[l]);const a=s1.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function cu(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function hu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class sh extends Le{constructor(t=new Hf([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:r1;let y,x=!1,T,C,A,I;f&&(y=f.getSpacedPoints(u),x=!0,m=!1,T=f.computeFrenetFrames(u,!1),C=new q,A=new q,I=new q),m||(d=0,p=0,g=0,_=0);const b=a.extractPoints(c);let S=b.shape;const U=b.holes;if(!Ks.isClockWise(S)){S=S.reverse();for(let P=0,O=U.length;P<O;P++){const B=U[P];Ks.isClockWise(B)&&(U[P]=B.reverse())}}function W(P){const B=10000000000000001e-36;let G=P[0];for(let $=1;$<=P.length;$++){const F=$%P.length,j=P[F],st=j.x-G.x,ht=j.y-G.y,R=st*st+ht*ht,w=Math.max(Math.abs(j.x),Math.abs(j.y),Math.abs(G.x),Math.abs(G.y)),J=B*w*w;if(R<=J){P.splice(F,1),$--;continue}G=j}}W(S),U.forEach(W);const et=U.length,V=S;for(let P=0;P<et;P++){const O=U[P];S=S.concat(O)}function Y(P,O,B){return O||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(O,B)}const it=S.length;function tt(P,O,B){let G,$,F;const j=P.x-O.x,st=P.y-O.y,ht=B.x-P.x,R=B.y-P.y,w=j*j+st*st,J=j*R-st*ht;if(Math.abs(J)>Number.EPSILON){const nt=Math.sqrt(w),ut=Math.sqrt(ht*ht+R*R),X=O.x-st/nt,ot=O.y+j/nt,ft=B.x-R/ut,Mt=B.y+ht/ut,St=((ft-X)*R-(Mt-ot)*ht)/(j*R-st*ht);G=X+j*St-P.x,$=ot+st*St-P.y;const gt=G*G+$*$;if(gt<=2)return new bt(G,$);F=Math.sqrt(gt/2)}else{let nt=!1;j>Number.EPSILON?ht>Number.EPSILON&&(nt=!0):j<-Number.EPSILON?ht<-Number.EPSILON&&(nt=!0):Math.sign(st)===Math.sign(R)&&(nt=!0),nt?(G=-st,$=j,F=Math.sqrt(w)):(G=j,$=st,F=Math.sqrt(w/2))}return new bt(G/F,$/F)}const rt=[];for(let P=0,O=V.length,B=O-1,G=P+1;P<O;P++,B++,G++)B===O&&(B=0),G===O&&(G=0),rt[P]=tt(V[P],V[B],V[G]);const dt=[];let _t,wt=rt.concat();for(let P=0,O=et;P<O;P++){const B=U[P];_t=[];for(let G=0,$=B.length,F=$-1,j=G+1;G<$;G++,F++,j++)F===$&&(F=0),j===$&&(j=0),_t[G]=tt(B[G],B[F],B[j]);dt.push(_t),wt=wt.concat(_t)}let Pt;if(d===0)Pt=Ks.triangulateShape(V,U);else{const P=[],O=[];for(let B=0;B<d;B++){const G=B/d,$=p*Math.cos(G*Math.PI/2),F=g*Math.sin(G*Math.PI/2)+_;for(let j=0,st=V.length;j<st;j++){const ht=Y(V[j],rt[j],F);k(ht.x,ht.y,-$),G===0&&P.push(ht)}for(let j=0,st=et;j<st;j++){const ht=U[j];_t=dt[j];const R=[];for(let w=0,J=ht.length;w<J;w++){const nt=Y(ht[w],_t[w],F);k(nt.x,nt.y,-$),G===0&&R.push(nt)}G===0&&O.push(R)}}Pt=Ks.triangulateShape(P,O)}const xt=Pt.length,K=g+_;for(let P=0;P<it;P++){const O=m?Y(S[P],wt[P],K):S[P];x?(A.copy(T.normals[0]).multiplyScalar(O.x),C.copy(T.binormals[0]).multiplyScalar(O.y),I.copy(y[0]).add(A).add(C),k(I.x,I.y,I.z)):k(O.x,O.y,0)}for(let P=1;P<=u;P++)for(let O=0;O<it;O++){const B=m?Y(S[O],wt[O],K):S[O];x?(A.copy(T.normals[P]).multiplyScalar(B.x),C.copy(T.binormals[P]).multiplyScalar(B.y),I.copy(y[P]).add(A).add(C),k(I.x,I.y,I.z)):k(B.x,B.y,h/u*P)}for(let P=d-1;P>=0;P--){const O=P/d,B=p*Math.cos(O*Math.PI/2),G=g*Math.sin(O*Math.PI/2)+_;for(let $=0,F=V.length;$<F;$++){const j=Y(V[$],rt[$],G);k(j.x,j.y,h+B)}for(let $=0,F=U.length;$<F;$++){const j=U[$];_t=dt[$];for(let st=0,ht=j.length;st<ht;st++){const R=Y(j[st],_t[st],G);x?k(R.x,R.y+y[u-1].y,y[u-1].x+B):k(R.x,R.y,h+B)}}}N(),H();function N(){const P=s.length/3;if(m){let O=0,B=it*O;for(let G=0;G<xt;G++){const $=Pt[G];Z($[2]+B,$[1]+B,$[0]+B)}O=u+d*2,B=it*O;for(let G=0;G<xt;G++){const $=Pt[G];Z($[0]+B,$[1]+B,$[2]+B)}}else{for(let O=0;O<xt;O++){const B=Pt[O];Z(B[2],B[1],B[0])}for(let O=0;O<xt;O++){const B=Pt[O];Z(B[0]+it*u,B[1]+it*u,B[2]+it*u)}}i.addGroup(P,s.length/3-P,0)}function H(){const P=s.length/3;let O=0;ct(V,O),O+=V.length;for(let B=0,G=U.length;B<G;B++){const $=U[B];ct($,O),O+=$.length}i.addGroup(P,s.length/3-P,1)}function ct(P,O){let B=P.length;for(;--B>=0;){const G=B;let $=B-1;$<0&&($=P.length-1);for(let F=0,j=u+d*2;F<j;F++){const st=it*F,ht=it*(F+1),R=O+G+st,w=O+$+st,J=O+$+ht,nt=O+G+ht;L(R,w,J,nt)}}}function k(P,O,B){l.push(P),l.push(O),l.push(B)}function Z(P,O,B){E(P),E(O),E(B);const G=s.length/3,$=M.generateTopUV(i,s,G-3,G-2,G-1);v($[0]),v($[1]),v($[2])}function L(P,O,B,G){E(P),E(O),E(G),E(O),E(B),E(G);const $=s.length/3,F=M.generateSideWallUV(i,s,$-6,$-3,$-2,$-1);v(F[0]),v(F[1]),v(F[3]),v(F[1]),v(F[2]),v(F[3])}function E(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function v(P){r.push(P.x),r.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return o1(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new bc[s.type]().fromJSON(s)),new sh(i,t.options)}}const r1={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],m=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],d=t[r*3+1],f=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-h),new bt(m,1-g),new bt(_,1-f)]:[new bt(a,1-l),new bt(u,1-h),new bt(p,1-g),new bt(d,1-f)]}};function o1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class uo extends La{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new uo(t.radius,t.detail)}}class Xi extends Le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,m=e/l,p=[],g=[],_=[],d=[];for(let f=0;f<u;f++){const M=f*m-o;for(let y=0;y<c;y++){const x=y*h-r;g.push(x,-M,0),_.push(0,0,1),d.push(y/a),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){const y=M+c*f,x=M+c*(f+1),T=M+1+c*(f+1),C=M+1+c*f;p.push(y,x,C),p.push(x,T,C)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class rh extends Le{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const m=(e-t)/s,p=new q,g=new bt;for(let _=0;_<=s;_++){for(let d=0;d<=i;d++){const f=r+d/i*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,u.push(g.x,g.y)}h+=m}for(let _=0;_<s;_++){const d=_*(i+1);for(let f=0;f<i;f++){const M=f+d,y=M,x=M+i+1,T=M+i+2,C=M+1;a.push(y,x,C),a.push(x,T,C)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class oh extends Le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new q,m=new q,p=[],g=[],_=[],d=[];for(let f=0;f<=i;f++){const M=[],y=f/i;let x=0;f===0&&o===0?x=.5/e:f===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const C=T/e;h.x=-t*Math.cos(s+C*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+C*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),m.copy(h).normalize(),_.push(m.x,m.y,m.z),d.push(C+x,1-y),M.push(c++)}u.push(M)}for(let f=0;f<i;f++)for(let M=0;M<e;M++){const y=u[f][M+1],x=u[f][M],T=u[f+1][M],C=u[f+1][M+1];(f!==0||o>0)&&p.push(y,x,C),(f!==i-1||l<Math.PI)&&p.push(x,T,C)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(_,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ah extends Le{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new q,h=new q,m=new q;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){const _=g/s*r,d=p/i*Math.PI*2;h.x=(t+e*Math.cos(d))*Math.cos(_),h.y=(t+e*Math.cos(d))*Math.sin(_),h.z=e*Math.sin(d),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(h,u).normalize(),l.push(m.x,m.y,m.z),c.push(g/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,d=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,M=(s+1)*p+g;o.push(_,d,M),o.push(d,f,M)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ah(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class fr extends Wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qf extends Wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class a1 extends Wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class l1 extends Wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const dl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class c1{constructor(t,e,i){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=c.length;h<m;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const h1=new c1;class Yf{constructor(t){this.manager=t!==void 0?t:h1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Yf.DEFAULT_MATERIAL_NAME="__DEFAULT";const ks=new WeakMap;class u1 extends Yf{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=dl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=ks.get(o);h===void 0&&(h=[],ks.set(o,h)),h.push({onLoad:e,onError:s})}return o}const a=oo("img");function l(){u(),e&&e(this);const h=ks.get(this)||[];for(let m=0;m<h.length;m++){const p=h[m];p.onLoad&&p.onLoad(this)}ks.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),dl.remove(`image:${t}`);const m=ks.get(this)||[];for(let p=0;p<m.length;p++){const g=m[p];g.onError&&g.onError(h)}ks.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),dl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}}class lh extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ch extends lh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const pl=new me,uu=new q,fu=new q;class jf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new th,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(uu),fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fu),e.updateMatrixWorld(),pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const du=new me,Ir=new q,ml=new q;class f1 extends jf{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new bt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ir.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ir),ml.copy(i.position),ml.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ml),i.updateMatrixWorld(),s.makeTranslation(-Ir.x,-Ir.y,-Ir.z),du.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(du,i.coordinateSystem,i.reversedDepth)}}class $f extends lh{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new f1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class hh extends Pf{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class d1 extends jf{constructor(){super(new hh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fo extends lh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new d1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class p1 extends ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const pu=new me;class m1{constructor(t,e,i=0,s=1/0){this.ray=new Pa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Jc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pu),this}intersectObject(t,e=!0,i=[]){return Ec(t,this,i,e),i.sort(mu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ec(t[s],this,i,e);return i.sort(mu),i}}function mu(n,t){return n.distance-t.distance}function Ec(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Ec(r[o],t,e,!0)}}class gu{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class g1 extends vs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function _u(n,t,e,i){const s=_1(i);switch(e){case xf:return n*t;case yf:return n*t/s.components*s.byteLength;case qc:return n*t/s.components*s.byteLength;case bf:return n*t*2/s.components*s.byteLength;case Yc:return n*t*2/s.components*s.byteLength;case Mf:return n*t*3/s.components*s.byteLength;case zn:return n*t*4/s.components*s.byteLength;case jc:return n*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fa:case da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yl:case $l:return Math.max(n,16)*Math.max(t,8)/4;case ql:case jl:return Math.max(n,8)*Math.max(t,8)/2;case Kl:case Zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case dc:case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case gc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vc:case xc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _1(n){switch(n){case Kn:case mf:return{byteLength:1,components:1};case eo:case gf:case Mo:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case hs:case Gc:case gi:return{byteLength:4,components:1};case _f:case vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hc);function Kf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function v1(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let m=0;for(let p=1;p<h.length;p++){const g=h[m],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++m,h[m]=_)}h.length=m+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var x1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M1=`#ifdef USE_ALPHAHASH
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
#endif`,y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E1=`#ifdef USE_AOMAP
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
#endif`,T1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A1=`#ifdef USE_BATCHING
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
#endif`,C1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D1=`#ifdef USE_IRIDESCENCE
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
#endif`,I1=`#ifdef USE_BUMPMAP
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
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V1=`#define PI 3.141592653589793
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
} // validated`,G1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W1=`vec3 transformedNormal = objectNormal;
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
#endif`,X1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$1="gl_FragColor = linearToOutputTexel( gl_FragColor );",K1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q1=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,og=`#ifdef USE_GRADIENTMAP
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
}`,ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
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
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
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
#endif`,_g=`struct PhysicalMaterial {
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
}`,vg=`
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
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
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hg=`#ifdef USE_NORMALMAP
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
#endif`,Vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i_=`float getShadowMask() {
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
}`,s_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r_=`#ifdef USE_SKINNING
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
#endif`,o_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a_=`#ifdef USE_SKINNING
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
#endif`,l_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const v_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`#include <common>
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
}`,E_=`#if DEPTH_PACKING == 3200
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
}`,T_=`#define DISTANCE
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
}`,A_=`#define DISTANCE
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P_=`uniform float scale;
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,U_=`#define LAMBERT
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
}`,N_=`#define LAMBERT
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
}`,O_=`#define MATCAP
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
}`,F_=`#define MATCAP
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
}`,z_=`#define NORMAL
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
}`,k_=`#define NORMAL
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
}`,B_=`#define PHONG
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
}`,H_=`#define PHONG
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
}`,V_=`#define STANDARD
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
}`,G_=`#define STANDARD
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
}`,W_=`#define TOON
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
}`,X_=`#define TOON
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
}`,q_=`uniform float size;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,$_=`uniform vec3 color;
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
}`,K_=`uniform float rotation;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:x1,alphahash_pars_fragment:M1,alphamap_fragment:y1,alphamap_pars_fragment:b1,alphatest_fragment:S1,alphatest_pars_fragment:w1,aomap_fragment:E1,aomap_pars_fragment:T1,batching_pars_vertex:A1,batching_vertex:C1,begin_vertex:R1,beginnormal_vertex:P1,bsdfs:L1,iridescence_fragment:D1,bumpmap_pars_fragment:I1,clipping_planes_fragment:U1,clipping_planes_pars_fragment:N1,clipping_planes_pars_vertex:O1,clipping_planes_vertex:F1,color_fragment:z1,color_pars_fragment:k1,color_pars_vertex:B1,color_vertex:H1,common:V1,cube_uv_reflection_fragment:G1,defaultnormal_vertex:W1,displacementmap_pars_vertex:X1,displacementmap_vertex:q1,emissivemap_fragment:Y1,emissivemap_pars_fragment:j1,colorspace_fragment:$1,colorspace_pars_fragment:K1,envmap_fragment:Z1,envmap_common_pars_fragment:J1,envmap_pars_fragment:Q1,envmap_pars_vertex:tg,envmap_physical_pars_fragment:ug,envmap_vertex:eg,fog_vertex:ng,fog_pars_vertex:ig,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:og,lightmap_pars_fragment:ag,lights_lambert_fragment:lg,lights_lambert_pars_fragment:cg,lights_pars_begin:hg,lights_toon_fragment:fg,lights_toon_pars_fragment:dg,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:_g,lights_fragment_begin:vg,lights_fragment_maps:xg,lights_fragment_end:Mg,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:Sg,logdepthbuf_vertex:wg,map_fragment:Eg,map_pars_fragment:Tg,map_particle_fragment:Ag,map_particle_pars_fragment:Cg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Pg,morphinstance_vertex:Lg,morphcolor_vertex:Dg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Ug,morphtarget_vertex:Ng,normal_fragment_begin:Og,normal_fragment_maps:Fg,normal_pars_fragment:zg,normal_pars_vertex:kg,normal_vertex:Bg,normalmap_pars_fragment:Hg,clearcoat_normal_fragment_begin:Vg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Wg,iridescence_pars_fragment:Xg,opaque_fragment:qg,packing:Yg,premultiplied_alpha_fragment:jg,project_vertex:$g,dithering_fragment:Kg,dithering_pars_fragment:Zg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:Qg,shadowmap_pars_fragment:t_,shadowmap_pars_vertex:e_,shadowmap_vertex:n_,shadowmask_pars_fragment:i_,skinbase_vertex:s_,skinning_pars_vertex:r_,skinning_vertex:o_,skinnormal_vertex:a_,specularmap_fragment:l_,specularmap_pars_fragment:c_,tonemapping_fragment:h_,tonemapping_pars_fragment:u_,transmission_fragment:f_,transmission_pars_fragment:d_,uv_pars_fragment:p_,uv_pars_vertex:m_,uv_vertex:g_,worldpos_vertex:__,background_vert:v_,background_frag:x_,backgroundCube_vert:M_,backgroundCube_frag:y_,cube_vert:b_,cube_frag:S_,depth_vert:w_,depth_frag:E_,distanceRGBA_vert:T_,distanceRGBA_frag:A_,equirect_vert:C_,equirect_frag:R_,linedashed_vert:P_,linedashed_frag:L_,meshbasic_vert:D_,meshbasic_frag:I_,meshlambert_vert:U_,meshlambert_frag:N_,meshmatcap_vert:O_,meshmatcap_frag:F_,meshnormal_vert:z_,meshnormal_frag:k_,meshphong_vert:B_,meshphong_frag:H_,meshphysical_vert:V_,meshphysical_frag:G_,meshtoon_vert:W_,meshtoon_frag:X_,points_vert:q_,points_frag:Y_,shadow_vert:j_,shadow_frag:$_,sprite_vert:K_,sprite_frag:Z_},Dt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Xn={basic:{uniforms:tn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:tn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:tn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:tn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:tn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:tn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:tn([Dt.points,Dt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:tn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:tn([Dt.common,Dt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:tn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:tn([Dt.sprite,Dt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:tn([Dt.common,Dt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:tn([Dt.lights,Dt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Xn.physical={uniforms:tn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Jo={r:0,b:0,g:0},ts=new Bn,J_=new me;function Q_(n,t,e,i,s,r,o){const a=new Jt(0);let l=r===!0?0:1,c,u,h=null,m=0,p=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const T=g(y);T===null?f(a,l):T&&T.isColor&&(f(T,1),x=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(y,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Ca)?(u===void 0&&(u=new Te(new xs(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:hr(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ts.copy(x.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(ts)),u.material.toneMapped=se.getTransfer(T.colorSpace)!==he,(h!==T||m!==T.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,m=T.version,p=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Te(new Xi(2,2),new xi({name:"BackgroundMaterial",uniforms:hr(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=se.getTransfer(T.colorSpace)!==he,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||m!==T.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,m=T.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,x){y.getRGB(Jo,Rf(n)),i.buffers.color.setClear(Jo.r,Jo.g,Jo.b,x,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:_,addToRenderList:d,dispose:M}}function t2(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null);let r=s,o=!1;function a(S,U,z,W,et){let V=!1;const Y=h(W,z,U);r!==Y&&(r=Y,c(r.object)),V=p(S,W,z,et),V&&g(S,W,z,et),et!==null&&t.update(et,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,x(S,U,z,W),et!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,U,z){const W=z.wireframe===!0;let et=i[S.id];et===void 0&&(et={},i[S.id]=et);let V=et[U.id];V===void 0&&(V={},et[U.id]=V);let Y=V[W];return Y===void 0&&(Y=m(l()),V[W]=Y),Y}function m(S){const U=[],z=[],W=[];for(let et=0;et<e;et++)U[et]=0,z[et]=0,W[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:W,object:S,attributes:{},index:null}}function p(S,U,z,W){const et=r.attributes,V=U.attributes;let Y=0;const it=z.getAttributes();for(const tt in it)if(it[tt].location>=0){const dt=et[tt];let _t=V[tt];if(_t===void 0&&(tt==="instanceMatrix"&&S.instanceMatrix&&(_t=S.instanceMatrix),tt==="instanceColor"&&S.instanceColor&&(_t=S.instanceColor)),dt===void 0||dt.attribute!==_t||_t&&dt.data!==_t.data)return!0;Y++}return r.attributesNum!==Y||r.index!==W}function g(S,U,z,W){const et={},V=U.attributes;let Y=0;const it=z.getAttributes();for(const tt in it)if(it[tt].location>=0){let dt=V[tt];dt===void 0&&(tt==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),tt==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor));const _t={};_t.attribute=dt,dt&&dt.data&&(_t.data=dt.data),et[tt]=_t,Y++}r.attributes=et,r.attributesNum=Y,r.index=W}function _(){const S=r.newAttributes;for(let U=0,z=S.length;U<z;U++)S[U]=0}function d(S){f(S,0)}function f(S,U){const z=r.newAttributes,W=r.enabledAttributes,et=r.attributeDivisors;z[S]=1,W[S]===0&&(n.enableVertexAttribArray(S),W[S]=1),et[S]!==U&&(n.vertexAttribDivisor(S,U),et[S]=U)}function M(){const S=r.newAttributes,U=r.enabledAttributes;for(let z=0,W=U.length;z<W;z++)U[z]!==S[z]&&(n.disableVertexAttribArray(z),U[z]=0)}function y(S,U,z,W,et,V,Y){Y===!0?n.vertexAttribIPointer(S,U,z,et,V):n.vertexAttribPointer(S,U,z,W,et,V)}function x(S,U,z,W){_();const et=W.attributes,V=z.getAttributes(),Y=U.defaultAttributeValues;for(const it in V){const tt=V[it];if(tt.location>=0){let rt=et[it];if(rt===void 0&&(it==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),it==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){const dt=rt.normalized,_t=rt.itemSize,wt=t.get(rt);if(wt===void 0)continue;const Pt=wt.buffer,xt=wt.type,K=wt.bytesPerElement,N=xt===n.INT||xt===n.UNSIGNED_INT||rt.gpuType===Gc;if(rt.isInterleavedBufferAttribute){const H=rt.data,ct=H.stride,k=rt.offset;if(H.isInstancedInterleavedBuffer){for(let Z=0;Z<tt.locationSize;Z++)f(tt.location+Z,H.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Z=0;Z<tt.locationSize;Z++)d(tt.location+Z);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let Z=0;Z<tt.locationSize;Z++)y(tt.location+Z,_t/tt.locationSize,xt,dt,ct*K,(k+_t/tt.locationSize*Z)*K,N)}else{if(rt.isInstancedBufferAttribute){for(let H=0;H<tt.locationSize;H++)f(tt.location+H,rt.meshPerAttribute);S.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let H=0;H<tt.locationSize;H++)d(tt.location+H);n.bindBuffer(n.ARRAY_BUFFER,Pt);for(let H=0;H<tt.locationSize;H++)y(tt.location+H,_t/tt.locationSize,xt,dt,_t*K,_t/tt.locationSize*H*K,N)}}else if(Y!==void 0){const dt=Y[it];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(tt.location,dt);break;case 3:n.vertexAttrib3fv(tt.location,dt);break;case 4:n.vertexAttrib4fv(tt.location,dt);break;default:n.vertexAttrib1fv(tt.location,dt)}}}}M()}function T(){I();for(const S in i){const U=i[S];for(const z in U){const W=U[z];for(const et in W)u(W[et].object),delete W[et];delete U[z]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;const U=i[S.id];for(const z in U){const W=U[z];for(const et in W)u(W[et].object),delete W[et];delete U[z]}delete i[S.id]}function A(S){for(const U in i){const z=i[U];if(z[S.id]===void 0)continue;const W=z[S.id];for(const et in W)u(W[et].object),delete W[et];delete z[S.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:d,disableUnusedAttributes:M}}function e2(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];e.update(p,i,1)}function l(c,u,h,m){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],m[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,m,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*m[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function n2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==zn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===Mo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==gi&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:C}}function i2(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new fi,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){const p=h.length!==0||m||i!==0||s;return s=m,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){e=u(h,m,0)},this.setState=function(h,m,p){const g=h.clippingPlanes,_=h.clipIntersection,d=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!d)r?u(null):c();else{const M=r?0:i,y=M*4;let x=f.clippingState||null;l.value=x,x=u(g,m,y,p);for(let T=0;T!==y;++T)x[T]=e[T];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,m,p,g){const _=h!==null?h.length:0;let d=null;if(_!==0){if(d=l.value,g!==!0||d===null){const f=p+_*4,M=m.matrixWorldInverse;a.getNormalMatrix(M),(d===null||d.length<f)&&(d=new Float32Array(f));for(let y=0,x=p;y!==_;++y,x+=4)o.copy(h[y]).applyMatrix4(M,a),o.normal.toArray(d,x),d[x+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function s2(n){let t=new WeakMap;function e(o,a){return a===Gl?o.mapping=or:a===Wl&&(o.mapping=ar),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Gl||a===Wl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Mm(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Zs=4,vu=[.125,.215,.35,.446,.526,.582],rs=20,gl=new hh,xu=new Jt;let _l=null,vl=0,xl=0,Ml=!1;const is=(1+Math.sqrt(5))/2,Bs=1/is,Mu=[new q(-is,Bs,0),new q(is,Bs,0),new q(-Bs,0,is),new q(Bs,0,is),new q(0,is,-Bs),new q(0,is,Bs),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],r2=new q;class yu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:a=r2}=r;_l=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_l,vl,xl),this._renderer.xr.enabled=Ml,t.scissorTest=!1,Qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_l=this._renderer.getRenderTarget(),vl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:Mo,format:zn,colorSpace:cr,depthBuffer:!1},s=bu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=o2(r)),this._blurMaterial=a2(r,t,e)}return s}_compileMaterial(t){const e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,gl)}_sceneToCubeUV(t,e,i,s,r){const l=new ln(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,p=h.toneMapping;h.getClearColor(xu),h.toneMapping=Oi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new gn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),d=new Te(new xs,_);let f=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,f=!0):(_.color.copy(xu),f=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));const T=this._cubeSize;Qo(s,x*T,y>2?T:0,T,T),h.setRenderTarget(s),f&&h.render(d,l),h.render(t,l)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=p,h.autoClear=m,t.background=M}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===or||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Su());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Qo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,gl)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mu[(s-r-1)%Mu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Te(this._lodPlanes[s],c),m=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*rs-1),_=r/g,d=isFinite(r)?1+Math.floor(u*_):rs;d>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${rs}`);const f=[];let M=0;for(let A=0;A<rs;++A){const I=A/_,b=Math.exp(-I*I/2);f.push(b),A===0?M+=b:A<d&&(M+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/M;m.envMap.value=t.texture,m.samples.value=d,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);const{_lodMax:y}=this;m.dTheta.value=g,m.mipInt.value=y-i;const x=this._sizeLods[s],T=3*x*(s>y-Zs?s-y+Zs:0),C=4*(this._cubeSize-x);Qo(e,T,C,3*x,2*x),l.setRenderTarget(e),l.render(h,gl)}}function o2(n){const t=[],e=[],i=[];let s=n;const r=n-Zs+1+vu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Zs?l=vu[o-n+Zs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,m=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,d=2,f=1,M=new Float32Array(_*g*p),y=new Float32Array(d*g*p),x=new Float32Array(f*g*p);for(let C=0;C<p;C++){const A=C%3*2/3-1,I=C>2?0:-1,b=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];M.set(b,_*g*C),y.set(m,d*g*C);const S=[C,C,C,C,C,C];x.set(S,f*g*C)}const T=new Le;T.setAttribute("position",new An(M,_)),T.setAttribute("uv",new An(y,d)),T.setAttribute("faceIndex",new An(x,f)),t.push(T),s>Zs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function bu(n,t,e){const i=new fs(n,t,e);return i.texture.mapping=Ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function a2(n,t,e){const i=new Float32Array(rs),s=new q(0,1,0);return new xi({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Su(){return new xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function wu(){return new xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function l2(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Gl||l===Wl,u=l===or||l===ar;if(c||u){let h=t.get(a);const m=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new yu(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new yu(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function c2(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ao("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function h2(n,t,e,i){const s={},r=new WeakMap;function o(h){const m=h.target;m.index!==null&&t.remove(m.index);for(const g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id];const p=r.get(m);p&&(t.remove(p),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(h,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function l(h){const m=h.attributes;for(const p in m)t.update(m[p],n.ARRAY_BUFFER)}function c(h){const m=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const M=p.array;_=p.version;for(let y=0,x=M.length;y<x;y+=3){const T=M[y+0],C=M[y+1],A=M[y+2];m.push(T,C,C,A,A,T)}}else if(g!==void 0){const M=g.array;_=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const T=y+0,C=y+1,A=y+2;m.push(T,C,C,A,A,T)}}else return;const d=new(wf(m)?Cf:Af)(m,1);d.version=_;const f=r.get(h);f&&t.remove(f),r.set(h,d)}function u(h){const m=r.get(h);if(m){const p=h.index;p!==null&&m.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function u2(n,t,e){let i;function s(m){i=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,p){n.drawElements(i,p,r,m*o),e.update(p,i,1)}function c(m,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,m*o,g),e.update(p,i,g))}function u(m,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,m,0,g);let d=0;for(let f=0;f<g;f++)d+=p[f];e.update(d,i,1)}function h(m,p,g,_){if(g===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<m.length;f++)c(m[f]/o,p[f],_[f]);else{d.multiDrawElementsInstancedWEBGL(i,p,0,r,m,0,_,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*_[M];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function f2(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function d2(n,t,e){const i=new WeakMap,s=new fe;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let m=i.get(a);if(m===void 0||m.count!==h){let S=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",S)};var p=S;m!==void 0&&m.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),d===!0&&(x=3);let T=a.attributes.position.count*x,C=1;T>t.maxTextureSize&&(C=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*C*4*h),I=new Ef(A,T,C,h);I.type=gi,I.needsUpdate=!0;const b=x*4;for(let U=0;U<h;U++){const z=f[U],W=M[U],et=y[U],V=T*C*4*U;for(let Y=0;Y<z.count;Y++){const it=Y*b;g===!0&&(s.fromBufferAttribute(z,Y),A[V+it+0]=s.x,A[V+it+1]=s.y,A[V+it+2]=s.z,A[V+it+3]=0),_===!0&&(s.fromBufferAttribute(W,Y),A[V+it+4]=s.x,A[V+it+5]=s.y,A[V+it+6]=s.z,A[V+it+7]=0),d===!0&&(s.fromBufferAttribute(et,Y),A[V+it+8]=s.x,A[V+it+9]=s.y,A[V+it+10]=s.z,A[V+it+11]=et.itemSize===4?s.w:1)}}m={count:h,texture:I,size:new bt(T,C)},i.set(a,m),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let d=0;d<c.length;d++)g+=c[d];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function p2(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Zf=new $e,Eu=new Nf(1,1),Jf=new Ef,Qf=new im,td=new Lf,Tu=[],Au=[],Cu=new Float32Array(16),Ru=new Float32Array(9),Pu=new Float32Array(4);function vr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Fe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Da(n,t){let e=Au[t];e===void 0&&(e=new Int32Array(t),Au[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function m2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function g2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function _2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function v2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function x2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,i))return;Pu.set(i),n.uniformMatrix2fv(this.addr,!1,Pu),ze(e,i)}}function M2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,i))return;Ru.set(i),n.uniformMatrix3fv(this.addr,!1,Ru),ze(e,i)}}function y2(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Fe(e,i))return;Cu.set(i),n.uniformMatrix4fv(this.addr,!1,Cu),ze(e,i)}}function b2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function S2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function w2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function E2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function T2(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function A2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function C2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function R2(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function P2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Eu.compareFunction=Sf,r=Eu):r=Zf,e.setTexture2D(t||r,s)}function L2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qf,s)}function D2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||td,s)}function I2(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jf,s)}function U2(n){switch(n){case 5126:return m2;case 35664:return g2;case 35665:return _2;case 35666:return v2;case 35674:return x2;case 35675:return M2;case 35676:return y2;case 5124:case 35670:return b2;case 35667:case 35671:return S2;case 35668:case 35672:return w2;case 35669:case 35673:return E2;case 5125:return T2;case 36294:return A2;case 36295:return C2;case 36296:return R2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return D2;case 36289:case 36303:case 36311:case 36292:return I2}}function N2(n,t){n.uniform1fv(this.addr,t)}function O2(n,t){const e=vr(t,this.size,2);n.uniform2fv(this.addr,e)}function F2(n,t){const e=vr(t,this.size,3);n.uniform3fv(this.addr,e)}function z2(n,t){const e=vr(t,this.size,4);n.uniform4fv(this.addr,e)}function k2(n,t){const e=vr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function B2(n,t){const e=vr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function H2(n,t){const e=vr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function V2(n,t){n.uniform1iv(this.addr,t)}function G2(n,t){n.uniform2iv(this.addr,t)}function W2(n,t){n.uniform3iv(this.addr,t)}function X2(n,t){n.uniform4iv(this.addr,t)}function q2(n,t){n.uniform1uiv(this.addr,t)}function Y2(n,t){n.uniform2uiv(this.addr,t)}function j2(n,t){n.uniform3uiv(this.addr,t)}function $2(n,t){n.uniform4uiv(this.addr,t)}function K2(n,t,e){const i=this.cache,s=t.length,r=Da(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Zf,r[o])}function Z2(n,t,e){const i=this.cache,s=t.length,r=Da(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qf,r[o])}function J2(n,t,e){const i=this.cache,s=t.length,r=Da(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||td,r[o])}function Q2(n,t,e){const i=this.cache,s=t.length,r=Da(e,s);Fe(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jf,r[o])}function tv(n){switch(n){case 5126:return N2;case 35664:return O2;case 35665:return F2;case 35666:return z2;case 35674:return k2;case 35675:return B2;case 35676:return H2;case 5124:case 35670:return V2;case 35667:case 35671:return G2;case 35668:case 35672:return W2;case 35669:case 35673:return X2;case 5125:return q2;case 36294:return Y2;case 36295:return j2;case 36296:return $2;case 35678:case 36198:case 36298:case 36306:case 35682:return K2;case 35679:case 36299:case 36307:return Z2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return Q2}}class ev{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=U2(e.type)}}class nv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tv(e.type)}}class iv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const yl=/(\w+)(\])?(\[|\.)?/g;function Lu(n,t){n.seq.push(t),n.map[t.id]=t}function sv(n,t,e){const i=n.name,s=i.length;for(yl.lastIndex=0;;){const r=yl.exec(i),o=yl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lu(e,c===void 0?new ev(a,n,t):new nv(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new iv(a),Lu(e,h)),e=h}}}class pa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);sv(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Du(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const rv=37297;let ov=0;function av(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Iu=new Zt;function lv(n){se._getMatrix(Iu,se.workingColorSpace,n);const t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case va:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Uu(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+av(n.getShaderSource(t),a)}else return r}function cv(n,t){const e=lv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function hv(n,t){let e;switch(t){case g0:e="Linear";break;case _0:e="Reinhard";break;case v0:e="Cineon";break;case x0:e="ACESFilmic";break;case y0:e="AgX";break;case b0:e="Neutral";break;case M0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ta=new q;function uv(){se.getLuminanceCoefficients(ta);const n=ta.x.toFixed(4),t=ta.y.toFixed(4),e=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function dv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function pv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Wr(n){return n!==""}function Nu(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ou(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(n){return n.replace(mv,_v)}const gv=new Map;function _v(n,t){let e=Qt[t];if(e===void 0){const i=gv.get(t);if(i!==void 0)e=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Tc(e)}const vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(n){return n.replace(vv,xv)}function xv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zu(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Mv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===df?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Aa?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function yv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case Ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function bv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ar&&(t="ENVMAP_MODE_REFRACTION"),t}function Sv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vc:t="ENVMAP_BLENDING_MULTIPLY";break;case p0:t="ENVMAP_BLENDING_MIX";break;case m0:t="ENVMAP_BLENDING_ADD";break}return t}function wv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ev(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Mv(e),c=yv(e),u=bv(e),h=Sv(e),m=wv(e),p=fv(e),g=dv(r),_=s.createProgram();let d,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wr).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wr).join(`
`),f.length>0&&(f+=`
`)):(d=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),f=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Oi?hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),uv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wr).join(`
`)),o=Tc(o),o=Nu(o,e),o=Ou(o,e),a=Tc(a),a=Nu(a,e),a=Ou(a,e),o=Fu(o),a=Fu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const y=M+d+o,x=M+f+a,T=Du(s,s.VERTEX_SHADER,y),C=Du(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(U){if(n.debug.checkShaderErrors){const z=s.getProgramInfoLog(_)||"",W=s.getShaderInfoLog(T)||"",et=s.getShaderInfoLog(C)||"",V=z.trim(),Y=W.trim(),it=et.trim();let tt=!0,rt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(tt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,C);else{const dt=Uu(s,T,"vertex"),_t=Uu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+V+`
`+dt+`
`+_t)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(Y===""||it==="")&&(rt=!1);rt&&(U.diagnostics={runnable:tt,programLog:V,vertexShader:{log:Y,prefix:d},fragmentShader:{log:it,prefix:f}})}s.deleteShader(T),s.deleteShader(C),I=new pa(s,_),b=pv(s,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,rv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ov++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=C,this}let Tv=0;class Av{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Cv(t),e.set(t,i)),i}}class Cv{constructor(t){this.id=Tv++,this.code=t,this.usedTimes=0}}function Rv(n,t,e,i,s,r,o){const a=new Jc,l=new Av,c=new Set,u=[],h=s.logarithmicDepthBuffer,m=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function d(b,S,U,z,W){const et=z.fog,V=W.geometry,Y=b.isMeshStandardMaterial?z.environment:null,it=(b.isMeshStandardMaterial?e:t).get(b.envMap||Y),tt=it&&it.mapping===Ca?it.image.height:null,rt=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const dt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_t=dt!==void 0?dt.length:0;let wt=0;V.morphAttributes.position!==void 0&&(wt=1),V.morphAttributes.normal!==void 0&&(wt=2),V.morphAttributes.color!==void 0&&(wt=3);let Pt,xt,K,N;if(rt){const oe=Xn[rt];Pt=oe.vertexShader,xt=oe.fragmentShader}else Pt=b.vertexShader,xt=b.fragmentShader,l.update(b),K=l.getVertexShaderID(b),N=l.getFragmentShaderID(b);const H=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),k=W.isInstancedMesh===!0,Z=W.isBatchedMesh===!0,L=!!b.map,E=!!b.matcap,v=!!it,P=!!b.aoMap,O=!!b.lightMap,B=!!b.bumpMap,G=!!b.normalMap,$=!!b.displacementMap,F=!!b.emissiveMap,j=!!b.metalnessMap,st=!!b.roughnessMap,ht=b.anisotropy>0,R=b.clearcoat>0,w=b.dispersion>0,J=b.iridescence>0,nt=b.sheen>0,ut=b.transmission>0,X=ht&&!!b.anisotropyMap,ot=R&&!!b.clearcoatMap,ft=R&&!!b.clearcoatNormalMap,Mt=R&&!!b.clearcoatRoughnessMap,St=J&&!!b.iridescenceMap,gt=J&&!!b.iridescenceThicknessMap,Ct=nt&&!!b.sheenColorMap,Wt=nt&&!!b.sheenRoughnessMap,Bt=!!b.specularMap,Lt=!!b.specularColorMap,qt=!!b.specularIntensityMap,Q=ut&&!!b.transmissionMap,Et=ut&&!!b.thicknessMap,At=!!b.gradientMap,Nt=!!b.alphaMap,yt=b.alphaTest>0,vt=!!b.alphaHash,kt=!!b.extensions;let $t=Oi;b.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&($t=n.toneMapping);const pe={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:Pt,fragmentShader:xt,defines:b.defines,customVertexShaderID:K,customFragmentShaderID:N,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Z,batchingColor:Z&&W._colorsTexture!==null,instancing:k,instancingColor:k&&W.instanceColor!==null,instancingMorph:k&&W.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:cr,alphaToCoverage:!!b.alphaToCoverage,map:L,matcap:E,envMap:v,envMapMode:v&&it.mapping,envMapCubeUVHeight:tt,aoMap:P,lightMap:O,bumpMap:B,normalMap:G,displacementMap:m&&$,emissiveMap:F,normalMapObjectSpace:G&&b.normalMapType===T0,normalMapTangentSpace:G&&b.normalMapType===$c,metalnessMap:j,roughnessMap:st,anisotropy:ht,anisotropyMap:X,clearcoat:R,clearcoatMap:ot,clearcoatNormalMap:ft,clearcoatRoughnessMap:Mt,dispersion:w,iridescence:J,iridescenceMap:St,iridescenceThicknessMap:gt,sheen:nt,sheenColorMap:Ct,sheenRoughnessMap:Wt,specularMap:Bt,specularColorMap:Lt,specularIntensityMap:qt,transmission:ut,transmissionMap:Q,thicknessMap:Et,gradientMap:At,opaque:b.transparent===!1&&b.blending===tr&&b.alphaToCoverage===!1,alphaMap:Nt,alphaTest:yt,alphaHash:vt,combine:b.combine,mapUv:L&&_(b.map.channel),aoMapUv:P&&_(b.aoMap.channel),lightMapUv:O&&_(b.lightMap.channel),bumpMapUv:B&&_(b.bumpMap.channel),normalMapUv:G&&_(b.normalMap.channel),displacementMapUv:$&&_(b.displacementMap.channel),emissiveMapUv:F&&_(b.emissiveMap.channel),metalnessMapUv:j&&_(b.metalnessMap.channel),roughnessMapUv:st&&_(b.roughnessMap.channel),anisotropyMapUv:X&&_(b.anisotropyMap.channel),clearcoatMapUv:ot&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ft&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&_(b.sheenRoughnessMap.channel),specularMapUv:Bt&&_(b.specularMap.channel),specularColorMapUv:Lt&&_(b.specularColorMap.channel),specularIntensityMapUv:qt&&_(b.specularIntensityMap.channel),transmissionMapUv:Q&&_(b.transmissionMap.channel),thicknessMapUv:Et&&_(b.thicknessMap.channel),alphaMapUv:Nt&&_(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(G||ht),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!V.attributes.uv&&(L||Nt),fog:!!et,useFog:b.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ct,skinning:W.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:wt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:$t,decodeVideoTexture:L&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:F&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mn,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:kt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&b.extensions.multiDraw===!0||Z)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function f(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const U in b.defines)S.push(U),S.push(b.defines[U]);return b.isRawShaderMaterial===!1&&(M(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function M(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const S=g[b.type];let U;if(S){const z=Xn[S];U=gm.clone(z.uniforms)}else U=b.uniforms;return U}function T(b,S){let U;for(let z=0,W=u.length;z<W;z++){const et=u[z];if(et.cacheKey===S){U=et,++U.usedTimes;break}}return U===void 0&&(U=new Ev(n,S,b,r),u.push(U)),U}function C(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function A(b){l.remove(b)}function I(){l.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:x,acquireProgram:T,releaseProgram:C,releaseShaderCache:A,programs:u,dispose:I}}function Pv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Lv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ku(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bu(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,m,p,g,_,d){let f=n[t];return f===void 0?(f={id:h.id,object:h,geometry:m,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:d},n[t]=f):(f.id=h.id,f.object=h,f.geometry=m,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=d),t++,f}function a(h,m,p,g,_,d){const f=o(h,m,p,g,_,d);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(h,m,p,g,_,d){const f=o(h,m,p,g,_,d);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(h,m){e.length>1&&e.sort(h||Lv),i.length>1&&i.sort(m||ku),s.length>1&&s.sort(m||ku)}function u(){for(let h=t,m=n.length;h<m;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Dv(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Bu,n.set(i,[o])):s>=r.length?(o=new Bu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Iv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new Jt};break;case"SpotLight":e={position:new q,direction:new q,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function Uv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Nv=0;function Ov(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Fv(n){const t=new Iv,e=Uv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const s=new q,r=new me,o=new me;function a(c){let u=0,h=0,m=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,_=0,d=0,f=0,M=0,y=0,x=0,T=0,C=0,A=0;c.sort(Ov);for(let b=0,S=c.length;b<S;b++){const U=c[b],z=U.color,W=U.intensity,et=U.distance,V=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=z.r*W,h+=z.g*W,m+=z.b*W;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(U.sh.coefficients[Y],W);A++}else if(U.isDirectionalLight){const Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const it=U.shadow,tt=e.get(U);tt.shadowIntensity=it.intensity,tt.shadowBias=it.bias,tt.shadowNormalBias=it.normalBias,tt.shadowRadius=it.radius,tt.shadowMapSize=it.mapSize,i.directionalShadow[p]=tt,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=U.shadow.matrix,M++}i.directional[p]=Y,p++}else if(U.isSpotLight){const Y=t.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(z).multiplyScalar(W),Y.distance=et,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,i.spot[_]=Y;const it=U.shadow;if(U.map&&(i.spotLightMap[T]=U.map,T++,it.updateMatrices(U),U.castShadow&&C++),i.spotLightMatrix[_]=it.matrix,U.castShadow){const tt=e.get(U);tt.shadowIntensity=it.intensity,tt.shadowBias=it.bias,tt.shadowNormalBias=it.normalBias,tt.shadowRadius=it.radius,tt.shadowMapSize=it.mapSize,i.spotShadow[_]=tt,i.spotShadowMap[_]=V,x++}_++}else if(U.isRectAreaLight){const Y=t.get(U);Y.color.copy(z).multiplyScalar(W),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),i.rectArea[d]=Y,d++}else if(U.isPointLight){const Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){const it=U.shadow,tt=e.get(U);tt.shadowIntensity=it.intensity,tt.shadowBias=it.bias,tt.shadowNormalBias=it.normalBias,tt.shadowRadius=it.radius,tt.shadowMapSize=it.mapSize,tt.shadowCameraNear=it.camera.near,tt.shadowCameraFar=it.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=U.shadow.matrix,y++}i.point[g]=Y,g++}else if(U.isHemisphereLight){const Y=t.get(U);Y.skyColor.copy(U.color).multiplyScalar(W),Y.groundColor.copy(U.groundColor).multiplyScalar(W),i.hemi[f]=Y,f++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=m;const I=i.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==d||I.hemiLength!==f||I.numDirectionalShadows!==M||I.numPointShadows!==y||I.numSpotShadows!==x||I.numSpotMaps!==T||I.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=d,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+T-C,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=d,I.hemiLength=f,I.numDirectionalShadows=M,I.numPointShadows=y,I.numSpotShadows=x,I.numSpotMaps=T,I.numLightProbes=A,i.version=Nv++)}function l(c,u){let h=0,m=0,p=0,g=0,_=0;const d=u.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const y=c[f];if(y.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),h++}else if(y.isSpotLight){const x=i.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),p++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(d),o.identity(),r.copy(y.matrixWorld),r.premultiply(d),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=i.point[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(d),m++}else if(y.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(d),_++}}}return{setup:a,setupView:l,state:i}}function Hu(n){const t=new Fv(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function zv(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Hu(n),t.set(s,[a])):r>=o.length?(a=new Hu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bv=`uniform sampler2D shadow_pass;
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
}`;function Hv(n,t,e){let i=new th;const s=new bt,r=new bt,o=new fe,a=new a1({depthPacking:E0}),l=new l1,c={},u=e.maxTextureSize,h={[ki]:cn,[cn]:ki,[mn]:mn},m=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:kv,fragmentShader:Bv}),p=m.clone();p.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Te(g,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=df;let f=this.type;this.render=function(C,A,I){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||C.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Ni),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const W=f!==hi&&this.type===hi,et=f===hi&&this.type!==hi;for(let V=0,Y=C.length;V<Y;V++){const it=C[V],tt=it.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);const rt=tt.getFrameExtents();if(s.multiply(rt),r.copy(tt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,tt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,tt.mapSize.y=r.y)),tt.map===null||W===!0||et===!0){const _t=this.type!==hi?{minFilter:kn,magFilter:kn}:{};tt.map!==null&&tt.map.dispose(),tt.map=new fs(s.x,s.y,_t),tt.map.texture.name=it.name+".shadowMap",tt.camera.updateProjectionMatrix()}n.setRenderTarget(tt.map),n.clear();const dt=tt.getViewportCount();for(let _t=0;_t<dt;_t++){const wt=tt.getViewport(_t);o.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),z.viewport(o),tt.updateMatrices(it,_t),i=tt.getFrustum(),x(A,I,tt.camera,it,this.type)}tt.isPointLightShadow!==!0&&this.type===hi&&M(tt,I),tt.needsUpdate=!1}f=this.type,d.needsUpdate=!1,n.setRenderTarget(b,S,U)};function M(C,A){const I=t.update(_);m.defines.VSM_SAMPLES!==C.blurSamples&&(m.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new fs(s.x,s.y)),m.uniforms.shadow_pass.value=C.map.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(A,null,I,m,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(A,null,I,p,_,null)}function y(C,A,I,b){let S=null;const U=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)S=U;else if(S=I.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const z=S.uuid,W=A.uuid;let et=c[z];et===void 0&&(et={},c[z]=et);let V=et[W];V===void 0&&(V=S.clone(),et[W]=V,A.addEventListener("dispose",T)),S=V}if(S.visible=A.visible,S.wireframe=A.wireframe,b===hi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const z=n.properties.get(S);z.light=I}return S}function x(C,A,I,b,S){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===hi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const W=t.update(C),et=C.material;if(Array.isArray(et)){const V=W.groups;for(let Y=0,it=V.length;Y<it;Y++){const tt=V[Y],rt=et[tt.materialIndex];if(rt&&rt.visible){const dt=y(C,rt,b,S);C.onBeforeShadow(n,C,A,I,W,dt,tt),n.renderBufferDirect(I,null,W,dt,C,tt),C.onAfterShadow(n,C,A,I,W,dt,tt)}}}else if(et.visible){const V=y(C,et,b,S);C.onBeforeShadow(n,C,A,I,W,V,null),n.renderBufferDirect(I,null,W,V,C,null),C.onAfterShadow(n,C,A,I,W,V,null)}}const z=C.children;for(let W=0,et=z.length;W<et;W++)x(z[W],A,I,b,S)}function T(C){C.target.removeEventListener("dispose",T);for(const I in c){const b=c[I],S=C.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const Vv={[Ol]:Fl,[zl]:Hl,[kl]:Vl,[rr]:Bl,[Fl]:Ol,[Hl]:zl,[Vl]:kl,[Bl]:rr};function Gv(n,t){function e(){let Q=!1;const Et=new fe;let At=null;const Nt=new fe(0,0,0,0);return{setMask:function(yt){At!==yt&&!Q&&(n.colorMask(yt,yt,yt,yt),At=yt)},setLocked:function(yt){Q=yt},setClear:function(yt,vt,kt,$t,pe){pe===!0&&(yt*=$t,vt*=$t,kt*=$t),Et.set(yt,vt,kt,$t),Nt.equals(Et)===!1&&(n.clearColor(yt,vt,kt,$t),Nt.copy(Et))},reset:function(){Q=!1,At=null,Nt.set(-1,0,0,0)}}}function i(){let Q=!1,Et=!1,At=null,Nt=null,yt=null;return{setReversed:function(vt){if(Et!==vt){const kt=t.get("EXT_clip_control");vt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),Et=vt;const $t=yt;yt=null,this.setClear($t)}},getReversed:function(){return Et},setTest:function(vt){vt?H(n.DEPTH_TEST):ct(n.DEPTH_TEST)},setMask:function(vt){At!==vt&&!Q&&(n.depthMask(vt),At=vt)},setFunc:function(vt){if(Et&&(vt=Vv[vt]),Nt!==vt){switch(vt){case Ol:n.depthFunc(n.NEVER);break;case Fl:n.depthFunc(n.ALWAYS);break;case zl:n.depthFunc(n.LESS);break;case rr:n.depthFunc(n.LEQUAL);break;case kl:n.depthFunc(n.EQUAL);break;case Bl:n.depthFunc(n.GEQUAL);break;case Hl:n.depthFunc(n.GREATER);break;case Vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=vt}},setLocked:function(vt){Q=vt},setClear:function(vt){yt!==vt&&(Et&&(vt=1-vt),n.clearDepth(vt),yt=vt)},reset:function(){Q=!1,At=null,Nt=null,yt=null,Et=!1}}}function s(){let Q=!1,Et=null,At=null,Nt=null,yt=null,vt=null,kt=null,$t=null,pe=null;return{setTest:function(oe){Q||(oe?H(n.STENCIL_TEST):ct(n.STENCIL_TEST))},setMask:function(oe){Et!==oe&&!Q&&(n.stencilMask(oe),Et=oe)},setFunc:function(oe,ti,Vn){(At!==oe||Nt!==ti||yt!==Vn)&&(n.stencilFunc(oe,ti,Vn),At=oe,Nt=ti,yt=Vn)},setOp:function(oe,ti,Vn){(vt!==oe||kt!==ti||$t!==Vn)&&(n.stencilOp(oe,ti,Vn),vt=oe,kt=ti,$t=Vn)},setLocked:function(oe){Q=oe},setClear:function(oe){pe!==oe&&(n.clearStencil(oe),pe=oe)},reset:function(){Q=!1,Et=null,At=null,Nt=null,yt=null,vt=null,kt=null,$t=null,pe=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},m=new WeakMap,p=[],g=null,_=!1,d=null,f=null,M=null,y=null,x=null,T=null,C=null,A=new Jt(0,0,0),I=0,b=!1,S=null,U=null,z=null,W=null,et=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,it=0;const tt=n.getParameter(n.VERSION);tt.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Y=it>=1):tt.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Y=it>=2);let rt=null,dt={};const _t=n.getParameter(n.SCISSOR_BOX),wt=n.getParameter(n.VIEWPORT),Pt=new fe().fromArray(_t),xt=new fe().fromArray(wt);function K(Q,Et,At,Nt){const yt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(Q,vt),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<At;kt++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(Et,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(Et+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return vt}const N={};N[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),N[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),N[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(rr),B(!1),G(Ih),H(n.CULL_FACE),P(Ni);function H(Q){u[Q]!==!0&&(n.enable(Q),u[Q]=!0)}function ct(Q){u[Q]!==!1&&(n.disable(Q),u[Q]=!1)}function k(Q,Et){return h[Q]!==Et?(n.bindFramebuffer(Q,Et),h[Q]=Et,Q===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Et),Q===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Et),!0):!1}function Z(Q,Et){let At=p,Nt=!1;if(Q){At=m.get(Et),At===void 0&&(At=[],m.set(Et,At));const yt=Q.textures;if(At.length!==yt.length||At[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,kt=yt.length;vt<kt;vt++)At[vt]=n.COLOR_ATTACHMENT0+vt;At.length=yt.length,Nt=!0}}else At[0]!==n.BACK&&(At[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(At)}function L(Q){return g!==Q?(n.useProgram(Q),g=Q,!0):!1}const E={[ss]:n.FUNC_ADD,[Zp]:n.FUNC_SUBTRACT,[Jp]:n.FUNC_REVERSE_SUBTRACT};E[Qp]=n.MIN,E[t0]=n.MAX;const v={[e0]:n.ZERO,[n0]:n.ONE,[i0]:n.SRC_COLOR,[Ul]:n.SRC_ALPHA,[c0]:n.SRC_ALPHA_SATURATE,[a0]:n.DST_COLOR,[r0]:n.DST_ALPHA,[s0]:n.ONE_MINUS_SRC_COLOR,[Nl]:n.ONE_MINUS_SRC_ALPHA,[l0]:n.ONE_MINUS_DST_COLOR,[o0]:n.ONE_MINUS_DST_ALPHA,[h0]:n.CONSTANT_COLOR,[u0]:n.ONE_MINUS_CONSTANT_COLOR,[f0]:n.CONSTANT_ALPHA,[d0]:n.ONE_MINUS_CONSTANT_ALPHA};function P(Q,Et,At,Nt,yt,vt,kt,$t,pe,oe){if(Q===Ni){_===!0&&(ct(n.BLEND),_=!1);return}if(_===!1&&(H(n.BLEND),_=!0),Q!==Kp){if(Q!==d||oe!==b){if((f!==ss||x!==ss)&&(n.blendEquation(n.FUNC_ADD),f=ss,x=ss),oe)switch(Q){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case to:n.blendFunc(n.ONE,n.ONE);break;case Uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case to:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Uh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}M=null,y=null,T=null,C=null,A.set(0,0,0),I=0,d=Q,b=oe}return}yt=yt||Et,vt=vt||At,kt=kt||Nt,(Et!==f||yt!==x)&&(n.blendEquationSeparate(E[Et],E[yt]),f=Et,x=yt),(At!==M||Nt!==y||vt!==T||kt!==C)&&(n.blendFuncSeparate(v[At],v[Nt],v[vt],v[kt]),M=At,y=Nt,T=vt,C=kt),($t.equals(A)===!1||pe!==I)&&(n.blendColor($t.r,$t.g,$t.b,pe),A.copy($t),I=pe),d=Q,b=!1}function O(Q,Et){Q.side===mn?ct(n.CULL_FACE):H(n.CULL_FACE);let At=Q.side===cn;Et&&(At=!At),B(At),Q.blending===tr&&Q.transparent===!1?P(Ni):P(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);const Nt=Q.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),F(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function B(Q){S!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),S=Q)}function G(Q){Q!==jp?(H(n.CULL_FACE),Q!==U&&(Q===Ih?n.cullFace(n.BACK):Q===$p?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ct(n.CULL_FACE),U=Q}function $(Q){Q!==z&&(Y&&n.lineWidth(Q),z=Q)}function F(Q,Et,At){Q?(H(n.POLYGON_OFFSET_FILL),(W!==Et||et!==At)&&(n.polygonOffset(Et,At),W=Et,et=At)):ct(n.POLYGON_OFFSET_FILL)}function j(Q){Q?H(n.SCISSOR_TEST):ct(n.SCISSOR_TEST)}function st(Q){Q===void 0&&(Q=n.TEXTURE0+V-1),rt!==Q&&(n.activeTexture(Q),rt=Q)}function ht(Q,Et,At){At===void 0&&(rt===null?At=n.TEXTURE0+V-1:At=rt);let Nt=dt[At];Nt===void 0&&(Nt={type:void 0,texture:void 0},dt[At]=Nt),(Nt.type!==Q||Nt.texture!==Et)&&(rt!==At&&(n.activeTexture(At),rt=At),n.bindTexture(Q,Et||N[Q]),Nt.type=Q,Nt.texture=Et)}function R(){const Q=dt[rt];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function nt(){try{n.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ut(){try{n.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ot(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ft(){try{n.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Mt(){try{n.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function St(){try{n.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function gt(){try{n.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ct(Q){Pt.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),Pt.copy(Q))}function Wt(Q){xt.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),xt.copy(Q))}function Bt(Q,Et){let At=c.get(Et);At===void 0&&(At=new WeakMap,c.set(Et,At));let Nt=At.get(Q);Nt===void 0&&(Nt=n.getUniformBlockIndex(Et,Q.name),At.set(Q,Nt))}function Lt(Q,Et){const Nt=c.get(Et).get(Q);l.get(Et)!==Nt&&(n.uniformBlockBinding(Et,Nt,Q.__bindingPointIndex),l.set(Et,Nt))}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},rt=null,dt={},h={},m=new WeakMap,p=[],g=null,_=!1,d=null,f=null,M=null,y=null,x=null,T=null,C=null,A=new Jt(0,0,0),I=0,b=!1,S=null,U=null,z=null,W=null,et=null,Pt.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:ct,bindFramebuffer:k,drawBuffers:Z,useProgram:L,setBlending:P,setMaterial:O,setFlipSided:B,setCullFace:G,setLineWidth:$,setPolygonOffset:F,setScissorTest:j,activeTexture:st,bindTexture:ht,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:J,texImage2D:St,texImage3D:gt,updateUBOMapping:Bt,uniformBlockBinding:Lt,texStorage2D:ft,texStorage3D:Mt,texSubImage2D:nt,texSubImage3D:ut,compressedTexSubImage2D:X,compressedTexSubImage3D:ot,scissor:Ct,viewport:Wt,reset:qt}}function Wv(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,u=new WeakMap;let h;const m=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return p?new OffscreenCanvas(R,w):oo("canvas")}function _(R,w,J){let nt=1;const ut=ht(R);if((ut.width>J||ut.height>J)&&(nt=J/Math.max(ut.width,ut.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const X=Math.floor(nt*ut.width),ot=Math.floor(nt*ut.height);h===void 0&&(h=g(X,ot));const ft=w?g(X,ot):h;return ft.width=X,ft.height=ot,ft.getContext("2d").drawImage(R,0,0,X,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+X+"x"+ot+")."),ft}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),R;return R}function d(R){return R.generateMipmaps}function f(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,w,J,nt,ut=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=w;if(w===n.RED&&(J===n.FLOAT&&(X=n.R32F),J===n.HALF_FLOAT&&(X=n.R16F),J===n.UNSIGNED_BYTE&&(X=n.R8)),w===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.R8UI),J===n.UNSIGNED_SHORT&&(X=n.R16UI),J===n.UNSIGNED_INT&&(X=n.R32UI),J===n.BYTE&&(X=n.R8I),J===n.SHORT&&(X=n.R16I),J===n.INT&&(X=n.R32I)),w===n.RG&&(J===n.FLOAT&&(X=n.RG32F),J===n.HALF_FLOAT&&(X=n.RG16F),J===n.UNSIGNED_BYTE&&(X=n.RG8)),w===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RG8UI),J===n.UNSIGNED_SHORT&&(X=n.RG16UI),J===n.UNSIGNED_INT&&(X=n.RG32UI),J===n.BYTE&&(X=n.RG8I),J===n.SHORT&&(X=n.RG16I),J===n.INT&&(X=n.RG32I)),w===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RGB8UI),J===n.UNSIGNED_SHORT&&(X=n.RGB16UI),J===n.UNSIGNED_INT&&(X=n.RGB32UI),J===n.BYTE&&(X=n.RGB8I),J===n.SHORT&&(X=n.RGB16I),J===n.INT&&(X=n.RGB32I)),w===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),J===n.UNSIGNED_INT&&(X=n.RGBA32UI),J===n.BYTE&&(X=n.RGBA8I),J===n.SHORT&&(X=n.RGBA16I),J===n.INT&&(X=n.RGBA32I)),w===n.RGB&&(J===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),w===n.RGBA){const ot=ut?va:se.getTransfer(nt);J===n.FLOAT&&(X=n.RGBA32F),J===n.HALF_FLOAT&&(X=n.RGBA16F),J===n.UNSIGNED_BYTE&&(X=ot===he?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(R,w){let J;return R?w===null||w===hs||w===no?J=n.DEPTH24_STENCIL8:w===gi?J=n.DEPTH32F_STENCIL8:w===eo&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hs||w===no?J=n.DEPTH_COMPONENT24:w===gi?J=n.DEPTH_COMPONENT32F:w===eo&&(J=n.DEPTH_COMPONENT16),J}function T(R,w){return d(R)===!0||R.isFramebufferTexture&&R.minFilter!==kn&&R.minFilter!==Yn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){const w=R.target;w.removeEventListener("dispose",C),I(w),w.isVideoTexture&&u.delete(w)}function A(R){const w=R.target;w.removeEventListener("dispose",A),S(w)}function I(R){const w=i.get(R);if(w.__webglInit===void 0)return;const J=R.source,nt=m.get(J);if(nt){const ut=nt[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&b(R),Object.keys(nt).length===0&&m.delete(J)}i.remove(R)}function b(R){const w=i.get(R);n.deleteTexture(w.__webglTexture);const J=R.source,nt=m.get(J);delete nt[w.__cacheKey],o.memory.textures--}function S(R){const w=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let ut=0;ut<w.__webglFramebuffer[nt].length;ut++)n.deleteFramebuffer(w.__webglFramebuffer[nt][ut]);else n.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)n.deleteFramebuffer(w.__webglFramebuffer[nt]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const J=R.textures;for(let nt=0,ut=J.length;nt<ut;nt++){const X=i.get(J[nt]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(J[nt])}i.remove(R)}let U=0;function z(){U=0}function W(){const R=U;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function et(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function V(R,w){const J=i.get(R);if(R.isVideoTexture&&j(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&J.__version!==R.version){const nt=R.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(J,R,w);return}}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+w)}function Y(R,w){const J=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){N(J,R,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+w)}function it(R,w){const J=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){N(J,R,w);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+w)}function tt(R,w){const J=i.get(R);if(R.version>0&&J.__version!==R.version){H(J,R,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+w)}const rt={[lr]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[Xl]:n.MIRRORED_REPEAT},dt={[kn]:n.NEAREST,[S0]:n.NEAREST_MIPMAP_NEAREST,[To]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[Ba]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},_t={[A0]:n.NEVER,[I0]:n.ALWAYS,[C0]:n.LESS,[Sf]:n.LEQUAL,[R0]:n.EQUAL,[D0]:n.GEQUAL,[P0]:n.GREATER,[L0]:n.NOTEQUAL};function wt(R,w){if(w.type===gi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Yn||w.magFilter===Ba||w.magFilter===To||w.magFilter===as||w.minFilter===Yn||w.minFilter===Ba||w.minFilter===To||w.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,rt[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,rt[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,rt[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,dt[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,dt[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,_t[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===kn||w.minFilter!==To&&w.minFilter!==as||w.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Pt(R,w){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",C));const nt=w.source;let ut=m.get(nt);ut===void 0&&(ut={},m.set(nt,ut));const X=et(w);if(X!==R.__cacheKey){ut[X]===void 0&&(ut[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ut[X].usedTimes++;const ot=ut[R.__cacheKey];ot!==void 0&&(ut[R.__cacheKey].usedTimes--,ot.usedTimes===0&&b(w)),R.__cacheKey=X,R.__webglTexture=ut[X].texture}return J}function xt(R,w,J){return Math.floor(Math.floor(R/J)/w)}function K(R,w,J,nt){const X=R.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,J,nt,w.data);else{X.sort((gt,Ct)=>gt.start-Ct.start);let ot=0;for(let gt=1;gt<X.length;gt++){const Ct=X[ot],Wt=X[gt],Bt=Ct.start+Ct.count,Lt=xt(Wt.start,w.width,4),qt=xt(Ct.start,w.width,4);Wt.start<=Bt+1&&Lt===qt&&xt(Wt.start+Wt.count-1,w.width,4)===Lt?Ct.count=Math.max(Ct.count,Wt.start+Wt.count-Ct.start):(++ot,X[ot]=Wt)}X.length=ot+1;const ft=n.getParameter(n.UNPACK_ROW_LENGTH),Mt=n.getParameter(n.UNPACK_SKIP_PIXELS),St=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let gt=0,Ct=X.length;gt<Ct;gt++){const Wt=X[gt],Bt=Math.floor(Wt.start/4),Lt=Math.ceil(Wt.count/4),qt=Bt%w.width,Q=Math.floor(Bt/w.width),Et=Lt,At=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(n.TEXTURE_2D,0,qt,Q,Et,At,J,nt,w.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function N(R,w,J){let nt=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(nt=n.TEXTURE_3D);const ut=Pt(R,w),X=w.source;e.bindTexture(nt,R.__webglTexture,n.TEXTURE0+J);const ot=i.get(X);if(X.version!==ot.__version||ut===!0){e.activeTexture(n.TEXTURE0+J);const ft=se.getPrimaries(se.workingColorSpace),Mt=w.colorSpace===Di?null:se.getPrimaries(w.colorSpace),St=w.colorSpace===Di||ft===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let gt=_(w.image,!1,s.maxTextureSize);gt=st(w,gt);const Ct=r.convert(w.format,w.colorSpace),Wt=r.convert(w.type);let Bt=y(w.internalFormat,Ct,Wt,w.colorSpace,w.isVideoTexture);wt(nt,w);let Lt;const qt=w.mipmaps,Q=w.isVideoTexture!==!0,Et=ot.__version===void 0||ut===!0,At=X.dataReady,Nt=T(w,gt);if(w.isDepthTexture)Bt=x(w.format===so,w.type),Et&&(Q?e.texStorage2D(n.TEXTURE_2D,1,Bt,gt.width,gt.height):e.texImage2D(n.TEXTURE_2D,0,Bt,gt.width,gt.height,0,Ct,Wt,null));else if(w.isDataTexture)if(qt.length>0){Q&&Et&&e.texStorage2D(n.TEXTURE_2D,Nt,Bt,qt[0].width,qt[0].height);for(let yt=0,vt=qt.length;yt<vt;yt++)Lt=qt[yt],Q?At&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Lt.width,Lt.height,Ct,Wt,Lt.data):e.texImage2D(n.TEXTURE_2D,yt,Bt,Lt.width,Lt.height,0,Ct,Wt,Lt.data);w.generateMipmaps=!1}else Q?(Et&&e.texStorage2D(n.TEXTURE_2D,Nt,Bt,gt.width,gt.height),At&&K(w,gt,Ct,Wt)):e.texImage2D(n.TEXTURE_2D,0,Bt,gt.width,gt.height,0,Ct,Wt,gt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Q&&Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,Bt,qt[0].width,qt[0].height,gt.depth);for(let yt=0,vt=qt.length;yt<vt;yt++)if(Lt=qt[yt],w.format!==zn)if(Ct!==null)if(Q){if(At)if(w.layerUpdates.size>0){const kt=_u(Lt.width,Lt.height,w.format,w.type);for(const $t of w.layerUpdates){const pe=Lt.data.subarray($t*kt/Lt.data.BYTES_PER_ELEMENT,($t+1)*kt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,$t,Lt.width,Lt.height,1,Ct,pe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Lt.width,Lt.height,gt.depth,Ct,Lt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,Bt,Lt.width,Lt.height,gt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?At&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Lt.width,Lt.height,gt.depth,Ct,Wt,Lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,Bt,Lt.width,Lt.height,gt.depth,0,Ct,Wt,Lt.data)}else{Q&&Et&&e.texStorage2D(n.TEXTURE_2D,Nt,Bt,qt[0].width,qt[0].height);for(let yt=0,vt=qt.length;yt<vt;yt++)Lt=qt[yt],w.format!==zn?Ct!==null?Q?At&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,Lt.width,Lt.height,Ct,Lt.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,Bt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?At&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Lt.width,Lt.height,Ct,Wt,Lt.data):e.texImage2D(n.TEXTURE_2D,yt,Bt,Lt.width,Lt.height,0,Ct,Wt,Lt.data)}else if(w.isDataArrayTexture)if(Q){if(Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,Bt,gt.width,gt.height,gt.depth),At)if(w.layerUpdates.size>0){const yt=_u(gt.width,gt.height,w.format,w.type);for(const vt of w.layerUpdates){const kt=gt.data.subarray(vt*yt/gt.data.BYTES_PER_ELEMENT,(vt+1)*yt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,vt,gt.width,gt.height,1,Ct,Wt,kt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Wt,gt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,gt.width,gt.height,gt.depth,0,Ct,Wt,gt.data);else if(w.isData3DTexture)Q?(Et&&e.texStorage3D(n.TEXTURE_3D,Nt,Bt,gt.width,gt.height,gt.depth),At&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Wt,gt.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,gt.width,gt.height,gt.depth,0,Ct,Wt,gt.data);else if(w.isFramebufferTexture){if(Et)if(Q)e.texStorage2D(n.TEXTURE_2D,Nt,Bt,gt.width,gt.height);else{let yt=gt.width,vt=gt.height;for(let kt=0;kt<Nt;kt++)e.texImage2D(n.TEXTURE_2D,kt,Bt,yt,vt,0,Ct,Wt,null),yt>>=1,vt>>=1}}else if(qt.length>0){if(Q&&Et){const yt=ht(qt[0]);e.texStorage2D(n.TEXTURE_2D,Nt,Bt,yt.width,yt.height)}for(let yt=0,vt=qt.length;yt<vt;yt++)Lt=qt[yt],Q?At&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Ct,Wt,Lt):e.texImage2D(n.TEXTURE_2D,yt,Bt,Ct,Wt,Lt);w.generateMipmaps=!1}else if(Q){if(Et){const yt=ht(gt);e.texStorage2D(n.TEXTURE_2D,Nt,Bt,yt.width,yt.height)}At&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Wt,gt)}else e.texImage2D(n.TEXTURE_2D,0,Bt,Ct,Wt,gt);d(w)&&f(nt),ot.__version=X.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function H(R,w,J){if(w.image.length!==6)return;const nt=Pt(R,w),ut=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+J);const X=i.get(ut);if(ut.version!==X.__version||nt===!0){e.activeTexture(n.TEXTURE0+J);const ot=se.getPrimaries(se.workingColorSpace),ft=w.colorSpace===Di?null:se.getPrimaries(w.colorSpace),Mt=w.colorSpace===Di||ot===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const St=w.isCompressedTexture||w.image[0].isCompressedTexture,gt=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let vt=0;vt<6;vt++)!St&&!gt?Ct[vt]=_(w.image[vt],!0,s.maxCubemapSize):Ct[vt]=gt?w.image[vt].image:w.image[vt],Ct[vt]=st(w,Ct[vt]);const Wt=Ct[0],Bt=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),qt=y(w.internalFormat,Bt,Lt,w.colorSpace),Q=w.isVideoTexture!==!0,Et=X.__version===void 0||nt===!0,At=ut.dataReady;let Nt=T(w,Wt);wt(n.TEXTURE_CUBE_MAP,w);let yt;if(St){Q&&Et&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,qt,Wt.width,Wt.height);for(let vt=0;vt<6;vt++){yt=Ct[vt].mipmaps;for(let kt=0;kt<yt.length;kt++){const $t=yt[kt];w.format!==zn?Bt!==null?Q?At&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt,0,0,$t.width,$t.height,Bt,$t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt,qt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt,0,0,$t.width,$t.height,Bt,Lt,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt,qt,$t.width,$t.height,0,Bt,Lt,$t.data)}}}else{if(yt=w.mipmaps,Q&&Et){yt.length>0&&Nt++;const vt=ht(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,qt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(gt){Q?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Ct[vt].width,Ct[vt].height,Bt,Lt,Ct[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,qt,Ct[vt].width,Ct[vt].height,0,Bt,Lt,Ct[vt].data);for(let kt=0;kt<yt.length;kt++){const pe=yt[kt].image[vt].image;Q?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt+1,0,0,pe.width,pe.height,Bt,Lt,pe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt+1,qt,pe.width,pe.height,0,Bt,Lt,pe.data)}}else{Q?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Bt,Lt,Ct[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,qt,Bt,Lt,Ct[vt]);for(let kt=0;kt<yt.length;kt++){const $t=yt[kt];Q?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt+1,0,0,Bt,Lt,$t.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,kt+1,qt,Bt,Lt,$t.image[vt])}}}d(w)&&f(n.TEXTURE_CUBE_MAP),X.__version=ut.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ct(R,w,J,nt,ut,X){const ot=r.convert(J.format,J.colorSpace),ft=r.convert(J.type),Mt=y(J.internalFormat,ot,ft,J.colorSpace),St=i.get(w),gt=i.get(J);if(gt.__renderTarget=w,!St.__hasExternalTextures){const Ct=Math.max(1,w.width>>X),Wt=Math.max(1,w.height>>X);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,X,Mt,Ct,Wt,w.depth,0,ot,ft,null):e.texImage2D(ut,X,Mt,Ct,Wt,0,ot,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),F(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,ut,gt.__webglTexture,0,$(w)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,ut,gt.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function k(R,w,J){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){const nt=w.depthTexture,ut=nt&&nt.isDepthTexture?nt.type:null,X=x(w.stencilBuffer,ut),ot=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=$(w);F(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,X,w.width,w.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,X,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,X,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,R)}else{const nt=w.textures;for(let ut=0;ut<nt.length;ut++){const X=nt[ut],ot=r.convert(X.format,X.colorSpace),ft=r.convert(X.type),Mt=y(X.internalFormat,ot,ft,X.colorSpace),St=$(w);J&&F(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,Mt,w.width,w.height):F(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,Mt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Z(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=i.get(w.depthTexture);nt.__renderTarget=w,(!nt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);const ut=nt.__webglTexture,X=$(w);if(w.depthTexture.format===io)F(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(w.depthTexture.format===so)F(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function L(R){const w=i.get(R),J=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const nt=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),nt){const ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,nt.removeEventListener("dispose",ut)};nt.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=nt}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");const nt=R.texture.mipmaps;nt&&nt.length>0?Z(w.__webglFramebuffer[0],R):Z(w.__webglFramebuffer,R)}else if(J){w.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[nt]),w.__webglDepthbuffer[nt]===void 0)w.__webglDepthbuffer[nt]=n.createRenderbuffer(),k(w.__webglDepthbuffer[nt],R,!1);else{const ut=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=w.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,X)}}else{const nt=R.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),k(w.__webglDepthbuffer,R,!1);else{const ut=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function E(R,w,J){const nt=i.get(R);w!==void 0&&ct(nt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&L(R)}function v(R){const w=R.texture,J=i.get(R),nt=i.get(w);R.addEventListener("dispose",A);const ut=R.textures,X=R.isWebGLCubeRenderTarget===!0,ot=ut.length>1;if(ot||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=w.version,o.memory.textures++),X){J.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer[ft]=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)J.__webglFramebuffer[ft][Mt]=n.createFramebuffer()}else J.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)J.__webglFramebuffer[ft]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(ot)for(let ft=0,Mt=ut.length;ft<Mt;ft++){const St=i.get(ut[ft]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&F(R)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ft=0;ft<ut.length;ft++){const Mt=ut[ft];J.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[ft]);const St=r.convert(Mt.format,Mt.colorSpace),gt=r.convert(Mt.type),Ct=y(Mt.internalFormat,St,gt,Mt.colorSpace,R.isXRRenderTarget===!0),Wt=$(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,Ct,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,J.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),k(J.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),wt(n.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)ct(J.__webglFramebuffer[ft][Mt],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Mt);else ct(J.__webglFramebuffer[ft],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);d(w)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let ft=0,Mt=ut.length;ft<Mt;ft++){const St=ut[ft],gt=i.get(St);let Ct=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ct=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,gt.__webglTexture),wt(Ct,St),ct(J.__webglFramebuffer,R,St,n.COLOR_ATTACHMENT0+ft,Ct,0),d(St)&&f(Ct)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),wt(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)ct(J.__webglFramebuffer[Mt],R,w,n.COLOR_ATTACHMENT0,ft,Mt);else ct(J.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,ft,0);d(w)&&f(ft),e.unbindTexture()}R.depthBuffer&&L(R)}function P(R){const w=R.textures;for(let J=0,nt=w.length;J<nt;J++){const ut=w[J];if(d(ut)){const X=M(R),ot=i.get(ut).__webglTexture;e.bindTexture(X,ot),f(X),e.unbindTexture()}}}const O=[],B=[];function G(R){if(R.samples>0){if(F(R)===!1){const w=R.textures,J=R.width,nt=R.height;let ut=n.COLOR_BUFFER_BIT;const X=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=i.get(R),ft=w.length>1;if(ft)for(let St=0;St<w.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer);const Mt=R.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let St=0;St<w.length;St++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ot.__webglColorRenderbuffer[St]);const gt=i.get(w[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,J,nt,0,0,J,nt,ut,n.NEAREST),l===!0&&(O.length=0,B.length=0,O.push(n.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.resolveDepthBuffer===!1&&(O.push(X),B.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,O))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let St=0;St<w.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,ot.__webglColorRenderbuffer[St]);const gt=i.get(w[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function $(R){return Math.min(s.maxSamples,R.samples)}function F(R){const w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function j(R){const w=o.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function st(R,w){const J=R.colorSpace,nt=R.format,ut=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==cr&&J!==Di&&(se.getTransfer(J)===he?(nt!==zn||ut!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),w}function ht(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=z,this.setTexture2D=V,this.setTexture2DArray=Y,this.setTexture3D=it,this.setTextureCube=tt,this.rebindTextures=E,this.setupRenderTarget=v,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=L,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=F}function Xv(n,t){function e(i,s=Di){let r;const o=se.getTransfer(s);if(i===Kn)return n.UNSIGNED_BYTE;if(i===Wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_f)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mf)return n.BYTE;if(i===gf)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===Gc)return n.INT;if(i===hs)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===Mo)return n.HALF_FLOAT;if(i===xf)return n.ALPHA;if(i===Mf)return n.RGB;if(i===zn)return n.RGBA;if(i===io)return n.DEPTH_COMPONENT;if(i===so)return n.DEPTH_STENCIL;if(i===yf)return n.RED;if(i===qc)return n.RED_INTEGER;if(i===bf)return n.RG;if(i===Yc)return n.RG_INTEGER;if(i===jc)return n.RGBA_INTEGER;if(i===ha||i===ua||i===fa||i===da)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ql||i===Yl||i===jl||i===$l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kl||i===Zl||i===Jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kl||i===Zl)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jl)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ql)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ec)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ic)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ac)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dc||i===pc||i===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===dc)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gc||i===_c||i===vc||i===xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===no?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yv=`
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

}`;class jv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Of(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new xi({vertexShader:qv,fragmentShader:Yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $v extends vs{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,m=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",d=new jv,f={},M=e.getContextAttributes();let y=null,x=null;const T=[],C=[],A=new bt;let I=null;const b=new ln;b.viewport=new fe;const S=new ln;S.viewport=new fe;const U=[b,S],z=new p1;let W=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let H=T[N];return H===void 0&&(H=new al,T[N]=H),H.getTargetRaySpace()},this.getControllerGrip=function(N){let H=T[N];return H===void 0&&(H=new al,T[N]=H),H.getGripSpace()},this.getHand=function(N){let H=T[N];return H===void 0&&(H=new al,T[N]=H),H.getHandSpace()};function V(N){const H=C.indexOf(N.inputSource);if(H===-1)return;const ct=T[H];ct!==void 0&&(ct.update(N.inputSource,N.frame,c||o),ct.dispatchEvent({type:N.type,data:N.inputSource}))}function Y(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",it);for(let N=0;N<T.length;N++){const H=C[N];H!==null&&(C[N]=null,T[N].disconnect(H))}W=null,et=null,d.reset();for(const N in f)delete f[N];t.setRenderTarget(y),p=null,m=null,h=null,s=null,x=null,K.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",it),M.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,k=null,Z=null;M.depth&&(Z=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=M.stencil?so:io,k=M.stencil?no:hs);const L={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};h=this.getBinding(),m=h.createProjectionLayer(L),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),x=new fs(m.textureWidth,m.textureHeight,{format:zn,type:Kn,depthTexture:new Nf(m.textureWidth,m.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const ct={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new fs(p.framebufferWidth,p.framebufferHeight,{format:zn,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function it(N){for(let H=0;H<N.removed.length;H++){const ct=N.removed[H],k=C.indexOf(ct);k>=0&&(C[k]=null,T[k].disconnect(ct))}for(let H=0;H<N.added.length;H++){const ct=N.added[H];let k=C.indexOf(ct);if(k===-1){for(let L=0;L<T.length;L++)if(L>=C.length){C.push(ct),k=L;break}else if(C[L]===null){C[L]=ct,k=L;break}if(k===-1)break}const Z=T[k];Z&&Z.connect(ct)}}const tt=new q,rt=new q;function dt(N,H,ct){tt.setFromMatrixPosition(H.matrixWorld),rt.setFromMatrixPosition(ct.matrixWorld);const k=tt.distanceTo(rt),Z=H.projectionMatrix.elements,L=ct.projectionMatrix.elements,E=Z[14]/(Z[10]-1),v=Z[14]/(Z[10]+1),P=(Z[9]+1)/Z[5],O=(Z[9]-1)/Z[5],B=(Z[8]-1)/Z[0],G=(L[8]+1)/L[0],$=E*B,F=E*G,j=k/(-B+G),st=j*-B;if(H.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(st),N.translateZ(j),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Z[10]===-1)N.projectionMatrix.copy(H.projectionMatrix),N.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const ht=E+j,R=v+j,w=$-st,J=F+(k-st),nt=P*v/R*ht,ut=O*v/R*ht;N.projectionMatrix.makePerspective(w,J,nt,ut,ht,R),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function _t(N,H){H===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(H.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let H=N.near,ct=N.far;d.texture!==null&&(d.depthNear>0&&(H=d.depthNear),d.depthFar>0&&(ct=d.depthFar)),z.near=S.near=b.near=H,z.far=S.far=b.far=ct,(W!==z.near||et!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),W=z.near,et=z.far),z.layers.mask=N.layers.mask|6,b.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;const k=N.parent,Z=z.cameras;_t(z,k);for(let L=0;L<Z.length;L++)_t(Z[L],k);Z.length===2?dt(z,b,S):z.projectionMatrix.copy(b.projectionMatrix),wt(N,z,k)};function wt(N,H,ct){ct===null?N.matrix.copy(H.matrixWorld):(N.matrix.copy(ct.matrixWorld),N.matrix.invert(),N.matrix.multiply(H.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(H.projectionMatrix),N.projectionMatrixInverse.copy(H.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=ro*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(m===null&&p===null))return l},this.setFoveation=function(N){l=N,m!==null&&(m.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(z)},this.getCameraTexture=function(N){return f[N]};let Pt=null;function xt(N,H){if(u=H.getViewerPose(c||o),g=H,u!==null){const ct=u.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let k=!1;ct.length!==z.cameras.length&&(z.cameras.length=0,k=!0);for(let v=0;v<ct.length;v++){const P=ct[v];let O=null;if(p!==null)O=p.getViewport(P);else{const G=h.getViewSubImage(m,P);O=G.viewport,v===0&&(t.setRenderTargetTextures(x,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(x))}let B=U[v];B===void 0&&(B=new ln,B.layers.enable(v),B.viewport=new fe,U[v]=B),B.matrix.fromArray(P.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(P.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(O.x,O.y,O.width,O.height),v===0&&(z.matrix.copy(B.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),k===!0&&z.cameras.push(B)}const Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const v=h.getDepthInformation(ct[0]);v&&v.isValid&&v.texture&&d.init(v,s.renderState)}if(Z&&Z.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let v=0;v<ct.length;v++){const P=ct[v].camera;if(P){let O=f[P];O||(O=new Of,f[P]=O);const B=h.getCameraImage(P);O.sourceTexture=B}}}}for(let ct=0;ct<T.length;ct++){const k=C[ct],Z=T[ct];k!==null&&Z!==void 0&&Z.update(k,H,c||o)}Pt&&Pt(N,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}const K=new Kf;K.setAnimationLoop(xt),this.setAnimationLoop=function(N){Pt=N},this.dispose=function(){}}}const es=new Bn,Kv=new me;function Zv(n,t){function e(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,Rf(n)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,M,y,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(d,f):f.isMeshToonMaterial?(r(d,f),h(d,f)):f.isMeshPhongMaterial?(r(d,f),u(d,f)):f.isMeshStandardMaterial?(r(d,f),m(d,f),f.isMeshPhysicalMaterial&&p(d,f,x)):f.isMeshMatcapMaterial?(r(d,f),g(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),_(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&a(d,f)):f.isPointsMaterial?l(d,f,M,y):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,e(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,e(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===cn&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,e(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===cn&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,e(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,e(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);const M=t.get(f),y=M.envMap,x=M.envMapRotation;y&&(d.envMap.value=y,es.copy(x),es.x*=-1,es.y*=-1,es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),d.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(es)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,e(f.map,d.mapTransform))}function a(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,M,y){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*M,d.scale.value=y*.5,f.map&&(d.map.value=f.map,e(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,e(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function u(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function h(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function m(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function p(d,f,M){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,f){f.matcap&&(d.matcap.value=f.matcap)}function _(d,f){const M=t.get(f).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Jv(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const x=y.program;i.uniformBlockBinding(M,x)}function c(M,y){let x=s[M.id];x===void 0&&(g(M),x=u(M),s[M.id]=x,M.addEventListener("dispose",d));const T=y.program;i.updateUBOMapping(M,T);const C=t.render.frame;r[M.id]!==C&&(m(M),r[M.id]=C)}function u(M){const y=h();M.__bindingPointIndex=y;const x=n.createBuffer(),T=M.__size,C=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(M){const y=s[M.id],x=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let C=0,A=x.length;C<A;C++){const I=Array.isArray(x[C])?x[C]:[x[C]];for(let b=0,S=I.length;b<S;b++){const U=I[b];if(p(U,C,b,T)===!0){const z=U.__offset,W=Array.isArray(U.value)?U.value:[U.value];let et=0;for(let V=0;V<W.length;V++){const Y=W[V],it=_(Y);typeof Y=="number"||typeof Y=="boolean"?(U.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,z+et,U.__data)):Y.isMatrix3?(U.__data[0]=Y.elements[0],U.__data[1]=Y.elements[1],U.__data[2]=Y.elements[2],U.__data[3]=0,U.__data[4]=Y.elements[3],U.__data[5]=Y.elements[4],U.__data[6]=Y.elements[5],U.__data[7]=0,U.__data[8]=Y.elements[6],U.__data[9]=Y.elements[7],U.__data[10]=Y.elements[8],U.__data[11]=0):(Y.toArray(U.__data,et),et+=it.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,y,x,T){const C=M.value,A=y+"_"+x;if(T[A]===void 0)return typeof C=="number"||typeof C=="boolean"?T[A]=C:T[A]=C.clone(),!0;{const I=T[A];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return T[A]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(M){const y=M.uniforms;let x=0;const T=16;for(let A=0,I=y.length;A<I;A++){const b=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,U=b.length;S<U;S++){const z=b[S],W=Array.isArray(z.value)?z.value:[z.value];for(let et=0,V=W.length;et<V;et++){const Y=W[et],it=_(Y),tt=x%T,rt=tt%it.boundary,dt=tt+rt;x+=rt,dt!==0&&T-dt<it.storage&&(x+=T-dt),z.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=it.storage}}}const C=x%T;return C>0&&(x+=T-C),M.__size=x,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function d(M){const y=M.target;y.removeEventListener("dispose",d);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}class fh{constructor(t={}){const{canvas:e=K0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let d=null,f=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=nn;let C=0,A=0,I=null,b=-1,S=null;const U=new fe,z=new fe;let W=null;const et=new Jt(0);let V=0,Y=e.width,it=e.height,tt=1,rt=null,dt=null;const _t=new fe(0,0,Y,it),wt=new fe(0,0,Y,it);let Pt=!1;const xt=new th;let K=!1,N=!1;const H=new me,ct=new q,k=new fe,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let L=!1;function E(){return I===null?tt:1}let v=i;function P(D,at){return e.getContext(D,at)}try{const D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hc}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),v===null){const at="webgl2";if(v=P(at,D),v===null)throw P(at)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let O,B,G,$,F,j,st,ht,R,w,J,nt,ut,X,ot,ft,Mt,St,gt,Ct,Wt,Bt,Lt,qt;function Q(){O=new c2(v),O.init(),Bt=new Xv(v,O),B=new n2(v,O,t,Bt),G=new Gv(v,O),B.reversedDepthBuffer&&m&&G.buffers.depth.setReversed(!0),$=new f2(v),F=new Pv,j=new Wv(v,O,G,F,B,Bt,$),st=new s2(x),ht=new l2(x),R=new v1(v),Lt=new t2(v,R),w=new h2(v,R,$,Lt),J=new p2(v,w,R,$),gt=new d2(v,B,j),ft=new i2(F),nt=new Rv(x,st,ht,O,B,Lt,ft),ut=new Zv(x,F),X=new Dv,ot=new zv(O),St=new Q_(x,st,ht,G,J,p,l),Mt=new Hv(x,J,B),qt=new Jv(v,$,B,G),Ct=new e2(v,O,$),Wt=new u2(v,O,$),$.programs=nt.programs,x.capabilities=B,x.extensions=O,x.properties=F,x.renderLists=X,x.shadowMap=Mt,x.state=G,x.info=$}Q();const Et=new $v(x,v);this.xr=Et,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){const D=O.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=O.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(D){D!==void 0&&(tt=D,this.setSize(Y,it,!1))},this.getSize=function(D){return D.set(Y,it)},this.setSize=function(D,at,pt=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=D,it=at,e.width=Math.floor(D*tt),e.height=Math.floor(at*tt),pt===!0&&(e.style.width=D+"px",e.style.height=at+"px"),this.setViewport(0,0,D,at)},this.getDrawingBufferSize=function(D){return D.set(Y*tt,it*tt).floor()},this.setDrawingBufferSize=function(D,at,pt){Y=D,it=at,tt=pt,e.width=Math.floor(D*pt),e.height=Math.floor(at*pt),this.setViewport(0,0,D,at)},this.getCurrentViewport=function(D){return D.copy(U)},this.getViewport=function(D){return D.copy(_t)},this.setViewport=function(D,at,pt,mt){D.isVector4?_t.set(D.x,D.y,D.z,D.w):_t.set(D,at,pt,mt),G.viewport(U.copy(_t).multiplyScalar(tt).round())},this.getScissor=function(D){return D.copy(wt)},this.setScissor=function(D,at,pt,mt){D.isVector4?wt.set(D.x,D.y,D.z,D.w):wt.set(D,at,pt,mt),G.scissor(z.copy(wt).multiplyScalar(tt).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(D){G.setScissorTest(Pt=D)},this.setOpaqueSort=function(D){rt=D},this.setTransparentSort=function(D){dt=D},this.getClearColor=function(D){return D.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(D=!0,at=!0,pt=!0){let mt=0;if(D){let lt=!1;if(I!==null){const Tt=I.texture.format;lt=Tt===jc||Tt===Yc||Tt===qc}if(lt){const Tt=I.texture.type,It=Tt===Kn||Tt===hs||Tt===eo||Tt===no||Tt===Wc||Tt===Xc,zt=St.getClearColor(),Ot=St.getClearAlpha(),Xt=zt.r,Yt=zt.g,Ht=zt.b;It?(g[0]=Xt,g[1]=Yt,g[2]=Ht,g[3]=Ot,v.clearBufferuiv(v.COLOR,0,g)):(_[0]=Xt,_[1]=Yt,_[2]=Ht,_[3]=Ot,v.clearBufferiv(v.COLOR,0,_))}else mt|=v.COLOR_BUFFER_BIT}at&&(mt|=v.DEPTH_BUFFER_BIT),pt&&(mt|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),St.dispose(),X.dispose(),ot.dispose(),F.dispose(),st.dispose(),ht.dispose(),J.dispose(),Lt.dispose(),qt.dispose(),nt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Vn),Et.removeEventListener("sessionend",Eh),ji.stop()};function At(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const D=$.autoReset,at=Mt.enabled,pt=Mt.autoUpdate,mt=Mt.needsUpdate,lt=Mt.type;Q(),$.autoReset=D,Mt.enabled=at,Mt.autoUpdate=pt,Mt.needsUpdate=mt,Mt.type=lt}function yt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function vt(D){const at=D.target;at.removeEventListener("dispose",vt),kt(at)}function kt(D){$t(D),F.remove(D)}function $t(D){const at=F.get(D).programs;at!==void 0&&(at.forEach(function(pt){nt.releaseProgram(pt)}),D.isShaderMaterial&&nt.releaseShaderCache(D))}this.renderBufferDirect=function(D,at,pt,mt,lt,Tt){at===null&&(at=Z);const It=lt.isMesh&&lt.matrixWorld.determinant()<0,zt=Rd(D,at,pt,mt,lt);G.setMaterial(mt,It);let Ot=pt.index,Xt=1;if(mt.wireframe===!0){if(Ot=w.getWireframeAttribute(pt),Ot===void 0)return;Xt=2}const Yt=pt.drawRange,Ht=pt.attributes.position;let ee=Yt.start*Xt,ce=(Yt.start+Yt.count)*Xt;Tt!==null&&(ee=Math.max(ee,Tt.start*Xt),ce=Math.min(ce,(Tt.start+Tt.count)*Xt)),Ot!==null?(ee=Math.max(ee,0),ce=Math.min(ce,Ot.count)):Ht!=null&&(ee=Math.max(ee,0),ce=Math.min(ce,Ht.count));const Se=ce-ee;if(Se<0||Se===1/0)return;Lt.setup(lt,mt,zt,pt,Ot);let ge,de=Ct;if(Ot!==null&&(ge=R.get(Ot),de=Wt,de.setIndex(ge)),lt.isMesh)mt.wireframe===!0?(G.setLineWidth(mt.wireframeLinewidth*E()),de.setMode(v.LINES)):de.setMode(v.TRIANGLES);else if(lt.isLine){let Gt=mt.linewidth;Gt===void 0&&(Gt=1),G.setLineWidth(Gt*E()),lt.isLineSegments?de.setMode(v.LINES):lt.isLineLoop?de.setMode(v.LINE_LOOP):de.setMode(v.LINE_STRIP)}else lt.isPoints?de.setMode(v.POINTS):lt.isSprite&&de.setMode(v.TRIANGLES);if(lt.isBatchedMesh)if(lt._multiDrawInstances!==null)ao("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount,lt._multiDrawInstances);else if(O.get("WEBGL_multi_draw"))de.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{const Gt=lt._multiDrawStarts,xe=lt._multiDrawCounts,ne=lt._multiDrawCount,hn=Ot?R.get(Ot).bytesPerElement:1,ys=F.get(mt).currentProgram.getUniforms();for(let un=0;un<ne;un++)ys.setValue(v,"_gl_DrawID",un),de.render(Gt[un]/hn,xe[un])}else if(lt.isInstancedMesh)de.renderInstances(ee,Se,lt.count);else if(pt.isInstancedBufferGeometry){const Gt=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,xe=Math.min(pt.instanceCount,Gt);de.renderInstances(ee,Se,xe)}else de.render(ee,Se)};function pe(D,at,pt){D.transparent===!0&&D.side===mn&&D.forceSinglePass===!1?(D.side=cn,D.needsUpdate=!0,bo(D,at,pt),D.side=ki,D.needsUpdate=!0,bo(D,at,pt),D.side=mn):bo(D,at,pt)}this.compile=function(D,at,pt=null){pt===null&&(pt=D),f=ot.get(pt),f.init(at),y.push(f),pt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(at.layers)&&(f.pushLight(lt),lt.castShadow&&f.pushShadow(lt))}),D!==pt&&D.traverseVisible(function(lt){lt.isLight&&lt.layers.test(at.layers)&&(f.pushLight(lt),lt.castShadow&&f.pushShadow(lt))}),f.setupLights();const mt=new Set;return D.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;const Tt=lt.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){const zt=Tt[It];pe(zt,pt,lt),mt.add(zt)}else pe(Tt,pt,lt),mt.add(Tt)}),f=y.pop(),mt},this.compileAsync=function(D,at,pt=null){const mt=this.compile(D,at,pt);return new Promise(lt=>{function Tt(){if(mt.forEach(function(It){F.get(It).currentProgram.isReady()&&mt.delete(It)}),mt.size===0){lt(D);return}setTimeout(Tt,10)}O.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let oe=null;function ti(D){oe&&oe(D)}function Vn(){ji.stop()}function Eh(){ji.start()}const ji=new Kf;ji.setAnimationLoop(ti),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(D){oe=D,Et.setAnimationLoop(D),D===null?ji.stop():ji.start()},Et.addEventListener("sessionstart",Vn),Et.addEventListener("sessionend",Eh),this.render=function(D,at){if(at!==void 0&&at.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),at.parent===null&&at.matrixWorldAutoUpdate===!0&&at.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(at),at=Et.getCamera()),D.isScene===!0&&D.onBeforeRender(x,D,at,I),f=ot.get(D,y.length),f.init(at),y.push(f),H.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),xt.setFromProjectionMatrix(H,jn,at.reversedDepth),N=this.localClippingEnabled,K=ft.init(this.clippingPlanes,N),d=X.get(D,M.length),d.init(),M.push(d),Et.enabled===!0&&Et.isPresenting===!0){const Tt=x.xr.getDepthSensingMesh();Tt!==null&&Fa(Tt,at,-1/0,x.sortObjects)}Fa(D,at,0,x.sortObjects),d.finish(),x.sortObjects===!0&&d.sort(rt,dt),L=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,L&&St.addToRenderList(d,D),this.info.render.frame++,K===!0&&ft.beginShadows();const pt=f.state.shadowsArray;Mt.render(pt,D,at),K===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const mt=d.opaque,lt=d.transmissive;if(f.setupLights(),at.isArrayCamera){const Tt=at.cameras;if(lt.length>0)for(let It=0,zt=Tt.length;It<zt;It++){const Ot=Tt[It];Ah(mt,lt,D,Ot)}L&&St.render(D);for(let It=0,zt=Tt.length;It<zt;It++){const Ot=Tt[It];Th(d,D,Ot,Ot.viewport)}}else lt.length>0&&Ah(mt,lt,D,at),L&&St.render(D),Th(d,D,at);I!==null&&A===0&&(j.updateMultisampleRenderTarget(I),j.updateRenderTargetMipmap(I)),D.isScene===!0&&D.onAfterRender(x,D,at),Lt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(f=y[y.length-1],K===!0&&ft.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?d=M[M.length-1]:d=null};function Fa(D,at,pt,mt){if(D.visible===!1)return;if(D.layers.test(at.layers)){if(D.isGroup)pt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(at);else if(D.isLight)f.pushLight(D),D.castShadow&&f.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||xt.intersectsSprite(D)){mt&&k.setFromMatrixPosition(D.matrixWorld).applyMatrix4(H);const It=J.update(D),zt=D.material;zt.visible&&d.push(D,It,zt,pt,k.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||xt.intersectsObject(D))){const It=J.update(D),zt=D.material;if(mt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),k.copy(D.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),k.copy(It.boundingSphere.center)),k.applyMatrix4(D.matrixWorld).applyMatrix4(H)),Array.isArray(zt)){const Ot=It.groups;for(let Xt=0,Yt=Ot.length;Xt<Yt;Xt++){const Ht=Ot[Xt],ee=zt[Ht.materialIndex];ee&&ee.visible&&d.push(D,It,ee,pt,k.z,Ht)}}else zt.visible&&d.push(D,It,zt,pt,k.z,null)}}const Tt=D.children;for(let It=0,zt=Tt.length;It<zt;It++)Fa(Tt[It],at,pt,mt)}function Th(D,at,pt,mt){const lt=D.opaque,Tt=D.transmissive,It=D.transparent;f.setupLightsView(pt),K===!0&&ft.setGlobalState(x.clippingPlanes,pt),mt&&G.viewport(U.copy(mt)),lt.length>0&&yo(lt,at,pt),Tt.length>0&&yo(Tt,at,pt),It.length>0&&yo(It,at,pt),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function Ah(D,at,pt,mt){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[mt.id]===void 0&&(f.state.transmissionRenderTarget[mt.id]=new fs(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float")?Mo:Kn,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const Tt=f.state.transmissionRenderTarget[mt.id],It=mt.viewport||U;Tt.setSize(It.z*x.transmissionResolutionScale,It.w*x.transmissionResolutionScale);const zt=x.getRenderTarget(),Ot=x.getActiveCubeFace(),Xt=x.getActiveMipmapLevel();x.setRenderTarget(Tt),x.getClearColor(et),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),L&&St.render(pt);const Yt=x.toneMapping;x.toneMapping=Oi;const Ht=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),f.setupLightsView(mt),K===!0&&ft.setGlobalState(x.clippingPlanes,mt),yo(D,pt,mt),j.updateMultisampleRenderTarget(Tt),j.updateRenderTargetMipmap(Tt),O.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let ce=0,Se=at.length;ce<Se;ce++){const ge=at[ce],de=ge.object,Gt=ge.geometry,xe=ge.material,ne=ge.group;if(xe.side===mn&&de.layers.test(mt.layers)){const hn=xe.side;xe.side=cn,xe.needsUpdate=!0,Ch(de,pt,mt,Gt,xe,ne),xe.side=hn,xe.needsUpdate=!0,ee=!0}}ee===!0&&(j.updateMultisampleRenderTarget(Tt),j.updateRenderTargetMipmap(Tt))}x.setRenderTarget(zt,Ot,Xt),x.setClearColor(et,V),Ht!==void 0&&(mt.viewport=Ht),x.toneMapping=Yt}function yo(D,at,pt){const mt=at.isScene===!0?at.overrideMaterial:null;for(let lt=0,Tt=D.length;lt<Tt;lt++){const It=D[lt],zt=It.object,Ot=It.geometry,Xt=It.group;let Yt=It.material;Yt.allowOverride===!0&&mt!==null&&(Yt=mt),zt.layers.test(pt.layers)&&Ch(zt,at,pt,Ot,Yt,Xt)}}function Ch(D,at,pt,mt,lt,Tt){D.onBeforeRender(x,at,pt,mt,lt,Tt),D.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),lt.onBeforeRender(x,at,pt,mt,D,Tt),lt.transparent===!0&&lt.side===mn&&lt.forceSinglePass===!1?(lt.side=cn,lt.needsUpdate=!0,x.renderBufferDirect(pt,at,mt,lt,D,Tt),lt.side=ki,lt.needsUpdate=!0,x.renderBufferDirect(pt,at,mt,lt,D,Tt),lt.side=mn):x.renderBufferDirect(pt,at,mt,lt,D,Tt),D.onAfterRender(x,at,pt,mt,lt,Tt)}function bo(D,at,pt){at.isScene!==!0&&(at=Z);const mt=F.get(D),lt=f.state.lights,Tt=f.state.shadowsArray,It=lt.state.version,zt=nt.getParameters(D,lt.state,Tt,at,pt),Ot=nt.getProgramCacheKey(zt);let Xt=mt.programs;mt.environment=D.isMeshStandardMaterial?at.environment:null,mt.fog=at.fog,mt.envMap=(D.isMeshStandardMaterial?ht:st).get(D.envMap||mt.environment),mt.envMapRotation=mt.environment!==null&&D.envMap===null?at.environmentRotation:D.envMapRotation,Xt===void 0&&(D.addEventListener("dispose",vt),Xt=new Map,mt.programs=Xt);let Yt=Xt.get(Ot);if(Yt!==void 0){if(mt.currentProgram===Yt&&mt.lightsStateVersion===It)return Ph(D,zt),Yt}else zt.uniforms=nt.getUniforms(D),D.onBeforeCompile(zt,x),Yt=nt.acquireProgram(zt,Ot),Xt.set(Ot,Yt),mt.uniforms=zt.uniforms;const Ht=mt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ht.clippingPlanes=ft.uniform),Ph(D,zt),mt.needsLights=Ld(D),mt.lightsStateVersion=It,mt.needsLights&&(Ht.ambientLightColor.value=lt.state.ambient,Ht.lightProbe.value=lt.state.probe,Ht.directionalLights.value=lt.state.directional,Ht.directionalLightShadows.value=lt.state.directionalShadow,Ht.spotLights.value=lt.state.spot,Ht.spotLightShadows.value=lt.state.spotShadow,Ht.rectAreaLights.value=lt.state.rectArea,Ht.ltc_1.value=lt.state.rectAreaLTC1,Ht.ltc_2.value=lt.state.rectAreaLTC2,Ht.pointLights.value=lt.state.point,Ht.pointLightShadows.value=lt.state.pointShadow,Ht.hemisphereLights.value=lt.state.hemi,Ht.directionalShadowMap.value=lt.state.directionalShadowMap,Ht.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Ht.spotShadowMap.value=lt.state.spotShadowMap,Ht.spotLightMatrix.value=lt.state.spotLightMatrix,Ht.spotLightMap.value=lt.state.spotLightMap,Ht.pointShadowMap.value=lt.state.pointShadowMap,Ht.pointShadowMatrix.value=lt.state.pointShadowMatrix),mt.currentProgram=Yt,mt.uniformsList=null,Yt}function Rh(D){if(D.uniformsList===null){const at=D.currentProgram.getUniforms();D.uniformsList=pa.seqWithValue(at.seq,D.uniforms)}return D.uniformsList}function Ph(D,at){const pt=F.get(D);pt.outputColorSpace=at.outputColorSpace,pt.batching=at.batching,pt.batchingColor=at.batchingColor,pt.instancing=at.instancing,pt.instancingColor=at.instancingColor,pt.instancingMorph=at.instancingMorph,pt.skinning=at.skinning,pt.morphTargets=at.morphTargets,pt.morphNormals=at.morphNormals,pt.morphColors=at.morphColors,pt.morphTargetsCount=at.morphTargetsCount,pt.numClippingPlanes=at.numClippingPlanes,pt.numIntersection=at.numClipIntersection,pt.vertexAlphas=at.vertexAlphas,pt.vertexTangents=at.vertexTangents,pt.toneMapping=at.toneMapping}function Rd(D,at,pt,mt,lt){at.isScene!==!0&&(at=Z),j.resetTextureUnits();const Tt=at.fog,It=mt.isMeshStandardMaterial?at.environment:null,zt=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:cr,Ot=(mt.isMeshStandardMaterial?ht:st).get(mt.envMap||It),Xt=mt.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Yt=!!pt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),Ht=!!pt.morphAttributes.position,ee=!!pt.morphAttributes.normal,ce=!!pt.morphAttributes.color;let Se=Oi;mt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Se=x.toneMapping);const ge=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,de=ge!==void 0?ge.length:0,Gt=F.get(mt),xe=f.state.lights;if(K===!0&&(N===!0||D!==S)){const Ke=D===S&&mt.id===b;ft.setState(mt,D,Ke)}let ne=!1;mt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==xe.state.version||Gt.outputColorSpace!==zt||lt.isBatchedMesh&&Gt.batching===!1||!lt.isBatchedMesh&&Gt.batching===!0||lt.isBatchedMesh&&Gt.batchingColor===!0&&lt.colorTexture===null||lt.isBatchedMesh&&Gt.batchingColor===!1&&lt.colorTexture!==null||lt.isInstancedMesh&&Gt.instancing===!1||!lt.isInstancedMesh&&Gt.instancing===!0||lt.isSkinnedMesh&&Gt.skinning===!1||!lt.isSkinnedMesh&&Gt.skinning===!0||lt.isInstancedMesh&&Gt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Gt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Gt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Gt.instancingMorph===!1&&lt.morphTexture!==null||Gt.envMap!==Ot||mt.fog===!0&&Gt.fog!==Tt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ft.numPlanes||Gt.numIntersection!==ft.numIntersection)||Gt.vertexAlphas!==Xt||Gt.vertexTangents!==Yt||Gt.morphTargets!==Ht||Gt.morphNormals!==ee||Gt.morphColors!==ce||Gt.toneMapping!==Se||Gt.morphTargetsCount!==de)&&(ne=!0):(ne=!0,Gt.__version=mt.version);let hn=Gt.currentProgram;ne===!0&&(hn=bo(mt,at,lt));let ys=!1,un=!1,br=!1;const Me=hn.getUniforms(),_n=Gt.uniforms;if(G.useProgram(hn.program)&&(ys=!0,un=!0,br=!0),mt.id!==b&&(b=mt.id,un=!0),ys||S!==D){G.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Me.setValue(v,"projectionMatrix",D.projectionMatrix),Me.setValue(v,"viewMatrix",D.matrixWorldInverse);const rn=Me.map.cameraPosition;rn!==void 0&&rn.setValue(v,ct.setFromMatrixPosition(D.matrixWorld)),B.logarithmicDepthBuffer&&Me.setValue(v,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&Me.setValue(v,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,un=!0,br=!0)}if(lt.isSkinnedMesh){Me.setOptional(v,lt,"bindMatrix"),Me.setOptional(v,lt,"bindMatrixInverse");const Ke=lt.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Me.setValue(v,"boneTexture",Ke.boneTexture,j))}lt.isBatchedMesh&&(Me.setOptional(v,lt,"batchingTexture"),Me.setValue(v,"batchingTexture",lt._matricesTexture,j),Me.setOptional(v,lt,"batchingIdTexture"),Me.setValue(v,"batchingIdTexture",lt._indirectTexture,j),Me.setOptional(v,lt,"batchingColorTexture"),lt._colorsTexture!==null&&Me.setValue(v,"batchingColorTexture",lt._colorsTexture,j));const vn=pt.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&gt.update(lt,pt,hn),(un||Gt.receiveShadow!==lt.receiveShadow)&&(Gt.receiveShadow=lt.receiveShadow,Me.setValue(v,"receiveShadow",lt.receiveShadow)),mt.isMeshGouraudMaterial&&mt.envMap!==null&&(_n.envMap.value=Ot,_n.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),mt.isMeshStandardMaterial&&mt.envMap===null&&at.environment!==null&&(_n.envMapIntensity.value=at.environmentIntensity),un&&(Me.setValue(v,"toneMappingExposure",x.toneMappingExposure),Gt.needsLights&&Pd(_n,br),Tt&&mt.fog===!0&&ut.refreshFogUniforms(_n,Tt),ut.refreshMaterialUniforms(_n,mt,tt,it,f.state.transmissionRenderTarget[D.id]),pa.upload(v,Rh(Gt),_n,j)),mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(pa.upload(v,Rh(Gt),_n,j),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&Me.setValue(v,"center",lt.center),Me.setValue(v,"modelViewMatrix",lt.modelViewMatrix),Me.setValue(v,"normalMatrix",lt.normalMatrix),Me.setValue(v,"modelMatrix",lt.matrixWorld),mt.isShaderMaterial||mt.isRawShaderMaterial){const Ke=mt.uniformsGroups;for(let rn=0,za=Ke.length;rn<za;rn++){const $i=Ke[rn];qt.update($i,hn),qt.bind($i,hn)}}return hn}function Pd(D,at){D.ambientLightColor.needsUpdate=at,D.lightProbe.needsUpdate=at,D.directionalLights.needsUpdate=at,D.directionalLightShadows.needsUpdate=at,D.pointLights.needsUpdate=at,D.pointLightShadows.needsUpdate=at,D.spotLights.needsUpdate=at,D.spotLightShadows.needsUpdate=at,D.rectAreaLights.needsUpdate=at,D.hemisphereLights.needsUpdate=at}function Ld(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(D,at,pt){const mt=F.get(D);mt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,mt.__autoAllocateDepthBuffer===!1&&(mt.__useRenderToTexture=!1),F.get(D.texture).__webglTexture=at,F.get(D.depthTexture).__webglTexture=mt.__autoAllocateDepthBuffer?void 0:pt,mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,at){const pt=F.get(D);pt.__webglFramebuffer=at,pt.__useDefaultFramebuffer=at===void 0};const Dd=v.createFramebuffer();this.setRenderTarget=function(D,at=0,pt=0){I=D,C=at,A=pt;let mt=!0,lt=null,Tt=!1,It=!1;if(D){const Ot=F.get(D);if(Ot.__useDefaultFramebuffer!==void 0)G.bindFramebuffer(v.FRAMEBUFFER,null),mt=!1;else if(Ot.__webglFramebuffer===void 0)j.setupRenderTarget(D);else if(Ot.__hasExternalTextures)j.rebindTextures(D,F.get(D.texture).__webglTexture,F.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const Ht=D.depthTexture;if(Ot.__boundDepthTexture!==Ht){if(Ht!==null&&F.has(Ht)&&(D.width!==Ht.image.width||D.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(D)}}const Xt=D.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(It=!0);const Yt=F.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Yt[at])?lt=Yt[at][pt]:lt=Yt[at],Tt=!0):D.samples>0&&j.useMultisampledRTT(D)===!1?lt=F.get(D).__webglMultisampledFramebuffer:Array.isArray(Yt)?lt=Yt[pt]:lt=Yt,U.copy(D.viewport),z.copy(D.scissor),W=D.scissorTest}else U.copy(_t).multiplyScalar(tt).floor(),z.copy(wt).multiplyScalar(tt).floor(),W=Pt;if(pt!==0&&(lt=Dd),G.bindFramebuffer(v.FRAMEBUFFER,lt)&&mt&&G.drawBuffers(D,lt),G.viewport(U),G.scissor(z),G.setScissorTest(W),Tt){const Ot=F.get(D.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot.__webglTexture,pt)}else if(It){const Ot=at;for(let Xt=0;Xt<D.textures.length;Xt++){const Yt=F.get(D.textures[Xt]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+Xt,Yt.__webglTexture,pt,Ot)}}else if(D!==null&&pt!==0){const Ot=F.get(D.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Ot.__webglTexture,pt)}b=-1},this.readRenderTargetPixels=function(D,at,pt,mt,lt,Tt,It,zt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=F.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(Ot=Ot[It]),Ot){G.bindFramebuffer(v.FRAMEBUFFER,Ot);try{const Xt=D.textures[zt],Yt=Xt.format,Ht=Xt.type;if(!B.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}at>=0&&at<=D.width-mt&&pt>=0&&pt<=D.height-lt&&(D.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+zt),v.readPixels(at,pt,mt,lt,Bt.convert(Yt),Bt.convert(Ht),Tt))}finally{const Xt=I!==null?F.get(I).__webglFramebuffer:null;G.bindFramebuffer(v.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(D,at,pt,mt,lt,Tt,It,zt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=F.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&It!==void 0&&(Ot=Ot[It]),Ot)if(at>=0&&at<=D.width-mt&&pt>=0&&pt<=D.height-lt){G.bindFramebuffer(v.FRAMEBUFFER,Ot);const Xt=D.textures[zt],Yt=Xt.format,Ht=Xt.type;if(!B.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,ee),v.bufferData(v.PIXEL_PACK_BUFFER,Tt.byteLength,v.STREAM_READ),D.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+zt),v.readPixels(at,pt,mt,lt,Bt.convert(Yt),Bt.convert(Ht),0);const ce=I!==null?F.get(I).__webglFramebuffer:null;G.bindFramebuffer(v.FRAMEBUFFER,ce);const Se=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Z0(v,Se,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,ee),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,Tt),v.deleteBuffer(ee),v.deleteSync(Se),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,at=null,pt=0){const mt=Math.pow(2,-pt),lt=Math.floor(D.image.width*mt),Tt=Math.floor(D.image.height*mt),It=at!==null?at.x:0,zt=at!==null?at.y:0;j.setTexture2D(D,0),v.copyTexSubImage2D(v.TEXTURE_2D,pt,0,0,It,zt,lt,Tt),G.unbindTexture()};const Id=v.createFramebuffer(),Ud=v.createFramebuffer();this.copyTextureToTexture=function(D,at,pt=null,mt=null,lt=0,Tt=null){Tt===null&&(lt!==0?(ao("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=lt,lt=0):Tt=0);let It,zt,Ot,Xt,Yt,Ht,ee,ce,Se;const ge=D.isCompressedTexture?D.mipmaps[Tt]:D.image;if(pt!==null)It=pt.max.x-pt.min.x,zt=pt.max.y-pt.min.y,Ot=pt.isBox3?pt.max.z-pt.min.z:1,Xt=pt.min.x,Yt=pt.min.y,Ht=pt.isBox3?pt.min.z:0;else{const vn=Math.pow(2,-lt);It=Math.floor(ge.width*vn),zt=Math.floor(ge.height*vn),D.isDataArrayTexture?Ot=ge.depth:D.isData3DTexture?Ot=Math.floor(ge.depth*vn):Ot=1,Xt=0,Yt=0,Ht=0}mt!==null?(ee=mt.x,ce=mt.y,Se=mt.z):(ee=0,ce=0,Se=0);const de=Bt.convert(at.format),Gt=Bt.convert(at.type);let xe;at.isData3DTexture?(j.setTexture3D(at,0),xe=v.TEXTURE_3D):at.isDataArrayTexture||at.isCompressedArrayTexture?(j.setTexture2DArray(at,0),xe=v.TEXTURE_2D_ARRAY):(j.setTexture2D(at,0),xe=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,at.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,at.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,at.unpackAlignment);const ne=v.getParameter(v.UNPACK_ROW_LENGTH),hn=v.getParameter(v.UNPACK_IMAGE_HEIGHT),ys=v.getParameter(v.UNPACK_SKIP_PIXELS),un=v.getParameter(v.UNPACK_SKIP_ROWS),br=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,ge.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ge.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Xt),v.pixelStorei(v.UNPACK_SKIP_ROWS,Yt),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Ht);const Me=D.isDataArrayTexture||D.isData3DTexture,_n=at.isDataArrayTexture||at.isData3DTexture;if(D.isDepthTexture){const vn=F.get(D),Ke=F.get(at),rn=F.get(vn.__renderTarget),za=F.get(Ke.__renderTarget);G.bindFramebuffer(v.READ_FRAMEBUFFER,rn.__webglFramebuffer),G.bindFramebuffer(v.DRAW_FRAMEBUFFER,za.__webglFramebuffer);for(let $i=0;$i<Ot;$i++)Me&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,F.get(D).__webglTexture,lt,Ht+$i),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,F.get(at).__webglTexture,Tt,Se+$i)),v.blitFramebuffer(Xt,Yt,It,zt,ee,ce,It,zt,v.DEPTH_BUFFER_BIT,v.NEAREST);G.bindFramebuffer(v.READ_FRAMEBUFFER,null),G.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(lt!==0||D.isRenderTargetTexture||F.has(D)){const vn=F.get(D),Ke=F.get(at);G.bindFramebuffer(v.READ_FRAMEBUFFER,Id),G.bindFramebuffer(v.DRAW_FRAMEBUFFER,Ud);for(let rn=0;rn<Ot;rn++)Me?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,vn.__webglTexture,lt,Ht+rn):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,vn.__webglTexture,lt),_n?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Ke.__webglTexture,Tt,Se+rn):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Ke.__webglTexture,Tt),lt!==0?v.blitFramebuffer(Xt,Yt,It,zt,ee,ce,It,zt,v.COLOR_BUFFER_BIT,v.NEAREST):_n?v.copyTexSubImage3D(xe,Tt,ee,ce,Se+rn,Xt,Yt,It,zt):v.copyTexSubImage2D(xe,Tt,ee,ce,Xt,Yt,It,zt);G.bindFramebuffer(v.READ_FRAMEBUFFER,null),G.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else _n?D.isDataTexture||D.isData3DTexture?v.texSubImage3D(xe,Tt,ee,ce,Se,It,zt,Ot,de,Gt,ge.data):at.isCompressedArrayTexture?v.compressedTexSubImage3D(xe,Tt,ee,ce,Se,It,zt,Ot,de,ge.data):v.texSubImage3D(xe,Tt,ee,ce,Se,It,zt,Ot,de,Gt,ge):D.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,Tt,ee,ce,It,zt,de,Gt,ge.data):D.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,Tt,ee,ce,ge.width,ge.height,de,ge.data):v.texSubImage2D(v.TEXTURE_2D,Tt,ee,ce,It,zt,de,Gt,ge);v.pixelStorei(v.UNPACK_ROW_LENGTH,ne),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,hn),v.pixelStorei(v.UNPACK_SKIP_PIXELS,ys),v.pixelStorei(v.UNPACK_SKIP_ROWS,un),v.pixelStorei(v.UNPACK_SKIP_IMAGES,br),Tt===0&&at.generateMipmaps&&v.generateMipmap(xe),G.unbindTexture()},this.initRenderTarget=function(D){F.get(D).__webglFramebuffer===void 0&&j.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?j.setTextureCube(D,0):D.isData3DTexture?j.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?j.setTexture2DArray(D,0):j.setTexture2D(D,0),G.unbindTexture()},this.resetState=function(){C=0,A=0,I=null,G.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const nr={plank:"Планкен",siding:"Сайдинг",brick:"Хауберк",timber:"Имитация бруса",metal:"Профлист",seam:"Фальц",stone:"Камень",pvc:"ПВХ",perforated:"С перфорацией",smooth:"Без перфорации",shingle:"Гибкая черепица",tile:"Металлочерепица"},bl=[["Сосна","#edcc9d"],["Золотой дуб","#d99654"],["Лиственница","#c37c45"],["Тик","#ad6036"],["Орех","#865035"],["Венге","#4f362e"],["Белёный дуб","#e7dfd1"],["Песочный","#c3ae91"],["Серый дуб","#9e917f"],["Палисандр","#74402e"],["Графит","#48494a"],["Чёрный","#2a2827"]],Hs=[["Белый","#f5f4ed"],["Слоновая кость","#e4d7ba"],["Серебристый","#a4aaad"],["Серый","#6e7578"],["Антрацит","#393e44"],["Чёрный","#212328"],["Шоколад","#523932"],["Красное вино","#6b2935"],["Терракота","#a9492f"],["Мох","#355444"],["Синий","#344e65"],["Бежевый","#b39978"]],xr={plank:bl,timber:bl,metal:Hs,seam:Hs,shingle:Hs,tile:Hs,siding:[["Пломбир","#f6f1e4"],["Сливки","#ebd6b1"],["Карамель","#c2a67d"],["Капучино","#997660"],["Каштан","#684234"],["Графит","#47484a"],["Облако","#d3d5d3"],["Дымка","#a5aba9"],["Халва","#c7b9aa"],["Фисташка","#a2ac85"],["Олива","#647062"],["Голубика","#627c8d"],["Брусника","#b02e30"],["Индиго","#344e7d"],["Морская волна","#238d86"],["Солнце","#e4bc45"],["Тыква","#c55c2b"],["Лазурь","#3b8cc2"]],brick:[["Песчаный кирпич","#d3ae80"],["Терракотовый кирпич","#b77553"],["Баварский кирпич","#985137"],["Красный кирпич","#9b432f"],["Обожжённый кирпич","#743e34"],["Кирпич мокко","#604137"],["Белый кирпич","#e2dfd8"],["Мраморный кирпич","#beb3a4"],["Бежевый кирпич","#ba9379"],["Серый кирпич","#959595"],["Графитовый кирпич","#545052"],["Кирпич антрацит","#363739"]],stone:[["Известняк","#d9caba"],["Песчаник","#b19b7f"],["Серый камень","#868380"],["Сланец","#5f5e5e"],["Гранит","#49474a"],["Базальт","#343334"]],pvc:[["Белый","#f8f8f3"],["Светло-серый","#abadaf"],["Серый","#707376"],["Антрацит","#35393b"],["Чёрный","#1d1f24"],["Шоколад","#49332d"],...bl.slice(0,6)],perforated:Hs,smooth:Hs},Ac={facade:{title:"Фасад",icon:"facade"},roof:{title:"Кровля",icon:"roof",choices:["metal","seam","shingle","tile"]},windows:{title:"Окна",icon:"windows",choices:["pvc"],color:"Ламинация рам"},soffits:{title:"Софиты",icon:"soffits",choices:["perforated","smooth","plank"],color:"Цвет подшивки"},base:{title:"Цоколь",icon:"base",choices:["stone","brick"]},porch:{title:"Крыльцо",icon:"porch",choices:["timber"],color:"Цвет дерева"}},Cc={front:{title:"Фронтоны",choices:["plank","siding","brick","timber"]},side:{title:"Боковые стены",choices:["metal","siding","brick","timber"]}},Fi={front:["plank",1],side:["metal",4],uniform:!1,roof:["metal",4],windows:["pvc",3],soffits:["plank",1],base:["stone",2],porch:["timber",1],guard:!0,rail:!0,trim:!1},Qv={plank:1,siding:0,brick:2,timber:1,metal:4,seam:4,shingle:4,tile:4,stone:2,perforated:0,smooth:0};function Mr(n){return n.uniform==="side"?{...n,front:n.side}:{...n,side:n.uniform?n.front:n.side}}const ls=([n,t])=>xr[n][t][0],Zn=([n,t])=>xr[n][t][1];function ed(n,t){const e=Mr(n),i=s=>nr[s[0]]+" · "+ls(s);return[[t.zones?.front||"Фронтоны",i(e.front)],[t.zones?.side||(t.inserts?"Боковые стены и вставки":"Боковые стены"),i(e.side)],["Кровля",i(e.roof)],["Снегозадержатели",e.guard?"Есть":"Нет"],["Ламинация окон",ls(e.windows)],["Наличники",e.trim?"В цвет окон":t.trim],["Софиты",i(e.soffits)],["Цоколь",i(e.base)],[e.carport==null?"Крыльцо":"Крыльцо и терраса",ls(e.porch)],[e.carport==null?"Ограждение крыльца":"Перила у ступеней",e.rail?"Есть":"Нет"],...e.carport==null?[]:[["Навес для автомобиля",e.carport?"Есть":"Нет"]]]}function ps(n){const t=Object.keys(nr),e=Object.keys(Fi);return n.carport!=null&&e.push("carport"),e.map(i=>{const s=n[i];return i==="uniform"&&s==="side"?2:Array.isArray(s)?t.indexOf(s[0]).toString(36)+s[1].toString(36):Number(s)}).join("")}function tx(n="",t=Fi){const e={...t};let i=0;if(n.length!==ps(t).length||!/^[0-9a-z]+$/.test(n))return null;for(const s in t)if(Array.isArray(t[s])){const r=Object.keys(nr)[parseInt(n[i++],36)],o=parseInt(n[i++],36);if(!(Cc[s]||Ac[s]).choices.includes(r)||!xr[r]?.[o])return null;e[s]=[r,o]}else{if(s==="uniform"&&n[i]==="2"){e[s]="side",i++;continue}if(!"01".includes(n[i]))return null;e[s]=n[i++]==="1"}return e}function yi(n=1234){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function Hn(n,t=n){const e=document.createElement("canvas");return e.width=n,e.height=t,e}const Ur=(n,t,e,i,s=1)=>n.fillStyle="rgba("+[t,e,i,s].join(",")+")";function Vu(n,t,e,i){n.drawImage(t,0,0,n.canvas.width,n.canvas.height);const s=n.getImageData(0,0,n.canvas.width,n.canvas.height),r=s.data;for(let o=0;o<r.length;o+=4){const a=211+(r[o]*.32+r[o+1]*.6+r[o+2]*.08-e)*i;r[o]=r[o+1]=r[o+2]=a}n.putImageData(s,0,0)}function ea(n,t,e){const i=n.getImageData(0,0,n.canvas.width,n.canvas.height),s=i.data;for(let r=0;r<s.length;r+=4){const o=(t()+t()-1)*e;for(let a=0;a<3;a++)s[r+a]+=o}n.putImageData(i,0,0)}function ex(n,t){const i=Hn(1024),s=i.getContext("2d"),r=yi();if(s.fillStyle="#eee",s.fillRect(0,0,1024,1024),n==="plank"||n==="timber"||n==="grain"){if(n==="timber"&&(s.translate(0,1024),s.rotate(-Math.PI/2)),Vu(s,t.wood,101,1.63),n==="grain")return i;const o=1024/16;for(let a=0;a<1024;a+=o){const l=s.createLinearGradient(a,0,a+o,0);l.addColorStop(0,"rgba(24,12,8,.95)"),l.addColorStop(.025,"rgba(40,22,12,.7)"),l.addColorStop(.045,"rgba(68,55,28,.32)"),l.addColorStop(.075,"rgba(68,55,28,.035)"),l.addColorStop(.94,"rgba(68,55,28,0)"),l.addColorStop(.976,"rgba(255,255,255,.52)"),l.addColorStop(1,"rgba(37,25,15,.88)"),Ur(s,60,48,36,r()*.106),s.fillRect(a,0,o,1024),s.fillStyle=l,s.fillRect(a,0,o,1024)}}else if(n==="stone")Vu(s,t.stone,169,1.62);else if(n==="brick"||n==="sand"){const o=n==="sand";s.fillStyle=o?"#c5b9ab":"#514e4a",s.fillRect(0,0,1024,1024);const a=128,l=51.2;for(let c=0;c<20;c++)for(let u=-1;u<8;u++){const h=o?186+r()*66:148+r()*105,m=a*(u+c%2*.5),p=c*l;Ur(s,h+r()*8,h,h-r()*12),s.fillRect(m+1.6,p+2.7,a-3,l-3),Ur(s,255,255,255,.35),s.fillRect(m+1.6,p+l-2,a-3,1.7),Ur(s,0,0,0,.26),s.fillRect(m+1.6,p+2,a-3,3)}ea(s,r,o?86:138)}else if(n==="tile"){for(let o=0;o<13;o++){const a=78.76923076923077,l=o*a,c=s.createLinearGradient(l,0,l+a,0);for(const[u,h]of[[0,"#757575"],[.11,"#fcfcfc"],[.46,"#dedede"],[.76,"#b1b1b1"],[.91,"#878787"],[1,"#686868"]])c.addColorStop(u,h);s.fillStyle=c,s.fillRect(l,0,a+1,1024)}for(let o=0;o<7;o++){const a=o*1024/7,l=s.createLinearGradient(0,a,0,a+1024/7);for(const[c,u]of[[0,"#080808c7"],[.12,"#0808084a"],[.44,"#08080810"],[.95,"#ffffff0d"],[1,"#ffffff45"]])l.addColorStop(c,u);s.fillStyle=l,s.fillRect(0,a,1024,1024/7+1)}ea(s,r,16)}else if(n==="shingle"){s.fillStyle="#504f50",s.fillRect(0,0,1024,1024);for(let l=16;l>=-1;l--)for(let c=-1;c<8;c++){const u=128*(c+(l&1)*.5),h=l*64,m=183+r()*65;s.beginPath(),s.moveTo(u+2,h),s.lineTo(u+128-2,h),s.lineTo(u+128-2,h+64*.68),s.lineTo(u+128*.76,h+64*1.03),s.lineTo(u+128*.24,h+64*1.03),s.lineTo(u+2,h+64*.68),s.closePath(),s.lineWidth=7,s.strokeStyle="#4b4c4e",s.stroke();const p=s.createLinearGradient(u,h,u,h+64);for(const[g,_]of[[0,.5],[.23,.8],[.44,.98],[.92,1],[1,.85]]){const d=Math.round(m*_);p.addColorStop(g,"rgb("+[d,d,d].join(",")+")")}s.fillStyle=p,s.fill()}ea(s,r,96)}else if(n==="siding"){for(let o=0;o<1024;o+=64){const a=s.createLinearGradient(0,o,0,o+64);for(const[l,c]of[[0,"#444"],[.043,"#828282"],[.115,"#bdbdbd"],[.32,"#d9d9d9"],[.94,"#e6e6e6"],[.99,"#fff"],[1,"#eee"]])a.addColorStop(l,c);s.fillStyle=a,s.fillRect(0,o,1024,64)}for(let o=0;o<4700;o++)Ur(s,55,55,52,r()*.064),s.fillRect(r()*1024,r()*1024,r()*170,1)}else{const o=n==="seam",a=o?1024/5:1024/12;for(let l=0;l<Math.round(1024/a);l++){const c=l*a,u=s.createLinearGradient(c,0,c+a,0);for(const[h,m]of[[0,"#676767"],[.04,"#939393"],[.12,"#cdcdcd"],[.65,"#e6e6e6"],[.84,"#e8e8e8"],[.89,"#fafafa"],[.94,"#898989"],[1,"#666"]])u.addColorStop(o?h*.45+(h>.5?.55:0):h,m);if(s.fillStyle=u,s.fillRect(c,0,a+1,1024),n==="perforated"){s.fillStyle="#666";for(let h=0;h<1024;h+=8)for(let m=1;m<11;m++)s.fillRect(c+m*7,h,3,4)}}ea(s,r,13)}return i}async function nd(){const n=new u1,[t,e,i]=await Promise.all(["japanese_cedar_planks","rock_wall_06","pine_picnic"].map(c=>{const u="maps/"+c+".webp";return n.loadAsync(window.BARN_ASSETS?.[u]||"./"+u)})),s={},r={},o=new $e(i);o.colorSpace=nn,o.wrapS=lr,o.needsUpdate=!0;function a(c){if(s[c])return s[c];const u=new Ms(ex(c,{wood:t,stone:e}));return u.wrapS=u.wrapT=lr,u.colorSpace=nn,u.anisotropy=8,s[c]=u,u}function l(c,u=!1){const h=c[0]==="pvc"?c[1]>=6?"grain":"plain":c[0],m=Zn(c),p=h+m+u;if(r[p])return r[p];const g=Hn(u?360:136,u?284:136),_=g.getContext("2d"),{width:d,height:f}=g;if(_.fillStyle=m,_.fillRect(0,0,d,f),h!=="plain"){const y=a(!u&&["plank","timber"].includes(h)?"grain":h).image;_.save(),_.globalCompositeOperation="multiply",_.translate(d/2,f/2),u&&_.rotate(["plank","seam","metal","perforated","smooth"].includes(h)?.34:-.19),!u&&h==="timber"&&_.rotate(Math.PI/2);const x=u?h==="brick"?2.28:h==="seam"?1.68:3.58:h==="brick"?2.05:["siding","seam","metal","perforated","smooth"].includes(h)?4.5:h==="stone"?2:3.8;_.drawImage(y,-d*x*.43,-d*x*.62,d*x,d*x),_.restore()}const M=_.createLinearGradient(0,0,d,f);return M.addColorStop(0,"rgba(255,255,255,.2)"),M.addColorStop(.6,"rgba(255,255,255,.026)"),M.addColorStop(1,"rgba(0,0,0,.08)"),_.fillStyle=M,_.fillRect(0,0,d,f),r[p]=g.toDataURL("image/webp",.94)}return{map:a,panorama:o,swatch:l}}function nx(n){const t=Hn(240,680),e=t.getContext("2d"),i=yi(n);e.translate(120,4),e.rotate((i()-.5)*.021),e.beginPath(),e.moveTo(0,0),e.lineTo(3.2,680),e.lineTo(-3.2,680),e.fill(),e.lineCap="round";const s=.71+i()*.28;for(let r=10;r<625;r+=3+i()*6){const o=i()>.5?1:-1,a=o*s*(Math.min(96,Math.pow(r/620,.7)*122)+3)*(.26+i()*.78),l=Math.abs(a)*(.09+i()*.68);e.beginPath();for(let c=0;c<11;c++){const u=c*.1,h=a*u,m=r+l*u-7*Math.pow(u,6),p=(1.16-u)*Math.min(28,r*.25);e.moveTo(h,m),e.lineTo(h-a*.106,m-l*.1+2);for(let g=0;g<5;g++){const _=(.3+i()*.8)*p,d=h+o*i()*_,f=m+(i()-.35)*_;e.moveTo(h,m),e.lineTo(d,f),e.lineTo(d+o*(1+i()*5),f-i()*8)}}e.lineWidth=.85+i()*1.6,e.stroke()}return t}let Sl,Gu;function ix(){const n=Hn(220),t=n.getContext("2d"),e=t.createImageData(220,220),i=yi(42);for(let s=0;s<e.data.length;s+=4){const r=i()>.5?255:0;e.data[s]=e.data[s+1]=e.data[s+2]=r,e.data[s+3]=i()*9}return t.putImageData(e,0,0),n}function Ia(n,t,e,{bg:i=0,winter:s=!1}={}){const r=n.width,o=n.height;if(!r||!o||t<=0)return;const a=n.getContext("2d"),l=yi(2205),c=M=>{const y=a.createLinearGradient(0,0,0,o);for(const[x,T]of M)y.addColorStop(x,T);a.fillStyle=y,a.fillRect(0,0,r,o)},u=(M,y,x,T,C,A)=>{a.save(),a.translate(M,y),a.scale(C,A);const I=a.createRadialGradient(0,0,0,0,0,1);I.addColorStop(0,"rgba("+x+","+T+")"),I.addColorStop(1,"rgba("+x+",0)"),a.fillStyle=I,a.fillRect(-1,-1,2,2),a.restore()};if(c(e?[[0,"#1c344f"],[.25,"#537599"],[.45,"#d7a29a"],[.59,"#ffcb94"],[1,"#42556b"]]:[[0,"#d8e9ef"],[.3,"#edf4f3"],[.54,"#fff9e9"],[1,"#e1e5df"]]),i===3){c(e?[[0,"#1b2b44"],[.56,"#465970"],[1,"#192b43"]]:[[0,s?"#dce7f1":"#eeefec"],[.51,"#ffffff"],[1,s?"#e9f2fb":"#e3e5e0"]]);return}s&&!e&&c([[0,"#cadff1"],[.5,"#fcfdff"],[1,"#d7e7f3"]]);const h=yi(782);if(e){for(let M=0;M<165;M++)a.fillStyle="rgba(255,255,255,"+h()*.65+")",a.beginPath(),a.arc(h()*r,h()*o*.31,h()*o*.0013,0,Math.PI*2),a.fill();u(t*.79,o*.235,"255,236,198",.36,o*.105,o*.105),a.fillStyle="#fffae5",a.beginPath(),a.arc(t*.79,o*.235,o*.024,0,Math.PI*2),a.fill()}else{u(t*.12,o*.31,"255,252,238",.94,o*.58,o*.52);for(let M=0;M<42;M++){const y=h()*r,x=(.04+h()*.32)*o;for(let T=0;T<6;T++)u(y+h()*.12*r,x+h()*.045*o,"255,255,255",.24,o*(.04+h()*.15),o*(.012+h()*.031))}a.fillStyle="#486264b3";for(const[M,y,x,T]of[[.745,.219,.87,-.1],[.782,.186,1.08,-.32],[.812,.229,.67,.2],[.851,.206,.49,-.13]]){const C=x*Math.min(t*.0011,o*.0013);a.save(),a.translate(t*M,o*y),a.rotate(T),a.scale(C,C),a.beginPath(),a.moveTo(-12,-5),a.quadraticCurveTo(-3,-4,-.3,0),a.quadraticCurveTo(4,-4.7,12,-4),a.quadraticCurveTo(4,-3,.4,2.4),a.quadraticCurveTo(-5,-3,-12,-5),a.fill(),a.restore()}}const m=e?["#817785","#646377","#434e67","#253950","#162c40"]:["#c4d5d3","#aac2bd","#91b0a7","#709588","#446f62"];s&&!e&&m.splice(0,5,"#b3cde4","#9bb9cc","#7499b0","#62899a","#416777"),Sl??=Array.from({length:7},(M,y)=>nx(375+y*79));const p=Hn(r,o),g=p.getContext("2d"),_=Math.max(48,Math.min(o,t*1.03)),d=(M,y,x)=>{const T=Sl[Math.floor(l()*Sl.length)],C=x*(.23+l()*.134);g.drawImage(T,M-C/2,y-x,C,x)};if(i===1){const M=[[-.16,.5],[.015,.344],[.085,.25],[.152,.336],[.232,.292],[.35,.49],[.55,.378],[.72,.445],[.885,.262],[.936,.32],[1.025,.22],[1.32,.47],[1.6,.27],[2,.45]];for(let y=1;y<M.length;y++){const[x,T]=M[y-1],[C,A]=M[y],I=x*t,b=C*t,S=A>T;a.beginPath(),a.moveTo(I,o*.66);for(let U=0;U<=32;U++)a.lineTo(I+(b-I)*U/32,(T+(A-T)*U/32+l()*.009)*o);a.lineTo(b,o*.66),a.fillStyle=e?S?"#485671":"#687894":S?"#99b1bc":"#b8cbd1",a.fill(),a.save(),a.clip(),a.beginPath(),a.moveTo(I,0),a.lineTo(b,0);for(let U=20;U>=0;U--){const z=(s?.383:.32)+l()*.039;a.lineTo(I+(b-I)*U/20,z*o)}a.fillStyle=e?"#b8b8cb":S?"#d4e4ee":"#f9fcff",a.fill(),a.restore()}}for(let M=0;M<m.length;M++){if(g.clearRect(0,0,r,o),M<3||i===2){const y=x=>{const T=x/_;return i===2?(.418+M*.02)*o-_*(.022*Math.cos(T*11+M)+.02*Math.sin(T*19+M)):(.45+M*.055)*o-_*(.064*Math.cos(T*6.8+M*2)+.025*Math.cos(T*14+M)+.008*Math.sin(T*29+M)+.003*Math.cos(T*65))};g.beginPath(),g.moveTo(0,o);for(let x=0;x<r+4;x+=3)g.lineTo(x,y(x)+l()*3);g.lineTo(r,o),g.fill();for(let x=0;x<r;x+=_*(.001+M*.002)){const T=_*(i===2?.014+M*.012:.016+M*M*.024)*(.22+l()*.83);d(x,y(x)+T*.24,T)}}else{for(let y=-_*.06;y<r+_*.1;y+=_*(.008+l()*.028)){const T=(.09+(.11+.165*Math.pow(Math.abs(1-Math.min(1,y/t)*2),2))*(M===4?1.12:.9))*(.5+l()*.63);d(y,o*(.659+l()*.038),_*T*(i===1?.59:1))}if(M===4)for(const[y,x]of[[.025,.355],[.074,.29],[.953,.325],[.99,.406]])d(y*t,.676*o,_*x*(i===1?.58:1))}if(g.globalCompositeOperation="source-in",s){const y=g.createLinearGradient(0,o*.27,0,o*.62);y.addColorStop(0,e?"#9caec9":"#f5fbff"),y.addColorStop(.4,e?"#7086a5":"#c6d9e8"),y.addColorStop(.88,m[M]),g.fillStyle=y}else g.fillStyle=m[M];g.fillRect(0,0,r,o),g.globalCompositeOperation="source-over",a.globalAlpha=[.46,.56,.63,.61,.72][M],a.drawImage(p,0,0),a.globalAlpha=1,M===2&&u(t*.05,o*.5,e?"255,205,186":"255,255,239",.55,_*.85,o*.21)}if(i===2){const M=Math.round(o*.498);a.save(),a.translate(0,M*2),a.scale(1,-1),a.drawImage(n,0,0,r,M,0,0,r,M),a.restore(),a.fillStyle=e?"#49608299":s?"#cbdeedcc":"#6aaaca8f",a.fillRect(0,M,r,o-M);for(let y=0;y<690;y++)a.fillStyle="rgba(255,255,255,"+l()*.48+")",a.fillRect(l()*r,M+l()*o*.12,l()*r*.052,.4+l()*1.7)}const f=s?e?"94,119,150":"247,251,255":e?"56,73,91":"236,239,231";if(c([[0,"transparent"],[.41,"rgba("+f+",0)"],[.55,"rgba("+f+",.26)"],[.637,"rgba("+f+",.95)"],[.68,"rgb("+f+")"],[1,s?e?"#3b4e6c":"#d9e7f1":e?"#1e2b40":"#dfe5dc"]]),u(t*.5,o*.76,e?"194,170,152":"255,253,244",e?.29:.95,t*.76,o*.48),s)for(let M=0;M<560;M++)a.fillStyle="rgba(255,255,255,"+(.34+l()*.59)+")",a.beginPath(),a.arc(l()*r,l()*o*.84,Math.max(.4,l()*_*.003),0,Math.PI*2),a.fill();Gu??=ix(),a.fillStyle=a.createPattern(Gu,"repeat"),a.fillRect(0,0,r,o)}function sx(n,t){let e=!1,i=0,s=0,r=!1;function o(){if(!t.clientWidth||!t.clientHeight)return;const l=Math.min(2,1800/t.clientWidth,1450/t.clientHeight);n.width=Math.round(n.clientWidth*l),n.height=Math.round(n.clientHeight*l),Ia(n,t.clientWidth*l,e,{bg:s,winter:r})}return new ResizeObserver(()=>{cancelAnimationFrame(i),i=requestAnimationFrame(o)}).observe(t),(l,c)=>{e===l&&c.bg===s&&r===c.winter||(e=l,s=c.bg,r=c.winter,o())}}const Bi={X:["Комната","#f7eedc"],A:["Спальня","#f6e5d6"],O:["Кухня-гостиная","#f4e3bf"],L:["Гостиная","#f7ebcb"],K:["Кухня","#e3ebd2"],H:["Холл","#eef1e8"],I:["Прихожая","#e5ece5"],T:["Тамбур","#e5ece5"],W:["Санузел","#d9ebf6"],Q:["Ванная","#cbe3f4"],G:["Гардеробная","#ebe2f4"],P:["Кладовая","#ebe4dc"],N:["Кабинет","#dce9e6"],M:["Котельная","#d4e7e2"],U:["Постирочная","#daedef"],R:["Гараж","#e4e6ed"],S:["Лестница","#ecece9"],J:["Детская","#f2dfe5"],Z:["Столовая","#f5e5bb"],F:["Мастерская","#e3e1ef"],B:["Сауна","#edd9c4"]},rx={C:"A",D:"A",E:"A",V:"A",Y:"X",w:"W",h:"H",g:"G",t:"T",p:"P",n:"N",m:"M",l:"L",q:"Q"},Rt=(n,t,e)=>[n,t,e.split(" ")],Wu=(n,t,e,i)=>Rt([t,e,n],[245,355,i,600],"OSK OHK OHW OTW"),Xu=(n,t,e,i=600)=>Rt([t,e,n],[Math.round(i*.44),Math.round(i*.65),i],"XSY XHY XWY"),qu=Rt([450,660,950],[220,260,390,600,800],"KSW KHW LHA LTA L.."),Yu=Rt([450,660,950],[210,285,340,455,600,800],"ASW AHW AHD CHD CPD C.."),ox=Rt([330,530,600,830,1200],[275,390,500,680,800],"AWwMO AHHHO CHHHO CTDDO CTDDO"),ju=n=>Rt([300,600],[Math.round(n*.47),n-135,n],"LK LX TX"),$u=Rt([285,380,530,590,800],[300,410,505,700],"AACCC DHHWW DHHSS DHHSS"),ax={svoi:[Rt([340,550,900],[195,300,410,600],"XWO XHO YHO YTO")],sapfir:[Rt([195,300,410,800],[295,340,440,650,800],"WHSK WHSL WHLL TTLL ..LL"),Rt([200,300,420,800],[220,450,670,800],"WWSA CHHA CCDD ..DD")],individual:[Rt([375,640,820,1200],[300,410,600],"KLLA CLLD CWID")],timba:[Rt([200,310,450,620,650,900],[290,480,750,900],"MMWWAA TTTHSS .OOOOO .OOO.."),Rt([200,320,450,600,650,900],[300,500,700,795,900],"AACCCC WWHHSS GDDDDD .DDDDD .DDD..")],dachnik64:[Rt([400],[400],"X")],family6:[Rt([410,610,870,935,1220,1520],[375,395,510,580,740,950],"LLAACD LLHHHD LLHHHD KMTWEE KMTWEE KMTwEE")],bordomini:[Rt([245,270,420,750],[375,565,750],"KKLL SHHA WWTA"),Rt([185,300,420,750],[375,565,750],"AACC SHHD WWWD")],barn798:[Rt([215,350,410,620,700],[380,520,610,770,980],"KLLLL WHHHS WHSSS TTAAA MMAAA"),Rt([215,280,410,700],[390,610,980],"AACC WHHS GDDD")],bordo:[Rt([300,490,630,680,850],[380,590,650,800],"LLKKK ASHHW ASTTM ASTTM"),Rt([310,440,520,655,850],[380,520,600,800],"AACCC DHHHW DSHHW DSSww")],barn68:[Wu(800,300,500,450),Xu(800,300,500,480)],forester:[Rt([200,350,400,605,650,950],[220,340,610,870],"AAWWCC AAHHCC TLLLLK .LLLL.")],barn611:[Rt([335,550,900],[180,300,410,600],"XWO XHO YHO YTO")],lubimy4:[qu,Yu],cozymini:[Rt([400,480,580,800],[230,275,345,500,700],"ATTM AHHM AHHW OOOW OOOS"),$u],stupino:[Rt([280,500,610,900],[100,165,245,400,500,700,800],".TTM OTTM OTTW OSHW LSHA LLLA .LL."),Rt([280,500,610,900],[120,180,330,600,700],"AHHW ASHW ASHC ADDC .DD.")],forester2:[Rt([220,340,760,885,1100],[290,500,800,960],"MWAAC TLLHw KLLDD ..L..")],elba:[Rt([225,295,415,515,800],[325,540,900],"MMWAA TTHSS OOOOO"),Rt([280,400,510,800],[345,555,900],"AACC WHHS DDEE")],garage:[Rt([350,575,795,1250,1700],[305,500,800,1e3],"KSMAR KLLAR WLLTR .LL.."),Rt([350,575,795,1250],[300,400,510,800,1e3],"ASGC AHHC AHHD WHHD .NN.")],barnfamily:[Rt([360,570,630,880,1200],[260,450,520,800],"AWMMO AHHHO CHDDO CTDDO")],comfort:[Rt([400,570,800],[315,650,800],"KAA LHW L..")],family5:[Rt([440,650,820,1e3,1200],[380,540,900],"LAACC LHHHW KMwTD")],comfort3:[Rt([460,605,650,1e3],[215,375,610,760],"KWWA KHHA LTHC L...")],cozy2:[Rt([255,340,520,800],[345,550,750,900],"LLLK SHHW AATM AA.."),Rt([255,340,520,800],[345,550,750,900],"AACC SHHG DDHW DD..")],dachnik66:[Rt([165,310,600],[265,440,600],"KKL WHL HH.")],ruza:[Rt([350,570,790,1150],[180,275,465,690,900],"MSWA KSWA KLLA KLLT .LL."),Rt([350,560,790,1150],[230,355,700,900],"ASWC AHHC GHHD .HH.")],family3:[ox],timbaxl:[Rt([195,310,445,575,640,890],[335,565,800,865,1015],"MWWAAA TTHSSS TOOOOO .OOOOO .OOO.."),Rt([195,310,445,575,640,890],[345,565,800,865,1015],"AAACCC WWHSSS QDDGGG .DDGGG .DD...")],lubimy:[Rt([370,555,840],[250,490,600],"KSW LHX L.."),Rt([385,565,840],[220,290,410,515,600],"ASC AHC DHC DPC D..")],comfort4:[Rt([295,415,435,675,850,1e3],[350,570,765,1050],"AAACC. WHHHT. MMMLLL KKKLLL")],house68:[Rt([175,310,410,600],[410,545,620,660,800],"KKAA WHHS MHHS MHHH MM.."),Rt([175,300,410,600],[400,570,800],"AACC WHHS DDDD")],svetly:[Rt([320,400,525,650,725,1100],[240,345,420,515,575,750],"LLWwAA LLHHHA KGGHHC KGGTHC KMMTTC KMMTTC")],ruzamini:[Rt([300,500,700,1e3],[240,405,600,750],"ASWO ALLO TLLO .LL."),Rt([300,495,700,1e3],[235,440,620],"ASWC AHHC G..g")],lubimy3:[qu,Yu],familymini:[Rt([350,510,650,1e3],[190,390,470,750],"AWWO AHHO CHHO CTMO")],family7:[Rt([390,650,720,945,1100,1380],[270,315,500,620,870,950,1100],".OOOAA ROOOAA RMMOGW RCCHHW RCCTTD .CCTTD .CC..D")],dachnik68:[ju(600)],barn609:[Rt([170,475,515,813],[125,300,609],"TWWX OOOX OOOY")],favorit:[Rt([425,580,680,850,970],[320,590,665,900],"OAAA. OHHHH OHHH. MWWT."),Rt([425,580,850,970],[315,440,460,590,690,900],"AAC. AHSS AHSS DHHH DHN. DWN.")],comfort2:[Rt([335,400,575,900],[180,305,420,605,750],"KKWA KKHA LLHC LLTC LL..")],sirius:[Rt([300,500,1e3],[160,300],"XWO XTO")],viking:[Rt([210,345,400,500,690,800],[440,625,950],"KKLLLL SHHHT. MWWAA."),Rt([220,310,380,510,700,800],[435,625,950],"AACCCC SHHHP. WWDDD.")],barn795:[Rt([235,310,500,700],[375,570,800,950],"LLLK SHHW AATM AA.."),Rt([235,310,350,500,700],[375,570,800,950],"XXYYY SHHHW DDDDP DD...")],ruza2:[Rt([185,350,565,790,1150],[300,330,440,680,880],"MISWA MKLLA KKLLA KKLLT ..LL."),Rt([350,555,790,1150],[230,355,475,700,900],"ASWC AHHC AHHD GEED .EE.")],lubimy2:[Rt([390,590,900],[245,380,540,650],"KSW LHA LTA L.."),Rt([390,590,900],[240,315,425,550,650],"ASC AHC DHC DPC D..")],family4:[Rt([335,455,565,645,750,990,1500],[265,405,440,595,810],"AWWwMKK AHHHHHL CHGGDDL CHGGDDL CTGGDDL")],greymini:[Rt([365,610,640,790,1200],[335,405,480,655,715,860],"ACCCO AHHHO DHHHO DWWTO DwwTO DwwTM")],dachnik65:[Rt([290,500],[245,400],"XK XH")],barn59:[Rt([300,570,690,900],[295,500],"OXYY OHHW")],family1:[Rt([320,450,530,650,740,1050],[290,435,750],"AMWWKK AHHHLL CCTTLL")],grey:[Rt([280,390,555,595,815,1e3,1060,1160,1450],[365,565,725,940],"AALLLLLCC WHLLLLLhw DDTUUMMEE DDTGGMMEE")],cozy:[Rt([395,575,800],[155,270,355,475,515,660,850,950],".TM KTM KHW KHW LHW LHS LLS LL."),$u],barn:[Wu(900,370,570,460),Xu(900,365,550)],dachnikm:[Rt([290,600],[95,180,265,600],"WS WT OT OO"),Rt([255,500,575],[95,195,600],"HSS HHH AAA")],family2:[Rt([335,530,835,1200],[275,355,475,535,800],"AWCO AHCO DHHO DTMO DTMO")],house66:[Rt([175,310,600],[230,415,440,600],"KKL WHL SHL SH."),Rt([195,300,600],[420,600],"AAC SHH")],sirius73:[Rt([225,730],[170,320],"WO HO")],barn69:[Rt([310,510,900],[180,300,400,600],"OWX OHX OHY .HY")],dachnik67:[ju(500)],bordo2:[Rt([345,535,610,795,900],[410,620,770,1e3],"KLLLL WHHSS GTHAA MTTAA"),Rt([345,430,530,630,900],[300,430,645,1e3],"AGGGC AHHHC WHHSS DDEEE")]},Rc="0123456789abcdefghijklmnopqrstuv",Ua=24,ba=n=>[...new Set(n)].sort((t,e)=>t-e),dr=n=>[...new Set(n.join(""))].filter(t=>t!=="."),Pc=n=>Array.from(n[0],(t,e)=>n.map(i=>i[e]).join("")),lx=(n,t)=>t?[n.y,n.x,Pc(n.rows)]:[n.x,n.y,n.rows],po=n=>!!n&&n!==".";function dh(n,t,e,i){function s(r,o){const a=[0],l=[];for(let c=0;c<o.length;c++)o[c]!==l.at(-1)?(a.push(r[c+1]),l.push(o[c])):a[a.length-1]=r[c+1];return[a,l]}return[t,e]=s(t,e),[n,e]=s(n,Pc(e)),{x:n,y:t,rows:Pc(e),labels:Object.fromEntries(dr(e).map(r=>[r,i[r]]))}}function Lc([n,t,e]){const i=dr(e),s=Object.fromEntries(i.map((r,o)=>[Rc[o],rx[r]||r]));return dh([0,...n],[0,...t],e.map(r=>Array.from(r,o=>o==="."?o:Rc[i.indexOf(o)]).join("")),s)}function Xr(n){return n.custom?Array.from({length:n.floorCount},()=>Lc([[n.custom.width],[n.custom.depth],["X"]])):ax[n.id].map(Lc)}const Ku=(n,t)=>n.findIndex(e=>e>t)-1;function id(n,t,e){const i=t.slice(0,-1).map(s=>Ku(n.x,s));return e.slice(0,-1).map(s=>i.map(r=>n.rows[Ku(n.y,s)][r]).join(""))}function cx(n,t){if(n.x.at(-1)!==t.x.at(-1)||n.y.at(-1)!==t.y.at(-1))return!1;const e=ba([...n.x,...t.x]),i=ba([...n.y,...t.y]),s=r=>id(r,e,i).join("").replace(/[^.]/g,"#");return s(n)===s(t)}function sd(n){const t=n.map(i=>[...i]),e=new Set;for(let i=0;i<t.length;i++)for(let s=0;s<t[i].length;s++){const r=t[i][s];if(!po(r))continue;if(e.has(r))return!1;e.add(r);const o=[[s,i]];for(;o.length;){const[a,l]=o.pop();t[l]?.[a]===r&&(t[l][a]=null,o.push([a+1,l],[a-1,l],[a,l+1],[a,l-1]))}}return!0}function rd(n,t){const{x:e,y:i,rows:s,labels:r}=n,o=a=>Array.isArray(a)&&a.length>=2&&a.length<=64&&a[0]===0&&a.every((l,c)=>Number.isInteger(l)&&(!c||l>a[c-1]));return o(e)&&o(i)&&Array.isArray(s)&&s.length===i.length-1&&s.every(a=>typeof a=="string"&&a.length===e.length-1&&/^[.0-9a-v]+$/.test(a))&&dr(s).length<=Ua&&dr(s).every(a=>typeof r[a]=="string"&&Object.hasOwn(Bi,r[a]))&&cx(n,t)&&sd(s)}function Zu(n,t,e){const i=(r,o)=>r.map(a=>Math.round(a*o/r.at(-1))),s={...n,x:i(n.x,t),y:i(n.y,e)};return rd(s,Lc([[t],[e],["X"]]))?s:null}function ph(n,t){n.rows.forEach((e,i)=>Array.from(e,(s,r)=>{po(s)&&t(s,n.x[r],n.y[i],n.x[r+1],n.y[i+1])}))}function zi(n){const t={};return ph(n,(e,i,s,r,o)=>{const a=t[e]??={id:e,kind:n.labels[e],area:0,score:0};a.area+=(r-i)*(o-s)}),n.rows.forEach((e,i)=>Array.from(e,(s,r)=>{if(!po(s))return;const o=t[s],a=n.x[r],l=n.y[i];let c=e.length;for(let u=i;u<n.rows.length&&n.rows[u][r]===s;u++){let h=r;for(;h<c&&n.rows[u][h]===s;)h++;c=h;const m=n.x[h]-a,p=n.y[u+1]-l,g=m*p*Math.min(m/p,1.8,p/m*3);g>o.score&&Object.assign(o,{x:a,y:l,w:m,h:p,score:g})}})),Object.values(t)}function Ii(n){const t=[];for(const e of[0,1]){const[i,s,r]=lx(n,e);for(let o=0;o<i.length;o++){let a;for(let l=0;l<r.length;l++){const c=r[l][o-1]||".",u=r[l][o]||".";if(c===u){a=null;continue}const h=!po(c)||!po(u);let m=o,p=o;for(;m>0&&r[l][m-1]===c;)m--;for(;p<r[l].length&&r[l][p]===u;)p++;const g=Math.min(i[o],i[m]+75),_=Math.max(i[o],i[p]-75);a&&a.a===c&&a.b===u?(a.end=s[l+1],a.low=Math.max(a.low,g),a.high=Math.min(a.high,_)):(a={axis:e,pos:i[o],start:s[l],end:s[l+1],outer:h,a:c,b:u,low:g,high:_},t.push(a))}}}return t}function od(n,t,e,i,s){const r=t?n.x:ba([...n.x,e]),o=t?ba([...n.y,e]):n.y;if(r.length>64||o.length>64)return n;const a=id(n,r,o).map((l,c)=>Array.from(l,(u,h)=>t?s(u,o[c],r[h]):s(u,r[h],o[c])).join(""));return sd(a)?dh(r,o,a,i):n}function na(n,t,e){if(t.outer)return t;const i=Ii(n).filter(l=>!l.outer&&l.axis===t.axis&&l.pos===t.pos),s=i.findIndex(l=>l.start===t.start);if(s<0)return t;let r=s,o=s;for(;r>0&&i[r-1].end===i[r].start;)r--;for(;o<i.length-1&&i[o].end===i[o+1].start;)o++;const a=e?i.slice(r,o+1):[i[s]];return{...i[s],chain:a,joined:o>r,low:Math.max(...a.map(l=>l.low)),high:Math.min(...a.map(l=>l.high))}}function Ju(n,t,e){if(t.outer||!Number.isFinite(e))return n;const i=Math.max(t.low,Math.min(t.high,Math.round(e)));if(t.pos===i)return n;const s=Math.min(i,t.pos),r=Math.max(i,t.pos);return od(n,t.axis,i,n.labels,(o,a,l)=>{if(a<s||a>=r)return o;const c=(t.chain||[t]).find(u=>l>=u.start&&l<u.end);return c&&(o===c.a||o===c.b)?i>t.pos?c.a:c.b:o})}function hx(n,t,e,i="X"){const s=zi(n).find(h=>h.id===t),r=Object.keys(n.labels);if(!s||r.length>=Ua||!Object.hasOwn(Bi,i))return null;const o=[...Rc].find(h=>!r.includes(h)),a=e?s.y:s.x,l=e?s.h:s.w;if(l<150)return null;const c=Math.round(a+l/2),u=od(n,e,c,{...n.labels,[o]:i},(h,m)=>h===t&&m>=c?o:h);return u===n?null:{grid:u,next:o}}function ux(n,t,e){return Ii(n).some(i=>!i.outer&&(i.a===t&&i.b===e||i.a===e&&i.b===t))?dh(n.x,n.y,n.rows.map(i=>i.replaceAll(t,e)),n.labels):n}const En=n=>String(+(n/100).toFixed(2)).replace(".",","),_i=n=>String(+(n/1e4).toFixed(2)).replace(".",",")+" м²",ad=n=>zi(n).reduce((t,e)=>t+e.area,0);function fx(n){const t=n.map(({x:e,y:i,rows:s,labels:r})=>[e,i,s,dr(s).map(o=>r[o]).join("")]);return btoa(JSON.stringify(t)).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function dx(n,t){try{if(!t||t.length>24e3||!/^[a-zA-Z0-9_-]+$/.test(t))return null;const e=JSON.parse(atob(t.replaceAll("-","+").replaceAll("_","/"))),i=Xr(n);if(!Array.isArray(e)||e.length!==i.length)return null;const s=e.map(([r,o,a,l])=>{if(typeof l!="string"||l.length>Ua)throw Error();const c=Object.fromEntries(dr(a).map((u,h)=>[u,l[h]]));return{x:r,y:o,rows:a,labels:c}});return s.every((r,o)=>rd(r,i[o]))?s:null}catch{return null}}const ld={width:900,depth:600,levels:1,roof:0,windows:0,porch:0,terrace:0},px={roof:[["Барн","barn"],["Двускатная","dachnik68"],["Вальмовая","bordo"],["Плоская","sirius"],["Поперечная","individual"]],windows:[["Панорамные","barn798"],["Классика","svoi"],["Узкие","grey"],["В пол","barnfamily"]],porch:[["Без навеса"],["Крыльцо","individual"],["С козырьком","barn68"],["Веранда","dachnik64"],["Терраса","barn611"]],terrace:[["Нет"],["Слева","timba"],["Справа","sapfir"]]};function mh(n){return"my"+[n.width/50,n.depth/50,n.levels,n.roof,n.windows,n.porch,n.terrace].map(t=>t.toString(36)).join("")}function gh(n){if(!/^my[8-s][8-s][12][0-4][0-3][0-4][0-2]$/.test(n))return null;const[t,e,i,s,r,o,a]=[...n.slice(2)].map(z=>parseInt(z,36)),l=t*50,c=e*50,u=l/100,h=c/100,m=i===2,p={width:l,depth:c,levels:i,roof:s,windows:r,porch:o,terrace:a},g=["gable","gable","hip","flat","cross"][s],_=s===3?.18:Math.min(3.35,(s===4?h:s===2?Math.min(u,h):u)*[.27,.31,.25,0,.24][s]),d=m?s<2?5.25:6.25:3.52,f=["f","w","r","v"][r],M=u<5?18:23,y=(z,W=M)=>z+W+z+(100-W),x=m?"/"+y(r===0&&s<2?"t":f):"",T=y(r===2?"r":"w",25)+(m?"/"+y("w",25):""),C=f+M+"d50"+f+(100-M)+x,A=y(r===0&&!m?"p":f)+x,I=cs(u,h,g,d,_,[C,T,A,T],0,0,{tight:s===0}),b=[ae(0,0,Math.min(2.15,u),.92,"open")];o===1&&(b[0]=ae(0,0,Math.min(3.75,u),1.85,"truss")),o===2&&(b[0]=ae(0,0,2.52,1.58,"shed")),o===3&&(b[0]=ae(0,0,u,2,s<2&&!m?"span":"shed",0,{bars:!0,truss:s<2&&!m})),o===4&&(b[0]=ae(0,0,u,3,"open",0,{wide:!0})),a&&b.push(ae(a===1?3:1,0,Math.min(h,6),2.75,"shed",0,{screen:!0}));const S=jt(I,"barn",b,{angle:.56});mi[n]=S;const U={...Fi,roof:["seam",4],guard:!1};return{id:n,custom:p,name:"Свой дом",file:"Studio-"+n,dimensions:En(l)+"×"+En(c),area:_i(l*c*i),floors:m?"2 этажа":"1 этаж",floorCount:i,bedrooms:"Свой проект",trim:"Антрацит",zones:{front:"Передняя и задняя",side:"Боковые стены"},plans:[],planNames:[],views:[],start:U,design:S,camera:S.camera,url:"https://ddomst.ru/projects"}}const mx=[["sapfir","dom-karkasnyi-8x8-sapfir","Сапфир","8×8",127.2,2,3,2,4],["individual","dom-karkasnyi-6x12-individualnyi","Индивидуальный","6×12",74.2,1,3,1,4],["timba","dom-karkasnyi-9x9-timba","Тимба","9×9",149,2,5,2,4],["dachnik64","dom-karkasnyi-6x4-dacnik","Дачник","6×4",22.06,1,1,1,4],["family6","dom-karkasnyi-152x14-semeinyi-6","Семейный-6","15,2×14",157.4,1,4,1,4],["bordomini","dom-karkasnyi-75x75-bordo-mini","Бордо мини","7,5×7,5",103.8,2,4,2,4],["barn798","dom-karkasnyi-7x98-barn","Барн","7×9,8",117.8,2,4,2,4],["bordo","dom-karkasnyi-85x80-bordo","Бордо","8,5×8",134.1,2,4,2,4],["barn68","dom-karkasnyi-6x8-barn","Барн","6×8",76.7,2,3,2,4],["forester","dom-karkasnyi-95x85-forester","Форестер","9,5×8,5",72.6,1,2,1,4],["barn611","dom-karkasnyi-6x11-barn","Барн","6×11",62.3,1,2,1,4],["lubimy4","dom-karkasnyi-8x95-liubimyi-4","Любимый-4","8×9,5",130,2,4,2,4],["cozymini","dom-karkasnyi-7x8-uiutnyi-mini","Уютный мини","7×8",99.7,2,4,2,4],["stupino","dom-karkasnyi-8x9-stupino","Ступино","8×9",140.3,2,4,2,4],["forester2","dom-karkasnyi-110x110-forester-2","Форестер-2","11×11",111.9,1,3,2,4,["План","Объёмный план"]],["elba","dom-karkasnyi-8x9-elba","Эльба","8×9",146.6,2,5,2,4],["garage","dom-karkasnyi-10x21-s-garazom-i-terrasoi","С гаражом и террасой","10×21",269.9,2,5,2,4],["barnfamily","dom-karkasnyi-15x8-barn-semeinyi","Барн — Семейный","15×8",120,1,3,1,3],["comfort","dom-karkasnyi-75x8-komfortnyi","Комфортный","7,5×8",48.3,1,1,1,4],["family5","dom-karkasnyi-9x15-semeinyi-5","Семейный-5","9×15",125.9,1,3,1,4],["comfort3","dom-karkasnyi-85x10-komfortnyi-3-s-terrasoi","Комфортный-3 с террасой","8,5×10",94.05,1,2,1,4],["cozy2","dom-karkasnyi-80x90-uiutnyi-2","Уютный-2","8×9",123.6,2,4,2,4],["dachnik66","dom-karkasnyi-6x6-dacnik","Дачник","6×6",31.77,1,1,1,4],["ruza","dom-karkasnyi-140x90-ruza","Руза","14×9",189,2,4,2,4],["family3","dom-karkasnyi-15x8-semeinyi-3","Семейный-3","15×8",115.8,1,3,2,4,["Вариант 1","Вариант 2"]],["timbaxl","dom-karkasnyi-89x1015-timba-xl","Тимба XL","8,9×10,15",161.4,2,4,2,4],["lubimy","dom-karkasnyi-6x84-liubimyi","Любимый","6×8,4",85.24,2,4,2,4],["comfort4","dom-karkasnyi-10x11-komfortnyi-4","Комфортный-4","10×11",100.5,1,2,1,4],["house68","dom-karkasnyi-6x8","Каркасный дом","6×8",82.7,2,4,2,4],["svetly","dom-karkasnyi-11x75-svetlyi","Светлый","11×7,5",90.5,1,2,2,4,["План","Объёмный план"]],["ruzamini","dom-karkasnyi-75x10-ruza-mini","Руза-мини","7,5×10",132.9,2,3,2,4],["lubimy3","dom-karkasnyi-8x95-liubimyi-3","Любимый-3","8×9,5",136,2,4,2,4],["familymini","dom-karkasnyi-125x75-semeinyi-mini","Семейный мини","12,5×7,5",89,1,2,1,4],["family7","dom-karkasnyi-138x110-semeinyi-7","Семейный-7","13,8×11",126.5,1,3,1,4],["dachnik68","dom-karkasnyi-6x8-dacnik","Дачник","6×8",44.2,1,1,1,4],["svoi","dom-karkasnyi-6x9-dlia-svoix","для СВОих","6×9",52,1,2,1,4],["barn609","dom-karkasnyi-609x1023-barn","Барн","6,09×10,23",54.2,1,2,1,4],["favorit","dom-karkasnyi-97x90-favorit","Фаворит","9,7×9",138.5,2,4,2,4],["comfort2","dom-karkasnyi-75x9-komfortnyi-2","Комфортный-2","7,5×9",60.95,1,2,1,4],["sirius","dom-karkasnyi-3x10-sirius","Сириус","3×10",25.1,1,1,1,1],["viking","dom-karkasnyi-8x95-viking","Викинг","8×9,5",131.3,2,4,2,4],["barn795","dom-karkasnyi-7x95-barn","Барн","7×9,5",110.4,2,3,2,4],["ruza2","dom-karkasnyi-146x91-ruza-2","Руза-2","14,6×9,1",201,2,5,2,4],["lubimy2","dom-karkasnyi-65x90-liubimyi-2","Любимый-2","6,5×9",99.2,2,4,2,4],["family4","dom-karkasnyi-15x81-semeinyi-4","Семейный-4","15×8,1",115.6,1,3,1,4],["greymini","dom-karkasnyi-15x86-grei-mini","Грей мини","15×8,6",118.4,1,3,1,4],["dachnik65","dom-karkasnyi-6x5-dacnik","Дачник","6×5",27.38,1,1,1,4],["barn59","dom-karkasnyi-50x90-barn-odnoetaznyi","Барн","5×9",38.6,1,2,1,4],["family1","dom-karkasnyi-135x75-semeinyi-1","Семейный-1","13,5×7,5",99.7,1,2,1,4],["grey","dom-karkasnyi-145x94-grei","Грей","14,5×9,4",116.6,1,4,1,4],["cozy","dom-karkasnyi-80x95-uiutnyi","Уютный","8×9,5",107,2,3,2,4],["barn","dom-karkasnyi-6x9-barn","Барн","6×9",96.1,2,3,2,4],["dachnikm","dom-karkasnyi-60x60-dacnik-m","Дачник-М","6×6",57.56,2,2,2,4],["family2","dom-karkasnyi-15x8-semeinyi-2","Семейный-2","15×8",115.9,1,3,1,4],["house66","dom-karkasnyi-6x6","Каркасный дом","6×6",60.7,2,2,2,4],["sirius73","dom-karkasnyi-73x58-s-terrasoi-sirius","Сириус с террасой","7,3×5,8",38.25,1,1,2,1,["План","Объёмный план"]],["barn69","dom-karkasnyi-60x90-barn-odnoetaznyi","Барн","6×9",47.08,1,2,1,4],["dachnik67","dom-karkasnyi-6x7-dacnik","Дачник","6×7",38.17,1,1,1,4],["bordo2","dom-karkasnyi-100x95-bordo-2","Бордо-2","10×9,5",182.2,2,5,2,4]],Ve={barn:{id:"barn",name:"Барн",dimensions:"6×9",area:"96,1 м²",floors:"2 этажа",bedrooms:"3 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-6x9-barn",cover:"projects/barn.webp",plans:["plan-1.jpg","plan-2.jpg"],file:"Barn-6x9",start:Fi,inserts:!0,trim:"Чёрные",camera:{angle:-.982,pitch:.156,target:2.98,minHeight:11.82,extent:9.12}},svoi:{id:"svoi",name:"для СВОих",dimensions:"6×9",area:"52 м²",floors:"1 этаж",bedrooms:"2 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-6x9-dlia-svoix",cover:"projects/svoi.webp",plans:["plan-svoi.jpg"],file:"Svoi-6x9",inserts:!1,trim:"Белые",start:{...Fi,front:["siding",2],side:["siding",2],uniform:!0,roof:["shingle",4],windows:["pvc",0],soffits:["perforated",0],base:["stone",4],porch:["timber",4],guard:!1,trim:!0},camera:{angle:-.785,pitch:.176,target:2.25,minHeight:9.94,extent:7.7}},timbaxl:{id:"timbaxl",name:"Тимба XL",dimensions:"8,9×10,15",area:"161,4 м²",floors:"2 этажа",bedrooms:"4 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-89x1015-timba-xl",cover:"projects/timbaxl.webp",plans:["plan-timba-1.jpg","plan-timba-2.jpg"],file:"Timba-XL",inserts:!1,trim:"Белые",zones:{front:"Первый этаж",side:"Второй этаж"},start:{...Fi,front:["brick",0],side:["siding",5],roof:["tile",4],windows:["pvc",0],soffits:["perforated",0],base:["brick",10],porch:["timber",0],guard:!1,trim:!0,carport:!0},camera:{angle:.33,pitch:.156,target:3.34,minHeight:12.4,extent:10.46,width:22.3}}},gx={slate:["brick",9,4],coffee:["timber",4,4],ash:["brick",9,4,!1,["siding",6]],red:["siding",12,4],blue:["siding",13,4],azure:["siding",17,6],yellow:["siding",15,4],teal:["siding",14,4],orange:["siding",16,4],sand:["timber",7,6],cream:["siding",1,6],ivory:["brick",6,6,!0],granite:["brick",7,6,!0],latte:["brick",8,6,!0],sage:["siding",10,4],tan:["brick",0,4],dust:["siding",11,4],ice:["siding",6,4],barn:["plank",1,4,!0,["metal",4]],whitebarn:["plank",6,5,!0,["metal",5]],blackbarn:["plank",2,5,!0,["metal",5]],modular:["plank",11,5,!0,["metal",5]],modern:["plank",2,5,!0,["metal",5]],graphite:["siding",5,4],cedar:["timber",2,4],half:["siding",0,6,!0],brick:["brick",2,4],contrast:["siding",0,4,!0,["timber",3]]},Qu=(n,t)=>Array.from({length:n},(e,i)=>t+(i+1)+".webp");for(const[n,t,e,i,s,r,o,a,l,c]of mx){const u="houses/"+n;if(!Object.hasOwn(Ve,n)){const m=mi[n],[p,g,_,d=!1,f]=gx[m.finish],M=[p,g],y={...Fi,front:M,side:f||M,uniform:!f,roof:[m.blocks[0].tight?"seam":m.blocks[0].roof==="flat"?"metal":"tile",_],windows:["pvc",d?3:0],soffits:["perforated",d?4:0],base:["stone",4],porch:["timber",d?4:7],guard:!1,trim:!0,rail:!m.decks[0]?.wide};Ve[n]={id:n,name:e,dimensions:i,area:String(s).replace(".",",")+" м²",floors:r===2?"2 этажа":"1 этаж",bedrooms:o+(o===1?" спальня":o===5?" спален":" спальни"),cover:u+".webp",plans:Qu(a,u+"-p"),file:n,url:"https://ddomst.ru/projects/"+t,trim:d?"Антрацит":"Белые",zones:m.storeys?{front:"Первый этаж",side:"Второй этаж"}:{front:"Передняя и задняя",side:"Боковые стены"},start:y,design:m,camera:m.camera}}const h=Ve[n];h.views=Qu(l,u+"-v"),h.planNames=c||(a===2?["1 этаж","2 этаж"]:["План"]),h.areaValue=s,h.floorCount=r,h.beds=o,n.startsWith("sirius")&&(h.plans.push(...h.views),h.planNames=[...h.planNames,"План с мебелью"],h.views=[])}const pr=n=>n.name+" "+n.dimensions+" м",_h=n=>[n.area,n.floors,n.bedrooms],mo=Ve.barn;function cd(n,t,e=!1,i,s=null,r=""){const o=s?"~f"+fx(s):"",a=r?"~e"+r:"";return(n===mo?"":n.id+"-")+ps(t)+Il(i)+(e?"~v":"")+o+a}function ms(n){n==="create"&&(n=mh(ld)+"~eb");const t=n.match(/~e([b12])$/)?.[1];t&&(n=n.slice(0,-3));const[e,i,...s]=n.split("~f");if(s.length)return null;n=e;const r=n.endsWith("~v"),o=(r?n.slice(0,-2):n).split("~p");if(o.length>2)return null;const a=o[0],l=a.indexOf("-"),c=Object.hasOwn(Ve,a)||a.startsWith("my")&&l<0,u=c?a:l<0?mo.id:a.slice(0,l),h=Object.hasOwn(Ve,u)?Ve[u]:gh(u);if(!h)return null;const m=c?{...h.start}:tx(a.slice(l+1),h.start);if(!m)return null;const p={project:h,settings:m};if(i!==void 0){const g=dx(h,i);if(!g)return null;p.plans=g}if(t){if(t==="b"?!h.custom:Number(t)>h.floorCount)return null;p.view=t}return r&&(p.evening=!0),o.length===2&&(p.plot=Fd(u,o[1]),!p.plot)?null:p}const wl="#263e39",El="#087855";function Dc(n){return n.axis?[n.start,n.pos,n.end,n.pos]:[n.pos,n.start,n.pos,n.end]}function Ic(n,t="",e=null,i=!1){const s=n.x.at(-1),r=n.y.at(-1),o=Math.max(570,s,r)/900,a=64*o,l=9*o,c=15*o,u=['<svg xmlns="http://www.w3.org/2000/svg" class="blueprint" role="group" aria-label="Схема этажа" viewBox="'+[-a,-a,s+a*1.35,r+a*1.35].join(" ")+'" font-family="Onest Variable, Arial, sans-serif">'],h=(d,f,M,y="")=>'<path d="M'+d[0]+" "+d[1]+"L"+d[2]+" "+d[3]+'" stroke="'+f+'" stroke-width="'+M+'" '+y+"/>";function m(d,f){u.push('<g transform="'+f+'" stroke="#739187" stroke-width="'+o*1.3+'">','<path d="M0 0H'+d+"M0 "+-12*o+"v"+24*o+"M"+d+" "+-12*o+"v"+24*o+'"/>','<rect x="'+(d/2-o*59)+'" y="'+-17*o+'" width="'+o*118+'" height="'+o*34+'" fill="#eff5f1" rx="'+11*o+'" stroke="none"/>','<text text-anchor="middle" x="'+d/2+'" y="'+8*o+'" font-size="'+o*23+'" fill="#436459" stroke="none" font-weight="570">'+En(d)+" м</text></g>")}m(s,"translate(0 "+-37*o+")"),m(r,"translate("+-37*o+" "+r+") rotate(-90)");const p=zi(n),g={};ph(n,(d,f,M,y,x)=>g[d]=(g[d]||"")+"M"+f+" "+M+"H"+y+"V"+x+"H"+f+"Z");for(const[d,f]of p.entries()){const[M,y]=Bi[f.kind],x=t===f.id,T=M+" · "+_i(f.area);u.push('<path d="'+g[f.id]+'" fill="'+(x?"#c2ebd5":y)+'" data-room="'+f.id+'" '+(i?'role="button" tabindex="0" aria-label="'+T+'" aria-pressed="'+x+'"':"")+"><title>"+T+"</title></path>");const C=f.x+f.w/2,A=f.y+f.h/2,I=Math.min((i&&globalThis.innerWidth<590?30:24)*o,f.h*.3,(f.w-19*o)/(Math.max(7,M.length)*.56)),b=I<15*o,S=b?Math.min(25*o,f.w*.43,f.h*.4):I;u.push('<g pointer-events="none" text-anchor="middle" transform="translate('+C+" "+A+')" fill="'+(x?"#00593f":wl)+'" font-size="'+S+'">'),b?u.push('<text y="'+S*.32+'" font-weight="680">'+(d+1)+"</text>"):u.push('<text y="'+-S*.28+'" font-weight="650">'+M+'</text><text y="'+S*1.02+'" font-size="'+S*.91+'" opacity=".85">'+_i(f.area)+"</text>"),u.push("</g>")}const _=Ii(n);for(const d of _)u.push(h(Dc(d),wl,d.outer?c:l,'stroke-linecap="square" pointer-events="none"'));if(i)for(const[d,f]of _.entries()){if(f.outer)continue;const M=Dc(f),y=(M[0]+M[2])/2,x=(M[1]+M[3])/2,T=e&&e.axis===f.axis&&e.pos===f.pos&&(e.chain||[e]).some(A=>A.start===f.start),C=T?El:"#668b7d";u.push('<g data-wall="'+d+'" role="button" tabindex="0" aria-label="Перегородка '+En(f.end-f.start)+' м" class="'+(f.axis?"across":"upright")+'">',h(M,"transparent",42*o),h(M,T?"#04965b":wl,T?l*1.48:l)),f.end-f.start>=52*o&&u.push('<g transform="translate('+y+" "+x+") rotate("+(f.axis?90:0)+") scale("+o+')">','<rect x="-20" y="-13" width="40" height="26" rx="12" stroke="'+C+'" fill="'+(T?El:"white")+'" stroke-width="2"/>','<path d="M-5 -5L-11 0L-5 5M5 -5L11 0L5 5" stroke="'+(T?"white":El)+'" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'),u.push("</g>")}return u.push("</svg>"),u.join("")}const tf={type:"change"},vh={type:"start"},hd={type:"end"},ia=new Pa,ef=new fi,_x=Math.cos(70*Ma.DEG2RAD),De=new q,on=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Tl=1e-6;class vx extends g1{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qs.ROTATE,MIDDLE:Qs.DOLLY,RIGHT:Qs.PAN},this.touches={ONE:$s.ROTATE,TWO:$s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new us,this._lastTargetPosition=new q,this._quat=new us().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gu,this._sphericalDelta=new gu,this._scale=1,this._panOffset=new q,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new q,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Mx.bind(this),this._onPointerDown=xx.bind(this),this._onPointerUp=yx.bind(this),this._onContextMenu=Cx.bind(this),this._onMouseWheel=wx.bind(this),this._onKeyDown=Ex.bind(this),this._onTouchStart=Tx.bind(this),this._onTouchMove=Ax.bind(this),this._onMouseDown=bx.bind(this),this._onMouseMove=Sx.bind(this),this._interceptControlDown=Rx.bind(this),this._interceptControlUp=Px.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tf),this.update(),this.state=ue.NONE}update(t=null){const e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=on:i>Math.PI&&(i-=on),s<-Math.PI?s+=on:s>Math.PI&&(s-=on),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=De.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ia.origin.copy(this.object.position),ia.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ia.direction))<_x?this.object.lookAt(this.target):(ef.setFromNormalAndCoplanarPoint(this.object.up,this.target),ia.intersectPlane(ef,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Tl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Tl||this._lastTargetPosition.distanceToSquared(this.target)>Tl?(this.dispatchEvent(tf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?on/60*this.autoRotateSpeed*t:on/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;De.copy(s).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function xx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Mx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function yx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hd),this.state=ue.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function bx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Qs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ue.DOLLY;break;case Qs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ue.ROTATE}break;case Qs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(vh)}function Sx(n){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function wx(n){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(n.preventDefault(),this.dispatchEvent(vh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(hd))}function Ex(n){this.enabled!==!1&&this._handleKeyDown(n)}function Tx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case $s.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ue.TOUCH_ROTATE;break;case $s.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case $s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ue.TOUCH_DOLLY_PAN;break;case $s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(vh)}function Ax(n){switch(this._trackPointer(n),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ue.NONE}}function Cx(n){this.enabled!==!1&&n.preventDefault()}function Rx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Px(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Lx(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Le;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let m=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0;const h=[];for(let m=0;m<n.length;++m){const p=n[m].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[m].attributes.position.count}l.setIndex(h)}for(const u in r){const h=nf(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<h;++m){const p=[];for(let _=0;_<o[u].length;++_)p.push(o[u][_][m]);const g=nf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function nf(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new An(o,e,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let m=0,p=u.count;m<p;m++)for(let g=0;g<e;g++){const _=u.getComponent(m,g);a.setComponent(m+h,g,_)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const Dx=new xs;function qi(){const n=new Ne,t=new Map;function e(h,m={}){return m.map||Object.keys(m).length?new fr({color:h,...m}):(t.has(h)||t.set(h,new fr({color:h})),t.get(h))}function i(h,m=0,p=0,g=0,_=0){const d=new Ne;return h.add(d),d.position.set(m,p,g),d.rotation.y=_,d}function s(h,m,p,g=0,_=0,d=0){const f=new Te(m,typeof p=="string"?e(p):p);return f.position.set(g,_,d),h.add(f),f}function r(h,m,p,g,_,d,f,M){const y=s(h,Dx,m,p,g,_);return y.scale.set(d,f,M),y}function o(h,m,p,g,_,d,f,M,y){const x=r(h,m,(p+_)/2,(g+d)/2,f,Math.hypot(p-_,g-d),M,y);return x.rotation.z=Math.atan2(d-g,_-p),x}function a(h,m,p,g,_,d,f,M,y,x=10){const T=new q(d-p,f-g,M-_),C=s(h,new Mi(y,y,T.length(),x),m,(p+d)/2,(g+f)/2,(_+M)/2);return C.quaternion.setFromUnitVectors(new q(0,1,0),T.normalize()),C}function l(h,m,p,g,_=(d,f)=>[d/2.4,f/2.4]){const d=[],f=[],M=[];p.forEach(([x,T],C)=>{d.push(x,T,g),f.push(..._(x,T)),C>=2&&M.push(0,C-1,C)});const y=new Le;return y.setAttribute("position",new re(d,3)),y.setAttribute("uv",new re(f,2)),y.setIndex(M),y.computeVertexNormals(),s(h,y,m)}function c(h,m,p,g,_,d,f,M){return l(h,m,[[p,_],[g,_],[g,d],[p,d]],f,M)}function u(h=n){h.updateWorldMatrix(!0,!0);const m=new Map,p=new Ne;return h.traverse(g=>{if(!g.isMesh)return;const _=g.material;m.has(_)||m.set(_,[]);let d=g.geometry;d=d.index?d.toNonIndexed():d.clone(),d.applyMatrix4(g.matrixWorld),m.get(_).push(d)}),m.forEach((g,_)=>{const d=new Te(Lx(g),_);d.castShadow=d.receiveShadow=!_.transparent,p.add(d),g.forEach(f=>f.dispose())}),p}return{root:n,material:e,group:i,add:s,box:r,beam:o,pole:a,polygon:l,panel:c,batch:u}}function Na(n){return new xi({uniforms:{panorama:{value:n},dusk:{value:0}},vertexShader:`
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
      }`})}function Ix(n){const t=new fh({alpha:!0,antialias:!0}),e=new Qc,i=new hh(-1,1,1,-1,.1,180),s=t.domElement;t.setPixelRatio(Math.min(2,window.devicePixelRatio)),s.setAttribute("aria-label","Объёмный план этажа. Потяните, чтобы повернуть."),n.append(s);const r=new vx(i,s);i.position.set(13,25,20),r.maxPolarAngle=1.34,r.minPolarAngle=.08,r.enablePan=!1,r.minZoom=.65,r.maxZoom=4.5,r.update();const o=new fo("#fff8e6",2.03);o.position.set(6,13,7),o.castShadow=!0,o.shadow.mapSize.set(1536,1536),Object.assign(o.shadow.camera,{top:16,bottom:-16,left:-16,right:16,near:.1,far:48}),o.shadow.normalBias=.011,o.shadow.bias=-15e-5,t.shadowMap.enabled=!0,t.shadowMap.type=Aa,e.add(o,new ch("#fcffff","#cee1ea",1.73));let a,l=10;function c(){const p=n.clientWidth,g=n.clientHeight;if(!p||!g||!a)return;const _=l*1.07*Math.max(1,g/p)/2;Object.assign(i,{left:-_*p/g,right:_*p/g,top:_,bottom:-_}),i.updateProjectionMatrix(),(s.clientWidth!==p||s.clientHeight!==g)&&t.setSize(p,g),t.render(e,i)}new ResizeObserver(c).observe(n),r.addEventListener("change",c);function h(){a&&(e.remove(a),a.traverse(p=>{p.isMesh&&(p.geometry.dispose(),p.material.dispose())}),a=null)}function m(p,g){h();const{root:_,box:d,batch:f}=qi(),M=p.x.at(-1),y=p.y.at(-1);l=Math.hypot(M,y)/100+1.55,ph(p,(x,T,C,A,I)=>{const b=(A-T)/100,S=(I-C)/100,U=(T+A-M)/200,z=(C+I-y)/200;d(_,"#445954",U,-.137,z,b,.23,S),d(_,g===x?"#98ddb9":Bi[p.labels[x]][1],U,-.02,z,b,.04,S)});for(const x of Ii(p)){const[T,C,A,I]=Dc(x),b=(A-T)/100,S=(I-C)/100,U=x.outer?.165:.105,z=x.outer?1.19:1.04,W=(T+A-M)/200,et=(C+I-y)/200;d(_,"#f8f6ec",W,z/2,et,b+U,z,S+U),d(_,x.outer?"#233e38":"#53746b",W,z,et,b+U+.004,.043,S+U+.004)}a=f(),e.add(a),c()}return{show:m,clear:h,zoom(p){i.zoom=p?Ma.clamp(i.zoom*p,.65,4.5):1,c()}}}const an=(n,t,e="",i="",s=!1)=>'<button class="'+i+'" data-tool="'+n+'" title="'+t+'" aria-label="'+t+'"'+(s?" disabled":"")+">"+(e?Ut(e,18):"")+(i.includes("square-btn")?"":t)+"</button>",Nr=(n,t,e,i=!1)=>an(n,t,e,"square-btn",i),Ri=n=>' aria-pressed="'+!!n+'"',Vs=n=>zi(n).sort((t,e)=>e.area-t.area)[0].id,Ux=n=>Object.entries(Bi).map(([t,[e]])=>'<option value="'+t+'"'+(n===t?" selected":"")+">"+e+"</option>").join(""),Nx=n=>zi(n).map(({id:t,kind:e,area:i},s)=>"<li><span>"+(s+1)+". "+Bi[e][0]+"</span><b>"+_i(i)+"</b></li>").join("");function Ox(n){return n.map((t,e)=>'<section class="print-plan"><h3>Этаж '+(e+1)+" · "+_i(ad(t))+"</h3>"+Ic(t)+"<ol>"+Nx(t)+"</ol><p>Эскиз планировки. Площади рассчитаны без вычета толщины стен.</p></section>").join("")}function Fx({asset:n,change:t,replace:e,prepare:i,reference:s,toast:r}){const o=L=>document.querySelector(L),a=o("#board"),l=o("#workshop"),c=o("#paper"),u=o("#volume");let h,m,p,g="",_=0,d,f,M,y,x=!1,T=1,C=[],A=[],I=!0;const b=()=>m[_],S=()=>zi(b()).find(L=>L.id===d);function U(L,E,v=""){h=L,m=E||Xr(L),I=!0,p=!!E,_=0,C=[],A=[],d=Vs(b()),f=null,T=1,x=!1,o("#construct-tab").hidden=!L.custom,document.body.classList.toggle("custom-house",!!L.custom),z(v)}function z(L=""){M=null,L==="b"&&!h.custom&&(L=""),L&&L!=="b"&&(L=String(Math.min(h.floorCount,Math.max(1,Number(L)||1)))),g=L,L&&i();const E=L&&L!=="b";l.hidden=!L,a.hidden=!E,E||y?.clear(),L&&(o("#panel").hidden=!0,o("#yard-panel").hidden=!0);for(const[v,P]of[["house",!L],["yard",!1],["edit",E],["construct",L==="b"]])o(".editor-tabs [data-action="+v+"]").setAttribute("aria-pressed",String(!!P));document.body.classList.toggle("drawing-mode",!!E),l.scrollTop=0,E&&Number(L)-1!==_&&(_=Number(L)-1,d=Vs(b()),f=null,T=1),L&&wt()}const W=()=>({project:h,plans:m,dirty:p,index:_,room:d});function et(L=W()){C.push(L),C.length>60&&C.shift(),A=[]}function V(L,E){if(!L.length)return;E.push(W());const v=L.pop(),P=h.id!==v.project.id;({project:h,plans:m,dirty:p,index:_,room:d}=v),P&&e(h),g!=="b"&&(g=String(_+1)),f=null,wt(),t()}function Y(L,E=d,v=null){L!==b()&&(et(),m=m.map((P,O)=>O===_?L:P),d=E,f=v,p=!0,wt(),t())}function it(L){const E=gh(mh(L));if(!E||E.id===h.id)return;const v=Xr(E).map((P,O)=>m[O]?Zu(m[O],L.width,L.depth):P);if(v.some(P=>!P))return r("Сначала увеличьте слишком узкую комнату");et(),m=v,_=Math.min(_,m.length-1),d=Vs(b()),f=null,h=E,e(h),wt(),t()}function tt(){return'<div class="history">'+Nr("undo","Отменить","Undo2",!C.length)+Nr("redo","Повторить","Redo2",!A.length)+"</div>"}function rt(){const L=h.custom,E=(P,O)=>'<div class="size-control"><label>'+O+"</label><div>"+an(P+"-","Уменьшить","Minus","square-btn",L[P]===400)+"<strong>"+En(L[P])+" м</strong>"+an(P+"+","Увеличить","Plus","square-btn",L[P]===1400)+"</div></div>";let v='<div class="bench-row"><h2>Соберите дом</h2>'+tt()+'</div><div class="size-pair">'+E("width","Ширина")+E("depth","Глубина")+'</div><div class="pair levels">'+[1,2].map(P=>'<button data-tool="levels'+P+'"'+Ri(L.levels===P)+">"+P+(P===1?" этаж":" этажа")+"</button>").join("")+"</div>"+an("draw","Планировать комнаты","plan","solid wide-btn");for(const[P,O]of[["roof","Форма крыши"],["windows","Окна"],["porch","Вход и терраса"],["terrace","Боковая веранда"]])v+="<h3>"+O+'</h3><div class="part-grid">'+px[P].map(([B,G],$)=>{const F=Ve[G];return'<button data-component="'+P+'" data-option="'+$+'"'+Ri(L[P]===$)+">"+(G?'<img alt="" src="'+n(F.cover)+'">':"<i>"+Ut("Minus")+"</i>")+"<span>"+B+(G?"<small>"+F.name+" "+F.dimensions+"</small>":"")+"</span></button>"}).join("")+"</div>";l.innerHTML=v+'<p class="fineprint">Размеры задают основной корпус. Террасы и крыльцо находятся за контуром комнат. При изменении габаритов план растягивается вместе с корпусом.</p>'}function dt(L=b(),E=f){if(x)y??=Ix(u),y.show(L,d);else{c.innerHTML=Ic(L,d,E,!0);const v=c.firstChild;v.style.width=v.style.height=T*100+"%"}}function _t(L){if(!L)return"";const E=L.chain.at(-1).end-L.chain[0].start,v=L.joined?'<div class="pair scope"><button data-tool="whole"'+Ri(I)+'>Вся стена</button><button data-tool="part"'+Ri(!I)+">Участок стены</button></div>":"";return'<div class="wall-card"><div class="bench-row"><strong>Перегородка</strong><span>'+En(E)+" м</span></div>"+v+'<div class="wall-step">'+an("less","−10 см","","",L.pos===L.low)+"<b>"+En(L.pos)+" м "+(L.axis?"сверху":"слева")+"</b>"+an("more","+10 см","","",L.pos===L.high)+"</div>"+an("combine",L.joined&&I?"Объединить две комнаты":"Убрать стену","Combine","outline wide-btn")+"</div>"}function wt(){if(!g)return;if(g==="b")return rt();const L=b(),E=zi(L);L.labels[d]||(d=Vs(L));const v=S(),P=v.area===v.w*v.h?En(v.w)+" × "+En(v.h)+" м":"Сложный контур";o("#board-head").innerHTML="<div><h2>"+h.name+" <span>"+h.dimensions+" м</span></h2><p>"+E.length+" помещ. · "+_i(ad(L))+' · Эскиз</p></div><div class="view-switch"><button data-tool="flat"'+Ri(!x)+'>План</button><button data-tool="volume"'+Ri(x)+'>Объём</button><button data-action="outside" title="Вернуться к дому">Фасад</button></div>',o("#board-foot").innerHTML='<div class="view-switch floor-switch">'+m.map((F,j)=>'<button data-tool="floor'+j+'"'+Ri(j===_)+">"+(j+1)+" этаж</button>").join("")+"</div>"+(h.custom?an("shell","К дому","facade","board-link"):an("original","Оригинал","Scan","board-link"))+'<div class="view-switch zoom">'+Nr("zoomout","Отдалить","Minus")+Nr("fit","Вписать","Focus")+Nr("zoomin","Приблизить","Plus")+"</div>",c.hidden=x,u.hidden=!x,dt();const O=Ii(L).filter(F=>!F.outer&&(F.a===d||F.b===d)),B=E.length>=Ua,G=v.h>=150,$=v.w>=150;l.innerHTML='<div class="bench-row"><h2>Планировка</h2>'+tt()+'</div><div class="room-controls"><div class="bench-row"><label for="room-kind">'+P+"</label><strong>"+_i(v.area)+'</strong></div><select id="room-kind" aria-label="Назначение комнаты">'+Ux(v.kind)+"</select></div>"+_t(f)+'<div class="bench-row add-line"><strong>Добавить комнату</strong><small>Разделить выбранную</small></div><div class="pair">'+an("split0","По ширине","Columns2","solid",B||!$)+an("split1","По глубине","Rows2","solid",B||!G)+"</div>"+an("delete","Убрать комнату","Trash2","remove wide-btn",!O.length)+'<p class="plan-hint">'+(x?"Потяните объёмный план, чтобы повернуть его. Для перемещения стен выберите «План».":"Потяните за стрелки на стене или выберите её и меняйте положение с шагом 10 см. Внешний контур закреплён.")+"</p><h3>Помещения · "+E.length+'</h3><div class="room-list">'+E.map(({id:F,kind:j,area:st},ht)=>'<button data-select="'+F+'"'+Ri(F===d)+'><i style="background:'+Bi[j][1]+'">'+(ht+1)+"</i>"+Bi[j][0]+"<span>"+_i(st)+"</span></button>").join("")+"</div>"+(h.custom?'<h3>Готовая разбивка этажа</h3><div class="presets">'+["svoi","barn","individual"].map(F=>'<button data-layout="'+F+'">'+Ve[F].name+"</button>").join("")+"</div>":"")+'<div class="bottom-tools">'+an("reset","Вернуть исходный этаж","RotateCcw","outline wide-btn")+an("export","Скачать план SVG","Download","outline wide-btn")+'</div><p class="fineprint">Эскиз без толщины стен, окон и дверей. Площади ориентировочные. Изменения несущих конструкций, лестниц и инженерных сетей требуют проверки проектировщика.</p>'}function Pt(L,E=null){d=L,f=E?na(b(),E,I):null,l.scrollTop=0,wt()}function xt(L,E,v){const P=Ii(L).find(O=>O.axis===E.axis&&O.pos===v&&O.a===E.a&&O.b===E.b&&O.start<=E.start&&O.end>=E.end);return P?na(L,P,I):null}function K(L){const E=Math.max(f.low,Math.min(f.high,f.pos+L)),v=Ju(b(),f,E);Y(v,d,xt(v,f,E))}function N(L){const E=Ii(b()).filter(B=>!B.outer&&(B.a===d||B.b===d)),v=L?f:E.sort((B,G)=>G.end-G.start-(B.end-B.start))[0];if(!v)return;const P=d===v.a?v.b:v.a,O=L?d:P;Y(ux(b(),L?P:d,O),O),r("Помещения объединены")}function H(){const L=Ic(b()).replace("<svg ",'<svg width="1400" height="1100" '),E=document.createElement("a");E.href=URL.createObjectURL(new Blob([L],{type:"image/svg+xml"})),E.download=h.file+"-floor-"+(_+1)+".svg",E.click(),setTimeout(()=>URL.revokeObjectURL(E.href),2e3)}function ct(L){const E=L.target.closest("button");if(!E||!g||E.disabled)return;const{tool:v,component:P,option:O,select:B,layout:G}=E.dataset,$=h.custom;if(P)return it({...$,[P]:+O});if(B)return Pt(B);if(G){const j=Xr(Ve[G]),st=Zu(j[_]||j[0],$.width,$.depth);st&&Y(st,Vs(st));return}if(!v)return;if(v==="undo")return V(C,A);if(v==="redo")return V(A,C);if(v==="reset"){const j=Xr(h)[_];return Y(j,Vs(j))}if(v==="export")return H();if(v==="original")return s(_);if(v==="draw"||v==="shell"||v.startsWith("floor")){z(v==="shell"?"b":String(v==="draw"?_+1:Number(v.at(-1))+1)),t();return}if(v==="volume"||v==="flat")return x=v==="volume",x||y?.clear(),wt();if(v==="fit"||v.startsWith("zoom")){const j=v==="fit"?0:v==="zoomin"?1.25:.8;if(x)return y.zoom(j);const st=Math.max(1,Math.min(3,T*j)),ht=(c.scrollLeft+c.clientWidth/2)/T,R=(c.scrollTop+c.clientHeight/2)/T;T=st,dt(),c.scrollTo(ht*T-c.clientWidth/2,R*T-c.clientHeight/2);return}if(v==="whole"||v==="part")return I=v==="whole",f=na(b(),f,I),wt();if(v==="more"||v==="less")return K(v==="more"?10:-10);if(v==="delete"||v==="combine")return N(v==="combine");if(v.startsWith("split")){const j=hx(b(),d,+v.at(-1));if(!j)return r("Выберите другое направление или помещение");Y(j.grid,j.next),l.scrollTop=0;return}if(v.startsWith("levels"))return it({...$,levels:+v.at(-1)});const F=v.slice(0,-1);(F==="width"||F==="depth")&&it({...$,[F]:$[F]+(v.endsWith("+")?50:-50)})}l.addEventListener("change",L=>{L.target.id==="room-kind"&&Y({...b(),labels:{...b().labels,[d]:L.target.value}})}),a.addEventListener("click",ct),l.addEventListener("click",ct);function k(L){const E=L.target.closest("[data-room],[data-wall]");if(!E)return;const{wall:v,room:P}=E.dataset;if(P)return{id:P};const O=Ii(b())[Number(v)];if(!(!O||O.outer))return{id:d===O.b?d:O.a,edge:na(b(),O,I)}}c.addEventListener("pointerdown",L=>{if(L.button!==0||M)return;const E=k(L);if(!E&&T===1)return;const{id:v,edge:P}=E||{id:d},O=c.firstChild.getScreenCTM().inverse(),B=G=>{const $=new DOMPoint(G.clientX,G.clientY).matrixTransform(O);return P?.axis?$.y:$.x};M={id:v,pointer:L.pointerId,edge:P,coord:B,start:B(L),x:L.clientX,y:L.clientY,left:c.scrollLeft,top:c.scrollTop},c.setPointerCapture(L.pointerId),P&&(L.preventDefault(),Pt(v,P))}),c.addEventListener("pointermove",L=>{if(!M||M.pointer!==L.pointerId)return;if(!M.edge){T>1&&c.scrollTo(M.left+M.x-L.clientX,M.top+M.y-L.clientY);return}const{edge:E,coord:v,start:P}=M,O=Math.min(E.high,Math.max(E.low,E.pos+10*Math.round((v(L)-P)/10)));if(O===M.pos)return;M.pos=O,M.g=Ju(b(),E,O),M.w=xt(M.g,E,O)||E,dt(M.g,M.w);const B=l.querySelector(".wall-step b");B&&(B.textContent=En(M.w.pos)+" м "+(E.axis?"сверху":"слева"));const G=zi(M.g).find($=>$.id===d);l.querySelector(".room-controls strong").textContent=_i(G.area),l.querySelector(".room-controls label").textContent=G.area===G.w*G.h?En(G.w)+" × "+En(G.h)+" м":"Сложный контур"});function Z(L){if(!M||M.pointer!==L.pointerId)return;const E=M;if(M=null,L.type==="pointerup"){if(E.edge&&E.g&&E.g!==b())return Y(E.g,d,E.w);if(!E.edge&&Math.hypot(E.x-L.clientX,E.y-L.clientY)<8)return Pt(E.id)}wt()}for(const L of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(L,Z);return c.addEventListener("keydown",L=>{const E=k(L);E&&["Enter"," "].includes(L.key)&&(L.preventDefault(),Pt(E.id,E.edge))}),window.addEventListener("keydown",L=>{!g||o("#modal").open||L.target.matches("input,select")||(L.metaKey||L.ctrlKey)&&L.key.toLowerCase()==="z"&&(L.preventDefault(),L.shiftKey?V(A,C):V(C,A))}),{load:U,show:z,get page(){return g},get edits(){return p?m:null},get plans(){return m}}}const Zr=Object.values(Ve),Uc=n=>n.toLowerCase().replaceAll("ё","е").replaceAll("хл","xl").replace(/(\d)\s*(?:на|[xх×*])\s*(?=\d)/g,"$1×").replace(/[,]/g,".").replace(/(\d+\.\d+|\d+)(?=×|\s|$)/g,t=>String(Number(t))).replace(/[^a-zа-я0-9×.]+/g," ").trim(),zx=new Map(Zr.map(n=>[n,Uc([n.name,n.dimensions,n.dimensions.split("×").reverse().join("×"),n.id,n.url.split("/").pop(),n.area,n.design?.blocks.some(t=>t.walls[0].includes("g"))?"гараж":""].join(" "))]));function kx({query:n="",floors:t="",beds:e="",area:i="",sort:s=""}){const r=Uc(n).split(" "),o=Zr.filter(a=>{if(t&&a.floorCount!==Number(t)||e&&Math.min(4,a.beds)!==Number(e)||i==="small"&&a.areaValue>=100||i==="medium"&&(a.areaValue<100||a.areaValue>=150)||i==="large"&&a.areaValue<150)return!1;const l=zx.get(a);return r.every(c=>c.includes("×")?l.split(" ").includes(c):r.length>1&&/^\d$/.test(c)?Uc(a.name).split(" ").includes(c):l.includes(c))});return(s==="asc"||s==="desc")&&o.sort((a,l)=>(a.areaValue-l.areaValue)*(s==="asc"?1:-1)),s==="name"&&o.sort((a,l)=>a.name.localeCompare(l.name,"ru",{numeric:!0})||a.areaValue-l.areaValue),o}function sa(n,t,e){return'<label class="picker-select"><select name="'+n+'" aria-label="'+t+'"><option value="">'+t+"</option>"+e.map(([i,s])=>'<option value="'+i+'">'+s+"</option>").join("")+"</select>"+Ut("ChevronDown",16)+"</label>"}let sf={};function Bx(n,t,e,i,s){const r='<form class="picker-tools"><label class="search">'+Ut("Search",19)+'<input type="search" name="query" aria-label="Поиск домов" placeholder="Название или размер" autocomplete="off"></label>'+sa("floors","Этажи",[[1,"1 этаж"],[2,"2 этажа"]])+sa("beds","Спальни",[[1,"1 спальня"],[2,"2 спальни"],[3,"3 спальни"],[4,"4 и более"]])+sa("area","Площадь",[["small","До 100 м²"],["medium","100–149 м²"],["large","От 150 м²"]])+sa("sort","Сортировка",[["name","По названию"],["asc","Сначала компактные"],["desc","Сначала просторные"]])+'<button type="reset" title="Сбросить фильтры" aria-label="Сбросить фильтры">'+Ut("RotateCcw",18)+"</button></form>";e('Выберите дом <span class="result-count" aria-live="polite"></span><button class="new-project" data-action="create">'+Ut("Plus",17)+"Свой дом</button>",r+'<div class="picker-scroll"><div class="project-cards"></div><div class="no-projects" hidden>Подходящих домов нет<button class="btn secondary" type="button">Сбросить фильтры</button></div></div>',"catalog");const o=n.querySelector("form"),a=n.querySelector(".project-cards"),l=n.querySelector(".no-projects");if(location.hash!=="#catalog")for(const[u,h]of Object.entries(sf))o.elements.namedItem(u).value=h;function c(){const u=Object.fromEntries(new FormData(o)),h=kx(u);sf=h.length?u:{},n.querySelector(".result-count").textContent=h.length===Zr.length?Zr.length:h.length+" из "+Zr.length,!u.sort&&h.includes(t)&&h.unshift(h.splice(h.indexOf(t),1)[0]),l.hidden=h.length!==0,o.querySelector("[type=reset]").disabled=!Object.values(u).some(Boolean),a.innerHTML=h.map((m,p)=>{const g=m===t;return'<button class="project-card" data-action="choose" data-project="'+m.id+'" aria-pressed="'+g+'"><img loading="'+(p<6?"eager":"lazy")+'" decoding="async" src="'+i(m.cover)+'" alt="">'+(g?'<span class="selected">'+Ut("Check",14)+"Выбран</span>":"")+'<span class="name">'+m.name+" <span>"+m.dimensions+' м</span></span><span class="stats">'+s(m)+"</span></button>"}).join(""),a.parentElement.scrollTop=0}o.addEventListener("submit",u=>{u.preventDefault(),a.childElementCount===1&&a.firstElementChild.click()}),o.addEventListener("input",c),o.addEventListener("reset",u=>{u.preventDefault();for(const h of o.querySelectorAll("input,select"))h.value="";c()}),l.querySelector("button").onclick=()=>o.reset(),c()}function Hx(n,t,e,i){const s=[t.cover,...t.views],r=s.map((c,u)=>u===0?"Обложка":(t.id==="barnfamily"?"Вид ":"Фасад ")+u);e(pr(t),'<div class="source-image plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб изображения"><img alt=""></button></div><div class="view-strip">'+s.map((c,u)=>'<button data-slide="'+u+'"><img alt="" src="'+i(c)+'">'+r[u]+"</button>").join("")+'</div><a href="'+t.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+Ut("ArrowUpRight",16)+"</a>","sources");const o=n.querySelector(".source-image img"),a=[...n.querySelectorAll("[data-slide]")];function l(c){o.closest(".source-image").classList.remove("zoomed"),o.src=i(s[c]),o.alt=r[c]+" · "+t.name,a.forEach((u,h)=>u.setAttribute("aria-pressed",String(h===c)))}a.forEach((c,u)=>c.onclick=()=>l(u)),l(s.length>1?1:0)}const{PI:Or,min:Ge,max:Gs,hypot:Vx}=Math,rf="#fbfaf5",li="#24282b",Fr="#17191b",Mn=.65,ci=3.54,Gx={w:[1.44,1.3,2.88],m:[1.15,1.38,2.76],s:[.83,1.96,2.72],r:[.81,1.16,2.88],q:[2,1.25,2.9],v:[.99,.81,2.95],f:[1.69,.75,2.99],t:[1.8,1,2.9],a:[1.27,.77,2.81],b:[1.05,.68,2.89],j:[1.01,2.61,4.99],p:[1.96,.81,2.96],y:[2.15,1.13,2.95],d:[1.14,.65,2.88],g:[3.03,.04,2.88]};function Wx(n,t){const e=t.design,{root:i,group:s,material:r,box:o,beam:a,pole:l,panel:c,polygon:u,batch:h}=qi(),m=(E=.73)=>r(rf,{roughness:E}),p=e.blocks[0],g=t.start.windows[1]===3,_=m(),d=m(),f=m(.54),M=m(.56),y=m(),x=m(),T=m(),C=m(),A=m(.5),I=m(),b=m(),S=g?li:rf,U=Na(n.panorama),z=r("#bdbbb2",{metalness:.4,roughness:.36}),W=new gn({color:"#fff1c8"}),et={guards:s(i),seams:s(i),rails:s(i)},V=[],Y=(E,v,P,O)=>s(E,v,0,P,O*Or/2);function it(E,v,P){o(E,li,v,P,.113,.155,.33,.173);for(const O of[-.135,.135])o(E,W,v,P+O,.124,.144,.051,.172);E.updateWorldMatrix(!0,!1),V.push(new q(v,P,.51).applyMatrix4(E.matrixWorld).toArray())}function tt(E,v,P,O){if(O){o(E,C,v,1.456,.065,P+.185,2.912,.15),o(E,li,v,1.411,.143,P,2.84,.06);for(let G=0;G<13;G++)o(E,A,v,.114+G*.213,.172,P-.051,.207,.061);o(E,li,v,.68,.216,.33,.058,.068);return}const B=s(E,v,Mn,0);o(B,C,0,1.096,.076,P,2.207,.163),o(B,Fr,0,1.054,.155,P-.114,2.137,.085),o(B,"#383532",0,1.064,.194,P-.161,2.087,.041);for(const G of[.531,1.582])o(B,"#272726",0,G,.217,P-.335,.901,.024),o(B,"#393939",0,G,.232,P-.422,.79,.023);o(B,z,-.36,1.021,.239,.062,.157,.052),l(B,z,-.36,1.048,.251,-.36,1.048,.32,.022),l(B,z,-.36,1.048,.32,-.185,1.048,.32,.02),o(B,Fr,0,.014,.196,P+.04,.033,.396)}function rt(E,v,P,O,B,G,$){const F=v-P/2,j=v+P/2,st=Gs(B,G)-O,ht=J=>B+(G-B)*(J-F)/P;u(E,U,[[F,O],[j,O],[j,G],[F,B]],.098,(J,nt)=>[(J-F)/P,(nt-O)/st]);for(const[J,nt,ut,X,ot]of[[C,0,.064,.094,.151],[A,.054,.064,.121,.113],[Fr,.115,.013,.105,.04]]){o(E,J,v,O+nt+ut/2,X,P-2*nt,ut,ot);for(const ft of[F+nt+ut/2,j-nt-ut/2]){const Mt=ht(ft)-nt;o(E,J,ft,(O+nt+Mt)/2,X,ut,Mt-O-nt,ot)}a(E,J,F+nt,ht(F+nt)-nt-ut/2,j-nt,ht(j-nt)-nt-ut/2,X,ut*1.14,ot)}o(E,C,v,O+.01,.131,P+.065,.044,.226),o(E,Fr,v,O-.032,.086,P+.048,.024,.138);const R=P>1.91&&$!=="p"?3:P>1.1&&$!=="a"?2:1;for(let J=1;J<R;J++){const nt=F+P*J/R;o(E,Fr,nt,(O+ht(nt))/2,.106,.112,ht(nt)-O-.2,.034),o(E,A,nt,(O+ht(nt))/2,.128,.09,ht(nt)-O-.143,.086)}const w=$==="p"||$==="a"?Ge(B,G)-.33:O+.56;st>1.93&&w>O+.31&&w<Ge(B,G)-.2&&o(E,A,v,w,.125,P-.126,.071,.074),$==="b"&&o(E,z,v+P*.34,O+.98,.193,.144,.026,.076)}function dt(E,v,P){const O=[[v-1.11,3.24],[v+1.11,3.24],[v+1.11,P-.59],[v,P],[v-1.11,P-.59]];u(E,U,O,.091,(B,G)=>[(B-v)/2.22+.5,(G-3.24)/(P-3.24)]),O.forEach(([B,G],$)=>{const[F,j]=O[($+1)%O.length];a(E,C,B,G,F,j,.12,.099,.141)}),o(E,A,v,(P+3.24)/2,.132,.075,P-3.24,.104)}const _t=E=>E!==p&&p.roof==="gable"&&p.extend?.[0]>0;function wt(E,v,P,O,B,G,$=.454){const{h:F,rise:j}=P,st=O/2,ht=_t(P),R=ht?-P.x:0,w=ot=>{if(!ht)return F+(B?j*(1-Math.abs(ot)/st):0);const ft=P.x+(v===0?ot:v===1?P.w/2:-P.w/2);return p.h+p.rise*(1-Math.abs(ft)*2/p.w)},J=v%2?d:_;$<1&&(c(E,y,-st,st,.005,.456,-.007),o(E,li,0,.45,.013,O+.024,.052,.082));const nt=[[-st,$],[st,$],[st,w(st)]];B&&Math.abs(R)<st&&nt.push([R,w(R)]),nt.push([-st,w(-st)]);const ut=P.accent?d:J;if(e.storeys&&(c(E,_,-st,st,.454,ci,0),nt[0][1]=nt[1][1]=ci,o(E,li,0,ci,.015,O,.036,.055)),u(E,e.storeys?d:ut,nt,0),e.stripe&&P===p&&v%2===0){const ot=e.stripe/2;u(E,d,[[-ot,.45],[ot,.45],[ot,w(ot)],[0,w(0)],[-ot,w(ot)]],.044);for(const ft of[-ot,ot])o(E,li,ft,(w(ot)+.46)/2,.051,.043,w(ot)-.46,.052)}for(const ot of[-1,1]){const ft=w(ot*st);o(E,S,ot*(st-.024),(ft+$)/2,.013,.116,ft-$,.085),B&&!ht&&a(E,T,0,F+j-.09,st*ot,F-.09,.045,.147,.117)}if(e.half){for(const ot of[.67,2.956])o(E,S,0,ot,.073,O,.104,.09);for(let ot=-st+.16;ot<st;ot+=1.38)o(E,S,ot,(w(ot)+.45)/2,.059,.11,w(ot)-.45,.078);for(const ot of[-1,1])a(E,S,ot*(st-.1),.68,ot*(st-1.3),2.93,.058,.096,.073)}if(B&&(P.vent||P===p&&e.vent)){const ot=F+j-.69;o(E,S,0,ot,.068,.497,.451,.117),o(E,li,0,ot,.131,.379,.334,.037);for(let ft=-2;ft<=2;ft++)o(E,S,0,ot+ft*.063,.153,.379,.032,.069).rotation.x=-.36}G.split("/").forEach((ot,ft)=>{const Mt=[...ot.matchAll(/([a-z])(\d+)/g)].map(([,St,gt])=>[St,(Number(gt)/100-.5)*O]);Mt.forEach(([St,gt],Ct)=>{const[Wt,Bt,Lt]=Gx[St],qt=Ge(Wt,2*(st-Math.abs(gt)-.114),Ct?gt-Mt[Ct-1][1]-.121:1/0,Ct+1<Mt.length?Mt[Ct+1][1]-gt-.121:1/0);if(St==="d"||St==="g"){tt(E,gt,qt,St==="g");const yt=gt+(gt>0?-1:1)*(qt/2+.299);it(E,yt,2.452);return}let Q=Bt+ft*2.85;const Et=yt=>{const vt=w(yt)-.319;return(St==="a"||St==="p"||St==="t"&&ft)&&B?Ge(vt,St==="a"||St==="p"?4.95:7.09):Ge(Lt+ft*2.85,vt)};let At=Et(gt-qt/2),Nt=Et(gt+qt/2);if(["a","p","t"].includes(St)||(At=Nt=Ge(At,Nt)),ft&&(Q=Gs(3.69,Ge(Q,Ge(At,Nt)-.49))),rt(E,gt,qt,Q,Gs(Q+.42,At),Gs(Q+.42,Nt),St),St==="y"&&B){dt(E,gt,Ge(w(gt)-.37,4.61));for(const yt of[-1,1])rt(E,gt+yt*1.59,.66,1.13,2.95,2.95,"r")}St==="b"&&it(E,gt+(gt>0?-1:1)*(qt/2+.21),Q+1.76)})})}function Pt(E,v,P,O,B,G,$,F=!1){const j=Math.atan2(-O,G-B),st=Vx(G-B,O),ht=v/2,R=P/2;function w(X){const ot=s(X,0,B,$);return ot.rotation.x=j,ot}const J=w(E),nt=[[-ht,0],[ht,0],[R,st]];R>.001&&nt.push([-R,st]),u(J,f,nt,0),u(J,x,nt.slice().reverse(),-.176);for(const X of[-1,1])a(J,T,ht*X,0,R*X,st,-.096,.109,.163),a(J,M,ht*X,0,R*X,st,.004,.119,.052);if(o(J,T,0,.008,-.099,v+.06,.117,.164),o(J,M,0,-.033,-.006,v+.178,.099,.063),l(E,S,-ht,B-.17,$+.093,ht,B-.17,$+.093,.073,12),!F){const X=w(E.userData.guards);for(const ot of[.085,.183])l(X,M,-ht+.47,.553,ot,ht-.47,.553,ot,.021,8);for(let ot=-ht+.55;ot<ht-.45;ot+=.83)o(X,M,ot,.553,.081,.043,.19,.207)}const ut=w(E.userData.seams);for(let X=-ht+.23;X<ht-.1;X+=.48){const ot=ht-R<.01?st:st*Ge(1,(ht-Math.abs(X))/(ht-R));o(ut,M,X,ot/2,.016,.034,ot,.056)}}function xt(E,v,P){const O=Y(i,E,v,P);return O.userData.seams=Y(et.seams,E,v,P),O.userData.guards=Y(et.guards,E,v,P),O}function K(E,v,P,O,B,G,$,F=.51,j=!1){const st=P+F*2,ht=O+F*2;if(B==="flat"){const ot=xt(E,v,0);Pt(ot,st,st,ht,G,G+$,ht/2,j);for(const ft of[-1,1])o(i,M,E+ft*st/2,G+.075,v,.1,.235,ht);o(i,M,E,G+$-.087,v-ht/2,st,.19,.152);return}const R=B==="hip",w=B==="cross",J=R?Ge(P,O):w?O:P,nt=R?Math.abs(P-O):w?P+2*F:O+2*F,ut=G-F*2*$/J+.154,X=G+$+.154;for(let ot=0;ot<4;ot++){if(!R&&ot%2!==(w?0:1))continue;const ft=ot%2?ht:st,Mt=J/2+F,St=(ot%2?st:ht)/2;Pt(xt(E,v,ot),ft,R?Gs(0,ft-2*Mt):ft,Mt,ut,X,St,j)}if(nt>.01){const ot=R?P>O:w,ft=ot?nt/2:0,Mt=ot?0:nt/2;l(i,M,E-ft,X,v-Mt,E+ft,X,v+Mt,.088,12)}}for(const E of e.blocks){const{w:v,d:P,roof:O,h:B,rise:G,walls:$,tail:F=0,extend:j=[0,0,0,0]}=E,st=E.x-e.cx,ht=E.z-e.cz;for(let X=0;X<4;X++){if(X===2&&_t(E))continue;const ot=X<2?1:-1,ft=Y(i,st+(X%2?ot*v/2:0),ht+(X%2?0:ot*P/2),X);wt(ft,X,E,X%2?P:v,X%2?O==="cross":O==="gable",$[X])}if(_t(E))continue;const[R,w,J,nt]=j,ut=E.tight?.14:.505;if(K(st+(w-nt)/2,ht+(R-J-F)/2,v+w+nt,P+R+J+F,O,B,G,ut),!E.tight&&O!=="flat"){const X=O==="cross"?0:1;for(const ot of[-1,1]){const ft=Y(i,st,ht,X+(ot===1?0:2)),Mt=(X?v:P)/2,St=-(X?P:v)/2+.173,gt=B-G*ut/(O==="hip"?Ge(v,P)/2:Mt),Ct=Mt+.102;l(ft,S,St,gt,Mt+ut+.089,St,gt-.237,Ct,.052),l(ft,S,St,gt-.237,Ct,St,.44,Ct,.052),l(ft,S,St,.44,Ct,St,.296,Ct+.169,.052)}}}function N(E,v,P,O,B,G=!1){const $=P-v;if($<.15)return;const F=Math.ceil($/2.1);for(let j=0;j<=F;j++){const st=v+$*j/F;o(E,S,st,B+.44,O,.092,.89,.091),o(E,S,st,B+.91,O,.123,.048,.125)}for(const j of G?[.113,.829]:[.185,.414,.644,.866])o(E,S,(v+P)/2,B+j,O,$,.095,.07);if(G)for(let j=v+.17;j<P-.09;j+=.17)o(E,S,j,B+.46,O,.054,.718,.049)}for(const E of e.decks){let w=function(ot){ot===Mn&&(o(ht,y,0,.233,0,v,.434,P),o(ht,li,0,.455,0,v+.023,.037,P+.014)),o(ht,b,0,ot-.123,0,v+.026,.15,P+.012);const ft=Math.ceil(P/.14);for(let Mt=0;Mt<ft;Mt++)o(ht,I,0,ot-.026,-st+(Mt+.5)*P/ft,v+.062,.053,P/ft-.005)};var L=w;const{w:v,d:P,face:O,step:B,simple:G=!1}=E,$=E.cx-e.cx,F=E.cz-e.cz,j=v/2,st=P/2,ht=Y(i,$,F,O),R=Y(et.rails,$,F,O);w(Mn);const J=E.wide?v-.21:Ge(1.37,v-.12),nt=B===!1?j-.084:Gs(-j+.076,B-J/2),ut=B===!1?j-.084:Ge(j-.076,B+J/2);if(B!==!1){for(let ot=0;ot<3;ot++){const ft=(3-ot)*Mn/4;o(ht,I,(nt+ut)/2,ft-.032,st+.158+.296*ot,ut-nt,.065,.326),o(ht,b,(nt+ut)/2,ft-.11,st+.235+.296*ot,ut-nt-.026,.113,.063)}for(const ot of[nt+.069,ut-.069])a(s(ht,ot,0,st,-Or/2),b,0,.455,.873,.039,0,.133,.119)}if(G||(N(R,-j+.087,nt,st-.086,Mn,E.bars),N(R,ut,j-.087,st-.086,Mn,E.bars)),E.balcony&&(w(ci),o(ht,x,0,ci-.248,0,v,.114,P),N(ht,-j+.088,j-.088,st-.088,ci)),E.enclosed){const ot={x:E.x,w:v,h:p.h,rise:p.rise},ft=ci-.19;o(ht,x,0,ft-.046,0,v,.095,P),wt(s(ht,0,0,st),0,ot,v,!0,"/"+E.enclosed,ft),wt(s(ht,j,0,0,Or/2),1,ot,P,!1,"",ft)}let X=3.12;if(E.roof==="shed"||E.roof==="balcony"){const ot=E.balcony?5.13:Ge(3.55,p.h+.026);X=ot-Ge(.56,.23*P),Pt(xt($,F,O),v+.51,v+.51,P+.45,X,ot,st+.337,!0),X-=.133}else if(E.roof==="gable"||E.roof==="truss"){const ot=Ge(1.39,v*.235);if(K($,F,O%2?P:v,O%2?v:P,O%2?"cross":"gable",X,ot,.295,!0),E.roof==="gable")u(ht,_,[[-j,X-.072],[j,X-.072],[0,X+ot]],st);else{o(ht,S,0,X+ot*.49,st,.115,ot,.106);for(const ft of[-1,1])a(ht,S,0,X,ft*v*.26,X+ot*.5,st,.094,.1)}}else if(E.roof==="hip")K($,F,O%2?P:v,O%2?v:P,"hip",3.08,.93,.414,!0),X=3.06;else if(E.roof==="span"&&(X=E.enclosed?ci-.26:p.h-.086,E.truss)){o(ht,S,0,X+p.rise*.5,st,.105,p.rise,.12);for(const ot of[-1,1])a(ht,S,0,X,ot*v*.285,X+p.rise*.42,st,.09,.089)}for(const ot of[-1,1]){const ft=ot*(j-.09);E.roof!=="open"&&(o(ht,S,ft,(Mn+X)/2,st-.084,.133,X-Mn,.143),o(ht,S,ft,Mn+.069,st-.084,.174,.144,.186),o(ht,S,ft,X-.119,st-.084,.177,.14,.18));const Mt=s(R,ft,0,0,-Or/2);if(E.screen&&ot>0)for(let St=.827;St<X-.06;St+=.187)o(ht,S,ft,St,0,.066,.094,P-.125);else N(Mt,-st+.093,st-.085,0,Mn,E.bars);E.balcony&&N(s(ht,ft,0,0,-Or/2),-st+.085,st-.082,0,ci)}if(E.roof!=="open"&&(o(ht,S,0,X-.071,st-.079,v+.026,.143,.157),v>4.65&&!E.wide))for(const ot of[-v*.219,v*.219])B!==!1&&ot>nt-.062&&ot<ut+.062||o(ht,S,ot,(Mn+X)/2,st-.082,.115,X-Mn,.123)}const H=new Ne,ct={};for(const[E,v]of Object.entries(et))ct[E]=h(v),i.remove(v),H.add(ct[E]);H.add(h());function k(E,v,P=1,O=v[0]){const B=O?n.map(O):null;!!B!=!!E.map&&(E.needsUpdate=!0),E.map=B,E.color.set(Zn(v)).multiplyScalar(P)}function Z(E){const v=Mr(E),P=v.roof[0]==="seam";for(const[O,B]of[[_,v.front],[d,v.side]])k(O,B,B[0]==="brick"?1.64:1.23);k(f,v.roof,1.31,P?null:v.roof[0]),k(M,v.roof,.88,null),k(x,v.soffits,1.22),k(T,v.soffits,1.08,v.soffits[0]==="plank"?"grain":null),k(A,v.windows,1.07,v.windows[1]>5?"grain":null),C.color.set(v.trim?Zn(v.windows):S),k(y,v.base,.99),k(I,v.porch,1.25,"grain"),k(b,v.porch,1.07,"grain"),ct.guards.visible=v.guard,ct.rails.visible=v.rail,ct.seams.visible=P}return{model:H,roof:f,glass:U,lamps:V,update:Z}}const Ye=4.52,Li=7.02,Ie=.51,ud=(Li-Ye)/3,zr=n=>Li-Math.abs(n)*ud,kr="#1e2023",Ws="#101216",Be="#2c2d30";function fd(n){const{root:t,group:e,material:i,box:s,beam:r,pole:o,panel:a,polygon:l,batch:c}=qi(),u=new Ne,h=e(t),m=n.map("grain"),p=Na(n.panorama),g=(L=.74)=>i("#ffffff",{roughness:L,map:m}),_=g(),d=g(),f=g(.57),M=g(),y=g(),x=g(.48),T=g(),C=g(.58),A=i(kr,{roughness:.65}),I=g(),b=g(),S=g(),U=g(.52),z=i("#acada6",{metalness:.28,roughness:.29}),W=new gn({color:"#fff4c4"});function et(L,E,v,P,O,B=O,G=!1,$=!1,F=0){const j=e(L,0,0,F),st=v-E,ht=Math.max(O,B)-P,R=(E+v)/2,w=ut=>O+(B-O)*(ut-E)/st;function J(ut,X,ot,ft,Mt){s(j,ut,R,P+X/2+Mt,ot,st-2*Mt,X,ft);for(const St of[E+Mt+X/2,v-Mt-X/2]){const gt=w(St)-Mt;s(j,ut,St,(P+Mt+gt)/2,ot,X,gt-P-Mt,ft)}r(j,ut,E+Mt,w(E+Mt)-X/2-Mt,v-Mt,w(v-Mt)-X/2-Mt,ot,X*1.1,ft)}if(l(j,p,[[E,P],[v,P],[v,B],[E,O]],.075,(ut,X)=>[(ut-E)/st,(X-P)/ht]),J(A,.064,.088,.135,0),J(x,.073,.102,.089,.056),J(Ws,.016,.093,.055,.123),s(j,A,R,P-.004,.103,st+.06,.03,.21),s(j,Ws,R,P-.03,.065,st+.024,.022,.1),G){const ut=w(R)-.055;s(j,x,R,(P+ut)/2,.11,.103,ut-P-.08,.086);for(const X of[-.055,.055])s(j,Ws,R+X,(P+ut)/2,.087,.013,ut-P-.098,.037)}if($){const ut=w(R)-.135,X=B>O?v:E;s(j,x,(X+R)/2,ut,.112,Math.abs(R-X)-.075,.07,.07)}}for(const L of[-1,1]){const E=e(t,L*4.5,0,0,L*Math.PI/2),v=L===-1?.4:-.4,P=v-.62,O=v+.62;a(E,y,-2.945,2.945,0,Ie,-.045),l(E,_,[[-3,Ie],[3,Ie],[3,Ye],[0,Li],[-3,Ye]],0);const B=e(h,L*4.5,0,0,L*Math.PI/2);l(B,d,[[P,Ie],[O,Ie],[O,zr(O)],[0,Li],[P,zr(P)]],.048);for(const G of[P,O])s(B,b,G,(zr(G)+Ie)/2,.033,.044,zr(G)-Ie,.066);s(E,Be,0,Ie-.003,-.002,6.03,.045,.112);for(const G of[-1,1]){const $=G*3;s(E,I,$,(Ye+Ie)/2,.074,.096,Ye-Ie,.15),r(E,S,0,Li-.048,$*1.014,Ye-.08,.101,.148,.22),r(E,C,0,Li+.059,$*1.029,Ye+.059-.078,.19,.107,.06),s(E,C,$*1.018,Ye-.006,.19,.061,.113,.063)}L===-1?(et(E,-1.98,P-.012,1.19,3.126,3.126,!0),et(E,O+.012,1.995,1.19,3.126),et(E,-1.98,P-.012,3.81,4.84,6.3,!0,!0),et(E,O+.012,1.995,3.81,5.63,4.84)):(et(E,O+.012,1.995,1.19,3.126,3.126,!0),et(E,O+.012,1.995,3.81,6.3,4.84,!0,!0),et(E,-1.98,P-.012,3.81,4.84,5.63))}for(const L of[-1,1]){const E=e(t,0,0,3*L,L===1?0:Math.PI);a(E,y,-4.455,4.455,0,Ie,-.055),a(E,d,-4.5,4.5,Ie,Ye,0),s(E,Be,0,Ie-.01,0,9,.044,.095),s(E,b,0,Ye-.035,0,9.045,.075,.096);for(const G of[-4.47,4.47])s(E,b,G,(Ye+Ie)/2,.03,.084,Ye-Ie,.056);L===1?(et(E,-3.22,-1.705,2.21,2.927,2.927,!0,0,.03),et(E,1.92,3.432,2.21,2.927,2.927,!0,0,.03)):et(E,-.73,.574,2.46,3.128,3.128,!0,0,.03);const v=e(E,0,Ye,0);v.rotation.x=-Math.atan(1/ud);const P=Math.hypot(3,Li-Ye);s(v,S,0,P/2-.046,-.016,9.36,P+.11,.132),a(v,f,-4.706,4.706,-.105,P+.084,.055),s(v,C,0,-.071,.009,9.42,.09,.121);for(const G of[-4.682,4.682])s(v,C,G,P/2,.055,.066,P+.222,.057);const O=e(v);for(let G=-9;G<=9;G++)s(O,U,G*.48,P/2,.08,.032,P+.18,.061);const B=e(v);for(let G=-7;G<=7;G++){const $=G*.629;s(B,C,$,.744,.091,.071,.285,.068),s(B,C,$,.745,.167,.031,.083,.194),s(B,C,$,.806,.171,.033,.235,.034).rotation.x=-.8}for(const G of[.154,.23])o(B,C,-4.55,.724,G,4.55,.724,G,.022);u.add(c(B),c(O)),v.remove(B,O)}s(t,C,0,Li+.093,0,9.46,.092,.146);const V=e(t,.18,0,3);function Y(){const L=e(V);s(L,Ws,0,1.644,.075,1.153,2.283,.166),s(L,Be,0,1.655,.144,1.039,2.125,.095),s(L,kr,0,1.66,.196,.958,2.048,.033);for(let E=0;E<6;E++)s(L,Ws,0,.94+E*.273,.213,.923,.008,.01);s(L,z,-.393,1.57,.225,.045,.194,.024),o(L,z,-.397,1.62,.224,-.397,1.62,.302,.022),o(L,z,-.397,1.62,.298,-.263,1.62,.298,.019),s(L,Be,0,.573,.19,1.11,.042,.119);for(const E of[-.773,.773]){s(L,Ws,E,2.315,.096,.156,.351,.17),s(L,W,E,2.31,.099,.16,.148,.173);for(const v of[-1,1])s(L,kr,E+.069*v,2.31,.175,.026,.29,.033)}}Y(),s(V,Be,0,.223,.741,1.98,.424,1.477),a(V,y,-.986,.986,0,.455,1.498);for(const L of[-1,1]){const E=e(V,L*.996,0,0,L*Math.PI/2);a(E,y,Math.min(-1.5*L,0),Math.max(-1.5*L,0),0,.456,0)}for(let L=0;L<11;L++)s(V,T,0,.5,.07+L*.138,2.058,.096,.133);for(const L of[-.915,.915])s(V,T,L,1.838,1.418,.15,2.58,.15),s(V,T,L,3.05,1.42,.19,.12,.19),s(V,Be,L,.607,1.42,.167,.113,.169);s(V,T,0,3.146,1.418,2.383,.151,.156);const it=e(V,0,3.608,0);it.rotation.x=.248,s(it,M,0,-.075,.96,2.44,.15,1.97),s(it,f,0,.029,.957,2.54,.063,2.054);const tt=e(it);for(let L=-6;L<=6;L++)s(tt,C,.197*L,.062,.957,.027,.036,2.054);const rt=c(tt);it.remove(tt);for(const L of[-1,1])s(it,C,L*1.246,.023,.975,.06,.122,2.035),s(it,S,L*1.206,-.104,.974,.055,.119,1.99);s(it,S,0,-.105,1.93,2.452,.116,.068),s(it,C,0,.016,1.98,2.55,.109,.066),o(it,Be,-1.276,-.019,2.051,1.277,-.019,2.051,.061),o(V,Be,1.104,3.091,1.971,1.104,2.961,1.971,.05),o(V,Be,1.104,2.975,1.971,1.104,2.78,1.49,.05),o(V,Be,1.104,2.806,1.49,1.104,.21,1.49,.05),o(V,Be,1.104,.225,1.49,1.104,.145,1.691,.051);for(const L of[.5,1.642,2.7])o(V,kr,1.104,L-.02,1.49,1.104,L+.022,1.49,.064);for(let L=0;L<3;L++)s(V,T,-1.179-.298*L,.382-.135*L,.75,.314,.065,1.516),s(V,Be,-1.168-.298*L,.335-.135*L,.75,.27,.055,1.51);for(const L of[.128,1.397])r(V,Be,-1,.37,-1.873,-.018,L,.113,.105);const dt=e(V);for(let L=0;L<4;L++){const E=.747+L*.212;s(dt,Be,0,E,1.506,1.96,.14,.069),s(dt,Be,.967,E,.721,.069,.14,1.38),r(dt,Be,-.944,E,-1.926,E-.423,1.505,.124,.068)}s(dt,Be,-1.913,.565,1.504,.088,1.068,.088),s(dt,Be,.949,.986,.088,.085,.936,.085);const _t=c(dt);V.remove(dt);const wt=e(t);for(const L of[-1,1]){const E=e(wt,0,0,L*3,L===1?0:Math.PI);for(let P=-22;P<=22;P++)s(E,b,.2*P-.016,(Ie+Ye)/2,.011,.016,Ye-Ie,.029);const v=e(wt,L*4.5,0,0,L*Math.PI/2);for(let P=-3;P<=3;P++){const O=P*.2-.4*L-.012,B=zr(O)-Ie;s(v,b,O,B/2+Ie,.059,.015,B,.031)}}const Pt=c(h);t.remove(h);const xt=c(wt);t.remove(wt);const[K,N,H,ct]=u.children;u.add(c(),xt,_t,Pt,rt);function k(L,E,v=1,P=E[0]){const O=P?n.map(P):null;!!O!=!!L.map&&(L.needsUpdate=!0),L.map=O,L.color.set(Zn(E)).multiplyScalar(v)}function Z(L){const E=Mr(L);k(_,E.front,1.21),k(d,E.side,1.13),k(b,E.side,.91,null),k(f,E.roof,1.14,E.roof[0]==="seam"?null:E.roof[0]),k(U,E.roof,1.04,null),k(C,E.roof,.81,null),k(I,E.front,1.02,E.front[0]==="plank"?"grain":null),k(M,E.soffits,1.125),k(S,E.soffits,1.04,E.soffits[0]==="plank"?"grain":E.soffits[0]),k(T,E.porch,1.05,"grain"),k(y,E.base,.825),k(x,E.windows,.99,E.windows[1]>5?"grain":null),A.color.set(E.trim?Zn(E.windows):kr),K.visible=H.visible=E.guard,N.visible=ct.visible=E.roof[0]==="seam",rt.visible=["metal","seam"].includes(E.roof[0]),_t.visible=E.rail,xt.visible=E.side[0]==="metal",Pt.visible=!E.uniform&&(E.side[0]!==E.front[0]||E.side[1]!==E.front[1])}return{model:u,update:Z,glass:p,roof:f,lamps:[[-.59,2.31,3.54],[.95,2.31,3.54],[.16,2.79,4.24]]}}const Je=4.45,we=5.075,Xs=we-2.15,Al=we-4.61,ns=we-1.5,qs=.35,In=.705,yn=3.665,ma=7.79,go=.45,Cl=Math.atan(go),Xx=Math.hypot(1,go),Un=n=>ma-go*Math.abs(n),_e="#fbfaf5",Pi="#2b2c31",ra="#18191c";function qx(n){const{root:t,group:e,material:i,box:s,beam:r,pole:o,panel:a,polygon:l,batch:c}=qi(),u=(K=.74)=>i(_e,{roughness:K}),h=u(),m=u(),p=u(),g=u(),_=u(),d=u(.52),f=u(.53),M=u(),y=u(),x=Na(n.panorama),T=u(.52),C=u(),A=i("#bebeb6",{roughness:.36,metalness:.3}),I=new gn({color:"#fff6d3"}),b={rails:e(t),guards:e(t),seams:e(t),carport:e(t),carSeams:e(t),carGuards:e(t)};function S(K,N,H,ct,k,Z=k,L=0,E=0,v=!1){const P=H-N,O=Math.max(k,Z)-ct,B=(N+H)/2,G=$=>k+(Z-k)*($-N)/P;l(K,x,[[N,ct],[H,ct],[H,Z],[N,k]],.076,($,F)=>[($-N)/P,(F-ct)/O]);for(const[$,F,j,st,ht]of[[C,.059,.073,.135,0],[T,.062,.105,.086,.049],[ra,.013,.089,.041,.108]]){s(K,$,B,ct+F/2+ht,j,P-2*ht,F,st);for(const R of[N+ht+F/2,H-ht-F/2]){const w=G(R)-ht;s(K,$,R,(ct+ht+w)/2,j,F,w-ct-ht,st)}r(K,$,N+ht,G(N+ht)-F/2-ht,H-ht,G(H-ht)-F/2-ht,j,F*1.1,st)}if(s(K,C,B,ct,.108,P+.054,.029,.225),s(K,Pi,B,ct-.029,.065,P+.02,.02,.098),L){const $=N+P*L,F=G($)-.066;if(s(K,ra,$,(ct+F)/2,.086,.1,F-ct-.09,.038),s(K,T,$,(ct+F)/2,.108,.078,F-ct-.08,.091),v){const j=Z>k?H:N;s(K,T,($+j)/2,G($)-.132,.107,Math.abs($-j)-.075,.068,.075)}}E&&(s(K,ra,B,E,.085,P-.14,.091,.032),s(K,T,B,E,.106,P-.15,.065,.08))}function U(K,N,H,ct,k=ct,Z=!1){a(K,p,N,H,0,qs,0),s(K,Pi,(N+H)/2,qs,.002,H-N,.044,.089),a(K,h,N,H,qs,yn,0,(E,v)=>[E/2.26,v/1.88]);const L=[[H,k]];Z&&L.push([0,Un(0)-.055]),l(K,m,[[N,yn],[H,yn],...L,[N,ct]],0),s(K,Pi,(N+H)/2,yn,.014,H-N,.031,.048);for(const[E,v]of[[N,ct],[H,k]])s(K,_e,E,(v+yn)/2,.015,.087,v-yn,.064)}const z=e(t,0,0,we),W=e(t,0,0,-we,Math.PI),et=e(t,0,0,Xs),V=e(t,0,0,ns);for(const[K,N,H]of[[z,-2.5,1.95],[W,-Je,Je],[et,-Je,-2.5],[V,1.95,Je]])U(K,N,H,Un(N)-.055,Un(H)-.055,N<0&&H>0);for(const[K,N,H]of[[-2.01,-.23,.4],[.2,1.42,0]])S(z,K,N,1.12,3.126,3.126,H,1.688),S(z,K,N,4.117,Un(K)-.57,Un(N)-.57,H,4.71);for(const[K,N]of[[-2.36,-.56],[.56,2.36]])S(W,K,N,4.151,Un(K)-.56,Un(N)-.56,.5,4.72,!0);S(W,-2.36,-.56,1.11,3.12,3.12,.41,1.67);for(const K of[1.01,2.756])S(W,K-.44,K+.44,1.595,3.12);for(const K of[-1,1]){const N=e(t,K*Je,0,0,K*Math.PI/2);K>0?(U(N,-ns,we,Un(Je)-.055),S(N,.124,1.01,3.056,4.882)):(U(N,-we,Xs,Un(Je)-.055),S(N,-1.035,-.185,1.58,3.08));const H=K>0?1.95:-2.5,ct=e(t,H,0,0,K*Math.PI/2);if(U(ct,K>0?-we:Xs,K>0?-ns:we,Un(H)-.055),K>0)for(const k of[In,yn])S(ct,-4.86,-3.82,k+.013,k+2.28,k+2.28,0,k+.61),s(ct,A,-3.983,k+.994,.164,.149,.032,.058)}const Y=e(et,-3.342,In,0);s(Y,ra,0,1.095,.055,1.144,2.21,.13),s(Y,Pi,0,1.066,.118,1.037,2.136,.122),s(Y,"#393839",0,1.061,.177,.976,2.069,.048);for(let K=0;K<5;K++)s(Y,Pi,0,.331+K*.336,.201,.966,.009,.009);s(Y,A,-.388,1,.212,.059,.196,.035),o(Y,A,-.388,1.036,.22,-.388,1.036,.309,.019),o(Y,A,-.388,1.036,.309,-.215,1.036,.309,.019);for(const[K,N]of[[et,-4.105],[V,2.35],[V,4.08]]){s(K,Pi,N,2.638,.084,.144,.319,.161);for(const H of[2.499,2.777])s(K,I,N,H,.095,.15,.044,.164)}function it(K,N,H,ct,k,Z=!1){const L=N-K,E=ct-H,v=(K+N)/2,P=(H+ct)/2;if(!Z){const $=e(t,0,0,ct);a($,p,K,N,0,qs,0);for(const[F,j]of[[K,-1],[N,1]]){const st=e(t,F,0,P,j*Math.PI/2);a(st,p,-E/2,E/2,0,qs,0)}s(t,Pi,v,qs,P,L+.024,.035,E+.027)}const O=Z?y:_;for(let $=0;$<3;$++)s(t,O,v,k-.102-$*.109,P,L,.105,E);s(t,Pi,v,k-.056,P,L+.032,.025,E+.032);const B=Math.ceil(E/.138),G=E/B;for(let $=0;$<B;$++)s(t,g,v,k-.022,H+($+.5)*G,L+.024,.044,G-.005)}it(-Je,-2.5,Xs,we,In),it(1.95,Je,ns,we,In),it(Je,7.95,Al,we,In),it(1.95,Je,ns,we,yn,!0),s(t,y,3.215,yn-.207,we+.018,2.601,.308,.085),s(t,M,3.2,yn-.392,(we+ns)/2,2.5,.04,1.51);for(const[K,N]of[[-Je,-2.5],[1.95,Je]]){const H=(K+N)/2,ct=N-K;for(let k=0;k<3;k++){const Z=In*(3-k)/4,L=we+.158+k*.3;s(t,g,H,Z-.034,L,ct,.068,.342),s(t,_,H,Z-.105,L+.11,ct-.079,.081,.05)}for(const k of[-1,1]){const Z=H+k*(ct/2-.078),L=e(t,Z,0,we,-Math.PI/2);r(L,_,-.024,.491,.869,.043,0,.152,.108);const E=e(b.rails,Z,0,we,-Math.PI/2);for(const[v,P]of[[0,In],[.883,.169]])s(E,_e,v,P+.422,0,.09,.859,.094),s(E,_e,v,P+.858,0,.115,.035,.114);for(let v=0;v<4;v++)r(E,_e,0,.913+.188*v,.883,.377+.188*v,0,.092,.057)}}function tt(K,N,H,ct,k,Z,L=0,E=2){const v=e(t,K,ct,N,L),P=k*Z+.05;for(let O=0;O<=E;O++)s(v,_e,O*H/E,P/2,0,.098,P,.095);for(let O=0;O<k;O++)s(v,_e,H/2,.132+O*Z,.046,H+.06,.117,.05);s(v,_e,H/2,P,.004,H+.123,.047,.118)}tt(2.023,4.99,2.353,yn,4,.21,0,1),tt(4.376,4.99,1.36,yn,4,.21,Math.PI/2,1),tt(4.501,4.996,3.362,In,4,.21),tt(7.86,4.995,4.45,In,4,.21,Math.PI/2),tt(4.5,Al+.074,3.37,In,10,.21);for(let K=0;K<25;K++)s(t,_e,-4.39,.853+.185*K,3.983,.065,.101,2.104);for(const K of[-4.396,4.399])s(t,_e,K,3.129,5.01,.135,4.895,.137),s(t,_e,K,3.127,K<0?Xs+.045:ns+.045,.119,4.888,.116);const rt=b.carport;s(rt,"#7c7972",-6.284,-.019,-1.075,3.669,.085,8.29);for(let K=0;K<6;K++)for(let N=0;N<14;N++){const H=["#b8b5ae","#bab7b0","#b3b0a9"][(K*7+N*N+2*K*N)%3];s(rt,H,-7.795+K*.605,.037,-4.91+N*.59,.6,.035,.583)}function dt(K,N,H,ct,k,Z,L=!1){const E=L?b.carport:t,v=L?b.carGuards:b.guards,P=L?b.carSeams:b.seams,O=ct-(H-N)*go,B=(H-N)*Xx,G=(k+Z)/2,$=Z-k,F=(N+H)/2*K,j=a(E,d,-$/2,$/2,0,B,0);j.position.set(H*K,O,G),j.rotation.set(Cl-Math.PI/2,K*Math.PI/2,0,"YXZ");function st(X,ot,ft,Mt,St){s(E,X,F,(ct+O)/2+ot,ft,B,Mt,St).rotation.z=-K*Cl}st(M,-.127,G,.195,$-.04);for(const X of[k,Z])st(y,-.125,X,.206,.113),st(f,-.014,X,.073,.145);s(E,y,H*K,O-.133,G,.098,.193,$+.084),s(E,f,H*K,O-.024,G,.119,.052,$+.158);const ht=K*(H+.107);o(E,_e,ht,O-.169,k-.06,ht,O-.169,Z+.06,.083,12);for(let X=0;X<$;X+=.89)s(E,_e,K*(H+.06),O-.199,k+.12+X,.145,.045,.045);const R=K*(N?8.028:4.573),w=k+.738,J=O-.382;o(E,_e,ht,O-.165,w,ht,J,w,.055),o(E,_e,ht,J,w,R,J-.186,w,.055),o(E,_e,R,J-.186,w,R,.445,w,.055),o(E,_e,R,.445,w,R+.164*K,.317,w,.056);for(let X=0;X<$/.495;X++){const ot=k+.193+X*.495;if(ot>Z-.064)break;s(P,f,F,(ct+O)/2+.023,ot,B,.058,.032).rotation.z=-K*Cl}const nt=K*(H-.55),ut=O+.55*go;for(const X of[.095,.184])o(v,f,nt,ut+X,k+.2,nt,ut+X,Z-.2,.019);for(let X=k+.35;X<Z-.22;X+=.768)s(v,f,nt,ut+.087,X,.093,.23,.033)}for(const K of[-1,1]){dt(K,0,5.31,ma,-5.725,5.725);const N=K===-1,H=N?b.carport:t,ct=N?-we:Al,k=N?Xs:we,Z=(ct+k)/2,L=k-ct;dt(K,Je,8.588,4.92,ct-.597,k+.626,N);const E=N?4:1;for(let v=0;v<=E;v++){const P=ct+.074+(L-.148)*v/E,O=N?.114:In;s(H,_e,K*7.884,(O+3.146)/2,P,.156,3.146-O,.162),s(H,_e,K*7.884,2.955,P,.207,.195,.214),N&&s(H,"#747679",K*7.884,.123,P,.197,.246,.197)}s(H,_e,K*7.884,2.963,Z,.181,.202,L+.635),s(H,_e,K*4.538,4.546,Z,.177,.198,L+.122);for(const v of[.1,.51,.91])s(t,_e,K*Je,5.236,-we+v*2*we,.178,.174,.198);for(const v of[1.926,4.414])s(t,_e,v*K,Un(v)-.259,0,.166,.193,11.599)}o(t,f,0,ma,-5.823,0,ma,5.823,.112,12);const _t=new Ne,wt={};for(const[K,N]of Object.entries(b))wt[K]=c(N),t.remove(N),_t.add(wt[K]);_t.add(c());function Pt(K,N,H=1,ct=N[0]){const k=ct?n.map(ct):null;!!k!=!!K.map&&(K.needsUpdate=!0),K.map=k,K.color.set(Zn(N)).multiplyScalar(H)}function xt(K){const N=Mr(K),H=N.roof[0]==="seam";for(const[ct,k]of[[h,N.front],[m,N.side]]){const Z=k[0]==="brick"&&k[1]===0,L=k[0]==="brick"?1.55:k[0]==="siding"&&k[1]===5?.78:1.26;Pt(ct,k,Z?1.98:L,Z?"sand":k[0]),Z&&ct.color.multiply(new Jt(1,1.14,1.38))}Pt(d,N.roof,1.33,H?null:N.roof[0]),Pt(f,N.roof,.85,null),Pt(T,N.windows,1.07,N.windows[1]>5?"grain":null),C.color.set(N.trim?Zn(N.windows):_e),Pt(M,N.soffits,1.23),Pt(y,N.soffits,1.08,N.soffits[0]==="plank"?"grain":null),Pt(p,N.base),Pt(g,N.porch,1.17,"grain"),Pt(_,N.porch,1.03,"grain"),wt.rails.visible=N.rail,wt.carport.visible=N.carport,wt.guards.visible=N.guard,wt.seams.visible=H,wt.carGuards.visible=N.carport&&N.guard,wt.carSeams.visible=N.carport&&H}return{model:_t,update:xt,glass:x,roof:d,lamps:[[-4.07,2.713,3.344],[2.45,2.69,4.013],[4.12,2.705,4.03],[6.76,2.706,2.56]]}}const Rl=4.5,of=3,bn=.39,We=-.2,en=3.365,He=4.93,ve=3.48,wn=1.74,Gn=5.02,Js=Math.PI/6,oa=Math.cos(Js),xh=Math.tan(Js),aa=en+ve*xh,la=en+wn*xh,Ce="#fbfaf3",pn="#25262a",Pl="#141517";function Yx(n){const{root:t,group:e,material:i,add:s,box:r,beam:o,pole:a,panel:l,polygon:c,batch:u}=qi(),h=(k=.76)=>i(Ce,{roughness:k}),m=h(),p=h(),g=h(.68),_=h(.57),d=i(Ce,{side:mn}),f=h(),M=h(),y=h(),x=h(.55),T=h(),C=h(),A=Na(n.panorama),I=new gn({color:"#fff1bd"}),b={guards:e(t),rails:e(t),seams:e(t)},S=i("#33343a",{metalness:.18,roughness:.36}),U=i("#b9b7ac",{metalness:.32,roughness:.27});function z(k,Z,L,E,v,P=!0){const O=e(k,Z,L,0),B=E/2,G=v/2;l(O,A,-B,B,-G,G,.067,($,F)=>[$/E+.5,F/v+.5]);for(const $ of[-1,1])r(O,Pl,0,$*(G-.054),.075,E,.026,.034),r(O,Pl,$*(B-.054),0,.075,.026,v,.034),r(O,x,0,$*(G-.018),.09,E,.079,.075),r(O,x,$*(B-.018),0,.09,.079,v,.075),r(O,y,$*(B+.061),-.036,.07,.092,v+.294,.14),r(O,y,$*(B+.061),-.036,.144,.083,v+.294,.012);P&&(r(O,pn,0,0,.074,.096,v-.08,.034),r(O,x,0,0,.095,.075,v-.07,.072),r(O,x,.021,0,.122,.016,v-.124,.033)),r(O,y,0,-G-.052,.065,E+.144,.117,.13),r(O,y,0,-G+.004,.115,E+.26,.035,.16),r(O,y,0,G+.059,.077,E+.331,.105,.154),r(O,y,0,G+.118,.083,E+.392,.031,.176),r(O,y,0,G+.018,.081,E+.25,.03,.163)}function W(k,Z,L,E){r(k,"#787674",Z,L,.037,E,E,.069);for(const v of[-1,1])r(k,Ce,Z+E*.446*v,L,.063,E*.11,E,.068),r(k,Ce,Z,L+E*.446*v,.063,E,.11*E,.068);for(let v=-2;v<=2;v++)r(k,"#efeee7",Z,L+v*E*.151,.069,E*.779,E*.103,E*.11).rotation.x=-.527}function et(k,Z,L){const E=e(k,Z,L,0);r(E,pn,0,.13,.033,.098,.244,.065),a(E,pn,0,.18,.04,0,.231,.164,.015),a(E,pn,0,.231,.164,0,.161,.164,.016);const v=s(E,new Mi(.026,.171,.112,4),pn,0,.127,.164);v.rotation.y=Math.PI/4,r(E,I,0,-.042,.164,.151,.22,.151);for(const O of[-1,1])for(const B of[-1,1])r(E,pn,O*.078,-.041,.164+B*.078,.018,.228,.018);for(const O of[-.149,.074])r(E,pn,0,O,.164,.2,.031,.2);const P=s(E,new Mi(.141,.033,.066,4),pn,0,-.197,.164);P.rotation.y=Math.PI/4}for(const k of[-1,1]){const Z=e(t,k*Rl,0,0,k*Math.PI/2),L=e(t,0,0,k*of,k===1?0:Math.PI);l(Z,M,-2.962,2.962,0,bn,-.038),l(L,M,-4.462,4.462,0,bn,-.038),r(Z,pn,0,bn-.009,-.008,6,.037,.119),r(L,pn,0,bn-.009,-.008,9,.037,.119);const E=aa-of*xh-.055;c(Z,p,[[-3,bn],[3,bn],[3,E],[0,aa-.055],[-3,E]],0),l(L,m,-Rl,Rl,bn,E,0);for(const v of[-1,1]){const P=E-bn-.055;r(L,Ce,v*4.462,bn+P/2,.006,.12,P,.079),r(Z,Ce,v*2.961,bn+P/2,.006,.12,P,.079),z(Z,v*1.285,2.229,1.128,1.28),et(Z,v*2.408,2.503)}W(Z,0,4.635,.421),k===1?(z(L,-2.785,2.229,1.128,1.28),et(L,-.54,2.375)):z(L,.548,2.567,.59,.614,!1)}function V(k,Z){c(k,g,Z,0),c(k,d,Z,-.121,(L,E)=>[L/1.26,E/1.26])}function Y(k,Z,L){const E=e(t,k,en,Z,L);return E.rotation.set(Js-Math.PI/2,E.rotation.y,0,"YXZ"),E}function it(k,Z,L){const E=(Z+L)/2,v=L-Z;r(k,f,E,en-.126,ve-.022,v,.219,.079),r(k,_,E,en-.017,ve+.009,v,.048,.045),r(k,Ce,E,en-.112,ve+.067,v,.121,.113),a(k,Ce,Z,en-.167,ve+.081,L,en-.167,ve+.081,.053,12),r(k,Ce,E,en-.045,ve+.127,v,.028,.026);for(let P=Z+.18;P<L;P+=.7)r(k,"#dcdad3",P,en-.137,ve+.11,.026,.11,.053)}function tt(k,Z){const L=(E,v,P,O)=>a(k,Ce,Z,E,v,Z,P,O,.051,14);L(en-.125,ve+.05,3.012,ve+.05),L(3.018,ve+.05,2.87,3.122),L(2.876,3.122,.523,3.122),L(.536,3.122,.39,3.297);for(const E of[.611,1.683,2.785])a(k,"#d6d5d2",Z,E-.024,3.122,Z,E+.024,3.122,.062,12),r(k,"#bbbcb6",Z,E,3.039,.061,.043,.09)}const rt=ve/oa,dt=wn/oa;for(const k of[-1,1]){const Z=e(t,0,0,0,k===1?0:Math.PI),L=Y(0,ve*k,Z.rotation.y),E=k===1?[[-He,We-wn],[We+wn,He]]:[[-He,He]];k===1?(V(L,[[-He,0],[We-wn,0],[We,dt],[We,rt],[-He,rt]]),V(L,[[We,dt],[We+wn,0],[He,0],[He,rt],[We,rt]])):V(L,[[-He,0],[He,0],[He,rt],[-He,rt]]);for(const[$,F]of E){it(Z,$,F);const j=e(b.guards,0,en,k*ve,Z.rotation.y);j.rotation.set(Js-Math.PI/2,j.rotation.y,0,"YXZ");for(const st of[.068,.146])a(j,_,$+.11,.568,st,F-.11,.568,st,.018);for(let st=$+.17;st<F-.096;st+=.698)r(j,_,st,.568,.08,.033,.081,.178),r(j,_,st,.568,.016,.063,.17,.041)}const v=e(b.seams,0,en,k*ve,Z.rotation.y);v.rotation.set(Js-Math.PI/2,v.rotation.y,0,"YXZ");for(let $=-He+.19;$<He;$+=.48){const F=k===1?Math.max(0,wn-Math.abs($-We))/oa:0;r(v,_,$,(rt+F)/2,.022,.028,rt-F,.047)}for(const $ of[-1,1])tt(Z,4.315*$),r(L,f,$*(He-.024),rt/2,-.109,.064,rt+.031,.176),r(L,_,$*He,rt/2,-.025,.072,rt+.055,.088);const P=Y(We+k*wn,0,k*Math.PI/2),O=ve-wn,B=[[ve,0],[Gn,0],[Gn,dt],[O,dt]];V(P,k<0?B:B.reverse().map(([$,F])=>[-$,F])),r(P,f,-k*(Gn-.021),dt/2,-.109,.068,dt+.052,.182),r(P,_,-k*Gn,dt/2,-.023,.074,dt+.047,.083),r(P,f,-k*(ve+Gn)/2,.018,-.133,Gn-ve,.087,.188),r(P,_,-k*(ve+Gn)/2,-.017,-.014,Gn-ve,.074,.061),a(t,_,We+k*wn,en+.025,ve,We,la+.025,O,.045);const G=e(b.seams,We+k*wn,en,0,k*Math.PI/2);G.rotation.set(Js-Math.PI/2,G.rotation.y,0,"YXZ");for(let $=Gn-.205;$>O;$-=.48){const F=Math.max(0,ve-$)/oa;r(G,_,-k*$,(F+dt)/2,.022,.028,dt-F,.047)}}a(t,_,-He-.032,aa,0,He+.032,aa,0,.082,12),a(t,_,We,la,ve-wn,We,la,Gn+.058,.065,12);const _t=e(t,We,0,3),wt=e(_t,0,0,1.5),Pt=e(_t,.559,.737,0);r(Pt,y,0,1.077,.059,1.111,2.223,.118),r(Pt,Pl,0,1.052,.101,1.026,2.116,.123),r(Pt,S,0,1.06,.153,.939,2.03,.072);for(const k of[.524,1.573])r(Pt,pn,0,k,.19,.752,.825,.021),r(Pt,S,0,k,.204,.688,.744,.022);r(Pt,U,-.385,.923,.222,.056,.209,.029),a(Pt,U,-.382,.984,.221,-.382,.984,.301,.02),a(Pt,U,-.382,.984,.301,-.224,.984,.301,.016),r(Pt,pn,0,.007,.098,1.107,.046,.314),c(wt,p,[[-1.512,3.107],[1.512,3.107],[1.512,3.375],[0,la-.101],[-1.512,3.375]],0),W(wt,0,3.776,.294),r(_t,d,0,3.185,.863,3.028,.105,1.914);for(const k of[-1.51,1.51])r(_t,f,k,3.223,.756,.081,.177,1.505);r(wt,f,0,3.116,0,3.085,.137,.16),r(wt,Ce,0,3.04,0,2.499,.046,.127),l(wt,M,-1.23,1.23,0,bn,-.026);for(const k of[-1,1]){const Z=e(_t,1.228*k,0,0,k*Math.PI/2);l(Z,M,Math.min(0,-k*1.493),Math.max(0,-k*1.493),0,bn,0),r(_t,Ce,k*1.173,1.898,1.417,.139,2.348,.14);for(const L of[.764,2.995])r(_t,Ce,k*1.173,L,1.417,.177,.084,.173)}r(_t,pn,0,.401,.75,2.508,.046,1.527);for(let k=0;k<3;k++)r(_t,C,0,.465+k*.09,.75,2.508,.087,1.518);for(let k=0;k<11;k++)r(_t,T,0,.705,.07+k*.138,2.558,.062,.133);for(let k=0;k<3;k++)r(wt,T,.593,.526-k*.18,.151+k*.294,1.199,.064,.315),r(wt,C,.593,.438-k*.18,.255+k*.294,1.14,.129,.062);for(const k of[.051,1.136]){const Z=e(wt,k,0,0,-Math.PI/2);o(Z,C,0,.528,.865,.029,0,.152,.1)}const xt=e(b.rails,We,0,3);for(const k of[-1.172,1.172])r(xt,Ce,k,1.183,.111,.106,.901,.104);r(xt,Ce,.014,1.18,1.439,.113,.92,.116);for(const k of[.014,1.172])r(xt,Ce,k,.555,2.387,.113,1.11,.116),r(xt,Ce,k,1.12,2.387,.149,.046,.145);for(let k=0;k<3;k++){const Z=.965+k*.305;r(xt,Ce,-.581,Z,1.476,1.194,.126,.069);for(const L of[-1.172,1.172])r(xt,Ce,L,Z,.762,.068,.126,1.304);for(const L of[.014,1.172]){const E=e(xt,L,0,0,-Math.PI/2);o(E,Ce,1.456,Z,2.396,Z-.553,0,.121,.071)}}const K=new Ne,N={};for(const[k,Z]of Object.entries(b))N[k]=u(Z),K.add(N[k]),t.remove(Z);K.add(u());function H(k,Z,L=1,E=Z[0]){const v=E?n.map(E):null;!!v!=!!k.map&&(k.needsUpdate=!0),k.map=v,k.color.set(Zn(Z)).multiplyScalar(L)}function ct(k){const Z=Mr(k);H(p,Z.front,1.31),H(m,Z.side,1.21),H(g,Z.roof,1.35,Z.roof[0]==="seam"?null:Z.roof[0]),H(_,Z.roof,.82,null),H(d,Z.soffits,1.175),H(f,Z.soffits,1.03,Z.soffits[0]==="plank"?"grain":null),H(x,Z.windows,1.05,Z.windows[1]>5?"grain":null),y.color.set(Z.trim?Zn(Z.windows):Ce),H(T,Z.porch,1.2,"grain"),H(C,Z.porch,1.04,"grain"),H(M,Z.base,.972),N.guards.visible=Z.guard,N.rails.visible=Z.rail,N.seams.visible=Z.roof[0]==="seam"}return{model:K,update:ct,glass:A,roof:g,lamps:[[-.54,2.36,3.55],...[-1,1].flatMap(k=>[-2.408,2.408].map(Z=>[k*5.04,2.5,Z]))]}}const Br=new q;function Sn(n,t,e,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Br.copy(t),Br[i]=0,Br.normalize();const c=.5*o/(o+a),u=1-Br.angleTo(n)/l;return Math.sign(Br[e])===1?u*c:a/(o+a)+c+c*(1-u)}class Ui extends xs{constructor(t=1,e=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new q,c=new q,u=new q(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,m=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,_=new q,d=.5/o;for(let f=0,M=0;f<h.length;f+=3,M+=2)switch(l.fromArray(h,f),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),h[f+0]=u.x*Math.sign(l.x)+c.x*r,h[f+1]=u.y*Math.sign(l.y)+c.y*r,h[f+2]=u.z*Math.sign(l.z)+c.z*r,m[f+0]=c.x,m[f+1]=c.y,m[f+2]=c.z,Math.floor(f/g)){case 0:_.set(1,0,0),p[M+0]=Sn(_,c,"z","y",r,i),p[M+1]=1-Sn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[M+0]=1-Sn(_,c,"z","y",r,i),p[M+1]=1-Sn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[M+0]=1-Sn(_,c,"x","z",r,t),p[M+1]=Sn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),p[M+0]=1-Sn(_,c,"x","z",r,t),p[M+1]=1-Sn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),p[M+0]=1-Sn(_,c,"x","y",r,t),p[M+1]=1-Sn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[M+0]=Sn(_,c,"x","y",r,t),p[M+1]=1-Sn(_,c,"y","x",r,e);break}}static fromJSON(t){return new Ui(t.width,t.height,t.depth,t.segments,t.radius)}}function dd(n,t){const{root:e,add:i,material:s,batch:r}=qi(),o=n==="svoi",a=new Ne,l=yi(25892),{sin:c,cos:u,PI:h}=Math,m=Hn(t?1024:1536),p=m.getContext("2d"),g=t?Math.max(t.width,t.depth)+10:24,_=m.width/g;p.scale(_,_),p.translate(g/2,g/2);function d(xt,K,N,H,ct,k,Z=0){p.save(),p.filter="blur("+ct*_+"px)",p.translate(xt,K),p.rotate(Z),p.fillStyle="rgba(40,34,25,"+k+")",p.fillRect(-N/2,-H/2,N,H),p.restore()}const f=n==="timbaxl",M=s("#bfbdb4",{roughness:.93}),y=[];if(t){for(const[K,N,H,ct]of t.footprints)d(K+.49,N-.25,H+.64,ct+.63,.91,.26),d(K,N,H+.14,ct+.16,.286,.53),d(K,N,H+.04,ct+.04,.063,.63);const xt=new Ui(1.22,.078,.426,2,.022);for(const K of t.decks){if(K.step===!1)continue;const N=K.face*h/2,H=K.step;for(let ct=0;ct<3;ct++){const k=K.d/2+1.184+.49*ct,Z=K.cx-t.cx+u(N)*H+c(N)*k,L=K.cz-t.cz+u(N)*k-c(N)*H;i(e,xt,M,Z,.018,L).rotation.y=N,d(Z,L,1.26,.446,.057,.59,N),y.push([Z,L])}}}else if(f){d(1.05,-.46,10.96,11.86,1.3,.24,-.05);for(const[K,N,H,ct]of[[0,0,8.94,10.18],[6.196,2.77,3.51,4.63]])d(K+.34,N-.18,H+.37,ct+.37,.62,.48),d(K,N,H,ct,.112,.72);const xt=new Ui(1.56,.078,.43,2,.028);for(const K of[-3.475,3.2]){d(K,5.52,2.1,1.12,.144,.45);for(let N=0;N<3;N++){const H=6.294+.493*N;i(e,xt,M,K,.018,H),d(K,H,1.57,.44,.049,.52)}}}else if(d(1.59,-.76,10.96,7.86,1.37,.158,-.093),d(.63,-.43,9.6,6.59,.66,.205),d(.26,-.14,9.03,6.05,.34,.23),d(0,0,9.15,6.23,.39,.39),d(0,0,9,6.04,.082,.72),d(-.16,3.8,3.17,1.68,.37,.31),d(o?-.2:.12,3.78,o?2.54:2.1,1.56,.057,.69),o){d(.416,4.96,1.24,1.03,.12,.55);const xt=new Ui(1.29,.077,.46,2,.022);for(let K=0;K<3;K++){const N=5.61+.526*K;i(e,xt,M,.42,.018,N),d(.42,N,1.3,.47,.045,.58)}}else{const xt=new Ui(.49,.077,1.24,2,.022);for(let K=0;K<5;K++){const N=-1.978-.56*K;i(e,xt,M,N,.018,3.77),d(N,3.77,.494,1.27,.048,.58)}}const x=s("#383a36",{roughness:.69}),T=["#88837b","#9c988e","#b9b6aa","#7e7b73","#cbc8bd"];function C(xt,K,N){const H=i(e,new eh(N,0),T[Math.floor(l()*5)],xt,.017,K);H.rotation.set(l(),l()*6,l()),H.scale.set(1,.5+l()*.52,.6+l()*.45)}const A=[],I=[];function b(xt,K,N,H,ct=1){A.push(...xt,...K,...N);for(const k of[.57,.81,1.11])I.push(H.r*k*ct,H.g*k*ct,H.b*k*ct)}function S(xt,K,N,H,ct,k,Z,L,E){const v=u(H),P=c(H),O=Z*P,B=-Z*v,G=[xt+O*.6,K,N+B*.6],$=[xt-O*.6,K,N-B*.6],F=xt+v*ct*.34,j=N+P*ct*.34,st=[F+O,K+k*.63,j+B],ht=[F-O,K+k*.63,j-B],R=[xt+ct*v,K+k*E,N+ct*P];b(G,$,st,L,.57),b($,ht,st,L,.76),b(st,ht,R,L,1.12)}const U=[],z=["#465028","#727e3f","#8d9551","#a19854","#aba65c","#626b34"].map(xt=>new Jt(xt));function W(xt,K,N,H=0,ct=!1){for(let k=0;k<(ct?320:108);k++){const Z=l()*2*h,L=l(),E=(.46+l()*.55)*(1-L*.32),v=z[Math.floor(l()*z.length)];if(S(xt+N*L*u(Z)*.132,H,K+N*L*c(Z)*.132,Z,L*N*.71,N*E,(ct?.014:.011)*N,v,1.12-L*L*.65),k<14){const P=l()*.59;S(xt,H,K,Z,N*P,N*(.92+l()*.36),.003*N,v,1.02)}}H||d(xt,K,N*.66,N*.66,N*.19,.66)}const et=["#303e19","#445221","#64712b","#81923a","#98a441","#65732a","#425f22"].map(xt=>new Jt(xt));function V(xt,K,N,H=0){U.push({x:xt,y:H,z:K,r:N});const ct=i(e,new uo(N*.83,1),"#29351a",xt,H+N*.49,K);ct.scale.y=.886;for(let k=0;k<1350;k++){const Z=l()*2*h,L=l()*1.55-.55,E=Math.sqrt(1-L*L),v=N*(.82+.21*l()),P=xt+v*E*u(Z),O=K+v*E*c(Z),B=H+N*.5+.9*v*L,G=et[Math.floor(l()*7)].clone().multiplyScalar(.38+L*.76+l()*.57),$=N*(l()-.5)*.216,F=N*(l()-.5)*.217;b([P+$,B,O+F],[P-$,B-N*.017,O-F],[P+.125*N*u(Z),B+N*(.085+l()*.13),O+.125*N*c(Z)],G)}H||d(xt,K,N*1.95,N*1.95,N*.45,.67)}function Y(xt,K,N,H=1){const ct=u(N),k=c(N),Z=(L,E)=>[xt+(ct*L+k*E)*H,K+(k*L-ct*E)*H];for(let L=0;L<34;L++){const[E,v]=Z(l()*2.2-1.08,l()*.61-.28);C(E,v,(.02+l()*.077)*H)}d(xt,K,2.1*H,.52*H,.138,.31,N),V(...Z(-.13,-.018),.416*H),V(...Z(.406,-.063),.234*H),W(...Z(-.694,-.07),.61*H),W(...Z(.069,.317),.318*H),W(...Z(.752,.005),.44*H),W(...Z(-.438,.294),.246*H);for(let L=0;L<9;L++)W(...Z(l()*1.7-.85,l()*.24+.175),(.095+l()*.125)*H)}if(t){const xt=[];for(const[K,N,H,ct]of t.footprints)for(const k of[0,1,3,2]){const Z=k*h/2;for(const L of[-1,1]){const E=L*((k%2?ct:H)/2-1.11),v=(k%2?H:ct)/2+.53,P=K+u(Z)*E+c(Z)*v,O=N+u(Z)*v-c(Z)*E;xt.length>=8||y.some(([B,G])=>Math.hypot(B-P,G-O)<1.86)||xt.some(([B,G])=>Math.hypot(B-P,G-O)<1.91)||t.footprints.some(([B,G,$,F])=>Math.abs(P-B)<$/2+.39&&Math.abs(O-G)<F/2+.39)||t.blocks.some(B=>B.walls[0].includes("g")&&Math.abs(O-(B.z-t.cz+B.d/2))<1.4&&P<B.x-t.cx-B.w/2+4.05)||(xt.push([P,O]),Y(P,O,h-Z,.84+l()*.16))}}}else if(f)Y(-1.379,5.539,h,.976),Y(.693,5.525,h,1.068),Y(5.632,5.586,h,1.07),Y(7.451,5.544,h,.874),Y(8.389,3.86,h/2,.872),Y(4.966,-2.36,h/2,1.16),Y(-4.926,4.16,-h/2,.902),Y(-2.885,-5.562,0,1.1),Y(2.612,-5.58,0,.92);else{Y(-4.986,1.65,-h/2,1.09),Y(-4.906,-1.84,-h/2,.83),V(-4.912,-2.523,.254);for(let xt=0;xt<115;xt++){const K=l()*5.92-2.96,N=-4.485-l()*.255;C(N,K,.026+l()*.063),xt%12===0&&W(N,K,l()*.256+.051)}d(-4.54,0,.33,5.87,.096,.4),Y(2.372,3.526,h,.932),Y(4.128,3.477,h,.846),W(3.469,3.432,.775),V(4.228,3.536,.502),V(3.722,3.837,.258),Y(4.921,-.7,h/2,.83),Y(-2.586,-3.466,0,.98),Y(3.03,-3.412,0,.72),o&&(Y(-2.797,3.503,h,1.01),V(-1.9,3.876,.31),W(-1.693,4.14,.43),W(1.53,4.47,.53),V(1.74,4.245,.32),V(-1.27,4.854,.405),d(-.62,4.958,.4,.4,.075,.52))}if(!t){const xt=f?2.395:o?-.62:-.432,K=f?4.636:o?4.958:3.532,N=f?3.665:o?0:.55;i(e,new Mi(.197,.136,.359,24),x,xt,N+.181,K),i(e,new Mi(.207,.205,.046,24),x,xt,N+.35,K),W(xt,K,.462,N+.35,!0)}const it=new Le;it.setAttribute("position",new re(A,3)),it.setAttribute("color",new re(I,3)),it.computeVertexNormals();const tt=new Te(it,new qf({side:mn,vertexColors:!0}));tt.castShadow=tt.receiveShadow=!0,a.add(tt,r());const rt=new Te(new Xi(g,g),new gn({map:new Ms(m),transparent:!0,depthWrite:!1}));rt.rotation.x=-h/2,a.add(rt);const dt=new Ne,_t=new uo(1,1),wt=s("#e9f4ff");for(const{x:xt,y:K,z:N,r:H}of U)i(dt,_t,wt,xt,K+H*.99,N).scale.set(.98*H,H*.61,.979*H);const Pt=r(dt);return a.add(Pt),a.winter=xt=>{Pt.visible=xt,tt.material.color.set(xt?"#a1bcc5":"#ffffff"),M.color.set(xt?"#abb5ba":"#bfbdb4")},a}const Qe="#283236",Ys="#ac6031",Hr="#d99554",Wn="#e5f1fb";function jx(n){const t=Hn(128),e=t.getContext("2d"),i=e.createRadialGradient(64,64,1,64,64,63);for(const[s,r]of[[0,1],[.35,.67],[1,0]])i.addColorStop(s,"rgba("+n+","+r+")");return e.fillStyle=i,e.fillRect(0,0,128,128),new Ms(t)}function pd(n,t,e){const{root:i,add:s,box:r,pole:o,batch:a}=qi(),l=yi(250+n),{sin:c,cos:u,PI:h}=Math,m=new uo(1,0);function p(d,f,M,y,x,T,C){const A=s(i,m,C,d,f,M);return A.scale.set(y,x,T),A.rotation.y=l()*h,A}function g(d,f,M,y,x,T,C,A=12){return s(i,new Mi(y,x,T,A),C,d,f,M)}if(n===0){g(0,2,0,.033,.125,4,"#604633");const d=["#214934","#296148","#3a7655","#427f54","#236953"];for(let f=0;f<17;f++){const M=f/17,y=.93*(1-M)+.115,x=.68+M*3.47;g(0,x+.04,0,y*.17,y*.61,.74,d[f%3],9);for(let T=0;T<12;T++){const C=f*2.39+T*h/6,A=y*(.74+l()*.29);for(let I=0;I<3;I++){const b=A*(.32+I*.21),S=p(c(C)*b,x-b*.37+l()*.09,u(C)*b,.095+y*.15,.1+y*.1,y*.29,d[(f+T+I)%5]);S.rotation.set(.46,C,0,"YXZ"),t&&I>0&&p(S.position.x,S.position.y+.116,S.position.z,.093+y*.149,.11+y*.051,y*.265,Wn).rotation.copy(S.rotation)}}}g(0,3.98,0,0,.19,.56,t?Wn:d[2])}else if(n===1){const d="#765337";o(i,d,0,0,0,.07,1.58,-.07,.118);const f=["#658d3b","#7b9f42","#8ba54b","#547d38","#9db255"];for(let M=0;M<14;M++){const y=M*2.4,x=.52+.21*l(),T=x*c(y),C=x*u(y),A=1.53+l()*.73+M*.06;o(i,d,.05,1,-.05,T,A,C,.054);for(let I=0;I<8;I++){const b=T+l()*.8-.4,S=C+l()*.8-.4,U=A+.18+l()*.5;o(i,d,T,A,C,b,U,S,.022);const z=t?.145:.375;p(b,U,S,z,z*.92,z,t?Wn:f[I%5]),!t&&I<4&&p(b+.23*c(y),U-.17,S+.23*u(y),.067,.074,.067,"#db4024")}}}else if(n===2){for(let d=0;d<3;d++)g(0,.068+d*.088,0,.708,.708,.079,d===1?Ys:Hr,24);g(0,.269,0,.67,.67,.026,t?Wn:"#554339",24);for(let d=0;d<70;d++){const f=d*2.39,M=.62*Math.sqrt((d+.5)/70),y=c(f)*M,x=u(f)*M,T=.43+.19*l()-.12*M;if(p(y,T-.112,x,.16,.135,.14,t?"#365d53":d%2?"#659145":"#3e703d"),t)p(y,T-.02,x,.165,.099,.149,Wn);else{const C=["#f5d378","#fef6e3","#e58b93","#ae80cd"][d%4];for(let A=0;A<5;A++)p(y+.052*c(A*1.257),T,x+.052*u(A*1.257),.042,.042,.042,C);p(y,T+.031,x,.031,.034,.031,"#eca737")}}}else if(n===3){for(const d of[-.743,.743]){for(const f of[-.22,.22])r(i,Qe,d,.208,f,.077,.416,.077);r(i,Qe,d,.395,0,.089,.092,.598),r(i,Qe,d,.665,-.24,.076,.731,.075),r(i,Qe,d,.65,0,.059,.054,.507),r(i,Qe,d,.554,.207,.055,.21,.052)}for(let d=0;d<4;d++)r(i,d%2?Hr:Ys,0,.461,d*.146-.217,1.818,.063,.133),d<3&&r(i,d%2?Hr:Ys,0,.637+.161*d,-.192,1.818,.135,.066);t&&(r(i,Wn,0,.516,0,1.818,.055,.575),r(i,Wn,0,1.048,-.192,1.819,.04,.085))}else if(n===4){g(0,.162,0,.086,.173,.319,Qe),g(0,1.15,0,.043,.071,1.961,Qe);for(const d of[.28,.38,1.91])g(0,d,0,.09,.09,.062,"#ab8657");g(0,2.025,0,.208,.076,.15,Qe,8),g(0,2.287,0,.174,.144,.395,new gn({color:e?"#ffe9a8":"#f6edd6"}),8);for(const d of[-1,1])for(const f of[-1,1])o(i,Qe,d*.11,2.055,f*.11,d*.124,2.485,f*.124,.012);g(0,2.534,0,.049,.289,.155,Qe,8),t&&g(0,2.567,0,.043,.273,.148,Wn,8),g(0,2.64,0,.015,.045,.147,Qe)}else{for(const d of[-1,1]){const f=d*1.047;for(const M of[-.73,.73])o(i,Ys,f,0,M,f,2.222,0,.075),o(i,Qe,f,0,M,f,.214,M*.902,.083),o(i,Qe,d*.721,2.145,0,d*.721,.524,M*.326,.016);r(i,Hr,f,.864,0,.098,.094,.934),r(i,Qe,d*.712,.48,0,.072,.077,.63),r(i,Qe,d*.712,.725,-.216,.061,.49,.063)}r(i,Ys,0,2.193,0,2.496,.147,.152);for(let d=0;d<4;d++)r(i,Hr,0,.534,d*.148-.221,1.552,.049,.133),r(i,Ys,0,.625+.112*d,-.175,1.55,.098,.055);t&&(r(i,Wn,0,2.299,0,2.499,.066,.165),r(i,Wn,0,.585,0,1.545,.058,.596))}const _=a();if(n===4&&e){const d=new Df({map:jx("255,182,74"),transparent:!0,opacity:.65,depthWrite:!1,blending:to}),f=new Sm(d);f.position.y=2.28,f.scale.set(1.58,1.58,1),_.add(f);const M=new Te(new Xi(4.4,4.4),new gn({map:d.map,transparent:!0,opacity:.6,depthWrite:!1,blending:to}));M.position.y=.018,M.rotation.x=-h/2,_.add(M)}return _}function Sa(n){const t=Hn(768),e=t.getContext("2d"),i=yi(189);e.fillStyle=n?"#dce7f1":"#83a75c",e.fillRect(0,0,768,768);for(let r=0;r<65;r++){const o=i()*768,a=i()*768,l=i()>.42,c=e.createRadialGradient(o,a,0,o,a,40+i()*135);c.addColorStop(0,n?"#f8fcff35":l?"#e1e77c4a":"#2e663653"),c.addColorStop(1,n?"#f8fcff00":l?"#e1e77c00":"#2e663600"),e.fillStyle=c,e.fillRect(o-180,a-180,360,360)}for(let r=0;r<33e3;r++){const o=i()*768,a=i()*768;e.fillStyle=i()<.52?"rgba(255,255,194,.19)":"rgba(24,56,28,.14)",e.globalAlpha=n?.42:1,e.fillRect(o,a,1+i()*1.7,1+i()*5)}const s=new Ms(t);return s.wrapS=s.wrapT=lr,s.repeat.set(3.8,3.8),s.colorSpace=nn,s.anisotropy=4,s}function $x(){const n=new Ne,t=[Sa(!1),Sa(!0)];function e(l,c,u,h,m){const p=new Te(new Ui(l,c,u,4,.125),new fr({color:m,roughness:.95}));return p.position.y=h,p.receiveShadow=!0,n.add(p),p.material}const i=e(18,.27,16,-.149,"#ffffff"),s=e(17.91,.307,15.91,-.367,"#917153"),r=Hn(560,520),o=r.getContext("2d");o.filter="blur(18px)",o.fillStyle="#283638",o.fillRect(61,62,440,397);const a=new Te(new Xi(22.4,20.8),new gn({map:new Ms(r),transparent:!0,opacity:.38,depthWrite:!1}));return a.rotation.x=-Math.PI/2,a.position.y=-.543,n.add(a),{model:n,set(l){i.map=t[Number(l)],s.color.set(l?"#8a949f":"#907354")}}}function md(n){const t=[],e=new fr({color:"#e4eff7",map:Sa(!0),roughness:.98});e.userData.snow=!0,n.model.traverse(i=>{if(i.material!==n.roof)return;const s=new Te(i.geometry,e);s.position.y=.057,s.receiveShadow=!0,t.push({cap:s,parent:i.parent})});for(const{parent:i,cap:s}of t)i.add(s),s.visible=!1;return{set visible(i){for(const{cap:s}of t)s.visible=i}}}function Kx(n,t,e,i,s,r){const o=new Map,a=new Ne,l=new Te(new rh(.89,1,64),new gn({color:"#fffcc8",side:mn}));l.rotation.x=-Math.PI/2,l.visible=!1,n.add(a,l);const c=new m1,u=new fi(new q(0,1,0),0),h=new q,m=new _r;let p=!1,g=null,_,d,f=1,M=-1,y,x;function T(z){M=z;const W=_.items[z];l.visible=p&&!!W,l.visible&&(l.scale.setScalar(qn[W.type].r+.19),l.position.set(W.x*f,.04,W.z*f),l.material.color.set("#fffcc8"))}function C(z,W,et,V,Y){p=et,_=W,d=z.id,f=_a(d);const it=et||_.items.length>0;it&&!g&&(g=$x(),n.add(g.model)),g&&(g.model.visible=it,g.model.scale.set(f,1,f),g.set(_.winter));for(const[tt,rt]of _.items.entries()){const dt=rt.type+"-"+_.winter+"-"+(rt.type===4&&V);o.has(dt)||o.set(dt,pd(rt.type,_.winter,V)),a.children[tt]||a.add(new Ne);const _t=a.children[tt];_t.name!==dt&&(_t.clear(),_t.name=dt,_t.add(o.get(dt).clone())),_t.position.set(rt.x*f,0,rt.z*f),_t.rotation.y=rt.turn*Math.PI/4}for(;a.children.length>_.items.length;)a.remove(a.children.at(-1));T(Y)}function A(z){const W=e.getBoundingClientRect();return c.setFromCamera({x:(z.clientX-W.left)*2/W.width-1,y:1-(z.clientY-W.top)*2/W.height},t),c.ray}function I(z){let W=1/0,et=-1;function V(Y,it,tt,rt,dt){m.min.set(Y,0,it),m.max.set(tt,dt,rt),z.intersectBox(m,h)&&(W=Math.min(W,h.distanceTo(z.origin)))}if(mi[d])for(const[Y,it,tt,rt,dt]of mi[d].footprints)V(Y-tt/2,it-rt/2,Y+tt/2,it+rt/2,dt);else d==="timbaxl"?(V(-4.45,-5.075,4.45,5.075,5.59),V(4.45,.465,7.95,5.075,3.25)):V(-4.52,-3.04,4.52,3.04,d==="barn"?5.31:3.85);return _.items.forEach(({x:Y,z:it,type:tt},rt)=>{const dt=qn[tt].r;m.min.set(Y*f-dt,0,it*f-dt),m.max.set(Y*f+dt,qn[tt].height,it*f+dt),z.intersectBox(m,h)&&h.distanceTo(z.origin)<W&&(W=h.distanceTo(z.origin),et=rt)}),et}const b=z=>Math.round(z*2/f)/2;function S(z,W=0,et=0){if(!z.intersectPlane(u,h)||!_.items[M])return null;const V={..._.items[M],x:b(h.x+W),z:b(h.z+et)};return Ta(d,_.items,V,M)?V:null}e.addEventListener("pointerdown",z=>{if(!p||z.button!==0)return;if(!z.isPrimary){x=null;return}const W=A(z),et=I(W);if(x=null,et<0){x={x:z.clientX,y:z.clientY,id:z.pointerId};return}if(!W.intersectPlane(u,h))return;z.stopImmediatePropagation(),i();const V=_.items[et];y={id:z.pointerId,dx:V.x*f-h.x,dz:V.z*f-h.z},e.setPointerCapture(z.pointerId),e.classList.add("drag"),T(et),r("select",et)},!0),e.addEventListener("pointermove",z=>{if(x&&Math.hypot(z.clientX-x.x,z.clientY-x.y)>5&&(x=null),!(!y||y.id!==z.pointerId||!p)){if(z.stopImmediatePropagation(),y.item=S(A(z),y.dx,y.dz),l.material.color.set(y.item?"#fffcc8":"#fa754e"),y.item){const{x:W,z:et}=y.item;a.children[M].position.set(W*f,0,et*f),l.position.set(W*f,.04,et*f)}s()}},!0);function U(z){if(y&&y.id===z.pointerId){const W=y.item;y=null,e.classList.remove("drag"),z.type==="pointerup"&&W?r("move",W):r("select",M)}else if(p&&x?.id===z.pointerId&&z.type==="pointerup"&&M!==-1){const W=S(A(z));W?r("move",W):r("select",-1)}x=null}for(const z of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(z,U,!0);return{update:C,marker:l}}const Zx={barn:fd,svoi:Yx,timbaxl:qx};function Jx(n,t,e,i,s){const r=new fh({antialias:!0,alpha:!0,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=Aa,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;const o=r.domElement;o.tabIndex=0,o.setAttribute("aria-label","3D-модель дома. Используйте стрелки для вращения, плюс и минус для масштаба."),n.append(o);const a=new Qc,l=new ln(26,1,.1,190),c=new Map;let u,h;const m=new ch("#f5f8ff","#e1d8cc",1.81),p=new fo("#fff0d9",2.62);p.position.set(-7,10,4),p.castShadow=!0,Object.assign(p.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:.5,far:29}),p.shadow.mapSize.set(2048,2048),p.shadow.normalBias=.018,p.shadow.bias=-14e-5;const g=new fo("#e7efff",.68);g.position.set(6,5,-4),a.add(m,p,g);const _=new Ne;a.add(_);let d,f=!1;const M=Kx(a,l,o,Pt,_t,s),y={zoom:1,offset:0};function x(){Object.assign(y,f?{angle:-.56,pitch:.565}:{angle:u.camera.angle,pitch:u.camera.pitch}),Object.assign(I,y)}function T(F,j,st){const ht=j||F.items.length>0;d=F,ht!==f&&(f=ht,Pt(),x());const R=_a(u.id),w=(f?14:8)*R;Object.assign(p.shadow.camera,{left:-w,right:w,top:w+1,bottom:-w,far:(f?39:29)*R}),p.shadow.camera.updateProjectionMatrix(),p.position.set(-7,10,4).multiplyScalar((f?1.46:1)*R),M.update(u,d,j,C,st),h.snow.visible=F.winter,h.garden.winter(F.winter),r.shadowMap.needsUpdate=!0,_t()}let C=!1;function A(F){C=F,m.color.set(F?"#a0b7df":"#f5f8ff"),m.groundColor.set(F?"#8b7b76":"#e1d8cc"),m.intensity=F?.93:1.81,p.color.set(F?"#ffbe8e":"#fff0d9"),p.intensity=F?.82:2.62,g.color.set(F?"#acc6ff":"#e7efff"),g.intensity=F?1.18:.68,h.glass.uniforms.dusk.value=F?1:0,_.visible=F,_t()}const I={};let b=1,S=0,U=0,z=!1,W=0,et=0,V=0,Y=0,it=0,tt=null;const rt=Ma.clamp;function dt(){const{angle:F,pitch:j,zoom:st,offset:ht}=I,R=Y/it,w=u.camera,J=ht+(f?Math.max(.25,w.target-5.22*j):w.target),nt=it<550,ut=nt?window.innerHeight<=550&&Y>it?108:146:Math.min(266,it*.338),X=Math.max(0,Math.sin(j)-Math.sin(w.pitch)),ot=_a(u.id),ft=w.extent+(13.5*ot-w.extent)*X*1.25,Mt=w.width||(nt||R<1?13.4:15.45),St=f?ot*Math.max(26.65/R,Math.max(12,5.25+21*Math.sin(j))*it/Math.max(130,it-ut)):Math.max(w.minHeight,Mt/R,ft*it/Math.max(145,it-ut)),gt=(f?46:29)*ot;l.position.set(gt*Math.sin(F)*Math.cos(j),J+gt*Math.sin(j),gt*Math.cos(F)*Math.cos(j)),l.lookAt(0,J,0),l.aspect=R,l.fov=360/Math.PI*Math.atan(St/(2*st*gt)),l.updateProjectionMatrix(),r.render(a,l)}function _t(){W||(W=requestAnimationFrame(wt))}function wt(F){const j=F-et;j>64&&j<1500&&U&&(S=Math.min(3,S+1));const st=Math.min(.16,j/1e3);if(W=0,et=F,z&&(I.angle+=st*.32),V&&(I.angle+=V*st,V*=Math.pow(.014,st),Math.abs(V)<.018&&(V=0)),tt){const w=rt((F-tt.t)/tt.d,0,1);for(const J in tt.to)I[J]=Ma.lerp(tt.from[J],tt.to[J],1-(1-w)**3);w>=1&&(tt=null)}const ht=!!(z||V||tt||k.size),R=S>=2&&ht?Math.min(.85,510/Math.max(Y,it)):b;R!==r.getPixelRatio()&&r.setPixelRatio(R),dt(),U=ht,(z||V||tt)&&_t()}function Pt(){tt=null,V=0,z&&e(!1),z=!1,_t()}function xt(){!n.clientWidth||!n.clientHeight||(Y=n.clientWidth,it=n.clientHeight,b=Math.min(2,Math.max(1.35,window.devicePixelRatio),Math.sqrt(235e4/(Y*it))),r.setPixelRatio(b),r.setSize(Y,it),_t())}new ResizeObserver(xt).observe(n),xt();function K(){const F=!z;Pt(),z=F,e(F),_t()}function N(F,j=280){Pt(),tt={to:F,from:{...I},d:j,t:performance.now()},_t()}function H(){I.angle=y.angle+Math.atan2(Math.sin(I.angle-y.angle),Math.cos(I.angle-y.angle)),N(y,480)}function ct(F,j=!1){const st=rt((tt?.to.zoom||I.zoom)*F,.68,2.52);j?(Pt(),I.zoom=st,st<=1&&(I.offset=0),_t()):N({zoom:st,offset:st<=1?0:I.offset})}const k=new Map;let Z=0,L=0;const E=()=>{const[F,j]=k.values();return Math.hypot(F.x-j.x,F.y-j.y)};o.addEventListener("pointerdown",F=>{F.button!==0&&F.button!==2||(Pt(),k.set(F.pointerId,F),Z=F.timeStamp,L=0,o.setPointerCapture(F.pointerId),o.classList.add("drag"))}),o.addEventListener("pointermove",F=>{const j=k.get(F.pointerId);if(!j)return;const st=k.size===2?E():0;k.set(F.pointerId,F);const ht=F.y-j.y;if(st>1)ct(E()/st,!0),I.offset=rt(I.offset+ht*.004,-2.1,2.15);else if(F.buttons===2||F.shiftKey)I.offset=rt(I.offset+ht*.012,-2.12,2.18);else{const R=(j.x-F.x)*5.7/Y;I.angle+=R,I.pitch=rt(I.pitch+ht*2.35/it,-.079,1.26),L=rt(R*1e3/Math.max(12,F.timeStamp-Z),-2.85,2.85)}Z=F.timeStamp,_t()});function v(F){k.has(F.pointerId)&&(k.delete(F.pointerId),k.size===0&&(o.classList.remove("drag"),F.type==="pointerup"&&F.timeStamp-Z<65&&(V=L*.67),_t()),L=0)}for(const F of["pointerup","pointercancel","lostpointercapture"])o.addEventListener(F,v);o.addEventListener("contextmenu",F=>F.preventDefault()),o.addEventListener("wheel",F=>{F.preventDefault(),ct(Math.exp(-rt(F.deltaY,-160,160)*.00124),!0)},{passive:!1}),o.addEventListener("keydown",F=>{const j={ArrowLeft:()=>N({angle:I.angle+.42}),ArrowRight:()=>N({angle:I.angle-.42}),ArrowUp:()=>N({pitch:rt(I.pitch+.14,-.079,1.26)}),ArrowDown:()=>N({pitch:rt(I.pitch-.14,-.079,1.26)}),"+":()=>ct(1.2),"=":()=>ct(1.2),"-":()=>ct(.8333333333333334),Home:H};j[F.key]&&(F.preventDefault(),j[F.key]())});function P(F){h.update(F),r.shadowMap.needsUpdate=!0,_t()}function O(F){const j=new Set,st=new Set,ht=new Set;F.model.traverse(R=>{R.isMesh&&(st.add(R.geometry),j.add(R.material),R.material.map&&(R.geometry.type==="PlaneGeometry"||R.material.userData.snow)&&ht.add(R.material.map))});for(const R of[...j,...st,...ht])R.dispose();c.delete(F.id)}function B(F){if(u!==F){if(Pt(),!c.has(F.id)){c.size>=2&&O(c.values().next().value);const j=(Zx[F.id]||Wx)(t,F);j.id=F.id,j.snow=md(j),j.garden=dd(F.id,F.design),j.model.add(j.garden),c.set(F.id,j)}h&&a.remove(h.model),u=F,h=c.get(u.id),c.delete(u.id),c.set(u.id,h),a.add(h.model),_.clear();for(const j of h.lamps){const st=new $f("#ffbb65",2.55,3.2,1.7);st.position.set(...j),_.add(st)}A(C),x(),o.setAttribute("aria-label","3D-модель дома «"+u.name+"». Стрелки вращают дом, плюс и минус меняют масштаб."),r.shadowMap.needsUpdate=!0}}function G(F){const st=(u.camera.entry||0)+{entry:0,rear:Math.PI,left:-Math.PI/2,right:Math.PI/2,above:0}[F],ht=I.angle,R=Math.atan2(Math.sin(st-ht),Math.cos(st-ht)),w=matchMedia("(prefers-reduced-motion: reduce)").matches?1:520;N({angle:ht+R,pitch:F==="above"?1.26:.085,offset:0,zoom:F==="above"?1.25:1},w)}function $(){const F={w:Y,h:it,position:{...I},ratio:r.getPixelRatio()};Y=1600,it=1050,r.setPixelRatio(1),r.setSize(Y,it,!1);const j=M.marker.visible;M.marker.visible=!1,I.zoom=1.008,I.offset=0,dt();const st=document.createElement("canvas");st.width=Y,st.height=it;const ht=st.getContext("2d");Ia(st,Y,C,d),ht.drawImage(o,0,0);const R=st.toDataURL("image/jpeg",.94);return M.marker.visible=j,Y=F.w,it=F.h,Object.assign(I,F.position),r.setPixelRatio(F.ratio),r.setSize(Y,it,!1),dt(),R}return B(i),{choose:B,update:P,reset:H,zoom:ct,rotate:K,stop:Pt,capture:$,fit:xt,angle:G,light:A,landscape:T}}function Qx(n,t,e,i,s){let r="facade",o="front",a={};const l=()=>e.uniform?e.uniform==="side"?"side":"front":o,c=(g,_)=>a[g+_]??Qv[_]??0;function u(g,_=!1){return'<span class="texture" style="background-color:'+Zn(g)+";background-image:url("+t(g,_)+')"></span>'}function h(g,_){return'<button class="switch" data-toggle="'+g+'" role="switch" aria-checked="'+!!e[g]+'">'+_+"<span></span></button>"}function m(g){const _=g==="facade",d=_?l():g,{choices:f,color:M}=Cc[d]||Ac[g],[y,x]=e[d],T=[];return _&&!e.uniform&&(T.push('<div class="zones" role="group" aria-label="Зона фасада">'+Object.entries(Cc).map(([C,A])=>'<button data-zone="'+C+'" aria-pressed="'+(C===d)+'">'+(i.zones?.[C]||A.title)+"</button>").join("")+"</div>"),i.inserts&&o==="side"&&T.push('<p class="side-note">Вместе с боковыми стенами меняются вертикальные вставки на фронтонах.</p>')),f.length>1&&(_&&e.uniform&&T.push('<p class="label">Материал всего фасада</p>'),_||T.push('<p class="label">'+(g==="soffits"?"Тип подшивки":"Материал")+"</p>"),T.push('<div role="group" aria-label="Материал" class="materials" style="--count:'+f.length+'">'+f.map(C=>{const A=C===y,I=[C,A?x:c(d,C)];return'<button class="sample" data-material="'+C+'" aria-pressed="'+A+'"><span class="sample-pic">'+u(I,!0)+(A?'<span class="check">'+Ut("Check",13)+"</span>":"")+'</span><span class="material-name">'+(C==="tile"?"Металло&shy;черепица":nr[C])+"</span></button>"}).join("")+"</div>")),T.push('<div class="label">'+(M||"Цвет")+'<span aria-live="polite">'+ls(e[d])+"</span></div>"),T.push('<div class="palette" role="group" aria-label="Цвет">'+xr[y].map(([C],A)=>'<button class="tone" data-color="'+A+'" aria-label="'+C+'" title="'+C+'" aria-pressed="'+(A===x)+'">'+u([y,A])+(A===x?Ut("Check",19):"")+"</button>").join("")+"</div>"),_&&T.push(h("uniform","Один материал на весь фасад")),g==="roof"&&T.push(h("guard","Снегозадержатели")),g==="windows"&&T.push(h("trim","Наличники в цвет рам")),g==="porch"&&(T.push(h("rail",e.carport==null?"Ограждение крыльца":"Перила у ступеней")),e.carport!=null&&T.push(h("carport","Навес для автомобиля"))),'<div class="options">'+T.join("")+"</div>"}function p(g="",_=!1){const d=Mr(e);if(n.innerHTML=Object.entries(Ac).map(([f,{title:M,icon:y}])=>{const x=f===r;f==="porch"&&e.carport!=null&&(M="Терраса и навес");const T=f==="facade"?d.front:d[f],C=f==="windows"?ls(T):nr[T[0]]+" · "+ls(T),A=["windows","porch"].includes(f)?ls(T):nr[T[0]];return'<section class="section '+(x?"open":"")+'"><button class="section-head" data-section="'+f+'" aria-expanded="'+x+'">'+Ut(y,23)+"<span>"+M+"</span>"+(x?"":'<span class="choice" title="'+C+'"><span>'+A+"</span>"+u(T)+"</span>")+Ut(x?"ChevronUp":"ChevronDown",19)+"</button>"+(x?m(f):"")+"</section>"}).join(""),g&&n.querySelector(g)?.focus({preventScroll:!0}),_){const f=n.querySelector(".open");if(f){const{top:M,bottom:y}=f.getBoundingClientRect(),x=n.getBoundingClientRect();(M<x.top||y>x.bottom)&&(n.scrollTop+=M-x.top)}}}return n.addEventListener("click",g=>{const _=g.target.closest("button");if(!_)return;const{section:d,material:f,color:M,zone:y,toggle:x}=_.dataset,T=r==="facade"?l():r;let C="";d?(r=r===d?"":d,C='[data-section="'+d+'"]'):y?(o=y,C='[data-zone="'+y+'"]'):f?(a[T+e[T][0]]=e[T][1],s(T,[f,c(T,f)]),C='[data-material="'+f+'"]'):M!=null?(s(T,[e[T][0],+M]),C='[data-color="'+M+'"]'):x&&(x==="uniform"&&(o=l()),s(x,x==="uniform"&&o==="side"&&!e.uniform?"side":!e[x]),C='[data-toggle="'+x+'"]'),p(C,!!d||!!y)}),p(),{reset(g=i){i=g,o="front",a={},r="facade",p(),n.scrollTop=0}}}const js=[{title:"Выбор дома",hint:"Нажмите «Выбрать дом», затем нажмите на карточку проекта в каталоге.",link:"Открыть каталог",code:"catalog",duration:6.7,still:3.6,moves:[[0,56,40],[1.35,32,6],[1.95,32,6],[3.5,50,35],[4.3,50,35],[5.3,80,40]],clicks:[1.65,4],cues:[[0,"Нажмите «Выбрать дом»","start",8],[1.88,"Нажмите на карточку «Барн»","catalog",8],[4.25,"Дом открыт в 3D","house",8]]},{title:"Вращение",hint:"Зажмите левую кнопку мыши и ведите в сторону. На телефоне проведите пальцем по дому.",link:"Покрутить дом",code:"barn",duration:7.1,still:3.45,moves:[[0,80,40],[1.25,43,35],[2.12,43,35],[2.95,38,35],[4.94,58,35],[5.54,58,35],[6.36,78,43]],clicks:[1.55],hold:5.25,cues:[[0,"Наведите курсор на дом","house",8],[1.35,"Зажмите левую кнопку мыши","house",8],[2.12,"Ведите мышь из стороны в сторону","drag",8],[5.25,"Отпустите кнопку мыши","house",32]]},{title:"Цвет фасада",hint:"В разделе «Фасад» выберите материал, затем нажмите на образец цвета.",link:"Подобрать цвет",code:"barn",duration:8.2,still:4.7,moves:[[0,44,37],[1.35,88,31],[2.1,88,31],[3.45,76,48],[4.65,76,48],[5.65,91,48],[6.35,91,48],[7.2,55,49]],clicks:[1.65,3.8,6],cues:[[0,"В разделе «Фасад» выберите сайдинг","finish",32],[1.72,"Нажмите на красный образец","finish",33],[3.87,"Получился цвет «Брусника»","finish",34],[4.99,"Попробуйте другой оттенок","finish",34],[6.07,"Теперь это «Морская волна»","finish",35]]},{title:"Планировка",hint:"Нажмите «Планировка» и выберите этаж. Чтобы передвинуть стены, нажмите «Изменить план».",link:"Изменить план",code:"barn~e1",duration:8,still:5.1,moves:[[0,50,40],[1.4,86,6],[2,86,6],[3.98,41,55],[4.9,41,55],[6.35,72,55]],clicks:[1.7,4.35],cues:[[0,"Нажмите «Планировка»","house",35],[1.84,"Перед вами первый этаж","first",35],[3.1,"Нажмите «2 этаж»","first",35],[4.4,"Открылся план второго этажа","second",35],[5.76,"Для правок нажмите «Изменить план»","edit",35]]}],gd=[0,12,13,14];function tM(n){return`<div class="guide-stage" aria-hidden="true">
    <canvas width="1000" height="620"></canvas>
    <div class="guide-window">
      <img src="${n("logo.svg")}" alt="">
      <span class="guide-picker">${Ut("LayoutGrid")}Выбрать дом ${Ut("ChevronDown")}</span>
      <span class="guide-3d">${Ut("Box")}3D-вид</span>
      <span class="guide-plan">${Ut("plan")}Планировка</span>
    </div>
    <div class="guide-photo"><img loading="lazy" src="${n(Ve.timbaxl.cover)}" alt=""><b>Тимба XL</b></div>
    <div class="guide-catalog">
      ${["timbaxl","barn","svoi"].map(t=>{const e=Ve[t];return`<div><img loading="lazy" src="${n(e.cover)}" alt=""><b>${e.name}</b>${e.area}</div>`}).join("")}
    </div>
    <div class="guide-model"><img loading="lazy" decoding="async" src="${n("home/guide-orbit.webp")}" alt=""></div>
    <div class="guide-drag">${Ut("MoveHorizontal")}</div>
    <div class="guide-materials">
      <strong>${Ut("facade")}Фасад</strong>
      <div class="guide-finish"><span>Планкен</span><span>Сайдинг</span></div>
      <div class="guide-tones">${gd.map(t=>`<i style="background:${xr.siding[t][1]}">${Ut("Check")}</i>`).join("")}</div>
      <div class="guide-shade"></div>
    </div>
    <div class="guide-floors">
      ${Ve.barn.plans.slice(0,2).map(t=>`<img loading="lazy" src="${n(t)}" alt="">`).join("")}
      <span>1 этаж</span><span>2 этаж</span><span>${Ut("PencilRuler")}Изменить план</span>
    </div>
    <div class="guide-pointer">
      <i></i>
      <svg viewBox="0 0 34 41"><path d="M3 3L31 22L20 23.5L26.6 36L19 39L13 26L4 34Z" fill="#13372f" stroke="#fff" stroke-width="2.8" stroke-linejoin="round"/></svg>
    </div>
  </div>`}function eM(n,t){return`<section id="tools" aria-labelledby="guide-title">
    <div class="wrap">
      <div class="guide-main">
        <div class="guide-text">
          <div class="guide-label">${Ut("Mouse",17)} Инструкция в 4 шага</div>
          <h2 id="guide-title">Возможности Студии</h2>
          <div class="guide-steps" role="group" aria-label="Шаги инструкции">
            ${js.map(({title:e,hint:i},s)=>`<button data-step="${s}" aria-pressed="false" aria-controls="guide-player">
              <span>${s+1}</span><b>${e}</b><small>${i}</small>
            </button>`).join("")}
          </div>
          <p class="guide-info"></p>
        </div>
        <div id="guide-player">
          ${tM(n)}
          <div class="guide-caption">
            <svg viewBox="0 0 26 34" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="1" width="22" height="32" rx="11"/><path d="M13 1A11 11 0 0 0 2 12V14H13Z" fill="currentColor"/><path d="M13 14h11"/>
            </svg>
            <span></span>
          </div>
          <div class="guide-progress"><div></div></div>
          <div class="guide-controls">
            <button class="guide-toggle"></button>
            <button class="guide-replay" title="Повторить шаг" aria-label="Повторить шаг">${Ut("RotateCcw",19)}</button>
            <span></span>
            <a></a>
          </div>
        </div>
      </div>
      <div class="guide-links">
        <a href="#${t}">${Ut("Trees")}Обустроить участок ${Ut("ArrowUpRight",17)}</a>
        <a href="#create">${Ut("PencilRuler")}Создать дом с нуля ${Ut("ArrowUpRight",17)}</a>
      </div>
    </div>
  </section>`}function nM(n,t){const e=n.findIndex(([h])=>h>t);if(e<0)return n.at(-1).slice(1);const[i,s,r]=n[e-1],[o,a,l]=n[e],c=(t-i)/(o-i),u=c*c*(3-2*c);return[s+(a-s)*u,r+(l-r)*u]}function iM(n){const t=U=>n.querySelector(U),e=t("#guide-player"),i=t(".guide-stage"),s=t(".guide-model img"),r=t(".guide-pointer"),o=t(".guide-pointer i"),a=t(".guide-caption span"),l=t(".guide-toggle"),c=t(".guide-progress div"),u=[...n.querySelectorAll("[data-step]")],h=document.querySelector("#modal"),m=matchMedia("(prefers-reduced-motion: reduce)");let p=0,g=0,_=!m.matches,d=!1,f=!1,M=!1,y,x;function T(){const U=js[p],z=g,[W,et]=nM(U.moves,z),[,V,Y,it]=U.cues.findLast(([wt])=>wt<=z),tt=Y==="drag"?Math.round((W-38)*1.6):it,rt=i.dataset.view!==Y;if(rt&&(i.dataset.view=Y),a.textContent!==V&&(a.textContent=V),(rt||i.dataset.frame!==String(tt))&&(i.dataset.frame=tt,s.style.transform=`translate(${-(tt%6)*100/6}%,${-Math.floor(tt/6)*100/6}%)`,Y==="finish")){const wt=[0,12,14][tt-33];t(".guide-shade").textContent=wt===void 0?"Золотой дуб":xr.siding[wt][0],n.querySelectorAll(".guide-tones i").forEach((Pt,xt)=>Pt.classList.toggle("picked",gd[xt]===wt))}const dt=z-U.clicks.findLast(wt=>wt<=z),_t=dt<(U.hold?U.hold-U.clicks[0]:.22);e.classList.toggle("pressed",_t),r.style.transform=`translate(${W}cqw,${et}cqw)`,o.style.opacity=dt<.62?1-dt/.62:0,dt<.62&&(o.style.transform=`scale(${1+dt*2.7})`),c.style.transform=`scaleX(${z/U.duration})`}function C(U){x&&(g+=Math.min(.1,(U-x)/1e3)),x=U,g>=js[p].duration?I((p+1)%js.length):T(),y=requestAnimationFrame(C)}function A(){cancelAnimationFrame(y),x=0,_&&M&&f&&!document.hidden&&!h.open&&(y=requestAnimationFrame(C)),l.title=_?"Пауза":"Воспроизвести",l.setAttribute("aria-label",l.title),l.innerHTML=Ut(_?"Pause":"Play",18)}function I(U,z=!1){p=U;const W=js[U];d=z,g=z?W.still:0,u.forEach((V,Y)=>V.setAttribute("aria-pressed",Y===U)),t(".guide-info").textContent=W.hint,t(".guide-controls span").textContent=`Шаг ${U+1} из ${js.length}`;const et=t(".guide-controls a");et.href="#"+W.code,et.innerHTML=W.link+Ut("ArrowUpRight",18),T()}function b(U){_=!0,I(U),A()}l.addEventListener("click",()=>{if(d)return b(p);_=!_,A()}),t(".guide-replay").addEventListener("click",()=>b(p)),u.forEach((U,z)=>U.addEventListener("click",()=>{m.matches&&!_?I(z,!0):b(z)})),m.addEventListener("change",()=>{_=!m.matches,I(p,!_),A()}),document.addEventListener("visibilitychange",A),new MutationObserver(A).observe(h,{attributes:!0,attributeFilter:["open"]}),new IntersectionObserver(([U])=>{f=U.intersectionRatio>=.4,A()},{threshold:.4}).observe(e);const S=new IntersectionObserver(([U])=>{if(!U.isIntersecting)return;S.disconnect(),Ia(t(".guide-stage canvas"),1e3,!1);const z=[...i.querySelectorAll("img")];for(const W of z)W.loading="eager";Promise.allSettled(z.map(W=>W.decode())).then(()=>{M=!0,A()})},{rootMargin:"500px"});S.observe(e),I(0,!_),A()}const _o=[{amount:1e5,weight:1,symbol:"House"},{amount:5e3,weight:550,symbol:"Hammer"},{amount:3e4,weight:20,symbol:"Drill"},{amount:1e4,weight:300,symbol:"PaintRoller"},{amount:5e4,weight:9,symbol:"HardHat"},{amount:2e4,weight:120,symbol:"PencilRuler"}],wa=3;function sM(n){for(const t of _o){if(n<t.weight)return t.amount;n-=t.weight}throw new RangeError("Ticket outside the draw")}const Ll=n=>(360-_o.findIndex(t=>t.amount===n)*360/_o.length)%360;function rM(n){const t=new Uint32Array(2);do crypto.getRandomValues(t);while(t[0]>=4294967e3);const e="DEMO27-"+n+"-"+t[1].toString(16).padStart(8,"0").toUpperCase();return{turn:n,amount:sM(t[0]%1e3),code:e}}const _d="ddomst.barn.demo.newyear.2027";let oM;function aM(){return oM??=new Promise((n,t)=>{const e=indexedDB.open(_d,1);e.onupgradeneeded=()=>e.result.createObjectStore("coupons",{keyPath:"turn"}),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})}async function af(n=!1){const t=await aM();return new Promise((e,i)=>{const s=t.transaction("coupons",n?"readwrite":"readonly"),r=s.objectStore("coupons"),o=r.getAll();let a,l;o.onsuccess=()=>{a=o.result,n&&a.length<wa&&(l=rM(a.length+1),r.add(l),a.push(l))},s.oncomplete=()=>e({records:a,issued:l}),s.onabort=()=>i(s.error)})}const ir=n=>n.toLocaleString("ru-RU")+" ₽",qr=(n,t)=>Array.from({length:n},(e,i)=>t(i)).join("");function lM(){const n=qr(35,i=>{const s=Math.round(14+9*Math.sin(i/35*Math.PI)+3*Math.cos(i*1.83)),r=i*2;return`<path fill="${["#20644e","#458568","#0e523e","#327861"][i%4]}" d="M${r} 0l${s} -${s-8} -${s-6} ${s-8} ${s-2} ${s-6}Z"/>`}),t=qr(9,i=>`<use href="#ny-sprig" transform="translate(${i*19-12} ${4-i}) rotate(${i%2?54-i*3:83-i*9}) scale(${1.13-i*.045})"/>`),e=(i,s,r,o=!1)=>`<g class="bauble" style="transform-origin:${i}px 0;animation-delay:-${i/70}s">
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
          ${qr(10,i=>`<circle cx="${i*18+5}" cy="${14+Math.sin(i)*10}" r="3" fill="#fff9bd"/>`)}
        </g>
      </defs>
      <use href="#ny-spray"/>
    </svg>
    <svg viewBox="0 0 244 140"><use href="#ny-spray"/></svg>
  </div>
  <div class="snow-drift" aria-hidden="true">${qr(40,i=>`<i style="left:${i*37.59%100}%;width:${i%4+3}px;animation-delay:-${i*17%19}s;animation-duration:${8+i*7%11}s"></i>`)}</div>`}function ca(n,t){return`<linearGradient id="ny-${n}" x2=".28" y2="1">${t.map((e,i)=>`<stop offset="${i/(t.length-1)}" stop-color="${e}"/>`).join("")}</linearGradient>`}function cM(){const n=["prize","berry","pine","berry","pine","berry"],t=_o.map(({amount:e,symbol:i},s)=>`
    <g transform="rotate(${s*60})" color="${s?"#fff3be":"#70401a"}" fill="${s?"#fff9e2":"#613711"}">
      <path d="M0 0L-104 -180.133A208 208 0 0 1 104 -180.133Z" fill="url(#ny-${n[s]})" stroke="#f8d48d" stroke-width="2"/>
      <text y="-140" text-anchor="middle" font-size="${s?25:23}" font-weight="760" letter-spacing="-0.85">${ir(e)}</text>
      <g transform="translate(-16 -123)">${Ut(i,32)}</g>
      <path d="M-39 -173h24m30 0h24" stroke="currentColor" opacity=".45"/>
      <path d="M0 -182l2 7 7 2 -7 2 -2 7 -2 -7 -7 -2 7 -2Z"/>
    </g>`).join("");return`<svg class="ny-dial" viewBox="0 0 500 512" aria-hidden="true">
    <defs>
      ${ca("brass",["#fff5b4","#d9973e","#ffe391","#ae561e","#ffe89c"])}
      ${ca("prize",["#ffedab","#f5bd4e","#ffda7c"])}
      ${ca("pine",["#177560","#03513f","#003f35"])}
      ${ca("berry",["#ed4f3f","#c62635","#9e1931"])}
      <radialGradient id="ny-halo"><stop stop-color="#fc8"/><stop offset="1" stop-color="#fb6" stop-opacity="0"/></radialGradient>
      <radialGradient id="ny-lamp"><stop stop-color="white"/><stop offset=".48" stop-color="#fff5b4"/><stop offset="1" stop-color="#fa9a27"/></radialGradient>
      <radialGradient id="ny-shade"><stop offset=".25" stop-color="#391303" stop-opacity=".45"/><stop offset=".5" stop-color="#391303" stop-opacity="0"/><stop offset=".89" stop-color="#391303" stop-opacity="0"/><stop offset="1" stop-color="#391303" stop-opacity=".36"/></radialGradient>
    </defs>
    <g transform="translate(250 260)">
      <circle r="238" cy="6" fill="#89492b" stroke="#562e24" stroke-width="4"/>
      <circle r="238" fill="url(#ny-brass)" stroke="#ffedb5" stroke-width="2"/>
      <circle r="228" fill="#794120" stroke="#fff4b1" stroke-width="2"/>
      <circle r="213" fill="#6a2c17" stroke="url(#ny-brass)" stroke-width="9"/>
      ${qr(36,e=>`<g transform="rotate(${e*10+5})"><circle r="14" cy="-221" fill="url(#ny-halo)" class="ny-light"/><circle r="6" cy="-221" fill="url(#ny-lamp)"/><circle cy="-221" r="3" fill="#ffffdf"/></g>`)}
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
  </svg>`}const hM=`<svg class="ny-lines" viewBox="0 0 900 390" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
  <path d="M22 358H890M760 361V175L656 77 550 175V358M760 175l-103-85-107 85M657 77l-312 0-99 100 304-2M257 178v179M541 179v180M644 358V111M664 358V112M588 201l43-37v74h-43zM724 201l-43-37v74h43zM587 265h43v76h-43zM682 265h43v76h-43zM403 355v-76h40v76M372 264h108v12H372zM376 276v81M465 276v81M285 207h47v39h-47zM492 207h26v39h-26z"/>
  <path d="M246 33v143M760 33v142M657 34v54M246 55H760M245 48v14M657 48v14M760 48v14M780 77h40M780 178h40M802 77v280M797 172l10 10M797 71l10 10M797 351l10 10"/>
  <path stroke-dasharray="10 9" d="M110 77h691M110 177h691M657 10v380M550 16v374M257 22v358"/>
</svg>`,vd=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function uM(){const n=[..._o].sort((t,e)=>t.amount-e.amount);return`<section id="gifts" aria-label="Новогодняя рулетка">
    ${hM}
    <div class="wrap ny-stage">
      <div class="ny-heading">
        <div class="ny-kicker">${Ut("Snowflake",19)} Новый год 2027 <span>Демо</span></div>
        <h2>Рулетка подарков</h2>
        <p>Три попытки. В каждом секторе — купон <b>от 5 000 до 100 000 ₽.</b></p>
      </div>
      <div class="ny-machine">
        <button class="ny-wheel" aria-label="Вращать колесо подарков" disabled>${cM()}</button>
      </div>
      <div class="ny-panel">
        <div class="ny-live" role="status" aria-live="polite" aria-atomic="true"></div>
        <button class="ny-spin" disabled>${Ut("Gift",22)}<span>Крутить рулетку</span></button>
        <div class="ny-tickets" aria-label="Ваши демокупоны">
          ${Array.from({length:wa},(t,e)=>`<button class="ny-ticket" disabled>
            <span>Купон №${e+1}</span><b>${Ut("Ticket",24)}</b>
          </button>`).join("")}
        </div>
        <p class="ny-demo">Демонстрация. Купоны не дают скидку.</p>
        <details class="ny-rules">
          <summary>Правила и шансы ${Ut("ChevronDown",17)}</summary>
          <p>В этом браузере доступны три вращения. Каждый результат сохраняется отдельно. Нажмите на выпавший купон, чтобы скачать его. У секторов разные шансы при каждом вращении.</p>
          <ul>${n.map(t=>`<li>${ir(t.amount)} <b>${(t.weight/10).toLocaleString("ru-RU")}%</b></li>`).join("")}</ul>
        </details>
      </div>
    </div>
    <div class="ny-confetti" aria-hidden="true"></div>
  </section>`}function fM(n){if(vd())return;const t=["#ffc451","#e94849","#88e1b5","#fff5dc","#f69f65"];n.replaceChildren();const{width:e,height:i}=n.getBoundingClientRect();for(let s=0;s<64;s++){const r=document.createElement("i");n.append(r),r.style.background=t[s%t.length];const o=(Math.random()-.5)*e*.98,a=-(.13+Math.random()*.28)*i;r.animate([{transform:"translate(0,0) rotate(0)",opacity:1,easing:"cubic-bezier(.15,.55,.3,1)"},{transform:`translate(${o*.72}px,${a}px) rotate(${s*31}deg)`,offset:.34,opacity:1,easing:"ease-in"},{transform:`translate(${o}px,${i*.59}px) rotate(${s*57}deg) rotateY(500deg)`,opacity:0}],{duration:1350+Math.random()*1100,delay:Math.random()*210,fill:"both"}).onfinish=()=>r.remove()}}function dM(n){const t=d=>n.querySelector(d),e=t(".ny-spin"),i=t(".ny-wheel"),s=t(".ny-rotor"),r=t(".ny-live"),o=Array.from(n.querySelectorAll(".ny-ticket"));new IntersectionObserver(([d])=>n.classList.toggle("ny-static",!d.isIntersecting)).observe(n);const a=typeof BroadcastChannel=="function"?new BroadcastChannel(_d):null;let l=[],c=!1,u=0;function h(d){e.disabled=i.disabled=d}function m(d){l=d;const f=l.length,M=wa-f,y=l.at(-1);u=y?Ll(y.amount):0,s.style.transform=`rotate(${u}deg)`,t(".ny-demo").textContent=y?"Нажмите на купон, чтобы скачать. Демо без скидок.":"Демонстрация. Купоны не дают скидку.",r.innerHTML=y?`<strong>${ir(y.amount)}</strong><span>Купон №${f} · ${M?"Осталось "+M+" из 3":"Все три получены"}</span>`:`<span>${Ut("Sparkles",19)} Осталось 3 из 3 попыток</span>`,e.lastElementChild.textContent=M?f?"Крутить ещё":"Крутить рулетку":"Все попытки использованы",h(!M),M||(e.firstElementChild.outerHTML=Ut("Check",22)),o.forEach((x,T)=>{const C=l[T];!C||!x.disabled||(x.disabled=!1,x.lastElementChild.textContent=ir(C.amount),x.firstElementChild.innerHTML=`Купон №${T+1} ${Ut("Download",15)}`,x.setAttribute("aria-label",`Скачать демокупон №${T+1} на ${ir(C.amount)}`),x.title="Скачать купон в PNG")})}function p(){h(!0),r.textContent="Браузер не разрешил сохранить купоны. Разрешите хранение данных сайта и обновите страницу."}async function g(){if(!c)try{const d=await af();!c&&d.records.length>=l.length&&m(d.records)}catch{p()}}async function _(){if(c||l.length>=wa)return;c=!0,h(!0);let d;try{d=await af(!0)}catch{c=!1,p();return}const{issued:f,records:M}=d;if(f){if(a?.postMessage("draw"),r.textContent="Открываем купон №"+f.turn+"…",e.lastElementChild.textContent="Рулетка крутится…",n.classList.add("spinning"),!vd()){const y=(Ll(f.amount)-u+360)%360,x=s.animate([{transform:`rotate(${u}deg)`},{transform:`rotate(${u+1800+y}deg)`}],{duration:4350,easing:"cubic-bezier(.14,.55,.19,1)",fill:"forwards"});await x.finished.catch(()=>{}),s.style.transform=`rotate(${Ll(f.amount)}deg)`,x.cancel()}n.classList.remove("spinning"),fM(t(".ny-confetti"))}m(M),c=!1,g()}i.addEventListener("click",_),e.addEventListener("click",_),o.forEach((d,f)=>d.addEventListener("click",()=>pM(l[f]))),a&&(a.onmessage=g),document.addEventListener("visibilitychange",()=>{document.hidden||g()}),g()}function pM(n){if(!n)return;const t=document.createElement("canvas");t.width=1200,t.height=620;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,1200,620);i.addColorStop(0,"#00644e"),i.addColorStop(1,"#042f2e"),e.fillStyle=i,e.fillRect(0,0,1200,620);for(let u=1;u<=116;u++)e.fillStyle="#fffbda99",e.beginPath(),e.arc(u*351%1200,u*u*73%620,u%4+1,0,2*Math.PI),e.fill();function s(u,h,m,p,g,_){e.fillStyle=_,e.beginPath(),e.roundRect(u,h,m,p,g),e.fill()}function r(u,h,m,p,g,_=600){e.fillStyle=g,e.font=_+" "+p+'px "Onest Variable",sans-serif',e.fillText(u,h,m)}s(42,44,1116,532,28,"#fff5dc");const o=document.querySelector("#landing .brand img");o.naturalWidth&&e.drawImage(o,91,80,164,82),e.font='650 52px "Caveat Variable",cursive',e.fillStyle="#00644e",e.fillText("Студия",273,135);const a="#bd2c36",l="#103f36";r("НОВЫЙ ГОД 2027",511,136,28,a,750),r("Демокупон №"+n.turn,92,240,40,l),r(ir(n.amount),84,367,110,l,780),r("Демонстрация. Купон не даёт скидку.",92,490,34,a),e.setLineDash([12,10]),e.strokeStyle="#c9b790",e.lineWidth=3,e.beginPath(),e.moveTo(861,44),e.lineTo(861,576),e.stroke(),s(904,94,208,74,16,a),r("ДЕМО",949,144,39,"#fff"),r("2027",928,323,62,l,740),r("Номер купона",917,435,25,l),r(n.code,881,483,22,l);const c=document.createElement("a");c.download="DDOMST-"+n.code+".png",c.href=t.toDataURL("image/png"),c.click()}function mM(n){const{root:t,group:e,material:i,add:s,box:r,batch:o,pole:a}=qi(),l=i("#bf1829",{metalness:.18,roughness:.27}),c=i("#ffc149",{metalness:.33,roughness:.26,emissive:"#733306"}),u=i("#006545"),h=i("#fff3cd"),m=new gn({color:"#fff4ad"}),p=[],g=new oh(1,10,7),_=(b,S,U,z,W)=>s(t,g,z,b,S,U).scale.setScalar(W);function d(b,S,U,z){_(b,S,U,m,z),p.push(b,S,U)}function f(b,S,U,z,W=1){let et;for(let V=0;V<=U;V++){const Y=V/U,[it,tt,rt]=b.map((_t,wt)=>_t*(1-Y)+S[wt]*Y),dt=[it,tt-z*Math.abs(Math.sin(Y*W*Math.PI)),rt];et&&a(t,"#233c2f",...et,...dt,.014,5),d(dt[0],dt[1]-.042,dt[2],.062),et=dt}}for(const b of[-1,1]){for(const S of[-1,1])f([4.76*b,7.06,0],[4.76*b,4.52,3.11*S],14,.065);f([-4.63,4.48,3.15*b],[4.63,4.48,3.15*b],36,.24,4)}f([-1.07,3.1,5],[1.43,3.1,5],10,.12,2);for(let b=0;b<26;b++){const S=2*Math.PI*b/26,U=.18+.32*Math.cos(S),z=2+.32*Math.sin(S);_(U,z,3.26,b%2?u:"#16452e",.115),b%3===0&&_(U,z,3.37,b%2?l:c,.056)}for(const b of[-1,1])r(t,l,.18+b*.09,2.32,3.39,.18,.12,.08).rotation.z=b*.34;for(const[b,S,U,z]of[[-6.53,-4.59,6.86,1.55],[5.91,4.93,6.04,1.26]]){const W=new Hf;for(let V=0;V<10;V++){const Y=V%2?.185:.415,it=V*Math.PI/5;W[V?"lineTo":"moveTo"](Math.sin(it)*Y,Math.cos(it)*Y)}W.closePath();const et=new sh(W,{depth:.085,bevelThickness:.036,bevelSize:.034,bevelSegments:1});s(t,et,c,b,U+.13,S).rotation.y=-.91;for(let V=0;V<76;V++){const Y=V/76,it=Y*8*Math.PI,tt=z*(.94-Y*.85),rt=[b+tt*Math.cos(it),U*(.18+Y*.76),S+tt*Math.sin(it)];V%3===0?_(...rt,V%2?l:c,.145-.052*Y):d(...rt,.062)}}function M(b,S,U,z,W,et){const V=e(t,b,0,S,z);V.scale.setScalar(U),r(V,W,0,.4,0,1,.8,1),r(V,W,0,.83,0,1.054,.16,1.054),r(V,et,0,.46,0,.17,.93,1.065),r(V,et,0,.46,0,1.065,.935,.17);for(const Y of[-1,1]){const it=s(V,new ah(.164,.045,5,14),et,.16*Y,1.045,0);it.scale.y=.57,it.rotation.z=Y*.53}s(V,g,et,0,1,0).scale.setScalar(.095)}M(-5.92,-2,1.04,-.23,l,c),M(-6.87,-1.62,.65,.25,h,l),M(4.72,5.47,.85,.39,l,h),M(4.51,6.13,.53,-.17,c,l),M(-2.39,5.56,.95,.12,l,c),M(-3.23,5.82,.69,-.32,u,h),M(-2.86,6.27,.45,.26,h,l);const y=o();if(n)for(const b of y.children)b.castShadow=!1;const x=Hn(48),T=x.getContext("2d"),C=T.createRadialGradient(24,24,0,24,24,24);for(const[b,S]of[[0,1],[.22,.7],[.55,.18],[1,0]])C.addColorStop(b,"rgba(255,166,45,"+S+")");T.fillStyle=C,T.fillRect(0,0,48,48);const A=new Le;A.setAttribute("position",new re(p,3));const I=new Am(A,new Uf({map:new Ms(x),size:3.1,depthWrite:!1,transparent:!0,blending:to}));return y.add(I),y}const lf=-.91,xd={...Fi,roof:["seam",4],guard:!1},gM=(n=!1)=>({bg:0,winter:n,items:[[0,-7,-5,0],[0,-7.5,-2,0],[0,-5,-5.5,0],[0,6,5.5,0],[0,7.5,3,0],[0,6.5,-4,0],[0,6.5,-1.5,0],[4,-6,2.5,0],[3,3,6,4],[4,.5,6,0],[2,-3,6,0],[2,-7,1.5,0]].map(([t,e,i,s])=>({type:t,x:e,z:i,turn:s}))});function _M(n,t){const e=[],i=[],s=yi(983),r=["#1b4435","#286447","#487942","#385e33","#609050"].map(u=>new Jt(u)),o=new Jt("#edf6ff");function a(u,h,m,p,g,_,d,f,M){const y=Math.cos(p),x=Math.sin(p),T=[u,h,m],C=[u+y*g*.63-d*x,h-_*.65,m+x*g*.63+d*y],A=[u+y*g*.63+d*x,h-_*.65,m+x*g*.63-d*y],I=[u+y*g,h-_,m+x*g],b=[u+y*g*.54,h-_*.42+d*.75,m+x*g*.54];for(const[S,U]of[[T,.47],[C,.86],[b,1],[b,1],[C,.8],[I,1.25],[b,1],[I,1.3],[A,.77],[T,.47],[b,1],[A,.9]])e.push(...S),i.push(f.r*U*M,f.g*U*M,f.b*U*M)}for(const[u,h,m,p]of[[-6.53,-4.59,6.86,1.55],[-6.93,-2.61,4.52,1.09],[-4.82,-5.3,4.8,1.14],[5.82,-4.51,5.1,1.53],[6.62,-2.22,4.32,.99],[5.91,4.93,6.04,1.26],[6.89,3.54,4.03,1.14],[5,5.46,3.4,.91]]){const g=Math.floor(m*(t?3.7:5.7));for(let _=0;_<g;_++){const d=_/g,f=m*(.135+d*.865),M=p*(1.015-d)**.81,y=6+Math.floor((1-d)*5);for(let x=0;x<y;x++){const T=_*2.39+x*6.28/y+s()*.23,C=M*(.54+s()*.5),A=C*(.15+s()*.25),I=r[Math.floor(s()*5)];a(u,f,h,T,C,A,.23*C,I,.85);for(let b=0;b<(t?5:7);b++){const S=.25+b*(t?.12:.086),U=n&&s()>.14?o:I;a(u+Math.cos(T)*S*C,f+.038-S*A,h+Math.sin(T)*S*C,T+(b%2?1:-1)*(.46+s()*.79),C*(1-S)*.67,A*.5-.062,.113*C+.015,U,.82+s()*.33)}}}}const l=new Le;l.setAttribute("position",new re(e,3)),l.setAttribute("color",new re(i,3)),l.computeVertexNormals();const c=new Te(l,new qf({vertexColors:!0,side:mn}));return c.castShadow=c.receiveShadow=!0,c}function vM(n,t,e){const i=new Ne;function s(h,m,p,g,_,d){const f=new Te(new Ui(h,p,m,4,_),new fr(d));return f.position.y=g,f.receiveShadow=!0,i.add(f),f}const r=Sa(n);r.repeat.set(3.2,2.8),s(15.85,13.45,.29,-.16,.145,{map:r}),s(15.78,13.38,.39,-.395,.16,{color:n?"#a2b3c1":"#93795c"}),s(15.67,13.27,.13,-.593,.062,{color:n?"#798e9e":"#715e48"});const o=Hn(1024,940),a=o.getContext("2d");a.translate(512,470),a.scale(1024/23,940/21);function l(h,m,p,g,_){a.save(),a.translate(h,m),a.scale(p,g);const d=a.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,"rgba(22,39,26,"+_+")"),d.addColorStop(.63,"rgba(22,39,26,"+_*.48+")"),d.addColorStop(1,"rgba(22,39,26,0)"),a.fillStyle=d,a.fillRect(-1,-1,2,2),a.restore()}for(let h=0;h<5;h++){const m=s(.496,1.25,.079,.019,.027,{color:"#c6c3b4"});m.position.set(-4.78-.56*h,.019,3.77),l(m.position.x,3.77,.62,.9,.42)}i.add(_M(n,e)),n&&i.add(mM(e));for(const[h,m]of[[-6.53,-4.59],[-6.93,-2.61],[-4.82,-5.3],[5.82,-4.51],[6.62,-2.22],[5.91,4.93],[6.89,3.54],[5,5.46]]){const p=new Te(new Mi(.065,.13,2,8),new fr({color:"#664331"}));p.position.set(h,1,m),i.add(p),l(h,m,1.93,1.86,.87)}const c=new Map;for(const[h,m,p,g,_]of[[3,2.52,5.63,Math.PI,1.25],[2,-2.48,5.68,0,1],[2,-6.73,.9,0,.98],[4,.54,5.75,0,.94],[4,-5.7,2.5,0,.82]]){if(n&&h===2&&m>-4){l(m,p,1.65,1.1,.69);continue}c.has(h)||c.set(h,pd(h,n,t));const d=c.get(h).clone();d.position.set(m,0,p),d.scale.setScalar(_),d.rotation.y=g,i.add(d),l(m,p,h===3?1.69:1,1,.65)}const u=new Te(new Xi(23,21),new gn({map:new Ms(o),transparent:!0,depthWrite:!1}));return u.rotation.x=-Math.PI/2,i.add(u),i}function xM(n,t){const e=performance.now(),i=new fh({canvas:n,alpha:!0,antialias:!0});i.shadowMap.enabled=!0,i.shadowMap.type=Aa,i.shadowMap.autoUpdate=!1;const s=new Qc,r=new ln(20,1.5,.1,120),o=fd(t),a=dd("barn");o.update(xd);const l=md(o),c=new ch("#f0f9ff","#ebd9c5",1.68),u=new fo("#fff0d6",2.92);u.position.set(-12,18,8),u.castShadow=!0,Object.assign(u.shadow.camera,{left:-12,right:12,bottom:-12,top:12,near:.5,far:48});const h=n.isConnected&&performance.now()-e>500;u.shadow.mapSize.setScalar(h?1024:2048),u.shadow.normalBias=.018,u.shadow.bias=-15e-5;const m=new fo("#ccedff",.7);m.position.set(6,5,-4);const p=new Ne;for(const M of o.lamps){const y=new $f("#ffbb60",3.3,3.4,1.7);y.position.set(...M),p.add(y)}s.add(c,u,m,o.model,a,p);let g,_;function d(M){const y=new Set;M.traverse(x=>{!x.isMesh&&!x.isSprite&&!x.isPoints||(y.add(x.geometry),y.add(x.material),x.material.map&&y.add(x.material.map))});for(const x of y)x.dispose()}function f(M,y,x){if(y!==g){_&&(s.remove(_),d(_)),g=y;const b=g==="night"||g==="winter-night",S=g==="winter"||g==="winter-night";_=vM(S,b,h),s.add(_),l.visible=S,a.winter(S),u.color.set(b?"#ffcd96":"#fff0d6"),c.color.set(b?"#9ab5ef":"#f0f9ff"),c.groundColor.set(b?"#9998b8":"#ebd9c5"),u.intensity=b?.67:2.86,c.intensity=b?1.1:1.72,m.intensity=b?1.65:.8,o.glass.uniforms.dusk.value=b?1:S?.86:0,p.visible=b,i.shadowMap.needsUpdate=!0}h&&(x=Math.min(x,620));const T=Math.round(x*2/3);(n.width!==x||n.height!==T)&&i.setSize(x,T,!1);const C=.345,A=45,I=1.31;r.position.set(A*Math.cos(C)*Math.sin(M),I+A*Math.sin(C),A*Math.cos(C)*Math.cos(M)),r.lookAt(0,I,0),r.fov=360/Math.PI*Math.atan(7.42/A),r.updateProjectionMatrix(),i.render(s,r)}return{draw:f,dispose(){d(s),u.shadow.dispose(),i.dispose()}}}const Nc=(n="winter",t="day")=>cd(Ve.barn,xd,t==="night",gM(n==="winter")),MM=[["Время года",["winter","Snowflake","Зима"],["summer","Leaf","Лето"]],["Время суток",["day","Sun","День"],["night","Moon","Ночь"]]],yM=[["С чего начать?","Откройте каталог и укажите площадь, этажность и число спален. Выберите дом и потяните за него мышью или пальцем, чтобы рассмотреть со всех сторон. Для своего проекта нажмите «Создать с нуля»."],["Можно ли менять стены в готовом доме?","В редакторе планировки можно перемещать внутренние перегородки, добавлять и объединять комнаты. Внешний контур дома остаётся прежним. Если нужны другие размеры, начните проект с нуля."],["Как сохранить дом и показать близким?","В редакторе нажмите «Поделиться» и скопируйте ссылку. Она сохранит отделку, участок и изменения планировки. Через «Сохранить» можно скачать изображение или распечатать проект в PDF."],["Можно ли строить дом по такой планировке?","Это эскиз для обсуждения с проектировщиком. Расположение проёмов, лестниц, несущих конструкций и инженерных сетей нужно проверить перед строительством."]],bM=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Dl=()=>bM()?"instant":"smooth",cf=`<a class="company-site" href="https://ddomst.ru/" target="_blank" rel="noopener">ddomst.ru ${Ut("ArrowUpRight",16)}</a>`,Md="ddomst.recent.v1";function SM(n){try{localStorage.setItem(Md,n)}catch{}}function wM(n){return["barn","timbaxl","sapfir","svoi","forester","viking","barnfamily","cozy","grey","timba","sirius","elba"].map(e=>{const i=Ve[e];return`<a class="house-card" href="#${e}">
      <div class="house-cover"><img loading="lazy" decoding="async" src="${n(i.cover)}" alt="">
        <span>${Ut("Box",16)} 3D</span></div>
      <h3>${i.name} <small>${i.dimensions} м</small>${Ut("ArrowUpRight",21)}</h3>
      <div class="house-facts">${_h(i).map((s,r)=>`<span>${Ut(["area","Layers","BedDouble"][r],17)}${s}</span>`).join("")}</div>
    </a>`}).join("")}function EM(n,t){const e=document.querySelector("header .brand").outerHTML,i=m=>n.querySelector(m),s=m=>n.querySelectorAll(m);n.innerHTML=`
    <div class="front-bar" role="banner">
      <div class="wrap">
        ${e}
        <div class="front-links" role="navigation" aria-label="На главной" id="front-links">
          <button data-jump="gifts" class="ny-nav">${Ut("Gift",18)}Подарки</button>
          <button data-jump="tools">Возможности</button>
          <button data-jump="examples">Проекты домов</button>
          <button data-jump="help">Как это работает</button>
          ${cf}
        </div>
        <a class="front-start" href="#barn"><span>Открыть Студию</span>${Ut("ArrowUpRight",19)}</a>
        <button class="front-menu" aria-label="Меню" aria-expanded="false" aria-controls="front-links">${Ut("Menu",23)}</button>
      </div>
    </div>
    <div role="main">
      <section class="intro" data-theme="winter" data-season="winter" data-light="day">
        <canvas class="front-forest" width="1728" height="864" aria-hidden="true"></canvas>
        <div class="draft-grid"></div>
        ${lM()}
        <div class="wrap">
          <div class="front-copy">
            <div class="eyebrow">${Ut("Snowflake",19)}Новый год 2027</div>
            <h1>Создайте дом<br><span>своей мечты<svg viewBox="0 0 360 25" aria-hidden="true">
              <path d="M2 19Q90 -1 236 4Q305 6 346 16Q364 20 351 21Q239 4 136 12Q58 16 6 24Q1 25 2 19Z" fill="currentColor"/>
              <path d="M92 21Q195 5 331 19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg></span></h1>
            <p>Выберите готовый проект или начните с нуля. Меняйте планировку, подбирайте отделку и обустраивайте участок в 3D.</p>
            <div class="front-actions">
              <a class="solid-link" href="#catalog">${Ut("LayoutGrid")}Выбрать дом</a>
              <a class="light-link" href="#create">${Ut("Plus",22)}Создать с нуля</a>
            </div>
            <button class="ny-invite" data-jump="gifts">
              <span class="ny-present">${Ut("Gift",29)}</span>
              <span><b>Купоны до 100 000 ₽</b><small>Рулетка подарков · Демо</small></span>
              ${Ut("ArrowRight",22)}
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
                ${MM.map(([m,...p])=>`<div role="group" aria-label="${m}">
                  ${p.map(([g,_,d],f)=>`<button data-scene="${g}" aria-pressed="${f===0}">${Ut(_,18)}${d}</button>`).join("")}
                </div>`).join("")}
                <button class="demo-spin" aria-label="Автовращение дома" aria-pressed="false"></button>
              </div>
              <a class="model-link" href="#${Nc()}" aria-label="Открыть Барн 6 на 9 в редакторе">Барн 6×9 ${Ut("ArrowUpRight",18)}</a>
            </div>
          </div>
        </div>
      </section>

      ${uM()}
      ${eM(t,Nc("summer"))}
      <section class="wrap examples" id="examples">
        <div class="front-row">
          <h2>Проекты домов</h2>
          <a class="more-houses" href="#catalog">Весь каталог <span>${Object.keys(Ve).length}</span>${Ut("ArrowRight",20)}</a>
          <div class="slide-control">
            <button data-slide-home="-1" aria-label="Предыдущие дома">${Ut("ChevronLeft")}</button>
            <button data-slide-home="1" aria-label="Следующие дома">${Ut("ChevronRight")}</button>
          </div>
        </div>
        <div class="house-list">${wM(t)}</div>
      </section>

      <section class="wrap" id="help">
        <h2>Как это работает</h2>
        <div>${yM.map(([m,p])=>`<details><summary>${m}${Ut("Plus",23)}</summary><p>${p}</p></details>`).join("")}</div>
      </section>
    </div>
    <div class="front-footer" role="contentinfo">
      <div class="wrap">${e}${cf}<button data-jump="top">Наверх ${Ut("ArrowUp",18)}</button></div>
    </div>`,dM(i("#gifts")),iM(i("#tools"));const r=i(".front-menu");function o(m){r.setAttribute("aria-expanded",m),i(".front-links").classList.toggle("open",m),r.innerHTML=Ut(m?"X":"Menu",23)}const a=i(".house-list"),[l,c]=s("[data-slide-home]");function u(){l.disabled=a.scrollLeft<2,c.disabled=a.scrollWidth-a.clientWidth-a.scrollLeft<2}a.addEventListener("scroll",u),new ResizeObserver(u).observe(a),n.addEventListener("keydown",m=>{m.key==="Escape"&&r.getAttribute("aria-expanded")==="true"&&(o(!1),r.focus())}),n.addEventListener("click",m=>{const p=m.target.closest("button,a");if(p===r)return o(r.getAttribute("aria-expanded")==="false");if(r.getAttribute("aria-expanded")==="true"&&o(!1),!p)return;const{jump:g,slideHome:_}=p.dataset;g==="top"||p.classList.contains("brand")?(m.preventDefault(),n.scrollTo({top:0,behavior:Dl()})):g&&i("#"+g).scrollIntoView({behavior:Dl()}),_&&a.scrollBy({left:_*(a.children[1].offsetLeft-a.children[0].offsetLeft),behavior:Dl()})});const h=TM(n,t);return{show(){location.hash==="#home"&&(n.scrollTop=0),["#gifts","#tools"].includes(location.hash)&&i(location.hash).scrollIntoView(),document.title="Доступный дом СТ Студия — 3D-конструктор домов";let m="";try{m=localStorage.getItem(Md)||""}catch{}const p=m&&ms(m);i(".front-start").href=p?"#"+m:"#barn",i(".front-start span").textContent=p?"Продолжить проект":"Открыть Студию",h.show()},hide(){o(!1),h.hide()}}}function TM(n,t){const e=n.querySelector(".model-turn"),i=e.querySelector("canvas"),s=e.querySelector("img"),r=n.querySelector(".turn-note"),o=n.querySelector(".front-forest"),a=n.querySelectorAll("[data-scene]"),l=n.querySelector(".intro");let c="winter",u="day",h="winter",m=lf,p,g,_,d,f,M=!1,y=!1;const x=n.querySelector(".demo-spin"),T=document.querySelector("#modal"),C=matchMedia("(prefers-reduced-motion: reduce)");let A=!1,I=!1,b=0;const S=n.querySelector("#gifts"),U=()=>M&&I&&!document.hidden&&!T.open&&!S.classList.contains("spinning");function z(rt=performance.now()){if(g=0,!d||!U()||!e.clientWidth)return;if(A){const _t=rt-b;if(b&&_t<32)return W();b&&(m+=Math.min(_t,250)*2*Math.PI/6e4),b=rt}const dt=p?Math.min(e.clientWidth,850):Math.min(A?1100:1700,Math.ceil(e.clientWidth*Math.max(1.6,devicePixelRatio)));d.draw(m,h,dt),s.hidden||(i.hidden=!1,s.hidden=!0,e.removeAttribute("aria-busy")),A&&W()}function W(){!g&&U()&&(g=requestAnimationFrame(z))}function et(){b=0,U()?d?W():A&&tt(0):(cancelAnimationFrame(g),g=0)}function V(rt){A=rt,x.setAttribute("aria-pressed",String(A)),x.title=A?"Остановить вращение":"Включить вращение",x.innerHTML=Ut(A?"Pause":"Rotate3D",18),et()}new IntersectionObserver(([rt])=>{I=rt.isIntersecting,et()}).observe(e),document.addEventListener("visibilitychange",et),new MutationObserver(et).observe(S,{attributes:!0,attributeFilter:["class"]}),new MutationObserver(et).observe(T,{attributes:!0,attributeFilter:["open"]}),C.addEventListener("change",()=>V(!C.matches)),x.addEventListener("click",()=>V(!A));function Y(){if(!o.clientWidth)return;const rt=Math.min(2,1800/o.clientWidth,1024/o.clientHeight);o.width=Math.round(o.clientWidth*rt),o.height=Math.round(o.clientHeight*rt),Ia(o,o.width*(u==="night"?1.19:1.12),u==="night",{winter:c==="winter"})}new ResizeObserver(Y).observe(o);function it(rt){rt===c||rt===u||(rt==="winter"||rt==="summer"?c=rt:u=rt,h=c==="summer"?u:u==="night"?"winter-night":"winter",Object.assign(l.dataset,{season:c,light:u,theme:h}),n.querySelector(".model-link").href="#"+Nc(c,u),a.forEach(dt=>dt.setAttribute("aria-pressed",[c,u].includes(dt.dataset.scene))),Y(),b=0,d?W():s.src=t("home/"+h+".webp"))}function tt(rt){if(!y){if(m+=rt,d)return W();f||(e.setAttribute("aria-busy","true"),f=nd().then(dt=>{if(!U()){e.removeAttribute("aria-busy");return}d=xM(i,dt),z()}).catch(()=>{y=!0,A=!1,x.hidden=!0,e.removeAttribute("aria-busy"),r.hidden=!0,e.removeAttribute("tabindex"),e.setAttribute("aria-label","Предпросмотр дома Барн"),e.style.cursor="default"}).finally(()=>{f=null}))}}for(const rt of a)rt.addEventListener("click",()=>it(rt.dataset.scene));return r.addEventListener("click",()=>{V(!1),tt(Math.PI/4)}),e.addEventListener("pointerdown",rt=>{!rt.isPrimary||rt.button!==0||y||(A&&V(!1),e.setPointerCapture(rt.pointerId),p={id:rt.pointerId,x:rt.clientX})}),e.addEventListener("pointermove",rt=>{if(p?.id!==rt.pointerId)return;const dt=rt.clientX-p.x;dt&&(p.x=rt.clientX,tt(-dt*5/e.clientWidth))}),e.addEventListener("lostpointercapture",()=>{p=null,W()}),e.addEventListener("keydown",rt=>{["ArrowLeft","ArrowRight"].includes(rt.key)&&(rt.preventDefault(),A&&V(!1),tt(rt.key==="ArrowRight"?.24:-.24))}),new ResizeObserver(()=>{clearTimeout(_),M&&d&&(_=setTimeout(W,160))}).observe(e),{show(){M||(M=!0,V(!C.matches))},hide(){M=!1,p=null,et(),d&&(d.dispose(),d=null,m=lf,s.src=t("home/"+h+".webp"),s.hidden=!1,i.hidden=!0),e.removeAttribute("aria-busy")}}}const yd=()=>["","#home","#gifts","#tools"].includes(location.hash),yr=()=>document.body.classList.contains("landing"),Vt=n=>document.querySelector(n),sn=n=>Vt('[data-action="'+n+'"]'),Cn=(n,t)=>sn(n).setAttribute("aria-pressed",String(t)),Ae=Vt("#modal"),Hi=ms(location.hash.slice(1));let Ft=Hi?.project||mo;const je=Hi?.settings||{...Ft.start},hf=new Map;let Ee=Hi?.plot||Qr(),gs=!1,Ue=-1,Jn=!!Hi?.evening;const AM=sx(Vt("#scenery"),Vt(".stage"));let Re,Vi="";const mr=()=>cd(Ft,je,Jn,Ee,Re?.edits,Re?.page),bd="ddomst.custom.v1";try{Vi=localStorage.getItem(bd)||""}catch{}function Sd(){if(Ft.custom){Vi=mr();try{localStorage.setItem(bd,Vi)}catch{}}}let vo,ye,uf,ui;const CM=location.protocol==="file:",Yi=n=>window.BARN_ASSETS?.[n]||"./"+n;document.querySelectorAll("[data-icon]").forEach(n=>n.replaceWith(document.createRange().createContextualFragment(Ut(n.dataset.icon))));const RM=Yp(Vt("#yard-panel"),Yi,Ed);let pi=[],PM=0;function _s(){AM(Jn,Ee),ye?.landscape(Ee,gs,Ue),gs&&RM.render(Ee,Jn,Ue,pi.length>0)}function Oa(n=!0){Re?.page&&(Re.show(""),Vt("#panel").hidden=!1,ye?.fit(),n&&bi())}function sr(n){Oa(),wd(n)}function wd(n){n&&!Vt("#floor").hidden&&Fn(!1),gs=n,n||(Ue=-1),Cn("house",!n),Cn("yard",n),Vt("#panel").hidden=n,Vt("#yard-panel").hidden=!n,Vt("#toast").hidden=!0,_s()}function Ed(n,t){if(!gs)return;if(Vt("#floor").hidden||Fn(!1),n==="day"||n==="night")return di(n==="night");const e=Ee.items.length;if(["select","next","previous"].includes(n)){Ue=n==="select"?t:(Ue+(n==="next"?1:-1)+e)%e,_s();return}const i={plot:Ee,selected:Ue},s={...Ee,items:Ee.items.slice()},r=Ee.items[Ue];if(n==="back"){if(!pi.length)return;const o=pi.pop();Ee=o.plot,Ue=o.selected}else{if((n==="summer"||n==="winter")&&(s.winter=n==="winter"),n==="place"&&(s.bg=t),n==="clear"&&(s.items=[],Ue=-1),n==="arrange"&&(s.items=Od(Ft.id,PM++),Ue=-1),n==="item"||n==="copy"){const o=Bc(Ft.id,s.items,n==="copy"?r.type:t,n==="copy"?[r.x,r.z]:void 0);if(!o)return Mh("Нет свободного места для предмета");n==="copy"&&(o.turn=r.turn),Ue=s.items.push(o)-1}n==="rotate"&&(s.items[Ue]={...r,turn:(r.turn+1)%8}),n==="remove"&&(s.items.splice(Ue,1),Ue=-1),n==="move"&&(s.items[Ue]=t),Il(s)!==Il(Ee)&&(pi.push(i),pi.length>60&&pi.shift()),Ee=s}Vt("#toast").hidden=!0,_s(),bi()}function Mh(n,t=!1){clearTimeout(uf),Vt("#toast").innerHTML=n+(t?'<button data-action="undo">Отменить</button>':""),Vt("#toast").hidden=!1,uf=setTimeout(()=>Vt("#toast").hidden=!0,4200)}function bi(n=!1){ye?.update(je);try{Sd();const t=n&&!Re.page&&!Re.edits&&kc(Ee)&&ps(je)===ps(Ft.start)?Ft.id+(Jn?"~v":""):mr();history[n?"pushState":"replaceState"](null,"","#"+t),SM(t)}catch{}}function yh(){const n=_h(Ft);if(Re?.edits||Ft.custom){const t=Re.plans.reduce((i,s)=>i+Object.keys(s.labels).length,0),e=t%100>=11&&t%100<=14?"помещений":t%10===1?"помещение":[2,3,4].includes(t%10)?"помещения":"помещений";n[2]=t+" "+e}return n}function Td(n,t=!1){const e=["area","Layers",t&&(n.custom||Re.edits)?"plan":"BedDouble"];return(t?yh():_h(n)).map((i,s)=>"<span>"+Ut(e[s],18)+i+"</span>").join("")}function bh(){Vt(".details .stats").innerHTML=Td(Ft,!0)}function Sh(){document.title=pr(Ft)+" — Доступный дом СТ Студия",Vt(".details h1").innerHTML=Ft.name+' <span class="dimensions">'+Ft.dimensions+'<span class="unit"> м</span></span>',document.body.classList.toggle("long-title",pr(Ft).length>=19),document.body.classList.toggle("long-name",Ft.name.length>=13);for(const[n,t]of["first","second","third"].entries())sn(t).hidden=n>=Ft.plans.length,sn(t).textContent=Ft.planNames[n]||"";sn("sources").lastChild.textContent=Ft.views.length?"Фасады":"Обложка",Vt("#floor .modes").hidden=Ft.plans.length===1,Vt("#floor").classList.toggle("single",Ft.plans.length===1),document.body.dataset.project=Ft.id}function Ea(){Bx(Ae,yr()?null:Ft,Gi,Yi,Td)}function gr(n,t,e=!1,i,s,r){const o=Re?.edits;Oa(!1),(n.custom||r)&&Fn(!1),Ae.open&&Ae.close(),n!==Ft&&!Ft.custom&&hf.set(Ft.id,{settings:{...je},plot:Ee,edits:o}),Ft=n;const l=hf.get(Ft.id);delete je.carport,Object.assign(je,t||l?.settings||Ft.start),Ee=i||(t?Qr():l?.plot||{...Ee,items:[]}),Ue=-1,pi=[],ui=null,Vt("#toast").hidden=!0,Sh(),Vt("#plan").removeAttribute("src"),Vt("#floor").hidden||Jr(1),ye?.choose(Ft),_s(),vo?.reset(Ft),Re.load(Ft,t?s:l?.edits,r),bh(),gs&&!r&&(Cn("house",!1),Cn("yard",!0)),e?bi(!0):ye?.update(je)}function LM(n){const t=Ve[n.dataset.project];if(yr())return location.replace("#"+t.id);if(t===Ft)return Ae.close();gr(t,null,!0)}function DM(){gs&&wd(!1),Vt("#floor").hidden||Fn(!1),ye?.stop(),Vt("#toast").hidden=!0}function IM(n){Ft=n;const t=[];for(const e of Ee.items)if(Ta(n.id,t,e))t.push(e);else{const i=Bc(n.id,t,e.type,[e.x,e.z]);i&&(i.turn=e.turn)}Ee={...Ee,items:t},Ue=-1,pi=[],ui=null,Sh(),ye?.choose(n),_s(),vo?.reset(Ft)}function UM(n){const t=Yi(Ft.plans[n]);Gi(Ft.name+" · "+Ft.planNames[n],'<div class="plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб плана"><img src="'+t+'" alt="Исходный план"></button></div>',"enlarged")}function Vr(n){Re.show(n),bi()}function Oc(){Ae.open&&Ae.close();const n=gh(mh(ld));gr(n,{...n.start},!0,Qr(),null,"b")}function Ad(){if(yr())return location.replace("#create");if(!Vi||!ms(Vi)?.project.custom)return Oc();Ae.open&&Ae.close(),Gi("Свой дом",'<p>В этом браузере есть свой проект. Новый дом заменит его черновик. Для хранения нескольких вариантов сохраните ссылки на них.</p><div class="modal-actions"><button class="btn secondary" data-action="blank">С нуля</button><button class="btn primary" data-action="resume">Продолжить</button></div>')}Re=Fx({asset:Yi,change:()=>{bh(),bi()},replace:IM,prepare:DM,reference:UM,toast:Mh});Sh();Re.load(Ft,Hi?.plans,Hi?.view);bh();function di(n,t=!0){Jn=n,document.body.classList.toggle("evening",n),Cn("day",!n),Cn("dusk",n),ye?.light(n),_s(),t&&bi()}function xo(n){Vt("#angles-menu").hidden=!n,sn("angles").setAttribute("aria-expanded",String(n))}di(Jn,!1);Hi?.plot&&!Hi.view&&sr(!0);function NM(n){const t=sn("spin");t.firstChild.replaceWith(document.createRange().createContextualFragment(Ut(n?"Pause":"Rotate3D"))),t.dataset.tip=n?"Остановить":"Автовращение",t.setAttribute("aria-label",t.dataset.tip),Cn("spin",n)}function Fn(n){n&&gs&&sr(!1),n&&(Vt("#toast").hidden=!0),Vt("#floor").hidden=!n,Vt(".dock").hidden=n,document.body.classList.toggle("plan-mode",n),Cn("plans",n),Cn("three",!n),n?(ye?.stop(),Vt("#plan").src||Jr(1)):ye?.fit()}function Jr(n){Ft.plans[n-1]&&(Vt("#plan").src=Yi(Ft.plans[n-1]),Vt("#plan").alt=Ft.planNames[n-1]+" · "+Ft.name,Cn("third",n===3),Cn("first",n===1),Cn("second",n===2))}function wh(n){document.body.classList.toggle("expanded",n),sn("expand").innerHTML=Ut(n?"Minimize":"Maximize"),sn("expand").dataset.tip=n?"Свернуть":"Развернуть",sn("expand").setAttribute("aria-label",sn("expand").dataset.tip),ye?.fit()}function Gi(n,t,e=""){ye?.stop(),Ae.className=e,Ae.innerHTML='<div class="modal-head"><h2 id="modal-heading">'+n+'</h2><button class="close" data-action="close" aria-label="Закрыть">'+Ut("X")+"</button></div>"+t,Ae.showModal(),Ae.scrollTop=0}function OM(){if(CM){Gi("Поделиться проектом",'<p>Сохраните изображение с выбранными материалами или отправьте код проекта вместе с файлом конструктора.</p><label>Код проекта</label><input id="url" aria-label="Код проекта" value="'+mr()+'"><div class="modal-actions"><button class="btn secondary" data-action="import">Применить код</button><button class="btn primary" data-action="copy">'+Ut("Copy",18)+"Копировать</button></div>");return}Gi("Поделиться проектом","<p>По ссылке откроется дом «"+Ft.name+'» с планировкой, отделкой, участком и освещением.</p><input id="url" readonly aria-label="Ссылка на проект"><button class="btn primary" data-action="copy">'+Ut("Copy",18)+"Скопировать ссылку</button>"),Vt("#url").value=location.href.split("#")[0]+"#"+mr()}async function FM(){const n=Vt("#url");n.select();try{await navigator.clipboard.writeText(n.value)}catch{if(!document.execCommand("copy")){sn("copy").innerHTML="Скопируйте выделенный текст";return}}sn("copy").innerHTML=Ut("Check")+"Скопировано"}function zM(){const n=Re.edits||(Re.page||Ft.custom?Re.plans:null),t=ye?.capture();Gi("Сохранить проект",'<div class="doc"><div class="doc-title"><div><strong>Доступный дом СТ Студия</strong><h3>'+pr(Ft)+"</h3><span>"+yh().join(" · ")+'</span></div><img src="'+Yi("logo.svg")+'" width="95" alt="Доступный Дом СТ"></div>'+(t?'<img class="snapshot" src="'+t+'" alt="Выбранный вариант отделки дома">':"")+"<dl>"+ed(je,Ft).map(([e,i])=>"<div><dt>"+e+"</dt><dd>"+i+"</dd></div>").join("")+'</dl><p class="note">Форма дома, цвета и фактуры показаны ориентировочно. Сверяйте размеры с чертежами проекта. Уточните доступность отделки в «Доступный Дом СТ».</p>'+(Ft.custom?"":'<a href="'+Ft.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+Ut("ArrowUpRight",16)+"</a>")+(n?Ox(n):"")+'</div><div class="modal-actions"><button class="btn secondary" data-action="print">'+Ut("Printer",18)+"Печать / PDF</button>"+(t?'<button class="btn primary" data-action="jpeg">'+Ut("Download",18)+"Скачать JPG</button>":"")+"</div>","save")}async function kM(){const n=Vt(".snapshot"),t=Vt(".doc-title img");await Promise.all([n.decode(),t.decode(),document.fonts.ready]);const e=document.createElement("canvas");e.width=1760,e.height=2210;const i=e.getContext("2d");i.fillStyle="white",i.fillRect(0,0,e.width,e.height);function s(l,c,u,h,m=600,p="#212922",g="left"){i.fillStyle=p,i.font=m+" "+h+'px "Onest Variable", sans-serif',i.textAlign=g,i.fillText(l,c,u)}s(pr(Ft),80,119,pr(Ft).length>27?56:68,800),s(yh().join("   ·   "),80,180,35,500),i.drawImage(t,1434,60,246,123),i.drawImage(n,80,240,1600,1050);const r=ed(je,Ft);r.forEach(([l,c],u)=>{const h=1370+u*730/r.length;s(l,80,h,34,500,"#535857"),s(c,1680,h,34,700,"#202623","right"),i.fillStyle="#e5e9e6",i.fillRect(80,h+22,1600,2)}),s("Доступный дом СТ Студия",80,2141,32,735,"#076349"),s("Цвета и фактуры ориентировочные",860,2141,27,500,"#646767","center");const o=Re.edits||Ft.custom||Re.page?"Планировка в PDF":mr();o.length>29?(i.fillStyle="#646767",i.font='500 23px "Onest Variable", sans-serif',i.textAlign="right",o.match(/.{1,34}/g).forEach((c,u)=>i.fillText(c,1680,2104+26*u))):s(o,1680,2141,27,500,"#646767","right");const a=document.createElement("a");a.download=Ft.file+"-"+ps(je)+(Jn?"-vecher":"")+".jpg",a.href=e.toDataURL("image/jpeg",.946),a.click()}function BM(){const n=Vt("#plan");Gi(n.alt,'<div class="plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб плана"><img src="'+n.src+'" alt="'+n.alt+'"></button></div>',"enlarged")}function HM(){const n=Vt(".plan-scroll");n.classList.toggle("zoomed")&&(n.scrollLeft=(n.scrollWidth-n.clientWidth)/2,n.scrollTop=(n.scrollHeight-n.clientHeight)*(n.classList.contains("source-image")?.68:.5))}const VM={create:Ad,blank:Oc,resume:()=>{const n=ms(Vi);if(!n?.project.custom)return Oc();di(!!n.evening,!1),gr(n.project,n.settings,!0,n.plot||Qr(),n.plans,n.view||"b")},outside:()=>{Ft.custom?Vr("b"):sr(!1)},edit:()=>Vr("1"),construct:()=>Vr("b"),editplan:()=>Vr(Ft.floorCount===2&&sn("second").getAttribute("aria-pressed")==="true"?"2":"1"),house:()=>{sr(!1),Fn(!1)},yard:()=>sr(!0),day:()=>di(!1),dusk:()=>di(!0),angles:()=>xo(Vt("#angles-menu").hidden),angle:n=>{ye?.angle(n.dataset.angle),xo(!1),sn("angles").focus({preventScroll:!0})},projects:Ea,choose:LM,bigplan:BM,sizeplan:HM,third:()=>Jr(3),sources:()=>Hx(Ae,Ft,Gi,Yi),three:()=>Fn(!1),plans:()=>{if(Ft.custom)return Vr("1");Oa(),Fn(!0)},first:()=>Jr(1),second:()=>Jr(2),spin:()=>ye?.rotate(),more:()=>ye?.zoom(1.2),less:()=>ye?.zoom(1/1.2),home:()=>ye?.reset(),expand:()=>wh(!document.body.classList.contains("expanded")),share:OM,copy:FM,save:zM,jpeg:kM,print:()=>window.print(),close:()=>Ae.close(),import:()=>{const n=ms(Vt("#url").value.trim());if(!n){Vt("#url").setCustomValidity("Проверьте код проекта"),Vt("#url").reportValidity();return}di(!!n.evening,!1),gr(n.project,n.settings,!0,n.plot,n.plans,n.view),Fn(!1)},reset:()=>{if(Re.page&&Re.page!=="b")return Vt("#workshop [data-tool=reset]").click();ui={settings:{...je},plot:Ee,evening:Jn},Ee=Qr(),Ue=-1,pi=[],di(!1,!1),Object.assign(je,Ft.start),Vt("#toast").hidden=!0,vo?.reset(),bi(),Fn(!1),ye?.reset(),Mh("Исходные настройки восстановлены",ps(ui.settings)!==ps(Ft.start)||!kc(ui.plot)||ui.evening)},undo:()=>{Object.assign(je,ui.settings),Ee=ui.plot,Ue=-1,di(ui.evening,!1),vo?.reset(),bi(),Vt("#toast").hidden=!0}};document.addEventListener("click",n=>{n.target.closest(".angles")||xo(!1);const t=n.target.closest("[data-action]");t&&VM[t.dataset.action]?.(t)});Ae.addEventListener("click",n=>{if(n.target!==Ae)return;const t=Ae.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&Ae.close()});document.addEventListener("keydown",n=>{n.key==="Escape"&&!Vt("#angles-menu").hidden?(xo(!1),sn("angles").focus()):n.key==="Escape"&&!Ae.open&&wh(!1)});Ae.addEventListener("close",()=>{location.hash==="#catalog"&&(yr()?history.back():history.replaceState(null,"","#"+mr()))});let Fc,ga=!1;function Cd(){Ae.open&&Ae.close(),ye?.stop(),Oa(!1),wh(!1),xo(!1),document.body.classList.add("landing"),Fc??=EM(Vt("#landing"),Yi),Fc.show()}window.addEventListener("hashchange",()=>{if(yd())return Cd();const n=yr();if(n&&location.hash==="#catalog")return Ea();if(n&&(Fc.hide(),document.body.classList.remove("landing"),Fn(!1)),location.hash==="#catalog")return zc(),Ea();const t=ms(location.hash.slice(1));!!t?.evening!==Jn&&di(!!t?.evening,!1),t?gr(t.project,t.settings,!1,t.plot,t.plans,t.view):gr(mo,mo.start),t?.view||sr(!!t?.plot),n&&location.hash==="#create"&&ms(Vi)?.project.custom&&Ad(),zc()});async function GM(){const n=await nd();if(yr()){ga=!1;return}vo=Qx(Vt("#panel"),n.swatch,je,Ft,(t,e)=>{Vt("#toast").hidden=!0,je[t]=e,Vt("#floor").hidden||Fn(!1),bi()}),ye=Jx(Vt("#view"),n,NM,Ft,Ed),ye.light(Jn),_s(),ye.update(je),Vt("#loading").hidden=!0}function zc(){Ft.custom&&!Vi&&Sd(),!ga&&(ga=!0,GM().catch(n=>{ga=!1,console.error(n),Vt("#loading").innerHTML="Не удалось открыть 3D-модель. Проверьте поддержку WebGL 2 и обновите страницу."}))}yd()?Cd():(location.hash==="#catalog"&&Ea(),zc());
