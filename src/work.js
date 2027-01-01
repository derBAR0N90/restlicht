// Bänke und Feuer: Material einlegen, die Station arbeitet von allein und legt das Ergebnis in den Ausgang.
import {G,hyp} from './util.js';import {ITEM,OBJ,RECIPE,ST} from './defs.js';import {Inv} from './inv.js';
// i = Eingänge, x = Zusatzplatz (Sägeblatt, Brennholz), o = Ausgänge. Die Plätze liegen in dieser Reihenfolge in wk.s
export const STA={saw:{i:1,x:'saw',xn:'Sägeblatt',o:1},bench:{i:5,o:2},forge:{i:4,o:2},sew:{i:4,o:2},tech:{i:6,o:2},chem:{i:4,o:2},fire:{i:5,x:'wood',xn:'Brennholz',o:2}};
const BURN=75;
// Sägebank nimmt jedes Sägeblatt, das Feuer jeden Brennstoff
export const fitsX=(c,id)=>id===c.x||c.x==='saw'&&!!ITEM[id].blade||c.x==='wood'&&(id==='charcoal'||id==='coal');
export const stOf=o=>OBJ[o.t].st,recs=st=>RECIPE.filter(r=>r.st===st);
export const wk=o=>{const c=STA[stOf(o)];return o.wk??={s:Array(c.i+(c.x?1:0)+c.o).fill(null),t:0,r:null,q:0}};
export const kind=(o,i)=>{const c=STA[stOf(o)];return i<c.i?'in':c.x&&+i===c.i?'x':'out'};
const ins=o=>wk(o).s.slice(0,STA[stOf(o)].i),outAt=o=>STA[stOf(o)].i+(STA[stOf(o)].x?1:0);
export const accepts=(o,i,id)=>{const k=kind(o,i),c=STA[stOf(o)];return k==='x'?fitsX(c,id):k==='in'&&recs(stOf(o)).some(r=>r.cost[id])};
export const cnt=(o,id)=>ins(o).reduce((a,s)=>a+(s?.id===id?s.n:0),0);
// gewähltes Rezept, sonst das einzige, das genau zu den eingelegten Zutaten passt
export function recipe(o){const w=wk(o),l=recs(stOf(o));if(w.r)return l.find(r=>r.k===w.r)||null;if(l.length===1)return l[0];const ids=[...new Set(ins(o).filter(Boolean).map(s=>s.id))];if(!ids.length)return null;const c=l.filter(r=>{const k=Object.keys(r.cost);return k.length===ids.length&&k.every(x=>ids.includes(x))});return c.length===1?c[0]:c.length?undefined:null}
const room=(o,r)=>{let n=0;const st=ITEM[r.o].st;for(const s of wk(o).s.slice(outAt(o)))n+=!s?st:s.id===r.o&&st>1?st-s.n:0;return n>=r.n};
// was die Station gerade tut: r = Rezept, go = läuft, why = woran es hängt
export function state(o){const st=stOf(o),c=STA[st],w=wk(o),r=recipe(o),any=ins(o).some(Boolean);
 if(!r)return{why:r===undefined?'Daraus lässt sich Verschiedenes herstellen. Wähle links ein Rezept.':any?'Dazu passt noch kein Rezept. Lege mehr hinein oder wähle links eines.':st==='fire'?'Lege Zutaten ein oder wähle links ein Rezept.':'Lege Material ein oder wähle links ein Rezept.'};
 if(!(G.sand&&w.q>0)){if(G.sand&&!any)return{r,why:'In der Sandbox brauchst du kein Material.'};const m=Object.entries(r.cost).filter(([k,n])=>cnt(o,k)<n);if(m.length)return{r,why:'Es fehlt: '+m.map(([k,n])=>`${n-cnt(o,k)} ${ITEM[k].n}`).join(', ')}}
 if(st==='saw'&&!w.s[c.i]&&!G.sand)return{r,why:'Es fehlt ein Sägeblatt. Du stellst es an der Werkbank her.'};
 if(!room(o,r))return{r,why:'Der Ausgang ist voll.'};
 if(st==='fire'&&!(o.fuel>0)&&!w.s[c.i])return{r,why:'Das Feuer ist aus. Lege Brennholz ein.'};
 return{r,go:1,left:r.time-w.t}}
function finish(o,r){const w=wk(o),c=STA[stOf(o)],p=G.player,near=hyp(o.x-p.x,o.z-p.z)<25;
 if(G.sand&&w.q>0)w.q--;else for(const k in r.cost){let n=r.cost[k];for(let i=0;i<c.i&&n>0;i++){const s=w.s[i];if(s?.id!==k)continue;const m=Math.min(n,s.n);s.n-=m;n-=m;if(!s.n)w.s[i]=null}}
 if(stOf(o)==='saw'&&!G.sand){const b=w.s[c.i];b.dur-=1/(1+p.sk.hand*.15);if(b.dur<=0){w.s[c.i]=null;G.ui.toast('Das Sägeblatt ist verschlissen.','bad');G.audio.play('break',.8,o.x,o.z)}}
 const a=w.s.slice(outAt(o));Inv.into(a,G.inv.mk(r.o,r.n));a.forEach((s,i)=>w.s[outAt(o)+i]=s);
 if(near)G.audio.play('craft',.8,o.x,o.z);G.ev('craft',r.o,ITEM[r.o].c==='mat'?r.n:1);if(ITEM[r.o].lvl>=2)G.ev('tool2');p.gain(3);G.ui.inv()}
export function work(o,dt){const st=stOf(o);let t=dt;
 if(st==='fire'){const was=o.fuel>0,s=o.wk?.s,x=STA.fire.i;o.fuel=(o.fuel||0)-dt;while(o.fuel<=0&&s?.[x]){o.fuel+=s[x].id==='coal'?BURN*4:s[x].id==='charcoal'?BURN*2.5:BURN;if(!--s[x].n)s[x]=null;G.ui.inv()}if(o.fuel<=0){t=was?Math.max(0,dt+o.fuel):0;o.fuel=0}if(was!==o.fuel>0)G.world.dirty=true}
 const w=o.wk;if(!w)return;
 while(t>0){const a=state(o);if(!a.go){w.t=0;w.c=null;break}if(w.c!==a.r.k){w.c=a.r.k;w.t=0}const d=a.r.time-w.t;if(t<d){w.t+=t;break}t-=d;w.t=0;finish(o,a.r)}
 if(w.c&&dt<1){o.fx=(o.fx||0)-dt;const p=G.player;if(o.fx<0&&hyp(o.x-p.x,o.z-p.z)<22){o.fx=st==='saw'?.55:1.3;if(st==='saw'){G.audio.play('saw',.7,o.x,o.z);G.ent.burst(o.x,.95+G.world.oy(o),o.z,'wood',3,1.2)}else if(st!=='fire')G.audio.play(st==='forge'?'h_metal':'h_wood',.3,o.x,o.z)}}}
// Gegenstand in den passenden Platz legen, gibt den Rest zurück
export function insert(o,it){const c=STA[stOf(o)],w=wk(o),st=ITEM[it.id].st;it={...it};const put=i=>{const s=w.s[i];if(s&&(s.id!==it.id||st<2))return;const m=Math.min(it.n,st-(s?s.n:0));if(m<=0)return;if(s)s.n+=m;else w.s[i]={...it,n:m};it.n-=m};
 if(c.x&&fitsX(c,it.id)&&!(stOf(o)==='fire'&&w.r&&recipe(o)?.cost[it.id]))put(c.i);else if(accepts(o,0,it.id)){let i=w.s.slice(0,c.i).findIndex(s=>s?.id===it.id);if(i<0)i=w.s.slice(0,c.i).indexOf(null);if(i>=0)put(i)}return it.n?it:null}
// Material für n Durchgänge aus Inventar und Truhen in der Nähe einlegen
export function fill(o,n){const r=recipe(o),c=STA[stOf(o)],w=wk(o),I=G.inv;if(!r)return false;
 for(let i=0;i<c.i;i++){const s=w.s[i];if(s&&!r.cost[s.id])w.s[i]=I.put(s)}
 const have=k=>cnt(o,k)+I.total(k),cap=k=>Math.floor(ITEM[k].st/r.cost[k]);let m=Infinity;for(const k in r.cost)m=Math.min(m,Math.floor(have(k)/r.cost[k]),cap(k));
 const now=Math.min(...Object.keys(r.cost).map(k=>Math.floor(cnt(o,k)/r.cost[k])));m=Math.min(m,now+n);if(c.x&&!w.s[c.i]){if(c.x==='saw'){const i=I.s.findIndex(s=>s&&fitsX(c,s.id));if(i>=0){w.s[c.i]=I.s[i];I.s[i]=null}}else if(!(o.fuel>0)&&I.total('wood')){const q=Math.min(2,I.total('wood'));I.take('wood',q);w.s[c.i]=I.mk('wood',q)}}
 if(m<=now)return false;for(const k in r.cost){const q=m*r.cost[k]-cnt(o,k);if(q>0&&I.take(k,q)){const l=insertIn(o,I.mk(k,q));if(l)I.put(l)}}return true}
const insertIn=(o,it)=>{const c=STA[stOf(o)],w=wk(o);let i=w.s.slice(0,c.i).findIndex(s=>s?.id===it.id);if(i<0)i=w.s.slice(0,c.i).indexOf(null);if(i<0)return it;const s=w.s[i],m=Math.min(it.n,ITEM[it.id].st-(s?s.n:0));if(s)s.n+=m;else w.s[i]={...it,n:m};it.n-=m;return it.n?it:null};
export const nearSta=st=>{const p=G.player;let b=null,bd=5.5;G.world.near(p.x,p.z,5.5,o=>{const d=hyp(o.x-p.x,o.z-p.z);if(OBJ[o.t].st===st&&(o.lv||0)===p.lv&&d<bd){bd=d;b=o}});return b};
