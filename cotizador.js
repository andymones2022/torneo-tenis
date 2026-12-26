/* Cotizador del paseo virtual: al llegar a un marcador pregunta si se quiere cambiar el modelo,
   pausa el recorrido y muestra el costo total del club. Solo funciona con la sesión de administrador
   (la misma de inversion.html); los costos van cifrados. */
(()=>{
const CIFRADO={"salt": "SKUckkRKyn71cyZHijrFVg==", "iv": "kLypmCnkj1XN0z6B", "it": 250000, "ct": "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"};
const MAPA={basico:'basico',normal:'normal',hub75:'hub75',graf1:'graf1',graf2:'graf2',hub22:'h22',hub64:'h64'};
const ORDEN=['basico','normal','hub75','graf1','graf2','hub22','hub64'];
const b64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
const fmt=n=>'$'+Math.round(n).toLocaleString('es-MX');
const fmt2=n=>'$'+n.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2});
async function abrir(u,p){
  const mat=await crypto.subtle.importKey('raw',new TextEncoder().encode(u.trim().toLowerCase()+'\n'+p),'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(CIFRADO.salt),iterations:CIFRADO.it,hash:'SHA-256'},mat,{name:'AES-GCM',length:256},false,['decrypt']);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(CIFRADO.iv)},k,b64(CIFRADO.ct))));}
let D=null,cfg=null;const P=new Proxy({},{get:(o,k)=>window.PASEO[k],set:(o,k,v)=>{window.PASEO[k]=v;return true}});
function config(){const c={imp:35,merma:15,instal:0,pr:{},q:null};
  D.PIEZAS0.forEach(p=>c.pr[p[0]]=[p[2],p[3]]);
  try{const g=JSON.parse(localStorage.getItem('inversion_marcadores_v1')||'null');if(g){['imp','merma','instal'].forEach(k=>{if(g[k]!=null)c[k]=g[k]});if(g.pr)for(const k in c.pr)if(g.pr[k])c.pr[k]=g.pr[k];if(g.q)c.q=g.q;}}catch(e){}
  if(!c.q)c.q={h64:{c:1}};return c;}
function precio(id){const[ml,ali]=cfg.pr[id];const a=ali==null||ali===''?null:ali*(1+cfg.imp/100);const o=[ml,a].filter(x=>x!=null&&x!==''&&!isNaN(x));return o.length?Math.min(...o):0;}
function costo(idEngine){const m=D.MODELOS.find(x=>x.id===MAPA[idEngine]);if(!m)return 0;let e=0;for(const k in m.bom)e+=m.bom[k]*precio(k);
  const[w,h,d]=m.m,f=1+cfg.merma/100;e+=(2*w*h+2*(w+h)*d)/10000*f*precio('acr')+(4*(w+h)+4*d)/100*f*precio('perfil')+precio('herr');return e+(+cfg.instal||0);}
function pantallaClub(){let t=0,n=0;D.MODELOS.forEach(m=>{const q=(cfg.q[m.id]||{}).c||0;if(q){const k=Object.keys(MAPA).find(x=>MAPA[x]===m.id);t+=q*costo(k);n+=q}});return{t,n};}
function total(){const pc=pantallaClub();return P.C.reduce((a,c)=>a+costo(c.md),0)+pc.t;}

const css=document.createElement('style');css.textContent=`
#cz-ask,#cz-tot{position:absolute;z-index:20;background:#fff;border-radius:12px;box-shadow:0 6px 24px #0004;font:14px 'Segoe UI',Arial,sans-serif;color:#13202e}
#cz-ask{left:50%;bottom:16px;transform:translateX(-50%);padding:12px 14px;width:min(420px,92%)}
#cz-ask b{color:#15803d}#cz-ask .f{display:flex;gap:8px;margin-top:10px}
#cz-ask button{flex:1;border:0;border-radius:8px;padding:10px;font-weight:700;cursor:pointer;font-size:14px}
#cz-no{background:#e5e7eb;color:#1f2937}#cz-si{background:#15803d;color:#fff}
#cz-tot{left:12px;top:56px;padding:10px 12px;min-width:210px}
#cz-tot .v{font-size:24px;font-weight:800;color:#15803d}#cz-tot .d{font-weight:700;font-size:13px}
#cz-tot small{display:block;color:#566;font-size:12px;margin-top:2px}
#cz-log{position:absolute;z-index:21;inset:0;background:#0007;display:flex;align-items:center;justify-content:center}
#cz-log form{background:#fff;border-radius:12px;padding:16px;width:min(320px,90%);font:14px 'Segoe UI',Arial,sans-serif}
#cz-log input{width:100%;box-sizing:border-box;border:1px solid #ccc;border-radius:6px;padding:7px;margin:4px 0 8px}
#cz-log button{width:100%;background:#15803d;color:#fff;border:0;border-radius:8px;padding:9px;font-weight:700}
.cz-pulso{animation:czp .45s}@keyframes czp{0%{transform:scale(1)}40%{transform:scale(1.12)}100%{transform:scale(1)}}`;
document.head.appendChild(css);
const st=document.getElementById('stage');
const ask=document.createElement('div');ask.id='cz-ask';ask.hidden=true;
ask.innerHTML='<div>🔧 <b>¿Quiere cambiar el modelo de marcador?</b></div><div id="cz-q" style="margin-top:4px;color:#455"></div><div class="f"><button id="cz-no">Seguir caminando</button><button id="cz-si">Cambiar modelo ▶</button></div><div style="margin-top:6px;font-size:12px;color:#667">También con el botón derecho del ratón o la flecha →</div>';
const tot=document.createElement('div');tot.id='cz-tot';tot.hidden=true;
tot.innerHTML='<div style="font-size:12px;color:#566">💼 Costo total del club</div><div class="v" id="cz-v"></div><div class="d" id="cz-d"></div><small id="cz-s"></small>';
st.appendChild(ask);st.appendChild(tot);

let actual=null,clave='',previo=null;
function pintaTotal(conDelta){const t=total(),$v=document.getElementById('cz-v');$v.textContent=fmt(t);
  const d=document.getElementById('cz-d');if(conDelta&&previo!=null&&Math.abs(t-previo)>=.5){const x=t-previo;d.innerHTML=`<span style="color:${x>0?'#c0262d':'#15803d'}">${x>0?'▲ +':'▼ −'}${fmt(Math.abs(x))}</span>`;$v.classList.remove('cz-pulso');void $v.offsetWidth;$v.classList.add('cz-pulso')}else if(!conDelta)d.textContent='';
  previo=t;const pc=pantallaClub(),c=actual&&P.C[actual-1];
  document.getElementById('cz-s').innerHTML=(c?`${c.nm}: ${P.MD[c.md].t} ${fmt2(costo(c.md))}<br>`:'')+`${P.C.length} marcadores${pc.n?` + ${pc.n} pantalla del club ${fmt(pc.t)}`:''}`;tot.hidden=false;}
function pregunta(n){actual=n;const c=P.C[n-1];document.getElementById('cz-q').textContent=`${c.nm} · modelo actual: ${P.MD[c.md].t} (${fmt2(costo(c.md))})`;ask.hidden=false;pintaTotal(false);}
function cerrar(){ask.hidden=true;}
function cambiar(){if(!actual)return;const c=P.C[actual-1],i=ORDEN.indexOf(c.md),sig=ORDEN[(i+1)%ORDEN.length];P.setModel([actual],{md:sig});
  document.getElementById('cz-q').textContent=`${c.nm} · modelo actual: ${P.MD[c.md].t} (${fmt2(costo(c.md))})`;pintaTotal(true);}
document.getElementById('cz-si').onclick=cambiar;
document.getElementById('cz-no').onclick=()=>{cerrar();if(P.mode==='tour'){if(P.hold>0)P.hold=Math.min(P.hold,.3);P.setPlay(true)}};
st.addEventListener('contextmenu',e=>{if(!ask.hidden){e.preventDefault();cambiar()}});
document.addEventListener('change',()=>{if(D&&previo!=null)setTimeout(()=>pintaTotal(true),0)});
document.addEventListener('click',e=>{if(D&&previo!=null&&e.target.id==='all')setTimeout(()=>pintaTotal(true),0)});
addEventListener('keydown',e=>{if(!ask.hidden&&e.code==='ArrowRight'&&P.mode!=='free'){e.preventDefault();cambiar()}});

function vigila(){requestAnimationFrame(vigila);if(!D||!window.PASEO)return;
  let n=0,k='';
  if(P.mode==='tour'){const q=P.stops[P.nearStop()];if(q&&q.t==='score'&&Math.abs(q.d-P.s)<.06){n=q.n;k='t'+q.d}}
  else if(P.mode==='free'){let b=1e9;P.C.forEach(c=>{if(!c.eye)return;const d=Math.hypot(c.eye[0]-P.pos[0],c.eye[1]-P.pos[1]);if(d<b){b=d;n=c.n}});if(b>5)n=0;k='f'+n}
  if(!n){if(!ask.hidden)cerrar();clave='';tot.hidden=!(P.mode==='tour'||P.mode==='free')||previo==null;return}
  if(k!==clave){clave=k;if(P.mode==='tour'&&P.playing)P.setPlay(false);pregunta(n)}}
async function iniciar(u,p){D=await abrir(u,p);cfg=config();previo=null;requestAnimationFrame(vigila);}
let g=null;try{g=JSON.parse(sessionStorage.getItem('inv_acceso')||localStorage.getItem('inv_acceso')||'null')}catch(e){}
function login(){if(document.getElementById('cz-log'))return;const l=document.createElement('div');l.id='cz-log';
  l.innerHTML='<form><b style="color:#15803d">💼 Cotizar en el paseo</b><p style="font-size:12px;color:#566">Entra con el usuario de administración para ver los costos.</p><label>Usuario<input id="cz-u" autocomplete="username"></label><label>Contraseña<input id="cz-p" type="password" autocomplete="current-password"></label><label style="display:flex;gap:6px;align-items:center;font-size:12px;margin-bottom:8px"><input type="checkbox" id="cz-r" style="width:auto;margin:0"> Recordar en este equipo</label><button>Entrar</button><p id="cz-e" style="color:#c0262d;font-size:12px;height:14px"></p><a href="#" id="cz-x" style="font-size:12px;color:#566">Cancelar</a></form>';
  st.appendChild(l);document.getElementById('cz-x').onclick=e=>{e.preventDefault();l.remove()};
  l.querySelector('form').onsubmit=async e=>{e.preventDefault();const u=document.getElementById('cz-u').value,p=document.getElementById('cz-p').value;
    try{await iniciar(u,p);try{(document.getElementById('cz-r').checked?localStorage:sessionStorage).setItem('inv_acceso',JSON.stringify([u,p]))}catch(x){}l.remove();bt.remove()}catch(x){document.getElementById('cz-e').textContent='Usuario o contraseña incorrectos.'}}}
const bt=document.createElement('button');bt.id='cz-bt';bt.title='Cotizar marcadores (administración)';bt.textContent='💼 Cotizar marcadores';
bt.style.cssText='position:absolute;z-index:19;left:12px;bottom:12px;padding:8px 12px;border:0;border-radius:999px;background:#15803d;color:#fff;font:700 13px \'Segoe UI\',Arial,sans-serif;box-shadow:0 2px 8px #0004;cursor:pointer';
bt.onclick=login;
if(g)iniciar(g[0],g[1]).catch(()=>{st.appendChild(bt)});
else{st.appendChild(bt);if(/[?&]cotizar\b/.test(location.search))login();}
})();
