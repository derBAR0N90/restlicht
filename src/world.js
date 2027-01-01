import * as T from 'three';
import {G,SIZE,HALF,ZH,hyp,clamp,hash,vnoise,R,lerp} from './util.js';import {Pool,MAT,U} from './gfx.js';import {objGeo,itemGeo} from './models.js';import {OBJ} from './defs.js';
export const LV=2.7,FH=.18,RH=1.2,FLOORS=6;const CS=8,NC=SIZE/CS;const M=new T.Matrix4(),Q=new T.Quaternion(),P=new T.Vector3(),S=new T.Vector3(),UP=new T.Vector3(0,1,0),E=new T.Euler();
// angehobene Dachteile bekommen Seitenwände bis zur Traufe: '#2' heißt zwei Dachreihen höher
export const geoOf=(t,fy)=>fy>.5&&OBJ[t].sl==='roof'?t+'#'+Math.round(fy/RH):t;
// Höhe eines Dachteils an einem Punkt seiner eigenen Fläche, x und z von -1 bis 1
const rise=(t,x,z)=>{const b=OBJ[t].base;return b==='b_slope'?RH*(1-z)/2:b==='b_hip'?RH*(1-Math.max(x,z))/2:0};
// gilt ein Kollisionskörper auf Ebene L? c.lv zählt ab der Ebene des Bauteils, 2 heißt beide
const onLv=(o,c,L)=>{const b=o.lv||0;return c.lv===undefined?b===L:c.lv===2?L===b||L===b+1:L===b+c.lv};
export class World{
 constructor(gen,sc){Object.assign(this,gen);this.sc=sc;this.cells=Array.from({length:NC*NC},()=>new Set());this.solid=new Uint8Array(SIZE*SIZE);this.brk=new Uint8Array(SIZE*SIZE);this.tall=new Uint8Array(SIZE*SIZE);this.dr=new Uint8Array(SIZE*SIZE);this.pbase=new Uint8Array(SIZE*SIZE);
  this.cm=new Map();this.stairs=new Set();this.pools={};this.wob=new Set();this.placed=new Set();this.dirty=true;this.vc=[1e9,1e9];this.lights=new Set();this.nextId=1e6;
  for(let i=0;i<SIZE*SIZE;i++)if(this.h[i]<-.6)this.solid[i]=1;
  for(const o of this.objs)this.link(o);
  this.inF=0;
  this.gp=['grass1','grass2','grass3'].map(g=>new Pool(sc,objGeo(g),MAT.fol,2048,false))}
 cell(x,z){const a=clamp((x+HALF)/CS|0,0,NC-1),b=clamp((z+ZH)/CS|0,0,NC-1);return this.cells[b*NC+a]}
 // ---- Bau-Raster (2 m): Fundament, Boden, Decke, Dach und Treppe je Feld
 ck(x,z){return(Math.floor(x/2)+2000)*8192+Math.floor(z/2)+2000}
 cellsOf(o){const b=OBJ[o.t].b;if(b==='stair'&&!OBJ[o.t].turn){const s=Math.sin(o.r),c=Math.cos(o.r);return[[o.x-s,o.z-c],[o.x+s,o.z+c]]}return b==='cell'||b==='stair'?[[o.x,o.z]]:[]}
 rec(x,z){return this.cm.get(this.ck(x,z))||[]}
 slot(x,z,sl,lv){for(const o of this.rec(x,z))if(OBJ[o.t].sl===sl&&(lv===undefined||(o.lv||0)===lv))return o;return null}
 // trägt das Feld eine Figur oder ein Bauteil auf Ebene lv?
 up(x,z,lv){return!!(this.slot(x,z,'deck',lv-1)||this.slot(x,z,'stair',lv-1))}
 // Ebene, auf der das Dach eines Feldes sitzt: über der obersten Decke
 top(x,z){let l=0;for(const o of this.rec(x,z))if(OBJ[o.t].sl==='deck'||OBJ[o.t].sl==='stair')l=Math.max(l,(o.lv||0)+1);return l}
 // wie hoch muss ein Dachteil sitzen, damit es an seine Nachbarn anschließt?
 roofFit(x,z,t,r,lv){const v=new Map(),h=(o,a,b)=>{const c=Math.cos(o.r),s=Math.sin(o.r),X=a-o.x,Z=b-o.z;return(o.fy||0)+rise(o.t,X*c-Z*s,X*s+Z*c)},me={t,x,z,r,fy:0};
  for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const o=this.slot(x+a*2,z+b*2,'roof',lv);if(!o)continue;const p=[x+a+b,z+b+a],q=[x+a-b,z+b-a],d=h(o,...p)-h(me,...p),e=h(o,...q)-h(me,...q);if(Math.abs(d-e)<.05&&d>-.05){const k=Math.round(d/RH);v.set(k,(v.get(k)||0)+1)}}
  let k=0,n=0;for(const[a,b]of v)if(b>n||b===n&&a>k){k=a;n=b}return Math.min(k,6)*RH}
 cover(x,z,sl,lv){for(const o of this.rec(x,z))if(OBJ[o.t].sl===sl&&(lv===undefined||(o.lv||0)===lv)){if(!OBJ[o.t].tri)return o;const[a,b]=this.local(o,{},x,z);if(a+b<.2)return o}return null}
 stairAt(x,z,f){for(const o of this.rec(x,z))if(OBJ[o.t].sl==='stair'&&(!f||f(o))){const l=this.local(o,{},x,z);if(OBJ[o.t].turn)return[o,clamp(Math.atan2(l[1]+1,1-l[0])/(Math.PI/2))];if(Math.abs(l[0])<.95&&Math.abs(l[1])<=2)return[o,clamp((l[1]+2)/4)]}return null}
 near1(x,z,lv){let b=null,bd=30;for(const o of this.stairs){if((o.lv||0)!==lv)continue;const d=hyp(o.x-x,o.z-z);if(d<bd){bd=d;b=o}}return b}
 // Punkt auf der Lauflinie: l=-2 unten, l=2 oben, darüber hinaus geradeaus weiter
 onStair(o,l){if(OBJ[o.t].turn){const a=clamp((l+2)/4)*Math.PI/2,r=1.02,x=1-Math.cos(a)*r+Math.max(0,l-2),z=-1+Math.sin(a)*r+Math.min(0,l+2),c=Math.cos(o.r),s=Math.sin(o.r);return[o.x+x*c+z*s,o.z-x*s+z*c]}return[o.x+Math.sin(o.r)*l,o.z+Math.cos(o.r)*l]}
 // nächstes Ziel für jemanden, der über Treppe o hinauf (up) oder hinunter will
 stairGoal(o,e,up){const[x,z]=this.local(o,{},e.x,e.z);if(OBJ[o.t].turn){const t=e.os?this.stairAt(e.x,e.z,q=>q===o):null;if(t)return this.onStair(o,-2+t[1]*4+(up?1.3:-1.3));return this.onStair(o,up?z<-.9&&Math.abs(x)<.5?-1:-2.6:x>.9&&Math.abs(z)<.5?1:2.6)}return this.onStair(o,up?e.os?2.8:e.lv&&(Math.abs(x)>.6||z>-1.9)?-2.7:-1:e.os?-2.8:Math.abs(x)<.55&&z>1.9?0:2.6)}
 // Weg auf einer oberen Etage: nächstes Feld Richtung Ziel, um Treppenlöcher und geschlossene Wände herum
 path(x,z,tx,tz,lv){const c=v=>Math.floor(v/2)*2+1,sx=c(x),sz=c(z);let q=[[c(tx),c(tz)]];if(q[0][0]===sx&&q[0][1]===sz)return null;const seen=new Set([this.ck(...q[0])]);
  const wall=(a,b)=>{let w=false;this.near(a,b,1,o=>{const d=OBJ[o.t];if(o.p&&d.b==='edge'&&!d.door&&(o.lv||0)===lv&&d.cs.length===1&&Math.abs(o.x-a)<.1&&Math.abs(o.z-b)<.1)w=true});return w};
  for(let i=0;i<q.length&&i<300;i++){const[a,b]=q[i];for(const[u,v]of[[2,0],[-2,0],[0,2],[0,-2]]){const X=a+u,Z=b+v,k=this.ck(X,Z);if(seen.has(k)||wall(a+u/2,b+v/2))continue;if(X===sx&&Z===sz)return[a,b];if(!this.slot(X,Z,'deck',lv-1)||this.slot(X,Z,'stair',lv))continue;seen.add(k);q.push([X,Z])}}return null}
 roofed(x,z,lv=0){for(const o of this.rec(x,z)){const s=OBJ[o.t].sl;if((s==='roof'||s==='deck')&&(o.lv||0)>=lv)return true}return false}
 // Etage und Höhe einer Figur nachführen
 level(e,dt){let y=0,s=null;const L=e.lv||0;if(this.stairs.size){if(e.os)s=this.stairAt(e.x,e.z,o=>o===e.os);if(!s){s=this.stairAt(e.x,e.z,o=>(o.lv||0)===L);if(s&&s[1]>.55)s=null}if(!s&&L)s=this.stairAt(e.x,e.z,o=>(o.lv||0)===L-1)}
  if(s){const b=s[0].lv||0;e.os=s[0];e.lv=b+(s[1]>.5?1:0);y=Math.max((b+s[1])*LV,!b&&s[1]<.1&&this.cover(e.x,e.z,'found')?FH:0)}else{e.os=null;while(e.lv&&!this.cover(e.x,e.z,'deck',e.lv-1))e.lv--;y=e.lv?e.lv*LV:this.cm.size&&this.cover(e.x,e.z,'found')?FH:0}e.y=(e.y||0)+clamp(y-(e.y||0),-8*dt,8*dt)}
 oy(o){return(o.lv||0)*LV+(o.fy||0)}
 // Kollisionskörper eines Objekts in Weltkoordinaten
 cols(o){const d=OBJ[o.t];let l=d.cs;if(d.door){l=d.b?d.cs:[];if(!o.open)l=l.concat(d.b?[d.lc]:d.cs)}return l}
 link(o){this.cell(o.x,o.z).add(o);o.cc=this.cell(o.x,o.z);const d=OBJ[o.t];if(o.p){this.placed.add(o);for(const[x,z]of this.cellsOf(o)){const k=this.ck(x,z);this.cm.has(k)||this.cm.set(k,new Set());this.cm.get(k).add(o)}if(d.b==='stair')this.stairs.add(o)}if(d.lightY||d.st==='fire')this.lights.add(o);this.nav(o,1)}
 unlink(o){o.cc.delete(o);if(o.p){for(const[x,z]of this.cellsOf(o))this.cm.get(this.ck(x,z))?.delete(o);this.stairs.delete(o)}this.placed.delete(o);this.lights.delete(o);this.wob.delete(o);this.nav(o,-1);o.dead=1;this.dirty=true}
 nav(o,v){const d=OBJ[o.t],s=o.s||1;if(!o.lv)for(const c of this.cols(o)){if(c.lv===1)continue;const ar=d.door&&(d.b?c===d.lc:true)||d.b==='stair'?this.dr:o.p?this.brk:this.solid;const hw=(c.r?c.r*.8*s:c.hw)+.22,hd=(c.r?c.r*.8*s:c.nh||c.hd)+.22,co=Math.cos(o.r),si=Math.sin(o.r),cx=o.x+(c.x||0)*co+(c.z||0)*si,cz=o.z-(c.x||0)*si+(c.z||0)*co,R=hyp(hw,hd)+1.5,sk=o.p&&!c.r&&Math.abs(Math.sin(o.r*2))>.3,hn=sk?Math.max(hd,.75):hd,ht=sk?Math.max(hd,.36):hd;
   for(let z=Math.floor(cz-R);z<=cz+R;z++)for(let x=Math.floor(cx-R);x<=cx+R;x++){const dx=x-cx,dz=z-cz,lx=dx*co-dz*si,lz=dx*si+dz*co;if(c.r?hyp(dx,dz)<hw:Math.abs(lx)<hw&&Math.abs(lz)<hn){const k=this.ix(x,z);if(k>=0){ar[k]+=v;if((d.tall||d.door)&&(c.r||Math.abs(lz)<ht))this.tall[k]+=v}}}}
  if(o.p){for(let z=-1;z<2;z++)for(let x=-1;x<2;x++){const k=this.ix(o.x+x,o.z+z);if(k>=0)this.pbase[k]=clamp(this.pbase[k]+v,0,250)}}}
 near(x,z,r,f){const a0=clamp((x-r+HALF-4)/CS|0,0,NC-1),a1=clamp((x+r+HALF+4)/CS|0,0,NC-1),b0=clamp((z-r+ZH-4)/CS|0,0,NC-1),b1=clamp((z+r+ZH+4)/CS|0,0,NC-1);for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++)for(const o of this.cells[b*NC+a])f(o)}
 local(o,c,x,z){const co=Math.cos(o.r),si=Math.sin(o.r),dx=x-o.x,dz=z-o.z;return[dx*co-dz*si-(c.x||0),dx*si+dz*co-(c.z||0)]}
 // Abstand Punkt -> Objektoberfläche
 dist(o,x,z,L){let b=1e9;let cs=this.cols(o);if(L!==undefined){cs=cs.filter(c=>onLv(o,c,L));if(!cs.length)return 1e9}const s=o.s||1;if(!cs.length)return Math.max(0,hyp(o.x-x,o.z-z)-.35);for(const c of cs){const[lx,lz]=this.local(o,c,x,z);b=Math.min(b,c.r?hyp(lx,lz)-c.r*s:hyp(Math.max(0,Math.abs(lx)-c.hw),Math.max(0,Math.abs(lz)-c.hd)))}return b}
 // Kreis aus allen Hindernissen schieben
 // größte Ausdehnung der Kollision je Bauteiltyp, zum schnellen Aussortieren
 reach(o){const d=OBJ[o.t];if(d.rch===undefined){d.rch=d.door?3:0;for(const c of this.cols(o))d.rch=Math.max(d.rch,hyp(c.x||0,c.z||0)+(c.r||hyp(c.hw,c.hd)))}return d.rch*(o.s||1)}
 collide(e,r){for(let it=0;it<2;it++)this.near(e.x,e.z,3,o=>{const rr=this.reach(o)+r;if(Math.abs(o.x-e.x)>rr||Math.abs(o.z-e.z)>rr)return;const cs=this.cols(o);if(!cs.length)return;const s=o.s||1;for(const c of cs){if(!onLv(o,c,e.lv||0))continue;const co=Math.cos(o.r),si=Math.sin(o.r);let[lx,lz]=this.local(o,c,e.x,e.z);let px=0,pz=0;
   if(c.r){const d=hyp(lx,lz)||.01,m=c.r*s+r-d;if(m<=0)continue;px=lx/d*m;pz=lz/d*m}
   else{const ax=Math.abs(lx)-c.hw,az=Math.abs(lz)-c.hd;if(ax>=r||az>=r)continue;if(ax<=0&&az<=0){if(ax>az)px=(lx<0?-1:1)*(r-ax);else pz=(lz<0?-1:1)*(r-az)}else{const qx=Math.max(0,ax),qz=Math.max(0,az),d=hyp(qx,qz);if(d>=r)continue;const m=(r-d)/(d||.01);px=qx*m*Math.sign(lx);pz=qz*m*Math.sign(lz)}}
   e.x+=px*co+pz*si;e.z+=-px*si+pz*co}});
  e.x=clamp(e.x,4-HALF,SIZE-HALF-4);e.z=clamp(e.z,4-ZH,SIZE-ZH-4)}
 wade(x,z){return this.height(x,z)}
 los(x0,z0,x1,z1){const d=hyp(x1-x0,z1-z0),n=Math.ceil(d/.7);for(let i=1;i<n;i++){const t=i/n;if(this.tall[this.ix(lerp(x0,x1,t),lerp(z0,z1,t))]>0)return false}return true}
 houseAt(x,z){return this.houses.find(h=>x>h.x0&&x<h.x1&&z>h.z0&&z<h.z1)}
 // Außentüren eines Hauses
 doors(h){return h.ent??=this.objs.filter(o=>o.t==='hw_arch'&&(Math.abs(o.x-h.x0)<.1||Math.abs(o.x-h.x1)<.1)&&o.z>h.z0&&o.z<h.z1||o.t==='hw_arch'&&(Math.abs(o.z-h.z0)<.1||Math.abs(o.z-h.z1)<.1)&&o.x>h.x0&&o.x<h.x1).map(o=>[o.x,o.z])}
 indoor(x,z,lv){return!!this.houseAt(x,z)||this.roofed(x,z,lv)}
 wobble(o,dx,dz,p=1){o.w={t:0,dx,dz,p};this.wob.add(o)}
 mat(o,out=M,leaf){const d=OBJ[o.t],s=o.s||1;let y=(d.flat?.015:0)+this.oy(o);if(o.t==='b_roof'||!o.w)Q.setFromAxisAngle(UP,o.r);
  if(o.w){const w=o.w,k=Math.exp(-w.t*7)*Math.sin(w.t*32)*.075*w.p*(d.fol?1.5:d.wall?.25:1);E.set(w.dz*k,0,-w.dx*k);Q.setFromEuler(E).multiply(new T.Quaternion().setFromAxisAngle(UP,o.r));y+=Math.max(0,Math.exp(-w.t*9)*.03)}
  if(leaf){const a=o.r+(o.la||0),c=Math.cos(o.r),n=Math.sin(o.r),hx=d.b?-.78:-.73;return out.compose(P.set(o.x+hx*c,this.oy(o),o.z-hx*n),Q.setFromAxisAngle(UP,a),S.set(1,1,1))}
  return out.compose(P.set(o.x,y,o.z),Q,S.set(s,s,s))}
 pool(t){return this.pools[t]??=new Pool(this.sc,objGeo(t),OBJ[t]?.fol?MAT.fol:OBJ[t]?.wall?MAT.wall:OBJ[t]?.roof||t.includes('#')?MAT.roof:MAT.std,16,!OBJ[t]?.flat)}
 update(dt,fx,fz,zoom){
  for(const o of this.wob){o.w.t+=dt;if(o.w.t>.7){o.w=null;this.wob.delete(o)}}
  for(const o of this.placed)if(OBJ[o.t].door)this.door(o,dt);if(this.vis)for(const o of this.vis)if(OBJ[o.t].door&&!o.p)this.door(o,dt);
  const vk=this.va[1].toFixed(2)+(this.va[0]===this.va[1]);const mv=vk!==this.vk||hyp(fx-this.vc[0],fz-this.vc[1])>3||Math.abs((this.vz||0)-zoom)>1.5;
  if(mv||this.dirty||this.wob.size||this.anim){this.anim=false;if(mv){this.vk=vk;this.vc=[fx,fz];this.vz=zoom}this.dirty=false;this.fill(mv)}
  // Dächer ein-/ausblenden
  const p=G.player,ho=this.houseAt(p.x,p.z),rc=this.rc=!(G.build?.on&&G.build.mode!=='place'&&G.build.fil==='roof')&&!ho&&(this.roofed(p.x,p.z,p.lv)||!!p.os&&[[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]].some(q=>this.roofed(p.x+q[0],p.z+q[1],p.lv)));U.uInY.value=p.y+1.9;U.uUp.value=rc?p.y+2.66:999;
  // von außen: das nächste Haus im Umkreis öffnen, damit Eingänge sichtbar sind
  const hd=h=>hyp(Math.max(h.x0-p.x,0,p.x-h.x1),Math.max(h.z0-p.z,0,p.z-h.z1));let nh=ho;if(!ho&&!rc&&!G.ui.title&&!p.lv){const c=this.cutHouse;if(c&&hd(c)<6.5)nh=c;let bd=nh?hd(nh)-1.5:5;for(const h of this.houses){if(Math.abs(h.cx-p.x)>30||Math.abs(h.cz-p.z)>30)continue;const d=hd(h);if(d<bd){bd=d;nh=h}}}
  const old=this.cutHouse,sw=old&&old!==nh&&!ho&&!rc&&this.inF>0;if(!sw){if(old!==nh&&nh&&!(ho&&!old))this.inF=0;this.cutHouse=nh}const ch=this.cutHouse;U.uSd.value=ch&&!ho?1:0;
  if(ch)U.uIn.value.set(ch.x0,ch.z0,ch.x1,ch.z1);else if(rc)U.uIn.value.set(p.x-14,p.z-14,p.x+14,p.z+14);
  this.inF=clamp(this.inF+dt*(sw?-7:ch||rc?4:-4));U.uWF.value=ch?Math.min(1,this.inF):0;U.uInF.value=rc?Math.min(this.inF,1)*1.01:this.inF*1.01;let mk=1;for(const h of this.houses){const ax=Math.abs(h.cx-fx),az=Math.abs(h.cz-fz),near=ax<60&&az<60;if(!h.roof&&ax<90&&az<90&&(mk-->0||ax<34&&az<34)){const m=h.roof=new T.Mesh(h.mk(),MAT.roof);m.position.set(h.cx,0,h.cz);m.castShadow=m.receiveShadow=true;this.sc.add(m)}if(h.roof){h.roof.visible=near;h.roof.castShadow=h!==ch}}
  for(const k in this.pools)if(OBJ[k]?.roof||k.includes('#'))this.pools[k].me.castShadow=!rc}
 door(o,dt){const tg=o.open?1.75:0;o.la??=tg;if(Math.abs(o.la-tg)>.01){o.la=lerp(o.la,tg,clamp(dt*9));this.anim=true}}
 fill(grass){const[fx,fz]=this.vc,vz=Math.max(1,this.vz/20);
  // Hülle des gedrehten Ausschnitts: 34 m seitlich, 36 m nach hinten, 24 m nach vorn
  let xw=0,xe=0,zn=0,zs=0;const[a0,a1]=this.va||[0,0];for(const t of a0===a1?[a1]:[a0,(a0+a1)/2,a1]){const c=Math.cos(t),s=Math.sin(t);for(const u of[-34,34])for(const v of[-36,24]){const x=(u*c+v*s)*vz,z=(v*c-u*s)*vz;xw=Math.max(xw,-x);xe=Math.max(xe,x);zn=Math.max(zn,-z);zs=Math.max(zs,z)}}
  const c0=clamp((fx-xw+HALF)/CS|0,0,NC-1),c1=clamp((fx+xe+HALF)/CS|0,0,NC-1),r0=clamp((fz-zn+ZH)/CS|0,0,NC-1),r1=clamp((fz+zs+ZH)/CS|0,0,NC-1);
  for(const k in this.pools)this.pools[k].begin();this.vis=[];
  for(let b=r0;b<=r1;b++)for(let a=c0;a<=c1;a++)for(const o of this.cells[b*NC+a]){const d=OBJ[o.t];this.vis.push(o);const c=o.tint||[1,1,1],f=o.w?Math.max(0,1-o.w.t*7)*.9:0;
   const dm=o.p&&o.hp<o.mh*.98?lerp(.45,1,o.hp/o.mh):1;if(o.t!=='hw_door')this.pool(geoOf(o.t,o.fy)).push(this.mat(o),c[0]*dm,c[1]*dm,c[2]*dm,f-(1-dm)*.12);if(d.door)this.pool(d.door).push(this.mat(o,M,1),c[0],c[1],c[2],f);
   if(o.t==='b_fire'&&o.fuel>0||o.t==='b_torch')this.flameAt?.(o);if(o.t==='b_plot'&&o.grow>0)this.pool(o.grow>=1?'plantripe':'plant').push(M.compose(P.set(o.x,.1+this.oy(o),o.z),Q.setFromAxisAngle(UP,o.r),S.set(1,o.grow>=1?1:.25+o.grow*.9,1)));}
  if(this.fallers)for(const q of this.fallers){const e=q.t*q.t*1.5;this.mat(q.o);M.premultiply(new T.Matrix4().makeTranslation(-q.o.x,0,-q.o.z)).premultiply(new T.Matrix4().makeRotationAxis(new T.Vector3(q.az,0,-q.ax),e)).premultiply(new T.Matrix4().makeTranslation(q.o.x,0,q.o.z));this.pool(q.o.t).push(M)}
  for(const k in this.pools)this.pools[k].end();
  if(!grass)return;for(const g of this.gp)g.begin();const dn=G.gfx.q===0?1.7:1.02;
  for(let j=Math.floor((fz-zn+6)/dn);j<(fz+zs)/dn;j++)for(let i=Math.floor((fx-xw)/dn);i<(fx+xe)/dn;i++){const q=hash(i,j,3),x=(i+hash(i,j,1))*dn,z=(j+hash(i,j,2))*dn,k=this.ix(x,z);if(k<0||this.mask[k]||this.rd[k]<4.3+q||this.h[k]<-.05||this.pbase[k])continue;const s=this.sp,n=k*4;if(s[n+2]>90)continue;const cl=vnoise(x*.13,z*.13,8);if(q>(s[n]>110?.16:s[n+3]>130?.34:.35+cl*.65))continue;
   const v=q<.03?2:cl>.62?1:0,sc=.7+hash(i,j,4)*.7,w=.86+hash(i,j,5)*.3;this.gp[v].push(M.compose(P.set(x,0,z),Q.setFromAxisAngle(UP,q*40),S.set(sc,sc*(.75+cl*.5),sc)),w,w,w*.95)}
  for(const g of this.gp)g.end()}
 // ---- Strömungsfeld zum Spieler (Dijkstra auf 1-m-Raster), Türen & Bauten sind teuer, aber passierbar
 flow(px,pz){const W=84,H2=42;const ox=Math.round(px)-H2,oz=Math.round(pz)-H2;const D=this.fd??=new Float64Array(W*W);D.fill(1e9);const heap=[],push=(k,d)=>{let i=heap.length;heap.push([d,k]);while(i>0){const p=(i-1)>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}},pop=()=>{const t=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){let a=i*2+1;if(a>=heap.length)break;if(a+1<heap.length&&heap[a+1][0]<heap[a][0])a++;if(heap[a][0]>=heap[i][0])break;[heap[a],heap[i]]=[heap[i],heap[a]];i=a}}return t};
  const s=H2*W+H2;D[s]=0;push(s,0);const DX=[1,-1,0,0,1,1,-1,-1],DZ=[0,0,1,-1,1,-1,1,-1];
  while(heap.length){const[d,k]=pop();if(d>D[k])continue;const x=k%W,z=k/W|0;for(let n=0;n<8;n++){const a=x+DX[n],b=z+DZ[n];if(a<0||b<0||a>=W||b>=W)continue;const w=this.ix(a+ox,b+oz);if(w<0||(this.solid[w]||this.dr[w])&&!(a===H2&&b===H2))continue;if(n>3){const u=this.ix(x+ox,b+oz),v=this.ix(a+ox,z+oz);if(this.solid[u]||this.solid[v]||this.dr[u]||this.dr[v])continue}const c=d+(n>3?1.41:1)+(this.brk[w]?7:0),q=b*W+a;if(c<D[q]){D[q]=c;push(q,c)}}}
  this.fo=[ox,oz,W]}
 steer(x,z){if(!this.fo)return null;const[ox,oz,W]=this.fo,a=Math.round(x)-ox,b=Math.round(z)-oz;if(a<1||b<1||a>=W-1||b>=W-1)return null;const D=this.fd;let bd=D[b*W+a],bx=0,bz=0;if(bd>=1e9)bd=1e8;const so=(i,j)=>{const k=this.ix(i+ox,j+oz);return this.solid[k]||this.dr[k]};
  for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){if(!i&&!j)continue;const v=D[(b+j)*W+a+i];if(v<bd&&!(i&&j&&(so(a+i,b)||so(a,b+j)))){bd=v;bx=a+i+ox;bz=b+j+oz}}return bd<1e8?[bx,bz,bd]:null}
 blockerAt(x,z,r=1){let b=null,bd=r;this.near(x,z,2,o=>{if(!o.p||o.lv||OBJ[o.t].door||OBJ[o.t].b==='stair'||!this.cols(o).length)return;const d=this.dist(o,x,z);if(d<bd){bd=d;b=o}});return b}
}
