import {TI} from './ticons.js';const ti=k=>`<span class="ti">${TI[k]}</span>`;
// Tastenbelegung: Aktion, Name, Standardtaste. Gespeichert wird nur, was vom Standard abweicht.
import {G} from './util.js';
export const ACT=[['up','Nach oben laufen','KeyW'],['left','Nach links laufen','KeyA'],['down','Nach unten laufen','KeyS'],['right','Nach rechts laufen','KeyD'],['sprint','Rennen','ShiftLeft'],['dodge','Ausweichrolle','Space'],['crouch','Schleichen','ControlLeft'],['auto','Autorun an und aus','KeyG'],
 ['use','Aufheben, durchsuchen, benutzen','KeyE'],['reload','Nachladen, Bauteil drehen','KeyR'],['med','Verband benutzen','KeyQ'],['light','Taschenlampe','KeyF'],
 ['inv','Inventar','KeyI'],['craft','Herstellen','KeyC'],['build','Bauen','KeyB'],['skill','Fähigkeiten','KeyK'],['map','Karte','KeyM'],
 ['camL','Kamera nach links drehen','Comma'],['camR','Kamera nach rechts drehen','Period'],['zin','Näher heran','+'],['zout','Weiter weg','-']];
const DEF=Object.fromEntries(ACT.map(a=>[a[0],a[2]]));
// Zweittasten, solange sie niemand anders belegt
const ALT={ShiftRight:'sprint',ControlRight:'crouch',KeyX:'crouch',Tab:'inv',ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
const NAME={Space:'Leertaste',ShiftLeft:'Umschalt',ShiftRight:'Umschalt rechts',ControlLeft:'Strg',ControlRight:'Strg rechts',AltLeft:'Alt',AltRight:'Alt Gr',Tab:'Tab',CapsLock:'Feststelltaste',Enter:'Eingabe',Backspace:'Rücktaste',Comma:',',Period:'.',Delete:'Entf',Insert:'Einfg',Home:'Pos1',End:'Ende',PageUp:'Bild auf',PageDown:'Bild ab'};
export const code=id=>G.set.keys?.[id]?.[0]||DEF[id];
export const label=id=>{const k=G.set.keys?.[id];if(k)return k[1];const c=DEF[id];return NAME[c]||c.replace(/^Key/,'')};
export const hit=(e,id)=>{const c=code(id);return c===e.code||c===e.key||ALT[e.code]===id&&!ACT.some(a=>code(a[0])===e.code)};
// gedrückt? K enthält die Codes aller gehaltenen Tasten
export const held=(K,id)=>!!K[code(id)]||Object.keys(ALT).some(c=>K[c]&&hit({code:c},id));
export const fixed=e=>/^(Escape|Digit[1-9]|Numpad[1-9]|Arrow\w+|F\d+|Meta\w*|OS\w*|ContextMenu)$/.test(e.code)||!e.code;
// neue Taste setzen; war sie vergeben, bekommt die andere Aktion die bisherige Taste
export function bind(id,e){const cur=[code(id),label(id)],sym=e.key==='+'||e.key==='-',nk=[sym?e.key:e.code,sym?e.key:NAME[e.code]||(e.key.length===1?e.key.toUpperCase():e.code)];const o=ACT.find(a=>a[0]!==id&&(code(a[0])===e.code||code(a[0])===e.key));const s=G.set.keys={...G.set.keys};const put=(i,k)=>{if(k[0]===DEF[i])delete s[i];else s[i]=k};put(id,nk);if(o)put(o[0],cur);G.saveSet();return o}
export const reset=()=>{delete G.set.keys;G.saveSet()};
// [E] in Texten durch die aktuelle Taste ersetzen, am Handy durch den Namen des Knopfs
const REF={E:'use',R:'reload',I:'inv',C:'craft',B:'build',K:'skill',M:'map',',':'camL','.':'camR'},TOUCH={use:ti('hand'),reload:ti('turn'),inv:ti('pack'),craft:'Herstellen',build:ti('hammer'),skill:'Fähigkeiten',map:'Karte',camL:'⟲',camR:'⟳'};
export const tx=s=>(G.input.touch?s.replace('mit Linksklick','mit '+ti('fist')):s).replace(/\[([ERICBKM,.])\]/g,(m,k)=>G.input.touch?TOUCH[REF[k]][0]==='<'?TOUCH[REF[k]]:`„${TOUCH[REF[k]]}“`:`[${label(REF[k])}]`);
