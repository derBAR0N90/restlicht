// Karte: x von -HALF bis SIZE-HALF, z von -ZH bis SIZE-ZH. Der Startstrand liegt im Südosten, die Hauptstadt im Nordwesten. XM/ZM: Mitte
export const SIZE=2432,HALF=1824,ZH=2240,XM=HALF*-1+SIZE/2,ZM=SIZE/2-ZH;
export const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
export const smooth=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
export const hyp=(x,z)=>Math.sqrt(x*x+z*z);
export function rng(s){s=s>>>0||1;const f=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 f.r=(a,b)=>a+(b-a)*f();f.i=(a,b)=>Math.floor(a+(b-a+1)*f());f.pick=a=>a[Math.floor(f()*a.length)];return f}
export const R=rng((Math.random()*1e9)|0);
export const hash=(x,y,s=0)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s,1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
export function vnoise(x,y,s=0,per=0){let xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;xf=xf*xf*(3-2*xf);yf=yf*yf*(3-2*yf);
 let x1=xi+1,y1=yi+1;if(per){const m=v=>((v%per)+per)%per;xi=m(xi);x1=m(x1);yi=m(yi);y1=m(y1)}
 return lerp(lerp(hash(xi,yi,s),hash(x1,yi,s),xf),lerp(hash(xi,y1,s),hash(x1,y1,s),xf),yf)}
export function fbm(x,y,o=4,s=0,per=0){let a=.5,v=0,t=0;for(let i=0;i<o;i++){v+=a*vnoise(x,y,s+i,per);t+=a;a*=.5;x*=2;y*=2;per*=2}return v/t}
// Gefahr und Beute steigen vom Strand (0) zur Hauptstadt im Nordwesten (1)
export const zone=(x,z)=>clamp((SIZE-HALF-x+SIZE-ZH-z)/SIZE/2);
export const angDiff=(a,b)=>{let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d};
export const angLerp=(a,b,t)=>a+angDiff(a,b)*clamp(t);
// Gemeinsamer Zustand: Systeme greifen hierüber aufeinander zu
export const G={time:0,dt:0,paused:true};
