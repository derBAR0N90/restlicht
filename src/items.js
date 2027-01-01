// Gegenstände in Kurzschreibweise: Kennung|Name|Beschreibung|Modell Farben|Werte|Fundorte
// Werte: schlüssel:zahl. sc: was beim Zerlegen herauskommt (ding.menge). Fundorte: Tabelle+Gewicht, tN = ab Beutestufe N, xA-B = Menge
export const MORE={},FIND=[];
const num=v=>/^-?\d*\.?\d+$/.test(v)?+v:v;
const P=(c,st,txt,base={})=>{for(const l of txt.trim().split('\n')){const[id,n,d,m,w='',f='']=l.trim().split('|');const e=MORE[id]={n,d,c,st,...base};e.m=m.trim().split(' ').map(a=>/^[0-9a-f]{6}$/.test(a)?'#'+a:num(a));
 for(const q of w.trim().split(/\s+/))if(q){const i=q.indexOf(':'),k=q.slice(0,i),v=q.slice(i+1);e[k]=k==='sc'?Object.fromEntries(v.split(',').map(s=>{const[a,b]=s.split('.');return[a,+b]})):num(v)}
 let t=1,a=1,b=1;const L=[];for(const q of f.trim().split(/\s+/)){if(!q)continue;let g;if(g=/^t(\d)$/.exec(q))t=+g[1];else if(g=/^x(\d+)-(\d+)$/.exec(q)){a=+g[1];b=+g[2]}else if(g=/^([a-z]+?)([\d.]+)$/.exec(q))L.push([g[1],+g[2]])}for(const[k,v]of L)FIND.push([k,id,v,a,b,t])}};
// ---------- Werkstoffe ----------
P('mat',60,`
charcoal|Holzkohle|Im Feuer aus Holz gebrannt. Für Schmiede, Filter und Pulver.|lump 2a2624 3a3532||crate1 x2-5
coal|Steinkohle|Brennt lange und heiß.|lump 1d1e20 33353a||ind2 rubble1 x2-5
clay|Lehm|Aus Flussufern und Gruben. Für Ziegel und Mörtel.|lump a5683f 8d5633||crate.6 rubble1 x2-4
sand|Sand|Für Glas und Mörtel.|sack d3bd8a||crate1 ind1 rubble2 x3-6
cement|Zement|Bindet Steine dauerhaft.|sack a7a79f 4f6a7a||ind2 tools2 rubble1 x2-4
mortar|Mörtel|Aus Zement und Sand angerührt.|sack b5b0a2||
copper|Kupfer|Rötliches Metall aus Rohren und Spulen.|ingot c1713a||ind2 tools1 rubble1 x1-3
alu|Aluminium|Leicht. Aus Dosen, Fenstern und Fahrzeugen.|ingot c9cfd2||ind2 van1 x1-3
lead|Blei|Schwer und weich. Für Geschosse.|ingot 5d626b||ind2 tools1 car1 x1-3
steel|Stahl|In der Schmiede mit Kohle gehärtet.|ingot 7f8f9a||ind1 t3 x1-3
titan|Titan|Leichter und härter als Stahl. Sehr selten.|ingot d6dbe6||lab.5 mil.6 t4 x1-2
gold|Gold|Leitet hervorragend. Für feine Elektronik.|ingot e0b23a||safe3 t3
pipe|Metallrohr|Wasserrohr, unterarmlang.|pipe 8b9396||ind3 tools3 rubble2 van1 x1-3
spring|Feder|Aus Matratzen, Uhren und Maschinen.|spring b5bcc0||tools2 ind2 car1 x1-4
gear|Zahnrad|Passt zu allem, was sich drehen soll.|gearw 9aa1a4||tools2 ind3 moto2 x1-3
screws|Schrauben|Halten besser als Nägel.|screws b9c0c2||tools6 ind4 crate2 van2 moto2 x4-12
hinge|Scharnier|Für Truhen und Türen.|plate 9a8f6a||tools3 crate1 x1-2
wire|Draht|Zum Binden, Flicken und für Fallen.|coil 9aa1a4||tools3 ind2 crate1 van1 x2-5
cuwire|Kupferdraht|Für alles mit Strom.|coil c1713a||tools2 ind2 x1-4
glass|Glas|Aus Sand geschmolzen oder heil geborgen.|pane bfe0e2||crate1 ind1 x1-3
shard|Glasscherben|Scharf. Zerstoßen wieder einschmelzbar.|shards bfe0e2||rubble4 trash3 x1-4
rubber|Gummi|Von Reifen und Schläuchen.|sheetm 2b2c2d||moto3 car2 ind2 x1-4
glue|Kleber|Hält, was Nägel nicht halten.|tube e0c23a a83a2c||tools3 mail1.5 sew1
resin|Harz|Klebrig. Von Nadelbäumen.|jar c98a2a||camp1.5 x1-3
wax|Wachs|Dichtet ab und brennt langsam.|lump e6d9a8 d8c88e||crate1 mail1 x1-3
oil|Motoröl|Ohne Öl frisst sich jeder Motor fest.|jerry 2f4a5f d6a531||moto4 car2 tools2 van1
fuel|Benzinkanister|Füllt den Tank des Mopeds zur Hälfte.|jerry a83a2c 232425||moto2 car1.2 van1.5 ind1
jerry|Leerer Kanister|An Zapfsäulen und Tanks füllbar.|jerry 8a8a7c 232425||moto2 car1 ind1 tools1
alcohol|Alkohol|Reinigt Wunden und brennt gut.|bottleg d9e6e6 3f6785||med2 lab3 x1-2
acid|Säure|Aus Batterien. Für Chemie und Ätzarbeiten.|bottleg c9d24a 232425||lab4 ind1 t2
sulfur|Schwefel|Gelbes Pulver. Für Schießpulver.|sack e0cf4a||lab3 ind1 farm2 x2-5
niter|Salpeter|Aus Dünger gelöst. Für Schießpulver.|sack e9e6dc||lab3 farm2 x2-5
fert|Dünger|Beete wachsen damit schneller.|sack 4f6b3a d9c79a||farm5 tools1 store1 x1-3
bleach|Chlorreiniger|Ätzend. Reinigt Wasser und Stoff.|jerry d9d4c4 3f6785||kitchen1 store1.5 med1
soap|Seife|Wer sauber bleibt, bleibt gesund.|bar e0c9b8||mail1 store1.5 med1.5
salt|Salz|Macht Fleisch haltbar.|boxi 3f6785 d9d4c4||kitchen3 store2 food1 x1-3
sugar|Zucker|Für Marmelade und Teig.|boxi d9d4c4 a83a2c||kitchen3 store2 food1 x1-3
flour|Mehl|Für Brot und Pfannkuchen.|sack e9e2d0||kitchen3 store2 food2 x1-4
yeast|Hefe|Lässt Teig aufgehen.|pouch d9b98a a83a2c||kitchen1.5 store1.5 x1-2
thread|Garn|Zum Nähen. Aus Stoff oder Fasern gedreht.|spool c0533a||sew6 fashion3 mail1 clothes1 x1-4
needle|Nadel|Ohne sie näht niemand.|needle c3cacc||sew3 med1 mail1
canvas|Segeltuch|Dicht gewebt, für Taschen und Planen.|fold a09a78||sew3 camp2 ind1 x1-3
denim|Jeansstoff|Robuster Stoff aus alten Hosen.|fold 3f5a80||sew2 fashion3 clothes2 x1-3
wool|Wolle|Hält auch nass noch warm.|ball d9d0ba||sew3 clothes2 farm2 x1-4
fur|Fell|Von erlegten Tieren. Sehr warm.|hide 8d6a45||camp.6
strap|Lederriemen|Aus Leder geschnitten.|strapm 7a4d2d||sew2 clothes1 farm1 x1-3
kevlar|Kevlar|Fasern, die Kugeln aufhalten.|fold d3b94a||mil1.5 locker.6 t3 x1-2
foam|Schaumstoff|Polstert Helme und Sitze.|block d8cf9a||sew2 ind1 car1 x1-3
buckle|Schnalle|Für Gürtel und Gurte.|buckle c9a23a||sew3 fashion2 x1-2
feather|Federn|Damit fliegen Pfeile gerade.|feathers e8e2d2||farm4 camp1 x2-6
bone|Knochen|Hart und spitz zu schleifen.|bone e0d8c0||rubble1 trash.6 x1-2
fat|Tierfett|Für Seife, Kerzen und die Pfanne.|lump e8dcb8 d8c89a||
circuit|Platine|Heil geblieben. Herz jeder Elektronik.|board 3f7a4c||lab3 mail1 ind1 van.6 x1-2
chip|Mikrochip|Winzig und wertvoll.|chipm 232425||lab3 safe.6 mil1 t3 x1-2
led|Leuchtdiode|Braucht fast keinen Strom.|ledm a8e04a||mail1 lab1.5 tools1 x1-4
motor|Elektromotor|Aus Haushaltsgeräten und Maschinen.|motorm 7d8486 c1713a||ind2 tools1.5 kitchen.6
sensor|Sensor|Erkennt Bewegung und Wärme.|sensorm d8d4c4 232425||lab2 mil1.5 t3
solar|Solarzelle|Macht aus Sonne Strom.|pane 2f4a7a||camp.7 lab1 ind.7 t2
magnet|Magnet|Aus Lautsprechern und Motoren.|magnetm a83a2c||tools1 ind1 lab1
lens|Linse|Geschliffenes Glas.|lensm bfe0e2||lab2 safe.4 mail.5
bulb|Glühbirne|Heil, ein kleines Wunder.|bulbm f4eebc||mail1.5 store1 tools1.5 kitchen1 x1-2
fuse|Sicherung|Schützt Leitungen vor dem Durchbrennen.|fusem d9d4c4||tools2 van1 ind1 x1-3
plate|Stahlplatte|Dickes Blech für Panzerungen.|sheetm 6a757c||ind1 mil1 t3 x1-2
rod|Stahlstab|Gerade und unnachgiebig.|rodm 8b9396||ind2 tools2 rubble2 x1-3
casing|Patronenhülsen|Leer geschossen, wieder zu füllen.|casings c9a23a||guns3 mil3 locker2 x6-20
primer|Zündhütchen|Der Funke in jeder Patrone.|casings b5653a||guns3 mil2 t2 x6-16
bullet|Geschosse|Aus Blei gegossen.|bullets 7d8486||guns2 t2 x6-16
gunparts|Waffenteile|Verschluss, Abzug, Schlagbolzen.|gunp 33373a||guns4 mil2 locker1 t2 x1-2
barrelp|Gewehrlauf|Gezogen und ohne Rost.|pipe 33373a||guns2 mil1 t3
stock|Gewehrschaft|Aus Nussbaumholz.|stockm 6e4c2b||guns2 t2
paper|Papier|Zum Anfeuern und Notieren.|papers e9e2d0||mail5 store1 x2-6
card|Pappe|Aus Kartons. Brennt gut, isoliert etwas.|fold b08a57||trash3 crate2 store1 x1-4
paint|Farbe|Halb voll, noch flüssig.|bucket 9aa1a4 3f6785||tools3 crate1
tarp|Plane|Hält Regen ab.|fold 3f6b8a||tools2 camp2 van1 ind1
carbon|Kohlefaser|Aus Sportgeräten und Flugzeugen.|sheetm 1f2124||lab1 mil.7 t4 x1-2
ash|Asche|Ergibt mit Fett Seife.|sack 6b6a66||
zipper|Reißverschluss|Für Jacken und Taschen.|zipperm c9a23a||sew3 fashion2 x1-2
hose|Gummischlauch|Für Benzin, Wasser und Druckluft.|coil 232425||moto2 tools2 med.7 x1-2
bearing|Kugellager|Lässt Räder leicht laufen.|ringm b9c0c2||moto3 ind2 tools1 x1-2`);
// ---------- Teile fürs Moped ----------
P('part',5,`
mframe|Mopedrahmen|Verbogen, aber zu retten. Steckt in Mopedwracks und Werkstätten.|mfr 8a3a2a|sc:scrap.10|moto1.6 t2
mengine|Defekter Motor|Ein 50er-Zweitakter mit Kolbenfresser. An der Technikbank reparieren.|mengm 6a6f72 8a4a2a|sc:scrap.8,gear.1|moto2 t2
mengine2|Überholter Motor|Springt an. Gehört in ein Moped.|mengm 9aa1a4 c1713a|sc:scrap.8,gear.2|moto.25 t4
mwheel|Mopedrad|Felge mit frischem Reifen.|wheelm 232425 9aa1a4|sc:rubber.2,alu.1|moto.8 t3
mrim|Felge|Ohne Reifen nur laut.|ringm 9aa1a4|sc:alu.2|moto3 t2 x1-2
mchain|Antriebskette|Geölt und heil.|chainm 7d8486|sc:scrap.3|moto1.2 t2
mcarb|Vergaser|Mischt Benzin und Luft.|sensorm 9aa1a4 c9a23a|sc:alu.1,screws.3|moto1.6 t2
mplug|Zündkerze|Kleiner Funke, große Wirkung.|plugm e9e2d0|sc:scrap.1|moto4 car2 tools1
mtank|Mopedtank|Dicht, mit Deckel.|tankm a83a2c|sc:sheet.2|moto1 t2
mlight|Scheinwerfer|Damit man nachts sieht, was man umfährt.|lampm 33373a f4eebc|sc:glass.1,elec.1|moto1.6 car1 t2
mseat|Sitzbank|Mit Klebeband geflickt.|seatm 232425|sc:foam.2,leather.1|moto1.4 t2
mbar|Lenker|Mit Gasgriff und Bremshebel.|mbarm 9aa1a4|sc:pipe.1,rubber.1|moto1.4 t2
mpipe|Auspuff|Dämpft ein wenig.|pipe 8a5a3a|sc:scrap.3|moto1.6 t2`);
// ---------- Essen: Dosen und Vorräte ----------
P('food',10,`
ravioli|Ravioli|Dosenklassiker aus der Studentenzeit.|can a83a2c f0dfae|food:36 water:4|kitchen3 store3 food1
goulashc|Gulaschsuppe|Aus der Dose, mit echten Fleischstücken.|can 7a3b22 f0dfae|food:38 water:8|kitchen2 store2 mil1
corned|Corned Beef|Salzig und fettig.|tin 8a2f2a d9c79a|food:34 water:-4|kitchen2 store2 mil2
sardines|Sardinen|In Öl.|tin 3f6785 d9d4c4|food:22|kitchen2 store2 camp1
tomsoup|Tomatensuppe|Schmeckt kalt wie Gazpacho.|can c0402e f4e6c0|food:22 water:14|kitchen3 store2
peasc|Erbsen|Junge Erbsen, sehr fein.|can 4f7a3a f0dfae|food:18 water:6|kitchen3 store2
cornc|Dosenmais|Süß, knackig.|can d6a531 4f6b3a|food:20 water:6|kitchen3 store2
dogfood|Hundefutter|Es ist Nahrung. Mehr muss man nicht wissen.|can 5a4a3a d6a531|food:26 sick:.12|kitchen1 store2 trash1
pineapple|Ananas|In Scheiben, im eigenen Saft.|can e0c23a 4f7a3a|food:20 water:16|kitchen2 store2
fruitc|Obstcocktail|Die Kirschen sind abgezählt.|can d9745a fff0c0|food:22 water:16|kitchen2 store2
olives|Oliven|Ein Glas voll Urlaub.|jar 6b7a35|food:16 water:-2|kitchen1.5 store1
kraut|Sauerkraut|Vitamin C aus dem Glas.|jar d8cf9a|food:18 water:6|kitchen2 store1.5 farm1
pickles|Saure Gurken|Auch das Wasser ist trinkbar.|jar 7f9a45|food:12 water:12|kitchen2 store1.5 farm1
milkcan|Kondensmilch|Süß und dick.|can e9e2d0 3f6785|food:20 water:10|kitchen1.5 store1.5
peastew|Erbseneintopf|Bundeswehrbestand.|can 5a5f3a d9c79a|food:44 water:8|mil3 store1 t2
chili|Chili con Carne|Wärmt von innen.|can 8a2f2a e0c23a|food:40 water:4 warm:1|kitchen1.5 store1.5
fishc|Heringsfilet|In Tomatensoße.|tin c0402e e9e2d0|food:26|kitchen2 store2
liver|Leberwurst|Im Glas eingekocht.|jar a0705a|food:28|kitchen1.5 farm2
jam|Marmelade|Erdbeere, hausgemacht.|jar b0283a|food:20 water:4|kitchen2 store1 farm1.5
honey|Honig|Verdirbt nie.|jar d6952a|food:24 hp:4|kitchen1.5 farm2 store1
peanut|Erdnussbutter|Reine Energie.|jar a8743a|food:36 water:-6|kitchen1.5 store1.5
ketchup|Ketchup|Macht alles erträglicher.|bottleg b0281e d9d4c4|food:8|kitchen2 store1 vend1
pasta|Nudeln|Roh kaum essbar. Kochen!|boxi d6a531 3f6785|food:8 water:-6|kitchen4 store4 food1 x1-2
rice|Reis|Ein Beutel reicht weit.|pouch e9e6dc 4f7a3a|food:6 water:-6|kitchen4 store4 food1 x1-2
oats|Haferflocken|Mit Wasser wird Brei daraus.|boxi c8a46a 8a5a36|food:14 water:-4|kitchen3 store3 farm1 x1-2
crisp|Knäckebrot|Trocken und fast ewig haltbar.|boxi c8a46a a83a2c|food:20 water:-5|kitchen3 store3
zwieback|Zwieback|Wenn der Magen streikt.|boxi d9b06a 3f6785|food:16 water:-4|kitchen2 store2 med1
crackers|Kräcker|Salzig und knusprig.|boxi d6a531 a83a2c|food:16 water:-5|kitchen2 store3 vend3
cereal|Frühstücksflocken|Mit Spielzeug in der Packung.|boxi c0533a e0c23a|food:20 water:-3|kitchen3 store2
choco|Schokolade|Ein kleines Stück Normalität.|barw 5a3322 a83a2c|food:18 stam:1|kitchen2 store3 vend5 mail1
candy|Bonbons|Zucker pur.|pouch d9459a e0c23a|food:8 stam:1|store2 vend4 mail2 kitchen1 x1-3
gum|Kaugummi|Hilft gegen gar nichts.|barw d9d4c4 3f9a8a|food:2|vend4 mail2 car2
cookies|Kekse|Nur leicht zerbröselt.|pouch b07a3a 5a3322|food:20 water:-3|kitchen2 store3 vend3
muesli|Müsliriegel|Passt in jede Tasche.|barw c8a46a 4f7a3a|food:16|vend5 store3 camp2 car1
energybar|Energieriegel|Für Sportler und Überlebende.|barw 3f6785 e0c23a|food:24 stam:1|vend3 mil2 camp2 store1
jerky|Trockenfleisch|Zäh und lange haltbar.|strips 6a3422|food:28 water:-5|camp2 store1.5 car1 vend1
nuts|Nüsse|Viel Energie auf wenig Platz.|pouch a8743a 5a4a2a|food:22 water:-4|store2 vend3 camp1 kitchen1
popcorn|Popcorn|Für den Film, der nie mehr läuft.|pouch e9e2d0 c0402e|food:12 water:-5|vend2 store1 kitchen1
cheese|Käse|Der Schimmel gehört vielleicht dazu.|wedge e0b84a|food:26 sick:.05|food3 farm2
butter|Butter|Überraschend frisch.|block f0dc8a|food:20 water:-2|food2 farm1
eggpow|Eipulver|Ergibt Omelett.|boxi e0c23a d9d4c4|food:10 water:-5|store1 mil2 kitchen1
mre1|Feldration Rind|Komplettes Gericht mit Heizbeutel.|pouch 5a5f3a 33352c|food:65 water:5 warm:1|mil5 t2
mre2|Feldration Nudeln|Besser als ihr Ruf.|pouch 6b6f47 33352c|food:58 water:5 warm:1|mil5 t2
mre3|Feldration Huhn|Unter Soldaten begehrt.|pouch 7a7350 33352c|food:72 water:6 hp:8 warm:1|mil3 t3
babyfood|Babybrei|Mild, nahrhaft, etwas traurig.|jar d98a4a|food:14 water:8 hp:3|kitchen1 store1.5 med1`);
// ---------- Frisches und Rohes ----------
P('food',20,`
apple|Apfel|Von alten Bäumen am Wegrand.|fruit b8322a|food:10 water:8|food2 farm4 kitchen1 x1-3
pear|Birne|Überreif und süß.|pearf a8a83a|food:10 water:9|food2 farm3 x1-3
cherry|Kirschen|Eine Handvoll.|berrym 8a1f2a|food:6 water:6|farm2 x2-5
plum|Pflaumen|Blau und saftig.|fruit 4a3a6a|food:8 water:8|farm2 food1 x1-4
carrot|Karotte|Knackig und gesund.|root d9742a|food:9 water:3|farm3 food2 x1-4
onion|Zwiebel|Treibt Tränen in die Augen.|fruit c08a4a|food:6 water:2|farm3 kitchen2 food1 x1-3
garlic|Knoblauch|Hilft auch nicht gegen Zombies.|fruit e6dfd0|food:3 hp:2|farm2 kitchen1 x1-3
cabbage|Kohl|Ein ganzer Kopf.|cabb 7f9a5a|food:14 water:8|farm3 food1 x1-2
tomato|Tomate|Sonnenwarm.|fruit c8362a|food:7 water:9|farm3 food1 x1-4
cucumber|Gurke|Fast nur Wasser.|longv 4f7a3a|food:5 water:14|farm2 food1 x1-3
pumpkin|Kürbis|Reicht für mehrere Mahlzeiten.|pump d9822a|food:22 water:8|farm2.5
beet|Rote Bete|Färbt alles.|root 7a2340|food:10 water:4|farm2 x1-3
pepper|Paprika|Süß, mit Biss.|fruit d9502a|food:7 water:7|farm2 food1 x1-2
egg|Ei|Roh ein Wagnis.|eggm e6d0b0|food:8 sick:.25|farm4 food1.5 x1-4
bread|Altes Brot|Hart, aber ehrlich.|loaf b07a3a|food:24 water:-4|kitchen1.5 food1.5
roll|Brötchen|Selbst gebacken.|bun c8924a|food:16|
trout|Forelle|Roh. Frisch aus dem Fluss.|fishm 7d8f86|food:12 sick:.45|
perch|Barsch|Roh, mit Gräten.|fishm 8a8a4a|food:10 sick:.45|
bacon|Speck|Geräuchert und salzig.|strips a8483a|food:26 water:-4|food2 farm1.5
sausage|Wurst|Roh, sollte auf den Grill.|sausg a85a4a|food:14 sick:.3|food2
nettle|Brennnessel|Jung geerntet für Tee und Suppe.|herb 5d7a2e|food:3 water:1|
rosehip|Hagebutten|Vitaminreich.|berrym c0402e|food:5 water:2 hp:1|camp1 x2-5`);
// ---------- Gekochtes ----------
P('food',5,`
friedfish|Gebratener Fisch|Mit knuspriger Haut.|fishm b07a3a|food:40 hp:6|
smokedmeat|Räucherfleisch|Haltbar und kräftig.|strips 7a3a22|food:46 hp:4|
grilled|Grillwurst|Duftet bis ins Nachbardorf.|sausg 7a3a1e|food:32 hp:3|
friedegg|Spiegelei|Mit flüssigem Dotter.|eggf f4eee0|food:20 hp:3|
omelette|Omelett|Mit Pilzen und Zwiebeln.|eggf e0b84a|food:44 hp:8|
porridge|Haferbrei|Warm und sättigend.|bowlf c8a46a|food:38 water:12 hp:4 warm:1|
noodles|Nudeln mit Soße|Fast wie zu Hause.|bowlf c0402e|food:52 water:10 hp:6|
ricepan|Reispfanne|Mit allem, was das Beet hergibt.|bowlf d9b94a|food:56 water:8 hp:8|
vegsoup|Gemüsesuppe|Füllt Magen und Wasserhaushalt.|bowlf d9822a|food:42 water:30 hp:10 warm:1|
fishsoup|Fischsuppe|Nach Art der Küste.|bowlf c98a5a|food:52 water:28 hp:12 warm:1|
pumpsoup|Kürbissuppe|Samtig und warm.|bowlf d9742a|food:50 water:26 hp:10 warm:1|
nettlesoup|Brennnesselsuppe|Kostet nichts und hilft.|bowlf 5d7a2e|food:24 water:24 hp:8 warm:1|
goulash|Gulasch|Lange geschmort. Das Festmahl der Endzeit.|bowlf 7a3322|food:90 water:18 hp:25 warm:1|
huntstew|Jägertopf|Fleisch, Pilze, Kohl.|bowlf 6a4a2a|food:84 water:20 hp:22 warm:1|
freshbread|Frisches Brot|Allein der Geruch macht satt.|loaf c8823a|food:48 hp:6|
pancakes|Pfannkuchen|Mit Marmelade unschlagbar.|stackf d9a04a|food:46 hp:6|
potpan|Kartoffelpuffer|Goldbraun.|stackf b07a2a|food:42 hp:5|
grillcorn|Gegrillter Mais|Mit Salz.|longv d6a531|food:30 hp:3|
applesauce|Apfelmus|Ohne Zucker, fast.|jar d9c07a|food:28 water:14 hp:3|
friedmush|Gebratene Pilze|Jetzt ohne Risiko.|bowlf a5754a|food:26 hp:3|
pizza|Pizza|Ja, wirklich.|pizzam d9a04a|food:80 hp:16|
burger|Burger|Mit Fleisch von heute Morgen.|burgerm c8823a|food:72 hp:14|
cake|Kuchen|Irgendwer hat bestimmt Geburtstag.|wedge e0a0a8|food:60 hp:12 stam:1|`);
// ---------- Getränke ----------
P('food',10,`
cola|Cola|Warm und ohne Kohlensäure. Trotzdem gut.|cansoda 8a1f1a|food:6 water:28 stam:1|vend6 store3 food2
energy|Energydrink|Verleiht keine Flügel, aber Ausdauer.|cansoda 2f6a3a|water:22 stam:1 fast:45|vend4 store1.5 car1
mineral|Mineralwasser|Versiegelt.|bottlep a8d0e0|water:50 back:bottle|vend4 store3 food2
icetea|Eistee|Pfirsichgeschmack.|bottlep c98a3a|food:5 water:34 back:bottle|vend3 store2
juice|Apfelsaft|Naturtrüb.|bottleg c9a23a 4f7a3a|food:10 water:36|food2 store1.5 farm1
milk|H-Milch|Noch vor dem Datum.|boxi e9e6e0 3f6785|food:14 water:30|food2 store1.5
beer|Bier|Beruhigt. Ein bisschen zu sehr.|bottleg 5a3a1a d6a531|food:10 water:14 hp:3|food2 store2 kitchen1 trash.5
wine|Wein|Ein guter Jahrgang.|bottleg 3a4a2a 7a2340|food:8 water:10 hp:4|kitchen1 food1 store1 safe1
vodka|Wodka|Desinfiziert innen und außen.|bottleg d9e6e6 a83a2c|water:-8 hp:6 warm:1|kitchen1 store1 food1 mil.6
coffee|Kaffee|Schwarz, heiß, wach.|mugf 3a2418|water:22 warm:1 stam:1 fast:90|
tea|Kräutertee|Wärmt und lindert.|mugf 9a6a2a|water:30 warm:1 hp:8|
chocdrink|Heiße Schokolade|Gegen kalte Nächte.|mugf 5a3322|food:18 water:24 warm:1 hp:6|
isotonic|Sportgetränk|Gleicht Salzverlust aus.|bottlep 4aa0d0|food:4 water:48 stam:1 back:bottle|vend2 store1 med1
cideri|Beerensaft|Aus eigener Ernte gepresst.|bottlep 8a1f3a|food:8 water:42 hp:3 back:bottle|
beans2|Kaffeebohnen|Gemahlen und aufgebrüht ein Lebensretter.|pouch 3a2418 a83a2c|food:1|kitchen2 store1.5 x1-2`);
// ---------- Medizin ----------
P('med',5,`
rag|Notverband|Aus altem Stoff. Besser als nichts.|roll b8a988|hp:8 bleed:1|trash1
sterile|Steriler Verband|Sauber verpackt. Heilt 32.|roll f4f2ea|hp:32 bleed:1|med4 mil2 t2 x1-2
tourni|Tourniquet|Stoppt jede Blutung sofort.|strapm 2b2c2d|bleed:1 hp:6|med2 mil2 t2
splint|Schiene|Richtet verletzte Beine und Füße.|splintm a97f4e|inj:1 hp:12|med2
suture|Nahtset|Nadel und Faden für tiefe Wunden. Heilt 45.|kitm d9e6e0 3f6785|hp:45 bleed:1 inj:1|med2 t3
disinf|Desinfektionsmittel|Gegen Infektionen.|bottleg bfe0e2 a83a2c|cure:1 hp:6|med4 lab1
iodine|Jod|Brennt, aber wirkt.|bottleg 6a3a1a d9d4c4|cure:1 hp:10|med3
morphine|Morphium|Nimmt jeden Schmerz. Heilt 60 und füllt Ausdauer.|syr d9d4c4 a83a2c|hp:60 stam:1 inj:1|med1 mil1.5 t3
adrenal|Adrenalin|90 Sekunden lang schneller.|syr e0c23a a83a2c|hp:15 stam:1 fast:90|med1 mil1 lab1 t3
saline|Kochsalzinfusion|Heilt 55 und löscht Durst.|ivbag d0e6ea|hp:55 water:50|med2 t3
bloodbag|Blutkonserve|Gekühlt gelagert. Heilt 90.|ivbag 8a1f1a|hp:90|med1 lab1 t4
vitamins|Vitamine|Stärken die Abwehr.|pillb d98a2a|hp:6 food:4 cure:1|med3 store1 mail1
coaltab|Kohletabletten|Gegen verdorbenes Essen.|pillb 2a2624|cure:1|med3 camp1
aspirin|Aspirin|Heilt 15.|blister e9e6e0|hp:15|med5 mail2 kitchen1 x1-2
ibu|Ibuprofen|Heilt 22.|blister d9745a|hp:22 stam:1|med4 mail1 x1-2
cough|Hustensaft|Klebrig und süß.|bottleg 7a2340 d9d4c4|hp:10 warm:1|med3 store1
ointment|Wundsalbe|Heilt 20 und hilft wunden Füßen.|tube d9e6e0 4f7a3a|hp:20 inj:1|med3 camp1
caffeine|Koffeintabletten|Zwei Minuten schneller auf den Beinen.|pillb a8743a|stam:1 fast:120|med2 mil1 mail1
antidote|Breitband-Antidot|Aus dem Labor. Heilt Krankheit und 40 Leben.|syr 4aa0d0 d9d4c4|cure:1 hp:40|lab2 t4
surgkit|Chirurgisches Besteck|Heilt vollständig.|kitm 9aa1a4 a83a2c|hp:200 bleed:1 inj:1 cure:1|med.7 lab1 t4
poultice|Kräuterumschlag|Aus Wildkräutern. Heilt 24.|roll 7a8a4a|hp:24 bleed:1|
herbmed|Kräuterarznei|Senkt Fieber ohne Apotheke.|jar 4f6b3a|cure:1 hp:12|
footcare|Blasenpflaster|Für alle, die ohne Schuhe losliefen.|blister d8a08c|inj:1 hp:4|med3 camp2 mail1 x1-3
trauma|Trauma-Kit|Militärisch. Heilt 120.|kitm 5a5f3a a83a2c|hp:120 bleed:1 inj:1|mil1 t4`);
P('mat',20,`
yarrow|Schafgarbe|Stillt Blutungen. Wächst auf Wiesen.|herb e6e0d0||camp1 x1-3
chamom|Kamille|Beruhigt Magen und Gemüt.|herb f0e08a||camp1 kitchen.6 x1-3
comfrey|Beinwell|Gegen Prellungen und wunde Füße.|herb 7a5a8a||camp1 x1-3
hops|Hopfen|Klettert an alten Zäunen.|herb a8b84a||farm1 x1-3`);
// ---------- Nahkampf und Werkzeug ----------
P('weapon',1,`
stoneknife|Steinmesser|Scharfkantiger Stein mit Griff.|knifew 85857c 6e4c2b .2|dmg:12 sp:.34 rg:1.4 lvl:0 k:blade dur:45 style:stab bleed:.15|
boneknife|Knochenmesser|Leicht und spitz.|knifew e0d8c0 6e4c2b .24|dmg:14 sp:.33 rg:1.45 lvl:0 k:blade dur:60 style:stab bleed:.25|
kitknife|Küchenmesser|Für Gemüse gedacht.|knifew c3cacc 232425 .24|dmg:15 sp:.34 rg:1.5 lvl:0 k:blade dur:60 style:stab bleed:.3|kitchen3 store.6
huntknife|Jagdmesser|Breite Klinge, fester Griff.|knifew b9c0c2 6e4c2b .28|dmg:22 sp:.34 rg:1.55 lvl:0 k:blade dur:150 style:stab bleed:.4|camp1.5 locker1 guns1 t2
combknife|Kampfmesser|Geschwärzt, beidseitig geschliffen.|knifew 3a3d40 232425 .3|dmg:30 sp:.32 rg:1.6 lvl:0 k:blade dur:220 style:stab bleed:.5|mil1.2 guns1 t3
cleaver|Fleischerbeil|Hackt durch Knochen.|cleaverm c3cacc 6e4c2b|dmg:28 sp:.44 rg:1.55 lvl:1 k:blade dur:130 bleed:.4|kitchen1 food.5
screwdr|Schraubendreher|Zur Not auch eine Waffe.|screwd b9c0c2 a83a2c|dmg:13 sp:.32 rg:1.3 lvl:0 k:blade dur:80 style:stab bleed:.2|tools3 van1 car1 mail.7
scissors|Schere|Schneidet Stoff und manchmal Zombies.|scissorm b9c0c2 a83a2c|dmg:12 sp:.33 rg:1.3 lvl:0 k:blade dur:60 style:stab|sew3 mail1 kitchen1
icepick|Eispickel|Klein, gemein, effektiv.|screwd c3cacc 6e4c2b|dmg:20 sp:.36 rg:1.45 lvl:0 k:blade dur:100 style:stab bleed:.3|camp1 kitchen.5
hammer|Hammer|Werkzeugstufe 1.|hammerm 7d8486 6e4c2b .8|dmg:20 sp:.45 rg:1.5 lvl:1 k:blunt dur:180 kb:1.2|tools4 van1.5 crate.7 ind1
mallet|Holzhammer|Leise und stumpf.|hammerm a97f4e 6e4c2b 1|dmg:17 sp:.5 rg:1.55 lvl:0 k:blunt dur:90 kb:1.3|tools1.5 camp1
hatchet|Handbeil|Klein und handlich. Werkzeugstufe 1.|axew 9aa1a4 a97f4e .8|dmg:24 sp:.46 rg:1.6 lvl:1 k:axe dur:180|camp2 tools1.5 farm1.5 crate.5
splitaxe|Spaltaxt|Ein Hieb, ein Scheit. Werkzeugstufe 2.|axew 7d8486 6e4c2b 1.2|dmg:46 sp:.68 rg:1.95 lvl:2 k:axe dur:300 two:1 kb:1.5|farm1 tools1 t2
boardaxe|Enteraxt|Leicht und mit Dorn. Werkzeugstufe 2.|axew 4a5054 33373a 1|dmg:44 sp:.48 rg:1.85 lvl:2 k:axe dur:380 bleed:.35|mil.5 guns.6 t4
wrench|Schraubenschlüssel|Handlich und hart.|wrenchm 9aa1a4 .8|dmg:22 sp:.43 rg:1.5 lvl:1 k:blunt dur:260 kb:1.1|tools3 moto3 van1.5 car1
pipewr|Rohrzange|Schwer. Zerlegt Maschinen. Werkzeugstufe 2.|wrenchm a83a2c 1.15|dmg:31 sp:.52 rg:1.65 lvl:2 k:pry dur:320 kb:1.4|tools1.5 ind1 moto1 t2
tireiron|Radkreuz|Liegt in fast jedem Kofferraum.|crossm 7d8486|dmg:24 sp:.48 rg:1.6 lvl:1 k:pry dur:240|car2.5 moto2 van1
leadpipe|Bleirohr|Der Klassiker im Salon.|rodw 6a6f78 .8|dmg:27 sp:.56 rg:1.7 lvl:1 k:blunt dur:170 kb:1.6|ind1.5 rubble1.5
metpipe|Metallknüppel|Ein Rohr mit Griffband.|rodw 8b9396 .9|dmg:25 sp:.5 rg:1.75 lvl:1 k:blunt dur:190 kb:1.4|
rebar|Bewehrungsstahl|Aus einer Ruine gebrochen.|rodw 8a4a2a 1|dmg:24 sp:.5 rg:1.85 lvl:1 k:blunt dur:150 kb:1.2|rubble3
basebat|Baseballschläger|Gutes Eschenholz.|batw a97f4e|dmg:26 sp:.5 rg:1.85 lvl:1 k:blunt dur:150 kb:1.7|mail.7 car.8 clothes.7 locker1
metbat|Aluschläger|Klingt bei jedem Treffer.|batw c9cfd2|dmg:33 sp:.48 rg:1.9 lvl:1 k:blunt dur:260 kb:1.9|locker1 clothes.5 t2
barbbat|Stacheldrahtschläger|Mit besten Grüßen.|batw 6e4c2b 9aa1a4|dmg:42 sp:.52 rg:1.9 lvl:1 k:blunt dur:170 kb:1.7 bleed:.6|
sawclub|Sägeblattkeule|Ein Sägeblatt in einem Schläger.|sawclubm a97f4e c3cacc|dmg:54 sp:.58 rg:1.95 lvl:1 k:axe dur:160 kb:1.4 bleed:.7|
golf|Golfschläger|Eisen sieben.|golfm c3cacc 232425|dmg:22 sp:.46 rg:1.95 lvl:0 k:blunt dur:80 kb:1.1|clothes.6 car.7 mail.4
hockey|Eishockeyschläger|Reichweite vor Kraft.|hockeym a97f4e 232425|dmg:20 sp:.47 rg:2 lvl:0 k:blunt dur:90 kb:1.3|clothes.6 locker.7
pan|Bratpfanne|Gusseisen. Kocht und klopft.|panm 33373a|dmg:24 sp:.5 rg:1.5 lvl:0 k:blunt dur:220 kb:1.8|kitchen2.5 store.5
rolling|Nudelholz|Großmutters Argument.|rollp c8a46a|dmg:15 sp:.44 rg:1.45 lvl:0 k:blunt dur:80|kitchen1.5
shovel|Schaufel|Gräbt Erde und Lehm. Werkzeugstufe 1.|shovelm 7d8486 a97f4e|dmg:28 sp:.6 rg:2.1 lvl:1 k:pick dur:200 two:1 kb:1.5|tools2 farm2 van.7
spade|Klappspaten|Militärisch, scharf geschliffen.|shovelm 4c5131 33373a .7|dmg:31 sp:.48 rg:1.7 lvl:1 k:pick dur:260|mil1.2 camp.7 t2
pickpro|Spitzhacke|Für harten Stein. Werkzeugstufe 2.|pickw 7d8486 a97f4e|dmg:34 sp:.6 rg:1.9 lvl:2 k:pick dur:340 two:1|ind1 tools1 t2
pitch|Mistgabel|Drei Zinken, viel Abstand.|pitchm 7d8486 a97f4e|dmg:30 sp:.58 rg:2.5 lvl:0 k:blade dur:150 style:stab bleed:.3|farm3
sickle|Sichel|Mäht Gras in einem Zug.|sicklem b9c0c2 6e4c2b|dmg:23 sp:.4 rg:1.6 lvl:0 k:blade dur:140 bleed:.4|farm2.5 tools.5
scythe|Sense|Der Tod trägt eine ähnliche.|scythem b9c0c2 6e4c2b|dmg:44 sp:.74 rg:2.5 lvl:0 k:blade dur:150 two:1 bleed:.5|farm1.2 t2
kukri|Kukri|Gebogene Klinge, tiefe Schnitte.|sword 9aa1a4 232425 .5|dmg:40 sp:.4 rg:1.7 lvl:1 k:blade dur:260 bleed:.55|guns.7 safe.7 t3
saber|Säbel|Hing jahrelang über einem Kamin.|sword c3cacc c9a23a .8|dmg:46 sp:.46 rg:2.1 lvl:0 k:blade dur:220 bleed:.5|safe1 mail.2 t3
katana|Katana|Scharf genug, um es ernst zu meinen.|sword dfe6e8 232425 .95|dmg:62 sp:.42 rg:2.25 lvl:0 k:blade dur:280 bleed:.7|safe1 t5
longsword|Langschwert|Aus dem Museum der Hauptstadt.|sword b9c0c2 7a5a2a 1|dmg:66 sp:.58 rg:2.35 lvl:0 k:blade dur:360 two:1 bleed:.5 kb:1.6|safe.8 t5
mace|Streitkolben|Aus Zahnrädern geschweißt.|macem 7d8486 33373a|dmg:48 sp:.56 rg:1.8 lvl:2 k:blunt dur:320 kb:2.2|
warham|Kriegshammer|Stahlkopf mit Dorn. Werkzeugstufe 3.|hammerm 4a5054 33373a 1.5|dmg:72 sp:.78 rg:2.1 lvl:3 k:all dur:520 two:1 kb:3|
knifespear|Messerspeer|Ein Messer an einem langen Stiel.|spearw c3cacc 6e4c2b|dmg:34 sp:.58 rg:2.75 lvl:0 k:blade dur:130 style:stab bleed:.35|
steelspear|Stahlspeer|Durchbohrt zwei auf einmal.|spearw b9c0c2 33373a|dmg:52 sp:.58 rg:2.9 lvl:0 k:blade dur:320 style:stab bleed:.45|
halberd|Hellebarde|Axt, Speer und Haken in einem.|halbm b9c0c2 6e4c2b|dmg:60 sp:.76 rg:2.7 lvl:2 k:axe dur:300 two:1 kb:1.8 bleed:.4|
baton|Schlagstock|Polizeiausrüstung.|rodw 232425 .7|dmg:25 sp:.42 rg:1.65 lvl:0 k:blunt dur:300 kb:1.5|locker2.5 t2
stunbat|Elektroschlagstock|Der Stoß wirft Gegner zurück.|stunm 232425 e0c23a|dmg:38 sp:.46 rg:1.7 lvl:0 k:blunt dur:200 kb:3.5|locker.6 t4
guitar|E-Gitarre|Ein letztes Konzert.|guitarm a83a2c|dmg:30 sp:.66 rg:1.9 lvl:0 k:blunt dur:50 two:1 kb:2.4|mail.3 clothes.3
poker|Schürhaken|Schmiedeeisen mit Haken.|rodw 33373a .85|dmg:21 sp:.46 rg:1.75 lvl:1 k:blunt dur:170|mail.5 kitchen.5
billhook|Gertel|Schlägt Äste und Schädel ab.|sword 7d8486 6e4c2b .42|dmg:30 sp:.44 rg:1.65 lvl:1 k:axe dur:200 bleed:.35|farm1.5 t2
plank2|Nagelbrett|Ein Brett mit Nägeln. Es ist, was es ist.|planknail a97f4e|dmg:22 sp:.55 rg:1.8 lvl:0 k:blunt dur:55 bleed:.3|`);
// ---------- Schusswaffen ----------
P('weapon',1,`
makarov|Makarow|Alt, schwer, zuverlässig.|pist 33373a 5a3322 .9|dmg:30 sp:.26 rg:24 ammo:ammo9 mag:8 rl:1.3 dur:280 noise:32 spread:.035|locker1.2 car.3 guns2
revolver|Revolver|Sechs Schuss, jeder davon ernst gemeint.|revol 7d8486 5a3322|dmg:62 sp:.42 rg:28 ammo:ammo357 mag:6 rl:2.3 dur:320 noise:40 spread:.022 kb:1.6|guns2 safe1.5 farm.4 t2
p45|Dienstpistole .45|Viel Mannstopp, wenig Magazin.|pist 4a4f52 232425 1.05|dmg:46 sp:.28 rg:26 ammo:ammo45 mag:7 rl:1.4 dur:340 noise:35 spread:.028 kb:1.2|locker1 guns1.5 mil1 t3
deagle|Schwere Pistole|Rückstoß wie ein Pferdetritt.|pist b9c0c2 232425 1.25|dmg:78 sp:.44 rg:30 ammo:ammo357 mag:7 rl:1.6 dur:300 noise:44 spread:.03 kb:2|guns.7 safe.8 t4
sawedoff|Abgesägte Flinte|Zwei Läufe, kurze Reichweite.|sg2 33373a 6e4c2b .6|dmg:22 pel:8 sp:.4 rg:9 ammo:shells mag:2 rl:1.7 dur:180 noise:44 spread:.2 kb:3.4|guns1 car.3 t2
dblbarrel|Doppelflinte|Jagdwaffe der Bauern.|sg2 4a4f52 6e4c2b 1|dmg:24 pel:8 sp:.45 rg:16 ammo:shells mag:2 rl:2 dur:260 noise:45 spread:.1 kb:3|farm1 guns1.5 camp.3
autoshot|Automatikflinte|Acht Schuss ohne Nachladen.|sg1 33373a 232425|dmg:20 pel:8 sp:.34 rg:15 ammo:shells mag:8 rl:2.6 dur:380 noise:46 spread:.12 kb:3|mil.5 guns.6 t5
smg|Maschinenpistole|Spuckt 9-mm-Munition.|smgm 33373a 232425|dmg:24 sp:.085 rg:22 ammo:ammo9 mag:30 rl:1.7 dur:480 noise:33 spread:.06|locker.7 guns1.2 mil1 t3
pdw|Kompakt-MP|Klein und sehr schnell.|smgm 4c5131 232425|dmg:30 sp:.08 rg:24 ammo:ammo45 mag:35 rl:1.7 dur:520 noise:34 spread:.055|mil.7 guns.5 t5
rifle22|Kleinkalibergewehr|Leise genug für die Jagd.|bolt 33373a a97f4e .9|dmg:30 sp:.5 rg:34 ammo:ammo22 mag:10 rl:2 dur:260 noise:16 spread:.012|farm1 camp.5 guns1.5
huntrifle|Jagdgewehr|Ein Schuss, ein Treffer.|bolt 4a4f52 6e4c2b 1.1|dmg:118 sp:1.15 rg:44 ammo:ammo308 mag:5 rl:2.6 dur:300 noise:46 spread:.006 kb:2.4|guns1.2 camp.3 farm.4 t2
ak|Kalaschnikow|Funktioniert immer.|arifle 33373a 8a5a2a|dmg:38 sp:.12 rg:32 ammo:ammo7 mag:30 rl:1.9 dur:800 noise:43 spread:.05|mil1 guns1 t4
m4|Karabiner M4|Präzise und leicht.|arifle 232425 33373a|dmg:33 sp:.095 rg:36 ammo:ammo556 mag:30 rl:1.7 dur:620 noise:40 spread:.03|mil1 guns1 t4
g3|Schlachtgewehr|Großes Kaliber, großer Lärm.|arifle 2b2f2a 4c5131|dmg:64 sp:.2 rg:40 ammo:ammo308 mag:20 rl:2.1 dur:560 noise:47 spread:.03 kb:1.4|mil.7 guns.6 t5
sniper|Scharfschützengewehr|Für die, die nicht nah heranwollen.|snip 4c5131 232425|dmg:190 sp:1.3 rg:56 ammo:ammo308 mag:5 rl:2.8 dur:360 noise:48 spread:.002 kb:3|mil.5 guns.5 t5
lmg|Leichtes Maschinengewehr|Hundert Schuss im Gurt.|lmgm 33373a 4c5131|dmg:36 sp:.085 rg:34 ammo:ammo556 mag:100 rl:4.2 dur:900 noise:48 spread:.07|mil.35 t5
pipepistol|Rohrpistole|Selbst gebaut. Ein Schuss.|pist 8b9396 6e4c2b .9|dmg:40 sp:.5 rg:18 ammo:ammo9 mag:1 rl:1.2 dur:70 noise:33 spread:.05|
pipeshot|Rohrflinte|Ein Rohr, ein Nagel, viel Mut.|sg2 8b9396 a97f4e .9|dmg:20 pel:7 sp:.6 rg:12 ammo:shells mag:1 rl:1.5 dur:80 noise:44 spread:.15 kb:2.6|
nailgun|Nagelpistole|Verschießt Nägel. Kaum hörbar.|nailg d6a531 232425|dmg:17 sp:.2 rg:13 ammo:nails mag:20 rl:1.6 dur:260 noise:9 spread:.05 bleed:.2|tools.8 ind.7 t2
crossbow|Armbrust|Lautlos und hart.|xbow 6e4c2b 7d8486|dmg:96 sp:1 rg:32 ammo:bolt mag:1 rl:1.7 dur:220 noise:5 spread:.008 proj:bolt|camp.4 guns.5 t3
compbow|Compoundbogen|Mit Rollen und Visier.|cbow 232425 a83a2c|dmg:70 sp:.7 rg:32 ammo:arrow mag:1 rl:.6 dur:300 noise:4 spread:.008 style:bow proj:arrow|camp.3 guns.4 t4`,{gun:1});
P('ammo',90,`
ammo22|.22-Munition|Klein und leise.|abox 4f7a3a d9d4c4||farm1.5 locker1 guns3 camp1 x10-30
ammo45|.45-Munition|Für Dienstpistole und Kompakt-MP.|abox a83a2c d9d4c4||locker2 guns3 mil2 t3 x8-22
ammo357|.357-Magnum|Für Revolver und schwere Pistole.|abox d6a531 232425||guns2 safe2 locker1 t2 x6-14
ammo556|5,56-Munition|Für M4 und Maschinengewehr.|abox 3f5a3a c9a23a||mil5 guns3 t4 x15-45
ammo308|.308-Munition|Für Jagd- und Scharfschützengewehr.|abox 7a3b22 c9a23a||guns3 mil2 camp.5 t2 x4-12
bolt|Armbrustbolzen|Kurz und schwer.|boltm 33373a||camp.6 guns1 t3 x3-9`);
P('throw',5,`
grenade|Handgranate|Splint ziehen, werfen, wegducken.|gren 4c5131|boom:140 rad:4.5|mil1.5 guns.5 t4 x1-2
pipebomb|Rohrbombe|Aus der eigenen Werkstatt.|pipeb 8b9396|boom:110 rad:4|
nailbomb|Nagelbombe|Streut weit.|pipeb a97f4e|boom:75 rad:6 bleedz:1|
noisemk|Krachmacher|Lockt Zombies an die Stelle, an der er landet.|alarmm a83a2c|lure:45|`);
// ---------- Kleidung ----------
P('head',1,`
beanie|Strickmütze|Warm und weich.|beaniem 4f6b7a|arm:.02 warm:.25|clothes3 fashion3 camp1
basecap|Basecap|Schützt vor Sonne.|capm 2f4a7a|arm:.02 warm:.08|clothes3 fashion3 car1
strawhat|Strohhut|Feldarbeit mit Stil.|hatm d4b455 a83a2c|arm:.01 warm:.03|farm2 clothes1
cowboy|Lederhut|Hält Regen aus dem Gesicht.|hatm 6b4a2f 33281c|arm:.04 warm:.15|clothes1 fashion1 farm1
bandana|Kopftuch|Aus einem Streifen Stoff.|bandm a83a2c|arm:.01 warm:.08|clothes2 fashion2
skimask|Sturmhaube|Wärmt das ganze Gesicht.|maskm 232425|arm:.03 warm:.35|locker1 mil1 clothes1 t2
furhat|Fellmütze|Mit Ohrenklappen.|furhatm 6b4a2f 9d8460|arm:.05 warm:.5|clothes.6 camp.6 t2
milcap|Feldmütze|Aus Armeebeständen.|capm 5a5f3a|arm:.03 warm:.12|mil2 locker1
polcap|Polizeimütze|Die Plakette fehlt.|hatm 24304a 232425|arm:.03 warm:.1|locker2
hardhat|Bauhelm|Gelb und stabil.|helmm d6a531|arm:.1|tools2 ind2 van1
bikehelm|Fahrradhelm|Besser als nichts.|helmm 3f6785 d9d4c4|arm:.07|clothes1.5 mail.7 store.5
motohelm|Motorradhelm|Mit Visier.|mhelm a83a2c 26332f|arm:.15 warm:.2|moto2 car.7 t2
riothelm|Einsatzhelm|Polizei, mit Schutzvisier.|mhelm 24304a bfe0e2|arm:.19|locker1 t3
firehelm|Feuerwehrhelm|Nachleuchtend.|helmm a83a2c e0c23a|arm:.14 warm:.1|locker.8 van.3 t2
tachelm|Taktischer Helm|Mit Schienen und Polstern.|helmm 33373a 4c5131|arm:.23|mil1 guns.5 t4
gasmask|Gasmaske|Filtert, was in der Luft liegt.|gasm 3a3d36 bfe0e2|arm:.08 warm:.15 tox:1|mil1 lab1 locker.6 t3
weldmask|Schweißmaske|Dicker Stahl vor dem Gesicht.|weldm 4a5054 26332f|arm:.16|ind1 tools1 moto.7 t2
pothelm|Topfhelm|Ein Kochtopf. Lach nicht.|helmm 9aa1a4|arm:.09|
bonehelm|Knochenhelm|Einschüchternd. Zombies ist es egal.|bonehm e0d8c0|arm:.13 warm:.05|
plathelm|Plattenhelm|In der Schmiede geschlagen.|weldm 6a757c 232425|arm:.2|`);
P('body',1,`
tshirt|T-Shirt|Ein Festival, das es nicht mehr gibt.|shirt 7a3b52|arm:.01 warm:.08|clothes4 fashion4
flannel|Flanellhemd|Kariert und weich.|shirt a8483a|arm:.03 warm:.22|clothes3 fashion3 farm1
hoodie|Kapuzenpullover|Bequem und warm.|hood 4f5a64|arm:.03 warm:.32|clothes3 fashion3
sweater|Wollpullover|Von jemandes Großmutter.|shirt 5a7a5a|arm:.04 warm:.42|clothes2 fashion2
denimj|Jeansjacke|Robust.|jack 3f5a80 c9a23a|arm:.07 warm:.25|clothes2 fashion2
rainj|Regenjacke|Hält Regen ab.|jack d6b531 33373a|arm:.04 warm:.3 rain:1|clothes1.5 fashion1.5 camp1.5
parka|Parka|Für lange Winter.|hood 5a6a4a|arm:.09 warm:.6 rain:1|clothes1 fashion1 camp1 t2
wintercoat|Wintermantel|Schwer und sehr warm.|coat 33404a|arm:.1 warm:.68|clothes.8 fashion1 t2
leathercoat|Ledermantel|Lang und zäh.|coat 3a2a1e|arm:.17 warm:.5|clothes.6 fashion.8 t3
biker|Motorradjacke|Mit Protektoren an Ellenbogen und Schultern.|jack 232425 a83a2c|arm:.2 warm:.42|moto1.2 fashion.5 clothes.4 t2
miljack|Feldjacke|Viele Taschen, wenig Mode.|jack 5a5f3a 4c5131|arm:.13 warm:.45|mil2 locker.7 t2
huntj|Jagdjacke|Unauffällig im Wald. Zombies sehen dich etwas später.|jack 6b6a42 4a4a2a|arm:.1 warm:.45 hideo:.8|camp.8 farm.7 guns.4 t2
ghillie|Tarnanzug|Aus Stoffstreifen und Gras. Zombies sehen dich deutlich später.|ghil 66743a|arm:.08 warm:.4 hideo:.6|mil.3 t5
firejack|Feuerwehrjacke|Schützt vor Feuer.|jack c8a46a e0c23a|arm:.18 warm:.5 fire:1|locker.7 van.3 t3
labcoat|Laborkittel|Weiß war er mal.|coat e6e6e0|arm:.02 warm:.12|lab2 med1
suit|Anzug|Für die Konferenz am Ende der Welt.|jack 26282c d9d4c4|arm:.03 warm:.18|fashion2 clothes1 safe.5
stabvest|Stichschutzweste|Hält Bisse und Klingen ab.|vestm 232425 33373a|arm:.24 warm:.08|locker1.2 t2
polvest|Polizeiweste|Kugelsicher, gut getragen.|vestm 24304a 1a2234|arm:.3 warm:.1|locker.9 guns.6 t3
platecar|Plattenträger|Mit Stahlplatten bestückt.|vestm 4c5131 33352c|arm:.42 warm:.1|mil.6 guns.4 t5
scraparm|Schrottrüstung|Autoblech und Draht.|vestm 8a4a2a 7d8486|arm:.22|
tirearm|Reifenrüstung|Gummi bremst Zähne.|vestm 232425 2f3234|arm:.19 warm:.1|
bonearm|Knochenrüstung|Unheimlich, aber wirksam.|vestm e0d8c0 6b4a2f|arm:.18|
chainm2|Kettenhemd|Aus Draht geflochten. Dauert ewig.|shirt 8b9396|arm:.28|safe.4 t5
platearm|Plattenrüstung|In der Schmiede gefertigt. Schwer, aber kaum zu durchdringen.|vestm 7f8f9a 4a5054|arm:.46 slow:.94|
furcoat|Fellmantel|Aus eigenen Fellen genäht.|coat 8d6a45|arm:.1 warm:.8|
wovenj|Gefütterte Jacke|Mit Wolle ausgestopft.|jack 6a5a7a c9a23a|arm:.09 warm:.55|
kevjack|Kevlarjacke|Sieht aus wie Mode, schützt wie eine Weste.|jack 33373a 4a5054|arm:.38 warm:.4|
hazmat|Schutzanzug|Für die schmutzigsten Orte.|hood d6b531|arm:.08 warm:.35 rain:1 tox:1|lab1 t4`);
P('hands',1,`
clothgl|Stoffhandschuhe|Besser als kalte Finger.|glov b8a988|arm:.01 warm:.08 grip:.95|clothes2 fashion2
woolgl|Wollhandschuhe|Warm, aber rutschig.|glov 5a7a8a|arm:.01 warm:.18|clothes2 fashion2 camp1
gardengl|Gartenhandschuhe|Grüner Daumen inklusive.|glov 4f7a3a|arm:.02 warm:.06 grip:.88 cut:1|farm3 tools1 store1
workgl|Arbeitshandschuhe|Schützen vor Schnitten, Werkzeug hält länger.|glov c8a46a 6b4a2f|arm:.03 warm:.1 grip:.8 cut:1|tools4 ind2 van2 crate1
leathergl|Lederhandschuhe|Fester Griff.|glov 6b4a2f|arm:.04 warm:.14 grip:.82 cut:1|clothes1.5 fashion1 car1
bikergl|Motorradhandschuhe|Mit Knöchelschutz. Fäuste treffen härter.|glov 232425 a83a2c|arm:.05 warm:.14 grip:.8 fist:5 cut:1|moto2 car.6 t2
milgl|Einsatzhandschuhe|Griffig, auch am Abzug. Ruhigere Hand.|glov 4c5131 232425|arm:.05 warm:.12 grip:.75 aim:.85 cut:1|mil2 locker1 t3
surggl|Einweghandschuhe|Halten nicht warm, aber sauber.|glov 8ab0c0|arm:0 warm:.02|med3 lab3
boxgl|Boxhandschuhe|Fäuste mit Nachdruck.|glov a83a2c|arm:.03 warm:.15 fist:9|clothes.5 locker.5
spikegl|Nietenhandschuhe|Jeder Schlag hinterlässt Spuren.|glov 33281c b9c0c2|arm:.06 warm:.1 fist:14 grip:.85 cut:1|
furgl|Fellfäustlinge|Die wärmsten Hände der Insel.|glov 8d6a45 d9d0ba|arm:.02 warm:.28|
plategl|Panzerhandschuhe|Aus Stahlplättchen.|glov 7f8f9a 4a5054|arm:.09 fist:16 grip:.85 cut:1|`);
P('belt',1,`
ropebelt|Seilgürtel|Ein Strick mit zwei Schlaufen. 2 Plätze.|beltm a3936f|slots:2|
clothbelt|Stoffgürtel|Mit aufgenähten Taschen. 3 Plätze.|beltm 6a7a5a 4f5a3a|slots:3|clothes1.5 fashion1.5
leatherbelt|Ledergürtel|Ein Haken, drei Schlaufen. 4 Plätze.|beltm 6b4a2f c9a23a|slots:4 arm:.01|clothes1.2 fashion1.2 farm.7
toolbelt|Werkzeuggürtel|Für Handwerker. 6 Plätze, Werkzeug hält länger.|beltm a87a3a 6b4a2f|slots:6 grip:.9|tools1.5 ind.8 van.7 t2
polbelt|Polizeigürtel|Holster und Taschen. 6 Plätze.|beltm 232425 33373a|slots:6 arm:.02|locker1 t2
ammobelt|Patronengürtel|6 Plätze. Nachladen geht schneller.|beltm 4c5131 c9a23a|slots:6 rlf:.75|guns.8 mil.8 t3
milbelt|Koppel mit Taschen|Armeebestand. 8 Plätze.|beltm 5a5f3a 4c5131|slots:8 arm:.03|mil1 t3
combatbelt|Einsatzgürtel|10 Plätze, gepolstert.|beltm 33373a 4c5131|slots:10 arm:.04 rlf:.85|mil.4 guns.3 t5`);
P('feet',1,`
oldshoes|Ausgelatschte Turnschuhe|Leise. Halten nicht ewig warm.|shoe b9b3a2 d9d4c4|arm:0 warm:.05 loud:.8|trash1
sneakers|Turnschuhe|Leise und flink.|shoe 3f6785 e9e6e0|arm:.01 warm:.07 loud:.8 spd:1.03|clothes2.5 fashion3
running|Laufschuhe|Für Leute, die lieber weglaufen.|shoe d9502a e9e6e0|arm:.01 warm:.05 loud:.85 spd:1.06|fashion1 clothes.7 t2
sandals|Sandalen|Fast barfuß, aber ohne Scherben im Fuß.|sandal 8a5a36|arm:0 warm:0 loud:.7|clothes1 fashion1
rubberb|Gummistiefel|Halten Füße trocken.|boot 4f6b3a 2f4a2a|arm:.02 warm:.1 loud:1.05 spd:.97 wet:1|farm3 store.7 tools.7
workboot|Arbeitsschuhe|Stahlkappe. Schwer und laut.|boot a87a3a 33281c|arm:.05 warm:.14 loud:1.3|tools2 ind1.5 van1 locker.7
hikeboot|Wanderstiefel|Guter Halt auf jedem Boden.|boot 6b4a2f a83a2c|arm:.04 warm:.18 loud:1.1 spd:1.03|camp2 clothes.7 fashion.7
leatherb|Lederstiefel|Knarzen ein wenig.|boot 4a2f1e|arm:.04 warm:.16 loud:1.15|clothes1 fashion1 farm.7
bikerboot|Motorradstiefel|Schienbeinschutz inklusive.|boot 232425 7d8486|arm:.07 warm:.17 loud:1.3|moto1.2 t2
milboot|Kampfstiefel|Für lange Märsche.|boot 26221c 4c5131|arm:.07 warm:.18 loud:1.2 spd:1.02|mil2 locker1 t2
furboot|Fellstiefel|Warm und überraschend leise.|boot 8d6a45 d9d0ba|arm:.03 warm:.32 loud:.85|
moccasin|Mokassins|Weiches Leder. Fast lautlos.|shoe 8a5a36 a97f4e|arm:.01 warm:.1 loud:.6|
stealthb|Taktische Leisetreter|Gummisohle, militärischer Schnitt.|boot 33373a 232425|arm:.05 warm:.14 loud:.65 spd:1.04|mil.5 t5
tireshoe|Reifensandalen|Sohlen aus Autoreifen. Halten ewig.|sandal 232425|arm:.02 warm:.02 loud:.8|
plateboot|Panzerstiefel|Scheppern bei jedem Schritt.|boot 7f8f9a 4a5054|arm:.12 warm:.08 loud:1.6 spd:.96|
footwrap|Fußlappen|Stoffwickel gegen Scherben.|sandal b8a988|arm:0 warm:.06 loud:.65|`);
P('pack',1,`
satchel|Umhängetasche|Aus Leinen. 5 zusätzliche Plätze.|packm a09a78 7a7350 .7|slots:5|clothes1 mail.7 fashion1
schoolbag|Schulrucksack|Mit Stickern. 10 zusätzliche Plätze.|packm 3f6785 d6a531 .85|slots:10|clothes1.5 mail.7 fashion1
courier|Kuriertasche|12 zusätzliche Plätze.|packm 33373a a83a2c .9|slots:12|fashion.8 van.5 t2
medpack|Sanitätsrucksack|18 zusätzliche Plätze.|packm a83a2c e9e6e0 1|slots:18|med.5 mil.3 t3
huntpack|Jagdrucksack|20 zusätzliche Plätze.|packm 6b6a42 4a4a2a 1.05|slots:20|camp.4 guns.3 t3
furpack|Fellrucksack|Selbst genäht. 14 zusätzliche Plätze.|packm 8d6a45 6b4a2f 1|slots:14|
framepack|Trekkingrucksack|Mit Gestell. 28 zusätzliche Plätze.|packm 2f6a5a d6a531 1.2|slots:28|camp.2 t4
expedpack|Expeditionsrucksack|Trägt ein ganzes Leben. 36 zusätzliche Plätze.|packm 4c5131 33352c 1.35|slots:36|mil.25 t5`);
// ---------- Werkzeug und Ausrüstung ----------
P('tool',1,`
headlamp|Stirnlampe|Im Inventar tragen und wie die Taschenlampe einschalten.|lampm 232425 f4eebc|sc:elec.1,battery.1 lamp:1|tools1 camp1.5 ind.7 t2
saw2|Hartmetall-Sägeblatt|Hält dreimal so lange wie ein einfaches.|sawbl d6a531|dur:180 blade:1|tools.7 ind.5 t3
whet|Wetzstein|Zum Schärfen: repariert Klingen im Inventar um 40 %. Benutzen, dann ist er verbraucht.|block 7d8486|fixk:blade sc:stone.2|tools1.5 kitchen1 farm1
repkit|Reparaturset|Repariert deine am stärksten beschädigte Ausrüstung vollständig.|kitm d6a531 33373a|fixk:any sc:screws.4|tools1 mil.7 van.7 t2
guncl|Waffenreinigungsset|Setzt deine am stärksten abgenutzte Schusswaffe instand.|kitm 4c5131 c9a23a|fixk:gun sc:cloth.2|guns1.5 mil1 t2
rodf|Angelrute|In die Hand nehmen und am Wasser auswerfen.|fishrod 6e4c2b|dur:40 fishing:1|camp2 boat3 store.5
map1|Landkarte|Deckt einen Teil der Karte rund um dich auf.|papers c8b88a|map:180|mail1.5 car2.5 camp1.5 moto1`,{});
P('tool',10,`
lockpick|Dietrich|Öffnet Tresore ohne Lärm.|needle 7d8486|sc:scrap.1|locker1.5 tools1 mail.5 t2
waterf|Wasserfilter|Macht Schmutzwasser ohne Feuer trinkbar.|kitm 3f6785 d9d4c4|filt:1 sc:charcoal.2|camp1.5 mil1 t2
firekit|Feuerzeug|Zündet jedes Feuer, auch im Regen.|lighterm a83a2c|sc:scrap.1|mail2 car2 vend1 kitchen1
candle|Kerze|Brennt ruhig.|candlem e6d9a8|sc:wax.2|mail2 kitchen1.5 rubble.5`);
// ---------- Bücher ----------
P('book',1,`
bstr1|Kraftsport für Einsteiger|Lesen bringt Erfahrung.|bookm a83a2c|xp:45|mail1.5 locker.7
bstr2|Kampftechniken|Viele Abbildungen, viel Erfahrung.|bookm 5a1f1a|xp:140|mail.5 mil1 t3
bcraft1|Heimwerken leicht gemacht|Bringt Erfahrung.|bookm d6a531|xp:45|mail1.5 tools1
bcraft2|Handbuch der Metallbearbeitung|Trocken, aber lehrreich.|bookm 7a5a1a|xp:140|mail.5 ind.7 t3
bcook|Kochbuch der Landfrauen|Jetzt läuft einem das Wasser im Mund zusammen. Bringt Erfahrung.|bookm 4f7a3a|xp:50|kitchen1 mail1
bfarm|Gärtnern im Jahreslauf|Bringt Erfahrung.|bookm 6b8a3a|xp:50|farm1.5 mail1
bmed|Erste Hilfe|Kann Leben retten. Bringt Erfahrung.|bookm d9e6e0|xp:80|med1 mail.7 t2
bsurv|Überleben in der Wildnis|Der Autor wusste, wovon er schrieb.|bookm 5a5f3a|xp:110|camp1 mail.5 t2
bshoot|Ballistik|Formeln und Tabellen. Viel Erfahrung.|bookm 33373a|xp:160|mil.7 guns.7 t4
bengine|Motoren verstehen|Viel Erfahrung für Schrauber.|bookm 3f6785|xp:120|moto1.5 mail.4 t2
bchem|Anorganische Chemie|Sehr viel Erfahrung.|bookm 7a4a8a|xp:180|lab1.5 t4
comic|Comicheft|Kurze Flucht aus der Wirklichkeit.|magm d9502a|xp:15|mail2 trash1 vend1
magaz|Illustrierte|Die Skandale von gestern.|magm 3f9a8a|xp:12|mail3 trash1
novel|Roman|Mit Eselsohren auf jeder zweiten Seite.|bookm 6b4a6b|xp:30|mail2.5
diary|Tagebuch|Die letzten Einträge sind schwer zu lesen.|bookm 7a5a3a|xp:60|mail.8 safe1 t2
secret|Regierungsakte|Streng vertraulich. Außerordentlich viel Erfahrung.|magm d9d4c4|xp:320|safe1.5 t5`);
// ---------- Saatgut ----------
P('mat',20,`
s_carrot|Karottensamen|In ein Beet säen.|seedp d9742a|sow:carrot|farm4 store2 food1 x1-3
s_tomato|Tomatensamen|In ein Beet säen.|seedp c8362a|sow:tomato|farm4 store2 x1-3
s_cabb|Kohlsamen|In ein Beet säen.|seedp 7f9a5a|sow:cabbage|farm3 store1.5 x1-3
s_pump|Kürbiskerne|In ein Beet säen.|seedp d9822a|sow:pumpkin|farm3 store1.5 x1-2
s_onion|Steckzwiebeln|In ein Beet säen.|seedp c08a4a|sow:onion|farm3 store1.5 x1-3
s_herb|Kräutersamen|Ergibt Schafgarbe.|seedp e6e0d0|sow:yarrow|farm2 store1 camp1 x1-3`);
// ---------- Fundsachen: zum Zerlegen ----------
P('junk',10,`
phone|Smartphone|Kein Netz. Seit langem.|slab 232425 26332f|sc:chip.1,elec.1|mail2 clothes1.5 car1 safe1
laptop|Laptop|Der Akku ist tot, die Platine nicht.|laptopm 4a4f52|sc:circuit.2,elec.2,plastic.1|mail1 safe1 lab1 t2
tablet|Tablet|Spinne im Display.|slab d9d4c4 26332f|sc:chip.1,circuit.1,glass.1|mail1 clothes.5 t2
camera|Kamera|Der Film ist noch drin.|cameram 33373a|sc:lens.1,elec.1|mail1 car1 camp1
watch|Armbanduhr|Geht noch.|watchm c9a23a|sc:spring.1,gear.1|clothes2 safe2 mail1
alarmc|Wecker|Tickt laut.|alarmm 3f6785|sc:spring.2,gear.1|mail2 clothes1 store1
radioj|Kofferradio|Nur Rauschen.|radiom 7a5a3a|sc:elec.3,magnet.1|mail1.5 camp1 kitchen1
walkie|Walkie-Talkie|Niemand antwortet.|walkm 232425|sc:elec.2,circuit.1,battery.1|mil1.5 locker1.5 camp.6 t2
calc|Taschenrechner|Rechnet fehlerfrei.|slab 7d8486 9ab08a|sc:elec.1,solar.1|mail2.5
gamepad|Gamepad|Joystick klemmt.|padm 33373a|sc:elec.2,plastic.1|mail1 clothes1 store.5
headph|Kopfhörer|Gute Musik, schlechte Idee.|headpm 232425|sc:magnet.1,cuwire.1|mail1 clothes1 car1
hairdr|Föhn|1800 Watt Erinnerung.|dryerm c0708a|sc:motor.1,plastic.1|clothes1.5 mail1
toaster|Toaster|Krümel von früher.|boxm b9c0c2 232425|sc:scrap.3,wire.1|kitchen2 store.7
mixer|Mixer|Der Motor läuft noch.|mixerm d9d4c4|sc:motor.1,glass.1|kitchen2 store.7
kettle|Wasserkocher|Mit Kalkrand.|kettlem b9c0c2|sc:scrap.2,cuwire.1|kitchen2
ironj|Bügeleisen|Schwer in der Hand.|ironm 3f6785|sc:metal.1,cuwire.1|clothes1.5 sew1.5
vacuum|Handstaubsauger|Saugt nicht mehr.|dryerm 4f7a3a|sc:motor.1,plastic.2|clothes1 kitchen1
fan|Ventilator|Für heiße Sommer.|fanm d9d4c4|sc:motor.1,wire.1|mail1 clothes1 ind1
drill|Akkubohrer|Der Akku ist leer, das Getriebe gut.|drillm d6a531|sc:motor.1,gear.2,battery.1|tools2 van1 ind1
lamp1|Tischlampe|Ohne Strom nur Deko.|tlamp a83a2c|sc:bulb.1,wire.1|mail2 clothes1
clockj|Wanduhr|Steht auf fünf nach zwölf.|clockm d9d4c4|sc:gear.2,spring.1|mail1 kitchen1
vase|Vase|Wundersam heil.|vasem 3f6b8a|sc:shard.2|mail1.5
mirror|Spiegel|Du siehst furchtbar aus.|pane d0e0e4|sc:glass.2|clothes1.5 mail.5
teddy|Teddybär|Jemand hat ihn sehr geliebt.|teddym 9d6c43|sc:cloth.2,thread.1|clothes1.5 mail.7
doll|Puppe|Starrt dich an.|dollm c0708a|sc:plastic.1,cloth.1|clothes1 trash1
ball|Fußball|Halb aufgepumpt.|ballm e9e6e0|sc:rubber.1,leather.1|clothes1 car1 camp1
toycar|Spielzeugauto|Rot, natürlich.|toycarm a83a2c|sc:scrap.1,rubber.1|clothes1 trash1 mail1
cards|Kartenspiel|Der Herzbube fehlt.|abox a83a2c e9e6e0|sc:paper.2|mail2 camp1 vend1
chess|Schachspiel|Ein Bauer ist eine Patronenhülse.|boxm 6e4c2b d9c79a|sc:wood.2|mail1
trophy|Pokal|Kegelmeister 1998.|trophym c9a23a|sc:copper.1,scrap.1|mail1 safe1
coins|Münzsammlung|Endlich wertlos.|coinsm c9a23a|sc:copper.2|safe3 mail1
money|Geldbündel|Brennt gut.|moneym 5a7a5a|sc:paper.3|safe5 mail1 vend1 x1-4
ring|Goldring|Mit Gravur.|ringm e0b23a|sc:gold.1|safe3 clothes.6 t2
neckl|Halskette|Echt.|chainm e0b23a|sc:gold.1|safe3 clothes.5 t2
goldbar|Goldbarren|Schwer. Und hier tatsächlich nützlich.|ingot e0b23a|sc:gold.3|safe1.2 t4
cutlery|Silberbesteck|Zwölfteilig, elf vorhanden.|cutlm d0d4d6|sc:scrap.2|kitchen2 safe1
plates|Porzellanteller|Mit Blümchen.|stackm e9e6e0|sc:shard.2|kitchen2.5
mug|Kaffeebecher|Weltbester Chef.|mugf d9d4c4|sc:shard.1|kitchen2.5 mail2
pot|Kochtopf|Mit etwas Arbeit ein Helm.|potm 9aa1a4|sc:scrap.3|kitchen2.5 camp1
glasses|Brille|Minus vier Dioptrien.|glassm 33373a|sc:lens.1,wire.1|clothes1.5 mail1.5
sungl|Sonnenbrille|Cool, aber dunkel.|glassm 232425|sc:plastic.1|car2 clothes1 fashion1.5
umbrella|Regenschirm|Zwei Speichen sind gebrochen.|umbrm 24304a|sc:rod.1,cloth.1|clothes1.5 mail1 car1
wallet|Geldbörse|Ein Foto steckt darin.|walletm 6b4a2f|sc:leather.1,paper.1|clothes2 trash1.5 car1
keys|Schlüsselbund|Irgendwo passt er sicher.|keysm c9a23a|sc:scrap.1|mail2 clothes1 car2
perfume|Parfüm|Überdeckt den Verwesungsgeruch.|bottleg d9a0b8 c9a23a|sc:alcohol.1,glass.1|clothes1.5 fashion2
razor|Rasierer|Bart ab.|dryerm 33373a|sc:motor.1|mail1 med1
toothp|Zahnpasta|Auch am Ende der Welt putzt man Zähne.|tube e9e6e0 3f9a8a|sc:plastic.1|med2 store2 mail1
toiletp|Toilettenpapier|War einmal heiß begehrt.|roll e9e6e0|sc:paper.3|store3 med1 trash1 x1-3
binoc|Fernglas|Ein Glas ist gesprungen.|binocm 33373a|sc:lens.2,rubber.1|camp1.5 mil1.5 car.6
microsc|Mikroskop|Präzise Optik.|microm d9d4c4|sc:lens.2,gear.1,bulb.1|lab2 t2
medal|Orden|Für Tapferkeit.|trophym b9c0c2|sc:copper.1|safe1 mil1 t2
flag|Fahne der Republik|Vom Dach des Parlaments.|fold a83a2c|sc:cloth.4|safe1 rubble.3 t5
painting|Gemälde|Öl auf Leinwand. Der Rahmen brennt gut.|paintm 3f6b8a|sc:wood.3,canvas.1|safe1 mail.3 t3
harddisk|Festplatte|Darauf liegt die halbe Stadtverwaltung.|boxm 7d8486 3f7a4c|sc:magnet.2,chip.1|lab1 safe1.5 mail.3 t3
drone|Drohne|Ein Rotor fehlt.|dronem 33373a|sc:motor.4,circuit.1,sensor.1|mil.5 lab.7 safe.5 t4
geiger|Messgerät|Tickt leise vor sich hin.|radiom d6a531|sc:sensor.1,circuit.1|lab1 mil.7 t4
nightv|Nachtsichtgerät|Defekt, aber voller guter Teile.|binocm 4c5131|sc:sensor.2,lens.2,chip.1|mil.6 t5`);
// Aufstellbares
MORE.moped={n:'Moped',d:'Fertig montiert. Benutzen stellt es vor dir ab. Braucht Benzin.',c:'place',st:1,m:['mopedi'],place:'b_moped'};
