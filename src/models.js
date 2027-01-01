import {Geo} from './gfx.js';import {SH,addO,WEAR as WEARM} from './shapes.js';import {ITEM} from './defs.js';
const PI=Math.PI,H=PI/2;
// Palette
const W1='#8a6238',W2='#6e4c2b',W3='#a97f4e',WD='#4c3520',ST='#85857c',ST2='#6b6a63',ME='#7d8486',ME2='#565c5f',MD='#33373a',RU='#8a4a2a',RU2='#6b3820',WH='#d9d4c4',BK='#232425',RD='#a83a2c',YE='#d6a531',BL='#3f6785',GN='#4f6b3a',OL='#5a5f3a',CL='#b8a988',GL='#7fa3a6';
const LEAF=['#5d7a2e','#6f8c36','#4b6828','#82993f'],LEAF2=['#8f9a3a','#a8a544','#76873a'],PINE=['#3d5b36','#4a6b3e','#2f4a2f'],AUT=['#b3752c','#c08d35','#8f6a2b'];
const planks=(b,w,h,d,n,c,x,y,z,o={})=>{for(let i=0;i<n;i++)b.box(w/n-.015,h*(1-(b.r()*.0)),d,c,x-w/2+w/n*(i+.5),y,z+(b.r()-.5)*.012,{jit:.22,b:.012,...o})};
const wheel=(b,x,y,z,r=.36,w=.24)=>{b.cyl(r,r,w,BK,x,y-w/2,z,{rz:H,n:12});b.cyl(r*.55,r*.55,w+.03,ME,x,y-(w+.03)/2,z,{rz:H,n:8,metal:1})};
const O={},I={};
/* ----- Natur ----- */
O.oak=b=>{b.aoH=2.4;b.cyl(.2,.36,2.2,W2,0,0,0,{n:7,rz:.05,jit:0});for(let i=0;i<4;i++){const a=i*1.6;b.cyl(.06,.13,1.5,W2,Math.cos(a)*.45,1.8,Math.sin(a)*.45,{n:5,rz:-Math.cos(a)*.7,rx:Math.sin(a)*.7})}
 for(let i=0;i<5;i++)b.box(.12,.14,.5,W2,Math.cos(i*1.25)*.34,-.02,Math.sin(i*1.25)*.34,{ry:-i*1.25+H,b:.03});
 const L=[[0,3.9,0,1.5],[1,3.3,.3,1.05],[-.95,3.4,.4,1.1],[.1,3.2,-1,1.05],[.1,3,1,.9]];for(const[x,y,z,r]of L){b.ico(r*.8,'#36481d',x,y,z,{sy:.8,sway:.8,rough:.3});b.leaves(x,y,z,r,r*.82,r,190,.46,LEAF)}};
O.birch=b=>{b.aoH=2;b.cyl(.09,.16,3.6,'#cfcbbb',0,0,0,{n:7,rz:.04});for(let i=0;i<9;i++)b.box(.15,.05,.06,'#2f2d2a',(b.r()-.5)*.1,.4+i*.36,.11+(b.r()-.5)*.03,{ry:b.r()*.8,b:0});
 for(const[x,y,z,r]of[[0,4.3,0,.95],[.5,3.5,.2,.75],[-.5,3.3,-.2,.75],[0,2.9,.5,.6]]){b.ico(r*.7,'#5b6426',x,y,z,{sy:1.1,sway:.9});b.leaves(x,y,z,r,r*1.15,r,120,.32,LEAF2,1.3)}};
O.pine=b=>{b.aoH=2.5;b.cyl(.1,.26,2,W2,0,0,0,{n:7});for(let i=0;i<6;i++){const y=1.1+i*.72,r=1.65-i*.25;b.add(new b.K(r*.82,1.25,9,1,true),'#26391f',0,y+.55,0,{ry:i,sway:.3});
  b.leaves(0,y+.28,0,r,.34,r,95-i*8,.5,PINE,.4)}b.add(new b.K(.3,.9,7),'#3d5b36',0,5.55,0,{sway:.4})};
O.deadtree=b=>{b.aoH=2;b.cyl(.09,.25,3,'#71675a',0,0,0,{n:6,rz:.07});for(let i=0;i<7;i++){const a=i*2.1,y=1.3+i*.26;b.cyl(.02,.06,1.1,'#7b7163',Math.cos(a)*.42-.1,y,Math.sin(a)*.42,{n:4,rz:-Math.cos(a)*1,rx:Math.sin(a)*1})}};
O.bush=b=>{for(const[x,z,r]of[[0,0,.62],[.45,.2,.42],[-.4,.15,.45]]){b.ico(r*.75,'#36481d',x,r*.7,z,{sway:.6});b.leaves(x,r*.8,z,r,r*.85,r,95,.27,LEAF,1)}};
O.berry=b=>{O.bush(b);for(let i=0;i<22;i++){const a=b.r()*6.3,u=b.r();b.sph(.05,'#c22f3d',Math.cos(a)*.68*(1-u*.4),.4+u*.75,Math.sin(a)*.62*(1-u*.4),{n:5,m:4,sway:.8})}};
O.reed=b=>{for(let i=0;i<30;i++){const a=b.r()*6.3,r=b.r()*.5;b.blade(Math.cos(a)*r,Math.sin(a)*r,.8+b.r()*.7,.045,b.r()<.4?'#a59a4c':'#7f8a3b',(b.r()-.5)*.6,b.r()*3)}for(let i=0;i<4;i++){const x=(b.r()-.5)*.6,z=(b.r()-.5)*.6;b.cyl(.035,.035,.22,'#5b3a22',x,1.2,z,{n:5,sway:1})}};
O.rock=b=>{b.ico(.85,ST,0,.42,0,{sy:.72,det:2,rough:.42});b.ico(.45,ST2,.75,.2,.35,{sy:.7,rough:.4});b.leaves(-.2,.95,-.1,.5,.08,.4,40,.16,['#66743a','#59682f'],0)};
O.boulder=b=>{b.aoH=2;b.ico(1.7,ST,0,.9,0,{sy:.85,det:2,rough:.45});b.ico(1,ST2,1.3,.5,.6,{sy:.8,det:2,rough:.4});b.ico(.7,ST,-1.3,.3,.7,{rough:.4});b.leaves(-.2,2.2,-.1,.9,.12,.8,90,.22,['#66743a','#59682f'],0)};
O.stones=b=>{for(let i=0;i<4;i++)b.ico(.13+b.r()*.07,ST,(b.r()-.5)*.5,.07,(b.r()-.5)*.5,{sy:.7,det:0})};
O.sticks=b=>{for(let i=0;i<4;i++)b.cyl(.025,.04,.8+b.r()*.4,W2,(b.r()-.5)*.25,-.35,(b.r()-.5)*.25,{rx:H,ry:0,rz:b.r()*3,n:5})};
O.sticks=b=>{for(let i=0;i<4;i++)b.box(.9,.06,.06,i%2?W2:W1,(b.r()-.5)*.2,.01+i*.03,(b.r()-.5)*.3,{ry:b.r()*3,b:0})};
O.mushroom=b=>{for(const[x,z,s]of[[0,0,1],[.16,.1,.7],[-.13,.13,.6]]){b.cyl(.04*s,.05*s,.16*s,'#e0d6c0',x,0,z,{n:7});b.add(new b.S(.12*s,9,5,0,6.3,0,1.6),'#a5552f',x,.13*s,z)}};
O.stump=b=>{b.cyl(.34,.42,.45,W2,0,0,0,{n:9});b.cyl(.3,.3,.02,W3,0,.45,0,{n:9});b.cyl(.15,.15,.025,W1,0,.45,0,{n:9})};
O.log=b=>{b.cyl(.27,.31,2.4,W2,0,-.93,0,{rz:H,n:9});b.cyl(.23,.23,2.44,W3,0,-.95,0,{rz:H,n:9});b.leaves(0,.5,0,.9,.06,.2,40,.14,['#66743a'],0)};
O.crop=b=>{for(let i=0;i<3;i++){const x=(i-1)*.3,z=(b.r()-.5)*.2;b.cyl(.025,.035,1.5,'#7c8a3c',x,0,z,{n:5,sway:.6});for(let k=0;k<6;k++)b.blade(x,z,.5+k*.22,.05,'#8b9a42',.5*(k%2?1:-1),k);b.cyl(.05,.06,.26,YE,x+.06,.85,z+.04,{n:6,rz:-.3,sway:.6})}};
/* ----- Straße & Draußen ----- */
O.fence=b=>{for(const x of[-.95,.95])b.box(.12,1.15,.12,WD,x,0,0);for(const y of[.35,.8])b.box(2,.14,.05,W1,0,y,.06,{jit:.2,rz:(b.r()-.5)*.03});for(let i=0;i<6;i++)b.box(.2,1.02+b.r()*.1,.035,W1,-.78+i*.31,.08,.1,{jit:.25,rz:(b.r()-.5)*.05,b:0})};
O.mfence=b=>{for(const x of[-1,1])b.cyl(.045,.045,2.3,ME,x,0,0,{n:6,metal:1});for(const y of[.1,2.15])b.box(2,.05,.04,ME,0,y,0,{metal:1});for(let i=0;i<9;i++){b.box(.022,2.9,.015,ME2,-.8+i*.2,-.32,0,{rz:.78,metal:1,b:0,sy:.62});b.box(.022,2.9,.015,ME2,-.8+i*.2,-.32,0,{rz:-.78,metal:1,b:0,sy:.62})}for(let i=0;i<8;i++)b.tor(.12,.012,ME,-.88+i*.25,2.38,0,{ry:.5,n:7})};
const car=(b,o={})=>{b.aoH=.8;const t={tint:1,metal:1,jit:.02};b.box(1.8,.55,4.2,'#e8e8e8',0,.36,0,{b:.12,...t});b.box(1.55,.5,2.1,MD,0,.88,-.25,{b:.16,metal:1});b.box(1.5,.08,1.75,'#e8e8e8',0,1.36,-.28,{b:.03,...t});
 for(const x of[-.74,.74])for(const z of[.72,-1.2,-.2])b.box(.07,.52,.09,'#dcdcdc',x,.88,z,{rx:z>.5?-.35:z<-1?.3:0,...t});
 b.box(1.66,.2,.12,MD,0,.42,2.1);b.box(1.66,.2,.12,MD,0,.42,-2.1);b.box(.9,.16,.06,BK,0,.62,2.11);for(const x of[-.66,.66]){b.box(.3,.15,.06,WH,x,.66,2.1);b.box(.26,.13,.06,RD,x,.68,-2.1);wheel(b,x*1.24,.34,1.3);if(!(o.w&&x>0))wheel(b,x*1.24,.34,-1.3)}
 b.box(1.2,.03,.8,RU,.1,.9,1.5,{jit:0,b:0});b.box(.04,.25,.7,RU,.91,.45,-.5,{b:0});b.box(.04,.2,.5,RU2,-.91,.4,.6,{b:0})};
O.car=b=>car(b);O.carwreck=b=>{b.aoH=.8;b.box(1.8,.5,4.1,RU,0,.2,0,{b:.12});b.box(1.5,.45,2,BK,0,.68,-.25,{b:.12});b.box(1.45,.06,1.6,RU2,0,1.1,-.3,{rz:.07});b.box(1.5,.05,1.2,RU2,0,.95,1.7,{rx:-.5});b.box(.8,.3,.6,MD,0,.6,1.35);for(const x of[-.8,.8])b.cyl(.28,.28,.15,ME2,x,.15,1.3,{rz:H,metal:1})};
O.van=b=>{b.aoH=1;const t={tint:1,metal:1,jit:.02};b.box(2.1,1.7,3.7,'#e8e8e8',0,.5,-.8,{b:.1,...t});b.box(2,1,1.5,'#e8e8e8',0,.5,1.75,{b:.14,...t});b.box(1.8,.62,1,MD,0,1.45,1.4,{b:.12,rx:-.2,metal:1});b.box(2.14,.3,2.6,RU,0,.7,-.9,{b:0});b.box(1.9,.2,.12,MD,0,.45,2.5);for(const x of[-.75,.75]){b.box(.3,.2,.06,WH,x,.85,2.5);wheel(b,x*1.3,.4,1.6,.4);wheel(b,x*1.3,.4,-1.8,.4)}};
O.truck=b=>{b.aoH=1.2;const t={tint:1,metal:1,jit:.02};b.box(2.3,.3,7,MD,0,.6,0);b.box(2.3,1.9,1.8,'#dcdcdc',0,.8,2.6,{b:.14,...t});b.box(2.1,.7,.1,BK,0,1.75,3.5,{metal:1});b.box(2.1,.4,.12,ME2,0,.9,3.52,{metal:1});for(let i=0;i<6;i++)b.tor(1.15,.05,OL,0,1.55,-2.9+i*.88,{arc:PI});b.box(2.35,1.0,4.6,OL,0,.9,-.75,{b:.05});b.add(new b.C(1.18,1.18,4.6,12,1,false,-H,PI),'#6b6f47',0,1.65,-.75,{rx:H,ry:0,rz:0,sy:1});for(const x of[-1.05,1.05])for(const z of[2.4,-1,-2.3])wheel(b,x,.5,z,.5,.32)};
O.lamp=b=>{b.aoH=2;b.cyl(.14,.18,.4,ME2,0,0,0,{n:8});b.cyl(.06,.09,5,ME2,0,0,0,{n:7,metal:1});b.box(.08,.08,1.4,ME2,0,4.95,.6,{metal:1});b.box(.26,.1,.6,MD,0,4.9,1.3);b.box(.2,.03,.5,WH,0,4.87,1.3)};
O.pole=b=>{b.aoH=2;b.cyl(.11,.17,6.2,WD,0,0,0,{n:7});b.box(1.9,.13,.13,WD,0,5.4,0);b.box(1.4,.13,.13,WD,0,4.8,0);for(const x of[-.8,-.3,.3,.8])b.cyl(.05,.05,.14,GL,x,5.53,0,{n:6})};
O.sign=b=>{b.cyl(.05,.05,2.3,ME,0,0,0,{n:6,metal:1});b.box(1.3,.5,.05,'#d9b93a',0,1.65,.05);b.box(1.2,.03,.06,BK,0,1.72,.055,{b:0});b.box(.7,.08,.06,BK,-.1,1.88,.055,{b:0});b.box(.2,.18,.06,BK,.45,1.83,.055,{b:0})};
O.mailbox=b=>{b.box(.08,1,.08,WD);b.box(.28,.26,.5,BL,0,1,0,{metal:1});b.box(.03,.18,.05,RD,.17,1.15,0)};
O.trash=b=>{b.cyl(.3,.26,.8,ME2,0,0,0,{n:10,metal:1});b.cyl(.33,.33,.07,ME,0,.8,0,{n:10,metal:1});b.box(.18,.05,.04,MD,0,.87,0);for(const y of[.2,.5])b.tor(.29,.015,ME,0,y,0,{rx:H,n:10})};
O.dumpster=b=>{b.box(1.9,1,1.05,'#48694c',0,.15,0,{b:.05,metal:1});b.box(1.95,.08,.55,'#35503a',0,1.15,-.25,{rx:-.1});b.box(1.95,.08,.55,'#35503a',0,1.18,.28,{rx:.12});for(let i=0;i<4;i++)b.box(.07,.9,.05,'#3b573f',-.7+i*.47,.2,.54);b.box(.8,.3,.03,RU,.3,.2,.54,{b:0})};
O.bench=b=>{for(const x of[-.7,.7]){b.box(.08,.45,.45,ME2,x,0,0);b.box(.08,.5,.07,ME2,x,.45,-.22,{rx:-.15})}for(let i=0;i<3;i++)b.box(1.8,.05,.13,W1,0,.45,-.15+i*.16);for(let i=0;i<2;i++)b.box(1.8,.14,.05,W1,0,.6+i*.19,-.26-i*.03,{rx:-.15})};
O.barrel=b=>{b.cyl(.31,.31,.92,'#e0e0e0',0,0,0,{n:12,tint:1,metal:1});for(const y of[.02,.3,.6,.88])b.tor(.315,.02,MD,0,y,0,{rx:H,n:12});b.cyl(.27,.27,.02,RU,0,.92,0,{n:12})};
O.crate=b=>{b.box(.9,.8,.9,W2,0,.02,0,{b:.01});for(const s of[-1,1]){for(let i=0;i<4;i++){b.box(.9,.18,.04,W1,0,.03+i*.2,s*.46,{jit:.2,b:0});b.box(.04,.18,.9,W1,s*.46,.03+i*.2,0,{jit:.2,b:0})}for(const t of[-1,1])b.box(.1,.86,.1,W3,s*.44,0,t*.44)}planks(b,.96,.05,.96,5,W1,0,.82,0)};
O.pallet=b=>{for(const x of[-.5,0,.5])b.box(.1,.1,1.1,W2,x,0,0);for(let i=0;i<6;i++)b.box(1.2,.03,.14,W1,0,.1,-.47+i*.19,{jit:.25});for(let i=0;i<3;i++)b.box(.9,.16,.35,W3,0,.14+i*.17,-.2+b.r()*.1,{jit:.2,ry:(b.r()-.5)*.1})};
O.tires=b=>{for(let i=0;i<3;i++)b.tor(.3,.13,BK,(b.r()-.5)*.1,.13+i*.23,(b.r()-.5)*.1,{rx:H,n:14});b.tor(.3,.13,'#2b2c2d',.62,.13,.2,{rx:H})};
O.hydrant=b=>{b.cyl(.13,.16,.6,RD,0,0,0,{n:9,metal:1});b.sph(.14,RD,0,.62,0);b.cyl(.06,.06,.42,RD,0,.2,0,{rz:H,n:7});b.cyl(.2,.2,.06,RD,0,0,0,{n:9})};
O.barrier=b=>{b.box(2,.35,.6,'#aaa79a',0,0,0,{b:.05});b.box(2,.55,.3,'#aaa79a',0,.3,0,{b:.06});b.box(.5,.16,.32,YE,-.5,.55,0,{b:0});b.box(.5,.16,.32,YE,.5,.55,0,{b:0})};
O.sandbag=b=>{for(let y=0;y<3;y++)for(let i=0;i<(y%2?3:4);i++)b.sph(.3,CL,-.78+i*.52+(y%2?.26:0),.13+y*.22,(b.r()-.5)*.06,{sy:.45,sz:.72,n:9,m:6,jit:.16})};
O.tent=b=>{b.aoH=1;const c='#ddd';for(const s of[-1,1])b.box(1.75,.05,2.6,c,s*.62,.68,0,{rz:-s*.86,tint:1,b:0});b.box(2.2,.03,2.5,MD,0,.01,0);b.add(new b.K(1.2,1.3,3,1),'#888',0,.6,-1.2,{sz:.06,tint:1});b.cyl(.03,.03,2.8,ME,0,-.05,1.32,{n:5,sy:.5});for(const s of[-1,1])b.box(.03,.03,.9,WH,s*1.3,.1,1.1,{ry:s*.6})};
O.miltent=b=>{b.aoH=1.3;b.box(4,1.5,5.6,OL,0,0,0,{b:.06});for(const s of[-1,1])b.box(2.35,.08,5.9,'#6b6f47',s*1.02,1.8,0,{rz:-s*.42,b:0});b.box(3.6,.7,5.55,OL,0,1.45,0,{b:.3});b.box(1.3,1.45,.06,'#26281b',0,0,2.81,{b:0});b.box(.9,.9,.04,WH,1.4,.4,2.82,{b:0});b.box(.6,.16,.05,RD,1.4,.77,2.83,{b:0});b.box(.16,.6,.05,RD,1.4,.55,2.83,{b:0})};
O.milcrate=b=>{b.box(1.2,.5,.65,OL,0,.04,0,{b:.03});b.box(1.24,.14,.69,'#4c5131',0,.5,0,{b:.03});for(const x of[-.4,.4])b.box(.08,.64,.72,MD,x,.02,0);b.box(.3,.1,.02,WH,0,.25,.33,{b:0})};
O.tower=b=>{b.aoH=2;for(const x of[-1,1])for(const z of[-1,1])b.box(.18,4,.18,WD,x,0,z);for(let i=0;i<2;i++)for(const s of[-1,1]){b.box(.1,2.8,.08,W2,0,.1+i*1.7,s*1.02,{rz:s*.8*(i?-1:1)});b.box(.08,2.8,.1,W2,s*1.02,.1+i*1.7,0,{rx:s*.8*(i?-1:1)})}planks(b,2.6,.12,2.6,8,W1,0,3.5,0);for(const s of[-1,1]){b.box(2.6,.8,.08,W1,0,3.6,s*1.26);b.box(.08,.8,2.6,W1,s*1.26,3.6,0)}for(const x of[-1.2,1.2])for(const z of[-1.2,1.2])b.box(.1,1.9,.1,WD,x,3.6,z);b.box(3,.1,1.7,ME2,0,5.6,-.72,{rx:-.25});b.box(3,.1,1.7,ME2,0,5.6,.72,{rx:.25})};
O.hay=b=>{b.cyl(.75,.75,1.2,'#c4a044',0,.15,0,{rz:H,n:16});for(let i=0;i<4;i++)b.tor(.76,.012,'#8f7430',-.4+i*.27,.75,0,{ry:H,n:16});b.leaves(0,.75,0,.65,.78,.8,90,.22,['#d4b455','#b8953c'],.2)};
O.well=b=>{b.cyl(.85,.9,.8,ST,0,0,0,{n:12});b.cyl(.65,.65,.02,'#1d3a42',0,.8,0,{n:12});for(let i=0;i<12;i++)b.box(.4,.2,.28,ST2,Math.cos(i*.524)*.8,.72,Math.sin(i*.524)*.8,{ry:-i*.524+H,jit:.2});for(const x of[-.85,.85])b.box(.12,2,.12,WD,x,0,0);b.cyl(.06,.06,1.7,W2,0,.95,0,{rz:H,n:6});for(const s of[-1,1])b.box(2.1,.07,.8,W2,0,2,s*.33,{rx:s*.55});b.cyl(.14,.11,.25,W1,.1,1.2,0,{n:8});b.cyl(.012,.012,.4,CL,.1,1.45,0,{n:4})};
O.scarecrow=b=>{b.box(.08,1.9,.08,WD);b.box(1.5,.07,.07,WD,0,1.3,0);b.box(.5,.65,.25,RD,0,.85,0);b.box(1.2,.18,.18,RD,0,1.25,0);b.sph(.2,CL,0,1.7,0);b.cyl(.34,.34,.03,W3,0,1.83,0);b.cyl(.12,.2,.22,W3,0,1.85,0);b.leaves(0,.8,0,.3,.1,.2,20,.25,['#d4b455'])};
O.pump=b=>{b.box(1,.15,.7,'#aaa79a');b.box(.7,1.5,.45,'#d8d5c8',0,.15,0,{metal:1});b.box(.72,.3,.47,RD,0,1.35,0);b.box(.45,.3,.03,BK,0,.95,.24);b.box(.12,.3,.12,BK,.42,.8,0);b.tor(.25,.025,BK,.42,.65,.05,{ry:.4})};
O.canopy=b=>{b.aoH=3;for(const x of[-4,4])b.box(.35,4,.35,'#d8d5c8',x,0,0);b.box(12,.6,6,'#d8d5c8',0,4,0,{b:.08});b.box(12.1,.22,6.1,RD,0,4.18,0,{b:.05})};
O.container=b=>{b.aoH=1.2;b.box(2.4,2.5,6,'#e2e2e2',0,.08,0,{tint:1,metal:1,b:.03});for(let i=0;i<17;i++)for(const s of[-1,1])b.box(.05,2.2,.18,'#c4c4c4',s*1.21,.22,-2.75+i*.345,{tint:1,b:0});for(let i=0;i<4;i++)b.cyl(.025,.025,2.3,ME,-.85+i*.55,.2,3.04,{n:5,metal:1});b.box(.6,.9,.02,RU,.5,.4,3.02,{b:0});b.box(.02,.6,1.4,RU2,1.24,.3,1,{b:0})};
O.boat=b=>{for(const s of[-1,1]){b.box(.09,.75,3.6,'#5d7f8c',s*.75,.1,-.3,{rz:-s*.22});b.box(.09,.7,1.6,'#5d7f8c',s*.42,.12,2,{ry:-s*.52,rz:-s*.2})}b.box(1.4,.1,4,W2,0,.08,0);b.box(1.5,.7,.1,'#4d6b77',0,.1,-2.1);for(const z of[-1.2,0,1.1])b.box(1.5,.07,.32,W1,0,.5,z);b.box(.1,.06,2.4,W3,.3,.6,-.2,{ry:.3})};
O.radiotower=b=>{b.aoH=2;const h=15;for(let i=0;i<4;i++){const sx=i%2?1:-1,sz=i>1?1:-1;b.box(.16,h+.3,.16,'#b7bab5',sx*.8,0,sz*.8,{rz:sx*.075,rx:-sz*.075,metal:1})}for(let i=0;i<9;i++){const y=i*1.6,w=2.6-i*.24;for(const s of[-1,1]){b.box(w,.07,.07,i%2?RD:WH,0,y+1.4,s*w/2*.92);b.box(.07,.07,w,i%2?RD:WH,s*w/2*.92,y+1.4,0);b.box(.06,Math.hypot(w,1.6),.05,ME,0,y,s*w/2,{rz:s*(i%2?1:-1)*Math.atan2(w,1.6)})}}b.cyl(.04,.05,3.5,RD,0,h,0,{n:6});b.sph(.16,RD,0,h+3.5,0,{glow:3});b.cyl(.9,.2,.35,WH,.9,8,.5,{rx:H,n:12});b.cyl(.7,.2,.3,WH,-.8,10,.5,{rx:H,n:12})};
O.radiopanel=b=>{b.box(1.4,1.5,.6,ME2,0,.1,0,{metal:1});b.box(1.5,.1,.7,MD);b.box(1.2,.5,.04,'#1c2a22',0,.95,.31);for(let i=0;i<5;i++)b.box(.08,.08,.04,i%2?RD:'#5fbf6a',-.4+i*.2,.75,.31,{glow:1.6,b:0});for(let i=0;i<3;i++)b.cyl(.06,.06,.06,BK,-.35+i*.35,.45,.3,{rx:H});b.cyl(.02,.02,1.4,ME,.6,1.6,0,{n:5});b.box(.9,.06,.05,'#7fd6a0',0,1.2,.33,{glow:1.3,b:0})};
O.radarpanel=b=>{b.box(1.4,.95,.62,OL,0,.02,0,{b:.05});b.box(1.3,.06,.5,ME2,0,.97,.04,{rx:.25});b.box(.6,.44,.06,'#12241a',-.3,1.02,-.16,{rx:-.2});b.cyl(.15,.15,.02,'#5fdc8a',-.3,1.24,-.12,{rx:H,glow:1.3});for(let i=0;i<4;i++)b.box(.08,.05,.08,i%2?RD:YE,.2+i*.12,1.02,.1,{glow:1.2,b:0});b.cyl(.05,.06,1.9,ME,.5,.9,-.2,{metal:1});b.cyl(.55,.12,.22,'#cfcabb',.5,2.62,-.1,{rx:1.1});b.cyl(.02,.02,.5,ME,.5,2.75,.1,{rx:1.1})};
O.questbox=b=>{b.box(.8,.45,.5,'#c25b2c',0,.02,0,{b:.05});b.box(.84,.12,.54,'#a44a22',0,.45,0,{b:.04});b.box(.3,.06,.06,BK,0,.58,0);b.box(.14,.12,.04,YE,0,.38,.26);b.box(.4,.04,.02,'#ffd98a',0,.2,.255,{glow:2,b:0})};
O.bag=b=>{b.box(.55,.62,.35,'#6b5a3a',0,0,0,{b:.12,rx:-.3});b.box(.42,.25,.12,'#57482d',0,.08,.24,{rx:-.3});b.box(.5,.1,.38,'#44381f',0,.5,-.08,{rx:-.3})};
O.railing=b=>{for(const x of[-.9,.9])b.box(.14,1,.14,'#8d8a7e',x,0,0);for(const y of[.45,.85])b.box(2,.1,.08,ME,0,y,0,{metal:1})};
/* ----- Hausbau ----- */
const wallT=.22;
O.hw_wall=b=>{b.aoH=1.1;b.box(2.2,2.6,wallT,'#f0ede2',0,0,0,{tint:1,b:0,jit:.03});b.box(2.22,.28,wallT+.05,'#6f6a5f',0,0,0,{b:0});b.box(2.2,.1,wallT+.03,'#8b8576',0,2.52,0,{b:0})};
O.hw_window=b=>{b.aoH=1.1;const t={tint:1,b:0,jit:.03};b.box(2.2,.95,wallT,'#f0ede2',0,0,0,t);b.box(2.2,.45,wallT,'#f0ede2',0,2.15,0,t);for(const s of[-1,1])b.box(.5,1.2,wallT,'#f0ede2',s*.85,.95,0,t);b.box(2.22,.28,wallT+.05,'#6f6a5f',0,0,0,{b:0});b.box(2.2,.1,wallT+.03,'#8b8576',0,2.52,0,{b:0});
 for(const s of[-1,1])b.box(.08,1.2,wallT+.08,WH,s*.6,.95,0);b.box(1.3,.08,wallT+.14,WH,0,.9,0);b.box(1.3,.08,wallT+.08,WH,0,2.1,0);b.box(.05,1.2,.06,WH,0,.95,0);b.box(1.1,1.12,.03,'#40575c',0,.98,0,{metal:1})};
O.hw_arch=b=>{b.aoH=1.1;const t={tint:1,b:0,jit:.03};b.box(2.2,.5,wallT,'#f0ede2',0,2.1,0,t);for(const s of[-1,1]){b.box(.3,2.1,wallT,'#f0ede2',s*.95,0,0,t);b.box(.09,2.1,wallT+.07,W2,s*.77,0,0)}b.box(1.6,.09,wallT+.07,W2,0,2.05,0);b.box(2.2,.1,wallT+.03,'#8b8576',0,2.52,0,{b:0})};
O.hdoor=b=>{b.box(1.46,2.03,.08,'#d8d8d8',.73,.01,0,{tint:1});for(const y of[.2,1.15])b.box(1.1,.7,.1,'#bdbdbd',.73,y,0,{tint:1});b.sph(.05,YE,1.32,1,.08,{metal:1});b.sph(.05,YE,1.32,1,-.08,{metal:1})};
O.hfloor=b=>{b.ao=0;for(let i=0;i<8;i++)b.box(1.99,.05,.24,'#cfcfcf',0,0,-.875+i*.25,{tint:1,jit:.2,b:0})};
O.tfloor=b=>{b.ao=0;for(let i=0;i<4;i++)for(let j=0;j<4;j++)b.box(.485,.05,.485,'#e2e2e2',-.75+i*.5,0,-.75+j*.5,{tint:1,jit:(i+j)%2?.3:.06,b:0})};
/* ----- Innenräume ----- */
O.bed=b=>{b.box(1.1,.3,2.05,W2,0,.08,0);b.box(1.02,.2,1.95,WH,0,.36,0,{b:.07});b.box(1.08,.14,1.35,'#ddd',0,.47,.32,{b:.06,tint:1});b.box(.7,.14,.4,WH,0,.52,-.72,{b:.06});b.box(1.14,.85,.09,WD,0,0,-1.03)};
O.wardrobe=b=>{b.box(1.4,2,.6,W2,0,0,0);for(const s of[-1,1]){b.box(.64,1.8,.05,W1,s*.34,.12,.31);b.sph(.03,YE,s*.08,1,.36,{n:6})}b.box(1.5,.08,.68,WD,0,1.98,0)};
O.table=b=>{planks(b,1.5,.07,.95,4,W1,0,.72,0);for(const x of[-.62,.62])for(const z of[-.36,.36])b.box(.09,.72,.09,W2,x,0,z);b.cyl(.13,.1,.03,WH,.25,.79,.1);b.cyl(.05,.05,.13,BL,-.3,.79,-.1)};
O.chair=b=>{b.box(.46,.06,.46,W1,0,.44,0);for(const x of[-.19,.19]){for(const z of[-.19,.19])b.box(.05,.44,.05,W2,x,0,z);b.box(.05,.55,.05,W2,x,.5,-.2)}b.box(.42,.2,.04,W1,0,.8,-.2)};
O.sofa=b=>{const t={tint:1};b.box(2,.4,.9,'#d0d0d0',0,.08,0,{b:.08,...t});b.box(2,.55,.25,'#d0d0d0',0,.4,-.34,{b:.1,...t});for(const s of[-1,1]){b.box(.24,.62,.9,'#d0d0d0',s*.92,.08,0,{b:.09,...t});b.box(.75,.16,.62,'#e6e6e6',s*.4,.45,.08,{b:.07,...t})}};
O.tv=b=>{b.box(1.4,.45,.45,W2,0,0,0);b.box(.64,.4,.03,W1,-.34,.03,.23);b.box(.64,.4,.03,W1,.34,.03,.23);b.box(.8,.6,.5,'#3b3a36',0,.46,-.02,{b:.05});b.box(.6,.46,.03,'#26332f',-.05,.53,.24,{b:.05,metal:1});b.box(.06,.3,.03,ME,.33,.6,.24)};
O.fridge=b=>{b.box(.75,1.8,.7,'#d9d8cf',0,.03,0,{b:.05,metal:1});b.box(.76,.02,.72,BK,0,1.2,.005,{b:0});b.box(.04,.35,.05,ME,-.28,1.3,.37);b.box(.04,.5,.05,ME,-.28,.6,.37);b.box(.4,.3,.01,RU,.1,.1,.353,{b:0})};
O.stove=b=>{b.box(.75,.88,.65,'#cfcdc4',0,0,0,{metal:1});b.box(.56,.4,.03,BK,0,.2,.33);b.box(.56,.03,.05,ME,0,.66,.35);for(const x of[-.18,.18])for(const z of[-.14,.14])b.cyl(.11,.11,.02,BK,x,.88,z);b.box(.75,.18,.05,'#cfcdc4',0,.88,-.3);b.cyl(.13,.12,.16,ME,.18,.9,-.14,{metal:1})};
O.counter=b=>{b.box(1.2,.85,.6,'#a5b0a2',0,0,0);b.box(1.26,.06,.66,'#5e574d',0,.85,0);for(const s of[-1,1]){b.box(.54,.6,.03,'#b9c4b5',s*.29,.1,.305);b.box(.14,.03,.03,ME,s*.29,.62,.33)}b.box(.5,.02,.4,ME,.25,.905,0,{metal:1,b:0});b.cyl(.02,.02,.28,ME,.25,.9,-.22,{n:5,metal:1})};
O.bookshelf=b=>{b.box(1.3,1.95,.05,WD,0,0,-.17);for(const s of[-1,1])b.box(.06,1.95,.4,W2,s*.65,0,0);const c=[RD,BL,GN,YE,CL,'#6b4a6b'];for(let y=0;y<5;y++){b.box(1.3,.05,.4,W2,0,y*.47,0);if(y<4){let x=-.58;while(x<.5){const w=.05+b.r()*.06,h=.24+b.r()*.12;if(b.r()<.75)b.box(w,h,.26,c[(b.r()*6)|0],x,y*.47+.05,0,{b:0});x+=w+.008}}}};
O.storeshelf=b=>{for(const s of[-1,1])b.box(.05,1.7,.7,ME,s*.95,0,0,{metal:1});b.box(1.9,1.6,.04,'#c9c6ba',0,.05,0);const c=[RD,BL,GN,YE,WH,'#c97b3a'];for(let y=0;y<4;y++){b.box(1.9,.04,.72,'#d5d2c6',0,.08+y*.42,0);for(const s of[-1,1])for(let i=0;i<8;i++)if(b.r()<.42){const k=c[(b.r()*6)|0];b.r()<.5?b.cyl(.07,.07,.2,k,-.8+i*.23,.12+y*.42,s*.2,{n:7}):b.box(.17,.24,.12,k,-.8+i*.23,.12+y*.42,s*.2)}}};
O.medcab=b=>{b.box(.9,1.7,.45,'#e4e6e2',0,.05,0,{metal:1});for(const s of[-1,1])b.box(.4,1.5,.03,'#9fb9bb',s*.215,.15,.225,{metal:1});b.box(.3,.1,.03,RD,0,1.48,.245,{b:0});b.box(.1,.3,.03,RD,0,1.38,.245,{b:0})};
O.locker=b=>{for(let i=0;i<3;i++){const x=(i-1)*.42;b.box(.41,1.9,.5,'#e0e0e0',x,0,0,{tint:1,metal:1});for(let k=0;k<3;k++)b.box(.22,.02,.02,BK,x,1.55+k*.07,.255,{b:0});b.box(.03,.14,.04,ME,x+.13,1,.26)}};
O.desk=b=>{b.box(1.6,.06,.75,W1,0,.72,0);b.box(.45,.72,.7,W2,-.55,0,0);b.box(.06,.72,.7,W2,.77,0,0);for(let i=0;i<3;i++)b.box(.38,.2,.03,W3,-.55,.04+i*.23,.36);b.box(.55,.38,.06,'#3b3a36',.1,.9,-.15);b.box(.47,.3,.02,'#26332f',.1,.94,-.115,{b:0});b.box(.1,.12,.1,'#3b3a36',.1,.78,-.15);b.box(.5,.03,.18,'#55534c',.1,.78,.15);b.box(.2,.4,.4,'#55534c',.58,.78,-.1)};
O.toilet=b=>{b.cyl(.2,.14,.38,WH,0,0,.08,{metal:1});b.cyl(.24,.22,.08,WH,0,.36,.1,{sz:1.2,metal:1});b.box(.46,.45,.2,WH,0,.38,-.24,{metal:1});b.cyl(.16,.16,.02,'#33545c',0,.43,.12,{sz:1.2})};
O.bathtub=b=>{b.box(1.7,.55,.8,WH,0,.04,0,{b:.12,metal:1});b.box(1.45,.02,.56,'#5d6d6a',0,.58,0,{b:0});b.cyl(.025,.025,.3,ME,-.72,.55,0,{n:6,metal:1})};
O.guncab=b=>{b.box(1.2,1.9,.45,MD,0,0,0,{metal:1});b.box(1.05,1.5,.02,'#454b4e',0,.25,.23,{b:0});for(let i=0;i<4;i++){b.box(.05,.9,.05,BK,-.36+i*.24,.6,.26);b.box(.08,.35,.05,W2,-.36+i*.24,.35,.26)}b.box(1.05,.05,.06,ME,0,.95,.28)};
O.machine=b=>{b.box(1.7,1.1,1.1,'#5b7a68',0,0,0,{b:.06,metal:1});b.box(.9,.8,.8,'#4d685a',-.3,1.1,0,{metal:1});b.cyl(.3,.3,.2,ME,.5,1.15,0,{metal:1});b.cyl(.08,.08,.7,ME,.5,1.2,0,{metal:1,n:7});b.box(.35,.45,.05,MD,.5,.5,.56);for(let i=0;i<3;i++)b.box(.06,.06,.03,[RD,YE,GN][i],.4+i*.1,.8,.6,{b:0});b.box(1.8,.08,1.2,YE)};
O.metalshelf=b=>{for(const x of[-.85,.85])for(const z of[-.25,.25])b.box(.05,1.9,.05,ME2,x,0,z,{metal:1});for(let y=0;y<4;y++){b.box(1.75,.04,.55,ME2,0,.15+y*.56,0,{metal:1});for(let i=0;i<4;i++)if(b.r()<.7)b.box(.3,.2+b.r()*.15,.35,[CL,RU,BL,W1][(b.r()*4)|0],-.6+i*.4,.19+y*.56,0,{ry:(b.r()-.5)*.3})}};
O.register=b=>{b.box(1.8,.95,.7,W2);b.box(1.9,.06,.8,'#c9c6ba',0,.95,0);b.box(.4,.22,.4,BK,.4,1,0,{b:.04});b.box(.3,.16,.04,'#26332f',.4,1.22,-.05,{rx:-.4});b.box(.4,.5,.03,RD,-.5,.3,.36)};
O.cbox=b=>{b.box(.6,.45,.5,'#b08a57',0,0,0,{b:.01});b.box(.62,.02,.1,'#d3bd8a',0,.44,0,{b:0});b.box(.4,.35,.4,'#a07b4b',.1,.46,0,{ry:.4,b:.01})};
/* ----- Basisbau (Spieler) ----- */
O.b_wwall=b=>{b.aoH=1;for(let i=0;i<7;i++)b.box(.3,2.4+b.r()*.12,.12,W1,-.92+i*.307,0,(b.r()-.5)*.02,{jit:.22,b:.015});for(const y of[.45,1.75])b.box(2.1,.16,.08,W2,0,y,.1);for(const y of[.45,1.75])b.box(2.1,.16,.08,W2,0,y,-.1);for(const x of[-1,1])b.box(.18,2.6,.24,WD,x,0,0)};
O.b_swall=b=>{b.aoH=1;b.box(2.1,2.45,.24,ST2,0,0,0,{b:0});for(let y=0;y<7;y++)for(let i=0;i<4;i++)b.box(.5,.32,.34,ST,-.78+i*.52+(y%2?.0:.02),.02+y*.35,0,{jit:.3,b:.05,ry:(b.r()-.5)*.04});b.box(2.2,.14,.42,'#98978c',0,2.45,0)};
O.b_mwall=b=>{b.aoH=1;for(const x of[-1,1])b.box(.2,2.65,.26,MD,x,0,0,{metal:1});b.box(2,2.4,.08,ME2,0,.05,0,{metal:1});for(let i=0;i<9;i++)b.box(.1,2.4,.16,ME,-.84+i*.21,.05,0,{metal:1,jit:.12});for(const y of[.4,1.9])b.box(2,.16,.22,MD,0,y,0,{metal:1});b.box(.6,.7,.19,RU,.4,.9,0,{b:0})};
const frame=(b,c,c2)=>{for(const x of[-.92,.92])b.box(.24,2.5,.26,c,x,0,0);b.box(2.1,.34,.26,c2,0,2.2,0)};
O.b_wdoor=b=>frame(b,WD,W2);O.b_mdoor=b=>frame(b,MD,ME2);O.b_sarch=b=>frame(b,ST2,ST);
O.b_wdoorL=b=>{planks(b,1.56,2.15,.08,5,W1,.78,.02,0);for(const y of[.35,1.6])b.box(1.5,.15,.13,W2,.78,y,0);b.box(.05,.2,.18,MD,1.42,1,0)};
O.b_mdoorL=b=>{b.box(1.56,2.15,.1,ME,.78,.02,0,{metal:1});for(const y of[.2,1.2])b.box(1.3,.75,.13,ME2,.78,y,0,{metal:1});b.tor(.13,.025,RD,1.25,1.1,.09,{n:10});b.tor(.13,.025,RD,1.25,1.1,-.09,{n:10})};
O.b_window=b=>{b.aoH=1;for(let i=0;i<7;i++){b.box(.3,1,.12,W1,-.92+i*.307,0,0,{jit:.22,b:.015});b.box(.3,.4,.12,W1,-.92+i*.307,2.05,0,{jit:.22,b:.015})}for(const x of[-1,1])b.box(.18,2.6,.24,WD,x,0,0);b.box(2.1,.12,.26,W2,0,.95,0);b.box(2.1,.12,.26,W2,0,2,0);for(const x of[-.35,.35])b.cyl(.025,.025,1.05,ME,x,1,0,{n:5})};
O.b_floor=b=>{b.ao=0;for(let i=0;i<7;i++)b.box(1.98,.06,.275,W1,0,0,-.855+i*.285,{jit:.24,b:.01})};
O.b_sfloor=b=>{b.ao=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)b.box(.64,.06,.64,ST,-.66+i*.66,0,-.66+j*.66,{jit:.24,b:.02})};
O.b_roof=b=>{b.ao=0;for(let i=0;i<7;i++)b.box(2.06,.07,.3,W2,0,2.62+(i%2)*.02,-.87+i*.29,{jit:.25,b:0});for(const x of[-.8,0,.8])b.box(.1,.1,2,WD,x,2.53,0,{b:0})};
const cut=zc=>v=>{if(v.x>0)v.x=Math.max(-.98,-(v.z+zc))};
const triPl=(b,y,h,c,c2)=>{for(let i=0;i<7;i++){const z=-.855+i*.285;b.box(1.98,h,.275,i%2&&c2?c2:c,0,y,z,{b:0,jit:.24,warp:cut(z)})}};
const TILE='#8a4a34',TILE2='#7a4230';
const tiles=(b,run,rise,y0,z0,w=2.08,o={})=>{const n=Math.round(run/.25),an=Math.atan2(rise,run),l=Math.hypot(run,rise)/n;for(let i=0;i<n;i++){const t=(i+.5)/n;for(let k=0;k<4;k++)b.box(w/4-.01,.06,l*1.25,k%2^i%2?TILE:TILE2,-w/2+w/4*(k+.5),y0+rise*t+(i%2)*.004,z0-run*t,{rx:an+.05,b:0,jit:.2,...o})}};
O.b_tfound=b=>{b.ao=0;b.box(2,.36,2,ST2,0,-.18,0,{b:0,warp:v=>{if(v.x>0)v.x=-v.z}});for(let i=0;i<3;i++){const z=-.65+i*.65;b.box(1.94,.03,.62,ST,0,.165,z,{b:0,jit:.2,warp:v=>{if(v.x>0)v.x=Math.max(-.95,-(v.z+z)-.03)}})}};
O.b_found=b=>{b.ao=0;b.box(2,.36,2,ST2,0,-.18,0,{b:.03});for(let i=0;i<3;i++)for(let j=0;j<3;j++)b.box(.62,.03,.62,ST,-.65+j*.65,.165,-.65+i*.65,{b:0,jit:.22});for(let i=0;i<4;i++)for(const s of[-1,1]){b.box(.47,.2,.06,ST,-.75+i*.5,-.04,s*.99,{b:.02,jit:.25});b.box(.06,.2,.47,ST,s*.99,-.04,-.75+i*.5,{b:.02,jit:.25})}};
O.b_tfloor=b=>{b.ao=0;triPl(b,0,.06,W1)};
O.b_troof=b=>{b.ao=0;triPl(b,2.62,.08,W2);for(const x of[-.85,-.2])b.box(.1,.1,x<-.5?1.8:1.1,WD,x,2.53,x<-.5?-.08:-.43,{b:0})};
O.b_tdeck=b=>{b.ao=0;triPl(b,2.6,.1,W1);b.box(.12,.12,1.9,WD,-.9,2.48,-.02,{b:0});b.box(1.9,.12,.12,WD,-.02,2.48,-.9,{b:0})};
O.b_deck=b=>{b.ao=0;planksZ(b,2.6,.1,W1);for(const x of[-.85,0,.85])b.box(.12,.12,2,WD,x,2.48,0,{b:0})};
const planksZ=(b,y,h,c)=>{for(let i=0;i<7;i++)b.box(1.99,h,.275,c,0,y,-.855+i*.285,{jit:.24,b:.01})};
const railX=(b,x,y,z,ry,l=2)=>{const s=Math.sin(ry),c=Math.cos(ry);b.box(l,.09,.12,W2,x,y+.88,z,{ry});b.box(l,.07,.07,W2,x,y+.14,z,{ry});const n=Math.round(l/.25);for(let i=0;i<n;i++){const t=(i+.5)/n*l-l/2;b.box(.07,.78,.06,W1,x+t*c,y+.14,z-t*s,{ry,jit:.2,b:0})}};
const balc=(b,sd)=>{b.ao=0;planksZ(b,2.6,.1,W1);for(const x of[-.8,.8]){b.box(.12,.14,2,WD,x,2.47,0,{b:0});b.box(.11,1.75,.11,WD,x,1.45,-.35,{rx:.86,b:0})}railX(b,0,2.7,.94,0);if(sd)for(const s of[-1,1])railX(b,s*.94,2.7,0,H);for(const s of[-1,1])b.box(.13,1.05,.13,WD,s*.94,2.7,.94)};
O.b_balcony=b=>balc(b,1);O.b_balcony2=b=>balc(b,0);
O.b_rail=b=>{b.ao=0;railX(b,0,0,0,0);for(const s of[-1,1])b.box(.12,1.05,.12,WD,s*.96,0,0)};
O.b_pillar=b=>{b.aoH=1;b.box(.2,2.5,.2,WD,0,0,0);b.box(.36,.12,.36,ST2,0,0,0);for(const s of[-1,1]){b.box(.09,.7,.09,W2,s*.24,1.93,0,{rz:-s*.75});b.box(.09,.7,.09,W2,0,1.93,s*.24,{rx:s*.75})}};
O.b_stairs=b=>{b.ao=0;const an=-Math.atan2(2.7,4),L=Math.hypot(4,2.7);for(let i=0;i<10;i++)b.box(1.56,.08,.46,W1,0,(i+1)*.27-.08,-1.8+i*.4,{jit:.2});for(const s of[-1,1]){b.box(.1,.26,L,W2,s*.82,1.1,0,{rx:an});b.box(.08,.08,L*.75,W2,s*.82,2.44,.5,{rx:an});for(let i=1;i<5;i++)b.box(.08,.95,.08,WD,s*.82,.25+i*.6,-1.7+i*.85);b.box(.13,2.45,.13,WD,s*.82,0,1.85);b.box(.11,1.2,.11,WD,s*.82,0,.1)}};
O.b_cstairs=b=>{b.ao=0;const R=1.94,e=a=>{const c=Math.cos(a),s=Math.sin(a),l=R/Math.max(c,s);return[.97-c*l,-.97+s*l]};for(let i=0;i<10;i++){const a=i*H/10,z=a+H/10,y=(i+.7)*.27;b.prism([[.97,-.97],e(a),e(z)],.07,W1,y-.07,{jit:.2});const q=e(z+.0);b.prism([[.97,-.97],e(a+.012),q],Math.min(.27,y-.07),W2,Math.max(0,y-.34),{jit:.1})}
 for(let i=0;i<7;i++)b.box(.05,2.3,.262,W1,.93,0,-.8+i*.275,{jit:.2,b:.01});b.box(.16,2.55,.16,WD,.89,0,-.89);b.box(.12,1.2,.12,WD,-.9,0,.9);b.box(.12,2.5,.12,WD,.9,0,.9)};
O.b_slope=b=>{b.ao=0;tiles(b,2,1.2,2.62,1);for(const s of[-1,1]){b.box(.08,1.2,2,W1,s*.96,2.56,0,{b:0,warp:v=>{if(v.y>0)v.y=-.6+1.2*(1-v.z)/2}});b.box(.1,.1,2.33,WD,s*.7,3.08,0,{rx:Math.atan2(1.2,2),b:0})}b.box(1.96,1.17,.08,W1,0,2.56,-.95,{b:0,jit:.15})};
O.b_ridge=b=>{b.ao=0;tiles(b,1.08,.8,2.6,1.08);tiles(b,-1.08,.8,2.6,-1.08);for(const s of[-1,1])for(const t of[-1,1])b.box(.08,.8,1,W1,s*.96,2.56,t*.5,{b:0,warp:v=>{if(v.y>0)v.y=-.4+.8*(t>0?.5-v.z:.5+v.z)}});b.box(2.1,.1,.22,W2,0,3.38,0)};
O.b_hip=b=>{b.ao=0;const n=8,an=Math.atan2(1.2,2);for(let i=0;i<n;i++){const t=(i+.5)/n,q=1-2*t,y=2.62+1.2*t;b.box(2.06,.06,.36,i%2?TILE:TILE2,0,y,q,{rx:an+.05,b:0,jit:.18,warp:v=>{if(v.x>0)v.x=q+.04}});b.box(.36,.06,2.06,i%2?TILE:TILE2,q,y,0,{rz:-an-.05,b:0,jit:.18,warp:v=>{if(v.z>0)v.z=q+.04}})}
 b.box(.08,1.2,2,W1,-.96,2.56,0,{b:0,warp:v=>{if(v.y>0)v.y=-.6+1.2*(1-v.z)/2}});b.box(2,1.2,.08,W1,0,2.56,-.96,{b:0,warp:v=>{if(v.y>0)v.y=-.6+1.2*(1-v.x)/2}})};
O.b_hwall=b=>{b.aoH=.8;for(let i=0;i<7;i++)b.box(.3,1,.12,W1,-.92+i*.307,0,(b.r()-.5)*.02,{jit:.22,b:.015});b.box(2.12,.12,.26,W2,0,.98,0);for(const x of[-1,1])b.box(.18,1.1,.24,WD,x,0,0);b.box(2.1,.14,.08,W2,0,.4,.1)};
O.b_dwall=b=>{b.aoH=1;for(let i=0;i<9;i++)b.box(.3,2.4+b.r()*.12,.12,W1,-1.23+i*.307,0,(b.r()-.5)*.02,{jit:.22,b:.015});for(const s of[-1,1])for(const y of[.45,1.75])b.box(2.75,.16,.08,W2,0,y,s*.1);for(const x of[-1.38,0,1.38])b.box(.18,2.6,.22,WD,x,0,0)};
O.b_swindow=b=>{b.aoH=1;for(let y=0;y<7;y++)for(let i=0;i<4;i++){if((y===3||y===4)&&(i===1||i===2))continue;b.box(.52,.35,.34,ST,-.78+i*.52,.02+y*.35,0,{jit:.3,b:.05})}b.box(2.2,.14,.42,'#98978c',0,2.45,0);b.box(1.2,.1,.44,'#98978c',0,1.0,0);b.box(1.2,.1,.44,W2,0,1.76,0)};
O.b_arch=b=>frame(b,WD,W2);
O.b_pgate=b=>{for(const s of[-1,1]){b.cyl(.16,.18,2.5,W2,s*.92,0,0,{n:8});b.add(new b.K(.16,.35,8),W3,s*.92,2.67,0)}b.cyl(.1,.1,2.1,W2,0,1.2,0,{rz:H,n:7})};
O.b_pgateL=b=>{for(let i=0;i<5;i++){b.cyl(.13,.14,1.75,W1,.16+i*.31,.04,0,{n:7,jit:.2});b.add(new b.K(.13,.28,7),W3,.16+i*.31,1.92,0)}for(const y of[.4,1.3])for(const s of[-1,1])b.box(1.5,.13,.07,W2,.78,y,s*.14)};
O.b_palisade=b=>{for(let i=0;i<6;i++){const h=1.5+b.r()*.3;b.cyl(.14,.16,h,W2,-.83+i*.33,0,0,{n:7,jit:.2});b.add(new b.K(.14,.35,7),W3,-.83+i*.33,h+.17,0)}b.box(2,.1,.08,CL,0,1,.15);b.box(2,.1,.08,CL,0,1,-.15)};
O.b_spikes=b=>{b.box(1.8,.12,.12,WD,0,.1,0);for(let i=0;i<7;i++){const s=i%2?1:-1;b.add(new b.K(.07,1.25,6),W3,-.78+i*.26,.5,s*.25,{rx:s*.75,jit:.2})}};
O.b_wire=b=>{for(const x of[-.9,.9])b.box(.09,1,.09,WD,x,0,0,{rz:x*.12});for(let i=0;i<11;i++)b.tor(.32,.014,ME,-.85+i*.17,.4,0,{ry:.9+(i%2)*.3,n:10,metal:1})};
O.b_chest=b=>{b.box(1.1,.5,.65,W1,0,.03,0);b.cyl(.325,.325,1.1,W2,0,-.02,0,{rz:H,n:12});for(const x of[-.42,0,.42])b.box(.08,.58,.7,MD,x,0,0);b.box(.14,.16,.05,YE,0,.4,.34)};
O.b_chest=b=>{b.box(1.1,.48,.65,W1,0,.03,0);b.box(1.16,.2,.71,W2,0,.5,0,{b:.06});for(const x of[-.42,.42])b.box(.08,.7,.74,MD,x,.02,0);b.box(.14,.16,.05,YE,0,.42,.35)};
O.b_mchest=b=>{b.box(1.3,.75,.7,'#4f6a78',0,.03,0,{metal:1});b.box(1.36,.18,.76,'#3d5562',0,.78,0,{b:.05,metal:1});for(const x of[-.5,.5])b.box(.08,.95,.78,MD,x,.02,0);b.box(.3,.2,.05,YE,0,.55,.36)};
O.b_fire=b=>{for(let i=0;i<9;i++)b.ico(.15,ST,Math.cos(i*.7)*.52,.09,Math.sin(i*.7)*.52,{det:0,sy:.8});for(let i=0;i<5;i++)b.cyl(.05,.06,.75,i%2?WD:'#2a211a',Math.cos(i*1.26)*.16,.02,Math.sin(i*1.26)*.16,{n:5,rz:Math.cos(i*1.26)*.75,rx:-Math.sin(i*1.26)*.75});b.cyl(.42,.42,.02,'#1d1a18',0,.01,0)};
O.flame=b=>{b.ao=0;b.add(new b.K(.24,.8,7,3),'#ff7a1c',0,.48,0,{glow:2.6,sway:0,jit:0});b.add(new b.K(.14,.55,6),'#ffd35c',0,.38,.03,{glow:3.4,jit:0});b.add(new b.K(.12,.5,5),'#ff5a10',.17,.32,.05,{glow:2.4,jit:0});b.add(new b.K(.11,.45,5),'#ff6a14',-.15,.3,-.08,{glow:2.4,jit:0})};
O.b_bench=b=>{planks(b,1.9,.1,.85,5,W1,0,.8,0);for(const x of[-.8,.8])for(const z of[-.3,.3])b.box(.13,.8,.13,WD,x,0,z);b.box(1.7,.06,.7,W2,0,.25,0);b.box(1.9,.75,.05,W2,0,.9,-.4);b.box(.05,.4,.04,W3,-.6,1.1,-.35);b.box(.22,.1,.06,ME,-.6,1.45,-.34,{metal:1});b.box(.4,.05,.03,ME,.1,1.35,-.36,{metal:1});b.box(.25,.18,.2,MD,.65,.9,.15,{metal:1});b.box(.1,.1,.4,MD,.65,1.05,.15,{metal:1});b.box(.4,.25,.35,RD,-.3,.31,0)};
O.b_saw=b=>{planks(b,1.9,.1,.95,5,W2,0,.78,0);for(const x of[-.8,.8])for(const z of[-.36,.36])b.box(.13,.78,.13,WD,x,0,z);b.box(1.7,.08,.1,W3,0,.3,-.36);b.box(1.7,.08,.1,W3,0,.3,.36);b.box(.95,.03,.07,BK,0,.875,0,{b:0});b.cyl(.36,.36,.03,'#c2c9cc',0,.93,-.015,{n:20,rx:H,metal:1});for(let i=0;i<18;i++){const a=i*.349;b.box(.07,.07,.026,ME,Math.cos(a)*.35,.9+Math.sin(a)*.35,0,{rz:a+.785,metal:1,b:0})}b.box(1.85,.13,.05,W1,0,.88,-.4);b.box(.5,.36,.5,MD,.1,.34,0,{b:.03,metal:1});b.cyl(.13,.13,.62,W3,-.62,.98,.24,{n:8,rz:H})};
O.b_forge=b=>{b.aoH=1;b.box(1.6,.85,1.2,ST2,0,0,0,{b:.05});for(let i=0;i<14;i++)b.box(.4,.2,.1,ST,-.6+(i%4)*.4,.05+((i/4)|0)*.24,.6,{jit:.3});b.box(1.1,1,.9,ST2,-.1,.85,-.1,{b:.05});b.cyl(.2,.3,1.3,ST,-.1,1.7,-.15,{n:8});b.box(.6,.45,.1,'#ff6a1a',-.1,.95,.36,{glow:2.2,b:0});b.box(.8,.12,.2,MD,-.1,1.4,.38);b.box(.5,.16,.24,MD,.62,.85,.35,{metal:1});b.box(.2,.2,.18,MD,.62,.75,.35)};
O.b_bed=b=>{for(const x of[-.45,.45])b.box(.1,.32,2,W2,x,0,0);b.box(.9,.12,1.95,GN,0,.26,0,{b:.05});b.box(.92,.08,1.2,'#7a4a3a',0,.36,.35,{b:.03});b.box(.6,.14,.36,CL,0,.37,-.75,{b:.06})};
O.b_rain=b=>{for(const x of[-.55,.55])for(const z of[-.55,.55])b.box(.08,1.5,.08,WD,x,0,z);b.add(new b.K(.85,.55,4,1,true),'#4c7c8f',0,1.35,0,{rx:PI,ry:.785,jit:0});b.add(new b.K(.8,.5,4,1,true),'#3b6372',0,1.36,0,{rx:0,ry:.785,sy:-1});b.cyl(.36,.33,.85,BL,0,0,0,{n:12});b.cyl(.32,.32,.02,'#7fb0b8',0,.83,0,{n:12})};
O.b_plot=b=>{for(const s of[-1,1]){b.box(2,.28,.1,W2,0,0,s*.95);b.box(.1,.28,2,W2,s*.95,0,0)}b.box(1.85,.2,1.85,'#4a3524',0,0,0,{b:0});for(let i=0;i<4;i++)b.box(1.75,.09,.2,'#5d4430',0,.18,-.66+i*.44,{jit:.2})};
O.plant=b=>{for(let i=0;i<12;i++){const x=-.6+(i%4)*.4,z=-.55+((i/4)|0)*.55;b.leaves(x,.3,z,.13,.2,.13,16,.2,LEAF,.6)}};
O.plantripe=b=>{for(let i=0;i<12;i++){const x=-.6+(i%4)*.4,z=-.55+((i/4)|0)*.55;b.leaves(x,.45,z,.2,.3,.2,26,.24,LEAF,.8);b.sph(.09,'#c89a4c',x+.1,.26,z+.1,{n:6,m:5})}};
O.b_torch=b=>{b.cyl(.05,.06,1.7,WD,0,0,0,{n:6});b.cyl(.13,.07,.25,MD,0,1.65,0,{n:8});for(let i=0;i<3;i++)b.box(.05,.5,.05,W2,Math.cos(i*2.1)*.13,0,Math.sin(i*2.1)*.13,{rz:Math.cos(i*2.1)*.4,rx:-Math.sin(i*2.1)*.4})};
O.b_turret=b=>{for(let i=0;i<3;i++)b.box(.08,1,.08,MD,Math.cos(i*2.1)*.32,0,Math.sin(i*2.1)*.32,{rz:Math.cos(i*2.1)*.55,rx:-Math.sin(i*2.1)*.55,metal:1});b.cyl(.14,.14,.2,ME2,0,.85,0,{metal:1});b.box(.3,.25,.3,OL,.38,.55,0)};
O.turretgun=b=>{b.box(.26,.26,.55,ME2,0,1.05,0,{metal:1});b.cyl(.04,.04,.8,BK,-.06,.78,.6,{rx:H,n:7});b.cyl(.04,.04,.8,BK,.06,.78,.6,{rx:H,n:7});b.box(.18,.2,.25,OL,.22,1.05,-.05);b.box(.06,.05,.03,RD,0,1.24,.28,{glow:3,b:0})};
O.roofunit=b=>{b.box(1.4,.8,1.1,ME,0,0,0,{metal:1});b.cyl(.4,.4,.1,MD,0,.8,0)};
/* ----- Items: lange Dinge zeigen entlang +Y, Griff im Ursprung ----- */
const stick=(b,h=.8,c=W2)=>b.cyl(.026,.03,h,c,0,-.15,0,{n:6});
I.wood=b=>{for(let i=0;i<3;i++)b.cyl(.09,.09,.75,i?W1:W2,(i-1)*.19,.0,i==1?.12:0,{n:8,rz:.15})};
I.log=b=>{b.cyl(.17,.19,1,W2,0,-.2,0,{rz:H,n:10});for(const s of[-1,1]){b.cyl(.165,.165,.02,W3,s*.5,.29,0,{rz:H,n:10});b.cyl(.09,.09,.025,W1,s*.505,.29,0,{rz:H,n:8})}b.cyl(.04,.05,.2,W2,.15,.42,.05,{n:6,rz:.4})};
I.plank=b=>{for(let i=0;i<4;i++)b.box(1,.06,.2,i%2?W3:W1,(i%2)*.04,.02+(i>>1)*.07,(i%2-.5)*.24,{jit:.2,ry:(i>>1)*.12,b:.01});b.box(1,.06,.2,W3,0,.16,0,{ry:-.18,b:.01})};
I.brick=b=>{for(const[x,y,z]of[[-.24,0,0],[.24,0,.02],[0,.24,0]])b.box(.44,.22,.32,ST,x,y,z,{b:.03,jit:.25})};
I.rope=b=>{for(let i=0;i<4;i++)b.tor(.24-(i%2)*.02,.045,i%2?CL:'#a3936f',0,.06+i*.075,0,{rx:H,n:16});b.cyl(.035,.035,.36,CL,.25,-.02,.1,{n:6,rz:.5})};
I.sheet=b=>{for(let i=0;i<3;i++)b.box(.72,.025,.5,i%2?ME:'#a9b1b4',i*.03,.02+i*.05,i*.02,{ry:i*.13,metal:1,b:0});for(let i=0;i<4;i++)b.box(.025,.03,.46,ME2,-.2+i*.15,.155,.03,{ry:.26,b:0,metal:1})};
I.saw=b=>{b.cyl(.38,.38,.035,'#c2c9cc',0,.4,-.017,{n:24,rx:H,metal:1});for(let i=0;i<20;i++){const a=i*.314;b.box(.09,.09,.03,ME,Math.cos(a)*.375,.355+Math.sin(a)*.375,0,{rz:a+.785,b:0,metal:1})}b.cyl(.1,.1,.05,BK,0,.4,-.025,{n:14,rx:H})};
I.stone=b=>{b.ico(.24,ST,0,.2,0,{rough:.4});b.ico(.15,ST2,.26,.12,.1,{rough:.4})};
I.fiber=b=>{for(let i=0;i<14;i++)b.blade((b.r()-.5)*.2,(b.r()-.5)*.12,.7,.03,i%2?'#93a04a':'#b3ab58',(b.r()-.5)*.5,b.r()*3,0);b.box(.26,.08,.16,CL,0,.22,0)};
I.cloth=b=>{b.box(.6,.12,.45,'#b0604a',0,0,0,{b:.05});b.box(.56,.11,.42,'#c6b48c',0,.12,0,{b:.05});b.box(.5,.1,.4,'#5e7f8a',0,.23,0,{b:.04})};
I.scrap=b=>{b.box(.5,.05,.35,ME,0,.05,0,{rz:.3,metal:1});b.box(.3,.05,.4,RU,.1,.17,.05,{rx:.5,rz:-.2});b.cyl(.07,.07,.4,ME2,-.1,.1,.1,{rz:1,metal:1});b.tor(.11,.035,ME,.15,.33,.1,{n:8,metal:1})};
I.metal=b=>{for(const[x,y]of[[-.17,0],[.17,0],[0,.17]])b.box(.3,.16,.62,'#a9b1b4',x,y,0,{b:.04,metal:1})};
I.plastic=b=>{b.cyl(.13,.14,.42,'#c4d6dc',-.14,0,0);b.cyl(.05,.05,.1,BL,-.14,.42,0);b.box(.26,.36,.18,'#d26a3c',.17,0,.05,{b:.04})};
I.elec=b=>{b.box(.62,.05,.45,'#3f7a4c',0,.05,0);b.box(.18,.07,.18,BK,-.1,.1,0);b.box(.1,.12,.1,BL,.18,.1,.1);for(let i=0;i<5;i++)b.box(.03,.05,.1,YE,-.24+i*.05,.1,.17,{b:0});b.cyl(.04,.04,.14,ME,.2,.1,-.12)};
I.leather=b=>{b.box(.6,.06,.5,'#8a5a36',0,0,0,{b:.02,ry:.1});b.box(.5,.06,.42,'#9d6c43',.02,.07,0,{ry:-.2});b.cyl(.09,.09,.5,'#7a4d2d',0,-.05,0,{rz:H})};
I.nails=b=>{for(let i=0;i<9;i++){const a=b.r()*3,x=(b.r()-.5)*.25,z=(b.r()-.5)*.25;b.box(.4,.03,.03,ME,x,.03+i*.025,z,{ry:a,metal:1,b:0});b.box(.03,.08,.08,ME,x+Math.cos(a)*.2,.01+i*.025,z-Math.sin(a)*.2,{ry:a,metal:1,b:0})}};
I.tape=b=>{b.tor(.22,.1,'#9aa0a0',0,.3,0,{metal:1});b.tor(.13,.03,W3,0,.3,0)};
I.powder=b=>{b.cyl(.2,.24,.36,CL,0,0,0);b.cyl(.09,.17,.14,CL,0,.36,0);b.box(.3,.16,.02,BK,0,.1,.235);b.ico(.1,BK,.28,.05,.12)};
I.battery=b=>{b.box(.55,.4,.35,BK,0,0,0);b.box(.56,.12,.36,YE,0,.24,0);b.cyl(.05,.05,.1,RD,-.16,.4,0);b.cyl(.05,.05,.1,ME,.16,.4,0)};
const can=(c,c2)=>b=>{b.cyl(.2,.2,.42,ME,0,0,0,{n:12,metal:1});b.cyl(.205,.205,.3,c,0,.06,0,{n:12});b.box(.24,.14,.02,c2,0,.14,.2,{b:0})};
I.beans=can('#b5522d','#f0dfae');I.tuna=b=>{b.cyl(.27,.27,.18,ME,0,0,0,{n:14,metal:1});b.cyl(.275,.275,.11,BL,0,.035,0,{n:14});b.box(.25,.06,.02,WH,0,.06,.27)};I.peach=can('#d98a3a','#fff0c0');
I.chips=b=>{b.box(.4,.55,.14,'#d3a52f',0,0,0,{b:.06});b.sph(.12,RD,0,.3,.07,{sz:.2})};
I.soda=b=>{b.cyl(.13,.13,.36,'#b43a3a',0,0,0,{n:12,metal:1});b.cyl(.1,.13,.04,ME,0,.36,0,{metal:1});b.box(.06,.26,.01,WH,0,.05,.13,{rz:.3,b:0})};
const bot=(c)=>b=>{b.cyl(.13,.14,.4,c,0,0,0,{n:10,metal:1});b.cyl(.05,.12,.12,c,0,.4,0,{metal:1});b.cyl(.055,.055,.07,BL,0,.52,0);b.cyl(.143,.143,.13,WH,0,.13,0)};
I.water=bot('#6fb3cf');I.dirty=bot('#7c7a45');I.bottle=bot('#cfdfe0');
I.berries=b=>{for(let i=0;i<9;i++)b.sph(.09,'#b92f45',Math.cos(i*2.4)*.05*Math.sqrt(i)*1.3,.1+(9-i)*.02,Math.sin(i*2.4)*.05*Math.sqrt(i)*1.3,{n:7,m:5});b.leaves(0,.28,0,.2,.05,.2,8,.2,LEAF,0)};
I.mushroom=b=>O.mushroom({__proto__:b,cyl:(a,c,h,k,x,y,z,o)=>b.cyl(a*2.2,c*2.2,h*2.2,k,x*2.2,y*2.2,z*2.2,o),add:(g,k,x,y,z,o={})=>b.add(g,k,x*2.2,y*2.2,z*2.2,{...o,s:2.2})});
const steak=(c,c2)=>b=>{b.cyl(.3,.3,.12,c,0,0,0,{sz:.72,n:12});b.cyl(.24,.24,.125,c2,.02,0,0,{sz:.7,n:12});b.cyl(.05,.05,.14,WH,.12,0,.02)};
I.rawmeat=steak('#d8a08c','#b03a38');I.meat=steak('#6a3d22','#8a5430');
I.potato=b=>{b.ico(.19,'#b98f55',0,.17,0,{sx:1.3,rough:.15});b.ico(.15,'#a67f49',.25,.13,.13,{rough:.15})};
I.corn=b=>{b.cyl(.07,.1,.55,YE,0,.02,0,{n:9});b.leaves(0,.08,0,.12,.14,.12,14,.3,LEAF,0)};
I.baked=b=>{b.ico(.22,'#7d5327',0,.18,0,{sx:1.35,rough:.12});b.box(.3,.04,.1,'#f0dfae',0,.36,0,{b:.02})};
I.stew=b=>{b.cyl(.3,.2,.22,W2,0,0,0,{n:12});b.cyl(.27,.27,.02,'#a5532a',0,.21,0,{n:12});for(let i=0;i<5;i++)b.box(.08,.06,.08,[YE,'#c97b3a',GN][i%3],Math.cos(i*1.3)*.13,.21,Math.sin(i*1.3)*.13)};
I.seeds=b=>{b.box(.36,.46,.08,'#d9c79a',0,0,0,{b:.03});b.leaves(0,.27,.06,.1,.12,.02,12,.14,LEAF,0);b.box(.3,.06,.02,GN,0,.06,.045,{b:0})};
I.bandage=b=>{b.cyl(.2,.2,.3,'#e8e2d2',0,.05,0,{rz:H,n:14});b.cyl(.08,.08,.31,'#c9c0aa',0,.045,0,{rz:H});b.box(.28,.02,.5,'#e8e2d2',0,0,.2);b.box(.1,.1,.02,RD,0,.16,.2,{b:0})};
I.medkit=b=>{b.box(.62,.42,.24,RD,0,0,0,{b:.05});b.box(.3,.1,.02,WH,0,.16,.12,{b:0});b.box(.1,.3,.02,WH,0,.06,.12,{b:0});b.box(.2,.06,.06,BK,0,.42,0)};
I.pills=b=>{b.cyl(.15,.15,.34,'#d0702e',0,0,0,{n:12});b.cyl(.16,.16,.1,WH,0,.34,0,{n:12});b.cyl(.153,.153,.16,WH,0,.08,0,{n:12})};
I.painkill=b=>{b.box(.5,.05,.32,ME,0,.02,0,{metal:1});for(let i=0;i<8;i++)b.sph(.05,WH,-.17+(i%4)*.115,.08,i<4?-.07:.07,{n:6,m:4,sy:.5})};
I.torch=b=>{stick(b,.55,WD);b.cyl(.06,.045,.2,CL,0,.38,0,{n:7});b.add(new b.K(.075,.26,6),'#ff8a2a',0,.68,0,{glow:3})};
I.flashlight=b=>{b.cyl(.045,.045,.34,BK,0,-.1,0,{n:9,metal:1});b.cyl(.075,.05,.1,MD,0,.24,0,{n:9});b.cyl(.06,.06,.012,'#fff2c4',0,.34,0,{n:9,glow:1.4})};
I.knife=b=>{b.cyl(.025,.03,.16,W2,0,-.08,0,{n:6});b.box(.05,.26,.015,'#c3cacc',0,.1,0,{metal:1})};
const axe=(hc,sh,big=1)=>b=>{stick(b,.72*big,sh);b.box(.24*big,.16*big,.05,hc,.1*big,.42*big,0,{metal:1});b.box(.05,.26*big,.035,'#c8ced0',.22*big,.37*big,0,{metal:1,b:.01})};
I.axe1=b=>{stick(b,.68);b.ico(.13,ST,.08,.44,0,{sx:1.3,sz:.45,rough:.4});b.box(.09,.13,.09,CL,0,.38,0)};
I.axe2=axe(ME,W2);I.fireaxe=axe(RD,W3,1.15);
I.pick1=b=>{stick(b,.68);b.add(new b.K(.07,.34,5),ST,.17,.46,0,{rz:-1.75});b.add(new b.K(.07,.34,5),ST,-.17,.46,0,{rz:1.75});b.box(.1,.13,.1,CL,0,.4,0)};
I.pick2=b=>{stick(b,.72);b.box(.12,.11,.1,ME2,0,.46,0,{metal:1});b.add(new b.K(.045,.36,5),ME,.21,.48,0,{rz:-1.8,metal:1});b.add(new b.K(.045,.36,5),ME,-.21,.48,0,{rz:1.8,metal:1})};
I.club=b=>{b.cyl(.075,.03,.85,W1,0,-.12,0,{n:7})};
I.bat=b=>{b.cyl(.055,.026,.9,W3,0,-.12,0,{n:9});b.cyl(.03,.03,.2,BK,0,-.1,0,{n:8});for(let i=0;i<6;i++)b.box(.17,.012,.012,ME,0,.5+i*.045,0,{ry:i,metal:1,b:0})};
I.spear=b=>{b.cyl(.024,.026,1.6,W2,0,-.6,0,{n:6});b.add(new b.K(.055,.3,4),'#c3cacc',0,1.14,0,{sz:.4,metal:1});b.box(.07,.1,.07,CL,0,.92,0)};
I.crowbar=b=>{b.cyl(.024,.024,.75,'#3d6a80',0,-.12,0,{n:6,metal:1});b.box(.13,.045,.05,'#3d6a80',.05,.62,0,{metal:1});b.box(.045,.12,.05,'#3d6a80',.12,.54,0,{metal:1})};
I.sledge=b=>{stick(b,.95,W1);b.box(.36,.19,.19,ME2,0,.72,0,{metal:1,b:.04})};
I.machete=b=>{b.cyl(.03,.034,.18,BK,0,-.09,0,{n:6});b.box(.085,.58,.018,'#b9c0c2',.012,.1,0,{metal:1,b:0});b.box(.05,.1,.016,'#b9c0c2',-.005,.66,0,{rz:.4,metal:1,b:0})};
I.bow=b=>{b.tor(.46,.026,W2,-.3,0,0,{arc:2.1,rz:-1.05,n:14});b.box(.008,.8,.008,WH,-.07,-.4,0,{b:0});b.box(.055,.16,.06,'#7a4d2d',.16,-.08,0)};
I.arrow=b=>{for(const x of[-.08,.08]){b.cyl(.013,.013,.8,W3,x,0,0,{n:5});b.add(new b.K(.035,.1,4),ME,x,.85,0,{metal:1});b.box(.09,.13,.01,RD,x,.02,0,{b:0})}};
I.arrow1=b=>{b.cyl(.013,.013,.8,W3,0,0,0,{n:5});b.add(new b.K(.035,.1,4),ME,0,.85,0);b.box(.09,.13,.01,RD,0,.02,0,{b:0})};
I.pistol=b=>{b.box(.055,.3,.075,MD,0,0,-.03,{metal:1});b.box(.05,.09,.16,BK,0,-.02,.06,{rx:-.2});b.box(.02,.05,.05,BK,0,.07,.03)};
I.shotgun=b=>{b.cyl(.024,.024,.75,BK,0,.12,-.045,{n:7,metal:1});b.cyl(.022,.022,.6,MD,0,.12,0,{n:7,metal:1});b.box(.06,.2,.065,W2,0,.3,.01);b.box(.06,.26,.09,MD,0,-.04,-.02,{metal:1});b.box(.055,.36,.1,W2,0,-.36,.03,{rx:-.12});b.box(.02,.07,.05,BK,0,0,.05)};
I.rifle=b=>{b.cyl(.018,.018,.5,BK,0,.42,-.03,{n:7,metal:1});b.box(.055,.32,.08,W2,0,.16,-.02);b.box(.06,.3,.1,MD,0,-.12,-.03,{metal:1});b.box(.045,.12,.22,BK,0,.02,.12,{rx:.25});b.box(.05,.3,.1,W2,0,-.42,.02,{rx:-.1});b.box(.04,.05,.13,BK,0,-.13,.08);b.cyl(.026,.026,.2,BK,0,-.04,-.11,{n:7})};
const box=(c,c2)=>b=>{b.box(.45,.3,.32,c,0,0,0);b.box(.46,.1,.33,c2,0,.14,0);for(let i=0;i<5;i++)b.cyl(.03,.03,.12,YE,-.15+i*.075,.28,0,{n:6,metal:1})};
I.ammo9=box(WH,BL);I.shells=b=>{for(let i=0;i<5;i++){b.cyl(.06,.06,.26,RD,-.26+i*.13,.06,i%2*.1,{n:8});b.cyl(.063,.063,.07,YE,-.26+i*.13,0,i%2*.1,{n:8,metal:1})}};I.ammo7=box(OL,YE);
I.molotov=b=>{b.cyl(.1,.11,.32,'#5f7f3c',0,-.1,0,{metal:1});b.cyl(.04,.09,.1,'#5f7f3c',0,.22,0);b.box(.06,.14,.03,CL,.01,.32,0,{rz:.3});b.add(new b.K(.05,.15,5),'#ff8a2a',.04,.52,0,{glow:3})};
I.cap=b=>{b.add(new b.S(.23,12,7,0,6.3,0,1.6),RD,0,0,0);b.box(.3,.03,.24,RD,0,.01,.26,{b:.01})};
I.helmet=b=>{b.add(new b.S(.265,14,8,0,6.3,0,1.75),OL,0,0,-.01,{sy:1.05});b.box(.5,.05,.52,'#4c5131',0,-.03,0,{b:.02});b.box(.03,.2,.03,BK,.23,-.2,.03);b.box(.03,.2,.03,BK,-.23,-.2,.03)};
I.jacket=b=>{b.box(.56,.62,.26,'#6b4a2f',0,0,0,{b:.07});for(const s of[-1,1])b.box(.16,.58,.2,'#6b4a2f',s*.36,.02,0,{rz:s*.18,b:.06});b.box(.02,.6,.02,YE,0,0,.135,{b:0});b.box(.4,.12,.3,CL,0,.56,0,{b:.05})};
I.vest=b=>{b.box(.54,.58,.3,OL,0,0,0,{b:.06});for(let i=0;i<3;i++)b.box(.13,.18,.08,'#4c5131',-.16+i*.16,.06,.17);for(const s of[-1,1])b.box(.12,.16,.28,OL,s*.18,.55,0);b.box(.2,.08,.03,BK,.1,.4,.155)};
const pack=(c,c2,s,x)=>b=>{b.box(.42*s,.5*s,.22*s,c,0,0,0,{b:.07});b.box(.32*s,.24*s,.1*s,c2,0,.05,-.15*s,{b:.04});b.box(.44*s,.12*s,.25*s,c2,0,.44*s,0,{b:.05});if(x){b.cyl(.09,.09,.52*s,CL,0,.42*s-.05,0,{rz:H});for(const q of[-1,1])b.box(.12,.26,.18,c2,q*.25*s,.05,0)}};
I.pack1=pack('#b0604a','#8a4636',.8);I.pack2=pack('#4a6b77','#38535e',1);I.pack3=pack(OL,'#4c5131',1.15,1);
I.antenna=b=>{b.cyl(.02,.02,.9,ME,0,0,0,{metal:1});for(let i=0;i<5;i++)b.box(.55-i*.08,.025,.025,ME,0,.25+i*.14,0,{metal:1,b:0});b.box(.2,.2,.14,RD,0,-.05,0)};
I.module=b=>{b.box(.6,.36,.36,OL,0,0,0);b.box(.26,.16,.02,'#1c2a22',-.12,.14,.18);b.cyl(.05,.05,.05,BK,.16,.12,.17,{rx:H});b.box(.3,.03,.02,'#7fd6a0',-.1,.22,.19,{glow:1.5,b:0});b.cyl(.012,.012,.5,ME,.24,.36,0,{n:5})};
I.powercell=b=>{b.box(.66,.42,.4,'#3b5968',0,0,0,{b:.04});b.box(.68,.1,.42,YE,0,.24,0);for(const s of[-1,1])b.cyl(.06,.06,.1,s>0?RD:BK,s*.2,.42,0);b.box(.12,.2,.02,YE,0,.03,.205,{rz:.3,b:0})};
I.cable=b=>{for(const q of[-1,1])b.cyl(.36,.36,.06,'#9a7347',q*.2,0,0,{rz:H});b.cyl(.25,.25,.36,'#c1713a',.18,0,0,{rz:H});b.cyl(.07,.07,.46,BK,.23,0,0,{rz:H})};
I.codes=b=>{b.box(.44,.58,.09,'#7a3b32',0,0,0,{b:.02});b.box(.41,.55,.06,CL,.02,.015,0,{b:0});b.box(.26,.12,.02,YE,0,.34,.05,{b:0});b.box(.05,.6,.11,'#5a2a24',-.21,-.01,0)};
I.keycard=b=>{b.box(.6,.38,.03,'#d8d4c4',0,0,0,{b:.02});b.box(.6,.09,.035,RD,0,.26,0,{b:0});b.box(.16,.18,.04,'#4a6b77',-.17,.05,0,{b:0});b.box(.2,.03,.04,BK,.12,.14,0,{b:0});b.box(.2,.03,.04,BK,.12,.07,0,{b:0})};
I.serum=b=>{b.box(.62,.3,.34,'#dfe3df',0,0,0,{b:.05});b.box(.2,.05,.36,RD,0,.3,0,{b:0});for(const q of[-.18,0,.18]){b.cyl(.055,.055,.3,'#a8323a',q,.3,0,{glow:.5});b.cyl(.06,.06,.06,ME,q,.6,0)}};
I.transponder=b=>{b.box(.6,.34,.4,'#d08a2c',0,0,0,{b:.05});b.box(.4,.16,.02,BK,0,.09,.2,{b:0});b.box(.06,.06,.03,'#ff6a4a',.2,.24,.2,{glow:2,b:0});b.cyl(.02,.02,.5,ME,-.2,.34,0);b.sph(.05,RD,-.2,.86,0)};
I.kerosin=b=>{b.box(.46,.58,.26,'#3f6a8a',0,0,0,{b:.05});b.box(.3,.06,.08,BK,-.04,.64,0);b.cyl(.06,.06,.1,YE,.16,.57,0);b.box(.3,.2,.02,'#e8e2d0',0,.2,.135,{b:0})};
I.muzzle=b=>{b.ao=0;b.add(new b.K(.13,.5,6),'#ffd98a',0,0,.25,{rx:H,glow:5});b.sph(.12,'#fff2c0',0,0,.05,{glow:6})};
I.spit=b=>{b.sph(.16,'#9fc43a',0,0,0,{glow:.7});b.sph(.09,'#c8e05a',.1,.08,-.1,{glow:.7})};
I.cube=b=>{b.ao=0;b.box(1,1,1,'#fff',0,-.5,0,{b:0,tint:1,jit:0})};
I.glowcube=b=>{b.ao=0;b.box(1,1,1,'#fff',0,-.5,0,{b:0,tint:1,jit:0,glow:2.2})};
/* Gräser */
O.grass1=b=>{for(let i=0;i<11;i++){const a=b.r()*6.3,r=b.r()*.3;b.blade(Math.cos(a)*r,Math.sin(a)*r,.22+b.r()*.3,.028,['#76883a','#6a7c34','#8a9443'][i%3],(b.r()-.5)*.35,b.r()*3.1)}};
O.grass2=b=>{for(let i=0;i<14;i++){const a=b.r()*6.3,r=b.r()*.34;b.blade(Math.cos(a)*r,Math.sin(a)*r,.35+b.r()*.45,.03,['#8f9445','#a39c50','#77853c'][i%3],(b.r()-.5)*.55,b.r()*3.1)}};
O.grass3=b=>{O.grass1(b);const c=['#e9e3c8','#d9b93a','#b277a8'][(b.r()*3)|0];for(let i=0;i<5;i++){const x=(b.r()-.5)*.6,z=(b.r()-.5)*.6,h=.28+b.r()*.2;b.blade(x,z,h,.012,'#6a7c34',0,0);b.sph(.045,c,x,h,z,{n:5,m:4,sy:.6,sway:1})}};
/* ----- Körperteile (Gelenk im Ursprung) ----- */
export const BODY={
 player:{sh:'#6f7a52',pa:'#4a4d55',sk:'#d3a27c',ha:'#4a3322',bo:'#3a2a1e'},
 z1:{sh:'#7a5b4a',pa:'#3f4753',sk:'#8d9a78',ha:'#3b342c',bo:'#2e2620',z:1,ts:1},
 z2:{sh:'#8d8a80',pa:'#5a4d3f',sk:'#98a084',ha:'#6b5534',bo:'#2e2620',z:1,ts:1,long:1},
 runner:{sh:'#a04a3a',pa:'#2f3338',sk:'#a3a58c',ha:'#26221e',bo:'#8d8a80',z:1,slim:1,bare:1},
 soldier:{sh:'#5a5f3a',pa:'#4f5434',sk:'#87927a',ha:'#26221e',bo:'#26221c',z:1,vest:1,helm:1},
 spitter:{sh:'#6f7f3f',pa:'#4a4437',sk:'#a3b05c',ha:'#8f9a55',bo:'#2e2620',z:1,fat:1,bald:1},
 brute:{sh:'#54483f',pa:'#3b3a38',sk:'#8f8a78',ha:'#3b342c',bo:'#26221c',z:1,big:1,bald:1},
 titan:{sh:'#4c5131',pa:'#33352c',sk:'#a3685c',ha:'#26221e',bo:'#1c1a17',z:1,big:1,vest:1,helm:1}};
export const PART={
 torso(b,k){b.aoH=.01;b.ao=1;const w=k.big?.62:k.fat?.56:k.slim?.4:.46,d=k.fat?.42:k.big?.38:.27,t=k.ts?1:0;b.box(w*.82,.2,d*.92,k.pa,0,-.06,0,{b:.05});b.box(w*.86,.06,d*.98,'#2b2119',0,.12,0,{b:.01});b.box(w*.9,.26,d,k.sh,0,.14,0,{b:.07,tint:t});b.box(w,.3,d*1.06,k.sh,0,.34,k.z?.02:0,{b:.12,tint:t});b.cyl(.075,.09,.12,k.sk,0,.6,.02,{n:8});
  if(k.fat)b.sph(.24,k.sk,0,.22,.14,{sy:.9});if(k.vest){b.box(w*1.08,.36,d*1.2,'#4c5131',0,.22,0,{b:.05});for(let i=0;i<3;i++)b.box(.11,.13,.07,'#3f4429',-.14+i*.14,.24,d*.62)}
  if(k.z){b.box(.2,.16,.02,'#4d1512',.07,.32,d*.55,{b:0,rz:.4});b.box(.12,.12,.02,k.sk,-.11,.22,d*.52,{b:0,rz:.3})}else{b.box(.05,.46,.03,'#3b2c1c',-.13,.17,.14,{b:0});b.box(.05,.46,.03,'#3b2c1c',.13,.17,.14,{b:0});b.box(.3,.1,.3,'#8c4a35',0,.58,.01,{b:.04})}},
 head(b,k){b.ao=0;const s=k.big?1.12:1;b.box(.3*s,.33*s,.31*s,k.sk,0,.02,.01,{b:.12});b.box(.2*s,.1*s,.08,k.sk,0,.02,.14*s,{b:.03});b.box(.06,.07,.06,k.sk,0,.14*s,.17*s,{b:.02});
  for(const q of[-1,1]){b.box(.055,.045,.02,k.z?'#e6d9a0':'#26221e',q*.07*s,.2*s,.165*s,{b:0,glow:k.z?.9:0});b.box(.045,.08,.06,k.sk,q*.16*s,.13*s,0);b.box(.08,.02,.03,k.ha,q*.07*s,.245*s,.165*s,{b:0,rz:k.z?-q*.3:0})}
  if(k.z){b.box(.13,.05,.02,'#3a0f0d',0,.06,.18*s,{b:0});b.box(.1,.1,.02,'#5e1d18',.09,.08,.172*s,{b:0,rz:.5})}else b.box(.24,.1,.12,k.ha,0,0,.1,{b:.03});
  if(!k.bald){b.box(.34*s,.17*s,.35*s,k.ha,0,.24*s,-.01,{b:.08});b.box(.33*s,.2*s,.1,k.ha,0,.12*s,-.14*s,{b:.03});if(k.long)b.box(.3,.34,.08,k.ha,0,-.1,-.16,{b:.03})}else b.box(.12,.03,.16,'#5e2a22',.05,.345*s,0,{b:.01});
  if(k.helm){b.add(new b.S(.245,12,7,0,6.3,0,1.7),'#5a5f3a',0,.18,-.01);b.box(.44,.04,.46,'#4c5131',0,.17,0,{b:.015})}},
 uarm(b,k){b.ao=0;const w=k.big?.2:k.slim?.1:.135;b.box(w,.31,w*1.05,k.bare?k.sk:k.sh,0,-.28,0,{b:.045,tint:k.ts&&!k.bare?1:0});b.box(w*1.1,.12,w*1.12,k.sh,0,-.06,0,{b:.045,tint:k.ts?1:0})},
 farm(b,k){b.ao=0;const w=k.big?.18:.11;b.box(w,.24,w,k.z?k.sk:k.sh,0,-.22,0,{b:.035});b.box(w*1.05,.13,w*1.2,k.z?k.sk:'#4a3a2a',0,-.33,.01,{b:.035});if(k.z){for(let i=0;i<3;i++)b.box(.022,.08,.022,k.sk,-.035+i*.035,-.39,.03,{b:0});b.box(w*1.02,.06,w*1.02,'#5e1d18',0,-.18,0,{b:0})}},
 thigh(b,k){b.ao=0;const w=k.big?.23:k.slim?.13:.165;b.box(w,.42,w*1.08,k.pa,0,-.38,0,{b:.05})},
 shin(b,k){b.ao=0;const w=k.big?.2:.135;b.box(w,.34,w*1.05,k.pa,0,-.32,0,{b:.04});b.box(w*1.12,.16,w*1.2,k.bo,0,-.36,0,{b:.03});b.box(w*1.1,.09,w*2,k.bo,0,-.42,.05,{b:.03})}};
export const ANIM={deer:{c:'#8f6540',c2:'#d9c4a0',s:1},hare:{c:'#8d7c66',c2:'#d8cfc0',s:.42}};
export function animalBody(b,k,kind){b.aoH=.6;if(kind==='hare'){b.box(.36,.4,.7,k.c,0,.18,0,{b:.14});b.box(.28,.3,.3,k.c,0,.5,.4,{b:.1});for(const s of[-1,1])b.box(.08,.45,.06,k.c2,s*.08,.75,.36,{rx:-.2});b.sph(.1,k.c2,0,.4,-.38);return}
 b.box(.42,.46,1.15,k.c,0,.72,0,{b:.14});b.box(.3,.12,.9,k.c2,0,.7,0,{b:.05});b.box(.22,.6,.26,k.c,0,1.02,.55,{rx:.45,b:.07});b.box(.22,.24,.42,k.c,0,1.5,.82,{b:.07});b.box(.14,.13,.1,'#2b2119',0,1.52,1.03);b.box(.12,.16,.06,k.c2,0,1,-.6);
 for(const s of[-1,1]){b.box(.05,.16,.09,k.c,s*.16,1.7,.68,{rz:-s*.7});b.cyl(.02,.03,.45,W3,s*.1,1.7,.72,{n:5,rz:-s*.35});b.cyl(.015,.02,.25,W3,s*.2,1.95,.78,{n:4,rx:.7})}}
export function animalLeg(b,k,kind){b.ao=0;if(kind==='hare'){b.box(.12,.22,.18,k.c,0,-.2,.03,{b:.04});return}b.box(.12,.4,.15,k.c,0,-.36,0,{b:.04});b.box(.08,.42,.08,k.c,0,-.72,0,{b:.02});b.box(.1,.08,.11,'#2b2119',0,-.76,.01)}
import * as T from 'three';
Geo.prototype.K=T.ConeGeometry;Geo.prototype.S=T.SphereGeometry;Geo.prototype.C=T.CylinderGeometry;
const cache={};
// ----- Ausbaustufen -----
const CP='#98978c',TS={[W1]:ST,[W2]:CP,[W3]:CP,[WD]:ST2,[TILE]:'#5d6066',[TILE2]:'#4e5157'},TM={metal:1,[W1]:'#5d6b75',[W2]:'#4b5860',[W3]:'#8d989d',[WD]:MD,[ST]:'#56646e',[ST2]:MD,[CP]:MD,[TILE]:'#5f6b70',[TILE2]:'#525d62'};
const bricks=(b,w,rows,d=.34,cap=1)=>{const n=Math.round(w/.52),l=w/n;b.box(w,rows*.35,d*.7,ST2,0,0,0,{b:0});for(let y=0;y<rows;y++)for(let i=0;i<n;i++)b.box(l-.02,.32,d,ST,-w/2+l*(i+.5),.02+y*.35,0,{jit:.3,b:.05,ry:(b.r()-.5)*.04});if(cap)b.box(w+.1,.12,d+.08,CP,0,rows*.35,0)};
const ribs=(b,w,y,h)=>{b.box(w,h,.08,ME2,0,y,0,{metal:1});const n=Math.round(w/.21);for(let i=0;i<n;i++)b.box(.1,h,.16,ME,-w/2+w/n*(i+.5),y,0,{metal:1,jit:.12})};
const posts=(b,x,h)=>{for(const s of[-1,1])b.box(.2,h,.26,MD,s*x,0,0,{metal:1})};
O.b_window_m=b=>{b.aoH=1;posts(b,1,2.65);ribs(b,2,.05,.9);ribs(b,2,2.02,.45);for(const y of[.95,1.94])b.box(2,.1,.24,MD,0,y,0,{metal:1});for(const x of[-.35,.35])b.cyl(.03,.03,1,MD,x,.98,0,{n:6,metal:1})};
O.b_wdoor_s=O.b_arch_s=b=>frame(b,ST2,ST);O.b_arch_m=b=>frame(b,MD,ME2);
O.b_wdoor_sL=b=>{O.b_wdoorL(b);for(const y of[.2,1.05,1.85])b.box(1.54,.1,.15,MD,.78,y,0,{metal:1})};
O.b_hwall_s=b=>{b.aoH=.8;bricks(b,2.1,3)};O.b_hwall_m=b=>{b.aoH=.8;posts(b,1,1.12);ribs(b,2,.05,1);b.box(2.1,.1,.24,MD,0,1.03,0,{metal:1})};
O.b_dwall_s=b=>{b.aoH=1;bricks(b,2.8,7,.3)};O.b_dwall_m=b=>{b.aoH=1;posts(b,1.38,2.65);ribs(b,2.76,.05,2.4);for(const y of[.4,1.9])b.box(2.76,.16,.22,MD,0,y,0,{metal:1})};
O.b_palisade_s=b=>{b.aoH=1;bricks(b,2.02,5,.36)};O.b_palisade_m=b=>{b.aoH=1;ribs(b,2,.05,1.65);for(const y of[.35,1.4])b.box(2.02,.14,.24,MD,0,y,0,{metal:1});for(let i=0;i<6;i++)b.add(new b.K(.07,.4,5),MD,-.83+i*.33,1.88,0,{metal:1})};
O.b_pgate_s=b=>{for(const s of[-1,1]){for(let y=0;y<7;y++)b.box(.3,.33,.36,ST,s*.94,y*.35,0,{jit:.3,b:.04});b.box(.4,.14,.46,CP,s*.94,2.45,0)}b.box(2.1,.16,.22,WD,0,2.3,0)};
O.b_pgate_sL=b=>{O.b_pgateL(b);for(const y of[.7,1.55])for(const s of[-1,1])b.box(1.54,.08,.05,MD,.78,y,s*.16,{metal:1})};
O.b_wfound=b=>{b.ao=0;b.box(1.96,.3,1.96,WD,0,-.18,0,{b:.02});for(let i=0;i<7;i++)b.box(1.98,.06,.275,W2,0,.12,-.855+i*.285,{jit:.24,b:.01});for(const s of[-1,1]){b.box(2,.16,.08,W1,0,-.05,s*.98,{b:.02});b.box(.08,.16,2,W1,s*.98,-.05,0,{b:.02})}};
O.b_wtfound=b=>{b.ao=0;b.box(1.98,.3,1.98,WD,0,-.18,0,{b:0,warp:v=>{if(v.x>0)v.x=-v.z}});triPl(b,.12,.06,W2)};
O.b_wfound_m=b=>{O.b_found(b)};O.b_wtfound_m=b=>{O.b_tfound(b)};O.b_floor_m=b=>{O.b_sfloor(b)};
addO(O,{});
const TONED=new Set(['b_wfound_m','b_wtfound_m','b_floor_m']);
// Seitenwände unter einem angehobenen Dachteil
const skirt=(b,h,tri)=>{const y=2.62-h;for(const s of tri?[-1]:[-1,1]){b.box(.08,h,2,W1,s*.96,y,0,{b:0,jit:.15});b.box(2,h,.08,W1,0,y,s*.96,{b:0,jit:.15})}if(tri)b.box(2.8,h,.08,W1,0,y,0,{ry:H/2,b:0,jit:.15})};
// ohne eigenes Modell: Holzform in Stein- oder Metallfarben
const mk=(n,b)=>{const i=n.indexOf('#');if(i>0){mk(n.slice(0,i),b);return skirt(b,+n.slice(i+1)*1.2,/troof/.test(n))}const q=/^(.+)_([sm])(L?)$/.exec(n);if(q&&(!O[n]||TONED.has(n)))b.tone=q[2]==='s'?TS:TM;(O[n]||O[q[1]+q[3]])(b)};
export const objGeo=n=>cache['o'+n]??=(()=>{const b=new Geo([...n].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7));mk(n,b);return b.build()})();
export const itemGeo=n=>cache['i'+n]??=(()=>{const b=new Geo(9);b.aoH=.35;const m=ITEM[n]?.m;I[n]?I[n](b):m?SH[m[0]](b,...m.slice(1)):b.box(.4,.4,.4,'#8b9396',0,0,0);return b.build()})();
export const wearGeo=(k,id)=>cache['w'+k+id]??=(()=>{const b=new Geo(5);b.ao=0;const m=ITEM[id].m,c=m[1],d=typeof m[2]==='string'?m[2]:undefined;WEARM[k](b,c,d,/boot/i.test(id)||['hikeboot','leatherb','rubberb'].includes(id));return b.build()})();
export const hasItem=n=>!!I[n]||!!SH[ITEM[n]?.m?.[0]];export const hasObj=n=>!!O[n];
/* Dächer pro Haus */
export function roofGeo(w,d,kind,col,seed){const b=new Geo(seed);b.ao=0;const lx=w>=d;// First entlang der langen Seite
 if(kind==='flat'){b.box(w+.5,.25,d+.5,'#6d6a62',0,2.6,0,{b:0});for(const s of[-1,1]){b.box(w+.6,.45,.25,col,0,2.6,s*(d/2+.2));b.box(.25,.45,d+.6,col,s*(w/2+.2),2.6,0)}
  const g=new Geo(3);for(let i=0;i<Math.max(1,w*d/90|0);i++){const x=(b.r()-.5)*(w-4),z=(b.r()-.5)*(d-4);b.box(1.4,.8,1.1,ME,x,2.85,z,{metal:1});b.cyl(.4,.4,.08,MD,x,3.65,z);b.box(.3,.2,1.6,ME2,x+1,2.85,z)}for(let i=0;i<w*d/14;i++)b.leaves((b.r()-.5)*w*.9,2.88,(b.r()-.5)*d*.9,.4,.05,.4,8,.3,['#66743a','#7d7a3f'],.2)}
 else{const L=lx?w:d,B=lx?d:w,hB=B/2+.45,rise=Math.min(2.6,B*.34),sl=Math.hypot(hB,rise),an=Math.atan2(rise,hB),n=Math.ceil(sl/.42);
  for(const s of[-1,1])for(let i=0;i<n;i++){const t=(i+.5)/n,u=hB*(1-t),y=2.55+rise*t;const seg=Math.max(2,L/1.3|0);for(let k=0;k<seg;k++){if(b.r()<.015)continue;const a=(k+.5)/seg*(L+.8)-(L+.8)/2;
    lx?b.box((L+.8)/seg-.01,.09,sl/n+.12,col,a,y,s*u,{rx:s*(an+.06),jit:.24,b:0}):b.box(sl/n+.12,.09,(L+.8)/seg-.01,col,s*u,y,a,{rz:-s*(an+.06),jit:.24,b:0})}}
  lx?b.box(L+.9,.16,.3,col,0,2.55+rise,0,{jit:.1}):b.box(.3,.16,L+.9,col,0,2.55+rise,0,{jit:.1});
  for(const s of[-1,1])for(let i=0;i<8;i++){const t=(i+.5)/8,ww=B*(1-t);lx?b.box(.14,rise/8+.01,ww,W1,s*(L/2-.02),2.55+rise*i/8,0,{b:0,jit:.15}):b.box(ww,rise/8+.01,.14,W1,0,2.55+rise*i/8,s*(L/2-.02),{b:0,jit:.15})}
  if(w*d>90){const x=lx?w*.25:B*.2,z=lx?B*.2:d*.25;b.box(.7,rise+1,.7,'#8a5a48',x,2.7,-z);b.box(.85,.15,.85,ST2,x,3.7+rise,-z)}
  for(let i=0;i<w*d/18;i++){const t=b.r()*.8,s=b.r()<.5?-1:1,a=(b.r()-.5)*L;const px=lx?a:s*hB*(1-t),pz=lx?s*hB*(1-t):a;b.leaves(px,2.68+rise*t,pz,.35,.08,.35,9,.28,['#66743a','#59682f'],.2)}}
 return b.build()}
