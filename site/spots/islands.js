// Gran Canaria, Lanzarote, Fuerteventura. Gleiche Felder wie data.js, x:1 = Lage ungefähr.
(function(g){
g.ISL={
TF:{n:'Teneriffa',la:28.29,lo:-16.56,b:[[28.0,-16.93],[28.6,-16.11]],p:[['N',28.40,-16.55],['O',28.30,-16.38],['W',28.18,-16.80]]},
GC:{n:'Gran Canaria',la:27.96,lo:-15.6,b:[[27.73,-15.84],[28.18,-15.35]],p:[['N',28.13,-15.60],['O',27.95,-15.38],['W',27.85,-15.75]]},
LZ:{n:'Lanzarote',la:29.03,lo:-13.63,b:[[28.84,-13.88],[29.25,-13.42]],p:[['N',29.12,-13.60],['O',29.05,-13.46],['W',28.93,-13.82]]},
FV:{n:'Fuerteventura',la:28.40,lo:-14.05,b:[[28.04,-14.5],[28.77,-13.82]],p:[['N',28.70,-13.95],['O',28.35,-13.87],['W',28.35,-14.18]]}};
g.SPOTS.forEach(s=>s.i='TF');
const add=(i,c,a)=>a.forEach(s=>{const o=Object.assign({i,c},s);if(c==='surf'){const r=Math.PI/180;o.sla=+(s.la-.045*Math.cos(s.off*r)).toFixed(3);o.slo=+(s.lo-.05*Math.sin(s.off*r)).toFixed(3)}if(c==='surf'||c==='fly')o.x=o.x??1;g.SPOTS.push(o)});
const PARK='Übernachten im Fahrzeug nur geduldet: nichts rausstellen, kein Abwasser. Schilder vor Ort gelten.';
const NEU=' Ab 9. Februar 2027 gelten die neuen Kanaren-Regeln: auch keine Auffahrkeile.';
const GCP='Nur mit Genehmigung des Cabildo. Online geht das nur mit spanischer Identität, sonst persönlich mit Termin im OIAC-Büro, Calle Bravo Murillo 23, Las Palmas.';
const CT=n=>`Kontrollzone (CTR) Flughafen ${n}: Flugverbot, Grenzen vorher prüfen.`;
const ZE=' Zwischen Majanicho und Leuchtturm Tostón und in anderen Vogelschutzgebieten ist Übernachten verboten.';

// ---------- Gran Canaria
add('GC','camp',[
{id:'gjuncos',n:'Corral de los Juncos',r:'Gipfel',la:27.965,lo:-15.575,x:1,alt:1690,st:'ok',t:'Nur für Wohnmobile, mit Wasser, WC und Entsorgung. Blick auf Roque Nublo und bei klarer Sicht bis zum Teide. Nachts bis Frost.',rule:GCP+' Höchstens eine Woche, am Wochenende schnell voll.'},
{id:'gpez',n:'Llanos de la Pez',r:'Gipfel',la:27.967,lo:-15.583,x:1,alt:1700,st:'ok',t:'Großer Platz im Kiefernwald auf der Cumbre, guter Start für Wanderungen zum Roque Nublo.',rule:GCP},
{id:'gninas',n:'Presa de las Niñas',r:'Westen',la:27.9,lo:-15.67,x:1,alt:900,st:'ok',t:'Am Stausee zwischen Kiefern, einer der beliebtesten Plätze der Insel.',rule:GCP},
{id:'gmogan',n:'Puerto de Mogán',r:'Westen',la:27.823,lo:-15.762,x:1,alt:20,st:'mid',t:'Ausgewiesene Wohnmobilfläche, ruhig, rund 15 Minuten zu Fuß in den Ort. Kein Service.',rule:'Höchstens 72 Stunden.'},
{id:'gtemi',n:'Camping Temisas',r:'Osten',la:27.913,lo:-15.512,x:1,alt:650,st:'ok',t:'Campingplatz im ruhigen Bergdorf bei Agüimes.',rule:'Öffnung und Größe für den T66 vorher anfragen.'},
{id:'gtasar',n:'Camping Tasartico',r:'Westen',la:27.917,lo:-15.82,x:1,alt:30,st:'ok',t:'Abgelegener Platz mit Duschen im wilden Westen, Ausgangspunkt Richtung Güigüí.',rule:'Lange, kurvige Bergstraße. Vorher anrufen, ob sie für den T66 passt.'},
{id:'gagaete',n:'Agaete, Parkplatz',r:'Norden',la:28.10717,lo:-15.70658,alt:25,st:'park',t:'Gute Lage am Hafenort, aber sehr windig. Passt für die Fähre.',rule:PARK}]);
add('GC','service',[{id:'gbp',n:'Grauwasser BP Vecindario',r:'Osten',la:27.845,lo:-15.447,x:1,t:'Grauwasser, Waschsalon und Waschplatz fürs Wohnmobil. Chemie-WC nur auf bezahlten Plätzen.'}]);
add('GC','fly',[
{id:'ggiles',n:'Los Giles',r:'Norden',la:28.118,lo:-15.47,alt:190,d:[25,75],k:'soar',v:[8,14,23,28],t:'Der meistgeflogene Hang bei Las Palmas: Hangwind im Passat, Toplanden erlaubt, niedrige Schwierigkeit.',rule:'Ausweichlandeplatz am Auditorium nur mit Genehmigung der Stadt. '+CT('Gran Canaria')},
{id:'grincon',n:'El Rincón (Los Giles Nord)',r:'Norden',la:28.125,lo:-15.458,alt:190,d:[335,25],k:'soar',v:[8,14,23,28],t:'Nachbarstart für Nordwind mit Blick auf Las Canteras.',rule:'Lee-Turbulenz hinter dem Auditorium. '+CT('Gran Canaria')},
{id:'gcolor',n:'Las Coloradas',r:'Norden',la:28.165,lo:-15.435,alt:60,d:[320,40],k:'soar',v:[12,16,24,29],t:'Reines Küstensoaring auf La Isleta, nur 60 m hoch.',rule:'Für den Übergang mindestens auf Höhe der Häuser sein.'},
{id:'gsilva',n:'Silva',r:'Norden',la:28.14,lo:-15.61,alt:245,d:[335,25],k:'soar',v:[8,14,22,27],hard:'12 bis 17 Uhr anspruchsvoll',t:'Hang über der Nordküste, Landung am Strand Vagabundo.',rule:'Toplanden bei starkem Wind wegen Rotoren gefährlich.'},
{id:'gpico',n:'PicoViento',r:'Westen',la:28.12,lo:-15.67,alt:729,d:[240,300],k:'therm',v:[2,6,16,22],lee:1,hard:'12 bis 17 Uhr anspruchsvoll',t:'Hoher Weststart im Raum Gáldar und Agaete.',rule:'Toplanden nur für Könner.'}]);
add('GC','surf',[
{id:'gcicer',n:'La Cícer',r:'Norden',la:28.132,lo:-15.449,x:0,sw:[300,40],off:160,e:[.3,.7,1.6,2.4],ti:[0,1],lv:'Leicht bis mittel',b:'Sand',t:'Stadtwelle von Las Palmas, läuft fast immer, alle Level.',rule:'Sehr voll.'},
{id:'glloret',n:'El Lloret',r:'Norden',la:28.13,lo:-15.453,sw:[300,30],off:170,e:[.6,1,2.2,3],ti:[.2,.9],lv:'Schwer',b:'Riff',t:'Schneller und kräftiger als La Cícer, direkt daneben.',rule:'Riff.'},
{id:'gconf',n:'El Confital',r:'Norden',la:28.165,lo:-15.442,sw:[265,335],off:90,e:[.9,1.4,2.8,3.8],ti:[.35,1],lv:'Nur Experten',b:'Riff',t:'Eine der besten rechten Barrels Europas, bei halber bis hoher Tide.',rule:'Flaches Riff, ausgeprägter Localism.'},
{id:'gvaga',n:'Vagabundo (San Felipe)',r:'Norden',la:28.148,lo:-15.6,sw:[330,60],off:180,e:[.4,.8,1.8,2.6],ti:[0,.6],lv:'Mittel',b:'Sand',t:'Einziger Sandstrand-Break der Nordküste, leerer als die Stadt.',rule:'Windanfällig.'},
{id:'ghombre',n:'Playa del Hombre',r:'Osten',la:27.985,lo:-15.378,sw:[350,70],off:270,e:[.4,.8,1.7,2.5],ti:[0,1],lv:'Mittel',b:'Sand',t:'Beachbreak bei Telde, linke und rechte Wellen.',rule:'Starke Strömung.'},
{id:'gfaro',n:'Maspalomas, Derecha del Faro',r:'Süden',la:27.735,lo:-15.6,sw:[210,315],off:30,e:[.4,.8,1.7,2.4],ti:[0,1],lv:'Mittel',b:'Gemischt',t:'Rechte neben dem Leuchtturm, läuft manchmal, wenn der Rest flach ist.',rule:'Früh morgens bei wenig Wind am besten.'},
{id:'gargu',n:'Arguineguín, Derecha',r:'Süden',la:27.757,lo:-15.685,sw:[240,300],off:60,e:[.5,.9,2,2.8],ti:[0,.5],lv:'Mittel bis schwer',b:'Große Kiesel',t:'Seltener, dafür feiner Spot bei Westswell und Ebbe.'}]);
add('GC','trail',[
{id:'gnublo',n:'Roque Nublo',r:'Gipfel',la:27.968,lo:-15.6,x:1,alt:1580,w:'hike',t:'Kurze Wanderung zum Wahrzeichen, bei tiefen Wolken steht der Fels im Wolkenmeer.',rule:'Zugang und Parken sind zeitweise geregelt, vorher prüfen.'},
{id:'gtamad',n:'Tamadaba',r:'Westen',la:28.055,lo:-15.69,x:1,alt:1200,t:'Alter Kiefernwald über der Westküste, Pisten und Wanderwege mit Teide-Blick.',rule:'Schutzgebiet: Mit dem Bike auf erlaubten Wegen bleiben.'},
{id:'gcumbre',n:'Cumbre und Llanos de la Pez',r:'Gipfel',la:27.967,lo:-15.583,x:1,alt:1700,t:'Forstpisten und Trails auf dem Dach der Insel, ideal mit dem E-MTB.',rule:'Auf erlaubten Wegen bleiben.'}]);
add('GC','photo',[
{id:'gnieves',n:'Pico de las Nieves',r:'Gipfel',la:27.962,lo:-15.571,alt:1949,f:['cloud','set','rise'],t:'Höchster Aussichtspunkt, Roque Nublo und Teide hintereinander über den Wolken.'},
{id:'gcruz',n:'Cruz de Tejeda',r:'Gipfel',la:28.006,lo:-15.6,x:1,alt:1500,f:['cloud','set'],t:'Pass mit Blick in die Caldera, Wolken schwappen oft von Norden über den Kamm.'},
{id:'gmaspa',n:'Dünen von Maspalomas',r:'Süden',la:27.741,lo:-15.578,x:1,alt:10,f:['set','rise'],t:'Sandwellen im Streiflicht.',rule:'Nur auf markierten Wegen, der Rest ist geschützt.'},
{id:'gtilos',n:'Los Tilos de Moya',r:'Norden',la:28.087,lo:-15.595,x:1,alt:500,f:['fog'],t:'Letzter Lorbeerwald der Insel, klein und dunkel.'},
{id:'gbalcon',n:'Mirador del Balcón',r:'Westen',la:28.02,lo:-15.79,x:1,alt:400,f:['set'],t:'Blick auf den „Drachenschwanz“, die gestaffelten Klippen der Westküste.'},
{id:'gnievesp',n:'Puerto de las Nieves',r:'Norden',la:28.1,lo:-15.711,alt:5,f:['set','wave'],sea:'gcicer',t:'Hafen unter hohen Klippen, freie Sicht zum Teide.'}]);

// ---------- Lanzarote
add('LZ','camp',[
{id:'lpapa',n:'Camping Papagayo',r:'Süden',la:28.846,lo:-13.79,x:1,alt:20,st:'zu',t:'Einziger geregelter Campingplatz der Insel, rund 260 Parzellen an den Papagayo-Stränden.',rule:'Nur Ostern und im Sommer offen, in eurer Zeit im Januar und Februar geschlossen. Außerhalb nicht dort übernachten: Schutzgebiet Los Ajaches.'},
{id:'lcarmen',n:'Área El Carmen, Arrecife',r:'Osten',la:28.968,lo:-13.548,x:1,alt:15,st:'ok',t:'Einzige offizielle Wohnmobilfläche, aber nur ein paar Plätze. Gut für Ankunft und Fähre.',rule:'Verlass dich nicht auf einen freien Platz.'},
{id:'lfamara',n:'Caleta de Famara',r:'Norden',la:29.117,lo:-13.565,x:1,alt:10,st:'park',t:'Parken im Surferdorf, Strand, Startplätze und Klippen direkt daneben.',rule:PARK+NEU},
{id:'larrieta',n:'Arrieta und Punta Mujeres',r:'Norden',la:29.135,lo:-13.461,x:1,alt:8,st:'park',t:'Ruhige Ostküste, Sonnenaufgang über dem Meer, nah an Mala und Orzola.',rule:PARK+NEU},
{id:'ljanubio',n:'Playa de Janubio',r:'Süden',la:28.94,lo:-13.831,x:1,alt:10,st:'park',t:'Schwarzer Strand neben den Salinen, abends starkes Licht.',rule:PARK+NEU},
{id:'lblanca',n:'Playa Blanca',r:'Süden',la:28.866,lo:-13.835,x:1,alt:15,st:'park',t:'Ort mit Versorgung und Fähre nach Fuerteventura.',rule:PARK+NEU}]);
add('LZ','service',[
{id:'ltgas',n:'Entsorgung TGAS Tahíche',r:'Osten',la:29.01,lo:-13.545,x:1,t:'Füllen und Leeren.'},
{id:'lcepsa',n:'Entsorgung Cepsa Tinajo',r:'Norden',la:29.063,lo:-13.677,x:1,t:'Füllen und Leeren.'}]);
add('LZ','fly',[
{id:'lfrisco',n:'Famara, El Risco',r:'Norden',la:29.08,lo:-13.558,x:0,alt:408,d:[285,15],k:'soar',v:[3,10,20,25],hard:'Klippenstart, Rotoren möglich',t:'Der berühmte Flug entlang der Famara-Klippen Richtung Mirador del Río. Hoher Start für schwächeren Wind.',rule:'Windrichtung auch am Windrad oben prüfen, nur mit Erfahrung oder Guide. '+CT('Lanzarote')},
{id:'lflow',n:'Famara, unterer Start',r:'Norden',la:29.087,lo:-13.567,alt:190,d:[285,350],k:'soar',v:[12,15,25,29],t:'Die entspanntere Variante bei West-Nordwest bis Nord-Nordwest, Landung Richtung Strand.',rule:'Fenster 15 bis 25 km/h, Böen höchstens 35. '+CT('Lanzarote')},
{id:'lmala',n:'Mala (Arrieta)',r:'Osten',la:29.1115,lo:-13.478,x:0,alt:181,d:[22,113],k:'soar',v:[12,15,25,29],t:'Der Passat-Klassiker: langer Hang bei Nordost, Toplanden einfach.',rule:CT('Lanzarote')},
{id:'lorzola',n:'Orzola',r:'Norden',la:29.22,lo:-13.4728,alt:50,d:[340,60],k:'soar',v:[12,15,22,27],hard:'mittel bis schwer',t:'Soaring über dem Strand mit Blick auf La Graciosa, mehrere Starts je nach Wind.',rule:'Bei zu wenig Wind wird es ein kurzer Flug. Schirm am Strand hochziehen.'},
{id:'lcuch',n:'El Cuchillo (Tinajo)',r:'Norden',la:29.0872,lo:-13.6585,x:0,alt:120,d:[337,67],k:'soar',v:[12,15,25,29],hard:'nichts für Anfänger',t:'Kleiner Vulkanhang im Nordwind, Start und Landung am selben Ort.',rule:'Spitze Steine am Start.'},
{id:'lsoo',n:'Soo',r:'Norden',la:29.1,lo:-13.62,alt:95,d:[337,22],k:'soar',v:[12,15,23,28],t:'Kleiner Hang, gut zum Üben bei Nordwind.',rule:'Nicht direkt auf dem Kamm starten.'},
{id:'lmacher',n:'Macher (Tinasoria)',r:'Süden',la:28.9506,lo:-13.7103,x:0,alt:425,d:[90,165],k:'soar',v:[3,10,20,25],t:'Für Südostwind, also wenn der Passat Pause macht. Toplanden recht einfach.',rule:CT('Lanzarote')}]);
add('LZ','surf',[
{id:'lsfam',n:'Playa de Famara',r:'Norden',la:29.115,lo:-13.558,x:0,sw:[270,50],off:170,e:[.3,.6,1.6,2.3],ti:[0,1],lv:'Leicht bis mittel',b:'Sand',t:'Kilometerlanger Beachbreak unter den Klippen, alle Level.',rule:'Bei größerem Swell starke Strömungen.'},
{id:'lsjuan',n:'San Juan',r:'Norden',la:29.121,lo:-13.59,sw:[300,10],off:190,e:[.8,1.3,2.8,3.8],ti:[0,1],lv:'Schwer',b:'Lavariff',t:'Schnelle, hohle Linke neben Famara.',rule:'Scharfe Felsen, Seeigel. Zur besten Tide widersprechen sich die Quellen, Locals fragen.'},
{id:'lquem',n:'El Quemao (La Santa)',r:'Norden',la:29.113,lo:-13.664,sw:[285,335],off:135,e:[1.2,1.8,3.2,4.5],ti:[.35,1],rise:1,lv:'Nur Experten',b:'Lavariff',t:'Europas Pipeline. Auch zum Fotografieren großartig.',rule:'Nur für Profis, Riff extrem flach.'},
{id:'lsanta',n:'La Santa, Morro Negro',r:'Norden',la:29.118,lo:-13.656,sw:[300,20],off:130,e:[.8,1.2,2.6,3.6],ti:[.2,.8],lv:'Schwer',b:'Riff',t:'Lange Rechte, gutmütiger als El Quemao.',rule:'Riff, viel Andrang.'},
{id:'ljam',n:'Jameos del Agua',r:'Norden',la:29.156,lo:-13.43,sw:[340,50],off:290,e:[1,1.5,2.8,3.8],ti:[.2,.9],lv:'Schwer',b:'Riff',t:'Wacht erst bei großem Nordswell auf.',rule:'Nur für Erfahrene.'}]);
add('LZ','trail',[
{id:'lcald',n:'Caldera Blanca',r:'Westen',la:29.04,lo:-13.745,x:1,alt:300,w:'hike',t:'Durch Lavafelder auf den Kraterrand, dein Kontrastmotiv schlechthin.',rule:'Nur auf dem Weg bleiben, Naturpark.'},
{id:'lgeria',n:'La Geria',r:'Süden',la:28.965,lo:-13.73,x:1,alt:300,t:'Mit dem E-Bike durch schwarze Asche und Weinmulden.',rule:'Nicht über die Aschefelder fahren.'},
{id:'lgraci',n:'Camino de los Gracioseros',r:'Norden',la:29.2,lo:-13.49,x:1,alt:400,w:'hike',t:'Steiler Pfad durch die Famara-Klippen hinunter zum Strand gegenüber von La Graciosa.',rule:'Der Rückweg ist der Aufstieg, viel Wasser mitnehmen.'}]);
add('LZ','photo',[
{id:'lrio',n:'Mirador del Río',r:'Norden',la:29.214,lo:-13.481,alt:474,f:['set'],t:'La Graciosa von oben. Freie Stellen an der Straße daneben sind genauso gut.'},
{id:'lfref',n:'Famara bei Ebbe',r:'Norden',la:29.113,lo:-13.555,alt:3,f:['set','wave'],sea:'lsfam',t:'Nasser Sand spiegelt die Klippen, der Klassiker zum letzten Licht.'},
{id:'lherv',n:'Los Hervideros',r:'Süden',la:28.958,lo:-13.838,x:1,alt:8,f:['wave','set'],sea:'lquem',t:'Brandung schießt durch Lavahöhlen.',rule:'Bei hohem Seegang Abstand halten.'},
{id:'lsal',n:'Salinas de Janubio',r:'Süden',la:28.935,lo:-13.827,x:1,alt:25,f:['set'],t:'Grafische Salzbecken, die den Himmel spiegeln.'},
{id:'lgolfo',n:'El Golfo',r:'Westen',la:28.98,lo:-13.83,x:1,alt:15,f:['set'],t:'Grüne Lagune vor rotem Krater und schwarzem Sand.'},
{id:'lcuervo',n:'Volcán del Cuervo',r:'Westen',la:28.993,lo:-13.688,x:1,alt:380,f:['set','rise'],t:'Begehbarer Krater in schwarzer Asche, früh menschenleer.'},
{id:'larr',n:'Küste bei Arrieta',r:'Osten',la:29.13,lo:-13.461,x:1,alt:5,f:['rise'],t:'Sonnenaufgang direkt aus dem Meer.'}]);

// ---------- Fuerteventura
const FP=PARK+NEU+' Die Insel hat keine offizielle Campingfläche, das Cabildo prüft eine Obergrenze für auswärtige Wohnmobile.';
add('FV','camp',[
{id:'fcot',n:'El Cotillo, im Ort',r:'Norden',la:28.682,lo:-14.01,x:1,alt:12,st:'park',t:'Surferort mit Piedra Playa, Soaring-Klippe und Sonnenuntergang zu Fuß.',rule:FP+ZE},
{id:'fcorr',n:'Corralejo, im Ort',r:'Norden',la:28.735,lo:-13.868,x:1,alt:10,st:'park',t:'Versorgung und Fähre nach Lanzarote, nah an North Shore und Dünen.',rule:FP+ZE+' Im Dünenpark nicht übernachten.'},
{id:'fgran',n:'Gran Tarajal',r:'Süden',la:28.212,lo:-14.022,x:1,alt:8,st:'park',t:'Ruhiger, untouristischer Hafenort.',rule:FP},
{id:'fpared',n:'La Pared',r:'Westen',la:28.216,lo:-14.213,x:1,alt:40,st:'park',t:'Kleiner Ort an der wilden Westküste, Surf und Klippen nebenan.',rule:FP},
{id:'fmorro',n:'Morro Jable',r:'Süden',la:28.052,lo:-14.35,x:1,alt:10,st:'park',t:'Fähre nach Gran Canaria und Teneriffa, Tor zur Halbinsel Jandía.',rule:FP}]);
add('FV','service',[{id:'ftara',n:'Entsorgung Tarajalejo',r:'Süden',la:28.193,lo:-14.117,x:1,t:'Entsorgungspunkt laut Reiseführer, vorher prüfen. Weitere in La Oliva, Antigua und Betancuria.'}]);
add('FV','fly',[
{id:'ffcot',n:'El Cotillo, Klippe',r:'Norden',la:28.668,lo:-14.012,alt:40,d:[240,305],k:'soar',v:[12,15,23,28],t:'Gutmütiges Klippensoaring bei Westwind, Landung auf Sand. Im Passat geht hier nichts.',rule:'Abends kann sich hinter der Kante ein Rotor bilden, Vorsicht beim Toplanden.'},
{id:'fpozo',n:'Pozo Negro',r:'Osten',la:28.325,lo:-13.905,alt:100,d:[340,55],k:'soar',v:[8,13,22,27],t:'Zusammenhängender Bergrücken für den Passat, Toplanden möglich.',rule:'Unterhalb liegt Lavafeld. '+CT('Fuerteventura')},
{id:'fvall',n:'Vallebrón',r:'Norden',la:28.585,lo:-13.935,alt:345,d:[305,10],k:'therm',v:[3,7,17,22],hard:'nur wenige gute Tage im Jahr',t:'Thermikflug im Tal von Vallebrón.',rule:'12 bis 17 Uhr anspruchsvoll. '+CT('Fuerteventura')}]);
add('FV','surf',[
{id:'fpiedra',n:'Piedra Playa (El Cotillo)',r:'Norden',la:28.67,lo:-14.013,x:0,sw:[270,350],off:100,e:[.3,.7,1.7,2.5],ti:[0,1],lv:'Leicht bis mittel',b:'Sand',t:'Breiter Beachbreak unter goldenen Klippen, der Allrounder der Insel.',rule:'Wird bei viel Swell schnell zum Closeout.'},
{id:'fmaja',n:'Majanicho',r:'Norden',la:28.741,lo:-13.937,sw:[270,20],off:150,e:[.6,1,2.2,3],ti:[.35,1],lv:'Mittel',b:'Lavariff',t:'Lange, eher weiche Rechte entlang der Bucht.',rule:'Bei Ebbe Riffkontakt.'},
{id:'fbris',n:'Bristol (Corralejo)',r:'Norden',la:28.745,lo:-13.872,sw:[315,20],off:160,e:[.6,1.1,2.3,3.2],ti:[.35,1],lv:'Mittel bis schwer',b:'Riff',t:'Riffwelle in Ortsnähe.',rule:'Für sichere Surfer.'},
{id:'fhier',n:'El Hierro (The Bubble)',r:'Norden',la:28.745,lo:-13.905,sw:[280,15],off:160,e:[.7,1.2,2.6,3.5],ti:[.3,1],lv:'Nur Experten',b:'Riff',t:'Schwere, hohle Riffwelle der North Shore.',rule:'Profis und Locals.'},
{id:'flobos',n:'Los Lobos',r:'Norden',la:28.765,lo:-13.83,sw:[280,10],off:110,e:[.8,1.2,2.6,3.5],ti:[.1,.9],lv:'Schwer',b:'Riff',t:'Mehrere hundert Meter lange Rechte, verträgt als eine der wenigen auch Nordost.',rule:'Nur per Boot, Zugang zur Insel mit Genehmigung.'},
{id:'fesq',n:'Playa de Esquinzo',r:'Westen',la:28.633,lo:-14.028,sw:[270,350],off:100,e:[.4,.8,1.8,2.6],ti:[0,1],lv:'Mittel',b:'Sand und Riff',t:'Ruhigere Alternative südlich von El Cotillo.',rule:'Piste zum Strand, Strömungen.'},
{id:'fspar',n:'La Pared',r:'Westen',la:28.215,lo:-14.222,x:0,sw:[270,350],off:90,e:[.4,.8,1.8,2.6],ti:[0,.45],lv:'Mittel',b:'Sand',t:'Kraftvoller Beachbreak im Süden, um Ebbe am besten.',rule:'Strömungen.'}]);
add('FV','trail',[
{id:'fcald',n:'Calderón Hondo',r:'Norden',la:28.69,lo:-13.92,x:1,alt:250,t:'Kraterkette bei Lajares, leichte Wanderung und feine Bike-Runde.',rule:'Auf markierten Wegen bleiben.'},
{id:'fnorth',n:'North Track',r:'Norden',la:28.741,lo:-13.937,x:1,alt:10,t:'Küstenpiste Corralejo nach El Cotillo, mit dem E-Bike von Riff zu Riff.',rule:'Mit dem T66 lieber nicht, sehr holprig. Vogelschutzgebiet.'}]);
add('FV','photo',[
{id:'fcof',n:'Playa de Cofete',r:'Süden',la:28.105,lo:-14.388,alt:5,f:['wave','set'],sea:'fspar',t:'Zwölf Kilometer leerer Strand unter wolkenverhangenen Bergen. Dein Motiv.',rule:'Lange Schotterpiste: Mit dem T66 nicht fahren, Bus oder Bike. Baden lebensgefährlich.'},
{id:'ftost',n:'Leuchtturm El Tostón',r:'Norden',la:28.715,lo:-14.013,alt:5,f:['set','wave'],sea:'fpiedra',t:'Leuchtturm, schwarze Felsen, weiße Lagunen.'},
{id:'fdune',n:'Dünen von Corralejo',r:'Norden',la:28.7,lo:-13.84,x:1,alt:15,f:['rise','set'],t:'Weiße Dünen bis ans Meer, zum Sonnenaufgang spurlos.',rule:'Naturpark, Zufahrt und Drohne geregelt.'},
{id:'fajuy',n:'Ajuy',r:'Westen',la:28.399,lo:-14.155,alt:5,f:['set','wave'],sea:'fspar',t:'Schwarzer Strand und riesige Meereshöhlen.'},
{id:'fklip',n:'Klippen von La Pared',r:'Westen',la:28.213,lo:-14.224,alt:20,f:['set','wave'],sea:'fspar',t:'Helle Sandsteinklippen über der Brandung.'},
{id:'fsota',n:'Sotavento',r:'Süden',la:28.155,lo:-14.205,x:1,alt:3,f:['rise'],t:'Lagune, die mit der Tide Farben und Formen wechselt.'}]);
// ---------- Weitere Fotoorte
add('TF','photo',[
{id:'tgolet',n:'Mirador La Goleta',r:'Anaga',la:28.498,lo:-16.327,x:1,alt:700,f:['set','fog'],t:'Anaga-Grate in Schichten, bei Passat mit ziehenden Wolken.'},
{id:'ttaga',n:'Taganana',r:'Anaga',la:28.56,lo:-16.217,x:1,alt:200,f:['rise','set'],t:'Weißes Dorf unter Felszacken.'},
{id:'ticod',n:'Icod, Drago Milenario',r:'Norden',la:28.367,lo:-16.722,x:1,alt:230,f:['set'],t:'Der berühmte Drachenbaum.'},
{id:'tarco',n:'Arco de Tajao',r:'Osten',la:28.11,lo:-16.47,x:1,alt:10,f:['rise'],t:'Natürlicher Felsbogen an der Südostküste, klares Licht am Morgen.'},
{id:'t500',n:'Mirador Los 500 Escalones',r:'Norden',la:28.49,lo:-16.43,x:1,alt:150,f:['set'],t:'Treppe zur wilden Küste von Tacoronte.'}]);
add('GC','photo',[
{id:'gbent',n:'Roque Bentayga',r:'Gipfel',la:27.987,lo:-15.638,x:1,alt:1400,f:['set','cloud'],t:'Heiliger Fels der Altkanarier mit Blick zum Roque Nublo.'},
{id:'ggorra',n:'Pico de la Gorra',r:'Gipfel',la:27.962,lo:-15.562,x:1,alt:1930,f:['cloud','set'],t:'Sonnenuntergang über den Wolken, ruhiger als der Pico de las Nieves.'},
{id:'gazul',n:'Los Azulejos de Veneguera',r:'Westen',la:27.902,lo:-15.727,x:1,alt:500,f:['set'],t:'Felswand in Grün, Türkis und Rost.'},
{id:'gfata',n:'Fataga, Degollada de las Yeguas',r:'Süden',la:27.845,lo:-15.583,x:1,alt:470,f:['set','rise'],t:'Blick in die Schlucht der tausend Palmen.'},
{id:'grisco',n:'Playa del Risco',r:'Westen',la:28.048,lo:-15.733,x:1,alt:5,f:['set'],t:'Goldenes Licht auf den Klippen von Agaete.'},
{id:'gguay',n:'Playa de Guayedra',r:'Westen',la:28.075,lo:-15.712,x:1,alt:5,f:['set'],t:'Wilder Kieselstrand unter Tamadaba.'},
{id:'gart',n:'Artenara',r:'Gipfel',la:28.02,lo:-15.646,x:1,alt:1270,f:['set','cloud'],t:'Höchstes Dorf der Insel mit Blick auf Bentayga und Nublo.'}]);
add('LZ','photo',[
{id:'ltim',n:'Timanfaya, Feuerberge',r:'Westen',la:29.0,lo:-13.76,x:1,alt:300,f:['set','rise'],t:'Rote und schwarze Krater bis zum Horizont.'},
{id:'lcabras',n:'Cueva de las Cabras',r:'Norden',la:29.05,lo:-13.53,x:1,alt:250,f:['rise'],t:'Felshöhle im Vulkanhang.'},
{id:'lporr',n:'Mirador del Porrito',r:'Norden',la:29.19,lo:-13.485,x:1,alt:400,f:['set'],t:'Schmaler Aussichtspunkt an der Famara-Kante.'},
{id:'lbosq',n:'El Bosquecillo',r:'Norden',la:29.128,lo:-13.525,x:1,alt:580,f:['set','cloud'],t:'Höchster Teil der Famara-Klippen mit ein paar vom Wind gebeugten Bäumen.'},
{id:'lgriet',n:'Las Grietas',r:'Süden',la:28.985,lo:-13.635,x:1,alt:350,f:['rise','set'],t:'Enge Felsspalten im Hang der Montaña Blanca.'},
{id:'ltene',n:'Tenesar',r:'Westen',la:29.086,lo:-13.744,x:1,alt:5,f:['set','wave'],sea:'lquem',t:'Fischerhäuschen zwischen Lava und Brandung.'},
{id:'lharia',n:'Haría, Tal der Palmen',r:'Norden',la:29.146,lo:-13.5,x:1,alt:280,f:['rise'],t:'Grünes Tal mit weißen Häusern.'}]);
add('FV','photo',[
{id:'fsica',n:'Mirador Sicasumbre',r:'Westen',la:28.259,lo:-14.17,x:1,alt:300,f:['set'],t:'Trockene Berge in Schichten, nachts einer der dunkelsten Himmel.'},
{id:'ftind',n:'Tindaya',r:'Norden',la:28.593,lo:-13.978,x:1,alt:200,f:['set'],t:'Der heilige Berg aus der Ebene. Besteigung verboten.'},
{id:'fbeta',n:'Mirador Morro Velosa',r:'Westen',la:28.44,lo:-14.056,x:1,alt:640,f:['set','cloud'],t:'Weiter Blick über Betancuria.'},
{id:'fmol',n:'Puertito de los Molinos',r:'Westen',la:28.543,lo:-14.064,x:1,alt:5,f:['set','wave'],sea:'fesq',t:'Kleiner Hafenort mit Klippen und Brandung.'},
{id:'fpenit',n:'Barranco de las Peñitas',r:'Westen',la:28.389,lo:-14.103,x:1,alt:220,f:['rise','set'],t:'Schlucht mit Felsbogen und weißer Kapelle.'},
{id:'fpunta',n:'Punta de Jandía',r:'Süden',la:28.066,lo:-14.507,x:1,alt:5,f:['set'],t:'Leuchtturm am Ende der Insel, lange Schotterpiste.'}]);
})(typeof window!=='undefined'?window:globalThis);
