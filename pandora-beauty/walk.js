// The walk upstairs, made from the shop's own video. Each stop is a real frame, each step is a real clip.
(()=>{
const $=s=>document.querySelector(s),stage=$('#stage'),film=$('#film'),hero=$('#hero'),cap=$('#cap'),jump=$('#jump'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ORDER=['street','stairs','landing','desk','room','room2'];
const WIDE={up:1,vine:1,stairs:1,landing:1};                       // filmed sideways; the rest is upright
const LEG={landing:['up'],desk:['vine','desk'],room:['sofa','room'],room2:['room2']};
let cur='street',trip=0,finish=null;const made={};
const layer=(k,tag)=>made[tag+k]??=(()=>{const e=document.createElement(tag==='v'?'video':'img');e.className=WIDE[k]?'w':'t';if(tag==='v'){e.muted=true;e.playsInline=true;e.setAttribute('playsinline','');e.preload='auto';e.src=`clip/${k}.mp4`}else{e.alt='';e.src=`img/stop-${k}.webp`}film.append(e);return e})();
const show=e=>{film.append(e);e.offsetWidth;e.classList.add('show');for(const o of film.children)if(o!==e)setTimeout(()=>{if(film.lastChild!==o)o.classList.remove('show')},320)};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function warm(k){const n=ORDER[ORDER.indexOf(k)+1];if(!n)return;layer(n,'i');if(!calm)(LEG[n]||[]).forEach(c=>layer(c,'v'))}

function ui(){const s=PAN.s;$('#stops').innerHTML=ORDER.map(k=>`<li><button type="button" data-s="${k}" ${k===cur?'aria-current="step"':''} aria-label="${s.stops[k][0]}">${s.stops[k][0]}</button></li>`).join('');
 const st=cur==='street';hero.hidden=!st;cap.hidden=st;
 if(!st){const c=s.stops[cur],nx=ORDER[ORDER.indexOf(cur)+1];$('#capT').textContent=c[1];$('#capP').textContent=c[2];const a=$('#capA');a.hidden=!c[3];if(c[3]){a.textContent=c[3];a.href=c[4]}
  const b=$('#capN');b.textContent=nx?s.next+s.stops[nx][0]:s.back;b.dataset.s=nx||'street';b.classList.toggle('line',!!c[3])}}

// from the street, move in on the open doorway of the real shopfront photo
async function enter(){const i=$('#poster'),r=i.getBoundingClientRect(),q=stage.getBoundingClientRect(),x=r.left+r.width*.529,y=r.top+r.height*.72;i.style.transformOrigin='52.9% 72%';
 const base=getComputedStyle(i).transform,a=i.animate([{transform:base},{transform:`translate(${q.left+q.width/2-x}px,${q.top+q.height/2-y}px) ${base==='none'?'':base} scale(${wide()?7:9})`}],{duration:1700,easing:'cubic-bezier(.6,0,.75,.35)',fill:'forwards'});return a}
const wide=()=>stage.clientWidth>760;
const play=v=>new Promise(ok=>{let t;const end=()=>{clearTimeout(t);v.onended=v.onerror=null;ok()};finish=()=>{v.pause();end()};v.onended=end;v.onerror=end;v.currentTime=0;t=setTimeout(end,4500);const p=v.play();p&&p.then(()=>{clearTimeout(t);show(v);t=setTimeout(end,(v.duration||8)*1000+2500)}).catch(end)});

async function go(k){if(k===cur)return;const id=++trip,step=ORDER.indexOf(k)-ORDER.indexOf(cur);finish?.();finish=null;stage.classList.add('go');const pic=k==='street'?null:layer(k,'i');let zoom;
 if(!calm&&step===1){
  if(cur==='street'){zoom=await enter();jump.hidden=false;await Promise.race([wait(1450),new Promise(r=>finish=r)])}
  else{jump.hidden=false;for(const c of LEG[k]){await play(layer(c,'v'));if(id!==trip)return;if(skip)break}}}
 if(id!==trip)return;skip=false;finish=null;jump.hidden=true;
 if(pic){if(!pic.complete)await Promise.race([pic.decode().catch(()=>{}),wait(2500)]);if(id!==trip)return;show(pic);stage.classList.add('in')}else stage.classList.remove('in');
 cur=k;stage.dataset.stop=k;stage.classList.remove('go');ui();setTimeout(()=>zoom?.cancel(),600);warm(k);
 const h=$('#capT');if(pic){h.tabIndex=-1;h.focus({preventScroll:true})}else $('#go').focus({preventScroll:true})}
let skip=false;jump.addEventListener('click',()=>{skip=true;finish?.()});
stage.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)go(b.dataset.s);else if(e.target.closest('#go'))go('stairs')});
PAN.on.push(ui);ui();
// nothing heavy loads with the page: the first clip is fetched when someone reaches for the button or starts walking
const reach=()=>{warm('street');if(!calm)layer('up','v')};for(const e of['pointerenter','focus','touchstart'])$('#go').addEventListener(e,reach,{once:true,passive:true});
window.PANwalk={go,get cur(){return cur}};
})();
