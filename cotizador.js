/* Cotizador del paseo virtual: al llegar a un marcador pregunta si se quiere cambiar el modelo,
   pausa el recorrido y muestra el costo total del club. Solo funciona con la sesión de administrador
   (la misma de inversion.html); los costos van cifrados. */
(()=>{
const CIFRADO={"salt": "SKUckkRKyn71cyZHijrFVg==", "iv": "kLypmCnkj1XN0z6B", "it": 250000, "ct": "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"};
const MAPA={basico:'basico',hubp5:'hubp5',normal:'normal',hub75:'hub75',graf1:'graf1',graf2:'graf2',hub22:'h22',hub64:'h64'};
const ORDEN=['basico','hubp5','normal','hub75','graf1','graf2','hub22','hub64'];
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
#cz-ask{right:10px;left:auto;bottom:10px;top:auto;padding:7px 9px;width:min(250px,44%);font-size:12px!important;line-height:1.25;animation:czEntra .35s ease-out}@keyframes czEntra{from{transform:translateX(120%);opacity:0}to{transform:none;opacity:1}}#cz-ask *{font-size:inherit}#cz-ask div:first-child{font-size:12.5px!important}
#cz-ask b{color:#15803d}#cz-ask .f{display:flex;gap:5px;margin-top:6px}
#cz-ask button{flex:1;border:0;border-radius:7px;padding:5px 4px!important;font-weight:700;cursor:pointer;font-size:11.5px!important;line-height:1.2!important;min-height:0!important;margin:0!important}
#cz-no{background:#e5e7eb!important;color:#1f2937}#cz-si,#cz-ma{background:#15803d;color:#fff}#cz-ma{background:#166534}
#cz-tot{left:12px;top:56px;padding:10px 12px;min-width:210px}
#cz-tot .v{font-size:24px;font-weight:800;color:#15803d}#cz-tot .d{font-weight:700;font-size:13px}
#cz-tot small{display:block;color:#566;font-size:12px;margin-top:2px}
#cz-log{position:absolute;z-index:21;inset:0;background:#0007;display:flex;align-items:center;justify-content:center}
#cz-log form{background:#fff;border-radius:12px;padding:16px;width:min(320px,90%);font:14px 'Segoe UI',Arial,sans-serif}
#cz-log input{width:100%;box-sizing:border-box;border:1px solid #ccc;border-radius:6px;padding:7px;margin:4px 0 8px}
#cz-log button{width:100%;background:#15803d;color:#fff;border:0;border-radius:8px;padding:9px;font-weight:700}

#cz-tab{display:block!important;font-size:13px!important;padding:7px 8px!important;width:100%;margin-top:8px;border:0;border-radius:8px;background:#ecfdf5;color:#15803d;font:700 13px 'Segoe UI',Arial,sans-serif;padding:7px 8px;cursor:pointer;text-align:left;touch-action:none;user-select:none}
#cz-tab:hover{background:#d1fae5}
#cz-pan{position:absolute;z-index:22;left:12px;top:12px;bottom:12px;width:min(340px,calc(100% - 24px));overflow:auto;background:#fff;border-radius:12px;box-shadow:0 10px 32px #0005;font:13px 'Segoe UI',Arial,sans-serif;color:#13202e;padding:12px 14px;transform:translateX(-16px);opacity:0;transition:transform .3s ease,opacity .3s ease;pointer-events:none}
#cz-pan.abierto{transform:none;opacity:1;pointer-events:auto}
#cz-pan h3{margin:10px 0 4px;font-size:13px;color:#15803d;border-bottom:1px solid #e5e7eb;padding-bottom:3px}
#cz-pan table{width:100%;border-collapse:collapse}#cz-pan td{padding:2px 0;vertical-align:top}#cz-pan td.n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
#cz-pan tr.b td{font-weight:700}#cz-pan tr.g td{font-weight:800;color:#15803d;font-size:14px}
#cz-pan .cab{display:flex;justify-content:space-between;align-items:center;gap:6px}
#cz-pan .cab span{display:flex;gap:4px;white-space:nowrap}#cz-pan .cab button{border:0;background:#f3f4f6;border-radius:6px;padding:3px 8px!important;margin:0;cursor:pointer;font:700 12px 'Segoe UI',Arial,sans-serif!important;line-height:1.3;min-height:0;min-width:0;width:auto;height:auto}
#cz-pan .nota{font-size:11px;color:#667;margin-top:8px}
#cz-bar{height:10px;border-radius:5px;overflow:hidden;display:flex;margin:6px 0 2px}#cz-bar span{display:block;height:10px}
#cz-nav{display:flex;gap:6px;margin-top:6px}#cz-nav button{flex:1;border:0;border-radius:8px;background:#f3f4f6;color:#1f2937;font:700 12px 'Segoe UI',Arial,sans-serif!important;padding:6px 4px!important;cursor:pointer;min-height:0}#cz-nav button:hover{background:#e5e7eb}
#cz-ask .f2{display:flex;gap:5px;margin-top:5px}#cz-ask .f2 button{flex:1;border:0;border-radius:7px;padding:4px 3px!important;font-weight:700;cursor:pointer;font-size:10.5px!important;background:#f3f4f6;color:#1f2937}
.cz-pulso{animation:czp .45s}@keyframes czp{0%{transform:scale(1)}40%{transform:scale(1.12)}100%{transform:scale(1)}}`;
document.head.appendChild(css);
const st=document.getElementById('stage');
const ask=document.createElement('div');ask.id='cz-ask';ask.hidden=true;
ask.innerHTML='<div>🔧 <b>¿Cambiar el modelo?</b></div><div id="cz-q" style="margin-top:2px;color:#455;font-size:11px"></div><div class="f"><button type="button" id="cz-ma">◀ Modelo</button><button id="cz-si">Modelo ▶</button></div><div class="f2"><button type="button" id="cz-ant2">⏮ Marcador</button><button id="cz-no">Seguir</button><button type="button" id="cz-sig2">Marcador ⏭</button></div><div style="margin-top:4px;font-size:9.5px;color:#778">← → cambian el modelo · clic derecho = siguiente</div>';
const tot=document.createElement('div');tot.id='cz-tot';tot.hidden=true;
tot.innerHTML='<div style="font-size:12px;color:#566">💼 Costo total del club</div><div class="v" id="cz-v"></div><div class="d" id="cz-d"></div><small id="cz-s"></small><div id="cz-nav"><button type="button" id="cz-ant" title="Ir al marcador anterior">◀ Anterior</button><button type="button" id="cz-sig" title="Ir al siguiente marcador">Siguiente ▶</button></div><button id="cz-tab" title="Pasa el ratón por este recuadro o mantén presionado para ver el desglose; un clic lo deja fijo">📊 Desglose de la inversión ›</button>';
st.appendChild(ask);st.appendChild(tot);
const pan=document.createElement('div');pan.id='cz-pan';st.appendChild(pan);

let actual=null,clave='',previo=null;
function pintaTotal(conDelta){const t=total(),$v=document.getElementById('cz-v');$v.textContent=fmt(t);
  const d=document.getElementById('cz-d');if(conDelta&&previo!=null&&Math.abs(t-previo)>=.5){const x=t-previo;d.innerHTML=`<span style="color:${x>0?'#c0262d':'#15803d'}">${x>0?'▲ +':'▼ −'}${fmt(Math.abs(x))}</span>`;$v.classList.remove('cz-pulso');void $v.offsetWidth;$v.classList.add('cz-pulso')}else if(!conDelta)d.textContent='';
  previo=t;const pc=pantallaClub(),c=actual&&P.C[actual-1];
  document.getElementById('cz-s').innerHTML=(c?`${c.nm||('Cancha '+c.n)}: ${P.MD[c.md].t} ${costo(c.md)?fmt2(costo(c.md)):'(precio por definir)'}<br>`:'')+`${P.C.length} marcadores${pc.n?` + ${pc.n} pantalla del club ${fmt(pc.t)}`:''}`;tot.hidden=false;if(pan.classList.contains('abierto'))pintaPanel();}

// ---- Desglose para socios e inversionistas ----
const NEG0={margen:60,eng:20,plazo:36,tasaC:24,banco:70,tasaB:17.66,aper:2,plazoB:36,com:8,fund:60,isr:30,clubes:10};
const pmt=(r,n,v)=>n<=0?0:r===0?v/n:v*r/(1-Math.pow(1+r,-n));
function negocio(costoT){let N={...NEG0};try{Object.assign(N,JSON.parse(localStorage.getItem('negocio_v1')||'{}'))}catch(e){}
  const precio=costoT*(1+N.margen/100),eng=precio*N.eng/100,men=pmt(N.tasaC/1200,N.plazo,precio-eng),cred=costoT*N.banco/100,pb=pmt(N.tasaB/1200,N.plazoB,cred),
  inte=pb*N.plazoB-cred,aper=cred*N.aper/100,cap=costoT-cred+aper,com=precio*N.com/100,ing=eng+men*N.plazo,uai=ing-costoT-inte-aper-com,un=uai-Math.max(0,uai)*N.isr/100;
  let acc=eng-com-cap,mes=acc>=0?0:null;for(let m=1;m<=120&&mes==null;m++){acc+=(m<=N.plazo?men:0)-(m<=N.plazoB?pb:0);if(acc>=0)mes=m}
  return {N,precio,eng,men,cred,pb,inte,aper,cap,com,ing,uai,un,mes};}
let fijo=false,timer=null,pausePorPanel=false;
function pintaPanel(){if(!D)return;const g={};P.C.forEach(c=>{g[c.md]=(g[c.md]||0)+1});const pc=pantallaClub(),t=total(),n=negocio(t);
  const tr=(a,b,k)=>`<tr class="${k||''}"><td>${a}</td><td class="n">${b}</td></tr>`,nom=document.title.split('·')[0].replace(/^Canchas\s+/,'').trim();
  const cols=['#15803d','#f59e0b','#0ea5e9','#9ca3af','#dc2626'],seg=[[t,'Marcadores (materiales)'],[n.inte+n.aper,'Banco: intereses y apertura'],[n.com,`Vendedor (${n.N.com}%)`],[n.uai-n.un,`ISR estimado (${n.N.isr}%)`],[n.un,'Utilidad neta']],tot2=seg.reduce((a,x)=>a+Math.max(0,x[0]),0)||1;
  pan.innerHTML=`<div class="cab"><b style="font-size:14px">📊 ${nom}</b><span><button id="cz-pin" title="Fijar o soltar">${fijo?'📌 Fijo':'📌 Fijar'}</button><button id="cz-x" title="Cerrar">✕</button></span></div>`+
  `<h3>1. Equipo a instalar</h3><table>`+Object.entries(g).map(([k,q])=>tr(`${q} × ${P.MD[k].t}`,fmt(q*costo(k)))).join('')+(pc.n?tr(`${pc.n} × pantalla del club`,fmt(pc.t)):'')+(serie(1)?tr('Números de serie',serie(1)+' a '+serie(P.C.length)):'')+tr('Inversión en marcadores',fmt(t),'g')+`</table>`+
  `<h3>2. Venta al club</h3><table>`+tr(`Precio de venta (margen ${n.N.margen}%)`,fmt(n.precio),'b')+tr(`Enganche ${n.N.eng}%`,fmt(n.eng))+tr(`${n.N.plazo} mensualidades al ${n.N.tasaC}% anual`,fmt(n.men)+'/mes')+tr('Total que paga el club',fmt(n.ing),'b')+`</table>`+
  `<h3>3. Cómo se financia</h3><table>`+tr(`Crédito del banco (${n.N.banco}% al ${n.N.tasaB}%)`,fmt(n.cred))+tr(`Pago al banco, ${n.N.plazoB} meses`,fmt(n.pb)+'/mes')+tr('Capital que ponen los socios',fmt(n.cap),'b')+tr('Flujo mensual libre',fmt(n.men-n.pb))+tr('Se recupera el capital',n.mes==null?'más de 10 años':n.mes===0?'con el enganche':'en el mes '+n.mes,'b')+`</table>`+
  `<h3>4. A dónde va cada peso</h3><div id="cz-bar">`+seg.map((x,i)=>`<span style="width:${Math.max(0,x[0])/tot2*100}%;background:${cols[i]}" title="${x[1]}"></span>`).join('')+`</div><table>`+
  seg.map((x,i)=>tr(`<span style="color:${cols[i]}">■</span> ${x[1]}`,fmt(x[0]))).join('')+tr('Total que paga el club',fmt(n.ing),'b')+`</table>`+
  `<h3>5. Reparto de la utilidad</h3><table>`+tr('Utilidad neta del club',fmt(n.un),'g')+tr(`Socios fundadores (${n.N.fund}%)`,fmt(n.un*n.N.fund/100),'b')+tr(`Socios temporales e inversionistas (${100-n.N.fund}%)`,fmt(n.un*(100-n.N.fund)/100),'b')+tr('Rendimiento sobre el capital',(n.cap?n.un/n.cap*100:0).toFixed(0)+'%')+tr(`En un año con ${n.N.clubes} clubes así`,fmt(n.un*n.N.clubes),'b')+`</table>`+
  `<div class="nota">Cifras de ejemplo antes de IVA. Cambian al momento si cambias un marcador en el paseo; los datos del negocio se ajustan en la página Inversión.</div>`;
  document.getElementById('cz-pin').onclick=e=>{e.stopPropagation();fijo=!fijo;fijo?abrirPanel():cerrarPanel();};
  document.getElementById('cz-x').onclick=e=>{e.stopPropagation();fijo=false;cerrarPanel();};}
function colocaPanel(){const W=st.clientWidth,x=tot.offsetLeft+tot.offsetWidth+10;pan.style.left=(W-x>=300?x:12)+'px';}
function abrirPanel(){clearTimeout(timer);pintaPanel();colocaPanel();pan.classList.add('abierto');if(P.mode==='tour'&&P.playing){P.setPlay(false);pausePorPanel=true}}
function cerrarPanel(){clearTimeout(timer);pan.classList.remove('abierto');if(pausePorPanel&&ask.hidden&&P.mode==='tour'){P.setPlay(true)}pausePorPanel=false;}
function cerrarLuego(ms){if(fijo)return;clearTimeout(timer);timer=setTimeout(cerrarPanel,ms);}
const tab=tot.querySelector('#cz-tab');let tDown=0;
tot.addEventListener('mouseenter',e=>{if(!e.target.closest||true)abrirPanel()});
tot.addEventListener('mouseleave',()=>cerrarLuego(2500));
pan.addEventListener('mouseenter',()=>clearTimeout(timer));
pan.addEventListener('mouseleave',()=>cerrarLuego(2500));
tab.addEventListener('pointerdown',e=>{tDown=Date.now();abrirPanel();});
tab.addEventListener('pointerup',e=>{if(Date.now()-tDown<350){fijo=!fijo;fijo?abrirPanel():cerrarPanel();}else if(e.pointerType!=='mouse')cerrarLuego(1500);});
addEventListener('keydown',e=>{if(D&&(e.key==='d'||e.key==='D')&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){fijo=!fijo;fijo?abrirPanel():cerrarPanel();}});

// ---- Ir al marcador anterior o al siguiente ----
function irMarcador(dir){if(!window.PASEO||!P.jump)return;
  if(P.mode!=='tour'){const b=document.getElementById('mTour');if(b)b.click();}
  setTimeout(()=>{const L=P.stops.map((q,i)=>({q,i})).filter(o=>o.q.t==='score');if(!L.length)return;
    const cur=P.s;let o=dir<0?L.filter(o=>o.q.d<cur-.05).pop():L.find(o=>o.q.d>cur+.05);
    if(!o)o=dir<0?L[0]:L[L.length-1];clave='';P.jump(o.i);},P.mode==='tour'?0:120);}
['cz-ant','cz-ant2'].forEach(id=>document.getElementById(id).onclick=e=>{e.stopPropagation();irMarcador(-1)});
['cz-sig','cz-sig2'].forEach(id=>document.getElementById(id).onclick=e=>{e.stopPropagation();irMarcador(1)});

// ---- Placa en la tapa de cada marcador: número de cancha (+ número de serie con sesión de administrador) ----
const SERIE0={"mich/britania": 1, "mich/tresmarias": 15, "mich/campestre": 39, "mich/erandeni": 51, "mich/huertas": 61, "mich/altozano": 68, "mich/futurama": 76, "mich/campestrezamora": 91, "mich/ejercito": 99, "mich/raquetasol": 105, "mich/lopezrayon": 110, "mich/lasalle": 114, "mich/casamata": 117, "mich/felixireta": 120, "mich/ivalladolid": 122, "mich/aguilas": 124, "mich/crunvaq": 126, "mich/lccfe": 128, "mich/lcfidelac": 130, "mich/apatzingan": 132, "jal/chapalita": 134, "jal/colomos": 156, "jal/gcc": 178, "jal/hsj": 199, "jal/monteverde": 216, "jal/valle": 228, "jal/sanjavier": 244, "jal/anita": 260, "jal/colina": 273, "jal/panam": 284, "jal/provi": 294, "jal/pinos": 306, "jal/canadas": 314, "jal/municipal": 325, "jal/bancario": 335, "jal/atlascc": 343, "jal/hreal": 348, "qro/cima": 351, "qro/loma": 370, "qro/britania": 386, "qro/campestreq": 398, "qro/casablanca": 411, "qro/campanario": 423, "qro/regency": 434, "qro/parque": 442, "cdmx/montesur": 447, "cdmx/terranova": 462, "cdmx/futuramacdmx": 477, "cdmx/junior": 490, "cdmx/casinosanangel": 503, "cdmx/bosqueslomas": 515, "cdmx/cantil": 525, "cdmx/unam": 535, "cdmx/heliotropo": 545, "cdmx/parquespedregal": 554, "cdmx/chapultepec": 563, "cdmx/asturiano": 572, "cdmx/carmenserdan": 581, "cdmx/lahacienda": 590, "cdmx/cuemanco": 599, "cdmx/golfmexico": 608, "cdmx/mixhuca": 615, "cdmx/teniscoyoacan": 621, "cdmx/colegiomexico": 627, "cdmx/unamcu": 633, "cdmx/coyoacan": 639, "cdmx/hacienda": 644, "cdmx/18marzo": 649, "edomex/lomasverdes": 654, "edomex/lomassporting": 673, "edomex/lascolonias": 688, "edomex/cuicacalli": 697, "edomex/santamaria": 706, "edomex/tecedomex": 714, "edomex/avandaro": 722, "edomex/sportway": 729, "edomex/bosquereal": 736, "edomex/sportica": 742, "edomex/zonaesmeralda": 748, "edomex/anahuac": 753, "gto/insurgentescelaya": 758, "gto/villasirapuato": 770, "gto/granjardin": 780, "gto/lomasdelsol": 788, "gto/campestremoroleon": 795, "gto/malanquin": 802, "gto/bicentenario": 808, "gto/swissland": 813, "gto/ducoing": 817, "gto/udmoroleon": 821, "gto/santateresa": 825, "gto/quetzalli": 828, "gto/udsalvatierra": 831};
const EDO=/tenisjal\./.test(location.hostname)||/\/jal\//.test(location.pathname)?'jal':/tenisqro\./.test(location.hostname)||/\/qro\//.test(location.pathname)?'qro':/\/cdmx\//.test(location.pathname)?'cdmx':/\/edomex\//.test(location.pathname)?'edomex':/\/gto\//.test(location.pathname)?'gto':'mich';
const PID=(location.pathname.match(/paseo-([a-z0-9]+)\.html/)||[])[1]||'';
const S0=SERIE0[EDO+'/'+PID];
function serie(n){return S0?'NS'+String(S0+n-1).padStart(5,'0'):''}
function texPlaca(c,adm){const cv=document.createElement('canvas');cv.width=512;cv.height=128;const x=cv.getContext('2d');
  x.fillStyle='#16181b';x.fillRect(0,0,512,128);x.strokeStyle='#3a3f45';x.lineWidth=6;x.strokeRect(3,3,506,122);
  const ns=adm?serie(c.n):'';x.fillStyle='#ffffff';x.textAlign='center';x.textBaseline='middle';
  x.font='800 '+(ns?60:72)+'px Arial, sans-serif';x.fillText((c.p?'PÁDEL ':'CANCHA ')+c.n,256,ns?50:66);
  if(ns){x.font='700 30px "Courier New", monospace';x.fillStyle='#ffb347';x.fillText(ns,256,104)}
  const t=new THREE.CanvasTexture(cv);t.anisotropy=4;return t}
function ponPlaca(c){const adm=!!D,b=c.bd;if(!b||!window.THREE)return;const u=b.userData;if(u.czP&&u.czA===adm)return;
  [u.czP,u.czB].forEach(o=>{if(!o)return;b.remove(o);o.geometry.dispose();if(o.material.map)o.material.map.dispose();o.material.dispose()});
  const m=P.MD[c.md]||{w:.34,h:.1,d:.09},d=m.d||.09,pw=Math.min(m.w*.9,.36),ph=pw/4,inc=.5;
  const base=new THREE.Mesh(new THREE.BoxGeometry(pw+.012,.012,d*.9),new THREE.MeshLambertMaterial({color:0x1d1f22}));base.position.set(0,m.h/2+(m.mi||0)+.006,0);
  const me=new THREE.Mesh(new THREE.PlaneGeometry(pw,ph),new THREE.MeshBasicMaterial({map:texPlaca(c,adm)}));
  me.position.set(0,m.h/2+(m.mi||0)+.012+Math.cos(inc)*ph/2,-Math.sin(inc)*ph/2+d*.25);me.rotation.x=-inc;
  b.add(base);b.add(me);u.czP=me;u.czB=base;u.czA=adm;}
function placas(){requestAnimationFrame(placas);if(!window.PASEO||!P.C)return;P.C.forEach(c=>{if(c.bd&&(!c.bd.userData.czP||c.bd.userData.czA!==!!D))ponPlaca(c)})}
requestAnimationFrame(placas);

function pregunta(n){actual=n;const c=P.C[n-1];document.getElementById('cz-q').textContent=`${c.nm||('Cancha '+c.n)}${serie(c.n)?' · '+serie(c.n):''} · actual: ${P.MD[c.md].t} (${costo(c.md)?fmt2(costo(c.md)):'precio por definir'})`;ask.hidden=false;pintaTotal(false);}
function cerrar(){ask.hidden=true;}
function cambiar(dir){dir=dir===-1?-1:1;if(!actual)return;const c=P.C[actual-1],OR=ORDEN.filter(k=>P.MD[k]),i=OR.indexOf(c.md),sig=OR[(i+dir+OR.length)%OR.length];P.setModel([actual],{md:sig});
  document.getElementById('cz-q').textContent=`${c.nm||('Cancha '+c.n)}${serie(c.n)?' · '+serie(c.n):''} · actual: ${P.MD[c.md].t} (${costo(c.md)?fmt2(costo(c.md)):'precio por definir'})`;pintaTotal(true);}
document.getElementById('cz-si').onclick=()=>cambiar(1);document.getElementById('cz-ma').onclick=()=>cambiar(-1);
document.getElementById('cz-no').onclick=()=>{cerrar();if(P.mode==='tour'){if(P.hold>0)P.hold=Math.min(P.hold,.3);P.setPlay(true)}};
st.addEventListener('contextmenu',e=>{if(!ask.hidden){e.preventDefault();cambiar(1)}});
document.addEventListener('change',()=>{if(D&&previo!=null)setTimeout(()=>pintaTotal(true),0)});
document.addEventListener('click',e=>{if(D&&previo!=null&&e.target.id==='all')setTimeout(()=>pintaTotal(true),0)});
addEventListener('keydown',e=>{if(!ask.hidden&&(e.code==='ArrowRight'||e.code==='ArrowLeft')&&P.mode!=='free'){e.preventDefault();cambiar(e.code==='ArrowLeft'?-1:1)}});

function vigila(){requestAnimationFrame(vigila);if(!D||!window.PASEO)return;
  let n=0,k='';
  if(P.mode==='tour'){const q=P.stops[P.nearStop()];if(q&&q.t==='score'&&Math.abs(q.d-P.s)<.06){n=q.n;k='t'+q.d}}
  else if(P.mode==='free'){let b=1e9;P.C.forEach(c=>{if(!c.eye)return;const d=Math.hypot(c.eye[0]-P.pos[0],c.eye[1]-P.pos[1]);if(d<b){b=d;n=c.n}});if(b>5)n=0;k='f'+n}
  if(!n){if(!ask.hidden)cerrar();clave='';return}
  if(k!==clave){clave=k;if(P.mode==='tour'&&P.playing)P.setPlay(false);pregunta(n)}}
async function iniciar(u,p){D=await abrir(u,p);cfg=config();previo=null;requestAnimationFrame(vigila);const w=()=>{if(window.PASEO){pintaTotal(false)}else setTimeout(w,200)};w();}
let g=(()=>{let x=null;try{x=JSON.parse(localStorage.getItem('inv_acceso')||sessionStorage.getItem('inv_acceso')||'null');if(x&&x[2]&&Date.now()>x[2]){localStorage.removeItem('inv_acceso');x=null}}catch(e){x=null}return x})();
function login(){if(document.getElementById('cz-log'))return;const l=document.createElement('div');l.id='cz-log';
  l.innerHTML='<form><b style="color:#15803d">💼 Cotizar en el paseo</b><p style="font-size:12px;color:#566">Entra con el usuario de administración para ver los costos.</p><label>Usuario<input id="cz-u" autocomplete="username"></label><label>Contraseña<input id="cz-p" type="password" autocomplete="current-password"></label><label style="display:flex;gap:6px;align-items:center;font-size:12px;margin-bottom:8px"><input type="checkbox" id="cz-r" style="width:auto;margin:0"> Recordar en este equipo</label><button>Entrar</button><p id="cz-e" style="color:#c0262d;font-size:12px;height:14px"></p><a href="#" id="cz-x" style="font-size:12px;color:#566">Cancelar</a></form>';
  st.appendChild(l);document.getElementById('cz-x').onclick=e=>{e.preventDefault();l.remove()};
  l.querySelector('form').onsubmit=async e=>{e.preventDefault();const u=document.getElementById('cz-u').value,p=document.getElementById('cz-p').value;
    try{await iniciar(u,p);try{localStorage.setItem('inv_acceso',JSON.stringify(document.getElementById('cz-r').checked?[u,p]:[u,p,Date.now()+8*3600e3]))}catch(x){}l.remove();bt.remove()}catch(x){document.getElementById('cz-e').textContent='Usuario o contraseña incorrectos.'}}}
const bt=document.createElement('button');bt.id='cz-bt';bt.title='Cotizar marcadores (administración)';bt.textContent='💼 Cotizar marcadores';
bt.style.cssText='position:absolute;z-index:19;left:12px;bottom:12px;padding:8px 12px;border:0;border-radius:999px;background:#15803d;color:#fff;font:700 13px \'Segoe UI\',Arial,sans-serif;box-shadow:0 2px 8px #0004;cursor:pointer';
bt.onclick=login;
if(g)iniciar(g[0],g[1]).catch(()=>{st.appendChild(bt)});
else{st.appendChild(bt);if(/[?&]cotizar\b/.test(location.search))login();}
addEventListener('storage',e=>{if(e.key==='inv_acceso'&&!D&&e.newValue){try{const x=JSON.parse(e.newValue);iniciar(x[0],x[1]).then(()=>{bt.remove();document.getElementById('cz-log')?.remove()}).catch(()=>{})}catch(z){}}});
})();
