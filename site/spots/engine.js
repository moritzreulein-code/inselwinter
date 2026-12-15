// Vorhersage-Logik. Eingabe: Open-Meteo-Antworten, Ausgabe: Punkte 0..100 je Spot und Tag.
(function(g){
const PR=[{id:'N',la:28.40,lo:-16.55},{id:'O',la:28.30,lo:-16.38},{id:'W',la:28.18,lo:-16.80}];
const LV=[975,950,925,900,850,800,750,700];
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const trap=(x,[a,b,c,d])=>x<=a||x>=d?0:x<b?(x-a)/(b-a):x>c?(d-x)/(d-c):1;
const diff=(a,b)=>Math.abs(((a-b+540)%360)-180);
const inSec=(d,[a,b])=>{const w=(b-a+360)%360,p=(d-a+360)%360;if(p<=w)return 1;const o=Math.min(diff(d,a),diff(d,b));return clamp(1-o/25)};
const DIR=['Nord','Nordost','Ost','Südost','Süd','Südwest','West','Nordwest'];
const dir=d=>DIR[Math.round(((d%360)+360)%360/45)%8];
const km=(a,b)=>{const r=Math.PI/180,x=(b.lo-a.lo)*r*Math.cos((a.la+b.la)/2*r),y=(b.la-a.la)*r;return 6371*Math.hypot(x,y)};
const defE=[.5,.9,2,3];
const num=(x,n=1)=>x.toFixed(n).replace('.',',');
const hh=h=>String(h).padStart(2,'0');
// 'N;NE' oder 'W-NW' aus OpenStreetMap -> Sektor
function arc(t){const M={N:0,NNE:22,NE:45,ENE:67,E:90,ESE:112,SE:135,SSE:157,S:180,SSW:202,SW:225,WSW:247,W:270,WNW:292,NW:315,NNW:337};const a=[...new Set(String(t||'').toUpperCase().replace(/O/g,'E').split(/[^A-Z]+/).map(x=>M[x]).filter(x=>x!=null))].sort((x,y)=>x-y);if(!a.length)return null;let g=-1,k=0;a.forEach((x,i)=>{const d=(a[(i+1)%a.length]-x+360)%360||360;if(d>g){g=d;k=i}});return[(a[(k+1)%a.length]-22+360)%360,(a[k]+22)%360]}
function urls(S,c){const pr=c?[{id:'F',la:c.la,lo:c.lo}]:PR;
  const w=S.filter(s=>s.c!=='service'&&s.c!=='nofly'&&s.c!=='own'&&!s.water),m=S.filter(s=>s.c==='surf');
  const tz=`&timezone=${c?'auto':'Atlantic%2FCanary'}&forecast_days=7`,co=(a,f)=>'latitude='+a.map(s=>f(s)[0]).join(',')+'&longitude='+a.map(s=>f(s)[1]).join(',');
  const B='https://api.open-meteo.com/v1/forecast?';
  return{pIds:pr.map(x=>x.id),wIds:w.map(s=>s.id),mIds:m.map(s=>s.id),
  w:B+co(w,s=>[s.la,s.lo])+'&hourly=temperature_2m,precipitation,cloud_cover_low,cloud_cover_mid,cloud_cover_high,wind_speed_10m,wind_direction_10m,wind_gusts_10m&daily=sunrise,sunset&wind_speed_unit=kmh'+tz,
  p:B+co(pr,s=>[s.la,s.lo])+'&hourly=cloud_cover_low,'+LV.map(l=>`relative_humidity_${l}hPa,geopotential_height_${l}hPa`).join(',')+',wind_speed_850hPa,wind_direction_850hPa&wind_speed_unit=kmh'+tz,
  m:'https://marine-api.open-meteo.com/v1/marine?'+co(m,s=>[s.sla??s.la,s.slo??s.lo])+'&hourly=swell_wave_height,swell_wave_direction,swell_wave_period,sea_level_height_msl'+tz}}
function pack(u,w,p,m){const o={w:{},m:{},p:{}};[].concat(w).forEach((x,i)=>o.w[u.wIds[i]]=x);[].concat(m).forEach((x,i)=>o.m[u.mIds[i]]=x);[].concat(p).forEach((x,i)=>o.p[u.pIds[i]]=x);return o}
// Wolkenschicht aus dem Feuchteprofil: feuchte Schicht unter 2.600 m, Obergrenze interpoliert
function layer(D,pid,i){const h=D.p[pid]?.hourly;if(!h)return null;const L=LV.map(l=>[h[`geopotential_height_${l}hPa`]?.[i],h[`relative_humidity_${l}hPa`]?.[i]]).filter(x=>x[0]!=null&&x[1]!=null);
  const T=82;let a=-1;for(let k=0;k<L.length&&L[k][0]<2300;k++)if(L[k][1]>=T){a=k;break}if(a<0)return null;let b=a;while(b+1<L.length&&L[b+1][1]>=T)b++;
  const ip=(p,q)=>p[0]+(q[0]-p[0])*(T-p[1])/(q[1]-p[1]);
  return{base:a?Math.round(ip(L[a-1],L[a])/10)*10:Math.max(0,L[a][0]-150),top:b+1<L.length?Math.round(ip(L[b],L[b+1])/10)*10:3200,cov:h.cloud_cover_low?.[i]??0}}
const side=s=>s.g?'F':s.r==='Osten'||s.id==='ayosa'?'O':(s.r==='Süden'||s.r==='Westen'||s.id==='samara'||s.id==='lajas')?'W':'N';
const mins=t=>+t.slice(11,13)*60+ +t.slice(14,16);
function days(D){const x=Object.values(D.w)[0];return x?x.daily.time:[]}
function sun(D,s,d){const x=D.w[s.id]||Object.values(D.w)[0];return{rise:mins(x.daily.sunrise[d]),set:mins(x.daily.sunset[d])}}
function win(hs){let b=null;hs.forEach(h=>{if(!b||h.s>b.s)b=h});if(!b)return null;let a=hs.indexOf(b),z=a;const lim=Math.max(40,b.s*.75);while(a>0&&hs[a-1].s>=lim&&hs[a].h-hs[a-1].h===1)a--;while(z<hs.length-1&&hs[z+1].s>=lim)z++;return{...b,from:hs[a].h,to:hs[z].h+1,hs}}
const hours=(D,s,d,from)=>{const q=sun(D,s,d),a=Math.max(from||0,Math.ceil(q.rise/60)),z=Math.floor(q.set/60)-1,o=[];for(let h=a;h<=z;h++)o.push(h);return o};
function surf(D,s,d,from){const w=D.w[s.id]?.hourly,m=D.m[s.id]?.hourly;if(!w||!m)return null;
  const day=m.sea_level_height_msl.slice(d*24,d*24+24).filter(x=>x!=null),lo=Math.min(...day),hi=Math.max(...day);
  const hs=hours(D,s,d,from).map(h=>{const i=d*24+h,H=m.swell_wave_height[i],T=m.swell_wave_period[i],A=m.swell_wave_direction[i];if(H==null||T==null||A==null)return null;
    const fs=s.sw?inSec(A,s.sw):1,E=s.e||defE,TI=s.ti||[0,1],eff=H*clamp(T/10,.6,1.4)*(.35+.65*fs),ws=w.wind_speed_10m[i],on=s.off==null?90:diff(w.wind_direction_10m[i],s.off);
    const size=fs?trap(eff,E):0,per=clamp((T-5)/6,.3,1),wind=on<60?clamp(1.15-ws/60):on<110?clamp(1.05-ws/45):clamp(1-ws/30);
    const sl=m.sea_level_height_msl[i],ti=sl==null||hi-lo<.2?.5:(sl-lo)/(hi-lo),up=(m.sea_level_height_msl[i+1]??sl)>=sl;
    let tf=ti>=TI[0]-.05&&ti<=TI[1]+.05?1:.6;if(s.rise&&!up)tf*=.85;
    return{h,s:Math.round(100*size*(.35+.65*wind)*(.6+.4*per)*tf*(s.sw?1:.75)),H,T,A,ws,wd:w.wind_direction_10m[i],on,ti,up}}).filter(Boolean);
  const r=win(hs);if(!r)return null;
  r.why=`Swell ${num(r.H)} m, ${Math.round(r.T)} s aus ${dir(r.A)}. Wind ${Math.round(r.ws)} km/h ${s.off==null?'aus '+dir(r.wd):r.on<60?'ablandig':r.on<110?'seitlich':'auflandig'}. Tide ${r.ti<.33?'niedrig':r.ti<.67?'halb':'hoch'}, ${r.up?'auflaufend':'ablaufend'}.`;
  const X=s.e||defE;if(r.s<20)r.no=s.sw&&!inSec(r.A,s.sw)?`Swell aus ${dir(r.A)} kommt hier nicht rein`:r.H<X[0]+.1?'zu klein':trap(r.H*clamp(r.T/10,.6,1.4),X)===0&&r.H>X[1]?'zu groß für den Spot':'Wind oder Größe passen nicht';return r}
function fly(D,s,d,from){const w=D.w[s.id]?.hourly;if(!w||!s.d)return null;const P=side(s),p=D.p[P]?.hourly,q=sun(D,s,d);const al=s.tideLand&&D.m.almaciga?.hourly.sea_level_height_msl;let lo,hi;if(al){const x=al.slice(d*24,d*24+24).filter(v=>v!=null);lo=Math.min(...x);hi=Math.max(...x)}
  const hs=hours(D,s,d,from).filter(h=>h*60>q.rise+60).map(h=>{const i=d*24+h,ws=w.wind_speed_10m[i],wd=w.wind_direction_10m[i],gu=w.wind_gusts_10m[i];if(ws==null)return null;const warn=[];
    const pr=(w.precipitation[i]||0)+(w.precipitation[i-1]||0);let x=inSec(wd,s.d)*trap(ws+.01,s.v[0]===0?[-1,s.v[1],s.v[2],s.v[3]]:s.v);
    const gm=s.k==='soar'?36:28;if(gu>gm-8){x*=clamp((gm+4-gu)/12);warn.push(`Böen bis ${Math.round(gu)} km/h`)}if(pr>.1){x*=.1;warn.push('Regen')}
    const L=layer(D,P,i);if(L&&w.cloud_cover_low[i]>60&&s.alt>L.base-80&&s.alt<L.top+50){x*=.35;warn.push('Startplatz wohl in Wolken')}
    const up=p?.wind_speed_850hPa?.[i],ud=p?.wind_direction_850hPa?.[i];if(s.lee&&up>18&&(ud>320||ud<110)){x*=clamp(1-(up-18)/22,.05,1);warn.push(`Lee-Gefahr: auf 1.500 m ${Math.round(up)} km/h aus ${dir(ud)}`)}else if(up>45){x*=.4;warn.push(`Höhenwind ${Math.round(up)} km/h`)}
    if(al&&(al[i]-lo)/(hi-lo||1)>.65){x*=.3;warn.push('Flut am Landestrand')}
    return{h,s:Math.round(88*x),ws,wd,gu,warn}}).filter(Boolean);
  const r=win(hs);if(!r)return null;r.why=`Wind ${Math.round(r.ws)} km/h aus ${dir(r.wd)}, Böen ${Math.round(r.gu)}.`+(r.warn.length?' '+r.warn.join('. ')+'.':'');
  if(r.s<20)r.no=!inSec(r.wd,s.d)?`Wind aus ${dir(r.wd)} passt nicht`:r.warn[0]||(r.ws<s.v[1]?'zu wenig Wind':'zu viel Wind');return r}
function sky(D,s,d,kind){const w=D.w[s.id]?.hourly;if(!w)return null;const q=sun(D,s,d),t=kind==='rise'?q.rise:q.set,i=d*24+Math.round(t/60),P=side(s),L=layer(D,P,i),lo=w.cloud_cover_low[i]??0,mi=w.cloud_cover_mid[i]??0,hi=w.cloud_cover_high[i]??0;
  const above=L&&s.alt>L.top+60,eff=above?0:lo,col=Math.max(trap(hi,[-40,15,65,110]),.9*trap(mi,[-30,10,40,80]));let x=(1-clamp((eff-15)/65))*(1-clamp((mi-40)/60)*.8)*(.5+.5*col);if((w.precipitation[i]||0)>.1)x*=.3;
  const tm=`${hh(Math.floor(t/60))}:${hh(t%60)}`;return{s:Math.round(100*x),from:Math.floor((t-45)/60),to:Math.ceil((t+30)/60),time:tm,f:kind,why:`${kind==='rise'?'Sonnenaufgang':'Sonnenuntergang'} ${tm}. `+(above?`Wolken liegen unter dir (bis ca. ${L.top} m)`:lo>60?'Tiefe Wolken wahrscheinlich':lo>30?'Einige tiefe Wolken':'Horizont weitgehend frei')+(mi>60?', darüber aber dicht.':hi>15&&hi<80?', Schleierwolken für Farbe.':', klarer Himmel.')}}
function cloud(D,s,d,from){const P=side(s),w=D.w[s.id]?.hourly;if(!w)return null;const q=sun(D,s,d),hs=[];for(let h=Math.max(from||0,Math.floor(q.rise/60));h<=Math.ceil(q.set/60);h++){const i=d*24+h,L=layer(D,P,i);let x=0;if(L)x=clamp((s.alt-L.top+20)/180)*clamp((L.cov-15)/45)*(1-clamp(((w.cloud_cover_mid[i]||0)-40)/60));hs.push({h,s:Math.round(100*x),L})}
  const r=win(hs);if(!r)return null;r.f='cloud';r.why=r.L?`Wolkenobergrenze ca. ${r.L.top} m, du stehst auf ${s.alt} m. Bedeckung im Tal ${Math.round(r.L.cov)} %.`:'Keine geschlossene Wolkenschicht erkennbar.';if(r.s<20)r.no=r.L?(s.alt<r.L.top+20?'Du stündest in oder unter den Wolken':'Zu wenig Wolken im Tal'):'Kein Wolkenmeer in Sicht';return r}
function fog(D,s,d,from){const hs=[],q=sun(D,s,d);for(let h=Math.max(from||0,Math.floor(q.rise/60));h<=Math.floor(q.set/60);h++){const i=d*24+h,L=layer(D,side(s),i),lo=D.w[s.id]?.hourly.cloud_cover_low[i]??0;hs.push({h,s:Math.round(100*(L&&s.alt>L.base-60&&s.alt<L.top+20?clamp((lo-20)/50):0)),L})}const r=win(hs);if(!r)return null;r.f='fog';r.why=r.L&&r.s>0?`Wolken zwischen ca. ${r.L.base} und ${r.L.top} m, der Wald auf ${s.alt} m liegt mittendrin.`:'Wald wohl frei von Nebel.';if(r.s<20)r.no='Kein Nebel im Wald erwartet';return r}
function wave(D,s,d,from){const m=D.m[s.sea]?.hourly;if(!m)return null;const hs=hours(D,s,d,from).map(h=>{const i=d*24+h,H=m.swell_wave_height[i],T=m.swell_wave_period[i];return{h,H,T,A:m.swell_wave_direction[i],s:H==null?0:Math.round(100*clamp((H*T-12)/22)*inSec(m.swell_wave_direction[i],[280,60]))}});const r=win(hs);if(!r)return null;r.f='wave';r.why=`Swell ${num(r.H)} m, ${Math.round(r.T)} s aus ${dir(r.A)}.`;return r}
function photo(D,s,d,from){const a=s.f.map(f=>f==='cloud'?cloud(D,s,d,from):f==='fog'?fog(D,s,d,from):f==='wave'?wave(D,s,d,from):sky(D,s,d,f)).filter(Boolean).filter(r=>!(from&&r.to<=from));a.sort((x,y)=>y.s-x.s);if(!a.length)return null;const r={...a[0],all:a};if(a[1]&&a[1].s>=60&&r.s>=60)r.s=Math.min(100,r.s+8);return r}
function trail(D,s,d,from){const w=D.w[s.id]?.hourly;if(!w)return null;const hs=hours(D,s,d,from).map(h=>{const i=d*24+h;let wet=0;for(let k=Math.max(0,i-8);k<=i;k++)wet+=w.precipitation[k]||0;const gu=w.wind_gusts_10m[i],te=w.temperature_2m[i];return{h,wet,gu,te,s:Math.round(92*clamp(1-wet/5)*(w.precipitation[i]>.1?.35:1)*clamp(1-(gu-35)/30)*trap(te,[-4,9,25,36]))}});const r=win(hs);if(!r)return null;r.why=`${Math.round(r.te)} °C, Böen ${Math.round(r.gu)} km/h, ${r.wet>2?'Boden nass':r.wet>.3?'etwas feucht':'trocken'}.`;if(r.s<20)r.no=r.gu>45?'zu stürmisch':'zu nass oder zu kalt';return r}
function night(D,s,d){const w=D.w[s.id]?.hourly;if(!w)return null;let gu=0,ra=0,te=99,n=0;for(let i=d*24+20;i<=d*24+31&&i<w.time.length;i++){gu=Math.max(gu,w.wind_gusts_10m[i]||0);ra+=w.precipitation[i]||0;te=Math.min(te,w.temperature_2m[i]??99);n++}if(!n||te===99)return null;return{s:Math.round(100*clamp(1-(gu-25)/40)*clamp(1-ra/15)*clamp((te+3)/11,.3,1)),gu,ra,te,why:`Nacht: mindestens ${Math.round(te)} °C, Böen bis ${Math.round(gu)} km/h, ${ra<.3?'trocken':num(ra)+' mm Regen'}.`}}
const F={surf,fly,photo,trail,camp:night};
function score(D,s,d,from){const f=F[s.c];return f&&D?f(D,s,d,from):null}
// Alle Spots eines Tages plus Standort-Ranking: Was liegt um jeden Stellplatz herum gut?
function plan(D,S,d,from,int){const R={};S.forEach(s=>{const r=score(D,s,d,from);if(r)R[s.id]=r});
  const act=S.filter(s=>int.includes(s.c)&&s.c!=='camp'&&R[s.id]&&R[s.id].s>=40);
  const bases=S.filter(s=>s.c==='camp').map(b=>{const best={};act.forEach(s=>{const k=km(b,s);if(k>22)return;const v=R[s.id].s*(1-k/40);const key=s.c==='photo'?'photo':s.c;if(!best[key]||v>best[key].v)best[key]={v,k,s}});const l=Object.values(best).sort((x,y)=>y.v-x.v);const nt=R[b.id]?.s??50;return{b,l,v:l.reduce((a,x)=>a+x.v,0)*(.6+.4*nt/100)*(b.st==='park'?.85:1)}}).filter(x=>x.l.length).sort((x,y)=>y.v-x.v);
  return{R,act:act.sort((x,y)=>R[y.id].s-R[x.id].s),bases}}
const label=s=>s>=70?'Gute Chance':s>=45?'Möglich':s>=20?'Eher nicht':'Nein';
g.ENG={urls,pack,layer,days,sun,score,plan,label,km,dir,arc,hh,num,inSec,trap,diff};
})(typeof window!=='undefined'?window:globalThis);
