import * as T from 'three';
import {rng,fbm,vnoise,clamp,smooth,lerp,hyp,SIZE,HALF,ZH,ZM,G} from './util.js';import {Geo,MAT} from './gfx.js';import {roofGeo} from './models.js';import {OBJ} from './defs.js';
export const POI=[{id:'strand',n:'Strandgut',x:0,z:154,r:14,pop:0,tier:1},{id:'moos',n:'Moosbach',x:-18,z:100,r:46,pop:15,tier:1,u:50},{id:'hof',n:'Hof Kranich',x:-94,z:26,r:32,pop:8,tier:1},{id:'tank',n:'Tankstelle',x:92,z:34,r:20,pop:7,tier:2},{id:'camp',n:'Camping Kiefernhain',x:148,z:96,r:24,pop:7,tier:1},
 {id:'stadt',n:'Altenhafen',x:34,z:-40,r:58,pop:34,tier:2,u:62},{id:'fabrik',n:'Fabrik',x:-136,z:-56,r:34,pop:17,tier:3},{id:'kaserne',n:'Kaserne',x:118,z:-143,r:40,pop:24,tier:3},{id:'funk',n:'Funkturm',x:-62,z:-146,r:22,pop:9,tier:2},
 {id:'erlen',n:'Erlengrund',x:-372,z:108,r:50,pop:15,tier:1,u:50},{id:'fuchs',n:'Fuchsbach',x:360,z:118,r:48,pop:15,tier:1,u:48},{id:'saege',n:'Sägewerk',x:282,z:-6,r:32,pop:9,tier:1},{id:'bruch',n:'Steinbruch',x:-440,z:-70,r:44,pop:12,tier:2},
 {id:'ahrens',n:'Hof Ahrens',x:452,z:-150,r:36,pop:9,tier:1},{id:'raben',n:'Rabenstein',x:-180,z:-300,r:50,pop:17,tier:2,u:50},{id:'see',n:'Camping Waldsee',x:-318,z:-196,r:26,pop:8,tier:1},{id:'tank2',n:'Raststätte Nord',x:62,z:-318,r:24,pop:9,tier:2},
 {id:'linden',n:'Lindenau',x:-400,z:-400,r:52,pop:18,tier:2,u:50},{id:'dorn',n:'Hof Dornfeld',x:196,z:-416,r:36,pop:9,tier:2},{id:'flug',n:'Flugplatz',x:372,z:-640,r:92,pop:34,tier:3},{id:'neu',n:'Neustadt',x:30,z:-626,r:122,pop:64,tier:3,u:124},
 {id:'radar',n:'Radarstation',x:-470,z:-786,r:44,pop:24,tier:3},{id:'nord',n:'Nordhafen',x:40,z:-930,r:58,pop:22,tier:3,u:50},{id:'wald',n:'Holzfällerlager',x:-250,z:-560,r:28,pop:8,tier:2}];
const ROADS=[[[-20,138],[-20,20]],[[-90,20],[130,20]],[[30,20],[30,-110]],[[-16,-34],[84,-34]],[[-16,-72],[84,-72]],[[-62,100],[130,100]],[[130,100],[130,20]],[[-90,20],[-128,-14],[-128,-44]],[[30,-110],[100,-110],[100,-128]],[[30,-110],[-60,-110],[-60,-136]],
 [[-128,-14],[-360,-14],[-430,-40]],[[-360,-14],[-360,150]],[[-420,104],[-310,104]],[[130,20],[360,20],[360,150]],[[312,104],[410,104]],[[360,20],[420,-60],[420,-600]],[[30,-110],[30,-990]],
 [[30,-300],[-240,-300],[-400,-370],[-400,-430],[-470,-700],[-470,-752]],[[-450,-400],[-350,-400]],[[-180,-256],[-180,-344]],[[30,-400],[420,-400]],[[-70,-560],[130,-560]],[[-70,-604],[130,-604]],[[-70,-648],[130,-648]],[[-70,-692],[130,-692]],[[-70,-560],[-70,-692]],[[130,-560],[130,-692]],[[130,-604],[300,-604]],[[-70,-604],[-226,-560]],[[-10,-930],[90,-930]],[[-300,-196],[-300,-326]]];
export const river=x=>65+6*Math.sin(x*.028)+2.5*Math.sin(x*.09),river2=x=>-478+11*Math.sin(x*.02)+4*Math.sin(x*.07+1),LAKE=[-338,-232,34];
export const fresh=(x,z)=>Math.abs(z-river(x))<12||Math.abs(z-river2(x))<12||hyp(x-LAKE[0],z-LAKE[1])<LAKE[2]+10;
export function genWorld(){
 const r=rng(20817),N=SIZE,rd=new Float32Array(N*N).fill(99),h=new Float32Array(N*N),mask=new Uint8Array(N*N);// mask 1 = kein Bewuchs
 const ix=(x,z)=>{x=Math.round(x)+HALF;z=Math.round(z)+ZH;return x<0||z<0||x>=N||z>=N?-1:z*N+x};
 for(const p of ROADS)for(let i=0;i<p.length-1;i++){const[a,b]=p[i],[c,d]=p[i+1],L=hyp(c-a,d-b)**2;for(let z=Math.min(b,d)-9;z<=Math.max(b,d)+9;z++)for(let x=Math.min(a,c)-9;x<=Math.max(a,c)+9;x++){const k=ix(x,z);if(k<0)continue;const t=clamp(((x-a)*(c-a)+(z-b)*(d-b))/L),q=hyp(x-a-t*(c-a),z-b-t*(d-b));if(q<rd[k])rd[k]=q}}
 const edge=(x,z)=>Math.pow(x**4+(z-ZM)**4,.25)-416+(fbm(x*.022+9,z*.022+9,3,77)-.5)*24,edC=new Float32Array(N*N);
 const hAt=(x,z)=>{const k=ix(x,z),d=edC[k]=edge(x,z);let y=-3.2*smooth(166,184,d);const road=rd[k];const rv=Math.min(Math.abs(z-river(x)),Math.abs(z-river2(x)));const lk=hyp(x-LAKE[0],z-LAKE[1]);if(lk<60)y=Math.min(y,-2.6*(1-smooth(LAKE[2]-13,LAKE[2],lk+(vnoise(x*.07,z*.07,6)-.5)*12)));const wr=rv>9?0:1-smooth(2.6,6.6,rv+(vnoise(x*.2,z*.2,4)-.5)*1.6);if(wr>0)y=Math.min(y,-1.7*wr*smooth(3.7,5.4,road));return y};
 for(let z=0;z<N;z++)for(let x=0;x<N;x++)h[z*N+x]=hAt(x-HALF,z-ZH);
 const height=(x,z)=>{const k=ix(x,z);return k<0?-3:h[k]};
 const objs=[],houses=[],add=(t,x,z,rot=0,e={})=>{const o={i:objs.length,t,x,z,r:rot,hp:OBJ[t].hp,tier:tier(x,z),...e};objs.push(o);return o};
 const tier=(x,z)=>{for(const p of POI)if(hyp(x-p.x,z-p.z)<p.r+8)return p.tier;return z>60?1:z>-60?2:2};
 const occ=[];// belegte Kreise für lose Platzierung
 const cell=new Map(),ck=(x,z)=>(Math.floor(x/6)+300)*1000+Math.floor(z/6)+300;
 const reg=(x,z,q)=>{const k=ck(x,z);cell.has(k)||cell.set(k,[]);cell.get(k).push([x,z,q])};
 const free=(x,z,q)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const l=cell.get(ck(x+a*6,z+b*6));if(l)for(const c of l)if(hyp(c[0]-x,c[1]-z)<c[2]+q)return false}return true};
 const put=(t,x,z,rot,e,q=1)=>{if(!free(x,z,q))return;reg(x,z,q);return add(t,x,z,rot,e)};
 const fill=(x0,z0,x1,z1,v=1)=>{for(let z=Math.round(z0);z<=z1;z++)for(let x=Math.round(x0);x<=x1;x++){const k=ix(x,z);if(k>=0)mask[k]=v}};
 const PI=Math.PI,H=PI/2;
 const TW=[[.86,.76,.58],[.62,.7,.66],[.78,.5,.4],[.9,.87,.78],[.6,.66,.76],[.74,.72,.5]],TC=[[.62,.2,.15],[.2,.36,.5],[.74,.7,.6],[.3,.42,.3],[.72,.56,.2],[.32,.34,.38]],TF=[[.52,.36,.22],[.42,.29,.19],[.6,.45,.3]],TS=[[.55,.25,.2],[.28,.38,.42],[.5,.45,.3],[.36,.42,.28]];
 // --- Möblierung: Stücke an Wände stellen, Türen freihalten
 const FOOT={bed:[1.15,2.1],wardrobe:[1.5,.7],table:[1.6,1],sofa:[2.1,.95],tv:[1.45,.55],fridge:[.8,.75],stove:[.8,.7],counter:[1.25,.7],bookshelf:[1.35,.42],desk:[1.65,.8],toilet:[.6,.8],bathtub:[1.75,.85],medcab:[.95,.5],locker:[1.3,.55],storeshelf:[2,.75],guncab:[1.25,.5],machine:[1.8,1.2],metalshelf:[1.8,.6],crate:[1,1],cbox:[.65,.55],register:[1.9,.8],barrel:[.7,.7],pallet:[1.2,1.1],milcrate:[1.25,.72],questbox:[.9,.6],hay:[1.6,1.6],chair:[.5,.5],b:0};
 function furnish(rm,list,doors){const used=[];const hit=(x,z,a,b)=>used.some(u=>Math.abs(u[0]-x)<u[2]+a&&Math.abs(u[1]-z)<u[3]+b)||doors.some(d=>Math.abs(d[0]-x)<a+1.55&&Math.abs(d[1]-z)<b+1.55);
  for(let t of list){let mid=t[0]==='*',cont;if(mid)t=t.slice(1);if(t[0]==='!'){t=t.slice(1);cont=1}const[w,d]=FOOT[t];for(let k=0;k<50;k++){const s=mid?r.i(0,3):r.i(0,3),hz=s%2===0;let hx=(hz?w:d)/2,hd=(hz?d:w)/2,x,z,m=.2;const X0=rm[0]+m+hx,X1=rm[2]-m-hx,Z0=rm[1]+m+hd,Z1=rm[3]-m-hd;if(X1<X0||Z1<Z0)continue;
    if(mid){x=r.r(lerp(X0,X1,.25),lerp(X0,X1,.75));z=r.r(lerp(Z0,Z1,.25),lerp(Z0,Z1,.75))}else if(s===0){z=Z0;x=r.r(X0,X1)}else if(s===2){z=Z1;x=r.r(X0,X1)}else if(s===1){x=X0;z=r.r(Z0,Z1)}else{x=X1;z=r.r(Z0,Z1)}
    if(hit(x,z,hx+(mid?.55:.04),hd+(mid?.55:.04)))continue;used.push([x,z,hx,hd]);add(t,x,z,[0,H,PI,-H][s],{tint:t==='bed'||t==='sofa'?r.pick(TS):t==='locker'?[.5,.58,.6]:t==='barrel'?r.pick(TC):undefined,hs:houses.length});break}}}
 function house(x0,z0,w,d,dir,kind,o={}){// w,d in 2m-Zellen
  const x1=x0+w*2,z1=z0+d*2,tint=o.tint||r.pick(TW),ho={x0,z0,x1,z1,kind};const doors=[],dc=o.dc??(dir==='N'||dir==='S'?w:d)>>1,cx=(x0+x1)/2,cz=(z0+z1)/2;fill(x0-1,z0-1,x1+1,z1+1);for(let x=x0;x<=x1;x+=3)for(let z=z0;z<=z1;z+=3)reg(x,z,2.4);
  const seg=(x,z,rt,isDoor,win)=>{if(isDoor){add('hw_arch',x,z,rt,{tint});doors.push([x,z]);reg(x,z,3);if(!o.open&&r()<.75)add('hw_door',x,z,rt,{tint:r.pick(TC),open:r()<.35})}else add(win?'hw_window':'hw_wall',x,z,rt,{tint})};
  const back=r()<.55||w*d>50;for(let i=0;i<w;i++){const w2=i%2===(w%2?1:0)&&!o.nowin;seg(x0+1+2*i,z0,0,dir==='N'&&i===dc||dir==='S'&&back&&i===(o.bd??1),w2);seg(x0+1+2*i,z1,0,dir==='S'&&i===dc||dir==='N'&&back&&i===(o.bd??1),w2)}
  for(let i=0;i<d;i++){const w2=i%2===1&&!o.nowin;seg(x0,z0+1+2*i,H,dir==='W'&&i===dc||dir==='E'&&back&&i===(o.bd??1),w2);seg(x1,z0+1+2*i,H,dir==='E'&&i===dc||dir==='W'&&back&&i===(o.bd??1),w2)}
  let rooms=[[x0,z0,x1,z1]];if(o.split!==0&&w>=5&&d>=3){const mx=x0+2*Math.round(w*(o.sp||.55)),g=r.i(0,d-1);for(let i=0;i<d;i++)if(i===g){add('hw_arch',mx,z0+1+2*i,H,{tint:[.95,.92,.85]});doors.push([mx,z0+1+2*i])}else add('hw_wall',mx,z0+1+2*i,H,{tint:[.95,.92,.85]});rooms=[[x0,z0,mx,z1],[mx,z0,x1,z1]];
   if(d>=6){const gz=z0+2*Math.round(d/2),n=(mx-x0)/2,g2=r.i(0,n-1);for(let i=0;i<n;i++){const X=x0+1+2*i;if(i===g2){add('hw_arch',X,gz,0,{tint:[.95,.92,.85]});doors.push([X,gz])}else add('hw_wall',X,gz,0,{tint:[.95,.92,.85]})}rooms=[[x0,z0,mx,gz],[mx,z0,x1,z1],[x0,gz,mx,z1]]}}
  const ft=o.floor||'hfloor',tf=o.ft||r.pick(TF);for(let i=0;i<w;i++)for(let j=0;j<d;j++)add(ft,x0+1+2*i,z0+1+2*j,0,{tint:tf});
  const F={haus:[['fridge','stove','counter','counter','*table','chair','chair','cbox'],['bed','wardrobe','sofa','tv','bookshelf','desk'],['bathtub','toilet','medcab','wardrobe','bed']],huette:[['bed','crate','wardrobe','*table','stove','cbox','chair']],
   scheune:[['*hay','*hay','hay','crate','crate','metalshelf','pallet','barrel','cbox','hay']],markt:[['*storeshelf','*storeshelf','*storeshelf','*storeshelf','*storeshelf','storeshelf','storeshelf','register','fridge','fridge','fridge'],['crate','cbox','metalshelf','pallet','cbox','desk','crate','metalshelf']],
   klinik:[['bed','bed','medcab','medcab','desk','*table','locker'],['bed','medcab','bed','bed','medcab','desk','sofa','toilet','medcab'],['locker','medcab','bookshelf','desk','cbox']],polizei:[['desk','desk','*table','sofa','bookshelf','locker','chair'],['!questbox','guncab','locker','locker','locker','desk','metalshelf'],['toilet','locker','bed','bed']],
   fabrik:[['*machine','*machine','*machine','machine','metalshelf','metalshelf','barrel','barrel','crate','pallet','metalshelf'],['!questbox','metalshelf','desk','locker','locker','machine','cbox','crate'],['*machine','*machine','pallet','crate','barrel','metalshelf','metalshelf']],halle:[['*machine','metalshelf','metalshelf','metalshelf','metalshelf','*pallet','crate','crate','barrel','barrel','cbox','*crate']],
   tanke:[['*storeshelf','storeshelf','storeshelf','register','fridge','fridge'],['metalshelf','crate','cbox','toilet','locker']],kaserne:[['bed','bed','bed','locker','locker','locker','bed'],['locker','locker','bed','bed','desk','milcrate']],arsenal:[['guncab','guncab','milcrate','milcrate','!questbox','locker','*table','metalshelf','milcrate']]}[kind];
  const n0=objs.length;rooms.forEach((q,i)=>furnish(q,(q[2]-q[0])*(q[3]-q[1])>62?F[i%F.length].concat(F[i%F.length].filter(t=>t[0]!=='!'&&t!=='register').slice(0,6)):F[i%F.length],doors));if(o.quest){let b=objs.slice(n0).find(q=>q.t==='questbox');if(!b)b=add('questbox',cx,cz,0);b.cont=[{id:o.quest,n:1}];b.quest=o.quest;b.nr=1;G.qpos??={};G.qpos[o.quest]=[b.x,b.z]}
  const rc=o.rc||r.pick(['#8a4b38','#6e5a48','#59606a','#7a4438','#5d6350']),rs=houses.length+3;ho.mk=()=>roofGeo(x1-x0,z1-z0,o.roof||'gable',rc,rs);ho.cx=cx;ho.cz=cz;houses.push(ho);return ho}
 // --- Moosbach
 house(-42,82,7,5,'E','haus');house(-40,106,6,5,'E','haus');house(-12,82,6,6,'W','haus');house(-12,106,6,5,'W','haus');house(-58,82,6,5,'S','haus');house(6,82,6,5,'S','haus');house(8,106,6,6,'N','haus');house(-58,108,5,4,'N','huette');
 // --- Hof
 house(-106,26,7,6,'N','haus',{tint:[.92,.88,.78]});house(-84,26,8,8,'N','scheune',{tint:[.62,.27,.2],split:0,rc:'#5a4a40',open:1,floor:'hfloor',ft:[.36,.28,.18],nowin:1});
 // --- Tankstelle, Osthaus
 house(82,34,8,5,'N','tanke',{roof:'flat',rc:'#c9c2b0',floor:'tfloor',ft:[.7,.72,.7],tint:[.9,.88,.8]});house(104,6,6,5,'S','haus');house(46,28,6,5,'N','haus');
 // --- Altenhafen
 house(0,-26,11,8,'E','markt',{roof:'flat',rc:'#3f7a5a',floor:'tfloor',ft:[.8,.8,.76],tint:[.88,.86,.78],sp:.4});house(8,-6,7,6,'E','haus');
 house(38,-28,10,8,'W','klinik',{roof:'flat',rc:'#e2e2da',floor:'tfloor',ft:[.8,.86,.86],tint:[.93,.94,.92]});house(38,-6,8,6,'W','polizei',{roof:'flat',rc:'#3a567a',floor:'tfloor',ft:[.6,.64,.7],tint:[.62,.68,.76],quest:'module'});
 house(64,-26,7,6,'N','haus');house(62,-6,6,5,'S','haus');house(8,-54,7,6,'E','haus');house(-14,-54,7,6,'S','haus');house(8,-66,7,4,'E','haus');house(38,-54,8,7,'W','haus');house(62,-54,7,6,'S','haus');house(62,-68,7,4,'N','haus',{dc:2});house(38,-66,6,4,'W','haus');
 house(8,-92,7,6,'S','haus');house(38,-92,7,6,'S','haus');house(62,-92,8,6,'S','haus');house(-14,-92,7,6,'S','haus');
 // --- Fabrik
 house(-162,-72,12,12,'E','fabrik',{roof:'flat',rc:'#7a5a48',floor:'tfloor',ft:[.5,.5,.48],tint:[.66,.42,.34],quest:'antenna'});house(-122,-68,8,8,'W','halle',{roof:'flat',rc:'#5a666a',floor:'tfloor',ft:[.48,.48,.46],tint:[.6,.64,.62],split:0});
 // --- Kaserne
 house(88,-158,9,5,'S','kaserne',{tint:[.62,.64,.48],rc:'#4f5540'});house(112,-158,9,5,'S','kaserne',{tint:[.62,.64,.48],rc:'#4f5540'});house(136,-158,7,6,'S','arsenal',{roof:'flat',rc:'#4a4f44',floor:'tfloor',ft:[.5,.52,.5],tint:[.55,.57,.5],split:0,quest:'powercell',nowin:1});
 // --- Einsame Hütten, Technikhaus
 house(-134,118,4,4,'E','huette',{tint:[.55,.38,.24]});house(-150,-128,4,4,'S','huette',{tint:[.55,.38,.24]});house(148,-44,4,4,'W','huette',{tint:[.55,.38,.24]});house(72,132,4,4,'N','huette',{tint:[.55,.38,.24]});house(-76,-152,4,4,'E','huette',{tint:[.7,.7,.66],roof:'flat',rc:'#6b6f6c'});
 // --- Neue Orte: Häuser entlang der Straßen aufreihen
 const canH=(x0,z0,w,d)=>{for(let x=x0-2;x<=x0+w*2+2;x+=2)for(let z=z0-2;z<=z0+d*2+2;z+=2){const k=ix(x,z);if(k<0||rd[k]<5.6||h[k]<-.03||mask[k])return false}return true};
 const HS=()=>['haus',r.i(6,7),r.i(5,6)];
 const row=(ax,a,b,c,sp=[],gap=[6,12],dens=1)=>{const q=sp.slice();for(const sd of[-1,1])for(let t=a;t<b;){let[kind,L,D,o]=q[0]||HS();const w=ax==='x'?L:D,d=ax==='x'?D:L;const x0=ax==='x'?Math.round(t/2)*2:sd<0?c-8-w*2:c+8,z0=ax==='x'?(sd<0?c-8-d*2:c+8):Math.round(t/2)*2;if(t+L*2>b)break;if(!canH(x0,z0,w,d)){t+=4;continue}if(r()>dens&&!q.length){t+=14;continue}
   house(x0,z0,w,d,ax==='x'?(sd<0?'S':'N'):sd<0?'E':'W',kind,o||{});q.shift();t+=L*2+r.i(...gap)}};
 const S={markt:['markt',11,6,{roof:'flat',rc:'#3f7a5a',floor:'tfloor',ft:[.8,.8,.76],tint:[.88,.86,.78],sp:.4}],klinik:['klinik',12,6,{roof:'flat',rc:'#e2e2da',floor:'tfloor',ft:[.8,.86,.86],tint:[.93,.94,.92]}],polizei:['polizei',8,6,{roof:'flat',rc:'#3a567a',floor:'tfloor',ft:[.6,.64,.7],tint:[.62,.68,.76]}],halle:['halle',9,6,{roof:'flat',rc:'#5a666a',floor:'tfloor',ft:[.48,.48,.46],tint:[.6,.64,.62],split:0}],
  huette:['huette',4,4,{tint:[.55,.38,.24]}],tanke:['tanke',8,5,{roof:'flat',rc:'#c9c2b0',floor:'tfloor',ft:[.7,.72,.7],tint:[.9,.88,.8]}],kaserne:['kaserne',9,5,{tint:[.62,.64,.48],rc:'#4f5540'}],arsenal:['arsenal',7,6,{roof:'flat',rc:'#4a4f44',floor:'tfloor',ft:[.5,.52,.5],tint:[.55,.57,.5],split:0,nowin:1}],scheune:['scheune',8,8,{tint:[.62,.27,.2],split:0,rc:'#5a4a40',open:1,ft:[.36,.28,.18],nowin:1}]};
 const at=(k,x,z,dir)=>{const[t,w,d,o]=S[k];return house(x,z,w,d,dir,t,o)},scat=(n,l,x0,z0,x1,z1,q=1.4,m=5)=>{for(let i=0;i<n;i++){const x=r.r(x0,x1),z=r.r(z0,z1),k=ix(x,z);if(rd[k]>m&&h[k]>-.05&&!houses.some(b=>x>b.x0-1.5&&x<b.x1+1.5&&z>b.z0-1.5&&z<b.z1+1.5))put(r.pick(l),x,z,r.i(0,7)*H/2,{tint:r.pick(TC)},q)}};
 row('x',-420,-312,104,[S.huette]);row('z',30,150,-360);row('x',312,410,104);row('z',36,150,360,[S.markt]);
 row('z',-352,-250,-180,[S.klinik]);row('x',-236,-120,-300);row('x',-452,-348,-400,[S.markt]);row('z',-440,-366,-400);
 row('x',-64,124,-560,[S.polizei,S.markt]);row('x',-64,124,-604,[S.klinik,S.halle]);row('x',-64,124,-648,[S.markt,S.polizei]);row('x',-64,124,-692,[S.halle,S.klinik]);row('x',-6,92,-930,[S.halle,S.markt,S.halle]);row('z',-900,-850,30);
 at('halle',262,-6,'S');at('huette',300,-2,'S');for(let i=0;i<26;i++)put('log',r.r(254,312),r.r(-34,-10),(i%2?0:.15)+(i%3?0:H),{},1.35);scat(16,['pallet','pallet','crate','tires','barrel'],254,-34,312,12,1.2);put('truck',292,10,H,{tint:[.5,.4,.25]},4);
 at('halle',-470,-34,'E');at('huette',-440,-36,'S');fill(-478,-108,-404,-38);for(let i=0;i<34;i++)put(r()<.6?'boulder':'rock',r.r(-476,-408),r.r(-106,-46),r()*6,{s:r.r(.85,1.25)},2.3);scat(10,['barrel','pallet','crate','carwreck'],-470,-50,-410,-34,1.5);put('truck',-432,-62,.4,{tint:[.7,.55,.2]},4);put('container',-416,-52,H,{tint:r.pick(TC)},3.4);
 const farm=(x,z,fx,fz)=>{house(x,z,7,6,'S','haus',{tint:[.92,.88,.78]});at('scheune',x+24,z,'S');for(let a=fx;a<fx+42;a+=1.6)for(let b=fz;b<fz+20;b+=3)if(r()<.84&&h[ix(a,b)]>-.05)add('crop',a+r.r(-.2,.2),b+r.r(-.15,.15),r()*6);fill(fx-3,fz-3,fx+45,fz+22);for(let a=fx;a<fx+44;a+=4)for(let b=fz;b<fz+22;b+=4)reg(a,b,3);add('scarecrow',fx+22,fz+10.5);add('well',x+18,z+18);reg(x+18,z+18,2);scat(9,['hay','hay','crate','barrel'],x-4,z+14,x+44,z+24,1.1)};
 farm(434,-160,434,-134);farm(176,-432,176,-392);at('tanke',52,-322,'W');fill(38,-326,72,-306);put('car',44,-300,.3,{tint:r.pick(TC)},3);add('pump',44,-312);add('pump',44,-316);reg(44,-314,3);scat(8,['trash','cbox','barrel','bench'],52,-338,80,-326);
 const camp=(x,z,n)=>{for(let i=0;i<n*3;i++){const a=r()*6.3,q=r.r(4,22),X=x+Math.cos(a)*q,Z=z+Math.sin(a)*q;if(rd[ix(X,Z)]>6&&h[ix(X,Z)]>-.05&&n-->0)put('tent',X,Z,r()*6,{tint:r.pick([[.75,.35,.22],[.25,.45,.55],[.7,.6,.25],[.4,.52,.3]])},2.3)}scat(5,['bench','crate','barrel'],x-16,z-16,x+16,z+16)};camp(-318,-196,11);
 for(const[x,z]of[[-262,-574],[-240,-578],[-262,-548]])at('huette',x,z,'S');for(let i=0;i<20;i++)put('log',r.r(-272,-228),r.r(-590,-540),r()*6,{},1.35);scat(12,['pallet','crate','barrel','tires'],-272,-590,-228,-540);
 // Flugplatz: Rollbahn, Hangars, Militärlager
 for(let z=-672;z<=-656;z++)for(let x=292;x<=452;x++)rd[ix(x,z)]=0;for(let z=-656;z<=-600;z++)for(let x=296;x<=303;x++)rd[ix(x,z)]=Math.min(rd[ix(x,z)],0);
 for(const x of[310,336,362])at('halle',x,-642,'N');at('kaserne',392,-642,'N');at('kaserne',392,-622,'N');at('arsenal',424,-640,'N');for(const[x,z]of[[320,-690],[336,-690],[352,-690]])put('miltent',x,z,0,{},3.6);for(const x of[300,380,450]){add('tower',x,-682);reg(x,-682,2)}put('truck',412,-684,H,{tint:[.42,.45,.3]},4);put('truck',430,-688,1.2,{tint:[.42,.45,.3]},4);scat(26,['milcrate','sandbag','milcrate','barrel','container'],310,-706,446,-680,2.4);
 // Radarstation
 at('kaserne',-504,-776,'E');at('arsenal',-452,-776,'W');at('kaserne',-504,-798,'E');add('tower',-478,-806);reg(-478,-806,2);add('tower',-458,-756);reg(-458,-756,2);put('truck',-472,-784,.2,{tint:[.42,.45,.3]},4);put('miltent',-456,-796,0,{},3.6);scat(18,['milcrate','sandbag','barrel'],-484,-812,-444,-756,1.4);
 // Nordhafen
 for(let i=0;i<9;i++)put('container',r.r(-10,80),r.r(-975,-958),r()<.5?H:0,{tint:r.pick(TC)},3.4);for(let i=0;i<5;i++)put('boat',r.r(-40,110),r.r(-990,-982),r()*6,{},2.4);scat(16,['barrel','pallet','crate','tires'],-14,-976,90,-950,1.3);
 scat(60,['crate','trash','pallet','barrel','cbox','dumpster','car','tires'],-64,-710,124,-545,2.3);for(const[x,z,n]of[[-372,108,12],[360,118,12],[-180,-300,12],[-400,-400,12]])scat(n,['crate','trash','pallet','barrel','cbox','hay'],x-45,z-40,x+45,z+40,2);
 for(const[x,z]of[[-520,-250],[-120,-420],[540,-300],[260,-220],[-300,-880],[250,-860],[500,-880],[-540,30],[220,140]])if(canH(x,z,4,4))at('huette',x,z,'S');for(const[x,z]of[[-344,120],[344,92],[-196,-322],[-384,-384]])if(canH(x-1,z-1,1,1)){add('well',x,z);reg(x,z,2)}
 // --- Zäune
 const line=(t,x0,z0,x1,z1,gap,skip=.0)=>{const n=Math.round(hyp(x1-x0,z1-z0)/2),hz=z0===z1;for(let i=0;i<n;i++){const k=(i+.5)/n,x=lerp(x0,x1,k),z=lerp(z0,z1,k);if(gap&&hyp(x-gap[0],z-gap[1])<gap[2]||r()<skip)continue;const k2=ix(x,z);if(rd[k2]<4.2)continue;add(t,x,z,hz?0:H);reg(x,z,.9)}};
 const yard=(t,a,b,c,d,g,s)=>{line(t,a,b,c,b,g,s);line(t,a,d,c,d,g,s);line(t,a,b,a,d,g,s);line(t,c,b,c,d,g,s)};
 yard('mfence',82,-164,154,-126,[100,-126,4.5]);yard('mfence',-168,-78,-98,-40,[-128,-40,5],.08);yard('fence',-60,78,-24,95,[-24,86,3],.15);yard('fence',-14,80,20,95,[-14,88,3],.2);yard('fence',-122,-12,-68,14,[-90,14,3],.12);yard('fence',-110,22,-64,46,[-90,22,7],.25);yard('fence',-46,104,-24,120,[-24,111,3],.25);yard('mfence',-80,-158,-44,-138,[-60,-138,5]);yard('mfence',-512,-816,-434,-752,[-470,-752,6],.05);yard('mfence',288,-712,458,-600,[300,-600,8],.1);yard('fence',428,-166,482,-110,[428,-140,8],.25);yard('fence',170,-438,224,-368,[196,-400,16],.3);
 // --- Tankstelle, Hof, Camp, Kaserne, Funk
 fill(78,23,102,46);add('canopy',90,28.5);add('pump',88,28.5,H);add('pump',92,28.5,H);reg(90,28,5);
 for(let x=-118;x<-74;x+=1.6)for(let z=-8;z<11;z+=3)if(r()<.86)add('crop',x+r.r(-.2,.2),z+r.r(-.15,.15),r()*6);fill(-121,-11,-70,13);for(let x=-118;x<-72;x+=4)for(let z=-8;z<12;z+=4)reg(x,z,3);add('scarecrow',-96,1);
 for(const[x,z]of[[-68,30],[-66,34],[-112,16],[-70,18]])put('hay',x,z,r()*3,{},1);add('well',-94,44);reg(-94,44,2);add('well',-26,95);reg(-26,95,2);add('well',-4,74.5+3);reg(-4,77,2);
 for(let i=0;i<13;i++){const x=r.r(137,157),z=r.r(80,114);if(rd[ix(x,z)]>6)put('tent',x,z,r()*6,{tint:r.pick([[.75,.35,.22],[.25,.45,.55],[.7,.6,.25],[.4,.52,.3]])},2.3)}put('van',140,104,1.2,{tint:[.85,.8,.65]},3);for(let i=0;i<4;i++)put('bench',r.r(138,156),r.r(82,112),r()*6,{},1.5);
 for(const[x,z]of[[92,-138],[106,-137],[148,-138]])put('miltent',x,z,0,{},3.6);for(const[x,z]of[[85,-129],[151,-129],[85,-161.5],[151,-161.5]]){add('tower',x,z);reg(x,z,2)}put('truck',122,-134,1.35,{tint:[.42,.45,.3]},4);put('truck',136,-133,1.7,{tint:[.42,.45,.3]},4);for(let i=0;i<18;i++)put(r()<.5?'milcrate':'sandbag',r.r(86,150),r.r(-145,-128),r.i(0,3)*H,{},1.4);
 for(const s of[-1,1]){add('sandbag',100+s*4,-123,0);add('barrier',100+s*3,-119,.4*s);reg(100+s*4,-122,2)}
 add('radiotower',-62,-150);reg(-62,-150,4);const rp=add('radiopanel',-62,-146.6);reg(-62,-146,2);G.qpos.radio=[rp.x,rp.z+1.4];fill(-80,-158,-44,-138);
 for(let i=0;i<9;i++)put('container',r.r(-164,-104),r.pick([-44,-74.5]),H,{tint:r.pick(TC)},3.4);for(let i=0;i<16;i++)put(r.pick(['barrel','pallet','tires','crate']),r.r(-134,-100),r.r(-76,-42),r()*6,{tint:r.pick(TC)},1.1);
 // --- Start am Strand
 add('boat',6,162,.5);reg(6,162,3);put('crate',2.5,157,.3,{cont:[{id:'beans',n:2},{id:'water',n:2},{id:'bandage',n:2},{id:'cloth',n:4}]},1);put('cbox',9,156,1,{},1);for(const[x,z]of[[-3,150],[4,148],[-6,154],[1,145],[8,150]]){add('sticks',x,z,r()*6);add('stones',x+1.5,z+1.2,r()*6)}for(const[x,z]of[[-8,149],[10,146],[-2,143],[5,142],[-10,145]])put('reed',x,z,0,{},.6);
 const urban=(x,z)=>POI.find(q=>q.u&&hyp(x-q.x,z-q.z)<q.u);
 // --- Straßenrand: Autos, Laternen, Kram
 for(const p of ROADS)for(let i=0;i<p.length-1;i++){const[a,b]=p[i],[c,d]=p[i+1],L=hyp(c-a,d-b),ux=(c-a)/L,uz=(d-b)/L,ang=Math.atan2(ux,uz);for(let s=6;s<L-4;s+=5){const x=a+ux*s,z=b+uz*s;if(Math.min(Math.abs(z-river(x)),Math.abs(z-river2(x)))<10)continue;const ub=urban(x,z),town=ub&&ub.r>55,vil=ub&&!town;
   if(s%25<5)put(town||vil?'lamp':'pole',x-uz*4.7,z+ux*4.7,ang+H,{},.8);const q=r();if(q<(town?.34:.13)){const o=r.r(-2.4,2.4);put(r()<.3?'carwreck':r()<.2?'van':'car',x-uz*o,z+ux*o,ang+r.r(-.5,.5)+(r()<.5?PI:0),{tint:r.pick(TC)},3)}
   if(town||vil){const o=(r()<.5?-1:1)*4.9;put(r.pick(['trash','trash','mailbox','bench','hydrant','sign','cbox','dumpster','tires']),x-uz*o,z+ux*o,ang+(o>0?-H:H),{},1.3)}else if(q>.95)put('barrier',x-uz*2,z+ux*2,ang+H,{},1.2)}}
 for(const p of ROADS)for(let i=0;i<p.length-1;i++){const[a,b]=p[i],[c,d]=p[i+1],L=hyp(c-a,d-b),ux=(c-a)/L,uz=(d-b)/L,ang=Math.atan2(ux,uz);for(let s=1;s<L;s+=2){const x=a+ux*s,z=b+uz*s;if(Math.min(Math.abs(z-river(x)),Math.abs(z-river2(x)))<7.5)for(const o of[-4,4])if(rd[ix(x-uz*o,z+ux*o)]>3.2)add('railing',x-uz*o,z+ux*o,ang+H)}}
 for(let i=0;i<30;i++){const x=r.r(-16,84),z=r.r(-95,14);if(rd[ix(x,z)]>5)put(r.pick(['crate','trash','pallet','barrel','cbox','dumpster','car','tires']),x,z,r.i(0,3)*H,{tint:r.pick(TC)},2.3)}
 // --- Natur
 const forest=(x,z)=>fbm(x*.02+40,z*.02+11,3,5);const inPoi=(x,z,m=0)=>POI.some(p=>p.id!=='strand'&&hyp(x-p.x,z-p.z)<p.r+m);
 for(let z=-1010;z<180;z+=2.7)for(let x=-594;x<594;x+=2.7){const X=x+r.r(-1.2,1.2),Z=z+r.r(-1.2,1.2),k=ix(X,Z);if(k<0||h[k]<-.12||rd[k]<5.4||mask[k])continue;const f=forest(X,Z)-(inPoi(X,Z)?.2:0)-(hyp(X,Z-152)<16?.25:0),q=r(),beach=h[k]<-.02||edC[k]>159,nr=Math.min(Math.abs(Z-river(X)),Math.abs(Z-river2(X)))<9||hyp(X-LAKE[0],Z-LAKE[1])<LAKE[2]+7;
  const s=r.r(.82,1.25);if(beach){if(q<.03)put('log',X,Z,r()*6,{},1.3);else if(q<.07)put('stones',X,Z,r()*6,{},.5);else if(q<.1)put('rock',X,Z,r()*6,{s},1);else if(q<.16)put('reed',X,Z,0,{},.6);else if(q<.18)put('sticks',X,Z,r()*6,{},.6);continue}
  if(nr&&q<.35){put('reed',X,Z,0,{s},.6);continue}
  if(f>.52){if(q<.42)put(vnoise(X*.009,Z*.009,12)>(Z<-500?.36:.56)?(r()<.75?'pine':'oak'):r.pick(['oak','oak','birch','pine']),X,Z,r()*6,{s},1.25);else if(q<.52)put('bush',X,Z,r()*6,{s},.8);else if(q<.55)put('berry',X,Z,r()*6,{},.8);else if(q<.575)put('mushroom',X,Z,r()*6,{},.4);else if(q<.6)put('sticks',X,Z,r()*6,{},.5);else if(q<.615)put('log',X,Z,r()*6,{},1.4);else if(q<.63)put('boulder',X,Z,r()*6,{s},2.2);else if(q<.65)put('stump',X,Z,r()*6,{},.6);else if(q<.7)put('reed',X,Z,0,{s},.6)}
  else{const d=inPoi(X,Z)?.6:1;if(q<.028*d)put(r.pick(['oak','birch','deadtree']),X,Z,r()*6,{s},1.6);else if(q<.06)put('bush',X,Z,r()*6,{s},.8);else if(q<.105)put('reed',X,Z,0,{s},.6);else if(q<.125*d)put('rock',X,Z,r()*6,{s},1.1);else if(q<.135)put('stones',X,Z,r()*6,{},.5);else if(q<.142)put('sticks',X,Z,r()*6,{},.5);else if(q<.147)put('berry',X,Z,r()*6,{},.8);else if(q<.15*d)put('boulder',X,Z,r()*6,{s},2.3)}}
 // --- Bodenkarte
 const sp=new Uint8Array(N*N*4),ht=new Uint8Array(N*N*4);for(let z=0;z<N;z++)for(let x=0;x<N;x++){const k=z*N+x,X=x-HALF,Z=z-ZH,i=k*4,q=rd[k],ed=edC[k];const fo=smooth(.47,.6,forest(X,Z));
  sp[i]=255*Math.max(mask[k]?.8:0,(1-smooth(3.8,5.8,q))*.75,smooth(.66,.74,fbm(X*.05,Z*.05,3,31))*.9,h[k]<-.03?.9*(1-smooth(150,163,ed)):0);sp[i+1]=255*(1-smooth(3.1,4,q));sp[i+2]=255*smooth(154,162,ed);sp[i+3]=255*fo*(1-smooth(150,158,ed));
  const dep=clamp((-.5-h[k])/2);ht[i]=ht[i+1]=ht[i+2]=255*(1-dep);ht[i+3]=255}
 const tx=(d)=>{const t=new T.DataTexture(d,N,N);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t};
 // --- Straßenmarkierung & Gehwege
 const dg=new Geo(2);dg.ao=0;for(const p of ROADS)for(let i=0;i<p.length-1;i++){const[a,b]=p[i],[c,d]=p[i+1],L=hyp(c-a,d-b),ux=(c-a)/L,uz=(d-b)/L,ang=Math.atan2(ux,uz);for(let s=5;s<L-4;s+=3.4)if(r()<.85)dg.box(.13,.012,1.5+r()*.3,'#b9b49c',a+ux*s,.004,b+uz*s,{ry:ang,b:0,jit:.3});
  for(let s=5;s<L-4;s+=2){const x=a+ux*s,z=b+uz*s;const u=urban(x,z);if(u&&u.r>55)for(const o of[-1,1]){const X=x-uz*o*4.6,Z=z+ux*o*4.6,k=ix(X,Z);if(rd[k]>4.1&&r()<.93)dg.box(1.7,.07,1.96,'#8f8c82',X,-.005,Z,{ry:ang,jit:.18,b:0,rx:(r()-.5)*.02})}}}
 const deco=new T.Mesh(dg.build(),MAT.std);deco.receiveShadow=true;
 return{objs,houses,rd,h,mask,height,ix,splat:tx(sp),hTex:tx(ht),sp,deco}}
