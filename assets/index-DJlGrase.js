(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();function ns(n,t,e,i,s,r,a=0,o=0,l={}){return{w:n,d:t,roof:e,h:i,rise:s,walls:r,x:a,z:o,...l}}function re(n,t,e,i,s="shed",r=0,a={}){return{face:n,x:t,w:e,d:i,roof:s,step:r,...a}}function qt(n,t,e=[],i={}){const s=[n,...i.wings||[]],{w:r,d:a}=n;for(const A of e){const I=A.face%2===0,E=A.face<2?1:-1,w=A.at??(I?a:r)/2;A.cx=I?A.x*E:(w+A.d/2)*E,A.cz=I?(w+A.d/2)*E:-A.x*E,A.width=I?A.w:A.d,A.depth=I?A.d:A.w,A.roof==="span"&&(n.extend??=[0,0,0,0],n.extend[A.face]=Math.max(n.extend[A.face],A.d))}const o=s.map(A=>[A.x,A.z,A.w,A.d,A.h]);for(const A of e)o.push([A.cx,A.cz,A.width,A.depth,A.balcony||A.enclosed?5.5:2.9]);const l=A=>[Math.min(...o.map(I=>I[A]-I[A+2]/2)),Math.max(...o.map(I=>I[A]+I[A+2]/2))],[c,u]=l(0),[h,p]=l(1),m=(c+u)/2,_=(h+p)/2;for(const A of o)A[0]-=m,A[1]-=_;const v=u-c,d=p-h,f=Math.max(...s.map(A=>A.h+A.rise)),x=Math.max(1,(v+6.6)/16,(d+6.6)/14),b=Math.hypot(v,d),M=n.walls.findIndex(A=>A.split("/")[0].includes("d")),P={entry:M<0?0:M*Math.PI/2,angle:i.angle??.49,pitch:.16,target:f*.445,minHeight:f*1.52,extent:f*1.085+b*.12,width:b*1.18+1.4};return{blocks:s,finish:t,decks:e,...i,footprints:o,cx:m,cz:_,width:v,depth:d,scale:x,camera:P}}const ne=(n,t,e,i,s,...r)=>ns(n,t,"gable",e,i,s,...r),In=(n,t,e,i,s,...r)=>ns(n,t,"cross",e,i,s,...r),An=(n,t,e,i,s,...r)=>ns(n,t,"hip",e,i,s,...r),Kt=(n,t,e,i,s,r)=>re(0,n,t,e,i,s,r),$n=(n,t,e,i,s,r)=>re(2,n,t,e,i,s,r),Jn=(n,t,e,i,s)=>ne(n,t,e,i,s,0,0,{tight:!0}),ur={bars:!0},fr={balcony:!0},Bc={screen:!0},dr={wide:!0};function ea(n,t,e,i,s){return qt(ne(n,t-2,3.04,n*.224,[i,t>6?"s46":"",n<6?"m26m74":"w24w76",""]),e,[Kt(0,n,2,"span",s,{bars:!0,truss:!0})],{angle:-.67})}function na(n,t,e,i,s,r,a,o={}){const l=t-i;return qt(In(n,l,3.38,1.88,["d"+Math.round(100*(e+.72)/n)+"w83",a,o.back||"s53","w23w72"]),s,[Kt(e/2,n-e,i,"shed",-(n-e)/2+.78),...o.decks||[]],{angle:.41,wings:[ne(e,i+.22,3.43,1.69,[r,"","",""],(e-n)/2,l/2+i/2-.11,{tail:l*.44,vent:r!=="y50"})]})}function ao(n,t,e,i,s=!1){const r=s?.73:-.65,a=n/2+r-2,o=n/2-r-2;return qt(In(n,t,5.15,2.38,[s?"w14d86w96":"r09d19r86","q59/t34t65","s33j56s75","w53/t52"]),i,[Kt(-n/2+a/2,a,1.85,"shed",s?!1:0),Kt(n/2-o/2,o,1.85,"shed",s?0:!1),re(s?3:1,-.38,t+.94,e,"hip",!1)],{wings:[ne(4,1.92,5.36,1.91,["w28w72/t28t72","","",""],r,t/2+.92,{tail:t*.44})],angle:s?.31:-.29})}function ia(n,t,e,i,s,r,a="gable"){const o=n-3;return qt(ns(t,o,a,3.49,a==="hip"?1.91:1.55,[s,r,"w24w73",i]),e,[Kt(0,t,3,a==="hip"?"hip":"span",0,{wide:!0,truss:a!=="hip"}),re(3,o*(Number(i.match(/d(\d+)/)[1])/100-.5),3,1.53,"gable",0)],{angle:-.93})}const ui={sapfir:qt(ne(8,6.65,5.1,2.71,["d23/w19","r80","w24j55r78/t24r78","r58"]),"slate",[Kt(-2.78,2.44,1.54,"shed",.51),re(1,0,6.5,3,"shed",-2.37)],{angle:.4,wings:[ne(4.35,1.48,5.37,1.94,["f27f73/t27t73","","",""],.615,4,{tail:3.26})]}),individual:qt(In(12,6,3.42,1.57,["q16d58q84","q29q71","p48","q29q71"]),"coffee",[Kt(0,4.5,2,"truss",1.14)],{angle:.48}),timba:qt(ne(9,7,5.42,2.23,["d12b81/b81","j48","w33r68/w33w68","r18r53/s51"]),"ash",[Kt(3.22,2.49,2,"span",.45,fr),Kt(-3.52,1.9,2,"span",0,{screen:!0}),re(1,-1.7,3.55,3,"shed",-1),re(3,0,6.9,2.5,"shed",!1)],{wings:[ne(4.51,2.07,6.05,1.45,["f27f73/t27t73","","",""],-.24,4.47,{tail:3.1})],angle:.42,storeys:!0}),dachnik64:ea(4,6,"red","m26d72",.9),family6:qt(In(15.2,9.5,3.53,2.2,["w14w32w49b70q88","w18w37","w15d34w50r66w85",""]),"coffee",[Kt(4.4,6.2,3,"gable",-.32),$n(-2.7,4.3,1.5,"gable",.18)],{angle:.68}),bordomini:qt(An(7.5,7.5,6.25,2.05,["w24d45w78/s24w78","w77/w77","j64","q25/q25"]),"red",[Kt(-1.48,4.55,1.7,"shed",1.04)],{angle:.55}),barn798:qt(Jn(7,9.8,5.03,2.61,["f27f73/t27t73","s22s40d66","f27f73/t27t73","j51"]),"barn",[re(1,1.57,2.65,1.48,"shed",-.53)],{stripe:1.21,angle:.6}),bordo:qt(An(8.5,8,6.25,2,["w18d53w69/w18w68","s12s25s80/v12v25s80","w24d68/w24j54","w68/w26w68"]),"azure",[Kt(1.19,4.52,1.61,"shed",-.94),$n(1.88,4.54,1.7,"shed",-.38)],{angle:.68}),barn68:qt(Jn(6,8,4.23,2.98,["f28v71/t28a71","s21d48s80","f72/a30t72","s50"]),"whitebarn",[re(1,-.17,2.4,1.53,"shed",0)],{stripe:.84,angle:.76}),forester:qt(In(9.5,5.5,3.47,1.81,["d73w89","r41","f22r52f80","w66"]),"blue",[Kt(-3.75,2,3,"shed",0),Kt(3.25,3,3,"shed",-.81)],{angle:.45,wings:[ne(4.5,3.1,3.49,1.44,["r18q50r82","","",""],-.5,4.2,{tail:2.25,vent:!0})]}),barn611:qt(Jn(6,9,3.46,1.18,["v28b50v72","s51","w23w77","r20d41r80"]),"barn",[Kt(0,6,2,"span",0,Bc),re(3,-.81,2.28,1.5,"shed",0)],{angle:-.82}),lubimy4:qt(An(9.5,6.53,6.23,2.16,["r08q24r40d55w81/r08q24r40b55w81","w69/w69","j41w76","w22r76/w22r76"]),"sand",[Kt(2.26,4.97,1.47,"balcony",-1.6,fr)],{angle:.53}),cozymini:qt(ne(7,8,4.98,2.64,["w26w74/w32w68","","j17s43/w69","r14d36"]),"blue",[re(3,-1.1,2.4,1.6,"shed",.44)],{angle:-.61,vent:!0}),stupino:qt(ne(9,7,5.42,2.45,["r09r22r78r91/r09r22r78r91","s58","r29d50r71/m24m77","w23b58w81"]),"granite",[re(3,.05,6.75,3.5,"hip",1.99),$n(0,3.7,1.25,"gable",0)],{angle:.41,wings:[ne(3.45,1.26,6.14,1.46,["w27w73/w27w73","","",""],0,4.11,{tail:3.4,vent:!0})]}),forester2:qt(In(11,7.9,3.52,1.85,["w19w83","w23s55w81","r23d43r77","w24w54r82"]),"latte",[Kt(-3.77,3.41,3.1,"shed",!1),Kt(3.77,3.41,3.1,"shed",!1),Kt(0,4,1.09,"open",0,{at:5.96,wide:!0}),$n(-.7,2.3,1.02,"gable",0)],{wings:[ne(4.09,2.12,3.61,1.48,["a15a38a62a85","","",""],0,4.93,{tail:3.5})],angle:.39}),elba:qt(ne(8,9,4.48,3.26,["f29f71/t29t71","w28","q27r63r80/t30t70","w17d51w81"]),"cream",[re(3,1.5,5.9,1.63,"shed",.2)],{angle:-.61}),garage:qt(An(12.55,8,6.34,2.11,["r14d83/r14w74","w25w77/w25w77","w22r42j65","w31w68/r62"]),"latte",[re(3,0,8,3.92,"hip",!1,ur),Kt(4.22,4.06,2,"hip",0)],{angle:.4,wings:[An(4.21,2.09,6.47,1.56,["w27w73/w27w73","","",""],.07,5),An(4.5,8,3.48,1.13,["g50","s23s56s82","",""],8.52,0)]}),barnfamily:qt(Jn(8,12,3.72,1.6,["a17a39a61a83","r50","r43r58","w12d39r53v76v88"]),"blackbarn",[Kt(0,8,3,"span",.22,{screen:!0,wide:!0}),re(3,-1.38,2.78,1.51,"shed",0,Bc)],{angle:-.83}),comfort:na(8,7.5,4,1.56,"sage","r16q50r84","s24w76"),family5:qt(An(12,9,3.49,2.08,["w15w36f72","s62","w13r31r47d62w85","b50w77"]),"cream",[re(3,0,9,3,"hip",1.13,{screen:!0,wide:!0}),$n(1.5,2.41,1.3,"shed",0)],{angle:-.84}),comfort3:na(8.5,10,3.94,1.47,"tan","y50","s50",{decks:[re(3,.75,5.48,2.9,"truss",1.48)]}),cozy2:qt(ne(8,7.36,5.36,2.73,["d55w84/b56w82","s55","t26t73/t26t73","w20j56"]),"sand",[Kt(1.8,4.36,1.64,"span",-1.26,fr)],{wings:[ne(3.7,1.74,5.28,1.59,["w50/w50","","",""],-2.15,4.48,{tail:3.42})],angle:.45}),dachnik66:qt(ne(6,4.04,3.09,1.33,["d61m82","m25s72","","m57"]),"dust",[Kt(1.49,3,1.96,"span",-.68,ur)],{wings:[ne(3,2,3.11,1.16,["m50","","",""],-1.5,2.99,{tail:1.91})],angle:-.6}),ruza:ao(10.88,7.15,3.12,"orange",!0),family3:ia(15,8,"tan","w13d27w57v74v88","a19a41a59a81","w20s58s76"),lubimy:qt(In(8.4,4.55,4.86,2.58,["d55w83","w29m73/w34w67","j48","w19w72/w22"]),"yellow",[Kt(1.87,4.65,1.5,"shed",-1.54)],{angle:.52,wings:[ne(3.75,1.58,5.43,1.91,["w51/w51","","",""],-2.32,2.99,{tail:2.28,vent:!0})]}),comfort4:na(11,10,5.4,2.84,"sand","y50","w29w73",{back:"s46d57r67",decks:[$n(.78,1.62,.93,"open",0)]}),house68:qt(ne(6,6.5,4.83,2.79,["d58m82","j42","w30w70/w30w70","s65"]),"ice",[Kt(1.5,3,1.5,"span",-.91,{enclosed:"w50"})],{angle:.53,wings:[ne(3,1.6,4.8,1.38,["w50/w50","","",""],-1.5,3.96,{tail:2.92})]}),svetly:qt(ne(7.5,8.48,3.65,1.86,["w32d54w84","s55w82","p50","w77"]),"half",[Kt(-1.01,5.48,2.52,"truss",1.28)],{angle:.67,half:!0,vent:!0}),ruzamini:ao(10,6,2.9,"ivory"),lubimy3:qt(In(9.5,6,5.18,2.52,["d54w82/b55w82","w83/j51w82","w25w69/w25w69","w27w69/w24w69"]),"dust",[Kt(2.13,5.24,2,"balcony",-1.62,fr),re(1,-1,5.26,2.87,"truss",!1)],{angle:.43,wings:[ne(4.26,2.06,5.46,1.72,["r14q50r86/q50","","",""],-2.62,3.96,{tail:2.75,vent:!0})]}),familymini:ia(12.5,7.5,"orange","w19d44r59","f21b50f79","s58w82"),family7:qt(An(13.8,9.06,3.56,2.77,["g14f41d64v88","r57","w19w53d84","s17s33s65"]),"red",[Kt(2.01,4.11,1.94,"gable",0,ur),$n(4.8,3.86,2.1,"shed",0)],{angle:-.45}),dachnik68:ea(6,8,"yellow","m16d38m79",-.76),barn609:qt(Jn(6.09,8.13,3.4,.99,["b16a39a61a83","s51v78","","r22s52"]),"blackbarn",[Kt(0,6.09,1.9,"span",-1.91,{screen:!0})],{angle:.5}),favorit:qt(An(9,8.32,6.23,2.07,["d21w83/f22w83","w72/w72","w42","r21s57/w21s57"]),"ivory",[Kt(-2.98,3.12,1.38,"shed",0)],{angle:-.45,wings:[ne(3.32,1.51,6.35,1.44,["j49","","",""],.03,4.84,{tail:3.4,vent:!0,accent:!0})]}),comfort2:na(9,7.5,4.45,1.78,"coffee","y50","w29w73"),sirius:qt(ns(10,3,"flat",3.24,.16,["w14d38w58w85","","s43",""]),"modular",[Kt(1.54,6.9,1.66,"open",-2.46,dr)],{angle:-.24}),viking:qt(In(9.5,6.8,5.46,2.43,["w17d42/w17r43","r20s48","j58d72/w21w85","w24w69/w24w69"]),"ivory",[Kt(-2.2,5.09,1.35,"shed",1.36),$n(2,1.76,1.03,"shed",0)],{angle:.58,wings:[ne(4.4,1.32,5.58,1.87,["r15q50r85/q50","","",""],2.55,4,{tail:3.3})]}),barn795:qt(Jn(7,8,4.87,2.8,["d62/b68","r28s51m79","f28f72/t28t72","j49"]),"barn",[Kt(1.72,3.5,1.5,"span",-.74,{...fr,wide:!0})],{angle:.64,wings:[ne(3.5,1.52,4.96,1.49,["f50/t50","","",""],-1.75,4.73,{tight:!0})]}),ruza2:ao(11.25,7.3,3.35,"ash"),lubimy2:qt(In(9,4.94,4.83,2.73,["d53w82","r78/w24w74","j48","w21/w21"]),"orange",[Kt(2.04,4.91,1.56,"shed",-1.48)],{angle:.49,wings:[ne(4.09,1.61,5.19,1.94,["r14q50r86/q50","","",""],-2.45,3.21,{tail:2.4,vent:!0})]}),family4:qt(In(15,8.1,3.57,1.71,["w13d28w54w83","w19w50w81","s46s59s70","w23"]),"coffee",[Kt(-3.12,3.1,1.63,"shed",-.67)],{angle:.75}),greymini:qt(Jn(8.6,12,3.66,1.99,["p50","w25w63w88","","w13r33d60r83"]),"graphite",[Kt(0,8.6,3,"shed",0,dr),re(3,1.2,3,1.54,"shed",0)],{angle:-.92,vent:!0}),dachnik65:ea(5,6,"blue","m24d74",1.2),barn59:qt(Jn(5,9,3.48,1.23,["p27p73","d47s82","m73","r48"]),"barn",[re(1,-.29,1.59,.66,"open",0)],{angle:.73}),family1:ia(13.5,7.5,"red","w17d53w78","f21b50f79","s44r55"),grey:qt(An(14.5,9.4,3.61,2.15,["r14d34f61f83","r22r57r78","r15r35r49w69w84","r24r44r54"]),"contrast",[Kt(-2.33,3.43,1.78,"truss",0,dr)],{angle:-.54,stripe:2.81}),cozy:qt(ne(8,9.5,4.87,2.7,["w26w74/w26w74","r41p55r69","j21s48w71/w71","w35d59"]),"graphite",[re(3,.52,5.44,1.66,"shed",.39),re(1,.41,4.73,1.24,"shed",!1)],{angle:-.69,vent:!0}),dachnikm:qt(ne(6,6,3.63,3.94,["w31w69/t31t69","d61","s65/m51","s48"]),"cedar",[re(1,.66,1.94,1.33,"shed",-.28)],{angle:.64}),family2:ia(15,8,"graphite","w14d36r46w81","w32d61","w37s64","hip"),house66:qt(ne(6,4.5,4.7,2.58,["d58m81","m63","/w32w68","m23s68"]),"graphite",[Kt(1.5,3,1.5,"span",-.94,{bars:!0,enclosed:"w50"})],{angle:.54,wings:[ne(3,1.55,4.61,1.34,["m50/w50","","",""],-1.5,2.94,{tail:2.1})]}),sirius73:qt(ns(7.3,3.2,"flat",3.33,.17,["b13r36w67","","s48",""]),"modern",[Kt(0,7.3,2.6,"span",0,dr)],{angle:-.36}),barn69:qt(Jn(6,6,3.55,1.03,["b75","r51","r31r71","s52"]),"barn",[Kt(1.5,3,3,"span",0,dr)],{angle:.58,wings:[ne(3,3.05,3.5,1.07,["w50","","",""],-1.5,4.46,{tight:!0})]}),dachnik67:ea(6,7,"teal","m15d38m78",-.75),bordo2:qt(An(10,9.5,6.36,2.17,["w19d50w81/w26w72","w18w77/w18r48w77","w17j46w77","s54/s54"]),"brick",[Kt(.1,3.54,1.73,"hip",0,ur),$n(2.38,4.96,2.16,"hip",-.44,ur)],{angle:.45})},ff=["Лес","Горы","Озеро","Студия"],Wn=[{name:"Ель",r:.94,height:4.15,spot:[-7,-3.5]},{name:"Яблоня",r:1.26,height:3.72,spot:[6.5,4.5]},{name:"Клумба",r:.82,height:.77,spot:[-4.5,5.5]},{name:"Скамья",r:1.04,height:1.11,spot:[-2.5,6.5]},{name:"Фонарь",r:.34,height:2.55,spot:[-1,6]},{name:"Качели",r:1.42,height:2.36,spot:[-7,4.5]}],Ga=n=>n==="timbaxl"?1.4:ui[n]?.scale||1,lu=20,Fr=()=>({bg:0,winter:!1,items:[]}),$l=n=>!n||!n.winter&&!n.bg&&!n.items.length;function $a(n,t,e,i=-1){const{x:s,z:r,type:a}=e,o=Ga(n),l=Wn[a].r/o;if(Math.abs(s)>8||Math.abs(r)>7||Math.abs(s)+l>8.9||Math.abs(r)+l>7.9)return!1;if(ui[n]){const c=Wn[a].r+.84,u=s*o,h=r*o;if(ui[n].footprints.some(([p,m,_,v])=>Math.abs(u-p)<_/2+c&&Math.abs(h-m)<v/2+c))return!1;for(const p of ui[n].decks){if(p.step===!1)continue;const{cx:m,cz:_}=ui[n],v=p.face<2?1:-1,d=p.face%2===0,f=u+m-p.cx,x=h+_-p.cz,b=(d?f:-x)*v,M=(d?x:f)*v;if(Math.abs(b-p.step)<c+(p.wide?p.w*.36:.63)&&Math.abs(M-p.d/2-.8)<c+.62)return!1}}else if(n==="timbaxl"){const c=s*o,u=r*o,h=Wn[a].r;if(Math.abs(c)<5.25+h&&Math.abs(u)<5.85+h||c<0&&c>-8.72-h&&u>-5.77-h&&u<3.68+h||c>0&&c<8.72+h&&u>-.22-h&&u<5.92+h||u>5&&u<7.36+h&&(Math.abs(c+3.475)<1.02+h||Math.abs(c-3.2)<1.28+h))return!1}else if(Math.abs(s)<5.22+l&&Math.abs(r)<3.86+l||r>3&&r<5.24+l&&Math.abs(s)<1.55+l||n==="svoi"&&r>3&&Math.abs(s-.42)<.7+l)return!1;return!t.some((c,u)=>u!==i&&Math.hypot(s-c.x,r-c.z)<(Wn[c.type].r+.09)/o+l)}function Jl(n,t,e,i=Wn[e].spot){if(t.length>=lu)return null;let s=null,r=1/0;for(let a=7;a>=-7;a-=.5)for(let o=-8;o<=8;o+=.5){const l=(o-i[0])**2+(a-i[1])**2;if(l>=r)continue;const c={type:e,x:o,z:a,turn:0};$a(n,t,c)&&(s=c,r=l)}return s}function df(n,t){const e=[[[0,-7,-4],[0,-7,-1],[1,6,5],[3,-3,6.5,4],[4,-1.5,6],[2,-5.5,5.5],[4,2,6],[5,7,1.5,6]],[[0,7,-4],[1,-7,-3],[3,4,6,5],[2,6,6],[4,2.5,6],[4,-2,6],[0,-7,4],[2,-6,6],[5,-3.5,6,4]],[[1,-7,2],[0,6,4.5],[0,7,1],[2,3,6],[3,-6,6,3],[4,-4.5,6],[5,-7,-3,2],[4,1.8,5.5]]],i=[];for(const[s,r,a,o=0]of e[t%e.length]){const l=Jl(n,i,s,[r,a]);l&&i.push({...l,turn:o})}return i}function Zo(n){if($l(n))return"";const t=e=>e.toString(36);return"~p"+n.bg+Number(n.winter)+n.items.map(e=>""+e.type+t(2*e.x+16)+t(2*e.z+14)+e.turn).join("")}function pf(n,t){if(!/^[0-3][01]([0-5][0-9a-w][0-9a-s][0-7]){0,20}$/.test(t))return null;const e=[];for(let i=2;i<t.length;i+=4){const s={type:+t[i],x:(parseInt(t[i+1],36)-16)/2,z:(parseInt(t[i+2],36)-14)/2,turn:+t[i+3]};if(!$a(n,e,s))return null;e.push(s)}return{bg:+t[0],winter:t[1]==="1",items:e}}const mf=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];const gf=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];const _f=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const vf=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const xf=[["path",{d:"M20 6 9 17l-5-5"}]];const Mf=[["path",{d:"m6 9 6 6 6-6"}]];const yf=[["path",{d:"m15 18-6-6 6-6"}]];const Sf=[["path",{d:"m9 18 6-6-6-6"}]];const bf=[["path",{d:"m18 15-6-6-6 6"}]];const Ef=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const wf=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M12 3v18"}]];const Tf=[["path",{d:"M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1"}],["path",{d:"m7 15 3 3"}],["path",{d:"m7 21 3-3H5a2 2 0 0 1-2-2v-2"}],["rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"}],["rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}]];const Af=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];const Rf=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const Cf=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];const Pf=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 18v-6"}],["path",{d:"m9 15 3 3 3-3"}]];const Lf=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const Df=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"}],["path",{d:"m14 19 3 3v-5.5"}],["path",{d:"m17 22 3-3"}],["circle",{cx:"9",cy:"9",r:"2"}]];const If=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const Uf=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const Nf=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]];const Of=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];const Ff=[["path",{d:"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"}],["path",{d:"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"}]];const Bf=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];const zf=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const Hf=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const kf=[["path",{d:"M5 12h14"}]];const Gf=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Vf=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const Wf=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];const Xf=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const Yf=[["path",{d:"M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13"}],["path",{d:"m8 6 2-2"}],["path",{d:"m18 16 2-2"}],["path",{d:"m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const qf=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const jf=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]];const Kf=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];const Zf=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]];const $f=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Jf=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const Qf=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 12h18"}]];const td=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]];const ed=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const nd=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];const id=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];const sd=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const rd=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const ad=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];const od=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const ld=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];const cd=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];const hd=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const ud=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],fd={Combine:Tf,Columns2:wf,Rows2:Qf,Redo2:Kf,PencilRuler:Yf,Search:nd,Trees:cd,Leaf:Ff,Snowflake:rd,Sparkles:ad,ChevronLeft:yf,ChevronRight:Sf,RotateCw:Jf,Trash2:ld,LayoutGrid:Of,Moon:Gf,Camera:vf,RotateCcw:$f,Share2:id,Download:Rf,Box:_f,Scan:ed,Maximize:zf,Minimize:Hf,Focus:Lf,Plus:qf,Minus:kf,Check:xf,ChevronDown:Mf,ChevronUp:bf,BedDouble:gf,Layers:Uf,X:ud,Link2:Bf,Copy:Af,ExternalLink:Cf,Mouse:Vf,MoveHorizontal:Wf,Printer:jf,Ruler:td,Rotate3D:Zf,Pause:Xf,Sun:od,ArrowUpRight:mf,CircleHelp:Ef,LayoutDashboard:Nf,FileDown:Pf,Info:If,SlidersHorizontal:sd,ImageDown:Df,Undo2:hd},zc={facade:"M2 10.1 12 2l10 8.1 M4.3 8.5v12.7h15.4V8.5 M9.5 21.2v-8h5v8 M7.6 8.6h8.8",roof:"M1.8 13.4 8.3 4.7H16l6 8.7h-7.5L8.3 4.7 M4.2 12.2v7h15.6v-5.8 M12.8 11.6v7.6 M7.4 15h2.1 M12.5 4.8 18.5 13",windows:"M3.3 3.2h17.4v16.9H3.3z M12 3.2v16.6 M1.8 20.6h20.4 M9.2 10.5v2.6 M14.8 10.5v2.6",soffits:"M2 6.7h15.1l5 4.9H6.7L2 6.7Z M6.7 11.6V16H22v-4.4 M2 6.7V11l4.7 5 M6 6.7l4.8 4.9 M10.1 6.7l4.8 4.9 M14.2 6.7l4.7 4.9 M2 19.2h20",base:"M2 9h20v11H2z M2 14.5h20 M8.7 9v5.5 M15.3 9v5.5 M5 14.5V20 M12 14.5V20 M19 14.5V20 M5.3 9V4.2h13.4V9",porch:"M3 19.8H21V4.9h-5.8v4.9H9.4v5H3z M15.2 9.8H21 M9.4 14.8H21",plan:"M3 3h18v18H3z M3 12h6.5 M13 12h8 M13 12v4 M13 19v2 M9 3v5 M9 11v1",area:"M14 3h7v7 M21 3l-7.4 7.4 M3 14v7h7 M3 21l7.4-7.4 M3 8V3h5 M16 21h5v-5"};function de(n,t=20){const e=zc[n]?'<path d="'+zc[n]+'"/>':fd[n].map(([i,s])=>"<"+i+" "+Object.entries(s).map(([r,a])=>r+'="'+a+'"').join(" ")+"/>").join("");return'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+e+"</svg>"}function dd(n,t,e){const i=(a,o,l,c)=>'<button data-yard="'+a+'" data-value="'+o+'" aria-pressed="'+c+'"><img src="'+t("yard/"+a+"-"+o+".webp")+'" alt=""><span>'+l+"</span></button>",s=(a,o,l,c=!1)=>'<button data-yard="'+a+'" aria-label="'+l+'" title="'+l+'"'+(c?" disabled":"")+">"+de(o,18)+"</button>";function r(a,o,l,c){const u=a.items[l],h=a.items.length,p=(v,d,f,x)=>'<button data-yard="'+v+'" aria-pressed="'+x+'">'+de(d,17)+f+"</button>",m=n.querySelector(".yard-scroll")?.scrollTop||0,_=n.contains(document.activeElement)?document.activeElement.dataset:null;if(n.innerHTML='<div class="yard-scroll"><h2>Окружение</h2><div class="places">'+ff.map((v,d)=>i("place",d,v,a.bg===d)).join("")+'</div><div class="weather"><div class="zones">'+p("summer","Leaf","Лето",!a.winter)+p("winter","Snowflake","Зима",a.winter)+'</div><div class="zones">'+p("day","Sun","День",!o)+p("night","Moon","Ночь",o)+'</div></div><div class="yard-heading"><h2>На участке</h2><span>'+h+" / "+lu+'</span></div><div class="prop-list">'+Wn.map(({name:v},d)=>i("item",d,v,u?.type===d)).join("")+'</div><p class="yard-help">Нажмите на предмет, чтобы добавить. Перетащите его или нажмите на свободное место на участке.</p><div class="yard-bottom"><button class="shuffle" data-yard="arrange">'+de("Sparkles",18)+"Готовая расстановка</button>"+s("back","Undo2","Отменить действие",!c)+s("clear","Trash2","Убрать все предметы",!h)+"</div></div>"+(u?'<div class="item-tools"><div class="step-item">'+s("previous","ChevronLeft","Предыдущий предмет")+'<strong aria-live="polite">'+Wn[u.type].name+"</strong>"+s("next","ChevronRight","Следующий предмет")+"</div>"+s("rotate","RotateCw","Повернуть на 45°")+s("copy","Copy","Дублировать")+s("remove","Trash2","Удалить")+"</div>":""),n.querySelector(".yard-scroll").scrollTop=m<30?0:m,_?.yard){const v='[data-yard="'+_.yard+'"]'+(_.value?'[data-value="'+_.value+'"]':"");n.querySelector(v)?.focus({preventScroll:!0})}}return n.addEventListener("click",a=>{const o=a.target.closest("[data-yard]");o&&e(o.dataset.yard,Number(o.dataset.value))}),{render:r}}const Ql="180",Ys={ROTATE:0,DOLLY:1,PAN:2},Vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pd=0,Hc=1,md=2,cu=1,tc=2,ai=3,Ii=0,rn=1,Sn=2,Pi=0,qs=1,Va=2,kc=3,Gc=4,gd=5,Ki=100,_d=101,vd=102,xd=103,Md=104,yd=200,Sd=201,bd=202,Ed=203,$o=204,Jo=205,wd=206,Td=207,Ad=208,Rd=209,Cd=210,Pd=211,Ld=212,Dd=213,Id=214,Qo=0,tl=1,el=2,$s=3,nl=4,il=5,sl=6,rl=7,ec=0,Ud=1,Nd=2,Li=0,Od=1,Fd=2,Bd=3,zd=4,Hd=5,kd=6,Gd=7,hu=300,Js=301,Qs=302,al=303,ol=304,Ja=306,tr=1e3,$i=1001,ll=1002,On=1003,Vd=1004,sa=1005,Xn=1006,oo=1007,Ji=1008,qn=1009,uu=1010,fu=1011,Br=1012,nc=1013,is=1014,fi=1015,$r=1016,ic=1017,sc=1018,zr=1020,du=35902,pu=35899,mu=1021,gu=1022,Nn=1023,Hr=1026,kr=1027,_u=1028,rc=1029,vu=1030,ac=1031,oc=1033,Oa=33776,Fa=33777,Ba=33778,za=33779,cl=35840,hl=35841,ul=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37808,_l=37809,vl=37810,xl=37811,Ml=37812,yl=37813,Sl=37814,bl=37815,El=37816,wl=37817,Tl=37818,Al=37819,Rl=37820,Cl=37821,Pl=36492,Ll=36494,Dl=36495,Il=36283,Ul=36284,Nl=36285,Ol=36286,Wd=3200,Xd=3201,lc=0,Yd=1,Ri="",Qe="srgb",er="srgb-linear",Wa="linear",le="srgb",_s=7680,Vc=519,qd=512,jd=513,Kd=514,xu=515,Zd=516,$d=517,Jd=518,Qd=519,Fl=35044,Wc="300 es",Yn=2e3,Xa=2001;class hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xc=1234567;const Ir=Math.PI/180,Gr=180/Math.PI;function pi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function Jt(n,t,e){return Math.max(t,Math.min(e,n))}function cc(n,t){return(n%t+t)%t}function tp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function ep(n,t,e){return n!==t?(e-n)/(t-n):0}function Ur(n,t,e){return(1-e)*n+e*t}function np(n,t,e,i){return Ur(n,t,1-Math.exp(-e*i))}function ip(n,t=1){return t-Math.abs(cc(n,t*2)-t)}function sp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function rp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function ap(n,t){return n+Math.floor(Math.random()*(t-n+1))}function op(n,t){return n+Math.random()*(t-n)}function lp(n){return n*(.5-Math.random())}function cp(n){n!==void 0&&(Xc=n);let t=Xc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hp(n){return n*Ir}function up(n){return n*Gr}function fp(n){return(n&n-1)===0&&n!==0}function dp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function pp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mp(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),u=a((t+i)/2),h=r((t-i)/2),p=a((t-i)/2),m=r((i-t)/2),_=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*h,l*p,o*c);break;case"YZY":n.set(l*p,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*p,o*u,o*c);break;case"XZX":n.set(o*u,l*_,l*m,o*c);break;case"YXY":n.set(l*m,o*u,l*_,o*c);break;case"ZYZ":n.set(l*_,l*m,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Un(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ae(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ya={DEG2RAD:Ir,RAD2DEG:Gr,generateUUID:pi,clamp:Jt,euclideanModulo:cc,mapLinear:tp,inverseLerp:ep,lerp:Ur,damp:np,pingpong:ip,smoothstep:sp,smootherstep:rp,randInt:ap,randFloat:op,randFloatSpread:lp,seededRandom:cp,degToRad:hp,radToDeg:up,isPowerOfTwo:fp,ceilPowerOfTwo:dp,floorPowerOfTwo:pp,setQuaternionFromProperEuler:mp,normalize:ae,denormalize:Un};class zt{constructor(t=0,e=0){zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ss{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const p=r[a+0],m=r[a+1],_=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=_,t[e+3]=v;return}if(h!==v||l!==p||c!==m||u!==_){let d=1-o;const f=l*p+c*m+u*_+h*v,x=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const T=Math.sqrt(b),P=Math.atan2(T,f*x);d=Math.sin(d*P)/T,o=Math.sin(o*P)/T}const M=o*x;if(l=l*d+p*M,c=c*d+m*M,u=u*d+_*M,h=h*d+v*M,d===1-o){const T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],p=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+u*h+l*m-c*p,t[e+1]=l*_+u*p+c*h-o*m,t[e+2]=c*_+u*m+o*p-l*h,t[e+3]=u*_-o*h-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),p=l(i/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=p*u*h+c*m*_,this._y=c*m*h-p*u*_,this._z=c*u*_+p*m*h,this._w=c*u*h-p*m*_;break;case"YXZ":this._x=p*u*h+c*m*_,this._y=c*m*h-p*u*_,this._z=c*u*_-p*m*h,this._w=c*u*h+p*m*_;break;case"ZXY":this._x=p*u*h-c*m*_,this._y=c*m*h+p*u*_,this._z=c*u*_+p*m*h,this._w=c*u*h-p*m*_;break;case"ZYX":this._x=p*u*h-c*m*_,this._y=c*m*h+p*u*_,this._z=c*u*_-p*m*h,this._w=c*u*h+p*m*_;break;case"YZX":this._x=p*u*h+c*m*_,this._y=c*m*h+p*u*_,this._z=c*u*_-p*m*h,this._w=c*u*h-p*m*_;break;case"XZY":this._x=p*u*h-c*m*_,this._y=c*m*h-p*u*_,this._z=c*u*_+p*m*h,this._w=c*u*h+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],p=i+o+h;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=a*h+this._w*p,this._x=i*h+this._x*p,this._y=s*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,e=0,i=0){q.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return lo.copy(this).projectOnVector(t),this.sub(lo)}reflect(t){return this.sub(lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lo=new q,Yc=new ss;class Zt{constructor(t,e,i,s,r,a,o,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],p=i[2],m=i[5],_=i[8],v=s[0],d=s[3],f=s[6],x=s[1],b=s[4],M=s[7],T=s[2],P=s[5],A=s[8];return r[0]=a*v+o*x+l*T,r[3]=a*d+o*b+l*P,r[6]=a*f+o*M+l*A,r[1]=c*v+u*x+h*T,r[4]=c*d+u*b+h*P,r[7]=c*f+u*M+h*A,r[2]=p*v+m*x+_*T,r[5]=p*d+m*b+_*P,r[8]=p*f+m*M+_*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,p=o*l-u*r,m=c*r-a*l,_=e*h+i*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=h*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=p*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(co.makeScale(t,e)),this}rotate(t){return this.premultiply(co.makeRotation(-t)),this}translate(t,e){return this.premultiply(co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const co=new Zt;function Mu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gp(){const n=Vr("canvas");return n.style.display="block",n}const qc={};function Wr(n){n in qc||(qc[n]=!0,console.warn(n))}function _p(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const jc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vp(){const n={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[er]:{primaries:t,whitePoint:i,transfer:Wa,toXYZ:jc,fromXYZ:Kc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:i,transfer:le,toXYZ:jc,fromXYZ:Kc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),n}const ie=vp();function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let vs;class xp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vs===void 0&&(vs=Vr("canvas")),vs.width=t.width,vs.height=t.height;const s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=vs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mi(e[i]/255)*255):e[i]=mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Mp=0;class hc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ho(s[a].image)):r.push(ho(s[a]))}else r=ho(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function ho(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yp=0;const uo=new q;class Ye extends hs{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,i=$i,s=$i,r=Xn,a=Ji,o=Nn,l=qn,c=Ye.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=pi(),this.name="",this.source=new hc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uo).x}get height(){return this.source.getSize(uo).y}get depth(){return this.source.getSize(uo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=hu;Ye.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,i=0,s=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],p=l[1],m=l[5],_=l[9],v=l[2],d=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-v)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+v)<.1&&Math.abs(_+d)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,M=(m+1)/2,T=(f+1)/2,P=(u+p)/4,A=(h+v)/4,I=(_+d)/4;return b>M&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=P/i,r=A/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=P/s,r=I/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=A/r,s=I/r),this.set(i,s,r,e),this}let x=Math.sqrt((d-_)*(d-_)+(h-v)*(h-v)+(p-u)*(p-u));return Math.abs(x)<.001&&(x=1),this.x=(d-_)/x,this.y=(h-v)/x,this.z=(p-u)/x,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sp extends hs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Ye(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new hc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends Sp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class yu extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bp extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class or{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ra.copy(i.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),aa.subVectors(this.max,pr),xs.subVectors(t.a,pr),Ms.subVectors(t.b,pr),ys.subVectors(t.c,pr),xi.subVectors(Ms,xs),Mi.subVectors(ys,Ms),ki.subVectors(xs,ys);let e=[0,-xi.z,xi.y,0,-Mi.z,Mi.y,0,-ki.z,ki.y,xi.z,0,-xi.x,Mi.z,0,-Mi.x,ki.z,0,-ki.x,-xi.y,xi.x,0,-Mi.y,Mi.x,0,-ki.y,ki.x,0];return!fo(e,xs,Ms,ys,aa)||(e=[1,0,0,0,1,0,0,0,1],!fo(e,xs,Ms,ys,aa))?!1:(oa.crossVectors(xi,Mi),e=[oa.x,oa.y,oa.z],fo(e,xs,Ms,ys,aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Qn=[new q,new q,new q,new q,new q,new q,new q,new q],Rn=new q,ra=new or,xs=new q,Ms=new q,ys=new q,xi=new q,Mi=new q,ki=new q,pr=new q,aa=new q,oa=new q,Gi=new q;function fo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Gi.fromArray(n,r);const o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Ep=new or,mr=new q,po=new q;class uc{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ep.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);const e=mr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(po)),this.expandByPoint(mr.copy(t.center).sub(po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ti=new q,mo=new q,la=new q,yi=new q,go=new q,ca=new q,_o=new q;class fc{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){mo.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(mo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(la),o=yi.dot(this.direction),l=-yi.dot(la),c=yi.lengthSq(),u=Math.abs(1-a*a);let h,p,m,_;if(u>0)if(h=a*l-o,p=a*o-l,_=r*u,h>=0)if(p>=-_)if(p<=_){const v=1/u;h*=v,p*=v,m=h*(h+a*p+2*o)+p*(a*h+p+2*l)+c}else p=r,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*l)+c;else p<=-_?(h=Math.max(0,-(-a*r+o)),p=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+p*(p+2*l)+c):p<=_?(h=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(h=Math.max(0,-(a*r+o)),p=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+p*(p+2*l)+c);else p=a>0?-r:r,h=Math.max(0,-(a*p+o)),m=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(mo).addScaledVector(la,p),m}intersectSphere(t,e){ti.subVectors(t.center,this.origin);const i=ti.dot(this.direction),s=ti.dot(ti)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-p.z)*h,l=(t.max.z-p.z)*h):(o=(t.max.z-p.z)*h,l=(t.min.z-p.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,i,s,r){go.subVectors(e,t),ca.subVectors(i,t),_o.crossVectors(go,ca);let a=this.direction.dot(_o),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,t);const l=o*this.direction.dot(ca.crossVectors(yi,ca));if(l<0)return null;const c=o*this.direction.dot(go.cross(yi));if(c<0||l+c>a)return null;const u=-o*yi.dot(_o);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _e{constructor(t,e,i,s,r,a,o,l,c,u,h,p,m,_,v,d){_e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,p,m,_,v,d)}set(t,e,i,s,r,a,o,l,c,u,h,p,m,_,v,d){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=p,f[3]=m,f[7]=_,f[11]=v,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const p=a*u,m=a*h,_=o*u,v=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+_*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){const p=l*u,m=l*h,_=c*u,v=c*h;e[0]=p+v*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=m*o-_,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){const p=l*u,m=l*h,_=c*u,v=c*h;e[0]=p-v*o,e[4]=-a*h,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*u,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const p=a*u,m=a*h,_=o*u,v=o*h;e[0]=l*u,e[4]=_*c-m,e[8]=p*c+v,e[1]=l*h,e[5]=v*c+p,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const p=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*u,e[4]=v-p*h,e[8]=_*h+m,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*h+_,e[10]=p-v*h}else if(t.order==="XZY"){const p=a*l,m=a*c,_=o*l,v=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=p*h+v,e[5]=a*u,e[9]=m*h-_,e[2]=_*h-m,e[6]=o*u,e[10]=v*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wp,t,Tp)}lookAt(t,e,i){const s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Si.crossVectors(i,cn),Si.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Si.crossVectors(i,cn)),Si.normalize(),ha.crossVectors(cn,Si),s[0]=Si.x,s[4]=ha.x,s[8]=cn.x,s[1]=Si.y,s[5]=ha.y,s[9]=cn.y,s[2]=Si.z,s[6]=ha.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],p=i[9],m=i[13],_=i[2],v=i[6],d=i[10],f=i[14],x=i[3],b=i[7],M=i[11],T=i[15],P=s[0],A=s[4],I=s[8],E=s[12],w=s[1],F=s[5],B=s[9],Y=s[13],st=s[2],K=s[6],Z=s[10],ot=s[14],et=s[3],pt=s[7],gt=s[11],xt=s[15];return r[0]=a*P+o*w+l*st+c*et,r[4]=a*A+o*F+l*K+c*pt,r[8]=a*I+o*B+l*Z+c*gt,r[12]=a*E+o*Y+l*ot+c*xt,r[1]=u*P+h*w+p*st+m*et,r[5]=u*A+h*F+p*K+m*pt,r[9]=u*I+h*B+p*Z+m*gt,r[13]=u*E+h*Y+p*ot+m*xt,r[2]=_*P+v*w+d*st+f*et,r[6]=_*A+v*F+d*K+f*pt,r[10]=_*I+v*B+d*Z+f*gt,r[14]=_*E+v*Y+d*ot+f*xt,r[3]=x*P+b*w+M*st+T*et,r[7]=x*A+b*F+M*K+T*pt,r[11]=x*I+b*B+M*Z+T*gt,r[15]=x*E+b*Y+M*ot+T*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],p=t[10],m=t[14],_=t[3],v=t[7],d=t[11],f=t[15];return _*(+r*l*h-s*c*h-r*o*p+i*c*p+s*o*m-i*l*m)+v*(+e*l*m-e*c*p+r*a*p-s*a*m+s*c*u-r*l*u)+d*(+e*c*h-e*o*m-r*a*h+i*a*m+r*o*u-i*c*u)+f*(-s*o*u-e*l*h+e*o*p+s*a*h-i*a*p+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],p=t[10],m=t[11],_=t[12],v=t[13],d=t[14],f=t[15],x=h*d*c-v*p*c+v*l*m-o*d*m-h*l*f+o*p*f,b=_*p*c-u*d*c-_*l*m+a*d*m+u*l*f-a*p*f,M=u*v*c-_*h*c+_*o*m-a*v*m-u*o*f+a*h*f,T=_*h*l-u*v*l-_*o*p+a*v*p+u*o*d-a*h*d,P=e*x+i*b+s*M+r*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/P;return t[0]=x*A,t[1]=(v*p*r-h*d*r-v*s*m+i*d*m+h*s*f-i*p*f)*A,t[2]=(o*d*r-v*l*r+v*s*c-i*d*c-o*s*f+i*l*f)*A,t[3]=(h*l*r-o*p*r-h*s*c+i*p*c+o*s*m-i*l*m)*A,t[4]=b*A,t[5]=(u*d*r-_*p*r+_*s*m-e*d*m-u*s*f+e*p*f)*A,t[6]=(_*l*r-a*d*r-_*s*c+e*d*c+a*s*f-e*l*f)*A,t[7]=(a*p*r-u*l*r+u*s*c-e*p*c-a*s*m+e*l*m)*A,t[8]=M*A,t[9]=(_*h*r-u*v*r-_*i*m+e*v*m+u*i*f-e*h*f)*A,t[10]=(a*v*r-_*o*r+_*i*c-e*v*c-a*i*f+e*o*f)*A,t[11]=(u*o*r-a*h*r-u*i*c+e*h*c+a*i*m-e*o*m)*A,t[12]=T*A,t[13]=(u*v*s-_*h*s+_*i*p-e*v*p-u*i*d+e*h*d)*A,t[14]=(_*o*s-a*v*s-_*i*l+e*v*l+a*i*d-e*o*d)*A,t[15]=(a*h*s-u*o*s+u*i*l-e*h*l-a*i*p+e*o*p)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,p=r*c,m=r*u,_=r*h,v=a*u,d=a*h,f=o*h,x=l*c,b=l*u,M=l*h,T=i.x,P=i.y,A=i.z;return s[0]=(1-(v+f))*T,s[1]=(m+M)*T,s[2]=(_-b)*T,s[3]=0,s[4]=(m-M)*P,s[5]=(1-(p+f))*P,s[6]=(d+x)*P,s[7]=0,s[8]=(_+b)*A,s[9]=(d-x)*A,s[10]=(1-(p+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ss.set(s[0],s[1],s[2]).length();const a=Ss.set(s[4],s[5],s[6]).length(),o=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);const c=1/r,u=1/a,h=1/o;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=h,Cn.elements[9]*=h,Cn.elements[10]*=h,e.setFromRotationMatrix(Cn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Yn,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(i-s),p=(e+t)/(e-t),m=(i+s)/(i-s);let _,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===Yn)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Xa)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Yn,l=!1){const c=this.elements,u=2/(e-t),h=2/(i-s),p=-(e+t)/(e-t),m=-(i+s)/(i-s);let _,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===Yn)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===Xa)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ss=new q,Cn=new _e,wp=new q(0,0,0),Tp=new q(1,1,1),Si=new q,ha=new q,cn=new q,Zc=new _e,$c=new ss;class Fn{constructor(t=0,e=0,i=0,s=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $c.setFromEuler(this),this.setFromQuaternion($c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class dc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ap=0;const Jc=new q,bs=new ss,ei=new _e,ua=new q,gr=new q,Rp=new q,Cp=new ss,Qc=new q(1,0,0),th=new q(0,1,0),eh=new q(0,0,1),nh={type:"added"},Pp={type:"removed"},Es={type:"childadded",child:null},vo={type:"childremoved",child:null};class Be extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Be.DEFAULT_UP.clone();const t=new q,e=new Fn,i=new ss,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Zt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Qc,t)}rotateY(t){return this.rotateOnAxis(th,t)}rotateZ(t){return this.rotateOnAxis(eh,t)}translateOnAxis(t,e){return Jc.copy(t).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qc,t)}translateY(t){return this.translateOnAxis(th,t)}translateZ(t){return this.translateOnAxis(eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ua.copy(t):ua.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(gr,ua,this.up):ei.lookAt(ua,gr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ei),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nh),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pp),vo.child=t,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nh),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,Rp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),p=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Be.DEFAULT_UP=new q(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new q,ni=new q,xo=new q,ii=new q,ws=new q,Ts=new q,ih=new q,Mo=new q,yo=new q,So=new q,bo=new he,Eo=new he,wo=new he;class bn{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pn.subVectors(t,e),s.cross(Pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pn.subVectors(s,e),ni.subVectors(i,e),xo.subVectors(t,e);const a=Pn.dot(Pn),o=Pn.dot(ni),l=Pn.dot(xo),c=ni.dot(ni),u=ni.dot(xo),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const p=1/h,m=(c*l-o*u)*p,_=(a*u-o*l)*p;return r.set(1-m-_,_,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return bo.setScalar(0),Eo.setScalar(0),wo.setScalar(0),bo.fromBufferAttribute(t,e),Eo.fromBufferAttribute(t,i),wo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(bo,r.x),a.addScaledVector(Eo,r.y),a.addScaledVector(wo,r.z),a}static isFrontFacing(t,e,i,s){return Pn.subVectors(i,e),ni.subVectors(t,e),Pn.cross(ni).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Pn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return bn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;ws.subVectors(s,i),Ts.subVectors(r,i),Mo.subVectors(t,i);const l=ws.dot(Mo),c=Ts.dot(Mo);if(l<=0&&c<=0)return e.copy(i);yo.subVectors(t,s);const u=ws.dot(yo),h=Ts.dot(yo);if(u>=0&&h<=u)return e.copy(s);const p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(ws,a);So.subVectors(t,r);const m=ws.dot(So),_=Ts.dot(So);if(_>=0&&m<=_)return e.copy(r);const v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector(Ts,o);const d=u*_-m*h;if(d<=0&&h-u>=0&&m-_>=0)return ih.subVectors(r,s),o=(h-u)/(h-u+(m-_)),e.copy(s).addScaledVector(ih,o);const f=1/(d+v+p);return a=v*f,o=p*f,e.copy(i).addScaledVector(ws,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},fa={h:0,s:0,l:0};function To(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Qt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=cc(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=To(a,r,t+1/3),this.g=To(a,r,t),this.b=To(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const i=Su[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return ie.workingToColorSpace(Ve.copy(this),t),Math.round(Jt(Ve.r*255,0,255))*65536+Math.round(Jt(Ve.g*255,0,255))*256+Math.round(Jt(Ve.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Ve.copy(this),e);const i=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Qe){ie.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,i=Ve.g,s=Ve.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bi),this.setHSL(bi.h+t,bi.s+e,bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bi),t.getHSL(fa);const i=Ur(bi.h,fa.h,e),s=Ur(bi.s,fa.s,e),r=Ur(bi.l,fa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Qt;Qt.NAMES=Su;let Lp=0;class us extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=qs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Jo,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$o&&(i.blendSrc=this.blendSrc),this.blendDst!==Jo&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Bn extends us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new q,da=new zt;let Dp=0;class En{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fl,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Un(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Un(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Un(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Un(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fl&&(t.usage=this.usage),t}}class bu extends En{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Eu extends En{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Re extends En{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Ip=0;const mn=new _e,Ao=new Be,As=new q,hn=new or,_r=new or,Ue=new q;class an extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mu(t)?Eu:bu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,i){return mn.makeTranslation(t,e,i),this.applyMatrix4(mn),this}scale(t,e,i){return mn.makeScale(t,e,i),this.applyMatrix4(mn),this}lookAt(t){return Ao.lookAt(t),Ao.updateMatrix(),this.applyMatrix4(Ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(hn.min,_r.min),hn.expandByPoint(Ue),Ue.addVectors(hn.max,_r.max),hn.expandByPoint(Ue)):(hn.expandByPoint(_r.min),hn.expandByPoint(_r.max))}hn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ue.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(t,c),Ue.add(As)),s=Math.max(s,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new q,l[I]=new q;const c=new q,u=new q,h=new q,p=new zt,m=new zt,_=new zt,v=new q,d=new q;function f(I,E,w){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,w),u.sub(c),h.sub(c),m.sub(p),_.sub(p);const F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(F),d.copy(h).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(F),o[I].add(v),o[E].add(v),o[w].add(v),l[I].add(d),l[E].add(d),l[w].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,E=x.length;I<E;++I){const w=x[I],F=w.start,B=w.count;for(let Y=F,st=F+B;Y<st;Y+=3)f(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}const b=new q,M=new q,T=new q,P=new q;function A(I){T.fromBufferAttribute(s,I),P.copy(T);const E=o[I];b.copy(E),b.sub(T.multiplyScalar(T.dot(E))).normalize(),M.crossVectors(P,E);const F=M.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,F)}for(let I=0,E=x.length;I<E;++I){const w=x[I],F=w.start,B=w.count;for(let Y=F,st=F+B;Y<st;Y+=3)A(t.getX(Y+0)),A(t.getX(Y+1)),A(t.getX(Y+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new En(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,u=new q,h=new q;if(t)for(let p=0,m=t.count;p<m;p+=3){const _=t.getX(p+0),v=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,d),o.add(u),l.add(u),c.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,p=new c.constructor(l.length*u);let m=0,_=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*u;for(let f=0;f<u;f++)p[_++]=c[m++]}return new En(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new an,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const p=c[u],m=t(p,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){const m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let p=0,m=h.length;p<m;p++)u.push(h[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sh=new _e,Vi=new fc,pa=new uc,rh=new q,ma=new q,ga=new q,_a=new q,Ro=new q,va=new q,ah=new q,xa=new q;class Fe extends Be{constructor(t=new an,e=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(Ro.fromBufferAttribute(h,t),a?va.addScaledVector(Ro,u):va.addScaledVector(Ro.sub(e),u))}e.add(va)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(pa.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(pa,rh)===null||Vi.origin.distanceToSquared(rh)>(t.far-t.near)**2))&&(sh.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(sh),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=p.length;_<v;_++){const d=p[_],f=a[d.materialIndex],x=Math.max(d.start,m.start),b=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let M=x,T=b;M<T;M+=3){const P=o.getX(M),A=o.getX(M+1),I=o.getX(M+2);s=Ma(this,f,t,i,c,u,h,P,A,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=_,f=v;d<f;d+=3){const x=o.getX(d),b=o.getX(d+1),M=o.getX(d+2);s=Ma(this,a,t,i,c,u,h,x,b,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=p.length;_<v;_++){const d=p[_],f=a[d.materialIndex],x=Math.max(d.start,m.start),b=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let M=x,T=b;M<T;M+=3){const P=M,A=M+1,I=M+2;s=Ma(this,f,t,i,c,u,h,P,A,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=_,f=v;d<f;d+=3){const x=d,b=d+1,M=d+2;s=Ma(this,a,t,i,c,u,h,x,b,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function Up(n,t,e,i,s,r,a,o){let l;if(t.side===rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ii,o),l===null)return null;xa.copy(o),xa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(xa);return c<e.near||c>e.far?null:{distance:c,point:xa.clone(),object:n}}function Ma(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ma),n.getVertexPosition(l,ga),n.getVertexPosition(c,_a);const u=Up(n,t,e,i,ma,ga,_a,ah);if(u){const h=new q;bn.getBarycoord(ah,ma,ga,_a,h),s&&(u.uv=bn.getInterpolatedAttribute(s,o,l,c,h,new zt)),r&&(u.uv1=bn.getInterpolatedAttribute(r,o,l,c,h,new zt)),a&&(u.normal=bn.getInterpolatedAttribute(a,o,l,c,h,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new q,materialIndex:0};bn.getNormal(ma,ga,_a,p.normal),u.face=p,u.barycoord=h}return u}class fs extends an{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let p=0,m=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(h,2));function _(v,d,f,x,b,M,T,P,A,I,E){const w=M/A,F=T/I,B=M/2,Y=T/2,st=P/2,K=A+1,Z=I+1;let ot=0,et=0;const pt=new q;for(let gt=0;gt<Z;gt++){const xt=gt*F-Y;for(let Rt=0;Rt<K;Rt++){const Dt=Rt*w-B;pt[v]=Dt*x,pt[d]=xt*b,pt[f]=st,c.push(pt.x,pt.y,pt.z),pt[v]=0,pt[d]=0,pt[f]=P>0?1:-1,u.push(pt.x,pt.y,pt.z),h.push(Rt/A),h.push(1-gt/I),ot+=1}}for(let gt=0;gt<I;gt++)for(let xt=0;xt<A;xt++){const Rt=p+xt+K*gt,Dt=p+xt+K*(gt+1),vt=p+(xt+1)+K*(gt+1),G=p+(xt+1)+K*gt;l.push(Rt,Dt,G),l.push(Dt,vt,G),et+=6}o.addGroup(m,et,E),m+=et,p+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function nr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function $e(n){const t={};for(let e=0;e<n.length;e++){const i=nr(n[e]);for(const s in i)t[s]=i[s]}return t}function Np(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const Op={clone:nr,merge:$e};var Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=Bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=Np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Tu extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new q,oh=new zt,lh=new zt;class fn extends Tu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,oh,lh),e.subVectors(lh,oh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ir*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Rs=-90,Cs=1;class zp extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new fn(Rs,Cs,t,e);s.layers=this.layers,this.add(s);const r=new fn(Rs,Cs,t,e);r.layers=this.layers,this.add(r);const a=new fn(Rs,Cs,t,e);a.layers=this.layers,this.add(a);const o=new fn(Rs,Cs,t,e);o.layers=this.layers,this.add(o);const l=new fn(Rs,Cs,t,e);l.layers=this.layers,this.add(l);const c=new fn(Rs,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,p,m),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Au extends Ye{constructor(t=[],e=Js,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hp extends rs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Au(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fs(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:Pi});r.uniforms.tEquirect.value=e;const a=new Fe(s,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Xn),new zp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class ke extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kp={type:"move"};class Co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const d=e.getJointPose(v,i),f=this._getHandJoint(c,v);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),m=.02,_=.005;c.inputState.pinching&&p>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ru extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Gp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fl,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const je=new q;class qa{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Un(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ae(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Un(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),i=ae(i,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new En(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new qa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Cu extends us{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ps;const vr=new q,Ls=new q,Ds=new q,Is=new zt,xr=new zt,Pu=new _e,ya=new q,Mr=new q,Sa=new q,ch=new zt,Po=new zt,hh=new zt;class Vp extends Be{constructor(t=new Cu){if(super(),this.isSprite=!0,this.type="Sprite",Ps===void 0){Ps=new an;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gp(e,5);Ps.setIndex([0,1,2,0,2,3]),Ps.setAttribute("position",new qa(i,3,0,!1)),Ps.setAttribute("uv",new qa(i,2,3,!1))}this.geometry=Ps,this.material=t,this.center=new zt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ls.setFromMatrixScale(this.matrixWorld),Pu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ls.multiplyScalar(-Ds.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;ba(ya.set(-.5,-.5,0),Ds,a,Ls,s,r),ba(Mr.set(.5,-.5,0),Ds,a,Ls,s,r),ba(Sa.set(.5,.5,0),Ds,a,Ls,s,r),ch.set(0,0),Po.set(1,0),hh.set(1,1);let o=t.ray.intersectTriangle(ya,Mr,Sa,!1,vr);if(o===null&&(ba(Mr.set(-.5,.5,0),Ds,a,Ls,s,r),Po.set(0,1),o=t.ray.intersectTriangle(ya,Sa,Mr,!1,vr),o===null))return;const l=t.ray.origin.distanceTo(vr);l<t.near||l>t.far||e.push({distance:l,point:vr.clone(),uv:bn.getInterpolation(vr,ya,Mr,Sa,ch,Po,hh,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ba(n,t,e,i,s,r){Is.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(xr.x=r*Is.x-s*Is.y,xr.y=s*Is.x+r*Is.y):xr.copy(Is),n.copy(t),n.x+=xr.x,n.y+=xr.y,n.applyMatrix4(Pu)}const Lo=new q,Wp=new q,Xp=new Zt;class li{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Lo.subVectors(i,e).cross(Wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Lo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Xp.getNormalMatrix(t),s=this.coplanarPoint(Lo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new uc,Yp=new zt(.5,.5),Ea=new q;class pc{constructor(t=new li,e=new li,i=new li,s=new li,r=new li,a=new li){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yn,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],p=r[6],m=r[7],_=r[8],v=r[9],d=r[10],f=r[11],x=r[12],b=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,m-u,f-_,T-x).normalize(),s[1].setComponents(c+a,m+u,f+_,T+x).normalize(),s[2].setComponents(c+o,m+h,f+v,T+b).normalize(),s[3].setComponents(c-o,m-h,f-v,T-b).normalize(),i)s[4].setComponents(l,p,d,M).normalize(),s[5].setComponents(c-l,m-p,f-d,T-M).normalize();else if(s[4].setComponents(c-l,m-p,f-d,T-M).normalize(),e===Yn)s[5].setComponents(c+l,m+p,f+d,T+M).normalize();else if(e===Xa)s[5].setComponents(l,p,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);const e=Yp.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jr extends Ye{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Lu extends Ye{constructor(t,e,i=is,s,r,a,o=On,l=On,c,u=Hr,h=1){if(u!==Hr&&u!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:h};super(p,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Du extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ui extends an{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],p=[],m=[];let _=0;const v=[],d=i/2;let f=0;x(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Re(h,3)),this.setAttribute("normal",new Re(p,3)),this.setAttribute("uv",new Re(m,2));function x(){const M=new q,T=new q;let P=0;const A=(e-t)/i;for(let I=0;I<=r;I++){const E=[],w=I/r,F=w*(e-t)+t;for(let B=0;B<=s;B++){const Y=B/s,st=Y*l+o,K=Math.sin(st),Z=Math.cos(st);T.x=F*K,T.y=-w*i+d,T.z=F*Z,h.push(T.x,T.y,T.z),M.set(K,A,Z).normalize(),p.push(M.x,M.y,M.z),m.push(Y,1-w),E.push(_++)}v.push(E)}for(let I=0;I<s;I++)for(let E=0;E<r;E++){const w=v[E][I],F=v[E+1][I],B=v[E+1][I+1],Y=v[E][I+1];(t>0||E!==0)&&(u.push(w,F,Y),P+=3),(e>0||E!==r-1)&&(u.push(F,B,Y),P+=3)}c.addGroup(f,P,0),f+=P}function b(M){const T=_,P=new zt,A=new q;let I=0;const E=M===!0?t:e,w=M===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,d*w,0),p.push(0,w,0),m.push(.5,.5),_++;const F=_;for(let B=0;B<=s;B++){const st=B/s*l+o,K=Math.cos(st),Z=Math.sin(st);A.x=E*Z,A.y=d*w,A.z=E*K,h.push(A.x,A.y,A.z),p.push(0,w,0),P.x=K*.5+.5,P.y=Z*.5*w+.5,m.push(P.x,P.y),_++}for(let B=0;B<s;B++){const Y=T+B,st=F+B;M===!0?u.push(st,st+1,Y):u.push(st+1,st,Y),I+=3}c.addGroup(f,I,M===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qa extends an{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const b=new q,M=new q,T=new q;for(let P=0;P<e.length;P+=3)m(e[P+0],b),m(e[P+1],M),m(e[P+2],T),l(b,M,T,x)}function l(x,b,M,T){const P=T+1,A=[];for(let I=0;I<=P;I++){A[I]=[];const E=x.clone().lerp(M,I/P),w=b.clone().lerp(M,I/P),F=P-I;for(let B=0;B<=F;B++)B===0&&I===P?A[I][B]=E:A[I][B]=E.clone().lerp(w,B/F)}for(let I=0;I<P;I++)for(let E=0;E<2*(P-I)-1;E++){const w=Math.floor(E/2);E%2===0?(p(A[I][w+1]),p(A[I+1][w]),p(A[I][w])):(p(A[I][w+1]),p(A[I+1][w+1]),p(A[I+1][w]))}}function c(x){const b=new q;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(x),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function u(){const x=new q;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];const M=d(x)/2/Math.PI+.5,T=f(x)/Math.PI+.5;a.push(M,1-T)}_(),h()}function h(){for(let x=0;x<a.length;x+=6){const b=a[x+0],M=a[x+2],T=a[x+4],P=Math.max(b,M,T),A=Math.min(b,M,T);P>.9&&A<.1&&(b<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function m(x,b){const M=x*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function _(){const x=new q,b=new q,M=new q,T=new q,P=new zt,A=new zt,I=new zt;for(let E=0,w=0;E<r.length;E+=9,w+=6){x.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),P.set(a[w+0],a[w+1]),A.set(a[w+2],a[w+3]),I.set(a[w+4],a[w+5]),T.copy(x).add(b).add(M).divideScalar(3);const F=d(T);v(P,w+0,x,F),v(A,w+2,b,F),v(I,w+4,M,F)}}function v(x,b,M,T){T<0&&x.x===1&&(a[b]=x.x-1),M.x===0&&M.z===0&&(a[b]=T/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qa(t.vertices,t.indices,t.radius,t.details)}}class mc extends Qa{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mc(t.radius,t.detail)}}class Xr extends Qa{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xr(t.radius,t.detail)}}class ds extends an{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,p=e/l,m=[],_=[],v=[],d=[];for(let f=0;f<u;f++){const x=f*p-a;for(let b=0;b<c;b++){const M=b*h-r;_.push(M,-x,0),v.push(0,0,1),d.push(b/o),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){const b=x+c*f,M=x+c*(f+1),T=x+1+c*(f+1),P=x+1+c*f;m.push(b,M,P),m.push(M,T,P)}this.setIndex(m),this.setAttribute("position",new Re(_,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ds(t.width,t.height,t.widthSegments,t.heightSegments)}}class gc extends an{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let h=t;const p=(e-t)/s,m=new q,_=new zt;for(let v=0;v<=s;v++){for(let d=0;d<=i;d++){const f=r+d/i*a;m.x=h*Math.cos(f),m.y=h*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,u.push(_.x,_.y)}h+=p}for(let v=0;v<s;v++){const d=v*(i+1);for(let f=0;f<i;f++){const x=f+d,b=x,M=x+i+1,T=x+i+2,P=x+1;o.push(b,M,P),o.push(M,T,P)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ja extends us{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qp extends us{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jp extends us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Kp extends us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Do={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Zp{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){const m=c[h],_=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const $p=new Zp;class Iu{constructor(t){this.manager=t!==void 0?t:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Iu.DEFAULT_MATERIAL_NAME="__DEFAULT";const Us=new WeakMap;class Jp extends Iu{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Do.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=Us.get(a);h===void 0&&(h=[],Us.set(a,h)),h.push({onLoad:e,onError:s})}return a}const o=Vr("img");function l(){u(),e&&e(this);const h=Us.get(this)||[];for(let p=0;p<h.length;p++){const m=h[p];m.onLoad&&m.onLoad(this)}Us.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Do.remove(`image:${t}`);const p=Us.get(this)||[];for(let m=0;m<p.length;m++){const _=p[m];_.onError&&_.onError(h)}Us.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Do.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class _c extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Uu extends _c{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Io=new _e,uh=new q,fh=new q;class Nu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pc,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(uh),fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fh),e.updateMatrixWorld(),Io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Io)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const dh=new _e,yr=new q,Uo=new q;class Qp extends Nu{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),yr.setFromMatrixPosition(t.matrixWorld),i.position.copy(yr),Uo.copy(i.position),Uo.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Uo),i.updateMatrixWorld(),s.makeTranslation(-yr.x,-yr.y,-yr.z),dh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dh,i.coordinateSystem,i.reversedDepth)}}class tm extends _c{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class vc extends Tu{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class em extends Nu{constructor(){super(new vc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bl extends _c{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new em}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nm extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const ph=new _e;class im{constructor(t,e,i=0,s=1/0){this.ray=new fc(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new dc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ph.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ph),this}intersectObject(t,e=!0,i=[]){return zl(t,this,i,e),i.sort(mh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)zl(t[s],this,i,e);return i.sort(mh),i}}function mh(n,t){return n.distance-t.distance}function zl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)zl(r[a],t,e,!0)}}class gh{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class sm extends hs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function _h(n,t,e,i){const s=rm(i);switch(e){case mu:return n*t;case _u:return n*t/s.components*s.byteLength;case rc:return n*t/s.components*s.byteLength;case vu:return n*t*2/s.components*s.byteLength;case ac:return n*t*2/s.components*s.byteLength;case gu:return n*t*3/s.components*s.byteLength;case Nn:return n*t*4/s.components*s.byteLength;case oc:return n*t*4/s.components*s.byteLength;case Oa:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ba:case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hl:case fl:return Math.max(n,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(n,8)*Math.max(t,8)/2;case dl:case pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Il:case Ul:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Nl:case Ol:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rm(n){switch(n){case qn:case uu:return{byteLength:1,components:1};case Br:case fu:case $r:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case is:case nc:case fi:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ql}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ql);function Ou(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function am(n){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<h.length;m++){const _=h[p],v=h[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++p,h[p]=v)}h.length=p+1;for(let m=0,_=h.length;m<_;m++){const v=h[m];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,ym=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Lm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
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
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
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
#endif`,r0=`struct PhysicalMaterial {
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
}`,a0=`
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,Z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const a1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o1=`uniform sampler2D t2D;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,d1=`#if DEPTH_PACKING == 3200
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
}`,p1=`#define DISTANCE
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
}`,m1=`#define DISTANCE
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
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`uniform float scale;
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
}`,x1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,y1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,b1=`#define LAMBERT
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
}`,E1=`#define MATCAP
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
}`,w1=`#define MATCAP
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
}`,T1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,I1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,F1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:om,alphahash_pars_fragment:lm,alphamap_fragment:cm,alphamap_pars_fragment:hm,alphatest_fragment:um,alphatest_pars_fragment:fm,aomap_fragment:dm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:_m,beginnormal_vertex:vm,bsdfs:xm,iridescence_fragment:Mm,bumpmap_pars_fragment:ym,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:bm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:wm,color_fragment:Tm,color_pars_fragment:Am,color_pars_vertex:Rm,color_vertex:Cm,common:Pm,cube_uv_reflection_fragment:Lm,defaultnormal_vertex:Dm,displacementmap_pars_vertex:Im,displacementmap_vertex:Um,emissivemap_fragment:Nm,emissivemap_pars_fragment:Om,colorspace_fragment:Fm,colorspace_pars_fragment:Bm,envmap_fragment:zm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:km,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:Qm,envmap_vertex:Vm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:Ym,fog_pars_fragment:qm,gradientmap_pars_fragment:jm,lightmap_pars_fragment:Km,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:$m,lights_pars_begin:Jm,lights_toon_fragment:t0,lights_toon_pars_fragment:e0,lights_phong_fragment:n0,lights_phong_pars_fragment:i0,lights_physical_fragment:s0,lights_physical_pars_fragment:r0,lights_fragment_begin:a0,lights_fragment_maps:o0,lights_fragment_end:l0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:f0,map_fragment:d0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:v0,morphinstance_vertex:x0,morphcolor_vertex:M0,morphnormal_vertex:y0,morphtarget_pars_vertex:S0,morphtarget_vertex:b0,normal_fragment_begin:E0,normal_fragment_maps:w0,normal_pars_fragment:T0,normal_pars_vertex:A0,normal_vertex:R0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:I0,opaque_fragment:U0,packing:N0,premultiplied_alpha_fragment:O0,project_vertex:F0,dithering_fragment:B0,dithering_pars_fragment:z0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:V0,shadowmap_vertex:W0,shadowmask_pars_fragment:X0,skinbase_vertex:Y0,skinning_pars_vertex:q0,skinning_vertex:j0,skinnormal_vertex:K0,specularmap_fragment:Z0,specularmap_pars_fragment:$0,tonemapping_fragment:J0,tonemapping_pars_fragment:Q0,transmission_fragment:t1,transmission_pars_fragment:e1,uv_pars_fragment:n1,uv_pars_vertex:i1,uv_vertex:s1,worldpos_vertex:r1,background_vert:a1,background_frag:o1,backgroundCube_vert:l1,backgroundCube_frag:c1,cube_vert:h1,cube_frag:u1,depth_vert:f1,depth_frag:d1,distanceRGBA_vert:p1,distanceRGBA_frag:m1,equirect_vert:g1,equirect_frag:_1,linedashed_vert:v1,linedashed_frag:x1,meshbasic_vert:M1,meshbasic_frag:y1,meshlambert_vert:S1,meshlambert_frag:b1,meshmatcap_vert:E1,meshmatcap_frag:w1,meshnormal_vert:T1,meshnormal_frag:A1,meshphong_vert:R1,meshphong_frag:C1,meshphysical_vert:P1,meshphysical_frag:L1,meshtoon_vert:D1,meshtoon_frag:I1,points_vert:U1,points_frag:N1,shadow_vert:O1,shadow_frag:F1,sprite_vert:B1,sprite_frag:z1},Pt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Gn={basic:{uniforms:$e([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:$e([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:$e([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:$e([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:$e([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:$e([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:$e([Pt.points,Pt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:$e([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:$e([Pt.common,Pt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:$e([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:$e([Pt.sprite,Pt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:$e([Pt.common,Pt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:$e([Pt.lights,Pt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Gn.physical={uniforms:$e([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const wa={r:0,b:0,g:0},Xi=new Fn,H1=new _e;function k1(n,t,e,i,s,r,a){const o=new Qt(0);let l=r===!0?0:1,c,u,h=null,p=0,m=null;function _(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function v(b){let M=!1;const T=_(b);T===null?f(o,l):T&&T.isColor&&(f(T,1),M=!0);const P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function d(b,M){const T=_(M);T&&(T.isCubeTexture||T.mapping===Ja)?(u===void 0&&(u=new Fe(new fs(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:nr(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Xi.copy(M.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(H1.makeRotationFromEuler(Xi)),u.material.toneMapped=ie.getTransfer(T.colorSpace)!==le,(h!==T||p!==T.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,p=T.version,m=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Fe(new ds(2,2),new gi({name:"BackgroundMaterial",uniforms:nr(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ie.getTransfer(T.colorSpace)!==le,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||p!==T.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,p=T.version,m=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,M){b.getRGB(wa,wu(n)),i.buffers.color.setClear(wa.r,wa.g,wa.b,M,a)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:v,addToRenderList:d,dispose:x}}function G1(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,a=!1;function o(w,F,B,Y,st){let K=!1;const Z=h(Y,B,F);r!==Z&&(r=Z,c(r.object)),K=m(w,Y,B,st),K&&_(w,Y,B,st),st!==null&&t.update(st,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(w,F,B,Y),st!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,F,B){const Y=B.wireframe===!0;let st=i[w.id];st===void 0&&(st={},i[w.id]=st);let K=st[F.id];K===void 0&&(K={},st[F.id]=K);let Z=K[Y];return Z===void 0&&(Z=p(l()),K[Y]=Z),Z}function p(w){const F=[],B=[],Y=[];for(let st=0;st<e;st++)F[st]=0,B[st]=0,Y[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:Y,object:w,attributes:{},index:null}}function m(w,F,B,Y){const st=r.attributes,K=F.attributes;let Z=0;const ot=B.getAttributes();for(const et in ot)if(ot[et].location>=0){const gt=st[et];let xt=K[et];if(xt===void 0&&(et==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),et==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),gt===void 0||gt.attribute!==xt||xt&&gt.data!==xt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==Y}function _(w,F,B,Y){const st={},K=F.attributes;let Z=0;const ot=B.getAttributes();for(const et in ot)if(ot[et].location>=0){let gt=K[et];gt===void 0&&(et==="instanceMatrix"&&w.instanceMatrix&&(gt=w.instanceMatrix),et==="instanceColor"&&w.instanceColor&&(gt=w.instanceColor));const xt={};xt.attribute=gt,gt&&gt.data&&(xt.data=gt.data),st[et]=xt,Z++}r.attributes=st,r.attributesNum=Z,r.index=Y}function v(){const w=r.newAttributes;for(let F=0,B=w.length;F<B;F++)w[F]=0}function d(w){f(w,0)}function f(w,F){const B=r.newAttributes,Y=r.enabledAttributes,st=r.attributeDivisors;B[w]=1,Y[w]===0&&(n.enableVertexAttribArray(w),Y[w]=1),st[w]!==F&&(n.vertexAttribDivisor(w,F),st[w]=F)}function x(){const w=r.newAttributes,F=r.enabledAttributes;for(let B=0,Y=F.length;B<Y;B++)F[B]!==w[B]&&(n.disableVertexAttribArray(B),F[B]=0)}function b(w,F,B,Y,st,K,Z){Z===!0?n.vertexAttribIPointer(w,F,B,st,K):n.vertexAttribPointer(w,F,B,Y,st,K)}function M(w,F,B,Y){v();const st=Y.attributes,K=B.getAttributes(),Z=F.defaultAttributeValues;for(const ot in K){const et=K[ot];if(et.location>=0){let pt=st[ot];if(pt===void 0&&(ot==="instanceMatrix"&&w.instanceMatrix&&(pt=w.instanceMatrix),ot==="instanceColor"&&w.instanceColor&&(pt=w.instanceColor)),pt!==void 0){const gt=pt.normalized,xt=pt.itemSize,Rt=t.get(pt);if(Rt===void 0)continue;const Dt=Rt.buffer,vt=Rt.type,G=Rt.bytesPerElement,D=vt===n.INT||vt===n.UNSIGNED_INT||pt.gpuType===nc;if(pt.isInterleavedBufferAttribute){const H=pt.data,rt=H.stride,N=pt.offset;if(H.isInstancedInterleavedBuffer){for(let V=0;V<et.locationSize;V++)f(et.location+V,H.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let V=0;V<et.locationSize;V++)d(et.location+V);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let V=0;V<et.locationSize;V++)b(et.location+V,xt/et.locationSize,vt,gt,rt*G,(N+xt/et.locationSize*V)*G,D)}else{if(pt.isInstancedBufferAttribute){for(let H=0;H<et.locationSize;H++)f(et.location+H,pt.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let H=0;H<et.locationSize;H++)d(et.location+H);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let H=0;H<et.locationSize;H++)b(et.location+H,xt/et.locationSize,vt,gt,xt*G,xt/et.locationSize*H*G,D)}}else if(Z!==void 0){const gt=Z[ot];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(et.location,gt);break;case 3:n.vertexAttrib3fv(et.location,gt);break;case 4:n.vertexAttrib4fv(et.location,gt);break;default:n.vertexAttrib1fv(et.location,gt)}}}}x()}function T(){I();for(const w in i){const F=i[w];for(const B in F){const Y=F[B];for(const st in Y)u(Y[st].object),delete Y[st];delete F[B]}delete i[w]}}function P(w){if(i[w.id]===void 0)return;const F=i[w.id];for(const B in F){const Y=F[B];for(const st in Y)u(Y[st].object),delete Y[st];delete F[B]}delete i[w.id]}function A(w){for(const F in i){const B=i[F];if(B[w.id]===void 0)continue;const Y=B[w.id];for(const st in Y)u(Y[st].object),delete Y[st];delete B[w.id]}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:P,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:d,disableUnusedAttributes:x}}function V1(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_];e.update(m,i,1)}function l(c,u,h,p){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],u[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,h);let _=0;for(let v=0;v<h;v++)_+=u[v]*p[v];e.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function W1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Nn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const I=A===$r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==qn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==fi&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:T,maxSamples:P}}function X1(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new li,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const m=h.length!==0||p||i!==0||s;return s=p,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){e=u(h,p,0)},this.setState=function(h,p,m){const _=h.clippingPlanes,v=h.clipIntersection,d=h.clipShadows,f=n.get(h);if(!s||_===null||_.length===0||r&&!d)r?u(null):c();else{const x=r?0:i,b=x*4;let M=f.clippingState||null;l.value=M,M=u(_,p,b,m);for(let T=0;T!==b;++T)M[T]=e[T];f.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,p,m,_){const v=h!==null?h.length:0;let d=null;if(v!==0){if(d=l.value,_!==!0||d===null){const f=m+v*4,x=p.matrixWorldInverse;o.getNormalMatrix(x),(d===null||d.length<f)&&(d=new Float32Array(f));for(let b=0,M=m;b!==v;++b,M+=4)a.copy(h[b]).applyMatrix4(x,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function Y1(n){let t=new WeakMap;function e(a,o){return o===al?a.mapping=Js:o===ol&&(a.mapping=Qs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===al||o===ol)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Hp(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Ws=4,vh=[.125,.215,.35,.446,.526,.582],Zi=20,No=new vc,xh=new Qt;let Oo=null,Fo=0,Bo=0,zo=!1;const ji=(1+Math.sqrt(5))/2,Ns=1/ji,Mh=[new q(-ji,Ns,0),new q(ji,Ns,0),new q(-Ns,0,ji),new q(Ns,0,ji),new q(0,ji,-Ns),new q(0,ji,Ns),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],q1=new q;class yh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=q1}=r;Oo=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oo,Fo,Bo),this._renderer.xr.enabled=zo,t.scissorTest=!1,Ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Js||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oo=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:$r,format:Nn,colorSpace:er,depthBuffer:!1},s=Sh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j1(r)),this._blurMaterial=K1(r,t,e)}return s}_compileMaterial(t){const e=new Fe(this._lodPlanes[0],t);this._renderer.compile(e,No)}_sceneToCubeUV(t,e,i,s,r){const l=new fn(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,m=h.toneMapping;h.getClearColor(xh),h.toneMapping=Li,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const v=new Bn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),d=new Fe(new fs,v);let f=!1;const x=t.background;x?x.isColor&&(v.color.copy(x),t.background=null,f=!0):(v.color.copy(xh),f=!0);for(let b=0;b<6;b++){const M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));const T=this._cubeSize;Ta(s,M*T,b>2?T:0,T,T),h.setRenderTarget(s),f&&h.render(d,l),h.render(t,l)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=m,h.autoClear=p,t.background=x}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Js||t.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Ta(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,No)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Mh[(s-r-1)%Mh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Fe(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Zi-1),v=r/_,d=isFinite(r)?1+Math.floor(u*v):Zi;d>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Zi}`);const f=[];let x=0;for(let A=0;A<Zi;++A){const I=A/v,E=Math.exp(-I*I/2);f.push(E),A===0?x+=E:A<d&&(x+=2*E)}for(let A=0;A<f.length;A++)f[A]=f[A]/x;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:b}=this;p.dTheta.value=_,p.mipInt.value=b-i;const M=this._sizeLods[s],T=3*M*(s>b-Ws?s-b+Ws:0),P=4*(this._cubeSize-M);Ta(e,T,P,3*M,2*M),l.setRenderTarget(e),l.render(h,No)}}function j1(n){const t=[],e=[],i=[];let s=n;const r=n-Ws+1+vh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Ws?l=vh[a-n+Ws-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,_=6,v=3,d=2,f=1,x=new Float32Array(v*_*m),b=new Float32Array(d*_*m),M=new Float32Array(f*_*m);for(let P=0;P<m;P++){const A=P%3*2/3-1,I=P>2?0:-1,E=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];x.set(E,v*_*P),b.set(p,d*_*P);const w=[P,P,P,P,P,P];M.set(w,f*_*P)}const T=new an;T.setAttribute("position",new En(x,v)),T.setAttribute("uv",new En(b,d)),T.setAttribute("faceIndex",new En(M,f)),t.push(T),s>Ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Sh(n,t,e){const i=new rs(n,t,e);return i.texture.mapping=Ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ta(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function K1(n,t,e){const i=new Float32Array(Zi),s=new q(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function bh(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Eh(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}function Z1(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===al||l===ol,u=l===Js||l===Qs;if(c||u){let h=t.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new yh(n)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new yh(n)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function $1(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Wr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function J1(n,t,e,i){const s={},r=new WeakMap;function a(h){const p=h.target;p.index!==null&&t.remove(p.index);for(const _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",a),delete s[p.id];const m=r.get(p);m&&(t.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(h,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(h){const p=h.attributes;for(const m in p)t.update(p[m],n.ARRAY_BUFFER)}function c(h){const p=[],m=h.index,_=h.attributes.position;let v=0;if(m!==null){const x=m.array;v=m.version;for(let b=0,M=x.length;b<M;b+=3){const T=x[b+0],P=x[b+1],A=x[b+2];p.push(T,P,P,A,A,T)}}else if(_!==void 0){const x=_.array;v=_.version;for(let b=0,M=x.length/3-1;b<M;b+=3){const T=b+0,P=b+1,A=b+2;p.push(T,P,P,A,A,T)}}else return;const d=new(Mu(p)?Eu:bu)(p,1);d.version=v;const f=r.get(h);f&&t.remove(f),r.set(h,d)}function u(h){const p=r.get(h);if(p){const m=h.index;m!==null&&p.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Q1(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,m){n.drawElements(i,m,r,p*a),e.update(m,i,1)}function c(p,m,_){_!==0&&(n.drawElementsInstanced(i,m,r,p*a,_),e.update(m,i,_))}function u(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,_);let d=0;for(let f=0;f<_;f++)d+=m[f];e.update(d,i,1)}function h(p,m,_,v){if(_===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<p.length;f++)c(p[f]/a,m[f],v[f]);else{d.multiDrawElementsInstancedWEBGL(i,m,0,r,p,0,v,0,_);let f=0;for(let x=0;x<_;x++)f+=m[x]*v[x];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function tg(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function eg(n,t,e){const i=new WeakMap,s=new he;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let p=i.get(o);if(p===void 0||p.count!==h){let w=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",w)};var m=w;p!==void 0&&p.texture.dispose();const _=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;_===!0&&(M=1),v===!0&&(M=2),d===!0&&(M=3);let T=o.attributes.position.count*M,P=1;T>t.maxTextureSize&&(P=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*P*4*h),I=new yu(A,T,P,h);I.type=fi,I.needsUpdate=!0;const E=M*4;for(let F=0;F<h;F++){const B=f[F],Y=x[F],st=b[F],K=T*P*4*F;for(let Z=0;Z<B.count;Z++){const ot=Z*E;_===!0&&(s.fromBufferAttribute(B,Z),A[K+ot+0]=s.x,A[K+ot+1]=s.y,A[K+ot+2]=s.z,A[K+ot+3]=0),v===!0&&(s.fromBufferAttribute(Y,Z),A[K+ot+4]=s.x,A[K+ot+5]=s.y,A[K+ot+6]=s.z,A[K+ot+7]=0),d===!0&&(s.fromBufferAttribute(st,Z),A[K+ot+8]=s.x,A[K+ot+9]=s.y,A[K+ot+10]=s.z,A[K+ot+11]=st.itemSize===4?s.w:1)}}p={count:h,texture:I,size:new zt(T,P)},i.set(o,p),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let _=0;for(let d=0;d<c.length;d++)_+=c[d];const v=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function ng(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Fu=new Ye,wh=new Lu(1,1),Bu=new yu,zu=new bp,Hu=new Au,Th=[],Ah=[],Rh=new Float32Array(16),Ch=new Float32Array(9),Ph=new Float32Array(4);function lr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Th[s];if(r===void 0&&(r=new Float32Array(s),Th[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function De(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function to(n,t){let e=Ah[t];e===void 0&&(e=new Int32Array(t),Ah[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ig(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function sg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function rg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function ag(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function og(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,i))return;Ph.set(i),n.uniformMatrix2fv(this.addr,!1,Ph),Ie(e,i)}}function lg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,i))return;Ch.set(i),n.uniformMatrix3fv(this.addr,!1,Ch),Ie(e,i)}}function cg(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,i))return;Rh.set(i),n.uniformMatrix4fv(this.addr,!1,Rh),Ie(e,i)}}function hg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ug(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function fg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function dg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function pg(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function mg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function gg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function _g(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function vg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(wh.compareFunction=xu,r=wh):r=Fu,e.setTexture2D(t||r,s)}function xg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zu,s)}function Mg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Hu,s)}function yg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bu,s)}function Sg(n){switch(n){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return hg;case 35667:case 35671:return ug;case 35668:case 35672:return fg;case 35669:case 35673:return dg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return yg}}function bg(n,t){n.uniform1fv(this.addr,t)}function Eg(n,t){const e=lr(t,this.size,2);n.uniform2fv(this.addr,e)}function wg(n,t){const e=lr(t,this.size,3);n.uniform3fv(this.addr,e)}function Tg(n,t){const e=lr(t,this.size,4);n.uniform4fv(this.addr,e)}function Ag(n,t){const e=lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Rg(n,t){const e=lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Cg(n,t){const e=lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Pg(n,t){n.uniform1iv(this.addr,t)}function Lg(n,t){n.uniform2iv(this.addr,t)}function Dg(n,t){n.uniform3iv(this.addr,t)}function Ig(n,t){n.uniform4iv(this.addr,t)}function Ug(n,t){n.uniform1uiv(this.addr,t)}function Ng(n,t){n.uniform2uiv(this.addr,t)}function Og(n,t){n.uniform3uiv(this.addr,t)}function Fg(n,t){n.uniform4uiv(this.addr,t)}function Bg(n,t,e){const i=this.cache,s=t.length,r=to(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Fu,r[a])}function zg(n,t,e){const i=this.cache,s=t.length,r=to(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zu,r[a])}function Hg(n,t,e){const i=this.cache,s=t.length,r=to(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Hu,r[a])}function kg(n,t,e){const i=this.cache,s=t.length,r=to(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bu,r[a])}function Gg(n){switch(n){case 5126:return bg;case 35664:return Eg;case 35665:return wg;case 35666:return Tg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ig;case 5125:return Ug;case 36294:return Ng;case 36295:return Og;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return kg}}class Vg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sg(e.type)}}class Wg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gg(e.type)}}class Xg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const Ho=/(\w+)(\])?(\[|\.)?/g;function Lh(n,t){n.seq.push(t),n.map[t.id]=t}function Yg(n,t,e){const i=n.name,s=i.length;for(Ho.lastIndex=0;;){const r=Ho.exec(i),a=Ho.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Lh(e,c===void 0?new Vg(o,n,t):new Wg(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Xg(o),Lh(e,h)),e=h}}}class Ha{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Yg(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Dh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const qg=37297;let jg=0;function Kg(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Ih=new Zt;function Zg(n){ie._getMatrix(Ih,ie.workingColorSpace,n);const t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case Wa:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Uh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Kg(n.getShaderSource(t),o)}else return r}function $g(n,t){const e=Zg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jg(n,t){let e;switch(t){case Od:e="Linear";break;case Fd:e="Reinhard";break;case Bd:e="Cineon";break;case zd:e="ACESFilmic";break;case kd:e="AgX";break;case Gd:e="Neutral";break;case Hd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Aa=new q;function Qg(){ie.getLuminanceCoefficients(Aa);const n=Aa.x.toFixed(4),t=Aa.y.toFixed(4),e=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function e_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function n_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Lr(n){return n!==""}function Nh(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Oh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(n){return n.replace(i_,r_)}const s_=new Map;function r_(n,t){let e=$t[t];if(e===void 0){const i=s_.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hl(e)}const a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(n){return n.replace(a_,o_)}function o_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function l_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===cu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===tc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function c_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case Qs:t="ENVMAP_TYPE_CUBE";break;case Ja:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Qs&&(t="ENVMAP_MODE_REFRACTION"),t}function u_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ec:t="ENVMAP_BLENDING_MULTIPLY";break;case Ud:t="ENVMAP_BLENDING_MIX";break;case Nd:t="ENVMAP_BLENDING_ADD";break}return t}function f_(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function d_(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=l_(e),c=c_(e),u=h_(e),h=u_(e),p=f_(e),m=t_(e),_=e_(r),v=s.createProgram();let d,f,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Lr).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Lr).join(`
`),f.length>0&&(f+=`
`)):(d=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),f=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?$t.tonemapping_pars_fragment:"",e.toneMapping!==Li?Jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,$g("linearToOutputTexel",e.outputColorSpace),Qg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),a=Hl(a),a=Nh(a,e),a=Oh(a,e),o=Hl(o),o=Nh(o,e),o=Oh(o,e),a=Fh(a),o=Fh(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",e.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=x+d+a,M=x+f+o,T=Dh(s,s.VERTEX_SHADER,b),P=Dh(s,s.FRAGMENT_SHADER,M);s.attachShader(v,T),s.attachShader(v,P),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(F){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(v)||"",Y=s.getShaderInfoLog(T)||"",st=s.getShaderInfoLog(P)||"",K=B.trim(),Z=Y.trim(),ot=st.trim();let et=!0,pt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(et=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,T,P);else{const gt=Uh(s,T,"vertex"),xt=Uh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+K+`
`+gt+`
`+xt)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Z===""||ot==="")&&(pt=!1);pt&&(F.diagnostics={runnable:et,programLog:K,vertexShader:{log:Z,prefix:d},fragmentShader:{log:ot,prefix:f}})}s.deleteShader(T),s.deleteShader(P),I=new Ha(s,v),E=n_(s,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,qg)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=P,this}let p_=0;class m_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new g_(t),e.set(t,i)),i}}class g_{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}}function __(n,t,e,i,s,r,a){const o=new dc,l=new m_,c=new Set,u=[],h=s.logarithmicDepthBuffer,p=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function d(E,w,F,B,Y){const st=B.fog,K=Y.geometry,Z=E.isMeshStandardMaterial?B.environment:null,ot=(E.isMeshStandardMaterial?e:t).get(E.envMap||Z),et=ot&&ot.mapping===Ja?ot.image.height:null,pt=_[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const gt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,xt=gt!==void 0?gt.length:0;let Rt=0;K.morphAttributes.position!==void 0&&(Rt=1),K.morphAttributes.normal!==void 0&&(Rt=2),K.morphAttributes.color!==void 0&&(Rt=3);let Dt,vt,G,D;if(pt){const se=Gn[pt];Dt=se.vertexShader,vt=se.fragmentShader}else Dt=E.vertexShader,vt=E.fragmentShader,l.update(E),G=l.getVertexShaderID(E),D=l.getFragmentShaderID(E);const H=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),N=Y.isInstancedMesh===!0,V=Y.isBatchedMesh===!0,R=!!E.map,S=!!E.matcap,g=!!ot,U=!!E.aoMap,z=!!E.lightMap,j=!!E.bumpMap,$=!!E.normalMap,at=!!E.displacementMap,O=!!E.emissiveMap,J=!!E.metalnessMap,lt=!!E.roughnessMap,dt=E.anisotropy>0,C=E.clearcoat>0,y=E.dispersion>0,W=E.iridescence>0,Q=E.sheen>0,ct=E.transmission>0,k=dt&&!!E.anisotropyMap,nt=C&&!!E.clearcoatMap,ht=C&&!!E.clearcoatNormalMap,Mt=C&&!!E.clearcoatRoughnessMap,St=W&&!!E.iridescenceMap,mt=W&&!!E.iridescenceThicknessMap,Tt=Q&&!!E.sheenColorMap,Vt=Q&&!!E.sheenRoughnessMap,Bt=!!E.specularMap,Ct=!!E.specularColorMap,Xt=!!E.specularIntensityMap,X=ct&&!!E.transmissionMap,bt=ct&&!!E.thicknessMap,wt=!!E.gradientMap,It=!!E.alphaMap,yt=E.alphaTest>0,_t=!!E.alphaHash,Ft=!!E.extensions;let jt=Li;E.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(jt=n.toneMapping);const fe={shaderID:pt,shaderType:E.type,shaderName:E.name,vertexShader:Dt,fragmentShader:vt,defines:E.defines,customVertexShaderID:G,customFragmentShaderID:D,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:V,batchingColor:V&&Y._colorsTexture!==null,instancing:N,instancingColor:N&&Y.instanceColor!==null,instancingMorph:N&&Y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:er,alphaToCoverage:!!E.alphaToCoverage,map:R,matcap:S,envMap:g,envMapMode:g&&ot.mapping,envMapCubeUVHeight:et,aoMap:U,lightMap:z,bumpMap:j,normalMap:$,displacementMap:p&&at,emissiveMap:O,normalMapObjectSpace:$&&E.normalMapType===Yd,normalMapTangentSpace:$&&E.normalMapType===lc,metalnessMap:J,roughnessMap:lt,anisotropy:dt,anisotropyMap:k,clearcoat:C,clearcoatMap:nt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Mt,dispersion:y,iridescence:W,iridescenceMap:St,iridescenceThicknessMap:mt,sheen:Q,sheenColorMap:Tt,sheenRoughnessMap:Vt,specularMap:Bt,specularColorMap:Ct,specularIntensityMap:Xt,transmission:ct,transmissionMap:X,thicknessMap:bt,gradientMap:wt,opaque:E.transparent===!1&&E.blending===qs&&E.alphaToCoverage===!1,alphaMap:It,alphaTest:yt,alphaHash:_t,combine:E.combine,mapUv:R&&v(E.map.channel),aoMapUv:U&&v(E.aoMap.channel),lightMapUv:z&&v(E.lightMap.channel),bumpMapUv:j&&v(E.bumpMap.channel),normalMapUv:$&&v(E.normalMap.channel),displacementMapUv:at&&v(E.displacementMap.channel),emissiveMapUv:O&&v(E.emissiveMap.channel),metalnessMapUv:J&&v(E.metalnessMap.channel),roughnessMapUv:lt&&v(E.roughnessMap.channel),anisotropyMapUv:k&&v(E.anisotropyMap.channel),clearcoatMapUv:nt&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:ht&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&v(E.sheenRoughnessMap.channel),specularMapUv:Bt&&v(E.specularMap.channel),specularColorMapUv:Ct&&v(E.specularColorMap.channel),specularIntensityMapUv:Xt&&v(E.specularIntensityMap.channel),transmissionMapUv:X&&v(E.transmissionMap.channel),thicknessMapUv:bt&&v(E.thicknessMap.channel),alphaMapUv:It&&v(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&($||dt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!K.attributes.uv&&(R||It),fog:!!st,useFog:E.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:rt,skinning:Y.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Rt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:jt,decodeVideoTexture:R&&E.map.isVideoTexture===!0&&ie.getTransfer(E.map.colorSpace)===le,decodeVideoTextureEmissive:O&&E.emissiveMap.isVideoTexture===!0&&ie.getTransfer(E.emissiveMap.colorSpace)===le,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Sn,flipSided:E.side===rn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ft&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&E.extensions.multiDraw===!0||V)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function f(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const F in E.defines)w.push(F),w.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(x(w,E),b(w,E),w.push(n.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function x(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function b(E,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),E.push(o.mask)}function M(E){const w=_[E.type];let F;if(w){const B=Gn[w];F=Op.clone(B.uniforms)}else F=E.uniforms;return F}function T(E,w){let F;for(let B=0,Y=u.length;B<Y;B++){const st=u[B];if(st.cacheKey===w){F=st,++F.usedTimes;break}}return F===void 0&&(F=new d_(n,w,E,r),u.push(F)),F}function P(E){if(--E.usedTimes===0){const w=u.indexOf(E);u[w]=u[u.length-1],u.pop(),E.destroy()}}function A(E){l.remove(E)}function I(){l.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:M,acquireProgram:T,releaseProgram:P,releaseShaderCache:A,programs:u,dispose:I}}function v_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function x_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function zh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hh(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h,p,m,_,v,d){let f=n[t];return f===void 0?(f={id:h.id,object:h,geometry:p,material:m,groupOrder:_,renderOrder:h.renderOrder,z:v,group:d},n[t]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=m,f.groupOrder=_,f.renderOrder=h.renderOrder,f.z=v,f.group=d),t++,f}function o(h,p,m,_,v,d){const f=a(h,p,m,_,v,d);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(h,p,m,_,v,d){const f=a(h,p,m,_,v,d);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(h,p){e.length>1&&e.sort(h||x_),i.length>1&&i.sort(p||zh),s.length>1&&s.sort(p||zh)}function u(){for(let h=t,p=n.length;h<p;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function M_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Hh,n.set(i,[a])):s>=r.length?(a=new Hh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function y_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new Qt};break;case"SpotLight":e={position:new q,direction:new q,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function S_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let b_=0;function E_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function w_(n){const t=new y_,e=S_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const s=new q,r=new _e,a=new _e;function o(c){let u=0,h=0,p=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,_=0,v=0,d=0,f=0,x=0,b=0,M=0,T=0,P=0,A=0;c.sort(E_);for(let E=0,w=c.length;E<w;E++){const F=c[E],B=F.color,Y=F.intensity,st=F.distance,K=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=B.r*Y,h+=B.g*Y,p+=B.b*Y;else if(F.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(F.sh.coefficients[Z],Y);A++}else if(F.isDirectionalLight){const Z=t.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ot=F.shadow,et=e.get(F);et.shadowIntensity=ot.intensity,et.shadowBias=ot.bias,et.shadowNormalBias=ot.normalBias,et.shadowRadius=ot.radius,et.shadowMapSize=ot.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=F.shadow.matrix,x++}i.directional[m]=Z,m++}else if(F.isSpotLight){const Z=t.get(F);Z.position.setFromMatrixPosition(F.matrixWorld),Z.color.copy(B).multiplyScalar(Y),Z.distance=st,Z.coneCos=Math.cos(F.angle),Z.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Z.decay=F.decay,i.spot[v]=Z;const ot=F.shadow;if(F.map&&(i.spotLightMap[T]=F.map,T++,ot.updateMatrices(F),F.castShadow&&P++),i.spotLightMatrix[v]=ot.matrix,F.castShadow){const et=e.get(F);et.shadowIntensity=ot.intensity,et.shadowBias=ot.bias,et.shadowNormalBias=ot.normalBias,et.shadowRadius=ot.radius,et.shadowMapSize=ot.mapSize,i.spotShadow[v]=et,i.spotShadowMap[v]=K,M++}v++}else if(F.isRectAreaLight){const Z=t.get(F);Z.color.copy(B).multiplyScalar(Y),Z.halfWidth.set(F.width*.5,0,0),Z.halfHeight.set(0,F.height*.5,0),i.rectArea[d]=Z,d++}else if(F.isPointLight){const Z=t.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),Z.distance=F.distance,Z.decay=F.decay,F.castShadow){const ot=F.shadow,et=e.get(F);et.shadowIntensity=ot.intensity,et.shadowBias=ot.bias,et.shadowNormalBias=ot.normalBias,et.shadowRadius=ot.radius,et.shadowMapSize=ot.mapSize,et.shadowCameraNear=ot.camera.near,et.shadowCameraFar=ot.camera.far,i.pointShadow[_]=et,i.pointShadowMap[_]=K,i.pointShadowMatrix[_]=F.shadow.matrix,b++}i.point[_]=Z,_++}else if(F.isHemisphereLight){const Z=t.get(F);Z.skyColor.copy(F.color).multiplyScalar(Y),Z.groundColor.copy(F.groundColor).multiplyScalar(Y),i.hemi[f]=Z,f++}}d>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;const I=i.hash;(I.directionalLength!==m||I.pointLength!==_||I.spotLength!==v||I.rectAreaLength!==d||I.hemiLength!==f||I.numDirectionalShadows!==x||I.numPointShadows!==b||I.numSpotShadows!==M||I.numSpotMaps!==T||I.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=d,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,I.directionalLength=m,I.pointLength=_,I.spotLength=v,I.rectAreaLength=d,I.hemiLength=f,I.numDirectionalShadows=x,I.numPointShadows=b,I.numSpotShadows=M,I.numSpotMaps=T,I.numLightProbes=A,i.version=b_++)}function l(c,u){let h=0,p=0,m=0,_=0,v=0;const d=u.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){const b=c[f];if(b.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),h++}else if(b.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),m++}else if(b.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(d),a.identity(),r.copy(b.matrixWorld),r.premultiply(d),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){const M=i.point[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(d),p++}else if(b.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(d),v++}}}return{setup:o,setupView:l,state:i}}function kh(n){const t=new w_(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function T_(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new kh(n),t.set(s,[o])):r>=a.length?(o=new kh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`;function C_(n,t,e){let i=new pc;const s=new zt,r=new zt,a=new he,o=new jp({depthPacking:Xd}),l=new Kp,c={},u=e.maxTextureSize,h={[Ii]:rn,[rn]:Ii,[Sn]:Sn},p=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:A_,fragmentShader:R_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const _=new an;_.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Fe(_,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cu;let f=this.type;this.render=function(P,A,I){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||P.length===0)return;const E=n.getRenderTarget(),w=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Pi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const Y=f!==ai&&this.type===ai,st=f===ai&&this.type!==ai;for(let K=0,Z=P.length;K<Z;K++){const ot=P[K],et=ot.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);const pt=et.getFrameExtents();if(s.multiply(pt),r.copy(et.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/pt.x),s.x=r.x*pt.x,et.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/pt.y),s.y=r.y*pt.y,et.mapSize.y=r.y)),et.map===null||Y===!0||st===!0){const xt=this.type!==ai?{minFilter:On,magFilter:On}:{};et.map!==null&&et.map.dispose(),et.map=new rs(s.x,s.y,xt),et.map.texture.name=ot.name+".shadowMap",et.camera.updateProjectionMatrix()}n.setRenderTarget(et.map),n.clear();const gt=et.getViewportCount();for(let xt=0;xt<gt;xt++){const Rt=et.getViewport(xt);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),B.viewport(a),et.updateMatrices(ot,xt),i=et.getFrustum(),M(A,I,et.camera,ot,this.type)}et.isPointLightShadow!==!0&&this.type===ai&&x(et,I),et.needsUpdate=!1}f=this.type,d.needsUpdate=!1,n.setRenderTarget(E,w,F)};function x(P,A){const I=t.update(v);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new rs(s.x,s.y)),p.uniforms.shadow_pass.value=P.map.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(A,null,I,p,v,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(A,null,I,m,v,null)}function b(P,A,I,E){let w=null;const F=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(F!==void 0)w=F;else if(w=I.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const B=w.uuid,Y=A.uuid;let st=c[B];st===void 0&&(st={},c[B]=st);let K=st[Y];K===void 0&&(K=w.clone(),st[Y]=K,A.addEventListener("dispose",T)),w=K}if(w.visible=A.visible,w.wireframe=A.wireframe,E===ai?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:h[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const B=n.properties.get(w);B.light=I}return w}function M(P,A,I,E,w){if(P.visible===!1)return;if(P.layers.test(A.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&w===ai)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);const Y=t.update(P),st=P.material;if(Array.isArray(st)){const K=Y.groups;for(let Z=0,ot=K.length;Z<ot;Z++){const et=K[Z],pt=st[et.materialIndex];if(pt&&pt.visible){const gt=b(P,pt,E,w);P.onBeforeShadow(n,P,A,I,Y,gt,et),n.renderBufferDirect(I,null,Y,gt,P,et),P.onAfterShadow(n,P,A,I,Y,gt,et)}}}else if(st.visible){const K=b(P,st,E,w);P.onBeforeShadow(n,P,A,I,Y,K,null),n.renderBufferDirect(I,null,Y,K,P,null),P.onAfterShadow(n,P,A,I,Y,K,null)}}const B=P.children;for(let Y=0,st=B.length;Y<st;Y++)M(B[Y],A,I,E,w)}function T(P){P.target.removeEventListener("dispose",T);for(const I in c){const E=c[I],w=P.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const P_={[Qo]:tl,[el]:sl,[nl]:rl,[$s]:il,[tl]:Qo,[sl]:el,[rl]:nl,[il]:$s};function L_(n,t){function e(){let X=!1;const bt=new he;let wt=null;const It=new he(0,0,0,0);return{setMask:function(yt){wt!==yt&&!X&&(n.colorMask(yt,yt,yt,yt),wt=yt)},setLocked:function(yt){X=yt},setClear:function(yt,_t,Ft,jt,fe){fe===!0&&(yt*=jt,_t*=jt,Ft*=jt),bt.set(yt,_t,Ft,jt),It.equals(bt)===!1&&(n.clearColor(yt,_t,Ft,jt),It.copy(bt))},reset:function(){X=!1,wt=null,It.set(-1,0,0,0)}}}function i(){let X=!1,bt=!1,wt=null,It=null,yt=null;return{setReversed:function(_t){if(bt!==_t){const Ft=t.get("EXT_clip_control");_t?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),bt=_t;const jt=yt;yt=null,this.setClear(jt)}},getReversed:function(){return bt},setTest:function(_t){_t?H(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(_t){wt!==_t&&!X&&(n.depthMask(_t),wt=_t)},setFunc:function(_t){if(bt&&(_t=P_[_t]),It!==_t){switch(_t){case Qo:n.depthFunc(n.NEVER);break;case tl:n.depthFunc(n.ALWAYS);break;case el:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case nl:n.depthFunc(n.EQUAL);break;case il:n.depthFunc(n.GEQUAL);break;case sl:n.depthFunc(n.GREATER);break;case rl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=_t}},setLocked:function(_t){X=_t},setClear:function(_t){yt!==_t&&(bt&&(_t=1-_t),n.clearDepth(_t),yt=_t)},reset:function(){X=!1,wt=null,It=null,yt=null,bt=!1}}}function s(){let X=!1,bt=null,wt=null,It=null,yt=null,_t=null,Ft=null,jt=null,fe=null;return{setTest:function(se){X||(se?H(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(se){bt!==se&&!X&&(n.stencilMask(se),bt=se)},setFunc:function(se,Zn,zn){(wt!==se||It!==Zn||yt!==zn)&&(n.stencilFunc(se,Zn,zn),wt=se,It=Zn,yt=zn)},setOp:function(se,Zn,zn){(_t!==se||Ft!==Zn||jt!==zn)&&(n.stencilOp(se,Zn,zn),_t=se,Ft=Zn,jt=zn)},setLocked:function(se){X=se},setClear:function(se){fe!==se&&(n.clearStencil(se),fe=se)},reset:function(){X=!1,bt=null,wt=null,It=null,yt=null,_t=null,Ft=null,jt=null,fe=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},p=new WeakMap,m=[],_=null,v=!1,d=null,f=null,x=null,b=null,M=null,T=null,P=null,A=new Qt(0,0,0),I=0,E=!1,w=null,F=null,B=null,Y=null,st=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,ot=0;const et=n.getParameter(n.VERSION);et.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(et)[1]),Z=ot>=1):et.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),Z=ot>=2);let pt=null,gt={};const xt=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),Dt=new he().fromArray(xt),vt=new he().fromArray(Rt);function G(X,bt,wt,It){const yt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(X,_t),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ft=0;Ft<wt;Ft++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(bt,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(bt+Ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return _t}const D={};D[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),D[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),D[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(n.DEPTH_TEST),a.setFunc($s),j(!1),$(Hc),H(n.CULL_FACE),U(Pi);function H(X){u[X]!==!0&&(n.enable(X),u[X]=!0)}function rt(X){u[X]!==!1&&(n.disable(X),u[X]=!1)}function N(X,bt){return h[X]!==bt?(n.bindFramebuffer(X,bt),h[X]=bt,X===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=bt),X===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=bt),!0):!1}function V(X,bt){let wt=m,It=!1;if(X){wt=p.get(bt),wt===void 0&&(wt=[],p.set(bt,wt));const yt=X.textures;if(wt.length!==yt.length||wt[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Ft=yt.length;_t<Ft;_t++)wt[_t]=n.COLOR_ATTACHMENT0+_t;wt.length=yt.length,It=!0}}else wt[0]!==n.BACK&&(wt[0]=n.BACK,It=!0);It&&n.drawBuffers(wt)}function R(X){return _!==X?(n.useProgram(X),_=X,!0):!1}const S={[Ki]:n.FUNC_ADD,[_d]:n.FUNC_SUBTRACT,[vd]:n.FUNC_REVERSE_SUBTRACT};S[xd]=n.MIN,S[Md]=n.MAX;const g={[yd]:n.ZERO,[Sd]:n.ONE,[bd]:n.SRC_COLOR,[$o]:n.SRC_ALPHA,[Cd]:n.SRC_ALPHA_SATURATE,[Ad]:n.DST_COLOR,[wd]:n.DST_ALPHA,[Ed]:n.ONE_MINUS_SRC_COLOR,[Jo]:n.ONE_MINUS_SRC_ALPHA,[Rd]:n.ONE_MINUS_DST_COLOR,[Td]:n.ONE_MINUS_DST_ALPHA,[Pd]:n.CONSTANT_COLOR,[Ld]:n.ONE_MINUS_CONSTANT_COLOR,[Dd]:n.CONSTANT_ALPHA,[Id]:n.ONE_MINUS_CONSTANT_ALPHA};function U(X,bt,wt,It,yt,_t,Ft,jt,fe,se){if(X===Pi){v===!0&&(rt(n.BLEND),v=!1);return}if(v===!1&&(H(n.BLEND),v=!0),X!==gd){if(X!==d||se!==E){if((f!==Ki||M!==Ki)&&(n.blendEquation(n.FUNC_ADD),f=Ki,M=Ki),se)switch(X){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Va:n.blendFunc(n.ONE,n.ONE);break;case kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Va:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}x=null,b=null,T=null,P=null,A.set(0,0,0),I=0,d=X,E=se}return}yt=yt||bt,_t=_t||wt,Ft=Ft||It,(bt!==f||yt!==M)&&(n.blendEquationSeparate(S[bt],S[yt]),f=bt,M=yt),(wt!==x||It!==b||_t!==T||Ft!==P)&&(n.blendFuncSeparate(g[wt],g[It],g[_t],g[Ft]),x=wt,b=It,T=_t,P=Ft),(jt.equals(A)===!1||fe!==I)&&(n.blendColor(jt.r,jt.g,jt.b,fe),A.copy(jt),I=fe),d=X,E=!1}function z(X,bt){X.side===Sn?rt(n.CULL_FACE):H(n.CULL_FACE);let wt=X.side===rn;bt&&(wt=!wt),j(wt),X.blending===qs&&X.transparent===!1?U(Pi):U(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);const It=X.stencilWrite;o.setTest(It),It&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),O(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(X){w!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),w=X)}function $(X){X!==pd?(H(n.CULL_FACE),X!==F&&(X===Hc?n.cullFace(n.BACK):X===md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),F=X}function at(X){X!==B&&(Z&&n.lineWidth(X),B=X)}function O(X,bt,wt){X?(H(n.POLYGON_OFFSET_FILL),(Y!==bt||st!==wt)&&(n.polygonOffset(bt,wt),Y=bt,st=wt)):rt(n.POLYGON_OFFSET_FILL)}function J(X){X?H(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function lt(X){X===void 0&&(X=n.TEXTURE0+K-1),pt!==X&&(n.activeTexture(X),pt=X)}function dt(X,bt,wt){wt===void 0&&(pt===null?wt=n.TEXTURE0+K-1:wt=pt);let It=gt[wt];It===void 0&&(It={type:void 0,texture:void 0},gt[wt]=It),(It.type!==X||It.texture!==bt)&&(pt!==wt&&(n.activeTexture(wt),pt=wt),n.bindTexture(X,bt||D[X]),It.type=X,It.texture=bt)}function C(){const X=gt[pt];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ct(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function k(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Tt(X){Dt.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),Dt.copy(X))}function Vt(X){vt.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),vt.copy(X))}function Bt(X,bt){let wt=c.get(bt);wt===void 0&&(wt=new WeakMap,c.set(bt,wt));let It=wt.get(X);It===void 0&&(It=n.getUniformBlockIndex(bt,X.name),wt.set(X,It))}function Ct(X,bt){const It=c.get(bt).get(X);l.get(bt)!==It&&(n.uniformBlockBinding(bt,It,X.__bindingPointIndex),l.set(bt,It))}function Xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},pt=null,gt={},h={},p=new WeakMap,m=[],_=null,v=!1,d=null,f=null,x=null,b=null,M=null,T=null,P=null,A=new Qt(0,0,0),I=0,E=!1,w=null,F=null,B=null,Y=null,st=null,Dt.set(0,0,n.canvas.width,n.canvas.height),vt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:rt,bindFramebuffer:N,drawBuffers:V,useProgram:R,setBlending:U,setMaterial:z,setFlipSided:j,setCullFace:$,setLineWidth:at,setPolygonOffset:O,setScissorTest:J,activeTexture:lt,bindTexture:dt,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:W,texImage2D:St,texImage3D:mt,updateUBOMapping:Bt,uniformBlockBinding:Ct,texStorage2D:ht,texStorage3D:Mt,texSubImage2D:Q,texSubImage3D:ct,compressedTexSubImage2D:k,compressedTexSubImage3D:nt,scissor:Tt,viewport:Vt,reset:Xt}}function D_(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,u=new WeakMap;let h;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,y){return m?new OffscreenCanvas(C,y):Vr("canvas")}function v(C,y,W){let Q=1;const ct=dt(C);if((ct.width>W||ct.height>W)&&(Q=W/Math.max(ct.width,ct.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const k=Math.floor(Q*ct.width),nt=Math.floor(Q*ct.height);h===void 0&&(h=_(k,nt));const ht=y?_(k,nt):h;return ht.width=k,ht.height=nt,ht.getContext("2d").drawImage(C,0,0,k,nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+k+"x"+nt+")."),ht}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),C;return C}function d(C){return C.generateMipmaps}function f(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,y,W,Q,ct=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let k=y;if(y===n.RED&&(W===n.FLOAT&&(k=n.R32F),W===n.HALF_FLOAT&&(k=n.R16F),W===n.UNSIGNED_BYTE&&(k=n.R8)),y===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(k=n.R8UI),W===n.UNSIGNED_SHORT&&(k=n.R16UI),W===n.UNSIGNED_INT&&(k=n.R32UI),W===n.BYTE&&(k=n.R8I),W===n.SHORT&&(k=n.R16I),W===n.INT&&(k=n.R32I)),y===n.RG&&(W===n.FLOAT&&(k=n.RG32F),W===n.HALF_FLOAT&&(k=n.RG16F),W===n.UNSIGNED_BYTE&&(k=n.RG8)),y===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(k=n.RG8UI),W===n.UNSIGNED_SHORT&&(k=n.RG16UI),W===n.UNSIGNED_INT&&(k=n.RG32UI),W===n.BYTE&&(k=n.RG8I),W===n.SHORT&&(k=n.RG16I),W===n.INT&&(k=n.RG32I)),y===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(k=n.RGB8UI),W===n.UNSIGNED_SHORT&&(k=n.RGB16UI),W===n.UNSIGNED_INT&&(k=n.RGB32UI),W===n.BYTE&&(k=n.RGB8I),W===n.SHORT&&(k=n.RGB16I),W===n.INT&&(k=n.RGB32I)),y===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(k=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(k=n.RGBA16UI),W===n.UNSIGNED_INT&&(k=n.RGBA32UI),W===n.BYTE&&(k=n.RGBA8I),W===n.SHORT&&(k=n.RGBA16I),W===n.INT&&(k=n.RGBA32I)),y===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(k=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(k=n.R11F_G11F_B10F)),y===n.RGBA){const nt=ct?Wa:ie.getTransfer(Q);W===n.FLOAT&&(k=n.RGBA32F),W===n.HALF_FLOAT&&(k=n.RGBA16F),W===n.UNSIGNED_BYTE&&(k=nt===le?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(k=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(k=n.RGB5_A1)}return(k===n.R16F||k===n.R32F||k===n.RG16F||k===n.RG32F||k===n.RGBA16F||k===n.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function M(C,y){let W;return C?y===null||y===is||y===zr?W=n.DEPTH24_STENCIL8:y===fi?W=n.DEPTH32F_STENCIL8:y===Br&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===is||y===zr?W=n.DEPTH_COMPONENT24:y===fi?W=n.DEPTH_COMPONENT32F:y===Br&&(W=n.DEPTH_COMPONENT16),W}function T(C,y){return d(C)===!0||C.isFramebufferTexture&&C.minFilter!==On&&C.minFilter!==Xn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function P(C){const y=C.target;y.removeEventListener("dispose",P),I(y),y.isVideoTexture&&u.delete(y)}function A(C){const y=C.target;y.removeEventListener("dispose",A),w(y)}function I(C){const y=i.get(C);if(y.__webglInit===void 0)return;const W=C.source,Q=p.get(W);if(Q){const ct=Q[y.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&E(C),Object.keys(Q).length===0&&p.delete(W)}i.remove(C)}function E(C){const y=i.get(C);n.deleteTexture(y.__webglTexture);const W=C.source,Q=p.get(W);delete Q[y.__cacheKey],a.memory.textures--}function w(C){const y=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let ct=0;ct<y.__webglFramebuffer[Q].length;ct++)n.deleteFramebuffer(y.__webglFramebuffer[Q][ct]);else n.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)n.deleteFramebuffer(y.__webglFramebuffer[Q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const W=C.textures;for(let Q=0,ct=W.length;Q<ct;Q++){const k=i.get(W[Q]);k.__webglTexture&&(n.deleteTexture(k.__webglTexture),a.memory.textures--),i.remove(W[Q])}i.remove(C)}let F=0;function B(){F=0}function Y(){const C=F;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function st(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function K(C,y){const W=i.get(C);if(C.isVideoTexture&&J(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){const Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(W,C,y);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+y)}function Z(C,y){const W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){D(W,C,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+y)}function ot(C,y){const W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){D(W,C,y);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+y)}function et(C,y){const W=i.get(C);if(C.version>0&&W.__version!==C.version){H(W,C,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+y)}const pt={[tr]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},gt={[On]:n.NEAREST,[Vd]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[oo]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},xt={[qd]:n.NEVER,[Qd]:n.ALWAYS,[jd]:n.LESS,[xu]:n.LEQUAL,[Kd]:n.EQUAL,[Jd]:n.GEQUAL,[Zd]:n.GREATER,[$d]:n.NOTEQUAL};function Rt(C,y){if(y.type===fi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Xn||y.magFilter===oo||y.magFilter===sa||y.magFilter===Ji||y.minFilter===Xn||y.minFilter===oo||y.minFilter===sa||y.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,pt[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,pt[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,pt[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,gt[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,gt[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,xt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===On||y.minFilter!==sa&&y.minFilter!==Ji||y.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Dt(C,y){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",P));const Q=y.source;let ct=p.get(Q);ct===void 0&&(ct={},p.set(Q,ct));const k=st(y);if(k!==C.__cacheKey){ct[k]===void 0&&(ct[k]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ct[k].usedTimes++;const nt=ct[C.__cacheKey];nt!==void 0&&(ct[C.__cacheKey].usedTimes--,nt.usedTimes===0&&E(y)),C.__cacheKey=k,C.__webglTexture=ct[k].texture}return W}function vt(C,y,W){return Math.floor(Math.floor(C/W)/y)}function G(C,y,W,Q){const k=C.updateRanges;if(k.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,W,Q,y.data);else{k.sort((mt,Tt)=>mt.start-Tt.start);let nt=0;for(let mt=1;mt<k.length;mt++){const Tt=k[nt],Vt=k[mt],Bt=Tt.start+Tt.count,Ct=vt(Vt.start,y.width,4),Xt=vt(Tt.start,y.width,4);Vt.start<=Bt+1&&Ct===Xt&&vt(Vt.start+Vt.count-1,y.width,4)===Ct?Tt.count=Math.max(Tt.count,Vt.start+Vt.count-Tt.start):(++nt,k[nt]=Vt)}k.length=nt+1;const ht=n.getParameter(n.UNPACK_ROW_LENGTH),Mt=n.getParameter(n.UNPACK_SKIP_PIXELS),St=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let mt=0,Tt=k.length;mt<Tt;mt++){const Vt=k[mt],Bt=Math.floor(Vt.start/4),Ct=Math.ceil(Vt.count/4),Xt=Bt%y.width,X=Math.floor(Bt/y.width),bt=Ct,wt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,X),e.texSubImage2D(n.TEXTURE_2D,0,Xt,X,bt,wt,W,Q,y.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,St)}}function D(C,y,W){let Q=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=n.TEXTURE_3D);const ct=Dt(C,y),k=y.source;e.bindTexture(Q,C.__webglTexture,n.TEXTURE0+W);const nt=i.get(k);if(k.version!==nt.__version||ct===!0){e.activeTexture(n.TEXTURE0+W);const ht=ie.getPrimaries(ie.workingColorSpace),Mt=y.colorSpace===Ri?null:ie.getPrimaries(y.colorSpace),St=y.colorSpace===Ri||ht===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let mt=v(y.image,!1,s.maxTextureSize);mt=lt(y,mt);const Tt=r.convert(y.format,y.colorSpace),Vt=r.convert(y.type);let Bt=b(y.internalFormat,Tt,Vt,y.colorSpace,y.isVideoTexture);Rt(Q,y);let Ct;const Xt=y.mipmaps,X=y.isVideoTexture!==!0,bt=nt.__version===void 0||ct===!0,wt=k.dataReady,It=T(y,mt);if(y.isDepthTexture)Bt=M(y.format===kr,y.type),bt&&(X?e.texStorage2D(n.TEXTURE_2D,1,Bt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Bt,mt.width,mt.height,0,Tt,Vt,null));else if(y.isDataTexture)if(Xt.length>0){X&&bt&&e.texStorage2D(n.TEXTURE_2D,It,Bt,Xt[0].width,Xt[0].height);for(let yt=0,_t=Xt.length;yt<_t;yt++)Ct=Xt[yt],X?wt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Ct.width,Ct.height,Tt,Vt,Ct.data):e.texImage2D(n.TEXTURE_2D,yt,Bt,Ct.width,Ct.height,0,Tt,Vt,Ct.data);y.generateMipmaps=!1}else X?(bt&&e.texStorage2D(n.TEXTURE_2D,It,Bt,mt.width,mt.height),wt&&G(y,mt,Tt,Vt)):e.texImage2D(n.TEXTURE_2D,0,Bt,mt.width,mt.height,0,Tt,Vt,mt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){X&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Bt,Xt[0].width,Xt[0].height,mt.depth);for(let yt=0,_t=Xt.length;yt<_t;yt++)if(Ct=Xt[yt],y.format!==Nn)if(Tt!==null)if(X){if(wt)if(y.layerUpdates.size>0){const Ft=_h(Ct.width,Ct.height,y.format,y.type);for(const jt of y.layerUpdates){const fe=Ct.data.subarray(jt*Ft/Ct.data.BYTES_PER_ELEMENT,(jt+1)*Ft/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,jt,Ct.width,Ct.height,1,Tt,fe)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Ct.width,Ct.height,mt.depth,Tt,Ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,yt,Bt,Ct.width,Ct.height,mt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,yt,0,0,0,Ct.width,Ct.height,mt.depth,Tt,Vt,Ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,yt,Bt,Ct.width,Ct.height,mt.depth,0,Tt,Vt,Ct.data)}else{X&&bt&&e.texStorage2D(n.TEXTURE_2D,It,Bt,Xt[0].width,Xt[0].height);for(let yt=0,_t=Xt.length;yt<_t;yt++)Ct=Xt[yt],y.format!==Nn?Tt!==null?X?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,yt,0,0,Ct.width,Ct.height,Tt,Ct.data):e.compressedTexImage2D(n.TEXTURE_2D,yt,Bt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?wt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Ct.width,Ct.height,Tt,Vt,Ct.data):e.texImage2D(n.TEXTURE_2D,yt,Bt,Ct.width,Ct.height,0,Tt,Vt,Ct.data)}else if(y.isDataArrayTexture)if(X){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Bt,mt.width,mt.height,mt.depth),wt)if(y.layerUpdates.size>0){const yt=_h(mt.width,mt.height,y.format,y.type);for(const _t of y.layerUpdates){const Ft=mt.data.subarray(_t*yt/mt.data.BYTES_PER_ELEMENT,(_t+1)*yt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_t,mt.width,mt.height,1,Tt,Vt,Ft)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Vt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,mt.width,mt.height,mt.depth,0,Tt,Vt,mt.data);else if(y.isData3DTexture)X?(bt&&e.texStorage3D(n.TEXTURE_3D,It,Bt,mt.width,mt.height,mt.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Vt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,mt.width,mt.height,mt.depth,0,Tt,Vt,mt.data);else if(y.isFramebufferTexture){if(bt)if(X)e.texStorage2D(n.TEXTURE_2D,It,Bt,mt.width,mt.height);else{let yt=mt.width,_t=mt.height;for(let Ft=0;Ft<It;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,Bt,yt,_t,0,Tt,Vt,null),yt>>=1,_t>>=1}}else if(Xt.length>0){if(X&&bt){const yt=dt(Xt[0]);e.texStorage2D(n.TEXTURE_2D,It,Bt,yt.width,yt.height)}for(let yt=0,_t=Xt.length;yt<_t;yt++)Ct=Xt[yt],X?wt&&e.texSubImage2D(n.TEXTURE_2D,yt,0,0,Tt,Vt,Ct):e.texImage2D(n.TEXTURE_2D,yt,Bt,Tt,Vt,Ct);y.generateMipmaps=!1}else if(X){if(bt){const yt=dt(mt);e.texStorage2D(n.TEXTURE_2D,It,Bt,yt.width,yt.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Vt,mt)}else e.texImage2D(n.TEXTURE_2D,0,Bt,Tt,Vt,mt);d(y)&&f(Q),nt.__version=k.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function H(C,y,W){if(y.image.length!==6)return;const Q=Dt(C,y),ct=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+W);const k=i.get(ct);if(ct.version!==k.__version||Q===!0){e.activeTexture(n.TEXTURE0+W);const nt=ie.getPrimaries(ie.workingColorSpace),ht=y.colorSpace===Ri?null:ie.getPrimaries(y.colorSpace),Mt=y.colorSpace===Ri||nt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const St=y.isCompressedTexture||y.image[0].isCompressedTexture,mt=y.image[0]&&y.image[0].isDataTexture,Tt=[];for(let _t=0;_t<6;_t++)!St&&!mt?Tt[_t]=v(y.image[_t],!0,s.maxCubemapSize):Tt[_t]=mt?y.image[_t].image:y.image[_t],Tt[_t]=lt(y,Tt[_t]);const Vt=Tt[0],Bt=r.convert(y.format,y.colorSpace),Ct=r.convert(y.type),Xt=b(y.internalFormat,Bt,Ct,y.colorSpace),X=y.isVideoTexture!==!0,bt=k.__version===void 0||Q===!0,wt=ct.dataReady;let It=T(y,Vt);Rt(n.TEXTURE_CUBE_MAP,y);let yt;if(St){X&&bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Xt,Vt.width,Vt.height);for(let _t=0;_t<6;_t++){yt=Tt[_t].mipmaps;for(let Ft=0;Ft<yt.length;Ft++){const jt=yt[Ft];y.format!==Nn?Bt!==null?X?wt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft,0,0,jt.width,jt.height,Bt,jt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft,Xt,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft,0,0,jt.width,jt.height,Bt,Ct,jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft,Xt,jt.width,jt.height,0,Bt,Ct,jt.data)}}}else{if(yt=y.mipmaps,X&&bt){yt.length>0&&It++;const _t=dt(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Xt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(mt){X?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Tt[_t].width,Tt[_t].height,Bt,Ct,Tt[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Xt,Tt[_t].width,Tt[_t].height,0,Bt,Ct,Tt[_t].data);for(let Ft=0;Ft<yt.length;Ft++){const fe=yt[Ft].image[_t].image;X?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft+1,0,0,fe.width,fe.height,Bt,Ct,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft+1,Xt,fe.width,fe.height,0,Bt,Ct,fe.data)}}else{X?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Bt,Ct,Tt[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Xt,Bt,Ct,Tt[_t]);for(let Ft=0;Ft<yt.length;Ft++){const jt=yt[Ft];X?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft+1,0,0,Bt,Ct,jt.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ft+1,Xt,Bt,Ct,jt.image[_t])}}}d(y)&&f(n.TEXTURE_CUBE_MAP),k.__version=ct.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function rt(C,y,W,Q,ct,k){const nt=r.convert(W.format,W.colorSpace),ht=r.convert(W.type),Mt=b(W.internalFormat,nt,ht,W.colorSpace),St=i.get(y),mt=i.get(W);if(mt.__renderTarget=y,!St.__hasExternalTextures){const Tt=Math.max(1,y.width>>k),Vt=Math.max(1,y.height>>k);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,k,Mt,Tt,Vt,y.depth,0,nt,ht,null):e.texImage2D(ct,k,Mt,Tt,Vt,0,nt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),O(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ct,mt.__webglTexture,0,at(y)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ct,mt.__webglTexture,k),e.bindFramebuffer(n.FRAMEBUFFER,null)}function N(C,y,W){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){const Q=y.depthTexture,ct=Q&&Q.isDepthTexture?Q.type:null,k=M(y.stencilBuffer,ct),nt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=at(y);O(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,k,y.width,y.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,k,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,k,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,C)}else{const Q=y.textures;for(let ct=0;ct<Q.length;ct++){const k=Q[ct],nt=r.convert(k.format,k.colorSpace),ht=r.convert(k.type),Mt=b(k.internalFormat,nt,ht,k.colorSpace),St=at(y);W&&O(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,St,Mt,y.width,y.height):O(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St,Mt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function V(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const ct=Q.__webglTexture,k=at(y);if(y.depthTexture.format===Hr)O(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0);else if(y.depthTexture.format===kr)O(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0,k):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function R(C){const y=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const Q=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){const ct=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",ct)};Q.addEventListener("dispose",ct),y.__depthDisposeCallback=ct}y.__boundDepthTexture=Q}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const Q=C.texture.mipmaps;Q&&Q.length>0?V(y.__webglFramebuffer[0],C):V(y.__webglFramebuffer,C)}else if(W){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=n.createRenderbuffer(),N(y.__webglDepthbuffer[Q],C,!1);else{const ct=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=y.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,k)}}else{const Q=C.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),N(y.__webglDepthbuffer,C,!1);else{const ct=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,k)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function S(C,y,W){const Q=i.get(C);y!==void 0&&rt(Q.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&R(C)}function g(C){const y=C.texture,W=i.get(C),Q=i.get(y);C.addEventListener("dispose",A);const ct=C.textures,k=C.isWebGLCubeRenderTarget===!0,nt=ct.length>1;if(nt||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=y.version,a.memory.textures++),k){W.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer[ht]=[];for(let Mt=0;Mt<y.mipmaps.length;Mt++)W.__webglFramebuffer[ht][Mt]=n.createFramebuffer()}else W.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){W.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)W.__webglFramebuffer[ht]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(nt)for(let ht=0,Mt=ct.length;ht<Mt;ht++){const St=i.get(ct[ht]);St.__webglTexture===void 0&&(St.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&O(C)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ht=0;ht<ct.length;ht++){const Mt=ct[ht];W.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ht]);const St=r.convert(Mt.format,Mt.colorSpace),mt=r.convert(Mt.type),Tt=b(Mt.internalFormat,St,mt,Mt.colorSpace,C.isXRRenderTarget===!0),Vt=at(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Tt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,W.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),N(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(k){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Rt(n.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)rt(W.__webglFramebuffer[ht][Mt],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Mt);else rt(W.__webglFramebuffer[ht],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);d(y)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){for(let ht=0,Mt=ct.length;ht<Mt;ht++){const St=ct[ht],mt=i.get(St);let Tt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Tt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Tt,mt.__webglTexture),Rt(Tt,St),rt(W.__webglFramebuffer,C,St,n.COLOR_ATTACHMENT0+ht,Tt,0),d(St)&&f(Tt)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,Q.__webglTexture),Rt(ht,y),y.mipmaps&&y.mipmaps.length>0)for(let Mt=0;Mt<y.mipmaps.length;Mt++)rt(W.__webglFramebuffer[Mt],C,y,n.COLOR_ATTACHMENT0,ht,Mt);else rt(W.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,ht,0);d(y)&&f(ht),e.unbindTexture()}C.depthBuffer&&R(C)}function U(C){const y=C.textures;for(let W=0,Q=y.length;W<Q;W++){const ct=y[W];if(d(ct)){const k=x(C),nt=i.get(ct).__webglTexture;e.bindTexture(k,nt),f(k),e.unbindTexture()}}}const z=[],j=[];function $(C){if(C.samples>0){if(O(C)===!1){const y=C.textures,W=C.width,Q=C.height;let ct=n.COLOR_BUFFER_BIT;const k=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=i.get(C),ht=y.length>1;if(ht)for(let St=0;St<y.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer);const Mt=C.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let St=0;St<y.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,nt.__webglColorRenderbuffer[St]);const mt=i.get(y[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,W,Q,0,0,W,Q,ct,n.NEAREST),l===!0&&(z.length=0,j.length=0,z.push(n.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(z.push(k),j.push(k),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,j)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,z))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let St=0;St<y.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,nt.__webglColorRenderbuffer[St]);const mt=i.get(y[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,mt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function at(C){return Math.min(s.maxSamples,C.samples)}function O(C){const y=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function J(C){const y=a.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function lt(C,y){const W=C.colorSpace,Q=C.format,ct=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==er&&W!==Ri&&(ie.getTransfer(W)===le?(Q!==Nn||ct!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),y}function dt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=B,this.setTexture2D=K,this.setTexture2DArray=Z,this.setTexture3D=ot,this.setTextureCube=et,this.rebindTextures=S,this.setupRenderTarget=g,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=R,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=O}function I_(n,t){function e(i,s=Ri){let r;const a=ie.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===du)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uu)return n.BYTE;if(i===fu)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===nc)return n.INT;if(i===is)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===$r)return n.HALF_FLOAT;if(i===mu)return n.ALPHA;if(i===gu)return n.RGB;if(i===Nn)return n.RGBA;if(i===Hr)return n.DEPTH_COMPONENT;if(i===kr)return n.DEPTH_STENCIL;if(i===_u)return n.RED;if(i===rc)return n.RED_INTEGER;if(i===vu)return n.RG;if(i===ac)return n.RG_INTEGER;if(i===oc)return n.RGBA_INTEGER;if(i===Oa||i===Fa||i===Ba||i===za)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cl||i===hl||i===ul||i===fl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dl||i===pl||i===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dl||i===pl)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ml)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gl||i===_l||i===vl||i===xl||i===Ml||i===yl||i===Sl||i===bl||i===El||i===wl||i===Tl||i===Al||i===Rl||i===Cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_l)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===El)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Al)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cl)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===Ll||i===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Pl)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===Ul||i===Nl||i===Ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`;class O_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Du(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new gi({vertexShader:U_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new ds(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class F_ extends hs{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,p=null,m=null,_=null;const v=typeof XRWebGLBinding<"u",d=new O_,f={},x=e.getContextAttributes();let b=null,M=null;const T=[],P=[],A=new zt;let I=null;const E=new fn;E.viewport=new he;const w=new fn;w.viewport=new he;const F=[E,w],B=new nm;let Y=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let H=T[D];return H===void 0&&(H=new Co,T[D]=H),H.getTargetRaySpace()},this.getControllerGrip=function(D){let H=T[D];return H===void 0&&(H=new Co,T[D]=H),H.getGripSpace()},this.getHand=function(D){let H=T[D];return H===void 0&&(H=new Co,T[D]=H),H.getHandSpace()};function K(D){const H=P.indexOf(D.inputSource);if(H===-1)return;const rt=T[H];rt!==void 0&&(rt.update(D.inputSource,D.frame,c||a),rt.dispatchEvent({type:D.type,data:D.inputSource}))}function Z(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ot);for(let D=0;D<T.length;D++){const H=P[D];H!==null&&(P[D]=null,T[D].disconnect(H))}Y=null,st=null,d.reset();for(const D in f)delete f[D];t.setRenderTarget(b),m=null,p=null,h=null,s=null,M=null,G.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ot),x.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,N=null,V=null;x.depth&&(V=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=x.stencil?kr:Hr,N=x.stencil?zr:is);const R={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};h=this.getBinding(),p=h.createProjectionLayer(R),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new rs(p.textureWidth,p.textureHeight,{format:Nn,type:qn,depthTexture:new Lu(p.textureWidth,p.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new rs(m.framebufferWidth,m.framebufferHeight,{format:Nn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),G.setContext(s),G.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ot(D){for(let H=0;H<D.removed.length;H++){const rt=D.removed[H],N=P.indexOf(rt);N>=0&&(P[N]=null,T[N].disconnect(rt))}for(let H=0;H<D.added.length;H++){const rt=D.added[H];let N=P.indexOf(rt);if(N===-1){for(let R=0;R<T.length;R++)if(R>=P.length){P.push(rt),N=R;break}else if(P[R]===null){P[R]=rt,N=R;break}if(N===-1)break}const V=T[N];V&&V.connect(rt)}}const et=new q,pt=new q;function gt(D,H,rt){et.setFromMatrixPosition(H.matrixWorld),pt.setFromMatrixPosition(rt.matrixWorld);const N=et.distanceTo(pt),V=H.projectionMatrix.elements,R=rt.projectionMatrix.elements,S=V[14]/(V[10]-1),g=V[14]/(V[10]+1),U=(V[9]+1)/V[5],z=(V[9]-1)/V[5],j=(V[8]-1)/V[0],$=(R[8]+1)/R[0],at=S*j,O=S*$,J=N/(-j+$),lt=J*-j;if(H.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(lt),D.translateZ(J),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),V[10]===-1)D.projectionMatrix.copy(H.projectionMatrix),D.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const dt=S+J,C=g+J,y=at-lt,W=O+(N-lt),Q=U*g/C*dt,ct=z*g/C*dt;D.projectionMatrix.makePerspective(y,W,Q,ct,dt,C),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function xt(D,H){H===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(H.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let H=D.near,rt=D.far;d.texture!==null&&(d.depthNear>0&&(H=d.depthNear),d.depthFar>0&&(rt=d.depthFar)),B.near=w.near=E.near=H,B.far=w.far=E.far=rt,(Y!==B.near||st!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),Y=B.near,st=B.far),B.layers.mask=D.layers.mask|6,E.layers.mask=B.layers.mask&3,w.layers.mask=B.layers.mask&5;const N=D.parent,V=B.cameras;xt(B,N);for(let R=0;R<V.length;R++)xt(V[R],N);V.length===2?gt(B,E,w):B.projectionMatrix.copy(E.projectionMatrix),Rt(D,B,N)};function Rt(D,H,rt){rt===null?D.matrix.copy(H.matrixWorld):(D.matrix.copy(rt.matrixWorld),D.matrix.invert(),D.matrix.multiply(H.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(H.projectionMatrix),D.projectionMatrixInverse.copy(H.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Gr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(D){l=D,p!==null&&(p.fixedFoveation=D),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=D)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(B)},this.getCameraTexture=function(D){return f[D]};let Dt=null;function vt(D,H){if(u=H.getViewerPose(c||a),_=H,u!==null){const rt=u.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let N=!1;rt.length!==B.cameras.length&&(B.cameras.length=0,N=!0);for(let g=0;g<rt.length;g++){const U=rt[g];let z=null;if(m!==null)z=m.getViewport(U);else{const $=h.getViewSubImage(p,U);z=$.viewport,g===0&&(t.setRenderTargetTextures(M,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(M))}let j=F[g];j===void 0&&(j=new fn,j.layers.enable(g),j.viewport=new he,F[g]=j),j.matrix.fromArray(U.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(U.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(z.x,z.y,z.width,z.height),g===0&&(B.matrix.copy(j.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),N===!0&&B.cameras.push(j)}const V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const g=h.getDepthInformation(rt[0]);g&&g.isValid&&g.texture&&d.init(g,s.renderState)}if(V&&V.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let g=0;g<rt.length;g++){const U=rt[g].camera;if(U){let z=f[U];z||(z=new Du,f[U]=z);const j=h.getCameraImage(U);z.sourceTexture=j}}}}for(let rt=0;rt<T.length;rt++){const N=P[rt],V=T[rt];N!==null&&V!==void 0&&V.update(N,H,c||a)}Dt&&Dt(D,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),_=null}const G=new Ou;G.setAnimationLoop(vt),this.setAnimationLoop=function(D){Dt=D},this.dispose=function(){}}}const Yi=new Fn,B_=new _e;function z_(n,t){function e(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,wu(n)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,x,b,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(d,f):f.isMeshToonMaterial?(r(d,f),h(d,f)):f.isMeshPhongMaterial?(r(d,f),u(d,f)):f.isMeshStandardMaterial?(r(d,f),p(d,f),f.isMeshPhysicalMaterial&&m(d,f,M)):f.isMeshMatcapMaterial?(r(d,f),_(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),v(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&o(d,f)):f.isPointsMaterial?l(d,f,x,b):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,e(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,e(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===rn&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,e(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===rn&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,e(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,e(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);const x=t.get(f),b=x.envMap,M=x.envMapRotation;b&&(d.envMap.value=b,Yi.copy(M),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),d.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(Yi)),d.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,e(f.map,d.mapTransform))}function o(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,x,b){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*x,d.scale.value=b*.5,f.map&&(d.map.value=f.map,e(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,e(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,e(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function u(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function h(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function p(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function m(d,f,x){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===rn&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,f){f.matcap&&(d.matcap.value=f.matcap)}function v(d,f){const x=t.get(f).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function H_(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){const M=b.program;i.uniformBlockBinding(x,M)}function c(x,b){let M=s[x.id];M===void 0&&(_(x),M=u(x),s[x.id]=M,x.addEventListener("dispose",d));const T=b.program;i.updateUBOMapping(x,T);const P=t.render.frame;r[x.id]!==P&&(p(x),r[x.id]=P)}function u(x){const b=h();x.__bindingPointIndex=b;const M=n.createBuffer(),T=x.__size,P=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,T,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){const b=s[x.id],M=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let P=0,A=M.length;P<A;P++){const I=Array.isArray(M[P])?M[P]:[M[P]];for(let E=0,w=I.length;E<w;E++){const F=I[E];if(m(F,P,E,T)===!0){const B=F.__offset,Y=Array.isArray(F.value)?F.value:[F.value];let st=0;for(let K=0;K<Y.length;K++){const Z=Y[K],ot=v(Z);typeof Z=="number"||typeof Z=="boolean"?(F.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,B+st,F.__data)):Z.isMatrix3?(F.__data[0]=Z.elements[0],F.__data[1]=Z.elements[1],F.__data[2]=Z.elements[2],F.__data[3]=0,F.__data[4]=Z.elements[3],F.__data[5]=Z.elements[4],F.__data[6]=Z.elements[5],F.__data[7]=0,F.__data[8]=Z.elements[6],F.__data[9]=Z.elements[7],F.__data[10]=Z.elements[8],F.__data[11]=0):(Z.toArray(F.__data,st),st+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,b,M,T){const P=x.value,A=b+"_"+M;if(T[A]===void 0)return typeof P=="number"||typeof P=="boolean"?T[A]=P:T[A]=P.clone(),!0;{const I=T[A];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return T[A]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function _(x){const b=x.uniforms;let M=0;const T=16;for(let A=0,I=b.length;A<I;A++){const E=Array.isArray(b[A])?b[A]:[b[A]];for(let w=0,F=E.length;w<F;w++){const B=E[w],Y=Array.isArray(B.value)?B.value:[B.value];for(let st=0,K=Y.length;st<K;st++){const Z=Y[st],ot=v(Z),et=M%T,pt=et%ot.boundary,gt=et+pt;M+=pt,gt!==0&&T-gt<ot.storage&&(M+=T-gt),B.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=ot.storage}}}const P=M%T;return P>0&&(M+=T-P),x.__size=M,x.__cache={},this}function v(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function d(x){const b=x.target;b.removeEventListener("dispose",d);const M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(const x in s)n.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class ku{constructor(t={}){const{canvas:e=gp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),v=new Int32Array(4);let d=null,f=null;const x=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let T=!1;this._outputColorSpace=Qe;let P=0,A=0,I=null,E=-1,w=null;const F=new he,B=new he;let Y=null;const st=new Qt(0);let K=0,Z=e.width,ot=e.height,et=1,pt=null,gt=null;const xt=new he(0,0,Z,ot),Rt=new he(0,0,Z,ot);let Dt=!1;const vt=new pc;let G=!1,D=!1;const H=new _e,rt=new q,N=new he,V={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let R=!1;function S(){return I===null?et:1}let g=i;function U(L,tt){return e.getContext(L,tt)}try{const L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ql}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",yt,!1),g===null){const tt="webgl2";if(g=U(tt,L),g===null)throw U(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let z,j,$,at,O,J,lt,dt,C,y,W,Q,ct,k,nt,ht,Mt,St,mt,Tt,Vt,Bt,Ct,Xt;function X(){z=new $1(g),z.init(),Bt=new I_(g,z),j=new W1(g,z,t,Bt),$=new L_(g,z),j.reversedDepthBuffer&&p&&$.buffers.depth.setReversed(!0),at=new tg(g),O=new v_,J=new D_(g,z,$,O,j,Bt,at),lt=new Y1(M),dt=new Z1(M),C=new am(g),Ct=new G1(g,C),y=new J1(g,C,at,Ct),W=new ng(g,y,C,at),mt=new eg(g,j,J),ht=new X1(O),Q=new __(M,lt,dt,z,j,Ct,ht),ct=new z_(M,O),k=new M_,nt=new T_(z),St=new k1(M,lt,dt,$,W,m,l),Mt=new C_(M,W,j),Xt=new H_(g,at,j,$),Tt=new V1(g,z,at),Vt=new Q1(g,z,at),at.programs=Q.programs,M.capabilities=j,M.extensions=z,M.properties=O,M.renderLists=k,M.shadowMap=Mt,M.state=$,M.info=at}X();const bt=new F_(M,g);this.xr=bt,this.getContext=function(){return g},this.getContextAttributes=function(){return g.getContextAttributes()},this.forceContextLoss=function(){const L=z.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=z.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(L){L!==void 0&&(et=L,this.setSize(Z,ot,!1))},this.getSize=function(L){return L.set(Z,ot)},this.setSize=function(L,tt,ut=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=L,ot=tt,e.width=Math.floor(L*et),e.height=Math.floor(tt*et),ut===!0&&(e.style.width=L+"px",e.style.height=tt+"px"),this.setViewport(0,0,L,tt)},this.getDrawingBufferSize=function(L){return L.set(Z*et,ot*et).floor()},this.setDrawingBufferSize=function(L,tt,ut){Z=L,ot=tt,et=ut,e.width=Math.floor(L*ut),e.height=Math.floor(tt*ut),this.setViewport(0,0,L,tt)},this.getCurrentViewport=function(L){return L.copy(F)},this.getViewport=function(L){return L.copy(xt)},this.setViewport=function(L,tt,ut,ft){L.isVector4?xt.set(L.x,L.y,L.z,L.w):xt.set(L,tt,ut,ft),$.viewport(F.copy(xt).multiplyScalar(et).round())},this.getScissor=function(L){return L.copy(Rt)},this.setScissor=function(L,tt,ut,ft){L.isVector4?Rt.set(L.x,L.y,L.z,L.w):Rt.set(L,tt,ut,ft),$.scissor(B.copy(Rt).multiplyScalar(et).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(L){$.setScissorTest(Dt=L)},this.setOpaqueSort=function(L){pt=L},this.setTransparentSort=function(L){gt=L},this.getClearColor=function(L){return L.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(L=!0,tt=!0,ut=!0){let ft=0;if(L){let it=!1;if(I!==null){const Et=I.texture.format;it=Et===oc||Et===ac||Et===rc}if(it){const Et=I.texture.type,Lt=Et===qn||Et===is||Et===Br||Et===zr||Et===ic||Et===sc,Ot=St.getClearColor(),Ut=St.getClearAlpha(),Wt=Ot.r,Yt=Ot.g,Ht=Ot.b;Lt?(_[0]=Wt,_[1]=Yt,_[2]=Ht,_[3]=Ut,g.clearBufferuiv(g.COLOR,0,_)):(v[0]=Wt,v[1]=Yt,v[2]=Ht,v[3]=Ut,g.clearBufferiv(g.COLOR,0,v))}else ft|=g.COLOR_BUFFER_BIT}tt&&(ft|=g.DEPTH_BUFFER_BIT),ut&&(ft|=g.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),g.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),St.dispose(),k.dispose(),nt.dispose(),O.dispose(),lt.dispose(),dt.dispose(),W.dispose(),Ct.dispose(),Xt.dispose(),Q.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",zn),bt.removeEventListener("sessionend",Dc),zi.stop()};function wt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const L=at.autoReset,tt=Mt.enabled,ut=Mt.autoUpdate,ft=Mt.needsUpdate,it=Mt.type;X(),at.autoReset=L,Mt.enabled=tt,Mt.autoUpdate=ut,Mt.needsUpdate=ft,Mt.type=it}function yt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function _t(L){const tt=L.target;tt.removeEventListener("dispose",_t),Ft(tt)}function Ft(L){jt(L),O.remove(L)}function jt(L){const tt=O.get(L).programs;tt!==void 0&&(tt.forEach(function(ut){Q.releaseProgram(ut)}),L.isShaderMaterial&&Q.releaseShaderCache(L))}this.renderBufferDirect=function(L,tt,ut,ft,it,Et){tt===null&&(tt=V);const Lt=it.isMesh&&it.matrixWorld.determinant()<0,Ot=af(L,tt,ut,ft,it);$.setMaterial(ft,Lt);let Ut=ut.index,Wt=1;if(ft.wireframe===!0){if(Ut=y.getWireframeAttribute(ut),Ut===void 0)return;Wt=2}const Yt=ut.drawRange,Ht=ut.attributes.position;let te=Yt.start*Wt,oe=(Yt.start+Yt.count)*Wt;Et!==null&&(te=Math.max(te,Et.start*Wt),oe=Math.min(oe,(Et.start+Et.count)*Wt)),Ut!==null?(te=Math.max(te,0),oe=Math.min(oe,Ut.count)):Ht!=null&&(te=Math.max(te,0),oe=Math.min(oe,Ht.count));const Me=oe-te;if(Me<0||Me===1/0)return;Ct.setup(it,ft,Ot,ut,Ut);let pe,ue=Tt;if(Ut!==null&&(pe=C.get(Ut),ue=Vt,ue.setIndex(pe)),it.isMesh)ft.wireframe===!0?($.setLineWidth(ft.wireframeLinewidth*S()),ue.setMode(g.LINES)):ue.setMode(g.TRIANGLES);else if(it.isLine){let kt=ft.linewidth;kt===void 0&&(kt=1),$.setLineWidth(kt*S()),it.isLineSegments?ue.setMode(g.LINES):it.isLineLoop?ue.setMode(g.LINE_LOOP):ue.setMode(g.LINE_STRIP)}else it.isPoints?ue.setMode(g.POINTS):it.isSprite&&ue.setMode(g.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)Wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))ue.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{const kt=it._multiDrawStarts,ve=it._multiDrawCounts,ee=it._multiDrawCount,on=Ut?C.get(Ut).bytesPerElement:1,gs=O.get(ft).currentProgram.getUniforms();for(let ln=0;ln<ee;ln++)gs.setValue(g,"_gl_DrawID",ln),ue.render(kt[ln]/on,ve[ln])}else if(it.isInstancedMesh)ue.renderInstances(te,Me,it.count);else if(ut.isInstancedBufferGeometry){const kt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,ve=Math.min(ut.instanceCount,kt);ue.renderInstances(te,Me,ve)}else ue.render(te,Me)};function fe(L,tt,ut){L.transparent===!0&&L.side===Sn&&L.forceSinglePass===!1?(L.side=rn,L.needsUpdate=!0,ta(L,tt,ut),L.side=Ii,L.needsUpdate=!0,ta(L,tt,ut),L.side=Sn):ta(L,tt,ut)}this.compile=function(L,tt,ut=null){ut===null&&(ut=L),f=nt.get(ut),f.init(tt),b.push(f),ut.traverseVisible(function(it){it.isLight&&it.layers.test(tt.layers)&&(f.pushLight(it),it.castShadow&&f.pushShadow(it))}),L!==ut&&L.traverseVisible(function(it){it.isLight&&it.layers.test(tt.layers)&&(f.pushLight(it),it.castShadow&&f.pushShadow(it))}),f.setupLights();const ft=new Set;return L.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;const Et=it.material;if(Et)if(Array.isArray(Et))for(let Lt=0;Lt<Et.length;Lt++){const Ot=Et[Lt];fe(Ot,ut,it),ft.add(Ot)}else fe(Et,ut,it),ft.add(Et)}),f=b.pop(),ft},this.compileAsync=function(L,tt,ut=null){const ft=this.compile(L,tt,ut);return new Promise(it=>{function Et(){if(ft.forEach(function(Lt){O.get(Lt).currentProgram.isReady()&&ft.delete(Lt)}),ft.size===0){it(L);return}setTimeout(Et,10)}z.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let se=null;function Zn(L){se&&se(L)}function zn(){zi.stop()}function Dc(){zi.start()}const zi=new Ou;zi.setAnimationLoop(Zn),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(L){se=L,bt.setAnimationLoop(L),L===null?zi.stop():zi.start()},bt.addEventListener("sessionstart",zn),bt.addEventListener("sessionend",Dc),this.render=function(L,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(tt),tt=bt.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,tt,I),f=nt.get(L,b.length),f.init(tt),b.push(f),H.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),vt.setFromProjectionMatrix(H,Yn,tt.reversedDepth),D=this.localClippingEnabled,G=ht.init(this.clippingPlanes,D),d=k.get(L,x.length),d.init(),x.push(d),bt.enabled===!0&&bt.isPresenting===!0){const Et=M.xr.getDepthSensingMesh();Et!==null&&so(Et,tt,-1/0,M.sortObjects)}so(L,tt,0,M.sortObjects),d.finish(),M.sortObjects===!0&&d.sort(pt,gt),R=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,R&&St.addToRenderList(d,L),this.info.render.frame++,G===!0&&ht.beginShadows();const ut=f.state.shadowsArray;Mt.render(ut,L,tt),G===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=d.opaque,it=d.transmissive;if(f.setupLights(),tt.isArrayCamera){const Et=tt.cameras;if(it.length>0)for(let Lt=0,Ot=Et.length;Lt<Ot;Lt++){const Ut=Et[Lt];Uc(ft,it,L,Ut)}R&&St.render(L);for(let Lt=0,Ot=Et.length;Lt<Ot;Lt++){const Ut=Et[Lt];Ic(d,L,Ut,Ut.viewport)}}else it.length>0&&Uc(ft,it,L,tt),R&&St.render(L),Ic(d,L,tt);I!==null&&A===0&&(J.updateMultisampleRenderTarget(I),J.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(M,L,tt),Ct.resetDefaultState(),E=-1,w=null,b.pop(),b.length>0?(f=b[b.length-1],G===!0&&ht.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?d=x[x.length-1]:d=null};function so(L,tt,ut,ft){if(L.visible===!1)return;if(L.layers.test(tt.layers)){if(L.isGroup)ut=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(tt);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||vt.intersectsSprite(L)){ft&&N.setFromMatrixPosition(L.matrixWorld).applyMatrix4(H);const Lt=W.update(L),Ot=L.material;Ot.visible&&d.push(L,Lt,Ot,ut,N.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||vt.intersectsObject(L))){const Lt=W.update(L),Ot=L.material;if(ft&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),N.copy(L.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),N.copy(Lt.boundingSphere.center)),N.applyMatrix4(L.matrixWorld).applyMatrix4(H)),Array.isArray(Ot)){const Ut=Lt.groups;for(let Wt=0,Yt=Ut.length;Wt<Yt;Wt++){const Ht=Ut[Wt],te=Ot[Ht.materialIndex];te&&te.visible&&d.push(L,Lt,te,ut,N.z,Ht)}}else Ot.visible&&d.push(L,Lt,Ot,ut,N.z,null)}}const Et=L.children;for(let Lt=0,Ot=Et.length;Lt<Ot;Lt++)so(Et[Lt],tt,ut,ft)}function Ic(L,tt,ut,ft){const it=L.opaque,Et=L.transmissive,Lt=L.transparent;f.setupLightsView(ut),G===!0&&ht.setGlobalState(M.clippingPlanes,ut),ft&&$.viewport(F.copy(ft)),it.length>0&&Qr(it,tt,ut),Et.length>0&&Qr(Et,tt,ut),Lt.length>0&&Qr(Lt,tt,ut),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Uc(L,tt,ut,ft){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ft.id]===void 0&&(f.state.transmissionRenderTarget[ft.id]=new rs(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?$r:qn,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const Et=f.state.transmissionRenderTarget[ft.id],Lt=ft.viewport||F;Et.setSize(Lt.z*M.transmissionResolutionScale,Lt.w*M.transmissionResolutionScale);const Ot=M.getRenderTarget(),Ut=M.getActiveCubeFace(),Wt=M.getActiveMipmapLevel();M.setRenderTarget(Et),M.getClearColor(st),K=M.getClearAlpha(),K<1&&M.setClearColor(16777215,.5),M.clear(),R&&St.render(ut);const Yt=M.toneMapping;M.toneMapping=Li;const Ht=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),f.setupLightsView(ft),G===!0&&ht.setGlobalState(M.clippingPlanes,ft),Qr(L,ut,ft),J.updateMultisampleRenderTarget(Et),J.updateRenderTargetMipmap(Et),z.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let oe=0,Me=tt.length;oe<Me;oe++){const pe=tt[oe],ue=pe.object,kt=pe.geometry,ve=pe.material,ee=pe.group;if(ve.side===Sn&&ue.layers.test(ft.layers)){const on=ve.side;ve.side=rn,ve.needsUpdate=!0,Nc(ue,ut,ft,kt,ve,ee),ve.side=on,ve.needsUpdate=!0,te=!0}}te===!0&&(J.updateMultisampleRenderTarget(Et),J.updateRenderTargetMipmap(Et))}M.setRenderTarget(Ot,Ut,Wt),M.setClearColor(st,K),Ht!==void 0&&(ft.viewport=Ht),M.toneMapping=Yt}function Qr(L,tt,ut){const ft=tt.isScene===!0?tt.overrideMaterial:null;for(let it=0,Et=L.length;it<Et;it++){const Lt=L[it],Ot=Lt.object,Ut=Lt.geometry,Wt=Lt.group;let Yt=Lt.material;Yt.allowOverride===!0&&ft!==null&&(Yt=ft),Ot.layers.test(ut.layers)&&Nc(Ot,tt,ut,Ut,Yt,Wt)}}function Nc(L,tt,ut,ft,it,Et){L.onBeforeRender(M,tt,ut,ft,it,Et),L.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),it.onBeforeRender(M,tt,ut,ft,L,Et),it.transparent===!0&&it.side===Sn&&it.forceSinglePass===!1?(it.side=rn,it.needsUpdate=!0,M.renderBufferDirect(ut,tt,ft,it,L,Et),it.side=Ii,it.needsUpdate=!0,M.renderBufferDirect(ut,tt,ft,it,L,Et),it.side=Sn):M.renderBufferDirect(ut,tt,ft,it,L,Et),L.onAfterRender(M,tt,ut,ft,it,Et)}function ta(L,tt,ut){tt.isScene!==!0&&(tt=V);const ft=O.get(L),it=f.state.lights,Et=f.state.shadowsArray,Lt=it.state.version,Ot=Q.getParameters(L,it.state,Et,tt,ut),Ut=Q.getProgramCacheKey(Ot);let Wt=ft.programs;ft.environment=L.isMeshStandardMaterial?tt.environment:null,ft.fog=tt.fog,ft.envMap=(L.isMeshStandardMaterial?dt:lt).get(L.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&L.envMap===null?tt.environmentRotation:L.envMapRotation,Wt===void 0&&(L.addEventListener("dispose",_t),Wt=new Map,ft.programs=Wt);let Yt=Wt.get(Ut);if(Yt!==void 0){if(ft.currentProgram===Yt&&ft.lightsStateVersion===Lt)return Fc(L,Ot),Yt}else Ot.uniforms=Q.getUniforms(L),L.onBeforeCompile(Ot,M),Yt=Q.acquireProgram(Ot,Ut),Wt.set(Ut,Yt),ft.uniforms=Ot.uniforms;const Ht=ft.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ht.clippingPlanes=ht.uniform),Fc(L,Ot),ft.needsLights=lf(L),ft.lightsStateVersion=Lt,ft.needsLights&&(Ht.ambientLightColor.value=it.state.ambient,Ht.lightProbe.value=it.state.probe,Ht.directionalLights.value=it.state.directional,Ht.directionalLightShadows.value=it.state.directionalShadow,Ht.spotLights.value=it.state.spot,Ht.spotLightShadows.value=it.state.spotShadow,Ht.rectAreaLights.value=it.state.rectArea,Ht.ltc_1.value=it.state.rectAreaLTC1,Ht.ltc_2.value=it.state.rectAreaLTC2,Ht.pointLights.value=it.state.point,Ht.pointLightShadows.value=it.state.pointShadow,Ht.hemisphereLights.value=it.state.hemi,Ht.directionalShadowMap.value=it.state.directionalShadowMap,Ht.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Ht.spotShadowMap.value=it.state.spotShadowMap,Ht.spotLightMatrix.value=it.state.spotLightMatrix,Ht.spotLightMap.value=it.state.spotLightMap,Ht.pointShadowMap.value=it.state.pointShadowMap,Ht.pointShadowMatrix.value=it.state.pointShadowMatrix),ft.currentProgram=Yt,ft.uniformsList=null,Yt}function Oc(L){if(L.uniformsList===null){const tt=L.currentProgram.getUniforms();L.uniformsList=Ha.seqWithValue(tt.seq,L.uniforms)}return L.uniformsList}function Fc(L,tt){const ut=O.get(L);ut.outputColorSpace=tt.outputColorSpace,ut.batching=tt.batching,ut.batchingColor=tt.batchingColor,ut.instancing=tt.instancing,ut.instancingColor=tt.instancingColor,ut.instancingMorph=tt.instancingMorph,ut.skinning=tt.skinning,ut.morphTargets=tt.morphTargets,ut.morphNormals=tt.morphNormals,ut.morphColors=tt.morphColors,ut.morphTargetsCount=tt.morphTargetsCount,ut.numClippingPlanes=tt.numClippingPlanes,ut.numIntersection=tt.numClipIntersection,ut.vertexAlphas=tt.vertexAlphas,ut.vertexTangents=tt.vertexTangents,ut.toneMapping=tt.toneMapping}function af(L,tt,ut,ft,it){tt.isScene!==!0&&(tt=V),J.resetTextureUnits();const Et=tt.fog,Lt=ft.isMeshStandardMaterial?tt.environment:null,Ot=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:er,Ut=(ft.isMeshStandardMaterial?dt:lt).get(ft.envMap||Lt),Wt=ft.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Yt=!!ut.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),Ht=!!ut.morphAttributes.position,te=!!ut.morphAttributes.normal,oe=!!ut.morphAttributes.color;let Me=Li;ft.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Me=M.toneMapping);const pe=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,ue=pe!==void 0?pe.length:0,kt=O.get(ft),ve=f.state.lights;if(G===!0&&(D===!0||L!==w)){const qe=L===w&&ft.id===E;ht.setState(ft,L,qe)}let ee=!1;ft.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==ve.state.version||kt.outputColorSpace!==Ot||it.isBatchedMesh&&kt.batching===!1||!it.isBatchedMesh&&kt.batching===!0||it.isBatchedMesh&&kt.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&kt.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&kt.instancing===!1||!it.isInstancedMesh&&kt.instancing===!0||it.isSkinnedMesh&&kt.skinning===!1||!it.isSkinnedMesh&&kt.skinning===!0||it.isInstancedMesh&&kt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&kt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&kt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&kt.instancingMorph===!1&&it.morphTexture!==null||kt.envMap!==Ut||ft.fog===!0&&kt.fog!==Et||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ht.numPlanes||kt.numIntersection!==ht.numIntersection)||kt.vertexAlphas!==Wt||kt.vertexTangents!==Yt||kt.morphTargets!==Ht||kt.morphNormals!==te||kt.morphColors!==oe||kt.toneMapping!==Me||kt.morphTargetsCount!==ue)&&(ee=!0):(ee=!0,kt.__version=ft.version);let on=kt.currentProgram;ee===!0&&(on=ta(ft,tt,it));let gs=!1,ln=!1,hr=!1;const xe=on.getUniforms(),dn=kt.uniforms;if($.useProgram(on.program)&&(gs=!0,ln=!0,hr=!0),ft.id!==E&&(E=ft.id,ln=!0),gs||w!==L){$.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),xe.setValue(g,"projectionMatrix",L.projectionMatrix),xe.setValue(g,"viewMatrix",L.matrixWorldInverse);const en=xe.map.cameraPosition;en!==void 0&&en.setValue(g,rt.setFromMatrixPosition(L.matrixWorld)),j.logarithmicDepthBuffer&&xe.setValue(g,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&xe.setValue(g,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,ln=!0,hr=!0)}if(it.isSkinnedMesh){xe.setOptional(g,it,"bindMatrix"),xe.setOptional(g,it,"bindMatrixInverse");const qe=it.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),xe.setValue(g,"boneTexture",qe.boneTexture,J))}it.isBatchedMesh&&(xe.setOptional(g,it,"batchingTexture"),xe.setValue(g,"batchingTexture",it._matricesTexture,J),xe.setOptional(g,it,"batchingIdTexture"),xe.setValue(g,"batchingIdTexture",it._indirectTexture,J),xe.setOptional(g,it,"batchingColorTexture"),it._colorsTexture!==null&&xe.setValue(g,"batchingColorTexture",it._colorsTexture,J));const pn=ut.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&mt.update(it,ut,on),(ln||kt.receiveShadow!==it.receiveShadow)&&(kt.receiveShadow=it.receiveShadow,xe.setValue(g,"receiveShadow",it.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(dn.envMap.value=Ut,dn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&tt.environment!==null&&(dn.envMapIntensity.value=tt.environmentIntensity),ln&&(xe.setValue(g,"toneMappingExposure",M.toneMappingExposure),kt.needsLights&&of(dn,hr),Et&&ft.fog===!0&&ct.refreshFogUniforms(dn,Et),ct.refreshMaterialUniforms(dn,ft,et,ot,f.state.transmissionRenderTarget[L.id]),Ha.upload(g,Oc(kt),dn,J)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Ha.upload(g,Oc(kt),dn,J),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&xe.setValue(g,"center",it.center),xe.setValue(g,"modelViewMatrix",it.modelViewMatrix),xe.setValue(g,"normalMatrix",it.normalMatrix),xe.setValue(g,"modelMatrix",it.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const qe=ft.uniformsGroups;for(let en=0,ro=qe.length;en<ro;en++){const Hi=qe[en];Xt.update(Hi,on),Xt.bind(Hi,on)}}return on}function of(L,tt){L.ambientLightColor.needsUpdate=tt,L.lightProbe.needsUpdate=tt,L.directionalLights.needsUpdate=tt,L.directionalLightShadows.needsUpdate=tt,L.pointLights.needsUpdate=tt,L.pointLightShadows.needsUpdate=tt,L.spotLights.needsUpdate=tt,L.spotLightShadows.needsUpdate=tt,L.rectAreaLights.needsUpdate=tt,L.hemisphereLights.needsUpdate=tt}function lf(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,tt,ut){const ft=O.get(L);ft.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),O.get(L.texture).__webglTexture=tt,O.get(L.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:ut,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,tt){const ut=O.get(L);ut.__webglFramebuffer=tt,ut.__useDefaultFramebuffer=tt===void 0};const cf=g.createFramebuffer();this.setRenderTarget=function(L,tt=0,ut=0){I=L,P=tt,A=ut;let ft=!0,it=null,Et=!1,Lt=!1;if(L){const Ut=O.get(L);if(Ut.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(g.FRAMEBUFFER,null),ft=!1;else if(Ut.__webglFramebuffer===void 0)J.setupRenderTarget(L);else if(Ut.__hasExternalTextures)J.rebindTextures(L,O.get(L.texture).__webglTexture,O.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Ht=L.depthTexture;if(Ut.__boundDepthTexture!==Ht){if(Ht!==null&&O.has(Ht)&&(L.width!==Ht.image.width||L.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(L)}}const Wt=L.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Lt=!0);const Yt=O.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Yt[tt])?it=Yt[tt][ut]:it=Yt[tt],Et=!0):L.samples>0&&J.useMultisampledRTT(L)===!1?it=O.get(L).__webglMultisampledFramebuffer:Array.isArray(Yt)?it=Yt[ut]:it=Yt,F.copy(L.viewport),B.copy(L.scissor),Y=L.scissorTest}else F.copy(xt).multiplyScalar(et).floor(),B.copy(Rt).multiplyScalar(et).floor(),Y=Dt;if(ut!==0&&(it=cf),$.bindFramebuffer(g.FRAMEBUFFER,it)&&ft&&$.drawBuffers(L,it),$.viewport(F),$.scissor(B),$.setScissorTest(Y),Et){const Ut=O.get(L.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ut.__webglTexture,ut)}else if(Lt){const Ut=tt;for(let Wt=0;Wt<L.textures.length;Wt++){const Yt=O.get(L.textures[Wt]);g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0+Wt,Yt.__webglTexture,ut,Ut)}}else if(L!==null&&ut!==0){const Ut=O.get(L.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,Ut.__webglTexture,ut)}E=-1},this.readRenderTargetPixels=function(L,tt,ut,ft,it,Et,Lt,Ot=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=O.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut){$.bindFramebuffer(g.FRAMEBUFFER,Ut);try{const Wt=L.textures[Ot],Yt=Wt.format,Ht=Wt.type;if(!j.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=L.width-ft&&ut>=0&&ut<=L.height-it&&(L.textures.length>1&&g.readBuffer(g.COLOR_ATTACHMENT0+Ot),g.readPixels(tt,ut,ft,it,Bt.convert(Yt),Bt.convert(Ht),Et))}finally{const Wt=I!==null?O.get(I).__webglFramebuffer:null;$.bindFramebuffer(g.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(L,tt,ut,ft,it,Et,Lt,Ot=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=O.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut)if(tt>=0&&tt<=L.width-ft&&ut>=0&&ut<=L.height-it){$.bindFramebuffer(g.FRAMEBUFFER,Ut);const Wt=L.textures[Ot],Yt=Wt.format,Ht=Wt.type;if(!j.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=g.createBuffer();g.bindBuffer(g.PIXEL_PACK_BUFFER,te),g.bufferData(g.PIXEL_PACK_BUFFER,Et.byteLength,g.STREAM_READ),L.textures.length>1&&g.readBuffer(g.COLOR_ATTACHMENT0+Ot),g.readPixels(tt,ut,ft,it,Bt.convert(Yt),Bt.convert(Ht),0);const oe=I!==null?O.get(I).__webglFramebuffer:null;$.bindFramebuffer(g.FRAMEBUFFER,oe);const Me=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);return g.flush(),await _p(g,Me,4),g.bindBuffer(g.PIXEL_PACK_BUFFER,te),g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,Et),g.deleteBuffer(te),g.deleteSync(Me),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,tt=null,ut=0){const ft=Math.pow(2,-ut),it=Math.floor(L.image.width*ft),Et=Math.floor(L.image.height*ft),Lt=tt!==null?tt.x:0,Ot=tt!==null?tt.y:0;J.setTexture2D(L,0),g.copyTexSubImage2D(g.TEXTURE_2D,ut,0,0,Lt,Ot,it,Et),$.unbindTexture()};const hf=g.createFramebuffer(),uf=g.createFramebuffer();this.copyTextureToTexture=function(L,tt,ut=null,ft=null,it=0,Et=null){Et===null&&(it!==0?(Wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=it,it=0):Et=0);let Lt,Ot,Ut,Wt,Yt,Ht,te,oe,Me;const pe=L.isCompressedTexture?L.mipmaps[Et]:L.image;if(ut!==null)Lt=ut.max.x-ut.min.x,Ot=ut.max.y-ut.min.y,Ut=ut.isBox3?ut.max.z-ut.min.z:1,Wt=ut.min.x,Yt=ut.min.y,Ht=ut.isBox3?ut.min.z:0;else{const pn=Math.pow(2,-it);Lt=Math.floor(pe.width*pn),Ot=Math.floor(pe.height*pn),L.isDataArrayTexture?Ut=pe.depth:L.isData3DTexture?Ut=Math.floor(pe.depth*pn):Ut=1,Wt=0,Yt=0,Ht=0}ft!==null?(te=ft.x,oe=ft.y,Me=ft.z):(te=0,oe=0,Me=0);const ue=Bt.convert(tt.format),kt=Bt.convert(tt.type);let ve;tt.isData3DTexture?(J.setTexture3D(tt,0),ve=g.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(J.setTexture2DArray(tt,0),ve=g.TEXTURE_2D_ARRAY):(J.setTexture2D(tt,0),ve=g.TEXTURE_2D),g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,tt.flipY),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),g.pixelStorei(g.UNPACK_ALIGNMENT,tt.unpackAlignment);const ee=g.getParameter(g.UNPACK_ROW_LENGTH),on=g.getParameter(g.UNPACK_IMAGE_HEIGHT),gs=g.getParameter(g.UNPACK_SKIP_PIXELS),ln=g.getParameter(g.UNPACK_SKIP_ROWS),hr=g.getParameter(g.UNPACK_SKIP_IMAGES);g.pixelStorei(g.UNPACK_ROW_LENGTH,pe.width),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,pe.height),g.pixelStorei(g.UNPACK_SKIP_PIXELS,Wt),g.pixelStorei(g.UNPACK_SKIP_ROWS,Yt),g.pixelStorei(g.UNPACK_SKIP_IMAGES,Ht);const xe=L.isDataArrayTexture||L.isData3DTexture,dn=tt.isDataArrayTexture||tt.isData3DTexture;if(L.isDepthTexture){const pn=O.get(L),qe=O.get(tt),en=O.get(pn.__renderTarget),ro=O.get(qe.__renderTarget);$.bindFramebuffer(g.READ_FRAMEBUFFER,en.__webglFramebuffer),$.bindFramebuffer(g.DRAW_FRAMEBUFFER,ro.__webglFramebuffer);for(let Hi=0;Hi<Ut;Hi++)xe&&(g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,O.get(L).__webglTexture,it,Ht+Hi),g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,O.get(tt).__webglTexture,Et,Me+Hi)),g.blitFramebuffer(Wt,Yt,Lt,Ot,te,oe,Lt,Ot,g.DEPTH_BUFFER_BIT,g.NEAREST);$.bindFramebuffer(g.READ_FRAMEBUFFER,null),$.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else if(it!==0||L.isRenderTargetTexture||O.has(L)){const pn=O.get(L),qe=O.get(tt);$.bindFramebuffer(g.READ_FRAMEBUFFER,hf),$.bindFramebuffer(g.DRAW_FRAMEBUFFER,uf);for(let en=0;en<Ut;en++)xe?g.framebufferTextureLayer(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,pn.__webglTexture,it,Ht+en):g.framebufferTexture2D(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,pn.__webglTexture,it),dn?g.framebufferTextureLayer(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,qe.__webglTexture,Et,Me+en):g.framebufferTexture2D(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,qe.__webglTexture,Et),it!==0?g.blitFramebuffer(Wt,Yt,Lt,Ot,te,oe,Lt,Ot,g.COLOR_BUFFER_BIT,g.NEAREST):dn?g.copyTexSubImage3D(ve,Et,te,oe,Me+en,Wt,Yt,Lt,Ot):g.copyTexSubImage2D(ve,Et,te,oe,Wt,Yt,Lt,Ot);$.bindFramebuffer(g.READ_FRAMEBUFFER,null),$.bindFramebuffer(g.DRAW_FRAMEBUFFER,null)}else dn?L.isDataTexture||L.isData3DTexture?g.texSubImage3D(ve,Et,te,oe,Me,Lt,Ot,Ut,ue,kt,pe.data):tt.isCompressedArrayTexture?g.compressedTexSubImage3D(ve,Et,te,oe,Me,Lt,Ot,Ut,ue,pe.data):g.texSubImage3D(ve,Et,te,oe,Me,Lt,Ot,Ut,ue,kt,pe):L.isDataTexture?g.texSubImage2D(g.TEXTURE_2D,Et,te,oe,Lt,Ot,ue,kt,pe.data):L.isCompressedTexture?g.compressedTexSubImage2D(g.TEXTURE_2D,Et,te,oe,pe.width,pe.height,ue,pe.data):g.texSubImage2D(g.TEXTURE_2D,Et,te,oe,Lt,Ot,ue,kt,pe);g.pixelStorei(g.UNPACK_ROW_LENGTH,ee),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,on),g.pixelStorei(g.UNPACK_SKIP_PIXELS,gs),g.pixelStorei(g.UNPACK_SKIP_ROWS,ln),g.pixelStorei(g.UNPACK_SKIP_IMAGES,hr),Et===0&&tt.generateMipmaps&&g.generateMipmap(ve),$.unbindTexture()},this.initRenderTarget=function(L){O.get(L).__webglFramebuffer===void 0&&J.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?J.setTextureCube(L,0):L.isData3DTexture?J.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?J.setTexture2DArray(L,0):J.setTexture2D(L,0),$.unbindTexture()},this.resetState=function(){P=0,A=0,I=null,$.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const Ks={plank:"Планкен",siding:"Сайдинг",brick:"Хауберк",timber:"Имитация бруса",metal:"Профлист",seam:"Фальц",stone:"Камень",pvc:"ПВХ",perforated:"С перфорацией",smooth:"Без перфорации",shingle:"Гибкая черепица",tile:"Металлочерепица"},ko=[["Сосна","#edcc9d"],["Золотой дуб","#d99654"],["Лиственница","#c37c45"],["Тик","#ad6036"],["Орех","#865035"],["Венге","#4f362e"],["Белёный дуб","#e7dfd1"],["Песочный","#c3ae91"],["Серый дуб","#9e917f"],["Палисандр","#74402e"],["Графит","#48494a"],["Чёрный","#2a2827"]],Os=[["Белый","#f5f4ed"],["Слоновая кость","#e4d7ba"],["Серебристый","#a4aaad"],["Серый","#6e7578"],["Антрацит","#393e44"],["Чёрный","#212328"],["Шоколад","#523932"],["Красное вино","#6b2935"],["Терракота","#a9492f"],["Мох","#355444"],["Синий","#344e65"],["Бежевый","#b39978"]],eo={plank:ko,timber:ko,metal:Os,seam:Os,shingle:Os,tile:Os,siding:[["Пломбир","#f6f1e4"],["Сливки","#ebd6b1"],["Карамель","#c2a67d"],["Капучино","#997660"],["Каштан","#684234"],["Графит","#47484a"],["Облако","#d3d5d3"],["Дымка","#a5aba9"],["Халва","#c7b9aa"],["Фисташка","#a2ac85"],["Олива","#647062"],["Голубика","#627c8d"],["Брусника","#b02e30"],["Индиго","#344e7d"],["Морская волна","#238d86"],["Солнце","#e4bc45"],["Тыква","#c55c2b"],["Лазурь","#3b8cc2"]],brick:[["Песчаный кирпич","#d3ae80"],["Терракотовый кирпич","#b77553"],["Баварский кирпич","#985137"],["Красный кирпич","#9b432f"],["Обожжённый кирпич","#743e34"],["Кирпич мокко","#604137"],["Белый кирпич","#e2dfd8"],["Мраморный кирпич","#beb3a4"],["Бежевый кирпич","#ba9379"],["Серый кирпич","#959595"],["Графитовый кирпич","#545052"],["Кирпич антрацит","#363739"]],stone:[["Известняк","#d9caba"],["Песчаник","#b19b7f"],["Серый камень","#868380"],["Сланец","#5f5e5e"],["Гранит","#49474a"],["Базальт","#343334"]],pvc:[["Белый","#f8f8f3"],["Светло-серый","#abadaf"],["Серый","#707376"],["Антрацит","#35393b"],["Чёрный","#1d1f24"],["Шоколад","#49332d"],...ko.slice(0,6)],perforated:Os,smooth:Os},kl={facade:{title:"Фасад",icon:"facade"},roof:{title:"Кровля",icon:"roof",choices:["metal","seam","shingle","tile"]},windows:{title:"Окна",icon:"windows",choices:["pvc"],color:"Ламинация рам"},soffits:{title:"Софиты",icon:"soffits",choices:["perforated","smooth","plank"],color:"Цвет подшивки"},base:{title:"Цоколь",icon:"base",choices:["stone","brick"]},porch:{title:"Крыльцо",icon:"porch",choices:["timber"],color:"Цвет дерева"}},Gl={front:{title:"Фронтоны",choices:["plank","siding","brick","timber"]},side:{title:"Боковые стены",choices:["metal","siding","brick","timber"]}},es={front:["plank",1],side:["metal",4],uniform:!1,roof:["metal",4],windows:["pvc",3],soffits:["plank",1],base:["stone",2],porch:["timber",1],guard:!0,rail:!0,trim:!1},k_={plank:1,siding:0,brick:2,timber:1,metal:4,seam:4,shingle:4,tile:4,stone:2,perforated:0,smooth:0};function cr(n){return n.uniform==="side"?{...n,front:n.side}:{...n,side:n.uniform?n.front:n.side}}const Qi=([n,t])=>eo[n][t][0],jn=([n,t])=>eo[n][t][1];function Gu(n,t){const e=cr(n),i=s=>Ks[s[0]]+" · "+Qi(s);return[[t.zones?.front||"Фронтоны",i(e.front)],[t.zones?.side||(t.inserts?"Боковые стены и вставки":"Боковые стены"),i(e.side)],["Кровля",i(e.roof)],["Снегозадержатели",e.guard?"Есть":"Нет"],["Ламинация окон",Qi(e.windows)],["Наличники",e.trim?"В цвет окон":t.trim],["Софиты",i(e.soffits)],["Цоколь",i(e.base)],[e.carport==null?"Крыльцо":"Крыльцо и терраса",Qi(e.porch)],[e.carport==null?"Ограждение крыльца":"Перила у ступеней",e.rail?"Есть":"Нет"],...e.carport==null?[]:[["Навес для автомобиля",e.carport?"Есть":"Нет"]]]}function as(n){const t=Object.keys(Ks),e=Object.keys(es);return n.carport!=null&&e.push("carport"),e.map(i=>{const s=n[i];return i==="uniform"&&s==="side"?2:Array.isArray(s)?t.indexOf(s[0]).toString(36)+s[1].toString(36):Number(s)}).join("")}function G_(n="",t=es){const e={...t};let i=0;if(n.length!==as(t).length||!/^[0-9a-z]+$/.test(n))return null;for(const s in t)if(Array.isArray(t[s])){const r=Object.keys(Ks)[parseInt(n[i++],36)],a=parseInt(n[i++],36);if(!(Gl[s]||kl[s]).choices.includes(r)||!eo[r]?.[a])return null;e[s]=[r,a]}else{if(s==="uniform"&&n[i]==="2"){e[s]="side",i++;continue}if(!"01".includes(n[i]))return null;e[s]=n[i++]==="1"}return e}function Ni(n=1234){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function vi(n,t=n){const e=document.createElement("canvas");return e.width=n,e.height=t,e}const Sr=(n,t,e,i,s=1)=>n.fillStyle="rgba("+[t,e,i,s].join(",")+")";function Gh(n,t,e,i){n.drawImage(t,0,0,n.canvas.width,n.canvas.height);const s=n.getImageData(0,0,n.canvas.width,n.canvas.height),r=s.data;for(let a=0;a<r.length;a+=4){const o=211+(r[a]*.32+r[a+1]*.6+r[a+2]*.08-e)*i;r[a]=r[a+1]=r[a+2]=o}n.putImageData(s,0,0)}function Ra(n,t,e){const i=n.getImageData(0,0,n.canvas.width,n.canvas.height),s=i.data;for(let r=0;r<s.length;r+=4){const a=(t()+t()-1)*e;for(let o=0;o<3;o++)s[r+o]+=a}n.putImageData(i,0,0)}function V_(n,t){const i=vi(1024),s=i.getContext("2d"),r=Ni();if(s.fillStyle="#eee",s.fillRect(0,0,1024,1024),n==="plank"||n==="timber"||n==="grain"){if(n==="timber"&&(s.translate(0,1024),s.rotate(-Math.PI/2)),Gh(s,t.wood,101,1.63),n==="grain")return i;const a=1024/16;for(let o=0;o<1024;o+=a){const l=s.createLinearGradient(o,0,o+a,0);l.addColorStop(0,"rgba(24,12,8,.95)"),l.addColorStop(.025,"rgba(40,22,12,.7)"),l.addColorStop(.045,"rgba(68,55,28,.32)"),l.addColorStop(.075,"rgba(68,55,28,.035)"),l.addColorStop(.94,"rgba(68,55,28,0)"),l.addColorStop(.976,"rgba(255,255,255,.52)"),l.addColorStop(1,"rgba(37,25,15,.88)"),Sr(s,60,48,36,r()*.106),s.fillRect(o,0,a,1024),s.fillStyle=l,s.fillRect(o,0,a,1024)}}else if(n==="stone")Gh(s,t.stone,169,1.62);else if(n==="brick"||n==="sand"){const a=n==="sand";s.fillStyle=a?"#c5b9ab":"#514e4a",s.fillRect(0,0,1024,1024);const o=128,l=51.2;for(let c=0;c<20;c++)for(let u=-1;u<8;u++){const h=a?186+r()*66:148+r()*105,p=o*(u+c%2*.5),m=c*l;Sr(s,h+r()*8,h,h-r()*12),s.fillRect(p+1.6,m+2.7,o-3,l-3),Sr(s,255,255,255,.35),s.fillRect(p+1.6,m+l-2,o-3,1.7),Sr(s,0,0,0,.26),s.fillRect(p+1.6,m+2,o-3,3)}Ra(s,r,a?86:138)}else if(n==="tile"){for(let a=0;a<13;a++){const o=78.76923076923077,l=a*o,c=s.createLinearGradient(l,0,l+o,0);for(const[u,h]of[[0,"#757575"],[.11,"#fcfcfc"],[.46,"#dedede"],[.76,"#b1b1b1"],[.91,"#878787"],[1,"#686868"]])c.addColorStop(u,h);s.fillStyle=c,s.fillRect(l,0,o+1,1024)}for(let a=0;a<7;a++){const o=a*1024/7,l=s.createLinearGradient(0,o,0,o+1024/7);for(const[c,u]of[[0,"#080808c7"],[.12,"#0808084a"],[.44,"#08080810"],[.95,"#ffffff0d"],[1,"#ffffff45"]])l.addColorStop(c,u);s.fillStyle=l,s.fillRect(0,o,1024,1024/7+1)}Ra(s,r,16)}else if(n==="shingle"){s.fillStyle="#504f50",s.fillRect(0,0,1024,1024);for(let l=16;l>=-1;l--)for(let c=-1;c<8;c++){const u=128*(c+(l&1)*.5),h=l*64,p=183+r()*65;s.beginPath(),s.moveTo(u+2,h),s.lineTo(u+128-2,h),s.lineTo(u+128-2,h+64*.68),s.lineTo(u+128*.76,h+64*1.03),s.lineTo(u+128*.24,h+64*1.03),s.lineTo(u+2,h+64*.68),s.closePath(),s.lineWidth=7,s.strokeStyle="#4b4c4e",s.stroke();const m=s.createLinearGradient(u,h,u,h+64);for(const[_,v]of[[0,.5],[.23,.8],[.44,.98],[.92,1],[1,.85]]){const d=Math.round(p*v);m.addColorStop(_,"rgb("+[d,d,d].join(",")+")")}s.fillStyle=m,s.fill()}Ra(s,r,96)}else if(n==="siding"){for(let a=0;a<1024;a+=64){const o=s.createLinearGradient(0,a,0,a+64);for(const[l,c]of[[0,"#444"],[.043,"#828282"],[.115,"#bdbdbd"],[.32,"#d9d9d9"],[.94,"#e6e6e6"],[.99,"#fff"],[1,"#eee"]])o.addColorStop(l,c);s.fillStyle=o,s.fillRect(0,a,1024,64)}for(let a=0;a<4700;a++)Sr(s,55,55,52,r()*.064),s.fillRect(r()*1024,r()*1024,r()*170,1)}else{const a=n==="seam",o=a?1024/5:1024/12;for(let l=0;l<Math.round(1024/o);l++){const c=l*o,u=s.createLinearGradient(c,0,c+o,0);for(const[h,p]of[[0,"#676767"],[.04,"#939393"],[.12,"#cdcdcd"],[.65,"#e6e6e6"],[.84,"#e8e8e8"],[.89,"#fafafa"],[.94,"#898989"],[1,"#666"]])u.addColorStop(a?h*.45+(h>.5?.55:0):h,p);if(s.fillStyle=u,s.fillRect(c,0,o+1,1024),n==="perforated"){s.fillStyle="#666";for(let h=0;h<1024;h+=8)for(let p=1;p<11;p++)s.fillRect(c+p*7,h,3,4)}}Ra(s,r,13)}return i}async function W_(){const n=new Jp,[t,e,i]=await Promise.all(["japanese_cedar_planks","rock_wall_06","pine_picnic"].map(c=>{const u="maps/"+c+".webp";return n.loadAsync(window.BARN_ASSETS?.[u]||"./"+u)})),s={},r={},a=new Ye(i);a.colorSpace=Qe,a.wrapS=tr,a.needsUpdate=!0;function o(c){if(s[c])return s[c];const u=new Jr(V_(c,{wood:t,stone:e}));return u.wrapS=u.wrapT=tr,u.colorSpace=Qe,u.anisotropy=8,s[c]=u,u}function l(c,u=!1){const h=c[0]==="pvc"?c[1]>=6?"grain":"plain":c[0],p=jn(c),m=h+p+u;if(r[m])return r[m];const _=vi(u?360:136,u?284:136),v=_.getContext("2d"),{width:d,height:f}=_;if(v.fillStyle=p,v.fillRect(0,0,d,f),h!=="plain"){const b=o(!u&&["plank","timber"].includes(h)?"grain":h).image;v.save(),v.globalCompositeOperation="multiply",v.translate(d/2,f/2),u&&v.rotate(["plank","seam","metal","perforated","smooth"].includes(h)?.34:-.19),!u&&h==="timber"&&v.rotate(Math.PI/2);const M=u?h==="brick"?2.28:h==="seam"?1.68:3.58:h==="brick"?2.05:["siding","seam","metal","perforated","smooth"].includes(h)?4.5:h==="stone"?2:3.8;v.drawImage(b,-d*M*.43,-d*M*.62,d*M,d*M),v.restore()}const x=v.createLinearGradient(0,0,d,f);return x.addColorStop(0,"rgba(255,255,255,.2)"),x.addColorStop(.6,"rgba(255,255,255,.026)"),x.addColorStop(1,"rgba(0,0,0,.08)"),v.fillStyle=x,v.fillRect(0,0,d,f),r[m]=_.toDataURL("image/webp",.94)}return{map:o,panorama:a,swatch:l}}function X_(n){const t=vi(240,680),e=t.getContext("2d"),i=Ni(n);e.translate(120,4),e.rotate((i()-.5)*.021),e.beginPath(),e.moveTo(0,0),e.lineTo(3.2,680),e.lineTo(-3.2,680),e.fill(),e.lineCap="round";const s=.71+i()*.28;for(let r=10;r<625;r+=3+i()*6){const a=i()>.5?1:-1,o=a*s*(Math.min(96,Math.pow(r/620,.7)*122)+3)*(.26+i()*.78),l=Math.abs(o)*(.09+i()*.68);e.beginPath();for(let c=0;c<11;c++){const u=c*.1,h=o*u,p=r+l*u-7*Math.pow(u,6),m=(1.16-u)*Math.min(28,r*.25);e.moveTo(h,p),e.lineTo(h-o*.106,p-l*.1+2);for(let _=0;_<5;_++){const v=(.3+i()*.8)*m,d=h+a*i()*v,f=p+(i()-.35)*v;e.moveTo(h,p),e.lineTo(d,f),e.lineTo(d+a*(1+i()*5),f-i()*8)}}e.lineWidth=.85+i()*1.6,e.stroke()}return t}let Go,Vh;function Y_(){const n=vi(220),t=n.getContext("2d"),e=t.createImageData(220,220),i=Ni(42);for(let s=0;s<e.data.length;s+=4){const r=i()>.5?255:0;e.data[s]=e.data[s+1]=e.data[s+2]=r,e.data[s+3]=i()*9}return t.putImageData(e,0,0),n}function Vu(n,t,e,{bg:i=0,winter:s=!1}={}){const r=n.width,a=n.height;if(!r||!a||t<=0)return;const o=n.getContext("2d"),l=Ni(2205),c=x=>{const b=o.createLinearGradient(0,0,0,a);for(const[M,T]of x)b.addColorStop(M,T);o.fillStyle=b,o.fillRect(0,0,r,a)},u=(x,b,M,T,P,A)=>{o.save(),o.translate(x,b),o.scale(P,A);const I=o.createRadialGradient(0,0,0,0,0,1);I.addColorStop(0,"rgba("+M+","+T+")"),I.addColorStop(1,"rgba("+M+",0)"),o.fillStyle=I,o.fillRect(-1,-1,2,2),o.restore()};if(c(e?[[0,"#1c344f"],[.25,"#537599"],[.45,"#d7a29a"],[.59,"#ffcb94"],[1,"#42556b"]]:[[0,"#d8e9ef"],[.3,"#edf4f3"],[.54,"#fff9e9"],[1,"#e1e5df"]]),i===3){c(e?[[0,"#1b2b44"],[.56,"#465970"],[1,"#192b43"]]:[[0,s?"#dce7f1":"#eeefec"],[.51,"#ffffff"],[1,s?"#e9f2fb":"#e3e5e0"]]);return}s&&!e&&c([[0,"#cadff1"],[.5,"#fcfdff"],[1,"#d7e7f3"]]);const h=Ni(782);if(e){for(let x=0;x<165;x++)o.fillStyle="rgba(255,255,255,"+h()*.65+")",o.beginPath(),o.arc(h()*r,h()*a*.31,h()*a*.0013,0,Math.PI*2),o.fill();u(t*.79,a*.235,"255,236,198",.36,a*.105,a*.105),o.fillStyle="#fffae5",o.beginPath(),o.arc(t*.79,a*.235,a*.024,0,Math.PI*2),o.fill()}else{u(t*.12,a*.31,"255,252,238",.94,a*.58,a*.52);for(let x=0;x<42;x++){const b=h()*r,M=(.04+h()*.32)*a;for(let T=0;T<6;T++)u(b+h()*.12*r,M+h()*.045*a,"255,255,255",.24,a*(.04+h()*.15),a*(.012+h()*.031))}o.fillStyle="#486264b3";for(const[x,b,M,T]of[[.745,.219,.87,-.1],[.782,.186,1.08,-.32],[.812,.229,.67,.2],[.851,.206,.49,-.13]]){const P=M*Math.min(t*.0011,a*.0013);o.save(),o.translate(t*x,a*b),o.rotate(T),o.scale(P,P),o.beginPath(),o.moveTo(-12,-5),o.quadraticCurveTo(-3,-4,-.3,0),o.quadraticCurveTo(4,-4.7,12,-4),o.quadraticCurveTo(4,-3,.4,2.4),o.quadraticCurveTo(-5,-3,-12,-5),o.fill(),o.restore()}}const p=e?["#817785","#646377","#434e67","#253950","#162c40"]:["#c4d5d3","#aac2bd","#91b0a7","#709588","#446f62"];s&&!e&&p.splice(0,5,"#b3cde4","#9bb9cc","#7499b0","#62899a","#416777"),Go??=Array.from({length:7},(x,b)=>X_(375+b*79));const m=vi(r,a),_=m.getContext("2d"),v=Math.max(48,Math.min(a,t*1.03)),d=(x,b,M)=>{const T=Go[Math.floor(l()*Go.length)],P=M*(.23+l()*.134);_.drawImage(T,x-P/2,b-M,P,M)};if(i===1){const x=[[-.16,.5],[.015,.344],[.085,.25],[.152,.336],[.232,.292],[.35,.49],[.55,.378],[.72,.445],[.885,.262],[.936,.32],[1.025,.22],[1.32,.47],[1.6,.27],[2,.45]];for(let b=1;b<x.length;b++){const[M,T]=x[b-1],[P,A]=x[b],I=M*t,E=P*t,w=A>T;o.beginPath(),o.moveTo(I,a*.66);for(let F=0;F<=32;F++)o.lineTo(I+(E-I)*F/32,(T+(A-T)*F/32+l()*.009)*a);o.lineTo(E,a*.66),o.fillStyle=e?w?"#485671":"#687894":w?"#99b1bc":"#b8cbd1",o.fill(),o.save(),o.clip(),o.beginPath(),o.moveTo(I,0),o.lineTo(E,0);for(let F=20;F>=0;F--){const B=(s?.383:.32)+l()*.039;o.lineTo(I+(E-I)*F/20,B*a)}o.fillStyle=e?"#b8b8cb":w?"#d4e4ee":"#f9fcff",o.fill(),o.restore()}}for(let x=0;x<p.length;x++){if(_.clearRect(0,0,r,a),x<3||i===2){const b=M=>{const T=M/v;return i===2?(.418+x*.02)*a-v*(.022*Math.cos(T*11+x)+.02*Math.sin(T*19+x)):(.45+x*.055)*a-v*(.064*Math.cos(T*6.8+x*2)+.025*Math.cos(T*14+x)+.008*Math.sin(T*29+x)+.003*Math.cos(T*65))};_.beginPath(),_.moveTo(0,a);for(let M=0;M<r+4;M+=3)_.lineTo(M,b(M)+l()*3);_.lineTo(r,a),_.fill();for(let M=0;M<r;M+=v*(.001+x*.002)){const T=v*(i===2?.014+x*.012:.016+x*x*.024)*(.22+l()*.83);d(M,b(M)+T*.24,T)}}else{for(let b=-v*.06;b<r+v*.1;b+=v*(.008+l()*.028)){const T=(.09+(.11+.165*Math.pow(Math.abs(1-Math.min(1,b/t)*2),2))*(x===4?1.12:.9))*(.5+l()*.63);d(b,a*(.659+l()*.038),v*T*(i===1?.59:1))}if(x===4)for(const[b,M]of[[.025,.355],[.074,.29],[.953,.325],[.99,.406]])d(b*t,.676*a,v*M*(i===1?.58:1))}if(_.globalCompositeOperation="source-in",s){const b=_.createLinearGradient(0,a*.27,0,a*.62);b.addColorStop(0,e?"#9caec9":"#f5fbff"),b.addColorStop(.4,e?"#7086a5":"#c6d9e8"),b.addColorStop(.88,p[x]),_.fillStyle=b}else _.fillStyle=p[x];_.fillRect(0,0,r,a),_.globalCompositeOperation="source-over",o.globalAlpha=[.46,.56,.63,.61,.72][x],o.drawImage(m,0,0),o.globalAlpha=1,x===2&&u(t*.05,a*.5,e?"255,205,186":"255,255,239",.55,v*.85,a*.21)}if(i===2){const x=Math.round(a*.498);o.save(),o.translate(0,x*2),o.scale(1,-1),o.drawImage(n,0,0,r,x,0,0,r,x),o.restore(),o.fillStyle=e?"#49608299":s?"#cbdeedcc":"#6aaaca8f",o.fillRect(0,x,r,a-x);for(let b=0;b<690;b++)o.fillStyle="rgba(255,255,255,"+l()*.48+")",o.fillRect(l()*r,x+l()*a*.12,l()*r*.052,.4+l()*1.7)}const f=s?e?"94,119,150":"247,251,255":e?"56,73,91":"236,239,231";if(c([[0,"transparent"],[.41,"rgba("+f+",0)"],[.55,"rgba("+f+",.26)"],[.637,"rgba("+f+",.95)"],[.68,"rgb("+f+")"],[1,s?e?"#3b4e6c":"#d9e7f1":e?"#1e2b40":"#dfe5dc"]]),u(t*.5,a*.76,e?"194,170,152":"255,253,244",e?.29:.95,t*.76,a*.48),s)for(let x=0;x<560;x++)o.fillStyle="rgba(255,255,255,"+(.34+l()*.59)+")",o.beginPath(),o.arc(l()*r,l()*a*.84,Math.max(.4,l()*v*.003),0,Math.PI*2),o.fill();Vh??=Y_(),o.fillStyle=o.createPattern(Vh,"repeat"),o.fillRect(0,0,r,a)}function q_(n,t){let e=!1,i=0,s=0,r=!1;function a(){if(!t.clientWidth||!t.clientHeight)return;const l=Math.min(2,1800/t.clientWidth,1450/t.clientHeight);n.width=Math.round(n.clientWidth*l),n.height=Math.round(n.clientHeight*l),Vu(n,t.clientWidth*l,e,{bg:s,winter:r})}return new ResizeObserver(()=>{cancelAnimationFrame(i),i=requestAnimationFrame(a)}).observe(t),(l,c)=>{e===l&&c.bg===s&&r===c.winter||(e=l,s=c.bg,r=c.winter,a())}}const Oi={X:["Комната","#f7eedc"],A:["Спальня","#f6e5d6"],O:["Кухня-гостиная","#f4e3bf"],L:["Гостиная","#f7ebcb"],K:["Кухня","#e3ebd2"],H:["Холл","#eef1e8"],I:["Прихожая","#e5ece5"],T:["Тамбур","#e5ece5"],W:["Санузел","#d9ebf6"],Q:["Ванная","#cbe3f4"],G:["Гардеробная","#ebe2f4"],P:["Кладовая","#ebe4dc"],N:["Кабинет","#dce9e6"],M:["Котельная","#d4e7e2"],U:["Постирочная","#daedef"],R:["Гараж","#e4e6ed"],S:["Лестница","#ecece9"],J:["Детская","#f2dfe5"],Z:["Столовая","#f5e5bb"],F:["Мастерская","#e3e1ef"],B:["Сауна","#edd9c4"]},j_={C:"A",D:"A",E:"A",V:"A",Y:"X",w:"W",h:"H",g:"G",t:"T",p:"P",n:"N",m:"M",l:"L",q:"Q"},At=(n,t,e)=>[n,t,e.split(" ")],Wh=(n,t,e,i)=>At([t,e,n],[245,355,i,600],"OSK OHK OHW OTW"),Xh=(n,t,e,i=600)=>At([t,e,n],[Math.round(i*.44),Math.round(i*.65),i],"XSY XHY XWY"),Yh=At([450,660,950],[220,260,390,600,800],"KSW KHW LHA LTA L.."),qh=At([450,660,950],[210,285,340,455,600,800],"ASW AHW AHD CHD CPD C.."),K_=At([330,530,600,830,1200],[275,390,500,680,800],"AWwMO AHHHO CHHHO CTDDO CTDDO"),jh=n=>At([300,600],[Math.round(n*.47),n-135,n],"LK LX TX"),Kh=At([285,380,530,590,800],[300,410,505,700],"AACCC DHHWW DHHSS DHHSS"),Z_={svoi:[At([340,550,900],[195,300,410,600],"XWO XHO YHO YTO")],sapfir:[At([195,300,410,800],[295,340,440,650,800],"WHSK WHSL WHLL TTLL ..LL"),At([200,300,420,800],[220,450,670,800],"WWSA CHHA CCDD ..DD")],individual:[At([375,640,820,1200],[300,410,600],"KLLA CLLD CWID")],timba:[At([200,310,450,620,650,900],[290,480,750,900],"MMWWAA TTTHSS .OOOOO .OOO.."),At([200,320,450,600,650,900],[300,500,700,795,900],"AACCCC WWHHSS GDDDDD .DDDDD .DDD..")],dachnik64:[At([400],[400],"X")],family6:[At([410,610,870,935,1220,1520],[375,395,510,580,740,950],"LLAACD LLHHHD LLHHHD KMTWEE KMTWEE KMTwEE")],bordomini:[At([245,270,420,750],[375,565,750],"KKLL SHHA WWTA"),At([185,300,420,750],[375,565,750],"AACC SHHD WWWD")],barn798:[At([215,350,410,620,700],[380,520,610,770,980],"KLLLL WHHHS WHSSS TTAAA MMAAA"),At([215,280,410,700],[390,610,980],"AACC WHHS GDDD")],bordo:[At([300,490,630,680,850],[380,590,650,800],"LLKKK ASHHW ASTTM ASTTM"),At([310,440,520,655,850],[380,520,600,800],"AACCC DHHHW DSHHW DSSww")],barn68:[Wh(800,300,500,450),Xh(800,300,500,480)],forester:[At([200,350,400,605,650,950],[220,340,610,870],"AAWWCC AAHHCC TLLLLK .LLLL.")],barn611:[At([335,550,900],[180,300,410,600],"XWO XHO YHO YTO")],lubimy4:[Yh,qh],cozymini:[At([400,480,580,800],[230,275,345,500,700],"ATTM AHHM AHHW OOOW OOOS"),Kh],stupino:[At([280,500,610,900],[100,165,245,400,500,700,800],".TTM OTTM OTTW OSHW LSHA LLLA .LL."),At([280,500,610,900],[120,180,330,600,700],"AHHW ASHW ASHC ADDC .DD.")],forester2:[At([220,340,760,885,1100],[290,500,800,960],"MWAAC TLLHw KLLDD ..L..")],elba:[At([225,295,415,515,800],[325,540,900],"MMWAA TTHSS OOOOO"),At([280,400,510,800],[345,555,900],"AACC WHHS DDEE")],garage:[At([350,575,795,1250,1700],[305,500,800,1e3],"KSMAR KLLAR WLLTR .LL.."),At([350,575,795,1250],[300,400,510,800,1e3],"ASGC AHHC AHHD WHHD .NN.")],barnfamily:[At([360,570,630,880,1200],[260,450,520,800],"AWMMO AHHHO CHDDO CTDDO")],comfort:[At([400,570,800],[315,650,800],"KAA LHW L..")],family5:[At([440,650,820,1e3,1200],[380,540,900],"LAACC LHHHW KMwTD")],comfort3:[At([460,605,650,1e3],[215,375,610,760],"KWWA KHHA LTHC L...")],cozy2:[At([255,340,520,800],[345,550,750,900],"LLLK SHHW AATM AA.."),At([255,340,520,800],[345,550,750,900],"AACC SHHG DDHW DD..")],dachnik66:[At([165,310,600],[265,440,600],"KKL WHL HH.")],ruza:[At([350,570,790,1150],[180,275,465,690,900],"MSWA KSWA KLLA KLLT .LL."),At([350,560,790,1150],[230,355,700,900],"ASWC AHHC GHHD .HH.")],family3:[K_],timbaxl:[At([195,310,445,575,640,890],[335,565,800,865,1015],"MWWAAA TTHSSS TOOOOO .OOOOO .OOO.."),At([195,310,445,575,640,890],[345,565,800,865,1015],"AAACCC WWHSSS QDDGGG .DDGGG .DD...")],lubimy:[At([370,555,840],[250,490,600],"KSW LHX L.."),At([385,565,840],[220,290,410,515,600],"ASC AHC DHC DPC D..")],comfort4:[At([295,415,435,675,850,1e3],[350,570,765,1050],"AAACC. WHHHT. MMMLLL KKKLLL")],house68:[At([175,310,410,600],[410,545,620,660,800],"KKAA WHHS MHHS MHHH MM.."),At([175,300,410,600],[400,570,800],"AACC WHHS DDDD")],svetly:[At([320,400,525,650,725,1100],[240,345,420,515,575,750],"LLWwAA LLHHHA KGGHHC KGGTHC KMMTTC KMMTTC")],ruzamini:[At([300,500,700,1e3],[240,405,600,750],"ASWO ALLO TLLO .LL."),At([300,495,700,1e3],[235,440,620],"ASWC AHHC G..g")],lubimy3:[Yh,qh],familymini:[At([350,510,650,1e3],[190,390,470,750],"AWWO AHHO CHHO CTMO")],family7:[At([390,650,720,945,1100,1380],[270,315,500,620,870,950,1100],".OOOAA ROOOAA RMMOGW RCCHHW RCCTTD .CCTTD .CC..D")],dachnik68:[jh(600)],barn609:[At([170,475,515,813],[125,300,609],"TWWX OOOX OOOY")],favorit:[At([425,580,680,850,970],[320,590,665,900],"OAAA. OHHHH OHHH. MWWT."),At([425,580,850,970],[315,440,460,590,690,900],"AAC. AHSS AHSS DHHH DHN. DWN.")],comfort2:[At([335,400,575,900],[180,305,420,605,750],"KKWA KKHA LLHC LLTC LL..")],sirius:[At([300,500,1e3],[160,300],"XWO XTO")],viking:[At([210,345,400,500,690,800],[440,625,950],"KKLLLL SHHHT. MWWAA."),At([220,310,380,510,700,800],[435,625,950],"AACCCC SHHHP. WWDDD.")],barn795:[At([235,310,500,700],[375,570,800,950],"LLLK SHHW AATM AA.."),At([235,310,350,500,700],[375,570,800,950],"XXYYY SHHHW DDDDP DD...")],ruza2:[At([185,350,565,790,1150],[300,330,440,680,880],"MISWA MKLLA KKLLA KKLLT ..LL."),At([350,555,790,1150],[230,355,475,700,900],"ASWC AHHC AHHD GEED .EE.")],lubimy2:[At([390,590,900],[245,380,540,650],"KSW LHA LTA L.."),At([390,590,900],[240,315,425,550,650],"ASC AHC DHC DPC D..")],family4:[At([335,455,565,645,750,990,1500],[265,405,440,595,810],"AWWwMKK AHHHHHL CHGGDDL CHGGDDL CTGGDDL")],greymini:[At([365,610,640,790,1200],[335,405,480,655,715,860],"ACCCO AHHHO DHHHO DWWTO DwwTO DwwTM")],dachnik65:[At([290,500],[245,400],"XK XH")],barn59:[At([300,570,690,900],[295,500],"OXYY OHHW")],family1:[At([320,450,530,650,740,1050],[290,435,750],"AMWWKK AHHHLL CCTTLL")],grey:[At([280,390,555,595,815,1e3,1060,1160,1450],[365,565,725,940],"AALLLLLCC WHLLLLLhw DDTUUMMEE DDTGGMMEE")],cozy:[At([395,575,800],[155,270,355,475,515,660,850,950],".TM KTM KHW KHW LHW LHS LLS LL."),Kh],barn:[Wh(900,370,570,460),Xh(900,365,550)],dachnikm:[At([290,600],[95,180,265,600],"WS WT OT OO"),At([255,500,575],[95,195,600],"HSS HHH AAA")],family2:[At([335,530,835,1200],[275,355,475,535,800],"AWCO AHCO DHHO DTMO DTMO")],house66:[At([175,310,600],[230,415,440,600],"KKL WHL SHL SH."),At([195,300,600],[420,600],"AAC SHH")],sirius73:[At([225,730],[170,320],"WO HO")],barn69:[At([310,510,900],[180,300,400,600],"OWX OHX OHY .HY")],dachnik67:[jh(500)],bordo2:[At([345,535,610,795,900],[410,620,770,1e3],"KLLLL WHHSS GTHAA MTTAA"),At([345,430,530,630,900],[300,430,645,1e3],"AGGGC AHHHC WHHSS DDEEE")]},Vl="0123456789abcdefghijklmnopqrstuv",no=24,Ka=n=>[...new Set(n)].sort((t,e)=>t-e),ir=n=>[...new Set(n.join(""))].filter(t=>t!=="."),Wl=n=>Array.from(n[0],(t,e)=>n.map(i=>i[e]).join("")),$_=(n,t)=>t?[n.y,n.x,Wl(n.rows)]:[n.x,n.y,n.rows],Yr=n=>!!n&&n!==".";function Mc(n,t,e,i){function s(r,a){const o=[0],l=[];for(let c=0;c<a.length;c++)a[c]!==l.at(-1)?(o.push(r[c+1]),l.push(a[c])):o[o.length-1]=r[c+1];return[o,l]}return[t,e]=s(t,e),[n,e]=s(n,Wl(e)),{x:n,y:t,rows:Wl(e),labels:Object.fromEntries(ir(e).map(r=>[r,i[r]]))}}function Xl([n,t,e]){const i=ir(e),s=Object.fromEntries(i.map((r,a)=>[Vl[a],j_[r]||r]));return Mc([0,...n],[0,...t],e.map(r=>Array.from(r,a=>a==="."?a:Vl[i.indexOf(a)]).join("")),s)}function Dr(n){return n.custom?Array.from({length:n.floorCount},()=>Xl([[n.custom.width],[n.custom.depth],["X"]])):Z_[n.id].map(Xl)}const Zh=(n,t)=>n.findIndex(e=>e>t)-1;function Wu(n,t,e){const i=t.slice(0,-1).map(s=>Zh(n.x,s));return e.slice(0,-1).map(s=>i.map(r=>n.rows[Zh(n.y,s)][r]).join(""))}function J_(n,t){if(n.x.at(-1)!==t.x.at(-1)||n.y.at(-1)!==t.y.at(-1))return!1;const e=Ka([...n.x,...t.x]),i=Ka([...n.y,...t.y]),s=r=>Wu(r,e,i).join("").replace(/[^.]/g,"#");return s(n)===s(t)}function Xu(n){const t=n.map(i=>[...i]),e=new Set;for(let i=0;i<t.length;i++)for(let s=0;s<t[i].length;s++){const r=t[i][s];if(!Yr(r))continue;if(e.has(r))return!1;e.add(r);const a=[[s,i]];for(;a.length;){const[o,l]=a.pop();t[l]?.[o]===r&&(t[l][o]=null,a.push([o+1,l],[o-1,l],[o,l+1],[o,l-1]))}}return!0}function Yu(n,t){const{x:e,y:i,rows:s,labels:r}=n,a=o=>Array.isArray(o)&&o.length>=2&&o.length<=64&&o[0]===0&&o.every((l,c)=>Number.isInteger(l)&&(!c||l>o[c-1]));return a(e)&&a(i)&&Array.isArray(s)&&s.length===i.length-1&&s.every(o=>typeof o=="string"&&o.length===e.length-1&&/^[.0-9a-v]+$/.test(o))&&ir(s).length<=no&&ir(s).every(o=>typeof r[o]=="string"&&Object.hasOwn(Oi,r[o]))&&J_(n,t)&&Xu(s)}function $h(n,t,e){const i=(r,a)=>r.map(o=>Math.round(o*a/r.at(-1))),s={...n,x:i(n.x,t),y:i(n.y,e)};return Yu(s,Xl([[t],[e],["X"]]))?s:null}function yc(n,t){n.rows.forEach((e,i)=>Array.from(e,(s,r)=>{Yr(s)&&t(s,n.x[r],n.y[i],n.x[r+1],n.y[i+1])}))}function Di(n){const t={};return yc(n,(e,i,s,r,a)=>{const o=t[e]??={id:e,kind:n.labels[e],area:0,score:0};o.area+=(r-i)*(a-s)}),n.rows.forEach((e,i)=>Array.from(e,(s,r)=>{if(!Yr(s))return;const a=t[s],o=n.x[r],l=n.y[i];let c=e.length;for(let u=i;u<n.rows.length&&n.rows[u][r]===s;u++){let h=r;for(;h<c&&n.rows[u][h]===s;)h++;c=h;const p=n.x[h]-o,m=n.y[u+1]-l,_=p*m*Math.min(p/m,1.8,m/p*3);_>a.score&&Object.assign(a,{x:o,y:l,w:p,h:m,score:_})}})),Object.values(t)}function Ci(n){const t=[];for(const e of[0,1]){const[i,s,r]=$_(n,e);for(let a=0;a<i.length;a++){let o;for(let l=0;l<r.length;l++){const c=r[l][a-1]||".",u=r[l][a]||".";if(c===u){o=null;continue}const h=!Yr(c)||!Yr(u);let p=a,m=a;for(;p>0&&r[l][p-1]===c;)p--;for(;m<r[l].length&&r[l][m]===u;)m++;const _=Math.min(i[a],i[p]+75),v=Math.max(i[a],i[m]-75);o&&o.a===c&&o.b===u?(o.end=s[l+1],o.low=Math.max(o.low,_),o.high=Math.min(o.high,v)):(o={axis:e,pos:i[a],start:s[l],end:s[l+1],outer:h,a:c,b:u,low:_,high:v},t.push(o))}}}return t}function qu(n,t,e,i,s){const r=t?n.x:Ka([...n.x,e]),a=t?Ka([...n.y,e]):n.y;if(r.length>64||a.length>64)return n;const o=Wu(n,r,a).map((l,c)=>Array.from(l,(u,h)=>t?s(u,a[c],r[h]):s(u,r[h],a[c])).join(""));return Xu(o)?Mc(r,a,o,i):n}function Ca(n,t,e){if(t.outer)return t;const i=Ci(n).filter(l=>!l.outer&&l.axis===t.axis&&l.pos===t.pos),s=i.findIndex(l=>l.start===t.start);if(s<0)return t;let r=s,a=s;for(;r>0&&i[r-1].end===i[r].start;)r--;for(;a<i.length-1&&i[a].end===i[a+1].start;)a++;const o=e?i.slice(r,a+1):[i[s]];return{...i[s],chain:o,joined:a>r,low:Math.max(...o.map(l=>l.low)),high:Math.min(...o.map(l=>l.high))}}function Jh(n,t,e){if(t.outer||!Number.isFinite(e))return n;const i=Math.max(t.low,Math.min(t.high,Math.round(e)));if(t.pos===i)return n;const s=Math.min(i,t.pos),r=Math.max(i,t.pos);return qu(n,t.axis,i,n.labels,(a,o,l)=>{if(o<s||o>=r)return a;const c=(t.chain||[t]).find(u=>l>=u.start&&l<u.end);return c&&(a===c.a||a===c.b)?i>t.pos?c.a:c.b:a})}function Q_(n,t,e,i="X"){const s=Di(n).find(h=>h.id===t),r=Object.keys(n.labels);if(!s||r.length>=no||!Object.hasOwn(Oi,i))return null;const a=[...Vl].find(h=>!r.includes(h)),o=e?s.y:s.x,l=e?s.h:s.w;if(l<150)return null;const c=Math.round(o+l/2),u=qu(n,e,c,{...n.labels,[a]:i},(h,p)=>h===t&&p>=c?a:h);return u===n?null:{grid:u,next:a}}function t2(n,t,e){return Ci(n).some(i=>!i.outer&&(i.a===t&&i.b===e||i.a===e&&i.b===t))?Mc(n.x,n.y,n.rows.map(i=>i.replaceAll(t,e)),n.labels):n}const yn=n=>String(+(n/100).toFixed(2)).replace(".",","),di=n=>String(+(n/1e4).toFixed(2)).replace(".",",")+" м²",ju=n=>Di(n).reduce((t,e)=>t+e.area,0);function e2(n){const t=n.map(({x:e,y:i,rows:s,labels:r})=>[e,i,s,ir(s).map(a=>r[a]).join("")]);return btoa(JSON.stringify(t)).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function n2(n,t){try{if(!t||t.length>24e3||!/^[a-zA-Z0-9_-]+$/.test(t))return null;const e=JSON.parse(atob(t.replaceAll("-","+").replaceAll("_","/"))),i=Dr(n);if(!Array.isArray(e)||e.length!==i.length)return null;const s=e.map(([r,a,o,l])=>{if(typeof l!="string"||l.length>no)throw Error();const c=Object.fromEntries(ir(o).map((u,h)=>[u,l[h]]));return{x:r,y:a,rows:o,labels:c}});return s.every((r,a)=>Yu(r,i[a]))?s:null}catch{return null}}const Ku={width:900,depth:600,levels:1,roof:0,windows:0,porch:0,terrace:0},i2={roof:[["Барн","barn"],["Двускатная","dachnik68"],["Вальмовая","bordo"],["Плоская","sirius"],["Поперечная","individual"]],windows:[["Панорамные","barn798"],["Классика","svoi"],["Узкие","grey"],["В пол","barnfamily"]],porch:[["Без навеса"],["Крыльцо","individual"],["С козырьком","barn68"],["Веранда","dachnik64"],["Терраса","barn611"]],terrace:[["Нет"],["Слева","timba"],["Справа","sapfir"]]};function Sc(n){return"my"+[n.width/50,n.depth/50,n.levels,n.roof,n.windows,n.porch,n.terrace].map(t=>t.toString(36)).join("")}function bc(n){if(!/^my[8-s][8-s][12][0-4][0-3][0-4][0-2]$/.test(n))return null;const[t,e,i,s,r,a,o]=[...n.slice(2)].map(B=>parseInt(B,36)),l=t*50,c=e*50,u=l/100,h=c/100,p=i===2,m={width:l,depth:c,levels:i,roof:s,windows:r,porch:a,terrace:o},_=["gable","gable","hip","flat","cross"][s],v=s===3?.18:Math.min(3.35,(s===4?h:s===2?Math.min(u,h):u)*[.27,.31,.25,0,.24][s]),d=p?s<2?5.25:6.25:3.52,f=["f","w","r","v"][r],x=u<5?18:23,b=(B,Y=x)=>B+Y+B+(100-Y),M=p?"/"+b(r===0&&s<2?"t":f):"",T=b(r===2?"r":"w",25)+(p?"/"+b("w",25):""),P=f+x+"d50"+f+(100-x)+M,A=b(r===0&&!p?"p":f)+M,I=ns(u,h,_,d,v,[P,T,A,T],0,0,{tight:s===0}),E=[re(0,0,Math.min(2.15,u),.92,"open")];a===1&&(E[0]=re(0,0,Math.min(3.75,u),1.85,"truss")),a===2&&(E[0]=re(0,0,2.52,1.58,"shed")),a===3&&(E[0]=re(0,0,u,2,s<2&&!p?"span":"shed",0,{bars:!0,truss:s<2&&!p})),a===4&&(E[0]=re(0,0,u,3,"open",0,{wide:!0})),o&&E.push(re(o===1?3:1,0,Math.min(h,6),2.75,"shed",0,{screen:!0}));const w=qt(I,"barn",E,{angle:.56});ui[n]=w;const F={...es,roof:["seam",4],guard:!1};return{id:n,custom:m,name:"Свой дом",file:"Studio-"+n,dimensions:yn(l)+"×"+yn(c),area:di(l*c*i),floors:p?"2 этажа":"1 этаж",floorCount:i,bedrooms:"Свой проект",trim:"Антрацит",zones:{front:"Передняя и задняя",side:"Боковые стены"},plans:[],planNames:[],views:[],start:F,design:w,camera:w.camera,url:"https://ddomst.ru/projects"}}const s2=[["sapfir","dom-karkasnyi-8x8-sapfir","Сапфир","8×8",127.2,2,3,2,4],["individual","dom-karkasnyi-6x12-individualnyi","Индивидуальный","6×12",74.2,1,3,1,4],["timba","dom-karkasnyi-9x9-timba","Тимба","9×9",149,2,5,2,4],["dachnik64","dom-karkasnyi-6x4-dacnik","Дачник","6×4",22.06,1,1,1,4],["family6","dom-karkasnyi-152x14-semeinyi-6","Семейный-6","15,2×14",157.4,1,4,1,4],["bordomini","dom-karkasnyi-75x75-bordo-mini","Бордо мини","7,5×7,5",103.8,2,4,2,4],["barn798","dom-karkasnyi-7x98-barn","Барн","7×9,8",117.8,2,4,2,4],["bordo","dom-karkasnyi-85x80-bordo","Бордо","8,5×8",134.1,2,4,2,4],["barn68","dom-karkasnyi-6x8-barn","Барн","6×8",76.7,2,3,2,4],["forester","dom-karkasnyi-95x85-forester","Форестер","9,5×8,5",72.6,1,2,1,4],["barn611","dom-karkasnyi-6x11-barn","Барн","6×11",62.3,1,2,1,4],["lubimy4","dom-karkasnyi-8x95-liubimyi-4","Любимый-4","8×9,5",130,2,4,2,4],["cozymini","dom-karkasnyi-7x8-uiutnyi-mini","Уютный мини","7×8",99.7,2,4,2,4],["stupino","dom-karkasnyi-8x9-stupino","Ступино","8×9",140.3,2,4,2,4],["forester2","dom-karkasnyi-110x110-forester-2","Форестер-2","11×11",111.9,1,3,2,4,["План","Объёмный план"]],["elba","dom-karkasnyi-8x9-elba","Эльба","8×9",146.6,2,5,2,4],["garage","dom-karkasnyi-10x21-s-garazom-i-terrasoi","С гаражом и террасой","10×21",269.9,2,5,2,4],["barnfamily","dom-karkasnyi-15x8-barn-semeinyi","Барн — Семейный","15×8",120,1,3,1,3],["comfort","dom-karkasnyi-75x8-komfortnyi","Комфортный","7,5×8",48.3,1,1,1,4],["family5","dom-karkasnyi-9x15-semeinyi-5","Семейный-5","9×15",125.9,1,3,1,4],["comfort3","dom-karkasnyi-85x10-komfortnyi-3-s-terrasoi","Комфортный-3 с террасой","8,5×10",94.05,1,2,1,4],["cozy2","dom-karkasnyi-80x90-uiutnyi-2","Уютный-2","8×9",123.6,2,4,2,4],["dachnik66","dom-karkasnyi-6x6-dacnik","Дачник","6×6",31.77,1,1,1,4],["ruza","dom-karkasnyi-140x90-ruza","Руза","14×9",189,2,4,2,4],["family3","dom-karkasnyi-15x8-semeinyi-3","Семейный-3","15×8",115.8,1,3,2,4,["Вариант 1","Вариант 2"]],["timbaxl","dom-karkasnyi-89x1015-timba-xl","Тимба XL","8,9×10,15",161.4,2,4,2,4],["lubimy","dom-karkasnyi-6x84-liubimyi","Любимый","6×8,4",85.24,2,4,2,4],["comfort4","dom-karkasnyi-10x11-komfortnyi-4","Комфортный-4","10×11",100.5,1,2,1,4],["house68","dom-karkasnyi-6x8","Каркасный дом","6×8",82.7,2,4,2,4],["svetly","dom-karkasnyi-11x75-svetlyi","Светлый","11×7,5",90.5,1,2,2,4,["План","Объёмный план"]],["ruzamini","dom-karkasnyi-75x10-ruza-mini","Руза-мини","7,5×10",132.9,2,3,2,4],["lubimy3","dom-karkasnyi-8x95-liubimyi-3","Любимый-3","8×9,5",136,2,4,2,4],["familymini","dom-karkasnyi-125x75-semeinyi-mini","Семейный мини","12,5×7,5",89,1,2,1,4],["family7","dom-karkasnyi-138x110-semeinyi-7","Семейный-7","13,8×11",126.5,1,3,1,4],["dachnik68","dom-karkasnyi-6x8-dacnik","Дачник","6×8",44.2,1,1,1,4],["svoi","dom-karkasnyi-6x9-dlia-svoix","для СВОих","6×9",52,1,2,1,4],["barn609","dom-karkasnyi-609x1023-barn","Барн","6,09×10,23",54.2,1,2,1,4],["favorit","dom-karkasnyi-97x90-favorit","Фаворит","9,7×9",138.5,2,4,2,4],["comfort2","dom-karkasnyi-75x9-komfortnyi-2","Комфортный-2","7,5×9",60.95,1,2,1,4],["sirius","dom-karkasnyi-3x10-sirius","Сириус","3×10",25.1,1,1,1,1],["viking","dom-karkasnyi-8x95-viking","Викинг","8×9,5",131.3,2,4,2,4],["barn795","dom-karkasnyi-7x95-barn","Барн","7×9,5",110.4,2,3,2,4],["ruza2","dom-karkasnyi-146x91-ruza-2","Руза-2","14,6×9,1",201,2,5,2,4],["lubimy2","dom-karkasnyi-65x90-liubimyi-2","Любимый-2","6,5×9",99.2,2,4,2,4],["family4","dom-karkasnyi-15x81-semeinyi-4","Семейный-4","15×8,1",115.6,1,3,1,4],["greymini","dom-karkasnyi-15x86-grei-mini","Грей мини","15×8,6",118.4,1,3,1,4],["dachnik65","dom-karkasnyi-6x5-dacnik","Дачник","6×5",27.38,1,1,1,4],["barn59","dom-karkasnyi-50x90-barn-odnoetaznyi","Барн","5×9",38.6,1,2,1,4],["family1","dom-karkasnyi-135x75-semeinyi-1","Семейный-1","13,5×7,5",99.7,1,2,1,4],["grey","dom-karkasnyi-145x94-grei","Грей","14,5×9,4",116.6,1,4,1,4],["cozy","dom-karkasnyi-80x95-uiutnyi","Уютный","8×9,5",107,2,3,2,4],["barn","dom-karkasnyi-6x9-barn","Барн","6×9",96.1,2,3,2,4],["dachnikm","dom-karkasnyi-60x60-dacnik-m","Дачник-М","6×6",57.56,2,2,2,4],["family2","dom-karkasnyi-15x8-semeinyi-2","Семейный-2","15×8",115.9,1,3,1,4],["house66","dom-karkasnyi-6x6","Каркасный дом","6×6",60.7,2,2,2,4],["sirius73","dom-karkasnyi-73x58-s-terrasoi-sirius","Сириус с террасой","7,3×5,8",38.25,1,1,2,1,["План","Объёмный план"]],["barn69","dom-karkasnyi-60x90-barn-odnoetaznyi","Барн","6×9",47.08,1,2,1,4],["dachnik67","dom-karkasnyi-6x7-dacnik","Дачник","6×7",38.17,1,1,1,4],["bordo2","dom-karkasnyi-100x95-bordo-2","Бордо-2","10×9,5",182.2,2,5,2,4]],wn={barn:{id:"barn",name:"Барн",dimensions:"6×9",area:"96,1 м²",floors:"2 этажа",bedrooms:"3 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-6x9-barn",cover:"projects/barn.webp",plans:["plan-1.jpg","plan-2.jpg"],file:"Barn-6x9",start:es,inserts:!0,trim:"Чёрные",camera:{angle:-.982,pitch:.156,target:2.98,minHeight:11.82,extent:9.12}},svoi:{id:"svoi",name:"для СВОих",dimensions:"6×9",area:"52 м²",floors:"1 этаж",bedrooms:"2 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-6x9-dlia-svoix",cover:"projects/svoi.webp",plans:["plan-svoi.jpg"],file:"Svoi-6x9",inserts:!1,trim:"Белые",start:{...es,front:["siding",2],side:["siding",2],uniform:!0,roof:["shingle",4],windows:["pvc",0],soffits:["perforated",0],base:["stone",4],porch:["timber",4],guard:!1,trim:!0},camera:{angle:-.785,pitch:.176,target:2.25,minHeight:9.94,extent:7.7}},timbaxl:{id:"timbaxl",name:"Тимба XL",dimensions:"8,9×10,15",area:"161,4 м²",floors:"2 этажа",bedrooms:"4 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-89x1015-timba-xl",cover:"projects/timbaxl.webp",plans:["plan-timba-1.jpg","plan-timba-2.jpg"],file:"Timba-XL",inserts:!1,trim:"Белые",zones:{front:"Первый этаж",side:"Второй этаж"},start:{...es,front:["brick",0],side:["siding",5],roof:["tile",4],windows:["pvc",0],soffits:["perforated",0],base:["brick",10],porch:["timber",0],guard:!1,trim:!0,carport:!0},camera:{angle:.33,pitch:.156,target:3.34,minHeight:12.4,extent:10.46,width:22.3}}},r2={slate:["brick",9,4],coffee:["timber",4,4],ash:["brick",9,4,!1,["siding",6]],red:["siding",12,4],blue:["siding",13,4],azure:["siding",17,6],yellow:["siding",15,4],teal:["siding",14,4],orange:["siding",16,4],sand:["timber",7,6],cream:["siding",1,6],ivory:["brick",6,6,!0],granite:["brick",7,6,!0],latte:["brick",8,6,!0],sage:["siding",10,4],tan:["brick",0,4],dust:["siding",11,4],ice:["siding",6,4],barn:["plank",1,4,!0,["metal",4]],whitebarn:["plank",6,5,!0,["metal",5]],blackbarn:["plank",2,5,!0,["metal",5]],modular:["plank",11,5,!0,["metal",5]],modern:["plank",2,5,!0,["metal",5]],graphite:["siding",5,4],cedar:["timber",2,4],half:["siding",0,6,!0],brick:["brick",2,4],contrast:["siding",0,4,!0,["timber",3]]},Qh=(n,t)=>Array.from({length:n},(e,i)=>t+(i+1)+".webp");for(const[n,t,e,i,s,r,a,o,l,c]of s2){const u="houses/"+n;if(!Object.hasOwn(wn,n)){const p=ui[n],[m,_,v,d=!1,f]=r2[p.finish],x=[m,_],b={...es,front:x,side:f||x,uniform:!f,roof:[p.blocks[0].tight?"seam":p.blocks[0].roof==="flat"?"metal":"tile",v],windows:["pvc",d?3:0],soffits:["perforated",d?4:0],base:["stone",4],porch:["timber",d?4:7],guard:!1,trim:!0,rail:!p.decks[0]?.wide};wn[n]={id:n,name:e,dimensions:i,area:String(s).replace(".",",")+" м²",floors:r===2?"2 этажа":"1 этаж",bedrooms:a+(a===1?" спальня":a===5?" спален":" спальни"),cover:u+".webp",plans:Qh(o,u+"-p"),file:n,url:"https://ddomst.ru/projects/"+t,trim:d?"Антрацит":"Белые",zones:p.storeys?{front:"Первый этаж",side:"Второй этаж"}:{front:"Передняя и задняя",side:"Боковые стены"},start:b,design:p,camera:p.camera}}const h=wn[n];h.views=Qh(l,u+"-v"),h.planNames=c||(o===2?["1 этаж","2 этаж"]:["План"]),h.areaValue=s,h.floorCount=r,h.beds=a,n.startsWith("sirius")&&(h.plans.push(...h.views),h.planNames=[...h.planNames,"План с мебелью"],h.views=[])}const sr=n=>n.name+" "+n.dimensions+" м",Zu=n=>[n.area,n.floors,n.bedrooms],qr=wn.barn;function a2(n,t,e=!1,i,s=null,r=""){const a=s?"~f"+e2(s):"",o=r?"~e"+r:"";return(n===qr?"":n.id+"-")+as(t)+Zo(i)+(e?"~v":"")+a+o}function jr(n){n==="create"&&(n=Sc(Ku)+"~eb");const t=n.match(/~e([b12])$/)?.[1];t&&(n=n.slice(0,-3));const[e,i,...s]=n.split("~f");if(s.length)return null;n=e;const r=n.endsWith("~v"),a=(r?n.slice(0,-2):n).split("~p");if(a.length>2)return null;const o=a[0],l=o.indexOf("-"),c=Object.hasOwn(wn,o)||o.startsWith("my")&&l<0,u=c?o:l<0?qr.id:o.slice(0,l),h=Object.hasOwn(wn,u)?wn[u]:bc(u);if(!h)return null;const p=c?{...h.start}:G_(o.slice(l+1),h.start);if(!p)return null;const m={project:h,settings:p};if(i!==void 0){const _=n2(h,i);if(!_)return null;m.plans=_}if(t){if(t==="b"?!h.custom:Number(t)>h.floorCount)return null;m.view=t}return r&&(m.evening=!0),a.length===2&&(m.plot=pf(u,a[1]),!m.plot)?null:m}const Vo="#263e39",Wo="#087855";function Yl(n){return n.axis?[n.start,n.pos,n.end,n.pos]:[n.pos,n.start,n.pos,n.end]}function ql(n,t="",e=null,i=!1){const s=n.x.at(-1),r=n.y.at(-1),a=Math.max(570,s,r)/900,o=64*a,l=9*a,c=15*a,u=['<svg xmlns="http://www.w3.org/2000/svg" class="blueprint" role="group" aria-label="Схема этажа" viewBox="'+[-o,-o,s+o*1.35,r+o*1.35].join(" ")+'" font-family="Onest Variable, Arial, sans-serif">'],h=(d,f,x,b="")=>'<path d="M'+d[0]+" "+d[1]+"L"+d[2]+" "+d[3]+'" stroke="'+f+'" stroke-width="'+x+'" '+b+"/>";function p(d,f){u.push('<g transform="'+f+'" stroke="#739187" stroke-width="'+a*1.3+'">','<path d="M0 0H'+d+"M0 "+-12*a+"v"+24*a+"M"+d+" "+-12*a+"v"+24*a+'"/>','<rect x="'+(d/2-a*59)+'" y="'+-17*a+'" width="'+a*118+'" height="'+a*34+'" fill="#eff5f1" rx="'+11*a+'" stroke="none"/>','<text text-anchor="middle" x="'+d/2+'" y="'+8*a+'" font-size="'+a*23+'" fill="#436459" stroke="none" font-weight="570">'+yn(d)+" м</text></g>")}p(s,"translate(0 "+-37*a+")"),p(r,"translate("+-37*a+" "+r+") rotate(-90)");const m=Di(n),_={};yc(n,(d,f,x,b,M)=>_[d]=(_[d]||"")+"M"+f+" "+x+"H"+b+"V"+M+"H"+f+"Z");for(const[d,f]of m.entries()){const[x,b]=Oi[f.kind],M=t===f.id,T=x+" · "+di(f.area);u.push('<path d="'+_[f.id]+'" fill="'+(M?"#c2ebd5":b)+'" data-room="'+f.id+'" '+(i?'role="button" tabindex="0" aria-label="'+T+'" aria-pressed="'+M+'"':"")+"><title>"+T+"</title></path>");const P=f.x+f.w/2,A=f.y+f.h/2,I=Math.min((i&&globalThis.innerWidth<590?30:24)*a,f.h*.3,(f.w-19*a)/(Math.max(7,x.length)*.56)),E=I<15*a,w=E?Math.min(25*a,f.w*.43,f.h*.4):I;u.push('<g pointer-events="none" text-anchor="middle" transform="translate('+P+" "+A+')" fill="'+(M?"#00593f":Vo)+'" font-size="'+w+'">'),E?u.push('<text y="'+w*.32+'" font-weight="680">'+(d+1)+"</text>"):u.push('<text y="'+-w*.28+'" font-weight="650">'+x+'</text><text y="'+w*1.02+'" font-size="'+w*.91+'" opacity=".85">'+di(f.area)+"</text>"),u.push("</g>")}const v=Ci(n);for(const d of v)u.push(h(Yl(d),Vo,d.outer?c:l,'stroke-linecap="square" pointer-events="none"'));if(i)for(const[d,f]of v.entries()){if(f.outer)continue;const x=Yl(f),b=(x[0]+x[2])/2,M=(x[1]+x[3])/2,T=e&&e.axis===f.axis&&e.pos===f.pos&&(e.chain||[e]).some(A=>A.start===f.start),P=T?Wo:"#668b7d";u.push('<g data-wall="'+d+'" role="button" tabindex="0" aria-label="Перегородка '+yn(f.end-f.start)+' м" class="'+(f.axis?"across":"upright")+'">',h(x,"transparent",42*a),h(x,T?"#04965b":Vo,T?l*1.48:l)),f.end-f.start>=52*a&&u.push('<g transform="translate('+b+" "+M+") rotate("+(f.axis?90:0)+") scale("+a+')">','<rect x="-20" y="-13" width="40" height="26" rx="12" stroke="'+P+'" fill="'+(T?Wo:"white")+'" stroke-width="2"/>','<path d="M-5 -5L-11 0L-5 5M5 -5L11 0L5 5" stroke="'+(T?"white":Wo)+'" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'),u.push("</g>")}return u.push("</svg>"),u.join("")}const tu={type:"change"},Ec={type:"start"},$u={type:"end"},Pa=new fc,eu=new li,o2=Math.cos(70*Ya.DEG2RAD),Ce=new q,nn=2*Math.PI,ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xo=1e-6;class l2 extends sm{constructor(t,e=null){super(t,e),this.state=ce.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ys.ROTATE,MIDDLE:Ys.DOLLY,RIGHT:Ys.PAN},this.touches={ONE:Vs.ROTATE,TWO:Vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new ss,this._lastTargetPosition=new q,this._quat=new ss().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gh,this._sphericalDelta=new gh,this._scale=1,this._panOffset=new q,this._rotateStart=new zt,this._rotateEnd=new zt,this._rotateDelta=new zt,this._panStart=new zt,this._panEnd=new zt,this._panDelta=new zt,this._dollyStart=new zt,this._dollyEnd=new zt,this._dollyDelta=new zt,this._dollyDirection=new q,this._mouse=new zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=h2.bind(this),this._onPointerDown=c2.bind(this),this._onPointerUp=u2.bind(this),this._onContextMenu=v2.bind(this),this._onMouseWheel=p2.bind(this),this._onKeyDown=m2.bind(this),this._onTouchStart=g2.bind(this),this._onTouchMove=_2.bind(this),this._onMouseDown=f2.bind(this),this._onMouseMove=d2.bind(this),this._interceptControlDown=x2.bind(this),this._interceptControlUp=M2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tu),this.update(),this.state=ce.NONE}update(t=null){const e=this.object.position;Ce.copy(e).sub(this.target),Ce.applyQuaternion(this._quat),this._spherical.setFromVector3(Ce),this.autoRotate&&this.state===ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=nn:i>Math.PI&&(i-=nn),s<-Math.PI?s+=nn:s>Math.PI&&(s-=nn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ce.setFromSpherical(this._spherical),Ce.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ce),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ce.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ce.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Pa.origin.copy(this.object.position),Pa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pa.direction))<o2?this.object.lookAt(this.target):(eu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pa.intersectPlane(eu,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Xo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xo||this._lastTargetPosition.distanceToSquared(this.target)>Xo?(this.dispatchEvent(tu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?nn/60*this.autoRotateSpeed*t:nn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ce.setFromMatrixColumn(e,0),Ce.multiplyScalar(-t),this._panOffset.add(Ce)}_panUp(t,e){this.screenSpacePanning===!0?Ce.setFromMatrixColumn(e,1):(Ce.setFromMatrixColumn(e,0),Ce.crossVectors(this.object.up,Ce)),Ce.multiplyScalar(t),this._panOffset.add(Ce)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ce.copy(s).sub(this.target);let r=Ce.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function c2(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function h2(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function u2(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($u),this.state=ce.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function f2(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ys.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ce.DOLLY;break;case Ys.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ce.ROTATE}break;case Ys.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ce.PAN}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(Ec)}function d2(n){switch(this.state){case ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function p2(n){this.enabled===!1||this.enableZoom===!1||this.state!==ce.NONE||(n.preventDefault(),this.dispatchEvent(Ec),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent($u))}function m2(n){this.enabled!==!1&&this._handleKeyDown(n)}function g2(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ce.TOUCH_ROTATE;break;case Vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ce.TOUCH_PAN;break;default:this.state=ce.NONE}break;case 2:switch(this.touches.TWO){case Vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ce.TOUCH_DOLLY_PAN;break;case Vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ce.TOUCH_DOLLY_ROTATE;break;default:this.state=ce.NONE}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(Ec)}function _2(n){switch(this._trackPointer(n),this.state){case ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ce.NONE}}function v2(n){this.enabled!==!1&&n.preventDefault()}function x2(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function M2(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function y2(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new an;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(h.morphAttributes[m])}if(t){let m;if(e)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(e){let u=0;const h=[];for(let p=0;p<n.length;++p){const m=n[p].index;for(let _=0;_<m.count;++_)h.push(m.getX(_)+u);u+=n[p].attributes.position.count}l.setIndex(h)}for(const u in r){const h=nu(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<h;++p){const m=[];for(let v=0;v<a[u].length;++v)m.push(a[u][v][p]);const _=nu(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(_)}}return l}function nu(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new En(a,e,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let p=0,m=u.count;p<m;p++)for(let _=0;_<e;_++){const v=u.getComponent(p,_);o.setComponent(p+h,_,v)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const S2=new fs;function ps(){const n=new ke,t=new Map;function e(h,p={}){return p.map||Object.keys(p).length?new ja({color:h,...p}):(t.has(h)||t.set(h,new ja({color:h})),t.get(h))}function i(h,p=0,m=0,_=0,v=0){const d=new ke;return h.add(d),d.position.set(p,m,_),d.rotation.y=v,d}function s(h,p,m,_=0,v=0,d=0){const f=new Fe(p,typeof m=="string"?e(m):m);return f.position.set(_,v,d),h.add(f),f}function r(h,p,m,_,v,d,f,x){const b=s(h,S2,p,m,_,v);return b.scale.set(d,f,x),b}function a(h,p,m,_,v,d,f,x,b){const M=r(h,p,(m+v)/2,(_+d)/2,f,Math.hypot(m-v,_-d),x,b);return M.rotation.z=Math.atan2(d-_,v-m),M}function o(h,p,m,_,v,d,f,x,b,M=10){const T=new q(d-m,f-_,x-v),P=s(h,new Ui(b,b,T.length(),M),p,(m+d)/2,(_+f)/2,(v+x)/2);return P.quaternion.setFromUnitVectors(new q(0,1,0),T.normalize()),P}function l(h,p,m,_,v=(d,f)=>[d/2.4,f/2.4]){const d=[],f=[],x=[];m.forEach(([M,T],P)=>{d.push(M,T,_),f.push(...v(M,T)),P>=2&&x.push(0,P-1,P)});const b=new an;return b.setAttribute("position",new Re(d,3)),b.setAttribute("uv",new Re(f,2)),b.setIndex(x),b.computeVertexNormals(),s(h,b,p)}function c(h,p,m,_,v,d,f,x){return l(h,p,[[m,v],[_,v],[_,d],[m,d]],f,x)}function u(h=n){h.updateWorldMatrix(!0,!0);const p=new Map,m=new ke;return h.traverse(_=>{if(!_.isMesh)return;const v=_.material;p.has(v)||p.set(v,[]);let d=_.geometry;d=d.index?d.toNonIndexed():d.clone(),d.applyMatrix4(_.matrixWorld),p.get(v).push(d)}),p.forEach((_,v)=>{const d=new Fe(y2(_),v);d.castShadow=d.receiveShadow=!v.transparent,m.add(d),_.forEach(f=>f.dispose())}),m}return{root:n,material:e,group:i,add:s,box:r,beam:a,pole:o,polygon:l,panel:c,batch:u}}function io(n){return new gi({uniforms:{panorama:{value:n},dusk:{value:0}},vertexShader:`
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
      }`})}function b2(n){const t=new ku({alpha:!0,antialias:!0}),e=new Ru,i=new vc(-1,1,1,-1,.1,180),s=t.domElement;t.setPixelRatio(Math.min(2,window.devicePixelRatio)),s.setAttribute("aria-label","Объёмный план этажа. Потяните, чтобы повернуть."),n.append(s);const r=new l2(i,s);i.position.set(13,25,20),r.maxPolarAngle=1.34,r.minPolarAngle=.08,r.enablePan=!1,r.minZoom=.65,r.maxZoom=4.5,r.update();const a=new Bl("#fff8e6",2.03);a.position.set(6,13,7),a.castShadow=!0,a.shadow.mapSize.set(1536,1536),Object.assign(a.shadow.camera,{top:16,bottom:-16,left:-16,right:16,near:.1,far:48}),a.shadow.normalBias=.011,a.shadow.bias=-15e-5,t.shadowMap.enabled=!0,t.shadowMap.type=tc,e.add(a,new Uu("#fcffff","#cee1ea",1.73));let o,l=10;function c(){const m=n.clientWidth,_=n.clientHeight;if(!m||!_||!o)return;const v=l*1.07*Math.max(1,_/m)/2;Object.assign(i,{left:-v*m/_,right:v*m/_,top:v,bottom:-v}),i.updateProjectionMatrix(),(s.clientWidth!==m||s.clientHeight!==_)&&t.setSize(m,_),t.render(e,i)}new ResizeObserver(c).observe(n),r.addEventListener("change",c);function h(){o&&(e.remove(o),o.traverse(m=>{m.isMesh&&(m.geometry.dispose(),m.material.dispose())}),o=null)}function p(m,_){h();const{root:v,box:d,batch:f}=ps(),x=m.x.at(-1),b=m.y.at(-1);l=Math.hypot(x,b)/100+1.55,yc(m,(M,T,P,A,I)=>{const E=(A-T)/100,w=(I-P)/100,F=(T+A-x)/200,B=(P+I-b)/200;d(v,"#445954",F,-.137,B,E,.23,w),d(v,_===M?"#98ddb9":Oi[m.labels[M]][1],F,-.02,B,E,.04,w)});for(const M of Ci(m)){const[T,P,A,I]=Yl(M),E=(A-T)/100,w=(I-P)/100,F=M.outer?.165:.105,B=M.outer?1.19:1.04,Y=(T+A-x)/200,st=(P+I-b)/200;d(v,"#f8f6ec",Y,B/2,st,E+F,B,w+F),d(v,M.outer?"#233e38":"#53746b",Y,B,st,E+F+.004,.043,w+F+.004)}o=f(),e.add(o),c()}return{show:p,clear:h,zoom(m){i.zoom=m?Ya.clamp(i.zoom*m,.65,4.5):1,c()}}}const sn=(n,t,e="",i="",s=!1)=>'<button class="'+i+'" data-tool="'+n+'" title="'+t+'" aria-label="'+t+'"'+(s?" disabled":"")+">"+(e?de(e,18):"")+(i.includes("square-btn")?"":t)+"</button>",br=(n,t,e,i=!1)=>sn(n,t,e,"square-btn",i),wi=n=>' aria-pressed="'+!!n+'"',Fs=n=>Di(n).sort((t,e)=>e.area-t.area)[0].id,E2=n=>Object.entries(Oi).map(([t,[e]])=>'<option value="'+t+'"'+(n===t?" selected":"")+">"+e+"</option>").join(""),w2=n=>Di(n).map(({id:t,kind:e,area:i},s)=>"<li><span>"+(s+1)+". "+Oi[e][0]+"</span><b>"+di(i)+"</b></li>").join("");function T2(n){return n.map((t,e)=>'<section class="print-plan"><h3>Этаж '+(e+1)+" · "+di(ju(t))+"</h3>"+ql(t)+"<ol>"+w2(t)+"</ol><p>Эскиз планировки. Площади рассчитаны без вычета толщины стен.</p></section>").join("")}function A2({asset:n,change:t,replace:e,prepare:i,reference:s,toast:r}){const a=R=>document.querySelector(R),o=a("#board"),l=a("#workshop"),c=a("#paper"),u=a("#volume");let h,p,m,_="",v=0,d,f,x,b,M=!1,T=1,P=[],A=[],I=!0;const E=()=>p[v],w=()=>Di(E()).find(R=>R.id===d);function F(R,S,g=""){h=R,p=S||Dr(R),I=!0,m=!!S,v=0,P=[],A=[],d=Fs(E()),f=null,T=1,M=!1,a("#construct-tab").hidden=!R.custom,document.body.classList.toggle("custom-house",!!R.custom),B(g)}function B(R=""){x=null,R==="b"&&!h.custom&&(R=""),R&&R!=="b"&&(R=String(Math.min(h.floorCount,Math.max(1,Number(R)||1)))),_=R,R&&i();const S=R&&R!=="b";l.hidden=!R,o.hidden=!S,S||b?.clear(),R&&(a("#panel").hidden=!0,a("#yard-panel").hidden=!0);for(const[g,U]of[["house",!R],["yard",!1],["edit",S],["construct",R==="b"]])a(".editor-tabs [data-action="+g+"]").setAttribute("aria-pressed",String(!!U));document.body.classList.toggle("drawing-mode",!!S),l.scrollTop=0,S&&Number(R)-1!==v&&(v=Number(R)-1,d=Fs(E()),f=null,T=1),R&&Rt()}const Y=()=>({project:h,plans:p,dirty:m,index:v,room:d});function st(R=Y()){P.push(R),P.length>60&&P.shift(),A=[]}function K(R,S){if(!R.length)return;S.push(Y());const g=R.pop(),U=h.id!==g.project.id;({project:h,plans:p,dirty:m,index:v,room:d}=g),U&&e(h),_!=="b"&&(_=String(v+1)),f=null,Rt(),t()}function Z(R,S=d,g=null){R!==E()&&(st(),p=p.map((U,z)=>z===v?R:U),d=S,f=g,m=!0,Rt(),t())}function ot(R){const S=bc(Sc(R));if(!S||S.id===h.id)return;const g=Dr(S).map((U,z)=>p[z]?$h(p[z],R.width,R.depth):U);if(g.some(U=>!U))return r("Сначала увеличьте слишком узкую комнату");st(),p=g,v=Math.min(v,p.length-1),d=Fs(E()),f=null,h=S,e(h),Rt(),t()}function et(){return'<div class="history">'+br("undo","Отменить","Undo2",!P.length)+br("redo","Повторить","Redo2",!A.length)+"</div>"}function pt(){const R=h.custom,S=(U,z)=>'<div class="size-control"><label>'+z+"</label><div>"+sn(U+"-","Уменьшить","Minus","square-btn",R[U]===400)+"<strong>"+yn(R[U])+" м</strong>"+sn(U+"+","Увеличить","Plus","square-btn",R[U]===1400)+"</div></div>";let g='<div class="bench-row"><h2>Соберите дом</h2>'+et()+'</div><div class="size-pair">'+S("width","Ширина")+S("depth","Глубина")+'</div><div class="pair levels">'+[1,2].map(U=>'<button data-tool="levels'+U+'"'+wi(R.levels===U)+">"+U+(U===1?" этаж":" этажа")+"</button>").join("")+"</div>"+sn("draw","Планировать комнаты","plan","solid wide-btn");for(const[U,z]of[["roof","Форма крыши"],["windows","Окна"],["porch","Вход и терраса"],["terrace","Боковая веранда"]])g+="<h3>"+z+'</h3><div class="part-grid">'+i2[U].map(([j,$],at)=>{const O=wn[$];return'<button data-component="'+U+'" data-option="'+at+'"'+wi(R[U]===at)+">"+($?'<img alt="" src="'+n(O.cover)+'">':"<i>"+de("Minus")+"</i>")+"<span>"+j+($?"<small>"+O.name+" "+O.dimensions+"</small>":"")+"</span></button>"}).join("")+"</div>";l.innerHTML=g+'<p class="fineprint">Размеры задают основной корпус. Террасы и крыльцо находятся за контуром комнат. При изменении габаритов план растягивается вместе с корпусом.</p>'}function gt(R=E(),S=f){if(M)b??=b2(u),b.show(R,d);else{c.innerHTML=ql(R,d,S,!0);const g=c.firstChild;g.style.width=g.style.height=T*100+"%"}}function xt(R){if(!R)return"";const S=R.chain.at(-1).end-R.chain[0].start,g=R.joined?'<div class="pair scope"><button data-tool="whole"'+wi(I)+'>Вся стена</button><button data-tool="part"'+wi(!I)+">Участок стены</button></div>":"";return'<div class="wall-card"><div class="bench-row"><strong>Перегородка</strong><span>'+yn(S)+" м</span></div>"+g+'<div class="wall-step">'+sn("less","−10 см","","",R.pos===R.low)+"<b>"+yn(R.pos)+" м "+(R.axis?"сверху":"слева")+"</b>"+sn("more","+10 см","","",R.pos===R.high)+"</div>"+sn("combine",R.joined&&I?"Объединить две комнаты":"Убрать стену","Combine","outline wide-btn")+"</div>"}function Rt(){if(!_)return;if(_==="b")return pt();const R=E(),S=Di(R);R.labels[d]||(d=Fs(R));const g=w(),U=g.area===g.w*g.h?yn(g.w)+" × "+yn(g.h)+" м":"Сложный контур";a("#board-head").innerHTML="<div><h2>"+h.name+" <span>"+h.dimensions+" м</span></h2><p>"+S.length+" помещ. · "+di(ju(R))+' · Эскиз</p></div><div class="view-switch"><button data-tool="flat"'+wi(!M)+'>План</button><button data-tool="volume"'+wi(M)+'>Объём</button><button data-action="outside" title="Вернуться к дому">Фасад</button></div>',a("#board-foot").innerHTML='<div class="view-switch floor-switch">'+p.map((O,J)=>'<button data-tool="floor'+J+'"'+wi(J===v)+">"+(J+1)+" этаж</button>").join("")+"</div>"+(h.custom?sn("shell","К дому","facade","board-link"):sn("original","Оригинал","Scan","board-link"))+'<div class="view-switch zoom">'+br("zoomout","Отдалить","Minus")+br("fit","Вписать","Focus")+br("zoomin","Приблизить","Plus")+"</div>",c.hidden=M,u.hidden=!M,gt();const z=Ci(R).filter(O=>!O.outer&&(O.a===d||O.b===d)),j=S.length>=no,$=g.h>=150,at=g.w>=150;l.innerHTML='<div class="bench-row"><h2>Планировка</h2>'+et()+'</div><div class="room-controls"><div class="bench-row"><label for="room-kind">'+U+"</label><strong>"+di(g.area)+'</strong></div><select id="room-kind" aria-label="Назначение комнаты">'+E2(g.kind)+"</select></div>"+xt(f)+'<div class="bench-row add-line"><strong>Добавить комнату</strong><small>Разделить выбранную</small></div><div class="pair">'+sn("split0","По ширине","Columns2","solid",j||!at)+sn("split1","По глубине","Rows2","solid",j||!$)+"</div>"+sn("delete","Убрать комнату","Trash2","remove wide-btn",!z.length)+'<p class="plan-hint">'+(M?"Потяните объёмный план, чтобы повернуть его. Для перемещения стен выберите «План».":"Потяните за стрелки на стене или выберите её и меняйте положение с шагом 10 см. Внешний контур закреплён.")+"</p><h3>Помещения · "+S.length+'</h3><div class="room-list">'+S.map(({id:O,kind:J,area:lt},dt)=>'<button data-select="'+O+'"'+wi(O===d)+'><i style="background:'+Oi[J][1]+'">'+(dt+1)+"</i>"+Oi[J][0]+"<span>"+di(lt)+"</span></button>").join("")+"</div>"+(h.custom?'<h3>Готовая разбивка этажа</h3><div class="presets">'+["svoi","barn","individual"].map(O=>'<button data-layout="'+O+'">'+wn[O].name+"</button>").join("")+"</div>":"")+'<div class="bottom-tools">'+sn("reset","Вернуть исходный этаж","RotateCcw","outline wide-btn")+sn("export","Скачать план SVG","Download","outline wide-btn")+'</div><p class="fineprint">Эскиз без толщины стен, окон и дверей. Площади ориентировочные. Изменения несущих конструкций, лестниц и инженерных сетей требуют проверки проектировщика.</p>'}function Dt(R,S=null){d=R,f=S?Ca(E(),S,I):null,l.scrollTop=0,Rt()}function vt(R,S,g){const U=Ci(R).find(z=>z.axis===S.axis&&z.pos===g&&z.a===S.a&&z.b===S.b&&z.start<=S.start&&z.end>=S.end);return U?Ca(R,U,I):null}function G(R){const S=Math.max(f.low,Math.min(f.high,f.pos+R)),g=Jh(E(),f,S);Z(g,d,vt(g,f,S))}function D(R){const S=Ci(E()).filter(j=>!j.outer&&(j.a===d||j.b===d)),g=R?f:S.sort((j,$)=>$.end-$.start-(j.end-j.start))[0];if(!g)return;const U=d===g.a?g.b:g.a,z=R?d:U;Z(t2(E(),R?U:d,z),z),r("Помещения объединены")}function H(){const R=ql(E()).replace("<svg ",'<svg width="1400" height="1100" '),S=document.createElement("a");S.href=URL.createObjectURL(new Blob([R],{type:"image/svg+xml"})),S.download=h.file+"-floor-"+(v+1)+".svg",S.click(),setTimeout(()=>URL.revokeObjectURL(S.href),2e3)}function rt(R){const S=R.target.closest("button");if(!S||!_||S.disabled)return;const{tool:g,component:U,option:z,select:j,layout:$}=S.dataset,at=h.custom;if(U)return ot({...at,[U]:+z});if(j)return Dt(j);if($){const J=Dr(wn[$]),lt=$h(J[v]||J[0],at.width,at.depth);lt&&Z(lt,Fs(lt));return}if(!g)return;if(g==="undo")return K(P,A);if(g==="redo")return K(A,P);if(g==="reset"){const J=Dr(h)[v];return Z(J,Fs(J))}if(g==="export")return H();if(g==="original")return s(v);if(g==="draw"||g==="shell"||g.startsWith("floor")){B(g==="shell"?"b":String(g==="draw"?v+1:Number(g.at(-1))+1)),t();return}if(g==="volume"||g==="flat")return M=g==="volume",M||b?.clear(),Rt();if(g==="fit"||g.startsWith("zoom")){const J=g==="fit"?0:g==="zoomin"?1.25:.8;if(M)return b.zoom(J);const lt=Math.max(1,Math.min(3,T*J)),dt=(c.scrollLeft+c.clientWidth/2)/T,C=(c.scrollTop+c.clientHeight/2)/T;T=lt,gt(),c.scrollTo(dt*T-c.clientWidth/2,C*T-c.clientHeight/2);return}if(g==="whole"||g==="part")return I=g==="whole",f=Ca(E(),f,I),Rt();if(g==="more"||g==="less")return G(g==="more"?10:-10);if(g==="delete"||g==="combine")return D(g==="combine");if(g.startsWith("split")){const J=Q_(E(),d,+g.at(-1));if(!J)return r("Выберите другое направление или помещение");Z(J.grid,J.next),l.scrollTop=0;return}if(g.startsWith("levels"))return ot({...at,levels:+g.at(-1)});const O=g.slice(0,-1);(O==="width"||O==="depth")&&ot({...at,[O]:at[O]+(g.endsWith("+")?50:-50)})}l.addEventListener("change",R=>{R.target.id==="room-kind"&&Z({...E(),labels:{...E().labels,[d]:R.target.value}})}),o.addEventListener("click",rt),l.addEventListener("click",rt);function N(R){const S=R.target.closest("[data-room],[data-wall]");if(!S)return;const{wall:g,room:U}=S.dataset;if(U)return{id:U};const z=Ci(E())[Number(g)];if(!(!z||z.outer))return{id:d===z.b?d:z.a,edge:Ca(E(),z,I)}}c.addEventListener("pointerdown",R=>{if(R.button!==0||x)return;const S=N(R);if(!S&&T===1)return;const{id:g,edge:U}=S||{id:d},z=c.firstChild.getScreenCTM().inverse(),j=$=>{const at=new DOMPoint($.clientX,$.clientY).matrixTransform(z);return U?.axis?at.y:at.x};x={id:g,pointer:R.pointerId,edge:U,coord:j,start:j(R),x:R.clientX,y:R.clientY,left:c.scrollLeft,top:c.scrollTop},c.setPointerCapture(R.pointerId),U&&(R.preventDefault(),Dt(g,U))}),c.addEventListener("pointermove",R=>{if(!x||x.pointer!==R.pointerId)return;if(!x.edge){T>1&&c.scrollTo(x.left+x.x-R.clientX,x.top+x.y-R.clientY);return}const{edge:S,coord:g,start:U}=x,z=Math.min(S.high,Math.max(S.low,S.pos+10*Math.round((g(R)-U)/10)));if(z===x.pos)return;x.pos=z,x.g=Jh(E(),S,z),x.w=vt(x.g,S,z)||S,gt(x.g,x.w);const j=l.querySelector(".wall-step b");j&&(j.textContent=yn(x.w.pos)+" м "+(S.axis?"сверху":"слева"));const $=Di(x.g).find(at=>at.id===d);l.querySelector(".room-controls strong").textContent=di($.area),l.querySelector(".room-controls label").textContent=$.area===$.w*$.h?yn($.w)+" × "+yn($.h)+" м":"Сложный контур"});function V(R){if(!x||x.pointer!==R.pointerId)return;const S=x;if(x=null,R.type==="pointerup"){if(S.edge&&S.g&&S.g!==E())return Z(S.g,d,S.w);if(!S.edge&&Math.hypot(S.x-R.clientX,S.y-R.clientY)<8)return Dt(S.id)}Rt()}for(const R of["pointerup","pointercancel","lostpointercapture"])c.addEventListener(R,V);return c.addEventListener("keydown",R=>{const S=N(R);S&&["Enter"," "].includes(R.key)&&(R.preventDefault(),Dt(S.id,S.edge))}),window.addEventListener("keydown",R=>{!_||a("#modal").open||R.target.matches("input,select")||(R.metaKey||R.ctrlKey)&&R.key.toLowerCase()==="z"&&(R.preventDefault(),R.shiftKey?K(A,P):K(P,A))}),{load:F,show:B,get page(){return _},get edits(){return m?p:null},get plans(){return p}}}const Nr=Object.values(wn),jl=n=>n.toLowerCase().replaceAll("ё","е").replaceAll("хл","xl").replace(/(\d)\s*(?:на|[xх×*])\s*(?=\d)/g,"$1×").replace(/[,]/g,".").replace(/(\d+\.\d+|\d+)(?=×|\s|$)/g,t=>String(Number(t))).replace(/[^a-zа-я0-9×.]+/g," ").trim(),R2=new Map(Nr.map(n=>[n,jl([n.name,n.dimensions,n.dimensions.split("×").reverse().join("×"),n.id,n.url.split("/").pop(),n.area,n.design?.blocks.some(t=>t.walls[0].includes("g"))?"гараж":""].join(" "))]));function C2({query:n="",floors:t="",beds:e="",area:i="",sort:s=""}){const r=jl(n).split(" "),a=Nr.filter(o=>{if(t&&o.floorCount!==Number(t)||e&&Math.min(4,o.beds)!==Number(e)||i==="small"&&o.areaValue>=100||i==="medium"&&(o.areaValue<100||o.areaValue>=150)||i==="large"&&o.areaValue<150)return!1;const l=R2.get(o);return r.every(c=>c.includes("×")?l.split(" ").includes(c):r.length>1&&/^\d$/.test(c)?jl(o.name).split(" ").includes(c):l.includes(c))});return(s==="asc"||s==="desc")&&a.sort((o,l)=>(o.areaValue-l.areaValue)*(s==="asc"?1:-1)),s==="name"&&a.sort((o,l)=>o.name.localeCompare(l.name,"ru",{numeric:!0})||o.areaValue-l.areaValue),a}function La(n,t,e){return'<label class="picker-select"><select name="'+n+'" aria-label="'+t+'"><option value="">'+t+"</option>"+e.map(([i,s])=>'<option value="'+i+'">'+s+"</option>").join("")+"</select>"+de("ChevronDown",16)+"</label>"}let iu={};function P2(n,t,e,i,s){const r='<form class="picker-tools"><label class="search">'+de("Search",19)+'<input type="search" name="query" aria-label="Поиск домов" placeholder="Название или размер" autocomplete="off"></label>'+La("floors","Этажи",[[1,"1 этаж"],[2,"2 этажа"]])+La("beds","Спальни",[[1,"1 спальня"],[2,"2 спальни"],[3,"3 спальни"],[4,"4 и более"]])+La("area","Площадь",[["small","До 100 м²"],["medium","100–149 м²"],["large","От 150 м²"]])+La("sort","Сортировка",[["name","По названию"],["asc","Сначала компактные"],["desc","Сначала просторные"]])+'<button type="reset" title="Сбросить фильтры" aria-label="Сбросить фильтры">'+de("RotateCcw",18)+"</button></form>";e('Выберите дом <span class="result-count" aria-live="polite"></span><button class="new-project" data-action="create">'+de("Plus",17)+"Свой дом</button>",r+'<div class="picker-scroll"><div class="project-cards"></div><div class="no-projects" hidden>Подходящих домов нет<button class="btn secondary" type="button">Сбросить фильтры</button></div></div>',"catalog");const a=n.querySelector("form"),o=n.querySelector(".project-cards"),l=n.querySelector(".no-projects");if(location.hash!=="#catalog")for(const[u,h]of Object.entries(iu))a.elements.namedItem(u).value=h;function c(){const u=Object.fromEntries(new FormData(a)),h=C2(u);iu=h.length?u:{},n.querySelector(".result-count").textContent=h.length===Nr.length?Nr.length:h.length+" из "+Nr.length,!u.sort&&h.includes(t)&&h.unshift(h.splice(h.indexOf(t),1)[0]),l.hidden=h.length!==0,a.querySelector("[type=reset]").disabled=!Object.values(u).some(Boolean),o.innerHTML=h.map((p,m)=>{const _=p===t;return'<button class="project-card" data-action="choose" data-project="'+p.id+'" aria-pressed="'+_+'"><img loading="'+(m<6?"eager":"lazy")+'" decoding="async" src="'+i(p.cover)+'" alt="">'+(_?'<span class="selected">'+de("Check",14)+"Выбран</span>":"")+'<span class="name">'+p.name+" <span>"+p.dimensions+' м</span></span><span class="stats">'+s(p)+"</span></button>"}).join(""),o.parentElement.scrollTop=0}a.addEventListener("submit",u=>{u.preventDefault(),o.childElementCount===1&&o.firstElementChild.click()}),a.addEventListener("input",c),a.addEventListener("reset",u=>{u.preventDefault();for(const h of a.querySelectorAll("input,select"))h.value="";c()}),l.querySelector("button").onclick=()=>a.reset(),c()}function L2(n,t,e,i){const s=[t.cover,...t.views],r=s.map((c,u)=>u===0?"Обложка":(t.id==="barnfamily"?"Вид ":"Фасад ")+u);e(sr(t),'<div class="source-image plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб изображения"><img alt=""></button></div><div class="view-strip">'+s.map((c,u)=>'<button data-slide="'+u+'"><img alt="" src="'+i(c)+'">'+r[u]+"</button>").join("")+'</div><a href="'+t.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+de("ArrowUpRight",16)+"</a>","sources");const a=n.querySelector(".source-image img"),o=[...n.querySelectorAll("[data-slide]")];function l(c){a.closest(".source-image").classList.remove("zoomed"),a.src=i(s[c]),a.alt=r[c]+" · "+t.name,o.forEach((u,h)=>u.setAttribute("aria-pressed",String(h===c)))}o.forEach((c,u)=>c.onclick=()=>l(u)),l(s.length>1?1:0)}const{PI:Er,min:ze,max:Bs,hypot:D2}=Math,su="#fbfaf5",si="#24282b",wr="#17191b",gn=.65,ri=3.54,I2={w:[1.44,1.3,2.88],m:[1.15,1.38,2.76],s:[.83,1.96,2.72],r:[.81,1.16,2.88],q:[2,1.25,2.9],v:[.99,.81,2.95],f:[1.69,.75,2.99],t:[1.8,1,2.9],a:[1.27,.77,2.81],b:[1.05,.68,2.89],j:[1.01,2.61,4.99],p:[1.96,.81,2.96],y:[2.15,1.13,2.95],d:[1.14,.65,2.88],g:[3.03,.04,2.88]};function U2(n,t){const e=t.design,{root:i,group:s,material:r,box:a,beam:o,pole:l,panel:c,polygon:u,batch:h}=ps(),p=(S=.73)=>r(su,{roughness:S}),m=e.blocks[0],_=t.start.windows[1]===3,v=p(),d=p(),f=p(.54),x=p(.56),b=p(),M=p(),T=p(),P=p(),A=p(.5),I=p(),E=p(),w=_?si:su,F=io(n.panorama),B=r("#bdbbb2",{metalness:.4,roughness:.36}),Y=new Bn({color:"#fff1c8"}),st={guards:s(i),seams:s(i),rails:s(i)},K=[],Z=(S,g,U,z)=>s(S,g,0,U,z*Er/2);function ot(S,g,U){a(S,si,g,U,.113,.155,.33,.173);for(const z of[-.135,.135])a(S,Y,g,U+z,.124,.144,.051,.172);S.updateWorldMatrix(!0,!1),K.push(new q(g,U,.51).applyMatrix4(S.matrixWorld).toArray())}function et(S,g,U,z){if(z){a(S,P,g,1.456,.065,U+.185,2.912,.15),a(S,si,g,1.411,.143,U,2.84,.06);for(let $=0;$<13;$++)a(S,A,g,.114+$*.213,.172,U-.051,.207,.061);a(S,si,g,.68,.216,.33,.058,.068);return}const j=s(S,g,gn,0);a(j,P,0,1.096,.076,U,2.207,.163),a(j,wr,0,1.054,.155,U-.114,2.137,.085),a(j,"#383532",0,1.064,.194,U-.161,2.087,.041);for(const $ of[.531,1.582])a(j,"#272726",0,$,.217,U-.335,.901,.024),a(j,"#393939",0,$,.232,U-.422,.79,.023);a(j,B,-.36,1.021,.239,.062,.157,.052),l(j,B,-.36,1.048,.251,-.36,1.048,.32,.022),l(j,B,-.36,1.048,.32,-.185,1.048,.32,.02),a(j,wr,0,.014,.196,U+.04,.033,.396)}function pt(S,g,U,z,j,$,at){const O=g-U/2,J=g+U/2,lt=Bs(j,$)-z,dt=W=>j+($-j)*(W-O)/U;u(S,F,[[O,z],[J,z],[J,$],[O,j]],.098,(W,Q)=>[(W-O)/U,(Q-z)/lt]);for(const[W,Q,ct,k,nt]of[[P,0,.064,.094,.151],[A,.054,.064,.121,.113],[wr,.115,.013,.105,.04]]){a(S,W,g,z+Q+ct/2,k,U-2*Q,ct,nt);for(const ht of[O+Q+ct/2,J-Q-ct/2]){const Mt=dt(ht)-Q;a(S,W,ht,(z+Q+Mt)/2,k,ct,Mt-z-Q,nt)}o(S,W,O+Q,dt(O+Q)-Q-ct/2,J-Q,dt(J-Q)-Q-ct/2,k,ct*1.14,nt)}a(S,P,g,z+.01,.131,U+.065,.044,.226),a(S,wr,g,z-.032,.086,U+.048,.024,.138);const C=U>1.91&&at!=="p"?3:U>1.1&&at!=="a"?2:1;for(let W=1;W<C;W++){const Q=O+U*W/C;a(S,wr,Q,(z+dt(Q))/2,.106,.112,dt(Q)-z-.2,.034),a(S,A,Q,(z+dt(Q))/2,.128,.09,dt(Q)-z-.143,.086)}const y=at==="p"||at==="a"?ze(j,$)-.33:z+.56;lt>1.93&&y>z+.31&&y<ze(j,$)-.2&&a(S,A,g,y,.125,U-.126,.071,.074),at==="b"&&a(S,B,g+U*.34,z+.98,.193,.144,.026,.076)}function gt(S,g,U){const z=[[g-1.11,3.24],[g+1.11,3.24],[g+1.11,U-.59],[g,U],[g-1.11,U-.59]];u(S,F,z,.091,(j,$)=>[(j-g)/2.22+.5,($-3.24)/(U-3.24)]),z.forEach(([j,$],at)=>{const[O,J]=z[(at+1)%z.length];o(S,P,j,$,O,J,.12,.099,.141)}),a(S,A,g,(U+3.24)/2,.132,.075,U-3.24,.104)}const xt=S=>S!==m&&m.roof==="gable"&&m.extend?.[0]>0;function Rt(S,g,U,z,j,$,at=.454){const{h:O,rise:J}=U,lt=z/2,dt=xt(U),C=dt?-U.x:0,y=nt=>{if(!dt)return O+(j?J*(1-Math.abs(nt)/lt):0);const ht=U.x+(g===0?nt:g===1?U.w/2:-U.w/2);return m.h+m.rise*(1-Math.abs(ht)*2/m.w)},W=g%2?d:v;at<1&&(c(S,b,-lt,lt,.005,.456,-.007),a(S,si,0,.45,.013,z+.024,.052,.082));const Q=[[-lt,at],[lt,at],[lt,y(lt)]];j&&Math.abs(C)<lt&&Q.push([C,y(C)]),Q.push([-lt,y(-lt)]);const ct=U.accent?d:W;if(e.storeys&&(c(S,v,-lt,lt,.454,ri,0),Q[0][1]=Q[1][1]=ri,a(S,si,0,ri,.015,z,.036,.055)),u(S,e.storeys?d:ct,Q,0),e.stripe&&U===m&&g%2===0){const nt=e.stripe/2;u(S,d,[[-nt,.45],[nt,.45],[nt,y(nt)],[0,y(0)],[-nt,y(nt)]],.044);for(const ht of[-nt,nt])a(S,si,ht,(y(nt)+.46)/2,.051,.043,y(nt)-.46,.052)}for(const nt of[-1,1]){const ht=y(nt*lt);a(S,w,nt*(lt-.024),(ht+at)/2,.013,.116,ht-at,.085),j&&!dt&&o(S,T,0,O+J-.09,lt*nt,O-.09,.045,.147,.117)}if(e.half){for(const nt of[.67,2.956])a(S,w,0,nt,.073,z,.104,.09);for(let nt=-lt+.16;nt<lt;nt+=1.38)a(S,w,nt,(y(nt)+.45)/2,.059,.11,y(nt)-.45,.078);for(const nt of[-1,1])o(S,w,nt*(lt-.1),.68,nt*(lt-1.3),2.93,.058,.096,.073)}if(j&&(U.vent||U===m&&e.vent)){const nt=O+J-.69;a(S,w,0,nt,.068,.497,.451,.117),a(S,si,0,nt,.131,.379,.334,.037);for(let ht=-2;ht<=2;ht++)a(S,w,0,nt+ht*.063,.153,.379,.032,.069).rotation.x=-.36}$.split("/").forEach((nt,ht)=>{const Mt=[...nt.matchAll(/([a-z])(\d+)/g)].map(([,St,mt])=>[St,(Number(mt)/100-.5)*z]);Mt.forEach(([St,mt],Tt)=>{const[Vt,Bt,Ct]=I2[St],Xt=ze(Vt,2*(lt-Math.abs(mt)-.114),Tt?mt-Mt[Tt-1][1]-.121:1/0,Tt+1<Mt.length?Mt[Tt+1][1]-mt-.121:1/0);if(St==="d"||St==="g"){et(S,mt,Xt,St==="g");const yt=mt+(mt>0?-1:1)*(Xt/2+.299);ot(S,yt,2.452);return}let X=Bt+ht*2.85;const bt=yt=>{const _t=y(yt)-.319;return(St==="a"||St==="p"||St==="t"&&ht)&&j?ze(_t,St==="a"||St==="p"?4.95:7.09):ze(Ct+ht*2.85,_t)};let wt=bt(mt-Xt/2),It=bt(mt+Xt/2);if(["a","p","t"].includes(St)||(wt=It=ze(wt,It)),ht&&(X=Bs(3.69,ze(X,ze(wt,It)-.49))),pt(S,mt,Xt,X,Bs(X+.42,wt),Bs(X+.42,It),St),St==="y"&&j){gt(S,mt,ze(y(mt)-.37,4.61));for(const yt of[-1,1])pt(S,mt+yt*1.59,.66,1.13,2.95,2.95,"r")}St==="b"&&ot(S,mt+(mt>0?-1:1)*(Xt/2+.21),X+1.76)})})}function Dt(S,g,U,z,j,$,at,O=!1){const J=Math.atan2(-z,$-j),lt=D2($-j,z),dt=g/2,C=U/2;function y(k){const nt=s(k,0,j,at);return nt.rotation.x=J,nt}const W=y(S),Q=[[-dt,0],[dt,0],[C,lt]];C>.001&&Q.push([-C,lt]),u(W,f,Q,0),u(W,M,Q.slice().reverse(),-.176);for(const k of[-1,1])o(W,T,dt*k,0,C*k,lt,-.096,.109,.163),o(W,x,dt*k,0,C*k,lt,.004,.119,.052);if(a(W,T,0,.008,-.099,g+.06,.117,.164),a(W,x,0,-.033,-.006,g+.178,.099,.063),l(S,w,-dt,j-.17,at+.093,dt,j-.17,at+.093,.073,12),!O){const k=y(S.userData.guards);for(const nt of[.085,.183])l(k,x,-dt+.47,.553,nt,dt-.47,.553,nt,.021,8);for(let nt=-dt+.55;nt<dt-.45;nt+=.83)a(k,x,nt,.553,.081,.043,.19,.207)}const ct=y(S.userData.seams);for(let k=-dt+.23;k<dt-.1;k+=.48){const nt=dt-C<.01?lt:lt*ze(1,(dt-Math.abs(k))/(dt-C));a(ct,x,k,nt/2,.016,.034,nt,.056)}}function vt(S,g,U){const z=Z(i,S,g,U);return z.userData.seams=Z(st.seams,S,g,U),z.userData.guards=Z(st.guards,S,g,U),z}function G(S,g,U,z,j,$,at,O=.51,J=!1){const lt=U+O*2,dt=z+O*2;if(j==="flat"){const nt=vt(S,g,0);Dt(nt,lt,lt,dt,$,$+at,dt/2,J);for(const ht of[-1,1])a(i,x,S+ht*lt/2,$+.075,g,.1,.235,dt);a(i,x,S,$+at-.087,g-dt/2,lt,.19,.152);return}const C=j==="hip",y=j==="cross",W=C?ze(U,z):y?z:U,Q=C?Math.abs(U-z):y?U+2*O:z+2*O,ct=$-O*2*at/W+.154,k=$+at+.154;for(let nt=0;nt<4;nt++){if(!C&&nt%2!==(y?0:1))continue;const ht=nt%2?dt:lt,Mt=W/2+O,St=(nt%2?lt:dt)/2;Dt(vt(S,g,nt),ht,C?Bs(0,ht-2*Mt):ht,Mt,ct,k,St,J)}if(Q>.01){const nt=C?U>z:y,ht=nt?Q/2:0,Mt=nt?0:Q/2;l(i,x,S-ht,k,g-Mt,S+ht,k,g+Mt,.088,12)}}for(const S of e.blocks){const{w:g,d:U,roof:z,h:j,rise:$,walls:at,tail:O=0,extend:J=[0,0,0,0]}=S,lt=S.x-e.cx,dt=S.z-e.cz;for(let k=0;k<4;k++){if(k===2&&xt(S))continue;const nt=k<2?1:-1,ht=Z(i,lt+(k%2?nt*g/2:0),dt+(k%2?0:nt*U/2),k);Rt(ht,k,S,k%2?U:g,k%2?z==="cross":z==="gable",at[k])}if(xt(S))continue;const[C,y,W,Q]=J,ct=S.tight?.14:.505;if(G(lt+(y-Q)/2,dt+(C-W-O)/2,g+y+Q,U+C+W+O,z,j,$,ct),!S.tight&&z!=="flat"){const k=z==="cross"?0:1;for(const nt of[-1,1]){const ht=Z(i,lt,dt,k+(nt===1?0:2)),Mt=(k?g:U)/2,St=-(k?U:g)/2+.173,mt=j-$*ct/(z==="hip"?ze(g,U)/2:Mt),Tt=Mt+.102;l(ht,w,St,mt,Mt+ct+.089,St,mt-.237,Tt,.052),l(ht,w,St,mt-.237,Tt,St,.44,Tt,.052),l(ht,w,St,.44,Tt,St,.296,Tt+.169,.052)}}}function D(S,g,U,z,j,$=!1){const at=U-g;if(at<.15)return;const O=Math.ceil(at/2.1);for(let J=0;J<=O;J++){const lt=g+at*J/O;a(S,w,lt,j+.44,z,.092,.89,.091),a(S,w,lt,j+.91,z,.123,.048,.125)}for(const J of $?[.113,.829]:[.185,.414,.644,.866])a(S,w,(g+U)/2,j+J,z,at,.095,.07);if($)for(let J=g+.17;J<U-.09;J+=.17)a(S,w,J,j+.46,z,.054,.718,.049)}for(const S of e.decks){let y=function(nt){nt===gn&&(a(dt,b,0,.233,0,g,.434,U),a(dt,si,0,.455,0,g+.023,.037,U+.014)),a(dt,E,0,nt-.123,0,g+.026,.15,U+.012);const ht=Math.ceil(U/.14);for(let Mt=0;Mt<ht;Mt++)a(dt,I,0,nt-.026,-lt+(Mt+.5)*U/ht,g+.062,.053,U/ht-.005)};var R=y;const{w:g,d:U,face:z,step:j,simple:$=!1}=S,at=S.cx-e.cx,O=S.cz-e.cz,J=g/2,lt=U/2,dt=Z(i,at,O,z),C=Z(st.rails,at,O,z);y(gn);const W=S.wide?g-.21:ze(1.37,g-.12),Q=j===!1?J-.084:Bs(-J+.076,j-W/2),ct=j===!1?J-.084:ze(J-.076,j+W/2);if(j!==!1){for(let nt=0;nt<3;nt++){const ht=(3-nt)*gn/4;a(dt,I,(Q+ct)/2,ht-.032,lt+.158+.296*nt,ct-Q,.065,.326),a(dt,E,(Q+ct)/2,ht-.11,lt+.235+.296*nt,ct-Q-.026,.113,.063)}for(const nt of[Q+.069,ct-.069])o(s(dt,nt,0,lt,-Er/2),E,0,.455,.873,.039,0,.133,.119)}if($||(D(C,-J+.087,Q,lt-.086,gn,S.bars),D(C,ct,J-.087,lt-.086,gn,S.bars)),S.balcony&&(y(ri),a(dt,M,0,ri-.248,0,g,.114,U),D(dt,-J+.088,J-.088,lt-.088,ri)),S.enclosed){const nt={x:S.x,w:g,h:m.h,rise:m.rise},ht=ri-.19;a(dt,M,0,ht-.046,0,g,.095,U),Rt(s(dt,0,0,lt),0,nt,g,!0,"/"+S.enclosed,ht),Rt(s(dt,J,0,0,Er/2),1,nt,U,!1,"",ht)}let k=3.12;if(S.roof==="shed"||S.roof==="balcony"){const nt=S.balcony?5.13:ze(3.55,m.h+.026);k=nt-ze(.56,.23*U),Dt(vt(at,O,z),g+.51,g+.51,U+.45,k,nt,lt+.337,!0),k-=.133}else if(S.roof==="gable"||S.roof==="truss"){const nt=ze(1.39,g*.235);if(G(at,O,z%2?U:g,z%2?g:U,z%2?"cross":"gable",k,nt,.295,!0),S.roof==="gable")u(dt,v,[[-J,k-.072],[J,k-.072],[0,k+nt]],lt);else{a(dt,w,0,k+nt*.49,lt,.115,nt,.106);for(const ht of[-1,1])o(dt,w,0,k,ht*g*.26,k+nt*.5,lt,.094,.1)}}else if(S.roof==="hip")G(at,O,z%2?U:g,z%2?g:U,"hip",3.08,.93,.414,!0),k=3.06;else if(S.roof==="span"&&(k=S.enclosed?ri-.26:m.h-.086,S.truss)){a(dt,w,0,k+m.rise*.5,lt,.105,m.rise,.12);for(const nt of[-1,1])o(dt,w,0,k,nt*g*.285,k+m.rise*.42,lt,.09,.089)}for(const nt of[-1,1]){const ht=nt*(J-.09);S.roof!=="open"&&(a(dt,w,ht,(gn+k)/2,lt-.084,.133,k-gn,.143),a(dt,w,ht,gn+.069,lt-.084,.174,.144,.186),a(dt,w,ht,k-.119,lt-.084,.177,.14,.18));const Mt=s(C,ht,0,0,-Er/2);if(S.screen&&nt>0)for(let St=.827;St<k-.06;St+=.187)a(dt,w,ht,St,0,.066,.094,U-.125);else D(Mt,-lt+.093,lt-.085,0,gn,S.bars);S.balcony&&D(s(dt,ht,0,0,-Er/2),-lt+.085,lt-.082,0,ri)}if(S.roof!=="open"&&(a(dt,w,0,k-.071,lt-.079,g+.026,.143,.157),g>4.65&&!S.wide))for(const nt of[-g*.219,g*.219])j!==!1&&nt>Q-.062&&nt<ct+.062||a(dt,w,nt,(gn+k)/2,lt-.082,.115,k-gn,.123)}const H=new ke,rt={};for(const[S,g]of Object.entries(st))rt[S]=h(g),i.remove(g),H.add(rt[S]);H.add(h());function N(S,g,U=1,z=g[0]){const j=z?n.map(z):null;!!j!=!!S.map&&(S.needsUpdate=!0),S.map=j,S.color.set(jn(g)).multiplyScalar(U)}function V(S){const g=cr(S),U=g.roof[0]==="seam";for(const[z,j]of[[v,g.front],[d,g.side]])N(z,j,j[0]==="brick"?1.64:1.23);N(f,g.roof,1.31,U?null:g.roof[0]),N(x,g.roof,.88,null),N(M,g.soffits,1.22),N(T,g.soffits,1.08,g.soffits[0]==="plank"?"grain":null),N(A,g.windows,1.07,g.windows[1]>5?"grain":null),P.color.set(g.trim?jn(g.windows):w),N(b,g.base,.99),N(I,g.porch,1.25,"grain"),N(E,g.porch,1.07,"grain"),rt.guards.visible=g.guard,rt.rails.visible=g.rail,rt.seams.visible=U}return{model:H,roof:f,glass:F,lamps:K,update:V}}const We=4.52,Ai=7.02,Pe=.51,Ju=(Ai-We)/3,Tr=n=>Ai-Math.abs(n)*Ju,Ar="#1e2023",zs="#101216",Ne="#2c2d30";function N2(n){const{root:t,group:e,material:i,box:s,beam:r,pole:a,panel:o,polygon:l,batch:c}=ps(),u=new ke,h=e(t),p=n.map("grain"),m=io(n.panorama),_=(R=.74)=>i("#ffffff",{roughness:R,map:p}),v=_(),d=_(),f=_(.57),x=_(),b=_(),M=_(.48),T=_(),P=_(.58),A=i(Ar,{roughness:.65}),I=_(),E=_(),w=_(),F=_(.52),B=i("#acada6",{metalness:.28,roughness:.29}),Y=new Bn({color:"#fff4c4"});function st(R,S,g,U,z,j=z,$=!1,at=!1,O=0){const J=e(R,0,0,O),lt=g-S,dt=Math.max(z,j)-U,C=(S+g)/2,y=ct=>z+(j-z)*(ct-S)/lt;function W(ct,k,nt,ht,Mt){s(J,ct,C,U+k/2+Mt,nt,lt-2*Mt,k,ht);for(const St of[S+Mt+k/2,g-Mt-k/2]){const mt=y(St)-Mt;s(J,ct,St,(U+Mt+mt)/2,nt,k,mt-U-Mt,ht)}r(J,ct,S+Mt,y(S+Mt)-k/2-Mt,g-Mt,y(g-Mt)-k/2-Mt,nt,k*1.1,ht)}if(l(J,m,[[S,U],[g,U],[g,j],[S,z]],.075,(ct,k)=>[(ct-S)/lt,(k-U)/dt]),W(A,.064,.088,.135,0),W(M,.073,.102,.089,.056),W(zs,.016,.093,.055,.123),s(J,A,C,U-.004,.103,lt+.06,.03,.21),s(J,zs,C,U-.03,.065,lt+.024,.022,.1),$){const ct=y(C)-.055;s(J,M,C,(U+ct)/2,.11,.103,ct-U-.08,.086);for(const k of[-.055,.055])s(J,zs,C+k,(U+ct)/2,.087,.013,ct-U-.098,.037)}if(at){const ct=y(C)-.135,k=j>z?g:S;s(J,M,(k+C)/2,ct,.112,Math.abs(C-k)-.075,.07,.07)}}for(const R of[-1,1]){const S=e(t,R*4.5,0,0,R*Math.PI/2),g=R===-1?.4:-.4,U=g-.62,z=g+.62;o(S,b,-2.945,2.945,0,Pe,-.045),l(S,v,[[-3,Pe],[3,Pe],[3,We],[0,Ai],[-3,We]],0);const j=e(h,R*4.5,0,0,R*Math.PI/2);l(j,d,[[U,Pe],[z,Pe],[z,Tr(z)],[0,Ai],[U,Tr(U)]],.048);for(const $ of[U,z])s(j,E,$,(Tr($)+Pe)/2,.033,.044,Tr($)-Pe,.066);s(S,Ne,0,Pe-.003,-.002,6.03,.045,.112);for(const $ of[-1,1]){const at=$*3;s(S,I,at,(We+Pe)/2,.074,.096,We-Pe,.15),r(S,w,0,Ai-.048,at*1.014,We-.08,.101,.148,.22),r(S,P,0,Ai+.059,at*1.029,We+.059-.078,.19,.107,.06),s(S,P,at*1.018,We-.006,.19,.061,.113,.063)}R===-1?(st(S,-1.98,U-.012,1.19,3.126,3.126,!0),st(S,z+.012,1.995,1.19,3.126),st(S,-1.98,U-.012,3.81,4.84,6.3,!0,!0),st(S,z+.012,1.995,3.81,5.63,4.84)):(st(S,z+.012,1.995,1.19,3.126,3.126,!0),st(S,z+.012,1.995,3.81,6.3,4.84,!0,!0),st(S,-1.98,U-.012,3.81,4.84,5.63))}for(const R of[-1,1]){const S=e(t,0,0,3*R,R===1?0:Math.PI);o(S,b,-4.455,4.455,0,Pe,-.055),o(S,d,-4.5,4.5,Pe,We,0),s(S,Ne,0,Pe-.01,0,9,.044,.095),s(S,E,0,We-.035,0,9.045,.075,.096);for(const $ of[-4.47,4.47])s(S,E,$,(We+Pe)/2,.03,.084,We-Pe,.056);R===1?(st(S,-3.22,-1.705,2.21,2.927,2.927,!0,0,.03),st(S,1.92,3.432,2.21,2.927,2.927,!0,0,.03)):st(S,-.73,.574,2.46,3.128,3.128,!0,0,.03);const g=e(S,0,We,0);g.rotation.x=-Math.atan(1/Ju);const U=Math.hypot(3,Ai-We);s(g,w,0,U/2-.046,-.016,9.36,U+.11,.132),o(g,f,-4.706,4.706,-.105,U+.084,.055),s(g,P,0,-.071,.009,9.42,.09,.121);for(const $ of[-4.682,4.682])s(g,P,$,U/2,.055,.066,U+.222,.057);const z=e(g);for(let $=-9;$<=9;$++)s(z,F,$*.48,U/2,.08,.032,U+.18,.061);const j=e(g);for(let $=-7;$<=7;$++){const at=$*.629;s(j,P,at,.744,.091,.071,.285,.068),s(j,P,at,.745,.167,.031,.083,.194),s(j,P,at,.806,.171,.033,.235,.034).rotation.x=-.8}for(const $ of[.154,.23])a(j,P,-4.55,.724,$,4.55,.724,$,.022);u.add(c(j),c(z)),g.remove(j,z)}s(t,P,0,Ai+.093,0,9.46,.092,.146);const K=e(t,.18,0,3);function Z(){const R=e(K);s(R,zs,0,1.644,.075,1.153,2.283,.166),s(R,Ne,0,1.655,.144,1.039,2.125,.095),s(R,Ar,0,1.66,.196,.958,2.048,.033);for(let S=0;S<6;S++)s(R,zs,0,.94+S*.273,.213,.923,.008,.01);s(R,B,-.393,1.57,.225,.045,.194,.024),a(R,B,-.397,1.62,.224,-.397,1.62,.302,.022),a(R,B,-.397,1.62,.298,-.263,1.62,.298,.019),s(R,Ne,0,.573,.19,1.11,.042,.119);for(const S of[-.773,.773]){s(R,zs,S,2.315,.096,.156,.351,.17),s(R,Y,S,2.31,.099,.16,.148,.173);for(const g of[-1,1])s(R,Ar,S+.069*g,2.31,.175,.026,.29,.033)}}Z(),s(K,Ne,0,.223,.741,1.98,.424,1.477),o(K,b,-.986,.986,0,.455,1.498);for(const R of[-1,1]){const S=e(K,R*.996,0,0,R*Math.PI/2);o(S,b,Math.min(-1.5*R,0),Math.max(-1.5*R,0),0,.456,0)}for(let R=0;R<11;R++)s(K,T,0,.5,.07+R*.138,2.058,.096,.133);for(const R of[-.915,.915])s(K,T,R,1.838,1.418,.15,2.58,.15),s(K,T,R,3.05,1.42,.19,.12,.19),s(K,Ne,R,.607,1.42,.167,.113,.169);s(K,T,0,3.146,1.418,2.383,.151,.156);const ot=e(K,0,3.608,0);ot.rotation.x=.248,s(ot,x,0,-.075,.96,2.44,.15,1.97),s(ot,f,0,.029,.957,2.54,.063,2.054);const et=e(ot);for(let R=-6;R<=6;R++)s(et,P,.197*R,.062,.957,.027,.036,2.054);const pt=c(et);ot.remove(et);for(const R of[-1,1])s(ot,P,R*1.246,.023,.975,.06,.122,2.035),s(ot,w,R*1.206,-.104,.974,.055,.119,1.99);s(ot,w,0,-.105,1.93,2.452,.116,.068),s(ot,P,0,.016,1.98,2.55,.109,.066),a(ot,Ne,-1.276,-.019,2.051,1.277,-.019,2.051,.061),a(K,Ne,1.104,3.091,1.971,1.104,2.961,1.971,.05),a(K,Ne,1.104,2.975,1.971,1.104,2.78,1.49,.05),a(K,Ne,1.104,2.806,1.49,1.104,.21,1.49,.05),a(K,Ne,1.104,.225,1.49,1.104,.145,1.691,.051);for(const R of[.5,1.642,2.7])a(K,Ar,1.104,R-.02,1.49,1.104,R+.022,1.49,.064);for(let R=0;R<3;R++)s(K,T,-1.179-.298*R,.382-.135*R,.75,.314,.065,1.516),s(K,Ne,-1.168-.298*R,.335-.135*R,.75,.27,.055,1.51);for(const R of[.128,1.397])r(K,Ne,-1,.37,-1.873,-.018,R,.113,.105);const gt=e(K);for(let R=0;R<4;R++){const S=.747+R*.212;s(gt,Ne,0,S,1.506,1.96,.14,.069),s(gt,Ne,.967,S,.721,.069,.14,1.38),r(gt,Ne,-.944,S,-1.926,S-.423,1.505,.124,.068)}s(gt,Ne,-1.913,.565,1.504,.088,1.068,.088),s(gt,Ne,.949,.986,.088,.085,.936,.085);const xt=c(gt);K.remove(gt);const Rt=e(t);for(const R of[-1,1]){const S=e(Rt,0,0,R*3,R===1?0:Math.PI);for(let U=-22;U<=22;U++)s(S,E,.2*U-.016,(Pe+We)/2,.011,.016,We-Pe,.029);const g=e(Rt,R*4.5,0,0,R*Math.PI/2);for(let U=-3;U<=3;U++){const z=U*.2-.4*R-.012,j=Tr(z)-Pe;s(g,E,z,j/2+Pe,.059,.015,j,.031)}}const Dt=c(h);t.remove(h);const vt=c(Rt);t.remove(Rt);const[G,D,H,rt]=u.children;u.add(c(),vt,xt,Dt,pt);function N(R,S,g=1,U=S[0]){const z=U?n.map(U):null;!!z!=!!R.map&&(R.needsUpdate=!0),R.map=z,R.color.set(jn(S)).multiplyScalar(g)}function V(R){const S=cr(R);N(v,S.front,1.21),N(d,S.side,1.13),N(E,S.side,.91,null),N(f,S.roof,1.14,S.roof[0]==="seam"?null:S.roof[0]),N(F,S.roof,1.04,null),N(P,S.roof,.81,null),N(I,S.front,1.02,S.front[0]==="plank"?"grain":null),N(x,S.soffits,1.125),N(w,S.soffits,1.04,S.soffits[0]==="plank"?"grain":S.soffits[0]),N(T,S.porch,1.05,"grain"),N(b,S.base,.825),N(M,S.windows,.99,S.windows[1]>5?"grain":null),A.color.set(S.trim?jn(S.windows):Ar),G.visible=H.visible=S.guard,D.visible=rt.visible=S.roof[0]==="seam",pt.visible=["metal","seam"].includes(S.roof[0]),xt.visible=S.rail,vt.visible=S.side[0]==="metal",Dt.visible=!S.uniform&&(S.side[0]!==S.front[0]||S.side[1]!==S.front[1])}return{model:u,update:V,glass:m,roof:f,lamps:[[-.59,2.31,3.54],[.95,2.31,3.54],[.16,2.79,4.24]]}}const Ke=4.45,ye=5.075,Hs=ye-2.15,Yo=ye-4.61,qi=ye-1.5,ks=.35,Ln=.705,_n=3.665,ka=7.79,Kr=.45,qo=Math.atan(Kr),O2=Math.hypot(1,Kr),Dn=n=>ka-Kr*Math.abs(n),me="#fbfaf5",Ti="#2b2c31",Da="#18191c";function F2(n){const{root:t,group:e,material:i,box:s,beam:r,pole:a,panel:o,polygon:l,batch:c}=ps(),u=(G=.74)=>i(me,{roughness:G}),h=u(),p=u(),m=u(),_=u(),v=u(),d=u(.52),f=u(.53),x=u(),b=u(),M=io(n.panorama),T=u(.52),P=u(),A=i("#bebeb6",{roughness:.36,metalness:.3}),I=new Bn({color:"#fff6d3"}),E={rails:e(t),guards:e(t),seams:e(t),carport:e(t),carSeams:e(t),carGuards:e(t)};function w(G,D,H,rt,N,V=N,R=0,S=0,g=!1){const U=H-D,z=Math.max(N,V)-rt,j=(D+H)/2,$=at=>N+(V-N)*(at-D)/U;l(G,M,[[D,rt],[H,rt],[H,V],[D,N]],.076,(at,O)=>[(at-D)/U,(O-rt)/z]);for(const[at,O,J,lt,dt]of[[P,.059,.073,.135,0],[T,.062,.105,.086,.049],[Da,.013,.089,.041,.108]]){s(G,at,j,rt+O/2+dt,J,U-2*dt,O,lt);for(const C of[D+dt+O/2,H-dt-O/2]){const y=$(C)-dt;s(G,at,C,(rt+dt+y)/2,J,O,y-rt-dt,lt)}r(G,at,D+dt,$(D+dt)-O/2-dt,H-dt,$(H-dt)-O/2-dt,J,O*1.1,lt)}if(s(G,P,j,rt,.108,U+.054,.029,.225),s(G,Ti,j,rt-.029,.065,U+.02,.02,.098),R){const at=D+U*R,O=$(at)-.066;if(s(G,Da,at,(rt+O)/2,.086,.1,O-rt-.09,.038),s(G,T,at,(rt+O)/2,.108,.078,O-rt-.08,.091),g){const J=V>N?H:D;s(G,T,(at+J)/2,$(at)-.132,.107,Math.abs(at-J)-.075,.068,.075)}}S&&(s(G,Da,j,S,.085,U-.14,.091,.032),s(G,T,j,S,.106,U-.15,.065,.08))}function F(G,D,H,rt,N=rt,V=!1){o(G,m,D,H,0,ks,0),s(G,Ti,(D+H)/2,ks,.002,H-D,.044,.089),o(G,h,D,H,ks,_n,0,(S,g)=>[S/2.26,g/1.88]);const R=[[H,N]];V&&R.push([0,Dn(0)-.055]),l(G,p,[[D,_n],[H,_n],...R,[D,rt]],0),s(G,Ti,(D+H)/2,_n,.014,H-D,.031,.048);for(const[S,g]of[[D,rt],[H,N]])s(G,me,S,(g+_n)/2,.015,.087,g-_n,.064)}const B=e(t,0,0,ye),Y=e(t,0,0,-ye,Math.PI),st=e(t,0,0,Hs),K=e(t,0,0,qi);for(const[G,D,H]of[[B,-2.5,1.95],[Y,-Ke,Ke],[st,-Ke,-2.5],[K,1.95,Ke]])F(G,D,H,Dn(D)-.055,Dn(H)-.055,D<0&&H>0);for(const[G,D,H]of[[-2.01,-.23,.4],[.2,1.42,0]])w(B,G,D,1.12,3.126,3.126,H,1.688),w(B,G,D,4.117,Dn(G)-.57,Dn(D)-.57,H,4.71);for(const[G,D]of[[-2.36,-.56],[.56,2.36]])w(Y,G,D,4.151,Dn(G)-.56,Dn(D)-.56,.5,4.72,!0);w(Y,-2.36,-.56,1.11,3.12,3.12,.41,1.67);for(const G of[1.01,2.756])w(Y,G-.44,G+.44,1.595,3.12);for(const G of[-1,1]){const D=e(t,G*Ke,0,0,G*Math.PI/2);G>0?(F(D,-qi,ye,Dn(Ke)-.055),w(D,.124,1.01,3.056,4.882)):(F(D,-ye,Hs,Dn(Ke)-.055),w(D,-1.035,-.185,1.58,3.08));const H=G>0?1.95:-2.5,rt=e(t,H,0,0,G*Math.PI/2);if(F(rt,G>0?-ye:Hs,G>0?-qi:ye,Dn(H)-.055),G>0)for(const N of[Ln,_n])w(rt,-4.86,-3.82,N+.013,N+2.28,N+2.28,0,N+.61),s(rt,A,-3.983,N+.994,.164,.149,.032,.058)}const Z=e(st,-3.342,Ln,0);s(Z,Da,0,1.095,.055,1.144,2.21,.13),s(Z,Ti,0,1.066,.118,1.037,2.136,.122),s(Z,"#393839",0,1.061,.177,.976,2.069,.048);for(let G=0;G<5;G++)s(Z,Ti,0,.331+G*.336,.201,.966,.009,.009);s(Z,A,-.388,1,.212,.059,.196,.035),a(Z,A,-.388,1.036,.22,-.388,1.036,.309,.019),a(Z,A,-.388,1.036,.309,-.215,1.036,.309,.019);for(const[G,D]of[[st,-4.105],[K,2.35],[K,4.08]]){s(G,Ti,D,2.638,.084,.144,.319,.161);for(const H of[2.499,2.777])s(G,I,D,H,.095,.15,.044,.164)}function ot(G,D,H,rt,N,V=!1){const R=D-G,S=rt-H,g=(G+D)/2,U=(H+rt)/2;if(!V){const at=e(t,0,0,rt);o(at,m,G,D,0,ks,0);for(const[O,J]of[[G,-1],[D,1]]){const lt=e(t,O,0,U,J*Math.PI/2);o(lt,m,-S/2,S/2,0,ks,0)}s(t,Ti,g,ks,U,R+.024,.035,S+.027)}const z=V?b:v;for(let at=0;at<3;at++)s(t,z,g,N-.102-at*.109,U,R,.105,S);s(t,Ti,g,N-.056,U,R+.032,.025,S+.032);const j=Math.ceil(S/.138),$=S/j;for(let at=0;at<j;at++)s(t,_,g,N-.022,H+(at+.5)*$,R+.024,.044,$-.005)}ot(-Ke,-2.5,Hs,ye,Ln),ot(1.95,Ke,qi,ye,Ln),ot(Ke,7.95,Yo,ye,Ln),ot(1.95,Ke,qi,ye,_n,!0),s(t,b,3.215,_n-.207,ye+.018,2.601,.308,.085),s(t,x,3.2,_n-.392,(ye+qi)/2,2.5,.04,1.51);for(const[G,D]of[[-Ke,-2.5],[1.95,Ke]]){const H=(G+D)/2,rt=D-G;for(let N=0;N<3;N++){const V=Ln*(3-N)/4,R=ye+.158+N*.3;s(t,_,H,V-.034,R,rt,.068,.342),s(t,v,H,V-.105,R+.11,rt-.079,.081,.05)}for(const N of[-1,1]){const V=H+N*(rt/2-.078),R=e(t,V,0,ye,-Math.PI/2);r(R,v,-.024,.491,.869,.043,0,.152,.108);const S=e(E.rails,V,0,ye,-Math.PI/2);for(const[g,U]of[[0,Ln],[.883,.169]])s(S,me,g,U+.422,0,.09,.859,.094),s(S,me,g,U+.858,0,.115,.035,.114);for(let g=0;g<4;g++)r(S,me,0,.913+.188*g,.883,.377+.188*g,0,.092,.057)}}function et(G,D,H,rt,N,V,R=0,S=2){const g=e(t,G,rt,D,R),U=N*V+.05;for(let z=0;z<=S;z++)s(g,me,z*H/S,U/2,0,.098,U,.095);for(let z=0;z<N;z++)s(g,me,H/2,.132+z*V,.046,H+.06,.117,.05);s(g,me,H/2,U,.004,H+.123,.047,.118)}et(2.023,4.99,2.353,_n,4,.21,0,1),et(4.376,4.99,1.36,_n,4,.21,Math.PI/2,1),et(4.501,4.996,3.362,Ln,4,.21),et(7.86,4.995,4.45,Ln,4,.21,Math.PI/2),et(4.5,Yo+.074,3.37,Ln,10,.21);for(let G=0;G<25;G++)s(t,me,-4.39,.853+.185*G,3.983,.065,.101,2.104);for(const G of[-4.396,4.399])s(t,me,G,3.129,5.01,.135,4.895,.137),s(t,me,G,3.127,G<0?Hs+.045:qi+.045,.119,4.888,.116);const pt=E.carport;s(pt,"#7c7972",-6.284,-.019,-1.075,3.669,.085,8.29);for(let G=0;G<6;G++)for(let D=0;D<14;D++){const H=["#b8b5ae","#bab7b0","#b3b0a9"][(G*7+D*D+2*G*D)%3];s(pt,H,-7.795+G*.605,.037,-4.91+D*.59,.6,.035,.583)}function gt(G,D,H,rt,N,V,R=!1){const S=R?E.carport:t,g=R?E.carGuards:E.guards,U=R?E.carSeams:E.seams,z=rt-(H-D)*Kr,j=(H-D)*O2,$=(N+V)/2,at=V-N,O=(D+H)/2*G,J=o(S,d,-at/2,at/2,0,j,0);J.position.set(H*G,z,$),J.rotation.set(qo-Math.PI/2,G*Math.PI/2,0,"YXZ");function lt(k,nt,ht,Mt,St){s(S,k,O,(rt+z)/2+nt,ht,j,Mt,St).rotation.z=-G*qo}lt(x,-.127,$,.195,at-.04);for(const k of[N,V])lt(b,-.125,k,.206,.113),lt(f,-.014,k,.073,.145);s(S,b,H*G,z-.133,$,.098,.193,at+.084),s(S,f,H*G,z-.024,$,.119,.052,at+.158);const dt=G*(H+.107);a(S,me,dt,z-.169,N-.06,dt,z-.169,V+.06,.083,12);for(let k=0;k<at;k+=.89)s(S,me,G*(H+.06),z-.199,N+.12+k,.145,.045,.045);const C=G*(D?8.028:4.573),y=N+.738,W=z-.382;a(S,me,dt,z-.165,y,dt,W,y,.055),a(S,me,dt,W,y,C,W-.186,y,.055),a(S,me,C,W-.186,y,C,.445,y,.055),a(S,me,C,.445,y,C+.164*G,.317,y,.056);for(let k=0;k<at/.495;k++){const nt=N+.193+k*.495;if(nt>V-.064)break;s(U,f,O,(rt+z)/2+.023,nt,j,.058,.032).rotation.z=-G*qo}const Q=G*(H-.55),ct=z+.55*Kr;for(const k of[.095,.184])a(g,f,Q,ct+k,N+.2,Q,ct+k,V-.2,.019);for(let k=N+.35;k<V-.22;k+=.768)s(g,f,Q,ct+.087,k,.093,.23,.033)}for(const G of[-1,1]){gt(G,0,5.31,ka,-5.725,5.725);const D=G===-1,H=D?E.carport:t,rt=D?-ye:Yo,N=D?Hs:ye,V=(rt+N)/2,R=N-rt;gt(G,Ke,8.588,4.92,rt-.597,N+.626,D);const S=D?4:1;for(let g=0;g<=S;g++){const U=rt+.074+(R-.148)*g/S,z=D?.114:Ln;s(H,me,G*7.884,(z+3.146)/2,U,.156,3.146-z,.162),s(H,me,G*7.884,2.955,U,.207,.195,.214),D&&s(H,"#747679",G*7.884,.123,U,.197,.246,.197)}s(H,me,G*7.884,2.963,V,.181,.202,R+.635),s(H,me,G*4.538,4.546,V,.177,.198,R+.122);for(const g of[.1,.51,.91])s(t,me,G*Ke,5.236,-ye+g*2*ye,.178,.174,.198);for(const g of[1.926,4.414])s(t,me,g*G,Dn(g)-.259,0,.166,.193,11.599)}a(t,f,0,ka,-5.823,0,ka,5.823,.112,12);const xt=new ke,Rt={};for(const[G,D]of Object.entries(E))Rt[G]=c(D),t.remove(D),xt.add(Rt[G]);xt.add(c());function Dt(G,D,H=1,rt=D[0]){const N=rt?n.map(rt):null;!!N!=!!G.map&&(G.needsUpdate=!0),G.map=N,G.color.set(jn(D)).multiplyScalar(H)}function vt(G){const D=cr(G),H=D.roof[0]==="seam";for(const[rt,N]of[[h,D.front],[p,D.side]]){const V=N[0]==="brick"&&N[1]===0,R=N[0]==="brick"?1.55:N[0]==="siding"&&N[1]===5?.78:1.26;Dt(rt,N,V?1.98:R,V?"sand":N[0]),V&&rt.color.multiply(new Qt(1,1.14,1.38))}Dt(d,D.roof,1.33,H?null:D.roof[0]),Dt(f,D.roof,.85,null),Dt(T,D.windows,1.07,D.windows[1]>5?"grain":null),P.color.set(D.trim?jn(D.windows):me),Dt(x,D.soffits,1.23),Dt(b,D.soffits,1.08,D.soffits[0]==="plank"?"grain":null),Dt(m,D.base),Dt(_,D.porch,1.17,"grain"),Dt(v,D.porch,1.03,"grain"),Rt.rails.visible=D.rail,Rt.carport.visible=D.carport,Rt.guards.visible=D.guard,Rt.seams.visible=H,Rt.carGuards.visible=D.carport&&D.guard,Rt.carSeams.visible=D.carport&&H}return{model:xt,update:vt,glass:M,roof:d,lamps:[[-4.07,2.713,3.344],[2.45,2.69,4.013],[4.12,2.705,4.03],[6.76,2.706,2.56]]}}const jo=4.5,ru=3,vn=.39,He=-.2,Je=3.365,Oe=4.93,ge=3.48,Mn=1.74,Hn=5.02,Xs=Math.PI/6,Ia=Math.cos(Xs),wc=Math.tan(Xs),Ua=Je+ge*wc,Na=Je+Mn*wc,Ee="#fbfaf3",un="#25262a",Ko="#141517";function B2(n){const{root:t,group:e,material:i,add:s,box:r,beam:a,pole:o,panel:l,polygon:c,batch:u}=ps(),h=(N=.76)=>i(Ee,{roughness:N}),p=h(),m=h(),_=h(.68),v=h(.57),d=i(Ee,{side:Sn}),f=h(),x=h(),b=h(),M=h(.55),T=h(),P=h(),A=io(n.panorama),I=new Bn({color:"#fff1bd"}),E={guards:e(t),rails:e(t),seams:e(t)},w=i("#33343a",{metalness:.18,roughness:.36}),F=i("#b9b7ac",{metalness:.32,roughness:.27});function B(N,V,R,S,g,U=!0){const z=e(N,V,R,0),j=S/2,$=g/2;l(z,A,-j,j,-$,$,.067,(at,O)=>[at/S+.5,O/g+.5]);for(const at of[-1,1])r(z,Ko,0,at*($-.054),.075,S,.026,.034),r(z,Ko,at*(j-.054),0,.075,.026,g,.034),r(z,M,0,at*($-.018),.09,S,.079,.075),r(z,M,at*(j-.018),0,.09,.079,g,.075),r(z,b,at*(j+.061),-.036,.07,.092,g+.294,.14),r(z,b,at*(j+.061),-.036,.144,.083,g+.294,.012);U&&(r(z,un,0,0,.074,.096,g-.08,.034),r(z,M,0,0,.095,.075,g-.07,.072),r(z,M,.021,0,.122,.016,g-.124,.033)),r(z,b,0,-$-.052,.065,S+.144,.117,.13),r(z,b,0,-$+.004,.115,S+.26,.035,.16),r(z,b,0,$+.059,.077,S+.331,.105,.154),r(z,b,0,$+.118,.083,S+.392,.031,.176),r(z,b,0,$+.018,.081,S+.25,.03,.163)}function Y(N,V,R,S){r(N,"#787674",V,R,.037,S,S,.069);for(const g of[-1,1])r(N,Ee,V+S*.446*g,R,.063,S*.11,S,.068),r(N,Ee,V,R+S*.446*g,.063,S,.11*S,.068);for(let g=-2;g<=2;g++)r(N,"#efeee7",V,R+g*S*.151,.069,S*.779,S*.103,S*.11).rotation.x=-.527}function st(N,V,R){const S=e(N,V,R,0);r(S,un,0,.13,.033,.098,.244,.065),o(S,un,0,.18,.04,0,.231,.164,.015),o(S,un,0,.231,.164,0,.161,.164,.016);const g=s(S,new Ui(.026,.171,.112,4),un,0,.127,.164);g.rotation.y=Math.PI/4,r(S,I,0,-.042,.164,.151,.22,.151);for(const z of[-1,1])for(const j of[-1,1])r(S,un,z*.078,-.041,.164+j*.078,.018,.228,.018);for(const z of[-.149,.074])r(S,un,0,z,.164,.2,.031,.2);const U=s(S,new Ui(.141,.033,.066,4),un,0,-.197,.164);U.rotation.y=Math.PI/4}for(const N of[-1,1]){const V=e(t,N*jo,0,0,N*Math.PI/2),R=e(t,0,0,N*ru,N===1?0:Math.PI);l(V,x,-2.962,2.962,0,vn,-.038),l(R,x,-4.462,4.462,0,vn,-.038),r(V,un,0,vn-.009,-.008,6,.037,.119),r(R,un,0,vn-.009,-.008,9,.037,.119);const S=Ua-ru*wc-.055;c(V,m,[[-3,vn],[3,vn],[3,S],[0,Ua-.055],[-3,S]],0),l(R,p,-jo,jo,vn,S,0);for(const g of[-1,1]){const U=S-vn-.055;r(R,Ee,g*4.462,vn+U/2,.006,.12,U,.079),r(V,Ee,g*2.961,vn+U/2,.006,.12,U,.079),B(V,g*1.285,2.229,1.128,1.28),st(V,g*2.408,2.503)}Y(V,0,4.635,.421),N===1?(B(R,-2.785,2.229,1.128,1.28),st(R,-.54,2.375)):B(R,.548,2.567,.59,.614,!1)}function K(N,V){c(N,_,V,0),c(N,d,V,-.121,(R,S)=>[R/1.26,S/1.26])}function Z(N,V,R){const S=e(t,N,Je,V,R);return S.rotation.set(Xs-Math.PI/2,S.rotation.y,0,"YXZ"),S}function ot(N,V,R){const S=(V+R)/2,g=R-V;r(N,f,S,Je-.126,ge-.022,g,.219,.079),r(N,v,S,Je-.017,ge+.009,g,.048,.045),r(N,Ee,S,Je-.112,ge+.067,g,.121,.113),o(N,Ee,V,Je-.167,ge+.081,R,Je-.167,ge+.081,.053,12),r(N,Ee,S,Je-.045,ge+.127,g,.028,.026);for(let U=V+.18;U<R;U+=.7)r(N,"#dcdad3",U,Je-.137,ge+.11,.026,.11,.053)}function et(N,V){const R=(S,g,U,z)=>o(N,Ee,V,S,g,V,U,z,.051,14);R(Je-.125,ge+.05,3.012,ge+.05),R(3.018,ge+.05,2.87,3.122),R(2.876,3.122,.523,3.122),R(.536,3.122,.39,3.297);for(const S of[.611,1.683,2.785])o(N,"#d6d5d2",V,S-.024,3.122,V,S+.024,3.122,.062,12),r(N,"#bbbcb6",V,S,3.039,.061,.043,.09)}const pt=ge/Ia,gt=Mn/Ia;for(const N of[-1,1]){const V=e(t,0,0,0,N===1?0:Math.PI),R=Z(0,ge*N,V.rotation.y),S=N===1?[[-Oe,He-Mn],[He+Mn,Oe]]:[[-Oe,Oe]];N===1?(K(R,[[-Oe,0],[He-Mn,0],[He,gt],[He,pt],[-Oe,pt]]),K(R,[[He,gt],[He+Mn,0],[Oe,0],[Oe,pt],[He,pt]])):K(R,[[-Oe,0],[Oe,0],[Oe,pt],[-Oe,pt]]);for(const[at,O]of S){ot(V,at,O);const J=e(E.guards,0,Je,N*ge,V.rotation.y);J.rotation.set(Xs-Math.PI/2,J.rotation.y,0,"YXZ");for(const lt of[.068,.146])o(J,v,at+.11,.568,lt,O-.11,.568,lt,.018);for(let lt=at+.17;lt<O-.096;lt+=.698)r(J,v,lt,.568,.08,.033,.081,.178),r(J,v,lt,.568,.016,.063,.17,.041)}const g=e(E.seams,0,Je,N*ge,V.rotation.y);g.rotation.set(Xs-Math.PI/2,g.rotation.y,0,"YXZ");for(let at=-Oe+.19;at<Oe;at+=.48){const O=N===1?Math.max(0,Mn-Math.abs(at-He))/Ia:0;r(g,v,at,(pt+O)/2,.022,.028,pt-O,.047)}for(const at of[-1,1])et(V,4.315*at),r(R,f,at*(Oe-.024),pt/2,-.109,.064,pt+.031,.176),r(R,v,at*Oe,pt/2,-.025,.072,pt+.055,.088);const U=Z(He+N*Mn,0,N*Math.PI/2),z=ge-Mn,j=[[ge,0],[Hn,0],[Hn,gt],[z,gt]];K(U,N<0?j:j.reverse().map(([at,O])=>[-at,O])),r(U,f,-N*(Hn-.021),gt/2,-.109,.068,gt+.052,.182),r(U,v,-N*Hn,gt/2,-.023,.074,gt+.047,.083),r(U,f,-N*(ge+Hn)/2,.018,-.133,Hn-ge,.087,.188),r(U,v,-N*(ge+Hn)/2,-.017,-.014,Hn-ge,.074,.061),o(t,v,He+N*Mn,Je+.025,ge,He,Na+.025,z,.045);const $=e(E.seams,He+N*Mn,Je,0,N*Math.PI/2);$.rotation.set(Xs-Math.PI/2,$.rotation.y,0,"YXZ");for(let at=Hn-.205;at>z;at-=.48){const O=Math.max(0,ge-at)/Ia;r($,v,-N*at,(O+gt)/2,.022,.028,gt-O,.047)}}o(t,v,-Oe-.032,Ua,0,Oe+.032,Ua,0,.082,12),o(t,v,He,Na,ge-Mn,He,Na,Hn+.058,.065,12);const xt=e(t,He,0,3),Rt=e(xt,0,0,1.5),Dt=e(xt,.559,.737,0);r(Dt,b,0,1.077,.059,1.111,2.223,.118),r(Dt,Ko,0,1.052,.101,1.026,2.116,.123),r(Dt,w,0,1.06,.153,.939,2.03,.072);for(const N of[.524,1.573])r(Dt,un,0,N,.19,.752,.825,.021),r(Dt,w,0,N,.204,.688,.744,.022);r(Dt,F,-.385,.923,.222,.056,.209,.029),o(Dt,F,-.382,.984,.221,-.382,.984,.301,.02),o(Dt,F,-.382,.984,.301,-.224,.984,.301,.016),r(Dt,un,0,.007,.098,1.107,.046,.314),c(Rt,m,[[-1.512,3.107],[1.512,3.107],[1.512,3.375],[0,Na-.101],[-1.512,3.375]],0),Y(Rt,0,3.776,.294),r(xt,d,0,3.185,.863,3.028,.105,1.914);for(const N of[-1.51,1.51])r(xt,f,N,3.223,.756,.081,.177,1.505);r(Rt,f,0,3.116,0,3.085,.137,.16),r(Rt,Ee,0,3.04,0,2.499,.046,.127),l(Rt,x,-1.23,1.23,0,vn,-.026);for(const N of[-1,1]){const V=e(xt,1.228*N,0,0,N*Math.PI/2);l(V,x,Math.min(0,-N*1.493),Math.max(0,-N*1.493),0,vn,0),r(xt,Ee,N*1.173,1.898,1.417,.139,2.348,.14);for(const R of[.764,2.995])r(xt,Ee,N*1.173,R,1.417,.177,.084,.173)}r(xt,un,0,.401,.75,2.508,.046,1.527);for(let N=0;N<3;N++)r(xt,P,0,.465+N*.09,.75,2.508,.087,1.518);for(let N=0;N<11;N++)r(xt,T,0,.705,.07+N*.138,2.558,.062,.133);for(let N=0;N<3;N++)r(Rt,T,.593,.526-N*.18,.151+N*.294,1.199,.064,.315),r(Rt,P,.593,.438-N*.18,.255+N*.294,1.14,.129,.062);for(const N of[.051,1.136]){const V=e(Rt,N,0,0,-Math.PI/2);a(V,P,0,.528,.865,.029,0,.152,.1)}const vt=e(E.rails,He,0,3);for(const N of[-1.172,1.172])r(vt,Ee,N,1.183,.111,.106,.901,.104);r(vt,Ee,.014,1.18,1.439,.113,.92,.116);for(const N of[.014,1.172])r(vt,Ee,N,.555,2.387,.113,1.11,.116),r(vt,Ee,N,1.12,2.387,.149,.046,.145);for(let N=0;N<3;N++){const V=.965+N*.305;r(vt,Ee,-.581,V,1.476,1.194,.126,.069);for(const R of[-1.172,1.172])r(vt,Ee,R,V,.762,.068,.126,1.304);for(const R of[.014,1.172]){const S=e(vt,R,0,0,-Math.PI/2);a(S,Ee,1.456,V,2.396,V-.553,0,.121,.071)}}const G=new ke,D={};for(const[N,V]of Object.entries(E))D[N]=u(V),G.add(D[N]),t.remove(V);G.add(u());function H(N,V,R=1,S=V[0]){const g=S?n.map(S):null;!!g!=!!N.map&&(N.needsUpdate=!0),N.map=g,N.color.set(jn(V)).multiplyScalar(R)}function rt(N){const V=cr(N);H(m,V.front,1.31),H(p,V.side,1.21),H(_,V.roof,1.35,V.roof[0]==="seam"?null:V.roof[0]),H(v,V.roof,.82,null),H(d,V.soffits,1.175),H(f,V.soffits,1.03,V.soffits[0]==="plank"?"grain":null),H(M,V.windows,1.05,V.windows[1]>5?"grain":null),b.color.set(V.trim?jn(V.windows):Ee),H(T,V.porch,1.2,"grain"),H(P,V.porch,1.04,"grain"),H(x,V.base,.972),D.guards.visible=V.guard,D.rails.visible=V.rail,D.seams.visible=V.roof[0]==="seam"}return{model:G,update:rt,glass:A,roof:_,lamps:[[-.54,2.36,3.55],...[-1,1].flatMap(N=>[-2.408,2.408].map(V=>[N*5.04,2.5,V]))]}}const Rr=new q;function xn(n,t,e,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Rr.copy(t),Rr[i]=0,Rr.normalize();const c=.5*a/(a+o),u=1-Rr.angleTo(n)/l;return Math.sign(Rr[e])===1?u*c:o/(a+o)+c+c*(1-u)}class ts extends fs{constructor(t=1,e=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new q,c=new q,u=new q(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,p=this.attributes.normal.array,m=this.attributes.uv.array,_=h.length/6,v=new q,d=.5/a;for(let f=0,x=0;f<h.length;f+=3,x+=2)switch(l.fromArray(h,f),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),h[f+0]=u.x*Math.sign(l.x)+c.x*r,h[f+1]=u.y*Math.sign(l.y)+c.y*r,h[f+2]=u.z*Math.sign(l.z)+c.z*r,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/_)){case 0:v.set(1,0,0),m[x+0]=xn(v,c,"z","y",r,i),m[x+1]=1-xn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),m[x+0]=1-xn(v,c,"z","y",r,i),m[x+1]=1-xn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),m[x+0]=1-xn(v,c,"x","z",r,t),m[x+1]=xn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),m[x+0]=1-xn(v,c,"x","z",r,t),m[x+1]=1-xn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),m[x+0]=1-xn(v,c,"x","y",r,t),m[x+1]=1-xn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),m[x+0]=xn(v,c,"x","y",r,t),m[x+1]=1-xn(v,c,"y","x",r,e);break}}static fromJSON(t){return new ts(t.width,t.height,t.depth,t.segments,t.radius)}}function z2(n,t){const{root:e,add:i,material:s,batch:r}=ps(),a=n==="svoi",o=new ke,l=Ni(25892),{sin:c,cos:u,PI:h}=Math,p=vi(t?1024:1536),m=p.getContext("2d"),_=t?Math.max(t.width,t.depth)+10:24,v=p.width/_;m.scale(v,v),m.translate(_/2,_/2);function d(vt,G,D,H,rt,N,V=0){m.save(),m.filter="blur("+rt*v+"px)",m.translate(vt,G),m.rotate(V),m.fillStyle="rgba(40,34,25,"+N+")",m.fillRect(-D/2,-H/2,D,H),m.restore()}const f=n==="timbaxl",x=s("#bfbdb4",{roughness:.93}),b=[];if(t){for(const[G,D,H,rt]of t.footprints)d(G+.49,D-.25,H+.64,rt+.63,.91,.26),d(G,D,H+.14,rt+.16,.286,.53),d(G,D,H+.04,rt+.04,.063,.63);const vt=new ts(1.22,.078,.426,2,.022);for(const G of t.decks){if(G.step===!1)continue;const D=G.face*h/2,H=G.step;for(let rt=0;rt<3;rt++){const N=G.d/2+1.184+.49*rt,V=G.cx-t.cx+u(D)*H+c(D)*N,R=G.cz-t.cz+u(D)*N-c(D)*H;i(e,vt,x,V,.018,R).rotation.y=D,d(V,R,1.26,.446,.057,.59,D),b.push([V,R])}}}else if(f){d(1.05,-.46,10.96,11.86,1.3,.24,-.05);for(const[G,D,H,rt]of[[0,0,8.94,10.18],[6.196,2.77,3.51,4.63]])d(G+.34,D-.18,H+.37,rt+.37,.62,.48),d(G,D,H,rt,.112,.72);const vt=new ts(1.56,.078,.43,2,.028);for(const G of[-3.475,3.2]){d(G,5.52,2.1,1.12,.144,.45);for(let D=0;D<3;D++){const H=6.294+.493*D;i(e,vt,x,G,.018,H),d(G,H,1.57,.44,.049,.52)}}}else if(d(1.59,-.76,10.96,7.86,1.37,.158,-.093),d(.63,-.43,9.6,6.59,.66,.205),d(.26,-.14,9.03,6.05,.34,.23),d(0,0,9.15,6.23,.39,.39),d(0,0,9,6.04,.082,.72),d(-.16,3.8,3.17,1.68,.37,.31),d(a?-.2:.12,3.78,a?2.54:2.1,1.56,.057,.69),a){d(.416,4.96,1.24,1.03,.12,.55);const vt=new ts(1.29,.077,.46,2,.022);for(let G=0;G<3;G++){const D=5.61+.526*G;i(e,vt,x,.42,.018,D),d(.42,D,1.3,.47,.045,.58)}}else{const vt=new ts(.49,.077,1.24,2,.022);for(let G=0;G<5;G++){const D=-1.978-.56*G;i(e,vt,x,D,.018,3.77),d(D,3.77,.494,1.27,.048,.58)}}const M=s("#383a36",{roughness:.69}),T=["#88837b","#9c988e","#b9b6aa","#7e7b73","#cbc8bd"];function P(vt,G,D){const H=i(e,new mc(D,0),T[Math.floor(l()*5)],vt,.017,G);H.rotation.set(l(),l()*6,l()),H.scale.set(1,.5+l()*.52,.6+l()*.45)}const A=[],I=[];function E(vt,G,D,H,rt=1){A.push(...vt,...G,...D);for(const N of[.57,.81,1.11])I.push(H.r*N*rt,H.g*N*rt,H.b*N*rt)}function w(vt,G,D,H,rt,N,V,R,S){const g=u(H),U=c(H),z=V*U,j=-V*g,$=[vt+z*.6,G,D+j*.6],at=[vt-z*.6,G,D-j*.6],O=vt+g*rt*.34,J=D+U*rt*.34,lt=[O+z,G+N*.63,J+j],dt=[O-z,G+N*.63,J-j],C=[vt+rt*g,G+N*S,D+rt*U];E($,at,lt,R,.57),E(at,dt,lt,R,.76),E(lt,dt,C,R,1.12)}const F=[],B=["#465028","#727e3f","#8d9551","#a19854","#aba65c","#626b34"].map(vt=>new Qt(vt));function Y(vt,G,D,H=0,rt=!1){for(let N=0;N<(rt?320:108);N++){const V=l()*2*h,R=l(),S=(.46+l()*.55)*(1-R*.32),g=B[Math.floor(l()*B.length)];if(w(vt+D*R*u(V)*.132,H,G+D*R*c(V)*.132,V,R*D*.71,D*S,(rt?.014:.011)*D,g,1.12-R*R*.65),N<14){const U=l()*.59;w(vt,H,G,V,D*U,D*(.92+l()*.36),.003*D,g,1.02)}}H||d(vt,G,D*.66,D*.66,D*.19,.66)}const st=["#303e19","#445221","#64712b","#81923a","#98a441","#65732a","#425f22"].map(vt=>new Qt(vt));function K(vt,G,D,H=0){F.push({x:vt,y:H,z:G,r:D});const rt=i(e,new Xr(D*.83,1),"#29351a",vt,H+D*.49,G);rt.scale.y=.886;for(let N=0;N<1350;N++){const V=l()*2*h,R=l()*1.55-.55,S=Math.sqrt(1-R*R),g=D*(.82+.21*l()),U=vt+g*S*u(V),z=G+g*S*c(V),j=H+D*.5+.9*g*R,$=st[Math.floor(l()*7)].clone().multiplyScalar(.38+R*.76+l()*.57),at=D*(l()-.5)*.216,O=D*(l()-.5)*.217;E([U+at,j,z+O],[U-at,j-D*.017,z-O],[U+.125*D*u(V),j+D*(.085+l()*.13),z+.125*D*c(V)],$)}H||d(vt,G,D*1.95,D*1.95,D*.45,.67)}function Z(vt,G,D,H=1){const rt=u(D),N=c(D),V=(R,S)=>[vt+(rt*R+N*S)*H,G+(N*R-rt*S)*H];for(let R=0;R<34;R++){const[S,g]=V(l()*2.2-1.08,l()*.61-.28);P(S,g,(.02+l()*.077)*H)}d(vt,G,2.1*H,.52*H,.138,.31,D),K(...V(-.13,-.018),.416*H),K(...V(.406,-.063),.234*H),Y(...V(-.694,-.07),.61*H),Y(...V(.069,.317),.318*H),Y(...V(.752,.005),.44*H),Y(...V(-.438,.294),.246*H);for(let R=0;R<9;R++)Y(...V(l()*1.7-.85,l()*.24+.175),(.095+l()*.125)*H)}if(t){const vt=[];for(const[G,D,H,rt]of t.footprints)for(const N of[0,1,3,2]){const V=N*h/2;for(const R of[-1,1]){const S=R*((N%2?rt:H)/2-1.11),g=(N%2?H:rt)/2+.53,U=G+u(V)*S+c(V)*g,z=D+u(V)*g-c(V)*S;vt.length>=8||b.some(([j,$])=>Math.hypot(j-U,$-z)<1.86)||vt.some(([j,$])=>Math.hypot(j-U,$-z)<1.91)||t.footprints.some(([j,$,at,O])=>Math.abs(U-j)<at/2+.39&&Math.abs(z-$)<O/2+.39)||t.blocks.some(j=>j.walls[0].includes("g")&&Math.abs(z-(j.z-t.cz+j.d/2))<1.4&&U<j.x-t.cx-j.w/2+4.05)||(vt.push([U,z]),Z(U,z,h-V,.84+l()*.16))}}}else if(f)Z(-1.379,5.539,h,.976),Z(.693,5.525,h,1.068),Z(5.632,5.586,h,1.07),Z(7.451,5.544,h,.874),Z(8.389,3.86,h/2,.872),Z(4.966,-2.36,h/2,1.16),Z(-4.926,4.16,-h/2,.902),Z(-2.885,-5.562,0,1.1),Z(2.612,-5.58,0,.92);else{Z(-4.986,1.65,-h/2,1.09),Z(-4.906,-1.84,-h/2,.83),K(-4.912,-2.523,.254);for(let vt=0;vt<115;vt++){const G=l()*5.92-2.96,D=-4.485-l()*.255;P(D,G,.026+l()*.063),vt%12===0&&Y(D,G,l()*.256+.051)}d(-4.54,0,.33,5.87,.096,.4),Z(2.372,3.526,h,.932),Z(4.128,3.477,h,.846),Y(3.469,3.432,.775),K(4.228,3.536,.502),K(3.722,3.837,.258),Z(4.921,-.7,h/2,.83),Z(-2.586,-3.466,0,.98),Z(3.03,-3.412,0,.72),a&&(Z(-2.797,3.503,h,1.01),K(-1.9,3.876,.31),Y(-1.693,4.14,.43),Y(1.53,4.47,.53),K(1.74,4.245,.32),K(-1.27,4.854,.405),d(-.62,4.958,.4,.4,.075,.52))}if(!t){const vt=f?2.395:a?-.62:-.432,G=f?4.636:a?4.958:3.532,D=f?3.665:a?0:.55;i(e,new Ui(.197,.136,.359,24),M,vt,D+.181,G),i(e,new Ui(.207,.205,.046,24),M,vt,D+.35,G),Y(vt,G,.462,D+.35,!0)}const ot=new an;ot.setAttribute("position",new Re(A,3)),ot.setAttribute("color",new Re(I,3)),ot.computeVertexNormals();const et=new Fe(ot,new qp({side:Sn,vertexColors:!0}));et.castShadow=et.receiveShadow=!0,o.add(et,r());const pt=new Fe(new ds(_,_),new Bn({map:new Jr(p),transparent:!0,depthWrite:!1}));pt.rotation.x=-h/2,o.add(pt);const gt=new ke,xt=new Xr(1,1),Rt=s("#e9f4ff");for(const{x:vt,y:G,z:D,r:H}of F)i(gt,xt,Rt,vt,G+H*.99,D).scale.set(.98*H,H*.61,.979*H);const Dt=r(gt);return o.add(Dt),o.winter=vt=>{Dt.visible=vt,et.material.color.set(vt?"#a1bcc5":"#ffffff"),x.color.set(vt?"#abb5ba":"#bfbdb4")},o}const Ze="#283236",Gs="#ac6031",Cr="#d99554",kn="#e5f1fb";function H2(n){const t=vi(128),e=t.getContext("2d"),i=e.createRadialGradient(64,64,1,64,64,63);for(const[s,r]of[[0,1],[.35,.67],[1,0]])i.addColorStop(s,"rgba("+n+","+r+")");return e.fillStyle=i,e.fillRect(0,0,128,128),new Jr(t)}function k2(n,t,e){const{root:i,add:s,box:r,pole:a,batch:o}=ps(),l=Ni(250+n),{sin:c,cos:u,PI:h}=Math,p=new Xr(1,0);function m(d,f,x,b,M,T,P){const A=s(i,p,P,d,f,x);return A.scale.set(b,M,T),A.rotation.y=l()*h,A}function _(d,f,x,b,M,T,P,A=12){return s(i,new Ui(b,M,T,A),P,d,f,x)}if(n===0){_(0,2,0,.033,.125,4,"#604633");const d=["#214934","#296148","#3a7655","#427f54","#236953"];for(let f=0;f<17;f++){const x=f/17,b=.93*(1-x)+.115,M=.68+x*3.47;_(0,M+.04,0,b*.17,b*.61,.74,d[f%3],9);for(let T=0;T<12;T++){const P=f*2.39+T*h/6,A=b*(.74+l()*.29);for(let I=0;I<3;I++){const E=A*(.32+I*.21),w=m(c(P)*E,M-E*.37+l()*.09,u(P)*E,.095+b*.15,.1+b*.1,b*.29,d[(f+T+I)%5]);w.rotation.set(.46,P,0,"YXZ"),t&&I>0&&m(w.position.x,w.position.y+.116,w.position.z,.093+b*.149,.11+b*.051,b*.265,kn).rotation.copy(w.rotation)}}}_(0,3.98,0,0,.19,.56,t?kn:d[2])}else if(n===1){const d="#765337";a(i,d,0,0,0,.07,1.58,-.07,.118);const f=["#658d3b","#7b9f42","#8ba54b","#547d38","#9db255"];for(let x=0;x<14;x++){const b=x*2.4,M=.52+.21*l(),T=M*c(b),P=M*u(b),A=1.53+l()*.73+x*.06;a(i,d,.05,1,-.05,T,A,P,.054);for(let I=0;I<8;I++){const E=T+l()*.8-.4,w=P+l()*.8-.4,F=A+.18+l()*.5;a(i,d,T,A,P,E,F,w,.022);const B=t?.145:.375;m(E,F,w,B,B*.92,B,t?kn:f[I%5]),!t&&I<4&&m(E+.23*c(b),F-.17,w+.23*u(b),.067,.074,.067,"#db4024")}}}else if(n===2){for(let d=0;d<3;d++)_(0,.068+d*.088,0,.708,.708,.079,d===1?Gs:Cr,24);_(0,.269,0,.67,.67,.026,t?kn:"#554339",24);for(let d=0;d<70;d++){const f=d*2.39,x=.62*Math.sqrt((d+.5)/70),b=c(f)*x,M=u(f)*x,T=.43+.19*l()-.12*x;if(m(b,T-.112,M,.16,.135,.14,t?"#365d53":d%2?"#659145":"#3e703d"),t)m(b,T-.02,M,.165,.099,.149,kn);else{const P=["#f5d378","#fef6e3","#e58b93","#ae80cd"][d%4];for(let A=0;A<5;A++)m(b+.052*c(A*1.257),T,M+.052*u(A*1.257),.042,.042,.042,P);m(b,T+.031,M,.031,.034,.031,"#eca737")}}}else if(n===3){for(const d of[-.743,.743]){for(const f of[-.22,.22])r(i,Ze,d,.208,f,.077,.416,.077);r(i,Ze,d,.395,0,.089,.092,.598),r(i,Ze,d,.665,-.24,.076,.731,.075),r(i,Ze,d,.65,0,.059,.054,.507),r(i,Ze,d,.554,.207,.055,.21,.052)}for(let d=0;d<4;d++)r(i,d%2?Cr:Gs,0,.461,d*.146-.217,1.818,.063,.133),d<3&&r(i,d%2?Cr:Gs,0,.637+.161*d,-.192,1.818,.135,.066);t&&(r(i,kn,0,.516,0,1.818,.055,.575),r(i,kn,0,1.048,-.192,1.819,.04,.085))}else if(n===4){_(0,.162,0,.086,.173,.319,Ze),_(0,1.15,0,.043,.071,1.961,Ze);for(const d of[.28,.38,1.91])_(0,d,0,.09,.09,.062,"#ab8657");_(0,2.025,0,.208,.076,.15,Ze,8),_(0,2.287,0,.174,.144,.395,new Bn({color:e?"#ffe9a8":"#f6edd6"}),8);for(const d of[-1,1])for(const f of[-1,1])a(i,Ze,d*.11,2.055,f*.11,d*.124,2.485,f*.124,.012);_(0,2.534,0,.049,.289,.155,Ze,8),t&&_(0,2.567,0,.043,.273,.148,kn,8),_(0,2.64,0,.015,.045,.147,Ze)}else{for(const d of[-1,1]){const f=d*1.047;for(const x of[-.73,.73])a(i,Gs,f,0,x,f,2.222,0,.075),a(i,Ze,f,0,x,f,.214,x*.902,.083),a(i,Ze,d*.721,2.145,0,d*.721,.524,x*.326,.016);r(i,Cr,f,.864,0,.098,.094,.934),r(i,Ze,d*.712,.48,0,.072,.077,.63),r(i,Ze,d*.712,.725,-.216,.061,.49,.063)}r(i,Gs,0,2.193,0,2.496,.147,.152);for(let d=0;d<4;d++)r(i,Cr,0,.534,d*.148-.221,1.552,.049,.133),r(i,Gs,0,.625+.112*d,-.175,1.55,.098,.055);t&&(r(i,kn,0,2.299,0,2.499,.066,.165),r(i,kn,0,.585,0,1.545,.058,.596))}const v=o();if(n===4&&e){const d=new Cu({map:H2("255,182,74"),transparent:!0,opacity:.65,depthWrite:!1,blending:Va}),f=new Vp(d);f.position.y=2.28,f.scale.set(1.58,1.58,1),v.add(f);const x=new Fe(new ds(4.4,4.4),new Bn({map:d.map,transparent:!0,opacity:.6,depthWrite:!1,blending:Va}));x.position.y=.018,x.rotation.x=-h/2,v.add(x)}return v}function Kl(n){const t=vi(768),e=t.getContext("2d"),i=Ni(189);e.fillStyle=n?"#dce7f1":"#83a75c",e.fillRect(0,0,768,768);for(let r=0;r<65;r++){const a=i()*768,o=i()*768,l=i()>.42,c=e.createRadialGradient(a,o,0,a,o,40+i()*135);c.addColorStop(0,n?"#f8fcff35":l?"#e1e77c4a":"#2e663653"),c.addColorStop(1,n?"#f8fcff00":l?"#e1e77c00":"#2e663600"),e.fillStyle=c,e.fillRect(a-180,o-180,360,360)}for(let r=0;r<33e3;r++){const a=i()*768,o=i()*768;e.fillStyle=i()<.52?"rgba(255,255,194,.19)":"rgba(24,56,28,.14)",e.globalAlpha=n?.42:1,e.fillRect(a,o,1+i()*1.7,1+i()*5)}const s=new Jr(t);return s.wrapS=s.wrapT=tr,s.repeat.set(3.8,3.8),s.colorSpace=Qe,s.anisotropy=4,s}function G2(){const n=new ke,t=[Kl(!1),Kl(!0)];function e(l,c,u,h,p){const m=new Fe(new ts(l,c,u,4,.125),new ja({color:p,roughness:.95}));return m.position.y=h,m.receiveShadow=!0,n.add(m),m.material}const i=e(18,.27,16,-.149,"#ffffff"),s=e(17.91,.307,15.91,-.367,"#917153"),r=vi(560,520),a=r.getContext("2d");a.filter="blur(18px)",a.fillStyle="#283638",a.fillRect(61,62,440,397);const o=new Fe(new ds(22.4,20.8),new Bn({map:new Jr(r),transparent:!0,opacity:.38,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=-.543,n.add(o),{model:n,set(l){i.map=t[Number(l)],s.color.set(l?"#8a949f":"#907354")}}}function V2(n){const t=[],e=new ja({color:"#e4eff7",map:Kl(!0),roughness:.98});e.userData.snow=!0,n.model.traverse(i=>{if(i.material!==n.roof)return;const s=new Fe(i.geometry,e);s.position.y=.057,s.receiveShadow=!0,t.push({cap:s,parent:i.parent})});for(const{parent:i,cap:s}of t)i.add(s),s.visible=!1;return{set visible(i){for(const{cap:s}of t)s.visible=i}}}function W2(n,t,e,i,s,r){const a=new Map,o=new ke,l=new Fe(new gc(.89,1,64),new Bn({color:"#fffcc8",side:Sn}));l.rotation.x=-Math.PI/2,l.visible=!1,n.add(o,l);const c=new im,u=new li(new q(0,1,0),0),h=new q,p=new or;let m=!1,_=null,v,d,f=1,x=-1,b,M;function T(B){x=B;const Y=v.items[B];l.visible=m&&!!Y,l.visible&&(l.scale.setScalar(Wn[Y.type].r+.19),l.position.set(Y.x*f,.04,Y.z*f),l.material.color.set("#fffcc8"))}function P(B,Y,st,K,Z){m=st,v=Y,d=B.id,f=Ga(d);const ot=st||v.items.length>0;ot&&!_&&(_=G2(),n.add(_.model)),_&&(_.model.visible=ot,_.model.scale.set(f,1,f),_.set(v.winter));for(const[et,pt]of v.items.entries()){const gt=pt.type+"-"+v.winter+"-"+(pt.type===4&&K);a.has(gt)||a.set(gt,k2(pt.type,v.winter,K)),o.children[et]||o.add(new ke);const xt=o.children[et];xt.name!==gt&&(xt.clear(),xt.name=gt,xt.add(a.get(gt).clone())),xt.position.set(pt.x*f,0,pt.z*f),xt.rotation.y=pt.turn*Math.PI/4}for(;o.children.length>v.items.length;)o.remove(o.children.at(-1));T(Z)}function A(B){const Y=e.getBoundingClientRect();return c.setFromCamera({x:(B.clientX-Y.left)*2/Y.width-1,y:1-(B.clientY-Y.top)*2/Y.height},t),c.ray}function I(B){let Y=1/0,st=-1;function K(Z,ot,et,pt,gt){p.min.set(Z,0,ot),p.max.set(et,gt,pt),B.intersectBox(p,h)&&(Y=Math.min(Y,h.distanceTo(B.origin)))}if(ui[d])for(const[Z,ot,et,pt,gt]of ui[d].footprints)K(Z-et/2,ot-pt/2,Z+et/2,ot+pt/2,gt);else d==="timbaxl"?(K(-4.45,-5.075,4.45,5.075,5.59),K(4.45,.465,7.95,5.075,3.25)):K(-4.52,-3.04,4.52,3.04,d==="barn"?5.31:3.85);return v.items.forEach(({x:Z,z:ot,type:et},pt)=>{const gt=Wn[et].r;p.min.set(Z*f-gt,0,ot*f-gt),p.max.set(Z*f+gt,Wn[et].height,ot*f+gt),B.intersectBox(p,h)&&h.distanceTo(B.origin)<Y&&(Y=h.distanceTo(B.origin),st=pt)}),st}const E=B=>Math.round(B*2/f)/2;function w(B,Y=0,st=0){if(!B.intersectPlane(u,h)||!v.items[x])return null;const K={...v.items[x],x:E(h.x+Y),z:E(h.z+st)};return $a(d,v.items,K,x)?K:null}e.addEventListener("pointerdown",B=>{if(!m||B.button!==0)return;if(!B.isPrimary){M=null;return}const Y=A(B),st=I(Y);if(M=null,st<0){M={x:B.clientX,y:B.clientY,id:B.pointerId};return}if(!Y.intersectPlane(u,h))return;B.stopImmediatePropagation(),i();const K=v.items[st];b={id:B.pointerId,dx:K.x*f-h.x,dz:K.z*f-h.z},e.setPointerCapture(B.pointerId),e.classList.add("drag"),T(st),r("select",st)},!0),e.addEventListener("pointermove",B=>{if(M&&Math.hypot(B.clientX-M.x,B.clientY-M.y)>5&&(M=null),!(!b||b.id!==B.pointerId||!m)){if(B.stopImmediatePropagation(),b.item=w(A(B),b.dx,b.dz),l.material.color.set(b.item?"#fffcc8":"#fa754e"),b.item){const{x:Y,z:st}=b.item;o.children[x].position.set(Y*f,0,st*f),l.position.set(Y*f,.04,st*f)}s()}},!0);function F(B){if(b&&b.id===B.pointerId){const Y=b.item;b=null,e.classList.remove("drag"),B.type==="pointerup"&&Y?r("move",Y):r("select",x)}else if(m&&M?.id===B.pointerId&&B.type==="pointerup"&&x!==-1){const Y=w(A(B));Y?r("move",Y):r("select",-1)}M=null}for(const B of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(B,F,!0);return{update:P,marker:l}}const X2={barn:N2,svoi:B2,timbaxl:F2};function Y2(n,t,e,i,s){const r=new ku({antialias:!0,alpha:!0,powerPreference:"high-performance"});r.shadowMap.enabled=!0,r.shadowMap.type=tc,r.shadowMap.autoUpdate=!1,r.shadowMap.needsUpdate=!0;const a=r.domElement;a.tabIndex=0,a.setAttribute("aria-label","3D-модель дома. Используйте стрелки для вращения, плюс и минус для масштаба."),n.append(a);const o=new Ru,l=new fn(26,1,.1,190),c=new Map;let u,h;const p=new Uu("#f5f8ff","#e1d8cc",1.81),m=new Bl("#fff0d9",2.62);m.position.set(-7,10,4),m.castShadow=!0,Object.assign(m.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:.5,far:29}),m.shadow.mapSize.set(2048,2048),m.shadow.normalBias=.018,m.shadow.bias=-14e-5;const _=new Bl("#e7efff",.68);_.position.set(6,5,-4),o.add(p,m,_);const v=new ke;o.add(v);let d,f=!1;const x=W2(o,l,a,Dt,xt,s),b={zoom:1,offset:0};function M(){Object.assign(b,f?{angle:-.56,pitch:.565}:{angle:u.camera.angle,pitch:u.camera.pitch}),Object.assign(I,b)}function T(O,J,lt){const dt=J||O.items.length>0;d=O,dt!==f&&(f=dt,Dt(),M());const C=Ga(u.id),y=(f?14:8)*C;Object.assign(m.shadow.camera,{left:-y,right:y,top:y+1,bottom:-y,far:(f?39:29)*C}),m.shadow.camera.updateProjectionMatrix(),m.position.set(-7,10,4).multiplyScalar((f?1.46:1)*C),x.update(u,d,J,P,lt),h.snow.visible=O.winter,h.garden.winter(O.winter),r.shadowMap.needsUpdate=!0,xt()}let P=!1;function A(O){P=O,p.color.set(O?"#a0b7df":"#f5f8ff"),p.groundColor.set(O?"#8b7b76":"#e1d8cc"),p.intensity=O?.93:1.81,m.color.set(O?"#ffbe8e":"#fff0d9"),m.intensity=O?.82:2.62,_.color.set(O?"#acc6ff":"#e7efff"),_.intensity=O?1.18:.68,h.glass.uniforms.dusk.value=O?1:0,v.visible=O,xt()}const I={};let E=1,w=0,F=0,B=!1,Y=0,st=0,K=0,Z=0,ot=0,et=null;const pt=Ya.clamp;function gt(){const{angle:O,pitch:J,zoom:lt,offset:dt}=I,C=Z/ot,y=u.camera,W=dt+(f?Math.max(.25,y.target-5.22*J):y.target),Q=ot<550,ct=Q?window.innerHeight<=550&&Z>ot?108:146:Math.min(266,ot*.338),k=Math.max(0,Math.sin(J)-Math.sin(y.pitch)),nt=Ga(u.id),ht=y.extent+(13.5*nt-y.extent)*k*1.25,Mt=y.width||(Q||C<1?13.4:15.45),St=f?nt*Math.max(26.65/C,Math.max(12,5.25+21*Math.sin(J))*ot/Math.max(130,ot-ct)):Math.max(y.minHeight,Mt/C,ht*ot/Math.max(145,ot-ct)),mt=(f?46:29)*nt;l.position.set(mt*Math.sin(O)*Math.cos(J),W+mt*Math.sin(J),mt*Math.cos(O)*Math.cos(J)),l.lookAt(0,W,0),l.aspect=C,l.fov=360/Math.PI*Math.atan(St/(2*lt*mt)),l.updateProjectionMatrix(),r.render(o,l)}function xt(){Y||(Y=requestAnimationFrame(Rt))}function Rt(O){const J=O-st;J>64&&J<1500&&F&&(w=Math.min(3,w+1));const lt=Math.min(.16,J/1e3);if(Y=0,st=O,B&&(I.angle+=lt*.32),K&&(I.angle+=K*lt,K*=Math.pow(.014,lt),Math.abs(K)<.018&&(K=0)),et){const y=pt((O-et.t)/et.d,0,1);for(const W in et.to)I[W]=Ya.lerp(et.from[W],et.to[W],1-(1-y)**3);y>=1&&(et=null)}const dt=!!(B||K||et||N.size),C=w>=2&&dt?Math.min(.85,510/Math.max(Z,ot)):E;C!==r.getPixelRatio()&&r.setPixelRatio(C),gt(),F=dt,(B||K||et)&&xt()}function Dt(){et=null,K=0,B&&e(!1),B=!1,xt()}function vt(){!n.clientWidth||!n.clientHeight||(Z=n.clientWidth,ot=n.clientHeight,E=Math.min(2,Math.max(1.35,window.devicePixelRatio),Math.sqrt(235e4/(Z*ot))),r.setPixelRatio(E),r.setSize(Z,ot),xt())}new ResizeObserver(vt).observe(n),vt();function G(){const O=!B;Dt(),B=O,e(O),xt()}function D(O,J=280){Dt(),et={to:O,from:{...I},d:J,t:performance.now()},xt()}function H(){I.angle=b.angle+Math.atan2(Math.sin(I.angle-b.angle),Math.cos(I.angle-b.angle)),D(b,480)}function rt(O,J=!1){const lt=pt((et?.to.zoom||I.zoom)*O,.68,2.52);J?(Dt(),I.zoom=lt,lt<=1&&(I.offset=0),xt()):D({zoom:lt,offset:lt<=1?0:I.offset})}const N=new Map;let V=0,R=0;const S=()=>{const[O,J]=N.values();return Math.hypot(O.x-J.x,O.y-J.y)};a.addEventListener("pointerdown",O=>{O.button!==0&&O.button!==2||(Dt(),N.set(O.pointerId,O),V=O.timeStamp,R=0,a.setPointerCapture(O.pointerId),a.classList.add("drag"))}),a.addEventListener("pointermove",O=>{const J=N.get(O.pointerId);if(!J)return;const lt=N.size===2?S():0;N.set(O.pointerId,O);const dt=O.y-J.y;if(lt>1)rt(S()/lt,!0),I.offset=pt(I.offset+dt*.004,-2.1,2.15);else if(O.buttons===2||O.shiftKey)I.offset=pt(I.offset+dt*.012,-2.12,2.18);else{const C=(J.x-O.x)*5.7/Z;I.angle+=C,I.pitch=pt(I.pitch+dt*2.35/ot,-.079,1.26),R=pt(C*1e3/Math.max(12,O.timeStamp-V),-2.85,2.85)}V=O.timeStamp,xt()});function g(O){N.has(O.pointerId)&&(N.delete(O.pointerId),N.size===0&&(a.classList.remove("drag"),O.type==="pointerup"&&O.timeStamp-V<65&&(K=R*.67),xt()),R=0)}for(const O of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(O,g);a.addEventListener("contextmenu",O=>O.preventDefault()),a.addEventListener("wheel",O=>{O.preventDefault(),rt(Math.exp(-pt(O.deltaY,-160,160)*.00124),!0)},{passive:!1}),a.addEventListener("keydown",O=>{const J={ArrowLeft:()=>D({angle:I.angle+.42}),ArrowRight:()=>D({angle:I.angle-.42}),ArrowUp:()=>D({pitch:pt(I.pitch+.14,-.079,1.26)}),ArrowDown:()=>D({pitch:pt(I.pitch-.14,-.079,1.26)}),"+":()=>rt(1.2),"=":()=>rt(1.2),"-":()=>rt(.8333333333333334),Home:H};J[O.key]&&(O.preventDefault(),J[O.key]())});function U(O){h.update(O),r.shadowMap.needsUpdate=!0,xt()}function z(O){const J=new Set,lt=new Set,dt=new Set;O.model.traverse(C=>{C.isMesh&&(lt.add(C.geometry),J.add(C.material),C.material.map&&(C.geometry.type==="PlaneGeometry"||C.material.userData.snow)&&dt.add(C.material.map))});for(const C of[...J,...lt,...dt])C.dispose();c.delete(O.id)}function j(O){if(u!==O){if(Dt(),!c.has(O.id)){c.size>=2&&z(c.values().next().value);const J=(X2[O.id]||U2)(t,O);J.id=O.id,J.snow=V2(J),J.garden=z2(O.id,O.design),J.model.add(J.garden),c.set(O.id,J)}h&&o.remove(h.model),u=O,h=c.get(u.id),c.delete(u.id),c.set(u.id,h),o.add(h.model),v.clear();for(const J of h.lamps){const lt=new tm("#ffbb65",2.55,3.2,1.7);lt.position.set(...J),v.add(lt)}A(P),M(),a.setAttribute("aria-label","3D-модель дома «"+u.name+"». Стрелки вращают дом, плюс и минус меняют масштаб."),r.shadowMap.needsUpdate=!0}}function $(O){const lt=(u.camera.entry||0)+{entry:0,rear:Math.PI,left:-Math.PI/2,right:Math.PI/2,above:0}[O],dt=I.angle,C=Math.atan2(Math.sin(lt-dt),Math.cos(lt-dt)),y=matchMedia("(prefers-reduced-motion: reduce)").matches?1:520;D({angle:dt+C,pitch:O==="above"?1.26:.085,offset:0,zoom:O==="above"?1.25:1},y)}function at(){const O={w:Z,h:ot,position:{...I},ratio:r.getPixelRatio()};Z=1600,ot=1050,r.setPixelRatio(1),r.setSize(Z,ot,!1);const J=x.marker.visible;x.marker.visible=!1,I.zoom=1.008,I.offset=0,gt();const lt=document.createElement("canvas");lt.width=Z,lt.height=ot;const dt=lt.getContext("2d");Vu(lt,Z,P,d),dt.drawImage(a,0,0);const C=lt.toDataURL("image/jpeg",.94);return x.marker.visible=J,Z=O.w,ot=O.h,Object.assign(I,O.position),r.setPixelRatio(O.ratio),r.setSize(Z,ot,!1),gt(),C}return j(i),{choose:j,update:U,reset:H,zoom:rt,rotate:G,stop:Dt,capture:at,fit:vt,angle:$,light:A,landscape:T}}function q2(n,t,e,i,s){let r="facade",a="front",o={};const l=()=>e.uniform?e.uniform==="side"?"side":"front":a,c=(_,v)=>o[_+v]??k_[v]??0;function u(_,v=!1){return'<span class="texture" style="background-color:'+jn(_)+";background-image:url("+t(_,v)+')"></span>'}function h(_,v){return'<button class="switch" data-toggle="'+_+'" role="switch" aria-checked="'+!!e[_]+'">'+v+"<span></span></button>"}function p(_){const v=_==="facade",d=v?l():_,{choices:f,color:x}=Gl[d]||kl[_],[b,M]=e[d],T=[];return v&&!e.uniform&&(T.push('<div class="zones" role="group" aria-label="Зона фасада">'+Object.entries(Gl).map(([P,A])=>'<button data-zone="'+P+'" aria-pressed="'+(P===d)+'">'+(i.zones?.[P]||A.title)+"</button>").join("")+"</div>"),i.inserts&&a==="side"&&T.push('<p class="side-note">Вместе с боковыми стенами меняются вертикальные вставки на фронтонах.</p>')),f.length>1&&(v&&e.uniform&&T.push('<p class="label">Материал всего фасада</p>'),v||T.push('<p class="label">'+(_==="soffits"?"Тип подшивки":"Материал")+"</p>"),T.push('<div role="group" aria-label="Материал" class="materials" style="--count:'+f.length+'">'+f.map(P=>{const A=P===b,I=[P,A?M:c(d,P)];return'<button class="sample" data-material="'+P+'" aria-pressed="'+A+'"><span class="sample-pic">'+u(I,!0)+(A?'<span class="check">'+de("Check",13)+"</span>":"")+'</span><span class="material-name">'+(P==="tile"?"Металло&shy;черепица":Ks[P])+"</span></button>"}).join("")+"</div>")),T.push('<div class="label">'+(x||"Цвет")+'<span aria-live="polite">'+Qi(e[d])+"</span></div>"),T.push('<div class="palette" role="group" aria-label="Цвет">'+eo[b].map(([P],A)=>'<button class="tone" data-color="'+A+'" aria-label="'+P+'" title="'+P+'" aria-pressed="'+(A===M)+'">'+u([b,A])+(A===M?de("Check",19):"")+"</button>").join("")+"</div>"),v&&T.push(h("uniform","Один материал на весь фасад")),_==="roof"&&T.push(h("guard","Снегозадержатели")),_==="windows"&&T.push(h("trim","Наличники в цвет рам")),_==="porch"&&(T.push(h("rail",e.carport==null?"Ограждение крыльца":"Перила у ступеней")),e.carport!=null&&T.push(h("carport","Навес для автомобиля"))),'<div class="options">'+T.join("")+"</div>"}function m(_="",v=!1){const d=cr(e);if(n.innerHTML=Object.entries(kl).map(([f,{title:x,icon:b}])=>{const M=f===r;f==="porch"&&e.carport!=null&&(x="Терраса и навес");const T=f==="facade"?d.front:d[f],P=f==="windows"?Qi(T):Ks[T[0]]+" · "+Qi(T),A=["windows","porch"].includes(f)?Qi(T):Ks[T[0]];return'<section class="section '+(M?"open":"")+'"><button class="section-head" data-section="'+f+'" aria-expanded="'+M+'">'+de(b,23)+"<span>"+x+"</span>"+(M?"":'<span class="choice" title="'+P+'"><span>'+A+"</span>"+u(T)+"</span>")+de(M?"ChevronUp":"ChevronDown",19)+"</button>"+(M?p(f):"")+"</section>"}).join(""),_&&n.querySelector(_)?.focus({preventScroll:!0}),v){const f=n.querySelector(".open");if(f){const{top:x,bottom:b}=f.getBoundingClientRect(),M=n.getBoundingClientRect();(x<M.top||b>M.bottom)&&(n.scrollTop+=x-M.top)}}}return n.addEventListener("click",_=>{const v=_.target.closest("button");if(!v)return;const{section:d,material:f,color:x,zone:b,toggle:M}=v.dataset,T=r==="facade"?l():r;let P="";d?(r=r===d?"":d,P='[data-section="'+d+'"]'):b?(a=b,P='[data-zone="'+b+'"]'):f?(o[T+e[T][0]]=e[T][1],s(T,[f,c(T,f)]),P='[data-material="'+f+'"]'):x!=null?(s(T,[e[T][0],+x]),P='[data-color="'+x+'"]'):M&&(M==="uniform"&&(a=l()),s(M,M==="uniform"&&a==="side"&&!e.uniform?"side":!e[M]),P='[data-toggle="'+M+'"]'),m(P,!!d||!!b)}),m(),{reset(_=i){i=_,a="front",o={},r="facade",m(),n.scrollTop=0}}}const Gt=n=>document.querySelector(n),tn=n=>Gt('[data-action="'+n+'"]'),Tn=(n,t)=>tn(n).setAttribute("aria-pressed",String(t)),Ae=Gt("#modal"),Fi=jr(location.hash.slice(1));let Nt=Fi?.project||qr;const Xe=Fi?.settings||{...Nt.start},au=new Map;let Se=Fi?.plot||Fr(),os=!1,Le=-1,Kn=!!Fi?.evening;const j2=q_(Gt("#scenery"),Gt(".stage"));let we,ls="";const rr=()=>a2(Nt,Xe,Kn,Se,we?.edits,we?.page),Qu="ddomst.custom.v1";try{ls=localStorage.getItem(Qu)||""}catch{}function tf(){if(Nt.custom){ls=rr();try{localStorage.setItem(Qu,ls)}catch{}}}let Zr,be,ou,oi;const K2=location.protocol==="file:",ms=n=>window.BARN_ASSETS?.[n]||"./"+n;document.querySelectorAll("[data-icon]").forEach(n=>n.replaceWith(document.createRange().createContextualFragment(de(n.dataset.icon))));const Z2=dd(Gt("#yard-panel"),ms,nf);let hi=[],$2=0;function cs(){j2(Kn,Se),be?.landscape(Se,os,Le),os&&Z2.render(Se,Kn,Le,hi.length>0)}function Tc(n=!0){we?.page&&(we.show(""),Gt("#panel").hidden=!1,be?.fit(),n&&_i())}function Zs(n){Tc(),ef(n)}function ef(n){n&&!Gt("#floor").hidden&&Vn(!1),os=n,n||(Le=-1),Tn("house",!n),Tn("yard",n),Gt("#panel").hidden=n,Gt("#yard-panel").hidden=!n,Gt("#toast").hidden=!0,cs()}function nf(n,t){if(!os)return;if(Gt("#floor").hidden||Vn(!1),n==="day"||n==="night")return ci(n==="night");const e=Se.items.length;if(["select","next","previous"].includes(n)){Le=n==="select"?t:(Le+(n==="next"?1:-1)+e)%e,cs();return}const i={plot:Se,selected:Le},s={...Se,items:Se.items.slice()},r=Se.items[Le];if(n==="back"){if(!hi.length)return;const a=hi.pop();Se=a.plot,Le=a.selected}else{if((n==="summer"||n==="winter")&&(s.winter=n==="winter"),n==="place"&&(s.bg=t),n==="clear"&&(s.items=[],Le=-1),n==="arrange"&&(s.items=df(Nt.id,$2++),Le=-1),n==="item"||n==="copy"){const a=Jl(Nt.id,s.items,n==="copy"?r.type:t,n==="copy"?[r.x,r.z]:void 0);if(!a)return Ac("Нет свободного места для предмета");n==="copy"&&(a.turn=r.turn),Le=s.items.push(a)-1}n==="rotate"&&(s.items[Le]={...r,turn:(r.turn+1)%8}),n==="remove"&&(s.items.splice(Le,1),Le=-1),n==="move"&&(s.items[Le]=t),Zo(s)!==Zo(Se)&&(hi.push(i),hi.length>60&&hi.shift()),Se=s}Gt("#toast").hidden=!0,cs(),_i()}function Ac(n,t=!1){clearTimeout(ou),Gt("#toast").innerHTML=n+(t?'<button data-action="undo">Отменить</button>':""),Gt("#toast").hidden=!1,ou=setTimeout(()=>Gt("#toast").hidden=!0,4200)}function _i(n=!1){be?.update(Xe);try{tf();const t=n&&!we.page&&!we.edits&&$l(Se)&&as(Xe)===as(Nt.start)?Nt.id+(Kn?"~v":""):rr();history[n?"pushState":"replaceState"](null,"","#"+t)}catch{}}function Rc(){const n=Zu(Nt);if(we?.edits||Nt.custom){const t=we.plans.reduce((i,s)=>i+Object.keys(s.labels).length,0),e=t%100>=11&&t%100<=14?"помещений":t%10===1?"помещение":[2,3,4].includes(t%10)?"помещения":"помещений";n[2]=t+" "+e}return n}function sf(n,t=!1){const e=["area","Layers",t&&(n.custom||we.edits)?"plan":"BedDouble"];return(t?Rc():Zu(n)).map((i,s)=>"<span>"+de(e[s],18)+i+"</span>").join("")}function Cc(){Gt(".details .stats").innerHTML=sf(Nt,!0)}function Pc(){document.title=sr(Nt)+" — Доступный дом СТ Студия",Gt(".details h1").innerHTML=Nt.name+' <span class="dimensions">'+Nt.dimensions+'<span class="unit"> м</span></span>',document.body.classList.toggle("long-title",sr(Nt).length>=19),document.body.classList.toggle("long-name",Nt.name.length>=13);for(const[n,t]of["first","second","third"].entries())tn(t).hidden=n>=Nt.plans.length,tn(t).textContent=Nt.planNames[n]||"";tn("sources").lastChild.textContent=Nt.views.length?"Фасады":"Обложка",Gt("#floor .modes").hidden=Nt.plans.length===1,Gt("#floor").classList.toggle("single",Nt.plans.length===1),document.body.dataset.project=Nt.id}function Lc(){P2(Ae,Nt,Bi,ms,sf)}function ar(n,t,e=!1,i,s,r){const a=we?.edits;Tc(!1),(n.custom||r)&&Vn(!1),Ae.open&&Ae.close(),n!==Nt&&!Nt.custom&&au.set(Nt.id,{settings:{...Xe},plot:Se,edits:a}),Nt=n;const l=au.get(Nt.id);delete Xe.carport,Object.assign(Xe,t||l?.settings||Nt.start),Se=i||(t?Fr():l?.plot||{...Se,items:[]}),Le=-1,hi=[],oi=null,Gt("#toast").hidden=!0,Pc(),Gt("#plan").removeAttribute("src"),Gt("#floor").hidden||Or(1),be?.choose(Nt),cs(),Zr?.reset(Nt),we.load(Nt,t?s:l?.edits,r),Cc(),os&&!r&&(Tn("house",!1),Tn("yard",!0)),e?_i(!0):be?.update(Xe)}function J2(n){const t=wn[n.dataset.project];if(t===Nt)return Ae.close();ar(t,null,!0)}function Q2(){os&&ef(!1),Gt("#floor").hidden||Vn(!1),be?.stop(),Gt("#toast").hidden=!0}function tv(n){Nt=n;const t=[];for(const e of Se.items)if($a(n.id,t,e))t.push(e);else{const i=Jl(n.id,t,e.type,[e.x,e.z]);i&&(i.turn=e.turn)}Se={...Se,items:t},Le=-1,hi=[],oi=null,Pc(),be?.choose(n),cs(),Zr?.reset(Nt)}function ev(n){const t=ms(Nt.plans[n]);Bi(Nt.name+" · "+Nt.planNames[n],'<div class="plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб плана"><img src="'+t+'" alt="Исходный план"></button></div>',"enlarged")}function Pr(n){we.show(n),_i()}function Zl(){Ae.open&&Ae.close();const n=bc(Sc(Ku));ar(n,{...n.start},!0,Fr(),null,"b")}function nv(){if(!ls||!jr(ls)?.project.custom)return Zl();Ae.open&&Ae.close(),Bi("Свой дом",'<p>В этом браузере есть свой проект. Новый дом заменит его черновик. Для хранения нескольких вариантов сохраните ссылки на них.</p><div class="modal-actions"><button class="btn secondary" data-action="blank">С нуля</button><button class="btn primary" data-action="resume">Продолжить</button></div>')}we=A2({asset:ms,change:()=>{Cc(),_i()},replace:tv,prepare:Q2,reference:ev,toast:Ac});Pc();we.load(Nt,Fi?.plans,Fi?.view);Cc();function ci(n,t=!0){Kn=n,document.body.classList.toggle("evening",n),Tn("day",!n),Tn("dusk",n),be?.light(n),cs(),t&&_i()}function Za(n){Gt("#angles-menu").hidden=!n,tn("angles").setAttribute("aria-expanded",String(n))}ci(Kn,!1);Fi?.plot&&!Fi.view&&Zs(!0);function iv(n){const t=tn("spin");t.firstChild.replaceWith(document.createRange().createContextualFragment(de(n?"Pause":"Rotate3D"))),t.dataset.tip=n?"Остановить":"Автовращение",t.setAttribute("aria-label",t.dataset.tip),Tn("spin",n)}function Vn(n){n&&os&&Zs(!1),n&&(Gt("#toast").hidden=!0),Gt("#floor").hidden=!n,Gt(".dock").hidden=n,document.body.classList.toggle("plan-mode",n),Tn("plans",n),Tn("three",!n),n?(be?.stop(),Gt("#plan").src||Or(1)):be?.fit()}function Or(n){Nt.plans[n-1]&&(Gt("#plan").src=ms(Nt.plans[n-1]),Gt("#plan").alt=Nt.planNames[n-1]+" · "+Nt.name,Tn("third",n===3),Tn("first",n===1),Tn("second",n===2))}function rf(n){document.body.classList.toggle("expanded",n),tn("expand").innerHTML=de(n?"Minimize":"Maximize"),tn("expand").dataset.tip=n?"Свернуть":"Развернуть",tn("expand").setAttribute("aria-label",tn("expand").dataset.tip),be?.fit()}function Bi(n,t,e=""){be?.stop(),Ae.className=e,Ae.innerHTML='<div class="modal-head"><h2 id="modal-heading">'+n+'</h2><button class="close" data-action="close" aria-label="Закрыть">'+de("X")+"</button></div>"+t,Ae.showModal(),Ae.scrollTop=0}function sv(){if(K2){Bi("Поделиться проектом",'<p>Сохраните изображение с выбранными материалами или отправьте код проекта вместе с файлом конструктора.</p><label>Код проекта</label><input id="url" aria-label="Код проекта" value="'+rr()+'"><div class="modal-actions"><button class="btn secondary" data-action="import">Применить код</button><button class="btn primary" data-action="copy">'+de("Copy",18)+"Копировать</button></div>");return}Bi("Поделиться проектом","<p>По ссылке откроется дом «"+Nt.name+'» с планировкой, отделкой, участком и освещением.</p><input id="url" readonly aria-label="Ссылка на проект"><button class="btn primary" data-action="copy">'+de("Copy",18)+"Скопировать ссылку</button>"),Gt("#url").value=location.href.split("#")[0]+"#"+rr()}async function rv(){const n=Gt("#url");n.select();try{await navigator.clipboard.writeText(n.value)}catch{if(!document.execCommand("copy")){tn("copy").innerHTML="Скопируйте выделенный текст";return}}tn("copy").innerHTML=de("Check")+"Скопировано"}function av(){const n=we.edits||(we.page||Nt.custom?we.plans:null),t=be?.capture();Bi("Сохранить проект",'<div class="doc"><div class="doc-title"><div><strong>Доступный дом СТ Студия</strong><h3>'+sr(Nt)+"</h3><span>"+Rc().join(" · ")+'</span></div><img src="'+ms("logo.svg")+'" width="95" alt="Доступный Дом СТ"></div>'+(t?'<img class="snapshot" src="'+t+'" alt="Выбранный вариант отделки дома">':"")+"<dl>"+Gu(Xe,Nt).map(([e,i])=>"<div><dt>"+e+"</dt><dd>"+i+"</dd></div>").join("")+'</dl><p class="note">Форма дома, цвета и фактуры показаны ориентировочно. Сверяйте размеры с чертежами проекта. Уточните доступность отделки в «Доступный Дом СТ».</p>'+(Nt.custom?"":'<a href="'+Nt.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+de("ArrowUpRight",16)+"</a>")+(n?T2(n):"")+'</div><div class="modal-actions"><button class="btn secondary" data-action="print">'+de("Printer",18)+"Печать / PDF</button>"+(t?'<button class="btn primary" data-action="jpeg">'+de("Download",18)+"Скачать JPG</button>":"")+"</div>","save")}async function ov(){const n=Gt(".snapshot"),t=Gt(".doc-title img");await Promise.all([n.decode(),t.decode(),document.fonts.ready]);const e=document.createElement("canvas");e.width=1760,e.height=2210;const i=e.getContext("2d");i.fillStyle="white",i.fillRect(0,0,e.width,e.height);function s(l,c,u,h,p=600,m="#212922",_="left"){i.fillStyle=m,i.font=p+" "+h+'px "Onest Variable", sans-serif',i.textAlign=_,i.fillText(l,c,u)}s(sr(Nt),80,119,sr(Nt).length>27?56:68,800),s(Rc().join("   ·   "),80,180,35,500),i.drawImage(t,1434,60,246,123),i.drawImage(n,80,240,1600,1050);const r=Gu(Xe,Nt);r.forEach(([l,c],u)=>{const h=1370+u*730/r.length;s(l,80,h,34,500,"#535857"),s(c,1680,h,34,700,"#202623","right"),i.fillStyle="#e5e9e6",i.fillRect(80,h+22,1600,2)}),s("Доступный дом СТ Студия",80,2141,32,735,"#076349"),s("Цвета и фактуры ориентировочные",860,2141,27,500,"#646767","center");const a=we.edits||Nt.custom||we.page?"Планировка в PDF":rr();a.length>29?(i.fillStyle="#646767",i.font='500 23px "Onest Variable", sans-serif',i.textAlign="right",a.match(/.{1,34}/g).forEach((c,u)=>i.fillText(c,1680,2104+26*u))):s(a,1680,2141,27,500,"#646767","right");const o=document.createElement("a");o.download=Nt.file+"-"+as(Xe)+(Kn?"-vecher":"")+".jpg",o.href=e.toDataURL("image/jpeg",.946),o.click()}function lv(){const n=Gt("#plan");Bi(n.alt,'<div class="plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб плана"><img src="'+n.src+'" alt="'+n.alt+'"></button></div>',"enlarged")}function cv(){const n=Gt(".plan-scroll");n.classList.toggle("zoomed")&&(n.scrollLeft=(n.scrollWidth-n.clientWidth)/2,n.scrollTop=(n.scrollHeight-n.clientHeight)*(n.classList.contains("source-image")?.68:.5))}const hv={create:nv,blank:Zl,resume:()=>{const n=jr(ls);if(!n?.project.custom)return Zl();ci(!!n.evening,!1),ar(n.project,n.settings,!0,n.plot||Fr(),n.plans,n.view||"b")},outside:()=>{Nt.custom?Pr("b"):Zs(!1)},edit:()=>Pr("1"),construct:()=>Pr("b"),editplan:()=>Pr(Nt.floorCount===2&&tn("second").getAttribute("aria-pressed")==="true"?"2":"1"),house:()=>{Zs(!1),Vn(!1)},yard:()=>Zs(!0),day:()=>ci(!1),dusk:()=>ci(!0),angles:()=>Za(Gt("#angles-menu").hidden),angle:n=>{be?.angle(n.dataset.angle),Za(!1),tn("angles").focus({preventScroll:!0})},projects:Lc,choose:J2,bigplan:lv,sizeplan:cv,third:()=>Or(3),sources:()=>L2(Ae,Nt,Bi,ms),three:()=>Vn(!1),plans:()=>{if(Nt.custom)return Pr("1");Tc(),Vn(!0)},first:()=>Or(1),second:()=>Or(2),spin:()=>be?.rotate(),more:()=>be?.zoom(1.2),less:()=>be?.zoom(1/1.2),home:()=>be?.reset(),expand:()=>rf(!document.body.classList.contains("expanded")),share:sv,copy:rv,save:av,jpeg:ov,print:()=>window.print(),close:()=>Ae.close(),import:()=>{const n=jr(Gt("#url").value.trim());if(!n){Gt("#url").setCustomValidity("Проверьте код проекта"),Gt("#url").reportValidity();return}ci(!!n.evening,!1),ar(n.project,n.settings,!0,n.plot,n.plans,n.view),Vn(!1)},reset:()=>{if(we.page&&we.page!=="b")return Gt("#workshop [data-tool=reset]").click();oi={settings:{...Xe},plot:Se,evening:Kn},Se=Fr(),Le=-1,hi=[],ci(!1,!1),Object.assign(Xe,Nt.start),Gt("#toast").hidden=!0,Zr?.reset(),_i(),Vn(!1),be?.reset(),Ac("Исходные настройки восстановлены",as(oi.settings)!==as(Nt.start)||!$l(oi.plot)||oi.evening)},undo:()=>{Object.assign(Xe,oi.settings),Se=oi.plot,Le=-1,ci(oi.evening,!1),Zr?.reset(),_i(),Gt("#toast").hidden=!0}};document.addEventListener("click",n=>{n.target.closest(".angles")||Za(!1);const t=n.target.closest("[data-action]");t&&hv[t.dataset.action]?.(t)});Ae.addEventListener("click",n=>{if(n.target!==Ae)return;const t=Ae.getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&Ae.close()});document.addEventListener("keydown",n=>{n.key==="Escape"&&!Gt("#angles-menu").hidden?(Za(!1),tn("angles").focus()):n.key==="Escape"&&!Ae.open&&rf(!1)});Ae.addEventListener("close",()=>{location.hash==="#catalog"&&history.replaceState(null,"","#"+rr())});window.addEventListener("hashchange",()=>{if(location.hash==="#catalog")return Lc();const n=jr(location.hash.slice(1));!!n?.evening!==Kn&&ci(!!n?.evening,!1),n?ar(n.project,n.settings,!1,n.plot,n.plans,n.view):ar(qr,qr.start),n?.view||Zs(!!n?.plot)});async function uv(){const n=await W_();Zr=q2(Gt("#panel"),n.swatch,Xe,Nt,(t,e)=>{Gt("#toast").hidden=!0,Xe[t]=e,Gt("#floor").hidden||Vn(!1),_i()}),be=Y2(Gt("#view"),n,iv,Nt,nf),be.light(Kn),cs(),be.update(Xe),Gt("#loading").hidden=!0,Nt.custom&&!ls&&tf()}location.hash==="#catalog"&&Lc();uv().catch(n=>{console.error(n),Gt("#loading").innerHTML="Не удалось открыть 3D-модель. Проверьте поддержку WebGL 2 и обновите страницу."});
