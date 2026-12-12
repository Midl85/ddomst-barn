(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();function Er(i,t,e,n,r,s,a=0,o=0,c={}){return{w:i,d:t,roof:e,h:n,rise:r,walls:s,x:a,z:o,...c}}function ge(i,t,e,n,r="shed",s=0,a={}){return{face:i,x:t,w:e,d:n,roof:r,step:s,...a}}function Xt(i,t,e=[],n={}){const r=[i,...n.wings||[]],{w:s,d:a}=i;for(const R of e){const D=R.face%2===0,E=R.face<2?1:-1,b=R.at??(D?a:s)/2;R.cx=D?R.x*E:(b+R.d/2)*E,R.cz=D?(b+R.d/2)*E:-R.x*E,R.width=D?R.w:R.d,R.depth=D?R.d:R.w,R.roof==="span"&&(i.extend??=[0,0,0,0],i.extend[R.face]=Math.max(i.extend[R.face],R.d))}const o=r.map(R=>[R.x,R.z,R.w,R.d,R.h]);for(const R of e)o.push([R.cx,R.cz,R.width,R.depth,R.balcony||R.enclosed?5.5:2.9]);const c=R=>[Math.min(...o.map(D=>D[R]-D[R+2]/2)),Math.max(...o.map(D=>D[R]+D[R+2]/2))],[l,u]=c(0),[f,p]=c(1),m=(l+u)/2,g=(f+p)/2;for(const R of o)R[0]-=m,R[1]-=g;const _=u-l,h=p-f,d=Math.max(...r.map(R=>R.h+R.rise)),M=Math.max(1,(_+6.6)/16,(h+6.6)/14),y=Math.hypot(_,h),S=i.walls.findIndex(R=>R.split("/")[0].includes("d")),P={entry:S<0?0:S*Math.PI/2,angle:n.angle??.49,pitch:.16,target:d*.445,minHeight:d*1.52,extent:d*1.085+y*.12,width:y*1.18+1.4};return{blocks:r,finish:t,decks:e,...n,footprints:o,cx:m,cz:g,width:_,depth:h,scale:M,camera:P}}const ee=(i,t,e,n,r,...s)=>Er(i,t,"gable",e,n,r,...s),En=(i,t,e,n,r,...s)=>Er(i,t,"cross",e,n,r,...s),vn=(i,t,e,n,r,...s)=>Er(i,t,"hip",e,n,r,...s),jt=(i,t,e,n,r,s)=>ge(0,i,t,e,n,r,s),Vn=(i,t,e,n,r,s)=>ge(2,i,t,e,n,r,s),Gn=(i,t,e,n,r)=>ee(i,t,e,n,r,0,0,{tight:!0}),Hr={bars:!0},Vr={balcony:!0},Gc={screen:!0},Gr={wide:!0};function Ps(i,t,e,n,r){return Xt(ee(i,t-2,3.04,i*.224,[n,t>6?"s46":"",i<6?"m26m74":"w24w76",""]),e,[jt(0,i,2,"span",r,{bars:!0,truss:!0})],{angle:-.67})}function Ls(i,t,e,n,r,s,a,o={}){const c=t-n;return Xt(En(i,c,3.38,1.88,["d"+Math.round(100*(e+.72)/i)+"w83",a,o.back||"s53","w23w72"]),r,[jt(e/2,i-e,n,"shed",-(i-e)/2+.78),...o.decks||[]],{angle:.41,wings:[ee(e,n+.22,3.43,1.69,[s,"","",""],(e-i)/2,c/2+n/2-.11,{tail:c*.44,vent:s!=="y50"})]})}function La(i,t,e,n,r=!1){const s=r?.73:-.65,a=i/2+s-2,o=i/2-s-2;return Xt(En(i,t,5.15,2.38,[r?"w14d86w96":"r09d19r86","q59/t34t65","s33j56s75","w53/t52"]),n,[jt(-i/2+a/2,a,1.85,"shed",r?!1:0),jt(i/2-o/2,o,1.85,"shed",r?0:!1),ge(r?3:1,-.38,t+.94,e,"hip",!1)],{wings:[ee(4,1.92,5.36,1.91,["w28w72/t28t72","","",""],s,t/2+.92,{tail:t*.44})],angle:r?.31:-.29})}function Ds(i,t,e,n,r,s,a="gable"){const o=i-3;return Xt(Er(t,o,a,3.49,a==="hip"?1.91:1.55,[r,s,"w24w73",n]),e,[jt(0,t,3,a==="hip"?"hip":"span",0,{wide:!0,truss:a!=="hip"}),ge(3,o*(Number(n.match(/d(\d+)/)[1])/100-.5),3,1.53,"gable",0)],{angle:-.93})}const _i={sapfir:Xt(ee(8,6.65,5.1,2.71,["d23/w19","r80","w24j55r78/t24r78","r58"]),"slate",[jt(-2.78,2.44,1.54,"shed",.51),ge(1,0,6.5,3,"shed",-2.37)],{angle:.4,wings:[ee(4.35,1.48,5.37,1.94,["f27f73/t27t73","","",""],.615,4,{tail:3.26})]}),individual:Xt(En(12,6,3.42,1.57,["q16d58q84","q29q71","p48","q29q71"]),"coffee",[jt(0,4.5,2,"truss",1.14)],{angle:.48}),timba:Xt(ee(9,7,5.42,2.23,["d12b81/b81","j48","w33r68/w33w68","r18r53/s51"]),"ash",[jt(3.22,2.49,2,"span",.45,Vr),jt(-3.52,1.9,2,"span",0,{screen:!0}),ge(1,-1.7,3.55,3,"shed",-1),ge(3,0,6.9,2.5,"shed",!1)],{wings:[ee(4.51,2.07,6.05,1.45,["f27f73/t27t73","","",""],-.24,4.47,{tail:3.1})],angle:.42,storeys:!0}),dachnik64:Ps(4,6,"red","m26d72",.9),family6:Xt(En(15.2,9.5,3.53,2.2,["w14w32w49b70q88","w18w37","w15d34w50r66w85",""]),"coffee",[jt(4.4,6.2,3,"gable",-.32),Vn(-2.7,4.3,1.5,"gable",.18)],{angle:.68}),bordomini:Xt(vn(7.5,7.5,6.25,2.05,["w24d45w78/s24w78","w77/w77","j64","q25/q25"]),"red",[jt(-1.48,4.55,1.7,"shed",1.04)],{angle:.55}),barn798:Xt(Gn(7,9.8,5.03,2.61,["f27f73/t27t73","s22s40d66","f27f73/t27t73","j51"]),"barn",[ge(1,1.57,2.65,1.48,"shed",-.53)],{stripe:1.21,angle:.6}),bordo:Xt(vn(8.5,8,6.25,2,["w18d53w69/w18w68","s12s25s80/v12v25s80","w24d68/w24j54","w68/w26w68"]),"azure",[jt(1.19,4.52,1.61,"shed",-.94),Vn(1.88,4.54,1.7,"shed",-.38)],{angle:.68}),barn68:Xt(Gn(6,8,4.23,2.98,["f28v71/t28a71","s21d48s80","f72/a30t72","s50"]),"whitebarn",[ge(1,-.17,2.4,1.53,"shed",0)],{stripe:.84,angle:.76}),forester:Xt(En(9.5,5.5,3.47,1.81,["d73w89","r41","f22r52f80","w66"]),"blue",[jt(-3.75,2,3,"shed",0),jt(3.25,3,3,"shed",-.81)],{angle:.45,wings:[ee(4.5,3.1,3.49,1.44,["r18q50r82","","",""],-.5,4.2,{tail:2.25,vent:!0})]}),barn611:Xt(Gn(6,9,3.46,1.18,["v28b50v72","s51","w23w77","r20d41r80"]),"barn",[jt(0,6,2,"span",0,Gc),ge(3,-.81,2.28,1.5,"shed",0)],{angle:-.82}),lubimy4:Xt(vn(9.5,6.53,6.23,2.16,["r08q24r40d55w81/r08q24r40b55w81","w69/w69","j41w76","w22r76/w22r76"]),"sand",[jt(2.26,4.97,1.47,"balcony",-1.6,Vr)],{angle:.53}),cozymini:Xt(ee(7,8,4.98,2.64,["w26w74/w32w68","","j17s43/w69","r14d36"]),"blue",[ge(3,-1.1,2.4,1.6,"shed",.44)],{angle:-.61,vent:!0}),stupino:Xt(ee(9,7,5.42,2.45,["r09r22r78r91/r09r22r78r91","s58","r29d50r71/m24m77","w23b58w81"]),"granite",[ge(3,.05,6.75,3.5,"hip",1.99),Vn(0,3.7,1.25,"gable",0)],{angle:.41,wings:[ee(3.45,1.26,6.14,1.46,["w27w73/w27w73","","",""],0,4.11,{tail:3.4,vent:!0})]}),forester2:Xt(En(11,7.9,3.52,1.85,["w19w83","w23s55w81","r23d43r77","w24w54r82"]),"latte",[jt(-3.77,3.41,3.1,"shed",!1),jt(3.77,3.41,3.1,"shed",!1),jt(0,4,1.09,"open",0,{at:5.96,wide:!0}),Vn(-.7,2.3,1.02,"gable",0)],{wings:[ee(4.09,2.12,3.61,1.48,["a15a38a62a85","","",""],0,4.93,{tail:3.5})],angle:.39}),elba:Xt(ee(8,9,4.48,3.26,["f29f71/t29t71","w28","q27r63r80/t30t70","w17d51w81"]),"cream",[ge(3,1.5,5.9,1.63,"shed",.2)],{angle:-.61}),garage:Xt(vn(12.55,8,6.34,2.11,["r14d83/r14w74","w25w77/w25w77","w22r42j65","w31w68/r62"]),"latte",[ge(3,0,8,3.92,"hip",!1,Hr),jt(4.22,4.06,2,"hip",0)],{angle:.4,wings:[vn(4.21,2.09,6.47,1.56,["w27w73/w27w73","","",""],.07,5),vn(4.5,8,3.48,1.13,["g50","s23s56s82","",""],8.52,0)]}),barnfamily:Xt(Gn(8,12,3.72,1.6,["a17a39a61a83","r50","r43r58","w12d39r53v76v88"]),"blackbarn",[jt(0,8,3,"span",.22,{screen:!0,wide:!0}),ge(3,-1.38,2.78,1.51,"shed",0,Gc)],{angle:-.83}),comfort:Ls(8,7.5,4,1.56,"sage","r16q50r84","s24w76"),family5:Xt(vn(12,9,3.49,2.08,["w15w36f72","s62","w13r31r47d62w85","b50w77"]),"cream",[ge(3,0,9,3,"hip",1.13,{screen:!0,wide:!0}),Vn(1.5,2.41,1.3,"shed",0)],{angle:-.84}),comfort3:Ls(8.5,10,3.94,1.47,"tan","y50","s50",{decks:[ge(3,.75,5.48,2.9,"truss",1.48)]}),cozy2:Xt(ee(8,7.36,5.36,2.73,["d55w84/b56w82","s55","t26t73/t26t73","w20j56"]),"sand",[jt(1.8,4.36,1.64,"span",-1.26,Vr)],{wings:[ee(3.7,1.74,5.28,1.59,["w50/w50","","",""],-2.15,4.48,{tail:3.42})],angle:.45}),dachnik66:Xt(ee(6,4.04,3.09,1.33,["d61m82","m25s72","","m57"]),"dust",[jt(1.49,3,1.96,"span",-.68,Hr)],{wings:[ee(3,2,3.11,1.16,["m50","","",""],-1.5,2.99,{tail:1.91})],angle:-.6}),ruza:La(10.88,7.15,3.12,"orange",!0),family3:Ds(15,8,"tan","w13d27w57v74v88","a19a41a59a81","w20s58s76"),lubimy:Xt(En(8.4,4.55,4.86,2.58,["d55w83","w29m73/w34w67","j48","w19w72/w22"]),"yellow",[jt(1.87,4.65,1.5,"shed",-1.54)],{angle:.52,wings:[ee(3.75,1.58,5.43,1.91,["w51/w51","","",""],-2.32,2.99,{tail:2.28,vent:!0})]}),comfort4:Ls(11,10,5.4,2.84,"sand","y50","w29w73",{back:"s46d57r67",decks:[Vn(.78,1.62,.93,"open",0)]}),house68:Xt(ee(6,6.5,4.83,2.79,["d58m82","j42","w30w70/w30w70","s65"]),"ice",[jt(1.5,3,1.5,"span",-.91,{enclosed:"w50"})],{angle:.53,wings:[ee(3,1.6,4.8,1.38,["w50/w50","","",""],-1.5,3.96,{tail:2.92})]}),svetly:Xt(ee(7.5,8.48,3.65,1.86,["w32d54w84","s55w82","p50","w77"]),"half",[jt(-1.01,5.48,2.52,"truss",1.28)],{angle:.67,half:!0,vent:!0}),ruzamini:La(10,6,2.9,"ivory"),lubimy3:Xt(En(9.5,6,5.18,2.52,["d54w82/b55w82","w83/j51w82","w25w69/w25w69","w27w69/w24w69"]),"dust",[jt(2.13,5.24,2,"balcony",-1.62,Vr),ge(1,-1,5.26,2.87,"truss",!1)],{angle:.43,wings:[ee(4.26,2.06,5.46,1.72,["r14q50r86/q50","","",""],-2.62,3.96,{tail:2.75,vent:!0})]}),familymini:Ds(12.5,7.5,"orange","w19d44r59","f21b50f79","s58w82"),family7:Xt(vn(13.8,9.06,3.56,2.77,["g14f41d64v88","r57","w19w53d84","s17s33s65"]),"red",[jt(2.01,4.11,1.94,"gable",0,Hr),Vn(4.8,3.86,2.1,"shed",0)],{angle:-.45}),dachnik68:Ps(6,8,"yellow","m16d38m79",-.76),barn609:Xt(Gn(6.09,8.13,3.4,.99,["b16a39a61a83","s51v78","","r22s52"]),"blackbarn",[jt(0,6.09,1.9,"span",-1.91,{screen:!0})],{angle:.5}),favorit:Xt(vn(9,8.32,6.23,2.07,["d21w83/f22w83","w72/w72","w42","r21s57/w21s57"]),"ivory",[jt(-2.98,3.12,1.38,"shed",0)],{angle:-.45,wings:[ee(3.32,1.51,6.35,1.44,["j49","","",""],.03,4.84,{tail:3.4,vent:!0,accent:!0})]}),comfort2:Ls(9,7.5,4.45,1.78,"coffee","y50","w29w73"),sirius:Xt(Er(10,3,"flat",3.24,.16,["w14d38w58w85","","s43",""]),"modular",[jt(1.54,6.9,1.66,"open",-2.46,Gr)],{angle:-.24}),viking:Xt(En(9.5,6.8,5.46,2.43,["w17d42/w17r43","r20s48","j58d72/w21w85","w24w69/w24w69"]),"ivory",[jt(-2.2,5.09,1.35,"shed",1.36),Vn(2,1.76,1.03,"shed",0)],{angle:.58,wings:[ee(4.4,1.32,5.58,1.87,["r15q50r85/q50","","",""],2.55,4,{tail:3.3})]}),barn795:Xt(Gn(7,8,4.87,2.8,["d62/b68","r28s51m79","f28f72/t28t72","j49"]),"barn",[jt(1.72,3.5,1.5,"span",-.74,{...Vr,wide:!0})],{angle:.64,wings:[ee(3.5,1.52,4.96,1.49,["f50/t50","","",""],-1.75,4.73,{tight:!0})]}),ruza2:La(11.25,7.3,3.35,"ash"),lubimy2:Xt(En(9,4.94,4.83,2.73,["d53w82","r78/w24w74","j48","w21/w21"]),"orange",[jt(2.04,4.91,1.56,"shed",-1.48)],{angle:.49,wings:[ee(4.09,1.61,5.19,1.94,["r14q50r86/q50","","",""],-2.45,3.21,{tail:2.4,vent:!0})]}),family4:Xt(En(15,8.1,3.57,1.71,["w13d28w54w83","w19w50w81","s46s59s70","w23"]),"coffee",[jt(-3.12,3.1,1.63,"shed",-.67)],{angle:.75}),greymini:Xt(Gn(8.6,12,3.66,1.99,["p50","w25w63w88","","w13r33d60r83"]),"graphite",[jt(0,8.6,3,"shed",0,Gr),ge(3,1.2,3,1.54,"shed",0)],{angle:-.92,vent:!0}),dachnik65:Ps(5,6,"blue","m24d74",1.2),barn59:Xt(Gn(5,9,3.48,1.23,["p27p73","d47s82","m73","r48"]),"barn",[ge(1,-.29,1.59,.66,"open",0)],{angle:.73}),family1:Ds(13.5,7.5,"red","w17d53w78","f21b50f79","s44r55"),grey:Xt(vn(14.5,9.4,3.61,2.15,["r14d34f61f83","r22r57r78","r15r35r49w69w84","r24r44r54"]),"contrast",[jt(-2.33,3.43,1.78,"truss",0,Gr)],{angle:-.54,stripe:2.81}),cozy:Xt(ee(8,9.5,4.87,2.7,["w26w74/w26w74","r41p55r69","j21s48w71/w71","w35d59"]),"graphite",[ge(3,.52,5.44,1.66,"shed",.39),ge(1,.41,4.73,1.24,"shed",!1)],{angle:-.69,vent:!0}),dachnikm:Xt(ee(6,6,3.63,3.94,["w31w69/t31t69","d61","s65/m51","s48"]),"cedar",[ge(1,.66,1.94,1.33,"shed",-.28)],{angle:.64}),family2:Ds(15,8,"graphite","w14d36r46w81","w32d61","w37s64","hip"),house66:Xt(ee(6,4.5,4.7,2.58,["d58m81","m63","/w32w68","m23s68"]),"graphite",[jt(1.5,3,1.5,"span",-.94,{bars:!0,enclosed:"w50"})],{angle:.54,wings:[ee(3,1.55,4.61,1.34,["m50/w50","","",""],-1.5,2.94,{tail:2.1})]}),sirius73:Xt(Er(7.3,3.2,"flat",3.33,.17,["b13r36w67","","s48",""]),"modern",[jt(0,7.3,2.6,"span",0,Gr)],{angle:-.36}),barn69:Xt(Gn(6,6,3.55,1.03,["b75","r51","r31r71","s52"]),"barn",[jt(1.5,3,3,"span",0,Gr)],{angle:.58,wings:[ee(3,3.05,3.5,1.07,["w50","","",""],-1.5,4.46,{tight:!0})]}),dachnik67:Ps(6,7,"teal","m15d38m78",-.75),bordo2:Xt(vn(10,9.5,6.36,2.17,["w19d50w81/w26w72","w18w77/w18r48w77","w17j46w77","s54/s54"]),"brick",[jt(.1,3.54,1.73,"hip",0,Hr),Vn(2.38,4.96,2.16,"hip",-.44,Hr)],{angle:.45})},Qf=["Лес","Горы","Озеро","Студия"],Un=[{name:"Ель",r:.94,height:4.15,spot:[-7,-3.5]},{name:"Яблоня",r:1.26,height:3.72,spot:[6.5,4.5]},{name:"Клумба",r:.82,height:.77,spot:[-4.5,5.5]},{name:"Скамья",r:1.04,height:1.11,spot:[-2.5,6.5]},{name:"Фонарь",r:.34,height:2.55,spot:[-1,6]},{name:"Качели",r:1.42,height:2.36,spot:[-7,4.5]}],ma=i=>i==="timbaxl"?1.4:_i[i]?.scale||1,rf=20,dc=()=>({bg:0,winter:!1,items:[]}),hc=i=>!i||!i.winter&&!i.bg&&!i.items.length;function pc(i,t,e,n=-1){const{x:r,z:s,type:a}=e,o=ma(i),c=Un[a].r/o;if(Math.abs(r)>8||Math.abs(s)>7||Math.abs(r)+c>8.9||Math.abs(s)+c>7.9)return!1;if(_i[i]){const l=Un[a].r+.84,u=r*o,f=s*o;if(_i[i].footprints.some(([p,m,g,_])=>Math.abs(u-p)<g/2+l&&Math.abs(f-m)<_/2+l))return!1;for(const p of _i[i].decks){if(p.step===!1)continue;const{cx:m,cz:g}=_i[i],_=p.face<2?1:-1,h=p.face%2===0,d=u+m-p.cx,M=f+g-p.cz,y=(h?d:-M)*_,S=(h?M:d)*_;if(Math.abs(y-p.step)<l+(p.wide?p.w*.36:.63)&&Math.abs(S-p.d/2-.8)<l+.62)return!1}}else if(i==="timbaxl"){const l=r*o,u=s*o,f=Un[a].r;if(Math.abs(l)<5.25+f&&Math.abs(u)<5.85+f||l<0&&l>-8.72-f&&u>-5.77-f&&u<3.68+f||l>0&&l<8.72+f&&u>-.22-f&&u<5.92+f||u>5&&u<7.36+f&&(Math.abs(l+3.475)<1.02+f||Math.abs(l-3.2)<1.28+f))return!1}else if(Math.abs(r)<5.22+c&&Math.abs(s)<3.86+c||s>3&&s<5.24+c&&Math.abs(r)<1.55+c||i==="svoi"&&s>3&&Math.abs(r-.42)<.7+c)return!1;return!t.some((l,u)=>u!==n&&Math.hypot(r-l.x,s-l.z)<(Un[l.type].r+.09)/o+c)}function sf(i,t,e,n=Un[e].spot){if(t.length>=rf)return null;let r=null,s=1/0;for(let a=7;a>=-7;a-=.5)for(let o=-8;o<=8;o+=.5){const c=(o-n[0])**2+(a-n[1])**2;if(c>=s)continue;const l={type:e,x:o,z:a,turn:0};pc(i,t,l)&&(r=l,s=c)}return r}function tu(i,t){const e=[[[0,-7,-4],[0,-7,-1],[1,6,5],[3,-3,6.5,4],[4,-1.5,6],[2,-5.5,5.5],[4,2,6],[5,7,1.5,6]],[[0,7,-4],[1,-7,-3],[3,4,6,5],[2,6,6],[4,2.5,6],[4,-2,6],[0,-7,4],[2,-6,6],[5,-3.5,6,4]],[[1,-7,2],[0,6,4.5],[0,7,1],[2,3,6],[3,-6,6,3],[4,-4.5,6],[5,-7,-3,2],[4,1.8,5.5]]],n=[];for(const[r,s,a,o=0]of e[t%e.length]){const c=sf(i,n,r,[s,a]);c&&n.push({...c,turn:o})}return n}function vo(i){if(hc(i))return"";const t=e=>e.toString(36);return"~p"+i.bg+Number(i.winter)+i.items.map(e=>""+e.type+t(2*e.x+16)+t(2*e.z+14)+e.turn).join("")}function eu(i,t){if(!/^[0-3][01]([0-5][0-9a-w][0-9a-s][0-7]){0,20}$/.test(t))return null;const e=[];for(let n=2;n<t.length;n+=4){const r={type:+t[n],x:(parseInt(t[n+1],36)-16)/2,z:(parseInt(t[n+2],36)-14)/2,turn:+t[n+3]};if(!pc(i,e,r))return null;e.push(r)}return{bg:+t[0],winter:t[1]==="1",items:e}}const nu=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];const iu=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];const ru=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];const su=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const au=[["path",{d:"M20 6 9 17l-5-5"}]];const ou=[["path",{d:"m6 9 6 6 6-6"}]];const cu=[["path",{d:"m15 18-6-6 6-6"}]];const lu=[["path",{d:"m9 18 6-6-6-6"}]];const fu=[["path",{d:"m18 15-6-6-6 6"}]];const uu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const du=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];const hu=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const pu=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];const mu=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M12 18v-6"}],["path",{d:"m9 15 3 3 3-3"}]];const gu=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const _u=[["path",{d:"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"}],["path",{d:"m14 19 3 3v-5.5"}],["path",{d:"m17 22 3-3"}],["circle",{cx:"9",cy:"9",r:"2"}]];const vu=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const xu=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const Mu=[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1"}]];const Su=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];const yu=[["path",{d:"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"}],["path",{d:"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"}]];const bu=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12"}]];const Eu=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const wu=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const Tu=[["path",{d:"M5 12h14"}]];const Au=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const Ru=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];const Cu=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];const Pu=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const Lu=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const Du=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1"}]];const Iu=[["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M16.472 7.528A5 10 0 1 0 13 21.798"}],["path",{d:"M21.798 11A10 5 0 1 0 19 15.57"}]];const Uu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Nu=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]];const Fu=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]];const Ou=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const Bu=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];const zu=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];const ku=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];const Hu=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const Vu=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];const Gu=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const Wu=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];const Xu=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];const qu=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];const Yu=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],ju={Search:Bu,Trees:Xu,Leaf:yu,Snowflake:Hu,Sparkles:Vu,ChevronLeft:cu,ChevronRight:lu,RotateCw:Nu,Trash2:Wu,LayoutGrid:Su,Moon:Au,Camera:su,RotateCcw:Uu,Share2:zu,Download:hu,Box:ru,Scan:Ou,Maximize:Eu,Minimize:wu,Focus:gu,Plus:Lu,Minus:Tu,Check:au,ChevronDown:ou,ChevronUp:fu,BedDouble:iu,Layers:xu,X:Yu,Link2:bu,Copy:du,ExternalLink:pu,Mouse:Ru,MoveHorizontal:Cu,Printer:Du,Ruler:Fu,Rotate3D:Iu,Pause:Pu,Sun:Gu,ArrowUpRight:nu,CircleHelp:uu,LayoutDashboard:Mu,FileDown:mu,Info:vu,SlidersHorizontal:ku,ImageDown:_u,Undo2:qu},Wc={facade:"M2 10.1 12 2l10 8.1 M4.3 8.5v12.7h15.4V8.5 M9.5 21.2v-8h5v8 M7.6 8.6h8.8",roof:"M1.8 13.4 8.3 4.7H16l6 8.7h-7.5L8.3 4.7 M4.2 12.2v7h15.6v-5.8 M12.8 11.6v7.6 M7.4 15h2.1 M12.5 4.8 18.5 13",windows:"M3.3 3.2h17.4v16.9H3.3z M12 3.2v16.6 M1.8 20.6h20.4 M9.2 10.5v2.6 M14.8 10.5v2.6",soffits:"M2 6.7h15.1l5 4.9H6.7L2 6.7Z M6.7 11.6V16H22v-4.4 M2 6.7V11l4.7 5 M6 6.7l4.8 4.9 M10.1 6.7l4.8 4.9 M14.2 6.7l4.7 4.9 M2 19.2h20",base:"M2 9h20v11H2z M2 14.5h20 M8.7 9v5.5 M15.3 9v5.5 M5 14.5V20 M12 14.5V20 M19 14.5V20 M5.3 9V4.2h13.4V9",porch:"M3 19.8H21V4.9h-5.8v4.9H9.4v5H3z M15.2 9.8H21 M9.4 14.8H21",plan:"M3 3h18v18H3z M3 12h6.5 M13 12h8 M13 12v4 M13 19v2 M9 3v5 M9 11v1",area:"M14 3h7v7 M21 3l-7.4 7.4 M3 14v7h7 M3 21l7.4-7.4 M3 8V3h5 M16 21h5v-5"};function _e(i,t=20){const e=Wc[i]?'<path d="'+Wc[i]+'"/>':ju[i].map(([n,r])=>"<"+n+" "+Object.entries(r).map(([s,a])=>s+'="'+a+'"').join(" ")+"/>").join("");return'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+e+"</svg>"}function Zu(i,t,e){const n=(a,o,c,l)=>'<button data-yard="'+a+'" data-value="'+o+'" aria-pressed="'+l+'"><img src="'+t("yard/"+a+"-"+o+".webp")+'" alt=""><span>'+c+"</span></button>",r=(a,o,c,l=!1)=>'<button data-yard="'+a+'" aria-label="'+c+'" title="'+c+'"'+(l?" disabled":"")+">"+_e(o,18)+"</button>";function s(a,o,c,l){const u=a.items[c],f=a.items.length,p=(_,h,d,M)=>'<button data-yard="'+_+'" aria-pressed="'+M+'">'+_e(h,17)+d+"</button>",m=i.querySelector(".yard-scroll")?.scrollTop||0,g=i.contains(document.activeElement)?document.activeElement.dataset:null;if(i.innerHTML='<div class="yard-scroll"><h2>Окружение</h2><div class="places">'+Qf.map((_,h)=>n("place",h,_,a.bg===h)).join("")+'</div><div class="weather"><div class="zones">'+p("summer","Leaf","Лето",!a.winter)+p("winter","Snowflake","Зима",a.winter)+'</div><div class="zones">'+p("day","Sun","День",!o)+p("night","Moon","Ночь",o)+'</div></div><div class="yard-heading"><h2>На участке</h2><span>'+f+" / "+rf+'</span></div><div class="prop-list">'+Un.map(({name:_},h)=>n("item",h,_,u?.type===h)).join("")+'</div><p class="yard-help">Нажмите на предмет, чтобы добавить. Перетащите его или нажмите на свободное место на участке.</p><div class="yard-bottom"><button class="shuffle" data-yard="arrange">'+_e("Sparkles",18)+"Готовая расстановка</button>"+r("back","Undo2","Отменить действие",!l)+r("clear","Trash2","Убрать все предметы",!f)+"</div></div>"+(u?'<div class="item-tools"><div class="step-item">'+r("previous","ChevronLeft","Предыдущий предмет")+'<strong aria-live="polite">'+Un[u.type].name+"</strong>"+r("next","ChevronRight","Следующий предмет")+"</div>"+r("rotate","RotateCw","Повернуть на 45°")+r("copy","Copy","Дублировать")+r("remove","Trash2","Удалить")+"</div>":""),i.querySelector(".yard-scroll").scrollTop=m<30?0:m,g?.yard){const _='[data-yard="'+g.yard+'"]'+(g.value?'[data-value="'+g.value+'"]':"");i.querySelector(_)?.focus({preventScroll:!0})}}return i.addEventListener("click",a=>{const o=a.target.closest("[data-yard]");o&&e(o.dataset.yard,Number(o.dataset.value))}),{render:s}}const mc="180",$u=0,Xc=1,Ku=2,af=1,of=2,Kn=3,Mi=0,Je=1,mn=2,vi=0,Mr=1,ga=2,qc=3,Yc=4,Ju=5,Ii=100,Qu=101,td=102,ed=103,nd=104,id=200,rd=201,sd=202,ad=203,xo=204,Mo=205,od=206,cd=207,ld=208,fd=209,ud=210,dd=211,hd=212,pd=213,md=214,So=0,yo=1,bo=2,wr=3,Eo=4,wo=5,To=6,Ao=7,gc=0,gd=1,_d=2,xi=0,vd=1,xd=2,Md=3,Sd=4,yd=5,bd=6,Ed=7,cf=300,Tr=301,Ar=302,Ro=303,Co=304,Ea=306,Rr=1e3,Ni=1001,Po=1002,An=1003,wd=1004,Is=1005,Nn=1006,Da=1007,Fi=1008,Bn=1009,lf=1010,ff=1011,fs=1012,_c=1013,ki=1014,Jn=1015,bs=1016,vc=1017,xc=1018,us=1020,uf=35902,df=35899,hf=1021,pf=1022,Tn=1023,ds=1026,hs=1027,mf=1028,Mc=1029,gf=1030,Sc=1031,yc=1033,la=33776,fa=33777,ua=33778,da=33779,Lo=35840,Do=35841,Io=35842,Uo=35843,No=36196,Fo=37492,Oo=37496,Bo=37808,zo=37809,ko=37810,Ho=37811,Vo=37812,Go=37813,Wo=37814,Xo=37815,qo=37816,Yo=37817,jo=37818,Zo=37819,$o=37820,Ko=37821,Jo=36492,Qo=36494,tc=36495,ec=36283,nc=36284,ic=36285,rc=36286,Td=3200,Ad=3201,bc=0,Rd=1,pi="",Ze="srgb",Cr="srgb-linear",_a="linear",ae="srgb",Yi=7680,jc=519,Cd=512,Pd=513,Ld=514,_f=515,Dd=516,Id=517,Ud=518,Nd=519,sc=35044,Zc="300 es",Fn=2e3,va=2001;class Nr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $c=1234567;const as=Math.PI/180,ps=180/Math.PI;function Qn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function Ec(i,t){return(i%t+t)%t}function Fd(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function Od(i,t,e){return i!==t?(e-i)/(t-i):0}function os(i,t,e){return(1-e)*i+e*t}function Bd(i,t,e,n){return os(i,t,1-Math.exp(-e*n))}function zd(i,t=1){return t-Math.abs(Ec(i,t*2)-t)}function kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Hd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Gd(i,t){return i+Math.random()*(t-i)}function Wd(i){return i*(.5-Math.random())}function Xd(i){i!==void 0&&($c=i);let t=$c+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qd(i){return i*as}function Yd(i){return i*ps}function jd(i){return(i&i-1)===0&&i!==0}function Zd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $d(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kd(i,t,e,n,r){const s=Math.cos,a=Math.sin,o=s(e/2),c=a(e/2),l=s((t+n)/2),u=a((t+n)/2),f=s((t-n)/2),p=a((t-n)/2),m=s((n-t)/2),g=a((n-t)/2);switch(r){case"XYX":i.set(o*u,c*f,c*p,o*l);break;case"YZY":i.set(c*p,o*u,c*f,o*l);break;case"ZXZ":i.set(c*f,c*p,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*m,o*l);break;case"YXY":i.set(c*m,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*m,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Kc={DEG2RAD:as,RAD2DEG:ps,generateUUID:Qn,clamp:Qt,euclideanModulo:Ec,mapLinear:Fd,inverseLerp:Od,lerp:os,damp:Bd,pingpong:zd,smoothstep:kd,smootherstep:Hd,randInt:Vd,randFloat:Gd,randFloatSpread:Wd,seededRandom:Xd,degToRad:qd,radToDeg:Yd,isPowerOfTwo:jd,ceilPowerOfTwo:Zd,floorPowerOfTwo:$d,setQuaternionFromProperEuler:Kd,normalize:re,denormalize:wn};class qt{constructor(t=0,e=0){qt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Es{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3];const p=s[a+0],m=s[a+1],g=s[a+2],_=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(f!==_||c!==p||l!==m||u!==g){let h=1-o;const d=c*p+l*m+u*g+f*_,M=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){const C=Math.sqrt(y),P=Math.atan2(C,d*M);h=Math.sin(h*P)/C,o=Math.sin(o*P)/C}const S=o*M;if(c=c*h+p*S,l=l*h+m*S,u=u*h+g*S,f=f*h+_*S,h===1-o){const C=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=C,l*=C,u*=C,f*=C}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[a],p=s[a+1],m=s[a+2],g=s[a+3];return t[e]=o*g+u*f+c*m-l*p,t[e+1]=c*g+u*p+l*f-o*m,t[e+2]=l*g+u*m+o*p-c*f,t[e+3]=u*g-o*f-c*p-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),f=o(s/2),p=c(n/2),m=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=p*u*f+l*m*g,this._y=l*m*f-p*u*g,this._z=l*u*g+p*m*f,this._w=l*u*f-p*m*g;break;case"YXZ":this._x=p*u*f+l*m*g,this._y=l*m*f-p*u*g,this._z=l*u*g-p*m*f,this._w=l*u*f+p*m*g;break;case"ZXY":this._x=p*u*f-l*m*g,this._y=l*m*f+p*u*g,this._z=l*u*g+p*m*f,this._w=l*u*f-p*m*g;break;case"ZYX":this._x=p*u*f-l*m*g,this._y=l*m*f+p*u*g,this._z=l*u*g-p*m*f,this._w=l*u*f+p*m*g;break;case"YZX":this._x=p*u*f+l*m*g,this._y=l*m*f+p*u*g,this._z=l*u*g-p*m*f,this._w=l*u*f-p*m*g;break;case"XZY":this._x=p*u*f-l*m*g,this._y=l*m*f-p*u*g,this._z=l*u*g+p*m*f,this._w=l*u*f+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],f=e[10],p=n+o+f;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(a-r)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(u-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+l)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(s-l)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),f=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=a*f+this._w*p,this._x=n*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(t=0,e=0,n=0){Y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*n),u=2*(o*e-s*r),f=2*(s*n-a*e);return this.x=e+c*l+a*f-o*u,this.y=n+c*u+o*l-s*f,this.z=r+c*f+s*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ia.copy(this).projectOnVector(t),this.sub(Ia)}reflect(t){return this.sub(Ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ia=new Y,Jc=new Es;class Zt{constructor(t,e,n,r,s,a,o,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l)}set(t,e,n,r,s,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],p=n[2],m=n[5],g=n[8],_=r[0],h=r[3],d=r[6],M=r[1],y=r[4],S=r[7],C=r[2],P=r[5],R=r[8];return s[0]=a*_+o*M+c*C,s[3]=a*h+o*y+c*P,s[6]=a*d+o*S+c*R,s[1]=l*_+u*M+f*C,s[4]=l*h+u*y+f*P,s[7]=l*d+u*S+f*R,s[2]=p*_+m*M+g*C,s[5]=p*h+m*y+g*P,s[8]=p*d+m*S+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=u*a-o*l,p=o*c-u*s,m=l*s-a*c,g=e*f+n*p+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(r*l-u*n)*_,t[2]=(o*n-r*a)*_,t[3]=p*_,t[4]=(u*e-r*c)*_,t[5]=(r*s-o*e)*_,t[6]=m*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ua.makeScale(t,e)),this}rotate(t){return this.premultiply(Ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ua=new Zt;function vf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jd(){const i=ms("canvas");return i.style.display="block",i}const Qc={};function gs(i){i in Qc||(Qc[i]=!0,console.warn(i))}function Qd(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const tl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function th(){const i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ae&&(r.r=ti(r.r),r.g=ti(r.g),r.b=ti(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===pi?_a:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:t,whitePoint:n,transfer:_a,toXYZ:tl,fromXYZ:el,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:tl,fromXYZ:el,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}const ne=th();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ji;class eh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ji===void 0&&(ji=ms("canvas")),ji.width=t.width,ji.height=t.height;const r=ji.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ms("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ti(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nh=0;class wc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Na(r[a].image)):s.push(Na(r[a]))}else s=Na(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ih=0;const Fa=new Y;class Ve extends Nr{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Ni,r=Ni,s=Nn,a=Fi,o=Tn,c=Bn,l=Ve.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ih++}),this.uuid=Qn(),this.name="",this.source=new wc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fa).x}get height(){return this.source.getSize(Fa).y}get depth(){return this.source.getSize(Fa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rr:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rr:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=cf;Ve.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,n=0,r=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],u=c[4],f=c[8],p=c[1],m=c[5],g=c[9],_=c[2],h=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-_)<.01&&Math.abs(g-h)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+_)<.1&&Math.abs(g+h)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,S=(m+1)/2,C=(d+1)/2,P=(u+p)/4,R=(f+_)/4,D=(g+h)/4;return y>S&&y>C?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=P/n,s=R/n):S>C?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=P/r,s=D/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=R/s,r=D/s),this.set(n,r,s,e),this}let M=Math.sqrt((h-g)*(h-g)+(f-_)*(f-_)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(h-g)/M,this.y=(f-_)/M,this.z=(p-u)/M,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rh extends Nr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Ve(r);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new wc(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends rh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class xf extends Ve{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sh extends Ve{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fr{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xn):xn.fromBufferAttribute(s,a),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(t.matrixWorld),this.union(Us)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wr),Ns.subVectors(this.max,Wr),Zi.subVectors(t.a,Wr),$i.subVectors(t.b,Wr),Ki.subVectors(t.c,Wr),ri.subVectors($i,Zi),si.subVectors(Ki,$i),wi.subVectors(Zi,Ki);let e=[0,-ri.z,ri.y,0,-si.z,si.y,0,-wi.z,wi.y,ri.z,0,-ri.x,si.z,0,-si.x,wi.z,0,-wi.x,-ri.y,ri.x,0,-si.y,si.x,0,-wi.y,wi.x,0];return!Oa(e,Zi,$i,Ki,Ns)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,Zi,$i,Ki,Ns))?!1:(Fs.crossVectors(ri,si),e=[Fs.x,Fs.y,Fs.z],Oa(e,Zi,$i,Ki,Ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Wn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],xn=new Y,Us=new Fr,Zi=new Y,$i=new Y,Ki=new Y,ri=new Y,si=new Y,wi=new Y,Wr=new Y,Ns=new Y,Fs=new Y,Ti=new Y;function Oa(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ti.fromArray(i,s);const o=r.x*Math.abs(Ti.x)+r.y*Math.abs(Ti.y)+r.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),u=n.dot(Ti);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const ah=new Fr,Xr=new Y,Ba=new Y;class Tc{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ah.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);const e=Xr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Xr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Ba)),this.expandByPoint(Xr.copy(t.center).sub(Ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Xn=new Y,za=new Y,Os=new Y,ai=new Y,ka=new Y,Bs=new Y,Ha=new Y;class Mf{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){za.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(za);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Os),o=ai.dot(this.direction),c=-ai.dot(Os),l=ai.lengthSq(),u=Math.abs(1-a*a);let f,p,m,g;if(u>0)if(f=a*c-o,p=a*o-c,g=s*u,f>=0)if(p>=-g)if(p<=g){const _=1/u;f*=_,p*=_,m=f*(f+a*p+2*o)+p*(a*f+p+2*c)+l}else p=s,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*c)+l;else p=-s,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*c)+l;else p<=-g?(f=Math.max(0,-(-a*s+o)),p=f>0?-s:Math.min(Math.max(-s,-c),s),m=-f*f+p*(p+2*c)+l):p<=g?(f=0,p=Math.min(Math.max(-s,-c),s),m=p*(p+2*c)+l):(f=Math.max(0,-(a*s+o)),p=f>0?s:Math.min(Math.max(-s,-c),s),m=-f*f+p*(p+2*c)+l);else p=a>0?-s:s,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(za).addScaledVector(Os,p),m}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),r=Xn.dot(Xn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,r=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,r=(t.min.x-p.x)*l),u>=0?(s=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(s=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,r,s){ka.subVectors(e,t),Bs.subVectors(n,t),Ha.crossVectors(ka,Bs);let a=this.direction.dot(Ha),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,t);const c=o*this.direction.dot(Bs.crossVectors(ai,Bs));if(c<0)return null;const l=o*this.direction.dot(ka.cross(ai));if(l<0||c+l>a)return null;const u=-o*ai.dot(Ha);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,r,s,a,o,c,l,u,f,p,m,g,_,h){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l,u,f,p,m,g,_,h)}set(t,e,n,r,s,a,o,c,l,u,f,p,m,g,_,h){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=p,d[3]=m,d[7]=g,d[11]=_,d[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Ji.setFromMatrixColumn(t,0).length(),s=1/Ji.setFromMatrixColumn(t,1).length(),a=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const p=a*u,m=a*f,g=o*u,_=o*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=p-_*l,e[9]=-o*c,e[2]=_-p*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){const p=c*u,m=c*f,g=l*u,_=l*f;e[0]=p+_*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-g,e[6]=_+p*o,e[10]=a*c}else if(t.order==="ZXY"){const p=c*u,m=c*f,g=l*u,_=l*f;e[0]=p-_*o,e[4]=-a*f,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*u,e[9]=_-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const p=a*u,m=a*f,g=o*u,_=o*f;e[0]=c*u,e[4]=g*l-m,e[8]=p*l+_,e[1]=c*f,e[5]=_*l+p,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const p=a*c,m=a*l,g=o*c,_=o*l;e[0]=c*u,e[4]=_-p*f,e[8]=g*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*f+g,e[10]=p-_*f}else if(t.order==="XZY"){const p=a*c,m=a*l,g=o*c,_=o*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=p*f+_,e[5]=a*u,e[9]=m*f-g,e[2]=g*f-m,e[6]=o*u,e[10]=_*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(oh,t,ch)}lookAt(t,e,n){const r=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),oi.crossVectors(n,nn),oi.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),oi.crossVectors(n,nn)),oi.normalize(),zs.crossVectors(nn,oi),r[0]=oi.x,r[4]=zs.x,r[8]=nn.x,r[1]=oi.y,r[5]=zs.y,r[9]=nn.y,r[2]=oi.z,r[6]=zs.z,r[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],p=n[9],m=n[13],g=n[2],_=n[6],h=n[10],d=n[14],M=n[3],y=n[7],S=n[11],C=n[15],P=r[0],R=r[4],D=r[8],E=r[12],b=r[1],N=r[5],F=r[9],q=r[13],st=r[2],j=r[6],Z=r[10],at=r[14],tt=r[3],pt=r[7],gt=r[11],xt=r[15];return s[0]=a*P+o*b+c*st+l*tt,s[4]=a*R+o*N+c*j+l*pt,s[8]=a*D+o*F+c*Z+l*gt,s[12]=a*E+o*q+c*at+l*xt,s[1]=u*P+f*b+p*st+m*tt,s[5]=u*R+f*N+p*j+m*pt,s[9]=u*D+f*F+p*Z+m*gt,s[13]=u*E+f*q+p*at+m*xt,s[2]=g*P+_*b+h*st+d*tt,s[6]=g*R+_*N+h*j+d*pt,s[10]=g*D+_*F+h*Z+d*gt,s[14]=g*E+_*q+h*at+d*xt,s[3]=M*P+y*b+S*st+C*tt,s[7]=M*R+y*N+S*j+C*pt,s[11]=M*D+y*F+S*Z+C*gt,s[15]=M*E+y*q+S*at+C*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],f=t[6],p=t[10],m=t[14],g=t[3],_=t[7],h=t[11],d=t[15];return g*(+s*c*f-r*l*f-s*o*p+n*l*p+r*o*m-n*c*m)+_*(+e*c*m-e*l*p+s*a*p-r*a*m+r*l*u-s*c*u)+h*(+e*l*f-e*o*m-s*a*f+n*a*m+s*o*u-n*l*u)+d*(-r*o*u-e*c*f+e*o*p+r*a*f-n*a*p+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=t[9],p=t[10],m=t[11],g=t[12],_=t[13],h=t[14],d=t[15],M=f*h*l-_*p*l+_*c*m-o*h*m-f*c*d+o*p*d,y=g*p*l-u*h*l-g*c*m+a*h*m+u*c*d-a*p*d,S=u*_*l-g*f*l+g*o*m-a*_*m-u*o*d+a*f*d,C=g*f*c-u*_*c-g*o*p+a*_*p+u*o*h-a*f*h,P=e*M+n*y+r*S+s*C;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/P;return t[0]=M*R,t[1]=(_*p*s-f*h*s-_*r*m+n*h*m+f*r*d-n*p*d)*R,t[2]=(o*h*s-_*c*s+_*r*l-n*h*l-o*r*d+n*c*d)*R,t[3]=(f*c*s-o*p*s-f*r*l+n*p*l+o*r*m-n*c*m)*R,t[4]=y*R,t[5]=(u*h*s-g*p*s+g*r*m-e*h*m-u*r*d+e*p*d)*R,t[6]=(g*c*s-a*h*s-g*r*l+e*h*l+a*r*d-e*c*d)*R,t[7]=(a*p*s-u*c*s+u*r*l-e*p*l-a*r*m+e*c*m)*R,t[8]=S*R,t[9]=(g*f*s-u*_*s-g*n*m+e*_*m+u*n*d-e*f*d)*R,t[10]=(a*_*s-g*o*s+g*n*l-e*_*l-a*n*d+e*o*d)*R,t[11]=(u*o*s-a*f*s-u*n*l+e*f*l+a*n*m-e*o*m)*R,t[12]=C*R,t[13]=(u*_*r-g*f*r+g*n*p-e*_*p-u*n*h+e*f*h)*R,t[14]=(g*o*r-a*_*r-g*n*c+e*_*c+a*n*h-e*o*h)*R,t[15]=(a*f*r-u*o*r+u*n*c-e*f*c-a*n*p+e*o*p)*R,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,u=a+a,f=o+o,p=s*l,m=s*u,g=s*f,_=a*u,h=a*f,d=o*f,M=c*l,y=c*u,S=c*f,C=n.x,P=n.y,R=n.z;return r[0]=(1-(_+d))*C,r[1]=(m+S)*C,r[2]=(g-y)*C,r[3]=0,r[4]=(m-S)*P,r[5]=(1-(p+d))*P,r[6]=(h+M)*P,r[7]=0,r[8]=(g+y)*R,r[9]=(h-M)*R,r[10]=(1-(p+_))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Ji.set(r[0],r[1],r[2]).length();const a=Ji.set(r[4],r[5],r[6]).length(),o=Ji.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Mn.copy(this);const l=1/s,u=1/a,f=1/o;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=u,Mn.elements[5]*=u,Mn.elements[6]*=u,Mn.elements[8]*=f,Mn.elements[9]*=f,Mn.elements[10]*=f,e.setFromRotationMatrix(Mn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=Fn,c=!1){const l=this.elements,u=2*s/(e-t),f=2*s/(n-r),p=(e+t)/(e-t),m=(n+r)/(n-r);let g,_;if(c)g=s/(a-s),_=a*s/(a-s);else if(o===Fn)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===va)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Fn,c=!1){const l=this.elements,u=2/(e-t),f=2/(n-r),p=-(e+t)/(e-t),m=-(n+r)/(n-r);let g,_;if(c)g=1/(a-s),_=a/(a-s);else if(o===Fn)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===va)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ji=new Y,Mn=new he,oh=new Y(0,0,0),ch=new Y(1,1,1),oi=new Y,zs=new Y,nn=new Y,nl=new he,il=new Es;class Rn{constructor(t=0,e=0,n=0,r=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],f=r[2],p=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Qt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return il.setFromEuler(this),this.setFromQuaternion(il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class Ac{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lh=0;const rl=new Y,Qi=new Es,qn=new he,ks=new Y,qr=new Y,fh=new Y,uh=new Es,sl=new Y(1,0,0),al=new Y(0,1,0),ol=new Y(0,0,1),cl={type:"added"},dh={type:"removed"},tr={type:"childadded",child:null},Va={type:"childremoved",child:null};class Ie extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new Y,e=new Rn,n=new Es,r=new Y(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new he},normalMatrix:{value:new Zt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(sl,t)}rotateY(t){return this.rotateOnAxis(al,t)}rotateZ(t){return this.rotateOnAxis(ol,t)}translateOnAxis(t,e){return rl.copy(t).applyQuaternion(this.quaternion),this.position.add(rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sl,t)}translateY(t){return this.translateOnAxis(al,t)}translateZ(t){return this.translateOnAxis(ol,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ks.copy(t):ks.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(qr,ks,this.up):qn.lookAt(ks,qr,this.up),this.quaternion.setFromRotationMatrix(qn),r&&(qn.extractRotation(r.matrixWorld),Qi.setFromRotationMatrix(qn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cl),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dh),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cl),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,fh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,uh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),f=a(t.shapes),p=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Ie.DEFAULT_UP=new Y(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new Y,Yn=new Y,Ga=new Y,jn=new Y,er=new Y,nr=new Y,ll=new Y,Wa=new Y,Xa=new Y,qa=new Y,Ya=new oe,ja=new oe,Za=new oe;class gn{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Sn.subVectors(t,e),r.cross(Sn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Sn.subVectors(r,e),Yn.subVectors(n,e),Ga.subVectors(t,e);const a=Sn.dot(Sn),o=Sn.dot(Yn),c=Sn.dot(Ga),l=Yn.dot(Yn),u=Yn.dot(Ga),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;const p=1/f,m=(l*c-o*u)*p,g=(a*u-o*c)*p;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,r,s,a,o,c){return this.getBarycoord(t,e,n,r,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,jn.x),c.addScaledVector(a,jn.y),c.addScaledVector(o,jn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,a){return Ya.setScalar(0),ja.setScalar(0),Za.setScalar(0),Ya.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,n),Za.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Ya,s.x),a.addScaledVector(ja,s.y),a.addScaledVector(Za,s.z),a}static isFrontFacing(t,e,n,r){return Sn.subVectors(n,e),Yn.subVectors(t,e),Sn.cross(Yn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Sn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return gn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;er.subVectors(r,n),nr.subVectors(s,n),Wa.subVectors(t,n);const c=er.dot(Wa),l=nr.dot(Wa);if(c<=0&&l<=0)return e.copy(n);Xa.subVectors(t,r);const u=er.dot(Xa),f=nr.dot(Xa);if(u>=0&&f<=u)return e.copy(r);const p=c*f-u*l;if(p<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(er,a);qa.subVectors(t,s);const m=er.dot(qa),g=nr.dot(qa);if(g>=0&&m<=g)return e.copy(s);const _=m*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(nr,o);const h=u*g-m*f;if(h<=0&&f-u>=0&&m-g>=0)return ll.subVectors(s,r),o=(f-u)/(f-u+(m-g)),e.copy(r).addScaledVector(ll,o);const d=1/(h+_+p);return a=_*d,o=p*d,e.copy(n).addScaledVector(er,a).addScaledVector(nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function $a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ne.workingColorSpace){if(t=Ec(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=$a(a,s,t+1/3),this.g=$a(a,s,t),this.b=$a(a,s,t-1/3)}return ne.colorSpaceToWorking(this,r),this}setStyle(t,e=Ze){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){const n=Sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return ne.workingToColorSpace(Be.copy(this),t),Math.round(Qt(Be.r*255,0,255))*65536+Math.round(Qt(Be.g*255,0,255))*256+Math.round(Qt(Be.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Be.copy(this),e);const n=Be.r,r=Be.g,s=Be.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ze){ne.workingToColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,r=Be.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Hs);const n=os(ci.h,Hs.h,e),r=os(ci.s,Hs.s,e),s=os(ci.l,Hs.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new Kt;Kt.NAMES=Sf;let hh=0;class Gi extends Nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=Mr,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xo,this.blendDst=Mo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xo&&(n.blendSrc=this.blendSrc),this.blendDst!==Mo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Cn extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new Y,Vs=new qt;let ph=0;class _n{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ph++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vs.fromBufferAttribute(this,e),Vs.applyMatrix3(t),this.setXY(e,Vs.x,Vs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),r=re(r,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sc&&(t.usage=this.usage),t}}class yf extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bf extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ye extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}}let mh=0;const ln=new he,Ka=new Ie,ir=new Y,rn=new Fr,Yr=new Fr,Re=new Y;class Qe extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vf(t)?bf:yf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Ka.lookAt(t),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];rn.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(rn.min,Yr.min),rn.expandByPoint(Re),Re.addVectors(rn.max,Yr.max),rn.expandByPoint(Re)):(rn.expandByPoint(Yr.min),rn.expandByPoint(Yr.max))}rn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Re.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Re));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Re.fromBufferAttribute(o,l),c&&(ir.fromBufferAttribute(t,l),Re.add(ir)),r=Math.max(r,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new Y,c[D]=new Y;const l=new Y,u=new Y,f=new Y,p=new qt,m=new qt,g=new qt,_=new Y,h=new Y;function d(D,E,b){l.fromBufferAttribute(n,D),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,b),p.fromBufferAttribute(s,D),m.fromBufferAttribute(s,E),g.fromBufferAttribute(s,b),u.sub(l),f.sub(l),m.sub(p),g.sub(p);const N=1/(m.x*g.y-g.x*m.y);isFinite(N)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(N),h.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(N),o[D].add(_),o[E].add(_),o[b].add(_),c[D].add(h),c[E].add(h),c[b].add(h))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,E=M.length;D<E;++D){const b=M[D],N=b.start,F=b.count;for(let q=N,st=N+F;q<st;q+=3)d(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const y=new Y,S=new Y,C=new Y,P=new Y;function R(D){C.fromBufferAttribute(r,D),P.copy(C);const E=o[D];y.copy(E),y.sub(C.multiplyScalar(C.dot(E))).normalize(),S.crossVectors(P,E);const N=S.dot(c[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,N)}for(let D=0,E=M.length;D<E;++D){const b=M[D],N=b.start,F=b.count;for(let q=N,st=N+F;q<st;q+=3)R(t.getX(q+0)),R(t.getX(q+1)),R(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const r=new Y,s=new Y,a=new Y,o=new Y,c=new Y,l=new Y,u=new Y,f=new Y;if(t)for(let p=0,m=t.count;p<m;p+=3){const g=t.getX(p+0),_=t.getX(p+1),h=t.getX(p+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,h),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,h),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(h,l.x,l.y,l.z)}else for(let p=0,m=e.count;p<m;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,f=o.normalized,p=new l.constructor(c.length*u);let m=0,g=0;for(let _=0,h=c.length;_<h;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*u;for(let d=0;d<u;d++)p[g++]=l[m++]}return new _n(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qe,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,f=l.length;u<f;u++){const p=l[u],m=t(p,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,p=l.length;f<p;f++){const m=l[f];u.push(m.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],f=s[l];for(let p=0,m=f.length;p<m;p++)u.push(f[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fl=new he,Ai=new Mf,Gs=new Tc,ul=new Y,Ws=new Y,Xs=new Y,qs=new Y,Ja=new Y,Ys=new Y,dl=new Y,js=new Y;class De extends Ie{constructor(t=new Qe,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Ys.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],f=s[c];u!==0&&(Ja.fromBufferAttribute(f,t),a?Ys.addScaledVector(Ja,u):Ys.addScaledVector(Ja.sub(e),u))}e.add(Ys)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(s),Ai.copy(t.ray).recast(t.near),!(Gs.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Gs,ul)===null||Ai.origin.distanceToSquared(ul)>(t.far-t.near)**2))&&(fl.copy(s).invert(),Ai.copy(t.ray).applyMatrix4(fl),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const h=p[g],d=a[h.materialIndex],M=Math.max(h.start,m.start),y=Math.min(o.count,Math.min(h.start+h.count,m.start+m.count));for(let S=M,C=y;S<C;S+=3){const P=o.getX(S),R=o.getX(S+1),D=o.getX(S+2);r=Zs(this,d,t,n,l,u,f,P,R,D),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=h.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let h=g,d=_;h<d;h+=3){const M=o.getX(h),y=o.getX(h+1),S=o.getX(h+2);r=Zs(this,a,t,n,l,u,f,M,y,S),r&&(r.faceIndex=Math.floor(h/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const h=p[g],d=a[h.materialIndex],M=Math.max(h.start,m.start),y=Math.min(c.count,Math.min(h.start+h.count,m.start+m.count));for(let S=M,C=y;S<C;S+=3){const P=S,R=S+1,D=S+2;r=Zs(this,d,t,n,l,u,f,P,R,D),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=h.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let h=g,d=_;h<d;h+=3){const M=h,y=h+1,S=h+2;r=Zs(this,a,t,n,l,u,f,M,y,S),r&&(r.faceIndex=Math.floor(h/3),e.push(r))}}}}function gh(i,t,e,n,r,s,a,o){let c;if(t.side===Je?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,t.side===Mi,o),c===null)return null;js.copy(o),js.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(js);return l<e.near||l>e.far?null:{distance:l,point:js.clone(),object:i}}function Zs(i,t,e,n,r,s,a,o,c,l){i.getVertexPosition(o,Ws),i.getVertexPosition(c,Xs),i.getVertexPosition(l,qs);const u=gh(i,t,e,n,Ws,Xs,qs,dl);if(u){const f=new Y;gn.getBarycoord(dl,Ws,Xs,qs,f),r&&(u.uv=gn.getInterpolatedAttribute(r,o,c,l,f,new qt)),s&&(u.uv1=gn.getInterpolatedAttribute(s,o,c,l,f,new qt)),a&&(u.normal=gn.getInterpolatedAttribute(a,o,c,l,f,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new Y,materialIndex:0};gn.getNormal(Ws,Xs,qs,p.normal),u.face=p,u.barycoord=f}return u}class Wi extends Qe{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],f=[];let p=0,m=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(f,2));function g(_,h,d,M,y,S,C,P,R,D,E){const b=S/R,N=C/D,F=S/2,q=C/2,st=P/2,j=R+1,Z=D+1;let at=0,tt=0;const pt=new Y;for(let gt=0;gt<Z;gt++){const xt=gt*N-q;for(let Pt=0;Pt<j;Pt++){const Dt=Pt*b-F;pt[_]=Dt*M,pt[h]=xt*y,pt[d]=st,l.push(pt.x,pt.y,pt.z),pt[_]=0,pt[h]=0,pt[d]=P>0?1:-1,u.push(pt.x,pt.y,pt.z),f.push(Pt/R),f.push(1-gt/D),at+=1}}for(let gt=0;gt<D;gt++)for(let xt=0;xt<R;xt++){const Pt=p+xt+j*gt,Dt=p+xt+j*(gt+1),Mt=p+(xt+1)+j*(gt+1),V=p+(xt+1)+j*gt;c.push(Pt,Dt,V),c.push(Dt,Mt,V),tt+=6}o.addGroup(m,tt,E),m+=tt,p+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Ye(i){const t={};for(let e=0;e<i.length;e++){const n=Pr(i[e]);for(const r in n)t[r]=n[r]}return t}function _h(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ef(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const vh={clone:Pr,merge:Ye};var xh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ni extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xh,this.fragmentShader=Mh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=_h(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wf extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new Y,hl=new qt,pl=new qt;class an extends wf{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(as*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(as*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,hl,pl),e.subVectors(pl,hl)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(as*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const rr=-90,sr=1;class Sh extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new an(rr,sr,t,e);r.layers=this.layers,this.add(r);const s=new an(rr,sr,t,e);s.layers=this.layers,this.add(s);const a=new an(rr,sr,t,e);a.layers=this.layers,this.add(a);const o=new an(rr,sr,t,e);o.layers=this.layers,this.add(o);const c=new an(rr,sr,t,e);c.layers=this.layers,this.add(c);const l=new an(rr,sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(f,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Tf extends Ve{constructor(t=[],e=Tr,n,r,s,a,o,c,l,u){super(t,e,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yh extends Hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Tf(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wi(5,5,5),s=new ni({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:vi});s.uniforms.tEquirect.value=e;const a=new De(r,s),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Nn),new Sh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}class Fe extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bh={type:"move"};class Qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const h=e.getJointPose(_,n),d=this._getHandJoint(l,_);h!==null&&(d.matrix.fromArray(h.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=h.radius),d.visible=h!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=u.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&p>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bh)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Eh extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const We=new Y;class xa{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),r=re(r,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new _n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Af extends Gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ar;const jr=new Y,or=new Y,cr=new Y,lr=new qt,Zr=new qt,Rf=new he,$s=new Y,$r=new Y,Ks=new Y,ml=new qt,to=new qt,gl=new qt;class Th extends Ie{constructor(t=new Af){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new Qe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wh(e,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new xa(n,3,0,!1)),ar.setAttribute("uv",new xa(n,2,3,!1))}this.geometry=ar,this.material=t,this.center=new qt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),Rf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-cr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;Js($s.set(-.5,-.5,0),cr,a,or,r,s),Js($r.set(.5,-.5,0),cr,a,or,r,s),Js(Ks.set(.5,.5,0),cr,a,or,r,s),ml.set(0,0),to.set(1,0),gl.set(1,1);let o=t.ray.intersectTriangle($s,$r,Ks,!1,jr);if(o===null&&(Js($r.set(-.5,.5,0),cr,a,or,r,s),to.set(0,1),o=t.ray.intersectTriangle($s,Ks,$r,!1,jr),o===null))return;const c=t.ray.origin.distanceTo(jr);c<t.near||c>t.far||e.push({distance:c,point:jr.clone(),uv:gn.getInterpolation(jr,$s,$r,Ks,ml,to,gl,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Js(i,t,e,n,r,s){lr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Zr.x=s*lr.x-r*lr.y,Zr.y=r*lr.x+s*lr.y):Zr.copy(lr),i.copy(t),i.x+=Zr.x,i.y+=Zr.y,i.applyMatrix4(Rf)}const eo=new Y,Ah=new Y,Rh=new Zt;class di{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=eo.subVectors(n,e).cross(Ah.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(eo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rh.getNormalMatrix(t),r=this.coplanarPoint(eo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Tc,Ch=new qt(.5,.5),Qs=new Y;class Rc{constructor(t=new di,e=new di,n=new di,r=new di,s=new di,a=new di){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){const r=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],f=s[5],p=s[6],m=s[7],g=s[8],_=s[9],h=s[10],d=s[11],M=s[12],y=s[13],S=s[14],C=s[15];if(r[0].setComponents(l-a,m-u,d-g,C-M).normalize(),r[1].setComponents(l+a,m+u,d+g,C+M).normalize(),r[2].setComponents(l+o,m+f,d+_,C+y).normalize(),r[3].setComponents(l-o,m-f,d-_,C-y).normalize(),n)r[4].setComponents(c,p,h,S).normalize(),r[5].setComponents(l-c,m-p,d-h,C-S).normalize();else if(r[4].setComponents(l-c,m-p,d-h,C-S).normalize(),e===Fn)r[5].setComponents(l+c,m+p,d+h,C+S).normalize();else if(e===va)r[5].setComponents(c,p,h,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){Ri.center.set(0,0,0);const e=Ch.distanceTo(t.center);return Ri.radius=.7071067811865476+e,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Qs.x=r.normal.x>0?t.max.x:t.min.x,Qs.y=r.normal.y>0?t.max.y:t.min.y,Qs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ws extends Ve{constructor(t,e,n,r,s,a,o,c,l){super(t,e,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cf extends Ve{constructor(t,e,n=ki,r,s,a,o=An,c=An,l,u=ds,f=1){if(u!==ds&&u!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:t,height:e,depth:f};super(p,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pf extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Si extends Qe{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],p=[],m=[];let g=0;const _=[],h=n/2;let d=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ye(f,3)),this.setAttribute("normal",new ye(p,3)),this.setAttribute("uv",new ye(m,2));function M(){const S=new Y,C=new Y;let P=0;const R=(e-t)/n;for(let D=0;D<=s;D++){const E=[],b=D/s,N=b*(e-t)+t;for(let F=0;F<=r;F++){const q=F/r,st=q*c+o,j=Math.sin(st),Z=Math.cos(st);C.x=N*j,C.y=-b*n+h,C.z=N*Z,f.push(C.x,C.y,C.z),S.set(j,R,Z).normalize(),p.push(S.x,S.y,S.z),m.push(q,1-b),E.push(g++)}_.push(E)}for(let D=0;D<r;D++)for(let E=0;E<s;E++){const b=_[E][D],N=_[E+1][D],F=_[E+1][D+1],q=_[E][D+1];(t>0||E!==0)&&(u.push(b,N,q),P+=3),(e>0||E!==s-1)&&(u.push(N,F,q),P+=3)}l.addGroup(d,P,0),d+=P}function y(S){const C=g,P=new qt,R=new Y;let D=0;const E=S===!0?t:e,b=S===!0?1:-1;for(let F=1;F<=r;F++)f.push(0,h*b,0),p.push(0,b,0),m.push(.5,.5),g++;const N=g;for(let F=0;F<=r;F++){const st=F/r*c+o,j=Math.cos(st),Z=Math.sin(st);R.x=E*Z,R.y=h*b,R.z=E*j,f.push(R.x,R.y,R.z),p.push(0,b,0),P.x=j*.5+.5,P.y=Z*.5*b+.5,m.push(P.x,P.y),g++}for(let F=0;F<r;F++){const q=C+F,st=N+F;S===!0?u.push(st,st+1,q):u.push(st+1,st,q),D+=3}l.addGroup(d,D,S===!0?1:2),d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wa extends Qe{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],a=[];o(r),l(n),u(),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(s.slice(),3)),this.setAttribute("uv",new ye(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new Y,S=new Y,C=new Y;for(let P=0;P<e.length;P+=3)m(e[P+0],y),m(e[P+1],S),m(e[P+2],C),c(y,S,C,M)}function c(M,y,S,C){const P=C+1,R=[];for(let D=0;D<=P;D++){R[D]=[];const E=M.clone().lerp(S,D/P),b=y.clone().lerp(S,D/P),N=P-D;for(let F=0;F<=N;F++)F===0&&D===P?R[D][F]=E:R[D][F]=E.clone().lerp(b,F/N)}for(let D=0;D<P;D++)for(let E=0;E<2*(P-D)-1;E++){const b=Math.floor(E/2);E%2===0?(p(R[D][b+1]),p(R[D+1][b]),p(R[D][b])):(p(R[D][b+1]),p(R[D+1][b+1]),p(R[D+1][b]))}}function l(M){const y=new Y;for(let S=0;S<s.length;S+=3)y.x=s[S+0],y.y=s[S+1],y.z=s[S+2],y.normalize().multiplyScalar(M),s[S+0]=y.x,s[S+1]=y.y,s[S+2]=y.z}function u(){const M=new Y;for(let y=0;y<s.length;y+=3){M.x=s[y+0],M.y=s[y+1],M.z=s[y+2];const S=h(M)/2/Math.PI+.5,C=d(M)/Math.PI+.5;a.push(S,1-C)}g(),f()}function f(){for(let M=0;M<a.length;M+=6){const y=a[M+0],S=a[M+2],C=a[M+4],P=Math.max(y,S,C),R=Math.min(y,S,C);P>.9&&R<.1&&(y<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function p(M){s.push(M.x,M.y,M.z)}function m(M,y){const S=M*3;y.x=t[S+0],y.y=t[S+1],y.z=t[S+2]}function g(){const M=new Y,y=new Y,S=new Y,C=new Y,P=new qt,R=new qt,D=new qt;for(let E=0,b=0;E<s.length;E+=9,b+=6){M.set(s[E+0],s[E+1],s[E+2]),y.set(s[E+3],s[E+4],s[E+5]),S.set(s[E+6],s[E+7],s[E+8]),P.set(a[b+0],a[b+1]),R.set(a[b+2],a[b+3]),D.set(a[b+4],a[b+5]),C.copy(M).add(y).add(S).divideScalar(3);const N=h(C);_(P,b+0,M,N),_(R,b+2,y,N),_(D,b+4,S,N)}}function _(M,y,S,C){C<0&&M.x===1&&(a[y]=M.x-1),S.x===0&&S.z===0&&(a[y]=C/2/Math.PI+.5)}function h(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wa(t.vertices,t.indices,t.radius,t.details)}}class Cc extends wa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cc(t.radius,t.detail)}}class _s extends wa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _s(t.radius,t.detail)}}class Xi extends Qe{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,f=t/o,p=e/c,m=[],g=[],_=[],h=[];for(let d=0;d<u;d++){const M=d*p-a;for(let y=0;y<l;y++){const S=y*f-s;g.push(S,-M,0),_.push(0,0,1),h.push(y/o),h.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<o;M++){const y=M+l*d,S=M+l*(d+1),C=M+1+l*(d+1),P=M+1+l*d;m.push(y,S,P),m.push(S,C,P)}this.setIndex(m),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Pc extends Qe{constructor(t=.5,e=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],c=[],l=[],u=[];let f=t;const p=(e-t)/r,m=new Y,g=new qt;for(let _=0;_<=r;_++){for(let h=0;h<=n;h++){const d=s+h/n*a;m.x=f*Math.cos(d),m.y=f*Math.sin(d),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,u.push(g.x,g.y)}f+=p}for(let _=0;_<r;_++){const h=_*(n+1);for(let d=0;d<n;d++){const M=d+h,y=M,S=M+n+1,C=M+n+2,P=M+1;o.push(y,S,P),o.push(S,C,P)}}this.setIndex(o),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ma extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ph extends Gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Lh extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Dh extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const no={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ih{constructor(t,e,n){const r=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=l.length;f<p;f+=2){const m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Uh=new Ih;class Lf{constructor(t){this.manager=t!==void 0?t:Uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Lf.DEFAULT_MATERIAL_NAME="__DEFAULT";const fr=new WeakMap;class Nh extends Lf{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,a=no.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let f=fr.get(a);f===void 0&&(f=[],fr.set(a,f)),f.push({onLoad:e,onError:r})}return a}const o=ms("img");function c(){u(),e&&e(this);const f=fr.get(this)||[];for(let p=0;p<f.length;p++){const m=f[p];m.onLoad&&m.onLoad(this)}fr.delete(this),s.manager.itemEnd(t)}function l(f){u(),r&&r(f),no.remove(`image:${t}`);const p=fr.get(this)||[];for(let m=0;m<p.length;m++){const g=p[m];g.onError&&g.onError(f)}fr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),no.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class Lc extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fh extends Lc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const io=new he,_l=new Y,vl=new Y;class Df{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rc,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_l.setFromMatrixPosition(t.matrixWorld),e.position.copy(_l),vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vl),e.updateMatrixWorld(),io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(io)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const xl=new he,Kr=new Y,ro=new Y;class Oh extends Df{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Kr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Kr),ro.copy(n.position),ro.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ro),n.updateMatrixWorld(),r.makeTranslation(-Kr.x,-Kr.y,-Kr.z),xl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl,n.coordinateSystem,n.reversedDepth)}}class Bh extends Lc{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Oh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class If extends wf{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zh extends Df{constructor(){super(new If(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ml extends Lc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class kh extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Sl=new he;class Hh{constructor(t,e,n=0,r=1/0){this.ray=new Mf(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Ac,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sl),this}intersectObject(t,e=!0,n=[]){return ac(t,this,n,e),n.sort(yl),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)ac(t[r],this,n,e);return n.sort(yl),n}}function yl(i,t){return i.distance-t.distance}function ac(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)ac(s[a],t,e,!0)}}function bl(i,t,e,n){const r=Vh(n);switch(e){case hf:return i*t;case mf:return i*t/r.components*r.byteLength;case Mc:return i*t/r.components*r.byteLength;case gf:return i*t*2/r.components*r.byteLength;case Sc:return i*t*2/r.components*r.byteLength;case pf:return i*t*3/r.components*r.byteLength;case Tn:return i*t*4/r.components*r.byteLength;case yc:return i*t*4/r.components*r.byteLength;case la:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:case Uo:return Math.max(i,16)*Math.max(t,8)/4;case Lo:case Io:return Math.max(i,8)*Math.max(t,8)/2;case No:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Qo:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ic:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vh(i){switch(i){case Bn:case lf:return{byteLength:1,components:1};case fs:case ff:case bs:return{byteLength:2,components:1};case vc:case xc:return{byteLength:2,components:4};case ki:case _c:case Jn:return{byteLength:4,components:1};case uf:case df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mc);function Uf(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Gh(i){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,f=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<f.length;m++){const g=f[p],_=f[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,f[p]=_)}f.length=p+1;for(let m=0,g=f.length;m<g;m++){const _=f[m];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Wh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xh=`#ifdef USE_ALPHAHASH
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
#endif`,qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$h=`#ifdef USE_AOMAP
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
#endif`,Kh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jh=`#ifdef USE_BATCHING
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
#endif`,Qh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hp=`#define PI 3.141592653589793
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
} // validated`,pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lp=`#ifdef USE_GRADIENTMAP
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
}`,Dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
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
#endif`,Vp=`struct PhysicalMaterial {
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
}`,Gp=`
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,$m=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,Jm=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`uniform float scale;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,c0=`#define MATCAP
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
}`,l0=`#define NORMAL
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
}`,f0=`#define NORMAL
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
}`,u0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,h0=`#define STANDARD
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
}`,p0=`#define STANDARD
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
}`,m0=`#define TOON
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
}`,g0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,M0=`uniform vec3 color;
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
}`,S0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Wh,alphahash_pars_fragment:Xh,alphamap_fragment:qh,alphamap_pars_fragment:Yh,alphatest_fragment:jh,alphatest_pars_fragment:Zh,aomap_fragment:$h,aomap_pars_fragment:Kh,batching_pars_vertex:Jh,batching_vertex:Qh,begin_vertex:tp,beginnormal_vertex:ep,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:rp,clipping_planes_fragment:sp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:op,clipping_planes_vertex:cp,color_fragment:lp,color_pars_fragment:fp,color_pars_vertex:up,color_vertex:dp,common:hp,cube_uv_reflection_fragment:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:_p,emissivemap_fragment:vp,emissivemap_pars_fragment:xp,colorspace_fragment:Mp,colorspace_pars_fragment:Sp,envmap_fragment:yp,envmap_common_pars_fragment:bp,envmap_pars_fragment:Ep,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Fp,envmap_vertex:Tp,fog_vertex:Ap,fog_pars_vertex:Rp,fog_fragment:Cp,fog_pars_fragment:Pp,gradientmap_pars_fragment:Lp,lightmap_pars_fragment:Dp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Up,lights_pars_begin:Np,lights_toon_fragment:Op,lights_toon_pars_fragment:Bp,lights_phong_fragment:zp,lights_phong_pars_fragment:kp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Gp,lights_fragment_maps:Wp,lights_fragment_end:Xp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:Zp,map_fragment:$p,map_pars_fragment:Kp,map_particle_fragment:Jp,map_particle_pars_fragment:Qp,metalnessmap_fragment:tm,metalnessmap_pars_fragment:em,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:rm,morphtarget_pars_vertex:sm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:cm,normal_pars_fragment:lm,normal_pars_vertex:fm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:_m,packing:vm,premultiplied_alpha_fragment:xm,project_vertex:Mm,dithering_fragment:Sm,dithering_pars_fragment:ym,roughnessmap_fragment:bm,roughnessmap_pars_fragment:Em,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Tm,shadowmap_vertex:Am,shadowmask_pars_fragment:Rm,skinbase_vertex:Cm,skinning_pars_vertex:Pm,skinning_vertex:Lm,skinnormal_vertex:Dm,specularmap_fragment:Im,specularmap_pars_fragment:Um,tonemapping_fragment:Nm,tonemapping_pars_fragment:Fm,transmission_fragment:Om,transmission_pars_fragment:Bm,uv_pars_fragment:zm,uv_pars_vertex:km,uv_vertex:Hm,worldpos_vertex:Vm,background_vert:Gm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:qm,cube_vert:Ym,cube_frag:jm,depth_vert:Zm,depth_frag:$m,distanceRGBA_vert:Km,distanceRGBA_frag:Jm,equirect_vert:Qm,equirect_frag:t0,linedashed_vert:e0,linedashed_frag:n0,meshbasic_vert:i0,meshbasic_frag:r0,meshlambert_vert:s0,meshlambert_frag:a0,meshmatcap_vert:o0,meshmatcap_frag:c0,meshnormal_vert:l0,meshnormal_frag:f0,meshphong_vert:u0,meshphong_frag:d0,meshphysical_vert:h0,meshphysical_frag:p0,meshtoon_vert:m0,meshtoon_frag:g0,points_vert:_0,points_frag:v0,shadow_vert:x0,shadow_frag:M0,sprite_vert:S0,sprite_frag:y0},Rt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},In={basic:{uniforms:Ye([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ye([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ye([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ye([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ye([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ye([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ye([Rt.points,Rt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ye([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ye([Rt.common,Rt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ye([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ye([Rt.sprite,Rt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ye([Rt.common,Rt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ye([Rt.lights,Rt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};In.physical={uniforms:Ye([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const ta={r:0,b:0,g:0},Ci=new Rn,b0=new he;function E0(i,t,e,n,r,s,a){const o=new Kt(0);let c=s===!0?0:1,l,u,f=null,p=0,m=null;function g(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function _(y){let S=!1;const C=g(y);C===null?d(o,c):C&&C.isColor&&(d(C,1),S=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function h(y,S){const C=g(S);C&&(C.isCubeTexture||C.mapping===Ea)?(u===void 0&&(u=new De(new Wi(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Pr(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ci.copy(S.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(Ci)),u.material.toneMapped=ne.getTransfer(C.colorSpace)!==ae,(f!==C||p!==C.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=C,p=C.version,m=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new De(new Xi(2,2),new ni({name:"BackgroundMaterial",uniforms:Pr(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ne.getTransfer(C.colorSpace)!==ae,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||p!==C.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=C,p=C.version,m=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,S){y.getRGB(ta,Ef(i)),n.buffers.color.setClear(ta.r,ta.g,ta.b,S,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),c=S,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(o,c)},render:_,addToRenderList:h,dispose:M}}function w0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null);let s=r,a=!1;function o(b,N,F,q,st){let j=!1;const Z=f(q,F,N);s!==Z&&(s=Z,l(s.object)),j=m(b,q,F,st),j&&g(b,q,F,st),st!==null&&t.update(st,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,S(b,N,F,q),st!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function f(b,N,F){const q=F.wireframe===!0;let st=n[b.id];st===void 0&&(st={},n[b.id]=st);let j=st[N.id];j===void 0&&(j={},st[N.id]=j);let Z=j[q];return Z===void 0&&(Z=p(c()),j[q]=Z),Z}function p(b){const N=[],F=[],q=[];for(let st=0;st<e;st++)N[st]=0,F[st]=0,q[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:q,object:b,attributes:{},index:null}}function m(b,N,F,q){const st=s.attributes,j=N.attributes;let Z=0;const at=F.getAttributes();for(const tt in at)if(at[tt].location>=0){const gt=st[tt];let xt=j[tt];if(xt===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor)),gt===void 0||gt.attribute!==xt||xt&&gt.data!==xt.data)return!0;Z++}return s.attributesNum!==Z||s.index!==q}function g(b,N,F,q){const st={},j=N.attributes;let Z=0;const at=F.getAttributes();for(const tt in at)if(at[tt].location>=0){let gt=j[tt];gt===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor));const xt={};xt.attribute=gt,gt&&gt.data&&(xt.data=gt.data),st[tt]=xt,Z++}s.attributes=st,s.attributesNum=Z,s.index=q}function _(){const b=s.newAttributes;for(let N=0,F=b.length;N<F;N++)b[N]=0}function h(b){d(b,0)}function d(b,N){const F=s.newAttributes,q=s.enabledAttributes,st=s.attributeDivisors;F[b]=1,q[b]===0&&(i.enableVertexAttribArray(b),q[b]=1),st[b]!==N&&(i.vertexAttribDivisor(b,N),st[b]=N)}function M(){const b=s.newAttributes,N=s.enabledAttributes;for(let F=0,q=N.length;F<q;F++)N[F]!==b[F]&&(i.disableVertexAttribArray(F),N[F]=0)}function y(b,N,F,q,st,j,Z){Z===!0?i.vertexAttribIPointer(b,N,F,st,j):i.vertexAttribPointer(b,N,F,q,st,j)}function S(b,N,F,q){_();const st=q.attributes,j=F.getAttributes(),Z=N.defaultAttributeValues;for(const at in j){const tt=j[at];if(tt.location>=0){let pt=st[at];if(pt===void 0&&(at==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),at==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor)),pt!==void 0){const gt=pt.normalized,xt=pt.itemSize,Pt=t.get(pt);if(Pt===void 0)continue;const Dt=Pt.buffer,Mt=Pt.type,V=Pt.bytesPerElement,L=Mt===i.INT||Mt===i.UNSIGNED_INT||pt.gpuType===_c;if(pt.isInterleavedBufferAttribute){const U=pt.data,nt=U.stride,I=pt.offset;if(U.isInstancedInterleavedBuffer){for(let G=0;G<tt.locationSize;G++)d(tt.location+G,U.meshPerAttribute);b.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let G=0;G<tt.locationSize;G++)h(tt.location+G);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let G=0;G<tt.locationSize;G++)y(tt.location+G,xt/tt.locationSize,Mt,gt,nt*V,(I+xt/tt.locationSize*G)*V,L)}else{if(pt.isInstancedBufferAttribute){for(let U=0;U<tt.locationSize;U++)d(tt.location+U,pt.meshPerAttribute);b.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let U=0;U<tt.locationSize;U++)h(tt.location+U);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let U=0;U<tt.locationSize;U++)y(tt.location+U,xt/tt.locationSize,Mt,gt,xt*V,xt/tt.locationSize*U*V,L)}}else if(Z!==void 0){const gt=Z[at];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(tt.location,gt);break;case 3:i.vertexAttrib3fv(tt.location,gt);break;case 4:i.vertexAttrib4fv(tt.location,gt);break;default:i.vertexAttrib1fv(tt.location,gt)}}}}M()}function C(){D();for(const b in n){const N=n[b];for(const F in N){const q=N[F];for(const st in q)u(q[st].object),delete q[st];delete N[F]}delete n[b]}}function P(b){if(n[b.id]===void 0)return;const N=n[b.id];for(const F in N){const q=N[F];for(const st in q)u(q[st].object),delete q[st];delete N[F]}delete n[b.id]}function R(b){for(const N in n){const F=n[N];if(F[b.id]===void 0)continue;const q=F[b.id];for(const st in q)u(q[st].object),delete q[st];delete F[b.id]}}function D(){E(),a=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:P,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:h,disableUnusedAttributes:M}}function T0(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function o(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];e.update(m,n,1)}function c(l,u,f,p){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],u[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,p,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_]*p[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function A0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==Tn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const D=R===bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Jn&&!D)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:h,maxAttributes:d,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:C,maxSamples:P}}function R0(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new di,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const m=f.length!==0||p||n!==0||r;return r=p,n=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,m){const g=f.clippingPlanes,_=f.clipIntersection,h=f.clipShadows,d=i.get(f);if(!r||g===null||g.length===0||s&&!h)s?u(null):l();else{const M=s?0:n,y=M*4;let S=d.clippingState||null;c.value=S,S=u(g,p,y,m);for(let C=0;C!==y;++C)S[C]=e[C];d.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,m,g){const _=f!==null?f.length:0;let h=null;if(_!==0){if(h=c.value,g!==!0||h===null){const d=m+_*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(h===null||h.length<d)&&(h=new Float32Array(d));for(let y=0,S=m;y!==_;++y,S+=4)a.copy(f[y]).applyMatrix4(M,o),a.normal.toArray(h,S),h[S+3]=a.constant}c.value=h,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,h}}function C0(i){let t=new WeakMap;function e(a,o){return o===Ro?a.mapping=Tr:o===Co&&(a.mapping=Ar),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ro||o===Co)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new yh(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",r),e(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const vr=4,El=[.125,.215,.35,.446,.526,.582],Ui=20,so=new If,wl=new Kt;let ao=null,oo=0,co=0,lo=!1;const Di=(1+Math.sqrt(5))/2,ur=1/Di,Tl=[new Y(-Di,ur,0),new Y(Di,ur,0),new Y(-ur,0,Di),new Y(ur,0,Di),new Y(0,Di,-ur),new Y(0,Di,ur),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],P0=new Y;class Al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:a=256,position:o=P0}=s;ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ao,oo,co),this._renderer.xr.enabled=lo,t.scissorTest=!1,ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tr||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ao=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:bs,format:Tn,colorSpace:Cr,depthBuffer:!1},r=Rl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rl(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L0(s)),this._blurMaterial=D0(s,t,e)}return r}_compileMaterial(t){const e=new De(this._lodPlanes[0],t);this._renderer.compile(e,so)}_sceneToCubeUV(t,e,n,r,s){const c=new an(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(wl),f.toneMapping=xi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const _=new Cn({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),h=new De(new Wi,_);let d=!1;const M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,d=!0):(_.color.copy(wl),d=!0);for(let y=0;y<6;y++){const S=y%3;S===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[y],s.y,s.z)):S===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[y]));const C=this._cubeSize;ea(r,S*C,y>2?C:0,C,C),f.setRenderTarget(r),d&&f.render(h,c),f.render(t,c)}h.geometry.dispose(),h.material.dispose(),f.toneMapping=m,f.autoClear=p,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Tr||t.mapping===Ar;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new De(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;ea(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,so)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Tl[(r-s-1)%Tl.length];this._blur(t,s-1,s,a,o)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new De(this._lodPlanes[r],l),p=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Ui-1),_=s/g,h=isFinite(s)?1+Math.floor(u*_):Ui;h>Ui&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Ui}`);const d=[];let M=0;for(let R=0;R<Ui;++R){const D=R/_,E=Math.exp(-D*D/2);d.push(E),R===0?M+=E:R<h&&(M+=2*E)}for(let R=0;R<d.length;R++)d[R]=d[R]/M;p.envMap.value=t.texture,p.samples.value=h,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;const S=this._sizeLods[r],C=3*S*(r>y-vr?r-y+vr:0),P=4*(this._cubeSize-S);ea(e,C,P,3*S,2*S),c.setRenderTarget(e),c.render(f,so)}}function L0(i){const t=[],e=[],n=[];let r=i;const s=i-vr+1+El.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>i-vr?c=El[a-i+vr-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,f=1+l,p=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,_=3,h=2,d=1,M=new Float32Array(_*g*m),y=new Float32Array(h*g*m),S=new Float32Array(d*g*m);for(let P=0;P<m;P++){const R=P%3*2/3-1,D=P>2?0:-1,E=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];M.set(E,_*g*P),y.set(p,h*g*P);const b=[P,P,P,P,P,P];S.set(b,d*g*P)}const C=new Qe;C.setAttribute("position",new _n(M,_)),C.setAttribute("uv",new _n(y,h)),C.setAttribute("faceIndex",new _n(S,d)),t.push(C),r>vr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rl(i,t,e){const n=new Hi(i,t,e);return n.texture.mapping=Ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ea(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function D0(i,t,e){const n=new Float32Array(Ui),r=new Y(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Cl(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Pl(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Dc(){return`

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
	`}function I0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ro||c===Co,u=c===Tr||c===Ar;if(l||u){let f=t.get(o);const p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Al(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return l&&m&&m.height>0||u&&m&&r(m)?(e===null&&(e=new Al(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function U0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&gs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function N0(i,t,e,n){const r={},s=new WeakMap;function a(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete r[p.id];const m=s.get(p);m&&(t.remove(m),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,e.memory.geometries++),p}function c(f){const p=f.attributes;for(const m in p)t.update(p[m],i.ARRAY_BUFFER)}function l(f){const p=[],m=f.index,g=f.attributes.position;let _=0;if(m!==null){const M=m.array;_=m.version;for(let y=0,S=M.length;y<S;y+=3){const C=M[y+0],P=M[y+1],R=M[y+2];p.push(C,P,P,R,R,C)}}else if(g!==void 0){const M=g.array;_=g.version;for(let y=0,S=M.length/3-1;y<S;y+=3){const C=y+0,P=y+1,R=y+2;p.push(C,P,P,R,R,C)}}else return;const h=new(vf(p)?bf:yf)(p,1);h.version=_;const d=s.get(f);d&&t.remove(d),s.set(f,h)}function u(f){const p=s.get(f);if(p){const m=f.index;m!==null&&p.version<m.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function F0(i,t,e){let n;function r(p){n=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function c(p,m){i.drawElements(n,m,s,p*a),e.update(m,n,1)}function l(p,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,p*a,g),e.update(m,n,g))}function u(p,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,p,0,g);let h=0;for(let d=0;d<g;d++)h+=m[d];e.update(h,n,1)}function f(p,m,g,_){if(g===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<p.length;d++)l(p[d]/a,m[d],_[d]);else{h.multiDrawElementsInstancedWEBGL(n,m,0,s,p,0,_,0,g);let d=0;for(let M=0;M<g;M++)d+=m[M]*_[M];e.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function O0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function B0(i,t,e){const n=new WeakMap,r=new oe;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let p=n.get(o);if(p===void 0||p.count!==f){let b=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var m=b;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,h=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),h===!0&&(S=3);let C=o.attributes.position.count*S,P=1;C>t.maxTextureSize&&(P=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const R=new Float32Array(C*P*4*f),D=new xf(R,C,P,f);D.type=Jn,D.needsUpdate=!0;const E=S*4;for(let N=0;N<f;N++){const F=d[N],q=M[N],st=y[N],j=C*P*4*N;for(let Z=0;Z<F.count;Z++){const at=Z*E;g===!0&&(r.fromBufferAttribute(F,Z),R[j+at+0]=r.x,R[j+at+1]=r.y,R[j+at+2]=r.z,R[j+at+3]=0),_===!0&&(r.fromBufferAttribute(q,Z),R[j+at+4]=r.x,R[j+at+5]=r.y,R[j+at+6]=r.z,R[j+at+7]=0),h===!0&&(r.fromBufferAttribute(st,Z),R[j+at+8]=r.x,R[j+at+9]=r.y,R[j+at+10]=r.z,R[j+at+11]=st.itemSize===4?r.w:1)}}p={count:f,texture:D,size:new qt(C,P)},n.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let h=0;h<l.length;h++)g+=l[h];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function z0(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return f}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}const Nf=new Ve,Ll=new Cf(1,1),Ff=new xf,Of=new sh,Bf=new Tf,Dl=[],Il=[],Ul=new Float32Array(16),Nl=new Float32Array(9),Fl=new Float32Array(4);function Or(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Dl[r];if(s===void 0&&(s=new Float32Array(r),Dl[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ta(i,t){let e=Il[t];e===void 0&&(e=new Int32Array(t),Il[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function k0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function H0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function V0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function G0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function W0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Fl.set(n),i.uniformMatrix2fv(this.addr,!1,Fl),Ae(e,n)}}function X0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Nl.set(n),i.uniformMatrix3fv(this.addr,!1,Nl),Ae(e,n)}}function q0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Ul.set(n),i.uniformMatrix4fv(this.addr,!1,Ul),Ae(e,n)}}function Y0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function K0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function Q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function eg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ll.compareFunction=_f,s=Ll):s=Nf,e.setTexture2D(t||s,r)}function ng(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Of,r)}function ig(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Bf,r)}function rg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Ff,r)}function sg(i){switch(i){case 5126:return k0;case 35664:return H0;case 35665:return V0;case 35666:return G0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return j0;case 35668:case 35672:return Z0;case 35669:case 35673:return $0;case 5125:return K0;case 36294:return J0;case 36295:return Q0;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return rg}}function ag(i,t){i.uniform1fv(this.addr,t)}function og(i,t){const e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function cg(i,t){const e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function lg(i,t){const e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function fg(i,t){const e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ug(i,t){const e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dg(i,t){const e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hg(i,t){i.uniform1iv(this.addr,t)}function pg(i,t){i.uniform2iv(this.addr,t)}function mg(i,t){i.uniform3iv(this.addr,t)}function gg(i,t){i.uniform4iv(this.addr,t)}function _g(i,t){i.uniform1uiv(this.addr,t)}function vg(i,t){i.uniform2uiv(this.addr,t)}function xg(i,t){i.uniform3uiv(this.addr,t)}function Mg(i,t){i.uniform4uiv(this.addr,t)}function Sg(i,t,e){const n=this.cache,r=t.length,s=Ta(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),Ae(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Nf,s[a])}function yg(i,t,e){const n=this.cache,r=t.length,s=Ta(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),Ae(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Of,s[a])}function bg(i,t,e){const n=this.cache,r=t.length,s=Ta(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),Ae(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Bf,s[a])}function Eg(i,t,e){const n=this.cache,r=t.length,s=Ta(e,r);Te(n,s)||(i.uniform1iv(this.addr,s),Ae(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Ff,s[a])}function wg(i){switch(i){case 5126:return ag;case 35664:return og;case 35665:return cg;case 35666:return lg;case 35674:return fg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return hg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return vg;case 36295:return xg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Eg}}class Tg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sg(e.type)}}class Ag{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wg(e.type)}}class Rg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const fo=/(\w+)(\])?(\[|\.)?/g;function Ol(i,t){i.seq.push(t),i.map[t.id]=t}function Cg(i,t,e){const n=i.name,r=n.length;for(fo.lastIndex=0;;){const s=fo.exec(n),a=fo.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Ol(e,l===void 0?new Tg(o,i,t):new Ag(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Rg(o),Ol(e,f)),e=f}}}class ha{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Cg(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function Bl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Pg=37297;let Lg=0;function Dg(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const zl=new Zt;function Ig(i){ne._getMatrix(zl,ne.workingColorSpace,i);const t=`mat3( ${zl.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case _a:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Dg(i.getShaderSource(t),o)}else return s}function Ug(i,t){const e=Ig(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ng(i,t){let e;switch(t){case vd:e="Linear";break;case xd:e="Reinhard";break;case Md:e="Cineon";break;case Sd:e="ACESFilmic";break;case bd:e="AgX";break;case Ed:e="Neutral";break;case yd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const na=new Y;function Fg(){ne.getLuminanceCoefficients(na);const i=na.x.toFixed(4),t=na.y.toFixed(4),e=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ss).join(`
`)}function Bg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ss(i){return i!==""}function Hl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(kg,Vg)}const Hg=new Map;function Vg(i,t){let e=$t[t];if(e===void 0){const n=Hg.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oc(e)}const Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gl(i){return i.replace(Gg,Wg)}function Wg(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Xg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===af?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===of?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function qg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Tr:case Ar:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Yg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ar&&(t="ENVMAP_MODE_REFRACTION"),t}function jg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gc:t="ENVMAP_BLENDING_MULTIPLY";break;case gd:t="ENVMAP_BLENDING_MIX";break;case _d:t="ENVMAP_BLENDING_ADD";break}return t}function Zg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $g(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Xg(e),l=qg(e),u=Yg(e),f=jg(e),p=Zg(e),m=Og(e),g=Bg(s),_=r.createProgram();let h,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ss).join(`
`),h.length>0&&(h+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ss).join(`
`),d.length>0&&(d+=`
`)):(h=[Wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ss).join(`
`),d=[Wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?$t.tonemapping_pars_fragment:"",e.toneMapping!==xi?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Ug("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ss).join(`
`)),a=oc(a),a=Hl(a,e),a=Vl(a,e),o=oc(o),o=Hl(o,e),o=Vl(o,e),a=Gl(a),o=Gl(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,d=["#define varying in",e.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const y=M+h+a,S=M+d+o,C=Bl(r,r.VERTEX_SHADER,y),P=Bl(r,r.FRAGMENT_SHADER,S);r.attachShader(_,C),r.attachShader(_,P),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(N){if(i.debug.checkShaderErrors){const F=r.getProgramInfoLog(_)||"",q=r.getShaderInfoLog(C)||"",st=r.getShaderInfoLog(P)||"",j=F.trim(),Z=q.trim(),at=st.trim();let tt=!0,pt=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,C,P);else{const gt=kl(r,C,"vertex"),xt=kl(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+j+`
`+gt+`
`+xt)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(Z===""||at==="")&&(pt=!1);pt&&(N.diagnostics={runnable:tt,programLog:j,vertexShader:{log:Z,prefix:h},fragmentShader:{log:at,prefix:d}})}r.deleteShader(C),r.deleteShader(P),D=new ha(r,_),E=zg(r,_)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(_,Pg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=P,this}let Kg=0;class Jg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Qg(t),e.set(t,n)),n}}class Qg{constructor(t){this.id=Kg++,this.code=t,this.usedTimes=0}}function t1(i,t,e,n,r,s,a){const o=new Ac,c=new Jg,l=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures;let m=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function h(E,b,N,F,q){const st=F.fog,j=q.geometry,Z=E.isMeshStandardMaterial?F.environment:null,at=(E.isMeshStandardMaterial?e:t).get(E.envMap||Z),tt=at&&at.mapping===Ea?at.image.height:null,pt=g[E.type];E.precision!==null&&(m=r.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const gt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,xt=gt!==void 0?gt.length:0;let Pt=0;j.morphAttributes.position!==void 0&&(Pt=1),j.morphAttributes.normal!==void 0&&(Pt=2),j.morphAttributes.color!==void 0&&(Pt=3);let Dt,Mt,V,L;if(pt){const ie=In[pt];Dt=ie.vertexShader,Mt=ie.fragmentShader}else Dt=E.vertexShader,Mt=E.fragmentShader,c.update(E),V=c.getVertexShaderID(E),L=c.getFragmentShaderID(E);const U=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),I=q.isInstancedMesh===!0,G=q.isBatchedMesh===!0,k=!!E.map,w=!!E.matcap,v=!!at,B=!!E.aoMap,H=!!E.lightMap,K=!!E.bumpMap,it=!!E.normalMap,ft=!!E.displacementMap,O=!!E.emissiveMap,rt=!!E.metalnessMap,ct=!!E.roughnessMap,ht=E.anisotropy>0,T=E.clearcoat>0,x=E.dispersion>0,W=E.iridescence>0,$=E.sheen>0,ot=E.transmission>0,z=ht&&!!E.anisotropyMap,Q=T&&!!E.clearcoatMap,lt=T&&!!E.clearcoatNormalMap,vt=T&&!!E.clearcoatRoughnessMap,yt=W&&!!E.iridescenceMap,mt=W&&!!E.iridescenceThicknessMap,Tt=$&&!!E.sheenColorMap,zt=$&&!!E.sheenRoughnessMap,Ft=!!E.specularMap,At=!!E.specularColorMap,Ht=!!E.specularIntensityMap,X=ot&&!!E.transmissionMap,bt=ot&&!!E.thicknessMap,wt=!!E.gradientMap,Lt=!!E.alphaMap,St=E.alphaTest>0,_t=!!E.alphaHash,Nt=!!E.extensions;let Yt=xi;E.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Yt=i.toneMapping);const le={shaderID:pt,shaderType:E.type,shaderName:E.name,vertexShader:Dt,fragmentShader:Mt,defines:E.defines,customVertexShaderID:V,customFragmentShaderID:L,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:G,batchingColor:G&&q._colorsTexture!==null,instancing:I,instancingColor:I&&q.instanceColor!==null,instancingMorph:I&&q.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Cr,alphaToCoverage:!!E.alphaToCoverage,map:k,matcap:w,envMap:v,envMapMode:v&&at.mapping,envMapCubeUVHeight:tt,aoMap:B,lightMap:H,bumpMap:K,normalMap:it,displacementMap:p&&ft,emissiveMap:O,normalMapObjectSpace:it&&E.normalMapType===Rd,normalMapTangentSpace:it&&E.normalMapType===bc,metalnessMap:rt,roughnessMap:ct,anisotropy:ht,anisotropyMap:z,clearcoat:T,clearcoatMap:Q,clearcoatNormalMap:lt,clearcoatRoughnessMap:vt,dispersion:x,iridescence:W,iridescenceMap:yt,iridescenceThicknessMap:mt,sheen:$,sheenColorMap:Tt,sheenRoughnessMap:zt,specularMap:Ft,specularColorMap:At,specularIntensityMap:Ht,transmission:ot,transmissionMap:X,thicknessMap:bt,gradientMap:wt,opaque:E.transparent===!1&&E.blending===Mr&&E.alphaToCoverage===!1,alphaMap:Lt,alphaTest:St,alphaHash:_t,combine:E.combine,mapUv:k&&_(E.map.channel),aoMapUv:B&&_(E.aoMap.channel),lightMapUv:H&&_(E.lightMap.channel),bumpMapUv:K&&_(E.bumpMap.channel),normalMapUv:it&&_(E.normalMap.channel),displacementMapUv:ft&&_(E.displacementMap.channel),emissiveMapUv:O&&_(E.emissiveMap.channel),metalnessMapUv:rt&&_(E.metalnessMap.channel),roughnessMapUv:ct&&_(E.roughnessMap.channel),anisotropyMapUv:z&&_(E.anisotropyMap.channel),clearcoatMapUv:Q&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:lt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:vt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:zt&&_(E.sheenRoughnessMap.channel),specularMapUv:Ft&&_(E.specularMap.channel),specularColorMapUv:At&&_(E.specularColorMap.channel),specularIntensityMapUv:Ht&&_(E.specularIntensityMap.channel),transmissionMapUv:X&&_(E.transmissionMap.channel),thicknessMapUv:bt&&_(E.thicknessMap.channel),alphaMapUv:Lt&&_(E.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(it||ht),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!j.attributes.uv&&(k||Lt),fog:!!st,useFog:E.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:nt,skinning:q.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Pt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:k&&E.map.isVideoTexture===!0&&ne.getTransfer(E.map.colorSpace)===ae,decodeVideoTextureEmissive:O&&E.emissiveMap.isVideoTexture===!0&&ne.getTransfer(E.emissiveMap.colorSpace)===ae,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===mn,flipSided:E.side===Je,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Nt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&E.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function d(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const N in E.defines)b.push(N),b.push(E.defines[N]);return E.isRawShaderMaterial===!1&&(M(b,E),y(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function M(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function y(E,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),E.push(o.mask)}function S(E){const b=g[E.type];let N;if(b){const F=In[b];N=vh.clone(F.uniforms)}else N=E.uniforms;return N}function C(E,b){let N;for(let F=0,q=u.length;F<q;F++){const st=u[F];if(st.cacheKey===b){N=st,++N.usedTimes;break}}return N===void 0&&(N=new $g(i,b,E,s),u.push(N)),N}function P(E){if(--E.usedTimes===0){const b=u.indexOf(E);u[b]=u[u.length-1],u.pop(),E.destroy()}}function R(E){c.remove(E)}function D(){c.dispose()}return{getParameters:h,getProgramCacheKey:d,getUniforms:S,acquireProgram:C,releaseProgram:P,releaseShaderCache:R,programs:u,dispose:D}}function e1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function n1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Xl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ql(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(f,p,m,g,_,h){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:h},i[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=m,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=_,d.group=h),t++,d}function o(f,p,m,g,_,h){const d=a(f,p,m,g,_,h);m.transmission>0?n.push(d):m.transparent===!0?r.push(d):e.push(d)}function c(f,p,m,g,_,h){const d=a(f,p,m,g,_,h);m.transmission>0?n.unshift(d):m.transparent===!0?r.unshift(d):e.unshift(d)}function l(f,p){e.length>1&&e.sort(f||n1),n.length>1&&n.sort(p||Xl),r.length>1&&r.sort(p||Xl)}function u(){for(let f=t,p=i.length;f<p;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function i1(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new ql,i.set(n,[a])):r>=s.length?(a=new ql,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function r1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Y,color:new Kt};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function s1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let a1=0;function o1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c1(i){const t=new r1,e=s1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Y);const r=new Y,s=new he,a=new he;function o(l){let u=0,f=0,p=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,g=0,_=0,h=0,d=0,M=0,y=0,S=0,C=0,P=0,R=0;l.sort(o1);for(let E=0,b=l.length;E<b;E++){const N=l[E],F=N.color,q=N.intensity,st=N.distance,j=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=F.r*q,f+=F.g*q,p+=F.b*q;else if(N.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(N.sh.coefficients[Z],q);R++}else if(N.isDirectionalLight){const Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const at=N.shadow,tt=e.get(N);tt.shadowIntensity=at.intensity,tt.shadowBias=at.bias,tt.shadowNormalBias=at.normalBias,tt.shadowRadius=at.radius,tt.shadowMapSize=at.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=N.shadow.matrix,M++}n.directional[m]=Z,m++}else if(N.isSpotLight){const Z=t.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(F).multiplyScalar(q),Z.distance=st,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,n.spot[_]=Z;const at=N.shadow;if(N.map&&(n.spotLightMap[C]=N.map,C++,at.updateMatrices(N),N.castShadow&&P++),n.spotLightMatrix[_]=at.matrix,N.castShadow){const tt=e.get(N);tt.shadowIntensity=at.intensity,tt.shadowBias=at.bias,tt.shadowNormalBias=at.normalBias,tt.shadowRadius=at.radius,tt.shadowMapSize=at.mapSize,n.spotShadow[_]=tt,n.spotShadowMap[_]=j,S++}_++}else if(N.isRectAreaLight){const Z=t.get(N);Z.color.copy(F).multiplyScalar(q),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),n.rectArea[h]=Z,h++}else if(N.isPointLight){const Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){const at=N.shadow,tt=e.get(N);tt.shadowIntensity=at.intensity,tt.shadowBias=at.bias,tt.shadowNormalBias=at.normalBias,tt.shadowRadius=at.radius,tt.shadowMapSize=at.mapSize,tt.shadowCameraNear=at.camera.near,tt.shadowCameraFar=at.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=N.shadow.matrix,y++}n.point[g]=Z,g++}else if(N.isHemisphereLight){const Z=t.get(N);Z.skyColor.copy(N.color).multiplyScalar(q),Z.groundColor.copy(N.groundColor).multiplyScalar(q),n.hemi[d]=Z,d++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;const D=n.hash;(D.directionalLength!==m||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==h||D.hemiLength!==d||D.numDirectionalShadows!==M||D.numPointShadows!==y||D.numSpotShadows!==S||D.numSpotMaps!==C||D.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=h,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=S+C-P,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,D.directionalLength=m,D.pointLength=g,D.spotLength=_,D.rectAreaLength=h,D.hemiLength=d,D.numDirectionalShadows=M,D.numPointShadows=y,D.numSpotShadows=S,D.numSpotMaps=C,D.numLightProbes=R,n.version=a1++)}function c(l,u){let f=0,p=0,m=0,g=0,_=0;const h=u.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){const y=l[d];if(y.isDirectionalLight){const S=n.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(h),f++}else if(y.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(h),S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(h),m++}else if(y.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(h),a.identity(),s.copy(y.matrixWorld),s.premultiply(h),a.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const S=n.point[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(h),p++}else if(y.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(h),_++}}}return{setup:o,setupView:c,state:n}}function Yl(i){const t=new c1(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function l1(i){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new Yl(i),t.set(r,[o])):s>=a.length?(o=new Yl(i),a.push(o)):o=a[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const f1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u1=`uniform sampler2D shadow_pass;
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
}`;function d1(i,t,e){let n=new Rc;const r=new qt,s=new qt,a=new oe,o=new Lh({depthPacking:Ad}),c=new Dh,l={},u=e.maxTextureSize,f={[Mi]:Je,[Je]:Mi,[mn]:mn},p=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:f1,fragmentShader:u1}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const g=new Qe;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new De(g,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=af;let d=this.type;this.render=function(P,R,D){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||P.length===0)return;const E=i.getRenderTarget(),b=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(vi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const q=d!==Kn&&this.type===Kn,st=d===Kn&&this.type!==Kn;for(let j=0,Z=P.length;j<Z;j++){const at=P[j],tt=at.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;r.copy(tt.mapSize);const pt=tt.getFrameExtents();if(r.multiply(pt),s.copy(tt.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/pt.x),r.x=s.x*pt.x,tt.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/pt.y),r.y=s.y*pt.y,tt.mapSize.y=s.y)),tt.map===null||q===!0||st===!0){const xt=this.type!==Kn?{minFilter:An,magFilter:An}:{};tt.map!==null&&tt.map.dispose(),tt.map=new Hi(r.x,r.y,xt),tt.map.texture.name=at.name+".shadowMap",tt.camera.updateProjectionMatrix()}i.setRenderTarget(tt.map),i.clear();const gt=tt.getViewportCount();for(let xt=0;xt<gt;xt++){const Pt=tt.getViewport(xt);a.set(s.x*Pt.x,s.y*Pt.y,s.x*Pt.z,s.y*Pt.w),F.viewport(a),tt.updateMatrices(at,xt),n=tt.getFrustum(),S(R,D,tt.camera,at,this.type)}tt.isPointLightShadow!==!0&&this.type===Kn&&M(tt,D),tt.needsUpdate=!1}d=this.type,h.needsUpdate=!1,i.setRenderTarget(E,b,N)};function M(P,R){const D=t.update(_);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Hi(r.x,r.y)),p.uniforms.shadow_pass.value=P.map.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(R,null,D,p,_,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(R,null,D,m,_,null)}function y(P,R,D,E){let b=null;const N=D.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(N!==void 0)b=N;else if(b=D.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const F=b.uuid,q=R.uuid;let st=l[F];st===void 0&&(st={},l[F]=st);let j=st[q];j===void 0&&(j=b.clone(),st[q]=j,R.addEventListener("dispose",C)),b=j}if(b.visible=R.visible,b.wireframe=R.wireframe,E===Kn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:f[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=i.properties.get(b);F.light=D}return b}function S(P,R,D,E,b){if(P.visible===!1)return;if(P.layers.test(R.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===Kn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,P.matrixWorld);const q=t.update(P),st=P.material;if(Array.isArray(st)){const j=q.groups;for(let Z=0,at=j.length;Z<at;Z++){const tt=j[Z],pt=st[tt.materialIndex];if(pt&&pt.visible){const gt=y(P,pt,E,b);P.onBeforeShadow(i,P,R,D,q,gt,tt),i.renderBufferDirect(D,null,q,gt,P,tt),P.onAfterShadow(i,P,R,D,q,gt,tt)}}}else if(st.visible){const j=y(P,st,E,b);P.onBeforeShadow(i,P,R,D,q,j,null),i.renderBufferDirect(D,null,q,j,P,null),P.onAfterShadow(i,P,R,D,q,j,null)}}const F=P.children;for(let q=0,st=F.length;q<st;q++)S(F[q],R,D,E,b)}function C(P){P.target.removeEventListener("dispose",C);for(const D in l){const E=l[D],b=P.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}const h1={[So]:yo,[bo]:To,[Eo]:Ao,[wr]:wo,[yo]:So,[To]:bo,[Ao]:Eo,[wo]:wr};function p1(i,t){function e(){let X=!1;const bt=new oe;let wt=null;const Lt=new oe(0,0,0,0);return{setMask:function(St){wt!==St&&!X&&(i.colorMask(St,St,St,St),wt=St)},setLocked:function(St){X=St},setClear:function(St,_t,Nt,Yt,le){le===!0&&(St*=Yt,_t*=Yt,Nt*=Yt),bt.set(St,_t,Nt,Yt),Lt.equals(bt)===!1&&(i.clearColor(St,_t,Nt,Yt),Lt.copy(bt))},reset:function(){X=!1,wt=null,Lt.set(-1,0,0,0)}}}function n(){let X=!1,bt=!1,wt=null,Lt=null,St=null;return{setReversed:function(_t){if(bt!==_t){const Nt=t.get("EXT_clip_control");_t?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),bt=_t;const Yt=St;St=null,this.setClear(Yt)}},getReversed:function(){return bt},setTest:function(_t){_t?U(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(_t){wt!==_t&&!X&&(i.depthMask(_t),wt=_t)},setFunc:function(_t){if(bt&&(_t=h1[_t]),Lt!==_t){switch(_t){case So:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case bo:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Eo:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case Ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=_t}},setLocked:function(_t){X=_t},setClear:function(_t){St!==_t&&(bt&&(_t=1-_t),i.clearDepth(_t),St=_t)},reset:function(){X=!1,wt=null,Lt=null,St=null,bt=!1}}}function r(){let X=!1,bt=null,wt=null,Lt=null,St=null,_t=null,Nt=null,Yt=null,le=null;return{setTest:function(ie){X||(ie?U(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(ie){bt!==ie&&!X&&(i.stencilMask(ie),bt=ie)},setFunc:function(ie,Hn,Pn){(wt!==ie||Lt!==Hn||St!==Pn)&&(i.stencilFunc(ie,Hn,Pn),wt=ie,Lt=Hn,St=Pn)},setOp:function(ie,Hn,Pn){(_t!==ie||Nt!==Hn||Yt!==Pn)&&(i.stencilOp(ie,Hn,Pn),_t=ie,Nt=Hn,Yt=Pn)},setLocked:function(ie){X=ie},setClear:function(ie){le!==ie&&(i.clearStencil(ie),le=ie)},reset:function(){X=!1,bt=null,wt=null,Lt=null,St=null,_t=null,Nt=null,Yt=null,le=null}}}const s=new e,a=new n,o=new r,c=new WeakMap,l=new WeakMap;let u={},f={},p=new WeakMap,m=[],g=null,_=!1,h=null,d=null,M=null,y=null,S=null,C=null,P=null,R=new Kt(0,0,0),D=0,E=!1,b=null,N=null,F=null,q=null,st=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,at=0;const tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Z=at>=1):tt.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Z=at>=2);let pt=null,gt={};const xt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Dt=new oe().fromArray(xt),Mt=new oe().fromArray(Pt);function V(X,bt,wt,Lt){const St=new Uint8Array(4),_t=i.createTexture();i.bindTexture(X,_t),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<wt;Nt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(bt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return _t}const L={};L[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),L[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),L[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(i.DEPTH_TEST),a.setFunc(wr),K(!1),it(Xc),U(i.CULL_FACE),B(vi);function U(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function nt(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function I(X,bt){return f[X]!==bt?(i.bindFramebuffer(X,bt),f[X]=bt,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=bt),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function G(X,bt){let wt=m,Lt=!1;if(X){wt=p.get(bt),wt===void 0&&(wt=[],p.set(bt,wt));const St=X.textures;if(wt.length!==St.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Nt=St.length;_t<Nt;_t++)wt[_t]=i.COLOR_ATTACHMENT0+_t;wt.length=St.length,Lt=!0}}else wt[0]!==i.BACK&&(wt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(wt)}function k(X){return g!==X?(i.useProgram(X),g=X,!0):!1}const w={[Ii]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};w[ed]=i.MIN,w[nd]=i.MAX;const v={[id]:i.ZERO,[rd]:i.ONE,[sd]:i.SRC_COLOR,[xo]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[ld]:i.DST_COLOR,[od]:i.DST_ALPHA,[ad]:i.ONE_MINUS_SRC_COLOR,[Mo]:i.ONE_MINUS_SRC_ALPHA,[fd]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[dd]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function B(X,bt,wt,Lt,St,_t,Nt,Yt,le,ie){if(X===vi){_===!0&&(nt(i.BLEND),_=!1);return}if(_===!1&&(U(i.BLEND),_=!0),X!==Ju){if(X!==h||ie!==E){if((d!==Ii||S!==Ii)&&(i.blendEquation(i.FUNC_ADD),d=Ii,S=Ii),ie)switch(X){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFunc(i.ONE,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}M=null,y=null,C=null,P=null,R.set(0,0,0),D=0,h=X,E=ie}return}St=St||bt,_t=_t||wt,Nt=Nt||Lt,(bt!==d||St!==S)&&(i.blendEquationSeparate(w[bt],w[St]),d=bt,S=St),(wt!==M||Lt!==y||_t!==C||Nt!==P)&&(i.blendFuncSeparate(v[wt],v[Lt],v[_t],v[Nt]),M=wt,y=Lt,C=_t,P=Nt),(Yt.equals(R)===!1||le!==D)&&(i.blendColor(Yt.r,Yt.g,Yt.b,le),R.copy(Yt),D=le),h=X,E=!1}function H(X,bt){X.side===mn?nt(i.CULL_FACE):U(i.CULL_FACE);let wt=X.side===Je;bt&&(wt=!wt),K(wt),X.blending===Mr&&X.transparent===!1?B(vi):B(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),s.setMask(X.colorWrite);const Lt=X.stencilWrite;o.setTest(Lt),Lt&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),O(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?U(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(X){b!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),b=X)}function it(X){X!==$u?(U(i.CULL_FACE),X!==N&&(X===Xc?i.cullFace(i.BACK):X===Ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),N=X}function ft(X){X!==F&&(Z&&i.lineWidth(X),F=X)}function O(X,bt,wt){X?(U(i.POLYGON_OFFSET_FILL),(q!==bt||st!==wt)&&(i.polygonOffset(bt,wt),q=bt,st=wt)):nt(i.POLYGON_OFFSET_FILL)}function rt(X){X?U(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function ct(X){X===void 0&&(X=i.TEXTURE0+j-1),pt!==X&&(i.activeTexture(X),pt=X)}function ht(X,bt,wt){wt===void 0&&(pt===null?wt=i.TEXTURE0+j-1:wt=pt);let Lt=gt[wt];Lt===void 0&&(Lt={type:void 0,texture:void 0},gt[wt]=Lt),(Lt.type!==X||Lt.texture!==bt)&&(pt!==wt&&(i.activeTexture(wt),pt=wt),i.bindTexture(X,bt||L[X]),Lt.type=X,Lt.texture=bt)}function T(){const X=gt[pt];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function z(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function lt(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function vt(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Tt(X){Dt.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Dt.copy(X))}function zt(X){Mt.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),Mt.copy(X))}function Ft(X,bt){let wt=l.get(bt);wt===void 0&&(wt=new WeakMap,l.set(bt,wt));let Lt=wt.get(X);Lt===void 0&&(Lt=i.getUniformBlockIndex(bt,X.name),wt.set(X,Lt))}function At(X,bt){const Lt=l.get(bt).get(X);c.get(bt)!==Lt&&(i.uniformBlockBinding(bt,Lt,X.__bindingPointIndex),c.set(bt,Lt))}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},pt=null,gt={},f={},p=new WeakMap,m=[],g=null,_=!1,h=null,d=null,M=null,y=null,S=null,C=null,P=null,R=new Kt(0,0,0),D=0,E=!1,b=null,N=null,F=null,q=null,st=null,Dt.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:U,disable:nt,bindFramebuffer:I,drawBuffers:G,useProgram:k,setBlending:B,setMaterial:H,setFlipSided:K,setCullFace:it,setLineWidth:ft,setPolygonOffset:O,setScissorTest:rt,activeTexture:ct,bindTexture:ht,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:W,texImage2D:yt,texImage3D:mt,updateUBOMapping:Ft,uniformBlockBinding:At,texStorage2D:lt,texStorage3D:vt,texSubImage2D:$,texSubImage3D:ot,compressedTexSubImage2D:z,compressedTexSubImage3D:Q,scissor:Tt,viewport:zt,reset:Ht}}function m1(i,t,e,n,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,u=new WeakMap;let f;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return m?new OffscreenCanvas(T,x):ms("canvas")}function _(T,x,W){let $=1;const ot=ht(T);if((ot.width>W||ot.height>W)&&($=W/Math.max(ot.width,ot.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const z=Math.floor($*ot.width),Q=Math.floor($*ot.height);f===void 0&&(f=g(z,Q));const lt=x?g(z,Q):f;return lt.width=z,lt.height=Q,lt.getContext("2d").drawImage(T,0,0,z,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+z+"x"+Q+")."),lt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),T;return T}function h(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,x,W,$,ot=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let z=x;if(x===i.RED&&(W===i.FLOAT&&(z=i.R32F),W===i.HALF_FLOAT&&(z=i.R16F),W===i.UNSIGNED_BYTE&&(z=i.R8)),x===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(z=i.R8UI),W===i.UNSIGNED_SHORT&&(z=i.R16UI),W===i.UNSIGNED_INT&&(z=i.R32UI),W===i.BYTE&&(z=i.R8I),W===i.SHORT&&(z=i.R16I),W===i.INT&&(z=i.R32I)),x===i.RG&&(W===i.FLOAT&&(z=i.RG32F),W===i.HALF_FLOAT&&(z=i.RG16F),W===i.UNSIGNED_BYTE&&(z=i.RG8)),x===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(z=i.RG8UI),W===i.UNSIGNED_SHORT&&(z=i.RG16UI),W===i.UNSIGNED_INT&&(z=i.RG32UI),W===i.BYTE&&(z=i.RG8I),W===i.SHORT&&(z=i.RG16I),W===i.INT&&(z=i.RG32I)),x===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(z=i.RGB8UI),W===i.UNSIGNED_SHORT&&(z=i.RGB16UI),W===i.UNSIGNED_INT&&(z=i.RGB32UI),W===i.BYTE&&(z=i.RGB8I),W===i.SHORT&&(z=i.RGB16I),W===i.INT&&(z=i.RGB32I)),x===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),W===i.UNSIGNED_INT&&(z=i.RGBA32UI),W===i.BYTE&&(z=i.RGBA8I),W===i.SHORT&&(z=i.RGBA16I),W===i.INT&&(z=i.RGBA32I)),x===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),x===i.RGBA){const Q=ot?_a:ne.getTransfer($);W===i.FLOAT&&(z=i.RGBA32F),W===i.HALF_FLOAT&&(z=i.RGBA16F),W===i.UNSIGNED_BYTE&&(z=Q===ae?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function S(T,x){let W;return T?x===null||x===ki||x===us?W=i.DEPTH24_STENCIL8:x===Jn?W=i.DEPTH32F_STENCIL8:x===fs&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ki||x===us?W=i.DEPTH_COMPONENT24:x===Jn?W=i.DEPTH_COMPONENT32F:x===fs&&(W=i.DEPTH_COMPONENT16),W}function C(T,x){return h(T)===!0||T.isFramebufferTexture&&T.minFilter!==An&&T.minFilter!==Nn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function P(T){const x=T.target;x.removeEventListener("dispose",P),D(x),x.isVideoTexture&&u.delete(x)}function R(T){const x=T.target;x.removeEventListener("dispose",R),b(x)}function D(T){const x=n.get(T);if(x.__webglInit===void 0)return;const W=T.source,$=p.get(W);if($){const ot=$[x.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&E(T),Object.keys($).length===0&&p.delete(W)}n.remove(T)}function E(T){const x=n.get(T);i.deleteTexture(x.__webglTexture);const W=T.source,$=p.get(W);delete $[x.__cacheKey],a.memory.textures--}function b(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let ot=0;ot<x.__webglFramebuffer[$].length;ot++)i.deleteFramebuffer(x.__webglFramebuffer[$][ot]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const W=T.textures;for(let $=0,ot=W.length;$<ot;$++){const z=n.get(W[$]);z.__webglTexture&&(i.deleteTexture(z.__webglTexture),a.memory.textures--),n.remove(W[$])}n.remove(T)}let N=0;function F(){N=0}function q(){const T=N;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),N+=1,T}function st(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function j(T,x){const W=n.get(T);if(T.isVideoTexture&&rt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&W.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(W,T,x);return}}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+x)}function Z(T,x){const W=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){L(W,T,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+x)}function at(T,x){const W=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){L(W,T,x);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+x)}function tt(T,x){const W=n.get(T);if(T.version>0&&W.__version!==T.version){U(W,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+x)}const pt={[Rr]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},gt={[An]:i.NEAREST,[wd]:i.NEAREST_MIPMAP_NEAREST,[Is]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},xt={[Cd]:i.NEVER,[Nd]:i.ALWAYS,[Pd]:i.LESS,[_f]:i.LEQUAL,[Ld]:i.EQUAL,[Ud]:i.GEQUAL,[Dd]:i.GREATER,[Id]:i.NOTEQUAL};function Pt(T,x){if(x.type===Jn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Nn||x.magFilter===Da||x.magFilter===Is||x.magFilter===Fi||x.minFilter===Nn||x.minFilter===Da||x.minFilter===Is||x.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,pt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,pt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,pt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,gt[x.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,gt[x.minFilter]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,xt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===An||x.minFilter!==Is&&x.minFilter!==Fi||x.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Dt(T,x){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",P));const $=x.source;let ot=p.get($);ot===void 0&&(ot={},p.set($,ot));const z=st(x);if(z!==T.__cacheKey){ot[z]===void 0&&(ot[z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ot[z].usedTimes++;const Q=ot[T.__cacheKey];Q!==void 0&&(ot[T.__cacheKey].usedTimes--,Q.usedTimes===0&&E(x)),T.__cacheKey=z,T.__webglTexture=ot[z].texture}return W}function Mt(T,x,W){return Math.floor(Math.floor(T/W)/x)}function V(T,x,W,$){const z=T.updateRanges;if(z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,W,$,x.data);else{z.sort((mt,Tt)=>mt.start-Tt.start);let Q=0;for(let mt=1;mt<z.length;mt++){const Tt=z[Q],zt=z[mt],Ft=Tt.start+Tt.count,At=Mt(zt.start,x.width,4),Ht=Mt(Tt.start,x.width,4);zt.start<=Ft+1&&At===Ht&&Mt(zt.start+zt.count-1,x.width,4)===At?Tt.count=Math.max(Tt.count,zt.start+zt.count-Tt.start):(++Q,z[Q]=zt)}z.length=Q+1;const lt=i.getParameter(i.UNPACK_ROW_LENGTH),vt=i.getParameter(i.UNPACK_SKIP_PIXELS),yt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let mt=0,Tt=z.length;mt<Tt;mt++){const zt=z[mt],Ft=Math.floor(zt.start/4),At=Math.ceil(zt.count/4),Ht=Ft%x.width,X=Math.floor(Ft/x.width),bt=At,wt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ht),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),e.texSubImage2D(i.TEXTURE_2D,0,Ht,X,bt,wt,W,$,x.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function L(T,x,W){let $=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=i.TEXTURE_3D);const ot=Dt(T,x),z=x.source;e.bindTexture($,T.__webglTexture,i.TEXTURE0+W);const Q=n.get(z);if(z.version!==Q.__version||ot===!0){e.activeTexture(i.TEXTURE0+W);const lt=ne.getPrimaries(ne.workingColorSpace),vt=x.colorSpace===pi?null:ne.getPrimaries(x.colorSpace),yt=x.colorSpace===pi||lt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let mt=_(x.image,!1,r.maxTextureSize);mt=ct(x,mt);const Tt=s.convert(x.format,x.colorSpace),zt=s.convert(x.type);let Ft=y(x.internalFormat,Tt,zt,x.colorSpace,x.isVideoTexture);Pt($,x);let At;const Ht=x.mipmaps,X=x.isVideoTexture!==!0,bt=Q.__version===void 0||ot===!0,wt=z.dataReady,Lt=C(x,mt);if(x.isDepthTexture)Ft=S(x.format===hs,x.type),bt&&(X?e.texStorage2D(i.TEXTURE_2D,1,Ft,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,mt.width,mt.height,0,Tt,zt,null));else if(x.isDataTexture)if(Ht.length>0){X&&bt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ft,Ht[0].width,Ht[0].height);for(let St=0,_t=Ht.length;St<_t;St++)At=Ht[St],X?wt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,At.width,At.height,Tt,zt,At.data):e.texImage2D(i.TEXTURE_2D,St,Ft,At.width,At.height,0,Tt,zt,At.data);x.generateMipmaps=!1}else X?(bt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ft,mt.width,mt.height),wt&&V(x,mt,Tt,zt)):e.texImage2D(i.TEXTURE_2D,0,Ft,mt.width,mt.height,0,Tt,zt,mt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){X&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ft,Ht[0].width,Ht[0].height,mt.depth);for(let St=0,_t=Ht.length;St<_t;St++)if(At=Ht[St],x.format!==Tn)if(Tt!==null)if(X){if(wt)if(x.layerUpdates.size>0){const Nt=bl(At.width,At.height,x.format,x.type);for(const Yt of x.layerUpdates){const le=At.data.subarray(Yt*Nt/At.data.BYTES_PER_ELEMENT,(Yt+1)*Nt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,Yt,At.width,At.height,1,Tt,le)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,At.width,At.height,mt.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,Ft,At.width,At.height,mt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,At.width,At.height,mt.depth,Tt,zt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,Ft,At.width,At.height,mt.depth,0,Tt,zt,At.data)}else{X&&bt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ft,Ht[0].width,Ht[0].height);for(let St=0,_t=Ht.length;St<_t;St++)At=Ht[St],x.format!==Tn?Tt!==null?X?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,St,Ft,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?wt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,At.width,At.height,Tt,zt,At.data):e.texImage2D(i.TEXTURE_2D,St,Ft,At.width,At.height,0,Tt,zt,At.data)}else if(x.isDataArrayTexture)if(X){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ft,mt.width,mt.height,mt.depth),wt)if(x.layerUpdates.size>0){const St=bl(mt.width,mt.height,x.format,x.type);for(const _t of x.layerUpdates){const Nt=mt.data.subarray(_t*St/mt.data.BYTES_PER_ELEMENT,(_t+1)*St/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,mt.width,mt.height,1,Tt,zt,Nt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Tt,zt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,mt.width,mt.height,mt.depth,0,Tt,zt,mt.data);else if(x.isData3DTexture)X?(bt&&e.texStorage3D(i.TEXTURE_3D,Lt,Ft,mt.width,mt.height,mt.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Tt,zt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,mt.width,mt.height,mt.depth,0,Tt,zt,mt.data);else if(x.isFramebufferTexture){if(bt)if(X)e.texStorage2D(i.TEXTURE_2D,Lt,Ft,mt.width,mt.height);else{let St=mt.width,_t=mt.height;for(let Nt=0;Nt<Lt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,Ft,St,_t,0,Tt,zt,null),St>>=1,_t>>=1}}else if(Ht.length>0){if(X&&bt){const St=ht(Ht[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Ft,St.width,St.height)}for(let St=0,_t=Ht.length;St<_t;St++)At=Ht[St],X?wt&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,Tt,zt,At):e.texImage2D(i.TEXTURE_2D,St,Ft,Tt,zt,At);x.generateMipmaps=!1}else if(X){if(bt){const St=ht(mt);e.texStorage2D(i.TEXTURE_2D,Lt,Ft,St.width,St.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,zt,mt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,Tt,zt,mt);h(x)&&d($),Q.__version=z.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function U(T,x,W){if(x.image.length!==6)return;const $=Dt(T,x),ot=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+W);const z=n.get(ot);if(ot.version!==z.__version||$===!0){e.activeTexture(i.TEXTURE0+W);const Q=ne.getPrimaries(ne.workingColorSpace),lt=x.colorSpace===pi?null:ne.getPrimaries(x.colorSpace),vt=x.colorSpace===pi||Q===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const yt=x.isCompressedTexture||x.image[0].isCompressedTexture,mt=x.image[0]&&x.image[0].isDataTexture,Tt=[];for(let _t=0;_t<6;_t++)!yt&&!mt?Tt[_t]=_(x.image[_t],!0,r.maxCubemapSize):Tt[_t]=mt?x.image[_t].image:x.image[_t],Tt[_t]=ct(x,Tt[_t]);const zt=Tt[0],Ft=s.convert(x.format,x.colorSpace),At=s.convert(x.type),Ht=y(x.internalFormat,Ft,At,x.colorSpace),X=x.isVideoTexture!==!0,bt=z.__version===void 0||$===!0,wt=ot.dataReady;let Lt=C(x,zt);Pt(i.TEXTURE_CUBE_MAP,x);let St;if(yt){X&&bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Ht,zt.width,zt.height);for(let _t=0;_t<6;_t++){St=Tt[_t].mipmaps;for(let Nt=0;Nt<St.length;Nt++){const Yt=St[Nt];x.format!==Tn?Ft!==null?X?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Nt,0,0,Yt.width,Yt.height,Ft,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Nt,Ht,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Nt,0,0,Yt.width,Yt.height,Ft,At,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Nt,Ht,Yt.width,Yt.height,0,Ft,At,Yt.data)}}}else{if(St=x.mipmaps,X&&bt){St.length>0&&Lt++;const _t=ht(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Ht,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(mt){X?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Tt[_t].width,Tt[_t].height,Ft,At,Tt[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Ht,Tt[_t].width,Tt[_t].height,0,Ft,At,Tt[_t].data);for(let Nt=0;Nt<St.length;Nt++){const le=St[Nt].image[_t].image;X?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Nt+1,0,0,le.width,le.height,Ft,At,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Nt+1,Ht,le.width,le.height,0,Ft,At,le.data)}}else{X?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Ft,At,Tt[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Ht,Ft,At,Tt[_t]);for(let Nt=0;Nt<St.length;Nt++){const Yt=St[Nt];X?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Nt+1,0,0,Ft,At,Yt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Nt+1,Ht,Ft,At,Yt.image[_t])}}}h(x)&&d(i.TEXTURE_CUBE_MAP),z.__version=ot.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function nt(T,x,W,$,ot,z){const Q=s.convert(W.format,W.colorSpace),lt=s.convert(W.type),vt=y(W.internalFormat,Q,lt,W.colorSpace),yt=n.get(x),mt=n.get(W);if(mt.__renderTarget=x,!yt.__hasExternalTextures){const Tt=Math.max(1,x.width>>z),zt=Math.max(1,x.height>>z);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,z,vt,Tt,zt,x.depth,0,Q,lt,null):e.texImage2D(ot,z,vt,Tt,zt,0,Q,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),O(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,ot,mt.__webglTexture,0,ft(x)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,ot,mt.__webglTexture,z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function I(T,x,W){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){const $=x.depthTexture,ot=$&&$.isDepthTexture?$.type:null,z=S(x.stencilBuffer,ot),Q=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=ft(x);O(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,z,x.width,x.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,z,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,T)}else{const $=x.textures;for(let ot=0;ot<$.length;ot++){const z=$[ot],Q=s.convert(z.format,z.colorSpace),lt=s.convert(z.type),vt=y(z.internalFormat,Q,lt,z.colorSpace),yt=ft(x);W&&O(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,vt,x.width,x.height):O(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,vt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,vt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function G(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(x.depthTexture);$.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j(x.depthTexture,0);const ot=$.__webglTexture,z=ft(x);if(x.depthTexture.format===ds)O(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(x.depthTexture.format===hs)O(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function k(T){const x=n.get(T),W=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){const ot=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",ot)};$.addEventListener("dispose",ot),x.__depthDisposeCallback=ot}x.__boundDepthTexture=$}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");const $=T.texture.mipmaps;$&&$.length>0?G(x.__webglFramebuffer[0],T):G(x.__webglFramebuffer,T)}else if(W){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=i.createRenderbuffer(),I(x.__webglDepthbuffer[$],T,!1);else{const ot=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=x.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,z)}}else{const $=T.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),I(x.__webglDepthbuffer,T,!1);else{const ot=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function w(T,x,W){const $=n.get(T);x!==void 0&&nt($.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&k(T)}function v(T){const x=T.texture,W=n.get(T),$=n.get(x);T.addEventListener("dispose",R);const ot=T.textures,z=T.isWebGLCubeRenderTarget===!0,Q=ot.length>1;if(Q||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=x.version,a.memory.textures++),z){W.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0){W.__webglFramebuffer[lt]=[];for(let vt=0;vt<x.mipmaps.length;vt++)W.__webglFramebuffer[lt][vt]=i.createFramebuffer()}else W.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){W.__webglFramebuffer=[];for(let lt=0;lt<x.mipmaps.length;lt++)W.__webglFramebuffer[lt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Q)for(let lt=0,vt=ot.length;lt<vt;lt++){const yt=n.get(ot[lt]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&O(T)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let lt=0;lt<ot.length;lt++){const vt=ot[lt];W.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[lt]);const yt=s.convert(vt.format,vt.colorSpace),mt=s.convert(vt.type),Tt=y(vt.internalFormat,yt,mt,vt.colorSpace,T.isXRRenderTarget===!0),zt=ft(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Tt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,W.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),I(W.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,x);for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)nt(W.__webglFramebuffer[lt][vt],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,vt);else nt(W.__webglFramebuffer[lt],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);h(x)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Q){for(let lt=0,vt=ot.length;lt<vt;lt++){const yt=ot[lt],mt=n.get(yt);let Tt=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Tt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,mt.__webglTexture),Pt(Tt,yt),nt(W.__webglFramebuffer,T,yt,i.COLOR_ATTACHMENT0+lt,Tt,0),h(yt)&&d(Tt)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(lt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),Pt(lt,x),x.mipmaps&&x.mipmaps.length>0)for(let vt=0;vt<x.mipmaps.length;vt++)nt(W.__webglFramebuffer[vt],T,x,i.COLOR_ATTACHMENT0,lt,vt);else nt(W.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,lt,0);h(x)&&d(lt),e.unbindTexture()}T.depthBuffer&&k(T)}function B(T){const x=T.textures;for(let W=0,$=x.length;W<$;W++){const ot=x[W];if(h(ot)){const z=M(T),Q=n.get(ot).__webglTexture;e.bindTexture(z,Q),d(z),e.unbindTexture()}}}const H=[],K=[];function it(T){if(T.samples>0){if(O(T)===!1){const x=T.textures,W=T.width,$=T.height;let ot=i.COLOR_BUFFER_BIT;const z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(T),lt=x.length>1;if(lt)for(let yt=0;yt<x.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer);const vt=T.texture.mipmaps;vt&&vt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let yt=0;yt<x.length;yt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[yt]);const mt=n.get(x[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,W,$,0,0,W,$,ot,i.NEAREST),c===!0&&(H.length=0,K.length=0,H.push(i.COLOR_ATTACHMENT0+yt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(H.push(z),K.push(z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let yt=0;yt<x.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[yt]);const mt=n.get(x[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ft(T){return Math.min(r.maxSamples,T.samples)}function O(T){const x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function rt(T){const x=a.render.frame;u.get(T)!==x&&(u.set(T,x),T.update())}function ct(T,x){const W=T.colorSpace,$=T.format,ot=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==Cr&&W!==pi&&(ne.getTransfer(W)===ae?($!==Tn||ot!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),x}function ht(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=F,this.setTexture2D=j,this.setTexture2DArray=Z,this.setTexture3D=at,this.setTextureCube=tt,this.rebindTextures=w,this.setupRenderTarget=v,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=k,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=O}function g1(i,t){function e(n,r=pi){let s;const a=ne.getTransfer(r);if(n===Bn)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lf)return i.BYTE;if(n===ff)return i.SHORT;if(n===fs)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===bs)return i.HALF_FLOAT;if(n===hf)return i.ALPHA;if(n===pf)return i.RGB;if(n===Tn)return i.RGBA;if(n===ds)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===mf)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===gf)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===la||n===fa||n===ua||n===da)if(a===ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===la)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===la)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Do||n===Io||n===Uo)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Lo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Fo||n===Oo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===No||n===Fo)return a===ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Oo)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bo||n===zo||n===ko||n===Ho||n===Vo||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===jo||n===Zo||n===$o||n===Ko)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Bo)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ko)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ho)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Go)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xo)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qo)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yo)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jo)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$o)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Qo||n===tc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Jo)return a===ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===nc||n===ic||n===rc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ec)return s.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const _1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v1=`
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

}`;class x1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Pf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ni({vertexShader:_1,fragmentShader:v1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M1 extends Nr{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,p=null,m=null,g=null;const _=typeof XRWebGLBinding<"u",h=new x1,d={},M=e.getContextAttributes();let y=null,S=null;const C=[],P=[],R=new qt;let D=null;const E=new an;E.viewport=new oe;const b=new an;b.viewport=new oe;const N=[E,b],F=new kh;let q=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let U=C[L];return U===void 0&&(U=new Qa,C[L]=U),U.getTargetRaySpace()},this.getControllerGrip=function(L){let U=C[L];return U===void 0&&(U=new Qa,C[L]=U),U.getGripSpace()},this.getHand=function(L){let U=C[L];return U===void 0&&(U=new Qa,C[L]=U),U.getHandSpace()};function j(L){const U=P.indexOf(L.inputSource);if(U===-1)return;const nt=C[U];nt!==void 0&&(nt.update(L.inputSource,L.frame,l||a),nt.dispatchEvent({type:L.type,data:L.inputSource}))}function Z(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",at);for(let L=0;L<C.length;L++){const U=P[L];U!==null&&(P[L]=null,C[L].disconnect(U))}q=null,st=null,h.reset();for(const L in d)delete d[L];t.setRenderTarget(y),m=null,p=null,f=null,r=null,S=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){s=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(L){if(r=L,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",at),M.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,I=null,G=null;M.depth&&(G=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=M.stencil?hs:ds,I=M.stencil?us:ki);const k={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(k),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new Hi(p.textureWidth,p.textureHeight,{format:Tn,type:Bn,depthTexture:new Cf(p.textureWidth,p.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const nt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,nt),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Hi(m.framebufferWidth,m.framebufferHeight,{format:Tn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),V.setContext(r),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function at(L){for(let U=0;U<L.removed.length;U++){const nt=L.removed[U],I=P.indexOf(nt);I>=0&&(P[I]=null,C[I].disconnect(nt))}for(let U=0;U<L.added.length;U++){const nt=L.added[U];let I=P.indexOf(nt);if(I===-1){for(let k=0;k<C.length;k++)if(k>=P.length){P.push(nt),I=k;break}else if(P[k]===null){P[k]=nt,I=k;break}if(I===-1)break}const G=C[I];G&&G.connect(nt)}}const tt=new Y,pt=new Y;function gt(L,U,nt){tt.setFromMatrixPosition(U.matrixWorld),pt.setFromMatrixPosition(nt.matrixWorld);const I=tt.distanceTo(pt),G=U.projectionMatrix.elements,k=nt.projectionMatrix.elements,w=G[14]/(G[10]-1),v=G[14]/(G[10]+1),B=(G[9]+1)/G[5],H=(G[9]-1)/G[5],K=(G[8]-1)/G[0],it=(k[8]+1)/k[0],ft=w*K,O=w*it,rt=I/(-K+it),ct=rt*-K;if(U.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(ct),L.translateZ(rt),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),G[10]===-1)L.projectionMatrix.copy(U.projectionMatrix),L.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{const ht=w+rt,T=v+rt,x=ft-ct,W=O+(I-ct),$=B*v/T*ht,ot=H*v/T*ht;L.projectionMatrix.makePerspective(x,W,$,ot,ht,T),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function xt(L,U){U===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(U.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(r===null)return;let U=L.near,nt=L.far;h.texture!==null&&(h.depthNear>0&&(U=h.depthNear),h.depthFar>0&&(nt=h.depthFar)),F.near=b.near=E.near=U,F.far=b.far=E.far=nt,(q!==F.near||st!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),q=F.near,st=F.far),F.layers.mask=L.layers.mask|6,E.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;const I=L.parent,G=F.cameras;xt(F,I);for(let k=0;k<G.length;k++)xt(G[k],I);G.length===2?gt(F,E,b):F.projectionMatrix.copy(E.projectionMatrix),Pt(L,F,I)};function Pt(L,U,nt){nt===null?L.matrix.copy(U.matrixWorld):(L.matrix.copy(nt.matrixWorld),L.matrix.invert(),L.matrix.multiply(U.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(U.projectionMatrix),L.projectionMatrixInverse.copy(U.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=ps*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(L){c=L,p!==null&&(p.fixedFoveation=L),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=L)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(F)},this.getCameraTexture=function(L){return d[L]};let Dt=null;function Mt(L,U){if(u=U.getViewerPose(l||a),g=U,u!==null){const nt=u.views;m!==null&&(t.setRenderTargetFramebuffer(S,m.framebuffer),t.setRenderTarget(S));let I=!1;nt.length!==F.cameras.length&&(F.cameras.length=0,I=!0);for(let v=0;v<nt.length;v++){const B=nt[v];let H=null;if(m!==null)H=m.getViewport(B);else{const it=f.getViewSubImage(p,B);H=it.viewport,v===0&&(t.setRenderTargetTextures(S,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(S))}let K=N[v];K===void 0&&(K=new an,K.layers.enable(v),K.viewport=new oe,N[v]=K),K.matrix.fromArray(B.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(B.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(H.x,H.y,H.width,H.height),v===0&&(F.matrix.copy(K.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),I===!0&&F.cameras.push(K)}const G=r.enabledFeatures;if(G&&G.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const v=f.getDepthInformation(nt[0]);v&&v.isValid&&v.texture&&h.init(v,r.renderState)}if(G&&G.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let v=0;v<nt.length;v++){const B=nt[v].camera;if(B){let H=d[B];H||(H=new Pf,d[B]=H);const K=f.getCameraImage(B);H.sourceTexture=K}}}}for(let nt=0;nt<C.length;nt++){const I=P[nt],G=C[nt];I!==null&&G!==void 0&&G.update(I,U,l||a)}Dt&&Dt(L,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),g=null}const V=new Uf;V.setAnimationLoop(Mt),this.setAnimationLoop=function(L){Dt=L},this.dispose=function(){}}}const Pi=new Rn,S1=new he;function y1(i,t){function e(h,d){h.matrixAutoUpdate===!0&&h.updateMatrix(),d.value.copy(h.matrix)}function n(h,d){d.color.getRGB(h.fogColor.value,Ef(i)),d.isFog?(h.fogNear.value=d.near,h.fogFar.value=d.far):d.isFogExp2&&(h.fogDensity.value=d.density)}function r(h,d,M,y,S){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(h,d):d.isMeshToonMaterial?(s(h,d),f(h,d)):d.isMeshPhongMaterial?(s(h,d),u(h,d)):d.isMeshStandardMaterial?(s(h,d),p(h,d),d.isMeshPhysicalMaterial&&m(h,d,S)):d.isMeshMatcapMaterial?(s(h,d),g(h,d)):d.isMeshDepthMaterial?s(h,d):d.isMeshDistanceMaterial?(s(h,d),_(h,d)):d.isMeshNormalMaterial?s(h,d):d.isLineBasicMaterial?(a(h,d),d.isLineDashedMaterial&&o(h,d)):d.isPointsMaterial?c(h,d,M,y):d.isSpriteMaterial?l(h,d):d.isShadowMaterial?(h.color.value.copy(d.color),h.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(h,d){h.opacity.value=d.opacity,d.color&&h.diffuse.value.copy(d.color),d.emissive&&h.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(h.map.value=d.map,e(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.bumpMap&&(h.bumpMap.value=d.bumpMap,e(d.bumpMap,h.bumpMapTransform),h.bumpScale.value=d.bumpScale,d.side===Je&&(h.bumpScale.value*=-1)),d.normalMap&&(h.normalMap.value=d.normalMap,e(d.normalMap,h.normalMapTransform),h.normalScale.value.copy(d.normalScale),d.side===Je&&h.normalScale.value.negate()),d.displacementMap&&(h.displacementMap.value=d.displacementMap,e(d.displacementMap,h.displacementMapTransform),h.displacementScale.value=d.displacementScale,h.displacementBias.value=d.displacementBias),d.emissiveMap&&(h.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,h.emissiveMapTransform)),d.specularMap&&(h.specularMap.value=d.specularMap,e(d.specularMap,h.specularMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest);const M=t.get(d),y=M.envMap,S=M.envMapRotation;y&&(h.envMap.value=y,Pi.copy(S),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(Pi)),h.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=d.reflectivity,h.ior.value=d.ior,h.refractionRatio.value=d.refractionRatio),d.lightMap&&(h.lightMap.value=d.lightMap,h.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,h.lightMapTransform)),d.aoMap&&(h.aoMap.value=d.aoMap,h.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,h.aoMapTransform))}function a(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,d.map&&(h.map.value=d.map,e(d.map,h.mapTransform))}function o(h,d){h.dashSize.value=d.dashSize,h.totalSize.value=d.dashSize+d.gapSize,h.scale.value=d.scale}function c(h,d,M,y){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.size.value=d.size*M,h.scale.value=y*.5,d.map&&(h.map.value=d.map,e(d.map,h.uvTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function l(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.rotation.value=d.rotation,d.map&&(h.map.value=d.map,e(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,e(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function u(h,d){h.specular.value.copy(d.specular),h.shininess.value=Math.max(d.shininess,1e-4)}function f(h,d){d.gradientMap&&(h.gradientMap.value=d.gradientMap)}function p(h,d){h.metalness.value=d.metalness,d.metalnessMap&&(h.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,h.metalnessMapTransform)),h.roughness.value=d.roughness,d.roughnessMap&&(h.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,h.roughnessMapTransform)),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)}function m(h,d,M){h.ior.value=d.ior,d.sheen>0&&(h.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),h.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(h.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,h.sheenColorMapTransform)),d.sheenRoughnessMap&&(h.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,h.sheenRoughnessMapTransform))),d.clearcoat>0&&(h.clearcoat.value=d.clearcoat,h.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(h.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,h.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(h.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Je&&h.clearcoatNormalScale.value.negate())),d.dispersion>0&&(h.dispersion.value=d.dispersion),d.iridescence>0&&(h.iridescence.value=d.iridescence,h.iridescenceIOR.value=d.iridescenceIOR,h.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(h.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,h.iridescenceMapTransform)),d.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),d.transmission>0&&(h.transmission.value=d.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(h.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,h.transmissionMapTransform)),h.thickness.value=d.thickness,d.thicknessMap&&(h.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=d.attenuationDistance,h.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(h.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(h.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=d.specularIntensity,h.specularColor.value.copy(d.specularColor),d.specularColorMap&&(h.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,h.specularColorMapTransform)),d.specularIntensityMap&&(h.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,h.specularIntensityMapTransform))}function g(h,d){d.matcap&&(h.matcap.value=d.matcap)}function _(h,d){const M=t.get(d).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function b1(i,t,e,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const S=y.program;n.uniformBlockBinding(M,S)}function l(M,y){let S=r[M.id];S===void 0&&(g(M),S=u(M),r[M.id]=S,M.addEventListener("dispose",h));const C=y.program;n.updateUBOMapping(M,C);const P=t.render.frame;s[M.id]!==P&&(p(M),s[M.id]=P)}function u(M){const y=f();M.__bindingPointIndex=y;const S=i.createBuffer(),C=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,C,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const y=r[M.id],S=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let P=0,R=S.length;P<R;P++){const D=Array.isArray(S[P])?S[P]:[S[P]];for(let E=0,b=D.length;E<b;E++){const N=D[E];if(m(N,P,E,C)===!0){const F=N.__offset,q=Array.isArray(N.value)?N.value:[N.value];let st=0;for(let j=0;j<q.length;j++){const Z=q[j],at=_(Z);typeof Z=="number"||typeof Z=="boolean"?(N.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,F+st,N.__data)):Z.isMatrix3?(N.__data[0]=Z.elements[0],N.__data[1]=Z.elements[1],N.__data[2]=Z.elements[2],N.__data[3]=0,N.__data[4]=Z.elements[3],N.__data[5]=Z.elements[4],N.__data[6]=Z.elements[5],N.__data[7]=0,N.__data[8]=Z.elements[6],N.__data[9]=Z.elements[7],N.__data[10]=Z.elements[8],N.__data[11]=0):(Z.toArray(N.__data,st),st+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,y,S,C){const P=M.value,R=y+"_"+S;if(C[R]===void 0)return typeof P=="number"||typeof P=="boolean"?C[R]=P:C[R]=P.clone(),!0;{const D=C[R];if(typeof P=="number"||typeof P=="boolean"){if(D!==P)return C[R]=P,!0}else if(D.equals(P)===!1)return D.copy(P),!0}return!1}function g(M){const y=M.uniforms;let S=0;const C=16;for(let R=0,D=y.length;R<D;R++){const E=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,N=E.length;b<N;b++){const F=E[b],q=Array.isArray(F.value)?F.value:[F.value];for(let st=0,j=q.length;st<j;st++){const Z=q[st],at=_(Z),tt=S%C,pt=tt%at.boundary,gt=tt+pt;S+=pt,gt!==0&&C-gt<at.storage&&(S+=C-gt),F.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=S,S+=at.storage}}}const P=S%C;return P>0&&(S+=C-P),M.__size=S,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function h(M){const y=M.target;y.removeEventListener("dispose",h);const S=a.indexOf(y.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:c,update:l,dispose:d}}class E1{constructor(t={}){const{canvas:e=Jd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let h=null,d=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let C=!1;this._outputColorSpace=Ze;let P=0,R=0,D=null,E=-1,b=null;const N=new oe,F=new oe;let q=null;const st=new Kt(0);let j=0,Z=e.width,at=e.height,tt=1,pt=null,gt=null;const xt=new oe(0,0,Z,at),Pt=new oe(0,0,Z,at);let Dt=!1;const Mt=new Rc;let V=!1,L=!1;const U=new he,nt=new Y,I=new oe,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let k=!1;function w(){return D===null?tt:1}let v=n;function B(A,J){return e.getContext(A,J)}try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mc}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",St,!1),v===null){const J="webgl2";if(v=B(J,A),v===null)throw B(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let H,K,it,ft,O,rt,ct,ht,T,x,W,$,ot,z,Q,lt,vt,yt,mt,Tt,zt,Ft,At,Ht;function X(){H=new U0(v),H.init(),Ft=new g1(v,H),K=new A0(v,H,t,Ft),it=new p1(v,H),K.reversedDepthBuffer&&p&&it.buffers.depth.setReversed(!0),ft=new O0(v),O=new e1,rt=new m1(v,H,it,O,K,Ft,ft),ct=new C0(S),ht=new I0(S),T=new Gh(v),At=new w0(v,T),x=new N0(v,T,ft,At),W=new z0(v,x,T,ft),mt=new B0(v,K,rt),lt=new R0(O),$=new t1(S,ct,ht,H,K,At,lt),ot=new y1(S,O),z=new i1,Q=new l1(H),yt=new E0(S,ct,ht,it,W,m,c),vt=new d1(S,W,K),Ht=new b1(v,ft,K,it),Tt=new T0(v,H,ft),zt=new F0(v,H,ft),ft.programs=$.programs,S.capabilities=K,S.extensions=H,S.properties=O,S.renderLists=z,S.shadowMap=vt,S.state=it,S.info=ft}X();const bt=new M1(S,v);this.xr=bt,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){const A=H.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=H.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(A){A!==void 0&&(tt=A,this.setSize(Z,at,!1))},this.getSize=function(A){return A.set(Z,at)},this.setSize=function(A,J,ut=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=A,at=J,e.width=Math.floor(A*tt),e.height=Math.floor(J*tt),ut===!0&&(e.style.width=A+"px",e.style.height=J+"px"),this.setViewport(0,0,A,J)},this.getDrawingBufferSize=function(A){return A.set(Z*tt,at*tt).floor()},this.setDrawingBufferSize=function(A,J,ut){Z=A,at=J,tt=ut,e.width=Math.floor(A*ut),e.height=Math.floor(J*ut),this.setViewport(0,0,A,J)},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(xt)},this.setViewport=function(A,J,ut,dt){A.isVector4?xt.set(A.x,A.y,A.z,A.w):xt.set(A,J,ut,dt),it.viewport(N.copy(xt).multiplyScalar(tt).round())},this.getScissor=function(A){return A.copy(Pt)},this.setScissor=function(A,J,ut,dt){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,J,ut,dt),it.scissor(F.copy(Pt).multiplyScalar(tt).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(A){it.setScissorTest(Dt=A)},this.setOpaqueSort=function(A){pt=A},this.setTransparentSort=function(A){gt=A},this.getClearColor=function(A){return A.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(A=!0,J=!0,ut=!0){let dt=0;if(A){let et=!1;if(D!==null){const Et=D.texture.format;et=Et===yc||Et===Sc||Et===Mc}if(et){const Et=D.texture.type,Ct=Et===Bn||Et===ki||Et===fs||Et===us||Et===vc||Et===xc,Ut=yt.getClearColor(),It=yt.getClearAlpha(),kt=Ut.r,Vt=Ut.g,Ot=Ut.b;Ct?(g[0]=kt,g[1]=Vt,g[2]=Ot,g[3]=It,v.clearBufferuiv(v.COLOR,0,g)):(_[0]=kt,_[1]=Vt,_[2]=Ot,_[3]=It,v.clearBufferiv(v.COLOR,0,_))}else dt|=v.COLOR_BUFFER_BIT}J&&(dt|=v.DEPTH_BUFFER_BIT),ut&&(dt|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),yt.dispose(),z.dispose(),Q.dispose(),O.dispose(),ct.dispose(),ht.dispose(),W.dispose(),At.dispose(),Ht.dispose(),$.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Pn),bt.removeEventListener("sessionend",Oc),bi.stop()};function wt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const A=ft.autoReset,J=vt.enabled,ut=vt.autoUpdate,dt=vt.needsUpdate,et=vt.type;X(),ft.autoReset=A,vt.enabled=J,vt.autoUpdate=ut,vt.needsUpdate=dt,vt.type=et}function St(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _t(A){const J=A.target;J.removeEventListener("dispose",_t),Nt(J)}function Nt(A){Yt(A),O.remove(A)}function Yt(A){const J=O.get(A).programs;J!==void 0&&(J.forEach(function(ut){$.releaseProgram(ut)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,J,ut,dt,et,Et){J===null&&(J=G);const Ct=et.isMesh&&et.matrixWorld.determinant()<0,Ut=Yf(A,J,ut,dt,et);it.setMaterial(dt,Ct);let It=ut.index,kt=1;if(dt.wireframe===!0){if(It=x.getWireframeAttribute(ut),It===void 0)return;kt=2}const Vt=ut.drawRange,Ot=ut.attributes.position;let Jt=Vt.start*kt,se=(Vt.start+Vt.count)*kt;Et!==null&&(Jt=Math.max(Jt,Et.start*kt),se=Math.min(se,(Et.start+Et.count)*kt)),It!==null?(Jt=Math.max(Jt,0),se=Math.min(se,It.count)):Ot!=null&&(Jt=Math.max(Jt,0),se=Math.min(se,Ot.count));const ve=se-Jt;if(ve<0||ve===1/0)return;At.setup(et,dt,Ut,ut,It);let fe,ce=Tt;if(It!==null&&(fe=T.get(It),ce=zt,ce.setIndex(fe)),et.isMesh)dt.wireframe===!0?(it.setLineWidth(dt.wireframeLinewidth*w()),ce.setMode(v.LINES)):ce.setMode(v.TRIANGLES);else if(et.isLine){let Bt=dt.linewidth;Bt===void 0&&(Bt=1),it.setLineWidth(Bt*w()),et.isLineSegments?ce.setMode(v.LINES):et.isLineLoop?ce.setMode(v.LINE_LOOP):ce.setMode(v.LINE_STRIP)}else et.isPoints?ce.setMode(v.POINTS):et.isSprite&&ce.setMode(v.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))ce.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const Bt=et._multiDrawStarts,pe=et._multiDrawCounts,te=et._multiDrawCount,tn=It?T.get(It).bytesPerElement:1,qi=O.get(dt).currentProgram.getUniforms();for(let en=0;en<te;en++)qi.setValue(v,"_gl_DrawID",en),ce.render(Bt[en]/tn,pe[en])}else if(et.isInstancedMesh)ce.renderInstances(Jt,ve,et.count);else if(ut.isInstancedBufferGeometry){const Bt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,pe=Math.min(ut.instanceCount,Bt);ce.renderInstances(Jt,ve,pe)}else ce.render(Jt,ve)};function le(A,J,ut){A.transparent===!0&&A.side===mn&&A.forceSinglePass===!1?(A.side=Je,A.needsUpdate=!0,Cs(A,J,ut),A.side=Mi,A.needsUpdate=!0,Cs(A,J,ut),A.side=mn):Cs(A,J,ut)}this.compile=function(A,J,ut=null){ut===null&&(ut=A),d=Q.get(ut),d.init(J),y.push(d),ut.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(d.pushLight(et),et.castShadow&&d.pushShadow(et))}),A!==ut&&A.traverseVisible(function(et){et.isLight&&et.layers.test(J.layers)&&(d.pushLight(et),et.castShadow&&d.pushShadow(et))}),d.setupLights();const dt=new Set;return A.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Et=et.material;if(Et)if(Array.isArray(Et))for(let Ct=0;Ct<Et.length;Ct++){const Ut=Et[Ct];le(Ut,ut,et),dt.add(Ut)}else le(Et,ut,et),dt.add(Et)}),d=y.pop(),dt},this.compileAsync=function(A,J,ut=null){const dt=this.compile(A,J,ut);return new Promise(et=>{function Et(){if(dt.forEach(function(Ct){O.get(Ct).currentProgram.isReady()&&dt.delete(Ct)}),dt.size===0){et(A);return}setTimeout(Et,10)}H.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ie=null;function Hn(A){ie&&ie(A)}function Pn(){bi.stop()}function Oc(){bi.start()}const bi=new Uf;bi.setAnimationLoop(Hn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(A){ie=A,bt.setAnimationLoop(A),A===null?bi.stop():bi.start()},bt.addEventListener("sessionstart",Pn),bt.addEventListener("sessionend",Oc),this.render=function(A,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(J),J=bt.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,J,D),d=Q.get(A,y.length),d.init(J),y.push(d),U.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Mt.setFromProjectionMatrix(U,Fn,J.reversedDepth),L=this.localClippingEnabled,V=lt.init(this.clippingPlanes,L),h=z.get(A,M.length),h.init(),M.push(h),bt.enabled===!0&&bt.isPresenting===!0){const Et=S.xr.getDepthSensingMesh();Et!==null&&Ca(Et,J,-1/0,S.sortObjects)}Ca(A,J,0,S.sortObjects),h.finish(),S.sortObjects===!0&&h.sort(pt,gt),k=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,k&&yt.addToRenderList(h,A),this.info.render.frame++,V===!0&&lt.beginShadows();const ut=d.state.shadowsArray;vt.render(ut,A,J),V===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const dt=h.opaque,et=h.transmissive;if(d.setupLights(),J.isArrayCamera){const Et=J.cameras;if(et.length>0)for(let Ct=0,Ut=Et.length;Ct<Ut;Ct++){const It=Et[Ct];zc(dt,et,A,It)}k&&yt.render(A);for(let Ct=0,Ut=Et.length;Ct<Ut;Ct++){const It=Et[Ct];Bc(h,A,It,It.viewport)}}else et.length>0&&zc(dt,et,A,J),k&&yt.render(A),Bc(h,A,J);D!==null&&R===0&&(rt.updateMultisampleRenderTarget(D),rt.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(S,A,J),At.resetDefaultState(),E=-1,b=null,y.pop(),y.length>0?(d=y[y.length-1],V===!0&&lt.setGlobalState(S.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?h=M[M.length-1]:h=null};function Ca(A,J,ut,dt){if(A.visible===!1)return;if(A.layers.test(J.layers)){if(A.isGroup)ut=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(J);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Mt.intersectsSprite(A)){dt&&I.setFromMatrixPosition(A.matrixWorld).applyMatrix4(U);const Ct=W.update(A),Ut=A.material;Ut.visible&&h.push(A,Ct,Ut,ut,I.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Mt.intersectsObject(A))){const Ct=W.update(A),Ut=A.material;if(dt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),I.copy(A.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),I.copy(Ct.boundingSphere.center)),I.applyMatrix4(A.matrixWorld).applyMatrix4(U)),Array.isArray(Ut)){const It=Ct.groups;for(let kt=0,Vt=It.length;kt<Vt;kt++){const Ot=It[kt],Jt=Ut[Ot.materialIndex];Jt&&Jt.visible&&h.push(A,Ct,Jt,ut,I.z,Ot)}}else Ut.visible&&h.push(A,Ct,Ut,ut,I.z,null)}}const Et=A.children;for(let Ct=0,Ut=Et.length;Ct<Ut;Ct++)Ca(Et[Ct],J,ut,dt)}function Bc(A,J,ut,dt){const et=A.opaque,Et=A.transmissive,Ct=A.transparent;d.setupLightsView(ut),V===!0&&lt.setGlobalState(S.clippingPlanes,ut),dt&&it.viewport(N.copy(dt)),et.length>0&&Rs(et,J,ut),Et.length>0&&Rs(Et,J,ut),Ct.length>0&&Rs(Ct,J,ut),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function zc(A,J,ut,dt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[dt.id]===void 0&&(d.state.transmissionRenderTarget[dt.id]=new Hi(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?bs:Bn,minFilter:Fi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const Et=d.state.transmissionRenderTarget[dt.id],Ct=dt.viewport||N;Et.setSize(Ct.z*S.transmissionResolutionScale,Ct.w*S.transmissionResolutionScale);const Ut=S.getRenderTarget(),It=S.getActiveCubeFace(),kt=S.getActiveMipmapLevel();S.setRenderTarget(Et),S.getClearColor(st),j=S.getClearAlpha(),j<1&&S.setClearColor(16777215,.5),S.clear(),k&&yt.render(ut);const Vt=S.toneMapping;S.toneMapping=xi;const Ot=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),d.setupLightsView(dt),V===!0&&lt.setGlobalState(S.clippingPlanes,dt),Rs(A,ut,dt),rt.updateMultisampleRenderTarget(Et),rt.updateRenderTargetMipmap(Et),H.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let se=0,ve=J.length;se<ve;se++){const fe=J[se],ce=fe.object,Bt=fe.geometry,pe=fe.material,te=fe.group;if(pe.side===mn&&ce.layers.test(dt.layers)){const tn=pe.side;pe.side=Je,pe.needsUpdate=!0,kc(ce,ut,dt,Bt,pe,te),pe.side=tn,pe.needsUpdate=!0,Jt=!0}}Jt===!0&&(rt.updateMultisampleRenderTarget(Et),rt.updateRenderTargetMipmap(Et))}S.setRenderTarget(Ut,It,kt),S.setClearColor(st,j),Ot!==void 0&&(dt.viewport=Ot),S.toneMapping=Vt}function Rs(A,J,ut){const dt=J.isScene===!0?J.overrideMaterial:null;for(let et=0,Et=A.length;et<Et;et++){const Ct=A[et],Ut=Ct.object,It=Ct.geometry,kt=Ct.group;let Vt=Ct.material;Vt.allowOverride===!0&&dt!==null&&(Vt=dt),Ut.layers.test(ut.layers)&&kc(Ut,J,ut,It,Vt,kt)}}function kc(A,J,ut,dt,et,Et){A.onBeforeRender(S,J,ut,dt,et,Et),A.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),et.onBeforeRender(S,J,ut,dt,A,Et),et.transparent===!0&&et.side===mn&&et.forceSinglePass===!1?(et.side=Je,et.needsUpdate=!0,S.renderBufferDirect(ut,J,dt,et,A,Et),et.side=Mi,et.needsUpdate=!0,S.renderBufferDirect(ut,J,dt,et,A,Et),et.side=mn):S.renderBufferDirect(ut,J,dt,et,A,Et),A.onAfterRender(S,J,ut,dt,et,Et)}function Cs(A,J,ut){J.isScene!==!0&&(J=G);const dt=O.get(A),et=d.state.lights,Et=d.state.shadowsArray,Ct=et.state.version,Ut=$.getParameters(A,et.state,Et,J,ut),It=$.getProgramCacheKey(Ut);let kt=dt.programs;dt.environment=A.isMeshStandardMaterial?J.environment:null,dt.fog=J.fog,dt.envMap=(A.isMeshStandardMaterial?ht:ct).get(A.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&A.envMap===null?J.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",_t),kt=new Map,dt.programs=kt);let Vt=kt.get(It);if(Vt!==void 0){if(dt.currentProgram===Vt&&dt.lightsStateVersion===Ct)return Vc(A,Ut),Vt}else Ut.uniforms=$.getUniforms(A),A.onBeforeCompile(Ut,S),Vt=$.acquireProgram(Ut,It),kt.set(It,Vt),dt.uniforms=Ut.uniforms;const Ot=dt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=lt.uniform),Vc(A,Ut),dt.needsLights=Zf(A),dt.lightsStateVersion=Ct,dt.needsLights&&(Ot.ambientLightColor.value=et.state.ambient,Ot.lightProbe.value=et.state.probe,Ot.directionalLights.value=et.state.directional,Ot.directionalLightShadows.value=et.state.directionalShadow,Ot.spotLights.value=et.state.spot,Ot.spotLightShadows.value=et.state.spotShadow,Ot.rectAreaLights.value=et.state.rectArea,Ot.ltc_1.value=et.state.rectAreaLTC1,Ot.ltc_2.value=et.state.rectAreaLTC2,Ot.pointLights.value=et.state.point,Ot.pointLightShadows.value=et.state.pointShadow,Ot.hemisphereLights.value=et.state.hemi,Ot.directionalShadowMap.value=et.state.directionalShadowMap,Ot.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Ot.spotShadowMap.value=et.state.spotShadowMap,Ot.spotLightMatrix.value=et.state.spotLightMatrix,Ot.spotLightMap.value=et.state.spotLightMap,Ot.pointShadowMap.value=et.state.pointShadowMap,Ot.pointShadowMatrix.value=et.state.pointShadowMatrix),dt.currentProgram=Vt,dt.uniformsList=null,Vt}function Hc(A){if(A.uniformsList===null){const J=A.currentProgram.getUniforms();A.uniformsList=ha.seqWithValue(J.seq,A.uniforms)}return A.uniformsList}function Vc(A,J){const ut=O.get(A);ut.outputColorSpace=J.outputColorSpace,ut.batching=J.batching,ut.batchingColor=J.batchingColor,ut.instancing=J.instancing,ut.instancingColor=J.instancingColor,ut.instancingMorph=J.instancingMorph,ut.skinning=J.skinning,ut.morphTargets=J.morphTargets,ut.morphNormals=J.morphNormals,ut.morphColors=J.morphColors,ut.morphTargetsCount=J.morphTargetsCount,ut.numClippingPlanes=J.numClippingPlanes,ut.numIntersection=J.numClipIntersection,ut.vertexAlphas=J.vertexAlphas,ut.vertexTangents=J.vertexTangents,ut.toneMapping=J.toneMapping}function Yf(A,J,ut,dt,et){J.isScene!==!0&&(J=G),rt.resetTextureUnits();const Et=J.fog,Ct=dt.isMeshStandardMaterial?J.environment:null,Ut=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Cr,It=(dt.isMeshStandardMaterial?ht:ct).get(dt.envMap||Ct),kt=dt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Vt=!!ut.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Ot=!!ut.morphAttributes.position,Jt=!!ut.morphAttributes.normal,se=!!ut.morphAttributes.color;let ve=xi;dt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ve=S.toneMapping);const fe=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,ce=fe!==void 0?fe.length:0,Bt=O.get(dt),pe=d.state.lights;if(V===!0&&(L===!0||A!==b)){const Ge=A===b&&dt.id===E;lt.setState(dt,A,Ge)}let te=!1;dt.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==pe.state.version||Bt.outputColorSpace!==Ut||et.isBatchedMesh&&Bt.batching===!1||!et.isBatchedMesh&&Bt.batching===!0||et.isBatchedMesh&&Bt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Bt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Bt.instancing===!1||!et.isInstancedMesh&&Bt.instancing===!0||et.isSkinnedMesh&&Bt.skinning===!1||!et.isSkinnedMesh&&Bt.skinning===!0||et.isInstancedMesh&&Bt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Bt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Bt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Bt.instancingMorph===!1&&et.morphTexture!==null||Bt.envMap!==It||dt.fog===!0&&Bt.fog!==Et||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==lt.numPlanes||Bt.numIntersection!==lt.numIntersection)||Bt.vertexAlphas!==kt||Bt.vertexTangents!==Vt||Bt.morphTargets!==Ot||Bt.morphNormals!==Jt||Bt.morphColors!==se||Bt.toneMapping!==ve||Bt.morphTargetsCount!==ce)&&(te=!0):(te=!0,Bt.__version=dt.version);let tn=Bt.currentProgram;te===!0&&(tn=Cs(dt,J,et));let qi=!1,en=!1,kr=!1;const me=tn.getUniforms(),on=Bt.uniforms;if(it.useProgram(tn.program)&&(qi=!0,en=!0,kr=!0),dt.id!==E&&(E=dt.id,en=!0),qi||b!==A){it.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),me.setValue(v,"projectionMatrix",A.projectionMatrix),me.setValue(v,"viewMatrix",A.matrixWorldInverse);const $e=me.map.cameraPosition;$e!==void 0&&$e.setValue(v,nt.setFromMatrixPosition(A.matrixWorld)),K.logarithmicDepthBuffer&&me.setValue(v,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&me.setValue(v,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,en=!0,kr=!0)}if(et.isSkinnedMesh){me.setOptional(v,et,"bindMatrix"),me.setOptional(v,et,"bindMatrixInverse");const Ge=et.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),me.setValue(v,"boneTexture",Ge.boneTexture,rt))}et.isBatchedMesh&&(me.setOptional(v,et,"batchingTexture"),me.setValue(v,"batchingTexture",et._matricesTexture,rt),me.setOptional(v,et,"batchingIdTexture"),me.setValue(v,"batchingIdTexture",et._indirectTexture,rt),me.setOptional(v,et,"batchingColorTexture"),et._colorsTexture!==null&&me.setValue(v,"batchingColorTexture",et._colorsTexture,rt));const cn=ut.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&mt.update(et,ut,tn),(en||Bt.receiveShadow!==et.receiveShadow)&&(Bt.receiveShadow=et.receiveShadow,me.setValue(v,"receiveShadow",et.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(on.envMap.value=It,on.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&J.environment!==null&&(on.envMapIntensity.value=J.environmentIntensity),en&&(me.setValue(v,"toneMappingExposure",S.toneMappingExposure),Bt.needsLights&&jf(on,kr),Et&&dt.fog===!0&&ot.refreshFogUniforms(on,Et),ot.refreshMaterialUniforms(on,dt,tt,at,d.state.transmissionRenderTarget[A.id]),ha.upload(v,Hc(Bt),on,rt)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(ha.upload(v,Hc(Bt),on,rt),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&me.setValue(v,"center",et.center),me.setValue(v,"modelViewMatrix",et.modelViewMatrix),me.setValue(v,"normalMatrix",et.normalMatrix),me.setValue(v,"modelMatrix",et.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){const Ge=dt.uniformsGroups;for(let $e=0,Pa=Ge.length;$e<Pa;$e++){const Ei=Ge[$e];Ht.update(Ei,tn),Ht.bind(Ei,tn)}}return tn}function jf(A,J){A.ambientLightColor.needsUpdate=J,A.lightProbe.needsUpdate=J,A.directionalLights.needsUpdate=J,A.directionalLightShadows.needsUpdate=J,A.pointLights.needsUpdate=J,A.pointLightShadows.needsUpdate=J,A.spotLights.needsUpdate=J,A.spotLightShadows.needsUpdate=J,A.rectAreaLights.needsUpdate=J,A.hemisphereLights.needsUpdate=J}function Zf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,J,ut){const dt=O.get(A);dt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,dt.__autoAllocateDepthBuffer===!1&&(dt.__useRenderToTexture=!1),O.get(A.texture).__webglTexture=J,O.get(A.depthTexture).__webglTexture=dt.__autoAllocateDepthBuffer?void 0:ut,dt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,J){const ut=O.get(A);ut.__webglFramebuffer=J,ut.__useDefaultFramebuffer=J===void 0};const $f=v.createFramebuffer();this.setRenderTarget=function(A,J=0,ut=0){D=A,P=J,R=ut;let dt=!0,et=null,Et=!1,Ct=!1;if(A){const It=O.get(A);if(It.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(v.FRAMEBUFFER,null),dt=!1;else if(It.__webglFramebuffer===void 0)rt.setupRenderTarget(A);else if(It.__hasExternalTextures)rt.rebindTextures(A,O.get(A.texture).__webglTexture,O.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ot=A.depthTexture;if(It.__boundDepthTexture!==Ot){if(Ot!==null&&O.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(A)}}const kt=A.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ct=!0);const Vt=O.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Vt[J])?et=Vt[J][ut]:et=Vt[J],Et=!0):A.samples>0&&rt.useMultisampledRTT(A)===!1?et=O.get(A).__webglMultisampledFramebuffer:Array.isArray(Vt)?et=Vt[ut]:et=Vt,N.copy(A.viewport),F.copy(A.scissor),q=A.scissorTest}else N.copy(xt).multiplyScalar(tt).floor(),F.copy(Pt).multiplyScalar(tt).floor(),q=Dt;if(ut!==0&&(et=$f),it.bindFramebuffer(v.FRAMEBUFFER,et)&&dt&&it.drawBuffers(A,et),it.viewport(N),it.scissor(F),it.setScissorTest(q),Et){const It=O.get(A.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+J,It.__webglTexture,ut)}else if(Ct){const It=J;for(let kt=0;kt<A.textures.length;kt++){const Vt=O.get(A.textures[kt]);v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0+kt,Vt.__webglTexture,ut,It)}}else if(A!==null&&ut!==0){const It=O.get(A.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,It.__webglTexture,ut)}E=-1},this.readRenderTargetPixels=function(A,J,ut,dt,et,Et,Ct,Ut=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=O.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It){it.bindFramebuffer(v.FRAMEBUFFER,It);try{const kt=A.textures[Ut],Vt=kt.format,Ot=kt.type;if(!K.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=A.width-dt&&ut>=0&&ut<=A.height-et&&(A.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Ut),v.readPixels(J,ut,dt,et,Ft.convert(Vt),Ft.convert(Ot),Et))}finally{const kt=D!==null?O.get(D).__webglFramebuffer:null;it.bindFramebuffer(v.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(A,J,ut,dt,et,Et,Ct,Ut=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=O.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ct!==void 0&&(It=It[Ct]),It)if(J>=0&&J<=A.width-dt&&ut>=0&&ut<=A.height-et){it.bindFramebuffer(v.FRAMEBUFFER,It);const kt=A.textures[Ut],Vt=kt.format,Ot=kt.type;if(!K.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,Jt),v.bufferData(v.PIXEL_PACK_BUFFER,Et.byteLength,v.STREAM_READ),A.textures.length>1&&v.readBuffer(v.COLOR_ATTACHMENT0+Ut),v.readPixels(J,ut,dt,et,Ft.convert(Vt),Ft.convert(Ot),0);const se=D!==null?O.get(D).__webglFramebuffer:null;it.bindFramebuffer(v.FRAMEBUFFER,se);const ve=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Qd(v,ve,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,Jt),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,Et),v.deleteBuffer(Jt),v.deleteSync(ve),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,J=null,ut=0){const dt=Math.pow(2,-ut),et=Math.floor(A.image.width*dt),Et=Math.floor(A.image.height*dt),Ct=J!==null?J.x:0,Ut=J!==null?J.y:0;rt.setTexture2D(A,0),v.copyTexSubImage2D(v.TEXTURE_2D,ut,0,0,Ct,Ut,et,Et),it.unbindTexture()};const Kf=v.createFramebuffer(),Jf=v.createFramebuffer();this.copyTextureToTexture=function(A,J,ut=null,dt=null,et=0,Et=null){Et===null&&(et!==0?(gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=et,et=0):Et=0);let Ct,Ut,It,kt,Vt,Ot,Jt,se,ve;const fe=A.isCompressedTexture?A.mipmaps[Et]:A.image;if(ut!==null)Ct=ut.max.x-ut.min.x,Ut=ut.max.y-ut.min.y,It=ut.isBox3?ut.max.z-ut.min.z:1,kt=ut.min.x,Vt=ut.min.y,Ot=ut.isBox3?ut.min.z:0;else{const cn=Math.pow(2,-et);Ct=Math.floor(fe.width*cn),Ut=Math.floor(fe.height*cn),A.isDataArrayTexture?It=fe.depth:A.isData3DTexture?It=Math.floor(fe.depth*cn):It=1,kt=0,Vt=0,Ot=0}dt!==null?(Jt=dt.x,se=dt.y,ve=dt.z):(Jt=0,se=0,ve=0);const ce=Ft.convert(J.format),Bt=Ft.convert(J.type);let pe;J.isData3DTexture?(rt.setTexture3D(J,0),pe=v.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(rt.setTexture2DArray(J,0),pe=v.TEXTURE_2D_ARRAY):(rt.setTexture2D(J,0),pe=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,J.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,J.unpackAlignment);const te=v.getParameter(v.UNPACK_ROW_LENGTH),tn=v.getParameter(v.UNPACK_IMAGE_HEIGHT),qi=v.getParameter(v.UNPACK_SKIP_PIXELS),en=v.getParameter(v.UNPACK_SKIP_ROWS),kr=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,fe.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,fe.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,kt),v.pixelStorei(v.UNPACK_SKIP_ROWS,Vt),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Ot);const me=A.isDataArrayTexture||A.isData3DTexture,on=J.isDataArrayTexture||J.isData3DTexture;if(A.isDepthTexture){const cn=O.get(A),Ge=O.get(J),$e=O.get(cn.__renderTarget),Pa=O.get(Ge.__renderTarget);it.bindFramebuffer(v.READ_FRAMEBUFFER,$e.__webglFramebuffer),it.bindFramebuffer(v.DRAW_FRAMEBUFFER,Pa.__webglFramebuffer);for(let Ei=0;Ei<It;Ei++)me&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,O.get(A).__webglTexture,et,Ot+Ei),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,O.get(J).__webglTexture,Et,ve+Ei)),v.blitFramebuffer(kt,Vt,Ct,Ut,Jt,se,Ct,Ut,v.DEPTH_BUFFER_BIT,v.NEAREST);it.bindFramebuffer(v.READ_FRAMEBUFFER,null),it.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(et!==0||A.isRenderTargetTexture||O.has(A)){const cn=O.get(A),Ge=O.get(J);it.bindFramebuffer(v.READ_FRAMEBUFFER,Kf),it.bindFramebuffer(v.DRAW_FRAMEBUFFER,Jf);for(let $e=0;$e<It;$e++)me?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,cn.__webglTexture,et,Ot+$e):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,cn.__webglTexture,et),on?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Ge.__webglTexture,Et,ve+$e):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Ge.__webglTexture,Et),et!==0?v.blitFramebuffer(kt,Vt,Ct,Ut,Jt,se,Ct,Ut,v.COLOR_BUFFER_BIT,v.NEAREST):on?v.copyTexSubImage3D(pe,Et,Jt,se,ve+$e,kt,Vt,Ct,Ut):v.copyTexSubImage2D(pe,Et,Jt,se,kt,Vt,Ct,Ut);it.bindFramebuffer(v.READ_FRAMEBUFFER,null),it.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else on?A.isDataTexture||A.isData3DTexture?v.texSubImage3D(pe,Et,Jt,se,ve,Ct,Ut,It,ce,Bt,fe.data):J.isCompressedArrayTexture?v.compressedTexSubImage3D(pe,Et,Jt,se,ve,Ct,Ut,It,ce,fe.data):v.texSubImage3D(pe,Et,Jt,se,ve,Ct,Ut,It,ce,Bt,fe):A.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,Et,Jt,se,Ct,Ut,ce,Bt,fe.data):A.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,Et,Jt,se,fe.width,fe.height,ce,fe.data):v.texSubImage2D(v.TEXTURE_2D,Et,Jt,se,Ct,Ut,ce,Bt,fe);v.pixelStorei(v.UNPACK_ROW_LENGTH,te),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,tn),v.pixelStorei(v.UNPACK_SKIP_PIXELS,qi),v.pixelStorei(v.UNPACK_SKIP_ROWS,en),v.pixelStorei(v.UNPACK_SKIP_IMAGES,kr),Et===0&&J.generateMipmaps&&v.generateMipmap(pe),it.unbindTexture()},this.initRenderTarget=function(A){O.get(A).__webglFramebuffer===void 0&&rt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?rt.setTextureCube(A,0):A.isData3DTexture?rt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?rt.setTexture2DArray(A,0):rt.setTexture2D(A,0),it.unbindTexture()},this.resetState=function(){P=0,R=0,D=null,it.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}const yr={plank:"Планкен",siding:"Сайдинг",brick:"Хауберк",timber:"Имитация бруса",metal:"Профлист",seam:"Фальц",stone:"Камень",pvc:"ПВХ",perforated:"С перфорацией",smooth:"Без перфорации",shingle:"Гибкая черепица",tile:"Металлочерепица"},uo=[["Сосна","#edcc9d"],["Золотой дуб","#d99654"],["Лиственница","#c37c45"],["Тик","#ad6036"],["Орех","#865035"],["Венге","#4f362e"],["Белёный дуб","#e7dfd1"],["Песочный","#c3ae91"],["Серый дуб","#9e917f"],["Палисандр","#74402e"],["Графит","#48494a"],["Чёрный","#2a2827"]],dr=[["Белый","#f5f4ed"],["Слоновая кость","#e4d7ba"],["Серебристый","#a4aaad"],["Серый","#6e7578"],["Антрацит","#393e44"],["Чёрный","#212328"],["Шоколад","#523932"],["Красное вино","#6b2935"],["Терракота","#a9492f"],["Мох","#355444"],["Синий","#344e65"],["Бежевый","#b39978"]],Aa={plank:uo,timber:uo,metal:dr,seam:dr,shingle:dr,tile:dr,siding:[["Пломбир","#f6f1e4"],["Сливки","#ebd6b1"],["Карамель","#c2a67d"],["Капучино","#997660"],["Каштан","#684234"],["Графит","#47484a"],["Облако","#d3d5d3"],["Дымка","#a5aba9"],["Халва","#c7b9aa"],["Фисташка","#a2ac85"],["Олива","#647062"],["Голубика","#627c8d"],["Брусника","#b02e30"],["Индиго","#344e7d"],["Морская волна","#238d86"],["Солнце","#e4bc45"],["Тыква","#c55c2b"],["Лазурь","#3b8cc2"]],brick:[["Песчаный кирпич","#d3ae80"],["Терракотовый кирпич","#b77553"],["Баварский кирпич","#985137"],["Красный кирпич","#9b432f"],["Обожжённый кирпич","#743e34"],["Кирпич мокко","#604137"],["Белый кирпич","#e2dfd8"],["Мраморный кирпич","#beb3a4"],["Бежевый кирпич","#ba9379"],["Серый кирпич","#959595"],["Графитовый кирпич","#545052"],["Кирпич антрацит","#363739"]],stone:[["Известняк","#d9caba"],["Песчаник","#b19b7f"],["Серый камень","#868380"],["Сланец","#5f5e5e"],["Гранит","#49474a"],["Базальт","#343334"]],pvc:[["Белый","#f8f8f3"],["Светло-серый","#abadaf"],["Серый","#707376"],["Антрацит","#35393b"],["Чёрный","#1d1f24"],["Шоколад","#49332d"],...uo.slice(0,6)],perforated:dr,smooth:dr},cc={facade:{title:"Фасад",icon:"facade"},roof:{title:"Кровля",icon:"roof",choices:["metal","seam","shingle","tile"]},windows:{title:"Окна",icon:"windows",choices:["pvc"],color:"Ламинация рам"},soffits:{title:"Софиты",icon:"soffits",choices:["perforated","smooth","plank"],color:"Цвет подшивки"},base:{title:"Цоколь",icon:"base",choices:["stone","brick"]},porch:{title:"Крыльцо",icon:"porch",choices:["timber"],color:"Цвет дерева"}},lc={front:{title:"Фронтоны",choices:["plank","siding","brick","timber"]},side:{title:"Боковые стены",choices:["metal","siding","brick","timber"]}},br={front:["plank",1],side:["metal",4],uniform:!1,roof:["metal",4],windows:["pvc",3],soffits:["plank",1],base:["stone",2],porch:["timber",1],guard:!0,rail:!0,trim:!1},w1={plank:1,siding:0,brick:2,timber:1,metal:4,seam:4,shingle:4,tile:4,stone:2,perforated:0,smooth:0};function Br(i){return i.uniform==="side"?{...i,front:i.side}:{...i,side:i.uniform?i.front:i.side}}const Oi=([i,t])=>Aa[i][t][0],zn=([i,t])=>Aa[i][t][1];function zf(i,t){const e=Br(i),n=r=>yr[r[0]]+" · "+Oi(r);return[[t.zones?.front||"Фронтоны",n(e.front)],[t.zones?.side||(t.inserts?"Боковые стены и вставки":"Боковые стены"),n(e.side)],["Кровля",n(e.roof)],["Снегозадержатели",e.guard?"Есть":"Нет"],["Ламинация окон",Oi(e.windows)],["Наличники",e.trim?"В цвет окон":t.trim],["Софиты",n(e.soffits)],["Цоколь",n(e.base)],[e.carport==null?"Крыльцо":"Крыльцо и терраса",Oi(e.porch)],[e.carport==null?"Ограждение крыльца":"Перила у ступеней",e.rail?"Есть":"Нет"],...e.carport==null?[]:[["Навес для автомобиля",e.carport?"Есть":"Нет"]]]}function Vi(i){const t=Object.keys(yr),e=Object.keys(br);return i.carport!=null&&e.push("carport"),e.map(n=>{const r=i[n];return n==="uniform"&&r==="side"?2:Array.isArray(r)?t.indexOf(r[0]).toString(36)+r[1].toString(36):Number(r)}).join("")}function T1(i="",t=br){const e={...t};let n=0;if(i.length!==Vi(t).length||!/^[0-9a-z]+$/.test(i))return null;for(const r in t)if(Array.isArray(t[r])){const s=Object.keys(yr)[parseInt(i[n++],36)],a=parseInt(i[n++],36);if(!(lc[r]||cc[r]).choices.includes(s)||!Aa[s]?.[a])return null;e[r]=[s,a]}else{if(r==="uniform"&&i[n]==="2"){e[r]="side",n++;continue}if(!"01".includes(i[n]))return null;e[r]=i[n++]==="1"}return e}function yi(i=1234){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function ii(i,t=i){const e=document.createElement("canvas");return e.width=i,e.height=t,e}const Jr=(i,t,e,n,r=1)=>i.fillStyle="rgba("+[t,e,n,r].join(",")+")";function jl(i,t,e,n){i.drawImage(t,0,0,i.canvas.width,i.canvas.height);const r=i.getImageData(0,0,i.canvas.width,i.canvas.height),s=r.data;for(let a=0;a<s.length;a+=4){const o=211+(s[a]*.32+s[a+1]*.6+s[a+2]*.08-e)*n;s[a]=s[a+1]=s[a+2]=o}i.putImageData(r,0,0)}function ia(i,t,e){const n=i.getImageData(0,0,i.canvas.width,i.canvas.height),r=n.data;for(let s=0;s<r.length;s+=4){const a=(t()+t()-1)*e;for(let o=0;o<3;o++)r[s+o]+=a}i.putImageData(n,0,0)}function A1(i,t){const n=ii(1024),r=n.getContext("2d"),s=yi();if(r.fillStyle="#eee",r.fillRect(0,0,1024,1024),i==="plank"||i==="timber"||i==="grain"){if(i==="timber"&&(r.translate(0,1024),r.rotate(-Math.PI/2)),jl(r,t.wood,101,1.63),i==="grain")return n;const a=1024/16;for(let o=0;o<1024;o+=a){const c=r.createLinearGradient(o,0,o+a,0);c.addColorStop(0,"rgba(24,12,8,.95)"),c.addColorStop(.025,"rgba(40,22,12,.7)"),c.addColorStop(.045,"rgba(68,55,28,.32)"),c.addColorStop(.075,"rgba(68,55,28,.035)"),c.addColorStop(.94,"rgba(68,55,28,0)"),c.addColorStop(.976,"rgba(255,255,255,.52)"),c.addColorStop(1,"rgba(37,25,15,.88)"),Jr(r,60,48,36,s()*.106),r.fillRect(o,0,a,1024),r.fillStyle=c,r.fillRect(o,0,a,1024)}}else if(i==="stone")jl(r,t.stone,169,1.62);else if(i==="brick"||i==="sand"){const a=i==="sand";r.fillStyle=a?"#c5b9ab":"#514e4a",r.fillRect(0,0,1024,1024);const o=128,c=51.2;for(let l=0;l<20;l++)for(let u=-1;u<8;u++){const f=a?186+s()*66:148+s()*105,p=o*(u+l%2*.5),m=l*c;Jr(r,f+s()*8,f,f-s()*12),r.fillRect(p+1.6,m+2.7,o-3,c-3),Jr(r,255,255,255,.35),r.fillRect(p+1.6,m+c-2,o-3,1.7),Jr(r,0,0,0,.26),r.fillRect(p+1.6,m+2,o-3,3)}ia(r,s,a?86:138)}else if(i==="tile"){for(let a=0;a<13;a++){const o=78.76923076923077,c=a*o,l=r.createLinearGradient(c,0,c+o,0);for(const[u,f]of[[0,"#757575"],[.11,"#fcfcfc"],[.46,"#dedede"],[.76,"#b1b1b1"],[.91,"#878787"],[1,"#686868"]])l.addColorStop(u,f);r.fillStyle=l,r.fillRect(c,0,o+1,1024)}for(let a=0;a<7;a++){const o=a*1024/7,c=r.createLinearGradient(0,o,0,o+1024/7);for(const[l,u]of[[0,"#080808c7"],[.12,"#0808084a"],[.44,"#08080810"],[.95,"#ffffff0d"],[1,"#ffffff45"]])c.addColorStop(l,u);r.fillStyle=c,r.fillRect(0,o,1024,1024/7+1)}ia(r,s,16)}else if(i==="shingle"){r.fillStyle="#504f50",r.fillRect(0,0,1024,1024);for(let c=16;c>=-1;c--)for(let l=-1;l<8;l++){const u=128*(l+(c&1)*.5),f=c*64,p=183+s()*65;r.beginPath(),r.moveTo(u+2,f),r.lineTo(u+128-2,f),r.lineTo(u+128-2,f+64*.68),r.lineTo(u+128*.76,f+64*1.03),r.lineTo(u+128*.24,f+64*1.03),r.lineTo(u+2,f+64*.68),r.closePath(),r.lineWidth=7,r.strokeStyle="#4b4c4e",r.stroke();const m=r.createLinearGradient(u,f,u,f+64);for(const[g,_]of[[0,.5],[.23,.8],[.44,.98],[.92,1],[1,.85]]){const h=Math.round(p*_);m.addColorStop(g,"rgb("+[h,h,h].join(",")+")")}r.fillStyle=m,r.fill()}ia(r,s,96)}else if(i==="siding"){for(let a=0;a<1024;a+=64){const o=r.createLinearGradient(0,a,0,a+64);for(const[c,l]of[[0,"#444"],[.043,"#828282"],[.115,"#bdbdbd"],[.32,"#d9d9d9"],[.94,"#e6e6e6"],[.99,"#fff"],[1,"#eee"]])o.addColorStop(c,l);r.fillStyle=o,r.fillRect(0,a,1024,64)}for(let a=0;a<4700;a++)Jr(r,55,55,52,s()*.064),r.fillRect(s()*1024,s()*1024,s()*170,1)}else{const a=i==="seam",o=a?1024/5:1024/12;for(let c=0;c<Math.round(1024/o);c++){const l=c*o,u=r.createLinearGradient(l,0,l+o,0);for(const[f,p]of[[0,"#676767"],[.04,"#939393"],[.12,"#cdcdcd"],[.65,"#e6e6e6"],[.84,"#e8e8e8"],[.89,"#fafafa"],[.94,"#898989"],[1,"#666"]])u.addColorStop(a?f*.45+(f>.5?.55:0):f,p);if(r.fillStyle=u,r.fillRect(l,0,o+1,1024),i==="perforated"){r.fillStyle="#666";for(let f=0;f<1024;f+=8)for(let p=1;p<11;p++)r.fillRect(l+p*7,f,3,4)}}ia(r,s,13)}return n}async function R1(){const i=new Nh,[t,e,n]=await Promise.all(["japanese_cedar_planks","rock_wall_06","pine_picnic"].map(l=>{const u="maps/"+l+".webp";return i.loadAsync(window.BARN_ASSETS?.[u]||"./"+u)})),r={},s={},a=new Ve(n);a.colorSpace=Ze,a.wrapS=Rr,a.needsUpdate=!0;function o(l){if(r[l])return r[l];const u=new ws(A1(l,{wood:t,stone:e}));return u.wrapS=u.wrapT=Rr,u.colorSpace=Ze,u.anisotropy=8,r[l]=u,u}function c(l,u=!1){const f=l[0]==="pvc"?l[1]>=6?"grain":"plain":l[0],p=zn(l),m=f+p+u;if(s[m])return s[m];const g=ii(u?360:136,u?284:136),_=g.getContext("2d"),{width:h,height:d}=g;if(_.fillStyle=p,_.fillRect(0,0,h,d),f!=="plain"){const y=o(!u&&["plank","timber"].includes(f)?"grain":f).image;_.save(),_.globalCompositeOperation="multiply",_.translate(h/2,d/2),u&&_.rotate(["plank","seam","metal","perforated","smooth"].includes(f)?.34:-.19),!u&&f==="timber"&&_.rotate(Math.PI/2);const S=u?f==="brick"?2.28:f==="seam"?1.68:3.58:f==="brick"?2.05:["siding","seam","metal","perforated","smooth"].includes(f)?4.5:f==="stone"?2:3.8;_.drawImage(y,-h*S*.43,-h*S*.62,h*S,h*S),_.restore()}const M=_.createLinearGradient(0,0,h,d);return M.addColorStop(0,"rgba(255,255,255,.2)"),M.addColorStop(.6,"rgba(255,255,255,.026)"),M.addColorStop(1,"rgba(0,0,0,.08)"),_.fillStyle=M,_.fillRect(0,0,h,d),s[m]=g.toDataURL("image/webp",.94)}return{map:o,panorama:a,swatch:c}}function C1(i){const t=ii(240,680),e=t.getContext("2d"),n=yi(i);e.translate(120,4),e.rotate((n()-.5)*.021),e.beginPath(),e.moveTo(0,0),e.lineTo(3.2,680),e.lineTo(-3.2,680),e.fill(),e.lineCap="round";const r=.71+n()*.28;for(let s=10;s<625;s+=3+n()*6){const a=n()>.5?1:-1,o=a*r*(Math.min(96,Math.pow(s/620,.7)*122)+3)*(.26+n()*.78),c=Math.abs(o)*(.09+n()*.68);e.beginPath();for(let l=0;l<11;l++){const u=l*.1,f=o*u,p=s+c*u-7*Math.pow(u,6),m=(1.16-u)*Math.min(28,s*.25);e.moveTo(f,p),e.lineTo(f-o*.106,p-c*.1+2);for(let g=0;g<5;g++){const _=(.3+n()*.8)*m,h=f+a*n()*_,d=p+(n()-.35)*_;e.moveTo(f,p),e.lineTo(h,d),e.lineTo(h+a*(1+n()*5),d-n()*8)}}e.lineWidth=.85+n()*1.6,e.stroke()}return t}let ho,Zl;function P1(){const i=ii(220),t=i.getContext("2d"),e=t.createImageData(220,220),n=yi(42);for(let r=0;r<e.data.length;r+=4){const s=n()>.5?255:0;e.data[r]=e.data[r+1]=e.data[r+2]=s,e.data[r+3]=n()*9}return t.putImageData(e,0,0),i}function kf(i,t,e,{bg:n=0,winter:r=!1}={}){const s=i.width,a=i.height;if(!s||!a||t<=0)return;const o=i.getContext("2d"),c=yi(2205),l=M=>{const y=o.createLinearGradient(0,0,0,a);for(const[S,C]of M)y.addColorStop(S,C);o.fillStyle=y,o.fillRect(0,0,s,a)},u=(M,y,S,C,P,R)=>{o.save(),o.translate(M,y),o.scale(P,R);const D=o.createRadialGradient(0,0,0,0,0,1);D.addColorStop(0,"rgba("+S+","+C+")"),D.addColorStop(1,"rgba("+S+",0)"),o.fillStyle=D,o.fillRect(-1,-1,2,2),o.restore()};if(l(e?[[0,"#1c344f"],[.25,"#537599"],[.45,"#d7a29a"],[.59,"#ffcb94"],[1,"#42556b"]]:[[0,"#d8e9ef"],[.3,"#edf4f3"],[.54,"#fff9e9"],[1,"#e1e5df"]]),n===3){l(e?[[0,"#1b2b44"],[.56,"#465970"],[1,"#192b43"]]:[[0,r?"#dce7f1":"#eeefec"],[.51,"#ffffff"],[1,r?"#e9f2fb":"#e3e5e0"]]);return}r&&!e&&l([[0,"#cadff1"],[.5,"#fcfdff"],[1,"#d7e7f3"]]);const f=yi(782);if(e){for(let M=0;M<165;M++)o.fillStyle="rgba(255,255,255,"+f()*.65+")",o.beginPath(),o.arc(f()*s,f()*a*.31,f()*a*.0013,0,Math.PI*2),o.fill();u(t*.79,a*.235,"255,236,198",.36,a*.105,a*.105),o.fillStyle="#fffae5",o.beginPath(),o.arc(t*.79,a*.235,a*.024,0,Math.PI*2),o.fill()}else{u(t*.12,a*.31,"255,252,238",.94,a*.58,a*.52);for(let M=0;M<42;M++){const y=f()*s,S=(.04+f()*.32)*a;for(let C=0;C<6;C++)u(y+f()*.12*s,S+f()*.045*a,"255,255,255",.24,a*(.04+f()*.15),a*(.012+f()*.031))}o.fillStyle="#486264b3";for(const[M,y,S,C]of[[.745,.219,.87,-.1],[.782,.186,1.08,-.32],[.812,.229,.67,.2],[.851,.206,.49,-.13]]){const P=S*Math.min(t*.0011,a*.0013);o.save(),o.translate(t*M,a*y),o.rotate(C),o.scale(P,P),o.beginPath(),o.moveTo(-12,-5),o.quadraticCurveTo(-3,-4,-.3,0),o.quadraticCurveTo(4,-4.7,12,-4),o.quadraticCurveTo(4,-3,.4,2.4),o.quadraticCurveTo(-5,-3,-12,-5),o.fill(),o.restore()}}const p=e?["#817785","#646377","#434e67","#253950","#162c40"]:["#c4d5d3","#aac2bd","#91b0a7","#709588","#446f62"];r&&!e&&p.splice(0,5,"#b3cde4","#9bb9cc","#7499b0","#62899a","#416777"),ho??=Array.from({length:7},(M,y)=>C1(375+y*79));const m=ii(s,a),g=m.getContext("2d"),_=Math.max(48,Math.min(a,t*1.03)),h=(M,y,S)=>{const C=ho[Math.floor(c()*ho.length)],P=S*(.23+c()*.134);g.drawImage(C,M-P/2,y-S,P,S)};if(n===1){const M=[[-.16,.5],[.015,.344],[.085,.25],[.152,.336],[.232,.292],[.35,.49],[.55,.378],[.72,.445],[.885,.262],[.936,.32],[1.025,.22],[1.32,.47],[1.6,.27],[2,.45]];for(let y=1;y<M.length;y++){const[S,C]=M[y-1],[P,R]=M[y],D=S*t,E=P*t,b=R>C;o.beginPath(),o.moveTo(D,a*.66);for(let N=0;N<=32;N++)o.lineTo(D+(E-D)*N/32,(C+(R-C)*N/32+c()*.009)*a);o.lineTo(E,a*.66),o.fillStyle=e?b?"#485671":"#687894":b?"#99b1bc":"#b8cbd1",o.fill(),o.save(),o.clip(),o.beginPath(),o.moveTo(D,0),o.lineTo(E,0);for(let N=20;N>=0;N--){const F=(r?.383:.32)+c()*.039;o.lineTo(D+(E-D)*N/20,F*a)}o.fillStyle=e?"#b8b8cb":b?"#d4e4ee":"#f9fcff",o.fill(),o.restore()}}for(let M=0;M<p.length;M++){if(g.clearRect(0,0,s,a),M<3||n===2){const y=S=>{const C=S/_;return n===2?(.418+M*.02)*a-_*(.022*Math.cos(C*11+M)+.02*Math.sin(C*19+M)):(.45+M*.055)*a-_*(.064*Math.cos(C*6.8+M*2)+.025*Math.cos(C*14+M)+.008*Math.sin(C*29+M)+.003*Math.cos(C*65))};g.beginPath(),g.moveTo(0,a);for(let S=0;S<s+4;S+=3)g.lineTo(S,y(S)+c()*3);g.lineTo(s,a),g.fill();for(let S=0;S<s;S+=_*(.001+M*.002)){const C=_*(n===2?.014+M*.012:.016+M*M*.024)*(.22+c()*.83);h(S,y(S)+C*.24,C)}}else{for(let y=-_*.06;y<s+_*.1;y+=_*(.008+c()*.028)){const C=(.09+(.11+.165*Math.pow(Math.abs(1-Math.min(1,y/t)*2),2))*(M===4?1.12:.9))*(.5+c()*.63);h(y,a*(.659+c()*.038),_*C*(n===1?.59:1))}if(M===4)for(const[y,S]of[[.025,.355],[.074,.29],[.953,.325],[.99,.406]])h(y*t,.676*a,_*S*(n===1?.58:1))}if(g.globalCompositeOperation="source-in",r){const y=g.createLinearGradient(0,a*.27,0,a*.62);y.addColorStop(0,e?"#9caec9":"#f5fbff"),y.addColorStop(.4,e?"#7086a5":"#c6d9e8"),y.addColorStop(.88,p[M]),g.fillStyle=y}else g.fillStyle=p[M];g.fillRect(0,0,s,a),g.globalCompositeOperation="source-over",o.globalAlpha=[.46,.56,.63,.61,.72][M],o.drawImage(m,0,0),o.globalAlpha=1,M===2&&u(t*.05,a*.5,e?"255,205,186":"255,255,239",.55,_*.85,a*.21)}if(n===2){const M=Math.round(a*.498);o.save(),o.translate(0,M*2),o.scale(1,-1),o.drawImage(i,0,0,s,M,0,0,s,M),o.restore(),o.fillStyle=e?"#49608299":r?"#cbdeedcc":"#6aaaca8f",o.fillRect(0,M,s,a-M);for(let y=0;y<690;y++)o.fillStyle="rgba(255,255,255,"+c()*.48+")",o.fillRect(c()*s,M+c()*a*.12,c()*s*.052,.4+c()*1.7)}const d=r?e?"94,119,150":"247,251,255":e?"56,73,91":"236,239,231";if(l([[0,"transparent"],[.41,"rgba("+d+",0)"],[.55,"rgba("+d+",.26)"],[.637,"rgba("+d+",.95)"],[.68,"rgb("+d+")"],[1,r?e?"#3b4e6c":"#d9e7f1":e?"#1e2b40":"#dfe5dc"]]),u(t*.5,a*.76,e?"194,170,152":"255,253,244",e?.29:.95,t*.76,a*.48),r)for(let M=0;M<560;M++)o.fillStyle="rgba(255,255,255,"+(.34+c()*.59)+")",o.beginPath(),o.arc(c()*s,c()*a*.84,Math.max(.4,c()*_*.003),0,Math.PI*2),o.fill();Zl??=P1(),o.fillStyle=o.createPattern(Zl,"repeat"),o.fillRect(0,0,s,a)}function L1(i,t){let e=!1,n=0,r=0,s=!1;function a(){if(!t.clientWidth||!t.clientHeight)return;const c=Math.min(2,1800/t.clientWidth,1450/t.clientHeight);i.width=Math.round(i.clientWidth*c),i.height=Math.round(i.clientHeight*c),kf(i,t.clientWidth*c,e,{bg:r,winter:s})}return new ResizeObserver(()=>{cancelAnimationFrame(n),n=requestAnimationFrame(a)}).observe(t),(c,l)=>{e===c&&l.bg===r&&s===l.winter||(e=c,r=l.bg,s=l.winter,a())}}const D1=[["sapfir","dom-karkasnyi-8x8-sapfir","Сапфир","8×8",127.2,2,3,2,4],["individual","dom-karkasnyi-6x12-individualnyi","Индивидуальный","6×12",74.2,1,3,1,4],["timba","dom-karkasnyi-9x9-timba","Тимба","9×9",149,2,5,2,4],["dachnik64","dom-karkasnyi-6x4-dacnik","Дачник","6×4",22.06,1,1,1,4],["family6","dom-karkasnyi-152x14-semeinyi-6","Семейный-6","15,2×14",157.4,1,4,1,4],["bordomini","dom-karkasnyi-75x75-bordo-mini","Бордо мини","7,5×7,5",103.8,2,4,2,4],["barn798","dom-karkasnyi-7x98-barn","Барн","7×9,8",117.8,2,4,2,4],["bordo","dom-karkasnyi-85x80-bordo","Бордо","8,5×8",134.1,2,4,2,4],["barn68","dom-karkasnyi-6x8-barn","Барн","6×8",76.7,2,3,2,4],["forester","dom-karkasnyi-95x85-forester","Форестер","9,5×8,5",72.6,1,2,1,4],["barn611","dom-karkasnyi-6x11-barn","Барн","6×11",62.3,1,2,1,4],["lubimy4","dom-karkasnyi-8x95-liubimyi-4","Любимый-4","8×9,5",130,2,4,2,4],["cozymini","dom-karkasnyi-7x8-uiutnyi-mini","Уютный мини","7×8",99.7,2,4,2,4],["stupino","dom-karkasnyi-8x9-stupino","Ступино","8×9",140.3,2,4,2,4],["forester2","dom-karkasnyi-110x110-forester-2","Форестер-2","11×11",111.9,1,3,2,4,["План","Объёмный план"]],["elba","dom-karkasnyi-8x9-elba","Эльба","8×9",146.6,2,5,2,4],["garage","dom-karkasnyi-10x21-s-garazom-i-terrasoi","С гаражом и террасой","10×21",269.9,2,5,2,4],["barnfamily","dom-karkasnyi-15x8-barn-semeinyi","Барн — Семейный","15×8",120,1,3,1,3],["comfort","dom-karkasnyi-75x8-komfortnyi","Комфортный","7,5×8",48.3,1,1,1,4],["family5","dom-karkasnyi-9x15-semeinyi-5","Семейный-5","9×15",125.9,1,3,1,4],["comfort3","dom-karkasnyi-85x10-komfortnyi-3-s-terrasoi","Комфортный-3 с террасой","8,5×10",94.05,1,2,1,4],["cozy2","dom-karkasnyi-80x90-uiutnyi-2","Уютный-2","8×9",123.6,2,4,2,4],["dachnik66","dom-karkasnyi-6x6-dacnik","Дачник","6×6",31.77,1,1,1,4],["ruza","dom-karkasnyi-140x90-ruza","Руза","14×9",189,2,4,2,4],["family3","dom-karkasnyi-15x8-semeinyi-3","Семейный-3","15×8",115.8,1,3,2,4,["Вариант 1","Вариант 2"]],["timbaxl","dom-karkasnyi-89x1015-timba-xl","Тимба XL","8,9×10,15",161.4,2,4,2,4],["lubimy","dom-karkasnyi-6x84-liubimyi","Любимый","6×8,4",85.24,2,4,2,4],["comfort4","dom-karkasnyi-10x11-komfortnyi-4","Комфортный-4","10×11",100.5,1,2,1,4],["house68","dom-karkasnyi-6x8","Каркасный дом","6×8",82.7,2,4,2,4],["svetly","dom-karkasnyi-11x75-svetlyi","Светлый","11×7,5",90.5,1,2,2,4,["План","Объёмный план"]],["ruzamini","dom-karkasnyi-75x10-ruza-mini","Руза-мини","7,5×10",132.9,2,3,2,4],["lubimy3","dom-karkasnyi-8x95-liubimyi-3","Любимый-3","8×9,5",136,2,4,2,4],["familymini","dom-karkasnyi-125x75-semeinyi-mini","Семейный мини","12,5×7,5",89,1,2,1,4],["family7","dom-karkasnyi-138x110-semeinyi-7","Семейный-7","13,8×11",126.5,1,3,1,4],["dachnik68","dom-karkasnyi-6x8-dacnik","Дачник","6×8",44.2,1,1,1,4],["svoi","dom-karkasnyi-6x9-dlia-svoix","для СВОих","6×9",52,1,2,1,4],["barn609","dom-karkasnyi-609x1023-barn","Барн","6,09×10,23",54.2,1,2,1,4],["favorit","dom-karkasnyi-97x90-favorit","Фаворит","9,7×9",138.5,2,4,2,4],["comfort2","dom-karkasnyi-75x9-komfortnyi-2","Комфортный-2","7,5×9",60.95,1,2,1,4],["sirius","dom-karkasnyi-3x10-sirius","Сириус","3×10",25.1,1,1,1,1],["viking","dom-karkasnyi-8x95-viking","Викинг","8×9,5",131.3,2,4,2,4],["barn795","dom-karkasnyi-7x95-barn","Барн","7×9,5",110.4,2,3,2,4],["ruza2","dom-karkasnyi-146x91-ruza-2","Руза-2","14,6×9,1",201,2,5,2,4],["lubimy2","dom-karkasnyi-65x90-liubimyi-2","Любимый-2","6,5×9",99.2,2,4,2,4],["family4","dom-karkasnyi-15x81-semeinyi-4","Семейный-4","15×8,1",115.6,1,3,1,4],["greymini","dom-karkasnyi-15x86-grei-mini","Грей мини","15×8,6",118.4,1,3,1,4],["dachnik65","dom-karkasnyi-6x5-dacnik","Дачник","6×5",27.38,1,1,1,4],["barn59","dom-karkasnyi-50x90-barn-odnoetaznyi","Барн","5×9",38.6,1,2,1,4],["family1","dom-karkasnyi-135x75-semeinyi-1","Семейный-1","13,5×7,5",99.7,1,2,1,4],["grey","dom-karkasnyi-145x94-grei","Грей","14,5×9,4",116.6,1,4,1,4],["cozy","dom-karkasnyi-80x95-uiutnyi","Уютный","8×9,5",107,2,3,2,4],["barn","dom-karkasnyi-6x9-barn","Барн","6×9",96.1,2,3,2,4],["dachnikm","dom-karkasnyi-60x60-dacnik-m","Дачник-М","6×6",57.56,2,2,2,4],["family2","dom-karkasnyi-15x8-semeinyi-2","Семейный-2","15×8",115.9,1,3,1,4],["house66","dom-karkasnyi-6x6","Каркасный дом","6×6",60.7,2,2,2,4],["sirius73","dom-karkasnyi-73x58-s-terrasoi-sirius","Сириус с террасой","7,3×5,8",38.25,1,1,2,1,["План","Объёмный план"]],["barn69","dom-karkasnyi-60x90-barn-odnoetaznyi","Барн","6×9",47.08,1,2,1,4],["dachnik67","dom-karkasnyi-6x7-dacnik","Дачник","6×7",38.17,1,1,1,4],["bordo2","dom-karkasnyi-100x95-bordo-2","Бордо-2","10×9,5",182.2,2,5,2,4]],ei={barn:{id:"barn",name:"Барн",dimensions:"6×9",area:"96,1 м²",floors:"2 этажа",bedrooms:"3 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-6x9-barn",cover:"projects/barn.webp",plans:["plan-1.jpg","plan-2.jpg"],file:"Barn-6x9",start:br,inserts:!0,trim:"Чёрные",camera:{angle:-.982,pitch:.156,target:2.98,minHeight:11.82,extent:9.12}},svoi:{id:"svoi",name:"для СВОих",dimensions:"6×9",area:"52 м²",floors:"1 этаж",bedrooms:"2 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-6x9-dlia-svoix",cover:"projects/svoi.webp",plans:["plan-svoi.jpg"],file:"Svoi-6x9",inserts:!1,trim:"Белые",start:{...br,front:["siding",2],side:["siding",2],uniform:!0,roof:["shingle",4],windows:["pvc",0],soffits:["perforated",0],base:["stone",4],porch:["timber",4],guard:!1,trim:!0},camera:{angle:-.785,pitch:.176,target:2.25,minHeight:9.94,extent:7.7}},timbaxl:{id:"timbaxl",name:"Тимба XL",dimensions:"8,9×10,15",area:"161,4 м²",floors:"2 этажа",bedrooms:"4 спальни",url:"https://ddomst.ru/projects/dom-karkasnyi-89x1015-timba-xl",cover:"projects/timbaxl.webp",plans:["plan-timba-1.jpg","plan-timba-2.jpg"],file:"Timba-XL",inserts:!1,trim:"Белые",zones:{front:"Первый этаж",side:"Второй этаж"},start:{...br,front:["brick",0],side:["siding",5],roof:["tile",4],windows:["pvc",0],soffits:["perforated",0],base:["brick",10],porch:["timber",0],guard:!1,trim:!0,carport:!0},camera:{angle:.33,pitch:.156,target:3.34,minHeight:12.4,extent:10.46,width:22.3}}},I1={slate:["brick",9,4],coffee:["timber",4,4],ash:["brick",9,4,!1,["siding",6]],red:["siding",12,4],blue:["siding",13,4],azure:["siding",17,6],yellow:["siding",15,4],teal:["siding",14,4],orange:["siding",16,4],sand:["timber",7,6],cream:["siding",1,6],ivory:["brick",6,6,!0],granite:["brick",7,6,!0],latte:["brick",8,6,!0],sage:["siding",10,4],tan:["brick",0,4],dust:["siding",11,4],ice:["siding",6,4],barn:["plank",1,4,!0,["metal",4]],whitebarn:["plank",6,5,!0,["metal",5]],blackbarn:["plank",2,5,!0,["metal",5]],modular:["plank",11,5,!0,["metal",5]],modern:["plank",2,5,!0,["metal",5]],graphite:["siding",5,4],cedar:["timber",2,4],half:["siding",0,6,!0],brick:["brick",2,4],contrast:["siding",0,4,!0,["timber",3]]},$l=(i,t)=>Array.from({length:i},(e,n)=>t+(n+1)+".webp");for(const[i,t,e,n,r,s,a,o,c,l]of D1){const u="houses/"+i;if(!Object.hasOwn(ei,i)){const p=_i[i],[m,g,_,h=!1,d]=I1[p.finish],M=[m,g],y={...br,front:M,side:d||M,uniform:!d,roof:[p.blocks[0].tight?"seam":p.blocks[0].roof==="flat"?"metal":"tile",_],windows:["pvc",h?3:0],soffits:["perforated",h?4:0],base:["stone",4],porch:["timber",h?4:7],guard:!1,trim:!0,rail:!p.decks[0]?.wide};ei[i]={id:i,name:e,dimensions:n,area:String(r).replace(".",",")+" м²",floors:s===2?"2 этажа":"1 этаж",bedrooms:a+(a===1?" спальня":a===5?" спален":" спальни"),cover:u+".webp",plans:$l(o,u+"-p"),file:i,url:"https://ddomst.ru/projects/"+t,trim:h?"Антрацит":"Белые",zones:p.storeys?{front:"Первый этаж",side:"Второй этаж"}:{front:"Передняя и задняя",side:"Боковые стены"},start:y,design:p,camera:p.camera}}const f=ei[i];f.views=$l(c,u+"-v"),f.planNames=l||(o===2?["1 этаж","2 этаж"]:["План"]),f.areaValue=r,f.floorCount=s,f.beds=a,i.startsWith("sirius")&&(f.plans.push(...f.views),f.planNames=[...f.planNames,"План с мебелью"],f.views=[])}const Lr=i=>i.name+" "+i.dimensions+" м",Ic=i=>[i.area,i.floors,i.bedrooms],vs=ei.barn;function U1(i,t,e=!1,n){return(i===vs?"":i.id+"-")+Vi(t)+vo(n)+(e?"~v":"")}function Uc(i){const t=i.endsWith("~v"),e=(t?i.slice(0,-2):i).split("~p");if(e.length>2)return null;const n=e[0],r=n.indexOf("-"),s=Object.hasOwn(ei,n),a=s?n:r<0?vs.id:n.slice(0,r);if(!Object.hasOwn(ei,a))return null;const o=ei[a],c=s?{...o.start}:T1(n.slice(r+1),o.start);if(!c)return null;const l={project:o,settings:c};return t&&(l.evening=!0),e.length===2&&(l.plot=eu(a,e[1]),!l.plot)?null:l}const cs=Object.values(ei),fc=i=>i.toLowerCase().replaceAll("ё","е").replaceAll("хл","xl").replace(/(\d)\s*(?:на|[xх×*])\s*(?=\d)/g,"$1×").replace(/[,]/g,".").replace(/(\d+\.\d+|\d+)(?=×|\s|$)/g,t=>String(Number(t))).replace(/[^a-zа-я0-9×.]+/g," ").trim(),N1=new Map(cs.map(i=>[i,fc([i.name,i.dimensions,i.dimensions.split("×").reverse().join("×"),i.id,i.url.split("/").pop(),i.area,i.design?.blocks.some(t=>t.walls[0].includes("g"))?"гараж":""].join(" "))]));function F1({query:i="",floors:t="",beds:e="",area:n="",sort:r=""}){const s=fc(i).split(" "),a=cs.filter(o=>{if(t&&o.floorCount!==Number(t)||e&&Math.min(4,o.beds)!==Number(e)||n==="small"&&o.areaValue>=100||n==="medium"&&(o.areaValue<100||o.areaValue>=150)||n==="large"&&o.areaValue<150)return!1;const c=N1.get(o);return s.every(l=>l.includes("×")?c.split(" ").includes(l):s.length>1&&/^\d$/.test(l)?fc(o.name).split(" ").includes(l):c.includes(l))});return(r==="asc"||r==="desc")&&a.sort((o,c)=>(o.areaValue-c.areaValue)*(r==="asc"?1:-1)),r==="name"&&a.sort((o,c)=>o.name.localeCompare(c.name,"ru",{numeric:!0})||o.areaValue-c.areaValue),a}function ra(i,t,e){return'<label class="picker-select"><select name="'+i+'" aria-label="'+t+'"><option value="">'+t+"</option>"+e.map(([n,r])=>'<option value="'+n+'">'+r+"</option>").join("")+"</select>"+_e("ChevronDown",16)+"</label>"}let Kl={};function O1(i,t,e,n,r){const s='<form class="picker-tools"><label class="search">'+_e("Search",19)+'<input type="search" name="query" aria-label="Поиск домов" placeholder="Название или размер" autocomplete="off"></label>'+ra("floors","Этажи",[[1,"1 этаж"],[2,"2 этажа"]])+ra("beds","Спальни",[[1,"1 спальня"],[2,"2 спальни"],[3,"3 спальни"],[4,"4 и более"]])+ra("area","Площадь",[["small","До 100 м²"],["medium","100–149 м²"],["large","От 150 м²"]])+ra("sort","Сортировка",[["name","По названию"],["asc","Сначала компактные"],["desc","Сначала просторные"]])+'<button type="reset" title="Сбросить фильтры" aria-label="Сбросить фильтры">'+_e("RotateCcw",18)+"</button></form>";e('Выберите дом <span class="result-count" aria-live="polite"></span>',s+'<div class="picker-scroll"><div class="project-cards"></div><div class="no-projects" hidden>Подходящих домов нет<button class="btn secondary" type="button">Сбросить фильтры</button></div></div>',"catalog");const a=i.querySelector("form"),o=i.querySelector(".project-cards"),c=i.querySelector(".no-projects");if(location.hash!=="#catalog")for(const[u,f]of Object.entries(Kl))a.elements.namedItem(u).value=f;function l(){const u=Object.fromEntries(new FormData(a)),f=F1(u);Kl=f.length?u:{},i.querySelector(".result-count").textContent=f.length===cs.length?cs.length:f.length+" из "+cs.length,!u.sort&&f.includes(t)&&f.unshift(f.splice(f.indexOf(t),1)[0]),c.hidden=f.length!==0,a.querySelector("[type=reset]").disabled=!Object.values(u).some(Boolean),o.innerHTML=f.map((p,m)=>{const g=p===t;return'<button class="project-card" data-action="choose" data-project="'+p.id+'" aria-pressed="'+g+'"><img loading="'+(m<6?"eager":"lazy")+'" decoding="async" src="'+n(p.cover)+'" alt="">'+(g?'<span class="selected">'+_e("Check",14)+"Выбран</span>":"")+'<span class="name">'+p.name+" <span>"+p.dimensions+' м</span></span><span class="stats">'+r(p)+"</span></button>"}).join(""),o.parentElement.scrollTop=0}a.addEventListener("submit",u=>{u.preventDefault(),o.childElementCount===1&&o.firstElementChild.click()}),a.addEventListener("input",l),a.addEventListener("reset",u=>{u.preventDefault();for(const f of a.querySelectorAll("input,select"))f.value="";l()}),c.querySelector("button").onclick=()=>a.reset(),l()}function B1(i,t,e,n){const r=[t.cover,...t.views],s=r.map((l,u)=>u===0?"Обложка":(t.id==="barnfamily"?"Вид ":"Фасад ")+u);e(Lr(t),'<div class="source-image plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб изображения"><img alt=""></button></div><div class="view-strip">'+r.map((l,u)=>'<button data-slide="'+u+'"><img alt="" src="'+n(l)+'">'+s[u]+"</button>").join("")+'</div><a href="'+t.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+_e("ArrowUpRight",16)+"</a>","sources");const a=i.querySelector(".source-image img"),o=[...i.querySelectorAll("[data-slide]")];function c(l){a.closest(".source-image").classList.remove("zoomed"),a.src=n(r[l]),a.alt=s[l]+" · "+t.name,o.forEach((u,f)=>u.setAttribute("aria-pressed",String(f===l)))}o.forEach((l,u)=>l.onclick=()=>c(u)),c(r.length>1?1:0)}function z1(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new Qe;let l=0;for(let u=0;u<i.length;++u){const f=i[u];let p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m])}if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(e){let u=0;const f=[];for(let p=0;p<i.length;++p){const m=i[p].index;for(let g=0;g<m.count;++g)f.push(m.getX(g)+u);u+=i[p].attributes.position.count}c.setIndex(f)}for(const u in s){const f=Jl(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<f;++p){const m=[];for(let _=0;_<a[u].length;++_)m.push(a[u][_][p]);const g=Jl(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Jl(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const a=new t(s),o=new _n(a,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const f=c/e;for(let p=0,m=u.count;p<m;p++)for(let g=0;g<e;g++){const _=u.getComponent(p,g);o.setComponent(p+f,g,_)}}else a.set(u.array,c);c+=u.count*e}return r!==void 0&&(o.gpuType=r),o}const k1=new Wi;function zr(){const i=new Fe,t=new Map;function e(f,p={}){return p.map||Object.keys(p).length?new Ma({color:f,...p}):(t.has(f)||t.set(f,new Ma({color:f})),t.get(f))}function n(f,p=0,m=0,g=0,_=0){const h=new Fe;return f.add(h),h.position.set(p,m,g),h.rotation.y=_,h}function r(f,p,m,g=0,_=0,h=0){const d=new De(p,typeof m=="string"?e(m):m);return d.position.set(g,_,h),f.add(d),d}function s(f,p,m,g,_,h,d,M){const y=r(f,k1,p,m,g,_);return y.scale.set(h,d,M),y}function a(f,p,m,g,_,h,d,M,y){const S=s(f,p,(m+_)/2,(g+h)/2,d,Math.hypot(m-_,g-h),M,y);return S.rotation.z=Math.atan2(h-g,_-m),S}function o(f,p,m,g,_,h,d,M,y,S=10){const C=new Y(h-m,d-g,M-_),P=r(f,new Si(y,y,C.length(),S),p,(m+h)/2,(g+d)/2,(_+M)/2);return P.quaternion.setFromUnitVectors(new Y(0,1,0),C.normalize()),P}function c(f,p,m,g,_=(h,d)=>[h/2.4,d/2.4]){const h=[],d=[],M=[];m.forEach(([S,C],P)=>{h.push(S,C,g),d.push(..._(S,C)),P>=2&&M.push(0,P-1,P)});const y=new Qe;return y.setAttribute("position",new ye(h,3)),y.setAttribute("uv",new ye(d,2)),y.setIndex(M),y.computeVertexNormals(),r(f,y,p)}function l(f,p,m,g,_,h,d,M){return c(f,p,[[m,_],[g,_],[g,h],[m,h]],d,M)}function u(f=i){f.updateWorldMatrix(!0,!0);const p=new Map,m=new Fe;return f.traverse(g=>{if(!g.isMesh)return;const _=g.material;p.has(_)||p.set(_,[]);let h=g.geometry;h=h.index?h.toNonIndexed():h.clone(),h.applyMatrix4(g.matrixWorld),p.get(_).push(h)}),p.forEach((g,_)=>{const h=new De(z1(g),_);h.castShadow=h.receiveShadow=!_.transparent,m.add(h),g.forEach(d=>d.dispose())}),m}return{root:i,material:e,group:n,add:r,box:s,beam:a,pole:o,polygon:c,panel:l,batch:u}}function Ra(i){return new ni({uniforms:{panorama:{value:i},dusk:{value:0}},vertexShader:`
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
      }`})}const{PI:Qr,min:Ue,max:hr,hypot:H1}=Math,Ql="#fbfaf5",Zn="#24282b",ts="#17191b",fn=.65,$n=3.54,V1={w:[1.44,1.3,2.88],m:[1.15,1.38,2.76],s:[.83,1.96,2.72],r:[.81,1.16,2.88],q:[2,1.25,2.9],v:[.99,.81,2.95],f:[1.69,.75,2.99],t:[1.8,1,2.9],a:[1.27,.77,2.81],b:[1.05,.68,2.89],j:[1.01,2.61,4.99],p:[1.96,.81,2.96],y:[2.15,1.13,2.95],d:[1.14,.65,2.88],g:[3.03,.04,2.88]};function G1(i,t){const e=t.design,{root:n,group:r,material:s,box:a,beam:o,pole:c,panel:l,polygon:u,batch:f}=zr(),p=(w=.73)=>s(Ql,{roughness:w}),m=e.blocks[0],g=t.start.windows[1]===3,_=p(),h=p(),d=p(.54),M=p(.56),y=p(),S=p(),C=p(),P=p(),R=p(.5),D=p(),E=p(),b=g?Zn:Ql,N=Ra(i.panorama),F=s("#bdbbb2",{metalness:.4,roughness:.36}),q=new Cn({color:"#fff1c8"}),st={guards:r(n),seams:r(n),rails:r(n)},j=[],Z=(w,v,B,H)=>r(w,v,0,B,H*Qr/2);function at(w,v,B){a(w,Zn,v,B,.113,.155,.33,.173);for(const H of[-.135,.135])a(w,q,v,B+H,.124,.144,.051,.172);w.updateWorldMatrix(!0,!1),j.push(new Y(v,B,.51).applyMatrix4(w.matrixWorld).toArray())}function tt(w,v,B,H){if(H){a(w,P,v,1.456,.065,B+.185,2.912,.15),a(w,Zn,v,1.411,.143,B,2.84,.06);for(let it=0;it<13;it++)a(w,R,v,.114+it*.213,.172,B-.051,.207,.061);a(w,Zn,v,.68,.216,.33,.058,.068);return}const K=r(w,v,fn,0);a(K,P,0,1.096,.076,B,2.207,.163),a(K,ts,0,1.054,.155,B-.114,2.137,.085),a(K,"#383532",0,1.064,.194,B-.161,2.087,.041);for(const it of[.531,1.582])a(K,"#272726",0,it,.217,B-.335,.901,.024),a(K,"#393939",0,it,.232,B-.422,.79,.023);a(K,F,-.36,1.021,.239,.062,.157,.052),c(K,F,-.36,1.048,.251,-.36,1.048,.32,.022),c(K,F,-.36,1.048,.32,-.185,1.048,.32,.02),a(K,ts,0,.014,.196,B+.04,.033,.396)}function pt(w,v,B,H,K,it,ft){const O=v-B/2,rt=v+B/2,ct=hr(K,it)-H,ht=W=>K+(it-K)*(W-O)/B;u(w,N,[[O,H],[rt,H],[rt,it],[O,K]],.098,(W,$)=>[(W-O)/B,($-H)/ct]);for(const[W,$,ot,z,Q]of[[P,0,.064,.094,.151],[R,.054,.064,.121,.113],[ts,.115,.013,.105,.04]]){a(w,W,v,H+$+ot/2,z,B-2*$,ot,Q);for(const lt of[O+$+ot/2,rt-$-ot/2]){const vt=ht(lt)-$;a(w,W,lt,(H+$+vt)/2,z,ot,vt-H-$,Q)}o(w,W,O+$,ht(O+$)-$-ot/2,rt-$,ht(rt-$)-$-ot/2,z,ot*1.14,Q)}a(w,P,v,H+.01,.131,B+.065,.044,.226),a(w,ts,v,H-.032,.086,B+.048,.024,.138);const T=B>1.91&&ft!=="p"?3:B>1.1&&ft!=="a"?2:1;for(let W=1;W<T;W++){const $=O+B*W/T;a(w,ts,$,(H+ht($))/2,.106,.112,ht($)-H-.2,.034),a(w,R,$,(H+ht($))/2,.128,.09,ht($)-H-.143,.086)}const x=ft==="p"||ft==="a"?Ue(K,it)-.33:H+.56;ct>1.93&&x>H+.31&&x<Ue(K,it)-.2&&a(w,R,v,x,.125,B-.126,.071,.074),ft==="b"&&a(w,F,v+B*.34,H+.98,.193,.144,.026,.076)}function gt(w,v,B){const H=[[v-1.11,3.24],[v+1.11,3.24],[v+1.11,B-.59],[v,B],[v-1.11,B-.59]];u(w,N,H,.091,(K,it)=>[(K-v)/2.22+.5,(it-3.24)/(B-3.24)]),H.forEach(([K,it],ft)=>{const[O,rt]=H[(ft+1)%H.length];o(w,P,K,it,O,rt,.12,.099,.141)}),a(w,R,v,(B+3.24)/2,.132,.075,B-3.24,.104)}const xt=w=>w!==m&&m.roof==="gable"&&m.extend?.[0]>0;function Pt(w,v,B,H,K,it,ft=.454){const{h:O,rise:rt}=B,ct=H/2,ht=xt(B),T=ht?-B.x:0,x=Q=>{if(!ht)return O+(K?rt*(1-Math.abs(Q)/ct):0);const lt=B.x+(v===0?Q:v===1?B.w/2:-B.w/2);return m.h+m.rise*(1-Math.abs(lt)*2/m.w)},W=v%2?h:_;ft<1&&(l(w,y,-ct,ct,.005,.456,-.007),a(w,Zn,0,.45,.013,H+.024,.052,.082));const $=[[-ct,ft],[ct,ft],[ct,x(ct)]];K&&Math.abs(T)<ct&&$.push([T,x(T)]),$.push([-ct,x(-ct)]);const ot=B.accent?h:W;if(e.storeys&&(l(w,_,-ct,ct,.454,$n,0),$[0][1]=$[1][1]=$n,a(w,Zn,0,$n,.015,H,.036,.055)),u(w,e.storeys?h:ot,$,0),e.stripe&&B===m&&v%2===0){const Q=e.stripe/2;u(w,h,[[-Q,.45],[Q,.45],[Q,x(Q)],[0,x(0)],[-Q,x(Q)]],.044);for(const lt of[-Q,Q])a(w,Zn,lt,(x(Q)+.46)/2,.051,.043,x(Q)-.46,.052)}for(const Q of[-1,1]){const lt=x(Q*ct);a(w,b,Q*(ct-.024),(lt+ft)/2,.013,.116,lt-ft,.085),K&&!ht&&o(w,C,0,O+rt-.09,ct*Q,O-.09,.045,.147,.117)}if(e.half){for(const Q of[.67,2.956])a(w,b,0,Q,.073,H,.104,.09);for(let Q=-ct+.16;Q<ct;Q+=1.38)a(w,b,Q,(x(Q)+.45)/2,.059,.11,x(Q)-.45,.078);for(const Q of[-1,1])o(w,b,Q*(ct-.1),.68,Q*(ct-1.3),2.93,.058,.096,.073)}if(K&&(B.vent||B===m&&e.vent)){const Q=O+rt-.69;a(w,b,0,Q,.068,.497,.451,.117),a(w,Zn,0,Q,.131,.379,.334,.037);for(let lt=-2;lt<=2;lt++)a(w,b,0,Q+lt*.063,.153,.379,.032,.069).rotation.x=-.36}it.split("/").forEach((Q,lt)=>{const vt=[...Q.matchAll(/([a-z])(\d+)/g)].map(([,yt,mt])=>[yt,(Number(mt)/100-.5)*H]);vt.forEach(([yt,mt],Tt)=>{const[zt,Ft,At]=V1[yt],Ht=Ue(zt,2*(ct-Math.abs(mt)-.114),Tt?mt-vt[Tt-1][1]-.121:1/0,Tt+1<vt.length?vt[Tt+1][1]-mt-.121:1/0);if(yt==="d"||yt==="g"){tt(w,mt,Ht,yt==="g");const St=mt+(mt>0?-1:1)*(Ht/2+.299);at(w,St,2.452);return}let X=Ft+lt*2.85;const bt=St=>{const _t=x(St)-.319;return(yt==="a"||yt==="p"||yt==="t"&&lt)&&K?Ue(_t,yt==="a"||yt==="p"?4.95:7.09):Ue(At+lt*2.85,_t)};let wt=bt(mt-Ht/2),Lt=bt(mt+Ht/2);if(["a","p","t"].includes(yt)||(wt=Lt=Ue(wt,Lt)),lt&&(X=hr(3.69,Ue(X,Ue(wt,Lt)-.49))),pt(w,mt,Ht,X,hr(X+.42,wt),hr(X+.42,Lt),yt),yt==="y"&&K){gt(w,mt,Ue(x(mt)-.37,4.61));for(const St of[-1,1])pt(w,mt+St*1.59,.66,1.13,2.95,2.95,"r")}yt==="b"&&at(w,mt+(mt>0?-1:1)*(Ht/2+.21),X+1.76)})})}function Dt(w,v,B,H,K,it,ft,O=!1){const rt=Math.atan2(-H,it-K),ct=H1(it-K,H),ht=v/2,T=B/2;function x(z){const Q=r(z,0,K,ft);return Q.rotation.x=rt,Q}const W=x(w),$=[[-ht,0],[ht,0],[T,ct]];T>.001&&$.push([-T,ct]),u(W,d,$,0),u(W,S,$.slice().reverse(),-.176);for(const z of[-1,1])o(W,C,ht*z,0,T*z,ct,-.096,.109,.163),o(W,M,ht*z,0,T*z,ct,.004,.119,.052);if(a(W,C,0,.008,-.099,v+.06,.117,.164),a(W,M,0,-.033,-.006,v+.178,.099,.063),c(w,b,-ht,K-.17,ft+.093,ht,K-.17,ft+.093,.073,12),!O){const z=x(w.userData.guards);for(const Q of[.085,.183])c(z,M,-ht+.47,.553,Q,ht-.47,.553,Q,.021,8);for(let Q=-ht+.55;Q<ht-.45;Q+=.83)a(z,M,Q,.553,.081,.043,.19,.207)}const ot=x(w.userData.seams);for(let z=-ht+.23;z<ht-.1;z+=.48){const Q=ht-T<.01?ct:ct*Ue(1,(ht-Math.abs(z))/(ht-T));a(ot,M,z,Q/2,.016,.034,Q,.056)}}function Mt(w,v,B){const H=Z(n,w,v,B);return H.userData.seams=Z(st.seams,w,v,B),H.userData.guards=Z(st.guards,w,v,B),H}function V(w,v,B,H,K,it,ft,O=.51,rt=!1){const ct=B+O*2,ht=H+O*2;if(K==="flat"){const Q=Mt(w,v,0);Dt(Q,ct,ct,ht,it,it+ft,ht/2,rt);for(const lt of[-1,1])a(n,M,w+lt*ct/2,it+.075,v,.1,.235,ht);a(n,M,w,it+ft-.087,v-ht/2,ct,.19,.152);return}const T=K==="hip",x=K==="cross",W=T?Ue(B,H):x?H:B,$=T?Math.abs(B-H):x?B+2*O:H+2*O,ot=it-O*2*ft/W+.154,z=it+ft+.154;for(let Q=0;Q<4;Q++){if(!T&&Q%2!==(x?0:1))continue;const lt=Q%2?ht:ct,vt=W/2+O,yt=(Q%2?ct:ht)/2;Dt(Mt(w,v,Q),lt,T?hr(0,lt-2*vt):lt,vt,ot,z,yt,rt)}if($>.01){const Q=T?B>H:x,lt=Q?$/2:0,vt=Q?0:$/2;c(n,M,w-lt,z,v-vt,w+lt,z,v+vt,.088,12)}}for(const w of e.blocks){const{w:v,d:B,roof:H,h:K,rise:it,walls:ft,tail:O=0,extend:rt=[0,0,0,0]}=w,ct=w.x-e.cx,ht=w.z-e.cz;for(let z=0;z<4;z++){if(z===2&&xt(w))continue;const Q=z<2?1:-1,lt=Z(n,ct+(z%2?Q*v/2:0),ht+(z%2?0:Q*B/2),z);Pt(lt,z,w,z%2?B:v,z%2?H==="cross":H==="gable",ft[z])}if(xt(w))continue;const[T,x,W,$]=rt,ot=w.tight?.14:.505;if(V(ct+(x-$)/2,ht+(T-W-O)/2,v+x+$,B+T+W+O,H,K,it,ot),!w.tight&&H!=="flat"){const z=H==="cross"?0:1;for(const Q of[-1,1]){const lt=Z(n,ct,ht,z+(Q===1?0:2)),vt=(z?v:B)/2,yt=-(z?B:v)/2+.173,mt=K-it*ot/(H==="hip"?Ue(v,B)/2:vt),Tt=vt+.102;c(lt,b,yt,mt,vt+ot+.089,yt,mt-.237,Tt,.052),c(lt,b,yt,mt-.237,Tt,yt,.44,Tt,.052),c(lt,b,yt,.44,Tt,yt,.296,Tt+.169,.052)}}}function L(w,v,B,H,K,it=!1){const ft=B-v;if(ft<.15)return;const O=Math.ceil(ft/2.1);for(let rt=0;rt<=O;rt++){const ct=v+ft*rt/O;a(w,b,ct,K+.44,H,.092,.89,.091),a(w,b,ct,K+.91,H,.123,.048,.125)}for(const rt of it?[.113,.829]:[.185,.414,.644,.866])a(w,b,(v+B)/2,K+rt,H,ft,.095,.07);if(it)for(let rt=v+.17;rt<B-.09;rt+=.17)a(w,b,rt,K+.46,H,.054,.718,.049)}for(const w of e.decks){let x=function(Q){Q===fn&&(a(ht,y,0,.233,0,v,.434,B),a(ht,Zn,0,.455,0,v+.023,.037,B+.014)),a(ht,E,0,Q-.123,0,v+.026,.15,B+.012);const lt=Math.ceil(B/.14);for(let vt=0;vt<lt;vt++)a(ht,D,0,Q-.026,-ct+(vt+.5)*B/lt,v+.062,.053,B/lt-.005)};var k=x;const{w:v,d:B,face:H,step:K,simple:it=!1}=w,ft=w.cx-e.cx,O=w.cz-e.cz,rt=v/2,ct=B/2,ht=Z(n,ft,O,H),T=Z(st.rails,ft,O,H);x(fn);const W=w.wide?v-.21:Ue(1.37,v-.12),$=K===!1?rt-.084:hr(-rt+.076,K-W/2),ot=K===!1?rt-.084:Ue(rt-.076,K+W/2);if(K!==!1){for(let Q=0;Q<3;Q++){const lt=(3-Q)*fn/4;a(ht,D,($+ot)/2,lt-.032,ct+.158+.296*Q,ot-$,.065,.326),a(ht,E,($+ot)/2,lt-.11,ct+.235+.296*Q,ot-$-.026,.113,.063)}for(const Q of[$+.069,ot-.069])o(r(ht,Q,0,ct,-Qr/2),E,0,.455,.873,.039,0,.133,.119)}if(it||(L(T,-rt+.087,$,ct-.086,fn,w.bars),L(T,ot,rt-.087,ct-.086,fn,w.bars)),w.balcony&&(x($n),a(ht,S,0,$n-.248,0,v,.114,B),L(ht,-rt+.088,rt-.088,ct-.088,$n)),w.enclosed){const Q={x:w.x,w:v,h:m.h,rise:m.rise},lt=$n-.19;a(ht,S,0,lt-.046,0,v,.095,B),Pt(r(ht,0,0,ct),0,Q,v,!0,"/"+w.enclosed,lt),Pt(r(ht,rt,0,0,Qr/2),1,Q,B,!1,"",lt)}let z=3.12;if(w.roof==="shed"||w.roof==="balcony"){const Q=w.balcony?5.13:Ue(3.55,m.h+.026);z=Q-Ue(.56,.23*B),Dt(Mt(ft,O,H),v+.51,v+.51,B+.45,z,Q,ct+.337,!0),z-=.133}else if(w.roof==="gable"||w.roof==="truss"){const Q=Ue(1.39,v*.235);if(V(ft,O,H%2?B:v,H%2?v:B,H%2?"cross":"gable",z,Q,.295,!0),w.roof==="gable")u(ht,_,[[-rt,z-.072],[rt,z-.072],[0,z+Q]],ct);else{a(ht,b,0,z+Q*.49,ct,.115,Q,.106);for(const lt of[-1,1])o(ht,b,0,z,lt*v*.26,z+Q*.5,ct,.094,.1)}}else if(w.roof==="hip")V(ft,O,H%2?B:v,H%2?v:B,"hip",3.08,.93,.414,!0),z=3.06;else if(w.roof==="span"&&(z=w.enclosed?$n-.26:m.h-.086,w.truss)){a(ht,b,0,z+m.rise*.5,ct,.105,m.rise,.12);for(const Q of[-1,1])o(ht,b,0,z,Q*v*.285,z+m.rise*.42,ct,.09,.089)}for(const Q of[-1,1]){const lt=Q*(rt-.09);w.roof!=="open"&&(a(ht,b,lt,(fn+z)/2,ct-.084,.133,z-fn,.143),a(ht,b,lt,fn+.069,ct-.084,.174,.144,.186),a(ht,b,lt,z-.119,ct-.084,.177,.14,.18));const vt=r(T,lt,0,0,-Qr/2);if(w.screen&&Q>0)for(let yt=.827;yt<z-.06;yt+=.187)a(ht,b,lt,yt,0,.066,.094,B-.125);else L(vt,-ct+.093,ct-.085,0,fn,w.bars);w.balcony&&L(r(ht,lt,0,0,-Qr/2),-ct+.085,ct-.082,0,$n)}if(w.roof!=="open"&&(a(ht,b,0,z-.071,ct-.079,v+.026,.143,.157),v>4.65&&!w.wide))for(const Q of[-v*.219,v*.219])K!==!1&&Q>$-.062&&Q<ot+.062||a(ht,b,Q,(fn+z)/2,ct-.082,.115,z-fn,.123)}const U=new Fe,nt={};for(const[w,v]of Object.entries(st))nt[w]=f(v),n.remove(v),U.add(nt[w]);U.add(f());function I(w,v,B=1,H=v[0]){const K=H?i.map(H):null;!!K!=!!w.map&&(w.needsUpdate=!0),w.map=K,w.color.set(zn(v)).multiplyScalar(B)}function G(w){const v=Br(w),B=v.roof[0]==="seam";for(const[H,K]of[[_,v.front],[h,v.side]])I(H,K,K[0]==="brick"?1.64:1.23);I(d,v.roof,1.31,B?null:v.roof[0]),I(M,v.roof,.88,null),I(S,v.soffits,1.22),I(C,v.soffits,1.08,v.soffits[0]==="plank"?"grain":null),I(R,v.windows,1.07,v.windows[1]>5?"grain":null),P.color.set(v.trim?zn(v.windows):b),I(y,v.base,.99),I(D,v.porch,1.25,"grain"),I(E,v.porch,1.07,"grain"),nt.guards.visible=v.guard,nt.rails.visible=v.rail,nt.seams.visible=B}return{model:U,roof:d,glass:N,lamps:j,update:G}}const ze=4.52,hi=7.02,be=.51,Hf=(hi-ze)/3,es=i=>hi-Math.abs(i)*Hf,ns="#1e2023",pr="#101216",Ce="#2c2d30";function W1(i){const{root:t,group:e,material:n,box:r,beam:s,pole:a,panel:o,polygon:c,batch:l}=zr(),u=new Fe,f=e(t),p=i.map("grain"),m=Ra(i.panorama),g=(k=.74)=>n("#ffffff",{roughness:k,map:p}),_=g(),h=g(),d=g(.57),M=g(),y=g(),S=g(.48),C=g(),P=g(.58),R=n(ns,{roughness:.65}),D=g(),E=g(),b=g(),N=g(.52),F=n("#acada6",{metalness:.28,roughness:.29}),q=new Cn({color:"#fff4c4"});function st(k,w,v,B,H,K=H,it=!1,ft=!1,O=0){const rt=e(k,0,0,O),ct=v-w,ht=Math.max(H,K)-B,T=(w+v)/2,x=ot=>H+(K-H)*(ot-w)/ct;function W(ot,z,Q,lt,vt){r(rt,ot,T,B+z/2+vt,Q,ct-2*vt,z,lt);for(const yt of[w+vt+z/2,v-vt-z/2]){const mt=x(yt)-vt;r(rt,ot,yt,(B+vt+mt)/2,Q,z,mt-B-vt,lt)}s(rt,ot,w+vt,x(w+vt)-z/2-vt,v-vt,x(v-vt)-z/2-vt,Q,z*1.1,lt)}if(c(rt,m,[[w,B],[v,B],[v,K],[w,H]],.075,(ot,z)=>[(ot-w)/ct,(z-B)/ht]),W(R,.064,.088,.135,0),W(S,.073,.102,.089,.056),W(pr,.016,.093,.055,.123),r(rt,R,T,B-.004,.103,ct+.06,.03,.21),r(rt,pr,T,B-.03,.065,ct+.024,.022,.1),it){const ot=x(T)-.055;r(rt,S,T,(B+ot)/2,.11,.103,ot-B-.08,.086);for(const z of[-.055,.055])r(rt,pr,T+z,(B+ot)/2,.087,.013,ot-B-.098,.037)}if(ft){const ot=x(T)-.135,z=K>H?v:w;r(rt,S,(z+T)/2,ot,.112,Math.abs(T-z)-.075,.07,.07)}}for(const k of[-1,1]){const w=e(t,k*4.5,0,0,k*Math.PI/2),v=k===-1?.4:-.4,B=v-.62,H=v+.62;o(w,y,-2.945,2.945,0,be,-.045),c(w,_,[[-3,be],[3,be],[3,ze],[0,hi],[-3,ze]],0);const K=e(f,k*4.5,0,0,k*Math.PI/2);c(K,h,[[B,be],[H,be],[H,es(H)],[0,hi],[B,es(B)]],.048);for(const it of[B,H])r(K,E,it,(es(it)+be)/2,.033,.044,es(it)-be,.066);r(w,Ce,0,be-.003,-.002,6.03,.045,.112);for(const it of[-1,1]){const ft=it*3;r(w,D,ft,(ze+be)/2,.074,.096,ze-be,.15),s(w,b,0,hi-.048,ft*1.014,ze-.08,.101,.148,.22),s(w,P,0,hi+.059,ft*1.029,ze+.059-.078,.19,.107,.06),r(w,P,ft*1.018,ze-.006,.19,.061,.113,.063)}k===-1?(st(w,-1.98,B-.012,1.19,3.126,3.126,!0),st(w,H+.012,1.995,1.19,3.126),st(w,-1.98,B-.012,3.81,4.84,6.3,!0,!0),st(w,H+.012,1.995,3.81,5.63,4.84)):(st(w,H+.012,1.995,1.19,3.126,3.126,!0),st(w,H+.012,1.995,3.81,6.3,4.84,!0,!0),st(w,-1.98,B-.012,3.81,4.84,5.63))}for(const k of[-1,1]){const w=e(t,0,0,3*k,k===1?0:Math.PI);o(w,y,-4.455,4.455,0,be,-.055),o(w,h,-4.5,4.5,be,ze,0),r(w,Ce,0,be-.01,0,9,.044,.095),r(w,E,0,ze-.035,0,9.045,.075,.096);for(const it of[-4.47,4.47])r(w,E,it,(ze+be)/2,.03,.084,ze-be,.056);k===1?(st(w,-3.22,-1.705,2.21,2.927,2.927,!0,0,.03),st(w,1.92,3.432,2.21,2.927,2.927,!0,0,.03)):st(w,-.73,.574,2.46,3.128,3.128,!0,0,.03);const v=e(w,0,ze,0);v.rotation.x=-Math.atan(1/Hf);const B=Math.hypot(3,hi-ze);r(v,b,0,B/2-.046,-.016,9.36,B+.11,.132),o(v,d,-4.706,4.706,-.105,B+.084,.055),r(v,P,0,-.071,.009,9.42,.09,.121);for(const it of[-4.682,4.682])r(v,P,it,B/2,.055,.066,B+.222,.057);const H=e(v);for(let it=-9;it<=9;it++)r(H,N,it*.48,B/2,.08,.032,B+.18,.061);const K=e(v);for(let it=-7;it<=7;it++){const ft=it*.629;r(K,P,ft,.744,.091,.071,.285,.068),r(K,P,ft,.745,.167,.031,.083,.194),r(K,P,ft,.806,.171,.033,.235,.034).rotation.x=-.8}for(const it of[.154,.23])a(K,P,-4.55,.724,it,4.55,.724,it,.022);u.add(l(K),l(H)),v.remove(K,H)}r(t,P,0,hi+.093,0,9.46,.092,.146);const j=e(t,.18,0,3);function Z(){const k=e(j);r(k,pr,0,1.644,.075,1.153,2.283,.166),r(k,Ce,0,1.655,.144,1.039,2.125,.095),r(k,ns,0,1.66,.196,.958,2.048,.033);for(let w=0;w<6;w++)r(k,pr,0,.94+w*.273,.213,.923,.008,.01);r(k,F,-.393,1.57,.225,.045,.194,.024),a(k,F,-.397,1.62,.224,-.397,1.62,.302,.022),a(k,F,-.397,1.62,.298,-.263,1.62,.298,.019),r(k,Ce,0,.573,.19,1.11,.042,.119);for(const w of[-.773,.773]){r(k,pr,w,2.315,.096,.156,.351,.17),r(k,q,w,2.31,.099,.16,.148,.173);for(const v of[-1,1])r(k,ns,w+.069*v,2.31,.175,.026,.29,.033)}}Z(),r(j,Ce,0,.223,.741,1.98,.424,1.477),o(j,y,-.986,.986,0,.455,1.498);for(const k of[-1,1]){const w=e(j,k*.996,0,0,k*Math.PI/2);o(w,y,Math.min(-1.5*k,0),Math.max(-1.5*k,0),0,.456,0)}for(let k=0;k<11;k++)r(j,C,0,.5,.07+k*.138,2.058,.096,.133);for(const k of[-.915,.915])r(j,C,k,1.838,1.418,.15,2.58,.15),r(j,C,k,3.05,1.42,.19,.12,.19),r(j,Ce,k,.607,1.42,.167,.113,.169);r(j,C,0,3.146,1.418,2.383,.151,.156);const at=e(j,0,3.608,0);at.rotation.x=.248,r(at,M,0,-.075,.96,2.44,.15,1.97),r(at,d,0,.029,.957,2.54,.063,2.054);const tt=e(at);for(let k=-6;k<=6;k++)r(tt,P,.197*k,.062,.957,.027,.036,2.054);const pt=l(tt);at.remove(tt);for(const k of[-1,1])r(at,P,k*1.246,.023,.975,.06,.122,2.035),r(at,b,k*1.206,-.104,.974,.055,.119,1.99);r(at,b,0,-.105,1.93,2.452,.116,.068),r(at,P,0,.016,1.98,2.55,.109,.066),a(at,Ce,-1.276,-.019,2.051,1.277,-.019,2.051,.061),a(j,Ce,1.104,3.091,1.971,1.104,2.961,1.971,.05),a(j,Ce,1.104,2.975,1.971,1.104,2.78,1.49,.05),a(j,Ce,1.104,2.806,1.49,1.104,.21,1.49,.05),a(j,Ce,1.104,.225,1.49,1.104,.145,1.691,.051);for(const k of[.5,1.642,2.7])a(j,ns,1.104,k-.02,1.49,1.104,k+.022,1.49,.064);for(let k=0;k<3;k++)r(j,C,-1.179-.298*k,.382-.135*k,.75,.314,.065,1.516),r(j,Ce,-1.168-.298*k,.335-.135*k,.75,.27,.055,1.51);for(const k of[.128,1.397])s(j,Ce,-1,.37,-1.873,-.018,k,.113,.105);const gt=e(j);for(let k=0;k<4;k++){const w=.747+k*.212;r(gt,Ce,0,w,1.506,1.96,.14,.069),r(gt,Ce,.967,w,.721,.069,.14,1.38),s(gt,Ce,-.944,w,-1.926,w-.423,1.505,.124,.068)}r(gt,Ce,-1.913,.565,1.504,.088,1.068,.088),r(gt,Ce,.949,.986,.088,.085,.936,.085);const xt=l(gt);j.remove(gt);const Pt=e(t);for(const k of[-1,1]){const w=e(Pt,0,0,k*3,k===1?0:Math.PI);for(let B=-22;B<=22;B++)r(w,E,.2*B-.016,(be+ze)/2,.011,.016,ze-be,.029);const v=e(Pt,k*4.5,0,0,k*Math.PI/2);for(let B=-3;B<=3;B++){const H=B*.2-.4*k-.012,K=es(H)-be;r(v,E,H,K/2+be,.059,.015,K,.031)}}const Dt=l(f);t.remove(f);const Mt=l(Pt);t.remove(Pt);const[V,L,U,nt]=u.children;u.add(l(),Mt,xt,Dt,pt);function I(k,w,v=1,B=w[0]){const H=B?i.map(B):null;!!H!=!!k.map&&(k.needsUpdate=!0),k.map=H,k.color.set(zn(w)).multiplyScalar(v)}function G(k){const w=Br(k);I(_,w.front,1.21),I(h,w.side,1.13),I(E,w.side,.91,null),I(d,w.roof,1.14,w.roof[0]==="seam"?null:w.roof[0]),I(N,w.roof,1.04,null),I(P,w.roof,.81,null),I(D,w.front,1.02,w.front[0]==="plank"?"grain":null),I(M,w.soffits,1.125),I(b,w.soffits,1.04,w.soffits[0]==="plank"?"grain":w.soffits[0]),I(C,w.porch,1.05,"grain"),I(y,w.base,.825),I(S,w.windows,.99,w.windows[1]>5?"grain":null),R.color.set(w.trim?zn(w.windows):ns),V.visible=U.visible=w.guard,L.visible=nt.visible=w.roof[0]==="seam",pt.visible=["metal","seam"].includes(w.roof[0]),xt.visible=w.rail,Mt.visible=w.side[0]==="metal",Dt.visible=!w.uniform&&(w.side[0]!==w.front[0]||w.side[1]!==w.front[1])}return{model:u,update:G,glass:m,roof:d,lamps:[[-.59,2.31,3.54],[.95,2.31,3.54],[.16,2.79,4.24]]}}const Xe=4.45,xe=5.075,mr=xe-2.15,po=xe-4.61,Li=xe-1.5,gr=.35,yn=.705,un=3.665,pa=7.79,xs=.45,mo=Math.atan(xs),X1=Math.hypot(1,xs),bn=i=>pa-xs*Math.abs(i),ue="#fbfaf5",fi="#2b2c31",sa="#18191c";function q1(i){const{root:t,group:e,material:n,box:r,beam:s,pole:a,panel:o,polygon:c,batch:l}=zr(),u=(V=.74)=>n(ue,{roughness:V}),f=u(),p=u(),m=u(),g=u(),_=u(),h=u(.52),d=u(.53),M=u(),y=u(),S=Ra(i.panorama),C=u(.52),P=u(),R=n("#bebeb6",{roughness:.36,metalness:.3}),D=new Cn({color:"#fff6d3"}),E={rails:e(t),guards:e(t),seams:e(t),carport:e(t),carSeams:e(t),carGuards:e(t)};function b(V,L,U,nt,I,G=I,k=0,w=0,v=!1){const B=U-L,H=Math.max(I,G)-nt,K=(L+U)/2,it=ft=>I+(G-I)*(ft-L)/B;c(V,S,[[L,nt],[U,nt],[U,G],[L,I]],.076,(ft,O)=>[(ft-L)/B,(O-nt)/H]);for(const[ft,O,rt,ct,ht]of[[P,.059,.073,.135,0],[C,.062,.105,.086,.049],[sa,.013,.089,.041,.108]]){r(V,ft,K,nt+O/2+ht,rt,B-2*ht,O,ct);for(const T of[L+ht+O/2,U-ht-O/2]){const x=it(T)-ht;r(V,ft,T,(nt+ht+x)/2,rt,O,x-nt-ht,ct)}s(V,ft,L+ht,it(L+ht)-O/2-ht,U-ht,it(U-ht)-O/2-ht,rt,O*1.1,ct)}if(r(V,P,K,nt,.108,B+.054,.029,.225),r(V,fi,K,nt-.029,.065,B+.02,.02,.098),k){const ft=L+B*k,O=it(ft)-.066;if(r(V,sa,ft,(nt+O)/2,.086,.1,O-nt-.09,.038),r(V,C,ft,(nt+O)/2,.108,.078,O-nt-.08,.091),v){const rt=G>I?U:L;r(V,C,(ft+rt)/2,it(ft)-.132,.107,Math.abs(ft-rt)-.075,.068,.075)}}w&&(r(V,sa,K,w,.085,B-.14,.091,.032),r(V,C,K,w,.106,B-.15,.065,.08))}function N(V,L,U,nt,I=nt,G=!1){o(V,m,L,U,0,gr,0),r(V,fi,(L+U)/2,gr,.002,U-L,.044,.089),o(V,f,L,U,gr,un,0,(w,v)=>[w/2.26,v/1.88]);const k=[[U,I]];G&&k.push([0,bn(0)-.055]),c(V,p,[[L,un],[U,un],...k,[L,nt]],0),r(V,fi,(L+U)/2,un,.014,U-L,.031,.048);for(const[w,v]of[[L,nt],[U,I]])r(V,ue,w,(v+un)/2,.015,.087,v-un,.064)}const F=e(t,0,0,xe),q=e(t,0,0,-xe,Math.PI),st=e(t,0,0,mr),j=e(t,0,0,Li);for(const[V,L,U]of[[F,-2.5,1.95],[q,-Xe,Xe],[st,-Xe,-2.5],[j,1.95,Xe]])N(V,L,U,bn(L)-.055,bn(U)-.055,L<0&&U>0);for(const[V,L,U]of[[-2.01,-.23,.4],[.2,1.42,0]])b(F,V,L,1.12,3.126,3.126,U,1.688),b(F,V,L,4.117,bn(V)-.57,bn(L)-.57,U,4.71);for(const[V,L]of[[-2.36,-.56],[.56,2.36]])b(q,V,L,4.151,bn(V)-.56,bn(L)-.56,.5,4.72,!0);b(q,-2.36,-.56,1.11,3.12,3.12,.41,1.67);for(const V of[1.01,2.756])b(q,V-.44,V+.44,1.595,3.12);for(const V of[-1,1]){const L=e(t,V*Xe,0,0,V*Math.PI/2);V>0?(N(L,-Li,xe,bn(Xe)-.055),b(L,.124,1.01,3.056,4.882)):(N(L,-xe,mr,bn(Xe)-.055),b(L,-1.035,-.185,1.58,3.08));const U=V>0?1.95:-2.5,nt=e(t,U,0,0,V*Math.PI/2);if(N(nt,V>0?-xe:mr,V>0?-Li:xe,bn(U)-.055),V>0)for(const I of[yn,un])b(nt,-4.86,-3.82,I+.013,I+2.28,I+2.28,0,I+.61),r(nt,R,-3.983,I+.994,.164,.149,.032,.058)}const Z=e(st,-3.342,yn,0);r(Z,sa,0,1.095,.055,1.144,2.21,.13),r(Z,fi,0,1.066,.118,1.037,2.136,.122),r(Z,"#393839",0,1.061,.177,.976,2.069,.048);for(let V=0;V<5;V++)r(Z,fi,0,.331+V*.336,.201,.966,.009,.009);r(Z,R,-.388,1,.212,.059,.196,.035),a(Z,R,-.388,1.036,.22,-.388,1.036,.309,.019),a(Z,R,-.388,1.036,.309,-.215,1.036,.309,.019);for(const[V,L]of[[st,-4.105],[j,2.35],[j,4.08]]){r(V,fi,L,2.638,.084,.144,.319,.161);for(const U of[2.499,2.777])r(V,D,L,U,.095,.15,.044,.164)}function at(V,L,U,nt,I,G=!1){const k=L-V,w=nt-U,v=(V+L)/2,B=(U+nt)/2;if(!G){const ft=e(t,0,0,nt);o(ft,m,V,L,0,gr,0);for(const[O,rt]of[[V,-1],[L,1]]){const ct=e(t,O,0,B,rt*Math.PI/2);o(ct,m,-w/2,w/2,0,gr,0)}r(t,fi,v,gr,B,k+.024,.035,w+.027)}const H=G?y:_;for(let ft=0;ft<3;ft++)r(t,H,v,I-.102-ft*.109,B,k,.105,w);r(t,fi,v,I-.056,B,k+.032,.025,w+.032);const K=Math.ceil(w/.138),it=w/K;for(let ft=0;ft<K;ft++)r(t,g,v,I-.022,U+(ft+.5)*it,k+.024,.044,it-.005)}at(-Xe,-2.5,mr,xe,yn),at(1.95,Xe,Li,xe,yn),at(Xe,7.95,po,xe,yn),at(1.95,Xe,Li,xe,un,!0),r(t,y,3.215,un-.207,xe+.018,2.601,.308,.085),r(t,M,3.2,un-.392,(xe+Li)/2,2.5,.04,1.51);for(const[V,L]of[[-Xe,-2.5],[1.95,Xe]]){const U=(V+L)/2,nt=L-V;for(let I=0;I<3;I++){const G=yn*(3-I)/4,k=xe+.158+I*.3;r(t,g,U,G-.034,k,nt,.068,.342),r(t,_,U,G-.105,k+.11,nt-.079,.081,.05)}for(const I of[-1,1]){const G=U+I*(nt/2-.078),k=e(t,G,0,xe,-Math.PI/2);s(k,_,-.024,.491,.869,.043,0,.152,.108);const w=e(E.rails,G,0,xe,-Math.PI/2);for(const[v,B]of[[0,yn],[.883,.169]])r(w,ue,v,B+.422,0,.09,.859,.094),r(w,ue,v,B+.858,0,.115,.035,.114);for(let v=0;v<4;v++)s(w,ue,0,.913+.188*v,.883,.377+.188*v,0,.092,.057)}}function tt(V,L,U,nt,I,G,k=0,w=2){const v=e(t,V,nt,L,k),B=I*G+.05;for(let H=0;H<=w;H++)r(v,ue,H*U/w,B/2,0,.098,B,.095);for(let H=0;H<I;H++)r(v,ue,U/2,.132+H*G,.046,U+.06,.117,.05);r(v,ue,U/2,B,.004,U+.123,.047,.118)}tt(2.023,4.99,2.353,un,4,.21,0,1),tt(4.376,4.99,1.36,un,4,.21,Math.PI/2,1),tt(4.501,4.996,3.362,yn,4,.21),tt(7.86,4.995,4.45,yn,4,.21,Math.PI/2),tt(4.5,po+.074,3.37,yn,10,.21);for(let V=0;V<25;V++)r(t,ue,-4.39,.853+.185*V,3.983,.065,.101,2.104);for(const V of[-4.396,4.399])r(t,ue,V,3.129,5.01,.135,4.895,.137),r(t,ue,V,3.127,V<0?mr+.045:Li+.045,.119,4.888,.116);const pt=E.carport;r(pt,"#7c7972",-6.284,-.019,-1.075,3.669,.085,8.29);for(let V=0;V<6;V++)for(let L=0;L<14;L++){const U=["#b8b5ae","#bab7b0","#b3b0a9"][(V*7+L*L+2*V*L)%3];r(pt,U,-7.795+V*.605,.037,-4.91+L*.59,.6,.035,.583)}function gt(V,L,U,nt,I,G,k=!1){const w=k?E.carport:t,v=k?E.carGuards:E.guards,B=k?E.carSeams:E.seams,H=nt-(U-L)*xs,K=(U-L)*X1,it=(I+G)/2,ft=G-I,O=(L+U)/2*V,rt=o(w,h,-ft/2,ft/2,0,K,0);rt.position.set(U*V,H,it),rt.rotation.set(mo-Math.PI/2,V*Math.PI/2,0,"YXZ");function ct(z,Q,lt,vt,yt){r(w,z,O,(nt+H)/2+Q,lt,K,vt,yt).rotation.z=-V*mo}ct(M,-.127,it,.195,ft-.04);for(const z of[I,G])ct(y,-.125,z,.206,.113),ct(d,-.014,z,.073,.145);r(w,y,U*V,H-.133,it,.098,.193,ft+.084),r(w,d,U*V,H-.024,it,.119,.052,ft+.158);const ht=V*(U+.107);a(w,ue,ht,H-.169,I-.06,ht,H-.169,G+.06,.083,12);for(let z=0;z<ft;z+=.89)r(w,ue,V*(U+.06),H-.199,I+.12+z,.145,.045,.045);const T=V*(L?8.028:4.573),x=I+.738,W=H-.382;a(w,ue,ht,H-.165,x,ht,W,x,.055),a(w,ue,ht,W,x,T,W-.186,x,.055),a(w,ue,T,W-.186,x,T,.445,x,.055),a(w,ue,T,.445,x,T+.164*V,.317,x,.056);for(let z=0;z<ft/.495;z++){const Q=I+.193+z*.495;if(Q>G-.064)break;r(B,d,O,(nt+H)/2+.023,Q,K,.058,.032).rotation.z=-V*mo}const $=V*(U-.55),ot=H+.55*xs;for(const z of[.095,.184])a(v,d,$,ot+z,I+.2,$,ot+z,G-.2,.019);for(let z=I+.35;z<G-.22;z+=.768)r(v,d,$,ot+.087,z,.093,.23,.033)}for(const V of[-1,1]){gt(V,0,5.31,pa,-5.725,5.725);const L=V===-1,U=L?E.carport:t,nt=L?-xe:po,I=L?mr:xe,G=(nt+I)/2,k=I-nt;gt(V,Xe,8.588,4.92,nt-.597,I+.626,L);const w=L?4:1;for(let v=0;v<=w;v++){const B=nt+.074+(k-.148)*v/w,H=L?.114:yn;r(U,ue,V*7.884,(H+3.146)/2,B,.156,3.146-H,.162),r(U,ue,V*7.884,2.955,B,.207,.195,.214),L&&r(U,"#747679",V*7.884,.123,B,.197,.246,.197)}r(U,ue,V*7.884,2.963,G,.181,.202,k+.635),r(U,ue,V*4.538,4.546,G,.177,.198,k+.122);for(const v of[.1,.51,.91])r(t,ue,V*Xe,5.236,-xe+v*2*xe,.178,.174,.198);for(const v of[1.926,4.414])r(t,ue,v*V,bn(v)-.259,0,.166,.193,11.599)}a(t,d,0,pa,-5.823,0,pa,5.823,.112,12);const xt=new Fe,Pt={};for(const[V,L]of Object.entries(E))Pt[V]=l(L),t.remove(L),xt.add(Pt[V]);xt.add(l());function Dt(V,L,U=1,nt=L[0]){const I=nt?i.map(nt):null;!!I!=!!V.map&&(V.needsUpdate=!0),V.map=I,V.color.set(zn(L)).multiplyScalar(U)}function Mt(V){const L=Br(V),U=L.roof[0]==="seam";for(const[nt,I]of[[f,L.front],[p,L.side]]){const G=I[0]==="brick"&&I[1]===0,k=I[0]==="brick"?1.55:I[0]==="siding"&&I[1]===5?.78:1.26;Dt(nt,I,G?1.98:k,G?"sand":I[0]),G&&nt.color.multiply(new Kt(1,1.14,1.38))}Dt(h,L.roof,1.33,U?null:L.roof[0]),Dt(d,L.roof,.85,null),Dt(C,L.windows,1.07,L.windows[1]>5?"grain":null),P.color.set(L.trim?zn(L.windows):ue),Dt(M,L.soffits,1.23),Dt(y,L.soffits,1.08,L.soffits[0]==="plank"?"grain":null),Dt(m,L.base),Dt(g,L.porch,1.17,"grain"),Dt(_,L.porch,1.03,"grain"),Pt.rails.visible=L.rail,Pt.carport.visible=L.carport,Pt.guards.visible=L.guard,Pt.seams.visible=U,Pt.carGuards.visible=L.carport&&L.guard,Pt.carSeams.visible=L.carport&&U}return{model:xt,update:Mt,glass:S,roof:h,lamps:[[-4.07,2.713,3.344],[2.45,2.69,4.013],[4.12,2.705,4.03],[6.76,2.706,2.56]]}}const go=4.5,tf=3,dn=.39,Ne=-.2,je=3.365,Pe=4.93,de=3.48,pn=1.74,Ln=5.02,xr=Math.PI/6,aa=Math.cos(xr),Nc=Math.tan(xr),oa=je+de*Nc,ca=je+pn*Nc,Me="#fbfaf3",sn="#25262a",_o="#141517";function Y1(i){const{root:t,group:e,material:n,add:r,box:s,beam:a,pole:o,panel:c,polygon:l,batch:u}=zr(),f=(I=.76)=>n(Me,{roughness:I}),p=f(),m=f(),g=f(.68),_=f(.57),h=n(Me,{side:mn}),d=f(),M=f(),y=f(),S=f(.55),C=f(),P=f(),R=Ra(i.panorama),D=new Cn({color:"#fff1bd"}),E={guards:e(t),rails:e(t),seams:e(t)},b=n("#33343a",{metalness:.18,roughness:.36}),N=n("#b9b7ac",{metalness:.32,roughness:.27});function F(I,G,k,w,v,B=!0){const H=e(I,G,k,0),K=w/2,it=v/2;c(H,R,-K,K,-it,it,.067,(ft,O)=>[ft/w+.5,O/v+.5]);for(const ft of[-1,1])s(H,_o,0,ft*(it-.054),.075,w,.026,.034),s(H,_o,ft*(K-.054),0,.075,.026,v,.034),s(H,S,0,ft*(it-.018),.09,w,.079,.075),s(H,S,ft*(K-.018),0,.09,.079,v,.075),s(H,y,ft*(K+.061),-.036,.07,.092,v+.294,.14),s(H,y,ft*(K+.061),-.036,.144,.083,v+.294,.012);B&&(s(H,sn,0,0,.074,.096,v-.08,.034),s(H,S,0,0,.095,.075,v-.07,.072),s(H,S,.021,0,.122,.016,v-.124,.033)),s(H,y,0,-it-.052,.065,w+.144,.117,.13),s(H,y,0,-it+.004,.115,w+.26,.035,.16),s(H,y,0,it+.059,.077,w+.331,.105,.154),s(H,y,0,it+.118,.083,w+.392,.031,.176),s(H,y,0,it+.018,.081,w+.25,.03,.163)}function q(I,G,k,w){s(I,"#787674",G,k,.037,w,w,.069);for(const v of[-1,1])s(I,Me,G+w*.446*v,k,.063,w*.11,w,.068),s(I,Me,G,k+w*.446*v,.063,w,.11*w,.068);for(let v=-2;v<=2;v++)s(I,"#efeee7",G,k+v*w*.151,.069,w*.779,w*.103,w*.11).rotation.x=-.527}function st(I,G,k){const w=e(I,G,k,0);s(w,sn,0,.13,.033,.098,.244,.065),o(w,sn,0,.18,.04,0,.231,.164,.015),o(w,sn,0,.231,.164,0,.161,.164,.016);const v=r(w,new Si(.026,.171,.112,4),sn,0,.127,.164);v.rotation.y=Math.PI/4,s(w,D,0,-.042,.164,.151,.22,.151);for(const H of[-1,1])for(const K of[-1,1])s(w,sn,H*.078,-.041,.164+K*.078,.018,.228,.018);for(const H of[-.149,.074])s(w,sn,0,H,.164,.2,.031,.2);const B=r(w,new Si(.141,.033,.066,4),sn,0,-.197,.164);B.rotation.y=Math.PI/4}for(const I of[-1,1]){const G=e(t,I*go,0,0,I*Math.PI/2),k=e(t,0,0,I*tf,I===1?0:Math.PI);c(G,M,-2.962,2.962,0,dn,-.038),c(k,M,-4.462,4.462,0,dn,-.038),s(G,sn,0,dn-.009,-.008,6,.037,.119),s(k,sn,0,dn-.009,-.008,9,.037,.119);const w=oa-tf*Nc-.055;l(G,m,[[-3,dn],[3,dn],[3,w],[0,oa-.055],[-3,w]],0),c(k,p,-go,go,dn,w,0);for(const v of[-1,1]){const B=w-dn-.055;s(k,Me,v*4.462,dn+B/2,.006,.12,B,.079),s(G,Me,v*2.961,dn+B/2,.006,.12,B,.079),F(G,v*1.285,2.229,1.128,1.28),st(G,v*2.408,2.503)}q(G,0,4.635,.421),I===1?(F(k,-2.785,2.229,1.128,1.28),st(k,-.54,2.375)):F(k,.548,2.567,.59,.614,!1)}function j(I,G){l(I,g,G,0),l(I,h,G,-.121,(k,w)=>[k/1.26,w/1.26])}function Z(I,G,k){const w=e(t,I,je,G,k);return w.rotation.set(xr-Math.PI/2,w.rotation.y,0,"YXZ"),w}function at(I,G,k){const w=(G+k)/2,v=k-G;s(I,d,w,je-.126,de-.022,v,.219,.079),s(I,_,w,je-.017,de+.009,v,.048,.045),s(I,Me,w,je-.112,de+.067,v,.121,.113),o(I,Me,G,je-.167,de+.081,k,je-.167,de+.081,.053,12),s(I,Me,w,je-.045,de+.127,v,.028,.026);for(let B=G+.18;B<k;B+=.7)s(I,"#dcdad3",B,je-.137,de+.11,.026,.11,.053)}function tt(I,G){const k=(w,v,B,H)=>o(I,Me,G,w,v,G,B,H,.051,14);k(je-.125,de+.05,3.012,de+.05),k(3.018,de+.05,2.87,3.122),k(2.876,3.122,.523,3.122),k(.536,3.122,.39,3.297);for(const w of[.611,1.683,2.785])o(I,"#d6d5d2",G,w-.024,3.122,G,w+.024,3.122,.062,12),s(I,"#bbbcb6",G,w,3.039,.061,.043,.09)}const pt=de/aa,gt=pn/aa;for(const I of[-1,1]){const G=e(t,0,0,0,I===1?0:Math.PI),k=Z(0,de*I,G.rotation.y),w=I===1?[[-Pe,Ne-pn],[Ne+pn,Pe]]:[[-Pe,Pe]];I===1?(j(k,[[-Pe,0],[Ne-pn,0],[Ne,gt],[Ne,pt],[-Pe,pt]]),j(k,[[Ne,gt],[Ne+pn,0],[Pe,0],[Pe,pt],[Ne,pt]])):j(k,[[-Pe,0],[Pe,0],[Pe,pt],[-Pe,pt]]);for(const[ft,O]of w){at(G,ft,O);const rt=e(E.guards,0,je,I*de,G.rotation.y);rt.rotation.set(xr-Math.PI/2,rt.rotation.y,0,"YXZ");for(const ct of[.068,.146])o(rt,_,ft+.11,.568,ct,O-.11,.568,ct,.018);for(let ct=ft+.17;ct<O-.096;ct+=.698)s(rt,_,ct,.568,.08,.033,.081,.178),s(rt,_,ct,.568,.016,.063,.17,.041)}const v=e(E.seams,0,je,I*de,G.rotation.y);v.rotation.set(xr-Math.PI/2,v.rotation.y,0,"YXZ");for(let ft=-Pe+.19;ft<Pe;ft+=.48){const O=I===1?Math.max(0,pn-Math.abs(ft-Ne))/aa:0;s(v,_,ft,(pt+O)/2,.022,.028,pt-O,.047)}for(const ft of[-1,1])tt(G,4.315*ft),s(k,d,ft*(Pe-.024),pt/2,-.109,.064,pt+.031,.176),s(k,_,ft*Pe,pt/2,-.025,.072,pt+.055,.088);const B=Z(Ne+I*pn,0,I*Math.PI/2),H=de-pn,K=[[de,0],[Ln,0],[Ln,gt],[H,gt]];j(B,I<0?K:K.reverse().map(([ft,O])=>[-ft,O])),s(B,d,-I*(Ln-.021),gt/2,-.109,.068,gt+.052,.182),s(B,_,-I*Ln,gt/2,-.023,.074,gt+.047,.083),s(B,d,-I*(de+Ln)/2,.018,-.133,Ln-de,.087,.188),s(B,_,-I*(de+Ln)/2,-.017,-.014,Ln-de,.074,.061),o(t,_,Ne+I*pn,je+.025,de,Ne,ca+.025,H,.045);const it=e(E.seams,Ne+I*pn,je,0,I*Math.PI/2);it.rotation.set(xr-Math.PI/2,it.rotation.y,0,"YXZ");for(let ft=Ln-.205;ft>H;ft-=.48){const O=Math.max(0,de-ft)/aa;s(it,_,-I*ft,(O+gt)/2,.022,.028,gt-O,.047)}}o(t,_,-Pe-.032,oa,0,Pe+.032,oa,0,.082,12),o(t,_,Ne,ca,de-pn,Ne,ca,Ln+.058,.065,12);const xt=e(t,Ne,0,3),Pt=e(xt,0,0,1.5),Dt=e(xt,.559,.737,0);s(Dt,y,0,1.077,.059,1.111,2.223,.118),s(Dt,_o,0,1.052,.101,1.026,2.116,.123),s(Dt,b,0,1.06,.153,.939,2.03,.072);for(const I of[.524,1.573])s(Dt,sn,0,I,.19,.752,.825,.021),s(Dt,b,0,I,.204,.688,.744,.022);s(Dt,N,-.385,.923,.222,.056,.209,.029),o(Dt,N,-.382,.984,.221,-.382,.984,.301,.02),o(Dt,N,-.382,.984,.301,-.224,.984,.301,.016),s(Dt,sn,0,.007,.098,1.107,.046,.314),l(Pt,m,[[-1.512,3.107],[1.512,3.107],[1.512,3.375],[0,ca-.101],[-1.512,3.375]],0),q(Pt,0,3.776,.294),s(xt,h,0,3.185,.863,3.028,.105,1.914);for(const I of[-1.51,1.51])s(xt,d,I,3.223,.756,.081,.177,1.505);s(Pt,d,0,3.116,0,3.085,.137,.16),s(Pt,Me,0,3.04,0,2.499,.046,.127),c(Pt,M,-1.23,1.23,0,dn,-.026);for(const I of[-1,1]){const G=e(xt,1.228*I,0,0,I*Math.PI/2);c(G,M,Math.min(0,-I*1.493),Math.max(0,-I*1.493),0,dn,0),s(xt,Me,I*1.173,1.898,1.417,.139,2.348,.14);for(const k of[.764,2.995])s(xt,Me,I*1.173,k,1.417,.177,.084,.173)}s(xt,sn,0,.401,.75,2.508,.046,1.527);for(let I=0;I<3;I++)s(xt,P,0,.465+I*.09,.75,2.508,.087,1.518);for(let I=0;I<11;I++)s(xt,C,0,.705,.07+I*.138,2.558,.062,.133);for(let I=0;I<3;I++)s(Pt,C,.593,.526-I*.18,.151+I*.294,1.199,.064,.315),s(Pt,P,.593,.438-I*.18,.255+I*.294,1.14,.129,.062);for(const I of[.051,1.136]){const G=e(Pt,I,0,0,-Math.PI/2);a(G,P,0,.528,.865,.029,0,.152,.1)}const Mt=e(E.rails,Ne,0,3);for(const I of[-1.172,1.172])s(Mt,Me,I,1.183,.111,.106,.901,.104);s(Mt,Me,.014,1.18,1.439,.113,.92,.116);for(const I of[.014,1.172])s(Mt,Me,I,.555,2.387,.113,1.11,.116),s(Mt,Me,I,1.12,2.387,.149,.046,.145);for(let I=0;I<3;I++){const G=.965+I*.305;s(Mt,Me,-.581,G,1.476,1.194,.126,.069);for(const k of[-1.172,1.172])s(Mt,Me,k,G,.762,.068,.126,1.304);for(const k of[.014,1.172]){const w=e(Mt,k,0,0,-Math.PI/2);a(w,Me,1.456,G,2.396,G-.553,0,.121,.071)}}const V=new Fe,L={};for(const[I,G]of Object.entries(E))L[I]=u(G),V.add(L[I]),t.remove(G);V.add(u());function U(I,G,k=1,w=G[0]){const v=w?i.map(w):null;!!v!=!!I.map&&(I.needsUpdate=!0),I.map=v,I.color.set(zn(G)).multiplyScalar(k)}function nt(I){const G=Br(I);U(m,G.front,1.31),U(p,G.side,1.21),U(g,G.roof,1.35,G.roof[0]==="seam"?null:G.roof[0]),U(_,G.roof,.82,null),U(h,G.soffits,1.175),U(d,G.soffits,1.03,G.soffits[0]==="plank"?"grain":null),U(S,G.windows,1.05,G.windows[1]>5?"grain":null),y.color.set(G.trim?zn(G.windows):Me),U(C,G.porch,1.2,"grain"),U(P,G.porch,1.04,"grain"),U(M,G.base,.972),L.guards.visible=G.guard,L.rails.visible=G.rail,L.seams.visible=G.roof[0]==="seam"}return{model:V,update:nt,glass:R,roof:g,lamps:[[-.54,2.36,3.55],...[-1,1].flatMap(I=>[-2.408,2.408].map(G=>[I*5.04,2.5,G]))]}}const is=new Y;function hn(i,t,e,n,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;is.copy(t),is[n]=0,is.normalize();const l=.5*a/(a+o),u=1-is.angleTo(i)/c;return Math.sign(is[e])===1?u*l:o/(a+o)+l+l*(1-u)}class Bi extends Wi{constructor(t=1,e=1,n=1,r=2,s=.1){const a=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new Y,l=new Y,u=new Y(t,e,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,p=this.attributes.normal.array,m=this.attributes.uv.array,g=f.length/6,_=new Y,h=.5/a;for(let d=0,M=0;d<f.length;d+=3,M+=2)switch(c.fromArray(f,d),l.copy(c),l.x-=Math.sign(l.x)*h,l.y-=Math.sign(l.y)*h,l.z-=Math.sign(l.z)*h,l.normalize(),f[d+0]=u.x*Math.sign(c.x)+l.x*s,f[d+1]=u.y*Math.sign(c.y)+l.y*s,f[d+2]=u.z*Math.sign(c.z)+l.z*s,p[d+0]=l.x,p[d+1]=l.y,p[d+2]=l.z,Math.floor(d/g)){case 0:_.set(1,0,0),m[M+0]=hn(_,l,"z","y",s,n),m[M+1]=1-hn(_,l,"y","z",s,e);break;case 1:_.set(-1,0,0),m[M+0]=1-hn(_,l,"z","y",s,n),m[M+1]=1-hn(_,l,"y","z",s,e);break;case 2:_.set(0,1,0),m[M+0]=1-hn(_,l,"x","z",s,t),m[M+1]=hn(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),m[M+0]=1-hn(_,l,"x","z",s,t),m[M+1]=1-hn(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),m[M+0]=1-hn(_,l,"x","y",s,t),m[M+1]=1-hn(_,l,"y","x",s,e);break;case 5:_.set(0,0,-1),m[M+0]=hn(_,l,"x","y",s,t),m[M+1]=1-hn(_,l,"y","x",s,e);break}}static fromJSON(t){return new Bi(t.width,t.height,t.depth,t.segments,t.radius)}}function j1(i,t){const{root:e,add:n,material:r,batch:s}=zr(),a=i==="svoi",o=new Fe,c=yi(25892),{sin:l,cos:u,PI:f}=Math,p=ii(t?1024:1536),m=p.getContext("2d"),g=t?Math.max(t.width,t.depth)+10:24,_=p.width/g;m.scale(_,_),m.translate(g/2,g/2);function h(Mt,V,L,U,nt,I,G=0){m.save(),m.filter="blur("+nt*_+"px)",m.translate(Mt,V),m.rotate(G),m.fillStyle="rgba(40,34,25,"+I+")",m.fillRect(-L/2,-U/2,L,U),m.restore()}const d=i==="timbaxl",M=r("#bfbdb4",{roughness:.93}),y=[];if(t){for(const[V,L,U,nt]of t.footprints)h(V+.49,L-.25,U+.64,nt+.63,.91,.26),h(V,L,U+.14,nt+.16,.286,.53),h(V,L,U+.04,nt+.04,.063,.63);const Mt=new Bi(1.22,.078,.426,2,.022);for(const V of t.decks){if(V.step===!1)continue;const L=V.face*f/2,U=V.step;for(let nt=0;nt<3;nt++){const I=V.d/2+1.184+.49*nt,G=V.cx-t.cx+u(L)*U+l(L)*I,k=V.cz-t.cz+u(L)*I-l(L)*U;n(e,Mt,M,G,.018,k).rotation.y=L,h(G,k,1.26,.446,.057,.59,L),y.push([G,k])}}}else if(d){h(1.05,-.46,10.96,11.86,1.3,.24,-.05);for(const[V,L,U,nt]of[[0,0,8.94,10.18],[6.196,2.77,3.51,4.63]])h(V+.34,L-.18,U+.37,nt+.37,.62,.48),h(V,L,U,nt,.112,.72);const Mt=new Bi(1.56,.078,.43,2,.028);for(const V of[-3.475,3.2]){h(V,5.52,2.1,1.12,.144,.45);for(let L=0;L<3;L++){const U=6.294+.493*L;n(e,Mt,M,V,.018,U),h(V,U,1.57,.44,.049,.52)}}}else if(h(1.59,-.76,10.96,7.86,1.37,.158,-.093),h(.63,-.43,9.6,6.59,.66,.205),h(.26,-.14,9.03,6.05,.34,.23),h(0,0,9.15,6.23,.39,.39),h(0,0,9,6.04,.082,.72),h(-.16,3.8,3.17,1.68,.37,.31),h(a?-.2:.12,3.78,a?2.54:2.1,1.56,.057,.69),a){h(.416,4.96,1.24,1.03,.12,.55);const Mt=new Bi(1.29,.077,.46,2,.022);for(let V=0;V<3;V++){const L=5.61+.526*V;n(e,Mt,M,.42,.018,L),h(.42,L,1.3,.47,.045,.58)}}else{const Mt=new Bi(.49,.077,1.24,2,.022);for(let V=0;V<5;V++){const L=-1.978-.56*V;n(e,Mt,M,L,.018,3.77),h(L,3.77,.494,1.27,.048,.58)}}const S=r("#383a36",{roughness:.69}),C=["#88837b","#9c988e","#b9b6aa","#7e7b73","#cbc8bd"];function P(Mt,V,L){const U=n(e,new Cc(L,0),C[Math.floor(c()*5)],Mt,.017,V);U.rotation.set(c(),c()*6,c()),U.scale.set(1,.5+c()*.52,.6+c()*.45)}const R=[],D=[];function E(Mt,V,L,U,nt=1){R.push(...Mt,...V,...L);for(const I of[.57,.81,1.11])D.push(U.r*I*nt,U.g*I*nt,U.b*I*nt)}function b(Mt,V,L,U,nt,I,G,k,w){const v=u(U),B=l(U),H=G*B,K=-G*v,it=[Mt+H*.6,V,L+K*.6],ft=[Mt-H*.6,V,L-K*.6],O=Mt+v*nt*.34,rt=L+B*nt*.34,ct=[O+H,V+I*.63,rt+K],ht=[O-H,V+I*.63,rt-K],T=[Mt+nt*v,V+I*w,L+nt*B];E(it,ft,ct,k,.57),E(ft,ht,ct,k,.76),E(ct,ht,T,k,1.12)}const N=[],F=["#465028","#727e3f","#8d9551","#a19854","#aba65c","#626b34"].map(Mt=>new Kt(Mt));function q(Mt,V,L,U=0,nt=!1){for(let I=0;I<(nt?320:108);I++){const G=c()*2*f,k=c(),w=(.46+c()*.55)*(1-k*.32),v=F[Math.floor(c()*F.length)];if(b(Mt+L*k*u(G)*.132,U,V+L*k*l(G)*.132,G,k*L*.71,L*w,(nt?.014:.011)*L,v,1.12-k*k*.65),I<14){const B=c()*.59;b(Mt,U,V,G,L*B,L*(.92+c()*.36),.003*L,v,1.02)}}U||h(Mt,V,L*.66,L*.66,L*.19,.66)}const st=["#303e19","#445221","#64712b","#81923a","#98a441","#65732a","#425f22"].map(Mt=>new Kt(Mt));function j(Mt,V,L,U=0){N.push({x:Mt,y:U,z:V,r:L});const nt=n(e,new _s(L*.83,1),"#29351a",Mt,U+L*.49,V);nt.scale.y=.886;for(let I=0;I<1350;I++){const G=c()*2*f,k=c()*1.55-.55,w=Math.sqrt(1-k*k),v=L*(.82+.21*c()),B=Mt+v*w*u(G),H=V+v*w*l(G),K=U+L*.5+.9*v*k,it=st[Math.floor(c()*7)].clone().multiplyScalar(.38+k*.76+c()*.57),ft=L*(c()-.5)*.216,O=L*(c()-.5)*.217;E([B+ft,K,H+O],[B-ft,K-L*.017,H-O],[B+.125*L*u(G),K+L*(.085+c()*.13),H+.125*L*l(G)],it)}U||h(Mt,V,L*1.95,L*1.95,L*.45,.67)}function Z(Mt,V,L,U=1){const nt=u(L),I=l(L),G=(k,w)=>[Mt+(nt*k+I*w)*U,V+(I*k-nt*w)*U];for(let k=0;k<34;k++){const[w,v]=G(c()*2.2-1.08,c()*.61-.28);P(w,v,(.02+c()*.077)*U)}h(Mt,V,2.1*U,.52*U,.138,.31,L),j(...G(-.13,-.018),.416*U),j(...G(.406,-.063),.234*U),q(...G(-.694,-.07),.61*U),q(...G(.069,.317),.318*U),q(...G(.752,.005),.44*U),q(...G(-.438,.294),.246*U);for(let k=0;k<9;k++)q(...G(c()*1.7-.85,c()*.24+.175),(.095+c()*.125)*U)}if(t){const Mt=[];for(const[V,L,U,nt]of t.footprints)for(const I of[0,1,3,2]){const G=I*f/2;for(const k of[-1,1]){const w=k*((I%2?nt:U)/2-1.11),v=(I%2?U:nt)/2+.53,B=V+u(G)*w+l(G)*v,H=L+u(G)*v-l(G)*w;Mt.length>=8||y.some(([K,it])=>Math.hypot(K-B,it-H)<1.86)||Mt.some(([K,it])=>Math.hypot(K-B,it-H)<1.91)||t.footprints.some(([K,it,ft,O])=>Math.abs(B-K)<ft/2+.39&&Math.abs(H-it)<O/2+.39)||t.blocks.some(K=>K.walls[0].includes("g")&&Math.abs(H-(K.z-t.cz+K.d/2))<1.4&&B<K.x-t.cx-K.w/2+4.05)||(Mt.push([B,H]),Z(B,H,f-G,.84+c()*.16))}}}else if(d)Z(-1.379,5.539,f,.976),Z(.693,5.525,f,1.068),Z(5.632,5.586,f,1.07),Z(7.451,5.544,f,.874),Z(8.389,3.86,f/2,.872),Z(4.966,-2.36,f/2,1.16),Z(-4.926,4.16,-f/2,.902),Z(-2.885,-5.562,0,1.1),Z(2.612,-5.58,0,.92);else{Z(-4.986,1.65,-f/2,1.09),Z(-4.906,-1.84,-f/2,.83),j(-4.912,-2.523,.254);for(let Mt=0;Mt<115;Mt++){const V=c()*5.92-2.96,L=-4.485-c()*.255;P(L,V,.026+c()*.063),Mt%12===0&&q(L,V,c()*.256+.051)}h(-4.54,0,.33,5.87,.096,.4),Z(2.372,3.526,f,.932),Z(4.128,3.477,f,.846),q(3.469,3.432,.775),j(4.228,3.536,.502),j(3.722,3.837,.258),Z(4.921,-.7,f/2,.83),Z(-2.586,-3.466,0,.98),Z(3.03,-3.412,0,.72),a&&(Z(-2.797,3.503,f,1.01),j(-1.9,3.876,.31),q(-1.693,4.14,.43),q(1.53,4.47,.53),j(1.74,4.245,.32),j(-1.27,4.854,.405),h(-.62,4.958,.4,.4,.075,.52))}if(!t){const Mt=d?2.395:a?-.62:-.432,V=d?4.636:a?4.958:3.532,L=d?3.665:a?0:.55;n(e,new Si(.197,.136,.359,24),S,Mt,L+.181,V),n(e,new Si(.207,.205,.046,24),S,Mt,L+.35,V),q(Mt,V,.462,L+.35,!0)}const at=new Qe;at.setAttribute("position",new ye(R,3)),at.setAttribute("color",new ye(D,3)),at.computeVertexNormals();const tt=new De(at,new Ph({side:mn,vertexColors:!0}));tt.castShadow=tt.receiveShadow=!0,o.add(tt,s());const pt=new De(new Xi(g,g),new Cn({map:new ws(p),transparent:!0,depthWrite:!1}));pt.rotation.x=-f/2,o.add(pt);const gt=new Fe,xt=new _s(1,1),Pt=r("#e9f4ff");for(const{x:Mt,y:V,z:L,r:U}of N)n(gt,xt,Pt,Mt,V+U*.99,L).scale.set(.98*U,U*.61,.979*U);const Dt=s(gt);return o.add(Dt),o.winter=Mt=>{Dt.visible=Mt,tt.material.color.set(Mt?"#a1bcc5":"#ffffff"),M.color.set(Mt?"#abb5ba":"#bfbdb4")},o}const qe="#283236",_r="#ac6031",rs="#d99554",Dn="#e5f1fb";function Z1(i){const t=ii(128),e=t.getContext("2d"),n=e.createRadialGradient(64,64,1,64,64,63);for(const[r,s]of[[0,1],[.35,.67],[1,0]])n.addColorStop(r,"rgba("+i+","+s+")");return e.fillStyle=n,e.fillRect(0,0,128,128),new ws(t)}function $1(i,t,e){const{root:n,add:r,box:s,pole:a,batch:o}=zr(),c=yi(250+i),{sin:l,cos:u,PI:f}=Math,p=new _s(1,0);function m(h,d,M,y,S,C,P){const R=r(n,p,P,h,d,M);return R.scale.set(y,S,C),R.rotation.y=c()*f,R}function g(h,d,M,y,S,C,P,R=12){return r(n,new Si(y,S,C,R),P,h,d,M)}if(i===0){g(0,2,0,.033,.125,4,"#604633");const h=["#214934","#296148","#3a7655","#427f54","#236953"];for(let d=0;d<17;d++){const M=d/17,y=.93*(1-M)+.115,S=.68+M*3.47;g(0,S+.04,0,y*.17,y*.61,.74,h[d%3],9);for(let C=0;C<12;C++){const P=d*2.39+C*f/6,R=y*(.74+c()*.29);for(let D=0;D<3;D++){const E=R*(.32+D*.21),b=m(l(P)*E,S-E*.37+c()*.09,u(P)*E,.095+y*.15,.1+y*.1,y*.29,h[(d+C+D)%5]);b.rotation.set(.46,P,0,"YXZ"),t&&D>0&&m(b.position.x,b.position.y+.116,b.position.z,.093+y*.149,.11+y*.051,y*.265,Dn).rotation.copy(b.rotation)}}}g(0,3.98,0,0,.19,.56,t?Dn:h[2])}else if(i===1){const h="#765337";a(n,h,0,0,0,.07,1.58,-.07,.118);const d=["#658d3b","#7b9f42","#8ba54b","#547d38","#9db255"];for(let M=0;M<14;M++){const y=M*2.4,S=.52+.21*c(),C=S*l(y),P=S*u(y),R=1.53+c()*.73+M*.06;a(n,h,.05,1,-.05,C,R,P,.054);for(let D=0;D<8;D++){const E=C+c()*.8-.4,b=P+c()*.8-.4,N=R+.18+c()*.5;a(n,h,C,R,P,E,N,b,.022);const F=t?.145:.375;m(E,N,b,F,F*.92,F,t?Dn:d[D%5]),!t&&D<4&&m(E+.23*l(y),N-.17,b+.23*u(y),.067,.074,.067,"#db4024")}}}else if(i===2){for(let h=0;h<3;h++)g(0,.068+h*.088,0,.708,.708,.079,h===1?_r:rs,24);g(0,.269,0,.67,.67,.026,t?Dn:"#554339",24);for(let h=0;h<70;h++){const d=h*2.39,M=.62*Math.sqrt((h+.5)/70),y=l(d)*M,S=u(d)*M,C=.43+.19*c()-.12*M;if(m(y,C-.112,S,.16,.135,.14,t?"#365d53":h%2?"#659145":"#3e703d"),t)m(y,C-.02,S,.165,.099,.149,Dn);else{const P=["#f5d378","#fef6e3","#e58b93","#ae80cd"][h%4];for(let R=0;R<5;R++)m(y+.052*l(R*1.257),C,S+.052*u(R*1.257),.042,.042,.042,P);m(y,C+.031,S,.031,.034,.031,"#eca737")}}}else if(i===3){for(const h of[-.743,.743]){for(const d of[-.22,.22])s(n,qe,h,.208,d,.077,.416,.077);s(n,qe,h,.395,0,.089,.092,.598),s(n,qe,h,.665,-.24,.076,.731,.075),s(n,qe,h,.65,0,.059,.054,.507),s(n,qe,h,.554,.207,.055,.21,.052)}for(let h=0;h<4;h++)s(n,h%2?rs:_r,0,.461,h*.146-.217,1.818,.063,.133),h<3&&s(n,h%2?rs:_r,0,.637+.161*h,-.192,1.818,.135,.066);t&&(s(n,Dn,0,.516,0,1.818,.055,.575),s(n,Dn,0,1.048,-.192,1.819,.04,.085))}else if(i===4){g(0,.162,0,.086,.173,.319,qe),g(0,1.15,0,.043,.071,1.961,qe);for(const h of[.28,.38,1.91])g(0,h,0,.09,.09,.062,"#ab8657");g(0,2.025,0,.208,.076,.15,qe,8),g(0,2.287,0,.174,.144,.395,new Cn({color:e?"#ffe9a8":"#f6edd6"}),8);for(const h of[-1,1])for(const d of[-1,1])a(n,qe,h*.11,2.055,d*.11,h*.124,2.485,d*.124,.012);g(0,2.534,0,.049,.289,.155,qe,8),t&&g(0,2.567,0,.043,.273,.148,Dn,8),g(0,2.64,0,.015,.045,.147,qe)}else{for(const h of[-1,1]){const d=h*1.047;for(const M of[-.73,.73])a(n,_r,d,0,M,d,2.222,0,.075),a(n,qe,d,0,M,d,.214,M*.902,.083),a(n,qe,h*.721,2.145,0,h*.721,.524,M*.326,.016);s(n,rs,d,.864,0,.098,.094,.934),s(n,qe,h*.712,.48,0,.072,.077,.63),s(n,qe,h*.712,.725,-.216,.061,.49,.063)}s(n,_r,0,2.193,0,2.496,.147,.152);for(let h=0;h<4;h++)s(n,rs,0,.534,h*.148-.221,1.552,.049,.133),s(n,_r,0,.625+.112*h,-.175,1.55,.098,.055);t&&(s(n,Dn,0,2.299,0,2.499,.066,.165),s(n,Dn,0,.585,0,1.545,.058,.596))}const _=o();if(i===4&&e){const h=new Af({map:Z1("255,182,74"),transparent:!0,opacity:.65,depthWrite:!1,blending:ga}),d=new Th(h);d.position.y=2.28,d.scale.set(1.58,1.58,1),_.add(d);const M=new De(new Xi(4.4,4.4),new Cn({map:h.map,transparent:!0,opacity:.6,depthWrite:!1,blending:ga}));M.position.y=.018,M.rotation.x=-f/2,_.add(M)}return _}function uc(i){const t=ii(768),e=t.getContext("2d"),n=yi(189);e.fillStyle=i?"#dce7f1":"#83a75c",e.fillRect(0,0,768,768);for(let s=0;s<65;s++){const a=n()*768,o=n()*768,c=n()>.42,l=e.createRadialGradient(a,o,0,a,o,40+n()*135);l.addColorStop(0,i?"#f8fcff35":c?"#e1e77c4a":"#2e663653"),l.addColorStop(1,i?"#f8fcff00":c?"#e1e77c00":"#2e663600"),e.fillStyle=l,e.fillRect(a-180,o-180,360,360)}for(let s=0;s<33e3;s++){const a=n()*768,o=n()*768;e.fillStyle=n()<.52?"rgba(255,255,194,.19)":"rgba(24,56,28,.14)",e.globalAlpha=i?.42:1,e.fillRect(a,o,1+n()*1.7,1+n()*5)}const r=new ws(t);return r.wrapS=r.wrapT=Rr,r.repeat.set(3.8,3.8),r.colorSpace=Ze,r.anisotropy=4,r}function K1(){const i=new Fe,t=[uc(!1),uc(!0)];function e(c,l,u,f,p){const m=new De(new Bi(c,l,u,4,.125),new Ma({color:p,roughness:.95}));return m.position.y=f,m.receiveShadow=!0,i.add(m),m.material}const n=e(18,.27,16,-.149,"#ffffff"),r=e(17.91,.307,15.91,-.367,"#917153"),s=ii(560,520),a=s.getContext("2d");a.filter="blur(18px)",a.fillStyle="#283638",a.fillRect(61,62,440,397);const o=new De(new Xi(22.4,20.8),new Cn({map:new ws(s),transparent:!0,opacity:.38,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=-.543,i.add(o),{model:i,set(c){n.map=t[Number(c)],r.color.set(c?"#8a949f":"#907354")}}}function J1(i){const t=[],e=new Ma({color:"#e4eff7",map:uc(!0),roughness:.98});e.userData.snow=!0,i.model.traverse(n=>{if(n.material!==i.roof)return;const r=new De(n.geometry,e);r.position.y=.057,r.receiveShadow=!0,t.push({cap:r,parent:n.parent})});for(const{parent:n,cap:r}of t)n.add(r),r.visible=!1;return{set visible(n){for(const{cap:r}of t)r.visible=n}}}function Q1(i,t,e,n,r,s){const a=new Map,o=new Fe,c=new De(new Pc(.89,1,64),new Cn({color:"#fffcc8",side:mn}));c.rotation.x=-Math.PI/2,c.visible=!1,i.add(o,c);const l=new Hh,u=new di(new Y(0,1,0),0),f=new Y,p=new Fr;let m=!1,g=null,_,h,d=1,M=-1,y,S;function C(F){M=F;const q=_.items[F];c.visible=m&&!!q,c.visible&&(c.scale.setScalar(Un[q.type].r+.19),c.position.set(q.x*d,.04,q.z*d),c.material.color.set("#fffcc8"))}function P(F,q,st,j,Z){m=st,_=q,h=F.id,d=ma(h);const at=st||_.items.length>0;at&&!g&&(g=K1(),i.add(g.model)),g&&(g.model.visible=at,g.model.scale.set(d,1,d),g.set(_.winter));for(const[tt,pt]of _.items.entries()){const gt=pt.type+"-"+_.winter+"-"+(pt.type===4&&j);a.has(gt)||a.set(gt,$1(pt.type,_.winter,j)),o.children[tt]||o.add(new Fe);const xt=o.children[tt];xt.name!==gt&&(xt.clear(),xt.name=gt,xt.add(a.get(gt).clone())),xt.position.set(pt.x*d,0,pt.z*d),xt.rotation.y=pt.turn*Math.PI/4}for(;o.children.length>_.items.length;)o.remove(o.children.at(-1));C(Z)}function R(F){const q=e.getBoundingClientRect();return l.setFromCamera({x:(F.clientX-q.left)*2/q.width-1,y:1-(F.clientY-q.top)*2/q.height},t),l.ray}function D(F){let q=1/0,st=-1;function j(Z,at,tt,pt,gt){p.min.set(Z,0,at),p.max.set(tt,gt,pt),F.intersectBox(p,f)&&(q=Math.min(q,f.distanceTo(F.origin)))}if(_i[h])for(const[Z,at,tt,pt,gt]of _i[h].footprints)j(Z-tt/2,at-pt/2,Z+tt/2,at+pt/2,gt);else h==="timbaxl"?(j(-4.45,-5.075,4.45,5.075,5.59),j(4.45,.465,7.95,5.075,3.25)):j(-4.52,-3.04,4.52,3.04,h==="barn"?5.31:3.85);return _.items.forEach(({x:Z,z:at,type:tt},pt)=>{const gt=Un[tt].r;p.min.set(Z*d-gt,0,at*d-gt),p.max.set(Z*d+gt,Un[tt].height,at*d+gt),F.intersectBox(p,f)&&f.distanceTo(F.origin)<q&&(q=f.distanceTo(F.origin),st=pt)}),st}const E=F=>Math.round(F*2/d)/2;function b(F,q=0,st=0){if(!F.intersectPlane(u,f)||!_.items[M])return null;const j={..._.items[M],x:E(f.x+q),z:E(f.z+st)};return pc(h,_.items,j,M)?j:null}e.addEventListener("pointerdown",F=>{if(!m||F.button!==0)return;if(!F.isPrimary){S=null;return}const q=R(F),st=D(q);if(S=null,st<0){S={x:F.clientX,y:F.clientY,id:F.pointerId};return}if(!q.intersectPlane(u,f))return;F.stopImmediatePropagation(),n();const j=_.items[st];y={id:F.pointerId,dx:j.x*d-f.x,dz:j.z*d-f.z},e.setPointerCapture(F.pointerId),e.classList.add("drag"),C(st),s("select",st)},!0),e.addEventListener("pointermove",F=>{if(S&&Math.hypot(F.clientX-S.x,F.clientY-S.y)>5&&(S=null),!(!y||y.id!==F.pointerId||!m)){if(F.stopImmediatePropagation(),y.item=b(R(F),y.dx,y.dz),c.material.color.set(y.item?"#fffcc8":"#fa754e"),y.item){const{x:q,z:st}=y.item;o.children[M].position.set(q*d,0,st*d),c.position.set(q*d,.04,st*d)}r()}},!0);function N(F){if(y&&y.id===F.pointerId){const q=y.item;y=null,e.classList.remove("drag"),F.type==="pointerup"&&q?s("move",q):s("select",M)}else if(m&&S?.id===F.pointerId&&F.type==="pointerup"&&M!==-1){const q=b(R(F));q?s("move",q):s("select",-1)}S=null}for(const F of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(F,N,!0);return{update:P,marker:c}}const t_={barn:W1,svoi:Y1,timbaxl:q1};function e_(i,t,e,n,r){const s=new E1({antialias:!0,alpha:!0,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=of,s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0;const a=s.domElement;a.tabIndex=0,a.setAttribute("aria-label","3D-модель дома. Используйте стрелки для вращения, плюс и минус для масштаба."),i.append(a);const o=new Eh,c=new an(26,1,.1,190),l=new Map;let u,f;const p=new Fh("#f5f8ff","#e1d8cc",1.81),m=new Ml("#fff0d9",2.62);m.position.set(-7,10,4),m.castShadow=!0,Object.assign(m.shadow.camera,{left:-8,right:8,top:9,bottom:-8,near:.5,far:29}),m.shadow.mapSize.set(2048,2048),m.shadow.normalBias=.018,m.shadow.bias=-14e-5;const g=new Ml("#e7efff",.68);g.position.set(6,5,-4),o.add(p,m,g);const _=new Fe;o.add(_);let h,d=!1;const M=Q1(o,c,a,Dt,xt,r),y={zoom:1,offset:0};function S(){Object.assign(y,d?{angle:-.56,pitch:.565}:{angle:u.camera.angle,pitch:u.camera.pitch}),Object.assign(D,y)}function C(O,rt,ct){const ht=rt||O.items.length>0;h=O,ht!==d&&(d=ht,Dt(),S());const T=ma(u.id),x=(d?14:8)*T;Object.assign(m.shadow.camera,{left:-x,right:x,top:x+1,bottom:-x,far:(d?39:29)*T}),m.shadow.camera.updateProjectionMatrix(),m.position.set(-7,10,4).multiplyScalar((d?1.46:1)*T),M.update(u,h,rt,P,ct),f.snow.visible=O.winter,f.garden.winter(O.winter),s.shadowMap.needsUpdate=!0,xt()}let P=!1;function R(O){P=O,p.color.set(O?"#a0b7df":"#f5f8ff"),p.groundColor.set(O?"#8b7b76":"#e1d8cc"),p.intensity=O?.93:1.81,m.color.set(O?"#ffbe8e":"#fff0d9"),m.intensity=O?.82:2.62,g.color.set(O?"#acc6ff":"#e7efff"),g.intensity=O?1.18:.68,f.glass.uniforms.dusk.value=O?1:0,_.visible=O,xt()}const D={};let E=1,b=0,N=0,F=!1,q=0,st=0,j=0,Z=0,at=0,tt=null;const pt=Kc.clamp;function gt(){const{angle:O,pitch:rt,zoom:ct,offset:ht}=D,T=Z/at,x=u.camera,W=ht+(d?Math.max(.25,x.target-5.22*rt):x.target),$=at<550,ot=$?window.innerHeight<=550&&Z>at?108:146:Math.min(266,at*.338),z=Math.max(0,Math.sin(rt)-Math.sin(x.pitch)),Q=ma(u.id),lt=x.extent+(13.5*Q-x.extent)*z*1.25,vt=x.width||($||T<1?13.4:15.45),yt=d?Q*Math.max(26.65/T,Math.max(12,5.25+21*Math.sin(rt))*at/Math.max(130,at-ot)):Math.max(x.minHeight,vt/T,lt*at/Math.max(145,at-ot)),mt=(d?46:29)*Q;c.position.set(mt*Math.sin(O)*Math.cos(rt),W+mt*Math.sin(rt),mt*Math.cos(O)*Math.cos(rt)),c.lookAt(0,W,0),c.aspect=T,c.fov=360/Math.PI*Math.atan(yt/(2*ct*mt)),c.updateProjectionMatrix(),s.render(o,c)}function xt(){q||(q=requestAnimationFrame(Pt))}function Pt(O){const rt=O-st;rt>64&&rt<1500&&N&&(b=Math.min(3,b+1));const ct=Math.min(.16,rt/1e3);if(q=0,st=O,F&&(D.angle+=ct*.32),j&&(D.angle+=j*ct,j*=Math.pow(.014,ct),Math.abs(j)<.018&&(j=0)),tt){const x=pt((O-tt.t)/tt.d,0,1);for(const W in tt.to)D[W]=Kc.lerp(tt.from[W],tt.to[W],1-(1-x)**3);x>=1&&(tt=null)}const ht=!!(F||j||tt||I.size),T=b>=2&&ht?Math.min(.85,510/Math.max(Z,at)):E;T!==s.getPixelRatio()&&s.setPixelRatio(T),gt(),N=ht,(F||j||tt)&&xt()}function Dt(){tt=null,j=0,F&&e(!1),F=!1,xt()}function Mt(){!i.clientWidth||!i.clientHeight||(Z=i.clientWidth,at=i.clientHeight,E=Math.min(2,Math.max(1.35,window.devicePixelRatio),Math.sqrt(235e4/(Z*at))),s.setPixelRatio(E),s.setSize(Z,at),xt())}new ResizeObserver(Mt).observe(i),Mt();function V(){const O=!F;Dt(),F=O,e(O),xt()}function L(O,rt=280){Dt(),tt={to:O,from:{...D},d:rt,t:performance.now()},xt()}function U(){D.angle=y.angle+Math.atan2(Math.sin(D.angle-y.angle),Math.cos(D.angle-y.angle)),L(y,480)}function nt(O,rt=!1){const ct=pt((tt?.to.zoom||D.zoom)*O,.68,2.52);rt?(Dt(),D.zoom=ct,ct<=1&&(D.offset=0),xt()):L({zoom:ct,offset:ct<=1?0:D.offset})}const I=new Map;let G=0,k=0;const w=()=>{const[O,rt]=I.values();return Math.hypot(O.x-rt.x,O.y-rt.y)};a.addEventListener("pointerdown",O=>{O.button!==0&&O.button!==2||(Dt(),I.set(O.pointerId,O),G=O.timeStamp,k=0,a.setPointerCapture(O.pointerId),a.classList.add("drag"))}),a.addEventListener("pointermove",O=>{const rt=I.get(O.pointerId);if(!rt)return;const ct=I.size===2?w():0;I.set(O.pointerId,O);const ht=O.y-rt.y;if(ct>1)nt(w()/ct,!0),D.offset=pt(D.offset+ht*.004,-2.1,2.15);else if(O.buttons===2||O.shiftKey)D.offset=pt(D.offset+ht*.012,-2.12,2.18);else{const T=(rt.x-O.x)*5.7/Z;D.angle+=T,D.pitch=pt(D.pitch+ht*2.35/at,-.079,1.26),k=pt(T*1e3/Math.max(12,O.timeStamp-G),-2.85,2.85)}G=O.timeStamp,xt()});function v(O){I.has(O.pointerId)&&(I.delete(O.pointerId),I.size===0&&(a.classList.remove("drag"),O.type==="pointerup"&&O.timeStamp-G<65&&(j=k*.67),xt()),k=0)}for(const O of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(O,v);a.addEventListener("contextmenu",O=>O.preventDefault()),a.addEventListener("wheel",O=>{O.preventDefault(),nt(Math.exp(-pt(O.deltaY,-160,160)*.00124),!0)},{passive:!1}),a.addEventListener("keydown",O=>{const rt={ArrowLeft:()=>L({angle:D.angle+.42}),ArrowRight:()=>L({angle:D.angle-.42}),ArrowUp:()=>L({pitch:pt(D.pitch+.14,-.079,1.26)}),ArrowDown:()=>L({pitch:pt(D.pitch-.14,-.079,1.26)}),"+":()=>nt(1.2),"=":()=>nt(1.2),"-":()=>nt(.8333333333333334),Home:U};rt[O.key]&&(O.preventDefault(),rt[O.key]())});function B(O){f.update(O),s.shadowMap.needsUpdate=!0,xt()}function H(O){const rt=new Set,ct=new Set,ht=new Set;O.model.traverse(T=>{T.isMesh&&(ct.add(T.geometry),rt.add(T.material),T.material.map&&(T.geometry.type==="PlaneGeometry"||T.material.userData.snow)&&ht.add(T.material.map))});for(const T of[...rt,...ct,...ht])T.dispose();l.delete(O.id)}function K(O){if(u!==O){if(Dt(),!l.has(O.id)){l.size>=2&&H(l.values().next().value);const rt=(t_[O.id]||G1)(t,O);rt.id=O.id,rt.snow=J1(rt),rt.garden=j1(O.id,O.design),rt.model.add(rt.garden),l.set(O.id,rt)}f&&o.remove(f.model),u=O,f=l.get(u.id),l.delete(u.id),l.set(u.id,f),o.add(f.model),_.clear();for(const rt of f.lamps){const ct=new Bh("#ffbb65",2.55,3.2,1.7);ct.position.set(...rt),_.add(ct)}R(P),S(),a.setAttribute("aria-label","3D-модель дома «"+u.name+"». Стрелки вращают дом, плюс и минус меняют масштаб."),s.shadowMap.needsUpdate=!0}}function it(O){const ct=(u.camera.entry||0)+{entry:0,rear:Math.PI,left:-Math.PI/2,right:Math.PI/2,above:0}[O],ht=D.angle,T=Math.atan2(Math.sin(ct-ht),Math.cos(ct-ht)),x=matchMedia("(prefers-reduced-motion: reduce)").matches?1:520;L({angle:ht+T,pitch:O==="above"?1.26:.085,offset:0,zoom:O==="above"?1.25:1},x)}function ft(){const O={w:Z,h:at,position:{...D},ratio:s.getPixelRatio()};Z=1600,at=1050,s.setPixelRatio(1),s.setSize(Z,at,!1);const rt=M.marker.visible;M.marker.visible=!1,D.zoom=1.008,D.offset=0,gt();const ct=document.createElement("canvas");ct.width=Z,ct.height=at;const ht=ct.getContext("2d");kf(ct,Z,P,h),ht.drawImage(a,0,0);const T=ct.toDataURL("image/jpeg",.94);return M.marker.visible=rt,Z=O.w,at=O.h,Object.assign(D,O.position),s.setPixelRatio(O.ratio),s.setSize(Z,at,!1),gt(),T}return K(n),{choose:K,update:B,reset:U,zoom:nt,rotate:V,stop:Dt,capture:ft,fit:Mt,angle:it,light:R,landscape:C}}function n_(i,t,e,n,r){let s="facade",a="front",o={};const c=()=>e.uniform?e.uniform==="side"?"side":"front":a,l=(g,_)=>o[g+_]??w1[_]??0;function u(g,_=!1){return'<span class="texture" style="background-color:'+zn(g)+";background-image:url("+t(g,_)+')"></span>'}function f(g,_){return'<button class="switch" data-toggle="'+g+'" role="switch" aria-checked="'+!!e[g]+'">'+_+"<span></span></button>"}function p(g){const _=g==="facade",h=_?c():g,{choices:d,color:M}=lc[h]||cc[g],[y,S]=e[h],C=[];return _&&!e.uniform&&(C.push('<div class="zones" role="group" aria-label="Зона фасада">'+Object.entries(lc).map(([P,R])=>'<button data-zone="'+P+'" aria-pressed="'+(P===h)+'">'+(n.zones?.[P]||R.title)+"</button>").join("")+"</div>"),n.inserts&&a==="side"&&C.push('<p class="side-note">Вместе с боковыми стенами меняются вертикальные вставки на фронтонах.</p>')),d.length>1&&(_&&e.uniform&&C.push('<p class="label">Материал всего фасада</p>'),_||C.push('<p class="label">'+(g==="soffits"?"Тип подшивки":"Материал")+"</p>"),C.push('<div role="group" aria-label="Материал" class="materials" style="--count:'+d.length+'">'+d.map(P=>{const R=P===y,D=[P,R?S:l(h,P)];return'<button class="sample" data-material="'+P+'" aria-pressed="'+R+'"><span class="sample-pic">'+u(D,!0)+(R?'<span class="check">'+_e("Check",13)+"</span>":"")+'</span><span class="material-name">'+(P==="tile"?"Металло&shy;черепица":yr[P])+"</span></button>"}).join("")+"</div>")),C.push('<div class="label">'+(M||"Цвет")+'<span aria-live="polite">'+Oi(e[h])+"</span></div>"),C.push('<div class="palette" role="group" aria-label="Цвет">'+Aa[y].map(([P],R)=>'<button class="tone" data-color="'+R+'" aria-label="'+P+'" title="'+P+'" aria-pressed="'+(R===S)+'">'+u([y,R])+(R===S?_e("Check",19):"")+"</button>").join("")+"</div>"),_&&C.push(f("uniform","Один материал на весь фасад")),g==="roof"&&C.push(f("guard","Снегозадержатели")),g==="windows"&&C.push(f("trim","Наличники в цвет рам")),g==="porch"&&(C.push(f("rail",e.carport==null?"Ограждение крыльца":"Перила у ступеней")),e.carport!=null&&C.push(f("carport","Навес для автомобиля"))),'<div class="options">'+C.join("")+"</div>"}function m(g="",_=!1){const h=Br(e);if(i.innerHTML=Object.entries(cc).map(([d,{title:M,icon:y}])=>{const S=d===s;d==="porch"&&e.carport!=null&&(M="Терраса и навес");const C=d==="facade"?h.front:h[d],P=d==="windows"?Oi(C):yr[C[0]]+" · "+Oi(C),R=["windows","porch"].includes(d)?Oi(C):yr[C[0]];return'<section class="section '+(S?"open":"")+'"><button class="section-head" data-section="'+d+'" aria-expanded="'+S+'">'+_e(y,23)+"<span>"+M+"</span>"+(S?"":'<span class="choice" title="'+P+'"><span>'+R+"</span>"+u(C)+"</span>")+_e(S?"ChevronUp":"ChevronDown",19)+"</button>"+(S?p(d):"")+"</section>"}).join(""),g&&i.querySelector(g)?.focus({preventScroll:!0}),_){const d=i.querySelector(".open");if(d){const{top:M,bottom:y}=d.getBoundingClientRect(),S=i.getBoundingClientRect();(M<S.top||y>S.bottom)&&(i.scrollTop+=M-S.top)}}}return i.addEventListener("click",g=>{const _=g.target.closest("button");if(!_)return;const{section:h,material:d,color:M,zone:y,toggle:S}=_.dataset,C=s==="facade"?c():s;let P="";h?(s=s===h?"":h,P='[data-section="'+h+'"]'):y?(a=y,P='[data-zone="'+y+'"]'):d?(o[C+e[C][0]]=e[C][1],r(C,[d,l(C,d)]),P='[data-material="'+d+'"]'):M!=null?(r(C,[e[C][0],+M]),P='[data-color="'+M+'"]'):S&&(S==="uniform"&&(a=c()),r(S,S==="uniform"&&a==="side"&&!e.uniform?"side":!e[S]),P='[data-toggle="'+S+'"]'),m(P,!!h||!!y)}),m(),{reset(g=n){n=g,a="front",o={},s="facade",m(),i.scrollTop=0}}}const Gt=i=>document.querySelector(i),Ke=i=>Gt('[data-action="'+i+'"]'),On=(i,t)=>Ke(i).setAttribute("aria-pressed",String(t)),ke=Gt("#modal"),Ts=Uc(location.hash.slice(1));let Wt=Ts?.project||vs;const He=Ts?.settings||{...Wt.start},ef=new Map;let Ee=Ts?.plot||dc(),Ms=!1,Le=-1,kn=!!Ts?.evening;const i_=L1(Gt("#scenery"),Gt(".stage")),Ss=()=>U1(Wt,He,kn,Ee);let Sa,we,nf,ui;const r_=location.protocol==="file:",As=i=>window.BARN_ASSETS?.[i]||"./"+i;document.querySelectorAll("[data-icon]").forEach(i=>i.replaceWith(document.createRange().createContextualFragment(_e(i.dataset.icon))));const s_=Zu(Gt("#yard-panel"),As,Vf);let mi=[],a_=0;function Dr(){i_(kn,Ee),we?.landscape(Ee,Ms,Le),Ms&&s_.render(Ee,kn,Le,mi.length>0)}function ys(i){i&&!Gt("#floor").hidden&&zi(!1),Ms=i,i||(Le=-1),On("house",!i),On("yard",i),Gt("#panel").hidden=i,Gt("#yard-panel").hidden=!i,Gt("#toast").hidden=!0,Dr()}function Vf(i,t){if(!Ms)return;if(Gt("#floor").hidden||zi(!1),i==="day"||i==="night")return gi(i==="night");const e=Ee.items.length;if(["select","next","previous"].includes(i)){Le=i==="select"?t:(Le+(i==="next"?1:-1)+e)%e,Dr();return}const n={plot:Ee,selected:Le},r={...Ee,items:Ee.items.slice()},s=Ee.items[Le];if(i==="back"){if(!mi.length)return;const a=mi.pop();Ee=a.plot,Le=a.selected}else{if((i==="summer"||i==="winter")&&(r.winter=i==="winter"),i==="place"&&(r.bg=t),i==="clear"&&(r.items=[],Le=-1),i==="arrange"&&(r.items=tu(Wt.id,a_++),Le=-1),i==="item"||i==="copy"){const a=sf(Wt.id,r.items,i==="copy"?s.type:t,i==="copy"?[s.x,s.z]:void 0);if(!a)return Gf("Нет свободного места для предмета");i==="copy"&&(a.turn=s.turn),Le=r.items.push(a)-1}i==="rotate"&&(r.items[Le]={...s,turn:(s.turn+1)%8}),i==="remove"&&(r.items.splice(Le,1),Le=-1),i==="move"&&(r.items[Le]=t),vo(r)!==vo(Ee)&&(mi.push(n),mi.length>60&&mi.shift()),Ee=r}Gt("#toast").hidden=!0,Dr(),Ir()}function Gf(i,t=!1){clearTimeout(nf),Gt("#toast").innerHTML=i+(t?'<button data-action="undo">Отменить</button>':""),Gt("#toast").hidden=!1,nf=setTimeout(()=>Gt("#toast").hidden=!0,4200)}function Ir(i=!1){we?.update(He);try{const t=i&&hc(Ee)&&Vi(He)===Vi(Wt.start)?Wt.id+(kn?"~v":""):Ss();history[i?"pushState":"replaceState"](null,"","#"+t)}catch{}}function Wf(i){const t=["area","Layers","BedDouble"];return Ic(i).map((e,n)=>"<span>"+_e(t[n],18)+e+"</span>").join("")}function Xf(){document.title=Lr(Wt)+" — Доступный дом СТ Студия",Gt(".details h1").innerHTML=Wt.name+' <span class="dimensions">'+Wt.dimensions+'<span class="unit"> м</span></span>',document.body.classList.toggle("long-title",Lr(Wt).length>=19),document.body.classList.toggle("long-name",Wt.name.length>=13);for(const[i,t]of["first","second","third"].entries())Ke(t).hidden=i>=Wt.plans.length,Ke(t).textContent=Wt.planNames[i]||"";Ke("sources").lastChild.textContent=Wt.views.length?"Фасады":"Обложка",Gt(".details .stats").innerHTML=Wf(Wt),Gt("#floor .modes").hidden=Wt.plans.length===1,Gt("#floor").classList.toggle("single",Wt.plans.length===1),document.body.dataset.project=Wt.id}function Fc(){O1(ke,Wt,Ur,As,Wf)}function ya(i,t,e=!1,n){ke.open&&ke.close(),i!==Wt&&ef.set(Wt.id,{settings:{...He},plot:Ee}),Wt=i;const s=ef.get(Wt.id);delete He.carport,Object.assign(He,t||s?.settings||Wt.start),Ee=n||(t?dc():s?.plot||{...Ee,items:[]}),Le=-1,mi=[],ui=null,Gt("#toast").hidden=!0,Xf(),Gt("#plan").removeAttribute("src"),Gt("#floor").hidden||ls(1),we?.choose(Wt),Dr(),Sa?.reset(Wt),e?Ir(!0):we?.update(He)}function o_(i){const t=ei[i.dataset.project];if(t===Wt)return ke.close();ya(t,null,!0)}Xf();function gi(i,t=!0){kn=i,document.body.classList.toggle("evening",i),On("day",!i),On("dusk",i),we?.light(i),Dr(),t&&Ir()}function ba(i){Gt("#angles-menu").hidden=!i,Ke("angles").setAttribute("aria-expanded",String(i))}gi(kn,!1);Ts?.plot&&ys(!0);function c_(i){const t=Ke("spin");t.firstChild.replaceWith(document.createRange().createContextualFragment(_e(i?"Pause":"Rotate3D"))),t.dataset.tip=i?"Остановить":"Автовращение",t.setAttribute("aria-label",t.dataset.tip),On("spin",i)}function zi(i){i&&Ms&&ys(!1),i&&(Gt("#toast").hidden=!0),Gt("#floor").hidden=!i,Gt(".dock").hidden=i,document.body.classList.toggle("plan-mode",i),On("plans",i),On("three",!i),i?(we?.stop(),Gt("#plan").src||ls(1)):we?.fit()}function ls(i){Wt.plans[i-1]&&(Gt("#plan").src=As(Wt.plans[i-1]),Gt("#plan").alt=Wt.planNames[i-1]+" · "+Wt.name,On("third",i===3),On("first",i===1),On("second",i===2))}function qf(i){document.body.classList.toggle("expanded",i),Ke("expand").innerHTML=_e(i?"Minimize":"Maximize"),Ke("expand").dataset.tip=i?"Свернуть":"Развернуть",Ke("expand").setAttribute("aria-label",Ke("expand").dataset.tip),we?.fit()}function Ur(i,t,e=""){we?.stop(),ke.className=e,ke.innerHTML='<div class="modal-head"><h2 id="modal-heading">'+i+'</h2><button class="close" data-action="close" aria-label="Закрыть">'+_e("X")+"</button></div>"+t,ke.showModal(),ke.scrollTop=0}function l_(){if(r_){Ur("Поделиться проектом",'<p>Сохраните изображение с выбранными материалами или отправьте код проекта вместе с файлом конструктора.</p><label>Код проекта</label><input id="url" aria-label="Код проекта" value="'+Ss()+'"><div class="modal-actions"><button class="btn secondary" data-action="import">Применить код</button><button class="btn primary" data-action="copy">'+_e("Copy",18)+"Копировать</button></div>");return}Ur("Поделиться проектом","<p>По ссылке откроется дом «"+Wt.name+'» с выбранной отделкой, участком и освещением.</p><input id="url" readonly aria-label="Ссылка на проект"><button class="btn primary" data-action="copy">'+_e("Copy",18)+"Скопировать ссылку</button>"),Gt("#url").value=location.href.split("#")[0]+"#"+Ss()}async function f_(){const i=Gt("#url");i.select();try{await navigator.clipboard.writeText(i.value)}catch{if(!document.execCommand("copy")){Ke("copy").innerHTML="Скопируйте выделенный текст";return}}Ke("copy").innerHTML=_e("Check")+"Скопировано"}function u_(){const i=we?.capture();Ur("Сохранить проект",'<div class="doc"><div class="doc-title"><div><strong>Доступный дом СТ Студия</strong><h3>'+Lr(Wt)+"</h3><span>"+Ic(Wt).join(" · ")+'</span></div><img src="'+As("logo.svg")+'" width="95" alt="Доступный Дом СТ"></div>'+(i?'<img class="snapshot" src="'+i+'" alt="Выбранный вариант отделки дома">':"")+"<dl>"+zf(He,Wt).map(([t,e])=>"<div><dt>"+t+"</dt><dd>"+e+"</dd></div>").join("")+'</dl><p class="note">Форма дома, цвета и фактуры показаны ориентировочно. Сверяйте размеры с чертежами проекта. Уточните доступность отделки в «Доступный Дом СТ».</p><a href="'+Wt.url+'" target="_blank" rel="noopener">Проект на ddomst.ru '+_e("ArrowUpRight",16)+'</a></div><div class="modal-actions"><button class="btn secondary" data-action="print">'+_e("Printer",18)+"Печать / PDF</button>"+(i?'<button class="btn primary" data-action="jpeg">'+_e("Download",18)+"Скачать JPG</button>":"")+"</div>","save")}async function d_(){const i=Gt(".snapshot"),t=Gt(".doc-title img");await Promise.all([i.decode(),t.decode(),document.fonts.ready]);const e=document.createElement("canvas");e.width=1760,e.height=2210;const n=e.getContext("2d");n.fillStyle="white",n.fillRect(0,0,e.width,e.height);function r(c,l,u,f,p=600,m="#212922",g="left"){n.fillStyle=m,n.font=p+" "+f+'px "Onest Variable", sans-serif',n.textAlign=g,n.fillText(c,l,u)}r(Lr(Wt),80,119,Lr(Wt).length>27?56:68,800),r(Ic(Wt).join("   ·   "),80,180,35,500),n.drawImage(t,1434,60,246,123),n.drawImage(i,80,240,1600,1050);const s=zf(He,Wt);s.forEach(([c,l],u)=>{const f=1370+u*730/s.length;r(c,80,f,34,500,"#535857"),r(l,1680,f,34,700,"#202623","right"),n.fillStyle="#e5e9e6",n.fillRect(80,f+22,1600,2)}),r("Доступный дом СТ Студия",80,2141,32,735,"#076349"),r("Цвета и фактуры ориентировочные",860,2141,27,500,"#646767","center");const a=Ss();a.length>29?(n.fillStyle="#646767",n.font='500 23px "Onest Variable", sans-serif',n.textAlign="right",a.match(/.{1,34}/g).forEach((l,u)=>n.fillText(l,1680,2104+26*u))):r(a,1680,2141,27,500,"#646767","right");const o=document.createElement("a");o.download=Wt.file+"-"+Vi(He)+(kn?"-vecher":"")+".jpg",o.href=e.toDataURL("image/jpeg",.946),o.click()}function h_(){const i=Gt("#plan");Ur(i.alt,'<div class="plan-scroll"><button data-action="sizeplan" aria-label="Изменить масштаб плана"><img src="'+i.src+'" alt="'+i.alt+'"></button></div>',"enlarged")}function p_(){const i=Gt(".plan-scroll");i.classList.toggle("zoomed")&&(i.scrollLeft=(i.scrollWidth-i.clientWidth)/2,i.scrollTop=(i.scrollHeight-i.clientHeight)*(i.classList.contains("source-image")?.68:.5))}const m_={house:()=>ys(!1),yard:()=>ys(!0),day:()=>gi(!1),dusk:()=>gi(!0),angles:()=>ba(Gt("#angles-menu").hidden),angle:i=>{we?.angle(i.dataset.angle),ba(!1),Ke("angles").focus({preventScroll:!0})},projects:Fc,choose:o_,bigplan:h_,sizeplan:p_,third:()=>ls(3),sources:()=>B1(ke,Wt,Ur,As),three:()=>zi(!1),plans:()=>zi(!0),first:()=>ls(1),second:()=>ls(2),spin:()=>we?.rotate(),more:()=>we?.zoom(1.2),less:()=>we?.zoom(1/1.2),home:()=>we?.reset(),expand:()=>qf(!document.body.classList.contains("expanded")),share:l_,copy:f_,save:u_,jpeg:d_,print:()=>window.print(),close:()=>ke.close(),import:()=>{const i=Uc(Gt("#url").value.trim());if(!i){Gt("#url").setCustomValidity("Проверьте код проекта"),Gt("#url").reportValidity();return}gi(!!i.evening,!1),ya(i.project,i.settings,!0,i.plot),zi(!1)},reset:()=>{ui={settings:{...He},plot:Ee,evening:kn},Ee=dc(),Le=-1,mi=[],gi(!1,!1),Object.assign(He,Wt.start),Gt("#toast").hidden=!0,Sa?.reset(),Ir(),zi(!1),we?.reset(),Gf("Исходные настройки восстановлены",Vi(ui.settings)!==Vi(Wt.start)||!hc(ui.plot)||ui.evening)},undo:()=>{Object.assign(He,ui.settings),Ee=ui.plot,Le=-1,gi(ui.evening,!1),Sa?.reset(),Ir(),Gt("#toast").hidden=!0}};document.addEventListener("click",i=>{i.target.closest(".angles")||ba(!1);const t=i.target.closest("[data-action]");t&&m_[t.dataset.action]?.(t)});ke.addEventListener("click",i=>{if(i.target!==ke)return;const t=ke.getBoundingClientRect();(i.clientX<t.left||i.clientX>t.right||i.clientY<t.top||i.clientY>t.bottom)&&ke.close()});document.addEventListener("keydown",i=>{i.key==="Escape"&&!Gt("#angles-menu").hidden?(ba(!1),Ke("angles").focus()):i.key==="Escape"&&!ke.open&&qf(!1)});ke.addEventListener("close",()=>{location.hash==="#catalog"&&history.replaceState(null,"","#"+Ss())});window.addEventListener("hashchange",()=>{if(location.hash==="#catalog")return Fc();const i=Uc(location.hash.slice(1));!!i?.evening!==kn&&gi(!!i?.evening,!1),i?ya(i.project,i.settings,!1,i.plot):ya(vs,vs.start),ys(!!i?.plot)});async function g_(){const i=await R1();Sa=n_(Gt("#panel"),i.swatch,He,Wt,(t,e)=>{Gt("#toast").hidden=!0,He[t]=e,Gt("#floor").hidden||zi(!1),Ir()}),we=e_(Gt("#view"),i,c_,Wt,Vf),we.light(kn),Dr(),we.update(He),Gt("#loading").hidden=!0}location.hash==="#catalog"&&Fc();g_().catch(i=>{console.error(i),Gt("#loading").innerHTML="Не удалось открыть 3D-модель. Проверьте поддержку WebGL 2 и обновите страницу."});
