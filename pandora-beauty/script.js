(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let L='en';const pick={t:null,d:null,h:null,k:null};
window.PAN={get s(){return S[L]},lang:()=>L,on:[]};
$$('[data-k]').forEach(e=>{T.en[e.dataset.k]??=e.textContent.replace(/^Six /,'{N} ')});

/* clock: the shop's time, wherever the visitor is */
function now(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kuala_Lumpur',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,+x.value]));return{day:Date.UTC(p.year,p.month-1,p.day),hr:p.hour+p.minute/60}}
const dow=d=>new Date(d).getUTCDay(),shut=d=>SITE.hours.closed.includes(dow(d));
const hour=(h,l=L)=>l==='zh'?`${h<12?'早上':h<18?'下午':'晚上'} ${h>12?h-12:h} 点`:l==='ms'?`${h>12?h-12:h} ${h<12?'pagi':h===12?'tengah hari':h<19?'petang':'malam'}`:`${h>12?h-12:h}${h<12?'am':'pm'}`;
const short=h=>L==='zh'?`${h}:00`:L==='ms'?`${h>12?h-12:h}.00`:`${h>12?h-12:h}${h<12?'am':'pm'}`;
const date=(d,l=L)=>{const x=new Date(d),s=S[l];return l==='zh'?`${x.getUTCMonth()+1}月${x.getUTCDate()}日（${s.full[x.getUTCDay()]}）`:`${s.full[x.getUTCDay()]}, ${x.getUTCDate()} ${s.mon[x.getUTCMonth()]}`};
const free=(d,h)=>{const n=now();return !shut(d)&&(d>n.day||h>=n.hr+1)};
const slots=()=>Array.from({length:SITE.hours.last-SITE.hours.open+1},(_,i)=>SITE.hours.open+i);
const dayList=()=>{const n=now();return Array.from({length:SITE.daysAhead},(_,i)=>n.day+i*864e5)};

/* price board */
function menu(){const s=S[L],open=$('.menu [open]')?.dataset.id;$('#menu').innerHTML=FACIALS.map(f=>`<details name="f" data-id="${f.id}" ${f.id===open?'open':''}><summary><span>${f[L][0]}</span><b><small>${s.from}</small>${f.rm}</b></summary><div><p>${f[L][1]}</p><a class="btn" href="#book" data-b="${f.id}">${s.pick}</a></div></details>`).join('')+`<a class="tl" style="display:inline-block" href="#book" data-b="any">${s.let}</a>`;if(!open&&!menu.did){menu.did=1;$('.menu details').open=true}}
$('#menu').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b){pick.t=b.dataset.b;form();step(1)}});

/* booking */
function form(){const s=S[L];
 $('#fT').innerHTML=FACIALS.map(f=>`<label><input type="radio" name="t" value="${f.id}" ${pick.t===f.id?'checked':''}><span>${f[L][0]}${fit()===f.id?`<em>${s.fit}</em>`:''}</span><b>RM${f.rm}+</b></label>`).join('')+`<label class="all"><input type="radio" name="t" value="any" ${pick.t==='any'?'checked':''}><span>${s.letS}${fit()==='any'?`<em>${s.fit}</em>`:''}</span></label>`;
 $('#skin').innerHTML=Object.entries(s.skin).map(([k,v])=>`<button type="button" data-k2="${k}" aria-pressed="${pick.k===k}">${v}</button>`).join('');
 const n=now(),keep=$('#fD').scrollLeft;
 $('#fD').innerHTML=dayList().map((d,i)=>{const x=new Date(d),full=!slots().some(h=>free(d,h));return `<button type="button" data-d="${d}" aria-pressed="${pick.d===d}" ${full?'disabled':''} aria-label="${date(d)}${shut(d)?', '+s.closed:''}">${i===0?s.today:i===1?s.tom:s.days[x.getUTCDay()]}<b>${x.getUTCDate()}</b>${shut(d)?s.closed:s.mon[x.getUTCMonth()]}</button>`}).join('');$('#fD').scrollLeft=keep;
 const d=pick.d??dayList().find(d=>slots().some(h=>free(d,h)));
 $('#fH').innerHTML=[[s.am,h=>h<12],[s.pm,h=>h>=12&&h<17],[s.eve,h=>h>=17]].map(([l,f])=>`<span>${l}</span><div>${slots().filter(f).map(h=>`<button type="button" data-h="${h}" aria-pressed="${pick.h===h}" ${free(d,h)?'':'disabled'}>${short(h)}</button>`).join('')}</div>`).join('');
 msg();next()}
const text=()=>{const s=S[L],f=pick.t==='any'?s.fl:FACIALS.find(f=>f.id===pick.t)?.[L][0];return s.m($('#nm').value.trim(),f,pick.d&&date(pick.d),pick.h&&hour(pick.h),note())};
const fit=()=>{const w={oily:'clean',acne:'clean',dry:'aging',line:'aging',none:'any'}[pick.k];return w==='any'||FACIALS.some(f=>f.id===w)?w:null};
const note=()=>[pick.k&&pick.k!=='none'?S[L].skinN(S[L].skin[pick.k]):'',$('#nt').value.trim()].filter(Boolean).join('\n');
function msg(){$('#bub').textContent=text();$('#done').hidden=true;tray()}
$('#form').addEventListener('change',e=>{if(e.target.name==='t'){pick.t=e.target.value;err('');msg()}});
$('#form').addEventListener('input',e=>{if(e.target.matches('#nm,#nt')){err('');msg()}});
$('#form').addEventListener('click',e=>{const q=e.target.closest('[data-k2]');if(q){pick.k=pick.k===q.dataset.k2?null:q.dataset.k2;form();$(`[data-k2="${q.dataset.k2}"]`).focus({preventScroll:true});return}const b=e.target.closest('button[data-d],button[data-h]');if(!b)return;const a=b.dataset.d?'d':'h',v=b.dataset[a];
 if(a==='d'){pick.d=+v;if(pick.h&&!free(pick.d,pick.h))pick.h=null}else{pick.h=+v;pick.d??=dayList().find(d=>free(d,pick.h))}
 err('');form();$(`#form button[data-${a}="${v}"]`)?.focus({preventScroll:true})});
const err=t=>$('#err').textContent=t;
const wa=t=>`https://wa.me/${SITE.demo?'':SITE.whatsapp}?text=${encodeURIComponent(t)}`;
$('#form').addEventListener('submit',e=>{e.preventDefault();const s=S[L];
 const miss=!pick.t?['t','.f-t input']:!pick.d?['d','.f-d button:enabled']:!pick.h?['h','.f-h button:enabled']:!$('#nm').value.trim()?['n','#nm']:null;
 const at={t:0,d:1,h:1,n:2};if(miss&&at[miss[0]]>now_){step(now_+1);return}
 if(!miss&&now_<2){step(now_+1);return}
 if(miss){step(at[miss[0]]);err(s.e[miss[0]]);$(miss[1]).focus({preventScroll:true});return}
 if(!free(pick.d,pick.h)){pick.h=null;form();step(1);err(s.e.h);return}
 err('');const u=wa(text());if(!SITE.demo)window.open(u,'_blank','noopener');
 const D=$('#done');D.innerHTML=`<p role="status">${SITE.demo?s.okD:s.ok}</p><a class="btn line" target="_blank" rel="noopener" href="${u}">${s.okB}</a>`;D.hidden=false;pack()});
$('#wa').addEventListener('click',()=>window.open(wa(S[L].hi),'_blank','noopener'));
function next(){const out=[];for(const d of dayList()){for(const h of[10,14,19])if(free(d,h)&&out.length<4)out.push([d,h])}
 const html=out.map(([d,h],i)=>{const n=now();const l=d===n.day?S[L].today:d===n.day+864e5?S[L].tom:S[L].full[dow(d)];return`<button type="button" data-q="${d},${h}">${l}, ${hour(h)}</button>`}).join('');$$('.next').forEach(e=>e.innerHTML=html)}
$$('.next').forEach(x=>x.addEventListener('click',e=>{const q=e.target.dataset.q;if(!q)return;[pick.d,pick.h]=q.split(',').map(Number);pick.t??='any';form();step(2);$('#book').scrollIntoView();$('#nm').focus({preventScroll:true})}));

/* what Poby uses to make a booking */
PAN.book={now,dow,shut,free,slots,days:dayList,date,hour,wa,
 short:(d,l)=>{const n=now().day,x=new Date(d);return d===n?S[l].today:d===n+864e5?S[l].tom:l==='zh'?`星期${S[l].days[x.getUTCDay()]} ${x.getUTCMonth()+1}/${x.getUTCDate()}`:`${S[l].days[x.getUTCDay()]} ${x.getUTCDate()} ${S[l].mon[x.getUTCMonth()]}`},
 text:(l,b)=>S[l].m(b.n,b.t==='any'?S[l].fl:FACIALS.find(f=>f.id===b.t)?.[l][0],date(b.d,l),hour(b.h,l),''),
 set:b=>{pick.t=b.t;pick.d=b.d;pick.h=b.h;$('#nm').value=b.n;form();step(2)}};

/* the tray: every choice lands on it, and it packs itself up at the end. [picture, centre x, centre y, width, turn] in % of the tray */
const SETS={clean:[['foam',33,33,29],['mask',38,62,34],['loop',56,41,24,62]],aging:[['jar',36,47,42]],carbon:[['black',36,33,34],['goggles',36,62,37]],rf:[['rf',35,36,42],['gel',37,62,30]],meso:[['dropper',36,47,40]],stem:[['gold',36,46,39]],any:[['../poby-happy',35,45,40]]};
const tw=$('#tw'),on={};let now_=0,shown=0,from=null;
document.addEventListener('pointerdown',e=>{const b=e.target.closest('button,label,a,input');from=b?.getBoundingClientRect()},true);
function land(e,turn=0){const base=`translate(-50%,-50%) rotate(${turn}deg)`;e.style.transform=base;if(calm)return;const r=tw.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;
 const c=e.getBoundingClientRect(),dx=from?from.left+Math.min(from.width/2,60)-(c.left+c.width/2):0,dy=from?from.top+from.height/2-(c.top+c.height/2):-160;
 e.animate([{transform:`translate(${dx}px,${dy}px) translate(-50%,-50%) rotate(${turn-50}deg) scale(.25)`,opacity:0},{opacity:1,offset:.25},{transform:`translate(0,-14px) ${base} scale(1.09)`,offset:.78},{transform:base}],{duration:620,easing:'cubic-bezier(.3,.7,.3,1)'})}
function put(id,x,y,w,html,turn=0,p=0){const e=document.createElement('div');e.className='it';e.dataset.p=p;e.style.cssText=`left:${x}%;top:${y}%;width:${w}%`;e.innerHTML=html;tw.append(e);on[id]=e;const i=e.querySelector('img');i&&!i.complete?i.decode().catch(()=>{}).then(()=>e.isConnected&&land(e,turn)):land(e,turn);return e}
function drop(id){const e=on[id];if(!e)return;delete on[id];if(calm)return e.remove();e.animate([{opacity:1},{opacity:0,scale:.4}],{duration:180,fill:'forwards'}).onfinish=()=>e.remove()}
function tray(){const s=S[L];$('#pk').hidden=true;$('#pan').classList.remove('packed');
 for(const id in on)if(id.startsWith('f:')&&!id.startsWith(`f:${pick.t}:`))drop(id);
 (SETS[pick.t]||[]).forEach((a,i)=>{const id=`f:${pick.t}:${i}`;on[id]||setTimeout(()=>{if(!on[id]&&id.startsWith(`f:${pick.t}:`))put(id,a[1],a[2],a[3],`<img src="img/tray/${a[0]}.webp" alt="">`,a[4])},calm?0:i*90)});
 if(pick.t)on.towel||put('towel',40,83,24,'<img src="img/tray/towel.webp" alt="">',-4);
 if(pick.d){const x=new Date(pick.d),k=`${pick.d}${L}`;if(on.day?.dataset.v!==k){const e=on.day;const H=`<div class="cal"><i>${s.mon[x.getUTCMonth()]}</i><b>${x.getUTCDate()}</b><span>${s.days[x.getUTCDay()]}</span></div>`;if(e){e.innerHTML=H;calm||e.animate([{scale:1},{scale:1.14},{scale:1}],240)}else put('day',70,28,19,H,5,1);on.day.dataset.v=k}}else drop('day');
 if(pick.h){on.clk||put('clk',77,56,23,'<img src="img/tray/clock.webp" alt=""><i class="hh"></i><i class="mm"></i>',0,1);const e=on.clk,q=pick.h;requestAnimationFrame(()=>requestAnimationFrame(()=>{e.querySelector('.hh').style.rotate=q*30+'deg';e.querySelector('.mm').style.rotate=q*360+'deg'}))}else drop('clk');
 const n=$('#nm').value.trim();if(n){(on.tag||put('tag',66,80,27,'<div class="tag"></div>',-5,2)).firstChild.textContent=n}else drop('tag');
 foot()}
let raf;function foot(){const s=S[L],f=FACIALS.find(f=>f.id===pick.t),p=$('#pr');cancelAnimationFrame(raf);
 if(!f){shown=0;p.textContent=pick.t?s.prA:s.pr0;p.className='pr sm'}else{p.className='pr';const a=shown||f.rm,t0=performance.now();shown=f.rm;const go=t=>{const k=calm?1:Math.min(1,(t-t0)/380);p.innerHTML=`<small>${s.from}</small>${Math.round(a+(f.rm-a)*k)}`;if(k<1)raf=requestAnimationFrame(go)};go(t0)}
 $('#nx').textContent=s.nxt[now_];const ok=[pick.t,pick.d&&pick.h,$('#nm').value.trim()];$$('#tabs button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===now_);b.classList.toggle('ok',!!ok[i])})}
function step(n){now_=n;err('');$$('.pg').forEach(g=>g.hidden=+g.dataset.p!==n);if(!$('#pk').hidden)unpack();foot();const f=$('#form').getBoundingClientRect();if(innerWidth<761&&f.top<50&&f.bottom>0)scrollTo({top:scrollY+f.top-58,behavior:'instant'})}
new IntersectionObserver(e=>document.body.classList.toggle('bl',e[0].isIntersecting),{rootMargin:'-45% 0px -35% 0px'}).observe($('#form'));
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b)step(+b.dataset.p)});
tw.addEventListener('click',e=>{const b=e.target.closest('.it');if(b)step(+b.dataset.p)});
$('[data-go]').addEventListener('click',()=>step(1));
function pack(){const k=$('#pk'),end=()=>{$('#pan').classList.add('packed');k.hidden=false;calm||k.animate([{transform:'perspective(1200px) rotateX(70deg) scale(.3)',opacity:0},{transform:'perspective(1200px) rotateX(-6deg) scale(1.03)',opacity:1,offset:.7},{transform:'none'}],{duration:620,easing:'cubic-bezier(.3,.7,.3,1)'});const r=$('#pan').getBoundingClientRect();if(r.top<60||r.top>innerHeight*.5)$('#pan').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});$('#done a')?.focus({preventScroll:true})};
 if(calm)return end();const r=tw.getBoundingClientRect(),A=Object.values(on).map((e,i)=>{const c=e.getBoundingClientRect();return e.animate([{},{translate:`${r.left+r.width/2-c.left-c.width/2}px ${r.top+r.height/2-c.top-c.height/2}px`,scale:.12,opacity:.2}],{duration:380,delay:i*35,easing:'cubic-bezier(.6,0,.9,.5)',fill:'forwards'})});
 Promise.all(A.map(a=>a.finished.catch(()=>{}))).then(()=>{end();A.forEach(a=>a.cancel())})}
function unpack(){$('#pk').hidden=true;$('#pan').classList.remove('packed')}
$('#unpk').addEventListener('click',()=>{unpack();$('#done').hidden=true});

/* hours, faq, copy */
function side(){const s=S[L],t=dow(now().day);$('#hrs').innerHTML=[1,2,3,4,5,6,0].map(d=>`<tr class="${d===t?'now':''}"><td>${s.full[d]}</td><td>${SITE.hours.closed.includes(d)?s.closed:L==='en'?'10am to 9pm':L==='zh'?'10:00 至 21:00':'10 pagi - 9 malam'}</td></tr>`).join('');
 const o=$$('#faq details').map(d=>d.open);$('#faq').innerHTML=s.faq.map((q,i)=>`<details ${o[i]?'open':''}><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')}
$('#copy').addEventListener('click',async e=>{const t=$('#addr').textContent;try{await navigator.clipboard.writeText(t)}catch{const r=document.createRange();r.selectNodeContents($('#addr'));const g=getSelection();g.removeAllRanges();g.addRange(r);try{document.execCommand('copy')}catch{}}e.target.textContent=S[L].copied;setTimeout(()=>e.target.textContent=T[L].copy,1800)});

/* language */
function setL(l){L=l;document.documentElement.lang=l;$$('[data-k]').forEach(e=>{if(T[l][e.dataset.k])e.textContent=T[l][e.dataset.k].replace('{N}',NUM[l][FACIALS.length])});$$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));err('');menu();form();side();PAN.on.forEach(f=>f());store.set('pan-l',l)}
$('.lang').addEventListener('click',e=>{const l=e.target.dataset.l;if(l)setL(l)});

/* opening 1 or 2 */
function setV(v){$('#stage').hidden=v===2;$('#direct').hidden=v!==2;$$('.sw button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===v));PAN.v=v;PAN.on.forEach(f=>f())}
$('.sw').addEventListener('click',e=>{const v=+e.target.dataset.v;if(v){setV(v);scrollTo(0,0);try{history.replaceState(null,'',v===2?'?v=2':location.pathname)}catch{}}});

/* the walk back to her desk plays once, then stays on her */
const meet=$('#meet');if(!calm)new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();meet.play().catch(()=>{})}},{threshold:.4}).observe(meet);meet.addEventListener('click',()=>{meet.currentTime=0;meet.play().catch(()=>{})});

let l=store.get('pan-l');if(!S[l])l=/^zh/i.test(navigator.language)?'zh':/^ms/i.test(navigator.language)?'ms':'en';
setL(l);setV(/[?&]v=2/.test(location.search)?2:1);
})();
