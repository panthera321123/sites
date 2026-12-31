(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let L='en';const pick={t:null,d:null,h:null};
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
$('#menu').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b){pick.t=b.dataset.b;form()}});

/* booking */
function form(){const s=S[L];
 $('#fT').innerHTML=FACIALS.map(f=>`<label><input type="radio" name="t" value="${f.id}" ${pick.t===f.id?'checked':''}><span>${f[L][0]}</span><b>RM${f.rm}+</b></label>`).join('')+`<label class="all"><input type="radio" name="t" value="any" ${pick.t==='any'?'checked':''}><span>${s.letS}</span></label>`;
 const n=now(),keep=$('#fD').scrollLeft;
 $('#fD').innerHTML=dayList().map((d,i)=>{const x=new Date(d),full=!slots().some(h=>free(d,h));return `<button type="button" data-d="${d}" aria-pressed="${pick.d===d}" ${full?'disabled':''} aria-label="${date(d)}${shut(d)?', '+s.closed:''}">${i===0?s.today:i===1?s.tom:s.days[x.getUTCDay()]}<b>${x.getUTCDate()}</b>${shut(d)?s.closed:s.mon[x.getUTCMonth()]}</button>`}).join('');$('#fD').scrollLeft=keep;
 const d=pick.d??dayList().find(d=>slots().some(h=>free(d,h)));
 $('#fH').innerHTML=[[s.am,h=>h<12],[s.pm,h=>h>=12&&h<17],[s.eve,h=>h>=17]].map(([l,f])=>`<span>${l}</span><div>${slots().filter(f).map(h=>`<button type="button" data-h="${h}" aria-pressed="${pick.h===h}" ${free(d,h)?'':'disabled'}>${short(h)}</button>`).join('')}</div>`).join('');
 msg();next()}
const text=()=>{const s=S[L],f=pick.t==='any'?s.fl:FACIALS.find(f=>f.id===pick.t)?.[L][0];return s.m($('#nm').value.trim(),f,pick.d&&date(pick.d),pick.h&&hour(pick.h),$('#nt').value.trim())};
function msg(){$('#bub').textContent=text();$('#done').hidden=true}
$('#form').addEventListener('change',e=>{if(e.target.name==='t'){pick.t=e.target.value;err('');msg()}});
$('#form').addEventListener('input',e=>{if(e.target.matches('#nm,#nt'))msg()});
$('#form').addEventListener('click',e=>{const b=e.target.closest('button[data-d],button[data-h]');if(!b)return;const a=b.dataset.d?'d':'h',v=b.dataset[a];
 if(a==='d'){pick.d=+v;if(pick.h&&!free(pick.d,pick.h))pick.h=null}else{pick.h=+v;pick.d??=dayList().find(d=>free(d,pick.h))}
 err('');form();$(`#form button[data-${a}="${v}"]`)?.focus({preventScroll:true})});
const err=t=>$('#err').textContent=t;
const wa=t=>`https://wa.me/${SITE.demo?'':SITE.whatsapp}?text=${encodeURIComponent(t)}`;
$('#form').addEventListener('submit',e=>{e.preventDefault();const s=S[L];
 const miss=!pick.t?['t','.f-t input']:!pick.d?['d','.f-d button:enabled']:!pick.h?['h','.f-h button:enabled']:!$('#nm').value.trim()?['n','#nm']:null;
 if(miss){err(s.e[miss[0]]);$(miss[1]).focus();return}
 if(!free(pick.d,pick.h)){pick.h=null;form();err(s.e.h);return}
 err('');const u=wa(text());if(!SITE.demo)window.open(u,'_blank','noopener');
 const D=$('#done');D.innerHTML=`<p role="status">${SITE.demo?s.okD:s.ok}</p><a class="btn line" target="_blank" rel="noopener" href="${u}">${s.okB}</a>`;D.hidden=false;
 if(innerWidth<761)$('.msg').scrollIntoView({behavior:calm?'auto':'smooth',block:'center'})});
$('#wa').addEventListener('click',()=>window.open(wa(S[L].hi),'_blank','noopener'));
function next(){const out=[];for(const d of dayList()){for(const h of[10,14,19])if(free(d,h)&&out.length<4)out.push([d,h])}
 const html=out.map(([d,h],i)=>{const n=now();const l=d===n.day?S[L].today:d===n.day+864e5?S[L].tom:S[L].full[dow(d)];return`<button type="button" data-q="${d},${h}">${l}, ${hour(h)}</button>`}).join('');$$('.next').forEach(e=>e.innerHTML=html)}
$$('.next').forEach(x=>x.addEventListener('click',e=>{const q=e.target.dataset.q;if(!q)return;[pick.d,pick.h]=q.split(',').map(Number);pick.t??='any';form();$('#book').scrollIntoView();$('#nm').focus({preventScroll:true})}));

/* what Poby uses to make a booking */
PAN.book={now,dow,shut,free,slots,days:dayList,date,hour,wa,
 short:(d,l)=>{const n=now().day,x=new Date(d);return d===n?S[l].today:d===n+864e5?S[l].tom:l==='zh'?`星期${S[l].days[x.getUTCDay()]} ${x.getUTCMonth()+1}/${x.getUTCDate()}`:`${S[l].days[x.getUTCDay()]} ${x.getUTCDate()} ${S[l].mon[x.getUTCMonth()]}`},
 text:(l,b)=>S[l].m(b.n,b.t==='any'?S[l].fl:FACIALS.find(f=>f.id===b.t)?.[l][0],date(b.d,l),hour(b.h,l),''),
 set:b=>{pick.t=b.t;pick.d=b.d;pick.h=b.h;$('#nm').value=b.n;form()}};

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
