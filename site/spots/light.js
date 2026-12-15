// Sonnenstand und Licht am Motiv. Blickrichtungen (Grad, von der Kamera zum Motiv), in der App anpassbar.
(function(g){
const T=[28.2723,-16.6425],N=[27.9706,-15.6119];
const M={chipe:T,ortuno:T,tarta:T,roques:T,samara:T,benijo:300,teno:150,garach:10,archi:330,tejita:90,candel:90,ayosa:95,bollullo:250,gnieves:N,gcruz:[27.987,-15.638],gbalcon:200,gnievesp:215,gmaspa:200,ggorra:N,gart:[27.987,-15.638],gbent:N,lrio:345,lfref:45,lherv:270,lsal:250,lgolfo:300,larr:90,lporr:345,ltene:290,fcof:50,ftost:290,fdune:100,fajuy:270,fsota:60,fsica:250,tgolet:T,t500:T,gguay:270};
const rad=Math.PI/180;
const bear=(a,b,c,d)=>{const y=Math.sin((d-b)*rad)*Math.cos(c*rad),x=Math.cos(a*rad)*Math.sin(c*rad)-Math.sin(a*rad)*Math.cos(c*rad)*Math.cos((d-b)*rad);return(Math.atan2(y,x)/rad+360)%360};
// ms: Zeitpunkt UTC. Rückgabe Azimut und Höhe in Grad
function sun(ms,la,lo){const d=ms/864e5-10957.5,q=280.459+.98564736*d,m=(357.529+.98560028*d)*rad,L=(q+1.915*Math.sin(m)+.02*Math.sin(2*m))*rad,e=(23.439-3.6e-7*d)*rad,ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)),de=Math.asin(Math.sin(e)*Math.sin(L)),st=(18.697374558+24.06570982441908*d)*15+lo,H=st*rad-ra,f=la*rad;
  const el=Math.asin(Math.sin(f)*Math.sin(de)+Math.cos(f)*Math.cos(de)*Math.cos(H)),az=Math.atan2(-Math.sin(H),Math.tan(de)*Math.cos(f)-Math.sin(f)*Math.cos(H));return{az:(az/rad+360)%360,el:el/rad}}
const view=s=>{const m=M[s.id];return m==null?null:Array.isArray(m)?Math.round(bear(s.la,s.lo,m[0],m[1])):m};
// Licht relativ zur Blickrichtung
function rel(az,v){const d=((az-v+540)%360)-180,a=Math.abs(d),l=d<0?'links':'rechts';return a<35?{k:'Gegenlicht',t:'Gegenlicht: Silhouetten, Dunst, Strahlen'}:a<70?{k:'Streiflicht',t:`Streiflicht von vorn ${l}: viel Tiefe und Struktur`}:a<125?{k:'Seitenlicht',t:`Seitenlicht von ${l}: plastisch, starke Schatten`}:{k:'Frontlicht',t:'Sonne im Rücken: satte Farben, wenig Tiefe'}}
// Tagesablauf: goldene und blaue Stunde. off = Minuten zu UTC
function day(date,off,la,lo){const t0=Date.parse(date+'T00:00:00Z')-off*6e4,P=[];for(let m=0;m<1440;m+=4)P.push({m,...sun(t0+m*6e4,la,lo)});const seg=(a,b,am)=>{const x=P.filter(p=>p.el>=a&&p.el<b&&(p.az<180)===am);return x.length?{from:x[0].m,to:x.at(-1).m+4,az:x[x.length>>1].az}:null};
  return{goldAM:seg(-.8,8,true),goldPM:seg(-.8,8,false),blueAM:seg(-6,-.8,true),bluePM:seg(-6,-.8,false),max:Math.max(...P.map(p=>p.el))}}
g.LIGHT={sun,view,rel,day,bear};
})(typeof window!=='undefined'?window:globalThis);
