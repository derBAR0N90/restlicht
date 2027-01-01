import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/examples/jsm/postprocessing/ShaderPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import {rng,fbm,vnoise,clamp,lerp,SIZE,HALF,ZH,XM,ZM,G,smooth} from './util.js';

/* ---------- Geometrie-Baukasten: alles wird aus Grundkörpern mit Vertexfarben modelliert ---------- */
const V=new T.Vector3(),N=new T.Vector3(),M4=new T.Matrix4(),N3=new T.Matrix3(),Q=new T.Quaternion(),EU=new T.Euler(),P=new T.Vector3(),S=new T.Vector3(),C=new T.Color();
export class Geo{
 constructor(seed=7){this.p=[];this.n=[];this.c=[];this.f=[];this.r=rng(seed);this.ao=1}
 add(g,col,x=0,y=0,z=0,o={}){
  if(g.index)g=g.toNonIndexed();
  const pa=g.attributes.position,na=g.attributes.normal,ct=pa.count;
  EU.set(o.rx||0,o.ry||0,o.rz||0,'YXZ');Q.setFromEuler(EU);P.set(x,y,z);S.set(o.sx||o.s||1,o.sy||o.s||1,o.sz||o.s||1);M4.compose(P,Q,S);N3.getNormalMatrix(M4);
  if(this.tone){const q=this.tone[col];if(q){col=q;if(this.tone.metal)o={...o,metal:1}}}
  C.set(col);const j=(this.r()-.5)*(o.jit??.09),st=this.p.length;
  for(let i=0;i<ct;i++){V.fromBufferAttribute(pa,i);if(o.warp)o.warp(V);V.applyMatrix4(M4);N.fromBufferAttribute(na,i).applyMatrix3(N3).normalize();
   this.p.push(V.x,V.y,V.z);this.n.push(N.x,N.y,N.z);
   const k=(o.glow?1:lerp(.55,1,clamp(V.y/(this.aoH||.9)+.12)))*(1+j);const a=this.ao?k:1+j;
   this.c.push(C.r*a,C.g*a,C.b*a);this.f.push(o.glow||0,o.sway?o.sway*clamp(V.y/2.5,.1,1.6):0,o.tint?1:0,o.metal||0)}
  if(o.flat)for(let i=st;i<this.p.length;i+=9){const p=this.p,ax=p[i+3]-p[i],ay=p[i+4]-p[i+1],az=p[i+5]-p[i+2],bx=p[i+6]-p[i],by=p[i+7]-p[i+1],bz=p[i+8]-p[i+2];
   let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;const l=Math.hypot(nx,ny,nz)||1;for(let k=0;k<3;k++){this.n[i+k*3]=nx/l;this.n[i+k*3+1]=ny/l;this.n[i+k*3+2]=nz/l}}
  return this}
 // y ist immer die Unterkante
 box(w,h,d,col,x=0,y=0,z=0,o={}){const m=Math.min(w,h,d),b=o.b??Math.min(.035,m*.28);
  return this.add(m<.07||b===0?new T.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,o.seg||this.seg||1,b),col,x,y+h/2,z,o)}
 cyl(r1,r2,h,col,x=0,y=0,z=0,o={}){return this.add(new T.CylinderGeometry(r1,r2,h,o.n||10,o.hs||1),col,x,y+h/2,z,o)}
 // Prisma über einem Vieleck [x,z], gegen den Uhrzeigersinn oder im Uhrzeigersinn
 prism(q,h,col,y=0,o={}){const c=[],n=q.length;let A=0;for(let i=0;i<n;i++){const a=q[i],b=q[(i+1)%n];A+=a[0]*b[1]-b[0]*a[1]}if(A>0)q=[...q].reverse();for(let i=1;i<n-1;i++)c.push(q[0],q[i],q[i+1]);const p=c.flatMap(v=>[v[0],h,v[1]]);for(let i=1;i<n-1;i++)for(const v of[q[0],q[i+1],q[i]])p.push(v[0],0,v[1]);for(let i=0;i<n;i++){const a=q[i],b=q[(i+1)%n];p.push(a[0],0,a[1],b[0],0,b[1],b[0],h,b[1],a[0],0,a[1],b[0],h,b[1],a[0],h,a[1])}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return this.add(g,col,0,y,0,o)}
 sph(r,col,x=0,y=0,z=0,o={}){return this.add(new T.SphereGeometry(r,o.n||12,o.m||8),col,x,y,z,o)}
 ico(r,col,x=0,y=0,z=0,o={}){const s=this.r()*99,k=o.rough??.25,g=new T.IcosahedronGeometry(r,o.det??1);
  return this.add(g,col,x,y,z,{flat:true,...o,warp:v=>{const n=vnoise(v.x/r*1.3+s,v.y/r*1.3+v.z/r*1.9+s);v.multiplyScalar(1+(n-.5)*k*2)}})}
 tor(r,t,col,x=0,y=0,z=0,o={}){return this.add(new T.TorusGeometry(r,t,6,o.n||14,o.arc||Math.PI*2),col,x,y,z,o)}
 // einzelne Blätter um ein Ellipsoid, Normalen kugelförmig: weiche, malerische Kronen
 leaves(cx,cy,cz,rx,ry,rz,ct,size,cols,sway=1){const r=this.r;
  for(let i=0;i<ct;i++){const u=r()*2-1,a=r()*6.283,q=Math.sqrt(1-u*u),k=.72+r()*.42,nx=q*Math.cos(a),ny=u,nz=q*Math.sin(a);
   const x=cx+nx*rx*k,y=cy+ny*ry*k,z=cz+nz*rz*k,s=size*(.7+r()*.7);
   P.set(r()-.5,r()-.5,r()-.5).normalize();S.set(nx,ny+.35,nz).normalize();const t=P.clone().addScaledVector(S,-P.dot(S)*.65).normalize(),b=S.clone().cross(t).normalize();
   C.set(cols[(r()*cols.length)|0]);const sh=lerp(.5,1.12,clamp((ny*.55+.5)+(k-.9)*.5))*(1+(r()-.5)*.2);
   const pt=[[0,0],[.5,.42],[1,0],[0,0],[1,0],[.5,-.42]];
   for(const[e,w]of pt){this.p.push(x+t.x*e*s+b.x*w*s,y+t.y*e*s+b.y*w*s,z+t.z*e*s+b.z*w*s);this.n.push(S.x,S.y,S.z);this.c.push(C.r*sh,C.g*sh,C.b*sh);this.f.push(0,sway*clamp(y/3,.2,1.4),0,0)}}
  return this}
 blade(x,z,h,w,col,lean,ang,sway=1.2){const dx=Math.cos(ang),dz=Math.sin(ang);C.set(col);const L=[[-w*dx,0,-w*dz,.5],[w*dx,0,w*dz,.5],[lean*dz,h,-lean*dx,1.2]];
  for(const[a,b,c,k]of L){this.p.push(x+a,b,z+c);this.n.push(0,1,0);this.c.push(C.r*k,C.g*k,C.b*k);this.f.push(0,b?sway:0,0,0)}return this}
 build(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));
  g.setAttribute('aCol',new T.Float32BufferAttribute(this.c,3));g.setAttribute('aFx',new T.Float32BufferAttribute(this.f,4));g.computeBoundingSphere();return g}
}

/* ---------- Detailtextur (kachelbar): R Grashalme, G Kiesel/Risse, B Korn, A Wolken ---------- */
function detailTex(){const n=512,d=new Uint8Array(n*n*4),r=rng(5);
 const cv=(f,bg)=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle=bg;x.fillRect(0,0,n,n);f((dr)=>{for(const ox of[-n,0,n])for(const oy of[-n,0,n]){x.save();x.translate(ox,oy);dr(x);x.restore()}});return x.getImageData(0,0,n,n).data};
 const gr=cv(w=>{for(let i=0;i<2600;i++){const x=r()*n,y=r()*n,l=8+r()*20,a=-1.57+(r()-.5)*1.5,v=40+r()*215|0,lw=1+r()*2.2;w(c=>{if(x<30||x>n-30||y<30||y>n-30||c.getTransform().e===0&&c.getTransform().f===0){c.strokeStyle=`rgba(${v},${v},${v},.75)`;c.lineWidth=lw;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+2,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}})}},'#707070');
 const pb=cv(w=>{for(let i=0;i<900;i++){const x=r()*n,y=r()*n,s=1.5+r()*r()*9,v=90+r()*150|0,e=.6+r()*.4,a=r()*3;w(c=>{c.fillStyle='rgba(30,30,30,.5)';c.beginPath();c.ellipse(x+1.5,y+2,s,s*e,a,0,7);c.fill();c.fillStyle=`rgb(${v},${v},${v})`;c.beginPath();c.ellipse(x,y,s,s*e,a,0,7);c.fill()})}
  for(let i=0;i<14;i++){let x=r()*n,y=r()*n,a=r()*6;const p=[[x,y]];for(let k=0;k<16;k++){a+=(r()-.5)*1.3;x+=Math.cos(a)*13;y+=Math.sin(a)*13;p.push([x,y])}w(c=>{c.strokeStyle='rgba(0,0,0,.85)';c.lineWidth=1.6;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()})}},'#808080');
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4;d[i]=gr[i];d[i+1]=pb[i];d[i+2]=clamp(.5+(r()-.5)*.8+(vnoise(x/8,y/8,3,64)-.5)*.5)*255;d[i+3]=clamp((fbm(x/64,y/64,5,9,8)-.5)*1.9+.5)*255}
 const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}

export const U={uTime:{value:0},uDet:{value:null},uPl:{value:new T.Vector3(0,1,0)},uCut:{value:1},uIn:{value:new T.Vector4(9999,9999,9999,9999)},uInF:{value:0},uInY:{value:2},uUp:{value:999},uWF:{value:0},uSd:{value:0},uVd:{value:new T.Vector2(0,1)},uWind:{value:1},uWet:{value:0},uTint:{value:new T.Vector4(1,1,1,0)}};
const DITH=`float dth(vec2 p){return fract(52.9829189*fract(dot(floor(p),vec2(.06711056,.00583715))));}`;
function makeMat(kind){
 const m=new T.MeshStandardMaterial({roughness:.88,metalness:0,side:kind==='fol'||kind==='wall'?T.DoubleSide:T.FrontSide});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);if(m.userData.tint)s.uniforms.uTint=m.userData.tint;
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec3 aCol;attribute vec4 aFx;
#ifdef USE_INSTANCING
attribute vec4 aTint;
#else
uniform vec4 uTint;
#endif
uniform float uTime,uWind;uniform vec3 uPl;varying vec3 vCol,vW,vO,vON;varying vec4 vFx;varying float vFl;`)
  .replace('#include <project_vertex>',`#include <project_vertex>
vec4 wp=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp=instanceMatrix*wp;vec4 tt=aTint;
#else
vec4 tt=uTint;
#endif
wp=modelMatrix*wp;
if(aFx.y>0.){vec3 off=vec3(sin(uTime*1.6+wp.x*.35+wp.z*.2)+.4*sin(uTime*4.1+wp.x*1.7),0.,cos(uTime*1.3+wp.z*.4)*.5)*aFx.y*.055*uWind;
 vec2 pd=wp.xz-uPl.xz;float dd=length(pd);if(wp.y<1.6&&dd<1.){off.xz+=pd/(dd+.01)*(1.-dd)*.55*min(1.,aFx.y);off.y-=(1.-dd)*.2*min(1.,aFx.y);}
 wp.xyz+=off;mvPosition=viewMatrix*wp;gl_Position=projectionMatrix*mvPosition;}
vCol=aCol*mix(vec3(1.),tt.rgb,aFx.z);vFl=tt.a;vFx=aFx;vW=wp.xyz;vO=position;vON=normal;`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D uDet;uniform vec3 uPl;uniform vec4 uIn;uniform float uInF,uInY,uUp,uWF,uSd,uCut,uWet;uniform vec2 uVd;varying vec3 vCol,vW,vO,vON;varying vec4 vFx;varying float vFl;${DITH}`)
  .replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
{vec3 ab=uPl-cameraPosition;float L=length(ab);vec3 dn=ab/L;float al=dot(vW-cameraPosition,dn);float bk=L-al;
 if(${kind==='chr'?'false&&':''}bk>.45&&al>0.&&uCut>.5){float rr=min(2.7,.5+bk*.5);float d=length(vW-cameraPosition-dn*al);if(d<rr&&dth(gl_FragCoord.xy)<smoothstep(rr,rr*.62,d)*.93)discard;}
 ${kind==='std'?`if(vW.y>uUp&&vW.x>uIn.x&&vW.z>uIn.y&&vW.x<uIn.z&&vW.z<uIn.w)discard;`:''}
 ${kind==='roof'?`if(vW.y>uInY&&vW.x>uIn.x-1.&&vW.z>uIn.y-1.&&vW.x<uIn.z+1.&&vW.z<uIn.w+1.&&dth(gl_FragCoord.xy)<uInF)discard;`:''}
 ${kind==='wall'?`if(uWF>.02&&vW.x>uIn.x-.3&&vW.x<uIn.z+.3&&vW.z>uIn.y-.3&&vW.z<uIn.w+.3&&vW.y>mix(2.7,.85,uWF)){
  // je Hausseite: Richtung zur Kamera (1 = vorn, 0 = seitlich, -1 = hinten)
  float f=-9.;bool e=false;if(vW.z>uIn.w-.3){e=true;f=max(f,uVd.y);}if(vW.z<uIn.y+.3){e=true;f=max(f,-uVd.y);}if(vW.x>uIn.z-.3){e=true;f=max(f,uVd.x);}if(vW.x<uIn.x+.3){e=true;f=max(f,-uVd.x);}
  if(!e||f>.5||(uSd>.5&&f>-.5))discard;}`:''}}`)
  .replace('#include <color_fragment>',`vec3 an=abs(vON);an/=an.x+an.y+an.z;vec3 q=vO*.42;
vec4 dA=texture2D(uDet,q.zy)*an.x+texture2D(uDet,q.xz)*an.y+texture2D(uDet,q.xy)*an.z;
vec3 bc=vCol;${kind==='fol'?'':`bc*=.74+.34*dA.a+.2*dA.b;bc=mix(bc,bc*vec3(.62,.55,.48),smoothstep(.62,.85,dA.a)*.45);`}
bc*=1.-uWet*.28;${kind==='wall'?'if(!gl_FrontFacing)bc=vec3(.035,.032,.03);':''}
diffuseColor.rgb=bc;`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.38,vFx.w)-uWet*.25;')
  .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vCol*vFx.x+vec3(1.,.93,.85)*vFl*.55;');
  if(kind==='fol')s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace(/gl_FrontFacing\s*\?\s*1\.0\s*:\s*-\s*1\.0/,'1.0'))};
 m.customProgramCacheKey=()=>'rl'+kind;return m}
export const MAT={};
export function ghostMat(){const m=new T.MeshBasicMaterial({color:0x7fe08a,transparent:true,opacity:.45,depthWrite:false});return m}

/* ---------- Boden & Wasser ---------- */
const L=h=>{const c=new T.Color(h);return`vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`};
export function makeGround(splat,heightAt,hTex){
 const seg=112,WD=224,g=new T.PlaneGeometry(WD,WD,seg,seg);g.rotateX(-Math.PI/2);const p=g.attributes.position,b0=p.array.slice();
 const follow=(fx,fz)=>{const cx=Math.round(fx/24)*24,cz=Math.round(fz/24)*24;if(follow.x===cx&&follow.z===cz)return;follow.x=cx;follow.z=cz;for(let i=0;i<p.count;i++){const x=b0[i*3]+cx,z=b0[i*3+2]+cz;p.setXYZ(i,x,heightAt(x,z),z)}const a=p.array,nr=g.attributes.normal,w=seg+1,H=(i,j)=>a[(Math.min(seg,Math.max(0,j))*w+Math.min(seg,Math.max(0,i)))*3+1];for(let j=0;j<w;j++)for(let i=0;i<w;i++){const nx=H(i-1,j)-H(i+1,j),nz=H(i,j-1)-H(i,j+1),l=1/Math.hypot(nx,4,nz);nr.setXYZ(j*w+i,nx*l,4*l,nz*l)}p.needsUpdate=nr.needsUpdate=true};follow(0,152);
 const m=new T.MeshStandardMaterial({roughness:.95});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uSp:{value:splat}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vW;uniform sampler2D uDet,uSp;uniform float uWet;float bmp;`)
  .replace('#include <color_fragment>',`vec2 w=vW.xz;vec4 a=texture2D(uDet,w*.16),b=texture2D(uDet,w*.043+.3),c=texture2D(uDet,w*.011);
vec2 uv=(w+vec2(${HALF}.,${ZH}.))/${SIZE}.+(vec2(b.a,a.a)-.5)*vec2(2.6)/${SIZE}.;vec4 sp=texture2D(uSp,uv);
vec3 gr=mix(mix(${L('#4d5a2c')},${L('#74803c')},b.a),${L('#8f8747')},smoothstep(.5,.85,c.a)*.6);gr*=.55+.75*a.r;
vec3 di=mix(${L('#5e4a33')},${L('#86694a')},b.a)*(.62+.6*a.g);
vec3 fo=mix(${L('#3f3f22')},${L('#5f4a2a')},smoothstep(.3,.7,a.a))*(.5+.5*a.r+.35*a.g);
vec3 as=mix(${L('#4c4d4c')},${L('#626059')},b.a)*(.72+.42*a.b);as*=mix(1.,.45,smoothstep(.22,.05,a.g));as=mix(as,gr*.8,smoothstep(.66,.8,b.a)*.75);
vec3 sa=mix(${L('#b79c6b')},${L('#d3bd8a')},b.a)*(.8+.3*a.b+.06*a.g);
float e=(a.g-.5)*.55+(a.r-.5)*.3;vec3 k=gr;
k=mix(k,fo,smoothstep(.3,.7,sp.a+e));k=mix(k,di,smoothstep(.36,.64,sp.r+e));k=mix(k,sa,smoothstep(.3,.7,sp.b+e*.6));k=mix(k,as,smoothstep(.42,.58,sp.g+e*.35));
k=mix(k,k*vec3(.45,.5,.48),smoothstep(-.12,-.55,vW.y));float pud=uWet*smoothstep(.55,.7,b.a);k*=1.-uWet*.3;
diffuseColor.rgb=k;bmp=a.r*(1.-sp.g)*.7+a.g*.5;`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(roughness,.16,pud*.9);')
  .replace('#include <normal_fragment_maps>',`{vec2 e2=vec2(.035,0.);float hx=texture2D(uDet,(vW.xz+e2.xy)*.16).r-texture2D(uDet,(vW.xz-e2.xy)*.16).r;float hz=texture2D(uDet,(vW.xz+e2.yx)*.16).g-texture2D(uDet,(vW.xz-e2.yx)*.16).g;
normal=normalize(normal+(viewMatrix*vec4(-hx,0.,-hz,0.)).xyz*.45*(1.-pud));}`)};
 const me=new T.Mesh(g,m);me.receiveShadow=true;me.frustumCulled=false;me.userData.follow=follow;
 const wg=new T.PlaneGeometry(SIZE+400,SIZE+400);wg.rotateX(-Math.PI/2);wg.translate(XM,0,ZM);
 const wm=new T.MeshStandardMaterial({roughness:.18,transparent:true});
 wm.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{uH:{value:hTex}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform sampler2D uDet,uH;uniform float uTime;')
  .replace('#include <color_fragment>',`vec2 w=vW.xz;float t=uTime*.02;vec4 a=texture2D(uDet,w*.05+vec2(t,t*.6)),b=texture2D(uDet,w*.09-vec2(t*.8,-t));
vec2 hu=(w+vec2(${HALF}.,${ZH}.))/${SIZE}.;float dep=(hu.x<0.||hu.y<0.||hu.x>1.||hu.y>1.)?1.:texture2D(uH,hu).r;dep=1.-dep;
float wv=(a.a+b.a)*.5;vec3 k=mix(${L('#4f8379')},${L('#1d4652')},smoothstep(.1,.75,dep))*(.8+.4*wv);
float fo=smoothstep(.26+.05*sin(uTime*.9+wv*9.),.14,dep)*smoothstep(.5,.72,wv+.08)+smoothstep(.74,.86,wv)*.16;
k=mix(k,vec3(.75,.82,.8),clamp(fo,0.,1.)*.75);diffuseColor=vec4(k,mix(.55,.96,smoothstep(.1,.5,dep)));`)
  .replace('#include <normal_fragment_maps>',`{float t2=uTime*.02;float x1=texture2D(uDet,vW.xz*.05+vec2(t2+.004,0.)).a-texture2D(uDet,vW.xz*.05+vec2(t2-.004,0.)).a;float z1=texture2D(uDet,vW.xz*.09+vec2(0.,t2+.006)).a-texture2D(uDet,vW.xz*.09+vec2(0.,t2-.006)).a;normal=normalize(normal+(viewMatrix*vec4(x1,0.,z1,0.)).xyz*1.6);}`)};
 const wa=new T.Mesh(wg,wm);wa.position.y=-.5;wa.receiveShadow=true;return[me,wa]}

/* ---------- Renderer, Licht, Tageszeit ---------- */
const SKY=[// Stunde, Sonne, Stärke, Himmel, Boden, HemiStärke, Nebel
 [0,'#86a4e0',1.15,'#4a6594','#222c3a',1.9,'#0c131e'],[4.6,'#86a0d8',1.05,'#4c6590','#222b38',1.85,'#121a26'],[6,'#ff9e62',1.7,'#8a90a8','#3a352c',1.25,'#6d6467'],[8,'#ffdcae',3.1,'#b2c7d8','#5c5238',1.45,'#a9b4b4'],
 [12.5,'#fff0d6',3.7,'#bdd3e4','#6a6042',1.55,'#b4c2c4'],[17,'#ffd49a',3.3,'#b9c4d0','#655739',1.45,'#b5ae9e'],[19.3,'#ff8148',2.1,'#93849c','#40342e',1.25,'#7b5f5b'],[20.8,'#8f90d0',1.05,'#525f90','#242838',1.75,'#232840'],[24,'#86a4e0',1.15,'#4a6594','#222c3a',1.9,'#0c131e']];
export function initGfx(canvas){
 U.uDet.value=detailTex();for(const k of['std','fol','wall','roof','chr'])MAT[k]=makeMat(k);
 const r=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.02;
 const sc=new T.Scene();sc.fog=new T.FogExp2(0xffffff,.006);sc.background=new T.Color();
 const cam=new T.PerspectiveCamera(34,1,1,160);
 const sun=new T.DirectionalLight(0xffffff,3);sun.castShadow=true;const c=sun.shadow.camera;c.left=-34;c.right=34;c.top=34;c.bottom=-34;c.near=1;c.far=130;sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;sun.shadow.mapSize.set(2048,2048);
 const hemi=new T.HemisphereLight(0xffffff,0x555555,1.4);sc.add(sun,sun.target,hemi);
 const pts=[];for(let i=0;i<5;i++){const l=new T.PointLight(0xffa24d,0,15,1.6);sc.add(l);pts.push(l)}
 const flash=new T.SpotLight(0xfff0d0,0,26,.5,.55,1.1);sc.add(flash,flash.target);
 const grade=new ShaderPass({uniforms:{tDiffuse:{value:null},uHurt:{value:0},uT:{value:0},uN:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float uHurt,uT,uN;void main(){vec3 c=texture2D(tDiffuse,u).rgb;float l=dot(c,vec3(.3,.59,.11));
c=mix(vec3(l),c,1.08-uHurt*.6);c=mix(c*vec3(.93,1.,1.04),c*vec3(1.05,1.,.93),smoothstep(.15,.75,l));c=(c-.5)*1.06+.5;
vec2 d=u-.5;float v=dot(d,d);c*=1.-v*(.75+uN*.45);c=mix(c,vec3(.42,.03,.02),clamp(v*2.6*uHurt,0.,.8));
c+=(fract(sin(dot(u+fract(uT),vec2(12.9898,78.233)))*43758.5453)-.5)*.022;gl_FragColor=vec4(c,1.);}`});
 const X={r,sc,cam,sun,hemi,pts,flash,grade,comp:null,bloom:null,q:2};
 X.resize=()=>{const w=innerWidth||1280,h=innerHeight||720,pr=Math.min(devicePixelRatio||1,X.q===0?.75:X.q===1?1:1.5);r.setPixelRatio(pr);r.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?46:34;cam.updateProjectionMatrix();X.comp?.setPixelRatio(pr);X.comp?.setSize(w,h)};
 X.setQ=q=>{X.q=q;const ms=[1024,2048,3072][q];sun.shadow.mapSize.set(ms,ms);sun.shadow.map?.dispose();sun.shadow.map=null;X.comp?.dispose();X.comp=null;
  if(q>0){const rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:q>1?4:2});const co=new EffectComposer(r,rt);co.addPass(new RenderPass(sc,cam));X.bloom=new UnrealBloomPass(new T.Vector2(256,256),.42,.55,.92);co.addPass(X.bloom);co.addPass(new OutputPass());co.addPass(grade);X.comp=co}
  X.resize()};
 const c1=new T.Color(),c2=new T.Color();
 X.sky=(h,rain,fog,fx,fz)=>{let i=0;while(SKY[i+1][0]<h)i++;const a=SKY[i],b=SKY[i+1],t=(h-a[0])/(b[0]-a[0]);const mc=(k,o)=>o.copy(c1.set(a[k])).lerp(c2.set(b[k]),t);
  mc(1,sun.color);sun.intensity=lerp(a[2],b[2],t)*(1-rain*.62);mc(3,hemi.color);mc(4,hemi.groundColor);hemi.intensity=lerp(a[5],b[5],t)*(1-rain*.12);mc(6,sc.fog.color);sc.background.copy(sc.fog.color);sc.fog.density=.004+rain*.007+fog*.028;
  const day=h>5.3&&h<20.2,k=day?(h-5.3)/14.9:((h+24-20.2)%24)/9.1,ang=lerp(-1.02,1.02,k),dx=Math.sin(ang)*-1,dy=Math.max(.5,Math.cos(ang)),dz=.42;
  const tx=136/sun.shadow.mapSize.x,sx=Math.round(fx/tx)*tx,sz=Math.round(fz/tx)*tx;sun.target.position.set(sx,0,sz);sun.position.set(sx+dx*48,dy*58,sz+dz*48);
  X.night=smooth(19.6,21,h)+1-smooth(4.8,6.4,h);grade.uniforms.uN.value=X.night;if(X.bloom)X.bloom.strength=.28+X.night*.35};
 X.render=()=>{X.comp?X.comp.render():r.render(sc,cam)};
 addEventListener('resize',X.resize);addEventListener('orientationchange',()=>{for(const t of[120,400,900])setTimeout(X.resize,t)});return X}
/* Instanz-Pool: wächst bei Bedarf */
export class Pool{constructor(sc,geo,mat,cap=16,shadow=true){this.sc=sc;this.g=geo;this.m=mat;this.sh=shadow;this.n=0;this.mk(cap)}
 mk(cap){const o=this.me;this.cap=cap;const g=this.g.clone();const t=new T.InstancedBufferAttribute(new Float32Array(cap*4),4);t.setUsage(T.DynamicDrawUsage);g.setAttribute('aTint',t);
  const me=new T.InstancedMesh(g,this.m,cap);me.instanceMatrix.setUsage(T.DynamicDrawUsage);me.frustumCulled=false;me.castShadow=this.sh;me.receiveShadow=true;me.count=0;
  if(o){me.instanceMatrix.array.set(o.instanceMatrix.array);t.array.set(this.t.array);this.sc.remove(o);o.geometry.dispose();o.dispose()}this.t=t;this.me=me;this.sc.add(me)}
 begin(){this.n=0}
 push(m,r=1,g=1,b=1,f=0){if(this.n>=this.cap)this.mk(this.cap*2);const i=this.n++;m.toArray(this.me.instanceMatrix.array,i*16);const a=this.t.array;a[i*4]=r;a[i*4+1]=g;a[i*4+2]=b;a[i*4+3]=f;return i}
 end(){this.me.count=this.n;this.me.visible=this.n>0;if(this.n){this.me.instanceMatrix.needsUpdate=true;this.t.needsUpdate=true}}}
