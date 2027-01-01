import {G,R,hyp,clamp} from './util.js';import {ITEM,OBJ,LOOT,WEAR} from './defs.js';
export const HOT=9,BASE=18;
export class Inv{
 constructor(){this.s=Array(BASE).fill(null);this.eq=Object.fromEntries(WEAR.map(k=>[k,null]))}
 // Summe und Produkt eines Werts über alle getragenen Teile
 sum(k){let v=0;for(const w of WEAR){const e=this.eq[w];if(e)v+=ITEM[e.id][k]||0}return v}mul(k){let v=1;for(const w of WEAR){const e=this.eq[w];if(e)v*=ITEM[e.id][k]??1}return v}
 // alle Bestände auf einmal, für lange Listen
 totals(){const t={};for(const a of[this.s,...this.stores()])for(const s of a)if(s)t[s.id]=(t[s.id]||0)+s.n;return t}
 resize(){const n=BASE+this.sum('slots');while(this.s.length<n)this.s.push(null);while(this.s.length>n){const i=this.s.pop();if(i){const l=this.put(i);if(l)G.ent.drop(l.id,l.n,G.player.x,G.player.z,l)}}}
 mk(id,n=1){const o={id,n};if(ITEM[id].dur)o.dur=ITEM[id].dur;if(ITEM[id].mag)o.mag=0;return o}
 // legt Stapel ab, gibt Rest zurück
 static into(a,it,from=0){const st=ITEM[it.id].st;if(st>1)for(const s of a)if(s&&s.id===it.id&&s.n<st){const m=Math.min(st-s.n,it.n);s.n+=m;it.n-=m;if(!it.n)return null}
  const ord=[...a.keys()];const pr=from?ord.slice(from).concat(ord.slice(0,from)):ord;for(const i of pr)if(!a[i]){const m=Math.min(st,it.n);a[i]={...it,n:m};it.n-=m;if(!it.n)return null}return it}
 put(it){it={...it};const c=ITEM[it.id].c;const r=Inv.into(this.s,it,['weapon','throw','med','food'].includes(c)?0:HOT);G.ev?.('have');G.ui?.inv();return r}
 add(id,n=1){return this.put(this.mk(id,n))}
 count(id){let c=0;for(const s of this.s)if(s?.id===id)c+=s.n;return c}
 stores(){const l=[];const p=G.player;G.world.near(p.x,p.z,9,o=>{if(OBJ[o.t].store&&hyp(o.x-p.x,o.z-p.z)<9&&o.cont)l.push(o.cont)});return l}
 total(id){let c=this.count(id);for(const a of this.stores())for(const s of a)if(s?.id===id)c+=s.n;return c}
 has(cost){for(const k in cost)if(this.total(k)<cost[k])return false;return true}
 take(id,n){const rm=a=>{for(let i=a.length-1;i>=0&&n>0;i--)if(a[i]?.id===id){const m=Math.min(n,a[i].n);a[i].n-=m;n-=m;if(!a[i].n)a[i]=null}};rm(this.s);if(n>0)for(const a of this.stores())rm(a);G.ui?.inv();return n<=0}
 pay(c){for(const k in c)this.take(k,c[k])}
}
let ELITE;
export function rollLoot(o){const d=OBJ[o.t],t=LOOT[d.loot]||LOOT.none,T=o.tier||1,n=R.i(t.r[0],t.r[1])+(T>=3&&R()<.6?1:0)+(T>=5&&R()<.6?1:0),out=[];const l=t.t.filter(e=>!e[4]||T>=e[4]).map(e=>{const q=[...e];q[1]*=e[4]>2?1.3+.8*(T-e[4]):e[4]>1?1+.5*(T-2):T>=4?.4:T>2?.75:1;return q});const tw=l.reduce((a,e)=>a+e[1],0);
 for(let i=0;i<n;i++){let q=R()*tw,e;for(e of l){q-=e[1];if(q<=0)break}if(out.some(s=>s.id===e[0]))continue;const it=G.inv.mk(e[0],R.i(e[2],e[3]));if(it.dur)it.dur=Math.ceil(it.dur*R.r(.3+T*.09,1));if(it.mag!==undefined)it.mag=R.i(0,ITEM[e[0]].mag);out.push(it)}
 // Im Nordwesten liegt auch in gewöhnlichen Behältern ab und zu etwas Seltenes
 if(T>=4&&!['trash','none','rubble'].includes(d.loot)&&R()<(T>4?.24:.07)){ELITE??=['mil','guns','safe','locker','med','lab','tools','moto'].flatMap(k=>LOOT[k].t.filter(e=>e[4]>=4));const e=R.pick(ELITE);if(e&&!out.some(s=>s.id===e[0])){const it=G.inv.mk(e[0],R.i(e[2],e[3]));if(it.mag!==undefined)it.mag=R.i(0,ITEM[e[0]].mag);out.push(it)}}
 return out}
export function ensureCont(o){const d=OBJ[o.t],n=d.slots||12;if(!o.cont){o.cont=rollLoot(o);const h=G.hid[o.i];if(h){if(o.cont.length>=n)o.cont.pop();o.cont.push({id:h,n:1});delete G.hid[o.i]}}while(o.cont.length<n)o.cont.push(null);return o.cont}
