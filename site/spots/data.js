// Spots Teneriffa. x:1 = Lage ungefähr (vor Ort / in Google Maps prüfen). Windsektoren: [von, bis] im Uhrzeigersinn, Herkunftsrichtung.
(function(g){
const CTR='Beide Flughäfen haben Kontrollzonen (CTR) mit Flugverbot. Grenzen vorher prüfen.';
const PARK='Übernachten im Fahrzeug nur geduldet: nichts rausstellen, keine Keile, kein Abwasser. Schilder vor Ort gelten.';
const TON='Gratis, aber nur mit Buchung über tenerifeon.es: bis 21 Tage vorher, 12 bis 12 Uhr, höchstens 7 Nächte. Kein Strom, keine Entsorgung.';
const S=[];
const add=(c,a)=>a.forEach(s=>S.push(Object.assign({c},s)));
add('camp',[
{id:'lajas',n:'Las Lajas',r:'Teide',la:28.191,lo:-16.666,x:1,alt:2120,st:'ok',t:'11 Wohnmobilplätze im Kiefernwald auf 2.120 m, Tische, WC. Nachts kalt, dafür oft über den Wolken und nah an den Cañadas.',rule:TON},
{id:'chio',n:'Chío',r:'Westen',la:28.262,lo:-16.751,x:1,alt:1600,st:'ok',t:'14 Wohnmobilplätze in der Corona Forestal, die größte offizielle Fläche. Gute Basis zwischen Westküste und Teide.',rule:TON},
{id:'arenas',n:'Arenas Negras',r:'Norden',la:28.31901,lo:-16.75561,alt:1240,st:'ok',t:'4 Wohnmobilplätze mitten im Wald, Wandern und Biken ab Platz rund um den Chinyero.',rule:TON+' Zufahrt über Forstpiste (TF-373, km 9,2). Mit dem T66 vorher Zustand prüfen.'},
{id:'lagar',n:'El Lagar',r:'Norden',la:28.333,lo:-16.69,x:1,alt:1000,st:'ok',t:'Nur 2 Wohnmobilplätze, sehr einsam oberhalb von Icod.',rule:TON+' Rund 9 km Schotterpiste: für den T66 eher nichts.'},
{id:'raices',n:'Las Raíces',r:'Anaga',la:28.425,lo:-16.381,x:1,alt:900,st:'ok',t:'Waldplatz bei La Esperanza mit Wohnmobil-Eintrag, günstig für Anaga und die Teide-Höhenstraße.',rule:TON+' Zahl der Plätze ist nicht veröffentlicht.'},
{id:'hidalgo',n:'Camping Punta del Hidalgo',r:'Anaga',la:28.57098,lo:-16.33132,alt:15,st:'ok',t:'Städtischer Campingplatz fast am Wasser, 78 Plätze, 63 mit Strom, warme Duschen. Surfspot, Naturpools und Anaga direkt daneben.',rule:'Online vorbuchen. Wirbt mit ganzjähriger Öffnung, eine ältere Quelle nennt nur April bis November: vorher anfragen.'},
{id:'nauta',n:'Camping Nauta',r:'Süden',la:28.02854,lo:-16.66309,alt:80,st:'ok',t:'Großer Platz mit Pool, Waschmaschine, Strom sowie Wasser und Entsorgung fürs Wohnmobil. Praktisch zum Auftanken, weniger zum Träumen.',rule:'Ganzjährig offen, rund 30 € pro Nacht zu zweit mit Strom.'},
{id:'inver',n:'Agro Camping Invernaderito',r:'Anaga',la:28.53764,lo:-16.37625,alt:150,st:'ok',t:'Kleiner Platz bei Tejina mit Strom, WLAN, Waschmaschine, Ver- und Entsorgung.',rule:'Ganzjährig, rund 30 € pro Nacht zu zweit.'},
{id:'sordo',n:'Campamento Punta del Sordo',r:'Osten',la:28.11625,lo:-16.46743,alt:20,st:'ok',t:'Platz an der Küste bei Arico mit Café, WLAN, Strom und Entsorgung.',rule:'Ganzjährig, rund 20 € pro Nacht zu zweit.'},
{id:'teres',n:'Las Teresitas',r:'Anaga',la:28.5106,lo:-16.1838,alt:5,st:'mid',t:'Ausgewiesenes Wohnmobil-Parken am hellen Sandstrand, guter erster Stopp nach der Fähre.',rule:'Von der Stadt für höchstens 48 Stunden erlaubt. Kein Campingverhalten.'},
{id:'palme',n:'Palmetum Santa Cruz',r:'Anaga',la:28.454,lo:-16.2564,alt:5,st:'mid',t:'Ausgewiesenes Parken nah an Hafen und Altstadt. Ideal für Ankunft und Abfahrt.',rule:'Höchstens 48 Stunden. Kein Campingverhalten.'},
{id:'buena',n:'Buenavista, Küste',r:'Westen',la:28.3733,lo:-16.869,alt:15,st:'park',t:'Freier Parkplatz an der Nordwestküste, nah an Punta de Teno.',rule:PARK},
{id:'silos',n:'Los Silos, Küste',r:'Norden',la:28.3788,lo:-16.8134,alt:8,st:'park',t:'Parken an der rauen Nordküste, nah an der Welle von La Caleta de Interián.',rule:PARK},
{id:'alcala',n:'Alcalá',r:'Westen',la:28.2032,lo:-16.8319,alt:15,st:'park',t:'Parken am ruhigen Fischerort, Punta Blanca in der Nähe, Blick auf La Gomera.',rule:PARK},
{id:'arena',n:'La Arena',r:'Westen',la:28.2231,lo:-16.8384,alt:25,st:'park',t:'Parken im Ort am schwarzen Strand, Los Gigantes um die Ecke.',rule:PARK},
{id:'caletillas',n:'Las Caletillas',r:'Osten',la:28.3717,lo:-16.3639,alt:8,st:'park',t:'Parken an der Ostküste, Sonnenaufgang über dem Meer, nah an Güímar.',rule:PARK}]);
add('service',[
{id:'v1',n:'Entsorgung San Isidro (TF-64)',r:'Süden',la:28.0688,lo:-16.5533,t:'Wasser, Grauwasser, Chemie-WC (Camper Clean rund 3 €).'},
{id:'v2',n:'Entsorgung La Laguna',r:'Anaga',la:28.4513,lo:-16.2959,t:'Wasser, Grauwasser, Chemie-WC, rund 7 €.'},
{id:'v3',n:'Entsorgung La Caleta de Interián',r:'Norden',la:28.3701,lo:-16.7925,t:'Grauwasser rund 3 €, Wasser rund 1 € für 10 Minuten.'},
{id:'v4',n:'Entsorgung La Guancha',r:'Norden',la:28.3742,lo:-16.6512,t:'Wasser, Grauwasser, Chemie-WC, rund 10 €.'}]);
// k: 'soar' Hangwind, 'therm' Thermik/Gleitflug. v: [min, ideal ab, ideal bis, max] km/h. lee:1 = im Lee des Passats
add('fly',[
{id:'taucho',n:'Taucho',r:'Süden',la:28.14555,lo:-16.73684,alt:760,d:[135,275],k:'therm',v:[2,6,16,22],lee:1,hard:'12 bis 17 Uhr anspruchsvoll',t:'Der meistgenutzte Startplatz im Süden, privat betrieben, großer Startplatz. Landung in der Ebene oder im Winter an der Playa La Caleta.',rule:'Du fliegst im Lee des Teide: Oft weht oben Nordost, während unten die Brise passt. Nur starten, wenn alle Windsäcke gleich stehen und Locals da sind. '+CTR},
{id:'ifonche',n:'Ifonche',r:'Süden',la:28.12571,lo:-16.69232,alt:1000,d:[225,315],k:'therm',v:[2,5,14,20],lee:1,hard:'nichts für Schüler',t:'Berggelände über Adeje, steil nach dem Start. Alternative zu Taucho bei wenig Wind.',rule:'Technisches Gelände, 12 bis 17 Uhr anspruchsvoll. '+CTR},
{id:'corona',n:'La Corona',r:'Norden',la:28.37866,lo:-16.60056,alt:765,d:[335,75],k:'soar',v:[6,12,22,28],t:'Der Klassiker im Norden mit Rampe, dynamisch und Thermik am Hang über Los Realejos. Früh und spät am einfachsten. Landung Los Quintos oder Playa del Socorro.',rule:'Oft Wolken auf Starthöhe. '+CTR},
{id:'guimar',n:'Ladera de Güímar',r:'Osten',la:28.29157,lo:-16.41822,alt:715,d:[25,115],k:'therm',v:[2,6,16,22],t:'Großer Hang im Osten, gilt als gutes Schulungsgelände. Landung am Hangfuß oder im Winter in Puertito de Güímar.',rule:'Bei kräftigem Passat schnell zu stark. '+CTR},
{id:'fasnia',n:'Volcán de Fasnia',r:'Osten',la:28.2267,lo:-16.4292,x:1,alt:390,d:[80,235],k:'soar',v:[8,14,22,28],t:'Kleiner Vulkankegel, einfaches Gelände für Hangwind ab etwa 15 km/h, Landung direkt am Fuß.',rule:CTR},
{id:'izanan',n:'Izaña Nord',r:'Teide',la:28.312,lo:-16.487,x:1,alt:2180,d:[290,50],k:'therm',v:[0,3,14,20],hard:'nur für Erfahrene',t:'Riesiger Gleitflug von 2.180 m bis Puerto de la Cruz, oft über dem Wolkenmeer.',rule:'Im Nationalpark: nur starten und Kurs Nordwest Richtung Orotava-Tal, nicht am Hang fliegen. Häufig Wolken auf halber Höhe. Nur mit lokalem Guide.'},
{id:'izanas',n:'Izaña Süd',r:'Teide',la:28.298,lo:-16.48,x:1,alt:2215,k:'therm',hard:'nur für Erfahrene',t:'Gleitflug nach Osten bis Puertito de Güímar.',rule:'Nationalpark und Sperrgebiet GCR151 angrenzend, Genehmigungslage vorher klären. Nur mit lokalem Guide.'},
{id:'arafo',n:'Arafo',r:'Osten',la:28.345,lo:-16.455,x:1,alt:1255,d:[80,190],k:'therm',v:[2,6,16,22],t:'Hoher Start über dem Güímar-Tal, Landung Las Caletillas.',rule:'Hoch- und Mittelspannungsleitungen im Tal. '+CTR},
{id:'tamaimo',n:'Tamaimo',r:'Westen',la:28.275,lo:-16.815,x:1,alt:570,d:[215,320],k:'therm',v:[2,6,16,22],lee:1,hard:'schwierige Landung',t:'Westküste mit Blick auf Los Gigantes, Landung bei Playa de la Arena.',rule:'Wenig Notlandemöglichkeiten, nur mit Einweisung. '},
{id:'tanque',n:'El Tanque',r:'Norden',la:28.362,lo:-16.778,x:1,alt:635,d:[335,70],k:'soar',v:[8,14,22,28],t:'Hangwind und Thermik über der Nordwestküste.',rule:'Wolken auf Starthöhe möglich.'},
{id:'taganana',n:'Taganana',r:'Anaga',la:28.558,lo:-16.205,x:1,alt:400,d:[315,70],k:'soar',v:[12,16,24,30],tideLand:1,t:'Soaring in der wildesten Ecke der Insel, Landung am Strand von Almáciga.',rule:'Bei Flut ist der Landestrand weg. Biosphärenreservat, Regeln vorher klären. '+CTR},
{id:'shidalgo',n:'Punta del Hidalgo, Küstenhang',r:'Anaga',la:28.566,lo:-16.318,x:1,alt:60,d:[335,70],k:'soar',v:[14,18,25,30],t:'Küstensoaring bei Nord bis Nordost ab etwa 18 km/h.',rule:CTR},
{id:'sbajamar',n:'Bajamar',r:'Anaga',la:28.551,lo:-16.342,x:1,alt:150,d:[295,20],k:'soar',v:[14,18,25,30],hard:'Rotor',t:'Hangwind bei Nord bis Nordwest ab etwa 18 km/h.',rule:'Rotor und wenig Spielraum, nur mit Locals. '+CTR},
{id:'steres',n:'Las Teresitas, Hang',r:'Anaga',la:28.513,lo:-16.182,x:1,alt:50,d:[80,190],k:'soar',v:[14,18,25,30],t:'Niedriges Küstensoaring bei Ost bis Süd ab etwa 18 km/h, einfache Landung am Strand.',rule:CTR},
{id:'spris',n:'La Pris / Mesa del Mar',r:'Norden',la:28.507,lo:-16.422,x:1,alt:50,d:[210,280],k:'soar',v:[12,16,24,30],t:'Küstensoaring bei West bis Südwest, Start und Landung am selben Ort. Läuft also gerade dann, wenn der Passat Pause hat.',rule:CTR},
{id:'smart',n:'Martiánez',r:'Norden',la:28.417,lo:-16.538,x:1,alt:90,d:[335,70],k:'soar',v:[12,16,24,30],hard:'Ortsrand',t:'Hangsoaring über Puerto de la Cruz ab etwa 16 km/h.',rule:'Über der Stadt und dem Strand, nur mit Locals.'},
{id:'sdiego',n:'Playa de Diego Hernández',r:'Süden',la:28.109,lo:-16.768,x:1,alt:39,k:'soar',t:'Dokumentiertes, einfaches Küstensoaring bei La Caleta. Die passende Windrichtung ist nicht belegt, darum ohne Vorhersage.',rule:'Oben kann der Wind schnell zunehmen. '+CTR},
{id:'tejina',n:'Tejina de Isora',r:'Westen',la:28.19,lo:-16.745,x:1,alt:1030,k:'therm',t:'Offiziell gelisteter Start, die letzten 700 m zu Fuß. Windrichtung nicht belegt, darum ohne Vorhersage.',rule:'12 bis 17 Uhr anspruchsvoll.'}]);
add('nofly',[
{id:'nf1',n:'Flugverbot Montaña Roja',r:'Süden',la:28.0305,lo:-16.5475,t:'Kontrollzone Flughafen Süd. Sieht nach Soaring aus, ist aber verboten.'},
{id:'nf2',n:'Flugverbot Hang Los Cristianos',r:'Süden',la:28.041,lo:-16.703,x:1,t:'Kontrollzone Flughafen Süd.'},
{id:'nf3',n:'Nationalpark Teide',r:'Teide',la:28.25,lo:-16.6,x:1,t:'Sperrgebiet GCR151, Überflug nur mit Genehmigung. Einzige Ausnahme ist der Start Izaña Nord.'}]);
// sw: Swellfenster (Herkunft), off: ablandige Windrichtung, e: [min, ideal ab, ideal bis, max] m effektiv, ti: gute Tide 0..1
add('surf',[
{id:'socorro',n:'Playa del Socorro',r:'Norden',la:28.394,lo:-16.606,sla:28.43,slo:-16.62,sw:[290,40],off:190,e:[.5,.9,2.1,3],ti:[0,.6],lv:'Mittel',b:'Sand und Kiesel',t:'Verlässlichster Beachbreak im Norden, linke und rechte Wellen. An kleinen Tagen auch entspannt.',rule:'Strömungen: Rettungsschwimmer fragen.'},
{id:'martianez',n:'Playa Martiánez',r:'Norden',la:28.417,lo:-16.542,sla:28.45,slo:-16.55,sw:[290,40],off:180,e:[.4,.7,1.5,2.4],ti:[0,1],lv:'Leicht bis mittel',b:'Schwarzer Sand',t:'Stadtstrand mit Surfschulen, durch die Mole etwas geschützter.',rule:'Bei kräftigem Nordswell ruppig.'},
{id:'patos',n:'Los Patos',r:'Norden',la:28.423,lo:-16.514,x:1,sla:28.46,slo:-16.52,sw:[290,40],off:170,e:[.7,1.2,2.4,3.4],ti:[0,.7],lv:'Schwer',b:'Schwarzer Sand',t:'Kraftvoller Beachbreak, hält gut Größe.',rule:'Strömungen und ein steiler, maroder Abstieg.'},
{id:'interian',n:'La Caleta de Interián',r:'Norden',la:28.3745,lo:-16.793,x:1,sla:28.42,slo:-16.81,sw:[285,30],off:170,e:[.7,1.1,2.4,3.4],ti:[0,1],lv:'Schwer',b:'Riff',t:'Exponiertes Riff mit linken und rechten Wellen.',rule:'Flaches Riff im Line-up.'},
{id:'bajamar',n:'Bajamar, El Lobo / El Arenal',r:'Anaga',la:28.556,lo:-16.344,x:1,sla:28.60,slo:-16.36,sw:[290,40],off:150,e:[.5,.9,1.8,2.8],ti:[.3,.75],lv:'Mittel',b:'Riff und Sand',t:'Zentrum der Surfszene im Norden, läuft fast das ganze Jahr.',rule:'Flaches Riff im Line-up.'},
{id:'shid',n:'Punta del Hidalgo',r:'Anaga',la:28.573,lo:-16.326,x:1,sla:28.61,slo:-16.33,sw:[290,50],off:160,e:[.6,1,2.2,3.2],ti:[.2,1],rise:1,lv:'Mittel bis schwer',b:'Riff',t:'A-Frame mit langen Rechten, am besten bei auflaufendem Wasser.',rule:'Kräftiger Shorebreak und Riff innen.'},
{id:'almaciga',n:'Almáciga',r:'Anaga',la:28.572,lo:-16.193,sla:28.61,slo:-16.19,sw:[300,60],off:190,e:[.3,.6,1.5,2.4],ti:[0,1],lv:'Leicht bis mittel',b:'Sand und Riff',t:'Offene Bucht vor den Anaga-Felsen, optisch der schönste Surfspot der Insel.',rule:'Starke Strömungen, Riff knapp unter Wasser.'},
{id:'bodegas',n:'Roque de las Bodegas',r:'Anaga',la:28.571,lo:-16.199,sla:28.61,slo:-16.20,sw:[300,60],off:190,e:[.4,.7,1.7,2.4],ti:[.3,.7],lv:'Mittel',b:'Sand und Stein',t:'Bucht neben Almáciga, am besten bei halber Tide.',rule:'Bei großem Winterswell chaotisch.'},
{id:'igueste',n:'Igueste de San Andrés',r:'Anaga',la:28.527,lo:-16.156,x:1,sla:28.51,slo:-16.12,sw:[20,110],off:320,e:[.7,1.1,2.2,3],ti:[.65,1],lv:'Schwer',b:'Riff',t:'Seltene Linke bei Nordostswell, um Hochwasser.',rule:'Nur für Erfahrene.'},
{id:'izq',n:'Las Américas, La Izquierda',r:'Süden',la:28.062,lo:-16.735,sla:28.04,slo:-16.79,sw:[200,325],off:80,e:[.5,.8,1.7,2.6],ti:[.2,1],lv:'Mittel bis schwer',b:'Riff',t:'Linke über Lavariff mitten im Touristenort.',rule:'Voll und bekannt für Localism.'},
{id:'conq',n:'Las Américas, El Conquistador',r:'Süden',la:28.057,lo:-16.735,sla:28.04,slo:-16.79,sw:[200,325],off:80,e:[.5,.8,1.5,2.1],ti:[.3,.7],rise:1,lv:'Leicht bis mittel',b:'Riff mit Sand und Kieseln',t:'Gutmütigste Welle der Gegend bei 1 bis 1,5 m, halbe Tide auflaufend.',rule:'Riff und Steine am Einstieg.'},
{id:'cartel',n:'Las Américas, Derecha del Cartel',r:'Süden',la:28.06,lo:-16.737,x:1,sla:28.04,slo:-16.79,sw:[200,325],off:80,e:[.9,1.3,2.4,3.2],ti:[0,1],lv:'Schwer',b:'Riff',t:'Lange Rechte, braucht etwa 1,5 m Swell.',rule:'Oft voll.'},
{id:'caleta',n:'La Caleta (Adeje)',r:'Süden',la:28.099,lo:-16.756,x:1,sla:28.08,slo:-16.80,sw:[230,330],off:125,e:[.9,1.3,2.8,3.8],ti:[.2,1],lv:'Schwer',b:'Riff',t:'Kraftvolles Riff, das viel Größe hält.',rule:'Nur für Erfahrene.'},
{id:'pblanca',n:'Punta Blanca',r:'Westen',la:28.208,lo:-16.838,x:1,sla:28.20,slo:-16.88,sw:[280,345],off:90,e:[.7,1.1,2.2,3],ti:[.2,.8],lv:'Schwer',b:'Riff',t:'Bekannteste Welle im Westen, braucht sauberen Nordwestswell.',rule:'Riff, erfahrene Locals.'},
{id:'medano',n:'El Médano',r:'Süden',la:28.044,lo:-16.539,sla:28.02,slo:-16.53,sw:[130,235],off:350,e:[.3,.5,1.2,1.9],ti:[0,1],lv:'Leicht',b:'Sand und Kiesel',t:'Läuft nur selten und klein bei Süd- bis Südwestswell.',rule:'Meist windig, du teilst dir das Wasser mit Kitern.'}]);
add('trail',[
{id:'chin',n:'Chinyero und Arenas Negras',r:'Norden',la:28.319,lo:-16.7556,alt:1240,t:'Schwarze Asche, Kiefern, junge Lavaströme. Rundtour zu Fuß oder mit dem E-Bike ab dem Platz Arenas Negras.',rule:'Mit dem Bike auf freigegebenen Pisten und ausgewiesenen Routen bleiben.'},
{id:'bc1',n:'BC-1 Ruta Forestal del Norte',r:'Norden',la:28.35,lo:-16.5,x:1,alt:1250,t:'Beschilderte Bike-Route über Forstpisten durch die Nordseite der Corona Forestal. Mit dem E-MTB in Etappen top.',rule:'Vor der Tour Sperrungen auf tenerifeon.es prüfen.'},
{id:'esper',n:'Esperanza-Wald',r:'Anaga',la:28.425,lo:-16.381,x:1,alt:950,t:'Schattige Pisten im Kiefernwald, oft neblig. Direkt ab Las Raíces.',rule:'Auf ausgewiesenen Routen bleiben.'},
{id:'vila',n:'Vilaflor und Corona Forestal Süd',r:'Süden',la:28.158,lo:-16.637,alt:1400,t:'Höchstes Dorf der Insel, Start für Pisten durch riesige Kiefern. Trocken, wenn der Norden in Wolken hängt.',rule:'Singletrails sind nicht automatisch frei, Beschilderung beachten.'},
{id:'pija',n:'El Pijaral, Zauberwald',r:'Anaga',la:28.553,lo:-16.176,x:1,alt:800,w:'hike',t:'Uralter Lorbeerwald mit Moos und Riesenfarnen.',rule:'Tägliches Limit, Genehmigung vorher auf tenerifeon.es holen.'},
{id:'tabor',n:'Roque de Taborno',r:'Anaga',la:28.554,lo:-16.262,x:1,alt:600,w:'hike',t:'Ausgesetzte Runde um das „Matterhorn von Anaga“.',rule:'Bei Nässe und Wind lassen.'},
{id:'masca',n:'Masca',r:'Westen',la:28.3053,lo:-16.841,alt:650,w:'hike',t:'Bergdorf im Teno-Gebirge mit der berühmten Schlucht.',rule:'Schlucht nur mit Reservierung. Straße sehr eng: Mit dem T66 nicht zu empfehlen, besser mit Bus oder Bike.'}]);
// f: cloud (über dem Wolkenmeer), set (Sonnenuntergang), rise (Sonnenaufgang), fog (Nebelwald), wave (Brandung)
add('photo',[
{id:'chipe',n:'Mirador de Chipeque',r:'Teide',la:28.377,lo:-16.4655,x:1,alt:1800,f:['cloud','set'],t:'Teide und Wolkenmeer über dem Orotava-Tal in einem Bild. Eine Stunde vor Sonnenuntergang da sein, wird voll.'},
{id:'ortuno',n:'Mirador de Ortuño',r:'Teide',la:28.394,lo:-16.438,x:1,alt:1610,f:['cloud','set'],t:'Von Kiefern gerahmter Teide-Blick an der TF-24. Liegt tiefer, taucht also bei hoher Wolkendecke selbst in den Nebel.'},
{id:'ayosa',n:'Mirador de Ayosa',r:'Teide',la:28.354,lo:-16.466,x:1,alt:2070,f:['cloud','rise'],t:'Hoch über dem Güímar-Tal, Blick nach Osten.'},
{id:'tarta',n:'Mirador La Tarta',r:'Teide',la:28.336,lo:-16.478,x:1,alt:2100,f:['cloud','set'],t:'Farbige Ascheschichten im Anschnitt, dahinter oft das Wolkenmeer.'},
{id:'roques',n:'Roques de García',r:'Teide',la:28.224,lo:-16.631,alt:2150,f:['set','rise'],t:'Felsnadeln vor dem Teide, für Sterne und erstes Licht. Übernachten im Nationalpark ist verboten.'},
{id:'samara',n:'Montaña Samara',r:'Teide',la:28.268,lo:-16.724,x:1,alt:1900,f:['cloud','set'],t:'Schwarze Asche, einzelne Kiefern, Blick auf La Gomera über den Wolken. Deutlich leerer als die Miradores im Norden.'},
{id:'ingles',n:'Pico del Inglés',r:'Anaga',la:28.533,lo:-16.264,x:1,alt:960,f:['fog','cloud'],t:'Grat über Anaga: Entweder Nebelwald oder Wolken, die über den Kamm fließen. Beides stark.'},
{id:'cruz',n:'Cruz del Carmen',r:'Anaga',la:28.531,lo:-16.28,alt:950,f:['fog'],t:'Lorbeerwald im Nebel, moosige Stämme. Genau dein dunkler, filmischer Look.'},
{id:'benijo',n:'Playa de Benijo',r:'Anaga',la:28.5755,lo:-16.186,alt:5,f:['set','wave'],sea:'almaciga',t:'Felsnadeln im Meer, nasser schwarzer Sand. Bei Ebbe am schönsten.'},
{id:'teno',n:'Punta de Teno',r:'Westen',la:28.343,lo:-16.918,alt:10,f:['set','wave'],sea:'interian',t:'Leuchtturm vor den Klippen von Los Gigantes.',rule:'Zufahrt für Privatfahrzeuge zeitweise gesperrt, dann fährt der Bus.'},
{id:'garach',n:'Garachico',r:'Norden',la:28.374,lo:-16.764,alt:5,f:['wave','set'],sea:'interian',t:'Lavapools, Felsen vor dem Ort, riesige Gischt bei Nordwestswell.',rule:'Bei hohem Seegang weit weg vom Wasser bleiben.'},
{id:'archi',n:'Mirador Archipenque',r:'Westen',la:28.237,lo:-16.838,x:1,alt:90,f:['set'],t:'Die Klippen von Los Gigantes im letzten Licht.'},
{id:'bollullo',n:'Playa del Bollullo',r:'Norden',la:28.4185,lo:-16.519,alt:5,f:['set','wave'],sea:'patos',t:'Schwarzer Naturstrand unter Bananenplantagen.'},
{id:'tejita',n:'La Tejita und Montaña Roja',r:'Süden',la:28.033,lo:-16.553,alt:5,f:['rise','set'],t:'Rote Vulkanflanke, langer Sandstrand. Trocken, wenn der Norden grau ist.'},
{id:'candel',n:'Küste bei Las Caletillas',r:'Osten',la:28.3717,lo:-16.3639,alt:5,f:['rise'],t:'Freier Horizont nach Osten.'}]);
g.SPOTS=S;
g.CATS={camp:'Stellplatz',fly:'Fliegen',surf:'Surfen',trail:'Trails',photo:'Foto',service:'Entsorgung',nofly:'Flugverbot',own:'Eigene'};
})(typeof window!=='undefined'?window:globalThis);
