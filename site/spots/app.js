{
const $=s=>document.querySelector(s),E=ENG,esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const db={get(k,d){try{return JSON.parse(localStorage.getItem('spots.'+k))??d}catch{return d}},set(k,v){const s=JSON.stringify(v),p=()=>{try{localStorage.setItem('spots.'+k,s);return true}catch{return false}};if(p())return true;try{Object.keys(localStorage).filter(x=>/^spots\.(wx|lx)/.test(x)&&x!=='spots.'+k).forEach(x=>localStorage.removeItem(x))}catch{}return p()}};
const CC=['camp','fly','surf','trail','photo','service','own'],ACT=['fly','surf','trail','photo'];
const isle=p=>{const l=Object.keys(ISL).map(k=>({k,d:E.km(ISL[k],p)})).sort((x,y)=>x.d-y.d)[0];return l.d<70?l.k:null};
const st={isl:db.get('isl','TF'),v:'plan',d:null,cats:db.get('cats',CC),r:db.get('rad',15),c:db.get('focus',null),me:null,open:null,add:null};
try{['wx','osm'].forEach(k=>localStorage.removeItem('spots.'+k))}catch{}
let D=null,B0=null,B1=null,at=0,err='',osm=db.get('osm2',[]),P=null,plans={},busy='',tz='Atlantic/Canary';
const here=()=>st.c?isle(st.c):st.isl,nearTF=()=>!!here(),inR=s=>!st.c||E.km(st.c,s)<=st.r;
const own=()=>db.get('own',[]),notes=()=>db.get('notes',{}),ALL=()=>SPOTS.concat(own().map(s=>({...s,g:1})),osm);
const now=()=>{const f=new Intl.DateTimeFormat('sv-SE',{timeZone:tz,dateStyle:'short',timeStyle:'short'}).format(new Date());return{date:f.slice(0,10),h:+f.slice(11,13)}};
const DN=['So','Mo','Di','Mi','Do','Fr','Sa'],DL=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];
const dd=s=>new Date(s+'T12:00:00');
const dlist=()=>{const n=now();return D?E.days(D).map((x,i)=>({x,i})).filter(o=>o.x>=n.date):[]};
const from=d=>{const x=D&&E.days(D)[d];return x===now().date?now().h:0};
const dname=d=>{const l=dlist(),k=l.findIndex(o=>o.i===d);return k===0&&l[0].x===now().date?'Heute':k===1&&l[0].x===now().date?'Morgen':l[k]?DL[dd(l[k].x).getDay()]:''};
const cls=s=>s>=70?'g':s>=45?'m':'l';
const lab=(s,r)=>s.c==='fly'?(r.s>=60?'Wind passt grob':r.s>=40?'Grenzwertig':r.s>=20?'Eher nicht':'Nein'):s.c==='camp'?(r.s>=70?'Ruhige Nacht':r.s>=40?'Etwas unruhig':'Ungemütlich'):E.label(r.s);
const KIND={cloud:'Über den Wolken',set:'Sonnenuntergang',rise:'Sonnenaufgang',fog:'Nebelwald',wave:'Große Brandung'};
const time=r=>r.from==null||r.s<20?'':r.time?r.time+' Uhr':`${E.hh(r.from)} bis ${E.hh(r.to)} Uhr`;
const dist=(k)=>k<.15?'direkt hier':k<1?Math.round(k*1000)+' m':E.num(k,k<10?1:0)+' km';

// Karte
const map=L.map('map',{zoomControl:false,attributionControl:true}).setView([28.29,-16.56],10);map.attributionControl.setPrefix(false);
L.control.layers({'Straße':L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map),'Gelände':L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',{maxZoom:17,attribution:'© OpenStreetMap, SRTM, OpenTopoMap (CC-BY-SA)'})},null,{position:'topright'}).addTo(map);
map.fitBounds(ISL[st.isl].b);
const pins=L.layerGroup().addTo(map);let ring=null,meM=null;
function draw(){pins.clearLayers();ALL().forEach(s=>{const cat=s.c==='nofly'?'fly':s.osm?s.c:s.c;if(!st.cats.includes(s.src?'own':cat))return;const r=P?.R[s.id],hot=r&&s.c!=='camp'&&r.s>=60,z=hot?24:s.osm?13:18;
  L.marker([s.la,s.lo],{title:s.n,alt:s.n,zIndexOffset:hot?500:s.osm?-500:0,icon:L.divIcon({className:'',iconSize:[z,z],html:`<div class="pin ${hot?'hot':r&&r.s<20&&s.c!=='camp'?'dim':''} ${s.c==='nofly'?'x':''}" style="--c:var(--${s.c})"></div>`})}).on('click',()=>open(s.id)).addTo(pins)});
  if(ring){ring.remove();ring=null}if(st.c)ring=L.circle([st.c.la,st.c.lo],{radius:st.r*1000,color:'#d9481c',weight:2,fillOpacity:.05,interactive:false}).addTo(map)}
map.on('click',e=>{const p={la:+e.latlng.lat.toFixed(5),lo:+e.latlng.lng.toFixed(5)};if(st.add){st.add=p;hint('');form(p);return}st.tap=p;L.popup({closeButton:false}).setLatLng(e.latlng).setContent('<button class="btn p" data-a="here">Was geht hier?</button>').openOn(map)});
const hint=t=>{$('#hint').hidden=!t;$('#hint').textContent=t};
$('#loc').onclick=()=>{if(!navigator.geolocation)return flash('Standort ist hier nicht verfügbar.');hint('Suche Standort …');navigator.geolocation.getCurrentPosition(p=>{hint('');st.me={la:p.coords.latitude,lo:p.coords.longitude};mark();go({...st.me,n:'deinen Standort'},'plan')},()=>flash('Kein Standort: Bitte in den iPhone-Einstellungen für Safari erlauben.'),{enableHighAccuracy:true,timeout:12000,maximumAge:60000})};
const flash=t=>{hint(t);setTimeout(()=>hint(''),6000)};
const mark=()=>{if(meM)meM.remove();meM=L.marker([st.me.la,st.me.lo],{interactive:false,icon:L.divIcon({className:'',iconSize:[18,18],html:'<div class="me"></div>'})}).addTo(map)};
$('#addb').onclick=()=>{st.add=true;hint('Tipp auf die Karte, wo dein Spot liegt.')};

// Wetter: B0 = Teneriffa mit geprüften Spots, B1 = alles rund um den gewählten Punkt
const j3=u=>Promise.all([u.w,u.p,u.mIds.length?u.m:null].map(x=>x?fetch(x).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}):[]));
async function wx(slot,S,c,force,isl){const u=E.urls(S,c,isl),key=u.w+u.m,k=db.get(slot,null),mk=x=>({D:E.pack(u,x.w,x.p,x.m),at:x.at});
  if(k&&k.key===key&&!force&&Date.now()-k.at<36e5)return mk(k);
  try{const[w,p,m]=await j3(u),x={key,at:Date.now(),w,p,m};db.set(slot,x);return mk(x)}catch(e){err=k&&k.key===key?'Kein Netz: Du siehst die zuletzt geladene Vorhersage.':'Die Vorhersage konnte nicht geladen werden. Karte und Spots gehen trotzdem.';return k&&k.key===key?mk(k):null}}
// Immer eine Vorhersage für den Punkt selbst, auch wenn dort keine Spots bekannt sind
const pt=()=>st.c&&!here()?[{c:'photo',n:'Himmel genau hier',t:'Licht und Sonne am gewählten Punkt.'},{c:'trail',n:'Draußen genau hier',t:'Wetter für Touren am gewählten Punkt.'},{c:'surf',n:'Wellen vor der Küste',t:'Swell vor dem gewählten Punkt, ohne konkreten Spot.'}].map(s=>({...s,id:'h_'+s.c,g:1,h:1,la:st.c.la,lo:st.c.lo})):[];
const pick=()=>{const L={camp:20,fly:15,surf:12,photo:15,trail:12},n={};return ALL().concat(pt()).filter(s=>s.g&&L[s.c]&&!s.water).map(s=>({s,k:E.km(st.c,s)})).filter(x=>x.k<=40).sort((a,b)=>a.k-b.k).filter(x=>(n[x.s.c]=(n[x.s.c]||0)+1)<=L[x.s.c]).map(x=>x.s)};
let run=0;
async function load(force){const my=++run;err='';busy='Wetter wird geladen …';if(!D)render();
  const loc=st.c?pick():[],[a,b]=await Promise.all([here()?wx('wx'+here(),SPOTS.filter(s=>s.i===here()),null,force,here()):null,loc.length?wx('lx',loc,st.c,force):null]);if(my!==run)return;
  B0=a;B1=b;const l=[a,b].filter(Boolean);D=l.length?{w:{},m:{},p:{}}:null;l.forEach(x=>{for(const k of['w','m','p'])Object.assign(D[k],x.D[k])});
  at=l.length?Math.min(...l.map(x=>x.at)):0;tz=D?Object.values(D.w)[0].timezone||'Atlantic/Canary':tz;
  if(D)osm.concat(own()).forEach(s=>{const x=D.w[s.id];if(x&&s.alt==null)s.alt=Math.round(x.elevation??0)});
  busy='';plans={};fix();render()}
function fix(){const l=dlist();if(!l.length)return;if(!l.some(o=>o.i===st.d))st.d=(l[0]?.x===now().date&&now().h>=16&&l[1]?l[1]:l[0])?.i??0}
// Nur Spots, die zum gewählten Gebiet gehören
const area=()=>ALL().concat(pt().map(s=>({...s,alt:Math.round(D?.w[s.id]?.elevation??0)}))).filter(s=>inR(s)&&(st.c||s.i===st.isl)).map(s=>s.g&&s.c==='photo'&&!s.f?{...s,f:(s.alt||0)>=800?['cloud','set','rise']:['set','rise'],alt:s.alt||0}:s.g&&s.c==='fly'&&s.d&&!s.v?{...s,k:'therm',v:[2,7,20,27],alt:s.alt||0}:s);
const plan=d=>plans[d]??=E.plan(D,area(),d,from(d),ACT.filter(c=>st.cats.includes(c)));
// Neuen Ort wählen: Karte hin, Spots aus OpenStreetMap, dann Wetter
async function go(p,v){if(p&&isle(p)){st.isl=isle(p);db.set('isl',st.isl)}st.om='';st.ld=0;st.c=p&&{la:+p.la.toFixed(4),lo:+p.lo.toFixed(4),n:p.n};db.set('focus',st.c);st.open=null;if(v)st.v=v;plans={};D=null;if(st.c)map.fitBounds(L.latLng(st.c.la,st.c.lo).toBounds(st.r*2000));else map.fitBounds(ISL[st.isl].b);$('#view').scrollTop=0;load();if(st.c)await loadOsm()}
const find=async q=>{const t=q.trim().toLowerCase(),a=SPOTS.filter(s=>s.n.toLowerCase().includes(t)).slice(0,4).map(s=>({n:s.n,la:s.la,lo:s.lo,x:ISL[s.i].n+', '+CATS[s.c]}));let b=[];try{b=((await(await fetch('https://geocoding-api.open-meteo.com/v1/search?count=6&language=de&name='+encodeURIComponent(q.trim()))).json()).results||[]).map(r=>({n:r.name,la:r.latitude,lo:r.longitude,x:[r.admin1,r.country].filter(Boolean).join(', ')}))}catch{if(!a.length)return null}return a.concat(b)};

// Licht am Motiv
const offs=()=>(Object.values(D?.w||{})[0]?.utc_offset_seconds??0)/60;
const hm=m=>`${E.hh(Math.floor(m/60)%24)}:${E.hh(m%60)}`;
const vdir=s=>notes()[s.id]?.v??LIGHT.view(s);
const lightOf=(s,f)=>{const v=vdir(s),x=D&&E.days(D)[st.d];if(v==null||!x)return'';const L=LIGHT.day(x,offs(),s.la,s.lo),g=f==='rise'?L.goldAM:L.goldPM;return g?LIGHT.rel(g.az,v).k:''};
function vLight(s){const x=D&&st.d!=null?E.days(D)[st.d]:now().date,L=LIGHT.day(x,offs(),s.la,s.lo),v=vdir(s),V=v??0;
  const pt=(az,r)=>[60+r*Math.sin(az*Math.PI/180),60-r*Math.cos(az*Math.PI/180)].map(n=>n.toFixed(1)),ray=(az,c,w)=>{const[a,b]=pt(az,44);return`<line x1="60" y1="60" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`};
  const row=(g,b,t)=>g?`<li><b>${t} ${hm(g.from)} bis ${hm(g.to)}</b>, Sonne aus ${E.dir(g.az)}.${v!=null?' '+LIGHT.rel(g.az,v).t+'.':''}${b?` Blaue Stunde ${hm(b.from)} bis ${hm(b.to)}.`:''}</li>`:'';
  let tip='';if(v!=null&&L.goldAM&&L.goldPM){const w={Streiflicht:4,Seitenlicht:3,Gegenlicht:3,Frontlicht:1},a=w[LIGHT.rel(L.goldAM.az,v).k],p=w[LIGHT.rel(L.goldPM.az,v).k];tip=a>p?'Vom Licht her lohnt hier eher der <b>Morgen</b>.':p>a?'Vom Licht her lohnt hier eher der <b>Abend</b>.':'Morgens und abends ist das Licht ähnlich spannend.'}
  return`<h2>Licht am Motiv</h2><div class="light"><svg viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="Kompass mit Sonnenrichtungen"><circle cx="60" cy="60" r="46" fill="none" stroke="var(--rule)" stroke-width="2"/>${v!=null?`<path d="M60 60 L${pt(V-27,46)} A46 46 0 0 1 ${pt(V+27,46)}Z" fill="var(--ink)" opacity=".16"/>`:''}${L.goldAM?ray(L.goldAM.az,'var(--mid)',5):''}${L.goldPM?ray(L.goldPM.az,'var(--pin)',5):''}<text x="60" y="11" text-anchor="middle">N</text><text x="114" y="64" text-anchor="middle">O</text><text x="60" y="118" text-anchor="middle">S</text><text x="6" y="64" text-anchor="middle">W</text></svg><ul>${row(L.goldAM,L.blueAM,'Morgens')}${row(L.goldPM,L.bluePM,'Abends')}</ul></div>${tip?`<p>${tip}</p>`:''}
  <label for="vd">Deine Blickrichtung: <span id="vt">${v!=null?E.dir(V):'noch offen'}</span></label><input id="vd" type="range" min="0" max="355" step="5" value="${V}"><p class="small mute">Gelb: Morgensonne, Orange: Abendsonne${v!=null?', grau: dein Bildausschnitt':''}. Berge, die Schatten werfen, sind nicht eingerechnet. Sonnenhöchststand ${Math.round(L.max)}°.</p>`}
// Wochenübersicht: bester Wert je Kategorie und Tag
const WK=[['photo','Foto'],['surf','Surfen'],['fly','Fliegen'],['trail','Trails']];
const cell=(c,s,d)=>{const w=s==null?'':c==='fly'?(s>=60?'passt':s>=40?'evtl.':'nein'):s>=70?'gut':s>=45?'geht':'nein';return`<td><button class="wk ${w==='gut'||w==='passt'?'a':w==='geht'||w==='evtl.'?'b':''}" data-d="${d}" ${d===st.d?'aria-current="date"':''}>${w||'·'}</button></td>`};
const grid=rows=>{const l=dlist();return`<div class="wkw"><table><thead><tr><th></th>${l.map(o=>`<th>${DN[dd(o.x).getDay()]}</th>`).join('')}</tr></thead><tbody>${rows.map(([c,t,f])=>`<tr><th scope="row">${t}</th>${l.map(o=>cell(c,f(o.i),o.i)).join('')}</tr>`).join('')}</tbody></table></div>`};
function vWeek(){const A=area(),R=WK.filter(([c])=>st.cats.includes(c)&&A.some(s=>s.c===c)).map(([c,t])=>[c,t,d=>{const p=plan(d),v=A.filter(s=>s.c===c&&p.R[s.id]).map(s=>p.R[s.id].s);return v.length?Math.max(...v):null}]).filter(([,,f])=>dlist().some(o=>f(o.i)!=null));if(!R.length)return'';
  const by={};R.forEach(([c,t,f])=>{const b=dlist().map(o=>({o,s:f(o.i)??0})).sort((x,y)=>y.s-x.s)[0];if(b&&b.s>=50)(by[b.o.i]??=[]).push(t)});
  const top=Object.keys(by).sort((x,y)=>x-y).map(d=>`${dname(+d)} für ${by[d].length>1?by[d].slice(0,-1).join(', ')+' und '+by[d].at(-1):by[d][0]}`);
  return`<h2>Die nächsten Tage${st.c?' hier':''}</h2>${top.length?`<p>Am besten: ${esc(top.join('; '))}.</p>`:'<p>Gerade sticht kein Tag heraus.</p>'}${grid(R)}<p class="small mute">Tipp auf ein Feld für den Tag. Ab dem vierten Tag nur Tendenz.</p>`}
// Ansichten
const name=()=>!st.c?'':st.c.n||'den Punkt';
const item=(s,x)=>{const r=P?.R[s.id];return`<button class="li" data-o="${esc(s.id)}"><i style="--c:var(--${esc(s.c)})"></i><span><b>${esc(s.n)}</b><em>${x??''}</em></span>${r?`<span class="sc ${cls(r.s)}">${lab(s,r)}</span>`:''}</button>`};
const bar=()=>`<div class="btns" style="margin:8px 0 0">${st.c?`<button class="btn" data-a="tf">${here()?'Ganze Insel zeigen':'Zu den Kanaren'}</button>`:Object.keys(ISL).map(k=>`<button class="btn isl" data-i="${k}" aria-pressed="${k===st.isl}">${ISL[k].n}</button>`).join('')}</div>`;
function vPlan(){if(!D)return bar()+`<h1>${st.c?'Rund um '+esc(name()):ISL[st.isl].n}</h1><p class="mute">${busy||err||'Im Umkreis kenne ich noch keine Spots mit Vorhersage. Vergrößere unter „Umkreis“ den Radius oder trag über das Plus einen eigenen ein.'}</p>${err?'<button class="btn p" data-a="reload">Nochmal laden</button>':''}`;
  const d=st.d,lead=dlist().findIndex(o=>o.i===d),n=dname(d),B0s=P.bases;
  const reg={};P.act.filter(s=>P.R[s.id].s>=50).forEach(s=>{const g=reg[s.r]??={};if(!g[s.c]||P.R[g[s.c].id].s<P.R[s.id].s)g[s.c]=s});
  const val=o=>Object.values(o).reduce((a,s)=>a+P.R[s.id].s*(s.c==='trail'?.5:1),0),rs=Object.entries(reg).sort((a,b)=>val(b[1])-val(a[1]));
  const W={Norden:'in den Norden',Süden:'in den Süden',Westen:'in den Westen',Osten:'in den Osten',Anaga:'nach Anaga',Teide:'hoch zum Teide',Gipfel:'hoch auf die Cumbre'},C={surf:'Wellen',fly:'Wind zum Fliegen',photo:'starkes Licht',trail:'gutes Trailwetter'};
  const head=st.c?`${n} rund um ${name()}`:rs.length?`${n}: ${W[rs[0][0]]}`:`${n} sticht nichts heraus`,best=rs[0]?Object.values(rs[0][1]).sort((a,b)=>P.R[b.id].s-P.R[a.id].s):[];
  const pics=best.find(s=>s.c==='photo'),pr=pics&&P.R[pics.id],li=best.map(s=>s.c==='photo'?(KIND[pr.f]||C.photo):C[s.c]);
  const sum=Object.values(P.act.filter(s=>P.R[s.id].s>=50).reduce((o,s)=>(o[s.c]??=s,o),{})).map(s=>s.c==='photo'?KIND[P.R[s.id].f]:C[s.c]);
  const B=st.c||!rs[0]?B0s:[...B0s].sort((x,y)=>y.v*(y.b.r===rs[0][0]?1.6:1)-x.v*(x.b.r===rs[0][0]?1.6:1));
  let h=bar()+`<h1>${esc(head)}</h1>`+(st.c?`<p>${sum.length?'Gut möglich: '+esc(sum.join(', '))+'.':'Nichts Herausragendes. Schau die anderen Tage an oder vergrößere den Umkreis.'}${here()?'':' Hier nutzt die App Spots aus OpenStreetMap, ungeprüft und ohne Tide-Empfehlung.'}${st.om?' '+esc(st.om):''}</p>`:rs.length?`<p>Da kommt am meisten zusammen: ${esc(li.length>1?li.slice(0,-1).join(', ')+' und '+li.at(-1):li[0])}.${rs[1]?` Alternative: ${esc(W[rs[1][0]])}.`:''}</p>`:'<p>Guter Tag zum Fahren, Schneiden oder Baden. Schau auch die anderen Tage an.</p>');
  h+=vWeek();
  if(lead>=3)h+=`<p class="small mute">Noch ${lead} Tage hin: nur eine Tendenz.</p>`;
  if(st.cats.includes('camp')&&B.length){h+=`<h2>Wo ihr dafür stehen könnt</h2>`+B.slice(0,3).map(x=>`<button class="base" data-o="${x.b.id}"><b>${esc(x.b.n)}</b><div class="small mute">${esc(stat(x.b))}${P.R[x.b.id]?' · '+esc(P.R[x.b.id].why):''}</div><ul>${x.l.map(z=>`<li>${esc(z.s.n)}, ${dist(z.k)}${time(P.R[z.s.id])?', '+time(P.R[z.s.id]):''}</li>`).join('')}</ul></button>`).join('')+'<p class="small mute">Entfernungen sind Luftlinie, die Straße ist hier oft doppelt so lang.</p>'}
  const sec=[['photo','Fotografieren'],['surf','Surfen'],['fly','Fliegen und Soaren'],['trail','Biken und Wandern']];
  sec.forEach(([c,t])=>{if(!st.cats.includes(c))return;const l=area().filter(s=>s.c===c&&P.R[s.id]).sort((a,b)=>P.R[b.id].s-P.R[a.id].s),ok=l.filter(s=>P.R[s.id].s>=40);if(!l.length&&(st.c||st.d===dlist()[0]?.i)){if(!st.c)h+=`<h2>${t}</h2><p class="mute">Für heute zu spät.</p>`;return}h+=`<h2>${t}</h2>`;
    if(c==='fly')h+='<p class="small mute">Nur ein Windabgleich, keine Startfreigabe. Entscheidung immer vor Ort, am besten mit deinem Guide oder Locals.</p>';
    h+=ok.length?ok.slice(0,5).map(s=>{const r=P.R[s.id];return item(s,`${s.lv?'<b style="display:inline">'+esc(s.lv)+'.</b> ':''}${r.f&&!r.time?KIND[r.f]+'. ':''}${time(r)&&!r.time?time(r)+'. ':''}${esc(r.why)}${(r.f==='set'||r.f==='rise')&&lightOf(s,r.f)?' '+lightOf(s,r.f)+'.':''}${s.hard?' <b style="display:inline">'+esc(s.hard[0].toUpperCase()+s.hard.slice(1))+'.</b>':''}`)}).join(''):`<p class="mute">Heute eher nichts. ${l[0]?`Am nächsten dran: ${esc(l[0].n)} (${esc(P.R[l[0].id].no||P.R[l[0].id].why)}).`:''}</p>`.replace('Heute',esc(n))});
  return h+`<p class="small mute" style="margin-top:24px">${err?esc(err)+' ':''}Stand ${new Date(at).toLocaleString('de-DE',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'})}. Wetter: Open-Meteo. <button class="btn" data-a="reload">Aktualisieren</button></p>`}
const stat=b=>b.st==='zu'?'Zurzeit geschlossen':b.st==='ok'?'Offizieller Platz':b.st==='mid'?(b.id==='gmogan'?'Ausgewiesenes Parken, max. 72 Stunden':'Ausgewiesenes Parken, max. 48 Stunden'):!b.st?(b.osm?'Laut OpenStreetMap':'Eigener Platz'):'Nur geduldet, Schilder prüfen';
function vNear(){if(!st.c)return`<h1>Was liegt um dich herum?</h1><p>Nutze deinen Standort, such einen Ort oder tipp auf die Karte.</p><button class="btn p" data-a="gps">Meinen Standort nutzen</button>`;
  const l=ALL().filter(s=>st.cats.includes(s.src?'own':s.c==='nofly'?'fly':s.c)).map(s=>({s,k:E.km(st.c,s)})).filter(x=>x.k<=st.r).sort((a,b)=>a.k-b.k);
  return`<h1>${l.length} Spots rund um ${esc(name())}</h1><label for="rad">Radius: <span id="rv">${st.r} km</span> Luftlinie</label><input id="rad" type="range" min="2" max="40" value="${st.r}"><div class="btns"><button class="btn" data-a="osm">Spots hier neu laden</button></div><p class="small mute">${esc(st.om||'')}</p>`+l.slice(0,120).map(({s,k})=>{const r=P?.R[s.id];return item(s,`${dist(k)}${r&&s.c!=='camp'?(time(r)?' · '+time(r):'')+(r.no?' · '+esc(r.no):''):s.c==='camp'&&s.st?' · '+stat(s):s.osm?' · OpenStreetMap':''}`)}).join('')}
function vMine(){const n=notes(),ig=db.get('ig',{}),l=ALL().filter(s=>s.src||ig[s.id]?.length||n[s.id]?.f||n[s.id]?.s||n[s.id]?.t);
  return`<h1>Meine Spots</h1>${l.length?l.map(s=>item(s,[n[s.id]?.s?'★'.repeat(n[s.id].s):'',ig[s.id]?.length?`${ig[s.id].length} gespeicherte${ig[s.id].length===1?'r Post':' Posts'}`:'',esc(n[s.id]?.t||s.t||'')].filter(Boolean).join(' · '))).join(''):'<p>Noch leer. Trag über das Plus auf der Karte eigene Spots ein oder merk dir welche aus der Liste.</p>'}
  <h2>Importieren und sichern</h2><p class="small mute">Liest Google-Maps-Export (GeoJSON aus Google Takeout), GPX-Dateien und deine eigene Sicherung. Alles bleibt nur auf diesem Gerät.</p><div class="btns"><label class="btn p" for="imp" style="margin:0">Datei importieren</label><input id="imp" type="file" accept=".json,.geojson,.gpx,.csv" style="position:absolute;opacity:0;width:1px;height:1px"><button class="btn" data-a="exp">Sicherung speichern</button></div><p id="im" class="small" role="status"></p>`}
function vSpot(s){s=area().find(x=>x.id===s.id)||s;const r=P?.R[s.id]||(D&&st.d!=null?E.score(D,s,st.d,from(st.d)):null),n=notes()[s.id]||{},q=s.x?encodeURIComponent(s.n.replace(/,.*/,'')+' '+(s.i?ISL[s.i].n:'')):s.la+','+s.lo,near=ALL().filter(x=>x.id!==s.id&&x.c!=='nofly'&&!x.osm).map(x=>({s:x,k:E.km(s,x)})).filter(x=>x.k<=15).sort((a,b)=>a.k-b.k).slice(0,8);
  let h=`<div class="btns" style="margin:8px 0 0"><button class="btn" data-a="back">Zurück</button><a class="btn p" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=${q}">Hinfahren</a><button class="btn" data-a="to">Was geht hier die Tage?</button></div><h1>${esc(s.n)}</h1><p class="mute">${esc([CATS[s.c],s.i?ISL[s.i].n+' '+(s.r==='Teide'||s.r==='Anaga'||s.r==='Gipfel'?s.r:{Norden:'Nord',Süden:'Süd',Osten:'Ost',Westen:'West'}[s.r]):'',s.alt!=null?s.alt.toLocaleString('de-DE')+' m':'',s.lv,s.b].filter(Boolean).join(' · '))}</p>`;
  if(s.c==='camp'&&s.st)h+=`<p><b>${stat(s)}</b></p>`;if(s.hard)h+=`<p><b>Achtung: ${esc(s.hard)}.</b></p>`;if(s.t)h+=`<p>${esc(s.t)}</p>`;
  if(s.rule)h+=`<div class="note">${esc(s.rule)}</div>`;
  if(r){h+=`<h2>${dname(st.d)}: <span class="${cls(r.s)}">${lab(s,r)}</span></h2><p>${time(r)&&!r.time?time(r)+'. ':''}${r.no?esc(r.no)+'. ':''}${esc(r.why)}</p>`;
    if(r.all)h+=r.all.slice(1).map(a=>`<p class="small"><b>${KIND[a.f]}:</b> <span class="${cls(a.s)}">${E.label(a.s)}</span>. ${esc(a.why)}</p>`).join('');
    if(r.hs?.length)h+=`<div class="bars" role="img" aria-label="Verlauf über den Tag">${r.hs.map(x=>`<div><u style="height:${Math.max(3,x.s*.72)}%;--b:var(--${x.s>=70?'good':x.s>=40?'mid':'rule'})"></u>${x.h%3===0?x.h:'&nbsp;'}</div>`).join('')}</div>`;
    if(s.c!=='camp')h+=`<h2>Die nächsten Tage an diesem Spot</h2>`+grid([[s.c,CATS[s.c],o=>(o===st.d?r:E.score(D,s,o,from(o)))?.s]])}
  else if(s.c==='fly')h+='<p class="mute">Ohne Vorhersage.</p>';
  if(s.g&&s.c==='surf')h+='<p class="small mute">Ohne Wissen über Ausrichtung und Tide dieses Spots, daher nur grob.</p>';if(s.x)h+='<p class="small mute">Lage auf der Karte nur ungefähr. Der Google-Maps-Knopf sucht nach dem Namen.</p>';
  if(s.c==='photo'||s.src)h+=vLight(s);
  const ig=db.get('ig',{})[s.id];if(ig?.length)h+=`<h2>Deine gespeicherten Posts</h2><p>${ig.slice(0,12).map(([k,o])=>`<a target="_blank" rel="noopener" href="https://www.instagram.com/p/${encodeURIComponent(k)}/">@${esc(o||'Post')}</a>`).join(', ')}</p>`;
  h+=`<div class="btns"><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">Auf Google Maps ansehen</a><button class="btn" data-a="fav">${n.f?'Gemerkt':'Merken'}</button>${/^https:\/\//.test(s.url||'')?`<a class="btn" target="_blank" rel="noopener" href="${esc(s.url)}">Link öffnen</a>`:''}${s.src?'<button class="btn" data-a="del">Löschen</button>':''}</div>
  <h2>Deine Bewertung</h2><div class="stars">${[1,2,3,4,5].map(i=>`<button data-s="${i}" aria-label="${i} von 5 Sternen">${i<=(n.s||0)?'★':'☆'}</button>`).join('')}</div><label for="nt">Notiz</label><textarea id="nt" rows="2" placeholder="Zum Beispiel: windgeschützt, um 22 Uhr ruhig">${esc(n.t||'')}</textarea>`;
  if(near.length)h+=`<h2>In der Nähe</h2>`+near.map(x=>item(x.s,dist(x.k))).join('');return h}
function form(p){st.form=p;$('#view').innerHTML=`<h1>Neuer Spot</h1><form id="f"><label for="fn">Name</label><input id="fn" type="text" required maxlength="80"><label for="fc">Art</label><select id="fc">${['camp','surf','fly','trail','photo','own'].map(c=>`<option value="${c}">${c==='own'?'Sonstiges':CATS[c]}</option>`).join('')}</select><label for="ft">Notiz</label><textarea id="ft" rows="3"></textarea><label for="fu">Link (z. B. Instagram-Post)</label><input id="fu" type="text" inputmode="url"><div class="btns"><button class="btn p">Speichern</button><button type="button" class="btn" data-a="back">Abbrechen</button></div></form>`}
const ldt=()=>{const s=Math.round((Date.now()-st.ld)/1000);return(D?'Wetter ist da. ':'')+'Spots werden automatisch geladen … '+s+' s'+(s>20?'. Der Kartendienst ist gerade voll, ich versuche es weiter.':'')};
setInterval(()=>{const e=$('#ld');e.hidden=!st.ld;if(st.ld)e.textContent=ldt()},1000);
function render(){$('#ld').hidden=!st.ld;if(st.ld)$('#ld').textContent=ldt();P=D?plan(st.d):null;document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===st.v));
  $('#days').innerHTML=dlist().map((o,k)=>`<button class="chip" data-d="${o.i}" aria-pressed="${o.i===st.d}">${['Heute','Morgen'].includes(dname(o.i))?dname(o.i):DN[dd(o.x).getDay()]+' '+dd(o.x).getDate()+'.'}</button>`).join('');
  $('#cats').innerHTML=CC.map(c=>`<button class="chip cat" data-c="${c}" aria-pressed="${st.cats.includes(c)}"><i style="--c:var(--${c})"></i>${CATS[c]}</button>`).join('');
  const s=st.open&&ALL().concat(pt()).find(x=>x.id===st.open);$('#view').innerHTML=s?vSpot(s):st.v==='plan'?vPlan():st.v==='near'?vNear():vMine();draw()}
function open(id,pan){st.open=id;st.add=null;hint('');render();$('#view').scrollTop=0;const s=ALL().concat(pt()).find(x=>x.id===id);if(pan&&s)map.setView([s.la,s.lo],Math.max(map.getZoom(),12))}
const setN=(id,o)=>{const n=notes();n[id]={...n[id],...o};db.set('notes',n)};

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.i){st.isl=d.i;db.set('isl',d.i);go(null,'plan')}else if(d.v){st.v=d.v;st.open=null;render();$('#view').scrollTop=0}else if(d.d){st.d=+d.d;const y=$('#days').scrollLeft;render();$('#days').scrollLeft=y}
  else if(d.c){st.cats=st.cats.includes(d.c)?st.cats.filter(x=>x!==d.c):[...st.cats,d.c];db.set('cats',st.cats);plans={};const y=$('#cats').scrollLeft;render();$('#cats').scrollLeft=y}
  else if(d.o)open(d.o,true);else if(d.s){const cur=notes()[st.open]?.s;setN(st.open,{s:cur===+d.s?0:+d.s});const y=$('#view').scrollTop;render();$('#view').scrollTop=y}
  else if(d.a==='back'){st.open=null;st.add=null;render()}else if(d.a==='gps')$('#loc').click();else if(d.a==='reload'){b.textContent='Lädt …';load(true)}
  else if(d.a==='fav'){setN(st.open,{f:!notes()[st.open]?.f});render()}
  else if(d.a==='del'){if(b.dataset.ok){const n=notes();delete n[st.open];db.set('notes',n);db.set('own',own().filter(x=>x.id!==st.open));st.open=null;render()}else{b.dataset.ok=1;b.textContent='Wirklich löschen?'}}
  else if(d.a==='osm')loadOsm(true);else if(d.a==='tf')go(null,'plan');else if(d.a==='here'){map.closePopup();go({...st.tap,n:'den gewählten Punkt'},'plan')}else if(d.a==='to'){const s=ALL().concat(pt()).find(x=>x.id===st.open);go({la:s.la,lo:s.lo,n:s.n},'plan')}else if(d.g){const p=hits[+d.g];$('#hits').innerHTML='';$('#q').value='';$('#q').blur();go(p,'plan')}else if(d.a==='exp'){const u=URL.createObjectURL(new Blob([JSON.stringify({spots:1,own:own(),notes:notes(),ig:db.get('ig',{})})],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='spots-sicherung.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),5000)}});
document.addEventListener('input',e=>{if(e.target.id==='rad'){st.r=+e.target.value;$('#rv').textContent=st.r+' km';if(ring)ring.setRadius(st.r*1000)}if(e.target.id==='vd'){const v=+e.target.value;setN(st.open,{v});$('#vt').textContent=E.dir(v)}if(e.target.id==='nt')setN(st.open,{t:e.target.value})});
document.addEventListener('change',e=>{if(e.target.id==='vd'){const y=$('#view').scrollTop;render();$('#view').scrollTop=y}if(e.target.id==='rad'){db.set('rad',st.r);plans={};render()}if(e.target.id==='imp'&&e.target.files[0])imp(e.target.files[0])});
let hits=[];
document.addEventListener('submit',async e=>{e.preventDefault();if(e.target.id==='sf'){const q=$('#q').value;if(!q.trim())return;$('#hits').innerHTML='<p>Suche …</p>';const r=await find(q);hits=r||[];$('#hits').innerHTML=r===null?'<p>Suche braucht Netz.</p>':r.length?r.map((x,i)=>`<button data-a="hit" data-g="${i}"><b>${esc(x.n)}</b><span>${esc(x.x)}</span></button>`).join(''):'<p>Nichts gefunden.</p>';return}
  const s={id:'o'+Date.now(),src:1,c:$('#fc').value,n:$('#fn').value.trim(),t:$('#ft').value.trim(),url:$('#fu').value.trim(),la:st.form.la,lo:st.form.lo};if(!s.n)return;db.set('own',[...own(),s]);st.add=null;plans={};open(s.id);if(st.c)load()});

// Import
function parse(t,name){if(/\.gpx$/i.test(name)){const x=new DOMParser().parseFromString(t,'text/xml'),tx=(e,q)=>e.querySelector(q)?.textContent,o=[...x.querySelectorAll('wpt')].map(w=>({n:tx(w,'name')||'Wegpunkt',la:+w.getAttribute('lat'),lo:+w.getAttribute('lon'),t:tx(w,'desc')||''}));x.querySelectorAll('trk').forEach(k=>{const p=k.querySelector('trkpt');if(p)o.push({n:tx(k,'name')||'Track',la:+p.getAttribute('lat'),lo:+p.getAttribute('lon'),t:'Start der Tour aus GPX',c:'trail'})});return o}
  if(/\.csv$/i.test(name))throw new Error('csv');const j=JSON.parse(t);if(j.spots){if(j.ig)db.set('ig',{...db.get('ig',{}),...j.ig});const ids=new Set(own().map(s=>s.id));db.set('own',[...own(),...(j.own||[]).filter(s=>!ids.has(s.id))]);db.set('notes',{...j.notes,...notes()});return[]}
  return(j.features||[]).map(f=>{const p=f.properties||{},l=p.location||p.Location||{},c=f.geometry?.coordinates||[];return{n:l.name||l['Business Name']||p.name||p.Title||l.address||'Google-Spot',t:l.address||'',la:+c[1],lo:+c[0],url:p.google_maps_url||p['Google Maps URL']||''}})}
async function imp(f){const m=$('#im');try{const a=parse(await f.text(),f.name),ok=a.filter(s=>isFinite(s.la)&&isFinite(s.lo)&&(s.la||s.lo)),k=s=>s.n+s.la.toFixed(4)+s.lo.toFixed(4),h=new Set(own().map(k)),neu=ok.filter(s=>!h.has(k(s))).map((s,i)=>({c:'own',...s,url:String(s.url||'').replace(/^http:/,'https:'),id:'i'+Date.now()+'_'+i,src:1}));if(!db.set('own',[...own(),...neu]))throw new Error('voll');render();$('#im').textContent=a.length?`${neu.length===1?'1 Spot':neu.length+' Spots'} importiert${ok.length<a.length?`, ${a.length-ok.length} ohne Koordinaten übersprungen`:''}.`:'Sicherung eingelesen.'}catch(e){m.textContent=e.message==='csv'?'CSV-Listen von Google enthalten keine Koordinaten. Schick sie Claude, dann werden daraus Kartenpunkte.':'Diese Datei konnte ich nicht lesen.'}}
// OpenStreetMap live, überall auf der Welt. Geladene Gebiete bleiben für offline gespeichert.
async function loadOsm(force){const c=st.c;if(!c)return;const ar=db.get('areas',[]),R=Math.min(25,Math.max(15,st.r));if(!force&&ar.some(x=>E.km(x,c)<3&&x.r>=R))return;
  st.om='';render();const dy=R/111,dx=dy/Math.cos(c.la*Math.PI/180),G=[['(nwr[tourism=caravan_site];nwr[tourism=camp_site]["caravans"!="no"]["backcountry"!="yes"];nwr[amenity=sanitary_dump_station];)',120],['(nwr[sport=free_flying];nwr[sport=paragliding];nwr[sport=surfing]["shop"!~"."];)',70],['nwr[tourism=viewpoint][name]',60],['way["mtb:scale"][name]',60]];
  const q=`[out:json][timeout:40][bbox:${[c.la-dy,c.lo-dx,c.la+dy,c.lo+dx].map(n=>n.toFixed(3)).join()}];`+G.map(([s,n])=>`${s};out center ${n};`).join('');
  const one=async h=>{const ac=new AbortController(),t=setTimeout(()=>ac.abort(),70000);try{const r=await fetch(h,{method:'POST',body:new URLSearchParams({data:q}),signal:ac.signal});if(!r.ok)throw 0;const j=await r.json();if(!j.elements||(j.remark&&!j.elements.length))throw 0;return j}finally{clearTimeout(t)}};
  const wait=ms=>new Promise(r=>setTimeout(r,ms)),A='https://overpass-api.de/api/interpreter',tries=async()=>{for(const ms of[0,3000,8000,20000,40000]){await wait(ms);if(st.c!==c)throw 0;try{return await one(A)}catch{}}throw 0},ask=()=>Promise.any([tries(),wait(5000).then(()=>one('https://overpass.private.coffee/api/interpreter'))]);
  st.ld=Date.now();
  try{const J=await ask(),have=new Set(osm.map(s=>s.id)),seen=new Set();
    const neu=J.elements.map(e=>{const t=e.tags||{},sp=t.sport||'',cc=t['mtb:scale']?'trail':t.amenity?'service':t.tourism==='viewpoint'?'photo':t.tourism?'camp':/surfing/.test(sp)&&!/(wind|kite)/.test(sp.replace(/(^|;)surfing/g,''))?'surf':/free_flying|paragliding/.test(sp)||t['free_flying:site']?'fly':null;if(!cc)return null;
      const o=E.arc(t['free_flying:site_orientation']||t['free_flying:orientation']),water=t.amenity==='drinking_water';
      return{id:'n'+e.type[0]+e.id,osm:1,g:1,c:cc,water,...(cc==='fly'&&o&&t['free_flying:site']!=='landing'?{d:o}:{}),n:t.name||(cc==='fly'&&t['free_flying:site']==='landing'?'Landeplatz':{trail:'Trail',service:water?'Trinkwasser':'Entsorgung',photo:'Aussichtspunkt',camp:'Stellplatz',fly:'Fluggelände',surf:'Surfspot'}[cc]),la:e.lat??e.center?.lat,lo:e.lon??e.center?.lon,url:t.website||'',t:[t.description,t['mtb:scale']&&'MTB-Schwierigkeit S'+t['mtb:scale'],t.fee==='yes'?'Kostet Gebühr':t.fee==='no'?'Kostenlos':'',t.opening_hours&&'Öffnung: '+t.opening_hours,'Quelle: OpenStreetMap, ungeprüft'].filter(Boolean).join('. ')+'.'}})
      .filter(s=>{if(!s||!s.la||have.has(s.id)||seen.has(s.id))return false;const k=s.c==='trail'?'t'+s.n:s.id;if(seen.has(k))return false;seen.add(s.id);seen.add(k);return !SPOTS.some(x=>x.c===s.c&&E.km(x,s)<.4)});
    osm=osm.concat(neu).slice(-1800);db.set('osm2',osm);db.set('areas',[...ar,{la:c.la,lo:c.lo,r:R}].slice(-40));st.om=neu.length?`${neu.length} Orte aus OpenStreetMap dazu geladen.`:'Nichts Neues in OpenStreetMap gefunden.';plans={};if(st.c===c){st.ld=0;load()}}
  catch{if(st.c!==c)return;st.ld=0;st.om='OpenStreetMap ist gerade überlastet. Unter „Umkreis“ kannst du die Spots gleich nochmal laden.';render()}}
if(st.c)map.fitBounds(L.latLng(st.c.la,st.c.lo).toBounds(st.r*2000));render();load();if(st.c)loadOsm();document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
