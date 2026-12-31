// The walk upstairs. Baked light, no libraries: six meshes and four flat pictures.
(async()=>{
const $=s=>document.querySelector(s),stage=$('#stage'),cv=$('#gl'),hero=$('#hero'),cap=$('#cap'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ORDER=['street','stairs','landing','desk','room'];
// camera nodes: position, look-at. Named nodes are stops, the rest are the way between them.
const N=[['street',null],[null,[0,-3.4,2.1],[0,2,1.5]],[null,[-.02,-.5,1.55],[-.05,3,1.45]],['stairs',[-.22,.12,1.66],[.02,2.7,.92]],[null,[0,1.25,1.8],[0,4.6,2.7]],[null,[0,3.2,3.05],[0,7.2,3.9]],['landing',[.12,4.9,4.42],[-.06,7.5,4.22]],[null,[.5,6.0,4.5],[2.3,6.9,4.35]],[null,[1.72,6.45,4.5],[5,6.62,4.2]],['desk',[2.55,6.82,4.52],[6.4,6.5,4.0]],[null,[4.25,8.1,4.52],[5.9,10.2,4.25]],[null,[5.86,8.95,4.52],[5.3,12,4.1]],['room',[5.36,10.0,4.52],[3.42,12.3,4.0]]];
const stopAt=Object.fromEntries(N.map((n,i)=>[n[0],i]).filter(n=>n[0]!=='null'&&n[0]));
let cur='street',moving=false,ready=false,pending=null,gl,draw=()=>{};

/* captions and stop markers */
function ui(){const s=PAN.s;$('#stops').innerHTML=ORDER.map(k=>`<li><button type="button" data-s="${k}" ${k===cur?'aria-current="step"':''} aria-label="${s.stops[k][0]}">${s.stops[k][0]}</button></li>`).join('');
 const st=cur==='street';hero.hidden=!st;cap.hidden=st;$('#note3d').hidden=cur!=='stairs';
 if(!st){const c=s.stops[cur],nx=ORDER[ORDER.indexOf(cur)+1];$('#capT').textContent=c[1];$('#capP').textContent=c[2];const a=$('#capA');a.hidden=!c[3];if(c[3]){a.textContent=c[3];a.href=c[4]}
  const b=$('#capN');b.textContent=nx?s.next+s.stops[nx][0]:s.back;b.dataset.s=nx||'street';b.classList.toggle('line',!!c[3])}}
PAN.on.push(()=>{ui();size()});
stage.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)go(b.dataset.s);else if(e.target.closest('#go'))go('stairs')});

/* maths */
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const cat=(a,b,c,d,t)=>a.map((_,i)=>.5*((2*b[i])+(c[i]-a[i])*t+(2*a[i]-5*b[i]+4*c[i]-d[i])*t*t+(3*b[i]-a[i]-3*c[i]+d[i])*t*t*t));
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
let W=1,H=1,u=0,yaw=0,pit=0,ty=0,tp=0,grow=0,G={};
const wide=()=>stage.clientWidth>760;
// the shopfront photo is 9.04 m wide; frame its sign on any screen
const PW=9.04,PH=18.6,PX=1028/215,PZ=3180/215;
function street(){const a=W/H,f=fov('street');const t=Math.tan(f/2);
 if(wide()){const share=.62*a;const d=PW*.985/(2*t*share);return{p:[PW/2-PX,-d,PZ-PH*.36],l:[PW/2-PX,0,PZ-PH*.36],sx:.38,sy:0}}
 const d=PW*.93/(2*t*a),h=2*t*d;const z=PZ-PH*.262-h*.435;return{p:[PW/2-PX,-d,z],l:[PW/2-PX,0,z],sx:0,sy:0}}
const fov=k=>(wide()?(k==='street'?46:k==='stairs'?62:56):(k==='street'?46:74))*Math.PI/180;
function node(i){const n=N[Math.max(0,Math.min(N.length-1,i))];if(n[0]==='street'){const s=street();return{...s,f:fov('street')}}
 const up=wide()?(n[0]==='stairs'?.34:0):-.18;return{p:n[1],l:n[0]?[n[2][0],n[2][1],n[2][2]+up]:n[2],sx:n[0]&&wide()?.0:0,sy:0,f:fov(n[0]||'x')}}
function view(){const i=Math.min(N.length-2,Math.floor(u)),t=u-i,a=node(i-1),b=node(i),c=node(i+1),d=node(i+2);
 let p=cat(i?a.p:b.p,b.p,c.p,d.p,t),l=cat(i?a.l:b.l,b.l,c.l,d.l,t);if(i===0){p=mix(b.p,c.p,t);l=mix(b.l,c.l,t)}
 const f=b.f+(c.f-b.f)*t,sx=b.sx+(c.sx-b.sx)*t;
 let z=nrm(sub(l,p)),r=nrm(cross(z,[0,0,1]));const cy=Math.cos(yaw),sy=Math.sin(yaw);z=nrm([z[0]*cy-z[1]*sy,z[0]*sy+z[1]*cy,z[2]+pit]);r=nrm(cross(z,[0,0,1]));const q=cross(r,z);
 const n=.03,F=40,e=1/Math.tan(f/2),as=W/H,A=(F+n)/(n-F),B=2*F*n/(n-F);
 const V=[r[0],q[0],-z[0],0,r[1],q[1],-z[1],0,r[2],q[2],-z[2],0,-dot(r,p),-dot(q,p),dot(z,p),1];
 const P=[e/as,0,0,0,0,e,0,0,-sx,0,A,-1,0,0,B,0],M=new Float32Array(16);for(let c=0;c<4;c++)for(let w=0;w<4;w++){let s=0;for(let k=0;k<4;k++)s+=P[k*4+w]*V[c*4+k];M[c*4+w]=s}
 return{M,p}}

let q=1,slow=[];
function size(){if(!gl||stage.hidden)return;const d=Math.min(devicePixelRatio||1,wide()?1.6:2)*q,w=Math.round(stage.clientWidth*d),h=Math.round(stage.clientHeight*d);if(w!==cv.width||h!==cv.height){cv.width=w;cv.height=h}W=w;H=h;draw()}
let raf=0;const kick=()=>{raf||=requestAnimationFrame(loop)};let last=0,trip=null;
function loop(t){raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;let more=false;
 if(trip){slow.push(t-(loop.p||t));loop.p=t;
  // drop the resolution a little when this device can't keep up
  if(slow.length===14){const m=slow.slice(4).sort((a,b)=>a-b)[5];slow=[];if(m>21&&m<90&&q>.55){q*=.8;size()}}
  const k=Math.min(1,(t-trip.t0)/trip.ms);u=trip.a+(trip.b-trip.a)*ease(k);if(k<1)more=true;else arrive()}
 const k=1-Math.exp(-dt*7);yaw+=(ty-yaw)*k;pit+=(tp-pit)*k;if(Math.abs(ty-yaw)+Math.abs(tp-pit)>.0004)more=true;
 if(u>4.2&&grow<1){grow=Math.min(1,grow+dt/2.4);more=true}
 draw();if(more)kick()}
function arrive(){loop.p=0;slow=[];const s=trip.to;trip=null;moving=false;cur=s;stage.dataset.stop=s;stage.classList.remove('go');ui();const h=$('#capT');if(s!=='street'){h.tabIndex=-1;h.focus({preventScroll:true})}else $('#go').focus({preventScroll:true})}
function go(k){if(moving||k===cur)return;if(!ready){pending=k;stage.classList.add('wait');if(failed)still(k);return}
 moving=true;ty=tp=0;stage.classList.add('go');const a=u,b=stopAt[k],d=Math.abs(b-a);trip={a,b,to:k,t0:performance.now(),ms:calm?1:Math.min(8200,900+d*820)};if(calm){u=b;grow=1}last=performance.now();kick()}

/* look around */
let dn=null;cv.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY,ty,tp];try{cv.setPointerCapture(e.pointerId)}catch{}});
cv.addEventListener('pointermove',e=>{if(moving||!ready||cur==='street')return;const w=stage.clientWidth,h=stage.clientHeight;
 if(dn){ty=Math.max(-.62,Math.min(.62,dn[2]+(e.clientX-dn[0])/w*1.3));if(e.pointerType==='mouse')tp=Math.max(-.3,Math.min(.3,dn[3]+(e.clientY-dn[1])/h*.6));kick()}
 else if(e.pointerType==='mouse'&&!calm&&Math.abs(ty)<.08){ty=-(e.clientX/w-.5)*.09;tp=-(e.clientY/h-.5)*.05;kick()}});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>dn=null);

/* pictures instead of 3D when the browser can't do it */
let failed=false;function still(k){pending=null;stage.classList.remove('wait');cur=k;stage.dataset.stop=k;const i=$('#poster');i.src=k==='street'?'img/front-800.webp':`img/walk-${k}.webp`;i.alt='';stage.classList.add('flat');ui()}
ui();

const img=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=s});
async function load(){
 gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl||!window.DecompressionStream)throw 0;
 const big=wide()&&gl.getParameter(gl.MAX_TEXTURE_SIZE)>=4096&&(navigator.deviceMemory||8)>=8?4096:2048;
 const [bin,fr,vm,lg,A,B,C]=await Promise.all([fetch('3d/shop.bin').then(r=>{if(!r.ok)throw 0;return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}),img('3d/front.webp'),img('3d/vinemap.webp'),img('img/logo.svg'),...'abc'.split('').map(z=>img(`3d/${z}-${big}.webp`))]);
 const hl=new DataView(bin).getUint32(0,true),head=JSON.parse(new TextDecoder().decode(new Uint8Array(bin,4,hl))),o0=4+hl;
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
 const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,'p');gl.bindAttribLocation(p,1,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name;u[k]=gl.getUniformLocation(p,k)}return{p,u}};
 const VS=`in vec3 p;in vec4 a;uniform mat4 M;uniform vec3 lo,sz;out vec4 v;void main(){v=a;gl_Position=M*vec4(lo+p*sz,1.);}`;
 const pT=prog(VS,`in vec4 v;uniform sampler2D t;out vec4 o;void main(){o=vec4(texture(t,v.xy).rgb,1.);}`),pC=prog(VS,`in vec4 v;out vec4 o;void main(){o=vec4(v.rgb,1.);}`),
  pQ=prog(VS,`in vec4 v;uniform sampler2D t;uniform float k,g;uniform vec3 c;out vec4 o;void main(){vec4 s=texture(t,v.xy);if(k<.5)o=vec4(s.rgb,s.a*g);else if(k<1.5){float e=g*268./255.;o=vec4(c,s.r*clamp((e-s.g)/.05,0.,1.));}else o=vec4(c,s.a);}`);
 const tex=(im,o={})=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,o.noflip?0:1);let src=im;if(o.w){src=document.createElement('canvas');src.width=o.w;src.height=o.h;src.getContext('2d').drawImage(im,0,0,o.w,o.h)}gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);return t};
 const buf=(t,d)=>{const b=gl.createBuffer();gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW)};
 const mesh=(m,t)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);buf(gl.ARRAY_BUFFER,new Uint16Array(bin,o0+m.p[0],m.p[1]));gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.UNSIGNED_SHORT,true,8,0);
  if(m.uv){buf(gl.ARRAY_BUFFER,new Uint16Array(bin,o0+m.uv[0],m.uv[1]));gl.vertexAttribPointer(1,2,gl.UNSIGNED_SHORT,true,4,0)}else{buf(gl.ARRAY_BUFFER,new Uint8Array(bin,o0+m.c[0],m.c[1]));gl.vertexAttribPointer(1,4,gl.UNSIGNED_BYTE,true,4,0)}gl.enableVertexAttribArray(1);
  buf(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(bin,o0+m.i[0],m.i[1]));return{v,n:m.i[1],lo:m.lo,sz:m.sz,t,P:t?pT:pC}};
 const TX={a:tex(A),b:tex(B),c:tex(C)},ms=Object.entries(head).map(([k,m])=>mesh(m,k[1]==='a'?TX[k[0]]:null));
 const quad=(c,t,k,col,uv=[0,0,1,1])=>{const v=gl.createVertexArray();gl.bindVertexArray(v);buf(gl.ARRAY_BUFFER,new Float32Array(c.flat()));gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);buf(gl.ARRAY_BUFFER,new Float32Array([uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]]));gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,2,gl.FLOAT,false,0,0);return{v,t,k,col:col.map(x=>x/255)}};
 const vt=tex(vm),x0=-.98,w=2.55,h=w*657/828,yw=7.494,X=-PX,Z=PZ;
 const sc=document.createElement('canvas');sc.width=sc.height=128;{const g=sc.getContext('2d'),r=g.createRadialGradient(64,64,6,64,64,62);r.addColorStop(0,'rgba(0,0,0,.62)');r.addColorStop(.55,'rgba(0,0,0,.34)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128)}const st=tex(sc),SH=[-.98,-.855,.14,.265,.44,.565].map((x,i)=>{const y=1.3+.03*(i>>1);return quad([[x-.1,y-.19,.1235],[x+.1,y-.19,.1235],[x+.1,y+.19,.1235],[x-.1,y+.19,.1235]],st,2,[22,12,8])});
 const Q={vine:quad([[x0,yw,3.075],[x0+w,yw,3.075],[x0+w,yw,3.075+h],[x0,yw,3.075+h]],vt,1,[52,31,26]),
  riser:quad([[-.62,5.334,2.8],[.62,5.334,2.8],[.62,5.334,3],[-.62,5.334,3]],vt,1,[40,30,38],[.02,.12,.98,.32]),
  card:quad([[5.012,5.41,3.94],[5.012,5.25,3.94],[5.012,5.25,4.19],[5.012,5.41,4.19]],tex(lg,{w:512,h:384}),2,[214,206,196],[-.06,-.55,1.06,1.55]),
  front:quad([[X,-.06,Z-PH],[X+PW,-.06,Z-PH],[X+PW,-.06,Z],[X,-.06,Z]],tex(fr),0,[0,0,0])};
 gl.enable(gl.DEPTH_TEST);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(31/255,32/255,39/255,1);
 draw=()=>{if(!W||stage.hidden)return;const{M,p}=view();gl.viewport(0,0,W,H);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.disable(gl.BLEND);gl.activeTexture(gl.TEXTURE0);
  for(const P of[pT,pC]){gl.useProgram(P.p);gl.uniformMatrix4fv(P.u.M,false,M);for(const m of ms){if(m.P!==P)continue;gl.uniform3fv(P.u.lo,m.lo);gl.uniform3fv(P.u.sz,m.sz);if(m.t)gl.bindTexture(gl.TEXTURE_2D,m.t);gl.bindVertexArray(m.v);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0)}}
  gl.enable(gl.BLEND);gl.useProgram(pQ.p);gl.uniformMatrix4fv(pQ.u.M,false,M);gl.uniform3f(pQ.u.lo,0,0,0);gl.uniform3f(pQ.u.sz,1,1,1);
  const q=(o,g)=>{if(g<=0)return;gl.uniform1f(pQ.u.k,o.k);gl.uniform1f(pQ.u.g,g);gl.uniform3fv(pQ.u.c,o.col);gl.bindTexture(gl.TEXTURE_2D,o.t);gl.bindVertexArray(o.v);gl.drawArrays(gl.TRIANGLE_FAN,0,4)};
  SH.forEach(o=>q(o,1));q(Q.riser,1);q(Q.vine,grow);q(Q.card,1);if(p[1]<-.1)q(Q.front,Math.min(1,Math.max(0,(-p[1]-.35)/1.5)))};
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ready=false;failed=true;stage.classList.remove('on')});
 ready=true;size();stage.classList.add('on');stage.classList.remove('wait');new ResizeObserver(size).observe(stage);if(pending){const k=pending;pending=null;go(k)}}
const start=()=>load().catch(e=>{failed=true;window.PANerr=String(e&&e.message||e);if(pending)still(pending)});
window.PANwalk={get q(){return q},go,set:(k,g=1)=>{u=stopAt[k];grow=g;cur=k;stage.dataset.stop=k;ui();draw()},u:x=>{u=x;draw()},get ready(){return ready}};
if(document.readyState==='complete')start();else addEventListener('load',start);
})();
