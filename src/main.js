import * as T from 'three';
import {G,R,hyp,clamp,lerp,HALF,SIZE} from './util.js';import {initGfx,makeGround,MAT,U,ghostMat} from './gfx.js';import {genWorld,POI,fresh} from './worldgen.js';import {World,LV,FH,geoOf} from './world.js';import {Player,Ents} from './entities.js';import {rigPools} from './rig.js';import {Inv,HOT,ensureCont} from './inv.js';import {UI} from './ui.js';import {Audio2} from './audio.js';import {ITEM,OBJ,COST,QUEST,CHAP,BUILD,CHAIN} from './defs.js';import {objGeo} from './models.js';import {work,nearSta} from './work.js';import {hit,held,code,tx,label} from './keys.js';
// Sandbox: eigener Spielstand und eigene Zombie-Anzahl, Bauen kostet nichts
const KEY=()=>G.sand?'restlicht.sand.3':'restlicht.save.3',SK='restlicht.set';const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch{return null}};
const PI=Math.PI;
G.DAY=840;G.set=Object.assign({q:matchMedia('(pointer:coarse)').matches?0:1,vol:.7,zed:1,zedS:0},JSON.parse(ls(SK)||'{}'));Object.defineProperty(G,'zed',{get:()=>G.sand?G.set.zedS:G.set.zed});G.saveSet=()=>ls(SK,JSON.stringify(G.set));
Object.assign(G,{day:1,clock:7.6,rain:0,fog:0,shake:0,stats:{},qi:0,qs:[],siege:0,won:0,removed:new Map(),hold:0,targetT:0,wn:160,wt:0,ft:0,build:{on:false,mode:'place',type:'b_fire',rot:0,up:'stone'},input:{mx:0,mz:0,fire:0,aim:0,wx:0,wz:0,sx:0,sy:0,k:{}},zoom:19});
const gfx=G.gfx=initGfx(document.getElementById('gl')),sc=gfx.sc,gen=genWorld(),W=G.world=new World(gen,sc);const ORIG=W.objs.slice();const grd=makeGround(gen.splat,gen.height,gen.hTex);sc.add(...grd,gen.deco);rigPools(sc);
G.audio=new Audio2();G.audio.vol=G.set.vol;G.inv=new Inv();G.player=new Player(sc);G.ent=new Ents(sc);const ui=G.ui=new UI();ui.makeIcons();gfx.setQ(G.set.q);ui.init();
const p=G.player,inv=()=>G.inv,I=G.input;
// ---------- Objekte ----------
G.addObj=(t,x,z,r=0,e={})=>{const o={i:W.nextId++,t,x,z,r,hp:OBJ[t].hp,...e};W.objs.push(o);W.link(o);W.dirty=true;return o};
const fallers=W.fallers=[];
// Radarpult: nicht Teil der gespeicherten Weltobjekte, damit alte Spielstände passen
{let b=[-470,-770],bd=1e9;for(let x=-484;x<=-458;x++)for(let z=-782;z<=-758;z++){let ok=1;for(let i=-3;i<=3&&ok;i++)for(let j=-3;j<=3;j++)if(W.solid[W.ix(x+i,z+j)]){ok=0;break}const d=hyp(x+471,z+771);if(ok&&d<bd){bd=d;b=[x,z]}}W.nextId--;const o=G.addObj('radarpanel',b[0]+.5,b[1]+.5,0);G.qpos.radar=[o.x,o.z+1.4]}
G.breakObj=(o,silent)=>{if(o.dead)return;const d=OBJ[o.t];W.unlink(o);if(!o.p)G.removed.set(o.i,G.day);const m=1+p.sk.samm*.15;const spill=()=>{for(const k in d.d){const[a,b]=d.d[k];let n=R.i(a,b)*m;n=Math.floor(n)+(R()<n%1?1:0);while(n>0){const q=Math.min(n,Math.max(1,Math.ceil(n/3)));G.ent.drop(k,q,o.x+R.r(-.4,.4),o.z+R.r(-.4,.4));n-=q}}
  for(const it of[...o.cont||[],...o.wk?.s||[]])if(it)G.ent.drop(it.id,it.n,o.x,o.z,it);if(!o.cont&&d.loot&&d.loot!=='none'&&(G.hid[o.i]||R()<.6))for(const it of ensureCont(o))if(it)G.ent.drop(it.id,it.n,o.x,o.z,it);
  G.ent.burst(o.x,.7,o.z,d.m,d.tall?26:14,4);G.ent.burst(o.x,.4,o.z,'dust',8,2.5)};
 if(d.fol&&d.tall||o.t==='deadtree'){const l=hyp(o.x-p.x,o.z-p.z)||1;fallers.push({o,ax:(o.x-p.x)/l,az:(o.z-p.z)/l,t:0,f:spill});G.audio.play('tree',1,o.x,o.z)}else{spill();G.audio.play(d.tall||d.hp>60?'crash':'break',1,o.x,o.z);G.shake=Math.min(.45,G.shake+(d.tall?.22:.08))}
 if(o.p&&!silent)ui.toast(`${d.n} wurde zerstört`,'bad');if(!o.p){p.gain(d.xp||1);G.ev('break',o.t)}};
G.hitStruct=(o,d,e)=>{o.hp-=d;W.wobble(o,(o.x-e.x),(o.z-e.z),.8);G.audio.play('h_'+OBJ[o.t].m,.9,o.x,o.z);G.ent.burst(o.x,1,o.z,OBJ[o.t].m,5,2);if(o.p&&!(G.atkT>G.time)){G.atkT=G.time+9;ui.toast('Deine Basis wird angegriffen!','bad')}if(o.hp<=0)G.breakObj(o);else W.dirty=true};
// ---------- Ereignisse, Aufgaben ----------
G.ev=(k,id='*',n=1)=>{const S=G.stats;if(k!=='have'){S[k+':*']=(S[k+':*']||0)+n;if(id!=='*')S[k+':'+id]=(S[k+':'+id]||0)+n}ui.qd=true};
// aktuelle Aufgabe; in der Sandbox gibt es keine
G.cur=()=>G.sand?null:QUEST[G.qi];G.hid={};const holdI=w=>QUEST.findIndex(q=>q.hold===w),chapI=c=>QUEST.findIndex(q=>q.c===c);
const hasI=(o,id)=>o.cont?.some(s=>s&&(id?s.id===id:ITEM[s.id].c==='quest'));
// Versteck auslosen: ein Behälter im passenden Gebäude, möglichst einer, der noch zu ist
function hide([id,poi,kinds]){const P=POI.find(q=>q.id===poi),k=kinds.split(','),hs=W.houses.filter(h=>k.includes(h.kind)&&hyp(h.cx-P.x,h.cz-P.z)<P.r+16);const all=ORIG.filter(o=>!o.dead&&OBJ[o.t].loot&&OBJ[o.t].loot!=='none'&&!G.hid[o.i]&&!hasI(o)&&hs.some(h=>o.x>h.x0&&o.x<h.x1&&o.z>h.z0&&o.z<h.z1)),cl=all.filter(o=>!o.cont),o=R.pick(cl.length?cl:all);
 if(!o){const h=hs[0]||{cx:P.x,cz:P.z};G.addObj('questbox',h.cx,h.cz,0,{p:1,mh:9999,cont:[{id,n:1}]});return}if(o.cont)o.cont[Math.max(0,o.cont.findIndex(s=>!s))]={id,n:1};else G.hid[o.i]=id}
function startQ(){const q=G.cur();if(q?.hide)for(const h of q.hide)hide(h)}
// nach dem Laden: verlorene Aufgabenteile ersetzen
function fixQ(){const q=G.cur();if(!q)return;const all=id=>{let n=inv().count(id);for(const o of W.objs)if(!o.dead&&o.cont)for(const s of o.cont)if(s?.id===id)n+=s.n;for(const k in G.hid)if(G.hid[k]===id)n++;return n};const done=[G.radio,G.radio,G.radar][q.c];if(q.c&&!done)for(let i=chapI(q.c);i<G.qi;i++)for(const g of QUEST[i].g)if(g[0]==='have'){const m=g[2]-all(g[1]);if(m>0)inv().add(g[1],m)}
 if(q.hide){const id=q.hide[0][0];let m=q.hide.length-all(id);for(const h of q.hide)if(m-->0)hide(h)}}
G.qv=(g,i)=>{if(g[0]==='kill'){if(!G.zed)return g[2];const n=G.stats['kill:'+g[1]]||0;G.qs[i]??=n;return n-G.qs[i]}if(g[0]==='have'){const c=inv().count(g[1]);G.qs[i]=Math.max(G.qs[i]||0,c);return G.qs[i]}return G.stats[g[0]+':'+g[1]]||0};
function checkQ(){const q=G.cur();if(!q)return;if(q.g.every((g,i)=>G.qv(g,i)>=g[2])){G.qi++;G.qs=[];p.gain(q.xp);G.audio.play('quest');ui.toast('Erledigt: '+q.t,'lvl');const n=G.cur();if(n&&n.c!==q.c)ui.toast(`Kapitel ${n.c+1}: ${CHAP[n.c]}`,'big');startQ();G.save()}ui.quest()}
// ---------- Handwerk ----------
G.stations=()=>{const s=new Set(['hand']);W.near(p.x,p.z,5.5,o=>{const d=OBJ[o.t];if(d.st&&hyp(o.x-p.x,o.z-p.z)<5.5&&(d.st!=='fire'||o.fuel>0))s.add(d.st)});return s};
G.canCraft=r=>r.st==='hand'&&(!!G.sand||inv().has(r.cost));
G.craft=r=>{if(!G.canCraft(r))return false;if(!G.sand)inv().pay(r.cost);const l=inv().add(r.o,r.n);if(l)G.ent.drop(l.id,l.n,p.x,p.z,l);G.audio.play('craft');G.ev('craft',r.o,ITEM[r.o].c==='mat'?r.n:1);if(ITEM[r.o].lvl>=2)G.ev('tool2');p.gain(1);ui.pick(r.o,r.n);return true};
G.repCost=it=>{if(G.sand)return{};const r={axe1:{stone:1,fiber:1},pick1:{stone:1,fiber:1},club:{wood:2},spear:{wood:2,fiber:1},bow:{wood:2,fiber:3},bat:{wood:2,nails:3},torch:{fiber:2},knife:{scrap:1},saw:{scrap:2}}[it.id];return r||(ITEM[it.id].gun?{metal:1,tape:1}:{metal:1,wood:1})};
G.repItem=(it,c)=>{if(it.id!=='torch'&&!['axe1','pick1','club','spear','bow'].includes(it.id)&&!G.stations().has('bench')&&!G.stations().has('forge'))return ui.toast('Dafür brauchst du eine Werkbank in der Nähe.','bad');if(!inv().has(c))return ui.toast('Dafür fehlt Material.','bad');inv().pay(c);it.dur=Math.min(ITEM[it.id].dur,it.dur+ITEM[it.id].dur*.5);G.audio.play('build')};
G.use=i=>{const it=inv().s[i];if(!it)return;const d=ITEM[it.id];if(d.c==='med'){if(d.cure&&p.sick<=0||!d.cure&&p.hp>=p.maxHp&&!p.bleed)return ui.toast('Das brauchst du gerade nicht.');G.audio.play('heal')}else if(d.c==='food'){const w=(d.water||0)>(d.food||0);G.audio.play(w?'drink':'eat');if(d.food)G.ev('eat');if(d.water>=10)G.ev('drink')}else return;
 p.food=clamp(p.food+(d.food||0),0,100);p.water=clamp(p.water+(d.water||0),0,100);p.hp=Math.min(p.maxHp,p.hp+(d.hp||0));if(d.bleed)p.bleed=0;if(d.cure)p.sick=0;if(d.stam)p.stam=p.maxSt;if(d.warm){p.buff=240;p.warm=100}if(d.sick&&R()<d.sick){p.sick=25;ui.toast('Dir wird übel. Antibiotika helfen.','bad')}
 it.n--;if(!it.n)inv().s[i]=null;if(d.back)inv().add(d.back);ui.inv();ui.hot()};
G.select=i=>{p.hot=(i+HOT)%HOT;p.atk=0;p.rl=0;ui.hot();G.audio.play('click',.5)};
// ---------- Interaktion ----------
const drink=()=>{G.ev('drink');G.audio.play('drink');p.water=clamp(p.water+30,0,100)};const fillB=t=>{const n=inv().count('bottle');if(!n)return false;inv().take('bottle',1);inv().add(t);ui.pick(t,1);G.audio.play('drink');return true};
function actions(o){const d=OBJ[o.t];
 if(d.pick)return{label:d.n+' aufheben',f:()=>{for(const k in d.pick){const n=R.i(...d.pick[k]);const l=inv().add(k,n);ui.pick(k,n);if(l){G.ent.drop(l.id,l.n,o.x,o.z,l)}}W.unlink(o);G.removed.set(o.i,G.day);G.audio.play('pick')}};
 if(d.door)return{label:(o.open?'Tür schließen':'Tür öffnen'),f:()=>{W.nav(o,-1);o.open=!o.open;W.nav(o,1);W.dirty=true;W.anim=true;G.audio.play('door',1,o.x,o.z)}};
 if(o.t==='berry'&&!(o.bd>G.day))return{label:'Beeren pflücken',f:()=>{o.bd=G.day+2;const n=R.i(3,6);inv().add('berries',n);ui.pick('berries',n);G.audio.play('h_plant')}};
 if(d.use==='well')return{label:inv().count('bottle')?'Flasche füllen':'Trinken',f:()=>fillB('water')||drink()};
 if(d.st)return{label:d.n+(d.use==='fire'?o.fuel>0?` benutzen (brennt ${Math.ceil(o.fuel/60)} min)`:' benutzen (aus)':' benutzen'),f:()=>{G.audio.play('open',.6);ui.open('work',o)}};
 if(d.use==='bed')return{label:'Schlafen, Startpunkt setzen',f:()=>{G.spawnPt=o.lv?[o.x,o.z,1]:[o.x+1.1,o.z];if(G.siege>0||G.ent.horde>0||G.ent.zeds.some(z=>!z.dead&&(z.state==='chase'||hyp(z.x-o.x,z.z-o.z)<12)))return ui.toast('Startpunkt gesetzt. Schlafen ist jetzt zu gefährlich.','bad');if(G.clock>6&&G.clock<18.5)return ui.toast('Startpunkt gesetzt. Schlafen kannst du ab dem Abend.');if(G.clock>=18.5&&G.day%3===0)return ui.toast('Startpunkt gesetzt. Heute Nacht kommt die Horde, an Schlaf ist nicht zu denken.','bad');G.paused=true;ui.fade('Du schläfst …',()=>{const hrs=(30-G.clock)%24;const t=hrs*G.DAY/24;setClock(5.98,hrs>6);p.food=Math.max(8,p.food-hrs*2);p.water=Math.max(8,p.water-hrs*2.6);p.hp=Math.min(p.maxHp,p.hp+hrs*6);p.stam=p.maxSt;p.warm=Math.max(p.warm,60);p.sick=Math.max(0,p.sick-10);growAll(t);G.paused=false;G.save()})}};
 if(d.use==='rain'){const n=Math.floor(o.w8||0);return{label:n?`Regenwasser nehmen (${n})`:'Regensammler ist leer',f:()=>{if(!n)return;o.w8-=1;fillB('water')||drink()}}}
 if(d.use==='plot'){if(o.grow>=1)return{label:'Ernten',f:()=>{const n=R.i(4,7);inv().add(o.crop||'potato',n);ui.pick(o.crop||'potato',n);const s=R.i(1,2);inv().add('seeds',s);ui.pick('seeds',s);o.grow=0;W.dirty=true;G.audio.play('h_plant');G.ev('harvest')}};if(o.grow>0)return{label:`Wächst (${Math.floor(o.grow*100)} %)`,f:()=>{}};return{label:'Saatgut säen',f:()=>{if(!inv().take('seeds',inv().count('seeds')?1:99))return ui.toast('Kein Saatgut. Such in Küchen, Läden oder auf dem Hof.','bad');o.grow=.01;o.crop=R()<.6?'potato':'corn';W.dirty=true;G.audio.play('h_plant')}}}
 if(d.use==='turret')return{label:`Munition laden (${o.ammo||0} Schuss)`,f:()=>{const n=Math.min(30,inv().count('ammo9'),200-(o.ammo||0));if(!n)return ui.toast('Keine 9-mm-Munition.','bad');inv().take('ammo9',n);o.ammo=(o.ammo||0)+n;G.audio.play('reload')}};
 if(d.use==='radio'||d.use==='radar'){const w=d.use,A=w==='radio',done=A?G.qi>holdI('radio'):G.won;if(G.sand||done||G.siege>0)return null;if(!G.stats['inspect:'+w])return{label:d.n+' untersuchen',f:()=>{G.ev('inspect',w);G.audio.play('radio',.6);ui.toast(A?'Ausgeschlachtet: Funkmodul, Verstärker, Kabel, Strom und Frequenzbuch fehlen.':'Das Pult verlangt eine Zugangskarte. Die Generatoren stehen still.')}};
  return{label:A?'Funkanlage reparieren':'Radar hochfahren',f:()=>{const need=A?{module:1,antenna:1,cable:1,codes:1,powercell:1}:{keycard:1,serum:1,transponder:1,kerosin:2},ok=A?G.radio:G.radar;if(!ok){const m=Object.keys(need).filter(k=>inv().count(k)<need[k]);if(m.length)return ui.toast('Es fehlt: '+m.map(k=>ITEM[k].n).join(', '),'bad');if(G.qi<holdI(w)-1)return ui.toast('Erst die offene Aufgabe erledigen.','bad');for(const k in need)inv().take(k,need[k]);G[w]=1}
   G.qi=holdI(w);G.qs=[];G.stats[w+':*']=1;G.siegeAt=w;G.siege=A?150:210;G.ent.horde=Math.round((A?9:14)*G.zed);G.big=1;G.ent.big=1;G.audio.play('radio');G.audio.play('siren');ui.toast(`Signal gesendet. Halte ${G.siege} Sekunden durch!`,'big');ui.quest()}}}
 if(d.loot)return{label:(o.cont?'Öffnen: ':'Durchsuchen: ')+d.n+(o.cont&&!d.store&&o.cont.every(x=>!x)?' (leer)':''),hold:o.cont?0:.7,f:()=>{const nw=!o.cont;ensureCont(o);if(nw){o.cd8=G.day;G.ev('loot',o.t);p.gain(2)}G.audio.play('open');ui.open('inv',o)}};
 return null}
function findFocus(){let b=null,bs=9;const fx=Math.sin(p.yaw),fz=Math.cos(p.yaw);W.near(p.x,p.z,3,o=>{if((o.lv||0)!==p.lv)return;const d=OBJ[o.t];if(!(d.pick||d.loot||d.use||d.door))return;const q=W.dist(o,p.x,p.z);if(q>1.35)return;const l=hyp(o.x-p.x,o.z-p.z)||1;let s=q-((o.x-p.x)*fx+(o.z-p.z)*fz)/l*.55;if(d.pick)s-=.1;if(o.cont&&!d.store&&o.cont.every(x=>!x))s+=1.4;if(!I.touch)s+=Math.min(1.2,hyp(o.x-I.wx,o.z-I.wz)*.22);if(s<bs){const a=actions(o);if(a){bs=s;b={...a,o}}}});
 if(!b&&!p.lv)for(let a=0;a<8;a++){const x=p.x+Math.sin(a*.785)*1.6,z=p.z+Math.cos(a*.785)*1.6;if(W.height(x,z)<-.5){const river=fresh(x,z);b={label:inv().count('bottle')?(river?'Flasche mit Wasser füllen (abkochen!)':'Meerwasser: ungenießbar'):river?'Ungefiltert trinken (riskant)':'Meerwasser: ungenießbar',f:()=>{if(!river)return;if(!fillB('dirty')){drink();if(R()<.45){p.sick=22;ui.toast('Das Wasser war verseucht.','bad')}}}};break}}
 G.focus=b}
// ---------- Bauen ----------
const ghost=new T.Mesh(undefined,ghostMat());ghost.visible=false;ghost.renderOrder=5;sc.add(ghost);
G.toggleBuild=v=>{const B=G.build;if(p.dead||ui.dlg||ui.title)return;v??=!B.on;if(v&&ui.tab)ui.open(null);B.on=v;ui.fold(false);B.fil='all';B.tap=B.tg=null;if(v){B.mode='place';G.setBuild(B.type||'b_fire')}else ghost.visible=false;ui.bar()};
G.setBuild=t=>{G.build.type=t;G.build.pin=0;G.build.gt=null;ui.bar()};
const baseOf=t=>OBJ[t].base||t;
// Haltbarkeit eines Bauteils: Fähigkeit und Fundament zählen mit
const maxHp=(t,x,z,r,lv)=>{const d=OBJ[t],si=Math.sin(r)*.5,co=Math.cos(r)*.5,fnd=!lv&&(d.b==='edge'&&(W.cover(x+si,z+co,'found')||W.cover(x-si,z-co,'found'))||d.sl==='diag'&&W.slot(x,z,'found'));return Math.round(d.hp*(1+p.sk.hand*.2)*(fnd?1.4:1))};
// Aufwerten: Zielstufe eines Bauteils für das gewählte Material
const MATN={stone:'Stein',metal:'Metall'};
function upInfo(o){const m=G.build.up,ch=CHAIN[baseOf(o.t)],d=OBJ[o.t];if(!ch)return{why:d.n+' lässt sich nicht aufwerten.'};const t=ch.find(k=>OBJ[k].m===m);if(!t)return{why:`${d.n} gibt es nicht aus ${MATN[m]}.`};if(OBJ[t].tier<=d.tier)return{why:`${d.n}: schon ${o.t===t?'aufgewertet':'besser ausgebaut'}.`};return{t,cost:COST[t],ok:!!G.sand||inv().has(COST[t])}}
function upgrade(o){const u=upInfo(o);if(!u.t)return ui.toast(u.why,'bad');if(!u.ok)return ui.toast('Dafür fehlt Material.','bad');if(!G.sand)inv().pay(u.cost);if(OBJ[o.t].tier)give(o,COST[o.t],.5);
 const mh=maxHp(u.t,o.x,o.z,o.r,o.lv),e={p:1,hp:mh,mh,lv:o.lv,fy:o.fy,open:o.open,cont:o.cont};W.unlink(o);const n=G.addObj(u.t,o.x,o.z,o.r,e);if(OBJ[u.t].store)ensureCont(n);W.vc=[1e9,1e9];W.wobble(n,1,0,.7);G.audio.play('build');G.ent.burst(n.x,.6+W.oy(n),n.z,OBJ[u.t].m,14,2.5);p.gain(4);G.ev('upgrade',u.t)}
const WALLY=d=>d.b==='edge'||d.sl==='diag',half=d=>d.sl==='diag'?1.41:1;
// Drehen in 45-Grad-Schritten. Wandteile richten sich nach der Rasterkante, bis man sie das erste Mal dreht
G.rotB=()=>{const B=G.build;if(B.mode==='place'&&OBJ[B.type]?.b==='edge'&&!B.pin){B.pin=1;B.rot=Math.round((B.r||0)/(PI/4))}if(B.mode==='place')B.rot=(B.rot+1)%8;else B.cy=(B.cy||0)+1};
// gedrehtes Wandteil: Enden rasten an Enden vorhandener Wände ein, sonst am Raster
function snapEdge(x,z,cx,cz){const B=G.build,r=B.r=B.rot*PI/4,c=Math.cos(r),s=Math.sin(r);let b=1e9;const tryAt=(X,Z,bo)=>{const q=hyp(X-x,Z-z)-bo;if(q<b){b=q;B.x=X;B.z=Z}},ends=(X,Z,bo)=>{tryAt(X+c,Z-s,bo);tryAt(X-c,Z+s,bo)};
 if(B.rot%2)for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)ends(Math.round(x/2)*2+i*2,Math.round(z/2)*2+j*2,0);else if(B.rot%4)tryAt(Math.round(x/2)*2,cz,0);else tryAt(cx,Math.round(z/2)*2,0);
 W.near(x,z,3,o=>{const e=OBJ[o.t];if(!o.p||!WALLY(e)||(o.lv||0)!==p.lv)return;const h=half(e),u=Math.cos(o.r)*h,v=Math.sin(o.r)*h;for(const k of[1,-1]){const X=o.x+u*k,Z=o.z-v*k;if(hyp(X-x,Z-z)<2.4)ends(X,Z,Math.abs(X/2-Math.round(X/2))+Math.abs(Z/2-Math.round(Z/2))>.05?.6:.3)}});
 B.x=Math.round(B.x*1e4)/1e4;B.z=Math.round(B.z*1e4)/1e4}
function snap(){const B=G.build,d=OBJ[B.type];let x=I.wx0??p.x,z=I.wz0??p.z;if(I.touch){x=p.x+Math.sin(p.yaw)*2.1;z=p.z+Math.cos(p.yaw)*2.1}const l=hyp(x-p.x,z-p.z);if(l>7){x=p.x+(x-p.x)/l*7;z=p.z+(z-p.z)/l*7}
 const cx=Math.round((x-1)/2)*2+1,cz=Math.round((z-1)/2)*2+1;
 if(d.b==='edge'&&B.pin)snapEdge(x,z,cx,cz);
 else if(d.b==='edge'){const vx=Math.round(x/2)*2,hz=Math.round(z/2)*2;if(Math.abs(z-hz)+Math.abs(x-cx)*.4<=Math.abs(x-vx)+Math.abs(z-cz)*.4){B.x=cx;B.z=hz;B.r=0}else{B.x=vx;B.z=cz;B.r=PI/2}}
 else if(d.b==='cell'){B.x=cx;B.z=cz;B.r=d.sl==='diag'?PI/4+(B.rot%2)*PI/2:(B.rot%(d.q||2))*PI/2}
 else if(d.turn){B.x=cx;B.z=cz;B.r=(B.rot%4)*PI/2}
 else if(d.b==='stair'){B.r=(B.rot%4)*PI/2;if(B.rot%2){B.x=Math.round(x/2)*2;B.z=cz}else{B.x=cx;B.z=Math.round(z/2)*2}}
 else{B.x=Math.round(x*2)/2;B.z=Math.round(z*2)/2;B.r=B.rot*PI/4}
 const X=B.x,Z=B.z,si=Math.sin(B.r),co=Math.cos(B.r);B.rep=null;B.why='';B.fy=0;
 B.lv=d.sl==='deck'||d.b==='stair'||d.sl==='found'?0:d.sl==='roof'?(W.slot(X,Z,'deck')||W.slot(X,Z,'stair')?1:0):p.lv;
 const sides=d.b==='edge'?[[X+si*.5,Z+co*.5],[X-si*.5,Z-co*.5]]:[[X,Z]],nb=[[2,0],[-2,0],[0,2],[0,-2]];
 // Untergrund und Halt
 if(!p.lv&&W.height(X,Z)<-.12)B.why='Zu nah am Wasser';
 if(d.sl==='found'&&p.lv)B.why='Fundamente gehören auf den Boden';
 if(B.lv&&d.sl!=='roof'&&!sides.some(q=>W.up(...q)))B.why='Hier fehlt eine Decke als Untergrund';
 if(d.b==='free'&&!B.lv&&W.cover(X,Z,'found')||d.sl==='floor'&&!B.lv&&W.slot(X,Z,'found'))B.fy=FH;
 if(d.sl==='deck'){const nd=nb.some(([a,b])=>W.slot(X+a,Z+b,'deck')||W.slot(X+a,Z+b,'stair'));let sup=nd||!!W.slot(X,Z,'diag');if(!sup&&!d.bal)W.near(X,Z,3,o=>{const e=OBJ[o.t];if(!o.p||o.lv)return;const q=hyp(o.x-X,o.z-Z);if(e.sup&&q<1.1||e.pil&&q<1.6)sup=true});if(!sup)B.why=d.bal?'Ein Balkon muss an eine Decke grenzen':'Braucht eine Wand, einen Pfosten oder eine Decke daneben';
  if(W.slot(X,Z,'stair'))B.why='Hier führt die Treppe hoch';if(W.slot(X,Z,'roof',0))B.why='Erst das Dach darunter abreißen'}
 if(d.b==='stair')for(const q of W.cellsOf({t:B.type,x:X,z:Z,r:B.r})){if(W.slot(...q,'deck'))B.why='Über der Treppe darf keine Decke liegen';if(W.slot(...q,'roof',0))B.why='Über der Treppe darf kein Dach liegen';if(W.slot(...q,'stair'))B.why='Hier steht schon eine Treppe'}
 if(d.b!=='edge'&&d.b!=='free'&&W.houseAt(X,Z))B.why='In fremden Häusern geht das nicht';
 if(d.sl==='deck'||d.b==='stair')W.near(X,Z,3,o=>{if(!o.p&&OBJ[o.t].tall&&W.dist(o,X,Z)<1.1)B.why=OBJ[o.t].n+' ist im Weg'});
 // Dachschräge hinter Dachschräge: eine Stufe höher
 if(B.type==='b_slope'){const o=W.slot(X+si*2,Z+co*2,'roof',B.lv);if(o&&OBJ[o.t].base==='b_slope'&&Math.cos(o.r-B.r)>.9&&!(o.fy>.5))B.fy=1.2}
 // Platz schon belegt: austauschen oder ablehnen
 if(d.b==='edge')W.near(X,Z,1,o=>{if(o.p&&OBJ[o.t].b==='edge'&&(o.lv||0)===B.lv&&Math.abs(o.x-X)<.1&&Math.abs(o.z-Z)<.1){if(Math.abs(Math.cos(o.r-B.r))<.9)B.why='Hier steht schon etwas';else if(baseOf(o.t)===B.type)B.why=OBJ[o.t].tier?'Hier steht schon eins':'Hier steht schon eins. Mit „Aufwerten“ verstärkst du es';else B.rep=o}});
 else if(d.b==='cell'){const c=[...W.rec(X,Z)].filter(o=>OBJ[o.t].sl===d.sl&&(o.lv||0)===B.lv&&!(d.tri&&OBJ[o.t].tri&&Math.cos(o.r-B.r)<-.9));if(c.length>1||c.length&&(!!OBJ[c[0].t].tri!==!!d.tri||d.tri&&Math.cos(c[0].r-B.r)<.9))B.why='Hier liegt schon etwas';else if(c.length){if(baseOf(c[0].t)===B.type&&(!d.q||Math.cos(c[0].r-B.r)>.9))B.why='Hier liegt schon eins';else B.rep=c[0]}}
 // Wandteile dürfen sich an den Enden berühren, aber nicht kreuzen oder überdecken
 if(WALLY(d)&&!B.why)for(let q=-half(d)+.45;q<=half(d)-.44&&!B.why;q+=.18){const px=X+q*co,pz=Z-q*si;W.near(px,pz,2,o=>{const e=OBJ[o.t];if(!o.p||o===B.rep||!WALLY(e)||(o.lv||0)!==B.lv)return;const l=W.local(o,{},px,pz);if(Math.abs(l[1])<.16&&Math.abs(l[0])<half(e)-.05)B.why=e.n+' ist im Weg'})}
 const cs=d.cs.concat(d.lc||[]),list=cs.length?cs:d.b==='free'?[{hw:.9,hd:.4,x:0,z:0}]:[];
 if(!B.why)for(const c of list){const L=c.lv===undefined?B.lv:c.lv===2?0:c.lv,hw=c.r||c.hw,hd=c.r||c.hd,nx=Math.ceil(hw/.3),nz=Math.ceil(hd/.3);for(let i=-nx;i<=nx&&!B.why;i++)for(let j=-nz;j<=nz&&!B.why;j++){const lx=(c.x||0)+i/nx*hw*.94,lz=(c.z||0)+j/nz*hd*.9,px=X+lx*co+lz*si,pz=Z-lx*si+lz*co;if(!B.rep&&L===p.lv&&hyp(px-p.x,pz-p.z)<.36&&cs.length)B.why='Du stehst im Weg';W.near(px,pz,3,o=>{if(o===B.rep||!W.cols(o).length)return;if(o.p&&WALLY(d)&&WALLY(OBJ[o.t]))return;if(o.p&&(d.bal&&(OBJ[o.t].b==='edge'||OBJ[o.t].bal)||OBJ[o.t].bal&&d.b==='edge'))return;if(W.dist(o,px,pz,L)<.03)B.why=OBJ[o.t].n+' ist im Weg'})}}
 B.ok=!B.why&&(!!G.sand||inv().has(COST[B.type]));ghost.visible=true;const gt=geoOf(B.type,B.fy);if(B.gt!==gt){B.gt=gt;ghost.geometry=objGeo(gt)}ghost.position.set(X,(d.flat?.03:0)+B.lv*LV+B.fy,Z);ghost.rotation.y=B.r;ghost.material.color.set(B.ok?0x8fe07a:0xff5a44)}
// ---- Auswahl beim Aufwerten, Reparieren und Abreißen
const catOf=d=>d.roof?'roof':WALLY(d)||d.pil?'wall':d.b==='cell'||d.b==='stair'?'floor':'rest';
const pickable=o=>{if(!o.p||o.dead||o.t==='bag'||hyp(o.x-p.x,o.z-p.z)>8.5)return false;const d=OBJ[o.t],f=G.build.fil||'all';if(f!=='all')return catOf(d)===f&&!(o.lv&&W.rc);return!(W.rc&&(d.roof?W.oy(o)+2.6>p.y+1.9:o.lv&&!p.lv))};
const pm=new T.Mesh(undefined,new T.MeshBasicMaterial({side:T.DoubleSide}));pm.matrixAutoUpdate=false;
// alle Bauteile unter einem Bildpunkt, vorderstes zuerst
function rayHits(sx,sy){v2.set(sx/innerWidth*2-1,1-sy/innerHeight*2);ray.setFromCamera(v2,gfx.cam);const c=[],test=(g,m)=>{pm.geometry=objGeo(g);pm.matrixWorld.copy(m);return ray.intersectObject(pm,false)[0]?.distance??1e9};
 W.near(p.x,p.z,8.5,o=>{if(!pickable(o))return;const d=OBJ[o.t];let q=test(geoOf(o.t,o.fy),W.mat(o));if(d.door)q=Math.min(q,test(d.door,W.mat(o,undefined,1)));if(q<1e9)c.push([q,o])});return c.sort((a,b)=>a[0]-b[0]).map(q=>q[1])}
// nächstes Bauteil an einem Bodenpunkt, falls der Zeiger knapp daneben liegt oder am Handy nichts angetippt ist
function nearHits(X,Z,max){const c=[];W.near(X,Z,3,o=>{if(!pickable(o))return;const e=OBJ[o.t],q=e.b==='cell'&&!e.cs.length||e.sl==='deck'?Math.max(0,Math.max(Math.abs(o.x-X),Math.abs(o.z-Z))-1):e.b==='stair'?Math.max(0,hyp(o.x-X,o.z-Z)-1.2):W.dist(o,X,Z);if(q<max)c.push([q+(e.roof?.9:e.sl==='found'?.5:e.flat?.3:0)+((o.lv||0)!==p.lv&&e.sl!=='deck'?1:0),o])});return c.sort((a,b)=>a[0]-b[0]||a[1].i-b[1].i).map(q=>q[1])}
G.tapPick=(x,y)=>{const B=G.build,l=rayHits(x,y);B.tap=l.length?l:null;B.cy=0;G.audio.play('click',.5)};
function own(ok){const B=G.build;let l;if(I.touch){l=B.tap?.filter(pickable);if(!l?.length){B.tap=null;l=nearHits(p.x+Math.sin(p.yaw)*1.5,p.z+Math.cos(p.yaw)*1.5,1);if(ok){const f=l.filter(ok);if(f.length)l=f}}}else{l=rayHits(I.sx,I.sy);if(!l.length&&(B.fil||'all')!=='roof')l=nearHits(I.wx0??p.x,I.wz0??p.z,.5)}
 // Weiterschalten gilt nur, solange dasselbe Teil vorn liegt
 if(l[0]!==B.top){B.top=l[0];B.cy=0}B.n=l.length;return B.tg=l.length?l[(B.cy||0)%l.length]:null}
function buildClick(){const B=G.build;if(B.mode==='place'){if(!B.type)return;snap();if(!B.ok)return ui.toast(B.why||'Dafür fehlt Material.','bad');if(!G.sand)inv().pay(COST[B.type]);if(B.rep){refund(B.rep,.5);W.unlink(B.rep)}const kill=[];if(!B.lv)W.near(B.x,B.z,2,o=>{if(!o.p&&(OBJ[o.t].fol||OBJ[o.t].pick)&&!OBJ[o.t].cs.length&&hyp(o.x-B.x,o.z-B.z)<1.3)kill.push(o)});for(const o of kill){W.unlink(o);G.removed.set(o.i,G.day)}
  const d=OBJ[B.type],mh=maxHp(B.type,B.x,B.z,B.r,B.lv),o=G.addObj(B.type,B.x,B.z,B.r,{p:1,hp:mh,mh,lv:B.lv,fy:B.fy});if(B.type==='b_fire')o.fuel=180;if(B.type==='b_bed')G.spawnPt=o.lv?[o.x,o.z,1]:[o.x+1.1,o.z];if(d.store)ensureCont(o);W.vc=[1e9,1e9];W.wobble(o,1,0,.7);G.audio.play('build');G.ent.burst(o.x,.3+W.oy(o),o.z,'dust',14,2.5);p.gain(3);G.ev('build',B.type);if(/wall|window/.test(B.type))G.ev('build','wall');if(/door/.test(B.type))G.ev('build','door');ui.bar()}
 else if(B.mode==='up'){const o=own(q=>upInfo(q).t);if(o){upgrade(o);ui.bar()}}
 else{const o=own();if(!o)return;if(B.mode==='demo'){if(OBJ[o.t].store&&o.cont?.some(Boolean))return ui.toast('Erst die Truhe leeren.','bad');if(o.wk?.s.some(Boolean))return ui.toast(`Erst alles aus der Station nehmen (${OBJ[o.t].n}).`,'bad');
   if(OBJ[o.t].sl==='deck'||OBJ[o.t].b==='stair'){let on=0;for(const[cx,cz]of W.cellsOf(o))W.near(cx,cz,2,q=>{if(q.lv&&Math.max(Math.abs(q.x-cx),Math.abs(q.z-cz))<1.05){const e=OBJ[q.t],s=Math.sin(q.r)*.5,k=Math.cos(q.r)*.5;const other=e.b==='edge'&&[[q.x+s,q.z+k],[q.x-s,q.z-k]].some(([a,b])=>Math.max(Math.abs(a-cx),Math.abs(b-cz))>1&&W.up(a,b));if(!other)on=1}});if(on)return ui.toast('Erst abreißen, was darauf steht.','bad')}
   refund(o,.6);W.unlink(o);G.audio.play('break');G.ent.burst(o.x,.6+W.oy(o),o.z,OBJ[o.t].m,16,3);W.vc=[1e9,1e9]}
  else{const m=1-o.hp/o.mh;if(m<.02)return ui.toast('Nicht beschädigt.');const k=fixCost(o);if(!inv().has(k))return ui.toast('Dafür fehlt Material.','bad');inv().pay(k);o.hp=o.mh;W.dirty=true;G.audio.play('build')}ui.bar()}}
const fixCost=o=>{const m=1-o.hp/o.mh,k={};if(!G.sand)for(const i in COST[o.t])k[i]=Math.ceil(COST[o.t][i]*m*.5);return k};G.fixCost=fixCost;
G.back=o=>{const r={};if(!G.sand)for(const c of[COST[baseOf(o.t)],OBJ[o.t].tier?COST[o.t]:{}])for(const k in c){const n=Math.floor(c[k]*.6*clamp(o.hp/o.mh+.1));if(n)r[k]=(r[k]||0)+n}return r};
const refund=(o,f)=>{give(o,COST[baseOf(o.t)],f);if(OBJ[o.t].tier)give(o,COST[o.t],f)};
const give=(o,c,f)=>{if(G.sand)return;for(const k in c){const n=Math.floor(c[k]*f*clamp(o.hp/o.mh+.1));if(n)G.ent.drop(k,n,o.x,o.z)}};
// ---------- Zeit, Wetter ----------
function setClock(c,nextDay){G.clock=c;if(nextDay)newDay()}
function newDay(){G.day++;for(const[i,d]of G.removed){const o=ORIG[i];if(o&&OBJ[o.t].rg&&G.day-d>=4&&!W.pbase[W.ix(o.x,o.z)]&&hyp(o.x-p.x,o.z-p.z)>45){G.removed.delete(i);o.dead=0;o.hp=OBJ[o.t].hp;W.link(o)}}for(const o of ORIG)if(o.cont&&!o.nr&&!hasI(o)&&G.day-(o.cd8||0)>=4)o.cont=undefined;W.dirty=true;G.save()}
function growAll(dt){for(const o of W.placed){if(o.wk||o.t==='b_fire'&&o.fuel>0)work(o,dt);if(o.t==='b_plot'&&o.grow>0&&o.grow<1){const a=Math.floor(o.grow*12);o.grow=Math.min(1,o.grow+dt/(G.DAY*1.1)*(1+G.rain*.5));if(Math.floor(o.grow*12)!==a)W.dirty=true}if(o.t==='b_rain')o.w8=Math.min(6,(o.w8||0)+dt/110*(1+G.rain*5))}}
function dayTick(dt){const was=G.clock,sp=G.clock>21||G.clock<5?1.35:1;G.clock+=dt*24/G.DAY*sp;if(was<6&&G.clock>=6){G.ev('day');ui.toast('Der Morgen graut.','big');G.ent.horde=0;for(const z of G.ent.zeds)z.horde=0}if(G.clock>=24){G.clock-=24;newDay();ui.toast('Tag '+G.day,'big')}
 if(was<18&&G.clock>=18&&G.day%3===0&&G.zed>0){ui.toast('Heute Nacht kommt eine Horde. Verstärke deine Basis!','bad');G.audio.play('siren',.5)}if(was<22&&G.clock>=22&&G.day%3===0&&G.zed>0){G.ent.horde=Math.round((9+G.day*3)*G.zed);G.ent.big=G.day>=6;G.audio.play('horde');ui.toast('Sie kommen!','big')}
 G.wn-=dt;if(G.wn<0){const q=R();G.wt=q<.32&&G.day+G.clock/24>1.55?1:0;G.ft=q>.86?1:0;G.wn=R.r(90,230)}G.rain=lerp(G.rain,G.wt,clamp(dt*.12));G.fog=lerp(G.fog,G.ft,clamp(dt*.1));
 if(G.siege>0&&!p.dead){const a=Math.ceil(G.siege);G.siege-=dt;const at=G.qpos[G.siegeAt],A=G.siegeAt==='radio';if(hyp(p.x-at[0],p.z-at[1])>60){failSiege();ui.toast('Das Signal ist abgebrochen. Starte die Anlage erneut.','bad')}else{if(a!==Math.ceil(G.siege)){ui.quest();if(Math.ceil(G.siege)%12===0)G.ent.horde+=Math.round((4+Math.min(4,G.day>>1)+(A?0:3))*G.zed);if(!A&&Math.ceil(G.siege)===9)G.audio.play('heli')}if(G.siege<=0){G.siege=0;if(!A)G.won=1;G.ent.horde=0;for(const z of G.ent.zeds)if(!z.dead){z.dead=.001;z.fall=1}G.ev(A?'hold1':'win');checkQ();G.save();A?ui.signal():ui.win()}}}
 growAll(dt)}
const failSiege=()=>{G.siege=0;G.ent.horde=0;G.qi=holdI(G.siegeAt)-1;G.qs=[];G.stats[G.siegeAt+':*']=0;ui.qd=true};
G.respawn=()=>{if(G.siege>0)failSiege();G.ent.horde=0;G.ent.zeds.length=0;Object.assign(p,{dead:0,hp:p.maxHp*.7,food:55,water:55,warm:80,bleed:0,sick:0,stam:100,vx:0,vz:0,wet:0,atk:0,rl:0});const[x,z,lv=0]=G.spawnPt||[0,152];p.x=x;p.z=z;p.lv=lv;p.y=lv*LV;p.os=null;p.rig.sm={};if(!inv().count('club')&&!inv().count('axe1'))inv().add('club');W.vc=[1e9,1e9];cam.x=x;cam.z=z;ui.hot();G.save()};
G.begin=()=>{if(G.sand)for(const o of ORIG)if(o.quest)o.cont=[]};
G.intro=()=>{G.begin();ui.quest();setTimeout(()=>ui.toast(G.sand?'Sandbox: Bauen und Herstellen sind kostenlos, Hunger und Durst sind aus. Die Zombie-Anzahl stellst du im Menü ein.':'Sammle Äste, Steine und Gras. Halte dich von den Straßen fern, bis du bewaffnet bist.'),2500);if(!I.touch)setTimeout(()=>ui.toast(`Mit ${['up','left','down','right'].map(label).join(' ')} läufst du. Alle Tasten findest du im Menü [Esc] unter „Steuerung“.`),6800)};
// ---------- Speichern ----------
G.save=()=>{if(p.dead||ui.title)return;const mod=[];for(const o of ORIG)if(!o.dead&&(o.cont&&!(o.nr&&o.cont.some(Boolean))||o.open!==undefined&&OBJ[o.t].door||o.hp<OBJ[o.t].hp||o.bd))mod.push([o.i,o.cont?o.cont:0,o.open?1:0,Math.round(o.hp),o.cd8||0,o.bd||0]);
 const s={v:3,radar:G.radar,hid:G.hid,day:G.day,clock:G.clock,stats:G.stats,qi:G.qi,qs:G.qs,won:G.won,radio:G.radio,spawn:G.spawnPt,rain:G.wt,rem:[...G.removed],mod,pl:[...W.placed].map(({i,t,x,z,r,hp,mh,cont,wk,open,fuel,grow,crop,w8,ammo,lv,fy})=>({i,t,x,z,r,hp,mh,cont,wk,open,fuel,grow,crop,w8,ammo,lv,fy})),pops:G.ent.pops,found:POI.map(q=>q.found?1:0),seen:[...ui.seen].join(''),inv:inv().s,eq:inv().eq,p:{x:p.x,z:p.z,lv:p.lv,y:p.y,hp:p.hp,food:p.food,water:p.water,warm:p.warm,bleed:p.bleed,sick:p.sick,xp:p.xp,lvl:p.lvl,pts:p.pts,sk:p.sk,kills:p.kills,hot:p.hot}};ls(KEY(),JSON.stringify(s))};
G.wipe=()=>ls(KEY(),null);
G.load=()=>{let s;try{s=JSON.parse(ls(KEY()))}catch{}if(!s)return;Object.assign(G,{day:s.day,clock:s.clock,stats:s.stats,qi:s.qi,qs:s.qs,won:s.won,radio:s.radio,spawnPt:s.spawn,wt:s.rain,rain:s.rain});G.radar=s.radar;G.hid=s.hid||{};
 if(!(s.v>=3)){// Spielstand vor der Aufteilung in Kapitel
  const q=s.qi===12&&!s.radio?QUEST.findIndex(q=>q.hide?.[0][0]==='cable'):QUEST.findIndex(q=>q.o===s.qi);G.qi=s.won||q<0?chapI(2):q;G.won=0;G.qs=[];if(s.won)G.radio=1;if(s.qi>9)G.stats['inspect:radio']=1}
 {const h=QUEST[G.qi]?.hold;if(h&&!G.won){G.qi--;G.stats[h+':*']=0}}
 for(const[i,d]of s.rem){G.removed.set(i,d);if(ORIG[i]&&!ORIG[i].dead)W.unlink(ORIG[i])}for(const[i,c,op,hp,cd,bd]of s.mod){const o=ORIG[i];if(!o||o.dead)continue;if(c)o.cont=c;if(OBJ[o.t].door){W.nav(o,-1);o.open=!!op;W.nav(o,1)}o.hp=hp;o.cd8=cd;o.bd=bd}
 for(const o of s.pl){const n=G.addObj(o.t,o.x,o.z,o.r,{...o,p:1});W.nextId=Math.max(W.nextId,o.i+1)}G.ent.pops=s.pops;POI.forEach((q,i)=>q.found=s.found[i]);ui.seen.set([...s.seen].map(Number));inv().s=s.inv;inv().eq=s.eq;inv().resize();Object.assign(p,s.p);cam.x=p.x;cam.z=p.z;W.vc=[1e9,1e9];fixQ();G.begin();ui.hot();ui.quest()};
// ---------- Eingabe ----------
const K=I.k,cv=gfx.r.domElement;const upd=()=>{if(I.joy)return;I.mx=held(K,'right')-held(K,'left');I.mz=held(K,'down')-held(K,'up');I.sprint=held(K,'sprint')};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(['Tab','Space','ArrowUp','ArrowDown','ControlLeft'].includes(e.code)||e.ctrlKey&&e.code!=='KeyR')e.preventDefault();const on=id=>hit(e,id),c=e.code;if(!e.ctrlKey&&!ui.title&&!ui.dlg&&(on('zin')||on('zout'))){G.zoomBy(on('zin')?-1:1);return}if(e.repeat)return;G.audio.start();K[c]=1;upd();if(ui.title)return;
 if(c==='Escape'){if(ui.dlg&&!p.dead&&G.won!==2)ui.close();else if(ui.tab)ui.open(null);else if(G.build.on)G.toggleBuild(false);else ui.menu();return}if(ui.dlg||p.dead)return;
 for(const id of['inv','craft','skill','map'])if(on(id))return ui.open(ui.tab===id?null:id);
 if(on('build'))G.toggleBuild();else if(on('use')&&ui.tab){if(ui.tab==='inv'&&ui.cont)ui.takeAll();else ui.open(null)}
 else if(on('reload')){if(G.build.on)G.rotB();else p.reload()}else if(on('light'))G.light();else if(on('auto'))G.autorun();else if(on('camL'))G.turn(-1);else if(on('camR'))G.turn(1);
 else if(on('sprint')&&p.auto)p.autoS=!p.autoS;else if(on('crouch'))p.crouch=!p.crouch;else if(on('med'))quickMed();else if(on('dodge')){if(!ui.modal())I.dodge=1}
 else if(/^(Digit|Numpad)[1-9]$/.test(c)){const n=+c.at(-1)-1;G.build.on?ui.pickPart(n):ui.modal()||G.select(n)}});
addEventListener('keyup',e=>{K[e.code]=0;upd()});addEventListener('blur',()=>{for(const k in K)K[k]=0;upd();I.fire=0;I.aim=0});
G.autorun=()=>{if(p.dead||G.build.on)return;p.setAuto(!p.auto)};
G.light=()=>{if(!inv().count('flashlight'))return ui.toast('Du hast keine Taschenlampe.','bad');p.light=!p.light;G.audio.play('click')};
const quickMed=()=>{for(const id of['bandage','medkit','painkill']){const i=inv().s.findIndex(s=>s?.id===id);if(i>=0)return G.use(i)}ui.toast('Kein Verbandszeug.','bad')};
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){I.sx=e.clientX;I.sy=e.clientY}});addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){I.sx=e.clientX;I.sy=e.clientY}});
cv.addEventListener('pointerdown',e=>{G.audio.start();if(e.pointerType==='touch'){setTouch();if(G.build.on&&G.build.mode!=='place'){I.sx=e.clientX;I.sy=e.clientY;aimPt();G.tapPick(e.clientX,e.clientY)}return}I.sx=e.clientX;I.sy=e.clientY;if(ui.tab&&e.button===0){ui.open(null);return}if(G.build.on&&e.button===0){aimPt();buildClick();return}if(G.build.on&&e.button===2){G.toggleBuild(false);return}if(e.button===0){I.fire=1;I.firePress=1}if(e.button===2)I.aim=1});
addEventListener('pointerup',e=>{if(e.pointerType==='touch')return;if(e.button===0)I.fire=0;if(e.button===2)I.aim=0});addEventListener('contextmenu',e=>e.preventDefault());
G.zoomBy=d=>{G.zoom=clamp(G.zoom+d*1.5,12,27)};let wa=0,wl=0;addEventListener('wheel',e=>{if(ui.modal()||p.dead||e.ctrlKey||e.target.closest?.('.touch .it,#bld.open'))return;const n=performance.now();if(n-wl>250)wa=0;wl=n;wa+=e.deltaY*(e.deltaMode?33:1);if(Math.abs(wa)<45)return;const s=Math.sign(wa);wa=0;G.build.on?ui.pickPart(null,s):G.select(p.hot+s)},{passive:true});
function setTouch(){if(I.touch)return;I.touch=1;document.body.classList.add('touch')}addEventListener('touchstart',()=>setTouch(),{passive:true});if(matchMedia('(pointer:coarse)').matches)setTouch();
{const j=document.getElementById('joy'),n=j.firstChild;let id=null;const mv=e=>{if(e.pointerId!==id)return;const r=j.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2);const l=hyp(x,y);I.sprint=l>1.25;if(l>1){x/=l;y/=l}I.mx=x;I.mz=y;n.style.transform=`translate(${x*40}px,${y*40}px)`};
 j.addEventListener('pointerdown',e=>{id=e.pointerId;I.joy=1;j.setPointerCapture(id);mv(e);G.audio.start()});j.addEventListener('pointermove',mv);const up=e=>{if(e.pointerId!==id)return;id=null;I.joy=0;I.mx=I.mz=0;I.sprint=0;n.style.transform=''};j.addEventListener('pointerup',up);j.addEventListener('pointercancel',up);
 const b=(q,d,u)=>{const e=document.getElementById(q);e.addEventListener('pointerdown',v=>{v.preventDefault();G.audio.start();d()});for(const z of['pointerup','pointercancel','pointerleave'])e.addEventListener(z,()=>u?.())};
 b('tA',()=>{if(G.build.on){snapT=1;buildClick()}else{I.fire=1;I.firePress=1}},()=>I.fire=0);b('tE',()=>{K[code('use')]=1;if(ui.tab&&ui.cont)ui.takeAll()},()=>K[code('use')]=0);b('tR',()=>{G.build.on?G.rotB():p.reload()});b('tS',()=>p.crouch=!p.crouch);b('tD',()=>{I.dodge=1});b('tG',()=>G.autorun());b('tL',()=>G.turn(-1));b('tT',()=>G.turn(1))}
let snapT=0;const ray=new T.Raycaster(),v2=new T.Vector2(),pl=new T.Plane(new T.Vector3(0,1,0),0),pt=new T.Vector3();
function aimPt(){v2.set(I.sx/innerWidth*2-1,1-I.sy/innerHeight*2);ray.setFromCamera(v2,gfx.cam);pl.constant=-(p.lv?LV:0);if(ray.ray.intersectPlane(pl,pt)){I.wx0=pt.x;I.wz0=pt.z}pl.constant=p.lv&&!G.ent.zeds.some(z=>!z.dead&&z.lv&&hyp(z.x-p.x,z.z-p.z)<7)?-1:-1-p.y;if(ray.ray.intersectPlane(pl,pt)){I.wx=pt.x;I.wz=pt.z}}
// ---------- Regen ----------
const rn=1100,rg=new T.BufferGeometry(),ra=new Float32Array(rn*6);rg.setAttribute('position',new T.BufferAttribute(ra,3));const rain=new T.LineSegments(rg,new T.LineBasicMaterial({color:0xb9ccd6,transparent:true,opacity:.34}));rain.frustumCulled=false;sc.add(rain);const rp=Array.from({length:rn},()=>[R.r(-20,20),R.r(0,16),R.r(-22,16)]);
function upRain(dt){rain.visible=G.rain>.05;if(!rain.visible)return;const n=Math.floor(rn*G.rain);rg.setDrawRange(0,n*2);for(let i=0;i<n;i++){const q=rp[i];q[1]-=dt*21;if(q[1]<0){q[1]=16;q[0]=R.r(-20,20);q[2]=R.r(-22,16)}const x=cam.x+q[0],z=cam.z+q[2],k=i*6;ra[k]=x;ra[k+1]=q[1];ra[k+2]=z;ra[k+3]=x+.05;ra[k+4]=q[1]+.6;ra[k+5]=z}rg.attributes.position.needsUpdate=true;rain.material.opacity=p.ind?.12:.34}
// ---------- Kamera & Schleife ----------
const cam=G.camP={x:p.x,z:p.z,y:0,d:19,a:0,ta:0};
// Drehen in Viertelschritten
G.turn=d=>{if(ui.title||p.dead)return;cam.ta+=d*PI/2;G.audio.play('click',.4)};const PIT=.93;
function camera(dt){cam.a=lerp(cam.a,cam.ta,clamp(dt*9));if(Math.abs(cam.a-cam.ta)<.004)cam.a=cam.ta=((cam.ta%(2*PI))+2*PI)%(2*PI);const ca=Math.cos(cam.a),sa=Math.sin(cam.a);U.uVd.value.set(ui.title?0:sa,ui.title?1:ca);let lx=0,lz=0;if(!I.touch&&!ui.modal()){const w=p.wp(),k=w.gun&&I.aim?.32:.09;lx=clamp((I.wx-p.x)*k,-6,6);lz=clamp((I.wz-p.z)*k,-5,5)}const f=clamp(dt*7);cam.x=lerp(cam.x,p.x+lx,f);cam.z=lerp(cam.z,p.z+lz,f);cam.y=lerp(cam.y,p.y,clamp(dt*8));cam.d=lerp(cam.d,G.zoom*(p.ind?.86:1),clamp(dt*5));G.shake=Math.max(0,G.shake-dt*1.4);const s=G.shake*G.shake*1.6,c=gfx.cam;
 if(ui.title){const a=G.time*.05;c.position.set(-6+Math.sin(a)*5,8.5,112+Math.cos(a)*3);c.lookAt(-17+Math.sin(a)*2,1.5,94);return}c.position.set(cam.x+(R()-.5)*s+sa*Math.cos(PIT)*cam.d,cam.y+Math.sin(PIT)*cam.d+(R()-.5)*s,cam.z+ca*Math.cos(PIT)*cam.d);c.lookAt(cam.x,cam.y+.9,cam.z)}
let ex=0,sv=0;
G.step=dt=>{G.time+=dt;let sd=dt;if(G.hitstop>0){G.hitstop-=dt;sd=dt*.08}G.dt=sd;
 if(!G.paused){if(ui.tab||ui.dlg){I.fire=0}const im=[I.mx,I.mz];if(ui.tab&&!I.touch&&0)I.mx=I.mz=0;dayTick(sd);G.ent.update(sd);G.targetT-=sd;
  // Interagieren mit E (halten zum Durchsuchen)
  findFocus();const f=G.focus;const uk=code('use');if(K[uk]&&f&&!ui.modal()&&!p.dead&&!G.build.on){if(f.hold){if(G.ho!==f.o){G.ho=f.o;G.hold=0}G.hold+=sd;if(G.hold>=f.hold){G.hold=0;K[uk]=0;f.f()}}else{K[uk]=0;f.f()}}else G.hold=0;const uo=ui.cont||ui.sta;if(uo&&(uo.dead||W.dist(uo,p.x,p.z)>2.6))ui.open(null);
  ex-=dt;if(ex<0){ex=.4;ui.explore();if(ui.qd){ui.qd=false;checkQ()}else if(G.cur()?.g.some(g=>g[0]==='have'||g[0]==='kill'))checkQ()}sv+=dt;if(sv>25){sv=0;G.save()}
  if(G.build.on){if(G.build.mode==='place'){G.build.tg=null;ghost.material.depthTest=true;if(G.build.type)snap()}else{const up=G.build.mode==='up',o=own(up&&(q=>upInfo(q).t)),u=up&&o&&upInfo(o);ui.upTip(o,u);ghost.visible=!!o;ghost.material.depthTest=false;if(o){G.build.gt=null;ghost.geometry=objGeo(geoOf(u&&u.t||o.t,o.fy));ghost.position.set(o.x,W.oy(o),o.z);ghost.rotation.y=o.r;ghost.material.color.set(up?u.ok?0x8fe07a:u.t?0xff5a44:0x7ec8ff:G.build.mode==='demo'?0xff5a44:0x7ec8ff)}}}}
 camera(dt);aimPt();const tx=ui.title?-15:cam.x,tz=ui.title?92:cam.z;for(let i=fallers.length-1;i>=0;i--){const q=fallers[i];q.t+=dt/.85;W.anim=true;if(q.t>=1){fallers.splice(i,1);q.f();G.audio.play('crash',.6,q.o.x,q.o.z);G.shake=Math.min(.4,G.shake+.2)}}
 grd[0].userData.follow(tx,tz);W.va=ui.title?[0,0]:[cam.a,cam.ta];W.update(dt,tx,tz,ui.title?30:cam.d);upRain(dt);U.uTime.value=G.time;U.uPl.value.set(p.x,1+p.y,p.z);U.uCut.value=ui.title?0:1;U.uWind.value=1+G.rain*1.4;U.uWet.value=lerp(U.uWet.value,G.rain,clamp(dt*.2));
 G.flash=Math.max(0,(G.flash||0)-dt*2.5);gfx.sky(ui.title?18.6:G.clock%24,ui.title?0:G.rain,G.fog,tx-4*U.uVd.value.x,tz-4*U.uVd.value.y);if(G.flash)gfx.hemi.intensity+=G.flash*3;const fl=gfx.flash;fl.intensity=p.light&&!p.dead&&inv().count('flashlight')?150*(.25+gfx.night*.75):0;const sx=Math.sin(p.yaw),cz=Math.cos(p.yaw);fl.position.set(p.x+sx*.3,1.7+p.y,p.z+cz*.3);fl.target.position.set(p.x+sx*9,.4+p.y*.6,p.z+cz*9);
 gfx.grade.uniforms.uT.value=G.time%10;gfx.grade.uniforms.uHurt.value=p.dead?1:clamp((35-p.hp)/35)*.8+p.hurt*.35;ui.tick(dt);G.audio.tick(dt)};
let last=0,af=0,an=0,pt0=0;function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||.016);last=t;G.step(dt);gfx.render();if(t-pt0>250)pt0=t;else if(!G.paused&&!document.hidden&&!G.set.man&&gfx.q>0){af+=t-pt0;an++;if(af>6000){if(an/af*1000<33){gfx.setQ(gfx.q-1);G.set.q=gfx.q;G.saveSet();W.vc=[1e9,1e9]}af=an=0}}else af=an=0;pt0=t}
addEventListener('visibilitychange',()=>{if(document.hidden)G.save()});addEventListener('pagehide',()=>G.save());
G.ent.draw(0);window.G=G;ui.quest();{const a=!!ls(KEY());G.sand=1;const b=!!ls(KEY());G.sand=0;ui.menuTitle(a,b)};requestAnimationFrame(loop);
// iOS beendet Apps im Hintergrund ohne Vorwarnung: beim Verlassen sofort sichern
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!ui.title&&!p.dead)G.save()});
