import * as T from 'three';
import {Geo,Pool,MAT} from './gfx.js';import {PART,BODY,ANIM,animalBody,animalLeg} from './models.js';import {lerp,clamp} from './util.js';
const mk=(fn,...a)=>{const b=new Geo(4);b.seg=2;fn(b,...a);return b.build()};
const pools={},PI2=Math.PI;
export function rigPools(sc){for(const v in BODY)pools[v]=Object.fromEntries(Object.keys(PART).map(p=>[p,new Pool(sc,mk(PART[p],BODY[v]),MAT.chr,v==='player'?2:12)]));
 for(const k in ANIM)pools[k]={body:new Pool(sc,mk(animalBody,ANIM[k],k),MAT.chr,8),leg:new Pool(sc,mk(animalLeg,ANIM[k],k),MAT.chr,24)}}
export const beginRigs=()=>{for(const v in pools)for(const p in pools[v])pools[v][p].begin()},endRigs=()=>{for(const v in pools)for(const p in pools[v])pools[v][p].end()};
const j=(par,x,y,z)=>{const o=new T.Object3D();o.position.set(x,y,z);par.add(o);return o};
export class Rig{
 constructor(v,scale=1){this.v=v;const k=BODY[v],w=k.big?.38:k.slim?.25:k.fat?.33:.29;this.k=k;this.root=new T.Object3D();this.root.scale.setScalar(scale);this.hip=j(this.root,0,.86,0);this.torso=j(this.hip,0,0,0);this.head=j(this.torso,0,.68,.02);
  this.aL=j(this.torso,w,.56,0);this.aR=j(this.torso,-w,.56,0);this.fL=j(this.aL,0,-.28,0);this.fR=j(this.aR,0,-.28,0);this.hand=j(this.fR,0,-.27,.02);this.handL=j(this.fL,0,-.27,.02);
  this.lL=j(this.hip,.115,-.02,0);this.lR=j(this.hip,-.115,-.02,0);this.sL=j(this.lL,0,-.39,0);this.sR=j(this.lR,0,-.39,0);this.tint=[1,1,1];this.ph=Math.random()*9;this.sm={}}
 // a: {sp,atk,style,crouch,aim,dead,hurt,run,carry}
 pose(a,dt,t){const s=this.sm,ease=(k,v,r=12)=>s[k]=lerp(s[k]??v,v,clamp(dt*r));const z=this.k.z;const sp=ease('sp',a.sp,10);this.ph+=dt*(sp*2.35+(sp>.1?1:0));const p=this.ph,m=clamp(sp/3),S=Math.sin(p),Co=Math.cos(p),amp=lerp(.0,z?.62:.75,m)*(sp>5?1.25:1);
  const cr=ease('cr',a.crouch?1:0),dn=a.dead||0;
  this.hip.position.y=.86-cr*.2+Math.abs(Co)*.045*m-(z?.02:0);this.hip.rotation.set(0,0,0);
  this.lL.rotation.x=-S*amp-cr*.75;this.lR.rotation.x=S*amp-cr*.75;this.sL.rotation.x=Math.max(0,-Co)*amp*1.5+cr*1.25;this.sR.rotation.x=Math.max(0,Co)*amp*1.5+cr*1.25;
  const br=Math.sin(t*2+p*.01)*.02;let tx=(z?.2:.04)+m*(sp>5?.28:.1)+cr*.5+br,ty=S*.08*m,tz=z?Math.sin(p*.5)*.08:0;
  let aLx=S*amp*.8,aRx=-S*amp*.8,fL=-.25-m*.4,fR=-.25-m*.4,aLz=.1,aRz=-.1;
  if(z){const up=ease('up',a.chase?1:0,5);aLx=lerp(aLx,-1.25+Math.sin(t*3+p)*.15,up);aRx=lerp(aRx,-1.4+Math.cos(t*2.6+p)*.15,up);fL=lerp(-.3,-.25,up);fR=lerp(-.5,-.15,up)}
  else if(a.carry){aRx=lerp(aRx,-.35,.6);fR=-.85}
  const am=ease('am',a.aim?1:0,16);
  if(am>.01){if(a.style==='bow'){aLx=lerp(aLx,-1.5,am);fL=lerp(fL,0,am);aRx=lerp(aRx,-1.35,am);aRz=lerp(aRz,.5,am);fR=lerp(fR,-1.3,am);ty=lerp(ty,-.35,am)}else{aRx=lerp(aRx,-1.5,am);fR=lerp(fR,-.05,am);aRz=lerp(aRz,.12,am);aLx=lerp(aLx,-1.3,am);aLz=lerp(aLz,-.65,am);fL=lerp(fL,-.35,am)}}
  if(a.atk>0){const q=a.atk;// Ausholen -> Schlag -> Rückkehr
   const w=q<.35?q/.35:1,h=q<.35?0:q<.52?(q-.35)/.17:1,e=q>.6?(q-.6)/.4:0;
   if(a.style==='stab'){aRx=lerp(lerp(aRx,.5,w),-1.55,h);fR=lerp(lerp(fR,-1.5,w),-.05,h);tx+=h*.2*(1-e);ty+=lerp(-.4*w,.35,h)*(1-e)}
   else if(z){aLx=lerp(lerp(aLx,-2.3,w),-.7,h);aRx=lerp(lerp(aRx,-2.4,w),-.6,h);tx+=lerp(-.25*w,.35,h)*(1-e)}
   else{aRx=lerp(lerp(aRx,-2.5,w),-.55,h);aRz=lerp(lerp(aRz,-.45,w),.35,h);fR=lerp(lerp(fR,-1,w),-.15,h);if(a.two){aLx=lerp(lerp(aLx,-2.2,w),-.6,h);aLz=-.45;fL=-.7}tx+=lerp(-.18*w,.32,h)*(1-e);ty+=lerp(-.55*w,.55,h)*(1-e)}
   if(e>0){aRx=lerp(aRx,-.35,e);aRz=lerp(aRz,-.1,e);fR=lerp(fR,-.6,e)}}
  if(a.ride){this.hip.position.y=.86;this.lL.rotation.x=this.lR.rotation.x=-1.2;this.sL.rotation.x=this.sR.rotation.x=1.15;tx=.22;ty=0;tz=0;aLx=aRx=-.95;fL=fR=-.3;aLz=.12;aRz=-.12}
  if(a.limp&&S>0){tz+=.12*m;this.hip.position.y-=.05*m*S}
  if(a.hurt>0){tx-=a.hurt*.5;tz+=a.hurt*.2}
  this.torso.rotation.set(tx,ty,tz);this.head.rotation.set(-tx*.6-(z?.1:0),-ty*.6,z?Math.sin(t*.9+this.ph*.1)*.16:0);
  this.aL.rotation.set(aLx-tx*.5,0,aLz);this.aR.rotation.set(aRx-tx*.5,0,aRz);this.fL.rotation.x=fL;this.fR.rotation.x=fR;
  if(a.dodge>0){const q=a.dodge,u=q*q*(3-2*q),c=Math.sin(q*PI2);this.hip.rotation.x=u*Math.PI*2;this.hip.position.y=lerp(.86,.44,c);this.torso.rotation.x=.9*c;this.head.rotation.x=.7*c;for(const l of[this.lL,this.lR])l.rotation.x=-1.9*c;for(const l of[this.sL,this.sR])l.rotation.x=2.1*c;this.aL.rotation.set(-1.3*c,0,.1);this.aR.rotation.set(-1.3*c,0,-.1);this.fL.rotation.x=this.fR.rotation.x=-1.2*c}
  if(dn>0){const d=dn*dn*(3-2*dn);this.hip.rotation.x=-d*1.5*(a.fall||1);this.hip.position.y=lerp(.86,.17,d);this.lL.rotation.x*=1-d;this.lR.rotation.x=lerp(this.lR.rotation.x,-.35,d);this.aL.rotation.set(-.4*d,0,.9*d);this.aR.rotation.set(.3*d,0,-1.1*d);this.fL.rotation.x=this.fR.rotation.x=-.4}}
 draw(f=0){this.root.updateMatrixWorld(true);const P=pools[this.v],[r,g,b]=this.tint,q=(p,o)=>P[p].push(o.matrixWorld,r,g,b,f);q('torso',this.torso);q('head',this.head);q('uarm',this.aL);q('uarm',this.aR);q('farm',this.fL);q('farm',this.fR);q('thigh',this.lL);q('thigh',this.lR);q('shin',this.sL);q('shin',this.sR)}
}
export class Quad{constructor(kind){this.kind=kind;const s=ANIM[kind].s;this.root=new T.Object3D();this.root.scale.setScalar(s);this.b=j(this.root,0,0,0);const h=kind==='hare'?.26:.78;this.L=[[.14,.42],[-.14,.42],[.14,-.42],[-.14,-.42]].map(([x,z])=>j(this.b,x,h,z*(kind==='hare'?.55:1)));this.ph=0}
 pose(sp,dt,dead){this.ph+=dt*sp*(this.kind==='hare'?4:2);const a=clamp(sp/3)*.7;this.L.forEach((l,i)=>l.rotation.x=Math.sin(this.ph+(i===0||i===3?0:Math.PI)*(sp>4?.4:1)+(i>1?1:0))*a);this.b.position.y=Math.abs(Math.sin(this.ph))*(sp>3?.16:.02);this.b.rotation.z=dead*1.5;if(dead)this.b.position.y=dead*.2}
 draw(f){this.root.updateMatrixWorld(true);pools[this.kind].body.push(this.b.matrixWorld,1,1,1,f);for(const l of this.L)pools[this.kind].leg.push(l.matrixWorld,1,1,1,f)}}
