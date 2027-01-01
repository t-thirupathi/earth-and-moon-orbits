// Eclipse geometry and wording for index.html. Nothing is drawn here; the data is in years.js.
// Lengths are in Earth radii. In the frame used here, x points from the Sun through Earth,
// z is north of Earth's orbit, and y = z cross x.
const ECL=(()=>{
const D=typeof SKY==='undefined'?require('./years.js'):SKY;
const K=Math.PI/180,EPS=23.436*K,DAY=864e5,IST=198e5,SUN=109.12,MOON=.2725,
 EARTH=1.01268; // Earth plus its air, which casts a slightly larger shadow on the Moon
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

// --- dates, always in India time ---
const clock=ms=>{const d=new Date(Math.round(ms/6e4)*6e4+IST),h=d.getUTCHours();return{short:`${MON[d.getUTCMonth()]} ${d.getUTCDate()}`,year:d.getUTCFullYear(),day:`${MON[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`,time:`${h%12||12}:${String(d.getUTCMinutes()).padStart(2,'0')} ${h<12?'am':'pm'}`}};
const span=(a,b)=>{const p=clock(a).time,q=clock(b).time;return(p.slice(-2)===q.slice(-2)?p.slice(0,-3):p)+' to '+q};

// --- the list of eclipses ---
// tag: short name on the buttons. type: full name. rank: which one a year opens on
const KINDS={solar:{total:['total','Total solar eclipse',4],ring:['ring','Ring (annular) solar eclipse',3],mixed:['mixed','Mixed (hybrid) solar eclipse',3],partial:['partial','Partial solar eclipse',2]},
 lunar:{total:['total','Total lunar eclipse',4],partial:['partial','Partial lunar eclipse',2],faint:['faint','Faint (penumbral) lunar eclipse',1]}};
const load=group=>D[group].map(e=>{const[tag,type,rank]=KINDS[group][e.k],utc=e.u*1e3;return{...e,group,kind:e.k,tag,type,rank,utc,date:clock(utc)}});
const solar=load('solar'),lunar=load('lunar'),all={solar,lunar};
const inYear=(group,y)=>all[group].filter(e=>e.date.year===y);
// the best one of a year: total before ring before partial, then those seen from India, then the deepest
const top=(group,y)=>{const v=e=>{const s=group==='lunar'?shade(e,0):{},deep=s.inFull||s.inPart||Math.round(best(e,e.see.slice(1)).cov*5)/5;return e.rank+(e.home?1.5:e.india?.3:0)+deep*.5};return inYear(group,y).reduce((a,b)=>v(b)>v(a)?b:a)};
// the nearest total eclipse before (-1) or after (1) this one
const total=(e,way)=>{const l=all[e.group].filter(x=>x.kind==='total'&&(x.utc-e.utc)*way>0);return way>0?l[0]:l[l.length-1]};

// what to say about an eclipse
function story(e){let s;
 if(e.group==='solar')s=(e.say||{total:`The Moon’s full shadow crosses ${e.where}, where the Sun is completely covered.`,
  ring:`The Moon is too far from Earth this time to cover the whole Sun, so a bright ring is left around it. The path crosses ${e.where}.`,
  mixed:`A rare mix: the Sun is completely covered along the middle of the path, but only a ring is left near its ends. The path crosses ${e.where}.`,
  partial:`The centre of the Moon’s shadow misses Earth, so the Sun is only partly covered. It can be seen from ${e.where}.`}[e.kind])+' '+(e.india||'It cannot be seen from India.');
 else{const{inFull:f,inPart:p}=shade(e,0),when=i=>span(e.utc-e.sd[i]*36e5,e.utc+e.sd[i]*36e5),pc=f<.01?'less than 1%':Math.round(f*100)+'%';
  s=e.kind==='total'?`The whole Moon passes through Earth’s full shadow. It turns copper red because the only sunlight that reaches it has been bent through Earth’s air. It is fully in shadow from ${when(2)}.`
   :e.kind==='partial'?(f>.9?`Almost the whole Moon, ${pc} of its face, goes into Earth’s full shadow.`:f<.1?`Only a small part of the Moon, ${pc} of its face, goes into Earth’s full shadow, so the bite is tiny.`:`At most ${pc} of the Moon’s face goes into Earth’s full shadow, so it looks as if a bite has been taken out.`)+` This lasts from ${when(1)}.`
   :p>.85?'The Moon passes only through Earth’s partial shadow, so it does not turn red. It just looks a little dull on one side.':p>.1?'Only part of the Moon passes through Earth’s partial shadow, so it barely dims and does not turn red.':'The Moon only brushes the outer edge of Earth’s partial shadow. Nobody could tell by eye.';
  s+=' '+(e.india===1?(e.kind==='faint'?'It is night in India then.':'All of India can see it.'):e.india||'It is daytime in India, so the Moon is not up.')}
 return`${e.type}, at ${e.group==='solar'?'new':'full'} moon. ${s}`}

// --- new and full moons, and the turning points of the year ---
const T0=Date.UTC(2000,0,1)-IST,phases=full=>(full?D.fullMoons:D.newMoons).map(([d,off])=>({utc:T0+d*DAY,off}));
const nextMoon=(full,ms)=>phases(full).find(m=>m.utc>ms)?.utc;
// every new moon (solar) or full moon (lunar) of a year, and the eclipse it brings, if any
const months=(group,y)=>phases(group==='lunar').map(m=>({...m,date:clock(m.utc)})).filter(m=>m.date.year===y).map(m=>({...m,hit:all[group].find(e=>Math.abs(e.utc-m.utc)<DAY/2)}));
const seasons=y=>D.seasons[y];

// Indian cities to choose from, besides each eclipse's own viewing place
const places={'Bengaluru':[12.97,77.59],'Chennai':[13.08,80.27],'Kanyakumari':[8.08,77.55],'Kolkata':[22.57,88.36],'Mumbai':[19.08,72.88],'New Delhi':[28.61,77.21]};

const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],len=a=>Math.hypot(...a),unit=a=>{const l=len(a);return a.map(c=>c/l)},
 cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],clamp=(x,a,b)=>Math.max(a,Math.min(b,x));

// Moon position, Sun distance, Sun longitude and Earth's spin angle, t hours from greatest eclipse
const at=(e,t)=>{const p=c=>c.reduceRight((s,v)=>s*t+v,0);return{m:[p(e.x),p(e.y),p(e.z)],ds:e.ds,lam:e.lam+t*e.lr,th:e.th+t*15.0410686}};
const turn=s=>{const a=(s.lam+180)*K,c=Math.cos(a),n=Math.sin(a);return v=>{const y=v[1]*Math.cos(EPS)+v[2]*Math.sin(EPS),z=v[2]*Math.cos(EPS)-v[1]*Math.sin(EPS);return[v[0]*c+y*n,y*c-v[0]*n,z]}};
// where Earth's north pole and longitude 0 point
const axes=s=>{const f=turn(s),h=s.th*K;return{pole:f([0,0,1]),prime:f([Math.cos(h),Math.sin(h),0])}};

// share of a disc of radius a that is covered by a disc of radius b at distance d
function cover(a,b,d){if(d>=a+b)return 0;if(d<=b-a)return 1;if(d<=a-b)return b*b/(a*a);
 const x=(d*d+a*a-b*b)/(2*d);return(a*a*Math.acos(clamp(x/a,-1,1))+b*b*Math.acos(clamp((d-x)/b,-1,1))-d*Math.sqrt(Math.max(a*a-x*x,0)))/(Math.PI*a*a)}

// centre of the Moon's shadow on Earth as [latitude, longitude], or null when it misses
function spot(e,t){const s=at(e,t),u=unit(sub(s.m,[-s.ds,0,0])),b=dot(s.m,u),q=b*b-dot(s.m,s.m)+1;if(q<0)return null;
 const l=-b-Math.sqrt(q),p=s.m.map((c,i)=>c+u[i]*l),{pole,prime}=axes(s);return[Math.asin(clamp(dot(p,pole),-1,1))/K,Math.atan2(dot(p,cross(pole,prime)),dot(p,prime))/K]}

// the Sun and Moon as seen from a place: height of the Sun, Moon offset (right, up; north is up) and size in Sun radii
function sky(e,t,[lat,lon]){const s=at(e,t),f=turn(s),c=Math.cos(lat*K),n=Math.sin(lat*K),g=(1-1/298.257)**2,q=1/Math.sqrt(c*c+g*n*n),h=(s.th+lon)*K,
 o=f([q*c*Math.cos(h),q*c*Math.sin(h),q*g*n]),up=f([c*Math.cos(h),c*Math.sin(h),n]),a=sub([-s.ds,0,0],o),b=sub(s.m,o),A=Math.asin(SUN/len(a)),B=Math.asin(MOON/len(b)),
 S=unit(a),d=sub(unit(b),S),P=f([0,0,1]),N=unit(P.map((v,i)=>v-dot(P,S)*S[i])),R=cross(S,N);
 return{alt:Math.asin(dot(S,up))/K,off:[dot(d,R)/A,dot(d,N)/A],q:B/A,cov:cover(A,B,len(d))}}

// when the eclipse is deepest at a place, while the Sun is up
function best(e,pl){let b={t:0,cov:0};const go=(a,z,st)=>{for(let t=a;t<=z;t+=st){const s=sky(e,t,pl),v=1+s.q-Math.hypot(...s.off);if(s.alt>-.3&&s.cov>0&&v>(b.v??0))b={t,cov:s.cov,v}}};go(-e.half,e.half,.02);if(b.cov)go(b.t-.02,b.t+.02,.001);return b}

// radii of Earth's shadow at the Moon, and how much of the Moon is inside each part
function shade(e,t){const s=at(e,t),x=s.m[0],full=EARTH-x*(SUN-EARTH)/s.ds,part=EARTH+x*(SUN+EARTH)/s.ds,d=Math.hypot(s.m[1],s.m[2]);
 const f=cover(MOON,full,d);return{full,part,inFull:f<5e-4?0:f,inPart:cover(MOON,part,d)}}

return{FIRST:2000,LAST:2050,solar,lunar,places,SUN,MOON,EARTH,clock,inYear,top,total,story,nextMoon,months,seasons,at,axes,spot,sky,best,shade,cover}})();
if(typeof module!=='undefined')module.exports=ECL;
