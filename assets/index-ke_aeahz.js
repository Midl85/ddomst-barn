(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function rs(n,t,e,i,s,r,a=0,o=0,l={}){return{w:n,d:t,roof:e,h:i,rise:s,walls:r,x:a,z:o,...l}}function ae(n,t,e,i,s="shed",r=0,a={}){return{face:n,x:t,w:e,d:i,roof:s,step:r,...a}}function Yt(n,t,e=[],i={}){const s=[n,...i.wings||[]],{w:r,d:a}=n;for(const A of e){const I=A.face%2===0,E=A.face<2?1:-1,w=A.at??(I?a:r)/2;A.cx=I?A.x*E:(w+A.d/2)*E,A.cz=I?(w+A.d/2)*E:-A.x*E,A.width=I?A.w:A.d,A.depth=I?A.d:A.w,A.roof==="span"&&(n.extend??=[0,0,0,0],n.extend[A.face]=Math.max(n.extend[A.face],A.d))}const o=s.map(A=>[A.x,A.z,A.w,A.d,A.h]);for(const A of e)o.push([A.cx,A.cz,A.width,A.depth,A.balcony||A.enclosed?5.5:2.9]);const l=A=>[Math.min(...o.map(I=>I[A]-I[A+2]/2)),Math.max(...o.map(I=>I[A]+I[A+2]/2))],[c,u]=l(0),[h,m]=l(1),p=(c+u)/2,g=(h+m)/2;for(const A of o)A[0]-=p,A[1]-=g;const _=u-c,f=m-h,d=Math.max(...s.map(A=>A.h+A.rise)),x=Math.max(1,(_+6.6)/16,(f+6.6)/14),y=Math.hypot(_,f),M=n.walls.findIndex(A=>A.split("/")[0].includes("d")),R={entry:M<0?0:M*Math.PI/2,angle:i.angle??.49,pitch:.16,target:d*.445,minHeight:d*1.52,extent:d*1.085+y*.12,width:y*1.18+1.4};return{blocks:s,finish:t,decks:e,...i,footprints:o,cx:p,cz:g,width:_,depth:f,scale:x,camera:R}}const ie=(n,t,e,i,s,...r)=>rs(n,t,"gable",e,i,s,...r),Un=(n,t,e,i,s,...r)=>rs(n,t,"cross",e,i,s,...r),Rn=(n,t,e,i,s,...r)=>rs(n,t,"hip",e,i,s,...r),$t=(n,t,e,i,s,r)=>ae(0,n,t,e,i,s,r),Jn=(n,t,e,i,s,r)=>ae(2,n,t,e,i,s,r),Qn=(n,t,e,i,s)=>ie(n,t,e,i,s,0,0,{tight:!0}),mr={bars:!0},gr={balcony:!0},$c={screen:!0},_r={wide:!0};function ra(n,t,e,i,s){return Yt(ie(n,t-2,3.04,n*.224,[i,t>6?"s46":"",n<6?"m26m74":"w24w76",""]),e,[$t(0,n,2,"span",s,{bars:!0,truss:!0})],{angle:-.67})}function aa(n,t,e,i,s,r,a,o={}){const l=t-i;return Yt(Un(n,l,3.38,1.88,["d"+Math.round(100*(e+.72)/n)+"w83",a,o.back||"s53","w23w72"]),s,[$t(e/2,n-e,i,"shed",-(n-e)/2+.78),...o.decks||[]],{angle:.41,wings:[ie(e,i+.22,3.43,1.69,[r,"","",""],(e-n)/2,l/2+i/2-.11,{tail:l*.44,vent:r!=="y50"})]})}function po(n,t,e,i,s=!1){const r=s?.73:-.65,a=n/2+r-2,o=n/2-r-2;return Yt(Un(n,t,5.15,2.38,[s?"w14d86w96":"r09d19r86","q59/t34t65","s33j56s75","w53/t52"]),i,[$t(-n/2+a/2,a,1.85,"shed",s?!1:0),$t(n/2-o/2,o,1.85,"shed",s?0:!1),ae(s?3:1,-.38,t+.94,e,"hip",!1)],{wings:[ie(4,1.92,5.36,1.91,["w28w72/t28t72","","",""],r,t/2+.92,{tail:t*.44})],angle:s?.31:-.29})}function oa(n,t,e,i,s,r,a="gable"){const o=n-3;return Yt(rs(t,o,a,3.49,a==="hip"?1.91:1.55,[s,r,"w24w73",i]),e,[$t(0,t,3,a==="hip"?"hip":"span",0,{wide:!0,truss:a!=="hip"}),ae(3,o*(Number(i.match(/d(\d+)/)[1])/100-.5),3,1.53,"gable",0)],{angle:-.93})}const di={sapfir:Yt(ie(8,6.65,5.1,2.71,["d23/w19","r80","w24j55r78/t24r78","r58"]),"slate",[$t(-2.78,2.44,1.54,"shed",.51),ae(1,0,6.5,3,"shed",-2.37)],{angle:.4,wings:[ie(4.35,1.48,5.37,1.94,["f27f73/t27t73","","",""],.615,4,{tail:3.26})]}),individual:Yt(Un(12,6,3.42,1.57,["q16d58q84","q29q71","p48","q29q71"]),"coffee",[$t(0,4.5,2,"truss",1.14)],{angle:.48}),timba:Yt(ie(9,7,5.42,2.23,["d12b81/b81","j48","w33r68/w33w68","r18r53/s51"]),"ash",[$t(3.22,2.49,2,"span",.45,gr),$t(-3.52,1.9,2,"span",0,{screen:!0}),ae(1,-1.7,3.55,3,"shed",-1),ae(3,0,6.9,2.5,"shed",!1)],{wings:[ie(4.51,2.07,6.05,1.45,["f27f73/t27t73","","",""],-.24,4.47,{tail:3.1})],angle:.42,storeys:!0}),dachnik64:ra(4,6,"red","m26d72",.9),family6:Yt(Un(15.2,9.5,3.53,2.2,["w14w32w49b70q88","w18w37","w15d34w50r66w85",""]),"coffee",[$t(4.4,6.2,3,"gable",-.32),Jn(-2.7,4.3,1.5,"gable",.18)],{angle:.68}),bordomini:Yt(Rn(7.5,7.5,6.25,2.05,["w24d45w78/s24w78","w77/w77","j64","q25/q25"]),"red",[$t(-1.48,4.55,1.7,"shed",1.04)],{angle:.55}),barn798:Yt(Qn(7,9.8,5.03,2.61,["f27f73/t27t73","s22s40d66","f27f73/t27t73","j51"]),"barn",[ae(1,1.57,2.65,1.48,"shed",-.53)],{stripe:1.21,angle:.6}),bordo:Yt(Rn(8.5,8,6.25,2,["w18d53w69/w18w68","s12s25s80/v12v25s80","w24d68/w24j54","w68/w26w68"]),"azure",[$t(1.19,4.52,1.61,"shed",-.94),Jn(1.88,4.54,1.7,"shed",-.38)],{angle:.68}),barn68:Yt(Qn(6,8,4.23,2.98,["f28v71/t28a71","s21d48s80","f72/a30t72","s50"]),"whitebarn",[ae(1,-.17,2.4,1.53,"shed",0)],{stripe:.84,angle:.76}),forester:Yt(Un(9.5,5.5,3.47,1.81,["d73w89","r41","f22r52f80","w66"]),"blue",[$t(-3.75,2,3,"shed",0),$t(3.25,3,3,"shed",-.81)],{angle:.45,wings:[ie(4.5,3.1,3.49,1.44,["r18q50r82","","",""],-.5,4.2,{tail:2.25,vent:!0})]}),barn611:Yt(Qn(6,9,3.46,1.18,["v28b50v72","s51","w23w77","r20d41r80"]),"barn",[$t(0,6,2,"span",0,$c),ae(3,-.81,2.28,1.5,"shed",0)],{angle:-.82}),lubimy4:Yt(Rn(9.5,6.53,6.23,2.16,["r08q24r40d55w81/r08q24r40b55w81","w69/w69","j41w76","w22r76/w22r76"]),"sand",[$t(2.26,4.97,1.47,"balcony",-1.6,gr)],{angle:.53}),cozymini:Yt(ie(7,8,4.98,2.64,["w26w74/w32w68","","j17s43/w69","r14d36"]),"blue",[ae(3,-1.1,2.4,1.6,"shed",.44)],{angle:-.61,vent:!0}),stupino:Yt(ie(9,7,5.42,2.45,["r09r22r78r91/r09r22r78r91","s58","r29d50r71/m24m77","w23b58w81"]),"granite",[ae(3,.05,6.75,3.5,"hip",1.99),Jn(0,3.7,1.25,"gable",0)],{angle:.41,wings:[ie(3.45,1.26,6.14,1.46,["w27w73/w27w73","","",""],0,4.11,{tail:3.4,vent:!0})]}),forester2:Yt(Un(11,7.9,3.52,1.85,["w19w83","w23s55w81","r23d43r77","w24w54r82"]),"latte",[$t(-3.77,3.41,3.1,"shed",!1),$t(3.77,3.41,3.1,"shed",!1),$t(0,4,1.09,"open",0,{at:5.96,wide:!0}),Jn(-.7,2.3,1.02,"gable",0)],{wings:[ie(4.09,2.12,3.61,1.48,["a15a38a62a85","","",""],0,4.93,{tail:3.5})],angle:.39}),elba:Yt(ie(8,9,4.48,3.26,["f29f71/t29t71","w28","q27r63r80/t30t70","w17d51w81"]),"cream",[ae(3,1.5,5.9,1.63,"shed",.2)],{angle:-.61}),garage:Yt(Rn(12.55,8,6.34,2.11,["r14d83/r14w74","w25w77/w25w77","w22r42j65","w31w68/r62"]),"latte",[ae(3,0,8,3.92,"hip",!1,mr),$t(4.22,4.06,2,"hip",0)],{angle:.4,wings:[Rn(4.21,2.09,6.47,1.56,["w27w73/w27w73","","",""],.07,5),Rn(4.5,8,3.48,1.13,["g50","s23s56s82","",""],8.52,0)]}),barnfamily:Yt(Qn(8,12,3.72,1.6,["a17a39a61a83","r50","r43r58","w12d39r53v76v88"]),"blackbarn",[$t(0,8,3,"span",.22,{screen:!0,wide:!0}),ae(3,-1.38,2.78,1.51,"shed",0,$c)],{angle:-.83}),comfort:aa(8,7.5,4,1.56,"sage","r16q50r84","s24w76"),family5:Yt(Rn(12,9,3.49,2.08,["w15w36f72","s62","w13r31r47d62w85","b50w77"]),"cream",[ae(3,0,9,3,"hip",1.13,{screen:!0,wide:!0}),Jn(1.5,2.41,1.3,"shed",0)],{angle:-.84}),comfort3:aa(8.5,10,3.94,1.47,"tan","y50","s50",{decks:[ae(3,.75,5.48,2.9,"truss",1.48)]}),cozy2:Yt(ie(8,7.36,5.36,2.73,["d55w84/b56w82","s55","t26t73/t26t73","w20j56"]),"sand",[$t(1.8,4.36,1.64,"span",-1.26,gr)],{wings:[ie(3.7,1.74,5.28,1.59,["w50/w50","","",""],-2.15,4.48,{tail:3.42})],angle:.45}),dachnik66:Yt(ie(6,4.04,3.09,1.33,["d61m82","m25s72","","m57"]),"dust",[$t(1.49,3,1.96,"span",-.68,mr)],{wings:[ie(3,2,3.11,1.16,["m50","","",""],-1.5,2.99,{tail:1.91})],angle:-.6}),ruza:po(10.88,7.15,3.12,"orange",!0),family3:oa(15,8,"tan","w13d27w57v74v88","a19a41a59a81","w20s58s76"),lubimy:Yt(Un(8.4,4.55,4.86,2.58,["d55w83","w29m73/w34w67","j48","w19w72/w22"]),"yellow",[$t(1.87,4.65,1.5,"shed",-1.54)],{angle:.52,wings:[ie(3.75,1.58,5.43,1.91,["w51/w51","","",""],-2.32,2.99,{tail:2.28,vent:!0})]}),comfort4:aa(11,10,5.4,2.84,"sand","y50","w29w73",{back:"s46d57r67",decks:[Jn(.78,1.62,.93,"open",0)]}),house68:Yt(ie(6,6.5,4.83,2.79,["d58m82","j42","w30w70/w30w70","s65"]),"ice",[$t(1.5,3,1.5,"span",-.91,{enclosed:"w50"})],{angle:.53,wings:[ie(3,1.6,4.8,1.38,["w50/w50","","",""],-1.5,3.96,{tail:2.92})]}),svetly:Yt(ie(7.5,8.48,3.65,1.86,["w32d54w84","s55w82","p50","w77"]),"half",[$t(-1.01,5.48,2.52,"truss",1.28)],{angle:.67,half:!0,vent:!0}),ruzamini:po(10,6,2.9,"ivory"),lubimy3:Yt(Un(9.5,6,5.18,2.52,["d54w82/b55w82","w83/j51w82","w25w69/w25w69","w27w69/w24w69"]),"dust",[$t(2.13,5.24,2,"balcony",-1.62,gr),ae(1,-1,5.26,2.87,"truss",!1)],{angle:.43,wings:[ie(4.26,2.06,5.46,1.72,["r14q50r86/q50","","",""],-2.62,3.96,{tail:2.75,vent:!0})]}),familymini:oa(12.5,7.5,"orange","w19d44r59","f21b50f79","s58w82"),family7:Yt(Rn(13.8,9.06,3.56,2.77,["g14f41d64v88","r57","w19w53d84","s17s33s65"]),"red",[$t(2.01,4.11,1.94,"gable",0,mr),Jn(4.8,3.86,2.1,"shed",0)],{angle:-.45}),dachnik68:ra(6,8,"yellow","m16d38m79",-.76),barn609:Yt(Qn(6.09,8.13,3.4,.99,["b16a39a61a83","s51v78","","r22s52"]),"blackbarn",[$t(0,6.09,1.9,"span",-1.91,{screen:!0})],{angle:.5}),favorit:Yt(Rn(9,8.32,6.23,2.07,["d21w83/f22w83","w72/w72","w42","r21s57/w21s57"]),"ivory",[$t(-2.98,3.12,1.38,"shed",0)],{angle:-.45,wings:[ie(3.32,1.51,6.35,1.44,["j49","","",""],.03,4.84,{tail:3.4,vent:!0,accent:!0})]}),comfort2:aa(9,7.5,4.45,1.78,"coffee","y50","w29w73"),sirius:Yt(rs(10,3,"flat",3.24,.16,["w14d38w58w85","","s43",""]),"modular",[$t(1.54,6.9,1.66,"open",-2.46,_r)],{angle:-.24}),viking:Yt(Un(9.5,6.8,5.46,2.43,["w17d42/w17r43","r20s48","j58d72/w21w85","w24w69/w24w69"]),"ivory",[$t(-2.2,5.09,1.35,"shed",1.36),Jn(2,1.76,1.03,"shed",0)],{angle:.58,wings:[ie(4.4,1.32,5.58,1.87,["r15q50r85/q50","","",""],2.55,4,{tail:3.3})]}),barn795:Yt(Qn(7,8,4.87,2.8,["d62/b68","r28s51m79","f28f72/t28t72","j49"]),"barn",[$t(1.72,3.5,1.5,"span",-.74,{...gr,wide:!0})],{angle:.64,wings:[ie(3.5,1.52,4.96,1.49,["f50/t50","","",""],-1.75,4.73,{tight:!0})]}),ruza2:po(11.25,7.3,3.35,"ash"),lubimy2:Yt(Un(9,4.94,4.83,2.73,["d53w82","r78/w24w74","j48","w21/w21"]),"orange",[$t(2.04,4.91,1.56,"shed",-1.48)],{angle:.49,wings:[ie(4.09,1.61,5.19,1.94,["r14q50r86/q50","","",""],-2.45,3.21,{tail:2.4,vent:!0})]}),family4:Yt(Un(15,8.1,3.57,1.71,["w13d28w54w83","w19w50w81","s46s59s70","w23"]),"coffee",[$t(-3.12,3.1,1.63,"shed",-.67)],{angle:.75}),greymini:Yt(Qn(8.6,12,3.66,1.99,["p50","w25w63w88","","w13r33d60r83"]),"graphite",[$t(0,8.6,3,"shed",0,_r),ae(3,1.2,3,1.54,"shed",0)],{angle:-.92,vent:!0}),dachnik65:ra(5,6,"blue","m24d74",1.2),barn59:Yt(Qn(5,9,3.48,1.23,["p27p73","d47s82","m73","r48"]),"barn",[ae(1,-.29,1.59,.66,"open",0)],{angle:.73}),family1:oa(13.5,7.5,"red","w17d53w78","f21b50f79","s44r55"),grey:Yt(Rn(14.5,9.4,3.61,2.15,["r14d34f61f83","r22r57r78","r15r35r49w69w84","r24r44r54"]),"contrast",[$t(-2.33,3.43,1.78,"truss",0,_r)],{angle:-.54,stripe:2.81}),cozy:Yt(ie(8,9.5,4.87,2.7,["w26w74/w26w74","r41p55r69","j21s48w71/w71","w35d59"]),"graphite",[ae(3,.52,5.44,1.66,"shed",.39),ae(1,.41,4.73,1.24,"shed",!1)],{angle:-.69,vent:!0}),dachnikm:Yt(ie(6,6,3.63,3.94,["w31w69/t31t69","d61","s65/m51","s48"]),"cedar",[ae(1,.66,1.94,1.33,"shed",-.28)],{angle:.64}),family2:oa(15,8,"graphite","w14d36r46w81","w32d61","w37s64","hip"),house66:Yt(ie(6,4.5,4.7,2.58,["d58m81","m63","/w32w68","m23s68"]),"graphite",[$t(1.5,3,1.5,"span",-.94,{bars:!0,enclosed:"w50"})],{angle:.54,wings:[ie(3,1.55,4.61,1.34,["m50/w50","","",""],-1.5,2.94,{tail:2.1})]}),sirius73:Yt(rs(7.3,3.2,"flat",3.33,.17,["b13r36w67","","s48",""]),"modern",[$t(0,7.3,2.6,"span",0,_r)],{angle:-.36}),barn69:Yt(Qn(6,6,3.55,1.03,["b75","r51","r31r71","s52"]),"barn",[$t(1.5,3,3,"span",0,_r)],{angle:.58,wings:[ie(3,3.05,3.5,1.07,["w50","","",""],-1.5,4.46,{tight:!0})]}),dachnik67:ra(6,7,"teal","m15d38m78",-.75),bordo2:Yt(Rn(10,9.5,6.36,2.17,["w19d50w81/w26w72","w18w77/w18r48w77","w17j46w77","s54/s54"]),"brick",[$t(.1,3.54,1.73,"hip",0,mr),Jn(2.38,4.96,2.16,"hip",-.44,mr)],{angle:.45})},Id=["Лес","Горы","Озеро","Студия"],Wn=[{name:"Ель",r:.94,height:4.15,spot:[-7,-3.5]},{name:"Яблоня",r:1.26,height:3.72,spot:[6.5,4.5]},{name:"Клумба",r:.82,height:.77,spot:[-4.5,5.5]},{name:"Скамья",r:1.04,height:1.11,spot:[-2.5,6.5]},{name:"Фонарь",r:.34,height:2.55,spot:[-1,6]},{name:"Качели",r:1.42,height:2.36,spot:[-7,4.5]}],ja=n=>n==="timbaxl"?1.4:di[n]?.scale||1,Su=20,kr=()=>({bg:0,winter:!1,items:[]}),rc=n=>!n||!n.winter&&!n.bg&&!n.items.length;function no(n,t,e,i=-1){const{x:s,z:r,type:a}=e,o=ja(n),l=Wn[a].r/o;if(Math.abs(s)>8||Math.abs(r)>7||Math.abs(s)+l>8.9||Math.abs(r)+l>7.9)return!1;if(di[n]){const c=Wn[a].r+.84,u=s*o,h=r*o;if(di[n].footprints.some(([m,p,g,_])=>Math.abs(u-m)<g/2+c&&Math.abs(h-p)<_/2+c))return!1;for(const m of di[n].decks){if(m.step===!1)continue;const{cx:p,cz:g}=di[n],_=m.face<2?1:-1,f=m.face%2===0,d=u+p-m.cx,x=h+g-m.cz,y=(f?d:-x)*_,M=(f?x:d)*_;if(Math.abs(y-m.step)<c+(m.wide?m.w*.36:.63)&&Math.abs(M-m.d/2-.8)<c+.62)return!1}}else if(n==="timbaxl"){const c=s*o,u=r*o,h=Wn[a].r;if(Math.abs(c)<5.25+h&&Math.abs(u)<5.85+h||c<0&&c>-8.72-h&&u>-5.77-h&&u<3.68+h||c>0&&c<8.72+h&&u>-.22-h&&u<5.92+h||u>5&&u<7.36+h&&(Math.abs(c+3.475)<1.02+h||Math.abs(c-3.2)<1.28+h))return!1}else if(Math.abs(s)<5.22+l&&Math.abs(r)<3.86+l||r>3&&r<5.24+l&&Math.abs(s)<1.55+l||n==="svoi"&&r>3&&Math.abs(s-.42)<.7+l)return!1;return!t.some((c,u)=>u!==i&&Math.hypot(s-c.x,r-c.z)<(Wn[c.type].r+.09)/o+l)}function ac(n,t,e,i=Wn[e].spot){if(t.length>=Su)return null;let s=null,r=1/0;for(let a=7;a>=-7;a-=.5)for(let o=-8;o<=8;o+=.5){const l=(o-i[0])**2+(a-i[1])**2;if(l>=r)continue;const c={type:e,x:o,z:a,turn:0};no(n,t,c)&&(s=c,r=l)}return s}function Ud(n,t){const e=[[[0,-7,-4],[0,-7,-1],[1,6,5],[3,-3,6.5,4],[4,-1.5,6],[2,-5.5,5.5],[4,2,6],[5,7,1.5,6]],[[0,7,-4],[1,-7,-3],[3,4,6,5],[2,6,6],[4,2.5,6],[4,-2,6],[0,-7,4],[2,-6,6],[5,-3.5,6,4]],[[1,-7,2],[0,6,4.5],[0,7,1],[2,3,6],[3,-6,6,3],[4,-4.5,6],[5,-7,-3,2],[4,1.8,5.5]]],i=[];for(const[s,r,a,o=0]of e[t%e.length]){const l=ac(n,i,s,[r,a]);l&&i.push({...l,turn:o})}return i}function sl(n){if(rc(n))return"";const t=e=>e.toString(36);return"~p"+n.bg+Number(n.winter)+n.items.map(e=>""+e.type+t(2*e.x+16)+t(2*e.z+14)+e.turn).join("")}function Nd(n,t){if(!/^[0-3][01]([0-5][0-9a-w][0-9a-s][0-7]){0,20}$/.test(t))return null;const e=[];for(let i=2;i<t.length;i+=4){const s={type:+t[i],x:(parseInt(t[i+1],36)-16)/2,z:(parseInt(t[i+2],36)-14)/2,turn:+t[i+3]};if(!no(n,e,s))return null;e.push(s)}return{bg:+t[0],winter:t[1]==="1",items:e}}const Od=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const Fd=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];const Bd=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];const zd=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];const Hd=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const kd=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const Gd=[["path",{d:"M20 6 9 17l-5-5"}]];const Vd=[["path",{d:"m6 9 6 6 6-6"}]];const Wd=[["path",{d:"m15 18-6-6 6-6"}]];const Xd=[["path",{d:"m9 18 6-6-6-6"}]];const qd=[["path",{d:"m18 15-6-6-6 6"}]];const jd=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const Yd=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 3v18"}]];const Kd=[["path",{d:"M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"m7 15 3 3"}],["path",{d:"m7 21 3-3H5a2 2 0 0 1-2-2v-2"}],["rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"}],["rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}]];const $d=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];const Zd=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const Jd=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];const Qd=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 18v-6"}],["path",{d:"m9 15 3 3 3-3"}]];const tf=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const ef=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"}],["path",{d:"m14 19 3 3v-5.5"}],["path",{d:"m17 22 3-3"}],["circle",{cx:"9",cy:"9",r:"2"}]];const nf=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const sf=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const rf=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]];const af=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];const of=[["path",{d:"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"}],["path",{d:"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"}]];const lf=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];const cf=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const hf=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];const uf=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const df=[["path",{d:"M5 12h14"}]];const ff=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const pf=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const mf=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];const gf=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const _f=[["path",{d:"M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"}],["path",{d:"m8 6 2-2"}],["path",{d:"m18 16 2-2"}],["path",{d:"m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const vf=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const xf=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]];const Mf=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];const yf=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]];const bf=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Sf=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const Ef=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 12h18"}]];const wf=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]];const Tf=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const Af=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];const Rf=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];const Cf=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const Pf=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const Lf=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];const Df=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const If=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];const Uf=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];const Nf=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const Of=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Ff={ArrowRight:Od,ArrowUp:Bd,Menu:hf,Combine:Kd,Columns2:Yd,Rows2:Ef,Redo2:Mf,PencilRuler:_f,Search:Af,Trees:Uf,Leaf:of,Snowflake:Pf,Sparkles:Lf,ChevronLeft:Wd,ChevronRight:Xd,RotateCw:Sf,Trash2:If,LayoutGrid:af,Moon:ff,Camera:kd,RotateCcw:bf,Share2:Rf,Download:Zd,Box:Hd,Scan:Tf,Maximize:cf,Minimize:uf,Focus:tf,Plus:vf,Minus:df,Check:Gd,ChevronDown:Vd,ChevronUp:qd,BedDouble:zd,Layers:sf,X:Of,Link2:lf,Copy:$d,ExternalLink:Jd,Mouse:pf,MoveHorizontal:mf,Printer:xf,Ruler:wf,Rotate3D:yf,Pause:gf,Sun:Df,ArrowUpRight:Fd,CircleHelp:jd,LayoutDashboard:rf,FileDown:Qd,Info:nf,SlidersHorizontal:Cf,ImageDown:ef,Undo2:Nf},Zc={facade:"M2 10.1 12 2l10 8.1 M4.3 8.5v12.7h15.4V8.5 M9.5 21.2v-8h5v8 M7.6 8.6h8.8",roof:"M1.8 13.4 8.3 4.7H16l6 8.7h-7.5L8.3 4.7 M4.2 12.2v7h15.6v-5.8 M12.8 11.6v7.6 M7.4 15h2.1 M12.5 4.8 18.5 13",windows:"M3.3 3.2h17.4v16.9H3.3z M12 3.2v16.6 M1.8 20.6h20.4 M9.2 10.5v2.6 M14.8 10.5v2.6",soffits:"M2 6.7h15.1l5 4.9H6.7L2 6.7Z M6.7 11.6V16H22v-4.4 M2 6.7V11l4.7 5 M6 6.7l4.8 4.9 M10.1 6.7l4.8 4.9 M14.2 6.7l4.7 4.9 M2 19.2h20",base:"M2 9h20v11H2z M2 14.5h20 M8.7 9v5.5 M15.3 9v5.5 M5 14.5V20 M12 14.5V20 M19 14.5V20 M5.3 9V4.2h13.4V9",porch:"M3 19.8H21V4.9h-5.8v4.9H9.4v5H3z M15.2 9.8H21 M9.4 14.8H21",plan:"M3 3h18v18H3z M3 12h6.5 M13 12h8 M13 12v4 M13 19v2 M9 3v5 M9 11v1",area:"M14 3h7v7 M21 3l-7.4 7.4 M3 14v7h7 M3 21l7.4-7.4 M3 8V3h5 M16 21h5v-5"};function jt(n,t=20){const e=Zc[n]?'<path d="'+Zc[n]+'"/>':Ff[n].map(([i,s])=>"<"+i+" "+Object.entries(s).map(([r,a])=>r+'="'+a+'"').join(" ")+"/>").join("");return'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+e+"</svg>"}function Bf(n,t,e){const i=(a,o,l,c)=>'<button data-yard="'+a+'" data-value="'+o+'" aria-pressed="'+c+'"><img src="'+t("yard/"+a+"-"+o+".webp")+'" alt=""><span>'+l+"</span></button>",s=(a,o,l,c=!1)=>'<button data-yard="'+a+'" aria-label="'+l+'" title="'+l+'"'+(c?" disabled":"")+">"+jt(o,18)+"</button>";function r(a,o,l,c){const u=a.items[l],h=a.items.length,m=(_,f,d,x)=>'<button data-yard="'+_+'" aria-pressed="'+x+'">'+jt(f,17)+d+"</button>",p=n.querySelector(".yard-scroll")?.scrollTop||0,g=n.contains(document.activeElement)?document.activeElement.dataset:null;if(n.innerHTML='<div class="yard-scroll"><h2>Окружение</h2><div class="places">'+Id.map((_,f)=>i("place",f,_,a.bg===f)).join("")+'</div><div class="weather"><div class="zones">'+m("summer","Leaf","Лето",!a.winter)+m("winter","Snowflake","Зима",a.winter)+'</div><div class="zones">'+m("day","Sun","День",!o)+m("night","Moon","Ночь",o)+'</div></div><div class="yard-heading"><h2>На участке</h2><span>'+h+" / "+Su+'</span></div><div class="prop-list">'+Wn.map(({name:_},f)=>i("item",f,_,u?.type===f)).join("")+'</div><p class="yard-help">Нажмите на предмет, чтобы добавить. Перетащите его или нажмите на свободное место на участке.</p><div class="yard-bottom"><button class="shuffle" data-yard="arrange">'+jt("Sparkles",18)+"Готовая расстановка</button>"+s("back","Undo2","Отменить действие",!c)+s("clear","Trash2","Убрать все предметы",!h)+"</div></div>"+(u?'<div class="item-tools"><div class="step-item">'+s("previous","ChevronLeft","Предыдущий предмет")+'<strong aria-live="polite">'+Wn[u.type].name+"</strong>"+s("next","ChevronRight","Следующий предмет")+"</div>"+s("rotate","RotateCw","Повернуть на 45°")+s("copy","Copy","Дублировать")+s("remove","Trash2","Удалить")+"</div>":""),n.querySelector(".yard-scroll").scrollTop=p<30?0:p,g?.yard){const _='[data-yard="'+g.yard+'"]'+(g.value?'[data-value="'+g.value+'"]':"");n.querySelector(_)?.focus({preventScroll:!0})}}return n.addEventListener("click",a=>{const o=a.target.closest("[data-yard]");o&&e(o.dataset.yard,Number(o.dataset.value))}),{render:r}}const oc="180",js={ROTATE:0,DOLLY:1,PAN:2},Ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zf=0,Jc=1,Hf=2,Eu=1,io=2,oi=3,Fi=0,ln=1,pn=2,Ii=0,Ys=1,Ya=2,Qc=3,th=4,kf=5,ts=100,Gf=101,Vf=102,Wf=103,Xf=104,qf=200,jf=201,Yf=202,Kf=203,rl=204,al=205,$f=206,Zf=207,Jf=208,Qf=209,tp=210,ep=211,np=212,ip=213,sp=214,ol=0,ll=1,cl=2,Js=3,hl=4,ul=5,dl=6,fl=7,lc=0,rp=1,ap=2,Ui=0,op=1,lp=2,cp=3,hp=4,up=5,dp=6,fp=7,wu=300,Qs=301,tr=302,pl=303,ml=304,so=306,er=1e3,ns=1001,gl=1002,Bn=1003,pp=1004,la=1005,Xn=1006,mo=1007,is=1008,jn=1009,Tu=1010,Au=1011,Gr=1012,cc=1013,as=1014,fi=1015,na=1016,hc=1017,uc=1018,Vr=1020,Ru=35902,Cu=35899,Pu=1021,Lu=1022,Fn=1023,Wr=1026,Xr=1027,Du=1028,dc=1029,Iu=1030,fc=1031,pc=1033,Ha=33776,ka=33777,Ga=33778,Va=33779,_l=35840,vl=35841,xl=35842,Ml=35843,yl=36196,bl=37492,Sl=37496,El=37808,wl=37809,Tl=37810,Al=37811,Rl=37812,Cl=37813,Pl=37814,Ll=37815,Dl=37816,Il=37817,Ul=37818,Nl=37819,Ol=37820,Fl=37821,Bl=36492,zl=36494,Hl=36495,kl=36283,Gl=36284,Vl=36285,Wl=36286,mp=3200,gp=3201,mc=0,_p=1,Pi="",Qe="srgb",nr="srgb-linear",Ka="linear",ce="srgb",vs=7680,eh=519,vp=512,xp=513,Mp=514,Uu=515,yp=516,bp=517,Sp=518,Ep=519,Xl=35044,nh="300 es",qn=2e3,$a=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ih=1234567;const Fr=Math.PI/180,qr=180/Math.PI;function mi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function gc(n,t){return(n%t+t)%t}function wp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Tp(n,t,e){return n!==t?(e-n)/(t-n):0}function Br(n,t,e){return(1-e)*n+e*t}function Ap(n,t,e,i){return Br(n,t,1-Math.exp(-e*i))}function Rp(n,t=1){return t-Math.abs(gc(n,t*2)-t)}function Cp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Pp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Lp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Dp(n,t){return n+Math.random()*(t-n)}function Ip(n){return n*(.5-Math.random())}function Up(n){n!==void 0&&(ih=n);let t=ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Np(n){return n*Fr}function Op(n){return n*qr}function Fp(n){return(n&n-1)===0&&n!==0}function Bp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hp(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),m=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*h,l*m,o*c);break;case"YZY":n.set(l*m,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*m,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function oe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Za={DEG2RAD:Fr,RAD2DEG:qr,generateUUID:mi,clamp:te,euclideanModulo:gc,mapLinear:wp,inverseLerp:Tp,lerp:Br,damp:Ap,pingpong:Rp,smoothstep:Cp,smootherstep:Pp,randInt:Lp,randFloat:Dp,randFloatSpread:Ip,seededRandom:Up,degToRad:Np,radToDeg:Op,isPowerOfTwo:Fp,ceilPowerOfTwo:Bp,floorPowerOfTwo:zp,setQuaternionFromProperEuler:Hp,normalize:oe,denormalize:Nn};class zt{constructor(t=0,e=0){zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class os{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const m=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=m,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==m||c!==p||u!==g){let f=1-o;const d=l*m+c*p+u*g+h*_,x=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const T=Math.sqrt(y),R=Math.atan2(T,d*x);f=Math.sin(f*R)/T,o=Math.sin(o*R)/T}const M=o*x;if(l=l*f+m*M,c=c*f+p*M,u=u*f+g*M,h=h*f+_*M,f===1-o){const T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],m=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+u*h+l*p-c*m,t[e+1]=l*g+u*m+c*h-o*p,t[e+2]=c*g+u*p+o*m-l*h,t[e+3]=u*g-o*h-l*m-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),m=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=m*u*h+c*p*g,this._y=c*p*h-m*u*g,this._z=c*u*g+m*p*h,this._w=c*u*h-m*p*g;break;case"YXZ":this._x=m*u*h+c*p*g,this._y=c*p*h-m*u*g,this._z=c*u*g-m*p*h,this._w=c*u*h+m*p*g;break;case"ZXY":this._x=m*u*h-c*p*g,this._y=c*p*h+m*u*g,this._z=c*u*g+m*p*h,this._w=c*u*h-m*p*g;break;case"ZYX":this._x=m*u*h-c*p*g,this._y=c*p*h+m*u*g,this._z=c*u*g-m*p*h,this._w=c*u*h+m*p*g;break;case"YZX":this._x=m*u*h+c*p*g,this._y=c*p*h+m*u*g,this._z=c*u*g-m*p*h,this._w=c*u*h-m*p*g;break;case"XZY":this._x=m*u*h-c*p*g,this._y=c*p*h-m*u*g,this._z=c*u*g+m*p*h,this._w=c*u*h+m*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],m=i+o+h;if(m>0){const p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,m=Math.sin(e*u)/c;return this._w=a*h+this._w*m,this._x=i*h+this._x*m,this._y=s*h+this._y*m,this._z=r*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(t=0,e=0,i=0){K.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const go=new K,sh=new os;class Zt{constructor(t,e,i,s,r,a,o,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],m=i[2],p=i[5],g=i[8],_=s[0],f=s[3],d=s[6],x=s[1],y=s[4],M=s[7],T=s[2],R=s[5],A=s[8];return r[0]=a*_+o*x+l*T,r[3]=a*f+o*y+l*R,r[6]=a*d+o*M+l*A,r[1]=c*_+u*x+h*T,r[4]=c*f+u*y+h*R,r[7]=c*d+u*M+h*A,r[2]=m*_+p*x+g*T,r[5]=m*f+p*y+g*R,r[8]=m*d+p*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,m=o*l-u*r,p=c*r-a*l,g=e*h+i*m+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*c-u*i)*_,t[2]=(o*i-s*a)*_,t[3]=m*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_o.makeScale(t,e)),this}rotate(t){return this.premultiply(_o.makeRotation(-t)),this}translate(t,e){return this.premultiply(_o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _o=new Zt;function Nu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kp(){const n=jr("canvas");return n.style.display="block",n}const rh={};function Yr(n){n in rh||(rh[n]=!0,console.warn(n))}function Gp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const ah=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){const n={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[nr]:{primaries:t,whitePoint:i,transfer:Ka,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),n}const se=Vp();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let xs;class Wp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xs===void 0&&(xs=jr("canvas")),xs.width=t.width,xs.height=t.height;const s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=jr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xp=0;class _c{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vo(s[a].image)):r.push(vo(s[a]))}else r=vo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function vo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qp=0;const xo=new K;class qe extends fs{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,i=ns,s=ns,r=Xn,a=is,o=Fn,l=jn,c=qe.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=mi(),this.name="",this.source=new _c(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(xo).x}get height(){return this.source.getSize(xo).y}get depth(){return this.source.getSize(xo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=wu;qe.DEFAULT_ANISOTROPY=1;class ue{constructor(t=0,e=0,i=0,s=1){ue.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],m=l[1],p=l[5],g=l[9],_=l[2],f=l[6],d=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(p+1)/2,T=(d+1)/2,R=(u+m)/4,A=(h+_)/4,I=(g+f)/4;return y>M&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=R/i,r=A/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=R/s,r=I/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=A/r,s=I/r),this.set(i,s,r,e),this}let x=Math.sqrt((f-g)*(f-g)+(h-_)*(h-_)+(m-u)*(m-u));return Math.abs(x)<.001&&(x=1),this.x=(f-g)/x,this.y=(h-_)/x,this.z=(m-u)/x,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jp extends fs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new qe(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new _c(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ls extends jp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Ou extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yp extends qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cr{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vr),ha.subVectors(this.max,vr),Ms.subVectors(t.a,vr),ys.subVectors(t.b,vr),bs.subVectors(t.c,vr),yi.subVectors(ys,Ms),bi.subVectors(bs,ys),qi.subVectors(Ms,bs);let e=[0,-yi.z,yi.y,0,-bi.z,bi.y,0,-qi.z,qi.y,yi.z,0,-yi.x,bi.z,0,-bi.x,qi.z,0,-qi.x,-yi.y,yi.x,0,-bi.y,bi.x,0,-qi.y,qi.x,0];return!Mo(e,Ms,ys,bs,ha)||(e=[1,0,0,0,1,0,0,0,1],!Mo(e,Ms,ys,bs,ha))?!1:(ua.crossVectors(yi,bi),e=[ua.x,ua.y,ua.z],Mo(e,Ms,ys,bs,ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ti=[new K,new K,new K,new K,new K,new K,new K,new K],Cn=new K,ca=new cr,Ms=new K,ys=new K,bs=new K,yi=new K,bi=new K,qi=new K,vr=new K,ha=new K,ua=new K,ji=new K;function Mo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ji.fromArray(n,r);const o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),u=i.dot(ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Kp=new cr,xr=new K,yo=new K;class vc{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Kp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);const e=xr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(xr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(yo)),this.expandByPoint(xr.copy(t.center).sub(yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ei=new K,bo=new K,da=new K,Si=new K,So=new K,fa=new K,Eo=new K;class xc{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){bo.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(bo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(da),o=Si.dot(this.direction),l=-Si.dot(da),c=Si.lengthSq(),u=Math.abs(1-a*a);let h,m,p,g;if(u>0)if(h=a*l-o,m=a*o-l,g=r*u,h>=0)if(m>=-g)if(m<=g){const _=1/u;h*=_,m*=_,p=h*(h+a*m+2*o)+m*(a*h+m+2*l)+c}else m=r,h=Math.max(0,-(a*m+o)),p=-h*h+m*(m+2*l)+c;else m=-r,h=Math.max(0,-(a*m+o)),p=-h*h+m*(m+2*l)+c;else m<=-g?(h=Math.max(0,-(-a*r+o)),m=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+m*(m+2*l)+c):m<=g?(h=0,m=Math.min(Math.max(-r,-l),r),p=m*(m+2*l)+c):(h=Math.max(0,-(a*r+o)),m=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+m*(m+2*l)+c);else m=a>0?-r:r,h=Math.max(0,-(a*m+o)),p=-h*h+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(bo).addScaledVector(da,m),p}intersectSphere(t,e){ei.subVectors(t.center,this.origin);const i=ei.dot(this.direction),s=ei.dot(ei)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(i=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(i=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),u>=0?(r=(t.min.y-m.y)*u,a=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,a=(t.min.y-m.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-m.z)*h,l=(t.max.z-m.z)*h):(o=(t.max.z-m.z)*h,l=(t.min.z-m.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,i,s,r){So.subVectors(e,t),fa.subVectors(i,t),Eo.crossVectors(So,fa);let a=this.direction.dot(Eo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Si.subVectors(this.origin,t);const l=o*this.direction.dot(fa.crossVectors(Si,fa));if(l<0)return null;const c=o*this.direction.dot(So.cross(Si));if(c<0||l+c>a)return null;const u=-o*Si.dot(Eo);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,i,s,r,a,o,l,c,u,h,m,p,g,_,f){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,m,p,g,_,f)}set(t,e,i,s,r,a,o,l,c,u,h,m,p,g,_,f){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=m,d[3]=p,d[7]=g,d[11]=_,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const m=a*u,p=a*h,g=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=m-_*c,e[9]=-o*l,e[2]=_-m*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const m=l*u,p=l*h,g=c*u,_=c*h;e[0]=m+_*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-g,e[6]=_+m*o,e[10]=a*l}else if(t.order==="ZXY"){const m=l*u,p=l*h,g=c*u,_=c*h;e[0]=m-_*o,e[4]=-a*h,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*u,e[9]=_-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const m=a*u,p=a*h,g=o*u,_=o*h;e[0]=l*u,e[4]=g*c-p,e[8]=m*c+_,e[1]=l*h,e[5]=_*c+m,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const m=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*u,e[4]=_-m*h,e[8]=g*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+g,e[10]=m-_*h}else if(t.order==="XZY"){const m=a*l,p=a*c,g=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=m*h+_,e[5]=a*u,e[9]=p*h-g,e[2]=g*h-p,e[6]=o*u,e[10]=_*h+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,Zp)}lookAt(t,e,i){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Ei.crossVectors(i,un),Ei.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ei.crossVectors(i,un)),Ei.normalize(),pa.crossVectors(un,Ei),s[0]=Ei.x,s[4]=pa.x,s[8]=un.x,s[1]=Ei.y,s[5]=pa.y,s[9]=un.y,s[2]=Ei.z,s[6]=pa.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],m=i[9],p=i[13],g=i[2],_=i[6],f=i[10],d=i[14],x=i[3],y=i[7],M=i[11],T=i[15],R=s[0],A=s[4],I=s[8],E=s[12],w=s[1],O=s[5],F=s[9],q=s[13],st=s[2],G=s[6],Y=s[10],at=s[14],et=s[3],pt=s[7],gt=s[11],xt=s[15];return r[0]=a*R+o*w+l*st+c*et,r[4]=a*A+o*O+l*G+c*pt,r[8]=a*I+o*F+l*Y+c*gt,r[12]=a*E+o*q+l*at+c*xt,r[1]=u*R+h*w+m*st+p*et,r[5]=u*A+h*O+m*G+p*pt,r[9]=u*I+h*F+m*Y+p*gt,r[13]=u*E+h*q+m*at+p*xt,r[2]=g*R+_*w+f*st+d*et,r[6]=g*A+_*O+f*G+d*pt,r[10]=g*I+_*F+f*Y+d*gt,r[14]=g*E+_*q+f*at+d*xt,r[3]=x*R+y*w+M*st+T*et,r[7]=x*A+y*O+M*G+T*pt,r[11]=x*I+y*F+M*Y+T*gt,r[15]=x*E+y*q+M*at+T*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],m=t[10],p=t[14],g=t[3],_=t[7],f=t[11],d=t[15];return g*(+r*l*h-s*c*h-r*o*m+i*c*m+s*o*p-i*l*p)+_*(+e*l*p-e*c*m+r*a*m-s*a*p+s*c*u-r*l*u)+f*(+e*c*h-e*o*p-r*a*h+i*a*p+r*o*u-i*c*u)+d*(-s*o*u-e*l*h+e*o*m+s*a*h-i*a*m+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],m=t[10],p=t[11],g=t[12],_=t[13],f=t[14],d=t[15],x=h*f*c-_*m*c+_*l*p-o*f*p-h*l*d+o*m*d,y=g*m*c-u*f*c-g*l*p+a*f*p+u*l*d-a*m*d,M=u*_*c-g*h*c+g*o*p-a*_*p-u*o*d+a*h*d,T=g*h*l-u*_*l-g*o*m+a*_*m+u*o*f-a*h*f,R=e*x+i*y+s*M+r*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return t[0]=x*A,t[1]=(_*m*r-h*f*r-_*s*p+i*f*p+h*s*d-i*m*d)*A,t[2]=(o*f*r-_*l*r+_*s*c-i*f*c-o*s*d+i*l*d)*A,t[3]=(h*l*r-o*m*r-h*s*c+i*m*c+o*s*p-i*l*p)*A,t[4]=y*A,t[5]=(u*f*r-g*m*r+g*s*p-e*f*p-u*s*d+e*m*d)*A,t[6]=(g*l*r-a*f*r-g*s*c+e*f*c+a*s*d-e*l*d)*A,t[7]=(a*m*r-u*l*r+u*s*c-e*m*c-a*s*p+e*l*p)*A,t[8]=M*A,t[9]=(g*h*r-u*_*r-g*i*p+e*_*p+u*i*d-e*h*d)*A,t[10]=(a*_*r-g*o*r+g*i*c-e*_*c-a*i*d+e*o*d)*A,t[11]=(u*o*r-a*h*r-u*i*c+e*h*c+a*i*p-e*o*p)*A,t[12]=T*A,t[13]=(u*_*s-g*h*s+g*i*m-e*_*m-u*i*f+e*h*f)*A,t[14]=(g*o*s-a*_*s-g*i*l+e*_*l+a*i*f-e*o*f)*A,t[15]=(a*h*s-u*o*s+u*i*l-e*h*l-a*i*m+e*o*m)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,m=r*c,p=r*u,g=r*h,_=a*u,f=a*h,d=o*h,x=l*c,y=l*u,M=l*h,T=i.x,R=i.y,A=i.z;return s[0]=(1-(_+d))*T,s[1]=(p+M)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(m+d))*R,s[6]=(f+x)*R,s[7]=0,s[8]=(g+y)*A,s[9]=(f-x)*A,s[10]=(1-(m+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ss.set(s[0],s[1],s[2]).length();const a=Ss.set(s[4],s[5],s[6]).length(),o=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);const c=1/r,u=1/a,h=1/o;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=u,Pn.elements[5]*=u,Pn.elements[6]*=u,Pn.elements[8]*=h,Pn.elements[9]*=h,Pn.elements[10]*=h,e.setFromRotationMatrix(Pn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=qn,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(i-s),m=(e+t)/(e-t),p=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===qn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===$a)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=qn,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-s),m=-(e+t)/(e-t),p=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===qn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===$a)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ss=new K,Pn=new _e,$p=new K(0,0,0),Zp=new K(1,1,1),Ei=new K,pa=new K,un=new K,lh=new _e,ch=new os;class zn{constructor(t=0,e=0,i=0,s=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],m=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class Mc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Jp=0;const hh=new K,Es=new os,ni=new _e,ma=new K,Mr=new K,Qp=new K,tm=new os,uh=new K(1,0,0),dh=new K(0,1,0),fh=new K(0,0,1),ph={type:"added"},em={type:"removed"},ws={type:"childadded",child:null},wo={type:"childremoved",child:null};class ze extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new K,e=new zn,i=new os,s=new K(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Zt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ma.copy(t):ma.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Mr,ma,this.up):ni.lookAt(ma,Mr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(ni),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),ws.child=t,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(em),wo.child=t,this.dispatchEvent(wo),wo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,Qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,tm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),m=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}ze.DEFAULT_UP=new K(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new K,ii=new K,To=new K,si=new K,Ts=new K,As=new K,mh=new K,Ao=new K,Ro=new K,Co=new K,Po=new ue,Lo=new ue,Do=new ue;class En{constructor(t=new K,e=new K,i=new K){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ln.subVectors(t,e),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ln.subVectors(s,e),ii.subVectors(i,e),To.subVectors(t,e);const a=Ln.dot(Ln),o=Ln.dot(ii),l=Ln.dot(To),c=ii.dot(ii),u=ii.dot(To),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const m=1/h,p=(c*l-o*u)*m,g=(a*u-o*l)*m;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Po.setScalar(0),Lo.setScalar(0),Do.setScalar(0),Po.fromBufferAttribute(t,e),Lo.fromBufferAttribute(t,i),Do.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Po,r.x),a.addScaledVector(Lo,r.y),a.addScaledVector(Do,r.z),a}static isFrontFacing(t,e,i,s){return Ln.subVectors(i,e),ii.subVectors(t,e),Ln.cross(ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Ln.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return En.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;Ts.subVectors(s,i),As.subVectors(r,i),Ao.subVectors(t,i);const l=Ts.dot(Ao),c=As.dot(Ao);if(l<=0&&c<=0)return e.copy(i);Ro.subVectors(t,s);const u=Ts.dot(Ro),h=As.dot(Ro);if(u>=0&&h<=u)return e.copy(s);const m=l*h-u*c;if(m<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(Ts,a);Co.subVectors(t,r);const p=Ts.dot(Co),g=As.dot(Co);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(As,o);const f=u*g-p*h;if(f<=0&&h-u>=0&&p-g>=0)return mh.subVectors(r,s),o=(h-u)/(h-u+(p-g)),e.copy(s).addScaledVector(mh,o);const d=1/(f+_+m);return a=_*d,o=m*d,e.copy(i).addScaledVector(Ts,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Io(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Qt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=gc(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Io(a,r,t+1/3),this.g=Io(a,r,t),this.b=Io(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const i=Fu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return se.workingToColorSpace(Ve.copy(this),t),Math.round(te(Ve.r*255,0,255))*65536+Math.round(te(Ve.g*255,0,255))*256+Math.round(te(Ve.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Ve.copy(this),e);const i=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Qe){se.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,i=Ve.g,s=Ve.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(ga);const i=Br(wi.h,ga.h,e),s=Br(wi.s,ga.s,e),r=Br(wi.l,ga.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Qt;Qt.NAMES=Fu;let nm=0;class ps extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Ys,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=al,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rl&&(i.blendSrc=this.blendSrc),this.blendDst!==al&&(i.blendDst=this.blendDst),this.blendEquation!==ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class An extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new K,_a=new zt;let im=0;class wn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xl,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=oe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),i=oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),i=oe(i,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),i=oe(i,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xl&&(t.usage=this.usage),t}}class Bu extends wn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class zu extends wn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Te extends wn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let sm=0;const _n=new _e,Uo=new ze,Rs=new K,dn=new cr,yr=new cr,Oe=new K;class nn extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nu(t)?zu:Bu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,i){return _n.makeTranslation(t,e,i),this.applyMatrix4(_n),this}scale(t,e,i){return _n.makeScale(t,e,i),this.applyMatrix4(_n),this}lookAt(t){return Uo.lookAt(t),Uo.updateMatrix(),this.applyMatrix4(Uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const i=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(dn.min,yr.min),dn.expandByPoint(Oe),Oe.addVectors(dn.max,yr.max),dn.expandByPoint(Oe)):(dn.expandByPoint(yr.min),dn.expandByPoint(yr.max))}dn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Oe.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),Oe.add(Rs)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new K,l[I]=new K;const c=new K,u=new K,h=new K,m=new zt,p=new zt,g=new zt,_=new K,f=new K;function d(I,E,w){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),m.fromBufferAttribute(r,I),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,w),u.sub(c),h.sub(c),p.sub(m),g.sub(m);const O=1/(p.x*g.y-g.x*p.y);isFinite(O)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(O),f.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(O),o[I].add(_),o[E].add(_),o[w].add(_),l[I].add(f),l[E].add(f),l[w].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,E=x.length;I<E;++I){const w=x[I],O=w.start,F=w.count;for(let q=O,st=O+F;q<st;q+=3)d(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const y=new K,M=new K,T=new K,R=new K;function A(I){T.fromBufferAttribute(s,I),R.copy(T);const E=o[I];y.copy(E),y.sub(T.multiplyScalar(T.dot(E))).normalize(),M.crossVectors(R,E);const O=M.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,O)}for(let I=0,E=x.length;I<E;++I){const w=x[I],O=w.start,F=w.count;for(let q=O,st=O+F;q<st;q+=3)A(t.getX(q+0)),A(t.getX(q+1)),A(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,p=i.count;m<p;m++)i.setXYZ(m,0,0,0);const s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,u=new K,h=new K;if(t)for(let m=0,p=t.count;m<p;m+=3){const g=t.getX(m+0),_=t.getX(m+1),f=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let m=0,p=e.count;m<p;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,m=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let d=0;d<u;d++)m[g++]=c[p++]}return new wn(m,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new nn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const m=c[u],p=t(m,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){const p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let m=0,p=h.length;m<p;m++)u.push(h[m].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gh=new _e,Yi=new xc,va=new vc,_h=new K,xa=new K,Ma=new K,ya=new K,No=new K,ba=new K,vh=new K,Sa=new K;class Ee extends ze{constructor(t=new nn,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ba.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(No.fromBufferAttribute(h,t),a?ba.addScaledVector(No,u):ba.addScaledVector(No.sub(e),u))}e.add(ba)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(va.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(va,_h)===null||Yi.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(gh.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(gh),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,m=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=m.length;g<_;g++){const f=m[g],d=a[f.materialIndex],x=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let M=x,T=y;M<T;M+=3){const R=o.getX(M),A=o.getX(M+1),I=o.getX(M+2);s=Ea(this,d,t,i,c,u,h,R,A,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let f=g,d=_;f<d;f+=3){const x=o.getX(f),y=o.getX(f+1),M=o.getX(f+2);s=Ea(this,a,t,i,c,u,h,x,y,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=m.length;g<_;g++){const f=m[g],d=a[f.materialIndex],x=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let M=x,T=y;M<T;M+=3){const R=M,A=M+1,I=M+2;s=Ea(this,d,t,i,c,u,h,R,A,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let f=g,d=_;f<d;f+=3){const x=f,y=f+1,M=f+2;s=Ea(this,a,t,i,c,u,h,x,y,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function rm(n,t,e,i,s,r,a,o){let l;if(t.side===ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Fi,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:n}}function Ea(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,xa),n.getVertexPosition(l,Ma),n.getVertexPosition(c,ya);const u=rm(n,t,e,i,xa,Ma,ya,vh);if(u){const h=new K;En.getBarycoord(vh,xa,Ma,ya,h),s&&(u.uv=En.getInterpolatedAttribute(s,o,l,c,h,new zt)),r&&(u.uv1=En.getInterpolatedAttribute(r,o,l,c,h,new zt)),a&&(u.normal=En.getInterpolatedAttribute(a,o,l,c,h,new K),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const m={a:o,b:l,c,normal:new K,materialIndex:0};En.getNormal(xa,Ma,ya,m.normal),u.face=m,u.barycoord=h}return u}class ms extends nn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let m=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Te(c,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(h,2));function g(_,f,d,x,y,M,T,R,A,I,E){const w=M/A,O=T/I,F=M/2,q=T/2,st=R/2,G=A+1,Y=I+1;let at=0,et=0;const pt=new K;for(let gt=0;gt<Y;gt++){const xt=gt*O-q;for(let Rt=0;Rt<G;Rt++){const Dt=Rt*w-F;pt[_]=Dt*x,pt[f]=xt*y,pt[d]=st,c.push(pt.x,pt.y,pt.z),pt[_]=0,pt[f]=0,pt[d]=R>0?1:-1,u.push(pt.x,pt.y,pt.z),h.push(Rt/A),h.push(1-gt/I),at+=1}}for(let gt=0;gt<I;gt++)for(let xt=0;xt<A;xt++){const Rt=m+xt+G*gt,Dt=m+xt+G*(gt+1),vt=m+(xt+1)+G*(gt+1),V=m+(xt+1)+G*gt;l.push(Rt,Dt,V),l.push(Dt,vt,V),et+=6}o.addGroup(p,et,E),p+=et,m+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ir(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){const t={};for(let e=0;e<n.length;e++){const i=ir(n[e]);for(const s in i)t[s]=i[s]}return t}function am(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const om={clone:ir,merge:Ze};var lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _i extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ku extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new K,xh=new zt,Mh=new zt;class on extends ku{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,xh,Mh),e.subVectors(Mh,xh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Cs=-90,Ps=1;class hm extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(Cs,Ps,t,e);s.layers=this.layers,this.add(s);const r=new on(Cs,Ps,t,e);r.layers=this.layers,this.add(r);const a=new on(Cs,Ps,t,e);a.layers=this.layers,this.add(a);const o=new on(Cs,Ps,t,e);o.layers=this.layers,this.add(o);const l=new on(Cs,Ps,t,e);l.layers=this.layers,this.add(l);const c=new on(Cs,Ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,m,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Gu extends qe{constructor(t=[],e=Qs,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class um extends ls{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Gu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Ii});r.uniforms.tEquirect.value=e;const a=new Ee(s,r),o=e.minFilter;return e.minFilter===is&&(e.minFilter=Xn),new hm(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class Ie extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dm={type:"move"};class Oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const _ of t.hand.values()){const f=e.getJointPose(_,i),d=this._getHandJoint(c,_);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&m>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class yc extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class fm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new K;class Ja{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Nn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=oe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),i=oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),i=oe(i,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),i=oe(i,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ja(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Vu extends ps{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ls;const br=new K,Ds=new K,Is=new K,Us=new zt,Sr=new zt,Wu=new _e,wa=new K,Er=new K,Ta=new K,yh=new zt,Fo=new zt,bh=new zt;class pm extends ze{constructor(t=new Vu){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new nn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fm(e,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new Ja(i,3,0,!1)),Ls.setAttribute("uv",new Ja(i,2,3,!1))}this.geometry=Ls,this.material=t,this.center=new zt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),Wu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Is.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Aa(wa.set(-.5,-.5,0),Is,a,Ds,s,r),Aa(Er.set(.5,-.5,0),Is,a,Ds,s,r),Aa(Ta.set(.5,.5,0),Is,a,Ds,s,r),yh.set(0,0),Fo.set(1,0),bh.set(1,1);let o=t.ray.intersectTriangle(wa,Er,Ta,!1,br);if(o===null&&(Aa(Er.set(-.5,.5,0),Is,a,Ds,s,r),Fo.set(0,1),o=t.ray.intersectTriangle(wa,Ta,Er,!1,br),o===null))return;const l=t.ray.origin.distanceTo(br);l<t.near||l>t.far||e.push({distance:l,point:br.clone(),uv:En.getInterpolation(br,wa,Er,Ta,yh,Fo,bh,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Aa(n,t,e,i,s,r){Us.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Sr.x=r*Us.x-s*Us.y,Sr.y=s*Us.x+r*Us.y):Sr.copy(Us),n.copy(t),n.x+=Sr.x,n.y+=Sr.y,n.applyMatrix4(Wu)}const Bo=new K,mm=new K,gm=new Zt;class ci{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Bo.subVectors(i,e).cross(mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Bo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||gm.getNormalMatrix(t),s=this.coplanarPoint(Bo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new vc,_m=new zt(.5,.5),Ra=new K;class bc{constructor(t=new ci,e=new ci,i=new ci,s=new ci,r=new ci,a=new ci){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],m=r[6],p=r[7],g=r[8],_=r[9],f=r[10],d=r[11],x=r[12],y=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,p-u,d-g,T-x).normalize(),s[1].setComponents(c+a,p+u,d+g,T+x).normalize(),s[2].setComponents(c+o,p+h,d+_,T+y).normalize(),s[3].setComponents(c-o,p-h,d-_,T-y).normalize(),i)s[4].setComponents(l,m,f,M).normalize(),s[5].setComponents(c-l,p-m,d-f,T-M).normalize();else if(s[4].setComponents(c-l,p-m,d-f,T-M).normalize(),e===qn)s[5].setComponents(c+l,p+m,d+f,T+M).normalize();else if(e===$a)s[5].setComponents(l,m,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);const e=_m.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ra.x=s.normal.x>0?t.max.x:t.min.x,Ra.y=s.normal.y>0?t.max.y:t.min.y,Ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hr extends qe{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Xu extends qe{constructor(t,e,i=as,s,r,a,o=Bn,l=Bn,c,u=Wr,h=1){if(u!==Wr&&u!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:t,height:e,depth:h};super(m,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _c(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class qu extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class vi extends nn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],m=[],p=[];let g=0;const _=[],f=i/2;let d=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(m,3)),this.setAttribute("uv",new Te(p,2));function x(){const M=new K,T=new K;let R=0;const A=(e-t)/i;for(let I=0;I<=r;I++){const E=[],w=I/r,O=w*(e-t)+t;for(let F=0;F<=s;F++){const q=F/s,st=q*l+o,G=Math.sin(st),Y=Math.cos(st);T.x=O*G,T.y=-w*i+f,T.z=O*Y,h.push(T.x,T.y,T.z),M.set(G,A,Y).normalize(),m.push(M.x,M.y,M.z),p.push(q,1-w),E.push(g++)}_.push(E)}for(let I=0;I<s;I++)for(let E=0;E<r;E++){const w=_[E][I],O=_[E+1][I],F=_[E+1][I+1],q=_[E][I+1];(t>0||E!==0)&&(u.push(w,O,q),R+=3),(e>0||E!==r-1)&&(u.push(O,F,q),R+=3)}c.addGroup(d,R,0),d+=R}function y(M){const T=g,R=new zt,A=new K;let I=0;const E=M===!0?t:e,w=M===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,f*w,0),m.push(0,w,0),p.push(.5,.5),g++;const O=g;for(let F=0;F<=s;F++){const st=F/s*l+o,G=Math.cos(st),Y=Math.sin(st);A.x=E*Y,A.y=f*w,A.z=E*G,h.push(A.x,A.y,A.z),m.push(0,w,0),R.x=G*.5+.5,R.y=Y*.5*w+.5,p.push(R.x,R.y),g++}for(let F=0;F<s;F++){const q=T+F,st=O+F;M===!0?u.push(st,st+1,q):u.push(st+1,st,q),I+=3}c.addGroup(d,I,M===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ro extends nn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(r.slice(),3)),this.setAttribute("uv",new Te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new K,M=new K,T=new K;for(let R=0;R<e.length;R+=3)p(e[R+0],y),p(e[R+1],M),p(e[R+2],T),l(y,M,T,x)}function l(x,y,M,T){const R=T+1,A=[];for(let I=0;I<=R;I++){A[I]=[];const E=x.clone().lerp(M,I/R),w=y.clone().lerp(M,I/R),O=R-I;for(let F=0;F<=O;F++)F===0&&I===R?A[I][F]=E:A[I][F]=E.clone().lerp(w,F/O)}for(let I=0;I<R;I++)for(let E=0;E<2*(R-I)-1;E++){const w=Math.floor(E/2);E%2===0?(m(A[I][w+1]),m(A[I+1][w]),m(A[I][w])):(m(A[I][w+1]),m(A[I+1][w+1]),m(A[I+1][w]))}}function c(x){const y=new K;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(x),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){const x=new K;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const M=f(x)/2/Math.PI+.5,T=d(x)/Math.PI+.5;a.push(M,1-T)}g(),h()}function h(){for(let x=0;x<a.length;x+=6){const y=a[x+0],M=a[x+2],T=a[x+4],R=Math.max(y,M,T),A=Math.min(y,M,T);R>.9&&A<.1&&(y<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function m(x){r.push(x.x,x.y,x.z)}function p(x,y){const M=x*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){const x=new K,y=new K,M=new K,T=new K,R=new zt,A=new zt,I=new zt;for(let E=0,w=0;E<r.length;E+=9,w+=6){x.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),R.set(a[w+0],a[w+1]),A.set(a[w+2],a[w+3]),I.set(a[w+4],a[w+5]),T.copy(x).add(y).add(M).divideScalar(3);const O=f(T);_(R,w+0,x,O),_(A,w+2,y,O),_(I,w+4,M,O)}}function _(x,y,M,T){T<0&&x.x===1&&(a[y]=x.x-1),M.x===0&&M.z===0&&(a[y]=T/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ro(t.vertices,t.indices,t.radius,t.details)}}class Sc extends ro{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sc(t.radius,t.detail)}}class Kr extends ro{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Kr(t.radius,t.detail)}}class Gi extends nn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,m=e/l,p=[],g=[],_=[],f=[];for(let d=0;d<u;d++){const x=d*m-a;for(let y=0;y<c;y++){const M=y*h-r;g.push(M,-x,0),_.push(0,0,1),f.push(y/o),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){const y=x+c*d,M=x+c*(d+1),T=x+1+c*(d+1),R=x+1+c*d;p.push(y,M,R),p.push(M,T,R)}this.setIndex(p),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ec extends nn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=t;const m=(e-t)/s,p=new K,g=new zt;for(let _=0;_<=s;_++){for(let f=0;f<=i;f++){const d=r+f/i*a;p.x=h*Math.cos(d),p.y=h*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,u.push(g.x,g.y)}h+=m}for(let _=0;_<s;_++){const f=_*(i+1);for(let d=0;d<i;d++){const x=d+f,y=x,M=x+i+1,T=x+i+2,R=x+1;o.push(y,M,R),o.push(M,T,R)}}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ec(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class sr extends ps{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ju extends ps{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mc,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class vm extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class xm extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const zo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Mm{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,m=c.length;h<m;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const ym=new Mm;class Yu{constructor(t){this.manager=t!==void 0?t:ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Yu.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ns=new WeakMap;class bm extends Yu{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=zo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=Ns.get(a);h===void 0&&(h=[],Ns.set(a,h)),h.push({onLoad:e,onError:s})}return a}const o=jr("img");function l(){u(),e&&e(this);const h=Ns.get(this)||[];for(let m=0;m<h.length;m++){const p=h[m];p.onLoad&&p.onLoad(this)}Ns.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),zo.remove(`image:${t}`);const m=Ns.get(this)||[];for(let p=0;p<m.length;p++){const g=m[p];g.onError&&g.onError(h)}Ns.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zo.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class wc extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Tc extends wc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ho=new _e,Sh=new K,Eh=new K;class Ku{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bc,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),Eh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Eh),e.updateMatrixWorld(),Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const wh=new _e,wr=new K,ko=new K;class Sm extends Ku{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),wr.setFromMatrixPosition(t.matrixWorld),i.position.copy(wr),ko.copy(i.position),ko.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ko),i.updateMatrixWorld(),s.makeTranslation(-wr.x,-wr.y,-wr.z),wh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh,i.coordinateSystem,i.reversedDepth)}}class $u extends wc{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Sm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ac extends ku{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Em extends Ku{constructor(){super(new Ac(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $r extends wc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Em}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class wm extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Th=new _e;class Tm{constructor(t,e,i=0,s=1/0){this.ray=new xc(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Mc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Th.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(t,e=!0,i=[]){return ql(t,this,i,e),i.sort(Ah),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ql(t[s],this,i,e);return i.sort(Ah),i}}function Ah(n,t){return n.distance-t.distance}function ql(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)ql(r[a],t,e,!0)}}class Rh{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Am extends fs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Ch(n,t,e,i){const s=Rm(i);switch(e){case Pu:return n*t;case Du:return n*t/s.components*s.byteLength;case dc:return n*t/s.components*s.byteLength;case Iu:return n*t*2/s.components*s.byteLength;case fc:return n*t*2/s.components*s.byteLength;case Lu:return n*t*3/s.components*s.byteLength;case Fn:return n*t*4/s.components*s.byteLength;case pc:return n*t*4/s.components*s.byteLength;case Ha:case ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vl:case Ml:return Math.max(n,16)*Math.max(t,8)/4;case _l:case xl:return Math.max(n,8)*Math.max(t,8)/2;case yl:case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bl:case zl:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kl:case Gl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Vl:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rm(n){switch(n){case jn:case Tu:return{byteLength:1,components:1};case Gr:case Au:case na:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case as:case cc:case fi:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);function Zu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Cm(n){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let m=0;for(let p=1;p<h.length;p++){const g=h[m],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++m,h[m]=_)}h.length=m+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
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
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qm=`#define PI 3.141592653589793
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
} // validated`,t0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e0=`vec3 transformedNormal = objectNormal;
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
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",o0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A0=`PhysicalMaterial material;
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
#endif`,R0=`struct PhysicalMaterial {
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
}`,C0=`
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z0=`#if defined( USE_POINTS_UV )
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
#endif`,H0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`#ifdef USE_MORPHTARGETS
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
#endif`,q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,_1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,x1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const C1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`#include <common>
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
}`,O1=`#if DEPTH_PACKING == 3200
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
}`,F1=`#define DISTANCE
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
}`,B1=`#define DISTANCE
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#define LAMBERT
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
}`,q1=`#define LAMBERT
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
}`,j1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,$1=`#define NORMAL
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
}`,Z1=`#define PHONG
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
}`,J1=`#define PHONG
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
}`,Q1=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,eg=`#define TOON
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
}`,ng=`#define TOON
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
}`,ig=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,ag=`uniform vec3 color;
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
}`,og=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Pm,alphahash_pars_fragment:Lm,alphamap_fragment:Dm,alphamap_pars_fragment:Im,alphatest_fragment:Um,alphatest_pars_fragment:Nm,aomap_fragment:Om,aomap_pars_fragment:Fm,batching_pars_vertex:Bm,batching_vertex:zm,begin_vertex:Hm,beginnormal_vertex:km,bsdfs:Gm,iridescence_fragment:Vm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Ym,color_fragment:Km,color_pars_fragment:$m,color_pars_vertex:Zm,color_vertex:Jm,common:Qm,cube_uv_reflection_fragment:t0,defaultnormal_vertex:e0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:s0,emissivemap_pars_fragment:r0,colorspace_fragment:a0,colorspace_pars_fragment:o0,envmap_fragment:l0,envmap_common_pars_fragment:c0,envmap_pars_fragment:h0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:b0,envmap_vertex:d0,fog_vertex:f0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:v0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:M0,lights_pars_begin:y0,lights_toon_fragment:S0,lights_toon_pars_fragment:E0,lights_phong_fragment:w0,lights_phong_pars_fragment:T0,lights_physical_fragment:A0,lights_physical_pars_fragment:R0,lights_fragment_begin:C0,lights_fragment_maps:P0,lights_fragment_end:L0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:N0,map_fragment:O0,map_pars_fragment:F0,map_particle_fragment:B0,map_particle_pars_fragment:z0,metalnessmap_fragment:H0,metalnessmap_pars_fragment:k0,morphinstance_vertex:G0,morphcolor_vertex:V0,morphnormal_vertex:W0,morphtarget_pars_vertex:X0,morphtarget_vertex:q0,normal_fragment_begin:j0,normal_fragment_maps:Y0,normal_pars_fragment:K0,normal_pars_vertex:$0,normal_vertex:Z0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:t1,clearcoat_pars_fragment:e1,iridescence_pars_fragment:n1,opaque_fragment:i1,packing:s1,premultiplied_alpha_fragment:r1,project_vertex:a1,dithering_fragment:o1,dithering_pars_fragment:l1,roughnessmap_fragment:c1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:u1,shadowmap_pars_vertex:d1,shadowmap_vertex:f1,shadowmask_pars_fragment:p1,skinbase_vertex:m1,skinning_pars_vertex:g1,skinning_vertex:_1,skinnormal_vertex:v1,specularmap_fragment:x1,specularmap_pars_fragment:M1,tonemapping_fragment:y1,tonemapping_pars_fragment:b1,transmission_fragment:S1,transmission_pars_fragment:E1,uv_pars_fragment:w1,uv_pars_vertex:T1,uv_vertex:A1,worldpos_vertex:R1,background_vert:C1,background_frag:P1,backgroundCube_vert:L1,backgroundCube_frag:D1,cube_vert:I1,cube_frag:U1,depth_vert:N1,depth_frag:O1,distanceRGBA_vert:F1,distanceRGBA_frag:B1,equirect_vert:z1,equirect_frag:H1,linedashed_vert:k1,linedashed_frag:G1,meshbasic_vert:V1,meshbasic_frag:W1,meshlambert_vert:X1,meshlambert_frag:q1,meshmatcap_vert:j1,meshmatcap_frag:Y1,meshnormal_vert:K1,meshnormal_frag:$1,meshphong_vert:Z1,meshphong_frag:J1,meshphysical_vert:Q1,meshphysical_frag:tg,meshtoon_vert:eg,meshtoon_frag:ng,points_vert:ig,points_frag:sg,shadow_vert:rg,shadow_frag:ag,sprite_vert:og,sprite_frag:lg},Pt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Vn={basic:{uniforms:Ze([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ze([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ze([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ze([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ze([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ze([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ze([Pt.points,Pt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ze([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ze([Pt.common,Pt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ze([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ze([Pt.sprite,Pt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ze([Pt.common,Pt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ze([Pt.lights,Pt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Vn.physical={uniforms:Ze([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Ca={r:0,b:0,g:0},$i=new zn,cg=new _e;function hg(n,t,e,i,s,r,a){const o=new Qt(0);let l=r===!0?0:1,c,u,h=null,m=0,p=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function _(y){let M=!1;const T=g(y);T===null?d(o,l):T&&T.isColor&&(d(T,1),M=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(y,M){const T=g(M);T&&(T.isCubeTexture||T.mapping===so)?(u===void 0&&(u=new Ee(new ms(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:ir(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),$i.copy(M.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cg.makeRotationFromEuler($i)),u.material.toneMapped=se.getTransfer(T.colorSpace)!==ce,(h!==T||m!==T.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,m=T.version,p=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ee(new Gi(2,2),new _i({name:"BackgroundMaterial",uniforms:ir(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=se.getTransfer(T.colorSpace)!==ce,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||m!==T.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,m=T.version,p=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,M){y.getRGB(Ca,Hu(n)),i.buffers.color.setClear(Ca.r,Ca.g,Ca.b,M,a)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),l=M,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:_,addToRenderList:f,dispose:x}}function ug(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null);let r=s,a=!1;function o(w,O,F,q,st){let G=!1;const Y=h(q,F,O);r!==Y&&(r=Y,c(r.object)),G=p(w,q,F,st),G&&g(w,q,F,st),st!==null&&t.update(st,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,M(w,O,F,q),st!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,O,F){const q=F.wireframe===!0;let st=i[w.id];st===void 0&&(st={},i[w.id]=st);let G=st[O.id];G===void 0&&(G={},st[O.id]=G);let Y=G[q];return Y===void 0&&(Y=m(l()),G[q]=Y),Y}function m(w){const O=[],F=[],q=[];for(let st=0;st<e;st++)O[st]=0,F[st]=0,q[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:q,object:w,attributes:{},index:null}}function p(w,O,F,q){const st=r.attributes,G=O.attributes;let Y=0;const at=F.getAttributes();for(const et in at)if(at[et].location>=0){const gt=st[et];let xt=G[et];if(xt===void 0&&(et==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),et==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),gt===void 0||gt.attribute!==xt||xt&&gt.data!==xt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==q}function g(w,O,F,q){const st={},G=O.attributes;let Y=0;const at=F.getAttributes();for(const et in at)if(at[et].location>=0){let gt=G[et];gt===void 0&&(et==="instanceMatrix"&&w.instanceMatrix&&(gt=w.instanceMatrix),et==="instanceColor"&&w.instanceColor&&(gt=w.instanceColor));const xt={};xt.attribute=gt,gt&&gt.data&&(xt.data=gt.data),st[et]=xt,Y++}r.attributes=st,r.attributesNum=Y,r.index=q}function _(){const w=r.newAttributes;for(let O=0,F=w.length;O<F;O++)w[O]=0}function f(w){d(w,0)}function d(w,O){const F=r.newAttributes,q=r.enabledAttributes,st=r.attributeDivisors;F[w]=1,q[w]===0&&(n.enableVertexAttribArray(w),q[w]=1),st[w]!==O&&(n.vertexAttribDivisor(w,O),st[w]=O)}function x(){const w=r.newAttributes,O=r.enabledAttributes;for(let F=0,q=O.length;F<q;F++)O[F]!==w[F]&&(n.disableVertexAttribArray(F),O[F]=0)}function y(w,O,F,q,st,G,Y){Y===!0?n.vertexAttribIPointer(w,O,F,st,G):n.vertexAttribPointer(w,O,F,q,st,G)}function M(w,O,F,q){_();const st=q.attributes,G=F.getAttributes(),Y=O.defaultAttributeValues;for(const at in G){const et=G[at];if(et.location>=0){let pt=st[at];if(pt===void 0&&(at==="instanceMatrix"&&w.instanceMatrix&&(pt=w.instanceMatrix),at==="instanceColor"&&w.instanceColor&&(pt=w.instanceColor)),pt!==void 0){const gt=pt.normalized,xt=pt.itemSize,Rt=t.get(pt);if(Rt===void 0)continue;const Dt=Rt.buffer,vt=Rt.type,V=Rt.bytesPerElement,D=vt===n.INT||vt===n.UNSIGNED_INT||pt.gpuType===cc;if(pt.isInterleavedBufferAttribute){const H=pt.data,rt=H.stride,N=pt.offset;if(H.isInstancedInterleavedBuffer){for(let W=0;W<et.locationSize;W++)d(et.location+W,H.meshPerAttribute);w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let W=0;W<et.locationSize;W++)f(et.location+W);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let W=0;W<et.locationSize;W++)y(et.location+W,xt/et.locationSize,vt,gt,rt*V,(N+xt/et.locationSize*W)*V,D)}else{if(pt.isInstancedBufferAttribute){for(let H=0;H<et.locationSize;H++)d(et.location+H,pt.meshPerAttribute);w.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let H=0;H<et.locationSize;H++)f(et.location+H);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let H=0;H<et.locationSize;H++)y(et.location+H,xt/et.locationSize,vt,gt,xt*V,xt/et.locationSize*H*V,D)}}else if(Y!==void 0){const gt=Y[at];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(et.location,gt);break;case 3:n.vertexAttrib3fv(et.location,gt);break;case 4:n.vertexAttrib4fv(et.location,gt);break;default:n.vertexAttrib1fv(et.location,gt)}}}}x()}function T(){I();for(const w in i){const O=i[w];for(const F in O){const q=O[F];for(const st in q)u(q[st].object),delete q[st];delete O[F]}delete i[w]}}function R(w){if(i[w.id]===void 0)return;const O=i[w.id];for(const F in O){const q=O[F];for(const st in q)u(q[st].object),delete q[st];delete O[F]}delete i[w.id]}function A(w){for(const O in i){const F=i[O];if(F[w.id]===void 0)continue;const q=F[w.id];for(const st in q)u(q[st].object),delete q[st];delete F[w.id]}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:f,disableUnusedAttributes:x}}function dg(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];e.update(p,i,1)}function l(c,u,h,m){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],m[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,m,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*m[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function fg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Fn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const I=A===na&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==jn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==fi&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:T,maxSamples:R}}function pg(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new ci,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){const p=h.length!==0||m||i!==0||s;return s=m,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,m){e=u(h,m,0)},this.setState=function(h,m,p){const g=h.clippingPlanes,_=h.clipIntersection,f=h.clipShadows,d=n.get(h);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{const x=r?0:i,y=x*4;let M=d.clippingState||null;l.value=M,M=u(g,m,y,p);for(let T=0;T!==y;++T)M[T]=e[T];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,m,p,g){const _=h!==null?h.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const d=p+_*4,x=m.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<d)&&(f=new Float32Array(d));for(let y=0,M=p;y!==_;++y,M+=4)a.copy(h[y]).applyMatrix4(x,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function mg(n){let t=new WeakMap;function e(a,o){return o===pl?a.mapping=Qs:o===ml&&(a.mapping=tr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===pl||o===ml)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new um(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Xs=4,Ph=[.125,.215,.35,.446,.526,.582],es=20,Go=new Ac,Lh=new Qt;let Vo=null,Wo=0,Xo=0,qo=!1;const Qi=(1+Math.sqrt(5))/2,Os=1/Qi,Dh=[new K(-Qi,Os,0),new K(Qi,Os,0),new K(-Os,0,Qi),new K(Os,0,Qi),new K(0,Qi,-Os),new K(0,Qi,Os),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],gg=new K;class Ih{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=gg}=r;Vo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vo,Wo,Xo),this._renderer.xr.enabled=qo,t.scissorTest=!1,Pa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qs||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:na,format:Fn,colorSpace:nr,depthBuffer:!1},s=Uh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_g(r)),this._blurMaterial=vg(r,t,e)}return s}_compileMaterial(t){const e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,Go)}_sceneToCubeUV(t,e,i,s,r){const l=new on(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,m=h.autoClear,p=h.toneMapping;h.getClearColor(Lh),h.toneMapping=Ui,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new An({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),f=new Ee(new ms,_);let d=!1;const x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,d=!0):(_.color.copy(Lh),d=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):M===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));const T=this._cubeSize;Pa(s,M*T,y>2?T:0,T,T),h.setRenderTarget(s),d&&h.render(f,l),h.render(t,l)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=p,h.autoClear=m,t.background=x}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Qs||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ee(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Pa(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Go)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dh[(s-r-1)%Dh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ee(this._lodPlanes[s],c),m=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*es-1),_=r/g,f=isFinite(r)?1+Math.floor(u*_):es;f>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${es}`);const d=[];let x=0;for(let A=0;A<es;++A){const I=A/_,E=Math.exp(-I*I/2);d.push(E),A===0?x+=E:A<f&&(x+=2*E)}for(let A=0;A<d.length;A++)d[A]=d[A]/x;m.envMap.value=t.texture,m.samples.value=f,m.weights.value=d,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);const{_lodMax:y}=this;m.dTheta.value=g,m.mipInt.value=y-i;const M=this._sizeLods[s],T=3*M*(s>y-Xs?s-y+Xs:0),R=4*(this._cubeSize-M);Pa(e,T,R,3*M,2*M),l.setRenderTarget(e),l.render(h,Go)}}function _g(n){const t=[],e=[],i=[];let s=n;const r=n-Xs+1+Ph.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Xs?l=Ph[a-n+Xs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,m=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,_=3,f=2,d=1,x=new Float32Array(_*g*p),y=new Float32Array(f*g*p),M=new Float32Array(d*g*p);for(let R=0;R<p;R++){const A=R%3*2/3-1,I=R>2?0:-1,E=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];x.set(E,_*g*R),y.set(m,f*g*R);const w=[R,R,R,R,R,R];M.set(w,d*g*R)}const T=new nn;T.setAttribute("position",new wn(x,_)),T.setAttribute("uv",new wn(y,f)),T.setAttribute("faceIndex",new wn(M,d)),t.push(T),s>Xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Uh(n,t,e){const i=new ls(n,t,e);return i.texture.mapping=so,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function vg(n,t,e){const i=new Float32Array(es),s=new K(0,1,0);return new _i({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Nh(){return new _i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Oh(){return new _i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function xg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===pl||l===ml,u=l===Qs||l===tr;if(c||u){let h=t.get(o);const m=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==m)return e===null&&(e=new Ih(n)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const p=o.image;return c&&p&&p.height>0||u&&p&&s(p)?(e===null&&(e=new Ih(n)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Mg(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Yr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function yg(n,t,e,i){const s={},r=new WeakMap;function a(h){const m=h.target;m.index!==null&&t.remove(m.index);for(const g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id];const p=r.get(m);p&&(t.remove(p),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(h,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,e.memory.geometries++),m}function l(h){const m=h.attributes;for(const p in m)t.update(m[p],n.ARRAY_BUFFER)}function c(h){const m=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const x=p.array;_=p.version;for(let y=0,M=x.length;y<M;y+=3){const T=x[y+0],R=x[y+1],A=x[y+2];m.push(T,R,R,A,A,T)}}else if(g!==void 0){const x=g.array;_=g.version;for(let y=0,M=x.length/3-1;y<M;y+=3){const T=y+0,R=y+1,A=y+2;m.push(T,R,R,A,A,T)}}else return;const f=new(Nu(m)?zu:Bu)(m,1);f.version=_;const d=r.get(h);d&&t.remove(d),r.set(h,f)}function u(h){const m=r.get(h);if(m){const p=h.index;p!==null&&m.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function bg(n,t,e){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,p){n.drawElements(i,p,r,m*a),e.update(p,i,1)}function c(m,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,m*a,g),e.update(p,i,g))}function u(m,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,m,0,g);let f=0;for(let d=0;d<g;d++)f+=p[d];e.update(f,i,1)}function h(m,p,g,_){if(g===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<m.length;d++)c(m[d]/a,p[d],_[d]);else{f.multiDrawElementsInstancedWEBGL(i,p,0,r,m,0,_,0,g);let d=0;for(let x=0;x<g;x++)d+=p[x]*_[x];e.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Sg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Eg(n,t,e){const i=new WeakMap,s=new ue;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let m=i.get(o);if(m===void 0||m.count!==h){let w=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",w)};var p=w;m!==void 0&&m.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),f===!0&&(M=3);let T=o.attributes.position.count*M,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*R*4*h),I=new Ou(A,T,R,h);I.type=fi,I.needsUpdate=!0;const E=M*4;for(let O=0;O<h;O++){const F=d[O],q=x[O],st=y[O],G=T*R*4*O;for(let Y=0;Y<F.count;Y++){const at=Y*E;g===!0&&(s.fromBufferAttribute(F,Y),A[G+at+0]=s.x,A[G+at+1]=s.y,A[G+at+2]=s.z,A[G+at+3]=0),_===!0&&(s.fromBufferAttribute(q,Y),A[G+at+4]=s.x,A[G+at+5]=s.y,A[G+at+6]=s.z,A[G+at+7]=0),f===!0&&(s.fromBufferAttribute(st,Y),A[G+at+8]=s.x,A[G+at+9]=s.y,A[G+at+10]=s.z,A[G+at+11]=st.itemSize===4?s.w:1)}}m={count:h,texture:I,size:new zt(T,R)},i.set(o,m),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:r}}function wg(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Ju=new qe,Fh=new Xu(1,1),Qu=new Ou,td=new Yp,ed=new Gu,Bh=[],zh=[],Hh=new Float32Array(16),kh=new Float32Array(9),Gh=new Float32Array(4);function ur(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Bh[s];if(r===void 0&&(r=new Float32Array(s),Bh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ao(n,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Tg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ag(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function Rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function Cg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function Pg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Gh.set(i),n.uniformMatrix2fv(this.addr,!1,Gh),Ne(e,i)}}function Lg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;kh.set(i),n.uniformMatrix3fv(this.addr,!1,kh),Ne(e,i)}}function Dg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Hh.set(i),n.uniformMatrix4fv(this.addr,!1,Hh),Ne(e,i)}}function Ig(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function Ng(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function Og(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function Fg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Bg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function zg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function Hg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function kg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Fh.compareFunction=Uu,r=Fh):r=Ju,e.setTexture2D(t||r,s)}function Gg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||td,s)}function Vg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ed,s)}function Wg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qu,s)}function Xg(n){switch(n){case 5126:return Tg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Pg;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ig;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Og;case 5125:return Fg;case 36294:return Bg;case 36295:return zg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Wg}}function qg(n,t){n.uniform1fv(this.addr,t)}function jg(n,t){const e=ur(t,this.size,2);n.uniform2fv(this.addr,e)}function Yg(n,t){const e=ur(t,this.size,3);n.uniform3fv(this.addr,e)}function Kg(n,t){const e=ur(t,this.size,4);n.uniform4fv(this.addr,e)}function $g(n,t){const e=ur(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Zg(n,t){const e=ur(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Jg(n,t){const e=ur(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Qg(n,t){n.uniform1iv(this.addr,t)}function t_(n,t){n.uniform2iv(this.addr,t)}function e_(n,t){n.uniform3iv(this.addr,t)}function n_(n,t){n.uniform4iv(this.addr,t)}function i_(n,t){n.uniform1uiv(this.addr,t)}function s_(n,t){n.uniform2uiv(this.addr,t)}function r_(n,t){n.uniform3uiv(this.addr,t)}function a_(n,t){n.uniform4uiv(this.addr,t)}function o_(n,t,e){const i=this.cache,s=t.length,r=ao(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ju,r[a])}function l_(n,t,e){const i=this.cache,s=t.length,r=ao(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||td,r[a])}function c_(n,t,e){const i=this.cache,s=t.length,r=ao(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ed,r[a])}function h_(n,t,e){const i=this.cache,s=t.length,r=ao(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qu,r[a])}function u_(n){switch(n){case 5126:return qg;case 35664:return jg;case 35665:return Yg;case 35666:return Kg;case 35674:return $g;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return Qg;case 35667:case 35671:return t_;case 35668:case 35672:return e_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}class d_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}}class f_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u_(e.type)}}class p_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const jo=/(\w+)(\])?(\[|\.)?/g;function Vh(n,t){n.seq.push(t),n.map[t.id]=t}function m_(n,t,e){const i=n.name,s=i.length;for(jo.lastIndex=0;;){const r=jo.exec(i),a=jo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vh(e,c===void 0?new d_(o,n,t):new f_(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new p_(o),Vh(e,h)),e=h}}}class Wa{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);m_(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Wh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const g_=37297;let __=0;function v_(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Xh=new Zt;function x_(n){se._getMatrix(Xh,se.workingColorSpace,n);const t=`mat3( ${Xh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case Ka:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function qh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+v_(n.getShaderSource(t),o)}else return r}function M_(n,t){const e=x_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function y_(n,t){let e;switch(t){case op:e="Linear";break;case lp:e="Reinhard";break;case cp:e="Cineon";break;case hp:e="ACESFilmic";break;case dp:e="AgX";break;case fp:e="Neutral";break;case up:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const La=new K;function b_(){se.getLuminanceCoefficients(La);const n=La.x.toFixed(4),t=La.y.toFixed(4),e=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function E_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function w_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Nr(n){return n!==""}function jh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(n){return n.replace(T_,R_)}const A_=new Map;function R_(n,t){let e=Jt[t];if(e===void 0){const i=A_.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return jl(e)}const C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(n){return n.replace(C_,P_)}function P_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $h(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function L_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Eu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===io?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function D_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qs:case tr:t="ENVMAP_TYPE_CUBE";break;case so:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===tr&&(t="ENVMAP_MODE_REFRACTION"),t}function U_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case lc:t="ENVMAP_BLENDING_MULTIPLY";break;case rp:t="ENVMAP_BLENDING_MIX";break;case ap:t="ENVMAP_BLENDING_ADD";break}return t}function N_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function O_(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=L_(e),c=D_(e),u=I_(e),h=U_(e),m=N_(e),p=S_(e),g=E_(r),_=s.createProgram();let f,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),f.length>0&&(f+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),d.length>0&&(d+=`
`)):(f=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),d=[$h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ui?y_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,M_("linearToOutputTexel",e.outputColorSpace),b_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),a=jl(a),a=jh(a,e),a=Yh(a,e),o=jl(o),o=jh(o,e),o=Yh(o,e),a=Kh(a),o=Kh(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,d=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=x+f+a,M=x+d+o,T=Wh(s,s.VERTEX_SHADER,y),R=Wh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,T),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(O){if(n.debug.checkShaderErrors){const F=s.getProgramInfoLog(_)||"",q=s.getShaderInfoLog(T)||"",st=s.getShaderInfoLog(R)||"",G=F.trim(),Y=q.trim(),at=st.trim();let et=!0,pt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(et=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,R);else{const gt=qh(s,T,"vertex"),xt=qh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+G+`
`+gt+`
`+xt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(Y===""||at==="")&&(pt=!1);pt&&(O.diagnostics={runnable:et,programLog:G,vertexShader:{log:Y,prefix:f},fragmentShader:{log:at,prefix:d}})}s.deleteShader(T),s.deleteShader(R),I=new Wa(s,_),E=w_(s,_)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,g_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=__++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=R,this}let F_=0;class B_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new z_(t),e.set(t,i)),i}}class z_{constructor(t){this.id=F_++,this.code=t,this.usedTimes=0}}function H_(n,t,e,i,s,r,a){const o=new Mc,l=new B_,c=new Set,u=[],h=s.logarithmicDepthBuffer,m=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function f(E,w,O,F,q){const st=F.fog,G=q.geometry,Y=E.isMeshStandardMaterial?F.environment:null,at=(E.isMeshStandardMaterial?e:t).get(E.envMap||Y),et=at&&at.mapping===so?at.image.height:null,pt=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const gt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=gt!==void 0?gt.length:0;let Rt=0;G.morphAttributes.position!==void 0&&(Rt=1),G.morphAttributes.normal!==void 0&&(Rt=2),G.morphAttributes.color!==void 0&&(Rt=3);let Dt,vt,V,D;if(pt){const re=Vn[pt];Dt=re.vertexShader,vt=re.fragmentShader}else Dt=E.vertexShader,vt=E.fragmentShader,l.update(E),V=l.getVertexShaderID(E),D=l.getFragmentShaderID(E);const H=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),N=q.isInstancedMesh===!0,W=q.isBatchedMesh===!0,C=!!E.map,S=!!E.matcap,v=!!at,U=!!E.aoMap,z=!!E.lightMap,$=!!E.bumpMap,Z=!!E.normalMap,ot=!!E.displacementMap,B=!!E.emissiveMap,J=!!E.metalnessMap,lt=!!E.roughnessMap,ft=E.anisotropy>0,P=E.clearcoat>0,b=E.dispersion>0,X=E.iridescence>0,Q=E.sheen>0,ct=E.transmission>0,k=ft&&!!E.anisotropyMap,nt=P&&!!E.clearcoatMap,ht=P&&!!E.clearcoatNormalMap,Mt=P&&!!E.clearcoatRoughnessMap,bt=X&&!!E.iridescenceMap,mt=X&&!!E.iridescenceThicknessMap,Tt=Q&&!!E.sheenColorMap,Vt=Q&&!!E.sheenRoughnessMap,Bt=!!E.specularMap,Ct=!!E.specularColorMap,Xt=!!E.specularIntensityMap,j=ct&&!!E.transmissionMap,St=ct&&!!E.thicknessMap,wt=!!E.gradientMap,It=!!E.alphaMap,yt=E.alphaTest>0,_t=!!E.alphaHash,Ft=!!E.extensions;let Kt=Ui;E.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Kt=n.toneMapping);const fe={shaderID:pt,shaderType:E.type,shaderName:E.name,vertexShader:Dt,fragmentShader:vt,defines:E.defines,customVertexShaderID:V,customFragmentShaderID:D,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:W,batchingColor:W&&q._colorsTexture!==null,instancing:N,instancingColor:N&&q.instanceColor!==null,instancingMorph:N&&q.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:nr,alphaToCoverage:!!E.alphaToCoverage,map:C,matcap:S,envMap:v,envMapMode:v&&at.mapping,envMapCubeUVHeight:et,aoMap:U,lightMap:z,bumpMap:$,normalMap:Z,displacementMap:m&&ot,emissiveMap:B,normalMapObjectSpace:Z&&E.normalMapType===_p,normalMapTangentSpace:Z&&E.normalMapType===mc,metalnessMap:J,roughnessMap:lt,anisotropy:ft,anisotropyMap:k,clearcoat:P,clearcoatMap:nt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Mt,dispersion:b,iridescence:X,iridescenceMap:bt,iridescenceThicknessMap:mt,sheen:Q,sheenColorMap:Tt,sheenRoughnessMap:Vt,specularMap:Bt,specularColorMap:Ct,specularIntensityMap:Xt,transmission:ct,transmissionMap:j,thicknessMap:St,gradientMap:wt,opaque:E.transparent===!1&&E.blending===Ys&&E.alphaToCoverage===!1,alphaMap:It,alphaTest:yt,alphaHash:_t,combine:E.combine,mapUv:C&&_(E.map.channel),aoMapUv:U&&_(E.aoMap.channel),lightMapUv:z&&_(E.lightMap.channel),bumpMapUv:$&&_(E.bumpMap.channel),normalMapUv:Z&&_(E.normalMap.channel),displacementMapUv:ot&&_(E.displacementMap.channel),emissiveMapUv:B&&_(E.emissiveMap.channel),metalnessMapUv:J&&_(E.metalnessMap.channel),roughnessMapUv:lt&&_(E.roughnessMap.channel),anisotropyMapUv:k&&_(E.anisotropyMap.channel),clearcoatMapUv:nt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:ht&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&_(E.sheenRoughnessMap.channel),specularMapUv:Bt&&_(E.specularMap.channel),specularColorMapUv:Ct&&_(E.specularColorMap.channel),specularIntensityMapUv:Xt&&_(E.specularIntensityMap.channel),transmissionMapUv:j&&_(E.transmissionMap.channel),thicknessMapUv:St&&_(E.thicknessMap.channel),alphaMapUv:It&&_(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Z||ft),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!G.attributes.uv&&(C||It),fog:!!st,useFog:E.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:rt,skinning:q.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Rt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:C&&E.map.isVideoTexture===!0&&se.getTransfer(E.map.colorSpace)===ce,decodeVideoTextureEmissive:B&&E.emissiveMap.isVideoTexture===!0&&se.getTransfer(E.emissiveMap.colorSpace)===ce,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===pn,flipSided:E.side===ln,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ft&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&E.extensions.multiDraw===!0||W)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function d(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const O in E.defines)w.push(O),w.push(E.defines[O]);return E.isRawShaderMaterial===!1&&(x(w,E),y(w,E),w.push(n.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function x(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function y(E,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),E.push(o.mask)}function M(E){const w=g[E.type];let O;if(w){const F=Vn[w];O=om.clone(F.uniforms)}else O=E.uniforms;return O}function T(E,w){let O;for(let F=0,q=u.length;F<q;F++){const st=u[F];if(st.cacheKey===w){O=st,++O.usedTimes;break}}return O===void 0&&(O=new O_(n,w,E,r),u.push(O)),O}function R(E){if(--E.usedTimes===0){const w=u.indexOf(E);u[w]=u[u.length-1],u.pop(),E.destroy()}}function A(E){l.remove(E)}function I(){l.dispose()}return{getParameters:f,getProgramCacheKey:d,getUniforms:M,acquireProgram:T,releaseProgram:R,releaseShaderCache:A,programs:u,dispose:I}}function k_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function G_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Zh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Jh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h,m,p,g,_,f){let d=n[t];return d===void 0?(d={id:h.id,object:h,geometry:m,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:f},n[t]=d):(d.id=h.id,d.object=h,d.geometry=m,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=_,d.group=f),t++,d}function o(h,m,p,g,_,f){const d=a(h,m,p,g,_,f);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(h,m,p,g,_,f){const d=a(h,m,p,g,_,f);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(h,m){e.length>1&&e.sort(h||G_),i.length>1&&i.sort(m||Zh),s.length>1&&s.sort(m||Zh)}function u(){for(let h=t,m=n.length;h<m;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function V_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Jh,n.set(i,[a])):s>=r.length?(a=new Jh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function W_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new Qt};break;case"SpotLight":e={position:new K,direction:new K,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new K,halfWidth:new K,halfHeight:new K};break}return n[t.id]=e,e}}}function X_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let q_=0;function j_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Y_(n){const t=new W_,e=X_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new K);const s=new K,r=new _e,a=new _e;function o(c){let u=0,h=0,m=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,g=0,_=0,f=0,d=0,x=0,y=0,M=0,T=0,R=0,A=0;c.sort(j_);for(let E=0,w=c.length;E<w;E++){const O=c[E],F=O.color,q=O.intensity,st=O.distance,G=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)u+=F.r*q,h+=F.g*q,m+=F.b*q;else if(O.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(O.sh.coefficients[Y],q);A++}else if(O.isDirectionalLight){const Y=t.get(O);if(Y.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const at=O.shadow,et=e.get(O);et.shadowIntensity=at.intensity,et.shadowBias=at.bias,et.shadowNormalBias=at.normalBias,et.shadowRadius=at.radius,et.shadowMapSize=at.mapSize,i.directionalShadow[p]=et,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=O.shadow.matrix,x++}i.directional[p]=Y,p++}else if(O.isSpotLight){const Y=t.get(O);Y.position.setFromMatrixPosition(O.matrixWorld),Y.color.copy(F).multiplyScalar(q),Y.distance=st,Y.coneCos=Math.cos(O.angle),Y.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),Y.decay=O.decay,i.spot[_]=Y;const at=O.shadow;if(O.map&&(i.spotLightMap[T]=O.map,T++,at.updateMatrices(O),O.castShadow&&R++),i.spotLightMatrix[_]=at.matrix,O.castShadow){const et=e.get(O);et.shadowIntensity=at.intensity,et.shadowBias=at.bias,et.shadowNormalBias=at.normalBias,et.shadowRadius=at.radius,et.shadowMapSize=at.mapSize,i.spotShadow[_]=et,i.spotShadowMap[_]=G,M++}_++}else if(O.isRectAreaLight){const Y=t.get(O);Y.color.copy(F).multiplyScalar(q),Y.halfWidth.set(O.width*.5,0,0),Y.halfHeight.set(0,O.height*.5,0),i.rectArea[f]=Y,f++}else if(O.isPointLight){const Y=t.get(O);if(Y.color.copy(O.color).multiplyScalar(O.intensity),Y.distance=O.distance,Y.decay=O.decay,O.castShadow){const at=O.shadow,et=e.get(O);et.shadowIntensity=at.intensity,et.shadowBias=at.bias,et.shadowNormalBias=at.normalBias,et.shadowRadius=at.radius,et.shadowMapSize=at.mapSize,et.shadowCameraNear=at.camera.near,et.shadowCameraFar=at.camera.far,i.pointShadow[g]=et,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=O.shadow.matrix,y++}i.point[g]=Y,g++}else if(O.isHemisphereLight){const Y=t.get(O);Y.skyColor.copy(O.color).multiplyScalar(q),Y.groundColor.copy(O.groundColor).multiplyScalar(q),i.hemi[d]=Y,d++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=m;const I=i.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==f||I.hemiLength!==d||I.numDirectionalShadows!==x||I.numPointShadows!==y||I.numSpotShadows!==M||I.numSpotMaps!==T||I.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=f,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+T-R,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=_,I.rectAreaLength=f,I.hemiLength=d,I.numDirectionalShadows=x,I.numPointShadows=y,I.numSpotShadows=M,I.numSpotMaps=T,I.numLightProbes=A,i.version=q_++)}function l(c,u){let h=0,m=0,p=0,g=0,_=0;const f=u.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){const y=c[d];if(y.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),h++}else if(y.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),p++}else if(y.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const M=i.point[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:i}}function Qh(n){const t=new Y_(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function K_(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Qh(n),t.set(s,[o])):r>=a.length?(o=new Qh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const $_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`;function J_(n,t,e){let i=new bc;const s=new zt,r=new zt,a=new ue,o=new vm({depthPacking:gp}),l=new xm,c={},u=e.maxTextureSize,h={[Fi]:ln,[ln]:Fi,[pn]:pn},m=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:$_,fragmentShader:Z_}),p=m.clone();p.defines.HORIZONTAL_PASS=1;const g=new nn;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ee(g,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eu;let d=this.type;this.render=function(R,A,I){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||R.length===0)return;const E=n.getRenderTarget(),w=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ii),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const q=d!==oi&&this.type===oi,st=d===oi&&this.type!==oi;for(let G=0,Y=R.length;G<Y;G++){const at=R[G],et=at.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);const pt=et.getFrameExtents();if(s.multiply(pt),r.copy(et.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/pt.x),s.x=r.x*pt.x,et.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/pt.y),s.y=r.y*pt.y,et.mapSize.y=r.y)),et.map===null||q===!0||st===!0){const xt=this.type!==oi?{minFilter:Bn,magFilter:Bn}:{};et.map!==null&&et.map.dispose(),et.map=new ls(s.x,s.y,xt),et.map.texture.name=at.name+".shadowMap",et.camera.updateProjectionMatrix()}n.setRenderTarget(et.map),n.clear();const gt=et.getViewportCount();for(let xt=0;xt<gt;xt++){const Rt=et.getViewport(xt);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),F.viewport(a),et.updateMatrices(at,xt),i=et.getFrustum(),M(A,I,et.camera,at,this.type)}et.isPointLightShadow!==!0&&this.type===oi&&x(et,I),et.needsUpdate=!1}d=this.type,f.needsUpdate=!1,n.setRenderTarget(E,w,O)};function x(R,A){const I=t.update(_);m.defines.VSM_SAMPLES!==R.blurSamples&&(m.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ls(s.x,s.y)),m.uniforms.shadow_pass.value=R.map.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(A,null,I,m,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(A,null,I,p,_,null)}function y(R,A,I,E){let w=null;const O=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)w=O;else if(w=I.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const F=w.uuid,q=A.uuid;let st=c[F];st===void 0&&(st={},c[F]=st);let G=st[q];G===void 0&&(G=w.clone(),st[q]=G,A.addEventListener("dispose",T)),w=G}if(w.visible=A.visible,w.wireframe=A.wireframe,E===oi?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:h[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const F=n.properties.get(w);F.light=I}return w}function M(R,A,I,E,w){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&w===oi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const q=t.update(R),st=R.material;if(Array.isArray(st)){const G=q.groups;for(let Y=0,at=G.length;Y<at;Y++){const et=G[Y],pt=st[et.materialIndex];if(pt&&pt.visible){const gt=y(R,pt,E,w);R.onBeforeShadow(n,R,A,I,q,gt,et),n.renderBufferDirect(I,null,q,gt,R,et),R.onAfterShadow(n,R,A,I,q,gt,et)}}}else if(st.visible){const G=y(R,st,E,w);R.onBeforeShadow(n,R,A,I,q,G,null),n.renderBufferDirect(I,null,q,G,R,null),R.onAfterShadow(n,R,A,I,q,G,null)}}const F=R.children;for(let q=0,st=F.length;q<st;q++)M(F[q],A,I,E,w)}function T(R){R.target.removeEventListener("dispose",T);for(const I in c){const E=c[I],w=R.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const Q_={[ol]:ll,[cl]:dl,[hl]:fl,[Js]:ul,[ll]:ol,[dl]:cl,[fl]:hl,[ul]:Js};function t2(n,t){function e(){let j=!1;const St=new ue;let wt=null;const It=new ue(0,0,0,0);return{setMask:function(yt){wt!==yt&&!j&&(n.colorMask(yt,yt,yt,yt),wt=yt)},setLocked:function(yt){j=yt},setClear:function(yt,_t,Ft,Kt,fe){fe===!0&&(yt*=Kt,_t*=Kt,Ft*=Kt),St.set(yt,_t,Ft,Kt),It.equals(St)===!1&&(n.clearColor(yt,_t,Ft,Kt),It.copy(St))},reset:function(){j=!1,wt=null,It.set(-1,0,0,0)}}}function i(){let j=!1,St=!1,wt=null,It=null,yt=null;return{setReversed:function(_t){if(St!==_t){const Ft=t.get("EXT_clip_control");_t?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),St=_t;const Kt=yt;yt=null,this.setClear(Kt)}},getReversed:function(){return St},setTest:function(_t){_t?H(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(_t){wt!==_t&&!j&&(n.depthMask(_t),wt=_t)},setFunc:function(_t){if(St&&(_t=Q_[_t]),It!==_t){switch(_t){case ol:n.depthFunc(n.NEVER);break;case ll:n.depthFunc(n.ALWAYS);break;case cl:n.depthFunc(n.LESS);break;case Js:n.depthFunc(n.LEQUAL);break;case hl:n.depthFunc(n.EQUAL);break;case ul:n.depthFunc(n.GEQUAL);break;case dl:n.depthFunc(n.GREATER);break;case fl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=_t}},setLocked:function(_t){j=_t},setClear:function(_t){yt!==_t&&(St&&(_t=1-_t),n.clearDepth(_t),yt=_t)},reset:function(){j=!1,wt=null,It=null,yt=null,St=!1}}}function s(){let j=!1,St=null,wt=null,It=null,yt=null,_t=null,Ft=null,Kt=null,fe=null;return{setTest:function(re){j||(re?H(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(re){St!==re&&!j&&(n.stencilMask(re),St=re)},setFunc:function(re,Zn,Hn){(wt!==re||It!==Zn||yt!==Hn)&&(n.stencilFunc(re,Zn,Hn),wt=re,It=Zn,yt=Hn)},setOp:function(re,Zn,Hn){(_t!==re||Ft!==Zn||Kt!==Hn)&&(n.stencilOp(re,Zn,Hn),_t=re,Ft=Zn,Kt=Hn)},setLocked:function(re){j=re},setClear:function(re){fe!==re&&(n.clearStencil(re),fe=re)},reset:function(){j=!1,St=null,wt=null,It=null,yt=null,_t=null,Ft=null,Kt=null,fe=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},m=new WeakMap,p=[],g=null,_=!1,f=null,d=null,x=null,y=null,M=null,T=null,R=null,A=new Qt(0,0,0),I=0,E=!1,w=null,O=null,F=null,q=null,st=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,at=0;const et=n.getParameter(n.VERSION);et.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(et)[1]),Y=at>=1):et.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),Y=at>=2);let pt=null,gt={};const xt=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),Dt=new ue().fromArray(xt),vt=new ue().fromArray(Rt);function V(j,St,wt,It){const yt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(j,_t),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<wt;Ft++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(St,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(St+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return _t}const D={};D[n.TEXTURE_2D]=V(n.TEXTURE_2D,n.TEXTURE_2D,1),D[n.TEXTURE_CUBE_MAP]=V(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[n.TEXTURE_2D_ARRAY]=V(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),D[n.TEXTURE_3D]=V(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(n.DEPTH_TEST),a.setFunc(Js),$(!1),Z(Jc),H(n.CULL_FACE),U(Ii);function H(j){u[j]!==!0&&(n.enable(j),u[j]=!0)}function rt(j){u[j]!==!1&&(n.disable(j),u[j]=!1)}function N(j,St){return h[j]!==St?(n.bindFramebuffer(j,St),h[j]=St,j===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=St),j===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=St),!0):!1}function W(j,St){let wt=p,It=!1;if(j){wt=m.get(St),wt===void 0&&(wt=[],m.set(St,wt));const yt=j.textures;if(wt.length!==yt.length||wt[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Ft=yt.length;_t<Ft;_t++)wt[_t]=n.COLOR_ATTACHMENT0+_t;wt.length=yt.length,It=!0}}else wt[0]!==n.BACK&&(wt[0]=n.BACK,It=!0);It&&n.drawBuffers(wt)}function C(j){return g!==j?(n.useProgram(j),g=j,!0):!1}const S={[ts]:n.FUNC_ADD,[Gf]:n.FUNC_SUBTRACT,[Vf]:n.FUNC_REVERSE_SUBTRACT};S[Wf]=n.MIN,S[Xf]=n.MAX;const v={[qf]:n.ZERO,[jf]:n.ONE,[Yf]:n.SRC_COLOR,[rl]:n.SRC_ALPHA,[tp]:n.SRC_ALPHA_SATURATE,[Jf]:n.DST_COLOR,[$f]:n.DST_ALPHA,[Kf]:n.ONE_MINUS_SRC_COLOR,[al]:n.ONE_MINUS_SRC_ALPHA,[Qf]:n.ONE_MINUS_DST_COLOR,[Zf]:n.ONE_MINUS_DST_ALPHA,[ep]:n.CONSTANT_COLOR,[np]:n.ONE_MINUS_CONSTANT_COLOR,[ip]:n.CONSTANT_ALPHA,[sp]:n.ONE_MINUS_CONSTANT_ALPHA};function U(j,St,wt,It,yt,_t,Ft,Kt,fe,re){if(j===Ii){_===!0&&(rt(n.BLEND),_=!1);return}if(_===!1&&(H(n.BLEND),_=!0),j!==kf){if(j!==f||re!==E){if((d!==ts||M!==ts)&&(n.blendEquation(n.FUNC_ADD),d=ts,M=ts),re)switch(j){case Ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFunc(n.ONE,n.ONE);break;case Qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case th:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}x=null,y=null,T=null,R=null,A.set(0,0,0),I=0,f=j,E=re}return}yt=yt||St,_t=_t||wt,Ft=Ft||It,(St!==d||yt!==M)&&(n.blendEquationSeparate(S[St],S[yt]),d=St,M=yt),(wt!==x||It!==y||_t!==T||Ft!==R)&&(n.blendFuncSeparate(v[wt],v[It],v[_t],v[Ft]),x=wt,y=It,T=_t,R=Ft),(Kt.equals(A)===!1||fe!==I)&&(n.blendColor(Kt.r,Kt.g,Kt.b,fe),A.copy(Kt),I=fe),f=j,E=!1}function z(j,St){j.side===pn?rt(n.CULL_FACE):H(n.CULL_FACE);let wt=j.side===ln;St&&(wt=!wt),$(wt),j.blending===Ys&&j.transparent===!1?U(Ii):U(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),a.setFunc(j.depthFunc),a.setTest(j.depthTest),a.setMask(j.depthWrite),r.setMask(j.colorWrite);const It=j.stencilWrite;o.setTest(It),It&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),B(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(j){w!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),w=j)}function Z(j){j!==zf?(H(n.CULL_FACE),j!==O&&(j===Jc?n.cullFace(n.BACK):j===Hf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),O=j}function ot(j){j!==F&&(Y&&n.lineWidth(j),F=j)}function B(j,St,wt){j?(H(n.POLYGON_OFFSET_FILL),(q!==St||st!==wt)&&(n.polygonOffset(St,wt),q=St,st=wt)):rt(n.POLYGON_OFFSET_FILL)}function J(j){j?H(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function lt(j){j===void 0&&(j=n.TEXTURE0+G-1),pt!==j&&(n.activeTexture(j),pt=j)}function ft(j,St,wt){wt===void 0&&(pt===null?wt=n.TEXTURE0+G-1:wt=pt);let It=gt[wt];It===void 0&&(It={type:void 0,texture:void 0},gt[wt]=It),(It.type!==j||It.texture!==St)&&(pt!==wt&&(n.activeTexture(wt),pt=wt),n.bindTexture(j,St||D[j]),It.type=j,It.texture=St)}function P(){const j=gt[pt];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q(){try{n.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ct(){try{n.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function k(){try{n.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function nt(){try{n.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ht(){try{n.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Mt(){try{n.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function bt(){try{n.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function mt(){try{n.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Tt(j){Dt.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),Dt.copy(j))}function Vt(j){vt.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),vt.copy(j))}function Bt(j,St){let wt=c.get(St);wt===void 0&&(wt=new WeakMap,c.set(St,wt));let It=wt.get(j);It===void 0&&(It=n.getUniformBlockIndex(St,j.name),wt.set(j,It))}function Ct(j,St){const It=c.get(St).get(j);l.get(St)!==It&&(n.uniformBlockBinding(St,It,j.__bindingPointIndex),l.set(St,It))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},pt=null,gt={},h={},m=new WeakMap,p=[],g=null,_=!1,f=null,d=null,x=null,y=null,M=null,T=null,R=null,A=new Qt(0,0,0),I=0,E=!1,w=null,O=null,F=null,q=null,st=null,Dt.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:rt,bindFramebuffer:N,drawBuffers:W,useProgram:C,setBlending:U,setMaterial:z,setFlipSided:$,setCullFace:Z,setLineWidth:ot,setPolygonOffset:B,setScissorTest:J,activeTexture:lt,bindTexture:ft,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:X,texImage2D:bt,texImage3D:mt,updateUBOMapping:Bt,uniformBlockBinding:Ct,texStorage2D:ht,texStorage3D:Mt,texSubImage2D:Q,texSubImage3D:ct,compressedTexSubImage2D:k,compressedTexSubImage3D:nt,scissor:Tt,viewport:Vt,reset:Xt}}function e2(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,u=new WeakMap;let h;const m=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return p?new OffscreenCanvas(P,b):jr("canvas")}function _(P,b,X){let Q=1;const ct=ft(P);if((ct.width>X||ct.height>X)&&(Q=X/Math.max(ct.width,ct.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const k=Math.floor(Q*ct.width),nt=Math.floor(Q*ct.height);h===void 0&&(h=g(k,nt));const ht=b?g(k,nt):h;return ht.width=k,ht.height=nt,ht.getContext("2d").drawImage(P,0,0,k,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+k+"x"+nt+")."),ht}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function f(P){return P.generateMipmaps}function d(P){n.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,b,X,Q,ct=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let k=b;if(b===n.RED&&(X===n.FLOAT&&(k=n.R32F),X===n.HALF_FLOAT&&(k=n.R16F),X===n.UNSIGNED_BYTE&&(k=n.R8)),b===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(k=n.R8UI),X===n.UNSIGNED_SHORT&&(k=n.R16UI),X===n.UNSIGNED_INT&&(k=n.R32UI),X===n.BYTE&&(k=n.R8I),X===n.SHORT&&(k=n.R16I),X===n.INT&&(k=n.R32I)),b===n.RG&&(X===n.FLOAT&&(k=n.RG32F),X===n.HALF_FLOAT&&(k=n.RG16F),X===n.UNSIGNED_BYTE&&(k=n.RG8)),b===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(k=n.RG8UI),X===n.UNSIGNED_SHORT&&(k=n.RG16UI),X===n.UNSIGNED_INT&&(k=n.RG32UI),X===n.BYTE&&(k=n.RG8I),X===n.SHORT&&(k=n.RG16I),X===n.INT&&(k=n.RG32I)),b===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(k=n.RGB8UI),X===n.UNSIGNED_SHORT&&(k=n.RGB16UI),X===n.UNSIGNED_INT&&(k=n.RGB32UI),X===n.BYTE&&(k=n.RGB8I),X===n.SHORT&&(k=n.RGB16I),X===n.INT&&(k=n.RGB32I)),b===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),X===n.UNSIGNED_INT&&(k=n.RGBA32UI),X===n.BYTE&&(k=n.RGBA8I),X===n.SHORT&&(k=n.RGBA16I),X===n.INT&&(k=n.RGBA32I)),b===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(k=n.R11F_G11F_B10F)),b===n.RGBA){const nt=ct?Ka:se.getTransfer(Q);X===n.FLOAT&&(k=n.RGBA32F),X===n.HALF_FLOAT&&(k=n.RGBA16F),X===n.UNSIGNED_BYTE&&(k=nt===ce?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return(k===n.R16F||k===n.R32F||k===n.RG16F||k===n.RG32F||k===n.RGBA16F||k===n.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function M(P,b){let X;return P?b===null||b===as||b===Vr?X=n.DEPTH24_STENCIL8:b===fi?X=n.DEPTH32F_STENCIL8:b===Gr&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===as||b===Vr?X=n.DEPTH_COMPONENT24:b===fi?X=n.DEPTH_COMPONENT32F:b===Gr&&(X=n.DEPTH_COMPONENT16),X}function T(P,b){return f(P)===!0||P.isFramebufferTexture&&P.minFilter!==Bn&&P.minFilter!==Xn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function R(P){const b=P.target;b.removeEventListener("dispose",R),I(b),b.isVideoTexture&&u.delete(b)}function A(P){const b=P.target;b.removeEventListener("dispose",A),w(b)}function I(P){const b=i.get(P);if(b.__webglInit===void 0)return;const X=P.source,Q=m.get(X);if(Q){const ct=Q[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&E(P),Object.keys(Q).length===0&&m.delete(X)}i.remove(P)}function E(P){const b=i.get(P);n.deleteTexture(b.__webglTexture);const X=P.source,Q=m.get(X);delete Q[b.__cacheKey],a.memory.textures--}function w(P){const b=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let ct=0;ct<b.__webglFramebuffer[Q].length;ct++)n.deleteFramebuffer(b.__webglFramebuffer[Q][ct]);else n.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[Q]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const X=P.textures;for(let Q=0,ct=X.length;Q<ct;Q++){const k=i.get(X[Q]);k.__webglTexture&&(n.deleteTexture(k.__webglTexture),a.memory.textures--),i.remove(X[Q])}i.remove(P)}let O=0;function F(){O=0}function q(){const P=O;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),O+=1,P}function st(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function G(P,b){const X=i.get(P);if(P.isVideoTexture&&J(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(X,P,b);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+b)}function Y(P,b){const X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){D(X,P,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+b)}function at(P,b){const X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){D(X,P,b);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+b)}function et(P,b){const X=i.get(P);if(P.version>0&&X.__version!==P.version){H(X,P,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+b)}const pt={[er]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[gl]:n.MIRRORED_REPEAT},gt={[Bn]:n.NEAREST,[pp]:n.NEAREST_MIPMAP_NEAREST,[la]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[mo]:n.LINEAR_MIPMAP_NEAREST,[is]:n.LINEAR_MIPMAP_LINEAR},xt={[vp]:n.NEVER,[Ep]:n.ALWAYS,[xp]:n.LESS,[Uu]:n.LEQUAL,[Mp]:n.EQUAL,[Sp]:n.GEQUAL,[yp]:n.GREATER,[bp]:n.NOTEQUAL};function Rt(P,b){if(b.type===fi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Xn||b.magFilter===mo||b.magFilter===la||b.magFilter===is||b.minFilter===Xn||b.minFilter===mo||b.minFilter===la||b.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,pt[b.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,pt[b.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,pt[b.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,gt[b.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,gt[b.minFilter]),b.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,xt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Bn||b.minFilter!==la&&b.minFilter!==is||b.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Dt(P,b){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",R));const Q=b.source;let ct=m.get(Q);ct===void 0&&(ct={},m.set(Q,ct));const k=st(b);if(k!==P.__cacheKey){ct[k]===void 0&&(ct[k]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ct[k].usedTimes++;const nt=ct[P.__cacheKey];nt!==void 0&&(ct[P.__cacheKey].usedTimes--,nt.usedTimes===0&&E(b)),P.__cacheKey=k,P.__webglTexture=ct[k].texture}return X}function vt(P,b,X){return Math.floor(Math.floor(P/X)/b)}function V(P,b,X,Q){const k=P.updateRanges;if(k.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,X,Q,b.data);else{k.sort((mt,Tt)=>mt.start-Tt.start);let nt=0;for(let mt=1;mt<k.length;mt++){const Tt=k[nt],Vt=k[mt],Bt=Tt.start+Tt.count,Ct=vt(Vt.start,b.width,4),Xt=vt(Tt.start,b.width,4);Vt.start<=Bt+1&&Ct===Xt&&vt(Vt.start+Vt.count-1,b.width,4)===Ct?Tt.count=Math.max(Tt.count,Vt.start+Vt.count-Tt.start):(++nt,k[nt]=Vt)}k.length=nt+1;const ht=n.getParameter(n.UNPACK_ROW_LENGTH),Mt=n.getParameter(n.UNPACK_SKIP_PIXELS),bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let mt=0,Tt=k.length;mt<Tt;mt++){const Vt=k[mt],Bt=Math.floor(Vt.start/4),Ct=Math.ceil(Vt.count/4),Xt=Bt%b.width,j=Math.floor(Bt/b.width),St=Ct,wt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,j),e.texSubImage2D(n.TEXTURE_2D,0,Xt,j,St,wt,X,Q,b.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,bt)}}function D(P,b,X){let Q=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Q=n.TEXTURE_3D);const ct=Dt(P,b),k=b.source;e.bindTexture(Q,P.__webglTexture,n.TEXTURE0+X);const nt=i.get(k);if(k.version!==nt.__version||ct===!0){e.activeTexture(n.TEXTURE0+X);const ht=se.getPrimaries(se.workingColorSpace),Mt=b.colorSpace===Pi?null:se.getPrimaries(b.colorSpace),bt=b.colorSpace===Pi||ht===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let mt=_(b.image,!1,s.maxTextureSize);mt=lt(b,mt);const Tt=r.convert(b.format,b.colorSpace),Vt=r.convert(b.type);let Bt=y(b.internalFormat,Tt,Vt,b.colorSpace,b.isVideoTexture);Rt(Q,b);let Ct;const Xt=b.mipmaps,j=b.isVideoTexture!==!0,St=nt.__version===void 0||ct===!0,wt=k.dataReady,It=T(b,mt);if(b.isDepthTexture)Bt=M(b.format===Xr,b.type),St&&(j?e.texStorage2D(n.TEXTURE_2D,1,Bt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Bt,mt.width,mt.height,0,Tt,Vt,null));else if(b.isDataTexture)if(Xt.length>0){j&&St&&e.texStorage2D(n.TEXTURE_2D,It,Bt,Xt[0].width,Xt[0].height);for(let yt=0,_t=Xt.length;yt<_t;yt++)Ct=Xt[yt],j?wt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Ct.width,Ct.height,Tt,Vt,Ct.data):e.texImage2D(n.TEXTURE_2D,yt,Bt,Ct.width,Ct.height,0,Tt,Vt,Ct.data);b.generateMipmaps=!1}else j?(St&&e.texStorage2D(n.TEXTURE_2D,It,Bt,mt.width,mt.height),wt&&V(b,mt,Tt,Vt)):e.texImage2D(n.TEXTURE_2D,0,Bt,mt.width,mt.height,0,Tt,Vt,mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){j&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Bt,Xt[0].width,Xt[0].height,mt.depth);for(let yt=0,_t=Xt.length;yt<_t;yt++)if(Ct=Xt[yt],b.format!==Fn)if(Tt!==null)if(j){if(wt)if(b.layerUpdates.size>0){const Ft=Ch(Ct.width,Ct.height,b.format,b.type);for(const Kt of b.layerUpdates){const fe=Ct.data.subarray(Kt*Ft/Ct.data.BYTES_PER_ELEMENT,(Kt+1)*Ft/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,Kt,Ct.width,Ct.height,1,Tt,fe)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Ct.width,Ct.height,mt.depth,Tt,Ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,Bt,Ct.width,Ct.height,mt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Ct.width,Ct.height,mt.depth,Tt,Vt,Ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,Bt,Ct.width,Ct.height,mt.depth,0,Tt,Vt,Ct.data)}else{j&&St&&e.texStorage2D(n.TEXTURE_2D,It,Bt,Xt[0].width,Xt[0].height);for(let yt=0,_t=Xt.length;yt<_t;yt++)Ct=Xt[yt],b.format!==Fn?Tt!==null?j?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,Ct.width,Ct.height,Tt,Ct.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,Bt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?wt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Ct.width,Ct.height,Tt,Vt,Ct.data):e.texImage2D(n.TEXTURE_2D,yt,Bt,Ct.width,Ct.height,0,Tt,Vt,Ct.data)}else if(b.isDataArrayTexture)if(j){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Bt,mt.width,mt.height,mt.depth),wt)if(b.layerUpdates.size>0){const yt=Ch(mt.width,mt.height,b.format,b.type);for(const _t of b.layerUpdates){const Ft=mt.data.subarray(_t*yt/mt.data.BYTES_PER_ELEMENT,(_t+1)*yt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_t,mt.width,mt.height,1,Tt,Vt,Ft)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Vt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,mt.width,mt.height,mt.depth,0,Tt,Vt,mt.data);else if(b.isData3DTexture)j?(St&&e.texStorage3D(n.TEXTURE_3D,It,Bt,mt.width,mt.height,mt.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Vt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,mt.width,mt.height,mt.depth,0,Tt,Vt,mt.data);else if(b.isFramebufferTexture){if(St)if(j)e.texStorage2D(n.TEXTURE_2D,It,Bt,mt.width,mt.height);else{let yt=mt.width,_t=mt.height;for(let Ft=0;Ft<It;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,Bt,yt,_t,0,Tt,Vt,null),yt>>=1,_t>>=1}}else if(Xt.length>0){if(j&&St){const yt=ft(Xt[0]);e.texStorage2D(n.TEXTURE_2D,It,Bt,yt.width,yt.height)}for(let yt=0,_t=Xt.length;yt<_t;yt++)Ct=Xt[yt],j?wt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Tt,Vt,Ct):e.texImage2D(n.TEXTURE_2D,yt,Bt,Tt,Vt,Ct);b.generateMipmaps=!1}else if(j){if(St){const yt=ft(mt);e.texStorage2D(n.TEXTURE_2D,It,Bt,yt.width,yt.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Vt,mt)}else e.texImage2D(n.TEXTURE_2D,0,Bt,Tt,Vt,mt);f(b)&&d(Q),nt.__version=k.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function H(P,b,X){if(b.image.length!==6)return;const Q=Dt(P,b),ct=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+X);const k=i.get(ct);if(ct.version!==k.__version||Q===!0){e.activeTexture(n.TEXTURE0+X);const nt=se.getPrimaries(se.workingColorSpace),ht=b.colorSpace===Pi?null:se.getPrimaries(b.colorSpace),Mt=b.colorSpace===Pi||nt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const bt=b.isCompressedTexture||b.image[0].isCompressedTexture,mt=b.image[0]&&b.image[0].isDataTexture,Tt=[];for(let _t=0;_t<6;_t++)!bt&&!mt?Tt[_t]=_(b.image[_t],!0,s.maxCubemapSize):Tt[_t]=mt?b.image[_t].image:b.image[_t],Tt[_t]=lt(b,Tt[_t]);const Vt=Tt[0],Bt=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type),Xt=y(b.internalFormat,Bt,Ct,b.colorSpace),j=b.isVideoTexture!==!0,St=k.__version===void 0||Q===!0,wt=ct.dataReady;let It=T(b,Vt);Rt(n.TEXTURE_CUBE_MAP,b);let yt;if(bt){j&&St&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Xt,Vt.width,Vt.height);for(let _t=0;_t<6;_t++){yt=Tt[_t].mipmaps;for(let Ft=0;Ft<yt.length;Ft++){const Kt=yt[Ft];b.format!==Fn?Bt!==null?j?wt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft,0,0,Kt.width,Kt.height,Bt,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft,Xt,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft,0,0,Kt.width,Kt.height,Bt,Ct,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft,Xt,Kt.width,Kt.height,0,Bt,Ct,Kt.data)}}}else{if(yt=b.mipmaps,j&&St){yt.length>0&&It++;const _t=ft(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Xt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(mt){j?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Tt[_t].width,Tt[_t].height,Bt,Ct,Tt[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Xt,Tt[_t].width,Tt[_t].height,0,Bt,Ct,Tt[_t].data);for(let Ft=0;Ft<yt.length;Ft++){const fe=yt[Ft].image[_t].image;j?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft+1,0,0,fe.width,fe.height,Bt,Ct,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft+1,Xt,fe.width,fe.height,0,Bt,Ct,fe.data)}}else{j?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Bt,Ct,Tt[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Xt,Bt,Ct,Tt[_t]);for(let Ft=0;Ft<yt.length;Ft++){const Kt=yt[Ft];j?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft+1,0,0,Bt,Ct,Kt.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft+1,Xt,Bt,Ct,Kt.image[_t])}}}f(b)&&d(n.TEXTURE_CUBE_MAP),k.__version=ct.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function rt(P,b,X,Q,ct,k){const nt=r.convert(X.format,X.colorSpace),ht=r.convert(X.type),Mt=y(X.internalFormat,nt,ht,X.colorSpace),bt=i.get(b),mt=i.get(X);if(mt.__renderTarget=b,!bt.__hasExternalTextures){const Tt=Math.max(1,b.width>>k),Vt=Math.max(1,b.height>>k);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,k,Mt,Tt,Vt,b.depth,0,nt,ht,null):e.texImage2D(ct,k,Mt,Tt,Vt,0,nt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),B(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ct,mt.__webglTexture,0,ot(b)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ct,mt.__webglTexture,k),e.bindFramebuffer(n.FRAMEBUFFER,null)}function N(P,b,X){if(n.bindRenderbuffer(n.RENDERBUFFER,P),b.depthBuffer){const Q=b.depthTexture,ct=Q&&Q.isDepthTexture?Q.type:null,k=M(b.stencilBuffer,ct),nt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=ot(b);B(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,k,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,k,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,k,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,P)}else{const Q=b.textures;for(let ct=0;ct<Q.length;ct++){const k=Q[ct],nt=r.convert(k.format,k.colorSpace),ht=r.convert(k.type),Mt=y(k.internalFormat,nt,ht,k.colorSpace),bt=ot(b);X&&B(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,Mt,b.width,b.height):B(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,Mt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function W(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(b.depthTexture);Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);const ct=Q.__webglTexture,k=ot(b);if(b.depthTexture.format===Wr)B(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0);else if(b.depthTexture.format===Xr)B(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function C(P){const b=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Q){const ct=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Q.removeEventListener("dispose",ct)};Q.addEventListener("dispose",ct),b.__depthDisposeCallback=ct}b.__boundDepthTexture=Q}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const Q=P.texture.mipmaps;Q&&Q.length>0?W(b.__webglFramebuffer[0],P):W(b.__webglFramebuffer,P)}else if(X){b.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Q]),b.__webglDepthbuffer[Q]===void 0)b.__webglDepthbuffer[Q]=n.createRenderbuffer(),N(b.__webglDepthbuffer[Q],P,!1);else{const ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=b.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,k)}}else{const Q=P.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),N(b.__webglDepthbuffer,P,!1);else{const ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,k)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function S(P,b,X){const Q=i.get(P);b!==void 0&&rt(Q.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&C(P)}function v(P){const b=P.texture,X=i.get(P),Q=i.get(b);P.addEventListener("dispose",A);const ct=P.textures,k=P.isWebGLCubeRenderTarget===!0,nt=ct.length>1;if(nt||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=b.version,a.memory.textures++),k){X.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[ht]=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)X.__webglFramebuffer[ht][Mt]=n.createFramebuffer()}else X.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let ht=0;ht<b.mipmaps.length;ht++)X.__webglFramebuffer[ht]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(nt)for(let ht=0,Mt=ct.length;ht<Mt;ht++){const bt=i.get(ct[ht]);bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&B(P)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ht=0;ht<ct.length;ht++){const Mt=ct[ht];X.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ht]);const bt=r.convert(Mt.format,Mt.colorSpace),mt=r.convert(Mt.type),Tt=y(Mt.internalFormat,bt,mt,Mt.colorSpace,P.isXRRenderTarget===!0),Vt=ot(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Tt,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,X.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),N(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(k){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,b);for(let ht=0;ht<6;ht++)if(b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)rt(X.__webglFramebuffer[ht][Mt],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Mt);else rt(X.__webglFramebuffer[ht],P,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);f(b)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){for(let ht=0,Mt=ct.length;ht<Mt;ht++){const bt=ct[ht],mt=i.get(bt);let Tt=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Tt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,mt.__webglTexture),Rt(Tt,bt),rt(X.__webglFramebuffer,P,bt,n.COLOR_ATTACHMENT0+ht,Tt,0),f(bt)&&d(Tt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,Q.__webglTexture),Rt(ht,b),b.mipmaps&&b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)rt(X.__webglFramebuffer[Mt],P,b,n.COLOR_ATTACHMENT0,ht,Mt);else rt(X.__webglFramebuffer,P,b,n.COLOR_ATTACHMENT0,ht,0);f(b)&&d(ht),e.unbindTexture()}P.depthBuffer&&C(P)}function U(P){const b=P.textures;for(let X=0,Q=b.length;X<Q;X++){const ct=b[X];if(f(ct)){const k=x(P),nt=i.get(ct).__webglTexture;e.bindTexture(k,nt),d(k),e.unbindTexture()}}}const z=[],$=[];function Z(P){if(P.samples>0){if(B(P)===!1){const b=P.textures,X=P.width,Q=P.height;let ct=n.COLOR_BUFFER_BIT;const k=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=i.get(P),ht=b.length>1;if(ht)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer);const Mt=P.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,nt.__webglColorRenderbuffer[bt]);const mt=i.get(b[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,X,Q,0,0,X,Q,ct,n.NEAREST),l===!0&&(z.length=0,$.length=0,z.push(n.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(z.push(k),$.push(k),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,z))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,nt.__webglColorRenderbuffer[bt]);const mt=i.get(b[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ot(P){return Math.min(s.maxSamples,P.samples)}function B(P){const b=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function J(P){const b=a.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function lt(P,b){const X=P.colorSpace,Q=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==nr&&X!==Pi&&(se.getTransfer(X)===ce?(Q!==Fn||ct!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function ft(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=Y,this.setTexture3D=at,this.setTextureCube=et,this.rebindTextures=S,this.setupRenderTarget=v,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=C,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=B}function n2(n,t){function e(i,s=Pi){let r;const a=se.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ru)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tu)return n.BYTE;if(i===Au)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===cc)return n.INT;if(i===as)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===na)return n.HALF_FLOAT;if(i===Pu)return n.ALPHA;if(i===Lu)return n.RGB;if(i===Fn)return n.RGBA;if(i===Wr)return n.DEPTH_COMPONENT;if(i===Xr)return n.DEPTH_STENCIL;if(i===Du)return n.RED;if(i===dc)return n.RED_INTEGER;if(i===Iu)return n.RG;if(i===fc)return n.RG_INTEGER;if(i===pc)return n.RGBA_INTEGER;if(i===Ha||i===ka||i===Ga||i===Va)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===vl||i===xl||i===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yl||i===bl||i===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yl||i===bl)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===El||i===wl||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Ll||i===Dl||i===Il||i===Ul||i===Nl||i===Ol||i===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===El)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Al)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ll)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Il)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ol)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bl||i===zl||i===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bl)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kl||i===Gl||i===Vl||i===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const i2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s2=`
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

}`;class r2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new qu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new _i({vertexShader:i2,fragmentShader:s2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a2 extends fs{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,m=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",f=new r2,d={},x=e.getContextAttributes();let y=null,M=null;const T=[],R=[],A=new zt;let I=null;const E=new on;E.viewport=new ue;const w=new on;w.viewport=new ue;const O=[E,w],F=new wm;let q=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let H=T[D];return H===void 0&&(H=new Oo,T[D]=H),H.getTargetRaySpace()},this.getControllerGrip=function(D){let H=T[D];return H===void 0&&(H=new Oo,T[D]=H),H.getGripSpace()},this.getHand=function(D){let H=T[D];return H===void 0&&(H=new Oo,T[D]=H),H.getHandSpace()};function G(D){const H=R.indexOf(D.inputSource);if(H===-1)return;const rt=T[H];rt!==void 0&&(rt.update(D.inputSource,D.frame,c||a),rt.dispatchEvent({type:D.type,data:D.inputSource}))}function Y(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",at);for(let D=0;D<T.length;D++){const H=R[D];H!==null&&(R[D]=null,T[D].disconnect(H))}q=null,st=null,f.reset();for(const D in d)delete d[D];t.setRenderTarget(y),p=null,m=null,h=null,s=null,M=null,V.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",at),x.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,N=null,W=null;x.depth&&(W=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=x.stencil?Xr:Wr,N=x.stencil?Vr:as);const C={colorFormat:e.RGBA8,depthFormat:W,scaleFactor:r};h=this.getBinding(),m=h.createProjectionLayer(C),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),M=new ls(m.textureWidth,m.textureHeight,{format:Fn,type:jn,depthTexture:new Xu(m.textureWidth,m.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{const rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ls(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),V.setContext(s),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function at(D){for(let H=0;H<D.removed.length;H++){const rt=D.removed[H],N=R.indexOf(rt);N>=0&&(R[N]=null,T[N].disconnect(rt))}for(let H=0;H<D.added.length;H++){const rt=D.added[H];let N=R.indexOf(rt);if(N===-1){for(let C=0;C<T.length;C++)if(C>=R.length){R.push(rt),N=C;break}else if(R[C]===null){R[C]=rt,N=C;break}if(N===-1)break}const W=T[N];W&&W.connect(rt)}}const et=new K,pt=new K;function gt(D,H,rt){et.setFromMatrixPosition(H.matrixWorld),pt.setFromMatrixPosition(rt.matrixWorld);const N=et.distanceTo(pt),W=H.projectionMatrix.elements,C=rt.projectionMatrix.elements,S=W[14]/(W[10]-1),v=W[14]/(W[10]+1),U=(W[9]+1)/W[5],z=(W[9]-1)/W[5],$=(W[8]-1)/W[0],Z=(C[8]+1)/C[0],ot=S*$,B=S*Z,J=N/(-$+Z),lt=J*-$;if(H.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(lt),D.translateZ(J),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),W[10]===-1)D.projectionMatrix.copy(H.projectionMatrix),D.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const ft=S+J,P=v+J,b=ot-lt,X=B+(N-lt),Q=U*v/P*ft,ct=z*v/P*ft;D.projectionMatrix.makePerspective(b,X,Q,ct,ft,P),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function xt(D,H){H===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(H.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let H=D.near,rt=D.far;f.texture!==null&&(f.depthNear>0&&(H=f.depthNear),f.depthFar>0&&(rt=f.depthFar)),F.near=w.near=E.near=H,F.far=w.far=E.far=rt,(q!==F.near||st!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),q=F.near,st=F.far),F.layers.mask=D.layers.mask|6,E.layers.mask=F.layers.mask&3,w.layers.mask=F.layers.mask&5;const N=D.parent,W=F.cameras;xt(F,N);for(let C=0;C<W.length;C++)xt(W[C],N);W.length===2?gt(F,E,w):F.projectionMatrix.copy(E.projectionMatrix),Rt(D,F,N)};function Rt(D,H,rt){rt===null?D.matrix.copy(H.matrixWorld):(D.matrix.copy(rt.matrixWorld),D.matrix.invert(),D.matrix.multiply(H.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(H.projectionMatrix),D.projectionMatrixInverse.copy(H.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=qr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(m===null&&p===null))return l},this.setFoveation=function(D){l=D,m!==null&&(m.fixedFoveation=D),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=D)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function(D){return d[D]};let Dt=null;function vt(D,H){if(u=H.getViewerPose(c||a),g=H,u!==null){const rt=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let N=!1;rt.length!==F.cameras.length&&(F.cameras.length=0,N=!0);for(let v=0;v<rt.length;v++){const U=rt[v];let z=null;if(p!==null)z=p.getViewport(U);else{const Z=h.getViewSubImage(m,U);z=Z.viewport,v===0&&(t.setRenderTargetTextures(M,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(M))}let $=O[v];$===void 0&&($=new on,$.layers.enable(v),$.viewport=new ue,O[v]=$),$.matrix.fromArray(U.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(U.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(z.x,z.y,z.width,z.height),v===0&&(F.matrix.copy($.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),N===!0&&F.cameras.push($)}const W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const v=h.getDepthInformation(rt[0]);v&&v.isValid&&v.texture&&f.init(v,s.renderState)}if(W&&W.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let v=0;v<rt.length;v++){const U=rt[v].camera;if(U){let z=d[U];z||(z=new qu,d[U]=z);const $=h.getCameraImage(U);z.sourceTexture=$}}}}for(let rt=0;rt<T.length;rt++){const N=R[rt],W=T[rt];N!==null&&W!==void 0&&W.update(N,H,c||a)}Dt&&Dt(D,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}const V=new Zu;V.setAnimationLoop(vt),this.setAnimationLoop=function(D){Dt=D},this.dispose=function(){}}}const Zi=new zn,o2=new _e;function l2(n,t){function e(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function i(f,d){d.color.getRGB(f.fogColor.value,Hu(n)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,x,y,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(f,d):d.isMeshToonMaterial?(r(f,d),h(f,d)):d.isMeshPhongMaterial?(r(f,d),u(f,d)):d.isMeshStandardMaterial?(r(f,d),m(f,d),d.isMeshPhysicalMaterial&&p(f,d,M)):d.isMeshMatcapMaterial?(r(f,d),g(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),_(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(a(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?l(f,d,x,y):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,e(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===ln&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,e(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===ln&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,e(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,e(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);const x=t.get(d),y=x.envMap,M=x.envMapRotation;y&&(f.envMap.value=y,Zi.copy(M),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),f.envMapRotation.value.setFromMatrix4(o2.makeRotationFromEuler(Zi)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,f.aoMapTransform))}function a(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,x,y){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*x,f.scale.value=y*.5,d.map&&(f.map.value=d.map,e(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function u(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function h(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function m(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function p(f,d,x){f.ior.value=d.ior,d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,d){d.matcap&&(f.matcap.value=d.matcap)}function _(f,d){const x=t.get(d).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function c2(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const M=y.program;i.uniformBlockBinding(x,M)}function c(x,y){let M=s[x.id];M===void 0&&(g(x),M=u(x),s[x.id]=M,x.addEventListener("dispose",f));const T=y.program;i.updateUBOMapping(x,T);const R=t.render.frame;r[x.id]!==R&&(m(x),r[x.id]=R)}function u(x){const y=h();x.__bindingPointIndex=y;const M=n.createBuffer(),T=x.__size,R=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,T,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(x){const y=s[x.id],M=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let R=0,A=M.length;R<A;R++){const I=Array.isArray(M[R])?M[R]:[M[R]];for(let E=0,w=I.length;E<w;E++){const O=I[E];if(p(O,R,E,T)===!0){const F=O.__offset,q=Array.isArray(O.value)?O.value:[O.value];let st=0;for(let G=0;G<q.length;G++){const Y=q[G],at=_(Y);typeof Y=="number"||typeof Y=="boolean"?(O.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,F+st,O.__data)):Y.isMatrix3?(O.__data[0]=Y.elements[0],O.__data[1]=Y.elements[1],O.__data[2]=Y.elements[2],O.__data[3]=0,O.__data[4]=Y.elements[3],O.__data[5]=Y.elements[4],O.__data[6]=Y.elements[5],O.__data[7]=0,O.__data[8]=Y.elements[6],O.__data[9]=Y.elements[7],O.__data[10]=Y.elements[8],O.__data[11]=0):(Y.toArray(O.__data,st),st+=at.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,y,M,T){const R=x.value,A=y+"_"+M;if(T[A]===void 0)return typeof R=="number"||typeof R=="boolean"?T[A]=R:T[A]=R.clone(),!0;{const I=T[A];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return T[A]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(x){const y=x.uniforms;let M=0;const T=16;for(let A=0,I=y.length;A<I;A++){const E=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,O=E.length;w<O;w++){const F=E[w],q=Array.isArray(F.value)?F.value:[F.value];for(let st=0,G=q.length;st<G;st++){const Y=q[st],at=_(Y),et=M%T,pt=et%at.boundary,gt=et+pt;M+=pt,gt!==0&&T-gt<at.storage&&(M+=T-gt),F.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=at.storage}}}const R=M%T;return R>0&&(M+=T-R),x.__size=M,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function f(x){const y=x.target;y.removeEventListener("dispose",f);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(const x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Cc{constructor(t={}){const{canvas:e=kp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let f=null,d=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let T=!1;this._outputColorSpace=Qe;let R=0,A=0,I=null,E=-1,w=null;const O=new ue,F=new ue;let q=null;const st=new Qt(0);let G=0,Y=e.width,at=e.height,et=1,pt=null,gt=null;const xt=new ue(0,0,Y,at),Rt=new ue(0,0,Y,at);let Dt=!1;const vt=new bc;let V=!1,D=!1;const H=new _e,rt=new K,N=new ue,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let C=!1;function S(){return I===null?et:1}let v=i;function U(L,tt){return e.getContext(L,tt)}try{const L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oc}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",yt,!1),v===null){const tt="webgl2";if(v=U(tt,L),v===null)throw U(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let z,$,Z,ot,B,J,lt,ft,P,b,X,Q,ct,k,nt,ht,Mt,bt,mt,Tt,Vt,Bt,Ct,Xt;function j(){z=new Mg(v),z.init(),Bt=new n2(v,z),$=new fg(v,z,t,Bt),Z=new t2(v,z),$.reversedDepthBuffer&&m&&Z.buffers.depth.setReversed(!0),ot=new Sg(v),B=new k_,J=new e2(v,z,Z,B,$,Bt,ot),lt=new mg(M),ft=new xg(M),P=new Cm(v),Ct=new ug(v,P),b=new yg(v,P,ot,Ct),X=new wg(v,b,P,ot),mt=new Eg(v,$,J),ht=new pg(B),Q=new H_(M,lt,ft,z,$,Ct,ht),ct=new l2(M,B),k=new V_,nt=new K_(z),bt=new hg(M,lt,ft,Z,X,p,l),Mt=new J_(M,X,$),Xt=new c2(v,ot,$,Z),Tt=new dg(v,z,ot),Vt=new bg(v,z,ot),ot.programs=Q.programs,M.capabilities=$,M.extensions=z,M.properties=B,M.renderLists=k,M.shadowMap=Mt,M.state=Z,M.info=ot}j();const St=new a2(M,v);this.xr=St,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){const L=z.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=z.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(L){L!==void 0&&(et=L,this.setSize(Y,at,!1))},this.getSize=function(L){return L.set(Y,at)},this.setSize=function(L,tt,ut=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=L,at=tt,e.width=Math.floor(L*et),e.height=Math.floor(tt*et),ut===!0&&(e.style.width=L+"px",e.style.height=tt+"px"),this.setViewport(0,0,L,tt)},this.getDrawingBufferSize=function(L){return L.set(Y*et,at*et).floor()},this.setDrawingBufferSize=function(L,tt,ut){Y=L,at=tt,et=ut,e.width=Math.floor(L*ut),e.height=Math.floor(tt*ut),this.setViewport(0,0,L,tt)},this.getCurrentViewport=function(L){return L.copy(O)},this.getViewport=function(L){return L.copy(xt)},this.setViewport=function(L,tt,ut,dt){L.isVector4?xt.set(L.x,L.y,L.z,L.w):xt.set(L,tt,ut,dt),Z.viewport(O.copy(xt).multiplyScalar(et).round())},this.getScissor=function(L){return L.copy(Rt)},this.setScissor=function(L,tt,ut,dt){L.isVector4?Rt.set(L.x,L.y,L.z,L.w):Rt.set(L,tt,ut,dt),Z.scissor(F.copy(Rt).multiplyScalar(et).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(L){Z.setScissorTest(Dt=L)},this.setOpaqueSort=function(L){pt=L},this.setTransparentSort=function(L){gt=L},this.getClearColor=function(L){return L.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(L=!0,tt=!0,ut=!0){let dt=0;if(L){let it=!1;if(I!==null){const Et=I.texture.format;it=Et===pc||Et===fc||Et===dc}if(it){const Et=I.texture.type,Lt=Et===jn||Et===as||Et===Gr||Et===Vr||Et===hc||Et===uc,Ot=bt.getClearColor(),Ut=bt.getClearAlpha(),Wt=Ot.r,qt=Ot.g,Ht=Ot.b;Lt?(g[0]=Wt,g[1]=qt,g[2]=Ht,g[3]=Ut,v.clearBufferuiv(v.COLOR,0,g)):(_[0]=Wt,_[1]=qt,_[2]=Ht,_[3]=Ut,v.clearBufferiv(v.COLOR,0,_))}else dt|=v.COLOR_BUFFER_BIT}tt&&(dt|=v.DEPTH_BUFFER_BIT),ut&&(dt|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),bt.dispose(),k.dispose(),nt.dispose(),B.dispose(),lt.dispose(),ft.dispose(),X.dispose(),Ct.dispose(),Xt.dispose(),Q.dispose(),St.dispose(),St.removeEventListener("sessionstart",Hn),St.removeEventListener("sessionend",Wc),Wi.stop()};function wt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const L=ot.autoReset,tt=Mt.enabled,ut=Mt.autoUpdate,dt=Mt.needsUpdate,it=Mt.type;j(),ot.autoReset=L,Mt.enabled=tt,Mt.autoUpdate=ut,Mt.needsUpdate=dt,Mt.type=it}function yt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function _t(L){const tt=L.target;tt.removeEventListener("dispose",_t),Ft(tt)}function Ft(L){Kt(L),B.remove(L)}function Kt(L){const tt=B.get(L).programs;tt!==void 0&&(tt.forEach(function(ut){Q.releaseProgram(ut)}),L.isShaderMaterial&&Q.releaseShaderCache(L))}this.renderBufferDirect=function(L,tt,ut,dt,it,Et){tt===null&&(tt=W);const Lt=it.isMesh&&it.matrixWorld.determinant()<0,Ot=Ad(L,tt,ut,dt,it);Z.setMaterial(dt,Lt);let Ut=ut.index,Wt=1;if(dt.wireframe===!0){if(Ut=b.getWireframeAttribute(ut),Ut===void 0)return;Wt=2}const qt=ut.drawRange,Ht=ut.attributes.position;let ee=qt.start*Wt,le=(qt.start+qt.count)*Wt;Et!==null&&(ee=Math.max(ee,Et.start*Wt),le=Math.min(le,(Et.start+Et.count)*Wt)),Ut!==null?(ee=Math.max(ee,0),le=Math.min(le,Ut.count)):Ht!=null&&(ee=Math.max(ee,0),le=Math.min(le,Ht.count));const ye=le-ee;if(ye<0||ye===1/0)return;Ct.setup(it,dt,Ot,ut,Ut);let pe,de=Tt;if(Ut!==null&&(pe=P.get(Ut),de=Vt,de.setIndex(pe)),it.isMesh)dt.wireframe===!0?(Z.setLineWidth(dt.wireframeLinewidth*S()),de.setMode(v.LINES)):de.setMode(v.TRIANGLES);else if(it.isLine){let Gt=dt.linewidth;Gt===void 0&&(Gt=1),Z.setLineWidth(Gt*S()),it.isLineSegments?de.setMode(v.LINES):it.isLineLoop?de.setMode(v.LINE_LOOP):de.setMode(v.LINE_STRIP)}else it.isPoints?de.setMode(v.POINTS):it.isSprite&&de.setMode(v.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))de.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{const Gt=it._multiDrawStarts,ve=it._multiDrawCounts,ne=it._multiDrawCount,cn=Ut?P.get(Ut).bytesPerElement:1,_s=B.get(dt).currentProgram.getUniforms();for(let hn=0;hn<ne;hn++)_s.setValue(v,"_gl_DrawID",hn),de.render(Gt[hn]/cn,ve[hn])}else if(it.isInstancedMesh)de.renderInstances(ee,ye,it.count);else if(ut.isInstancedBufferGeometry){const Gt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,ve=Math.min(ut.instanceCount,Gt);de.renderInstances(ee,ye,ve)}else de.render(ee,ye)};function fe(L,tt,ut){L.transparent===!0&&L.side===pn&&L.forceSinglePass===!1?(L.side=ln,L.needsUpdate=!0,sa(L,tt,ut),L.side=Fi,L.needsUpdate=!0,sa(L,tt,ut),L.side=pn):sa(L,tt,ut)}this.compile=function(L,tt,ut=null){ut===null&&(ut=L),d=nt.get(ut),d.init(tt),y.push(d),ut.traverseVisible(function(it){it.isLight&&it.layers.test(tt.layers)&&(d.pushLight(it),it.castShadow&&d.pushShadow(it))}),L!==ut&&L.traverseVisible(function(it){it.isLight&&it.layers.test(tt.layers)&&(d.pushLight(it),it.castShadow&&d.pushShadow(it))}),d.setupLights();const dt=new Set;return L.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;const Et=it.material;if(Et)if(Array.isArray(Et))for(let Lt=0;Lt<Et.length;Lt++){const Ot=Et[Lt];fe(Ot,ut,it),dt.add(Ot)}else fe(Et,ut,it),dt.add(Et)}),d=y.pop(),dt},this.compileAsync=function(L,tt,ut=null){const dt=this.compile(L,tt,ut);return new Promise(it=>{function Et(){if(dt.forEach(function(Lt){B.get(Lt).currentProgram.isReady()&&dt.delete(Lt)}),dt.size===0){it(L);return}setTimeout(Et,10)}z.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let re=null;function Zn(L){re&&re(L)}function Hn(){Wi.stop()}function Wc(){Wi.start()}const Wi=new Zu;Wi.setAnimationLoop(Zn),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(L){re=L,St.setAnimationLoop(L),L===null?Wi.stop():Wi.start()},St.addEventListener("sessionstart",Hn),St.addEventListener("sessionend",Wc),this.render=function(L,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(tt),tt=St.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,tt,I),d=nt.get(L,y.length),d.init(tt),y.push(d),H.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),vt.setFromProjectionMatrix(H,qn,tt.reversedDepth),D=this.localClippingEnabled,V=ht.init(this.clippingPlanes,D),f=k.get(L,x.length),f.init(),x.push(f),St.enabled===!0&&St.isPresenting===!0){const Et=M.xr.getDepthSensingMesh();Et!==null&&uo(Et,tt,-1/0,M.sortObjects)}uo(L,tt,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(pt,gt),C=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,C&&bt.addToRenderList(f,L),this.info.render.frame++,V===!0&&ht.beginShadows();const ut=d.state.shadowsArray;Mt.render(ut,L,tt),V===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const dt=f.opaque,it=f.transmissive;if(d.setupLights(),tt.isArrayCamera){const Et=tt.cameras;if(it.length>0)for(let Lt=0,Ot=Et.length;Lt<Ot;Lt++){const Ut=Et[Lt];qc(dt,it,L,Ut)}C&&bt.render(L);for(let Lt=0,Ot=Et.length;Lt<Ot;Lt++){const Ut=Et[Lt];Xc(f,L,Ut,Ut.viewport)}}else it.length>0&&qc(dt,it,L,tt),C&&bt.render(L),Xc(f,L,tt);I!==null&&A===0&&(J.updateMultisampleRenderTarget(I),J.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(M,L,tt),Ct.resetDefaultState(),E=-1,w=null,y.pop(),y.length>0?(d=y[y.length-1],V===!0&&ht.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?f=x[x.length-1]:f=null};function uo(L,tt,ut,dt){if(L.visible===!1)return;if(L.layers.test(tt.layers)){if(L.isGroup)ut=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(tt);else if(L.isLight)d.pushLight(L),L.castShadow&&d.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||vt.intersectsSprite(L)){dt&&N.setFromMatrixPosition(L.matrixWorld).applyMatrix4(H);const Lt=X.update(L),Ot=L.material;Ot.visible&&f.push(L,Lt,Ot,ut,N.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||vt.intersectsObject(L))){const Lt=X.update(L),Ot=L.material;if(dt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),N.copy(L.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),N.copy(Lt.boundingSphere.center)),N.applyMatrix4(L.matrixWorld).applyMatrix4(H)),Array.isArray(Ot)){const Ut=Lt.groups;for(let Wt=0,qt=Ut.length;Wt<qt;Wt++){const Ht=Ut[Wt],ee=Ot[Ht.materialIndex];ee&&ee.visible&&f.push(L,Lt,ee,ut,N.z,Ht)}}else Ot.visible&&f.push(L,Lt,Ot,ut,N.z,null)}}const Et=L.children;for(let Lt=0,Ot=Et.length;Lt<Ot;Lt++)uo(Et[Lt],tt,ut,dt)}function Xc(L,tt,ut,dt){const it=L.opaque,Et=L.transmissive,Lt=L.transparent;d.setupLightsView(ut),V===!0&&ht.setGlobalState(M.clippingPlanes,ut),dt&&Z.viewport(O.copy(dt)),it.length>0&&ia(it,tt,ut),Et.length>0&&ia(Et,tt,ut),Lt.length>0&&ia(Lt,tt,ut),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function qc(L,tt,ut,dt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[dt.id]===void 0&&(d.state.transmissionRenderTarget[dt.id]=new ls(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?na:jn,minFilter:is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const Et=d.state.transmissionRenderTarget[dt.id],Lt=dt.viewport||O;Et.setSize(Lt.z*M.transmissionResolutionScale,Lt.w*M.transmissionResolutionScale);const Ot=M.getRenderTarget(),Ut=M.getActiveCubeFace(),Wt=M.getActiveMipmapLevel();M.setRenderTarget(Et),M.getClearColor(st),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),C&&bt.render(ut);const qt=M.toneMapping;M.toneMapping=Ui;const Ht=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),d.setupLightsView(dt),V===!0&&ht.setGlobalState(M.clippingPlanes,dt),ia(L,ut,dt),J.updateMultisampleRenderTarget(Et),J.updateRenderTargetMipmap(Et),z.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let le=0,ye=tt.length;le<ye;le++){const pe=tt[le],de=pe.object,Gt=pe.geometry,ve=pe.material,ne=pe.group;if(ve.side===pn&&de.layers.test(dt.layers)){const cn=ve.side;ve.side=ln,ve.needsUpdate=!0,jc(de,ut,dt,Gt,ve,ne),ve.side=cn,ve.needsUpdate=!0,ee=!0}}ee===!0&&(J.updateMultisampleRenderTarget(Et),J.updateRenderTargetMipmap(Et))}M.setRenderTarget(Ot,Ut,Wt),M.setClearColor(st,G),Ht!==void 0&&(dt.viewport=Ht),M.toneMapping=qt}function ia(L,tt,ut){const dt=tt.isScene===!0?tt.overrideMaterial:null;for(let it=0,Et=L.length;it<Et;it++){const Lt=L[it],Ot=Lt.object,Ut=Lt.geometry,Wt=Lt.group;let qt=Lt.material;qt.allowOverride===!0&&dt!==null&&(qt=dt),Ot.layers.test(ut.layers)&&jc(Ot,tt,ut,Ut,qt,Wt)}}function jc(L,tt,ut,dt,it,Et){L.onBeforeRender(M,tt,ut,dt,it,Et),L.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),it.onBeforeRender(M,tt,ut,dt,L,Et),it.transparent===!0&&it.side===pn&&it.forceSinglePass===!1?(it.side=ln,it.needsUpdate=!0,M.renderBufferDirect(ut,tt,dt,it,L,Et),it.side=Fi,it.needsUpdate=!0,M.renderBufferDirect(ut,tt,dt,it,L,Et),it.side=pn):M.renderBufferDirect(ut,tt,dt,it,L,Et),L.onAfterRender(M,tt,ut,dt,it,Et)}function sa(L,tt,ut){tt.isScene!==!0&&(tt=W);const dt=B.get(L),it=d.state.lights,Et=d.state.shadowsArray,Lt=it.state.version,Ot=Q.getParameters(L,it.state,Et,tt,ut),Ut=Q.getProgramCacheKey(Ot);let Wt=dt.programs;dt.environment=L.isMeshStandardMaterial?tt.environment:null,dt.fog=tt.fog,dt.envMap=(L.isMeshStandardMaterial?ft:lt).get(L.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&L.envMap===null?tt.environmentRotation:L.envMapRotation,Wt===void 0&&(L.addEventListener("dispose",_t),Wt=new Map,dt.programs=Wt);let qt=Wt.get(Ut);if(qt!==void 0){if(dt.currentProgram===qt&&dt.lightsStateVersion===Lt)return Kc(L,Ot),qt}else Ot.uniforms=Q.getUniforms(L),L.onBeforeCompile(Ot,M),qt=Q.acquireProgram(Ot,Ut),Wt.set(Ut,qt),dt.uniforms=Ot.uniforms;const Ht=dt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ht.clippingPlanes=ht.uniform),Kc(L,Ot),dt.needsLights=Cd(L),dt.lightsStateVersion=Lt,dt.needsLights&&(Ht.ambientLightColor.value=it.state.ambient,Ht.lightProbe.value=it.state.probe,Ht.directionalLights.value=it.state.directional,Ht.directionalLightShadows.value=it.state.directionalShadow,Ht.spotLights.value=it.state.spot,Ht.spotLightShadows.value=it.state.spotShadow,Ht.rectAreaLights.value=it.state.rectArea,Ht.ltc_1.value=it.state.rectAreaLTC1,Ht.ltc_2.value=it.state.rectAreaLTC2,Ht.pointLights.value=it.state.point,Ht.pointLightShadows.value=it.state.pointShadow,Ht.hemisphereLights.value=it.state.hemi,Ht.directionalShadowMap.value=it.state.directionalShadowMap,Ht.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Ht.spotShadowMap.value=it.state.spotShadowMap,Ht.spotLightMatrix.value=it.state.spotLightMatrix,Ht.spotLightMap.value=it.state.spotLightMap,Ht.pointShadowMap.value=it.state.pointShadowMap,Ht.pointShadowMatrix.value=it.state.pointShadowMatrix),dt.currentProgram=qt,dt.uniformsList=null,qt}function Yc(L){if(L.uniformsList===null){const tt=L.currentProgram.getUniforms();L.uniformsList=Wa.seqWithValue(tt.seq,L.uniforms)}return L.uniformsList}function Kc(L,tt){const ut=B.get(L);ut.outputColorSpace=tt.outputColorSpace,ut.batching=tt.batching,ut.batchingColor=tt.batchingColor,ut.instancing=tt.instancing,ut.instancingColor=tt.instancingColor,ut.instancingMorph=tt.instancingMorph,ut.skinning=tt.skinning,ut.morphTargets=tt.morphTargets,ut.morphNormals=tt.morphNormals,ut.morphColors=tt.morphColors,ut.morphTargetsCount=tt.morphTargetsCount,ut.numClippingPlanes=tt.numClippingPlanes,ut.numIntersection=tt.numClipIntersection,ut.vertexAlphas=tt.vertexAlphas,ut.vertexTangents=tt.vertexTangents,ut.toneMapping=tt.toneMapping}function Ad(L,tt,ut,dt,it){tt.isScene!==!0&&(tt=W),J.resetTextureUnits();const Et=tt.fog,Lt=dt.isMeshStandardMaterial?tt.environment:null,Ot=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:nr,Ut=(dt.isMeshStandardMaterial?ft:lt).get(dt.envMap||Lt),Wt=dt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,qt=!!ut.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Ht=!!ut.morphAttributes.position,ee=!!ut.morphAttributes.normal,le=!!ut.morphAttributes.color;let ye=Ui;dt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ye=M.toneMapping);const pe=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,de=pe!==void 0?pe.length:0,Gt=B.get(dt),ve=d.state.lights;if(V===!0&&(D===!0||L!==w)){const je=L===w&&dt.id===E;ht.setState(dt,L,je)}let ne=!1;dt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==ve.state.version||Gt.outputColorSpace!==Ot||it.isBatchedMesh&&Gt.batching===!1||!it.isBatchedMesh&&Gt.batching===!0||it.isBatchedMesh&&Gt.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&Gt.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&Gt.instancing===!1||!it.isInstancedMesh&&Gt.instancing===!0||it.isSkinnedMesh&&Gt.skinning===!1||!it.isSkinnedMesh&&Gt.skinning===!0||it.isInstancedMesh&&Gt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Gt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Gt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Gt.instancingMorph===!1&&it.morphTexture!==null||Gt.envMap!==Ut||dt.fog===!0&&Gt.fog!==Et||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ht.numPlanes||Gt.numIntersection!==ht.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==qt||Gt.morphTargets!==Ht||Gt.morphNormals!==ee||Gt.morphColors!==le||Gt.toneMapping!==ye||Gt.morphTargetsCount!==de)&&(ne=!0):(ne=!0,Gt.__version=dt.version);let cn=Gt.currentProgram;ne===!0&&(cn=sa(dt,tt,it));let _s=!1,hn=!1,pr=!1;const xe=cn.getUniforms(),mn=Gt.uniforms;if(Z.useProgram(cn.program)&&(_s=!0,hn=!0,pr=!0),dt.id!==E&&(E=dt.id,hn=!0),_s||w!==L){Z.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),xe.setValue(v,"projectionMatrix",L.projectionMatrix),xe.setValue(v,"viewMatrix",L.matrixWorldInverse);const sn=xe.map.cameraPosition;sn!==void 0&&sn.setValue(v,rt.setFromMatrixPosition(L.matrixWorld)),$.logarithmicDepthBuffer&&xe.setValue(v,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&xe.setValue(v,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,hn=!0,pr=!0)}if(it.isSkinnedMesh){xe.setOptional(v,it,"bindMatrix"),xe.setOptional(v,it,"bindMatrixInverse");const je=it.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),xe.setValue(v,"boneTexture",je.boneTexture,J))}it.isBatchedMesh&&(xe.setOptional(v,it,"batchingTexture"),xe.setValue(v,"batchingTexture",it._matricesTexture,J),xe.setOptional(v,it,"batchingIdTexture"),xe.setValue(v,"batchingIdTexture",it._indirectTexture,J),xe.setOptional(v,it,"batchingColorTexture"),it._colorsTexture!==null&&xe.setValue(v,"batchingColorTexture",it._colorsTexture,J));const gn=ut.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&mt.update(it,ut,cn),(hn||Gt.receiveShadow!==it.receiveShadow)&&(Gt.receiveShadow=it.receiveShadow,xe.setValue(v,"receiveShadow",it.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(mn.envMap.value=Ut,mn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&tt.environment!==null&&(mn.envMapIntensity.value=tt.environmentIntensity),hn&&(xe.setValue(v,"toneMappingExposure",M.toneMappingExposure),Gt.needsLights&&Rd(mn,pr),Et&&dt.fog===!0&&ct.refreshFogUniforms(mn,Et),ct.refreshMaterialUniforms(mn,dt,et,at,d.state.transmissionRenderTarget[L.id]),Wa.upload(v,Yc(Gt),mn,J)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(Wa.upload(v,Yc(Gt),mn,J),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&xe.setValue(v,"center",it.center),xe.setValue(v,"modelViewMatrix",it.modelViewMatrix),xe.setValue(v,"normalMatrix",it.normalMatrix),xe.setValue(v,"modelMatrix",it.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){const je=dt.uniformsGroups;for(let sn=0,fo=je.length;sn<fo;sn++){const Xi=je[sn];Xt.update(Xi,cn),Xt.bind(Xi,cn)}}return cn}function Rd(L,tt){L.ambientLightColor.needsUpdate=tt,L.lightProbe.needsUpdate=tt,L.directionalLights.needsUpdate=tt,L.directionalLightShadows.needsUpdate=tt,L.pointLights.needsUpdate=tt,L.pointLightShadows.needsUpdate=tt,L.spotLights.needsUpdate=tt,L.spotLightShadows.needsUpdate=tt,L.rectAreaLights.needsUpdate=tt,L.hemisphereLights.needsUpdate=tt}function Cd(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,tt,ut){const dt=B.get(L);dt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),B.get(L.texture).__webglTexture=tt,B.get(L.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ut,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,tt){const ut=B.get(L);ut.__webglFramebuffer=tt,ut.__useDefaultFramebuffer=tt===void 0};const Pd=v.createFramebuffer();this.setRenderTarget=function(L,tt=0,ut=0){I=L,R=tt,A=ut;let dt=!0,it=null,Et=!1,Lt=!1;if(L){const Ut=B.get(L);if(Ut.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(v.FRAMEBUFFER,null),dt=!1;else if(Ut.__webglFramebuffer===void 0)J.setupRenderTarget(L);else if(Ut.__hasExternalTextures)J.rebindTextures(L,B.get(L.texture).__webglTexture,B.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ht=L.depthTexture;if(Ut.__boundDepthTexture!==Ht){if(Ht!==null&&B.has(Ht)&&(L.width!==Ht.image.width||L.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(L)}}const Wt=L.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Lt=!0);const qt=B.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(qt[tt])?it=qt[tt][ut]:it=qt[tt],Et=!0):L.samples>0&&J.useMultisampledRTT(L)===!1?it=B.get(L).__webglMultisampledFramebuffer:Array.isArray(qt)?it=qt[ut]:it=qt,O.copy(L.viewport),F.copy(L.scissor),q=L.scissorTest}else O.copy(xt).multiplyScalar(et).floor(),F.copy(Rt).multiplyScalar(et).floor(),q=Dt;if(ut!==0&&(it=Pd),Z.bindFramebuffer(v.FRAMEBUFFER,it)&&dt&&Z.drawBuffers(L,it),Z.viewport(O),Z.scissor(F),Z.setScissorTest(q),Et){const Ut=B.get(L.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut.__webglTexture,ut)}else if(Lt){const Ut=tt;for(let Wt=0;Wt<L.textures.length;Wt++){const qt=B.get(L.textures[Wt]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+Wt,qt.__webglTexture,ut,Ut)}}else if(L!==null&&ut!==0){const Ut=B.get(L.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Ut.__webglTexture,ut)}E=-1},this.readRenderTargetPixels=function(L,tt,ut,dt,it,Et,Lt,Ot=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=B.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut){Z.bindFramebuffer(v.FRAMEBUFFER,Ut);try{const Wt=L.textures[Ot],qt=Wt.format,Ht=Wt.type;if(!$.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=L.width-dt&&ut>=0&&ut<=L.height-it&&(L.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Ot),v.readPixels(tt,ut,dt,it,Bt.convert(qt),Bt.convert(Ht),Et))}finally{const Wt=I!==null?B.get(I).__webglFramebuffer:null;Z.bindFramebuffer(v.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(L,tt,ut,dt,it,Et,Lt,Ot=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=B.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut)if(tt>=0&&tt<=L.width-dt&&ut>=0&&ut<=L.height-it){Z.bindFramebuffer(v.FRAMEBUFFER,Ut);const Wt=L.textures[Ot],qt=Wt.format,Ht=Wt.type;if(!$.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,ee),v.bufferData(v.PIXEL_PACK_BUFFER,Et.byteLength,v.STREAM_READ),L.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Ot),v.readPixels(tt,ut,dt,it,Bt.convert(qt),Bt.convert(Ht),0);const le=I!==null?B.get(I).__webglFramebuffer:null;Z.bindFramebuffer(v.FRAMEBUFFER,le);const ye=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Gp(v,ye,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,ee),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,Et),v.deleteBuffer(ee),v.deleteSync(ye),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,tt=null,ut=0){const dt=Math.pow(2,-ut),it=Math.floor(L.image.width*dt),Et=Math.floor(L.image.height*dt),Lt=tt!==null?tt.x:0,Ot=tt!==null?tt.y:0;J.setTexture2D(L,0),v.copyTexSubImage2D(v.TEXTURE_2D,ut,0,0,Lt,Ot,it,Et),Z.unbindTexture()};const Ld=v.createFramebuffer(),Dd=v.createFramebuffer();this.copyTextureToTexture=function(L,tt,ut=null,dt=null,it=0,Et=null){Et===null&&(it!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=it,it=0):Et=0);let Lt,Ot,Ut,Wt,qt,Ht,ee,le,ye;const pe=L.isCompressedTexture?L.mipmaps[Et]:L.image;if(ut!==null)Lt=ut.max.x-ut.min.x,Ot=ut.max.y-ut.min.y,Ut=ut.isBox3?ut.max.z-ut.min.z:1,Wt=ut.min.x,qt=ut.min.y,Ht=ut.isBox3?ut.min.z:0;else{const gn=Math.pow(2,-it);Lt=Math.floor(pe.width*gn),Ot=Math.floor(pe.height*gn),L.isDataArrayTexture?Ut=pe.depth:L.isData3DTexture?Ut=Math.floor(pe.depth*gn):Ut=1,Wt=0,qt=0,Ht=0}dt!==null?(ee=dt.x,le=dt.y,ye=dt.z):(ee=0,le=0,ye=0);const de=Bt.convert(tt.format),Gt=Bt.convert(tt.type);let ve;tt.isData3DTexture?(J.setTexture3D(tt,0),ve=v.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(J.setTexture2DArray(tt,0),ve=v.TEXTURE_2D_ARRAY):(J.setTexture2D(tt,0),ve=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,tt.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,tt.unpackAlignment);const ne=v.getParameter(v.UNPACK_ROW_LENGTH),cn=v.getParameter(v.UNPACK_IMAGE_HEIGHT),_s=v.getParameter(v.UNPACK_SKIP_PIXELS),hn=v.getParameter(v.UNPACK_SKIP_ROWS),pr=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,pe.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,pe.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Wt),v.pixelStorei(v.UNPACK_SKIP_ROWS,qt),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Ht);const xe=L.isDataArrayTexture||L.isData3DTexture,mn=tt.isDataArrayTexture||tt.isData3DTexture;if(L.isDepthTexture){const gn=B.get(L),je=B.get(tt),sn=B.get(gn.__renderTarget),fo=B.get(je.__renderTarget);Z.bindFramebuffer(v.READ_FRAMEBUFFER,sn.__webglFramebuffer),Z.bindFramebuffer(v.DRAW_FRAMEBUFFER,fo.__webglFramebuffer);for(let Xi=0;Xi<Ut;Xi++)xe&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,B.get(L).__webglTexture,it,Ht+Xi),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,B.get(tt).__webglTexture,Et,ye+Xi)),v.blitFramebuffer(Wt,qt,Lt,Ot,ee,le,Lt,Ot,v.DEPTH_BUFFER_BIT,v.NEAREST);Z.bindFramebuffer(v.READ_FRAMEBUFFER,null),Z.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(it!==0||L.isRenderTargetTexture||B.has(L)){const gn=B.get(L),je=B.get(tt);Z.bindFramebuffer(v.READ_FRAMEBUFFER,Ld),Z.bindFramebuffer(v.DRAW_FRAMEBUFFER,Dd);for(let sn=0;sn<Ut;sn++)xe?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,gn.__webglTexture,it,Ht+sn):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,gn.__webglTexture,it),mn?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,je.__webglTexture,Et,ye+sn):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,je.__webglTexture,Et),it!==0?v.blitFramebuffer(Wt,qt,Lt,Ot,ee,le,Lt,Ot,v.COLOR_BUFFER_BIT,v.NEAREST):mn?v.copyTexSubImage3D(ve,Et,ee,le,ye+sn,Wt,qt,Lt,Ot):v.copyTexSubImage2D(ve,Et,ee,le,Wt,qt,Lt,Ot);Z.bindFramebuffer(v.READ_FRAMEBUFFER,null),Z.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else mn?L.isDataTexture||L.isData3DTexture?v.texSubImage3D(ve,Et,ee,le,ye,Lt,Ot,Ut,de,Gt,pe.data):tt.isCompressedArrayTexture?v.compressedTexSubImage3D(ve,Et,ee,le,ye,Lt,Ot,Ut,de,pe.data):v.texSubImage3D(ve,Et,ee,le,ye,Lt,Ot,Ut,de,Gt,pe):L.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,Et,ee,le,Lt,Ot,de,Gt,pe.data):L.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,Et,ee,le,pe.width,pe.height,de,pe.data):v.texSubImage2D(v.TEXTURE_2D,Et,ee,le,Lt,Ot,de,Gt,pe);v.pixelStorei(v.UNPACK_ROW_LENGTH,ne),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,cn),v.pixelStorei(v.UNPACK_SKIP_PIXELS,_s),v.pixelStorei(v.UNPACK_SKIP_ROWS,hn),v.pixelStorei(v.UNPACK_SKIP_IMAGES,pr),Et===0&&tt.generateMipmaps&&v.generateMipmap(ve),Z.unbindTexture()},this.initRenderTarget=function(L){B.get(L).__webglFramebuffer===void 0&&J.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?J.setTextureCube(L,0):L.isData3DTexture?J.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?J.setTexture2DArray(L,0):J.setTexture2D(L,0),Z.unbindTexture()},this.resetState=function(){R=0,A=0,I=null,Z.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const $s={plank:"Планкен",siding:"Сайдинг",brick:"Хауберк",timber:"Имитация бруса",metal:"Профлист",seam:"Фальц",stone:"Камень",pvc:"ПВХ",perforated:"С перфорацией",smooth:"Без перфорации",shingle:"Гибкая черепица",tile:"Металлочерепица"},Yo=[["Сосна","#edcc9d"],["Золотой дуб","#d99654"],["Лиственница","#c37c45"],["Тик","#ad6036"],["Орех","#865035"],["Венге","#4f362e"],["Белёный дуб","#e7dfd1"],["Песочный","#c3ae91"],["Серый дуб","#9e917f"],["Палисандр","#74402e"],["Графит","#48494a"],["Чёрный","#2a2827"]],Fs=[["Белый","#f5f4ed"],["Слоновая кость","#e4d7ba"],["Серебристый","#a4aaad"],["Серый","#6e7578"],["Антрацит","#393e44"],["Чёрный","#212328"],["Шоколад","#523932"],["Красное вино","#6b2935"],["Терракота","#a9492f"],["Мох","#355444"],["Синий","#344e65"],["Бежевый","#b39978"]],oo={plank:Yo,timber:Yo,metal:Fs,seam:Fs,shingle:Fs,tile:Fs,siding:[["Пломбир","#f6f1e4"],["Сливки","#ebd6b1"],["Карамель","#c2a67d"],["Капучино","#997660"],["Каштан","#684234"],["Графит","#47484a"],["Облако","#d3d5d3"],["Дымка","#a5aba9"],["Халва","#c7b9aa"],["Фисташка","#a2ac85"],["Олива","#647062"],["Голубика","#627c8d"],["Брусника","#b02e30"],["Индиго","#344e7d"],["Морская волна","#238d86"],["Солнце","#e4bc45"],["Тыква","#c55c2b"],["Лазурь","#3b8cc2"]],brick:[["Песчаный кирпич","#d3ae80"],["Терракотовый кирпич","#b77553"],["Баварский кирпич","#985137"],["Красный кирпич","#9b432f"],["Обожжённый кирпич","#743e34"],["Кирпич мокко","#604137"],["Белый кирпич","#e2dfd8"],["Мраморный кирпич","#beb3a4"],["Бежевый кирпич","#ba9379"],["Серый кирпич","#959595"],["Графитовый кирпич","#545052"],["Кирпич антрацит","#363739"]],stone:[["Известняк","#d9caba"],["Песчаник","#b19b7f"],["Серый камень","#868380"],["Сланец","#5f5e5e"],["Гранит","#49474a"],["Базальт","#343334"]],pvc:[["Белый","#f8f8f3"],["Светло-серый","#abadaf"],["Серый","#707376"],["Антрацит","#35393b"],["Чёрный","#1d1f24"],["Шоколад","#49332d"],...Yo.slice(0,6)],perforated:Fs,smooth:Fs},Yl={facade:{title:"Фасад",icon:"facade"},roof:{title:"Кровля",icon:"roof",choices:["metal","seam","shingle","tile"]},windows:{title:"Окна",icon:"windows",choices:["pvc"],color:"Ламинация рам"},soffits:{title:"Софиты",icon:"soffits",choices:["perforated","smooth","plank"],color:"Цвет подшивки"},base:{title:"Цоколь",icon:"base",choices:["stone","brick"]},porch:{title:"Крыльцо",icon:"porch",choices:["timber"],color:"Цвет дерева"}},Kl={front:{title:"Фронтоны",choices:["plank","siding","brick","timber"]},side:{title:"Боковые стены",choices:["metal","siding","brick","timber"]}},Ni={front:["plank",1],side:["metal",4],uniform:!1,roof:["metal",4],windows:["pvc",3],soffits:["plank",1],base:["stone",2],porch:["timber",1],guard:!0,rail:!0,trim:!1},h2={plank:1,siding:0,brick:2,timber:1,metal:4,seam:4,shingle:4,tile:4,stone:2,perforated:0,smooth:0};function dr(n){return n.uniform==="side"?{...n,front:n.side}:{...n,side:n.uniform?n.front:n.side}}const ss=([n,t])=>oo[n][t][0],Yn=([n,t])=>oo[n][t][1];function nd(n,t){const e=dr(n),i=s=>$s[s[0]]+" · "+ss(s);return[[t.zones?.front||"Фронтоны",i(e.front)],[t.zones?.side||(t.inserts?"Боковые стены и вставки":"Боковые стены"),i(e.side)],["Кровля",i(e.roof)],["Снегозадержатели",e.guard?"Есть":"Нет"],["Ламинация окон",ss(e.windows)],["Наличники",e.trim?"В цвет окон":t.trim],["Софиты",i(e.soffits)],["Цоколь",i(e.base)],[e.carport==null?"Крыльцо":"Крыльцо и терраса",ss(e.porch)],[e.carport==null?"Ограждение крыльца":"Перила у ступеней",e.rail?"Есть":"Нет"],...e.carport==null?[]:[["Навес для автомобиля",e.carport?"Есть":"Нет"]]]}function cs(n){const t=Object.keys($s),e=Object.keys(Ni);return n.carport!=null&&e.push("carport"),e.map(i=>{const s=n[i];return i==="uniform"&&s==="side"?2:Array.isArray(s)?t.indexOf(s[0]).toString(36)+s[1].toString(36):Number(s)}).join("")}function u2(n="",t=Ni){const e={...t};let i=0;if(n.length!==cs(t).length||!/^[0-9a-z]+$/.test(n))return null;for(const s in t)if(Array.isArray(t[s])){const r=Object.keys($s)[parseInt(n[i++],36)],a=parseInt(n[i++],36);if(!(Kl[s]||Yl[s]).choices.includes(r)||!oo[r]?.[a])return null;e[s]=[r,a]}else{if(s==="uniform"&&n[i]==="2"){e[s]="side",i++;continue}if(!"01".includes(n[i]))return null;e[s]=n[i++]==="1"}return e}function xi(n=1234){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function $n(n,t=n){const e=document.createElement("canvas");return e.width=n,e.height=t,e}const Tr=(n,t,e,i,s=1)=>n.fillStyle="rgba("+[t,e,i,s].join(",")+")";function tu(n,t,e,i){n.drawImage(t,0,0,n.canvas.width,n.canvas.height);const s=n.getImageData(0,0,n.canvas.width,n.canvas.height),r=s.data;for(let a=0;a<r.length;a+=4){const o=211+(r[a]*.32+r[a+1]*.6+r[a+2]*.08-e)*i;r[a]=r[a+1]=r[a+2]=o}n.putImageData(s,0,0)}function Da(n,t,e){const i=n.getImageData(0,0,n.canvas.width,n.canvas.height),s=i.data;for(let r=0;r<s.length;r+=4){const a=(t()+t()-1)*e;for(let o=0;o<3;o++)s[r+o]+=a}n.putImageData(i,0,0)}function d2(n,t){const i=$n(1024),s=i.getContext("2d"),r=xi();if(s.fillStyle="#eee",s.fillRect(0,0,1024,1024),n==="plank"||n==="timber"||n==="grain"){if(n==="timber"&&(s.translate(0,1024),s.rotate(-Math.PI/2)),tu(s,t.wood,101,1.63),n==="grain")return i;const a=1024/16;for(let o=0;o<1024;o+=a){const l=s.createLinearGradient(o,0,o+a,0);l.addColorStop(0,"rgba(24,12,8,.95)"),l.addColorStop(.025,"rgba(40,22,12,.7)"),l.addColorStop(.045,"rgba(68,55,28,.32)"),l.addColorStop(.075,"rgba(68,55,28,.035)"),l.addColorStop(.94,"rgba(68,55,28,0)"),l.addColorStop(.976,"rgba(255,255,255,.52)"),l.addColorStop(1,"rgba(37,25,15,.88)"),Tr(s,60,48,36,r()*.106),s.fillRect(o,0,a,1024),s.fillStyle=l,s.fillRect(o,0,a,1024)}}else if(n==="stone")tu(s,t.stone,169,1.62);else if(n==="brick"||n==="sand"){const a=n==="sand";s.fillStyle=a?"#c5b9ab":"#514e4a",s.fillRect(0,0,1024,1024);const o=128,l=51.2;for(let c=0;c<20;c++)for(let u=-1;u<8;u++){const h=a?186+r()*66:148+r()*105,m=o*(u+c%2*.5),p=c*l;Tr(s,h+r()*8,h,h-r()*12),s.fillRect(m+1.6,p+2.7,o-3,l-3),Tr(s,255,255,255,.35),s.fillRect(m+1.6,p+l-2,o-3,1.7),Tr(s,0,0,0,.26),s.fillRect(m+1.6,p+2,o-3,3)}Da(s,r,a?86:138)}else if(n==="tile"){for(let a=0;a<13;a++){const o=78.76923076923077,l=a*o,c=s.createLinearGradient(l,0,l+o,0);for(const[u,h]of[[0,"#757575"],[.11,"#fcfcfc"],[.46,"#dedede"],[.76,"#b1b1b1"],[.91,"#878787"],[1,"#686868"]])c.addColorStop(u,h);s.fillStyle=c,s.fillRect(l,0,o+1,1024)}for(let a=0;a<7;a++){const o=a*1024/7,l=s.createLinearGradient(0,o,0,o+1024/7);for(const[c,u]of[[0,"#080808c7"],[.12,"#0808084a"],[.44,"#08080810"],[.95,"#ffffff0d"],[1,"#ffffff45"]])l.addColorStop(c,u);s.fillStyle=l,s.fillRect(0,o,1024,1024/7+1)}Da(s,r,16)}else if(n==="shingle"){s.fillStyle="#504f50",s.fillRect(0,0,1024,1024);for(let l=16;l>=-1;l--)for(let c=-1;c<8;c++){const u=128*(c+(l&1)*.5),h=l*64,m=183+r()*65;s.beginPath(),s.moveTo(u+2,h),s.lineTo(u+128-2,h),s.lineTo(u+128-2,h+64*.68),s.lineTo(u+128*.76,h+64*1.03),s.lineTo(u+128*.24,h+64*1.03),s.lineTo(u+2,h+64*.68),s.closePath(),s.lineWidth=7,s.strokeStyle="#4b4c4e",s.stroke();const p=s.createLinearGradient(u,h,u,h+64);for(const[g,_]of[[0,.5],[.23,.8],[.44,.98],[.92,1],[1,.85]]){const f=Math.round(m*_);p.addColorStop(g,"rgb("+[f,f,f].join(",")+")")}s.fillStyle=p,s.fill()}Da(s,r,96)}else if(n==="siding"){for(let a=0;a<1024;a+=64){const o=s.createLinearGradient(0,a,0,a+64);for(const[l,c]of[[0,"#444"],[.043,"#828282"],[.115,"#bdbdbd"],[.32,"#d9d9d9"],[.94,"#e6e6e6"],[.99,"#fff"],[1,"#eee"]])o.addColorStop(l,c);s.fillStyle=o,s.fillRect(0,a,1024,64)}for(let a=0;a<4700;a++)Tr(s,55,55,52,r()*.064),s.fillRect(r()*1024,r()*1024,r()*170,1)}else{const a=n==="seam",o=a?1024/5:1024/12;for(let l=0;l<Math.round(1024/o);l++){const c=l*o,u=s.createLinearGradient(c,0,c+o,0);for(const[h,m]of[[0,"#676767"],[.04,"#939393"],[.12,"#cdcdcd"],[.65,"#e6e6e6"],[.84,"#e8e8e8"],[.89,"#fafafa"],[.94,"#898989"],[1,"#666"]])u.addColorStop(a?h*.45+(h>.5?.55:0):h,m);if(s.fillStyle=u,s.fillRect(c,0,o+1,1024),n==="perforated"){s.fillStyle="#666";for(let h=0;h<1024;h+=8)for(let m=1;m<11;m++)s.fillRect(c+m*7,h,3,4)}}Da(s,r,13)}return i}async function id(){const n=new bm,[t,e,i]=await Promise.all(["japanese_cedar_planks","rock_wall_06","pine_picnic"].map(c=>{const u="maps/"+c+".webp";return n.loadAsync(window.BARN_ASSETS?.[u]||"./"+u)})),s={},r={},a=new qe(i);a.colorSpace=Qe,a.wrapS=er,a.needsUpdate=!0;function o(c){if(s[c])return s[c];const u=new hr(d2(c,{wood:t,stone:e}));return u.wrapS=u.wrapT=er,u.colorSpace=Qe,u.anisotropy=8,s[c]=u,u}function l(c,u=!1){const h=c[0]==="pvc"?c[1]>=6?"grain":"plain":c[0],m=Yn(c),p=h+m+u;if(r[p])return r[p];const g=$n(u?360:136,u?284:136),_=g.getContext("2d"),{width:f,height:d}=g;if(_.fillStyle=m,_.fillRect(0,0,f,d),h!=="plain"){const y=o(!u&&["plank","timber"].includes(h)?"grain":h).image;_.save(),_.globalCompositeOperation="multiply",_.translate(f/2,d/2),u&&_.rotate(["plank","seam","metal","perforated","smooth"].includes(h)?.34:-.19),!u&&h==="timber"&&_.rotate(Math.PI/2);const M=u?h==="brick"?2.28:h==="seam"?1.68:3.58:h==="brick"?2.05:["siding","seam","metal","perforated","smooth"].includes(h)?4.5:h==="stone"?2:3.8;_.drawImage(y,-f*M*.43,-f*M*.62,f*M,f*M),_.restore()}const x=_.createLinearGradient(0,0,f,d);return x.addColorStop(0,"rgba(255,255,255,.2)"),x.addColorStop(.6,"rgba(255,255,255,.026)"),x.addColorStop(1,"rgba(0,0,0,.08)"),_.fillStyle=x,_.fillRect(0,0,f,d),r[p]=g.toDataURL("image/webp",.94)}return{map:o,panorama:a,swatch:l}}function f2(n){const t=$n(240,680),e=t.getContext("2d"),i=xi(n);e.translate(120,4),e.rotate((i()-.5)*.021),e.beginPath(),e.moveTo(0,0),e.lineTo(3.2,680),e.lineTo(-3.2,680),e.fill(),e.lineCap="round";const s=.71+i()*.28;for(let r=10;r<625;r+=3+i()*6){const a=i()>.5?1:-1,o=a*s*(Math.min(96,Math.pow(r/620,.7)*122)+3)*(.26+i()*.78),l=Math.abs(o)*(.09+i()*.68);e.beginPath();for(let c=0;c<11;c++){const u=c*.1,h=o*u,m=r+l*u-7*Math.pow(u,6),p=(1.16-u)*Math.min(28,r*.25);e.moveTo(h,m),e.lineTo(h-o*.106,m-l*.1+2);for(let g=0;g<5;g++){const _=(.3+i()*.8)*p,f=h+a*i()*_,d=m+(i()-.35)*_;e.moveTo(h,m),e.lineTo(f,d),e.lineTo(f+a*(1+i()*5),d-i()*8)}}e.lineWidth=.85+i()*1.6,e.stroke()}return t}let Ko,eu;function p2(){const n=$n(220),t=n.getContext("2d"),e=t.createImageData(220,220),i=xi(42);for(let s=0;s<e.data.length;s+=4){const r=i()>.5?255:0;e.data[s]=e.data[s+1]=e.data[s+2]=r,e.data[s+3]=i()*9}return t.putImageData(e,0,0),n}function Pc(n,t,e,{bg:i=0,winter:s=!1}={}){const r=n.width,a=n.height;if(!r||!a||t<=0)return;const o=n.getContext("2d"),l=xi(2205),c=x=>{const y=o.createLinearGradient(0,0,0,a);for(const[M,T]of x)y.addColorStop(M,T);o.fillStyle=y,o.fillRect(0,0,r,a)},u=(x,y,M,T,R,A)=>{o.save(),o.translate(x,y),o.scale(R,A);const I=o.createRadialGradient(0,0,0,0,0,1);I.addColorStop(0,"rgba("+M+","+T+")"),I.addColorStop(1,"rgba("+M+",0)"),o.fillStyle=I,o.fillRect(-1,-1,2,2),o.restore()};if(c(e?[[0,"#1c344f"],[.25,"#537599"],[.45,"#d7a29a"],[.59,"#ffcb94"],[1,"#42556b"]]:[[0,"#d8e9ef"],[.3,"#edf4f3"],[.54,"#fff9e9"],[1,"#e1e5df"]]),i===3){c(e?[[0,"#1b2b44"],[.56,"#465970"],[1,"#192b43"]]:[[0,s?"#dce7f1":"#eeefec"],[.51,"#ffffff"],[1,s?"#e9f2fb":"#e3e5e0"]]);return}s&&!e&&c([[0,"#cadff1"],[.5,"#fcfdff"],[1,"#d7e7f3"]]);const h=xi(782);if(e){for(let x=0;x<165;x++)o.fillStyle="rgba(255,255,255,"+h()*.65+")",o.beginPath(),o.arc(h()*r,h()*a*.31,h()*a*.0013,0,Math.PI*2),o.fill();u(t*.79,a*.235,"255,236,198",.36,a*.105,a*.105),o.fillStyle="#fffae5",o.beginPath(),o.arc(t*.79,a*.235,a*.024,0,Math.PI*2),o.fill()}else{u(t*.12,a*.31,"255,252,238",.94,a*.58,a*.52);for(let x=0;x<42;x++){const y=h()*r,M=(.04+h()*.32)*a;for(let T=0;T<6;T++)u(y+h()*.12*r,M+h()*.045*a,"255,255,255",.24,a*(.04+h()*.15),a*(.012+h()*.031))}o.fillStyle="#486264b3";for(const[x,y,M,T]of[[.745,.219,.87,-.1],[.782,.186,1.08,-.32],[.812,.229,.67,.2],[.851,.206,.49,-.13]]){const R=M*Math.min(t*.0011,a*.0013);o.save(),o.translate(t*x,a*y),o.rotate(T),o.scale(R,R),o.beginPath(),o.moveTo(-12,-5),o.quadraticCurveTo(-3,-4,-.3,0),o.quadraticCurveTo(4,-4.7,12,-4),o.quadraticCurveTo(4,-3,.4,2.4),o.quadraticCurveTo(-5,-3,-12,-5),o.fill(),o.restore()}}const m=e?["#817785","#646377","#434e67","#253950","#162c40"]:["#c4d5d3","#aac2bd","#91b0a7","#709588","#446f62"];s&&!e&&m.splice(0,5,"#b3cde4","#9bb9cc","#7499b0","#62899a","#416777"),Ko??=Array.from({length:7},(x,y)=>f2(375+y*79));const p=$n(r,a),g=p.getContext("2d"),_=Math.max(48,Math.min(a,t*1.03)),f=(x,y,M)=>{const T=Ko[Math.floor(l()*Ko.length)],R=M*(.23+l()*.134);g.drawImage(T,x-R/2,y-M,R,M)};if(i===1){const x=[[-.16,.5],[.015,.344],[.085,.25],[.152,.336],[.232,.292],[.35,.49],[.55,.378],[.72,.445],[.885,.262],[.936,.32],[1.025,.22],[1.32,.47],[1.6,.27],[2,.45]];for(let y=1;y<x.length;y++){const[M,T]=x[y-1],[R,A]=x[y],I=M*t,E=R*t,w=A>T;o.beginPath(),o.moveTo(I,a*.66);for(let O=0;O<=32;O++)o.lineTo(I+(E-I)*O/32,(T+(A-T)*O/32+l()*.009)*a);o.lineTo(E,a*.66),o.fillStyle=e?w?"#485671":"#687894":w?"#99b1bc":"#b8cbd1",o.fill(),o.save(),o.clip(),o.beginPath(),o.moveTo(I,0),o.lineTo(E,0);for(let O=20;O>=0;O--){const F=(s?.383:.32)+l()*.039;o.lineTo(I+(E-I)*O/20,F*a)}o.fillStyle=e?"#b8b8cb":w?"#d4e4ee":"#f9fcff",o.fill(),o.restore()}}for(let x=0;x<m.length;x++){if(g.clearRect(0,0,r,a),x<3||i===2){const y=M=>{const T=M/_;return i===2?(.418+x*.02)*a-_*(.022*Math.cos(T*11+x)+.02*Math.sin(T*19+x)):(.45+x*.055)*a-_*(.064*Math.cos(T*6.8+x*2)+.025*Math.cos(T*14+x)+.008*Math.sin(T*29+x)+.003*Math.cos(T*65))};g.beginPath(),g.moveTo(0,a);for(let M=0;M<r+4;M+=3)g.lineTo(M,y(M)+l()*3);g.lineTo(r,a),g.fill();for(let M=0;M<r;M+=_*(.001+x*.002)){const T=_*(i===2?.014+x*.012:.016+x*x*.024)*(.22+l()*.83);f(M,y(M)+T*.24,T)}}else{for(let y=-_*.06;y<r+_*.1;y+=_*(.008+l()*.028)){const T=(.09+(.11+.165*Math.pow(Math.abs(1-Math.min(1,y/t)*2),2))*(x===4?1.12:.9))*(.5+l()*.63);f(y,a*(.659+l()*.038),_*T*(i===1?.59:1))}if(x===4)for(const[y,M]of[[.025,.355],[.074,.29],[.953,.325],[.99,.406]])f(y*t,.676*a,_*M*(i===1?.58:1))}if(g.globalCompositeOperation="source-in",s){const y=g.createLinearGradient(0,a*.27,0,a*.62);y.addColorStop(0,e?"#9caec9":"#f5fbff"),y.addColorStop(.4,e?"#7086a5":"#c6d9e8"),y.addColorStop(.88,m[x]),g.fillStyle=y}else g.fillStyle=m[x];g.fillRect(0,0,r,a),g.globalCompositeOperation="source-over",o.globalAlpha=[.46,.56,.63,.61,.72][x],o.drawImage(p,0,0),o.globalAlpha=1,x===2&&u(t*.05,a*.5,e?"255,205,186":"255,255,239",.55,_*.85,a*.21)}if(i===2){const x=Math.round(a*.498);o.save(),o.translate(0,x*2),o.scale(1,-1),o.drawImage(n,0,0,r,x,0,0,r,x),o.restore(),o.fillStyle=e?"#49608299":s?"#cbdeedcc":"#6aaaca8f",o.fillRect(0,x,r,a-x);for(let y=0;y<690;y++)o.fillStyle="rgba(255,255,255,"+l()*.48+")",o.fillRect(l()*r,x+l()*a*.12,l()*r*.052,.4+l()*1.7)}const d=s?e?"94,119,150":"247,251,255":e?"56,73,91":"236,239,231";if(c([[0,"transparent"],[.41,"rgba("+d+",0)"],[.55,"rgba("+d+",.26)"],[.637,"rgba("+d+",.95)"],[.68,"rgb("+d+")"],[1,s?e?"#3b4e6c":"#d9e7f1":e?"#1e2b40":"#dfe5dc"]]),u(t*.5,a*.76,e?"194,170,152":"255,253,244",e?.29:.95,t*.76,a*.48),s)for(let x=0;x<560;x++)o.fillStyle="rgba(255,255,255,"+(.34+l()*.59)+")",o.beginPath(),o.arc(l()*r,l()*a*.84,Math.max(.4,l()*_*.003),0,Math.PI*2),o.fill();eu??=p2(),o.fillStyle=o.createPattern(eu,"repeat"),o.fillRect(0,0,r,a)}function m2(n,t){let e=!1,i=0,s=0,r=!1;function a(){if(!t.clientWidth||!t.clientHeight)return;const l=Math.min(2,1800/t.clientWidth,1450/t.clientHeight);n.width=Math.round(n.clientWidth*l),n.height=Math.round(n.clientHeight*l),Pc(n,t.clientWidth*l,e,{bg:s,winter:r})}return new ResizeObserver(()=>{cancelAnimationFrame(i),i=requestAnimationFrame(a)}).observe(t),(l,c)=>{e===l&&c.bg===s&&r===c.winter||(e=l,s=c.bg,r=c.winter,a())}}const Bi={X:["Комната","#f7eedc"],A:["Спальня","#f6e5d6"],O:["Кухня-гостиная","#f4e3bf"],L:["Гостиная","#f7ebcb"],K:["Кухня","#e3ebd2"],H:["Холл","#eef1e8"],I:["Прихожая","#e5ece5"],T:["Тамбур","#e5ece5"],W:["Санузел","#d9ebf6"],Q:["Ванная","#cbe3f4"],G:["Гардеробная","#ebe2f4"],P:["Кладовая","#ebe4dc"],N:["Кабинет","#dce9e6"],M:["Котельная","#d4e7e2"],U:["Постирочная","#daedef"],R:["Гараж","#e4e6ed"],S:["Лестница","#ecece9"],J:["Детская","#f2dfe5"],Z:["Столовая","#f5e5bb"],F:["Мастерская","#e3e1ef"],B:["Сауна","#edd9c4"]},g2={C:"A",D:"A",E:"A",V:"A",Y:"X",w:"W",h:"H",g:"G",t:"T",p:"P",n:"N",m:"M",l:"L",q:"Q"},At=(n,t,e)=>[n,t,e.split(" ")],nu=(n,t,e,i)=>At([t,e,n],[245,355,i,600],"OSK OHK OHW OTW"),iu=(n,t,e,i=600)=>At([t,e,n],[Math.round(i*.44),Math.round(i*.65),i],"XSY XHY XWY"),su=At([450,660,950],[220,260,390,600,800],"KSW KHW LHA LTA L.."),ru=At([450,660,950],[210,285,340,455,600,800],"ASW AHW AHD CHD CPD C.."),_2=At([330,530,600,830,1200],[275,390,500,680,800],"AWwMO AHHHO CHHHO CTDDO CTDDO"),au=n=>At([300,600],[Math.round(n*.47),n-135,n],"LK LX TX"),ou=At([285,380,530,590,800],[300,410,505,700],"AACCC DHHWW DHHSS DHHSS"),v2={svoi:[At([340,550,900],[195,300,410,600],"XWO XHO YHO YTO")],sapfir:[At([195,300,410,800],[295,340,440,650,800],"WHSK WHSL WHLL TTLL ..LL"),At([200,300,420,800],[220,450,670,800],"WWSA CHHA CCDD ..DD")],individual:[At([375,640,820,1200],[300,410,600],"KLLA CLLD CWID")],timba:[At([200,310,450,620,650,900],[290,480,750,900],"MMWWAA TTTHSS .OOOOO .OOO.."),At([200,320,450,600,650,900],[300,500,700,795,900],"AACCCC WWHHSS GDDDDD .DDDDD .DDD..")],dachnik64:[At([400],[400],"X")],family6:[At([410,610,870,935,1220,1520],[375,395,510,580,740,950],"LLAACD LLHHHD LLHHHD KMTWEE KMTWEE KMTwEE")],bordomini:[At([245,270,420,750],[375,565,750],"KKLL SHHA WWTA"),At([185,300,420,750],[375,565,750],"AACC SHHD WWWD")],barn798:[At([215,350,410,620,700],[380,520,610,770,980],"KLLLL WHHHS WHSSS TTAAA MMAAA"),At([215,280,410,700],[390,610,980],"AACC WHHS GDDD")],bordo:[At([300,490,630,680,850],[380,590,650,800],"LLKKK ASHHW ASTTM ASTTM"),At([310,440,520,655,850],[380,520,600,800],"AACCC DHHHW DSHHW DSSww")],barn68:[nu(800,300,500,450),iu(800,300,500,480)],forester:[At([200,350,400,605,650,950],[220,340,610,870],"AAWWCC AAHHCC TLLLLK .LLLL.")],barn611:[At([335,550,900],[180,300,410,600],"XWO XHO YHO YTO")],lubimy4:[su,ru],cozymini:[At([400,480,580,800],[230,275,345,500,700],"ATTM AHHM AHHW OOOW OOOS"),ou],stupino:[At([280,500,610,900],[100,165,245,400,500,700,800],".TTM OTTM OTTW OSHW LSHA LLLA .LL."),At([280,500,610,900],[120,180,330,600,700],"AHHW ASHW ASHC ADDC .DD.")],forester2:[At([220,340,760,885,1100],[290,500,800,960],"MWAAC TLLHw KLLDD ..L..")],elba:[At([225,295,415,515,800],[325,540,900],"MMWAA TTHSS OOOOO"),At([280,400,510,800],[345,555,900],"AACC WHHS DDEE")],garage:[At([350,575,795,1250,1700],[305,500,800,1e3],"KSMAR KLLAR WLLTR .LL.."),At([350,575,795,1250],[300,400,510,800,1e3],"ASGC AHHC AHHD WHHD .NN.")],barnfamily:[At([360,570,630,880,1200],[260,450,520,800],"AWMMO AHHHO CHDDO CTDDO")],comfort:[At([400,570,800],[315,650,800],"KAA LHW L..")],family5:[At([440,650,820,1e3,1200],[380,540,900],"LAACC LHHHW KMwTD")],comfort3:[At([460,605,650,1e3],[215,375,610,760],"KWWA KHHA LTHC L...")],cozy2:[At([255,340,520,800],[345,550,750,900],"LLLK SHHW AATM AA.."),At([255,340,520,800],[345,550,750,900],"AACC SHHG DDHW DD..")],dachnik66:[At([165,310,600],[265,440,600],"KKL WHL HH.")],ruza:[At([350,570,790,1150],[180,275,465,690,900],"MSWA KSWA KLLA KLLT .LL."),At([350,560,790,1150],[230,355,700,900],"ASWC AHHC GHHD .HH.")],family3:[_2],timbaxl:[At([195,310,445,575,640,890],[335,565,800,865,1015],"MWWAAA TTHSSS TOOOOO .OOOOO .OOO.."),At([195,310,445,575,640,890],[345,565,800,865,1015],"AAACCC WWHSSS QDDGGG .DDGGG .DD...")],lubimy:[At([370,555,840],[250,490,600],"KSW LHX L.."),At([385,565,840],[220,290,410,515,600],"ASC AHC DHC DPC D..")],comfort4:[At([295,415,435,675,850,1e3],[350,570,765,1050],"AAACC. WHHHT. MMMLLL KKKLLL")],house68:[At([175,310,410,600],[410,545,620,660,800],"KKAA WHHS MHHS MHHH MM.."),At([175,300,410,600],[400,570,800],"AACC WHHS DDDD")],svetly:[At([320,400,525,650,725,1100],[240,345,420,515,575,750],"LLWwAA LLHHHA KGGHHC KGGTHC KMMTTC KMMTTC")],ruzamini:[At([300,500,700,1e3],[240,405,600,750],"ASWO ALLO TLLO .LL."),At([300,495,700,1e3],[235,440,620],"ASWC AHHC G..g")],lubimy3:[su,ru],familymini:[At([350,510,650,1e3],[190,390,470,750],"AWWO AHHO CHHO CTMO")],family7:[At([390,650,720,945,1100,1380],[270,315,500,620,870,950,1100],".OOOAA ROOOAA RMMOGW RCCHHW RCCTTD .CCTTD .CC..D")],dachnik68:[au(600)],barn609:[At([170,475,515,813],[125,300,609],"TWWX OOOX OOOY")],favorit:[At([425,580,680,850,970],[320,590,665,900],"OAAA. OHHHH OHHH. MWWT."),At([425,580,850,970],[315,440,460,590,690,900],"AAC. AHSS AHSS DHHH DHN. DWN.")],comfort2:[At([335,400,575,900],[180,305,420,605,750],"KKWA KKHA LLHC LLTC LL..")],sirius:[At([300,500,1e3],[160,300],"XWO XTO")],viking:[At([210,345,400,500,690,800],[440,625,950],"KKLLLL SHHHT. MWWAA."),At([220,310,380,510,700,800],[435,625,950],"AACCCC SHHHP. WWDDD.")],barn795:[At([235,310,500,700],[375,570,800,950],"LLLK SHHW AATM AA.."),At([235,310,350,500,700],[375,570,800,950],"XXYYY SHHHW DDDDP DD...")],ruza2:[At([185,350,565,790,1150],[300,330,440,680,880],"MISWA MKLLA KKLLA KKLLT ..LL."),At([350,555,790,1150],[230,355,475,700,900],"ASWC AHHC AHHD GEED .EE.")],lubimy2:[At([390,590,900],[245,380,540,650],"KSW LHA LTA L.."),At([390,590,900],[240,315,425,550,650],"ASC AHC DHC DPC D..")],family4:[At([335,455,565,645,750,990,1500],[265,405,440,595,810],"AWWwMKK AHHHHHL CHGGDDL CHGGDDL CTGGDDL")],greymini:[At([365,610,640,790,1200],[335,405,480,655,715,860],"ACCCO AHHHO DHHHO DWWTO DwwTO DwwTM")],dachnik65:[At([290,500],[245,400],"XK XH")],barn59:[At([300,570,690,900],[295,500],"OXYY OHHW")],family1:[At([320,450,530,650,740,1050],[290,435,750],"AMWWKK AHHHLL CCTTLL")],grey:[At([280,390,555,595,815,1e3,1060,1160,1450],[365,565,725,940],"AALLLLLCC WHLLLLLhw DDTUUMMEE DDTGGMMEE")],cozy:[At([395,575,800],[155,270,355,475,515,660,850,950],".TM KTM KHW KHW LHW LHS LLS LL."),ou],barn:[nu(900,370,570,460),iu(900,365,550)],dachnikm:[At([290,600],[95,180,265,600],"WS WT OT OO"),At([255,500,575],[95,195,600],"HSS HHH AAA")],family2:[At([335,530,835,1200],[275,355,475,535,800],"AWCO AHCO DHHO DTMO DTMO")],house66:[At([175,310,600],[230,415,440,600],"KKL WHL SHL SH."),At([195,300,600],[420,600],"AAC SHH")],sirius73:[At([225,730],[170,320],"WO HO")],barn69:[At([310,510,900],[180,300,400,600],"OWX OHX OHY .HY")],dachnik67:[au(500)],bordo2:[At([345,535,610,795,900],[410,620,770,1e3],"KLLLL WHHSS GTHAA MTTAA"),At([345,430,530,630,900],[300,430,645,1e3],"AGGGC AHHHC WHHSS DDEEE")]},$l="0123456789abcdefghijklmnopqrstuv",lo=24,Qa=n=>[...new Set(n)].sort((t,e)=>t-e),rr=n=>[...new Set(n.join(""))].filter(t=>t!=="."),Zl=n=>Array.from(n[0],(t,e)=>n.map(i=>i[e]).join("")),x2=(n,t)=>t?[n.y,n.x,Zl(n.rows)]:[n.x,n.y,n.rows],Zr=n=>!!n&&n!==".";function Lc(n,t,e,i){function s(r,a){const o=[0],l=[];for(let c=0;c<a.length;c++)a[c]!==l.at(-1)?(o.push(r[c+1]),l.push(a[c])):o[o.length-1]=r[c+1];return[o,l]}return[t,e]=s(t,e),[n,e]=s(n,Zl(e)),{x:n,y:t,rows:Zl(e),labels:Object.fromEntries(rr(e).map(r=>[r,i[r]]))}}function Jl([n,t,e]){const i=rr(e),s=Object.fromEntries(i.map((r,a)=>[$l[a],g2[r]||r]));return Lc([0,...n],[0,...t],e.map(r=>Array.from(r,a=>a==="."?a:$l[i.indexOf(a)]).join("")),s)}function Or(n){return n.custom?Array.from({length:n.floorCount},()=>Jl([[n.custom.width],[n.custom.depth],["X"]])):v2[n.id].map(Jl)}const lu=(n,t)=>n.findIndex(e=>e>t)-1;function sd(n,t,e){const i=t.slice(0,-1).map(s=>lu(n.x,s));return e.slice(0,-1).map(s=>i.map(r=>n.rows[lu(n.y,s)][r]).join(""))}function M2(n,t){if(n.x.at(-1)!==t.x.at(-1)||n.y.at(-1)!==t.y.at(-1))return!1;const e=Qa([...n.x,...t.x]),i=Qa([...n.y,...t.y]),s=r=>sd(r,e,i).join("").replace(/[^.]/g,"#");return s(n)===s(t)}function rd(n){const t=n.map(i=>[...i]),e=new Set;for(let i=0;i<t.length;i++)for(let s=0;s<t[i].length;s++){const r=t[i][s];if(!Zr(r))continue;if(e.has(r))return!1;e.add(r);const a=[[s,i]];for(;a.length;){const[o,l]=a.pop();t[l]?.[o]===r&&(t[l][o]=null,a.push([o+1,l],[o-1,l],[o,l+1],[o,l-1]))}}return!0}function ad(n,t){const{x:e,y:i,rows:s,labels:r}=n,a=o=>Array.isArray(o)&&o.length>=2&&o.length<=64&&o[0]===0&&o.every((l,c)=>Number.isInteger(l)&&(!c||l>o[c-1]));return a(e)&&a(i)&&Array.isArray(s)&&s.length===i.length-1&&s.every(o=>typeof o=="string"&&o.length===e.length-1&&/^[.0-9a-v]+$/.test(o))&&rr(s).length<=lo&&rr(s).every(o=>typeof r[o]=="string"&&Object.hasOwn(Bi,r[o]))&&M2(n,t)&&rd(s)}function cu(n,t,e){const i=(r,a)=>r.map(o=>Math.round(o*a/r.at(-1))),s={...n,x:i(n.x,t),y:i(n.y,e)};return ad(s,Jl([[t],[e],["X"]]))?s:null}function Dc(n,t){n.rows.forEach((e,i)=>Array.from(e,(s,r)=>{Zr(s)&&t(s,n.x[r],n.y[i],n.x[r+1],n.y[i+1])}))}function Oi(n){const t={};return Dc(n,(e,i,s,r,a)=>{const o=t[e]??={id:e,kind:n.labels[e],area:0,score:0};o.area+=(r-i)*(a-s)}),n.rows.forEach((e,i)=>Array.from(e,(s,r)=>{if(!Zr(s))return;const a=t[s],o=n.x[r],l=n.y[i];let c=e.length;for(let u=i;u<n.rows.length&&n.rows[u][r]===s;u++){let h=r;for(;h<c&&n.rows[u][h]===s;)h++;c=h;const m=n.x[h]-o,p=n.y[u+1]-l,g=m*p*Math.min(m/p,1.8,p/m*3);g>a.score&&Object.assign(a,{x:o,y:l,w:m,h:p,score:g})}})),Object.values(t)}function Li(n){const t=[];for(const e of[0,1]){const[i,s,r]=x2(n,e);for(let a=0;a<i.length;a++){let o;for(let l=0;l<r.length;l++){const c=r[l][a-1]||".",u=r[l][a]||".";if(c===u){o=null;continue}const h=!Zr(c)||!Zr(u);let m=a,p=a;for(;m>0&&r[l][m-1]===c;)m--;for(;p<r[l].length&&r[l][p]===u;)p++;const g=Math.min(i[a],i[m]+75),_=Math.max(i[a],i[p]-75);o&&o.a===c&&o.b===u?(o.end=s[l+1],o.low=Math.max(o.low,g),o.high=Math.min(o.high,_)):(o={axis:e,pos:i[a],start:s[l],end:s[l+1],outer:h,a:c,b:u,low:g,high:_},t.push(o))}}}return t}function od(n,t,e,i,s){const r=t?n.x:Qa([...n.x,e]),a=t?Qa([...n.y,e]):n.y;if(r.length>64||a.length>64)return n;const o=sd(n,r,a).map((l,c)=>Array.from(l,(u,h)=>t?s(u,a[c],r[h]):s(u,r[h],a[c])).join(""));return rd(o)?Lc(r,a,o,i):n}function Ia(n,t,e){if(t.outer)return t;const i=Li(n).filter(l=>!l.outer&&l.axis===t.axis&&l.pos===t.pos),s=i.findIndex(l=>l.start===t.start);if(s<0)return t;let r=s,a=s;for(;r>0&&i[r-1].end===i[r].start;)r--;for(;a<i.length-1&&i[a].end===i[a+1].start;)a++;const o=e?i.slice(r,a+1):[i[s]];return{...i[s],chain:o,joined:a>r,low:Math.max(...o.map(l=>l.low)),high:Math.min(...o.map(l=>l.high))}}function hu(n,t,e){if(t.outer||!Number.isFinite(e))return n;const i=Math.max(t.low,Math.min(t.high,Math.round(e)));if(t.pos===i)return n;const s=Math.min(i,t.pos),r=Math.max(i,t.pos);return od(n,t.axis,i,n.labels,(a,o,l)=>{if(o<s||o>=r)return a;const c=(t.chain||[t]).find(u=>l>=u.start&&l<u.end);return c&&(a===c.a||a===c.b)?i>t.pos?c.a:c.b:a})}function y2(n,t,e,i="X"){const s=Oi(n).find(h=>h.id===t),r=Object.keys(n.labels);if(!s||r.length>=lo||!Object.hasOwn(Bi,i))return null;const a=[...$l].find(h=>!r.includes(h)),o=e?s.y:s.x,l=e?s.h:s.w;if(l<150)return null;const c=Math.round(o+l/2),u=od(n,e,c,{...n.labels,[a]:i},(h,m)=>h===t&&m>=c?a:h);return u===n?null:{grid:u,next:a}}function b2(n,t,e){return Li(n).some(i=>!i.outer&&(i.a===t&&i.b===e||i.a===e&&i.b===t))?Lc(n.x,n.y,n.rows.map(i=>i.replaceAll(t,e)),n.labels):n}const Sn=n=>String(+(n/100).toFixed(2)).replace(".",","),pi=n=>String(+(n/1e4).toFixed(2)).replace(".",",")+" м²",ld=n=>Oi(n).reduce((t,e)=>t+e.area,0);function S2(n){const t=n.map(({x:e,y:i,rows:s,labels:r})=>[e,i,s,rr(s).map(a=>r[a]).join("")]);return btoa(JSON.stringify(t)).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function E2(n,t){try{if(!t||t.length>24e3||!/^[a-zA-Z0-9_-]+$/.test(t))return null;const e=JSON.parse(atob(t.replaceAll("-","+").replaceAll("_","/"))),i=Or(n);if(!Array.isArray(e)||e.length!==i.length)return null;const s=e.map(([r,a,o,l])=>{if(typeof l!="string"||l.length>lo)throw Error();const c=Object.fromEntries(rr(o).map((u,h)=>[u,l[h]]));return{x:r,y:a,rows:o,labels:c}});return s.every((r,a)=>ad(r,i[a]))?s:null}catch{return null}}const cd={width:900,depth:600,levels:1,roof:0,windows:0,porch:0,terrace:0},w2={roof:[["Барн","barn"],["Двускатная","dachnik68"],["Вальмовая","bordo"],["Плоская","sirius"],["Поперечная","individual"]],windows:[["Панорамные","barn798"],["Классика","svoi"],["Узкие","grey"],["В пол","barnfamily"]],porch:[["Без навеса"],["Крыльцо","individual"],["С козырьком","barn68"],["Веранда","dachnik64"],["Терраса","barn611"]],terrace:[["Нет"],["Слева","timba"],["Справа","sapfir"]]};function Ic(n){return"my"+[n.width/50,n.depth/50,n.levels,n.roof,n.windows,n.porch,n.terrace].map(t=>t.toString(36)).join("")}function Uc(n){if(!/^my[8-s][8-s][12][0-4][0-3][0-4][0-2]$/.test(n))return null;const[t,e,i,s,r,a,o]=[...n.slice(2)].map(F=>parseInt(F,36)),l=t*50,c=e*50,u=l/100,h=c/100,m=i===2,p={width:l,depth:c,levels:i,roof:s,windows:r,porch:a,terrace:o},g=["gable","gable","hip","flat","cross"][s],_=s===3?.18:Math.min(3.35,(s===4?h:s===2?Math.min(u,h):u)*[.27,.31,.25,0,.24][s]),f=m?s<2?5.25:6.25:3.52,d=["f","w","r","v"][r],x=u<5?18:23,y=(F,q=x)=>F+q+F+(100-q),M=m?"/"+y(r===0&&s<2?"t":d):"",T=y(r===2?"r":"w",25)+(m?"/"+y("w",25):""),R=d+x+"d50"+d+(100-x)+M,A=y(r===0&&!m?"p":d)+M,I=rs(u,h,g,f,_,[R,T,A,T],0,0,{tight:s===0}),E=[ae(0,0,Math.min(2.15,u),.92,"open")];a===1&&(E[0]=ae(0,0,Math.min(3.75,u),1.85,"truss")),a===2&&(E[0]=ae(0,0,2.52,1.58,"shed")),a===3&&(E[0]=ae(0,0,u,2,s<2&&!m?"span":"shed",0,{bars:!0,truss:s<2&&!m})),a===4&&(E[0]=ae(0,0,u,3,"open",0,{wide:!0})),o&&E.push(ae(o===1?3:1,0,Math.min(h,6),2.75,"shed",0,{screen:!0}));const w=Yt(I,"barn",E,{angle:.56});di[n]=w;const O={...Ni,roof:["seam",4],guard:!1};return{id:n,custom:p,name:"Свой дом",file:"Studio-"+n,dimensions:Sn(l)+"×"+Sn(c),area:pi(l*c*i),floors:m?"2 этажа":"1 этаж",floorCount:i,bedrooms:"Свой проект",trim:"Антрацит",zones:{front:"Передняя и задняя",side:"Боковые стены"},plans:[],planNames:[],views:[],start:O,design:w,camera:w.camera,url:"https://ddomst.ru/projects"}}const T2=[["sapfir","dom-karkasnyi-8x8-sapfir","Сапфир","8×8",127.2,2,3,2,4],["individual","dom-karkasnyi-6x12-individualnyi","Индивидуальный","6×12",74.2,1,3,1,4],["timba","dom-karkasnyi-9x9-timba","Тимба","9×9",149,2,5,2,4],["dachnik64","dom-karkasnyi-6x4-dacnik","Дачник","6×4",22.06,1,1,1,4],["family6","dom-karkasnyi-152x14-semeinyi-6","Семейный-6","15,2×14",157.4,1,4,1,4],["bordomini","dom-karkasnyi-75x75-bordo-mini","Бордо мини","7,5×7,5",103.8,2,4,2,4],["barn798","dom-karkasnyi-7x98-barn","Барн","7×9,8",117.8,2,4,2,4],["bordo","dom-karkasnyi-85x80-bordo","Бордо","8,5×8",134.1,2,4,2,4],["barn68","dom-karkasnyi-6x8-barn","Барн","6×8",76.7,2,3,2,4],["forester","dom-karkasnyi-95x85-forester","Форестер","9,5×8,5",72.6,1,2,1,4],["barn611","dom-karkasnyi-6x11-barn","Барн","6×11",62.3,1,2,1,4],["lubimy4","dom-karkasnyi-8x95-liubimyi-4","Любимый-4","8×9,5",130,2,4,2,4],["cozymini","dom-karkasnyi-7x8-uiutnyi-mini","Уютный мини","7×8",99.7,2,4,2,4],["stupino","dom-karkasnyi-8x9-stupino","Ступино","8×9",140.3,2,4,2,4],["forester2","dom-karkasnyi-110x110-forester-2","Форестер-2","11×11",111.9,1,3,2,4,["План","Объёмный план"]],["elba","dom-karkasnyi-8x9-elba","Эльба","8×9",146.6,2,5,2,4],["garage","dom-karkasnyi-10x21-s-garazom-i-terrasoi","С гаражом и террасой","10×21",269.9,2,5,2,4],["barnfamily","dom-karkasnyi-15x8-barn-semeinyi","Барн — Семейный","15×8",120,1,3,1,3],["comfort","dom-karkasnyi-75x8-komfortnyi","Комфортный","7,5×8",48.3,1,1,1,4],["family5","dom-karkasnyi-9x15-semeinyi-5","Семейный-5","9×15",125.9,1,3,1,4],["comfort3","dom-karkasnyi-85x10-komfortnyi-3-s-terrasoi","Комфортный-3 с террасой","8,5×10",94.05,1,2,1,4],["cozy2","dom-karkasnyi-80x90-uiutnyi-2","Уютный-2","8×9",123.6,2,4,2,4],["dachnik66","dom-karkasnyi-6x6-dacnik","Дачник","6×6",31.77,1,1,1,4],["ruza","dom-karkasnyi-140x90-ruza","Руза","14×9",189,2,4,2,4],["family3","dom-karkasnyi-15x8-semeinyi-3","Семейный-3","15×8",115.8,1,3,2,4,["Вариант 1","Вариант 2"]],["timbaxl","dom-karkasnyi-89x1015-timba-xl","Тимба XL","8,9×10,15",161.4,2,4,2,4],["lubimy","dom-karkasnyi-6x84-liubimyi","Любимый","6×8,4",85.24,2,4,2,4],["comfort4","dom-karkasnyi-10x11-komfortnyi-4","Комфортный-4","10×11",100.5,1,2,1,4],["house68","dom-karkasnyi-6x8","Каркасный дом","6×8",82.7,2,4,2,4],["svetly","dom-karkasnyi-11x75-svetlyi","Светлый","11×7,5",90.5,1,2,2,4,["План","Объёмный план"]],["ruzamini","dom-karkasnyi-75x10-ruza-mini","Руза-мини","7,5×10",132.9,2,3,2,4],["lubimy3","dom-karkasnyi-8x95-liubimyi-3","Любимый-3","8×9,5",136,2,4,2,4],["familymini","dom-karkasnyi-125x75-semeinyi-mini","Семейный мини","12,5×7,5",89,1,2,1,4],["family7","dom-karkasnyi-138x110-semeinyi-7","Семейный-7","13,8×11",126.5,1,3,1,4],["dachnik68","dom-karkasnyi-6x8-dacnik","Дачник","6×8",44.2,1,1,1,4],["svoi","dom-karkasnyi-6x9-dlia-svoix","для СВОих","6×9",52,1,2,1,4],["barn609","dom-karkasnyi-609x1023-barn","Барн","6,09×10,23",54.2,1,2,1,4],["favorit","dom-karkasnyi-97x90-favorit","Фаворит","9,7×9",138.5,2,4,2,4],["comfort2","dom-karkasnyi-75x9-komfortnyi-2","Комфортный-2","7,5×9",60.95,1,2,1,4],["sirius","dom-karkasnyi-3x10-sirius","Сириус","3×10",25.1,1,1,1,1],["viking","dom-karkasnyi-8x95-viking","Викинг","8×9,5",131.3,2,4,2,4],["barn795","dom-karkasnyi-7x95-barn","Барн","7×9,5",110.4,2,3,2,4],["ruza2","dom-karkasnyi-146x91-ruza-2","Руза-2","14,6×9,1",201,2,5,2,4],["lubimy2","dom-karkasnyi-65x90-liubimyi-2","Любимый-2","6,5×9",99.2,2,4,2,4],["family4","dom-karkasnyi-15x81-semeinyi-4","Семейный-4","15×8,1",115.6,1,3,1,4],["greymini","dom-karkasnyi-15x86-grei-mini","Грей мини","15×8,6",118.4,1,3,1,4],["dachnik65","dom-karkasnyi-6x5-dacnik","Дачник","6×5",27.38,1,1,1,4],["barn59","dom-karkasnyi-50x90-barn-odnoetaznyi","Барн","5×9",38.6,1,2,1,4],["family1","dom-karkasnyi-135x75-semeinyi-1","Семейный-1","13,5×7,5",99.7,1,2,1,4],["grey","dom-karkasnyi-145x94-grei","Грей","14,5×9,4",116.6,1,4,1,4],["cozy","dom-karkasnyi-80x95-uiutnyi","Уютный","8×9,5",107,2,3,2,4],["barn","dom-karkasnyi-6x9-barn","Барн","6×9",96.1,2,3,2,4],["dachnikm","dom-karkasnyi-60x60-dacnik-m","Дачник-М","6×6",57.56,2,2,2,4],["family2","dom-karkasnyi-15x8-semeinyi-2","Семейный-2","15×8",115.9,1,3,1,4],["house66","dom-karkasnyi-6x6","Каркасный дом","6×6",60.7,2,2,2,4],["sirius73","dom-karkasnyi-73x58-s-terrasoi-sirius","Сириус с террасой","7,3×5,8",38.25,1,1,2,1,["План","Объёмный план"]],["barn69","dom-karkasnyi-60x90-barn-odnoetaznyi","Барн","6×9",47.08,1,2,1,4],["dachnik67","dom-karkasnyi-6x7-dacnik","Дачник","6×7",38.17,1,1,1,4],["bordo2","dom-karkasnyi-100x95-bordo-2","Бордо-2","10×9,5",182.2,2,5,2,4]],en={barn:{id:"barn",name:"Барн",dimensions:"6×9",area:"96,1 м²",floors:"2 этажа",bedrooms:"3 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-6x9-barn",cover:"projects/barn.webp",plans:["plan-1.jpg","plan-2.jpg"],file:"Barn-6x9",start:Ni,inserts:!0,trim:"Чёрные",camera:{angle:-.982,pitch:.156,target:2.98,minHeight:11.82,extent:9.12}},svoi:{id:"svoi",name:"для СВОих",dimensions:"6×9",area:"52 м²",floors:"1 этаж",bedrooms:"2 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-6x9-dlia-svoix",cover:"projects/svoi.webp",plans:["plan-svoi.jpg"],file:"Svoi-6x9",inserts:!1,trim:"Белые",start:{...Ni,front:["siding",2],side:["siding",2],uniform:!0,roof:["shingle",4],windows:["pvc",0],soffits:["perforated",0],base:["stone",4],porch:["timber",4],guard:!1,trim:!0},camera:{angle:-.785,pitch:.176,target:2.25,minHeight:9.94,extent:7.7}},timbaxl:{id:"timbaxl",name:"Тимба XL",dimensions:"8,9×10,15",area:"161,4 м²",floors:"2 этажа",bedrooms:"4 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-89x1015-timba-xl",cover:"projects/timbaxl.webp",plans:["plan-timba-1.jpg","plan-timba-2.jpg"],file:"Timba-XL",inserts:!1,trim:"Белые",zones:{front:"Первый этаж",side:"Второй этаж"},start:{...Ni,front:["brick",0],side:["siding",5],roof:["tile",4],windows:["pvc",0],soffits:["perforated",0],base:["brick",10],porch:["timber",0],guard:!1,trim:!0,carport:!0},camera:{angle:.33,pitch:.156,target:3.34,minHeight:12.4,extent:10.46,width:22.3}}},A2={slate:["brick",9,4],coffee:["timber",4,4],ash:["brick",9,4,!1,["siding",6]],red:["siding",12,4],blue:["siding",13,4],azure:["siding",17,6],yellow:["siding",15,4],teal:["siding",14,4],orange:["siding",16,4],sand:["timber",7,6],cream:["siding",1,6],ivory:["brick",6,6,!0],granite:["brick",7,6,!0],latte:["brick",8,6,!0],sage:["siding",10,4],tan:["brick",0,4],dust:["siding",11,4],ice:["siding",6,4],barn:["plank",1,4,!0,["metal",4]],whitebarn:["plank",6,5,!0,["metal",5]],blackbarn:["plank",2,5,!0,["metal",5]],modular:["plank",11,5,!0,["metal",5]],modern:["plank",2,5,!0,["metal",5]],graphite:["siding",5,4],cedar:["timber",2,4],half:["siding",0,6,!0],brick:["brick",2,4],contrast:["siding",0,4,!0,["timber",3]]},uu=(n,t)=>Array.from({length:n},(e,i)=>t+(i+1)+".webp");for(const[n,t,e,i,s,r,a,o,l,c]of T2){const u="houses/"+n;if(!Object.hasOwn(en,n)){const m=di[n],[p,g,_,f=!1,d]=A2[m.finish],x=[p,g],y={...Ni,front:x,side:d||x,uniform:!d,roof:[m.blocks[0].tight?"seam":m.blocks[0].roof==="flat"?"metal":"tile",_],windows:["pvc",f?3:0],soffits:["perforated",f?4:0],base:["stone",4],porch:["timber",f?4:7],guard:!1,trim:!0,rail:!m.decks[0]?.wide};en[n]={id:n,name:e,dimensions:i,area:String(s).replace(".",",")+" м²",floors:r===2?"2 этажа":"1 этаж",bedrooms:a+(a===1?" спальня":a===5?" спален":" спальни"),cover:u+".webp",plans:uu(o,u+"-p"),file:n,url:"https://ddomst.ru/projects/"+t,trim:f?"Антрацит":"Белые",zones:m.storeys?{front:"Первый этаж",side:"Второй этаж"}:{front:"Передняя и задняя",side:"Боковые стены"},start:y,design:m,camera:m.camera}}const h=en[n];h.views=uu(l,u+"-v"),h.planNames=c||(o===2?["1 этаж","2 этаж"]:["План"]),h.areaValue=s,h.floorCount=r,h.beds=a,n.startsWith("sirius")&&(h.plans.push(...h.views),h.planNames=[...h.planNames,"План с мебелью"],h.views=[])}const ar=n=>n.name+" "+n.dimensions+" м",Nc=n=>[n.area,n.floors,n.bedrooms],Jr=en.barn;function hd(n,t,e=!1,i,s=null,r=""){const a=s?"~f"+S2(s):"",o=r?"~e"+r:"";return(n===Jr?"":n.id+"-")+cs(t)+sl(i)+(e?"~v":"")+a+o}function hs(n){n==="create"&&(n=Ic(cd)+"~eb");const t=n.match(/~e([b12])$/)?.[1];t&&(n=n.slice(0,-3));const[e,i,...s]=n.split("~f");if(s.length)return null;n=e;const r=n.endsWith("~v"),a=(r?n.slice(0,-2):n).split("~p");if(a.length>2)return null;const o=a[0],l=o.indexOf("-"),c=Object.hasOwn(en,o)||o.startsWith("my")&&l<0,u=c?o:l<0?Jr.id:o.slice(0,l),h=Object.hasOwn(en,u)?en[u]:Uc(u);if(!h)return null;const m=c?{...h.start}:u2(o.slice(l+1),h.start);if(!m)return null;const p={project:h,settings:m};if(i!==void 0){const g=E2(h,i);if(!g)return null;p.plans=g}if(t){if(t==="b"?!h.custom:Number(t)>h.floorCount)return null;p.view=t}return r&&(p.evening=!0),a.length===2&&(p.plot=Nd(u,a[1]),!p.plot)?null:p}const $o="#263e39",Zo="#087855";function Ql(n){return n.axis?[n.start,n.pos,n.end,n.pos]:[n.pos,n.start,n.pos,n.end]}function tc(n,t="",e=null,i=!1){const s=n.x.at(-1),r=n.y.at(-1),a=Math.max(570,s,r)/900,o=64*a,l=9*a,c=15*a,u=['<svg xmlns="http://www.w3.org/2000/svg" class="blueprint" role="group" aria-label="Схема этажа" viewBox="'+[-o,-o,s+o*1.35,r+o*1.35].join(" ")+'" font-family="Onest Variable, Arial, sans-serif">'],h=(f,d,x,y="")=>'<path d="M'+f[0]+" "+f[1]+"L"+f[2]+" "+f[3]+'" stroke="'+d+'" stroke-width="'+x+'" '+y+"/>";function m(f,d){u.push('<g transform="'+d+'" stroke="#739187" stroke-width="'+a*1.3+'">','<path d="M0 0H'+f+"M0 "+-12*a+"v"+24*a+"M"+f+" "+-12*a+"v"+24*a+'"/>','<rect x="'+(f/2-a*59)+'" y="'+-17*a+'" width="'+a*118+'" height="'+a*34+'" fill="#eff5f1" rx="'+11*a+'" stroke="none"/>','<text text-anchor="middle" x="'+f/2+'" y="'+8*a+'" font-size="'+a*23+'" fill="#436459" stroke="none" font-weight="570">'+Sn(f)+" м</text></g>")}m(s,"translate(0 "+-37*a+")"),m(r,"translate("+-37*a+" "+r+") rotate(-90)");const p=Oi(n),g={};Dc(n,(f,d,x,y,M)=>g[f]=(g[f]||"")+"M"+d+" "+x+"H"+y+"V"+M+"H"+d+"Z");for(const[f,d]of p.entries()){const[x,y]=Bi[d.kind],M=t===d.id,T=x+" · "+pi(d.area);u.push('<path d="'+g[d.id]+'" fill="'+(M?"#c2ebd5":y)+'" data-room="'+d.id+'" '+(i?'role="button" tabindex="0" aria-label="'+T+'" aria-pressed="'+M+'"':"")+"><title>"+T+"</title></path>");const R=d.x+d.w/2,A=d.y+d.h/2,I=Math.min((i&&globalThis.innerWidth<590?30:24)*a,d.h*.3,(d.w-19*a)/(Math.max(7,x.length)*.56)),E=I<15*a,w=E?Math.min(25*a,d.w*.43,d.h*.4):I;u.push('<g pointer-events="none" text-anchor="middle" transform="translate('+R+" "+A+')" fill="'+(M?"#00593f":$o)+'" font-size="'+w+'">'),E?u.push('<text y="'+w*.32+'" font-weight="680">'+(f+1)+"</text>"):u.push('<text y="'+-w*.28+'" font-weight="650">'+x+'</text><text y="'+w*1.02+'" font-size="'+w*.91+'" opacity=".85">'+pi(d.area)+"</text>"),u.push("</g>")}const _=Li(n);for(const f of _)u.push(h(Ql(f),$o,f.outer?c:l,'stroke-linecap="square" pointer-events="none"'));if(i)for(const[f,d]of _.entries()){if(d.outer)continue;const x=Ql(d),y=(x[0]+x[2])/2,M=(x[1]+x[3])/2,T=e&&e.axis===d.axis&&e.pos===d.pos&&(e.chain||[e]).some(A=>A.start===d.start),R=T?Zo:"#668b7d";u.push('<g data-wall="'+f+'" role="button" tabindex="0" aria-label="Перегородка '+Sn(d.end-d.start)+' м" class="'+(d.axis?"across":"upright")+'">',h(x,"transparent",42*a),h(x,T?"#04965b":$o,T?l*1.48:l)),d.end-d.start>=52*a&&u.push('<g transform="translate('+y+" "+M+") rotate("+(d.axis?90:0)+") scale("+a+')">','<rect x="-20" y="-13" width="40" height="26" rx="12" stroke="'+R+'" fill="'+(T?Zo:"white")+'" stroke-width="2"/>','<path d="M-5 -5L-11 0L-5 5M5 -5L11 0L5 5" stroke="'+(T?"white":Zo)+'" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'),u.push("</g>")}return u.push("</svg>"),u.join("")}const du={type:"change"},Oc={type:"start"},ud={type:"end"},Ua=new xc,fu=new ci,R2=Math.cos(70*Za.DEG2RAD),Pe=new K,rn=2*Math.PI,he={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jo=1e-6;class C2 extends Am{constructor(t,e=null){super(t,e),this.state=he.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:js.ROTATE,MIDDLE:js.DOLLY,RIGHT:js.PAN},this.touches={ONE:Ws.ROTATE,TWO:Ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new os,this._lastTargetPosition=new K,this._quat=new os().setFromUnitVectors(t.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rh,this._sphericalDelta=new Rh,this._scale=1,this._panOffset=new K,this._rotateStart=new zt,this._rotateEnd=new zt,this._rotateDelta=new zt,this._panStart=new zt,this._panEnd=new zt,this._panDelta=new zt,this._dollyStart=new zt,this._dollyEnd=new zt,this._dollyDelta=new zt,this._dollyDirection=new K,this._mouse=new zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=L2.bind(this),this._onPointerDown=P2.bind(this),this._onPointerUp=D2.bind(this),this._onContextMenu=z2.bind(this),this._onMouseWheel=N2.bind(this),this._onKeyDown=O2.bind(this),this._onTouchStart=F2.bind(this),this._onTouchMove=B2.bind(this),this._onMouseDown=I2.bind(this),this._onMouseMove=U2.bind(this),this._interceptControlDown=H2.bind(this),this._interceptControlUp=k2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(du),this.update(),this.state=he.NONE}update(t=null){const e=this.object.position;Pe.copy(e).sub(this.target),Pe.applyQuaternion(this._quat),this._spherical.setFromVector3(Pe),this.autoRotate&&this.state===he.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=rn:i>Math.PI&&(i-=rn),s<-Math.PI?s+=rn:s>Math.PI&&(s-=rn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Pe.setFromSpherical(this._spherical),Pe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Pe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Pe.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new K(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new K(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Pe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ua.origin.copy(this.object.position),Ua.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ua.direction))<R2?this.object.lookAt(this.target):(fu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ua.intersectPlane(fu,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Jo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jo||this._lastTargetPosition.distanceToSquared(this.target)>Jo?(this.dispatchEvent(du),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?rn/60*this.autoRotateSpeed*t:rn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Pe.setFromMatrixColumn(e,0),Pe.multiplyScalar(-t),this._panOffset.add(Pe)}_panUp(t,e){this.screenSpacePanning===!0?Pe.setFromMatrixColumn(e,1):(Pe.setFromMatrixColumn(e,0),Pe.crossVectors(this.object.up,Pe)),Pe.multiplyScalar(t),this._panOffset.add(Pe)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Pe.copy(s).sub(this.target);let r=Pe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function P2(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function L2(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function D2(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ud),this.state=he.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function I2(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=he.DOLLY;break;case js.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=he.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=he.ROTATE}break;case js.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=he.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=he.PAN}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Oc)}function U2(n){switch(this.state){case he.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case he.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case he.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function N2(n){this.enabled===!1||this.enableZoom===!1||this.state!==he.NONE||(n.preventDefault(),this.dispatchEvent(Oc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ud))}function O2(n){this.enabled!==!1&&this._handleKeyDown(n)}function F2(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ws.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=he.TOUCH_ROTATE;break;case Ws.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=he.TOUCH_PAN;break;default:this.state=he.NONE}break;case 2:switch(this.touches.TWO){case Ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=he.TOUCH_DOLLY_PAN;break;case Ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=he.TOUCH_DOLLY_ROTATE;break;default:this.state=he.NONE}break;default:this.state=he.NONE}this.state!==he.NONE&&this.dispatchEvent(Oc)}function B2(n){switch(this._trackPointer(n),this.state){case he.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case he.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case he.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case he.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=he.NONE}}function z2(n){this.enabled!==!1&&n.preventDefault()}function H2(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function k2(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function G2(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new nn;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let m=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p])}if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0;const h=[];for(let m=0;m<n.length;++m){const p=n[m].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=n[m].attributes.position.count}l.setIndex(h)}for(const u in r){const h=pu(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<h;++m){const p=[];for(let _=0;_<a[u].length;++_)p.push(a[u][_][m]);const g=pu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function pu(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new wn(a,e,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let m=0,p=u.count;m<p;m++)for(let g=0;g<e;g++){const _=u.getComponent(m,g);o.setComponent(m+h,g,_)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const V2=new ms;function gs(){const n=new Ie,t=new Map;function e(h,m={}){return m.map||Object.keys(m).length?new sr({color:h,...m}):(t.has(h)||t.set(h,new sr({color:h})),t.get(h))}function i(h,m=0,p=0,g=0,_=0){const f=new Ie;return h.add(f),f.position.set(m,p,g),f.rotation.y=_,f}function s(h,m,p,g=0,_=0,f=0){const d=new Ee(m,typeof p=="string"?e(p):p);return d.position.set(g,_,f),h.add(d),d}function r(h,m,p,g,_,f,d,x){const y=s(h,V2,m,p,g,_);return y.scale.set(f,d,x),y}function a(h,m,p,g,_,f,d,x,y){const M=r(h,m,(p+_)/2,(g+f)/2,d,Math.hypot(p-_,g-f),x,y);return M.rotation.z=Math.atan2(f-g,_-p),M}function o(h,m,p,g,_,f,d,x,y,M=10){const T=new K(f-p,d-g,x-_),R=s(h,new vi(y,y,T.length(),M),m,(p+f)/2,(g+d)/2,(_+x)/2);return R.quaternion.setFromUnitVectors(new K(0,1,0),T.normalize()),R}function l(h,m,p,g,_=(f,d)=>[f/2.4,d/2.4]){const f=[],d=[],x=[];p.forEach(([M,T],R)=>{f.push(M,T,g),d.push(..._(M,T)),R>=2&&x.push(0,R-1,R)});const y=new nn;return y.setAttribute("position",new Te(f,3)),y.setAttribute("uv",new Te(d,2)),y.setIndex(x),y.computeVertexNormals(),s(h,y,m)}function c(h,m,p,g,_,f,d,x){return l(h,m,[[p,_],[g,_],[g,f],[p,f]],d,x)}function u(h=n){h.updateWorldMatrix(!0,!0);const m=new Map,p=new Ie;return h.traverse(g=>{if(!g.isMesh)return;const _=g.material;m.has(_)||m.set(_,[]);let f=g.geometry;f=f.index?f.toNonIndexed():f.clone(),f.applyMatrix4(g.matrixWorld),m.get(_).push(f)}),m.forEach((g,_)=>{const f=new Ee(G2(g),_);f.castShadow=f.receiveShadow=!_.transparent,p.add(f),g.forEach(d=>d.dispose())}),p}return{root:n,material:e,group:i,add:s,box:r,beam:a,pole:o,polygon:l,panel:c,batch:u}}function co(n){return new _i({uniforms:{panorama:{value:n},dusk:{value:0}},vertexShader:`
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
      }`})}function W2(n){const t=new Cc({alpha:!0,antialias:!0}),e=new yc,i=new Ac(-1,1,1,-1,.1,180),s=t.domElement;t.setPixelRatio(Math.min(2,window.devicePixelRatio)),s.setAttribute("aria-label","Объёмный план этажа. Потяните, чтобы повернуть."),n.append(s);const r=new C2(i,s);i.position.set(13,25,20),r.maxPolarAngle=1.34,r.minPolarAngle=.08,r.enablePan=!1,r.minZoom=.65,r.maxZoom=4.5,r.update();const a=new $r("#fff8e6",2.03);a.position.set(6,13,7),a.castShadow=!0,a.shadow.mapSize.set(1536,1536),Object.assign(a.shadow.camera,{top:16,bottom:-16,left:-16,right:16,near:.1,far:48}),a.shadow.normalBias=.011,a.shadow.bias=-15e-5,t.shadowMap.enabled=!0,t.shadowMap.type=io,e.add(a,new Tc("#fcffff","#cee1ea",1.73));let o,l=10;function c(){const p=n.clientWidth,g=n.clientHeight;if(!p||!g||!o)return;const _=l*1.07*Math.max(1,g/p)/2;Object.assign(i,{left:-_*p/g,right:_*p/g,top:_,bottom:-_}),i.updateProjectionMatrix(),(s.clientWidth!==p||s.clientHeight!==g)&&t.setSize(p,g),t.render(e,i)}new ResizeObserver(c).observe(n),r.addEventListener("change",c);function h(){o&&(e.remove(o),o.traverse(p=>{p.isMesh&&(p.geometry.dispose(),p.material.dispose())}),o=null)}function m(p,g){h();const{root:_,box:f,batch:d}=gs(),x=p.x.at(-1),y=p.y.at(-1);l=Math.hypot(x,y)/100+1.55,Dc(p,(M,T,R,A,I)=>{const E=(A-T)/100,w=(I-R)/100,O=(T+A-x)/200,F=(R+I-y)/200;f(_,"#445954",O,-.137,F,E,.23,w),f(_,g===M?"#98ddb9":Bi[p.labels[M]][1],O,-.02,F,E,.04,w)});for(const M of Li(p)){const[T,R,A,I]=Ql(M),E=(A-T)/100,w=(I-R)/100,O=M.outer?.165:.105,F=M.outer?1.19:1.04,q=(T+A-x)/200,st=(R+I-y)/200;f(_,"#f8f6ec",q,F/2,st,E+O,F,w+O),f(_,M.outer?"#233e38":"#53746b",q,F,st,E+O+.004,.043,w+O+.004)}o=d(),e.add(o),c()}return{show:m,clear:h,zoom(p){i.zoom=p?Za.clamp(i.zoom*p,.65,4.5):1,c()}}}const an=(n,t,e="",i="",s=!1)=>'<button class="'+i+'" data-tool="'+n+'" title="'+t+'" aria-label="'+t+'"'+(s?" disabled":"")+">"+(e?jt(e,18):"")+(i.includes("square-btn")?"":t)+"</button>",Ar=(n,t,e,i=!1)=>an(n,t,e,"square-btn",i),Ai=n=>' aria-pressed="'+!!n+'"',Bs=n=>Oi(n).sort((t,e)=>e.area-t.area)[0].id,X2=n=>Object.entries(Bi).map(([t,[e]])=>'<option value="'+t+'"'+(n===t?" selected":"")+">"+e+"</option>").join(""),q2=n=>Oi(n).map(({id:t,kind:e,area:i},s)=>"<li><span>"+(s+1)+". "+Bi[e][0]+"</span><b>"+pi(i)+"</b></li>").join("");function j2(n){return n.map((t,e)=>'<section class="print-plan"><h3>Этаж '+(e+1)+" · "+pi(ld(t))+"</h3>"+tc(t)+"<ol>"+q2(t)+"</ol><p>Эскиз планировки. Площади рассчитаны без вычета толщины стен.</p></section>").join("")}function Y2({asset:n,change:t,replace:e,prepare:i,reference:s,toast:r}){const a=C=>document.querySelector(C),o=a("#board"),l=a("#workshop"),c=a("#paper"),u=a("#volume");let h,m,p,g="",_=0,f,d,x,y,M=!1,T=1,R=[],A=[],I=!0;const E=()=>m[_],w=()=>Oi(E()).find(C=>C.id===f);function O(C,S,v=""){h=C,m=S||Or(C),I=!0,p=!!S,_=0,R=[],A=[],f=Bs(E()),d=null,T=1,M=!1,a("#construct-tab").hidden=!C.custom,document.body.classList.toggle("custom-house",!!C.custom),F(v)}function F(C=""){x=null,C==="b"&&!h.custom&&(C=""),C&&C!=="b"&&(C=String(Math.min(h.floorCount,Math.max(1,Number(C)||1)))),g=C,C&&i();const S=C&&C!=="b";l.hidden=!C,o.hidden=!S,S||y?.clear(),C&&(a("#panel").hidden=!0,a("#yard-panel").hidden=!0);for(const[v,U]of[["house",!C],["yard",!1],["edit",S],["construct",C==="b"]])a(".editor-tabs [data-action="+v+"]").setAttribute("aria-pressed",String(!!U));document.body.classList.toggle("drawing-mode",!!S),l.scrollTop=0,S&&Number(C)-1!==_&&(_=Number(C)-1,f=Bs(E()),d=null,T=1),C&&Rt()}const q=()=>({project:h,plans:m,dirty:p,index:_,room:f});function st(C=q()){R.push(C),R.length>60&&R.shift(),A=[]}function G(C,S){if(!C.length)return;S.push(q());const v=C.pop(),U=h.id!==v.project.id;({project:h,plans:m,dirty:p,index:_,room:f}=v),U&&e(h),g!=="b"&&(g=String(_+1)),d=null,Rt(),t()}function Y(C,S=f,v=null){C!==E()&&(st(),m=m.map((U,z)=>z===_?C:U),f=S,d=v,p=!0,Rt(),t())}function at(C){const S=Uc(Ic(C));if(!S||S.id===h.id)return;const v=Or(S).map((U,z)=>m[z]?cu(m[z],C.width,C.depth):U);if(v.some(U=>!U))return r("Сначала увеличьте слишком узкую комнату");st(),m=v,_=Math.min(_,m.length-1),f=Bs(E()),d=null,h=S,e(h),Rt(),t()}function et(){return'<div class="history">'+Ar("undo","Отменить","Undo2",!R.length)+Ar("redo","Повторить","Redo2",!A.length)+"</div>"}function pt(){const C=h.custom,S=(U,z)=>'<div class="size-control"><label>'+z+"</label><div>"+an(U+"-","Уменьшить","Minus","square-btn",C[U]===400)+"<strong>"+Sn(C[U])+" м</strong>"+an(U+"+","Увеличить","Plus","square-btn",C[U]===1400)+"</div></div>";let v='<div class="bench-row"><h2>Соберите дом</h2>'+et()+'</div><div class="size-pair">'+S("width","Ширина")+S("depth","Глубина")+'</div><div class="pair levels">'+[1,2].map(U=>'<button data-tool="levels'+U+'"'+Ai(C.levels===U)+">"+U+(U===1?" этаж":" этажа")+"</button>").join("")+"</div>"+an("draw","Планировать комнаты","plan","solid wide-btn");for(const[U,z]of[["roof","Форма крыши"],["windows","Окна"],["porch","Вход и терраса"],["terrace","Боковая веранда"]])v+="<h3>"+z+'</h3><div class="part-grid">'+w2[U].map(([$,Z],ot)=>{const B=en[Z];return'<button data-component="'+U+'" data-option="'+ot+'"'+Ai(C[U]===ot)+">"+(Z?'<img alt="" src="'+n(B.cover)+'">':"<i>"+jt("Minus")+"</i>")+"<span>"+$+(Z?"<small>"+B.name+" "+B.dimensions+"</small>":"")+"</span></button>"}).join("")+"</div>";l.innerHTML=v+'<p class="fineprint">Размеры задают основной корпус. Террасы и крыльцо находятся за контуром комнат. При изменении габаритов план растягивается вместе с корпусом.</p>'}function gt(C=E(),S=d){if(M)y??=W2(u),y.show(C,f);else{c.innerHTML=tc(C,f,S,!0);const v=c.firstChild;v.style.width=v.style.height=T*100+"%"}}function xt(C){if(!C)return"";const S=C.chain.at(-1).end-C.chain[0].start,v=C.joined?'<div class="pair scope"><button data-tool="whole"'+Ai(I)+'>Вся стена</button><button data-tool="part"'+Ai(!I)+">Участок стены</button></div>":"";return'<div class="wall-card"><div class="bench-row"><strong>Перегородка</strong><span>'+Sn(S)+" м</span></div>"+v+'<div class="wall-step">'+an("less","−10 см","","",C.pos===C.low)+"<b>"+Sn(C.pos)+" м "+(C.axis?"сверху":"слева")+"</b>"+an("more","+10 см","","",C.pos===C.high)+"</div>"+an("combine",C.joined&&I?"Объединить две комнаты":"Убрать стену","Combine","outline wide-btn")+"</div>"}function Rt(){if(!g)return;if(g==="b")return pt();const C=E(),S=Oi(C);C.labels[f]||(f=Bs(C));const v=w(),U=v.area===v.w*v.h?Sn(v.w)+" × "+Sn(v.h)+" м":"Сложный контур";a("#board-head").innerHTML="<div><h2>"+h.name+" <span>"+h.dimensions+" м</span></h2><p>"+S.length+" помещ. · "+pi(ld(C))+' · Эскиз</p></div><div class="view-switch"><button data-tool="flat"'+Ai(!M)+'>План</button><button data-tool="volume"'+Ai(M)+'>Объём</button><button data-action="outside" title="Вернуться к дому">Фасад</button></div>',a("#board-foot").innerHTML='<div class="view-switch floor-switch">'+m.map((B,J)=>'<button data-tool="floor'+J+'"'+Ai(J===_)+">"+(J+1)+" этаж</button>").join("")+"</div>"+(h.custom?an("shell","К дому","facade","board-link"):an("original","Оригинал","Scan","board-link"))+'<div class="view-switch zoom">'+Ar("zoomout","Отдалить","Minus")+Ar("fit","Вписать","Focus")+Ar("zoomin","Приблизить","Plus")+"</div>",c.hidden=M,u.hidden=!M,gt();const z=Li(C).filter(B=>!B.outer&&(B.a===f||B.b===f)),$=S.length>=lo,Z=v.h>=150,ot=v.w>=150;l.innerHTML='<div class="bench-row"><h2>Планировка</h2>'+et()+'</div><div class="room-controls"><div class="bench-row"><label for="room-kind">'+U+"</label><strong>"+pi(v.area)+'</strong></div><select id="room-kind" aria-label="Назначение комнаты">'+X2(v.kind)+"</select></div>"+xt(d)+'<div class="bench-row add-line"><strong>Добавить комнату</strong><small>Разделить выбранную</small></div><div class="pair">'+an("split0","По ширине","Columns2","solid",$||!ot)+an("split1","По глубине","Rows2","solid",$||!Z)+"</div>"+an("delete","Убрать комнату","Trash2","remove wide-btn",!z.length)+'<p class="plan-hint">'+(M?"Потяните объёмный план, чтобы повернуть его. Для перемещения стен выберите «План».":"Потяните за стрелки на стене или выберите её и меняйте положение с шагом 10 см. Внешний контур закреплён.")+"</p><h3>Помещения · "+S.length+'</h3><div class="room-list">'+S.map(({id:B,kind:J,area:lt},ft)=>'<button data-select="'+B+'"'+Ai(B===f)+'><i style="background:'+Bi[J][1]+'">'+(ft+1)+"</i>"+Bi[J][0]+"<span>"+pi(lt)+"</span></button>").join("")+"</div>"+(h.custom?'<h3>Готовая разбивка этажа</h3><div class="presets">'+["svoi","barn","individual"].map(B=>'<button data-layout="'+B+'">'+en[B].name+"</button>").join("")+"</div>":"")+'<div class="bottom-tools">'+an("reset","Вернуть исходный этаж","RotateCcw","outline wide-btn")+an("export","Скачать план SVG","Download","outline wide-btn")+'</div><p class="fineprint">Эскиз без толщины стен, окон и дверей. Площади ориентировочные. Изменения несущих конструкций, лестниц и инженерных сетей требуют проверки проектировщика.</p>'}function Dt(C,S=null){f=C,d=S?Ia(E(),S,I):null,l.scrollTop=0,Rt()}function vt(C,S,v){const U=Li(C).find(z=>z.axis===S.axis&&z.pos===v&&z.a===S.a&&z.b===S.b&&z.start<=S.start&&z.end>=S.end);return U?Ia(C,U,I):null}function V(C){const S=Math.max(d.low,Math.min(d.high,d.pos+C)),v=hu(E(),d,S);Y(v,f,vt(v,d,S))}function D(C){const S=Li(E()).filter($=>!$.outer&&($.a===f||$.b===f)),v=C?d:S.sort(($,Z)=>Z.end-Z.start-($.end-$.start))[0];if(!v)return;const U=f===v.a?v.b:v.a,z=C?f:U;Y(b2(E(),C?U:f,z),z),r("Помещения объединены")}function H(){const C=tc(E()).replace("<svg ",'<svg width="1400" height="1100" '),S=document.createElement("a");S.href=URL.createObjectURL(new Blob([C],{type:"image/svg+xml"})),S.download=h.file+"-floor-"+(_+1)+".svg",S.click(),setTimeout(()=>URL.revokeObjectURL(S.href),2e3)}function rt(C){const S=C.target.closest("button");if(!S||!g||S.disabled)return;const{tool:v,component:U,option:z,select:$,layout:Z}=S.dataset,ot=h.custom;if(U)return at({...ot,[U]:+z});if($)return Dt($);if(Z){const J=Or(en[Z]),lt=cu(J[_]||J[0],ot.width,ot.depth);lt&&Y(lt,Bs(lt));return}if(!v)return;if(v==="undo")return G(R,A);if(v==="redo")return G(A,R);if(v==="reset"){const J=Or(h)[_];return Y(J,Bs(J))}if(v==="export")return H();if(v==="original")return s(_);if(v==="draw"||v==="shell"||v.startsWith("floor")){F(v==="shell"?"b":String(v==="draw"?_+1:Number(v.at(-1))+1)),t();return}if(v==="volume"||v==="flat")return M=v==="volume",M||y?.clear(),Rt();if(v==="fit"||v.startsWith("zoom")){const J=v==="fit"?0:v==="zoomin"?1.25:.8;if(M)return y.zoom(J);const lt=Math.max(1,Math.min(3,T*J)),ft=(c.scrollLeft+c.clientWidth/2)/T,P=(c.scrollTop+c.clientHeight/2)/T;T=lt,gt(),c.scrollTo(ft*T-c.clientWidth/2,P*T-c.clientHeight/2);return}if(v==="whole"||v==="part")return I=v==="whole",d=Ia(E(),d,I),Rt();if(v==="more"||v==="less")return V(v==="more"?10:-10);if(v==="delete"||v==="combine")return D(v==="combine");if(v.startsWith("split")){const J=y2(E(),f,+v.at(-1));if(!J)return r("Выберите другое направление или помещение");Y(J.grid,J.next),l.scrollTop=0;return}if(v.startsWith("levels"))return at({...ot,levels:+v.at(-1)});const B=v.slice(0,-1);(B==="width"||B==="depth")&&at({...ot,[B]:ot[B]+(v.endsWith("+")?50:-50)})}l.addEventListener("change",C=>{C.target.id==="room-kind"&&Y({...E(),labels:{...E().labels,[f]:C.target.value}})}),o.addEventListener("click",rt),l.addEventListener("click",rt);function N(C){const S=C.target.closest("[data-room],[data-wall]");if(!S)return;const{wall:v,room:U}=S.dataset;if(U)return{id:U};const z=Li(E())[Number(v)];if(!(!z||z.outer))return{id:f===z.b?f:z.a,edge:Ia(E(),z,I)}}c.addEventListener("pointerdown",C=>{if(C.button!==0||x)return;const S=N(C);if(!S&&T===1)return;const{id:v,edge:U}=S||{id:f},z=c.firstChild.getScreenCTM().inverse(),$=Z=>{const ot=new DOMPoint(Z.clientX,Z.clientY).matrixTransform(z);return U?.axis?ot.y:ot.x};x={id:v,pointer:C.pointerId,edge:U,coord:$,start:$(C),x:C.clientX,y:C.clientY,left:c.scrollLeft,top:c.scrollTop},c.setPointerCapture(C.pointerId),U&&(C.preventDefault(),Dt(v,U))}),c.addEventListener("pointermove",C=>{if(!x||x.pointer!==C.pointerId)return;if(!x.edge){T>1&&c.scrollTo(x.left+x.x-C.clientX,x.top+x.y-C.clientY);return}const{edge:S,coord:v,start:U}=x,z=Math.min(S.high,Math.max(S.low,S.pos+10*Math.round((v(C)-U)/10)));if(z===x.pos)return;x.pos=z,x.g=hu(E(),S,z),x.w=vt(x.g,S,z)||S,gt(x.g,x.w);const $=l.querySelector(".wall-step b");$&&($.textContent=Sn(x.w.pos)+" м "+(S.axis?"сверху":"слева"));const Z=Oi(x.g).find(ot=>ot.id===f);l.querySelector(".room-controls strong").textContent=pi(Z.area),l.querySelector(".room-controls label").textContent=Z.area===Z.w*Z.h?Sn(Z.w)+" × "+Sn(Z.h)+" м":"Сложный контур"});function W(C){if(!x||x.pointer!==C.pointerId)return;const S=x;if(x=null,C.type==="pointerup"){if(S.edge&&S.g&&S.g!==E())return Y(S.g,f,S.w);if(!S.edge&&Math.hypot(S.x-C.clientX,S.y-C.clientY)<8)return Dt(S.id)}Rt()}for(const C of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(C,W);return c.addEventListener("keydown",C=>{const S=N(C);S&&["Enter"," "].includes(C.key)&&(C.preventDefault(),Dt(S.id,S.edge))}),window.addEventListener("keydown",C=>{!g||a("#modal").open||C.target.matches("input,select")||(C.metaKey||C.ctrlKey)&&C.key.toLowerCase()==="z"&&(C.preventDefault(),C.shiftKey?G(A,R):G(R,A))}),{load:O,show:F,get page(){return g},get edits(){return p?m:null},get plans(){return m}}}const zr=Object.values(en),ec=n=>n.toLowerCase().replaceAll("ё","е").replaceAll("хл","xl").replace(/(\d)\s*(?:на|[xх×*])\s*(?=\d)/g,"$1×").replace(/[,]/g,".").replace(/(\d+\.\d+|\d+)(?=×|\s|$)/g,t=>String(Number(t))).replace(/[^a-zа-я0-9×.]+/g," ").trim(),K2=new Map(zr.map(n=>[n,ec([n.name,n.dimensions,n.dimensions.split("×").reverse().join("×"),n.id,n.url.split("/").pop(),n.area,n.design?.blocks.some(t=>t.walls[0].includes("g"))?"гараж":""].join(" "))]));function $2({query:n="",floors:t="",beds:e="",area:i="",sort:s=""}){const r=ec(n).split(" "),a=zr.filter(o=>{if(t&&o.floorCount!==Number(t)||e&&Math.min(4,o.beds)!==Number(e)||i==="small"&&o.areaValue>=100||i==="medium"&&(o.areaValue<100||o.areaValue>=150)||i==="large"&&o.areaValue<150)return!1;const l=K2.get(o);return r.every(c=>c.includes("×")?l.split(" ").includes(c):r.length>1&&/^\d$/.test(c)?ec(o.name).split(" ").includes(c):l.includes(c))});return(s==="asc"||s==="desc")&&a.sort((o,l)=>(o.areaValue-l.areaValue)*(s==="asc"?1:-1)),s==="name"&&a.sort((o,l)=>o.name.localeCompare(l.name,"ru",{numeric:!0})||o.areaValue-l.areaValue),a}function Na(n,t,e){return'<label class="picker-select"><select name="'+n+'" aria-label="'+t+'"><option value="">'+t+"</option>"+e.map(([i,s])=>'<option value="'+i+'">'+s+"</option>").join("")+"</select>"+jt("ChevronDown",16)+"</label>"}let mu={};function Z2(n,t,e,i,s){const r='<form class="picker-tools"><label class="search">'+jt("Search",19)+'<input type="search" name="query" aria-label="Поиск домов" placeholder="Название или размер" autocomplete="off"></label>'+Na("floors","Этажи",[[1,"1 этаж"],[2,"2 этажа"]])+Na("beds","Спальни",[[1,"1 спальня"],[2,"2 спальни"],[3,"3 спальни"],[4,"4 и более"]])+Na("area","Площадь",[["small","До 100 м²"],["medium","100–149 м²"],["large","От 150 м²"]])+Na("sort","Сортировка",[["name","По названию"],["asc","Сначала компактные"],["desc","Сначала просторные"]])+'<button type="reset" title="Сбросить фильтры" aria-label="Сбросить фильтры">'+jt("RotateCcw",18)+"</button></form>";e('Выберите дом <span class="result-count" aria-live="polite"></span><button class="new-project" data-action="create">'+jt("Plus",17)+"Свой дом</button>",r+'<div class="picker-scroll"><div class="project-cards"></div><div class="no-projects" hidden>Подходящих домов нет<button class="btn secondary" type="button">Сбросить фильтры</button></div></div>',"catalog");const a=n.querySelector("form"),o=n.querySelector(".project-cards"),l=n.querySelector(".no-projects");if(location.hash!=="#catalog")for(const[u,h]of Object.entries(mu))a.elements.namedItem(u).value=h;function c(){const u=Object.fromEntries(new FormData(a)),h=$2(u);mu=h.length?u:{},n.querySelector(".result-count").textContent=h.length===zr.length?zr.length:h.length+" из "+zr.length,!u.sort&&h.includes(t)&&h.unshift(h.splice(h.indexOf(t),1)[0]),l.hidden=h.length!==0,a.querySelector("[type=reset]").disabled=!Object.values(u).some(Boolean),o.innerHTML=h.map((m,p)=>{const g=m===t;return'<button class="project-card" data-action="choose" data-project="'+m.id+'" aria-pressed="'+g+'"><img loading="'+(p<6?"eager":"lazy")+'" decoding="async" src="'+i(m.cover)+'" alt="">'+(g?'<span class="selected">'+jt("Check",14)+"Выбран</span>":"")+'<span class="name">'+m.name+" <span>"+m.dimensions+' м</span></span><span class="stats">'+s(m)+"</span></button>"}).join(""),o.parentElement.scrollTop=0}a.addEventListener("submit",u=>{u.preventDefault(),o.childElementCount===1&&o.firstElementChild.click()}),a.addEventListener("input",c),a.addEventListener("reset",u=>{u.preventDefault();for(const h of a.querySelectorAll("input,select"))h.value="";c()}),l.querySelector("button").onclick=()=>a.reset(),c()}function J2(n,t,e,i){const s=[t.cover,...t.views],r=s.map((c,u)=>u===0?"Обложка":(t.id==="barnfamily"?"Вид ":"Фасад ")+u);e(ar(t),'<div class="source-image plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб изображения"><img alt=""></button></div><div class="view-strip">'+s.map((c,u)=>'<button data-slide="'+u+'"><img alt="" src="'+i(c)+'">'+r[u]+"</button>").join("")+'</div><a href="'+t.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+jt("ArrowUpRight",16)+"</a>","sources");const a=n.querySelector(".source-image img"),o=[...n.querySelectorAll("[data-slide]")];function l(c){a.closest(".source-image").classList.remove("zoomed"),a.src=i(s[c]),a.alt=r[c]+" · "+t.name,o.forEach((u,h)=>u.setAttribute("aria-pressed",String(h===c)))}o.forEach((c,u)=>c.onclick=()=>l(u)),l(s.length>1?1:0)}const{PI:Rr,min:He,max:zs,hypot:Q2}=Math,gu="#fbfaf5",ri="#24282b",Cr="#17191b",vn=.65,ai=3.54,tv={w:[1.44,1.3,2.88],m:[1.15,1.38,2.76],s:[.83,1.96,2.72],r:[.81,1.16,2.88],q:[2,1.25,2.9],v:[.99,.81,2.95],f:[1.69,.75,2.99],t:[1.8,1,2.9],a:[1.27,.77,2.81],b:[1.05,.68,2.89],j:[1.01,2.61,4.99],p:[1.96,.81,2.96],y:[2.15,1.13,2.95],d:[1.14,.65,2.88],g:[3.03,.04,2.88]};function ev(n,t){const e=t.design,{root:i,group:s,material:r,box:a,beam:o,pole:l,panel:c,polygon:u,batch:h}=gs(),m=(S=.73)=>r(gu,{roughness:S}),p=e.blocks[0],g=t.start.windows[1]===3,_=m(),f=m(),d=m(.54),x=m(.56),y=m(),M=m(),T=m(),R=m(),A=m(.5),I=m(),E=m(),w=g?ri:gu,O=co(n.panorama),F=r("#bdbbb2",{metalness:.4,roughness:.36}),q=new An({color:"#fff1c8"}),st={guards:s(i),seams:s(i),rails:s(i)},G=[],Y=(S,v,U,z)=>s(S,v,0,U,z*Rr/2);function at(S,v,U){a(S,ri,v,U,.113,.155,.33,.173);for(const z of[-.135,.135])a(S,q,v,U+z,.124,.144,.051,.172);S.updateWorldMatrix(!0,!1),G.push(new K(v,U,.51).applyMatrix4(S.matrixWorld).toArray())}function et(S,v,U,z){if(z){a(S,R,v,1.456,.065,U+.185,2.912,.15),a(S,ri,v,1.411,.143,U,2.84,.06);for(let Z=0;Z<13;Z++)a(S,A,v,.114+Z*.213,.172,U-.051,.207,.061);a(S,ri,v,.68,.216,.33,.058,.068);return}const $=s(S,v,vn,0);a($,R,0,1.096,.076,U,2.207,.163),a($,Cr,0,1.054,.155,U-.114,2.137,.085),a($,"#383532",0,1.064,.194,U-.161,2.087,.041);for(const Z of[.531,1.582])a($,"#272726",0,Z,.217,U-.335,.901,.024),a($,"#393939",0,Z,.232,U-.422,.79,.023);a($,F,-.36,1.021,.239,.062,.157,.052),l($,F,-.36,1.048,.251,-.36,1.048,.32,.022),l($,F,-.36,1.048,.32,-.185,1.048,.32,.02),a($,Cr,0,.014,.196,U+.04,.033,.396)}function pt(S,v,U,z,$,Z,ot){const B=v-U/2,J=v+U/2,lt=zs($,Z)-z,ft=X=>$+(Z-$)*(X-B)/U;u(S,O,[[B,z],[J,z],[J,Z],[B,$]],.098,(X,Q)=>[(X-B)/U,(Q-z)/lt]);for(const[X,Q,ct,k,nt]of[[R,0,.064,.094,.151],[A,.054,.064,.121,.113],[Cr,.115,.013,.105,.04]]){a(S,X,v,z+Q+ct/2,k,U-2*Q,ct,nt);for(const ht of[B+Q+ct/2,J-Q-ct/2]){const Mt=ft(ht)-Q;a(S,X,ht,(z+Q+Mt)/2,k,ct,Mt-z-Q,nt)}o(S,X,B+Q,ft(B+Q)-Q-ct/2,J-Q,ft(J-Q)-Q-ct/2,k,ct*1.14,nt)}a(S,R,v,z+.01,.131,U+.065,.044,.226),a(S,Cr,v,z-.032,.086,U+.048,.024,.138);const P=U>1.91&&ot!=="p"?3:U>1.1&&ot!=="a"?2:1;for(let X=1;X<P;X++){const Q=B+U*X/P;a(S,Cr,Q,(z+ft(Q))/2,.106,.112,ft(Q)-z-.2,.034),a(S,A,Q,(z+ft(Q))/2,.128,.09,ft(Q)-z-.143,.086)}const b=ot==="p"||ot==="a"?He($,Z)-.33:z+.56;lt>1.93&&b>z+.31&&b<He($,Z)-.2&&a(S,A,v,b,.125,U-.126,.071,.074),ot==="b"&&a(S,F,v+U*.34,z+.98,.193,.144,.026,.076)}function gt(S,v,U){const z=[[v-1.11,3.24],[v+1.11,3.24],[v+1.11,U-.59],[v,U],[v-1.11,U-.59]];u(S,O,z,.091,($,Z)=>[($-v)/2.22+.5,(Z-3.24)/(U-3.24)]),z.forEach(([$,Z],ot)=>{const[B,J]=z[(ot+1)%z.length];o(S,R,$,Z,B,J,.12,.099,.141)}),a(S,A,v,(U+3.24)/2,.132,.075,U-3.24,.104)}const xt=S=>S!==p&&p.roof==="gable"&&p.extend?.[0]>0;function Rt(S,v,U,z,$,Z,ot=.454){const{h:B,rise:J}=U,lt=z/2,ft=xt(U),P=ft?-U.x:0,b=nt=>{if(!ft)return B+($?J*(1-Math.abs(nt)/lt):0);const ht=U.x+(v===0?nt:v===1?U.w/2:-U.w/2);return p.h+p.rise*(1-Math.abs(ht)*2/p.w)},X=v%2?f:_;ot<1&&(c(S,y,-lt,lt,.005,.456,-.007),a(S,ri,0,.45,.013,z+.024,.052,.082));const Q=[[-lt,ot],[lt,ot],[lt,b(lt)]];$&&Math.abs(P)<lt&&Q.push([P,b(P)]),Q.push([-lt,b(-lt)]);const ct=U.accent?f:X;if(e.storeys&&(c(S,_,-lt,lt,.454,ai,0),Q[0][1]=Q[1][1]=ai,a(S,ri,0,ai,.015,z,.036,.055)),u(S,e.storeys?f:ct,Q,0),e.stripe&&U===p&&v%2===0){const nt=e.stripe/2;u(S,f,[[-nt,.45],[nt,.45],[nt,b(nt)],[0,b(0)],[-nt,b(nt)]],.044);for(const ht of[-nt,nt])a(S,ri,ht,(b(nt)+.46)/2,.051,.043,b(nt)-.46,.052)}for(const nt of[-1,1]){const ht=b(nt*lt);a(S,w,nt*(lt-.024),(ht+ot)/2,.013,.116,ht-ot,.085),$&&!ft&&o(S,T,0,B+J-.09,lt*nt,B-.09,.045,.147,.117)}if(e.half){for(const nt of[.67,2.956])a(S,w,0,nt,.073,z,.104,.09);for(let nt=-lt+.16;nt<lt;nt+=1.38)a(S,w,nt,(b(nt)+.45)/2,.059,.11,b(nt)-.45,.078);for(const nt of[-1,1])o(S,w,nt*(lt-.1),.68,nt*(lt-1.3),2.93,.058,.096,.073)}if($&&(U.vent||U===p&&e.vent)){const nt=B+J-.69;a(S,w,0,nt,.068,.497,.451,.117),a(S,ri,0,nt,.131,.379,.334,.037);for(let ht=-2;ht<=2;ht++)a(S,w,0,nt+ht*.063,.153,.379,.032,.069).rotation.x=-.36}Z.split("/").forEach((nt,ht)=>{const Mt=[...nt.matchAll(/([a-z])(\d+)/g)].map(([,bt,mt])=>[bt,(Number(mt)/100-.5)*z]);Mt.forEach(([bt,mt],Tt)=>{const[Vt,Bt,Ct]=tv[bt],Xt=He(Vt,2*(lt-Math.abs(mt)-.114),Tt?mt-Mt[Tt-1][1]-.121:1/0,Tt+1<Mt.length?Mt[Tt+1][1]-mt-.121:1/0);if(bt==="d"||bt==="g"){et(S,mt,Xt,bt==="g");const yt=mt+(mt>0?-1:1)*(Xt/2+.299);at(S,yt,2.452);return}let j=Bt+ht*2.85;const St=yt=>{const _t=b(yt)-.319;return(bt==="a"||bt==="p"||bt==="t"&&ht)&&$?He(_t,bt==="a"||bt==="p"?4.95:7.09):He(Ct+ht*2.85,_t)};let wt=St(mt-Xt/2),It=St(mt+Xt/2);if(["a","p","t"].includes(bt)||(wt=It=He(wt,It)),ht&&(j=zs(3.69,He(j,He(wt,It)-.49))),pt(S,mt,Xt,j,zs(j+.42,wt),zs(j+.42,It),bt),bt==="y"&&$){gt(S,mt,He(b(mt)-.37,4.61));for(const yt of[-1,1])pt(S,mt+yt*1.59,.66,1.13,2.95,2.95,"r")}bt==="b"&&at(S,mt+(mt>0?-1:1)*(Xt/2+.21),j+1.76)})})}function Dt(S,v,U,z,$,Z,ot,B=!1){const J=Math.atan2(-z,Z-$),lt=Q2(Z-$,z),ft=v/2,P=U/2;function b(k){const nt=s(k,0,$,ot);return nt.rotation.x=J,nt}const X=b(S),Q=[[-ft,0],[ft,0],[P,lt]];P>.001&&Q.push([-P,lt]),u(X,d,Q,0),u(X,M,Q.slice().reverse(),-.176);for(const k of[-1,1])o(X,T,ft*k,0,P*k,lt,-.096,.109,.163),o(X,x,ft*k,0,P*k,lt,.004,.119,.052);if(a(X,T,0,.008,-.099,v+.06,.117,.164),a(X,x,0,-.033,-.006,v+.178,.099,.063),l(S,w,-ft,$-.17,ot+.093,ft,$-.17,ot+.093,.073,12),!B){const k=b(S.userData.guards);for(const nt of[.085,.183])l(k,x,-ft+.47,.553,nt,ft-.47,.553,nt,.021,8);for(let nt=-ft+.55;nt<ft-.45;nt+=.83)a(k,x,nt,.553,.081,.043,.19,.207)}const ct=b(S.userData.seams);for(let k=-ft+.23;k<ft-.1;k+=.48){const nt=ft-P<.01?lt:lt*He(1,(ft-Math.abs(k))/(ft-P));a(ct,x,k,nt/2,.016,.034,nt,.056)}}function vt(S,v,U){const z=Y(i,S,v,U);return z.userData.seams=Y(st.seams,S,v,U),z.userData.guards=Y(st.guards,S,v,U),z}function V(S,v,U,z,$,Z,ot,B=.51,J=!1){const lt=U+B*2,ft=z+B*2;if($==="flat"){const nt=vt(S,v,0);Dt(nt,lt,lt,ft,Z,Z+ot,ft/2,J);for(const ht of[-1,1])a(i,x,S+ht*lt/2,Z+.075,v,.1,.235,ft);a(i,x,S,Z+ot-.087,v-ft/2,lt,.19,.152);return}const P=$==="hip",b=$==="cross",X=P?He(U,z):b?z:U,Q=P?Math.abs(U-z):b?U+2*B:z+2*B,ct=Z-B*2*ot/X+.154,k=Z+ot+.154;for(let nt=0;nt<4;nt++){if(!P&&nt%2!==(b?0:1))continue;const ht=nt%2?ft:lt,Mt=X/2+B,bt=(nt%2?lt:ft)/2;Dt(vt(S,v,nt),ht,P?zs(0,ht-2*Mt):ht,Mt,ct,k,bt,J)}if(Q>.01){const nt=P?U>z:b,ht=nt?Q/2:0,Mt=nt?0:Q/2;l(i,x,S-ht,k,v-Mt,S+ht,k,v+Mt,.088,12)}}for(const S of e.blocks){const{w:v,d:U,roof:z,h:$,rise:Z,walls:ot,tail:B=0,extend:J=[0,0,0,0]}=S,lt=S.x-e.cx,ft=S.z-e.cz;for(let k=0;k<4;k++){if(k===2&&xt(S))continue;const nt=k<2?1:-1,ht=Y(i,lt+(k%2?nt*v/2:0),ft+(k%2?0:nt*U/2),k);Rt(ht,k,S,k%2?U:v,k%2?z==="cross":z==="gable",ot[k])}if(xt(S))continue;const[P,b,X,Q]=J,ct=S.tight?.14:.505;if(V(lt+(b-Q)/2,ft+(P-X-B)/2,v+b+Q,U+P+X+B,z,$,Z,ct),!S.tight&&z!=="flat"){const k=z==="cross"?0:1;for(const nt of[-1,1]){const ht=Y(i,lt,ft,k+(nt===1?0:2)),Mt=(k?v:U)/2,bt=-(k?U:v)/2+.173,mt=$-Z*ct/(z==="hip"?He(v,U)/2:Mt),Tt=Mt+.102;l(ht,w,bt,mt,Mt+ct+.089,bt,mt-.237,Tt,.052),l(ht,w,bt,mt-.237,Tt,bt,.44,Tt,.052),l(ht,w,bt,.44,Tt,bt,.296,Tt+.169,.052)}}}function D(S,v,U,z,$,Z=!1){const ot=U-v;if(ot<.15)return;const B=Math.ceil(ot/2.1);for(let J=0;J<=B;J++){const lt=v+ot*J/B;a(S,w,lt,$+.44,z,.092,.89,.091),a(S,w,lt,$+.91,z,.123,.048,.125)}for(const J of Z?[.113,.829]:[.185,.414,.644,.866])a(S,w,(v+U)/2,$+J,z,ot,.095,.07);if(Z)for(let J=v+.17;J<U-.09;J+=.17)a(S,w,J,$+.46,z,.054,.718,.049)}for(const S of e.decks){let b=function(nt){nt===vn&&(a(ft,y,0,.233,0,v,.434,U),a(ft,ri,0,.455,0,v+.023,.037,U+.014)),a(ft,E,0,nt-.123,0,v+.026,.15,U+.012);const ht=Math.ceil(U/.14);for(let Mt=0;Mt<ht;Mt++)a(ft,I,0,nt-.026,-lt+(Mt+.5)*U/ht,v+.062,.053,U/ht-.005)};var C=b;const{w:v,d:U,face:z,step:$,simple:Z=!1}=S,ot=S.cx-e.cx,B=S.cz-e.cz,J=v/2,lt=U/2,ft=Y(i,ot,B,z),P=Y(st.rails,ot,B,z);b(vn);const X=S.wide?v-.21:He(1.37,v-.12),Q=$===!1?J-.084:zs(-J+.076,$-X/2),ct=$===!1?J-.084:He(J-.076,$+X/2);if($!==!1){for(let nt=0;nt<3;nt++){const ht=(3-nt)*vn/4;a(ft,I,(Q+ct)/2,ht-.032,lt+.158+.296*nt,ct-Q,.065,.326),a(ft,E,(Q+ct)/2,ht-.11,lt+.235+.296*nt,ct-Q-.026,.113,.063)}for(const nt of[Q+.069,ct-.069])o(s(ft,nt,0,lt,-Rr/2),E,0,.455,.873,.039,0,.133,.119)}if(Z||(D(P,-J+.087,Q,lt-.086,vn,S.bars),D(P,ct,J-.087,lt-.086,vn,S.bars)),S.balcony&&(b(ai),a(ft,M,0,ai-.248,0,v,.114,U),D(ft,-J+.088,J-.088,lt-.088,ai)),S.enclosed){const nt={x:S.x,w:v,h:p.h,rise:p.rise},ht=ai-.19;a(ft,M,0,ht-.046,0,v,.095,U),Rt(s(ft,0,0,lt),0,nt,v,!0,"/"+S.enclosed,ht),Rt(s(ft,J,0,0,Rr/2),1,nt,U,!1,"",ht)}let k=3.12;if(S.roof==="shed"||S.roof==="balcony"){const nt=S.balcony?5.13:He(3.55,p.h+.026);k=nt-He(.56,.23*U),Dt(vt(ot,B,z),v+.51,v+.51,U+.45,k,nt,lt+.337,!0),k-=.133}else if(S.roof==="gable"||S.roof==="truss"){const nt=He(1.39,v*.235);if(V(ot,B,z%2?U:v,z%2?v:U,z%2?"cross":"gable",k,nt,.295,!0),S.roof==="gable")u(ft,_,[[-J,k-.072],[J,k-.072],[0,k+nt]],lt);else{a(ft,w,0,k+nt*.49,lt,.115,nt,.106);for(const ht of[-1,1])o(ft,w,0,k,ht*v*.26,k+nt*.5,lt,.094,.1)}}else if(S.roof==="hip")V(ot,B,z%2?U:v,z%2?v:U,"hip",3.08,.93,.414,!0),k=3.06;else if(S.roof==="span"&&(k=S.enclosed?ai-.26:p.h-.086,S.truss)){a(ft,w,0,k+p.rise*.5,lt,.105,p.rise,.12);for(const nt of[-1,1])o(ft,w,0,k,nt*v*.285,k+p.rise*.42,lt,.09,.089)}for(const nt of[-1,1]){const ht=nt*(J-.09);S.roof!=="open"&&(a(ft,w,ht,(vn+k)/2,lt-.084,.133,k-vn,.143),a(ft,w,ht,vn+.069,lt-.084,.174,.144,.186),a(ft,w,ht,k-.119,lt-.084,.177,.14,.18));const Mt=s(P,ht,0,0,-Rr/2);if(S.screen&&nt>0)for(let bt=.827;bt<k-.06;bt+=.187)a(ft,w,ht,bt,0,.066,.094,U-.125);else D(Mt,-lt+.093,lt-.085,0,vn,S.bars);S.balcony&&D(s(ft,ht,0,0,-Rr/2),-lt+.085,lt-.082,0,ai)}if(S.roof!=="open"&&(a(ft,w,0,k-.071,lt-.079,v+.026,.143,.157),v>4.65&&!S.wide))for(const nt of[-v*.219,v*.219])$!==!1&&nt>Q-.062&&nt<ct+.062||a(ft,w,nt,(vn+k)/2,lt-.082,.115,k-vn,.123)}const H=new Ie,rt={};for(const[S,v]of Object.entries(st))rt[S]=h(v),i.remove(v),H.add(rt[S]);H.add(h());function N(S,v,U=1,z=v[0]){const $=z?n.map(z):null;!!$!=!!S.map&&(S.needsUpdate=!0),S.map=$,S.color.set(Yn(v)).multiplyScalar(U)}function W(S){const v=dr(S),U=v.roof[0]==="seam";for(const[z,$]of[[_,v.front],[f,v.side]])N(z,$,$[0]==="brick"?1.64:1.23);N(d,v.roof,1.31,U?null:v.roof[0]),N(x,v.roof,.88,null),N(M,v.soffits,1.22),N(T,v.soffits,1.08,v.soffits[0]==="plank"?"grain":null),N(A,v.windows,1.07,v.windows[1]>5?"grain":null),R.color.set(v.trim?Yn(v.windows):w),N(y,v.base,.99),N(I,v.porch,1.25,"grain"),N(E,v.porch,1.07,"grain"),rt.guards.visible=v.guard,rt.rails.visible=v.rail,rt.seams.visible=U}return{model:H,roof:d,glass:O,lamps:G,update:W}}const We=4.52,Ci=7.02,Le=.51,dd=(Ci-We)/3,Pr=n=>Ci-Math.abs(n)*dd,Lr="#1e2023",Hs="#101216",Fe="#2c2d30";function fd(n){const{root:t,group:e,material:i,box:s,beam:r,pole:a,panel:o,polygon:l,batch:c}=gs(),u=new Ie,h=e(t),m=n.map("grain"),p=co(n.panorama),g=(C=.74)=>i("#ffffff",{roughness:C,map:m}),_=g(),f=g(),d=g(.57),x=g(),y=g(),M=g(.48),T=g(),R=g(.58),A=i(Lr,{roughness:.65}),I=g(),E=g(),w=g(),O=g(.52),F=i("#acada6",{metalness:.28,roughness:.29}),q=new An({color:"#fff4c4"});function st(C,S,v,U,z,$=z,Z=!1,ot=!1,B=0){const J=e(C,0,0,B),lt=v-S,ft=Math.max(z,$)-U,P=(S+v)/2,b=ct=>z+($-z)*(ct-S)/lt;function X(ct,k,nt,ht,Mt){s(J,ct,P,U+k/2+Mt,nt,lt-2*Mt,k,ht);for(const bt of[S+Mt+k/2,v-Mt-k/2]){const mt=b(bt)-Mt;s(J,ct,bt,(U+Mt+mt)/2,nt,k,mt-U-Mt,ht)}r(J,ct,S+Mt,b(S+Mt)-k/2-Mt,v-Mt,b(v-Mt)-k/2-Mt,nt,k*1.1,ht)}if(l(J,p,[[S,U],[v,U],[v,$],[S,z]],.075,(ct,k)=>[(ct-S)/lt,(k-U)/ft]),X(A,.064,.088,.135,0),X(M,.073,.102,.089,.056),X(Hs,.016,.093,.055,.123),s(J,A,P,U-.004,.103,lt+.06,.03,.21),s(J,Hs,P,U-.03,.065,lt+.024,.022,.1),Z){const ct=b(P)-.055;s(J,M,P,(U+ct)/2,.11,.103,ct-U-.08,.086);for(const k of[-.055,.055])s(J,Hs,P+k,(U+ct)/2,.087,.013,ct-U-.098,.037)}if(ot){const ct=b(P)-.135,k=$>z?v:S;s(J,M,(k+P)/2,ct,.112,Math.abs(P-k)-.075,.07,.07)}}for(const C of[-1,1]){const S=e(t,C*4.5,0,0,C*Math.PI/2),v=C===-1?.4:-.4,U=v-.62,z=v+.62;o(S,y,-2.945,2.945,0,Le,-.045),l(S,_,[[-3,Le],[3,Le],[3,We],[0,Ci],[-3,We]],0);const $=e(h,C*4.5,0,0,C*Math.PI/2);l($,f,[[U,Le],[z,Le],[z,Pr(z)],[0,Ci],[U,Pr(U)]],.048);for(const Z of[U,z])s($,E,Z,(Pr(Z)+Le)/2,.033,.044,Pr(Z)-Le,.066);s(S,Fe,0,Le-.003,-.002,6.03,.045,.112);for(const Z of[-1,1]){const ot=Z*3;s(S,I,ot,(We+Le)/2,.074,.096,We-Le,.15),r(S,w,0,Ci-.048,ot*1.014,We-.08,.101,.148,.22),r(S,R,0,Ci+.059,ot*1.029,We+.059-.078,.19,.107,.06),s(S,R,ot*1.018,We-.006,.19,.061,.113,.063)}C===-1?(st(S,-1.98,U-.012,1.19,3.126,3.126,!0),st(S,z+.012,1.995,1.19,3.126),st(S,-1.98,U-.012,3.81,4.84,6.3,!0,!0),st(S,z+.012,1.995,3.81,5.63,4.84)):(st(S,z+.012,1.995,1.19,3.126,3.126,!0),st(S,z+.012,1.995,3.81,6.3,4.84,!0,!0),st(S,-1.98,U-.012,3.81,4.84,5.63))}for(const C of[-1,1]){const S=e(t,0,0,3*C,C===1?0:Math.PI);o(S,y,-4.455,4.455,0,Le,-.055),o(S,f,-4.5,4.5,Le,We,0),s(S,Fe,0,Le-.01,0,9,.044,.095),s(S,E,0,We-.035,0,9.045,.075,.096);for(const Z of[-4.47,4.47])s(S,E,Z,(We+Le)/2,.03,.084,We-Le,.056);C===1?(st(S,-3.22,-1.705,2.21,2.927,2.927,!0,0,.03),st(S,1.92,3.432,2.21,2.927,2.927,!0,0,.03)):st(S,-.73,.574,2.46,3.128,3.128,!0,0,.03);const v=e(S,0,We,0);v.rotation.x=-Math.atan(1/dd);const U=Math.hypot(3,Ci-We);s(v,w,0,U/2-.046,-.016,9.36,U+.11,.132),o(v,d,-4.706,4.706,-.105,U+.084,.055),s(v,R,0,-.071,.009,9.42,.09,.121);for(const Z of[-4.682,4.682])s(v,R,Z,U/2,.055,.066,U+.222,.057);const z=e(v);for(let Z=-9;Z<=9;Z++)s(z,O,Z*.48,U/2,.08,.032,U+.18,.061);const $=e(v);for(let Z=-7;Z<=7;Z++){const ot=Z*.629;s($,R,ot,.744,.091,.071,.285,.068),s($,R,ot,.745,.167,.031,.083,.194),s($,R,ot,.806,.171,.033,.235,.034).rotation.x=-.8}for(const Z of[.154,.23])a($,R,-4.55,.724,Z,4.55,.724,Z,.022);u.add(c($),c(z)),v.remove($,z)}s(t,R,0,Ci+.093,0,9.46,.092,.146);const G=e(t,.18,0,3);function Y(){const C=e(G);s(C,Hs,0,1.644,.075,1.153,2.283,.166),s(C,Fe,0,1.655,.144,1.039,2.125,.095),s(C,Lr,0,1.66,.196,.958,2.048,.033);for(let S=0;S<6;S++)s(C,Hs,0,.94+S*.273,.213,.923,.008,.01);s(C,F,-.393,1.57,.225,.045,.194,.024),a(C,F,-.397,1.62,.224,-.397,1.62,.302,.022),a(C,F,-.397,1.62,.298,-.263,1.62,.298,.019),s(C,Fe,0,.573,.19,1.11,.042,.119);for(const S of[-.773,.773]){s(C,Hs,S,2.315,.096,.156,.351,.17),s(C,q,S,2.31,.099,.16,.148,.173);for(const v of[-1,1])s(C,Lr,S+.069*v,2.31,.175,.026,.29,.033)}}Y(),s(G,Fe,0,.223,.741,1.98,.424,1.477),o(G,y,-.986,.986,0,.455,1.498);for(const C of[-1,1]){const S=e(G,C*.996,0,0,C*Math.PI/2);o(S,y,Math.min(-1.5*C,0),Math.max(-1.5*C,0),0,.456,0)}for(let C=0;C<11;C++)s(G,T,0,.5,.07+C*.138,2.058,.096,.133);for(const C of[-.915,.915])s(G,T,C,1.838,1.418,.15,2.58,.15),s(G,T,C,3.05,1.42,.19,.12,.19),s(G,Fe,C,.607,1.42,.167,.113,.169);s(G,T,0,3.146,1.418,2.383,.151,.156);const at=e(G,0,3.608,0);at.rotation.x=.248,s(at,x,0,-.075,.96,2.44,.15,1.97),s(at,d,0,.029,.957,2.54,.063,2.054);const et=e(at);for(let C=-6;C<=6;C++)s(et,R,.197*C,.062,.957,.027,.036,2.054);const pt=c(et);at.remove(et);for(const C of[-1,1])s(at,R,C*1.246,.023,.975,.06,.122,2.035),s(at,w,C*1.206,-.104,.974,.055,.119,1.99);s(at,w,0,-.105,1.93,2.452,.116,.068),s(at,R,0,.016,1.98,2.55,.109,.066),a(at,Fe,-1.276,-.019,2.051,1.277,-.019,2.051,.061),a(G,Fe,1.104,3.091,1.971,1.104,2.961,1.971,.05),a(G,Fe,1.104,2.975,1.971,1.104,2.78,1.49,.05),a(G,Fe,1.104,2.806,1.49,1.104,.21,1.49,.05),a(G,Fe,1.104,.225,1.49,1.104,.145,1.691,.051);for(const C of[.5,1.642,2.7])a(G,Lr,1.104,C-.02,1.49,1.104,C+.022,1.49,.064);for(let C=0;C<3;C++)s(G,T,-1.179-.298*C,.382-.135*C,.75,.314,.065,1.516),s(G,Fe,-1.168-.298*C,.335-.135*C,.75,.27,.055,1.51);for(const C of[.128,1.397])r(G,Fe,-1,.37,-1.873,-.018,C,.113,.105);const gt=e(G);for(let C=0;C<4;C++){const S=.747+C*.212;s(gt,Fe,0,S,1.506,1.96,.14,.069),s(gt,Fe,.967,S,.721,.069,.14,1.38),r(gt,Fe,-.944,S,-1.926,S-.423,1.505,.124,.068)}s(gt,Fe,-1.913,.565,1.504,.088,1.068,.088),s(gt,Fe,.949,.986,.088,.085,.936,.085);const xt=c(gt);G.remove(gt);const Rt=e(t);for(const C of[-1,1]){const S=e(Rt,0,0,C*3,C===1?0:Math.PI);for(let U=-22;U<=22;U++)s(S,E,.2*U-.016,(Le+We)/2,.011,.016,We-Le,.029);const v=e(Rt,C*4.5,0,0,C*Math.PI/2);for(let U=-3;U<=3;U++){const z=U*.2-.4*C-.012,$=Pr(z)-Le;s(v,E,z,$/2+Le,.059,.015,$,.031)}}const Dt=c(h);t.remove(h);const vt=c(Rt);t.remove(Rt);const[V,D,H,rt]=u.children;u.add(c(),vt,xt,Dt,pt);function N(C,S,v=1,U=S[0]){const z=U?n.map(U):null;!!z!=!!C.map&&(C.needsUpdate=!0),C.map=z,C.color.set(Yn(S)).multiplyScalar(v)}function W(C){const S=dr(C);N(_,S.front,1.21),N(f,S.side,1.13),N(E,S.side,.91,null),N(d,S.roof,1.14,S.roof[0]==="seam"?null:S.roof[0]),N(O,S.roof,1.04,null),N(R,S.roof,.81,null),N(I,S.front,1.02,S.front[0]==="plank"?"grain":null),N(x,S.soffits,1.125),N(w,S.soffits,1.04,S.soffits[0]==="plank"?"grain":S.soffits[0]),N(T,S.porch,1.05,"grain"),N(y,S.base,.825),N(M,S.windows,.99,S.windows[1]>5?"grain":null),A.color.set(S.trim?Yn(S.windows):Lr),V.visible=H.visible=S.guard,D.visible=rt.visible=S.roof[0]==="seam",pt.visible=["metal","seam"].includes(S.roof[0]),xt.visible=S.rail,vt.visible=S.side[0]==="metal",Dt.visible=!S.uniform&&(S.side[0]!==S.front[0]||S.side[1]!==S.front[1])}return{model:u,update:W,glass:p,roof:d,lamps:[[-.59,2.31,3.54],[.95,2.31,3.54],[.16,2.79,4.24]]}}const Ke=4.45,be=5.075,ks=be-2.15,Qo=be-4.61,Ji=be-1.5,Gs=.35,Dn=.705,xn=3.665,Xa=7.79,Qr=.45,tl=Math.atan(Qr),nv=Math.hypot(1,Qr),In=n=>Xa-Qr*Math.abs(n),me="#fbfaf5",Ri="#2b2c31",Oa="#18191c";function iv(n){const{root:t,group:e,material:i,box:s,beam:r,pole:a,panel:o,polygon:l,batch:c}=gs(),u=(V=.74)=>i(me,{roughness:V}),h=u(),m=u(),p=u(),g=u(),_=u(),f=u(.52),d=u(.53),x=u(),y=u(),M=co(n.panorama),T=u(.52),R=u(),A=i("#bebeb6",{roughness:.36,metalness:.3}),I=new An({color:"#fff6d3"}),E={rails:e(t),guards:e(t),seams:e(t),carport:e(t),carSeams:e(t),carGuards:e(t)};function w(V,D,H,rt,N,W=N,C=0,S=0,v=!1){const U=H-D,z=Math.max(N,W)-rt,$=(D+H)/2,Z=ot=>N+(W-N)*(ot-D)/U;l(V,M,[[D,rt],[H,rt],[H,W],[D,N]],.076,(ot,B)=>[(ot-D)/U,(B-rt)/z]);for(const[ot,B,J,lt,ft]of[[R,.059,.073,.135,0],[T,.062,.105,.086,.049],[Oa,.013,.089,.041,.108]]){s(V,ot,$,rt+B/2+ft,J,U-2*ft,B,lt);for(const P of[D+ft+B/2,H-ft-B/2]){const b=Z(P)-ft;s(V,ot,P,(rt+ft+b)/2,J,B,b-rt-ft,lt)}r(V,ot,D+ft,Z(D+ft)-B/2-ft,H-ft,Z(H-ft)-B/2-ft,J,B*1.1,lt)}if(s(V,R,$,rt,.108,U+.054,.029,.225),s(V,Ri,$,rt-.029,.065,U+.02,.02,.098),C){const ot=D+U*C,B=Z(ot)-.066;if(s(V,Oa,ot,(rt+B)/2,.086,.1,B-rt-.09,.038),s(V,T,ot,(rt+B)/2,.108,.078,B-rt-.08,.091),v){const J=W>N?H:D;s(V,T,(ot+J)/2,Z(ot)-.132,.107,Math.abs(ot-J)-.075,.068,.075)}}S&&(s(V,Oa,$,S,.085,U-.14,.091,.032),s(V,T,$,S,.106,U-.15,.065,.08))}function O(V,D,H,rt,N=rt,W=!1){o(V,p,D,H,0,Gs,0),s(V,Ri,(D+H)/2,Gs,.002,H-D,.044,.089),o(V,h,D,H,Gs,xn,0,(S,v)=>[S/2.26,v/1.88]);const C=[[H,N]];W&&C.push([0,In(0)-.055]),l(V,m,[[D,xn],[H,xn],...C,[D,rt]],0),s(V,Ri,(D+H)/2,xn,.014,H-D,.031,.048);for(const[S,v]of[[D,rt],[H,N]])s(V,me,S,(v+xn)/2,.015,.087,v-xn,.064)}const F=e(t,0,0,be),q=e(t,0,0,-be,Math.PI),st=e(t,0,0,ks),G=e(t,0,0,Ji);for(const[V,D,H]of[[F,-2.5,1.95],[q,-Ke,Ke],[st,-Ke,-2.5],[G,1.95,Ke]])O(V,D,H,In(D)-.055,In(H)-.055,D<0&&H>0);for(const[V,D,H]of[[-2.01,-.23,.4],[.2,1.42,0]])w(F,V,D,1.12,3.126,3.126,H,1.688),w(F,V,D,4.117,In(V)-.57,In(D)-.57,H,4.71);for(const[V,D]of[[-2.36,-.56],[.56,2.36]])w(q,V,D,4.151,In(V)-.56,In(D)-.56,.5,4.72,!0);w(q,-2.36,-.56,1.11,3.12,3.12,.41,1.67);for(const V of[1.01,2.756])w(q,V-.44,V+.44,1.595,3.12);for(const V of[-1,1]){const D=e(t,V*Ke,0,0,V*Math.PI/2);V>0?(O(D,-Ji,be,In(Ke)-.055),w(D,.124,1.01,3.056,4.882)):(O(D,-be,ks,In(Ke)-.055),w(D,-1.035,-.185,1.58,3.08));const H=V>0?1.95:-2.5,rt=e(t,H,0,0,V*Math.PI/2);if(O(rt,V>0?-be:ks,V>0?-Ji:be,In(H)-.055),V>0)for(const N of[Dn,xn])w(rt,-4.86,-3.82,N+.013,N+2.28,N+2.28,0,N+.61),s(rt,A,-3.983,N+.994,.164,.149,.032,.058)}const Y=e(st,-3.342,Dn,0);s(Y,Oa,0,1.095,.055,1.144,2.21,.13),s(Y,Ri,0,1.066,.118,1.037,2.136,.122),s(Y,"#393839",0,1.061,.177,.976,2.069,.048);for(let V=0;V<5;V++)s(Y,Ri,0,.331+V*.336,.201,.966,.009,.009);s(Y,A,-.388,1,.212,.059,.196,.035),a(Y,A,-.388,1.036,.22,-.388,1.036,.309,.019),a(Y,A,-.388,1.036,.309,-.215,1.036,.309,.019);for(const[V,D]of[[st,-4.105],[G,2.35],[G,4.08]]){s(V,Ri,D,2.638,.084,.144,.319,.161);for(const H of[2.499,2.777])s(V,I,D,H,.095,.15,.044,.164)}function at(V,D,H,rt,N,W=!1){const C=D-V,S=rt-H,v=(V+D)/2,U=(H+rt)/2;if(!W){const ot=e(t,0,0,rt);o(ot,p,V,D,0,Gs,0);for(const[B,J]of[[V,-1],[D,1]]){const lt=e(t,B,0,U,J*Math.PI/2);o(lt,p,-S/2,S/2,0,Gs,0)}s(t,Ri,v,Gs,U,C+.024,.035,S+.027)}const z=W?y:_;for(let ot=0;ot<3;ot++)s(t,z,v,N-.102-ot*.109,U,C,.105,S);s(t,Ri,v,N-.056,U,C+.032,.025,S+.032);const $=Math.ceil(S/.138),Z=S/$;for(let ot=0;ot<$;ot++)s(t,g,v,N-.022,H+(ot+.5)*Z,C+.024,.044,Z-.005)}at(-Ke,-2.5,ks,be,Dn),at(1.95,Ke,Ji,be,Dn),at(Ke,7.95,Qo,be,Dn),at(1.95,Ke,Ji,be,xn,!0),s(t,y,3.215,xn-.207,be+.018,2.601,.308,.085),s(t,x,3.2,xn-.392,(be+Ji)/2,2.5,.04,1.51);for(const[V,D]of[[-Ke,-2.5],[1.95,Ke]]){const H=(V+D)/2,rt=D-V;for(let N=0;N<3;N++){const W=Dn*(3-N)/4,C=be+.158+N*.3;s(t,g,H,W-.034,C,rt,.068,.342),s(t,_,H,W-.105,C+.11,rt-.079,.081,.05)}for(const N of[-1,1]){const W=H+N*(rt/2-.078),C=e(t,W,0,be,-Math.PI/2);r(C,_,-.024,.491,.869,.043,0,.152,.108);const S=e(E.rails,W,0,be,-Math.PI/2);for(const[v,U]of[[0,Dn],[.883,.169]])s(S,me,v,U+.422,0,.09,.859,.094),s(S,me,v,U+.858,0,.115,.035,.114);for(let v=0;v<4;v++)r(S,me,0,.913+.188*v,.883,.377+.188*v,0,.092,.057)}}function et(V,D,H,rt,N,W,C=0,S=2){const v=e(t,V,rt,D,C),U=N*W+.05;for(let z=0;z<=S;z++)s(v,me,z*H/S,U/2,0,.098,U,.095);for(let z=0;z<N;z++)s(v,me,H/2,.132+z*W,.046,H+.06,.117,.05);s(v,me,H/2,U,.004,H+.123,.047,.118)}et(2.023,4.99,2.353,xn,4,.21,0,1),et(4.376,4.99,1.36,xn,4,.21,Math.PI/2,1),et(4.501,4.996,3.362,Dn,4,.21),et(7.86,4.995,4.45,Dn,4,.21,Math.PI/2),et(4.5,Qo+.074,3.37,Dn,10,.21);for(let V=0;V<25;V++)s(t,me,-4.39,.853+.185*V,3.983,.065,.101,2.104);for(const V of[-4.396,4.399])s(t,me,V,3.129,5.01,.135,4.895,.137),s(t,me,V,3.127,V<0?ks+.045:Ji+.045,.119,4.888,.116);const pt=E.carport;s(pt,"#7c7972",-6.284,-.019,-1.075,3.669,.085,8.29);for(let V=0;V<6;V++)for(let D=0;D<14;D++){const H=["#b8b5ae","#bab7b0","#b3b0a9"][(V*7+D*D+2*V*D)%3];s(pt,H,-7.795+V*.605,.037,-4.91+D*.59,.6,.035,.583)}function gt(V,D,H,rt,N,W,C=!1){const S=C?E.carport:t,v=C?E.carGuards:E.guards,U=C?E.carSeams:E.seams,z=rt-(H-D)*Qr,$=(H-D)*nv,Z=(N+W)/2,ot=W-N,B=(D+H)/2*V,J=o(S,f,-ot/2,ot/2,0,$,0);J.position.set(H*V,z,Z),J.rotation.set(tl-Math.PI/2,V*Math.PI/2,0,"YXZ");function lt(k,nt,ht,Mt,bt){s(S,k,B,(rt+z)/2+nt,ht,$,Mt,bt).rotation.z=-V*tl}lt(x,-.127,Z,.195,ot-.04);for(const k of[N,W])lt(y,-.125,k,.206,.113),lt(d,-.014,k,.073,.145);s(S,y,H*V,z-.133,Z,.098,.193,ot+.084),s(S,d,H*V,z-.024,Z,.119,.052,ot+.158);const ft=V*(H+.107);a(S,me,ft,z-.169,N-.06,ft,z-.169,W+.06,.083,12);for(let k=0;k<ot;k+=.89)s(S,me,V*(H+.06),z-.199,N+.12+k,.145,.045,.045);const P=V*(D?8.028:4.573),b=N+.738,X=z-.382;a(S,me,ft,z-.165,b,ft,X,b,.055),a(S,me,ft,X,b,P,X-.186,b,.055),a(S,me,P,X-.186,b,P,.445,b,.055),a(S,me,P,.445,b,P+.164*V,.317,b,.056);for(let k=0;k<ot/.495;k++){const nt=N+.193+k*.495;if(nt>W-.064)break;s(U,d,B,(rt+z)/2+.023,nt,$,.058,.032).rotation.z=-V*tl}const Q=V*(H-.55),ct=z+.55*Qr;for(const k of[.095,.184])a(v,d,Q,ct+k,N+.2,Q,ct+k,W-.2,.019);for(let k=N+.35;k<W-.22;k+=.768)s(v,d,Q,ct+.087,k,.093,.23,.033)}for(const V of[-1,1]){gt(V,0,5.31,Xa,-5.725,5.725);const D=V===-1,H=D?E.carport:t,rt=D?-be:Qo,N=D?ks:be,W=(rt+N)/2,C=N-rt;gt(V,Ke,8.588,4.92,rt-.597,N+.626,D);const S=D?4:1;for(let v=0;v<=S;v++){const U=rt+.074+(C-.148)*v/S,z=D?.114:Dn;s(H,me,V*7.884,(z+3.146)/2,U,.156,3.146-z,.162),s(H,me,V*7.884,2.955,U,.207,.195,.214),D&&s(H,"#747679",V*7.884,.123,U,.197,.246,.197)}s(H,me,V*7.884,2.963,W,.181,.202,C+.635),s(H,me,V*4.538,4.546,W,.177,.198,C+.122);for(const v of[.1,.51,.91])s(t,me,V*Ke,5.236,-be+v*2*be,.178,.174,.198);for(const v of[1.926,4.414])s(t,me,v*V,In(v)-.259,0,.166,.193,11.599)}a(t,d,0,Xa,-5.823,0,Xa,5.823,.112,12);const xt=new Ie,Rt={};for(const[V,D]of Object.entries(E))Rt[V]=c(D),t.remove(D),xt.add(Rt[V]);xt.add(c());function Dt(V,D,H=1,rt=D[0]){const N=rt?n.map(rt):null;!!N!=!!V.map&&(V.needsUpdate=!0),V.map=N,V.color.set(Yn(D)).multiplyScalar(H)}function vt(V){const D=dr(V),H=D.roof[0]==="seam";for(const[rt,N]of[[h,D.front],[m,D.side]]){const W=N[0]==="brick"&&N[1]===0,C=N[0]==="brick"?1.55:N[0]==="siding"&&N[1]===5?.78:1.26;Dt(rt,N,W?1.98:C,W?"sand":N[0]),W&&rt.color.multiply(new Qt(1,1.14,1.38))}Dt(f,D.roof,1.33,H?null:D.roof[0]),Dt(d,D.roof,.85,null),Dt(T,D.windows,1.07,D.windows[1]>5?"grain":null),R.color.set(D.trim?Yn(D.windows):me),Dt(x,D.soffits,1.23),Dt(y,D.soffits,1.08,D.soffits[0]==="plank"?"grain":null),Dt(p,D.base),Dt(g,D.porch,1.17,"grain"),Dt(_,D.porch,1.03,"grain"),Rt.rails.visible=D.rail,Rt.carport.visible=D.carport,Rt.guards.visible=D.guard,Rt.seams.visible=H,Rt.carGuards.visible=D.carport&&D.guard,Rt.carSeams.visible=D.carport&&H}return{model:xt,update:vt,glass:M,roof:f,lamps:[[-4.07,2.713,3.344],[2.45,2.69,4.013],[4.12,2.705,4.03],[6.76,2.706,2.56]]}}const el=4.5,_u=3,Mn=.39,ke=-.2,Je=3.365,Be=4.93,ge=3.48,bn=1.74,kn=5.02,qs=Math.PI/6,Fa=Math.cos(qs),Fc=Math.tan(qs),Ba=Je+ge*Fc,za=Je+bn*Fc,Ae="#fbfaf3",fn="#25262a",nl="#141517";function sv(n){const{root:t,group:e,material:i,add:s,box:r,beam:a,pole:o,panel:l,polygon:c,batch:u}=gs(),h=(N=.76)=>i(Ae,{roughness:N}),m=h(),p=h(),g=h(.68),_=h(.57),f=i(Ae,{side:pn}),d=h(),x=h(),y=h(),M=h(.55),T=h(),R=h(),A=co(n.panorama),I=new An({color:"#fff1bd"}),E={guards:e(t),rails:e(t),seams:e(t)},w=i("#33343a",{metalness:.18,roughness:.36}),O=i("#b9b7ac",{metalness:.32,roughness:.27});function F(N,W,C,S,v,U=!0){const z=e(N,W,C,0),$=S/2,Z=v/2;l(z,A,-$,$,-Z,Z,.067,(ot,B)=>[ot/S+.5,B/v+.5]);for(const ot of[-1,1])r(z,nl,0,ot*(Z-.054),.075,S,.026,.034),r(z,nl,ot*($-.054),0,.075,.026,v,.034),r(z,M,0,ot*(Z-.018),.09,S,.079,.075),r(z,M,ot*($-.018),0,.09,.079,v,.075),r(z,y,ot*($+.061),-.036,.07,.092,v+.294,.14),r(z,y,ot*($+.061),-.036,.144,.083,v+.294,.012);U&&(r(z,fn,0,0,.074,.096,v-.08,.034),r(z,M,0,0,.095,.075,v-.07,.072),r(z,M,.021,0,.122,.016,v-.124,.033)),r(z,y,0,-Z-.052,.065,S+.144,.117,.13),r(z,y,0,-Z+.004,.115,S+.26,.035,.16),r(z,y,0,Z+.059,.077,S+.331,.105,.154),r(z,y,0,Z+.118,.083,S+.392,.031,.176),r(z,y,0,Z+.018,.081,S+.25,.03,.163)}function q(N,W,C,S){r(N,"#787674",W,C,.037,S,S,.069);for(const v of[-1,1])r(N,Ae,W+S*.446*v,C,.063,S*.11,S,.068),r(N,Ae,W,C+S*.446*v,.063,S,.11*S,.068);for(let v=-2;v<=2;v++)r(N,"#efeee7",W,C+v*S*.151,.069,S*.779,S*.103,S*.11).rotation.x=-.527}function st(N,W,C){const S=e(N,W,C,0);r(S,fn,0,.13,.033,.098,.244,.065),o(S,fn,0,.18,.04,0,.231,.164,.015),o(S,fn,0,.231,.164,0,.161,.164,.016);const v=s(S,new vi(.026,.171,.112,4),fn,0,.127,.164);v.rotation.y=Math.PI/4,r(S,I,0,-.042,.164,.151,.22,.151);for(const z of[-1,1])for(const $ of[-1,1])r(S,fn,z*.078,-.041,.164+$*.078,.018,.228,.018);for(const z of[-.149,.074])r(S,fn,0,z,.164,.2,.031,.2);const U=s(S,new vi(.141,.033,.066,4),fn,0,-.197,.164);U.rotation.y=Math.PI/4}for(const N of[-1,1]){const W=e(t,N*el,0,0,N*Math.PI/2),C=e(t,0,0,N*_u,N===1?0:Math.PI);l(W,x,-2.962,2.962,0,Mn,-.038),l(C,x,-4.462,4.462,0,Mn,-.038),r(W,fn,0,Mn-.009,-.008,6,.037,.119),r(C,fn,0,Mn-.009,-.008,9,.037,.119);const S=Ba-_u*Fc-.055;c(W,p,[[-3,Mn],[3,Mn],[3,S],[0,Ba-.055],[-3,S]],0),l(C,m,-el,el,Mn,S,0);for(const v of[-1,1]){const U=S-Mn-.055;r(C,Ae,v*4.462,Mn+U/2,.006,.12,U,.079),r(W,Ae,v*2.961,Mn+U/2,.006,.12,U,.079),F(W,v*1.285,2.229,1.128,1.28),st(W,v*2.408,2.503)}q(W,0,4.635,.421),N===1?(F(C,-2.785,2.229,1.128,1.28),st(C,-.54,2.375)):F(C,.548,2.567,.59,.614,!1)}function G(N,W){c(N,g,W,0),c(N,f,W,-.121,(C,S)=>[C/1.26,S/1.26])}function Y(N,W,C){const S=e(t,N,Je,W,C);return S.rotation.set(qs-Math.PI/2,S.rotation.y,0,"YXZ"),S}function at(N,W,C){const S=(W+C)/2,v=C-W;r(N,d,S,Je-.126,ge-.022,v,.219,.079),r(N,_,S,Je-.017,ge+.009,v,.048,.045),r(N,Ae,S,Je-.112,ge+.067,v,.121,.113),o(N,Ae,W,Je-.167,ge+.081,C,Je-.167,ge+.081,.053,12),r(N,Ae,S,Je-.045,ge+.127,v,.028,.026);for(let U=W+.18;U<C;U+=.7)r(N,"#dcdad3",U,Je-.137,ge+.11,.026,.11,.053)}function et(N,W){const C=(S,v,U,z)=>o(N,Ae,W,S,v,W,U,z,.051,14);C(Je-.125,ge+.05,3.012,ge+.05),C(3.018,ge+.05,2.87,3.122),C(2.876,3.122,.523,3.122),C(.536,3.122,.39,3.297);for(const S of[.611,1.683,2.785])o(N,"#d6d5d2",W,S-.024,3.122,W,S+.024,3.122,.062,12),r(N,"#bbbcb6",W,S,3.039,.061,.043,.09)}const pt=ge/Fa,gt=bn/Fa;for(const N of[-1,1]){const W=e(t,0,0,0,N===1?0:Math.PI),C=Y(0,ge*N,W.rotation.y),S=N===1?[[-Be,ke-bn],[ke+bn,Be]]:[[-Be,Be]];N===1?(G(C,[[-Be,0],[ke-bn,0],[ke,gt],[ke,pt],[-Be,pt]]),G(C,[[ke,gt],[ke+bn,0],[Be,0],[Be,pt],[ke,pt]])):G(C,[[-Be,0],[Be,0],[Be,pt],[-Be,pt]]);for(const[ot,B]of S){at(W,ot,B);const J=e(E.guards,0,Je,N*ge,W.rotation.y);J.rotation.set(qs-Math.PI/2,J.rotation.y,0,"YXZ");for(const lt of[.068,.146])o(J,_,ot+.11,.568,lt,B-.11,.568,lt,.018);for(let lt=ot+.17;lt<B-.096;lt+=.698)r(J,_,lt,.568,.08,.033,.081,.178),r(J,_,lt,.568,.016,.063,.17,.041)}const v=e(E.seams,0,Je,N*ge,W.rotation.y);v.rotation.set(qs-Math.PI/2,v.rotation.y,0,"YXZ");for(let ot=-Be+.19;ot<Be;ot+=.48){const B=N===1?Math.max(0,bn-Math.abs(ot-ke))/Fa:0;r(v,_,ot,(pt+B)/2,.022,.028,pt-B,.047)}for(const ot of[-1,1])et(W,4.315*ot),r(C,d,ot*(Be-.024),pt/2,-.109,.064,pt+.031,.176),r(C,_,ot*Be,pt/2,-.025,.072,pt+.055,.088);const U=Y(ke+N*bn,0,N*Math.PI/2),z=ge-bn,$=[[ge,0],[kn,0],[kn,gt],[z,gt]];G(U,N<0?$:$.reverse().map(([ot,B])=>[-ot,B])),r(U,d,-N*(kn-.021),gt/2,-.109,.068,gt+.052,.182),r(U,_,-N*kn,gt/2,-.023,.074,gt+.047,.083),r(U,d,-N*(ge+kn)/2,.018,-.133,kn-ge,.087,.188),r(U,_,-N*(ge+kn)/2,-.017,-.014,kn-ge,.074,.061),o(t,_,ke+N*bn,Je+.025,ge,ke,za+.025,z,.045);const Z=e(E.seams,ke+N*bn,Je,0,N*Math.PI/2);Z.rotation.set(qs-Math.PI/2,Z.rotation.y,0,"YXZ");for(let ot=kn-.205;ot>z;ot-=.48){const B=Math.max(0,ge-ot)/Fa;r(Z,_,-N*ot,(B+gt)/2,.022,.028,gt-B,.047)}}o(t,_,-Be-.032,Ba,0,Be+.032,Ba,0,.082,12),o(t,_,ke,za,ge-bn,ke,za,kn+.058,.065,12);const xt=e(t,ke,0,3),Rt=e(xt,0,0,1.5),Dt=e(xt,.559,.737,0);r(Dt,y,0,1.077,.059,1.111,2.223,.118),r(Dt,nl,0,1.052,.101,1.026,2.116,.123),r(Dt,w,0,1.06,.153,.939,2.03,.072);for(const N of[.524,1.573])r(Dt,fn,0,N,.19,.752,.825,.021),r(Dt,w,0,N,.204,.688,.744,.022);r(Dt,O,-.385,.923,.222,.056,.209,.029),o(Dt,O,-.382,.984,.221,-.382,.984,.301,.02),o(Dt,O,-.382,.984,.301,-.224,.984,.301,.016),r(Dt,fn,0,.007,.098,1.107,.046,.314),c(Rt,p,[[-1.512,3.107],[1.512,3.107],[1.512,3.375],[0,za-.101],[-1.512,3.375]],0),q(Rt,0,3.776,.294),r(xt,f,0,3.185,.863,3.028,.105,1.914);for(const N of[-1.51,1.51])r(xt,d,N,3.223,.756,.081,.177,1.505);r(Rt,d,0,3.116,0,3.085,.137,.16),r(Rt,Ae,0,3.04,0,2.499,.046,.127),l(Rt,x,-1.23,1.23,0,Mn,-.026);for(const N of[-1,1]){const W=e(xt,1.228*N,0,0,N*Math.PI/2);l(W,x,Math.min(0,-N*1.493),Math.max(0,-N*1.493),0,Mn,0),r(xt,Ae,N*1.173,1.898,1.417,.139,2.348,.14);for(const C of[.764,2.995])r(xt,Ae,N*1.173,C,1.417,.177,.084,.173)}r(xt,fn,0,.401,.75,2.508,.046,1.527);for(let N=0;N<3;N++)r(xt,R,0,.465+N*.09,.75,2.508,.087,1.518);for(let N=0;N<11;N++)r(xt,T,0,.705,.07+N*.138,2.558,.062,.133);for(let N=0;N<3;N++)r(Rt,T,.593,.526-N*.18,.151+N*.294,1.199,.064,.315),r(Rt,R,.593,.438-N*.18,.255+N*.294,1.14,.129,.062);for(const N of[.051,1.136]){const W=e(Rt,N,0,0,-Math.PI/2);a(W,R,0,.528,.865,.029,0,.152,.1)}const vt=e(E.rails,ke,0,3);for(const N of[-1.172,1.172])r(vt,Ae,N,1.183,.111,.106,.901,.104);r(vt,Ae,.014,1.18,1.439,.113,.92,.116);for(const N of[.014,1.172])r(vt,Ae,N,.555,2.387,.113,1.11,.116),r(vt,Ae,N,1.12,2.387,.149,.046,.145);for(let N=0;N<3;N++){const W=.965+N*.305;r(vt,Ae,-.581,W,1.476,1.194,.126,.069);for(const C of[-1.172,1.172])r(vt,Ae,C,W,.762,.068,.126,1.304);for(const C of[.014,1.172]){const S=e(vt,C,0,0,-Math.PI/2);a(S,Ae,1.456,W,2.396,W-.553,0,.121,.071)}}const V=new Ie,D={};for(const[N,W]of Object.entries(E))D[N]=u(W),V.add(D[N]),t.remove(W);V.add(u());function H(N,W,C=1,S=W[0]){const v=S?n.map(S):null;!!v!=!!N.map&&(N.needsUpdate=!0),N.map=v,N.color.set(Yn(W)).multiplyScalar(C)}function rt(N){const W=dr(N);H(p,W.front,1.31),H(m,W.side,1.21),H(g,W.roof,1.35,W.roof[0]==="seam"?null:W.roof[0]),H(_,W.roof,.82,null),H(f,W.soffits,1.175),H(d,W.soffits,1.03,W.soffits[0]==="plank"?"grain":null),H(M,W.windows,1.05,W.windows[1]>5?"grain":null),y.color.set(W.trim?Yn(W.windows):Ae),H(T,W.porch,1.2,"grain"),H(R,W.porch,1.04,"grain"),H(x,W.base,.972),D.guards.visible=W.guard,D.rails.visible=W.rail,D.seams.visible=W.roof[0]==="seam"}return{model:V,update:rt,glass:A,roof:g,lamps:[[-.54,2.36,3.55],...[-1,1].flatMap(N=>[-2.408,2.408].map(W=>[N*5.04,2.5,W]))]}}const Dr=new K;function yn(n,t,e,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Dr.copy(t),Dr[i]=0,Dr.normalize();const c=.5*a/(a+o),u=1-Dr.angleTo(n)/l;return Math.sign(Dr[e])===1?u*c:o/(a+o)+c+c*(1-u)}class Di extends ms{constructor(t=1,e=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new K,c=new K,u=new K(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,m=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,_=new K,f=.5/a;for(let d=0,x=0;d<h.length;d+=3,x+=2)switch(l.fromArray(h,d),c.copy(l),c.x-=Math.sign(c.x)*f,c.y-=Math.sign(c.y)*f,c.z-=Math.sign(c.z)*f,c.normalize(),h[d+0]=u.x*Math.sign(l.x)+c.x*r,h[d+1]=u.y*Math.sign(l.y)+c.y*r,h[d+2]=u.z*Math.sign(l.z)+c.z*r,m[d+0]=c.x,m[d+1]=c.y,m[d+2]=c.z,Math.floor(d/g)){case 0:_.set(1,0,0),p[x+0]=yn(_,c,"z","y",r,i),p[x+1]=1-yn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[x+0]=1-yn(_,c,"z","y",r,i),p[x+1]=1-yn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[x+0]=1-yn(_,c,"x","z",r,t),p[x+1]=yn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),p[x+0]=1-yn(_,c,"x","z",r,t),p[x+1]=1-yn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),p[x+0]=1-yn(_,c,"x","y",r,t),p[x+1]=1-yn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[x+0]=yn(_,c,"x","y",r,t),p[x+1]=1-yn(_,c,"y","x",r,e);break}}static fromJSON(t){return new Di(t.width,t.height,t.depth,t.segments,t.radius)}}function pd(n,t){const{root:e,add:i,material:s,batch:r}=gs(),a=n==="svoi",o=new Ie,l=xi(25892),{sin:c,cos:u,PI:h}=Math,m=$n(t?1024:1536),p=m.getContext("2d"),g=t?Math.max(t.width,t.depth)+10:24,_=m.width/g;p.scale(_,_),p.translate(g/2,g/2);function f(vt,V,D,H,rt,N,W=0){p.save(),p.filter="blur("+rt*_+"px)",p.translate(vt,V),p.rotate(W),p.fillStyle="rgba(40,34,25,"+N+")",p.fillRect(-D/2,-H/2,D,H),p.restore()}const d=n==="timbaxl",x=s("#bfbdb4",{roughness:.93}),y=[];if(t){for(const[V,D,H,rt]of t.footprints)f(V+.49,D-.25,H+.64,rt+.63,.91,.26),f(V,D,H+.14,rt+.16,.286,.53),f(V,D,H+.04,rt+.04,.063,.63);const vt=new Di(1.22,.078,.426,2,.022);for(const V of t.decks){if(V.step===!1)continue;const D=V.face*h/2,H=V.step;for(let rt=0;rt<3;rt++){const N=V.d/2+1.184+.49*rt,W=V.cx-t.cx+u(D)*H+c(D)*N,C=V.cz-t.cz+u(D)*N-c(D)*H;i(e,vt,x,W,.018,C).rotation.y=D,f(W,C,1.26,.446,.057,.59,D),y.push([W,C])}}}else if(d){f(1.05,-.46,10.96,11.86,1.3,.24,-.05);for(const[V,D,H,rt]of[[0,0,8.94,10.18],[6.196,2.77,3.51,4.63]])f(V+.34,D-.18,H+.37,rt+.37,.62,.48),f(V,D,H,rt,.112,.72);const vt=new Di(1.56,.078,.43,2,.028);for(const V of[-3.475,3.2]){f(V,5.52,2.1,1.12,.144,.45);for(let D=0;D<3;D++){const H=6.294+.493*D;i(e,vt,x,V,.018,H),f(V,H,1.57,.44,.049,.52)}}}else if(f(1.59,-.76,10.96,7.86,1.37,.158,-.093),f(.63,-.43,9.6,6.59,.66,.205),f(.26,-.14,9.03,6.05,.34,.23),f(0,0,9.15,6.23,.39,.39),f(0,0,9,6.04,.082,.72),f(-.16,3.8,3.17,1.68,.37,.31),f(a?-.2:.12,3.78,a?2.54:2.1,1.56,.057,.69),a){f(.416,4.96,1.24,1.03,.12,.55);const vt=new Di(1.29,.077,.46,2,.022);for(let V=0;V<3;V++){const D=5.61+.526*V;i(e,vt,x,.42,.018,D),f(.42,D,1.3,.47,.045,.58)}}else{const vt=new Di(.49,.077,1.24,2,.022);for(let V=0;V<5;V++){const D=-1.978-.56*V;i(e,vt,x,D,.018,3.77),f(D,3.77,.494,1.27,.048,.58)}}const M=s("#383a36",{roughness:.69}),T=["#88837b","#9c988e","#b9b6aa","#7e7b73","#cbc8bd"];function R(vt,V,D){const H=i(e,new Sc(D,0),T[Math.floor(l()*5)],vt,.017,V);H.rotation.set(l(),l()*6,l()),H.scale.set(1,.5+l()*.52,.6+l()*.45)}const A=[],I=[];function E(vt,V,D,H,rt=1){A.push(...vt,...V,...D);for(const N of[.57,.81,1.11])I.push(H.r*N*rt,H.g*N*rt,H.b*N*rt)}function w(vt,V,D,H,rt,N,W,C,S){const v=u(H),U=c(H),z=W*U,$=-W*v,Z=[vt+z*.6,V,D+$*.6],ot=[vt-z*.6,V,D-$*.6],B=vt+v*rt*.34,J=D+U*rt*.34,lt=[B+z,V+N*.63,J+$],ft=[B-z,V+N*.63,J-$],P=[vt+rt*v,V+N*S,D+rt*U];E(Z,ot,lt,C,.57),E(ot,ft,lt,C,.76),E(lt,ft,P,C,1.12)}const O=[],F=["#465028","#727e3f","#8d9551","#a19854","#aba65c","#626b34"].map(vt=>new Qt(vt));function q(vt,V,D,H=0,rt=!1){for(let N=0;N<(rt?320:108);N++){const W=l()*2*h,C=l(),S=(.46+l()*.55)*(1-C*.32),v=F[Math.floor(l()*F.length)];if(w(vt+D*C*u(W)*.132,H,V+D*C*c(W)*.132,W,C*D*.71,D*S,(rt?.014:.011)*D,v,1.12-C*C*.65),N<14){const U=l()*.59;w(vt,H,V,W,D*U,D*(.92+l()*.36),.003*D,v,1.02)}}H||f(vt,V,D*.66,D*.66,D*.19,.66)}const st=["#303e19","#445221","#64712b","#81923a","#98a441","#65732a","#425f22"].map(vt=>new Qt(vt));function G(vt,V,D,H=0){O.push({x:vt,y:H,z:V,r:D});const rt=i(e,new Kr(D*.83,1),"#29351a",vt,H+D*.49,V);rt.scale.y=.886;for(let N=0;N<1350;N++){const W=l()*2*h,C=l()*1.55-.55,S=Math.sqrt(1-C*C),v=D*(.82+.21*l()),U=vt+v*S*u(W),z=V+v*S*c(W),$=H+D*.5+.9*v*C,Z=st[Math.floor(l()*7)].clone().multiplyScalar(.38+C*.76+l()*.57),ot=D*(l()-.5)*.216,B=D*(l()-.5)*.217;E([U+ot,$,z+B],[U-ot,$-D*.017,z-B],[U+.125*D*u(W),$+D*(.085+l()*.13),z+.125*D*c(W)],Z)}H||f(vt,V,D*1.95,D*1.95,D*.45,.67)}function Y(vt,V,D,H=1){const rt=u(D),N=c(D),W=(C,S)=>[vt+(rt*C+N*S)*H,V+(N*C-rt*S)*H];for(let C=0;C<34;C++){const[S,v]=W(l()*2.2-1.08,l()*.61-.28);R(S,v,(.02+l()*.077)*H)}f(vt,V,2.1*H,.52*H,.138,.31,D),G(...W(-.13,-.018),.416*H),G(...W(.406,-.063),.234*H),q(...W(-.694,-.07),.61*H),q(...W(.069,.317),.318*H),q(...W(.752,.005),.44*H),q(...W(-.438,.294),.246*H);for(let C=0;C<9;C++)q(...W(l()*1.7-.85,l()*.24+.175),(.095+l()*.125)*H)}if(t){const vt=[];for(const[V,D,H,rt]of t.footprints)for(const N of[0,1,3,2]){const W=N*h/2;for(const C of[-1,1]){const S=C*((N%2?rt:H)/2-1.11),v=(N%2?H:rt)/2+.53,U=V+u(W)*S+c(W)*v,z=D+u(W)*v-c(W)*S;vt.length>=8||y.some(([$,Z])=>Math.hypot($-U,Z-z)<1.86)||vt.some(([$,Z])=>Math.hypot($-U,Z-z)<1.91)||t.footprints.some(([$,Z,ot,B])=>Math.abs(U-$)<ot/2+.39&&Math.abs(z-Z)<B/2+.39)||t.blocks.some($=>$.walls[0].includes("g")&&Math.abs(z-($.z-t.cz+$.d/2))<1.4&&U<$.x-t.cx-$.w/2+4.05)||(vt.push([U,z]),Y(U,z,h-W,.84+l()*.16))}}}else if(d)Y(-1.379,5.539,h,.976),Y(.693,5.525,h,1.068),Y(5.632,5.586,h,1.07),Y(7.451,5.544,h,.874),Y(8.389,3.86,h/2,.872),Y(4.966,-2.36,h/2,1.16),Y(-4.926,4.16,-h/2,.902),Y(-2.885,-5.562,0,1.1),Y(2.612,-5.58,0,.92);else{Y(-4.986,1.65,-h/2,1.09),Y(-4.906,-1.84,-h/2,.83),G(-4.912,-2.523,.254);for(let vt=0;vt<115;vt++){const V=l()*5.92-2.96,D=-4.485-l()*.255;R(D,V,.026+l()*.063),vt%12===0&&q(D,V,l()*.256+.051)}f(-4.54,0,.33,5.87,.096,.4),Y(2.372,3.526,h,.932),Y(4.128,3.477,h,.846),q(3.469,3.432,.775),G(4.228,3.536,.502),G(3.722,3.837,.258),Y(4.921,-.7,h/2,.83),Y(-2.586,-3.466,0,.98),Y(3.03,-3.412,0,.72),a&&(Y(-2.797,3.503,h,1.01),G(-1.9,3.876,.31),q(-1.693,4.14,.43),q(1.53,4.47,.53),G(1.74,4.245,.32),G(-1.27,4.854,.405),f(-.62,4.958,.4,.4,.075,.52))}if(!t){const vt=d?2.395:a?-.62:-.432,V=d?4.636:a?4.958:3.532,D=d?3.665:a?0:.55;i(e,new vi(.197,.136,.359,24),M,vt,D+.181,V),i(e,new vi(.207,.205,.046,24),M,vt,D+.35,V),q(vt,V,.462,D+.35,!0)}const at=new nn;at.setAttribute("position",new Te(A,3)),at.setAttribute("color",new Te(I,3)),at.computeVertexNormals();const et=new Ee(at,new ju({side:pn,vertexColors:!0}));et.castShadow=et.receiveShadow=!0,o.add(et,r());const pt=new Ee(new Gi(g,g),new An({map:new hr(m),transparent:!0,depthWrite:!1}));pt.rotation.x=-h/2,o.add(pt);const gt=new Ie,xt=new Kr(1,1),Rt=s("#e9f4ff");for(const{x:vt,y:V,z:D,r:H}of O)i(gt,xt,Rt,vt,V+H*.99,D).scale.set(.98*H,H*.61,.979*H);const Dt=r(gt);return o.add(Dt),o.winter=vt=>{Dt.visible=vt,et.material.color.set(vt?"#a1bcc5":"#ffffff"),x.color.set(vt?"#abb5ba":"#bfbdb4")},o}const $e="#283236",Vs="#ac6031",Ir="#d99554",Gn="#e5f1fb";function rv(n){const t=$n(128),e=t.getContext("2d"),i=e.createRadialGradient(64,64,1,64,64,63);for(const[s,r]of[[0,1],[.35,.67],[1,0]])i.addColorStop(s,"rgba("+n+","+r+")");return e.fillStyle=i,e.fillRect(0,0,128,128),new hr(t)}function md(n,t,e){const{root:i,add:s,box:r,pole:a,batch:o}=gs(),l=xi(250+n),{sin:c,cos:u,PI:h}=Math,m=new Kr(1,0);function p(f,d,x,y,M,T,R){const A=s(i,m,R,f,d,x);return A.scale.set(y,M,T),A.rotation.y=l()*h,A}function g(f,d,x,y,M,T,R,A=12){return s(i,new vi(y,M,T,A),R,f,d,x)}if(n===0){g(0,2,0,.033,.125,4,"#604633");const f=["#214934","#296148","#3a7655","#427f54","#236953"];for(let d=0;d<17;d++){const x=d/17,y=.93*(1-x)+.115,M=.68+x*3.47;g(0,M+.04,0,y*.17,y*.61,.74,f[d%3],9);for(let T=0;T<12;T++){const R=d*2.39+T*h/6,A=y*(.74+l()*.29);for(let I=0;I<3;I++){const E=A*(.32+I*.21),w=p(c(R)*E,M-E*.37+l()*.09,u(R)*E,.095+y*.15,.1+y*.1,y*.29,f[(d+T+I)%5]);w.rotation.set(.46,R,0,"YXZ"),t&&I>0&&p(w.position.x,w.position.y+.116,w.position.z,.093+y*.149,.11+y*.051,y*.265,Gn).rotation.copy(w.rotation)}}}g(0,3.98,0,0,.19,.56,t?Gn:f[2])}else if(n===1){const f="#765337";a(i,f,0,0,0,.07,1.58,-.07,.118);const d=["#658d3b","#7b9f42","#8ba54b","#547d38","#9db255"];for(let x=0;x<14;x++){const y=x*2.4,M=.52+.21*l(),T=M*c(y),R=M*u(y),A=1.53+l()*.73+x*.06;a(i,f,.05,1,-.05,T,A,R,.054);for(let I=0;I<8;I++){const E=T+l()*.8-.4,w=R+l()*.8-.4,O=A+.18+l()*.5;a(i,f,T,A,R,E,O,w,.022);const F=t?.145:.375;p(E,O,w,F,F*.92,F,t?Gn:d[I%5]),!t&&I<4&&p(E+.23*c(y),O-.17,w+.23*u(y),.067,.074,.067,"#db4024")}}}else if(n===2){for(let f=0;f<3;f++)g(0,.068+f*.088,0,.708,.708,.079,f===1?Vs:Ir,24);g(0,.269,0,.67,.67,.026,t?Gn:"#554339",24);for(let f=0;f<70;f++){const d=f*2.39,x=.62*Math.sqrt((f+.5)/70),y=c(d)*x,M=u(d)*x,T=.43+.19*l()-.12*x;if(p(y,T-.112,M,.16,.135,.14,t?"#365d53":f%2?"#659145":"#3e703d"),t)p(y,T-.02,M,.165,.099,.149,Gn);else{const R=["#f5d378","#fef6e3","#e58b93","#ae80cd"][f%4];for(let A=0;A<5;A++)p(y+.052*c(A*1.257),T,M+.052*u(A*1.257),.042,.042,.042,R);p(y,T+.031,M,.031,.034,.031,"#eca737")}}}else if(n===3){for(const f of[-.743,.743]){for(const d of[-.22,.22])r(i,$e,f,.208,d,.077,.416,.077);r(i,$e,f,.395,0,.089,.092,.598),r(i,$e,f,.665,-.24,.076,.731,.075),r(i,$e,f,.65,0,.059,.054,.507),r(i,$e,f,.554,.207,.055,.21,.052)}for(let f=0;f<4;f++)r(i,f%2?Ir:Vs,0,.461,f*.146-.217,1.818,.063,.133),f<3&&r(i,f%2?Ir:Vs,0,.637+.161*f,-.192,1.818,.135,.066);t&&(r(i,Gn,0,.516,0,1.818,.055,.575),r(i,Gn,0,1.048,-.192,1.819,.04,.085))}else if(n===4){g(0,.162,0,.086,.173,.319,$e),g(0,1.15,0,.043,.071,1.961,$e);for(const f of[.28,.38,1.91])g(0,f,0,.09,.09,.062,"#ab8657");g(0,2.025,0,.208,.076,.15,$e,8),g(0,2.287,0,.174,.144,.395,new An({color:e?"#ffe9a8":"#f6edd6"}),8);for(const f of[-1,1])for(const d of[-1,1])a(i,$e,f*.11,2.055,d*.11,f*.124,2.485,d*.124,.012);g(0,2.534,0,.049,.289,.155,$e,8),t&&g(0,2.567,0,.043,.273,.148,Gn,8),g(0,2.64,0,.015,.045,.147,$e)}else{for(const f of[-1,1]){const d=f*1.047;for(const x of[-.73,.73])a(i,Vs,d,0,x,d,2.222,0,.075),a(i,$e,d,0,x,d,.214,x*.902,.083),a(i,$e,f*.721,2.145,0,f*.721,.524,x*.326,.016);r(i,Ir,d,.864,0,.098,.094,.934),r(i,$e,f*.712,.48,0,.072,.077,.63),r(i,$e,f*.712,.725,-.216,.061,.49,.063)}r(i,Vs,0,2.193,0,2.496,.147,.152);for(let f=0;f<4;f++)r(i,Ir,0,.534,f*.148-.221,1.552,.049,.133),r(i,Vs,0,.625+.112*f,-.175,1.55,.098,.055);t&&(r(i,Gn,0,2.299,0,2.499,.066,.165),r(i,Gn,0,.585,0,1.545,.058,.596))}const _=o();if(n===4&&e){const f=new Vu({map:rv("255,182,74"),transparent:!0,opacity:.65,depthWrite:!1,blending:Ya}),d=new pm(f);d.position.y=2.28,d.scale.set(1.58,1.58,1),_.add(d);const x=new Ee(new Gi(4.4,4.4),new An({map:f.map,transparent:!0,opacity:.6,depthWrite:!1,blending:Ya}));x.position.y=.018,x.rotation.x=-h/2,_.add(x)}return _}function to(n){const t=$n(768),e=t.getContext("2d"),i=xi(189);e.fillStyle=n?"#dce7f1":"#83a75c",e.fillRect(0,0,768,768);for(let r=0;r<65;r++){const a=i()*768,o=i()*768,l=i()>.42,c=e.createRadialGradient(a,o,0,a,o,40+i()*135);c.addColorStop(0,n?"#f8fcff35":l?"#e1e77c4a":"#2e663653"),c.addColorStop(1,n?"#f8fcff00":l?"#e1e77c00":"#2e663600"),e.fillStyle=c,e.fillRect(a-180,o-180,360,360)}for(let r=0;r<33e3;r++){const a=i()*768,o=i()*768;e.fillStyle=i()<.52?"rgba(255,255,194,.19)":"rgba(24,56,28,.14)",e.globalAlpha=n?.42:1,e.fillRect(a,o,1+i()*1.7,1+i()*5)}const s=new hr(t);return s.wrapS=s.wrapT=er,s.repeat.set(3.8,3.8),s.colorSpace=Qe,s.anisotropy=4,s}function av(){const n=new Ie,t=[to(!1),to(!0)];function e(l,c,u,h,m){const p=new Ee(new Di(l,c,u,4,.125),new sr({color:m,roughness:.95}));return p.position.y=h,p.receiveShadow=!0,n.add(p),p.material}const i=e(18,.27,16,-.149,"#ffffff"),s=e(17.91,.307,15.91,-.367,"#917153"),r=$n(560,520),a=r.getContext("2d");a.filter="blur(18px)",a.fillStyle="#283638",a.fillRect(61,62,440,397);const o=new Ee(new Gi(22.4,20.8),new An({map:new hr(r),transparent:!0,opacity:.38,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=-.543,n.add(o),{model:n,set(l){i.map=t[Number(l)],s.color.set(l?"#8a949f":"#907354")}}}function gd(n){const t=[],e=new sr({color:"#e4eff7",map:to(!0),roughness:.98});e.userData.snow=!0,n.model.traverse(i=>{if(i.material!==n.roof)return;const s=new Ee(i.geometry,e);s.position.y=.057,s.receiveShadow=!0,t.push({cap:s,parent:i.parent})});for(const{parent:i,cap:s}of t)i.add(s),s.visible=!1;return{set visible(i){for(const{cap:s}of t)s.visible=i}}}function ov(n,t,e,i,s,r){const a=new Map,o=new Ie,l=new Ee(new Ec(.89,1,64),new An({color:"#fffcc8",side:pn}));l.rotation.x=-Math.PI/2,l.visible=!1,n.add(o,l);const c=new Tm,u=new ci(new K(0,1,0),0),h=new K,m=new cr;let p=!1,g=null,_,f,d=1,x=-1,y,M;function T(F){x=F;const q=_.items[F];l.visible=p&&!!q,l.visible&&(l.scale.setScalar(Wn[q.type].r+.19),l.position.set(q.x*d,.04,q.z*d),l.material.color.set("#fffcc8"))}function R(F,q,st,G,Y){p=st,_=q,f=F.id,d=ja(f);const at=st||_.items.length>0;at&&!g&&(g=av(),n.add(g.model)),g&&(g.model.visible=at,g.model.scale.set(d,1,d),g.set(_.winter));for(const[et,pt]of _.items.entries()){const gt=pt.type+"-"+_.winter+"-"+(pt.type===4&&G);a.has(gt)||a.set(gt,md(pt.type,_.winter,G)),o.children[et]||o.add(new Ie);const xt=o.children[et];xt.name!==gt&&(xt.clear(),xt.name=gt,xt.add(a.get(gt).clone())),xt.position.set(pt.x*d,0,pt.z*d),xt.rotation.y=pt.turn*Math.PI/4}for(;o.children.length>_.items.length;)o.remove(o.children.at(-1));T(Y)}function A(F){const q=e.getBoundingClientRect();return c.setFromCamera({x:(F.clientX-q.left)*2/q.width-1,y:1-(F.clientY-q.top)*2/q.height},t),c.ray}function I(F){let q=1/0,st=-1;function G(Y,at,et,pt,gt){m.min.set(Y,0,at),m.max.set(et,gt,pt),F.intersectBox(m,h)&&(q=Math.min(q,h.distanceTo(F.origin)))}if(di[f])for(const[Y,at,et,pt,gt]of di[f].footprints)G(Y-et/2,at-pt/2,Y+et/2,at+pt/2,gt);else f==="timbaxl"?(G(-4.45,-5.075,4.45,5.075,5.59),G(4.45,.465,7.95,5.075,3.25)):G(-4.52,-3.04,4.52,3.04,f==="barn"?5.31:3.85);return _.items.forEach(({x:Y,z:at,type:et},pt)=>{const gt=Wn[et].r;m.min.set(Y*d-gt,0,at*d-gt),m.max.set(Y*d+gt,Wn[et].height,at*d+gt),F.intersectBox(m,h)&&h.distanceTo(F.origin)<q&&(q=h.distanceTo(F.origin),st=pt)}),st}const E=F=>Math.round(F*2/d)/2;function w(F,q=0,st=0){if(!F.intersectPlane(u,h)||!_.items[x])return null;const G={..._.items[x],x:E(h.x+q),z:E(h.z+st)};return no(f,_.items,G,x)?G:null}e.addEventListener("pointerdown",F=>{if(!p||F.button!==0)return;if(!F.isPrimary){M=null;return}const q=A(F),st=I(q);if(M=null,st<0){M={x:F.clientX,y:F.clientY,id:F.pointerId};return}if(!q.intersectPlane(u,h))return;F.stopImmediatePropagation(),i();const G=_.items[st];y={id:F.pointerId,dx:G.x*d-h.x,dz:G.z*d-h.z},e.setPointerCapture(F.pointerId),e.classList.add("drag"),T(st),r("select",st)},!0),e.addEventListener("pointermove",F=>{if(M&&Math.hypot(F.clientX-M.x,F.clientY-M.y)>5&&(M=null),!(!y||y.id!==F.pointerId||!p)){if(F.stopImmediatePropagation(),y.item=w(A(F),y.dx,y.dz),l.material.color.set(y.item?"#fffcc8":"#fa754e"),y.item){const{x:q,z:st}=y.item;o.children[x].position.set(q*d,0,st*d),l.position.set(q*d,.04,st*d)}s()}},!0);function O(F){if(y&&y.id===F.pointerId){const q=y.item;y=null,e.classList.remove("drag"),F.type==="pointerup"&&q?r("move",q):r("select",x)}else if(p&&M?.id===F.pointerId&&F.type==="pointerup"&&x!==-1){const q=w(A(F));q?r("move",q):r("select",-1)}M=null}for(const F of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(F,O,!0);return{update:R,marker:l}}const lv={barn:fd,svoi:sv,timbaxl:iv};function cv(n,t,e,i,s){const r=new Cc({antialias:!0,alpha:!0,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=io,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;const a=r.domElement;a.tabIndex=0,a.setAttribute("aria-label","3D-модель дома. Используйте стрелки для вращения, плюс и минус для масштаба."),n.append(a);const o=new yc,l=new on(26,1,.1,190),c=new Map;let u,h;const m=new Tc("#f5f8ff","#e1d8cc",1.81),p=new $r("#fff0d9",2.62);p.position.set(-7,10,4),p.castShadow=!0,Object.assign(p.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:.5,far:29}),p.shadow.mapSize.set(2048,2048),p.shadow.normalBias=.018,p.shadow.bias=-14e-5;const g=new $r("#e7efff",.68);g.position.set(6,5,-4),o.add(m,p,g);const _=new Ie;o.add(_);let f,d=!1;const x=ov(o,l,a,Dt,xt,s),y={zoom:1,offset:0};function M(){Object.assign(y,d?{angle:-.56,pitch:.565}:{angle:u.camera.angle,pitch:u.camera.pitch}),Object.assign(I,y)}function T(B,J,lt){const ft=J||B.items.length>0;f=B,ft!==d&&(d=ft,Dt(),M());const P=ja(u.id),b=(d?14:8)*P;Object.assign(p.shadow.camera,{left:-b,right:b,top:b+1,bottom:-b,far:(d?39:29)*P}),p.shadow.camera.updateProjectionMatrix(),p.position.set(-7,10,4).multiplyScalar((d?1.46:1)*P),x.update(u,f,J,R,lt),h.snow.visible=B.winter,h.garden.winter(B.winter),r.shadowMap.needsUpdate=!0,xt()}let R=!1;function A(B){R=B,m.color.set(B?"#a0b7df":"#f5f8ff"),m.groundColor.set(B?"#8b7b76":"#e1d8cc"),m.intensity=B?.93:1.81,p.color.set(B?"#ffbe8e":"#fff0d9"),p.intensity=B?.82:2.62,g.color.set(B?"#acc6ff":"#e7efff"),g.intensity=B?1.18:.68,h.glass.uniforms.dusk.value=B?1:0,_.visible=B,xt()}const I={};let E=1,w=0,O=0,F=!1,q=0,st=0,G=0,Y=0,at=0,et=null;const pt=Za.clamp;function gt(){const{angle:B,pitch:J,zoom:lt,offset:ft}=I,P=Y/at,b=u.camera,X=ft+(d?Math.max(.25,b.target-5.22*J):b.target),Q=at<550,ct=Q?window.innerHeight<=550&&Y>at?108:146:Math.min(266,at*.338),k=Math.max(0,Math.sin(J)-Math.sin(b.pitch)),nt=ja(u.id),ht=b.extent+(13.5*nt-b.extent)*k*1.25,Mt=b.width||(Q||P<1?13.4:15.45),bt=d?nt*Math.max(26.65/P,Math.max(12,5.25+21*Math.sin(J))*at/Math.max(130,at-ct)):Math.max(b.minHeight,Mt/P,ht*at/Math.max(145,at-ct)),mt=(d?46:29)*nt;l.position.set(mt*Math.sin(B)*Math.cos(J),X+mt*Math.sin(J),mt*Math.cos(B)*Math.cos(J)),l.lookAt(0,X,0),l.aspect=P,l.fov=360/Math.PI*Math.atan(bt/(2*lt*mt)),l.updateProjectionMatrix(),r.render(o,l)}function xt(){q||(q=requestAnimationFrame(Rt))}function Rt(B){const J=B-st;J>64&&J<1500&&O&&(w=Math.min(3,w+1));const lt=Math.min(.16,J/1e3);if(q=0,st=B,F&&(I.angle+=lt*.32),G&&(I.angle+=G*lt,G*=Math.pow(.014,lt),Math.abs(G)<.018&&(G=0)),et){const b=pt((B-et.t)/et.d,0,1);for(const X in et.to)I[X]=Za.lerp(et.from[X],et.to[X],1-(1-b)**3);b>=1&&(et=null)}const ft=!!(F||G||et||N.size),P=w>=2&&ft?Math.min(.85,510/Math.max(Y,at)):E;P!==r.getPixelRatio()&&r.setPixelRatio(P),gt(),O=ft,(F||G||et)&&xt()}function Dt(){et=null,G=0,F&&e(!1),F=!1,xt()}function vt(){!n.clientWidth||!n.clientHeight||(Y=n.clientWidth,at=n.clientHeight,E=Math.min(2,Math.max(1.35,window.devicePixelRatio),Math.sqrt(235e4/(Y*at))),r.setPixelRatio(E),r.setSize(Y,at),xt())}new ResizeObserver(vt).observe(n),vt();function V(){const B=!F;Dt(),F=B,e(B),xt()}function D(B,J=280){Dt(),et={to:B,from:{...I},d:J,t:performance.now()},xt()}function H(){I.angle=y.angle+Math.atan2(Math.sin(I.angle-y.angle),Math.cos(I.angle-y.angle)),D(y,480)}function rt(B,J=!1){const lt=pt((et?.to.zoom||I.zoom)*B,.68,2.52);J?(Dt(),I.zoom=lt,lt<=1&&(I.offset=0),xt()):D({zoom:lt,offset:lt<=1?0:I.offset})}const N=new Map;let W=0,C=0;const S=()=>{const[B,J]=N.values();return Math.hypot(B.x-J.x,B.y-J.y)};a.addEventListener("pointerdown",B=>{B.button!==0&&B.button!==2||(Dt(),N.set(B.pointerId,B),W=B.timeStamp,C=0,a.setPointerCapture(B.pointerId),a.classList.add("drag"))}),a.addEventListener("pointermove",B=>{const J=N.get(B.pointerId);if(!J)return;const lt=N.size===2?S():0;N.set(B.pointerId,B);const ft=B.y-J.y;if(lt>1)rt(S()/lt,!0),I.offset=pt(I.offset+ft*.004,-2.1,2.15);else if(B.buttons===2||B.shiftKey)I.offset=pt(I.offset+ft*.012,-2.12,2.18);else{const P=(J.x-B.x)*5.7/Y;I.angle+=P,I.pitch=pt(I.pitch+ft*2.35/at,-.079,1.26),C=pt(P*1e3/Math.max(12,B.timeStamp-W),-2.85,2.85)}W=B.timeStamp,xt()});function v(B){N.has(B.pointerId)&&(N.delete(B.pointerId),N.size===0&&(a.classList.remove("drag"),B.type==="pointerup"&&B.timeStamp-W<65&&(G=C*.67),xt()),C=0)}for(const B of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(B,v);a.addEventListener("contextmenu",B=>B.preventDefault()),a.addEventListener("wheel",B=>{B.preventDefault(),rt(Math.exp(-pt(B.deltaY,-160,160)*.00124),!0)},{passive:!1}),a.addEventListener("keydown",B=>{const J={ArrowLeft:()=>D({angle:I.angle+.42}),ArrowRight:()=>D({angle:I.angle-.42}),ArrowUp:()=>D({pitch:pt(I.pitch+.14,-.079,1.26)}),ArrowDown:()=>D({pitch:pt(I.pitch-.14,-.079,1.26)}),"+":()=>rt(1.2),"=":()=>rt(1.2),"-":()=>rt(.8333333333333334),Home:H};J[B.key]&&(B.preventDefault(),J[B.key]())});function U(B){h.update(B),r.shadowMap.needsUpdate=!0,xt()}function z(B){const J=new Set,lt=new Set,ft=new Set;B.model.traverse(P=>{P.isMesh&&(lt.add(P.geometry),J.add(P.material),P.material.map&&(P.geometry.type==="PlaneGeometry"||P.material.userData.snow)&&ft.add(P.material.map))});for(const P of[...J,...lt,...ft])P.dispose();c.delete(B.id)}function $(B){if(u!==B){if(Dt(),!c.has(B.id)){c.size>=2&&z(c.values().next().value);const J=(lv[B.id]||ev)(t,B);J.id=B.id,J.snow=gd(J),J.garden=pd(B.id,B.design),J.model.add(J.garden),c.set(B.id,J)}h&&o.remove(h.model),u=B,h=c.get(u.id),c.delete(u.id),c.set(u.id,h),o.add(h.model),_.clear();for(const J of h.lamps){const lt=new $u("#ffbb65",2.55,3.2,1.7);lt.position.set(...J),_.add(lt)}A(R),M(),a.setAttribute("aria-label","3D-модель дома «"+u.name+"». Стрелки вращают дом, плюс и минус меняют масштаб."),r.shadowMap.needsUpdate=!0}}function Z(B){const lt=(u.camera.entry||0)+{entry:0,rear:Math.PI,left:-Math.PI/2,right:Math.PI/2,above:0}[B],ft=I.angle,P=Math.atan2(Math.sin(lt-ft),Math.cos(lt-ft)),b=matchMedia("(prefers-reduced-motion: reduce)").matches?1:520;D({angle:ft+P,pitch:B==="above"?1.26:.085,offset:0,zoom:B==="above"?1.25:1},b)}function ot(){const B={w:Y,h:at,position:{...I},ratio:r.getPixelRatio()};Y=1600,at=1050,r.setPixelRatio(1),r.setSize(Y,at,!1);const J=x.marker.visible;x.marker.visible=!1,I.zoom=1.008,I.offset=0,gt();const lt=document.createElement("canvas");lt.width=Y,lt.height=at;const ft=lt.getContext("2d");Pc(lt,Y,R,f),ft.drawImage(a,0,0);const P=lt.toDataURL("image/jpeg",.94);return x.marker.visible=J,Y=B.w,at=B.h,Object.assign(I,B.position),r.setPixelRatio(B.ratio),r.setSize(Y,at,!1),gt(),P}return $(i),{choose:$,update:U,reset:H,zoom:rt,rotate:V,stop:Dt,capture:ot,fit:vt,angle:Z,light:A,landscape:T}}function hv(n,t,e,i,s){let r="facade",a="front",o={};const l=()=>e.uniform?e.uniform==="side"?"side":"front":a,c=(g,_)=>o[g+_]??h2[_]??0;function u(g,_=!1){return'<span class="texture" style="background-color:'+Yn(g)+";background-image:url("+t(g,_)+')"></span>'}function h(g,_){return'<button class="switch" data-toggle="'+g+'" role="switch" aria-checked="'+!!e[g]+'">'+_+"<span></span></button>"}function m(g){const _=g==="facade",f=_?l():g,{choices:d,color:x}=Kl[f]||Yl[g],[y,M]=e[f],T=[];return _&&!e.uniform&&(T.push('<div class="zones" role="group" aria-label="Зона фасада">'+Object.entries(Kl).map(([R,A])=>'<button data-zone="'+R+'" aria-pressed="'+(R===f)+'">'+(i.zones?.[R]||A.title)+"</button>").join("")+"</div>"),i.inserts&&a==="side"&&T.push('<p class="side-note">Вместе с боковыми стенами меняются вертикальные вставки на фронтонах.</p>')),d.length>1&&(_&&e.uniform&&T.push('<p class="label">Материал всего фасада</p>'),_||T.push('<p class="label">'+(g==="soffits"?"Тип подшивки":"Материал")+"</p>"),T.push('<div role="group" aria-label="Материал" class="materials" style="--count:'+d.length+'">'+d.map(R=>{const A=R===y,I=[R,A?M:c(f,R)];return'<button class="sample" data-material="'+R+'" aria-pressed="'+A+'"><span class="sample-pic">'+u(I,!0)+(A?'<span class="check">'+jt("Check",13)+"</span>":"")+'</span><span class="material-name">'+(R==="tile"?"Металло&shy;черепица":$s[R])+"</span></button>"}).join("")+"</div>")),T.push('<div class="label">'+(x||"Цвет")+'<span aria-live="polite">'+ss(e[f])+"</span></div>"),T.push('<div class="palette" role="group" aria-label="Цвет">'+oo[y].map(([R],A)=>'<button class="tone" data-color="'+A+'" aria-label="'+R+'" title="'+R+'" aria-pressed="'+(A===M)+'">'+u([y,A])+(A===M?jt("Check",19):"")+"</button>").join("")+"</div>"),_&&T.push(h("uniform","Один материал на весь фасад")),g==="roof"&&T.push(h("guard","Снегозадержатели")),g==="windows"&&T.push(h("trim","Наличники в цвет рам")),g==="porch"&&(T.push(h("rail",e.carport==null?"Ограждение крыльца":"Перила у ступеней")),e.carport!=null&&T.push(h("carport","Навес для автомобиля"))),'<div class="options">'+T.join("")+"</div>"}function p(g="",_=!1){const f=dr(e);if(n.innerHTML=Object.entries(Yl).map(([d,{title:x,icon:y}])=>{const M=d===r;d==="porch"&&e.carport!=null&&(x="Терраса и навес");const T=d==="facade"?f.front:f[d],R=d==="windows"?ss(T):$s[T[0]]+" · "+ss(T),A=["windows","porch"].includes(d)?ss(T):$s[T[0]];return'<section class="section '+(M?"open":"")+'"><button class="section-head" data-section="'+d+'" aria-expanded="'+M+'">'+jt(y,23)+"<span>"+x+"</span>"+(M?"":'<span class="choice" title="'+R+'"><span>'+A+"</span>"+u(T)+"</span>")+jt(M?"ChevronUp":"ChevronDown",19)+"</button>"+(M?m(d):"")+"</section>"}).join(""),g&&n.querySelector(g)?.focus({preventScroll:!0}),_){const d=n.querySelector(".open");if(d){const{top:x,bottom:y}=d.getBoundingClientRect(),M=n.getBoundingClientRect();(x<M.top||y>M.bottom)&&(n.scrollTop+=x-M.top)}}}return n.addEventListener("click",g=>{const _=g.target.closest("button");if(!_)return;const{section:f,material:d,color:x,zone:y,toggle:M}=_.dataset,T=r==="facade"?l():r;let R="";f?(r=r===f?"":f,R='[data-section="'+f+'"]'):y?(a=y,R='[data-zone="'+y+'"]'):d?(o[T+e[T][0]]=e[T][1],s(T,[d,c(T,d)]),R='[data-material="'+d+'"]'):x!=null?(s(T,[e[T][0],+x]),R='[data-color="'+x+'"]'):M&&(M==="uniform"&&(a=l()),s(M,M==="uniform"&&a==="side"&&!e.uniform?"side":!e[M]),R='[data-toggle="'+M+'"]'),p(R,!!f||!!y)}),p(),{reset(g=i){i=g,a="front",o={},r="facade",p(),n.scrollTop=0}}}const vu=-.91,_d={...Ni,roof:["seam",4],guard:!1},uv=(n=!1)=>({bg:0,winter:n,items:[[0,-7,-5,0],[0,-7.5,-2,0],[0,-5,-5.5,0],[0,6,5.5,0],[0,7.5,3,0],[0,6.5,-4,0],[0,6.5,-1.5,0],[4,-6,2.5,0],[3,3,6,4],[4,.5,6,0],[2,-3,6,0],[2,-7,1.5,0]].map(([t,e,i,s])=>({type:t,x:e,z:i,turn:s}))});function dv(n){const t=[],e=[],i=xi(983),s=["#1b4435","#286447","#487942","#385e33","#609050"].map(c=>new Qt(c)),r=new Qt("#edf6ff");function a(c,u,h,m,p,g,_,f,d){const x=Math.cos(m),y=Math.sin(m),M=[c,u,h],T=[c+x*p*.63-_*y,u-g*.65,h+y*p*.63+_*x],R=[c+x*p*.63+_*y,u-g*.65,h+y*p*.63-_*x],A=[c+x*p,u-g,h+y*p],I=[c+x*p*.54,u-g*.42+_*.75,h+y*p*.54];for(const[E,w]of[[M,.47],[T,.86],[I,1],[I,1],[T,.8],[A,1.25],[I,1],[A,1.3],[R,.77],[M,.47],[I,1],[R,.9]])t.push(...E),e.push(f.r*w*d,f.g*w*d,f.b*w*d)}for(const[c,u,h,m]of[[-6.53,-4.59,6.86,1.55],[-6.93,-2.61,4.52,1.09],[-4.82,-5.3,4.8,1.14],[5.82,-4.51,5.1,1.53],[6.62,-2.22,4.32,.99],[5.91,4.93,6.04,1.26],[6.89,3.54,4.03,1.14],[5,5.46,3.4,.91]]){const p=Math.floor(h*5.7);for(let g=0;g<p;g++){const _=g/p,f=h*(.135+_*.865),d=m*(1.015-_)**.81,x=6+Math.floor((1-_)*5);for(let y=0;y<x;y++){const M=g*2.39+y*6.28/x+i()*.23,T=d*(.54+i()*.5),R=T*(.15+i()*.25),A=s[Math.floor(i()*5)];a(c,f,u,M,T,R,.23*T,A,.85);for(let I=0;I<7;I++){const E=.25+I*.086,w=n&&i()>.14?r:A;a(c+Math.cos(M)*E*T,f+.038-E*R,u+Math.sin(M)*E*T,M+(I%2?1:-1)*(.46+i()*.79),T*(1-E)*.67,R*.5-.062,.113*T+.015,w,.82+i()*.33)}}}}const o=new nn;o.setAttribute("position",new Te(t,3)),o.setAttribute("color",new Te(e,3)),o.computeVertexNormals();const l=new Ee(o,new ju({vertexColors:!0,side:pn}));return l.castShadow=l.receiveShadow=!0,l}function fv(n,t){const e=new Ie;function i(u,h,m,p,g,_){const f=new Ee(new Di(u,m,h,4,g),new sr(_));return f.position.y=p,f.receiveShadow=!0,e.add(f),f}const s=to(n);s.repeat.set(3.2,2.8),i(15.85,13.45,.29,-.16,.145,{map:s}),i(15.78,13.38,.39,-.395,.16,{color:n?"#a2b3c1":"#93795c"}),i(15.67,13.27,.13,-.593,.062,{color:n?"#798e9e":"#715e48"});const r=$n(1024,940),a=r.getContext("2d");a.translate(512,470),a.scale(1024/23,940/21);function o(u,h,m,p,g){a.save(),a.translate(u,h),a.scale(m,p);const _=a.createRadialGradient(0,0,0,0,0,1);_.addColorStop(0,"rgba(22,39,26,"+g+")"),_.addColorStop(.63,"rgba(22,39,26,"+g*.48+")"),_.addColorStop(1,"rgba(22,39,26,0)"),a.fillStyle=_,a.fillRect(-1,-1,2,2),a.restore()}for(let u=0;u<5;u++){const h=i(.496,1.25,.079,.019,.027,{color:"#c6c3b4"});h.position.set(-4.78-.56*u,.019,3.77),o(h.position.x,3.77,.62,.9,.42)}e.add(dv(n));for(const[u,h]of[[-6.53,-4.59],[-6.93,-2.61],[-4.82,-5.3],[5.82,-4.51],[6.62,-2.22],[5.91,4.93],[6.89,3.54],[5,5.46]]){const m=new Ee(new vi(.065,.13,2,8),new sr({color:"#664331"}));m.position.set(u,1,h),e.add(m),o(u,h,1.93,1.86,.87)}const l=new Map;for(const[u,h,m,p,g]of[[3,2.52,5.63,Math.PI,1.25],[2,-2.48,5.68,0,1],[2,-6.73,.9,0,.98],[4,.54,5.75,0,.94],[4,-5.7,2.5,0,.82]]){l.has(u)||l.set(u,md(u,n,t));const _=l.get(u).clone();_.position.set(h,0,m),_.scale.setScalar(g),_.rotation.y=p,e.add(_),o(h,m,u===3?1.69:1,1,.65)}const c=new Ee(new Gi(23,21),new An({map:new hr(r),transparent:!0,depthWrite:!1}));return c.rotation.x=-Math.PI/2,e.add(c),e}function pv(n,t){const e=new Cc({canvas:n,alpha:!0,antialias:!0});e.shadowMap.enabled=!0,e.shadowMap.type=io,e.shadowMap.autoUpdate=!1;const i=new yc,s=new on(20,1.5,.1,120),r=fd(t),a=pd("barn");r.update(_d);const o=gd(r),l=new Tc("#f0f9ff","#ebd9c5",1.68),c=new $r("#fff0d6",2.92);c.position.set(-12,18,8),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-12,right:12,bottom:-12,top:12,near:.5,far:48}),c.shadow.mapSize.set(2048,2048),c.shadow.normalBias=.018,c.shadow.bias=-15e-5;const u=new $r("#ccedff",.7);u.position.set(6,5,-4);const h=new Ie;for(const f of r.lamps){const d=new $u("#ffbb60",3.3,3.4,1.7);d.position.set(...f),h.add(d)}i.add(l,c,u,r.model,a,h);let m,p;function g(f){const d=new Set;f.traverse(x=>{!x.isMesh&&!x.isSprite||(d.add(x.geometry),d.add(x.material),x.material.map&&d.add(x.material.map))});for(const x of d)x.dispose()}function _(f,d,x){if(d!==m){p&&(i.remove(p),g(p)),m=d;const A=m==="night",I=m==="winter";p=fv(I,A),i.add(p),o.visible=I,a.winter(I),c.color.set(A?"#ffcd96":"#fff0d6"),l.color.set(A?"#9ab5ef":"#f0f9ff"),l.groundColor.set(A?"#9998b8":"#ebd9c5"),c.intensity=A?.67:2.86,l.intensity=A?1.1:1.72,u.intensity=A?1.65:.8,r.glass.uniforms.dusk.value=A?1:0,h.visible=A,e.shadowMap.needsUpdate=!0}const y=Math.round(x*2/3);(n.width!==x||n.height!==y)&&e.setSize(x,y,!1);const M=.345,T=45,R=1.31;s.position.set(T*Math.cos(M)*Math.sin(f),R+T*Math.sin(M),T*Math.cos(M)*Math.cos(f)),s.lookAt(0,R,0),s.fov=360/Math.PI*Math.atan(7.42/T),s.updateProjectionMatrix(),e.render(i,s)}return{draw:_,dispose(){g(i),c.shadow.dispose(),e.dispose()}}}const Bc=n=>hd(en.barn,_d,n==="night",uv(n==="winter")),mv=[["day","Sun","День"],["night","Moon","Ночь"],["winter","Snowflake","Зима"]],xu=[["plan","Планировка","Перетащите перегородку, разделите комнату на две или объедините соседние. Площадь помещений пересчитается сразу.","workshop","barn~e1","Изменить планировку"],["facade","Отделка дома","Примерьте сайдинг, фасадную плитку или имитацию бруса. Подберите к ним цвет кровли, окон и подшивки свесов.","evening","barn~v","Подобрать отделку"],["Trees","Участок","Посадите ели и яблони, поставьте качели, зажгите фонари. Посмотрите, как сад будет выглядеть в снегу.","yard",Bc("day"),"Обустроить участок"],["PencilRuler","Дом с нуля","Задайте размеры и этажность, выберите форму крыши, окна и веранду. Затем спланируйте комнаты на каждом этаже.","creative","create","Создать дом"]],gv=[["С чего начать?","Откройте каталог и укажите площадь, этажность и число спален. Выберите дом и потяните за него мышью или пальцем, чтобы рассмотреть со всех сторон. Для своего проекта нажмите «Создать с нуля»."],["Можно ли менять стены в готовом доме?","В редакторе планировки можно перемещать внутренние перегородки, добавлять и объединять комнаты. Внешний контур дома остаётся прежним. Если нужны другие размеры, начните проект с нуля."],["Как сохранить дом и показать близким?","В редакторе нажмите «Поделиться» и скопируйте ссылку. Она сохранит отделку, участок и изменения планировки. Через «Сохранить» можно скачать изображение или распечатать проект в PDF."],["Можно ли строить дом по такой планировке?","Это эскиз для обсуждения с проектировщиком. Расположение проёмов, лестниц, несущих конструкций и инженерных сетей нужно проверить перед строительством."]],_v=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,il=()=>_v()?"instant":"smooth",Mu=`<a class="company-site" href="https://ddomst.ru/" target="_blank" rel="noopener">ddomst.ru ${jt("ArrowUpRight",16)}</a>`,vd="ddomst.recent.v1";function vv(n){try{localStorage.setItem(vd,n)}catch{}}function xv(n){return["barn","timbaxl","sapfir","svoi","forester","viking","barnfamily","cozy","grey","timba","sirius","elba"].map(e=>{const i=en[e];return`<a class="house-card" href="#${e}">
      <div class="house-cover"><img loading="lazy" decoding="async" src="${n(i.cover)}" alt="">
        <span>${jt("Box",16)} 3D</span></div>
      <h3>${i.name} <small>${i.dimensions} м</small>${jt("ArrowUpRight",21)}</h3>
      <div class="house-facts">${Nc(i).map((s,r)=>`<span>${jt(["area","Layers","BedDouble"][r],17)}${s}</span>`).join("")}</div>
    </a>`}).join("")}function Mv(n,t){const e=document.querySelector("header .brand").outerHTML,i=p=>n.querySelector(p),s=p=>n.querySelectorAll(p);n.innerHTML=`
    <div class="front-bar" role="banner">
      <div class="wrap">
        ${e}
        <div class="front-links" role="navigation" aria-label="На главной" id="front-links">
          <button data-jump="examples">Проекты домов</button>
          <button data-jump="tools">Возможности</button>
          <button data-jump="help">Как это работает</button>
          ${Mu}
        </div>
        <a class="front-start" href="#barn"><span>Открыть Студию</span>${jt("ArrowUpRight",19)}</a>
        <button class="front-menu" aria-label="Меню" aria-expanded="false" aria-controls="front-links">${jt("Menu",23)}</button>
      </div>
    </div>
    <div role="main">
      <section class="intro" data-theme="day">
        <canvas class="front-forest" width="1728" height="864" aria-hidden="true"></canvas>
        <div class="draft-grid"></div>
        <div class="wrap">
          <div class="front-copy">
            <div class="eyebrow">${jt("Box",19)}3D-конструктор домов</div>
            <h1>Создайте дом<br><span>своей мечты<svg viewBox="0 0 360 25" aria-hidden="true">
              <path d="M2 19Q90 -1 236 4Q305 6 346 16Q364 20 351 21Q239 4 136 12Q58 16 6 24Q1 25 2 19Z" fill="currentColor"/>
              <path d="M92 21Q195 5 331 19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg></span></h1>
            <p>Выберите готовый проект или начните с нуля. Меняйте планировку, подбирайте отделку и обустраивайте участок в 3D.</p>
            <div class="front-actions">
              <a class="solid-link" href="#catalog">${jt("LayoutGrid")}Выбрать дом</a>
              <a class="light-link" href="#create">${jt("Plus",22)}Создать с нуля</a>
            </div>
          </div>
          <div class="demo">
            <div class="model-base">
              <div class="model-turn" role="group" aria-label="Модель дома Барн 6 на 9. Потяните в сторону или нажмите стрелку для вращения." tabindex="0">
                <img class="model-poster" draggable="false" src="${t("home/day.webp")}" fetchpriority="high" alt="Двухэтажный Барн с деревянным фасадом, садом и дорожкой">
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
                ${mv.map(([p,g,_])=>`<button data-scene="${p}" aria-pressed="${p==="day"}">${jt(g,18)}${_}</button>`).join("")}
                <button class="demo-spin" aria-label="Автовращение дома" aria-pressed="false"></button>
              </div>
              <a class="model-link" href="#${Bc("day")}" aria-label="Открыть Барн 6 на 9 в редакторе">Барн 6×9 ${jt("ArrowUpRight",18)}</a>
            </div>
          </div>
        </div>
      </section>

      <section class="wrap examples" id="examples">
        <div class="front-row">
          <h2>Проекты домов</h2>
          <a class="more-houses" href="#catalog">Весь каталог <span>${Object.keys(en).length}</span>${jt("ArrowRight",20)}</a>
          <div class="slide-control">
            <button data-slide-home="-1" aria-label="Предыдущие дома">${jt("ChevronLeft")}</button>
            <button data-slide-home="1" aria-label="Следующие дома">${jt("ChevronRight")}</button>
          </div>
        </div>
        <div class="house-list">${xv(t)}</div>
      </section>

      <section id="tools">
        <div class="wrap">
          <div>
            <h2>Возможности Студии</h2>
            <div class="feature-list">${xu.map(([p,g,_,,f,d],x)=>`
              <div class="tool-item">
                <button aria-controls="feature-${x}" data-feature="${x}">${jt(p,23)}${g}${jt("ChevronDown",19)}</button>
                <div id="feature-${x}" hidden><p>${_}</p>
                  <a href="#${f}">${d}${jt("ArrowRight",19)}</a>
                </div>
              </div>`).join("")}
            </div>
          </div>
          <a class="feature-image"><img loading="lazy" alt=""></a>
        </div>
      </section>
      <section class="wrap" id="help">
        <h2>Как это работает</h2>
        <div>${gv.map(([p,g])=>`<details><summary>${p}${jt("Plus",23)}</summary><p>${g}</p></details>`).join("")}</div>
      </section>
    </div>
    <div class="front-footer" role="contentinfo">
      <div class="wrap">${e}${Mu}<button data-jump="top">Наверх ${jt("ArrowUp",18)}</button></div>
    </div>`;const r=i(".front-menu");function a(p){r.setAttribute("aria-expanded",p),i(".front-links").classList.toggle("open",p),r.innerHTML=jt(p?"X":"Menu",23)}const o=i(".house-list"),[l,c]=s("[data-slide-home]");function u(){l.disabled=o.scrollLeft<2,c.disabled=o.scrollWidth-o.clientWidth-o.scrollLeft<2}function h(p){const[,,,g,_,f]=xu[p];for(const x of s("[data-feature]")){const y=x.dataset.feature===p;x.setAttribute("aria-expanded",y),x.nextElementSibling.hidden=!y}const d=i(".feature-image");d.href="#"+_,d.setAttribute("aria-label",f),d.firstChild.src=t("home/"+g+".webp")}h("0"),o.addEventListener("scroll",u),new ResizeObserver(u).observe(o),n.addEventListener("keydown",p=>{p.key==="Escape"&&r.getAttribute("aria-expanded")==="true"&&(a(!1),r.focus())}),n.addEventListener("click",p=>{const g=p.target.closest("button,a");if(g===r)return a(r.getAttribute("aria-expanded")==="false");if(r.getAttribute("aria-expanded")==="true"&&a(!1),!g)return;const{jump:_,slideHome:f,feature:d}=g.dataset;_==="top"||g.classList.contains("brand")?(p.preventDefault(),n.scrollTo({top:0,behavior:il()})):_&&i("#"+_).scrollIntoView({behavior:il()}),f&&o.scrollBy({left:f*(o.children[1].offsetLeft-o.children[0].offsetLeft),behavior:il()}),d&&h(d)});const m=yv(n,t);return{show(){location.hash==="#home"&&(n.scrollTop=0),document.title="Доступный дом СТ Студия — 3D-конструктор домов";let p="";try{p=localStorage.getItem(vd)||""}catch{}const g=p&&hs(p);i(".front-start").href=g?"#"+p:"#barn",i(".front-start span").textContent=g?"Продолжить проект":"Открыть Студию",m.show()},hide(){a(!1),m.hide()}}}function yv(n,t){const e=n.querySelector(".model-turn"),i=e.querySelector("canvas"),s=e.querySelector("img"),r=n.querySelector(".turn-note"),a=n.querySelector(".front-forest"),o=n.querySelectorAll("[data-scene]");let l="day",c=vu,u,h,m,p,g,_=!1,f=!1;const d=n.querySelector(".demo-spin"),x=document.querySelector("#modal"),y=matchMedia("(prefers-reduced-motion: reduce)");let M=!1,T=!1,R=0;const A=()=>_&&T&&!document.hidden&&!x.open;function I(G=performance.now()){if(h=0,!p||!A()||!e.clientWidth)return;if(M){const at=G-R;if(R&&at<32)return E();R&&(c+=Math.min(at,250)*2*Math.PI/6e4),R=G}const Y=u?Math.min(e.clientWidth,850):Math.min(M?1100:1700,Math.ceil(e.clientWidth*Math.max(1.6,devicePixelRatio)));p.draw(c,l,Y),s.hidden||(i.hidden=!1,s.hidden=!0,e.removeAttribute("aria-busy")),M&&E()}function E(){!h&&A()&&(h=requestAnimationFrame(I))}function w(){R=0,A()?p?E():M&&st(0):(cancelAnimationFrame(h),h=0)}function O(G){M=G,d.setAttribute("aria-pressed",String(M)),d.title=M?"Остановить вращение":"Включить вращение",d.innerHTML=jt(M?"Pause":"Rotate3D",18),w()}new IntersectionObserver(([G])=>{T=G.isIntersecting,w()}).observe(e),document.addEventListener("visibilitychange",w),new MutationObserver(w).observe(x,{attributes:!0,attributeFilter:["open"]}),y.addEventListener("change",()=>O(!y.matches)),d.addEventListener("click",()=>O(!M));function F(){if(!a.clientWidth)return;const G=Math.min(2,1800/a.clientWidth,1024/a.clientHeight);a.width=Math.round(a.clientWidth*G),a.height=Math.round(a.clientHeight*G),Pc(a,a.width*(l==="night"?1.19:1.12),l==="night",{winter:l==="winter"})}new ResizeObserver(F).observe(a);function q(G){l=G,n.querySelector(".intro").dataset.theme=l,n.querySelector(".model-link").href="#"+Bc(l),o.forEach(Y=>Y.setAttribute("aria-pressed",Y.dataset.scene===l)),F(),R=0,p?E():s.src=t("home/"+l+".webp")}function st(G){if(!f){if(c+=G,p)return E();g||(e.setAttribute("aria-busy","true"),g=id().then(Y=>{if(!A()){e.removeAttribute("aria-busy");return}p=pv(i,Y),I()}).catch(()=>{f=!0,M=!1,d.hidden=!0,e.removeAttribute("aria-busy"),r.hidden=!0,e.removeAttribute("tabindex"),e.setAttribute("aria-label","Предпросмотр дома Барн"),e.style.cursor="default"}).finally(()=>{g=null}))}}for(const G of o)G.addEventListener("click",()=>q(G.dataset.scene));return r.addEventListener("click",()=>{O(!1),st(Math.PI/4)}),e.addEventListener("pointerdown",G=>{!G.isPrimary||G.button!==0||f||(M&&O(!1),e.setPointerCapture(G.pointerId),u={id:G.pointerId,x:G.clientX})}),e.addEventListener("pointermove",G=>{if(u?.id!==G.pointerId)return;const Y=G.clientX-u.x;Y&&(u.x=G.clientX,st(-Y*5/e.clientWidth))}),e.addEventListener("lostpointercapture",()=>{u=null,E()}),e.addEventListener("keydown",G=>{["ArrowLeft","ArrowRight"].includes(G.key)&&(G.preventDefault(),M&&O(!1),st(G.key==="ArrowRight"?.24:-.24))}),new ResizeObserver(()=>{clearTimeout(m),_&&p&&(m=setTimeout(E,160))}).observe(e),{show(){_||(_=!0,O(!y.matches))},hide(){_=!1,u=null,w(),p&&(p.dispose(),p=null,c=vu,s.src=t("home/"+l+".webp"),s.hidden=!1,i.hidden=!0),e.removeAttribute("aria-busy")}}}const xd=()=>!location.hash||location.hash==="#home",fr=()=>document.body.classList.contains("landing"),kt=n=>document.querySelector(n),tn=n=>kt('[data-action="'+n+'"]'),Tn=(n,t)=>tn(n).setAttribute("aria-pressed",String(t)),we=kt("#modal"),zi=hs(location.hash.slice(1));let Nt=zi?.project||Jr;const Xe=zi?.settings||{...Nt.start},yu=new Map;let Se=zi?.plot||kr(),us=!1,De=-1,Kn=!!zi?.evening;const bv=m2(kt("#scenery"),kt(".stage"));let Re,Hi="";const or=()=>hd(Nt,Xe,Kn,Se,Re?.edits,Re?.page),Md="ddomst.custom.v1";try{Hi=localStorage.getItem(Md)||""}catch{}function yd(){if(Nt.custom){Hi=or();try{localStorage.setItem(Md,Hi)}catch{}}}let ta,Me,bu,li;const Sv=location.protocol==="file:",Vi=n=>window.BARN_ASSETS?.[n]||"./"+n;document.querySelectorAll("[data-icon]").forEach(n=>n.replaceWith(document.createRange().createContextualFragment(jt(n.dataset.icon))));const Ev=Bf(kt("#yard-panel"),Vi,Sd);let ui=[],wv=0;function ds(){bv(Kn,Se),Me?.landscape(Se,us,De),us&&Ev.render(Se,Kn,De,ui.length>0)}function ho(n=!0){Re?.page&&(Re.show(""),kt("#panel").hidden=!1,Me?.fit(),n&&Mi())}function Zs(n){ho(),bd(n)}function bd(n){n&&!kt("#floor").hidden&&On(!1),us=n,n||(De=-1),Tn("house",!n),Tn("yard",n),kt("#panel").hidden=n,kt("#yard-panel").hidden=!n,kt("#toast").hidden=!0,ds()}function Sd(n,t){if(!us)return;if(kt("#floor").hidden||On(!1),n==="day"||n==="night")return hi(n==="night");const e=Se.items.length;if(["select","next","previous"].includes(n)){De=n==="select"?t:(De+(n==="next"?1:-1)+e)%e,ds();return}const i={plot:Se,selected:De},s={...Se,items:Se.items.slice()},r=Se.items[De];if(n==="back"){if(!ui.length)return;const a=ui.pop();Se=a.plot,De=a.selected}else{if((n==="summer"||n==="winter")&&(s.winter=n==="winter"),n==="place"&&(s.bg=t),n==="clear"&&(s.items=[],De=-1),n==="arrange"&&(s.items=Ud(Nt.id,wv++),De=-1),n==="item"||n==="copy"){const a=ac(Nt.id,s.items,n==="copy"?r.type:t,n==="copy"?[r.x,r.z]:void 0);if(!a)return zc("Нет свободного места для предмета");n==="copy"&&(a.turn=r.turn),De=s.items.push(a)-1}n==="rotate"&&(s.items[De]={...r,turn:(r.turn+1)%8}),n==="remove"&&(s.items.splice(De,1),De=-1),n==="move"&&(s.items[De]=t),sl(s)!==sl(Se)&&(ui.push(i),ui.length>60&&ui.shift()),Se=s}kt("#toast").hidden=!0,ds(),Mi()}function zc(n,t=!1){clearTimeout(bu),kt("#toast").innerHTML=n+(t?'<button data-action="undo">Отменить</button>':""),kt("#toast").hidden=!1,bu=setTimeout(()=>kt("#toast").hidden=!0,4200)}function Mi(n=!1){Me?.update(Xe);try{yd();const t=n&&!Re.page&&!Re.edits&&rc(Se)&&cs(Xe)===cs(Nt.start)?Nt.id+(Kn?"~v":""):or();history[n?"pushState":"replaceState"](null,"","#"+t),vv(t)}catch{}}function Hc(){const n=Nc(Nt);if(Re?.edits||Nt.custom){const t=Re.plans.reduce((i,s)=>i+Object.keys(s.labels).length,0),e=t%100>=11&&t%100<=14?"помещений":t%10===1?"помещение":[2,3,4].includes(t%10)?"помещения":"помещений";n[2]=t+" "+e}return n}function Ed(n,t=!1){const e=["area","Layers",t&&(n.custom||Re.edits)?"plan":"BedDouble"];return(t?Hc():Nc(n)).map((i,s)=>"<span>"+jt(e[s],18)+i+"</span>").join("")}function kc(){kt(".details .stats").innerHTML=Ed(Nt,!0)}function Gc(){document.title=ar(Nt)+" — Доступный дом СТ Студия",kt(".details h1").innerHTML=Nt.name+' <span class="dimensions">'+Nt.dimensions+'<span class="unit"> м</span></span>',document.body.classList.toggle("long-title",ar(Nt).length>=19),document.body.classList.toggle("long-name",Nt.name.length>=13);for(const[n,t]of["first","second","third"].entries())tn(t).hidden=n>=Nt.plans.length,tn(t).textContent=Nt.planNames[n]||"";tn("sources").lastChild.textContent=Nt.views.length?"Фасады":"Обложка",kt("#floor .modes").hidden=Nt.plans.length===1,kt("#floor").classList.toggle("single",Nt.plans.length===1),document.body.dataset.project=Nt.id}function eo(){Z2(we,fr()?null:Nt,ki,Vi,Ed)}function lr(n,t,e=!1,i,s,r){const a=Re?.edits;ho(!1),(n.custom||r)&&On(!1),we.open&&we.close(),n!==Nt&&!Nt.custom&&yu.set(Nt.id,{settings:{...Xe},plot:Se,edits:a}),Nt=n;const l=yu.get(Nt.id);delete Xe.carport,Object.assign(Xe,t||l?.settings||Nt.start),Se=i||(t?kr():l?.plot||{...Se,items:[]}),De=-1,ui=[],li=null,kt("#toast").hidden=!0,Gc(),kt("#plan").removeAttribute("src"),kt("#floor").hidden||Hr(1),Me?.choose(Nt),ds(),ta?.reset(Nt),Re.load(Nt,t?s:l?.edits,r),kc(),us&&!r&&(Tn("house",!1),Tn("yard",!0)),e?Mi(!0):Me?.update(Xe)}function Tv(n){const t=en[n.dataset.project];if(fr())return location.replace("#"+t.id);if(t===Nt)return we.close();lr(t,null,!0)}function Av(){us&&bd(!1),kt("#floor").hidden||On(!1),Me?.stop(),kt("#toast").hidden=!0}function Rv(n){Nt=n;const t=[];for(const e of Se.items)if(no(n.id,t,e))t.push(e);else{const i=ac(n.id,t,e.type,[e.x,e.z]);i&&(i.turn=e.turn)}Se={...Se,items:t},De=-1,ui=[],li=null,Gc(),Me?.choose(n),ds(),ta?.reset(Nt)}function Cv(n){const t=Vi(Nt.plans[n]);ki(Nt.name+" · "+Nt.planNames[n],'<div class="plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб плана"><img src="'+t+'" alt="Исходный план"></button></div>',"enlarged")}function Ur(n){Re.show(n),Mi()}function nc(){we.open&&we.close();const n=Uc(Ic(cd));lr(n,{...n.start},!0,kr(),null,"b")}function wd(){if(fr())return location.replace("#create");if(!Hi||!hs(Hi)?.project.custom)return nc();we.open&&we.close(),ki("Свой дом",'<p>В этом браузере есть свой проект. Новый дом заменит его черновик. Для хранения нескольких вариантов сохраните ссылки на них.</p><div class="modal-actions"><button class="btn secondary" data-action="blank">С нуля</button><button class="btn primary" data-action="resume">Продолжить</button></div>')}Re=Y2({asset:Vi,change:()=>{kc(),Mi()},replace:Rv,prepare:Av,reference:Cv,toast:zc});Gc();Re.load(Nt,zi?.plans,zi?.view);kc();function hi(n,t=!0){Kn=n,document.body.classList.toggle("evening",n),Tn("day",!n),Tn("dusk",n),Me?.light(n),ds(),t&&Mi()}function ea(n){kt("#angles-menu").hidden=!n,tn("angles").setAttribute("aria-expanded",String(n))}hi(Kn,!1);zi?.plot&&!zi.view&&Zs(!0);function Pv(n){const t=tn("spin");t.firstChild.replaceWith(document.createRange().createContextualFragment(jt(n?"Pause":"Rotate3D"))),t.dataset.tip=n?"Остановить":"Автовращение",t.setAttribute("aria-label",t.dataset.tip),Tn("spin",n)}function On(n){n&&us&&Zs(!1),n&&(kt("#toast").hidden=!0),kt("#floor").hidden=!n,kt(".dock").hidden=n,document.body.classList.toggle("plan-mode",n),Tn("plans",n),Tn("three",!n),n?(Me?.stop(),kt("#plan").src||Hr(1)):Me?.fit()}function Hr(n){Nt.plans[n-1]&&(kt("#plan").src=Vi(Nt.plans[n-1]),kt("#plan").alt=Nt.planNames[n-1]+" · "+Nt.name,Tn("third",n===3),Tn("first",n===1),Tn("second",n===2))}function Vc(n){document.body.classList.toggle("expanded",n),tn("expand").innerHTML=jt(n?"Minimize":"Maximize"),tn("expand").dataset.tip=n?"Свернуть":"Развернуть",tn("expand").setAttribute("aria-label",tn("expand").dataset.tip),Me?.fit()}function ki(n,t,e=""){Me?.stop(),we.className=e,we.innerHTML='<div class="modal-head"><h2 id="modal-heading">'+n+'</h2><button class="close" data-action="close" aria-label="Закрыть">'+jt("X")+"</button></div>"+t,we.showModal(),we.scrollTop=0}function Lv(){if(Sv){ki("Поделиться проектом",'<p>Сохраните изображение с выбранными материалами или отправьте код проекта вместе с файлом конструктора.</p><label>Код проекта</label><input id="url" aria-label="Код проекта" value="'+or()+'"><div class="modal-actions"><button class="btn secondary" data-action="import">Применить код</button><button class="btn primary" data-action="copy">'+jt("Copy",18)+"Копировать</button></div>");return}ki("Поделиться проектом","<p>По ссылке откроется дом «"+Nt.name+'» с планировкой, отделкой, участком и освещением.</p><input id="url" readonly aria-label="Ссылка на проект"><button class="btn primary" data-action="copy">'+jt("Copy",18)+"Скопировать ссылку</button>"),kt("#url").value=location.href.split("#")[0]+"#"+or()}async function Dv(){const n=kt("#url");n.select();try{await navigator.clipboard.writeText(n.value)}catch{if(!document.execCommand("copy")){tn("copy").innerHTML="Скопируйте выделенный текст";return}}tn("copy").innerHTML=jt("Check")+"Скопировано"}function Iv(){const n=Re.edits||(Re.page||Nt.custom?Re.plans:null),t=Me?.capture();ki("Сохранить проект",'<div class="doc"><div class="doc-title"><div><strong>Доступный дом СТ Студия</strong><h3>'+ar(Nt)+"</h3><span>"+Hc().join(" · ")+'</span></div><img src="'+Vi("logo.svg")+'" width="95" alt="Доступный Дом СТ"></div>'+(t?'<img class="snapshot" src="'+t+'" alt="Выбранный вариант отделки дома">':"")+"<dl>"+nd(Xe,Nt).map(([e,i])=>"<div><dt>"+e+"</dt><dd>"+i+"</dd></div>").join("")+'</dl><p class="note">Форма дома, цвета и фактуры показаны ориентировочно. Сверяйте размеры с чертежами проекта. Уточните доступность отделки в «Доступный Дом СТ».</p>'+(Nt.custom?"":'<a href="'+Nt.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+jt("ArrowUpRight",16)+"</a>")+(n?j2(n):"")+'</div><div class="modal-actions"><button class="btn secondary" data-action="print">'+jt("Printer",18)+"Печать / PDF</button>"+(t?'<button class="btn primary" data-action="jpeg">'+jt("Download",18)+"Скачать JPG</button>":"")+"</div>","save")}async function Uv(){const n=kt(".snapshot"),t=kt(".doc-title img");await Promise.all([n.decode(),t.decode(),document.fonts.ready]);const e=document.createElement("canvas");e.width=1760,e.height=2210;const i=e.getContext("2d");i.fillStyle="white",i.fillRect(0,0,e.width,e.height);function s(l,c,u,h,m=600,p="#212922",g="left"){i.fillStyle=p,i.font=m+" "+h+'px "Onest Variable", sans-serif',i.textAlign=g,i.fillText(l,c,u)}s(ar(Nt),80,119,ar(Nt).length>27?56:68,800),s(Hc().join("   ·   "),80,180,35,500),i.drawImage(t,1434,60,246,123),i.drawImage(n,80,240,1600,1050);const r=nd(Xe,Nt);r.forEach(([l,c],u)=>{const h=1370+u*730/r.length;s(l,80,h,34,500,"#535857"),s(c,1680,h,34,700,"#202623","right"),i.fillStyle="#e5e9e6",i.fillRect(80,h+22,1600,2)}),s("Доступный дом СТ Студия",80,2141,32,735,"#076349"),s("Цвета и фактуры ориентировочные",860,2141,27,500,"#646767","center");const a=Re.edits||Nt.custom||Re.page?"Планировка в PDF":or();a.length>29?(i.fillStyle="#646767",i.font='500 23px "Onest Variable", sans-serif',i.textAlign="right",a.match(/.{1,34}/g).forEach((c,u)=>i.fillText(c,1680,2104+26*u))):s(a,1680,2141,27,500,"#646767","right");const o=document.createElement("a");o.download=Nt.file+"-"+cs(Xe)+(Kn?"-vecher":"")+".jpg",o.href=e.toDataURL("image/jpeg",.946),o.click()}function Nv(){const n=kt("#plan");ki(n.alt,'<div class="plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб плана"><img src="'+n.src+'" alt="'+n.alt+'"></button></div>',"enlarged")}function Ov(){const n=kt(".plan-scroll");n.classList.toggle("zoomed")&&(n.scrollLeft=(n.scrollWidth-n.clientWidth)/2,n.scrollTop=(n.scrollHeight-n.clientHeight)*(n.classList.contains("source-image")?.68:.5))}const Fv={create:wd,blank:nc,resume:()=>{const n=hs(Hi);if(!n?.project.custom)return nc();hi(!!n.evening,!1),lr(n.project,n.settings,!0,n.plot||kr(),n.plans,n.view||"b")},outside:()=>{Nt.custom?Ur("b"):Zs(!1)},edit:()=>Ur("1"),construct:()=>Ur("b"),editplan:()=>Ur(Nt.floorCount===2&&tn("second").getAttribute("aria-pressed")==="true"?"2":"1"),house:()=>{Zs(!1),On(!1)},yard:()=>Zs(!0),day:()=>hi(!1),dusk:()=>hi(!0),angles:()=>ea(kt("#angles-menu").hidden),angle:n=>{Me?.angle(n.dataset.angle),ea(!1),tn("angles").focus({preventScroll:!0})},projects:eo,choose:Tv,bigplan:Nv,sizeplan:Ov,third:()=>Hr(3),sources:()=>J2(we,Nt,ki,Vi),three:()=>On(!1),plans:()=>{if(Nt.custom)return Ur("1");ho(),On(!0)},first:()=>Hr(1),second:()=>Hr(2),spin:()=>Me?.rotate(),more:()=>Me?.zoom(1.2),less:()=>Me?.zoom(1/1.2),home:()=>Me?.reset(),expand:()=>Vc(!document.body.classList.contains("expanded")),share:Lv,copy:Dv,save:Iv,jpeg:Uv,print:()=>window.print(),close:()=>we.close(),import:()=>{const n=hs(kt("#url").value.trim());if(!n){kt("#url").setCustomValidity("Проверьте код проекта"),kt("#url").reportValidity();return}hi(!!n.evening,!1),lr(n.project,n.settings,!0,n.plot,n.plans,n.view),On(!1)},reset:()=>{if(Re.page&&Re.page!=="b")return kt("#workshop [data-tool=reset]").click();li={settings:{...Xe},plot:Se,evening:Kn},Se=kr(),De=-1,ui=[],hi(!1,!1),Object.assign(Xe,Nt.start),kt("#toast").hidden=!0,ta?.reset(),Mi(),On(!1),Me?.reset(),zc("Исходные настройки восстановлены",cs(li.settings)!==cs(Nt.start)||!rc(li.plot)||li.evening)},undo:()=>{Object.assign(Xe,li.settings),Se=li.plot,De=-1,hi(li.evening,!1),ta?.reset(),Mi(),kt("#toast").hidden=!0}};document.addEventListener("click",n=>{n.target.closest(".angles")||ea(!1);const t=n.target.closest("[data-action]");t&&Fv[t.dataset.action]?.(t)});we.addEventListener("click",n=>{if(n.target!==we)return;const t=we.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&we.close()});document.addEventListener("keydown",n=>{n.key==="Escape"&&!kt("#angles-menu").hidden?(ea(!1),tn("angles").focus()):n.key==="Escape"&&!we.open&&Vc(!1)});we.addEventListener("close",()=>{location.hash==="#catalog"&&(fr()?history.back():history.replaceState(null,"","#"+or()))});let ic,qa=!1;function Td(){we.open&&we.close(),Me?.stop(),ho(!1),Vc(!1),ea(!1),document.body.classList.add("landing"),ic??=Mv(kt("#landing"),Vi),ic.show()}window.addEventListener("hashchange",()=>{if(xd())return Td();const n=fr();if(n&&location.hash==="#catalog")return eo();if(n&&(ic.hide(),document.body.classList.remove("landing"),On(!1)),location.hash==="#catalog")return sc(),eo();const t=hs(location.hash.slice(1));!!t?.evening!==Kn&&hi(!!t?.evening,!1),t?lr(t.project,t.settings,!1,t.plot,t.plans,t.view):lr(Jr,Jr.start),t?.view||Zs(!!t?.plot),n&&location.hash==="#create"&&hs(Hi)?.project.custom&&wd(),sc()});async function Bv(){const n=await id();if(fr()){qa=!1;return}ta=hv(kt("#panel"),n.swatch,Xe,Nt,(t,e)=>{kt("#toast").hidden=!0,Xe[t]=e,kt("#floor").hidden||On(!1),Mi()}),Me=cv(kt("#view"),n,Pv,Nt,Sd),Me.light(Kn),ds(),Me.update(Xe),kt("#loading").hidden=!0}function sc(){Nt.custom&&!Hi&&yd(),!qa&&(qa=!0,Bv().catch(n=>{qa=!1,console.error(n),kt("#loading").innerHTML="Не удалось открыть 3D-модель. Проверьте поддержку WebGL 2 и обновите страницу."}))}xd()?Td():(location.hash==="#catalog"&&eo(),sc());
