// ===== CONFIG =====
const API_BASE_URL=(window.JEENY_CONFIG?.apiBaseUrl||'').replace(/\/$/,''); const LIVE_CHAT=Boolean(window.JEENY_CONFIG?.liveChat&&API_BASE_URL); // no API keys in frontend
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
// ===== MOCK DATA (illustrative only — not verified live data) =====
const CAT_MAP={'history':'archaeology','history;culture':'museum','culture;cars':'museum','food;culture':'cafe','culture':'museum','shopping_mall':'mall','commercial_complex':'mall','market':'market'};
const P=(window.JEENY_LIVE_CATALOG || CATALOG).map(x=>({id:x.attraction_id,attraction_id:x.attraction_id,n:x.name_en,ar:x.name_ar,cat:CAT_MAP[x.category]||x.category,category:x.category,area:x.district,area_ar:x.district_ar,lat:(x.latitude==null||x.latitude==='')?null:Number(x.latitude),lng:(x.longitude==null||x.longitude==='')?null:Number(x.longitude),dur:(x.visit_duration_min==null||x.visit_duration_min==='')?null:Number(x.visit_duration_min),d:x.description_en,da:x.description_ar,routing_ready:x.routing_ready,raw:x}));
const CATS=[...new Set(P.map(x=>x.cat))];
const demoPlace=x=>{if(!x)return null;const d=DEMO_COORDS[x.id];return d?{...x,lat:d[0],lng:d[1],el:d[2],dur:x.dur??d[3]}:null};
const routeable=x=>{
    if(!x || x.id==='me') return false;
    if(window.JEENY_DATA_SOURCE!=="database") return false;
    const r=window.JEENY_LIVE_CATALOG?.find(
        a=>a.attraction_id===x.id
    );
    return !!r
        && Number.isFinite(r.latitude)
        && Number.isFinite(r.longitude);
};
// c=unlock JOD, k=JOD/km, v=km/h, ms=max slope %, md=max km (illustrative values)
const T={walk:{n:'Walking',c:0,k:0,v:5,col:'#16875A',ic:'',ms:12,md:3},scooter:{n:'E-Scooter',c:.3,k:.2,v:15,col:'#2f6fed',ic:'',ms:6,md:4},bike:{n:'E-Bike',c:.4,k:.25,v:17,col:'#f08a24',ic:'',ms:10,md:8},car:{n:'Jeeny Car',c:1,k:.45,v:28,col:'#7b3fe4',ic:'',ms:99,md:99}};
const NOTES=[['Welcome to Jeeny Explore (demo)','أهلاً بك في جيني إكسبلور (تجريبي)'],['Consider walking when suitable','فكر بالمشي عندما يكون مناسباً'],['Prices, terrain and routes are demo data','الأسعار والتضاريس والمسارات تجريبية']];
const D={home:['Home','الرئيسية'],explore:['Explore Amman','استكشف عمّان'],planner:['Smart Route Planner','مخطط المسار الذكي'],chat:['AI Travel Assistant','المساعد السياحي'],trip:['Trip Planner','مخطط الرحلة'],nearby:['Nearby Places','أماكن قريبة'],trips:['My Trips','رحلاتي'],saved:['Saved Places','الأماكن المحفوظة'],pass:['Tourist Pass','البطاقة السياحية'],eco:['Eco Rewards','مكافآت البيئة'],safety:['Safety Center','مركز الأمان'],profile:['Profile & Settings','الملف والإعدادات'],
slogan:['Explore. Experience. Enjoy.','استكشف. جرّب. استمتع.'],sub:['Smart multimodal mobility for Amman: scooters, bikes, walking and Jeeny cars, chosen for terrain, budget and time.','تنقل ذكي متعدد الوسائط في عمّان: سكوتر ودراجة ومشي وسيارة جيني حسب التضاريس والميزانية والوقت.'],
plan:['Plan My Route','خطط مساري'],sv:['Save','حفظ'],details:['Details','تفاصيل'],dir:['Directions','الاتجاهات'],add:['Add to Trip','أضف للرحلة'],start:['Starting point','نقطة البداية'],via:['Via (optional)','محطة وسيطة'],dest:['Destination','الوجهة'],demo:['Demo login','دخول تجريبي'],guest:['Guest','زائر'],loc:['My location','موقعي'],popular:['Popular destinations','وجهات شائعة'],rec:['Recommended for you','مقترحة لك'],search:['Search places…','ابحث عن أماكن…'],all:['All','الكل'],
t_auto:['Smart auto','ذكي تلقائي'],t_walk:['Walking','مشي'],t_scooter:['E-Scooter','سكوتر'],t_bike:['E-Bike','دراجة'],t_car:['Jeeny Car','سيارة جيني'],m_smart:['Smart','ذكي'],m_budget:['Budget','اقتصادي'],m_fastest:['Fastest','الأسرع'],m_comfort:['Comfort','مريح'],m_eco:['Eco','صديق للبيئة'],
stops:['Stops','المحطات'],prefs:['Preferences','التفضيلات'],mode:['Route mode','نمط المسار'],transport:['Preferred transport','وسيلة النقل'],budget:['Budget (JOD)','الميزانية (دينار)'],time:['Available time (hours)','الوقت المتاح (ساعات)'],wt:['Walking tolerance (km)','تحمل المشي (كم)'],comf:['Prefer comfort','أفضّل الراحة'],steep:['Avoid steep hills','تجنب المنحدرات'],
cost:['Total cost','التكلفة'],travel:['Travel time','وقت التنقل'],dist:['Distance','المسافة'],left:['Budget left','المتبقي'],elev:['Elevation profile (mock)','المقطع الارتفاعي (تجريبي)'],timeline:['Route timeline','الجدول الزمني'],edit:['Edit Route','تعديل المسار'],savetrip:['Save Trip','حفظ الرحلة'],startdemo:['Start Demo Trip','ابدأ رحلة تجريبية'],ride:['Demo Jeeny Ride','طلب جيني تجريبي'],need2:['Add at least two stops to plan a route.','أضف محطتين على الأقل.'],disc:['Demo data: terrain, prices and route lines are illustrative, not verified live data.','بيانات تجريبية: التضاريس والأسعار والمسارات توضيحية وليست بيانات حية.'],
hello:['Hi! I’m a demo assistant using local rules (no real AI yet). Pick a suggestion below.','مرحباً! أنا مساعد تجريبي بقواعد محلية (بدون ذكاء اصطناعي حقيقي). اختر اقتراحاً.'],ask:['Ask about your trip…','اسأل عن رحلتك…'],demo_ai:['Demo assistant: local rule-based logic, not live AI.','مساعد تجريبي: منطق محلي وليس ذكاءً اصطناعياً حياً.'],gen:['Generate itinerary','أنشئ برنامجاً'],interests:['Interests','الاهتمامات'],none:['Nothing here yet.','لا شيء بعد.'],open:['Open','فتح'],offline:['Saved on this device and available offline.','محفوظة على جهازك ومتاحة دون اتصال.'],saved_t:['Trip saved','تم حفظ الرحلة'],arr:['Arrive','الوصول'],pay:['Payment method (demo)','طريقة الدفع (تجريبي)']};
const L10=(en,ar)=>S.lang==='ar'?ar:en;
const t=k=>{const v=D[k]||[k.replace(/^[a-z]_/,'')];return v[S.lang=='ar'&&v[1]?1:0]};
// ===== STATE =====
const DEF={v:'home',lang:'en',dark:0,min:0,stops:['A01','A07','A110'],p:{m:'smart',t:'auto',budget:10,time:5,walk:1.5,steep:0,comfort:0,int:['archaeology','cafe','mall']},dur:{},saved:[],trips:[],chat:[],pts:0,user:null,pass:null};
let S,M;try{S={...DEF,...JSON.parse(localStorage.getItem('jx')||'{}')}}catch(e){S={...DEF}}
if(S.catalogVersion!==2){S.chat=[];S.catalogVersion=2;}
const migrate=id=>LEGACY_IDS[id]||id;
const valid=id=>id==='me'||P.some(x=>x.id===id);
S.stops=(S.stops||[]).map(migrate).filter(valid); S.saved=(S.saved||[]).map(migrate).filter(valid); S.trips=(S.trips||[]).map(x=>({...x,stops:x.stops.map(migrate).filter(id=>id==='me'||DEMO_COORDS[id])})).filter(x=>x.stops.length>=2); S.p={...DEF.p,...S.p}; S.dur=Object.fromEntries(Object.entries(S.dur||{}).map(([k,v])=>[migrate(k),v])); if(!S.stops.length)S.stops=[...DEF.stops]; if(!S.stops.every(id=>id==='me'||DEMO_COORDS[id]))S.stops=S.stops.filter(id=>id==='me'||DEMO_COORDS[id]);
const save=()=>{try{const{route,...o}=S;localStorage.setItem('jx',JSON.stringify(o))}catch(e){}};
const place=id=>id=='me'?(S.me||{id:'me',n:'My location',ar:'موقعي',lat:31.9539,lng:35.9106,el:850,dur:0,cat:'pin'}):P.find(x=>x.id==id);
const nm=x=>esc(S.lang=='ar'?(x?.ar||x?.n||''):(x?.n||'')),hm=m=>m>=60?`${Math.floor(m/60)} ${L10('h','س')} ${Math.round(m%60)} ${L10('m','د')}`:`${Math.round(m)} ${L10('min','دقيقة')}`;
const clock=m=>`${String(Math.floor(m/60)%24).padStart(2,'0')}:${String(Math.round(m%60)).padStart(2,'0')}`;
const hav=(a,b)=>{const r=Math.PI/180,x=(b.lat-a.lat)*r,y=(b.lng-a.lng)*r,h=Math.sin(x/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(y/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const dly=ms=>new Promise(r=>setTimeout(r,ms)),api=(path,body)=>fetch(API_BASE_URL+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(async r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()});
// ===== SERVICES (swap mock branch for FastAPI/ORS/Gemini calls) =====
async function getDestinations(q='',cat='all'){q=q.toLowerCase();return P.filter(x=>(cat=='all'||x.cat==cat)&&(x.n+x.ar+x.area+x.area_ar+x.cat+x.category).toLowerCase().includes(q))}
async function getNearbyPlaces(ref,cat='all'){const o=typeof ref=='string'?place(ref):ref;if(!o||o.lat==null||o.lng==null)return [];return P.filter(x=>x.lat!==null&&x.lng!==null&&o?.lat!==null&&o?.lng!==null&&x.id!=o.id&&(cat=='all'||x.cat==cat)).map(x=>({...x,km:+hav(o,x).toFixed(1)})).sort((a,b)=>a.km-b.km).slice(0,6)}
async function calculateDemoRoute(stops,p){
 
 const f=p.steep?.5:1,segs=[],K={smart:15,budget:45,fastest:2,comfort:9,eco:12}[p.m];
 for(let i=0;i<stops.length-1;i++){
  const a=stops[i],b=stops[i+1],d=Math.max(.1,+(hav(a,b)*1.3).toFixed(2)),s=+(Math.abs(b.el-a.el)/(d*1000)*100).toFixed(1);
  const alts=Object.keys(T).map(k=>{const x=T[k],min=d/x.v*60,cost=k=='walk'?0:x.c+x.k*d,lim=k=='walk'?p.walk:x.md;
   const r=s>x.ms*f?`${s}% slope is too steep for ${x.n}`:d>lim?`${d} km is too far for ${x.n}`:'';
   const sc=min+cost*K+(k=='car'?(p.m=='eco'?35:(p.m=='comfort'||p.comfort)?-12:0):0)+(k=='scooter'||k=='bike'?s*(p.m=='comfort'?3:1.5):0)+(k=='walk'?d*(p.m=='comfort'?10:2):0);
   return{t:k,min,cost,r,sc}});
  const ok=alts.filter(o=>!o.r),pf=p.t!='auto'&&alts.find(o=>o.t==p.t),ch=pf&&!pf.r?pf:ok.sort((x,y)=>x.sc-y.sc)[0];
  const rj=alts.filter(o=>o.r&&o.t!=ch.t&&o.t!=p.t).map(o=>o.r).slice(0,2);
  const why=(pf&&pf.r?`Your preferred ${T[p.t].n} can’t be used: ${pf.r}. `:'')+(rj.length?rj.join('; ')+'. ':'')+`${T[ch.t].n} chosen for ${p.m} mode (${d} km, ${s}% slope).`;
  segs.push({from:a,to:b,d,s,t:ch.t,min:ch.min,cost:ch.cost,why,alts,terrain:s<4?'Easy':s<8?'Moderate':'Steep',line:[[a.lat,a.lng],[(a.lat+b.lat)/2+(b.lng-a.lng)*.06,(a.lng+b.lng)/2-(b.lat-a.lat)*.06],[b.lat,b.lng]]});
 }
 const sum=k=>segs.reduce((q,x)=>q+x[k],0);
 while(sum('cost')>p.budget){let b=null;segs.forEach(x=>x.alts.filter(o=>!o.r&&o.cost<x.cost-.01).forEach(o=>{const g=x.cost-o.cost;if(!b||g>b.g)b={x,o,g}}));if(!b)break;
  Object.assign(b.x,{t:b.o.t,min:b.o.min,cost:b.o.cost,why:`Switched to ${T[b.o.t].n} to fit your ${p.budget} JOD budget.`})}
 const warn=segs.filter(x=>x.s>=8).map(x=>`Steep terrain (${x.s}%) between ${nm(x.from)} and ${nm(x.to)}`);
 if(sum('cost')>p.budget)warn.push('Over budget: raise your budget or use Budget mode.');
 if(sum('min')+stops.reduce((q,x)=>q+(S.dur[x.id]??x.dur),0)>p.time*60)warn.push('Travel plus visit time exceeds your available time.');
 return{segs,cost:sum('cost'),min:sum('min'),dist:+sum('d').toFixed(1),warn}}
async function getElevationProfile(r){
    let x=0;
    const out=[];
    r.segs.forEach((g,i)=>{
        const pts=g.line||[];
        pts.forEach((pt,j)=>{
            if(Number.isFinite(pt[2])){
                out.push({
                    s:i,
                    x:x+g.d*j/Math.max(1,pts.length-1),
                    y:pt[2]
                });
            }
        });
        x+=g.d;
    });
    return out;
}
async function estimateTripCost(r,p){return{total:r.cost,left:p.budget-r.cost}}
async function generateDemoItinerary(p){const pool=P.filter(x=>p.int.includes(x.cat)).map(demoPlace).filter(Boolean);if(!pool.length)return [];
 let cur=pool.shift(),out=[cur],left=p.time*60-cur.dur;
 while(pool.length&&out.length<6){pool.sort((a,b)=>hav(cur,a)-hav(cur,b));const n=pool[0],m=n.dur+hav(cur,n)*1.3/15*60;if(m>left)break;left-=m;out.push(n);cur=pool.shift()}
 return out.map(x=>x.id)}
async function sendChatMessage(m){
 if(LIVE_CHAT){const r=await api('/jeeny-api/chat',{message:(S.lang==='ar'?'أجب بالعربية: ':'Respond in English: ')+m});return esc(r.reply).replace(/\n/g,'<br>');}
 const q=m.toLowerCase(),L=(e,a)=>S.lang=='ar'?a:e,n=q.match(/(\d+)\s*(jod|دينار)/);let tx;
 if(/shop|تسوق/.test(q)){S.p.time=3;S.p.int=['mall'];S.stops=await generateItinerary(S.p);tx=L('Here’s a 3-hour shopping trip through Amman’s malls.','هذه رحلة تسوق لمدة 3 ساعات بين مولات عمّان.')}
 else if(n){S.p.budget=+n[1];S.p.m='budget';S.p.int=['archaeology','cafe','museum','restaurant'];S.stops=await generateItinerary(S.p);tx=L(`Planned a budget trip within ${n[1]} JOD.`,`خططت رحلة ضمن ${n[1]} دينار.`)}
 else if(/steep|hill|slope|تلال|منحدر|الحادة/.test(q)){S.p.steep=1;tx=L('Steep slopes are now avoided: scooters and bikes only on gentle terrain.','تم تجنب المنحدرات الحادة.')}
 else if(/cheap|أرخص|ارخص/.test(q)){S.p.m='budget';S.p.t='auto';tx=L('Switched to Budget mode: cheapest feasible option per segment.','تم التحويل إلى الوضع الاقتصادي.')}
 else if(/car|سيارة/.test(q)){S.p.t='car';tx=L('Replaced the scooter with a Jeeny car on every segment.','تم استبدال السكوتر بسيارة جيني.')}
 else if(/caf|coffee|مقه|كافيه|nearby/.test(q)){const l=await getNearbyPlaces(S.stops[0]||'me','cafe');return L('Nearby cafés (demo data):','مقاهٍ قريبة:')+l.map(x=>`<br>${nm(x)} · ${x.km} ${L10('km','كم')} <button class="btn sm" onclick="add('${x.id}')">＋</button>`).join('')}
 else return L('I can plan by budget, avoid hills, make trips cheaper, swap transport, find cafés or plan shopping.','يمكنني التخطيط حسب الميزانية وتجنب التلال وتقليل التكلفة وتغيير الوسيلة واقتراح المقاهي والتسوق.');
 await recalc();const r=S.route;return tx+` <b>${formatPrice(r.cost)} ${L10('JOD','د.أ')} · ${hm(r.min)} · ${r.dist} ${L10('km','كم')}</b> <button class="btn sm" onclick="go('planner',1)">${t('planner')}</button>`}
async function saveTrip(tr){S.trips.unshift({id:Date.now(),...tr});S.pts+=tr.pts;save()}
async function requestJeenyRide(rq){await dly(600);return{driver:'Omar K. (demo)',car:'Jeeny Comfort · demo vehicle',eta:4,status:'DEMO — not a real booking'}}
// ===== UI =====
const V={},A={};
const chips=(a,cur,fn)=>a.map(([v,l])=>`<button class="chip ${cur==v?'on':''}" data-v="${v}" onclick="${fn}('${v}')">${l}</button>`).join('');
const TR=()=>[['auto',t('t_auto')],...Object.keys(T).map(k=>['' +k,t('t_'+k)])],MD=()=>['smart','budget','fastest','comfort','eco'].map(k=>[k,t('m_'+k)]);
const NAV=[['home',''],['explore',''],['planner',''],['chat',''],['trip',''],['nearby',''],['trips',''],['saved','♥'],['pass',''],['eco',''],['safety',''],['profile','⚙']];
NAV.push(['rental','']);
const drawNav=()=>$('#nav').innerHTML=NAV.map(([v,i])=>`<button class="${S.v==v?'on':''}" onclick="go('${v}',1)"><span>${ico(v)}</span><span class="lb">${t(v)}</span></button>`).join('');
function toast(m){const e=document.createElement('div');e.className='toast';e.textContent=m;document.body.append(e);setTimeout(()=>e.remove(),2600)}
const modal=h=>{$('#md').innerHTML=h?`<div class="card mc"><button class="x" onclick="modal()">✕</button>${h}</div>`:'';$('#md').hidden=!h};
const applyTheme=()=>{document.documentElement.lang=S.lang;document.documentElement.dir=S.lang=='ar'?'rtl':'ltr';document.body.classList.toggle('dark',!!S.dark);$('#side').classList.toggle('min',!!S.min);$('#usr').textContent=S.user?' '+S.user.name:'';save()};
const setLang=()=>{S.lang=S.lang=='ar'?'en':'ar';applyTheme();go()},setDark=()=>{S.dark=+!S.dark;applyTheme()};
const bell=()=>{const p=$('#pop');p.innerHTML=NOTES.map(n=>`<p>${L10(...n)}</p>`).join('<hr>');p.hidden=!p.hidden};
const login=d=>{S.user={name:d?'Demo Traveler':'Guest'};applyTheme();go()}; // no passwords stored
async function recalc(){
    S.route = await calculateRoute(
        S.stops.map(id=>place(id)).filter(Boolean),
        S.p
    );
}
async function refresh(){await recalc();go()}
async function go(v){if(v)S.v=v;if(['planner','trip'].includes(S.v)&&!S.route)await recalc();if(M){M.remove();M=null}save();drawNav();$('#main').innerHTML=V[S.v]();A[S.v]&&A[S.v]();if(v)scrollTo(0,0)}
const setP=(k,v)=>{if(['budget','time','walk'].includes(k)&&(!Number.isFinite(v)||v<=0))return toast(L10('Enter a positive value','أدخل قيمة موجبة'));S.p[k]=v;refresh()},setM=v=>setP('m',v),setT=v=>setP('t',v);
const qt=v=>{S.p.t=v;save();document.querySelectorAll('.qt .chip').forEach(c=>c.classList.toggle('on',c.dataset.v==v))};
const togI=c=>{const a=S.p.int,i=a.indexOf(c);i<0?a.push(c):a.splice(i,1);go()};
const sv=id=>{const i=S.saved.indexOf(id);i<0?S.saved.push(id):S.saved.splice(i,1);go()};
async function mv(i,d){const j=i+d,a=S.stops;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];refresh()}
async function rm(i){S.stops.splice(i,1);refresh()}
async function add(id){if(!id)return;if(!routeable(place(id)))return toast(L10('Demo route unavailable for this place','المسار التجريبي غير متاح لهذا المكان'));if(S.stops.includes(id))return toast(L10('Already in trip','موجود في الرحلة'));S.stops.push(id);await refresh();toast('＋ '+nm(place(id)))}
async function dir(id){if(!routeable(place(id)))return toast(L10('Demo route unavailable for this place','المسار التجريبي غير متاح لهذا المكان'));S.stops=['me',id];await recalc();go('planner',1)}
async function plan(){const a=$('#hs').value,b=$('#hd').value,v=$('#hv').value;if(a==b||v===a||v===b)return toast(L10('Choose distinct stops','اختر محطات مختلفة'));S.stops=[a,...(v?[v]:[]),b];await recalc();go('planner',1)}
function locate(cb){if(!navigator.geolocation)return toast(L10('Location unavailable','الموقع غير متاح'));navigator.geolocation.getCurrentPosition(p=>{S.me={id:'me',n:'My location',ar:'موقعي',lat:p.coords.latitude,lng:p.coords.longitude,el:850,dur:0,cat:'pin'};save();cb&&cb();toast(L10('Location received; elevation is demo only','تم استلام الموقع؛ الارتفاع تجريبي'))},()=>toast(L10('Location blocked — using demo point','الموقع محجوب؛ نستخدم نقطة تجريبية')))}
const opts=(sel,none)=>(none?'<option value="">—</option>':'')+`<option value="me" ${sel=='me'?'selected':''}> ${t('loc')}</option>`+P.filter(routeable).map(x=>`<option value="${x.id}" ${x.id==sel?'selected':''}>${nm(x)}</option>`).join('');
const photo=x=>`<div class="img c-${x.cat}"><img src="images/places/${x.id}.jpg" alt="${nm(x)}" loading="lazy" onerror="this.onerror=()=>{this.hidden=true;this.nextElementSibling.textContent='${L10('Photo unavailable','الصورة غير متوفرة')}'};this.nextElementSibling.hidden=false;this.nextElementSibling.textContent='${L10('Category illustration','صورة توضيحية للفئة')}';this.src='images/categories/${x.cat}.jpg'"><span hidden>${L10('Photo unavailable','الصورة غير متوفرة')}</span></div>`;
const area=x=>esc(L10(x.area,x.area_ar||x.area));
const desc=x=>esc(L10(x.d||'Description unavailable',x.da||'الوصف غير متوفر'));
const visit=x=>x.dur==null?L10('Visit duration unknown','مدة الزيارة غير معروفة'):hm(x.dur);
const card=(x,ex)=>x?`<div class="card pc">${photo(x)}<div class="pb"><div><span class="tag">${t('c_'+x.cat)}</span> <small>${area(x)}${ex?' · '+ex:''}</small></div><h3>${nm(x)}</h3><p>${desc(x)}</p><small>${visit(x)}</small><div class="row"><button class="ic" onclick="sv('${x.id}')" aria-label="${t('sv')}">${S.saved.includes(x.id)?'♥':'♡'}</button><button class="btn sm ghost" onclick="det('${x.id}')">${t('details')}</button><button class="btn sm ghost" onclick="dir('${x.id}')">${t('dir')}</button><button class="btn sm" onclick="add('${x.id}')">${t('add')}</button></div></div></div>`:'';
function det(id){const x=place(id);modal(`${photo(x)}<h3>${nm(x)}</h3><p>${desc(x)}</p><p>${area(x)} · ${visit(x)}</p><p class="muted">${L10('Hours, fees and entrances may be unverified.','قد تكون الساعات والأسعار والمداخل غير مؤكدة.')}</p><div class="row"><button class="btn" onclick="add('${id}');modal()">${t('add')}</button><button class="btn ghost" onclick="dir('${id}');modal()">${t('dir')}</button></div>`)}
const stopList=()=>`<ol class="sl">${S.stops.map((id,i)=>`<li><b>${i+1}</b><span>${nm(place(id))}</span><button onclick="mv(${i},-1)">↑</button><button onclick="mv(${i},1)">↓</button><button onclick="rm(${i})">✕</button></li>`).join('')}</ol><select onchange="window.add(this.value)"><option value="">＋ ${t('add')}</option>${opts('')}</select>`;
const num=(k,l,min,st)=>`<label>${t(l)}<input type="number" min="${min}" step="${st}" value="${S.p[k]}" onchange="setP('${k}',+this.value)"></label>`;
const chk=(k,l)=>`<label class="row"><input type="checkbox" style="width:auto" ${S.p[k]?'checked':''} onchange="setP('${k}',+this.checked)"> ${t(l)}</label>`;
// --- views ---
V.home=()=>{const a=S.stops[0],b=S.stops.at(-1);return`<section class="hero"><div><span class="tag">Team WEST</span><h1>${t('slogan')}</h1><p>${t('sub')}</p><input id="hq" class="in" list="pl" placeholder=" ${t('search')}" onkeydown="if(event.key=='Enter'){S.q=this.value;go('explore',1)}"><datalist id="pl">${P.map(x=>`<option value="${nm(x)}">`).join('')}</datalist>${S.user?'':`<div class="row"><button class="btn" onclick="login(1)">${t('demo')}</button><button class="btn ghost" onclick="login(0)">${t('guest')}</button></div>`}</div>

<div class="card fm" style="background:white;
display:flex;flex-direction:column;align-items:center;
justify-content:center;min-height:320px;
padding:24px;">
<img src="images/logo.png"
alt="Jeeny Explore"
style="width:100%;max-width:420px;
height:auto;object-fit:contain;">
<p style="color:#16875A;font-size:24px;
font-weight:700;text-align:center;margin:16px 0 0;">
Explore more.. Move smarter
</p>
</div></section>
<div class="card row sp"><div><h3>${t('rental')}</h3><p>${L10('Scan a QR code to try a simulated ride.','امسح رمز QR لتجربة رحلة محاكاة.')}</p></div><button class="btn" onclick="go('rental',1)">${t('open')}</button></div><h3>${t('popular')}</h3><div class="grid">${['A01','A07','A120','A110'].map(i=>card(place(i))).join('')}</div><h3>${t('rec')}</h3><div class="grid">${P.filter(x=>S.p.int.includes(x.cat)).slice(0,3).map(x=>card(x)).join('')}</div>`};
V.explore=()=>`<h2>${t('explore')}</h2><input id="q" class="in" placeholder="${t('search')}" value="${esc(S.q||'')}" oninput="S.q=this.value;fx()"><div class="chips">${['all',...CATS].map(c=>`<button class="chip ${(S.cat||'all')==c?'on':''}" onclick="S.cat='${c}';go()">${t(c=='all'?'all':'c_'+c)}</button>`).join('')}</div><div id="grid" class="grid"></div>`;
const fx=async()=>{const e=$('#grid');const list=await getDestinations(S.q||'',S.cat||'all');if(e?.isConnected)e.innerHTML=list.map(x=>card(x)).join('')||t('none')};A.explore=fx;
V.planner=()=>`<h2>${t('planner')}</h2><p class="warn">⚠ ${t('disc')}</p><div class="cols"><div class="card"><h3>${t('stops')}</h3>${stopList()}<h3>${t('prefs')}</h3><label>${t('mode')}</label><div class="chips">${chips(MD(),S.p.m,'setM')}</div><label>${t('transport')}</label><div class="chips">${chips(TR(),S.p.t,'setT')}</div>${num('budget','budget',1,1)}${num('time','time',1,.5)}${num('walk','wt',.2,.1)}${chk('comfort','comf')}${chk('steep','steep')}</div><div id="res"></div></div>`;
A.planner=async()=>{
 const r=S.route,e=$('#res');if(!r||!r.segs.length){e.innerHTML=`<div class="card">${t('need2')}</div>`;return}
 const[c,pr]=await Promise.all([estimateTripCost(r,S.p),getElevationProfile(r)]);if(!e.isConnected)return;const ys=pr.map(p=>p.y),mn=Math.min(...ys)-10,mx=Math.max(...ys)+10,X=pr.at(-1).x||1;
 const ln=i=>pr.filter(p=>p.s==i).map(p=>`${10+p.x/X*580},${95-(p.y-mn)/(mx-mn)*85}`).join(' ');
 e.innerHTML=`<div class="stats">${[['',formatPrice(c.total)+' '+L10('JOD','د.أ'),t('cost')],['⏱',hm(r.min),t('travel')],['',r.dist+' '+L10('km','كم'),t('dist')],['',formatPrice(c.left)+' '+L10('JOD','د.أ'),t('left'),c.left<0]].map(([i,v,l,bad])=>`<div class="card"><span>${i}</span><h3 ${bad?'style="color:#d33"':''}>${v}</h3><small>${l}</small></div>`).join('')}</div>
 ${r.warn.map(w=>`<p class="warn">⚠ ${L10(w,'تنبيه تجريبي: راجع الميزانية والوقت والتضاريس.')}</p>`).join('')}<div id="map"></div>
 <div class="legend">${Object.values(T).map(x=>`<span><i style="background:${x.col}"></i>${t('t_'+Object.keys(T).find(k=>T[k]===x))}</span>`).join('')}<span>${L10('Switch point','نقطة تبديل')}</span></div><small class="muted">${L10('Dashed lines are illustrative, not real road geometry.','الخطوط المتقطعة توضيحية وليست مسارات طرق حقيقية.')}</small>
 <div class="card"><h3>${t('elev')}</h3><svg class="el" viewBox="0 0 600 120">${r.segs.map((g,i)=>`<polyline fill="none" stroke="${T[g.t].col}" stroke-width="4" points="${ln(i)}"/>`).join('')}<text x="10" y="12" font-size="11" fill="currentColor">${Math.round(mx-10)} m</text><text x="10" y="118" font-size="11" fill="currentColor">${Math.round(mn+10)} m</text></svg></div>
 <div class="card"><h3>${t('timeline')}</h3><ol class="tl">${r.segs.map((g,i)=>`<li style="border-color:${T[g.t].col}" onclick="M&&M.fitBounds(S.route.segs[${i}].line,{padding:[40,40]})"><div class="timeline-pics">${[g.from,g.to].filter(x=>x.id!=='me').map(x=>`<img src="images/places/${x.id}.jpg" alt="${nm(x)}" onerror="this.hidden=true">`).join('')}</div><b>${ico(({walk:'nearby',scooter:'rental',bike:'rental',car:'trips'})[g.t])} ${nm(g.from)} → ${nm(g.to)}</b><small>${t('t_'+g.t)} · ${g.d} ${L10('km','كم')} · ${hm(g.min)} · ${formatPrice(g.cost)} ${L10('JOD','د.أ')} · ${g.s}% ${L10('slope','انحدار')} · ${t('terrain_'+g.terrain)}</small><small> ${L10(g.why,'اختيار تجريبي وفق المسافة والتفضيلات والانحدار التوضيحي.')}</small></li>`).join('')}</ol></div>
 <div class="row"><button class="btn ghost" onclick="scrollTo(0,0)">${t('edit')}</button><button class="btn" onclick="saveCur()">${t('savetrip')}</button><button class="btn" onclick="demo()">▶ ${t('startdemo')}</button><button class="btn ghost" onclick="ride()"> ${t('ride')}</button></div>`;
 if(!window.L){$('#map').textContent=L10('Map unavailable','الخريطة غير متاحة');return;} M=L.map('map');L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors'}).addTo(M);const st=S.stops.map(id=>id==='me'?place(id):demoPlace(place(id))).filter(Boolean);
 r.segs.forEach((g,i)=>{L.polyline(g.line,{color:T[g.t].col,weight:6,dashArray:'10 8'}).addTo(M).bindTooltip(`${ico(({walk:'nearby',scooter:'rental',bike:'rental',car:'trips'})[g.t])} ${t('t_'+g.t)} · ${g.d} ${L10('km','كم')}`);const pv=r.segs[i-1];if(pv&&pv.t!=g.t)L.circleMarker([g.from.lat,g.from.lng],{radius:15,color:'#172620',weight:3,fill:false}).addTo(M).bindTooltip(`${L10('Switch','تبديل')} ${t('t_'+pv.t)} → ${t('t_'+g.t)}`)});
 st.forEach((p,i)=>L.marker([p.lat,p.lng],{icon:L.divIcon({className:'',html:`<div class="mk">${i+1}</div>`,iconSize:[28,28]})}).addTo(M).bindPopup(nm(p)));
 M.fitBounds(L.latLngBounds([
    ...st.map(p=>[p.lat,p.lng]),
    ...r.segs.flatMap(g=>g.line||[])
]).pad(.25))};
async function demo(){const r=S.route;for(let i=0;i<r.segs.length&&M;i++){const g=r.segs[i];document.querySelectorAll('.tl li').forEach((e,j)=>e.classList.toggle('on',j==i));M.fitBounds(g.line,{padding:[40,40]});toast(`${t('t_'+g.t)} ${nm(g.from)} → ${nm(g.to)}`);await dly(2200)}toast(L10('Demo trip complete','انتهت الرحلة التجريبية'))}
async function saveCur(){const r=S.route;if(!r||!r.segs.length)return;await saveTrip({name:nm(place(S.stops[0]))+' → '+nm(place(S.stops.at(-1))),stops:[...S.stops],p:{...S.p},cost:r.cost,min:r.min,pts:Math.round(r.segs.filter(g=>g.t!='car').reduce((q,g)=>q+g.d,0)*10)});toast('✅ '+t('saved_t'))}
function ride(){const g=S.route.segs.find(x=>x.t=='car')||S.route.segs[0],f=g.alts.find(o=>o.t=='car').cost;modal(`<h3>${L10('Jeeny Ride (demo)','رحلة جيني تجريبية')}</h3><p>${nm(g.from)} → ${nm(g.to)}</p><p>${L10('Demo fare:','أجرة تجريبية:')} <b>${formatPrice(f)} ${L10('JOD','د.أ')}</b></p><label>${t('pay')}<select><option>${L10('Cash (demo)','نقداً (تجريبي)')}</option><option>${L10('Jeeny Wallet (demo)','محفظة جيني (تجريبي)')}</option></select></label><p class="warn">${L10('No card details collected. No real booking or payment.','لا يتم جمع بيانات بطاقة أو إجراء حجز أو دفع حقيقي.')}</p><button class="btn" onclick="conf()">${L10('Confirm demo ride','تأكيد رحلة تجريبية')}</button>`)}
async function conf(){const r=await requestJeenyRide({});modal(`<h3>✅ ${L10(r.status,'عرض تجريبي وليس حجزاً حقيقياً')}</h3><p>${L10(r.driver,'عمر (تجريبي)')}<br>${L10(r.car,'مركبة جيني تجريبية')}<br>${L10('ETA','وقت الوصول')} ${hm(r.eta)}</p>`)}
V.chat=()=>{const sg=S.lang=='ar'?['خطط رحلة في عمّان بـ 10 دينار','اقترح مقاهي قريبة','تجنب التلال الحادة','اجعل رحلتي أرخص','استبدل السكوتر بسيارة جيني','خطط رحلة تسوق لمدة ثلاث ساعات']:['Plan a trip around Amman for 10 JOD','Recommend nearby cafés','Avoid steep hills','Make my trip cheaper','Replace the scooter with a Jeeny car','Plan a three-hour shopping trip'];
 return`<h2>${t('chat')}</h2><p class="warn"> ${LIVE_CHAT?L10('Live AI — server connection','ذكاء اصطناعي متصل بالخادم'):t('demo_ai')}</p><div class="card chat"><div id="cl">${S.chat.length?S.chat.map(m=>`<div class="m ${m.r}">${formatChatText(m.h).replace(/&lt;br\s*\/?&gt;/gi,"<br>").replace(/#{1,6}\s+/g,"")}</div>`).join(''):`<div class="m b">${LIVE_CHAT?L10('Ask me about Amman.','اسألني عن عمّان.'):t('hello')}</div>`}</div><div class="chips">${sg.map(s=>`<button class="chip" onclick="send(this.textContent)">${s}</button>`).join('')}</div><div class="row"><input id="ci" class="in" style="flex:1;margin:0" placeholder="${t('ask')}" onkeydown="if(event.key=='Enter')send()"><button class="btn" onclick="send()">➤</button></div></div>`};
A.chat=()=>{const c=$('#cl');c.scrollTop=c.scrollHeight};
let sending=false;async function send(m){m=(m||$('#ci').value).trim();if(!m||sending)return;sending=true;S.chat.push({r:'u',h:esc(m)});go();try{S.chat.push({r:'b',h:await sendChatMessage(m)})}catch(e){S.chat.push({r:'b',h:L10('Service unavailable. Try again.','الخدمة غير متاحة. حاول مجدداً.')})}finally{sending=false;S.chat=S.chat.slice(-40);go()}}
V.trip=()=>{const r=S.route;let tm=540;const rows=S.stops.map((id,i)=>{const x=place(id),du=S.dur[id]??(Number(x.dur)>0?Number(x.dur):30),a=tm,g=r.segs[i];tm+=du+(g?g.min:0);return`<li class="card stop"><b>${i+1}</b><div><h4>${nm(x)}</h4><small>${t('arr')} ${clock(a)} · <input type="number" class="du" value="${du}" min="0" max="1440" onchange="S.dur['${id}']=Math.max(0,Math.min(1440,+this.value||0));refresh()"> ${L10('min','دقيقة')}</small></div><div><button class="ic" onclick="mv(${i},-1)">↑</button><button class="ic" onclick="mv(${i},1)">↓</button><button class="ic" onclick="rm(${i})">✕</button></div></li>${g?`<div class="leg">${ico(({walk:'nearby',scooter:'rental',bike:'rental',car:'trips'})[g.t])} ${t('t_'+g.t)} · ${hm(g.min)} · ${formatPrice(g.cost)} ${L10('JOD','د.أ')}</div>`:''}`}).join('');
 return`<h2>${t('trip')}</h2><p class="warn">${t('disc')}</p><div class="card"><h3>${t('interests')}</h3><div class="chips">${CATS.map(c=>`<button class="chip ${S.p.int.includes(c)?'on':''}" onclick="togI('${c}')">${t('c_'+c)}</button>`).join('')}</div><div class="row">${num('budget','budget',1,1)}${num('time','time',1,.5)}</div><div class="chips">${chips(TR(),S.p.t,'setT')}</div>${chk('comfort','comf')}<button class="btn" onclick="gen()">✨ ${t('gen')}</button></div><ol style="padding:0">${rows}</ol><select onchange="window.add(this.value)"><option value="">＋ ${t('add')}</option>${opts('')}</select><div class="card"><b>${formatPrice(r.cost)} ${L10('JOD','د.أ')}</b> · ${hm(r.min)} · ${t('arr')} ${clock(tm)}</div><div class="row"><button class="btn" onclick="saveCur()">${t('savetrip')}</button><button class="btn ghost" onclick="go('planner',1)"> ${t('planner')}</button></div>`};
async function gen(){const ids=await generateItinerary(S.p);if(!ids.length)return toast(L10('No demo stops for these interests','لا توجد محطات تجريبية لهذه الاهتمامات'));S.stops=ids;refresh()}
V.nearby=()=>`<h2>${t('nearby')}</h2><p class="warn">${S.me?L10('Straight-line distance to listed coordinates; entrances not verified.','مسافة خط مستقيم للإحداثيات المدرجة؛ المداخل غير مؤكدة.'):L10('Using a demo reference point, not your location.','نستخدم نقطة مرجعية تجريبية وليست موقعك.')}</p><div class="row"><button class="btn ghost" onclick="locate(()=>go())"> ${t('loc')}</button></div><div class="chips">${['all',...CATS].map(c=>`<button class="chip ${(S.nc||'all')==c?'on':''}" onclick="S.nc='${c}';go()">${t(c=='all'?'all':'c_'+c)}</button>`).join('')}</div><div id="nl" class="grid"></div>`;
A.nearby=async()=>{const e=$('#nl');const list=await getNearbyPlaces(place('me'),S.nc||'all');if(e?.isConnected)e.innerHTML=list.map(x=>card(x,x.km+' '+L10('km straight-line','كم بخط مستقيم'))).join('')||t('none')};
V.trips=()=>`<h2>${t('trips')}</h2><p class="muted"> ${t('offline')}</p>${S.trips.map(x=>`<div class="card row sp"><div><h4>${esc(x.name)}</h4><small>${x.stops.map(i=>nm(place(i))).join(' → ')}<br>${formatPrice(x.cost)} ${L10('JOD','د.أ')} · ${hm(x.min)} · ${new Date(x.id).toLocaleDateString()}</small></div><div><button class="btn sm" onclick="openTrip(${x.id})">${t('open')}</button> <button class="btn sm ghost" onclick="S.trips=S.trips.filter(y=>y.id!=${x.id});go()">✕</button></div></div>`).join('')||`<p>${t('none')}</p>`}`;
async function openTrip(id){const x=S.trips.find(y=>y.id==id);S.stops=[...x.stops];S.p={...S.p,...x.p};await recalc();go('planner',1)}
V.saved=()=>`<h2>${t('saved')}</h2><div class="grid">${S.saved.map(i=>card(place(i))).join('')||t('none')}</div>`;
V.pass=()=>`<h2>${t('pass')}</h2><p class="muted">Concept demo: no payment is processed.</p><div class="grid">${[['24h',5],['48h',8],['72h',11]].map(([h,p])=>`<div class="card"><h3>${h}</h3><h2>${p} JOD</h2><p class="muted">Unlock fees waived · heritage-site discounts (concept)</p><button class="btn ${S.pass==h?'':'ghost'}" onclick="S.pass='${h}';go();toast(' ${h} demo pass active')">${S.pass==h?'✓ Active':'Select'}</button></div>`).join('')}</div>`;
V.eco=()=>`<h2>${t('eco')}</h2><div class="card"><h3> ${S.pts} pts</h3><p>≈ ${(S.pts*.012).toFixed(1)} kg CO₂ saved (illustrative)</p><div class="bar"><i style="width:${Math.min(100,S.pts/3)}%"></i></div></div>${[[50,'Free scooter unlock'],[150,'10% off a Jeeny car'],[300,'Free Tourist Pass day']].map(([p,n])=>`<div class="card row sp"><span>${S.pts>=p?'✅':''} ${n}</span><small>${p} pts</small></div>`).join('')}<p class="muted">Save trips with walking, scooter or e-bike segments to earn points.</p>`;
V.safety=()=>`<h2>${t('safety')}</h2><div class="card sos"><h3> Emergency</h3><p>Police / ambulance: <b>911</b> or <b>112</b> <small>(verify locally)</small></p><button class="btn" onclick="toast('Demo: trip shared with a trusted contact')">Share my trip (demo)</button></div><div class="card"><ul><li>Wear a helmet on scooters and e-bikes.</li><li>Amman is hilly: take a Jeeny car on steep streets and in summer heat.</li><li>Keep valuables out of sight and use official rides only.</li><li>Carry water and sun protection at archaeological sites.</li></ul></div>`;
V.profile=()=>`<h2>${t('profile')}</h2><div class="card"><h3>${S.user?' '+S.user.name:'—'}</h3><div class="row"><button class="btn" onclick="login(1)">${t('demo')}</button><button class="btn ghost" onclick="login(0)">${t('guest')}</button>${S.user?`<button class="btn ghost" onclick="S.user=null;applyTheme();go()">Logout</button>`:''}</div><small class="muted">No passwords are stored.</small></div><div class="card"><h3>${t('prefs')}</h3><div class="row"><button class="btn" onclick="setLang()">EN / عربي</button><button class="btn ghost" onclick="setDark()"> Dark</button><button class="btn ghost" onclick="localStorage.clear();location.reload()">Reset data</button></div><div class="chips">${chips(MD(),S.p.m,'setM')}</div></div><div class="card"><h3>Future integrations</h3><p> Crowding · 🅿 Parking · ☀ Weather: <b>not live data yet</b></p></div>`;
Object.assign(D,{
 rental:['Scooters & E-bikes','السكوترات والدراجات الكهربائية'],c_archaeology:['Heritage','تراث'],c_cafe:['Cafés','مقاهٍ'],c_restaurant:['Restaurants','مطاعم'],c_mall:['Shopping & complexes','تسوق ومجمعات'],c_park:['Parks','حدائق'],c_museum:['Culture & museums','ثقافة ومتاحف'],c_entertainment:['Entertainment','ترفيه'],c_market:['Markets','أسواق'],terrain_Easy:['Easy','سهل'],terrain_Moderate:['Moderate','متوسط'],terrain_Steep:['Steep','حاد']
});
const TRANSPORT_API_VALUES={walk:'walking',scooter:'e_scooter',bike:'e_bike',car:'car',auto:null};
const routeRequest=()=>({stops:S.stops.filter(id=>id!=='me'),preferred_transport:TRANSPORT_API_VALUES[S.p.t],budget_jod:S.p.budget,available_time_min:S.p.time*60}); // proposed itinerary payload, not a registered endpoint
const paths={home:'M3 10 12 3l9 7v10H3Z M9 20v-7h6v7',explore:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M8 16l3-7 5-1-3 7Z',planner:'M4 5h16v14H4Z M8 15l4-6 4 6',chat:'M3 4h18v13H9l-6 4Z M7 9h10 M7 13h7',trip:'M3 5h18v16H3Z M7 2v6 M17 2v6 M3 10h18',nearby:'M12 22S4 13 4 9a8 8 0 1 1 16 0c0 4-8 13-8 13Z M12 6v6',trips:'M3 7h18v14H3Z M8 7V3h8v4',saved:'M12 21 4 13C-2 5 8 1 12 8c4-7 14-3 8 5Z',pass:'M3 6h18v12H3Z M14 6v12',eco:'M4 20C3 4 15 3 21 3c0 12-7 17-17 17Z M4 20 16 8',safety:'M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6Z M8 12l3 3 5-6',profile:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M4 21v-3a8 8 0 0 1 16 0v3',rental:'M5 17h10l3-13h-5 M5 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4 M18 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4',bell:'M5 17h14l-2-4V8a5 5 0 0 0-10 0v5Z M10 21h4'};
function ico(k){return `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]||paths.explore}"/></svg>`}
let stream=null, scanFrame=0, scanGeneration=0;
function stopScanner(){scanGeneration++;cancelAnimationFrame(scanFrame);if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;}
window.addEventListener('pagehide',stopScanner);
const rentalTypes={e_scooter:['E-Scooter','سكوتر كهربائي','scooter.jpg'],e_bike:['E-Bike','دراجة كهربائية','bike.jpg']};
let rentalType='e_scooter', rentalCode='', rentalStarted=0;
V.rental=()=>`<h2>${t('rental')}</h2><p class="warn">${L10('Demo only — no real unlock, booking, availability or payment.','عرض تجريبي فقط؛ لا يوجد فتح قفل أو حجز أو توفر أو دفع حقيقي.')}</p><div class="grid">${Object.entries(rentalTypes).map(([k,[en,ar,img]])=>`<div class="card pc"><div class="img"><img src="images/transport/${img}" alt="${L10(en,ar)}" onerror="this.hidden=true"></div><div class="pb"><h3>${L10(en,ar)}</h3><button class="btn ${rentalType===k?'':'ghost'}" onclick="selectRental('${k}')" ${rentalStarted?'disabled':''}>${rentalType===k?L10('Selected','محدد'):L10('Select','اختر')}</button></div></div>`).join('')}</div><div class="card"><h3>${L10('Scan vehicle QR','امسح رمز المركبة')}</h3>${rentalStarted?`<p>${L10('Demo ride in progress','رحلة تجريبية جارية')} · ${esc(rentalCode)}</p><button class="btn" onclick="endRental()">${L10('End demo ride','إنهاء الرحلة التجريبية')}</button>`:`<button class="btn" onclick="scanQR()">${L10('Scan QR','مسح الرمز')}</button><video id="qrVideo" autoplay playsinline muted hidden></video><canvas id="qrCanvas" hidden></canvas><p id="qrStatus" role="status"></p><label>${L10('Or enter vehicle code','أو أدخل رمز المركبة')}<input id="rentalCode" maxlength="120" value="${esc(rentalCode)}" placeholder="DEMO-001"></label><button class="btn" onclick="startRental()">${L10('Start demo ride','بدء رحلة تجريبية')}</button>`}</div>`;
function selectRental(k){if(!rentalStarted){rentalType=k;go()}}
async function scanQR(){stopScanner();const generation=scanGeneration;const status=$('#qrStatus'),video=$('#qrVideo'),canvas=$('#qrCanvas');if(!navigator.mediaDevices?.getUserMedia||!window.jsQR){status.textContent=L10('Camera or QR reader unavailable. Enter a code manually.','الكاميرا أو قارئ الرمز غير متاح. أدخل الرمز يدوياً.');return;}try{const next=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});if(generation!==scanGeneration||!video.isConnected){next.getTracks().forEach(t=>t.stop());return;}stream=next;video.srcObject=stream;video.hidden=false;await video.play();const ctx=canvas.getContext('2d',{willReadFrequently:true});function tick(){if(generation!==scanGeneration||!video.isConnected)return;if(video.readyState>=2){canvas.width=video.videoWidth;canvas.height=video.videoHeight;ctx.drawImage(video,0,0);const im=ctx.getImageData(0,0,canvas.width,canvas.height),q=jsQR(im.data,im.width,im.height);if(q){$('#rentalCode').value=q.data.slice(0,120);status.textContent=L10('QR read successfully. Demo only.','تمت قراءة الرمز. عرض تجريبي فقط.');stopScanner();video.hidden=true;return;}}scanFrame=requestAnimationFrame(tick);}tick();}catch(e){stopScanner();status.textContent=L10('Camera permission denied or unavailable.','تعذر الوصول للكاميرا.');}}
function startRental(){const code=$('#rentalCode').value.trim();if(!code)return toast(L10('Enter or scan a code','أدخل الرمز أو امسحه'));rentalCode=code;rentalStarted=Date.now();stopScanner();go();}
function endRental(){const mins=Math.max(1,Math.ceil((Date.now()-rentalStarted)/60000));rentalStarted=0;rentalCode='';go();toast(L10(`Demo ride ended · ${mins} min`,`انتهت الرحلة التجريبية · ${mins} دقيقة`));}
// Localized original concept pages
V.pass=()=>`<h2>${t('pass')}</h2><p class="warn">${L10('Concept demo — no payment or real discounts.','عرض تجريبي؛ لا دفع أو خصومات حقيقية.')}</p><div class="grid">${[[24,5],[48,8],[72,11]].map(([h,p])=>`<div class="card"><h3>${h} ${L10('hours','ساعة')}</h3><h2>${p} ${L10('JOD','د.أ')}</h2><p>${L10('Illustrative pass and discounts','بطاقة وخصومات توضيحية')}</p><button class="btn" onclick="S.pass='${h}h';go()">${S.pass===h+'h'?L10('Active','مفعلة'):L10('Select','اختر')}</button></div>`).join('')}</div>`;
V.eco=()=>`<h2>${t('eco')}</h2><div class="card"><h3>${S.pts} ${L10('demo points','نقطة تجريبية')}</h3><p>${L10('Estimated non-car distance in saved demo trips','مسافة التنقل التوضيحية دون السيارة في الرحلات المحفوظة')}: ${(S.pts/10).toFixed(1)} ${L10('km','كم')}</p><p>${L10('CO₂ savings unavailable until verified emission factors are supplied.','توفير الانبعاثات غير متاح إلى حين توفير معاملات موثوقة.')}</p><div class="bar"><i style="width:${Math.min(100,S.pts/3)}%"></i></div></div>${[[50,'Free scooter unlock','فتح سكوتر مجاناً'],[150,'10% off a Jeeny car','خصم 10٪ على سيارة جيني'],[300,'Free Tourist Pass day','يوم بطاقة سياحية مجاني']].map(([p,en,ar])=>`<div class="card row sp"><span>${L10(en,ar)} (${L10('concept','تصور تجريبي')})</span><small>${p}</small></div>`).join('')}`;
V.safety=()=>`<h2>${t('safety')}</h2><div class="card sos"><h3>${L10('Emergency','الطوارئ')}</h3><p>${L10('Jordan emergency number','رقم الطوارئ في الأردن')}: 911</p><a class="btn" href="tel:911">${L10('Call 911','اتصل بـ 911')}</a><button class="btn ghost" onclick="shareTrip()">${L10('Share my trip','شارك رحلتي')}</button></div><div class="card"><ul>${[['Wear a helmet on scooters and e-bikes.','ارتدِ خوذة عند استخدام السكوتر أو الدراجة.'],['Check local rules and route suitability.','تحقق من القوانين المحلية وملاءمة المسار.'],['Use official rides only.','استخدم وسائل النقل الرسمية.'],['Carry water and sun protection.','احمل الماء ووسائل الوقاية من الشمس.']].map(x=>`<li>${L10(...x)}</li>`).join('')}</ul></div>`;
async function shareTrip(){const text=S.stops.map(id=>{const p=place(id);return L10(p.n,p.ar||p.n)}).join(' → ');try{if(navigator.share)await navigator.share({title:'Jeeny Explore',text});else if(navigator.clipboard){await navigator.clipboard.writeText(text);toast(L10('Trip copied','تم نسخ الرحلة'))}else modal(`<p>${esc(text)}</p>`)}catch(e){toast(L10('Sharing cancelled or unavailable','المشاركة ملغاة أو غير متاحة'))}}
V.profile=()=>`<h2>${t('profile')}</h2><div class="card"><h3>${S.user?L10(S.user.name,S.user.name==='Guest'?'زائر':'مسافر تجريبي'):'—'}</h3><div class="row"><button class="btn" onclick="login(1)">${t('demo')}</button><button class="btn ghost" onclick="login(0)">${t('guest')}</button><button class="btn ghost" onclick="S.user=null;applyTheme();go()">${L10('Logout','خروج')}</button></div><small>${L10('Local demo profile. No passwords stored.','ملف تجريبي محلي، لا تُخزن كلمات مرور.')}</small></div><div class="card"><h3>${t('prefs')}</h3><button class="btn" onclick="setLang()">${L10('العربية','English')}</button> <button class="btn ghost" onclick="setDark()">${L10('Dark / light','داكن / فاتح')}</button> <button class="btn ghost" onclick="if(confirm(L10('Reset local Jeeny data?','مسح بيانات جيني المحلية؟'))){localStorage.removeItem('jx');location.reload()}">${L10('Reset data','مسح البيانات')}</button><div class="chips">${chips(MD(),S.p.m,'setM')}</div></div><div class="card"><h3>${L10('Future integrations','تكاملات مستقبلية')}</h3><p>${L10('Crowding, parking and weather are not live.','الازدحام والمواقف والطقس ليست بيانات حية.')}</p></div>`;
// Add comparison to the existing planner without replacing map or timeline.
const originalPlanner=A.planner;
A.planner=async()=>{const e=$('#res');await originalPlanner();if(e!==$('#res'))return;if(!e||!S.route?.segs.length)return;const section=document.createElement('section');section.className='card comparison';section.innerHTML=`<h3>${L10('Compare transport','قارن وسائل النقل')}</h3><p class="warn">${L10('Illustrative model, not fares or safety approval.','نموذج توضيحي وليس أسعاراً فعلية أو موافقة سلامة.')}</p>${S.route.segs.map(g=>`<h4>${nm(g.from)} → ${nm(g.to)}</h4><div class="comparison-grid">${g.alts.map(a=>`<div class="card"><img src="images/transport/${({walk:'walking',scooter:'scooter',bike:'bike',car:'car'})[a.t]}.jpg" alt="${t('t_'+a.t)}" onerror="this.hidden=true"><b>${t('t_'+a.t)}</b><small>${hm(a.min)} · ${a.cost.toFixed(2)} ${L10('JOD','د.أ')}</small><small>${a.r?L10('Outside demo limits','خارج حدود النموذج'):L10('Demo option','خيار تجريبي')}${g.t===a.t?' · '+L10('Selected','مختار'):''}</small></div>`).join('')}</div>`).join('')}`;e.append(section)};
const originalGo=go;go=async function(v){stopScanner();if(S.lang==='ar'&&v===undefined&&S.route){await recalc()}await originalGo(v);$('#usr').textContent=S.user?L10(S.user.name,S.user.name==='Guest'?'زائر':'مسافر تجريبي'):'';};
$('#splash img').onerror=function(){this.hidden=true};
setTimeout(()=>$('#splash').classList.add('dismissed'),matchMedia('(prefers-reduced-motion: reduce)').matches?0:1200);
$('header [data-lucide="bell"]').innerHTML=ico('bell');

$('#col').onclick=()=>{S.min=+!S.min;applyTheme()};
applyTheme();go();

async function fetchLiveRoute(start, end, preferred) {
    const modes = {
        auto: null,
        walk: "walking",
        scooter: "e_scooter",
        bike: "e_bike",
        car: "car"
    };

    return await api("/jeeny-api/smart-route", {
        start_id: start.id,
        end_id: end.id,
        preferred_transport: modes[preferred] ?? null
    });
}

async function calculateRoute(stops,p){
    const segs=[],warn=[];
    const ar=document.documentElement.lang==="ar";

    for(let i=0;i<stops.length-1;i++){
        const a=stops[i],b=stops[i+1];

        try{
            const r=await fetchLiveRoute(a,b,p.t);
            const rec=r.recommendation;
            const weather=rec.weather_advice;

            if(weather?.available===false){
                warn.push(L10(
                    "Weather unavailable; check conditions before travel.",
                    "بيانات الطقس غير متوفرة، تحقق من الظروف قبل التنقل."
                ));
            }

            if(weather?.prefer_car){
                warn.push(L10(
                    "Car preferred due to weather conditions.",
                    "يفضل استخدام السيارة بسبب الظروف الجوية."
                ));
            }

            if(weather?.severe_weather){
                warn.push(L10(
                    "Severe weather: reconsider or postpone your trip.",
                    "ظروف جوية خطرة: أعد تقييم الرحلة أو أجلها."
                ));
            }

            const t=rec.recommended_transport==="walking"
                ?"walk":"car";

            const m=t==="walk"
                ?r.walking_route:r.car_route;

            const d=Number(m.distance_m)/1000;
            const min=Number(m.duration_min);
            const slope=Number(rec.uphill_slope);
            const cost=t==="walk"?0:+(T.car.c+T.car.k*d).toFixed(2);

            const coords=m.coordinates
                ||m.geometry?.coordinates
      ||m.route_geometry_json?.coordinates;

            const line=Array.isArray(coords)
                ?coords.map(c=>[c[1],c[0],c[2]])
                :[];

            const alts=[
                {
                    t:"walk",
                    min:r.walking_route.duration_min,
                    cost:0,
                    r:rec.available_options.includes("walking")
                        ?"":ar?"غير موصى به":"Not recommended"
                },
                {
                    t:"car",
                    min:r.car_route.duration_min,
                    cost:+(T.car.c+T.car.k*r.car_route.distance_m/1000).toFixed(2),
                    r:""
                }
            ];

            segs.push({
                from:a,to:b,d,s:slope,t,min,cost,
                why:ar
                    ?"توصية حسب المسافة والتضاريس"
                    :"Recommendation based on distance and terrain",
                alts,
                terrain:slope<4?"Easy":
                    slope<8?"Moderate":"Steep",
                line
            });

            if(t==="car"){
                warn.push(ar
                    ?"سعر تقديري تجريبي وليس تسعيرة جيني الرسمية"
                    :"Simulated fare, not official Jeeny pricing");
            }

            if(slope>=8){
                warn.push(ar
                    ?"تنبيه: تضاريس شديدة الانحدار"
                    :"Steep terrain: route review required");
            }

        }catch(error){
            warn.push(
                (ar?"تعذر حساب المسار: ":
                    "Route unavailable: ")
                +nm(a)+" → "+nm(b)
            );
        }
    }

    const sum=k=>segs.reduce(
        (q,x)=>q+(x[k]??0),0
    );

    return{
        segs,
        cost:segs.some(x=>x.cost===null)
            ?null:sum("cost"),
        min:sum("min"),
        dist:+sum("d").toFixed(1),
        warn,
        incomplete:segs.length!==stops.length-1,
        source:"openrouteservice"
    };
}


function formatPrice(value){
    return typeof value === "number"
        && Number.isFinite(value)
        ? value.toFixed(2)
        : "N/A";
}

async function generateItinerary(p){
    const pool = P.filter(x =>
        p.int.includes(x.cat) &&
        routeable(x)
    );

    const visit = x =>
        Number(x.dur) > 0 ? Number(x.dur) : 30;

    let left = Number(p.time) * 60;
    let spent = 0;
    const budget = Number(p.budget);

    const first = pool.find(x => visit(x) <= left);

    if(!first){
        toast(L10(
            "No suitable places found",
            "لا توجد أماكن مناسبة"
        ));
        return [];
    }

    const out = [first];
    let cur = first;
    left -= visit(first);

    while(out.length < 4 && left > 0){
        const candidates = pool
            .filter(x => !out.includes(x))
            .sort((a,b) => hav(cur,a)-hav(cur,b))
            .slice(0,3);

        let found = false;

        for(const next of candidates){
            try{
                const r = await fetchLiveRoute(cur,next,p.t);

                const m =
                    r.recommendation.recommended_transport === "walking"
                    ? r.walking_route : r.car_route;

                const required = Number(m.duration_min)
                    + visit(next);

                const fare =
                    r.recommendation.recommended_transport === "walking"
                    ? 0
                    : +(T.car.c + T.car.k *
                        m.distance_m / 1000).toFixed(2);

                if(required <= left && spent + fare <= budget){
                    spent += fare;
                    out.push(next);
                    left -= required;
                    cur = next;
                    found = true;
                    break;
                }
            }catch(error){
                continue;
            }
        }

        if(!found) break;
    }

    return out.map(x=>x.id);
}

async function showWeather(){
    const ar = document.documentElement.lang === "ar";

    let card = document.getElementById("live-weather");

    if(!card){
        card = document.createElement("div");
        card.id = "live-weather";
        card.style.cssText =
            "position:fixed;top:12px;right:20px;" +
            "background:#eaf8ef;color:#146c43;" +
            "padding:10px 16px;border-radius:12px;" +
            "font-size:13px;z-index:100;pointer-events:none;";
        document.body.appendChild(card);
    }

    try{
        const response = await fetch(
            API_BASE_URL + "/jeeny-api/weather"
        );

        if(!response.ok) throw new Error("Weather unavailable");

        const data = await response.json();
        const w = data.weather;

        card.textContent =
            (ar ? "طقس عمان" : "Amman Weather") +
            " | " + w.temperature_2m + "°C | " +
            (ar ? "الرياح: " : "Wind: ") +
            w.wind_speed_10m + " km/h";

        if(w.precipitation > 0){
            card.textContent += ar ? " | أمطار" : " | Rain";
        }

    }catch(error){
        card.textContent = ar
            ? "بيانات الطقس غير متوفرة"
            : "Weather unavailable";
    }
}

showWeather();
setInterval(showWeather, 600000);


function formatChatText(value){
    return String(value ?? "")
        .replace(/&/g,"&amp;")
        .replace(/</g,"&lt;")
        .replace(/>/g,"&gt;")
        .replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>")
        .replace(/^#{1,6}\s+(.+)$/gm,"<strong>$1</strong>")
        .replace(/\n/g,"<br>");
}
