'use strict';
/* ===== Utilidades e iconos (estilo Lucide, SVG en línea: funcionan sin conexión) ===== */
const $=s=>document.querySelector(s),app=$('#app');
const I={tbl:'<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>',bookc:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',house:'<path d="M12 2.8 2.8 10.8h2.7V20a1.2 1.2 0 0 0 1.2 1.2h10.6a1.2 1.2 0 0 0 1.2-1.2v-9.2h2.7z"/><path d="M10 21.2v-5a2 2 0 0 1 4 0v5z"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
cap:'<path d="M21.42 10.92a1 1 0 0 0 0-1.84l-8.59-3.9a2 2 0 0 0-1.66 0l-8.57 3.9a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
lib:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
calc:'<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8M16 14v4M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/>',
lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',chevR:'<path d="m9 18 6-6-6-6"/>',chevL:'<path d="m15 18-6-6 6-6"/>',
bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
sigma:'<path d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2"/>',
chart:'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
flask:'<path d="M10 2v7.53a2 2 0 0 1-.21.9L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45L14.21 10.43A2 2 0 0 1 14 9.53V2"/><path d="M8.5 2h7"/>',
file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
clip:'<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
off:'<path d="M12 20h.01M8.5 16.43a5 5 0 0 1 7 0M5 12.86a10 10 0 0 1 5.17-2.69M19 12.86a10 10 0 0 0-2-1.52M2 8.82a15 15 0 0 1 4.18-2.64M22 8.82a15 15 0 0 0-11.29-3.76"/><path d="m2 2 20 20"/>',
plus:'<path d="M5 12h14M12 5v14"/>',trash:'<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
list:'<path d="M3 12h.01M3 18h.01M3 6h.01M8 12h13M8 18h13M8 6h13"/>',check:'<path d="M20 6 9 17l-5-5"/>',
book:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>'};
Object.assign(I,{gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',ext:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',bookopen:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',grid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',arrow:'<path d="M5 12h14M12 5l7 7-7 7"/>',download:'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>'});
const PAL=['#1d8fe0','#f97316','#16a34a','#e11d48','#7c3aed','#0d9488','#eab308','#db2777','#0ea5e9','#ef4444'];
const SEC_IC={'📖':'bookc','📚':'bookc','🔑':'gear','🔧':'gear','🛠':'gear','⚙':'gear','💡':'bulb','⚠':'alert','🎯':'target','⚡':'zap','🧪':'flask','📐':'calc','🧮':'calc','📝':'file','✏':'file','📊':'chart','✅':'check','✔':'check'};
const secP=h=>{const m=String(h).match(/^\s*((?:\p{Extended_Pictographic}\uFE0F?)(?:\u200d\p{Extended_Pictographic}\uFE0F?)*)\s*/u);if(!m)return null;const e=m[1].replace(/\uFE0F/g,'');return{n:SEC_IC[e]||SEC_IC[[...e][0]]||'file',t:h.slice(m[0].length)}};
const secH=h=>{const p=secP(h);return p?`<i class="shi">${ic(p.n,18)}</i><span>${p.t}</span>`:h};
I.swp='<path d="M7 4 3 8l4 4"/><path d="M3 8h13"/><path d="M17 20l4-4-4-4"/><path d="M21 16H8"/>';
const ic=(n,s=20,f='none')=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${f}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n]||''}</svg>`;
Object.assign(I,{clipcheck:'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',brain:'<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/>',upload:'<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>'});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const fmt=n=>typeof n==='number'?(+n.toFixed(4)).toLocaleString('es-BO',{maximumFractionDigits:4}):n;
const toggle=(a,k)=>{const i=a.indexOf(k);i<0?a.push(k):a.splice(i,1)};
/* x̄ (x con raya): Winky Sans no trae la raya, así que se dibuja con la letra del sistema para que quede bien pegada */
/* Fórmulas (MathML), uniformes en toda la app:
   - «entrada», «max», «rms», «eq»… pasan a letras normales (el CSS las hace subíndice chico)
   - el signo × se dibuja como punto · y todos los signos (+ − · ÷ = ± ≤ ≥ ≈ ≠) llevan la clase mo-r (rojo) */
const FNRE=/^(sen|sin|cos|tan|tg|cot|sec|csc|log|ln|arcsen|arccos|arctan|asin|acos|atan)$/;
/* Punto rojo entre factores pegados (q v B → q·v·B). Solo dentro de <math>. */
const dotMath=h=>{const T=/<(\/?)([a-z]+)([^>]*)>|([^<]+)/g,root={n:'#',a:'',k:[]},st=[root];let m;
 while(m=T.exec(h)){const c=st[st.length-1];if(m[4]!==undefined)c.k.push({t:m[4]});else if(m[1])st.pop();else{const e={n:m[2],a:m[3],k:[]};c.k.push(e);st.push(e)}}
 const NAMES=['CV','RIC','Me','Mo','fr','LP'],SC=new Set(['msub','msup','msubsup','munder','mover','munderover']),P=new Set(['math','mrow','mtd','msqrt']),AT=new Set(['mi','mn','msub','msup','msubsup','mover','mfrac']);
 const bare=e=>e.n=='mi'&&!/class=|mathvariant/.test(e.a)&&e.k.length==1&&e.k[0].t&&e.k[0].t.length==1&&e.k[0].t!='Δ'&&e.k[0].t!='%'&&e.k[0].t!='…';
 const dot={n:'mo',a:' class="mo-r"',k:[{t:'·'}]};
 const walk=(e,sc)=>{if(!e.k)return;const s2=sc||SC.has(e.n);e.k.forEach(x=>walk(x,s2));if(sc||!P.has(e.n))return;
  const g=[];for(let i=0;i<e.k.length;){const x=e.k[i];if(bare(x)){let j=i,w='';while(j<e.k.length&&bare(e.k[j])){w+=e.k[j].k[0].t;j++}
    if(NAMES.includes(w)||(w.length>1&&NAMES.some(n=>w.includes(n)))){g.push({k:e.k.slice(i,j),ok:true})}else for(let q=i;q<j;q++)g.push({k:[e.k[q]],ok:true});i=j}
   else{g.push({k:[x],ok:AT.has(x.n)&&!(x.n=='mi'&&x.k[0]&&x.k[0].t=='Δ')});i++}}
  const o=[];g.forEach((x,i)=>{if(i&&x.ok&&g[i-1].ok&&!(x.k[0].n=='mn'))o.push(dot);o.push(...x.k)});e.k=o};
 walk(root);const out=e=>e.t!==undefined?e.t:e.n=='#'?e.k.map(out).join(''):`<${e.n}${e.a}>${e.k.map(out).join('')}</${e.n}>`;return out(root)};
const normMath=h=>h.replace(/<mtext mathvariant="normal">([^<]*)<\/mtext>/g,'<mi mathvariant="normal">$1</mi>').replace(/<mo>([A-Za-zÁ-ÿ]{2,})<\/mo>(?=<\/msub>)/g,'<mi mathvariant="normal">$1</mi>').replace(/(<mo[^>]*form="prefix"[^>]*>[^<]*<\/mo>)?<mspace width="0\.167em"><\/mspace>(?!<mi>%<\/mi>|<mo[^>]*>\]<\/mo>)/g,(m,p)=>p?m:'<mo class="mo-r">·</mo>').replace(/<(mi|mtext)( mathvariant="normal")?>(sen|sin|cos|tan|tg|cot|sec|csc|log|ln|arcsen|arccos|arctan|asin|acos|atan)<\/\1>/g,'<mi class="mo-f">$3</mi>');
const tintMath=h=>h.replace(/<mo(\s[^>]*)?>([^<]*)<\/mo>/g,(m,at,t)=>{if(at&&/class=/.test(at))return m;const s=t.trim(),c=/^[=+−\-×÷·⋅*±\/≤≥≈≠]$/.test(s)?'mo-r':/^[()\[\]|∣]$/.test(s)?'mo-b':FNRE.test(s)?'mo-f':'';return c?`<mo${at||''} class="${c}">${/^[×⋅*]$/.test(s)?'·':t}</mo>`:m});
const fixM=h=>h.replace(/<math[\s\S]*?<\/math>/g,m=>tintMath(dotMath(normMath(m)))).replace(/([xy])\u0304/g,'<span class="xb">$1\u0304</span>');
/* Materia actual (se elige en Mi carrera) */
const curId=()=>S.cur&&SUBJ()[S.cur]?S.cur:D.career.current;
const hexRGB=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.substr(i,2),16)).join(',')};
const ORD=['','Primer','Segundo','Tercer','Cuarto','Quinto','Sexto','Séptimo','Octavo','Noveno','Décimo'];
const semTxt=k=>{const m=D.career.semesters.find(x=>x.items.includes(k));return m?`${ORD[m.n]||m.n+'.º'} semestre`:''};
/* Colores de los números de semestre (sin rosado, violeta ni amarillo) */
const SEMC=['#2f9cf4','#22c55e','#f97316','#ef4444','#14b8a6','#22d3ee','#c58a5a','#84cc16','#38bdf8'];
/* Colores de las pastillas de materias (sin rosado ni amarillo) */
const PIL=['#1d6fe0','#16a34a','#ea580c','#dc2626','#0d9488','#8b5e3c'];
/* Colores por tema del Formulario (sin rosado ni amarillo): cada tema (Tema 1, Tema 2…) tiene el suyo */
const CATC=['#1d6fe0','#16a34a','#ea580c','#dc2626','#0d9488','#8b5e3c','#7c3aed','#0891b2','#65a30d','#4f46e5','#475569'];
const catC=f=>{const i=[...new Set(D.formulas.filter(x=>x.subject==f.subject).map(x=>x.cat))].indexOf(f.cat);return CATC[(i<0?0:i)%CATC.length]};
const nf=()=>'<div class="empty">No encontrado. <a href="#/inicio"><b>Volver al inicio</b></a></div>';

/* ===== Almacenamiento local (IndexedDB): favoritos, progreso y archivos de la biblioteca ===== */
const db=new Promise((ok,ko)=>{const r=indexedDB.open('ii-upds',1);
 r.onupgradeneeded=()=>{r.result.createObjectStore('kv');r.result.createObjectStore('files',{keyPath:'id',autoIncrement:true})};
 r.onsuccess=()=>ok(r.result);r.onerror=ko});
const tx=async(s,m,f)=>{const d=await db;return new Promise((ok,ko)=>{const t=d.transaction(s,m),q=f(t.objectStore(s));t.oncomplete=()=>ok(q&&q.result);t.onerror=ko})};
const kvGet=k=>tx('kv','readonly',s=>s.get(k)),kvSet=(k,v)=>tx('kv','readwrite',s=>s.put(v,k));

/* ===== Estado y datos (los contenidos viven en /data/*.json) ===== */
const UO=new Set();const UOPEN=()=>[...UO];/* solo en memoria: se conserva al navegar, se reinicia al cerrar o actualizar */
document.addEventListener('toggle',e=>{const d=e.target;if(!d||!d.matches||!d.matches('details.unit[data-k]'))return;const k=d.dataset.k;d.open?UO.add(k):UO.delete(k)},true);
let D={},S={curh:[],nord:[],last:{},favs:[],done:[],misf:[],cal:[],cur:null,notas:{},est:{},sc:{ok:0,bad:0},bk:{}},tab='c',cat='pdf',fsub='estadistica';
const save=()=>{kvSet('favs',S.favs);kvSet('done',S.done);kvSet('sc',S.sc)};
/* Carga bajo demanda: el contenido de cada materia se descarga solo cuando se necesita (al abrirla o al buscar) */
const subFetch={};
const ensureSub=async sid=>{const s=D.career&&D.career.subjects[sid];if(!s||!s.data||D.sub[sid])return;
 try{D.sub[sid]=await(subFetch[sid]||(subFetch[sid]=fetch(`${s.data}.json`).then(r=>{if(!r.ok)throw new Error('http');return r.json()})))}catch(e){delete subFetch[sid]}};
const ensureAll=()=>Promise.all(Object.keys(D.career.subjects).map(ensureSub));
const topics=sid=>(D.sub[sid]?.units||[]).flatMap(u=>u.topics.map((t,i)=>({id:`u${u.n}t${i+1}`,t,u,i:i+1,sid})));
const SUBJ=()=>D.career.subjects;

/* ===== Componentes ===== */
const row=(h,i,t,s,c)=>`<a class="row card" href="${h}" style="--c:${c}"><span class="bd">${ic(i,18)}</span><span>${esc(t)}<br><small>${s}</small></span>${ic('chevR',16)}</a>`;
const mx=f=>`<span class="fm2 fit"><span class="mw">${f.mathml}</span></span>`;
// (tintMath y normMath ahora viven arriba, junto a fixM)
const fcard=f=>`<a class="fc" href="#/calc/${f.id}" style="--c:${catC(f)}"><span class="bd">${ic(f.icon||'sigma',18)}</span><span class="ft"><b>${f.name}${f.custom?' <i class="mine">propia</i>':''}</b>${f.mathml?mx(f):`<code>${f.tex}</code>`}</span>${ic('chevR',16)}</a>`;

/* ===== Dato del día (glosario de la materia actual; cambia al actualizar la app) y Dato técnico (glosario general) ===== */
let DIA={},DT={h:[],i:-1},DTL=null;
function diaPick(sid){
 if(DIA[sid])return DIA[sid];
 const c=(D.sub[sid]&&D.sub[sid].content)||{},pool=[];
 for(const tid in c)(c[tid].glos||[]).forEach(g=>pool.push({t:g.t,p:g.p,tid}));
 let r;
 if(pool.length){const x=pool[Math.floor(Math.random()*pool.length)];r={t:x.t,p:/^[a-záéíóúñ]/.test(x.p)?x.p[0].toUpperCase()+x.p.slice(1):x.p,href:`#/tema/${sid}/${x.tid}`}}
 else{const k=D.career.datos,d=k[Math.floor(Math.random()*k.length)];r={t:d.t,p:d.p,href:`#/materia/${sid}`}}
 return DIA[sid]=r}
function dtList(){if(!DTL&&GL)DTL=GL.secciones.flatMap(s=>s.items.map(x=>({n:s.n,g:s.t,t:x[0],p:x[1]})));return DTL||[]}
function dtCur(){const L=dtList();if(!L.length)return null;if(DT.i<0){DT.h=[Math.floor(Math.random()*L.length)];DT.i=0}return L[DT.h[DT.i]]}
function dtMove(dir){
 const L=dtList();if(!L.length)return;
 if(dir>0){if(DT.i<DT.h.length-1)DT.i++;else{let r,t=0;do{r=Math.floor(Math.random()*L.length)}while(r==DT.h[DT.i]&&++t<5);DT.h.push(r);DT.i++}}
 else if(DT.i>0)DT.i--;
 const e=document.getElementById('dtec');if(e)dtFill(e)}
function dtInner(){
 const x=dtCur();
 if(!x)return`<div class="dh"><span class="bd w">${ic('clipcheck',22)}</span><b>DATO TÉCNICO</b></div><div class="db"><p>Cargando glosario…</p></div>`;
 return`<div class="dh"><span class="bd w">${ic('clipcheck',22)}</span><b class="dgt">${esc(x.g)}</b><span class="dnav"><button data-act="dtp" aria-label="Anterior"${DT.i>0?'':' disabled'}>${ic('chevL',18)}</button><button data-act="dtn" aria-label="Siguiente">${ic('chevR',18)}</button></span></div><div class="db"><strong><i class=\"dot\"></i>${esc(x.t)}</strong><p>${esc(x.p)}</p></div>`}
function dtFill(e){const x=dtCur();if(x)e.style.setProperty('--g',gcol(x.n));e.innerHTML=dtInner()}
const dtHTML=()=>{
 if(!GL)loadGlos().then(()=>{const e=document.getElementById('dtec');if(e)dtFill(e)});
 const x=dtCur();return`<div class="dato dtec" id="dtec" data-act="dtgo" style="--g:${x?gcol(x.n):'#336B75'}">${dtInner()}</div>`};

/* ===== Pantallas ===== */
function home(){
 const cur=curId(),s=SUBJ()[cur],T=topics(cur),d=S.done.filter(x=>x.startsWith(cur+'/')).length,p=T.length?Math.round(d/T.length*100):0;
 const dt=diaPick(cur),stand=matchMedia('(display-mode: standalone)').matches;
 const favs=S.favs.map(f=>{const[sid,tid]=f.split('/'),t=topics(sid).find(x=>x.id==tid);return t?`<a class="row" href="#/tema/${f}">${ic('bookmark',16)}<span>${esc(t.t)}</span>${ic('chevR',16)}</a>`:''}).join('');
 const tl=(h,c,hz,i,t,sb)=>`<a class="acc" href="${h}" style="--c:${c};--haz:${hz}"><span class="bd">${ic(i,22)}</span><span class="at"><b>${t}</b><small>${sb}</small></span></a>`;
 return `<div class="search"><a href="#/buscar">${ic('search')}<span>Buscar materia, tema, fórmula…</span></a>${stand?'':`<button data-act="inst">${ic('download',16)} Instalar</button>`}</div>
 <div class="card cur curm" style="--c:var(--tq)"><a class="curh" href="#/materia/${cur}"><div class="r"><span><b>${s.name}</b> <small>· ${semTxt(cur)}</small></span>${ic('chevR',18)}</div><div class="bar"><i style="width:${p}%"></i></div></a>
 <div class="curdv"><span>Datos de asignatura</span><a class="pillb" href="${dt.href}">Más información ${ic('arrow',14)}</a></div>
 <div class="curd"><strong><i class="dot"></i>${dt.t}</strong><p>${dt.p}</p></div></div>
 ${dtHTML()}
 <h2 class="acch">${ic('grid',20)} ACCESOS DIRECTOS</h2>
 <div class="accs">${tl('#/carrera','#8b5e3c','185,28,40','cap','Mi carrera','Materias por semestre')}<a class="acc" href="#/inicio" data-act="calwin" style="--c:#1686c9;--haz:42,160,240"><span class="bd">${ic('cal',22)}</span><span class="at"><b>Calendario</b><small>Exámenes y trabajos</small></span></a>${tl('#/biblioteca','#e67e00','255,122,0','lib','Biblioteca','PDF y apuntes')}<a class="acc" href="#/inicio" data-act="calcdir" style="--c:#336B75;--haz:51,107,117"><span class="bd">${ic('calc',22)}</span><span class="at"><b>Calculadora</b><small>Científica</small></span></a></div>
 ${favs?`<h2>Favoritos</h2><div class="card">${favs}</div>`:''}
 ${chartNotas()}${bkHTML()}`}

/* Estado y nota de cada materia: lo que marques o escribas se guarda en este dispositivo */
const ESTS=[['aprobada','Aprobada'],['curso','En curso'],['pendiente','Pendiente']];
const estOf=k=>notaOf(k)!=null?'aprobada':(k==curId()?'curso':'pendiente');
/* Privacidad: las notas se leen SOLO de la memoria de este dispositivo (nunca de career.json) */
const notaOf=k=>S.notas[k]!==undefined?S.notas[k]:null;
const prom=ks=>{const v=ks.map(notaOf).filter(x=>x!=null&&!isNaN(x));return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
const fp=n=>n==null?'---':(+n.toFixed(1)).toLocaleString('es',{maximumFractionDigits:1});
const gpText=all=>{const n=all.filter(k=>notaOf(k)!=null).length,a=all.filter(k=>estOf(k)=='aprobada').length;return `${n} ${n==1?'materia':'materias'} con nota · ${a} ${a==1?'aprobada':'aprobadas'}`};
let SEL=null,TAP={k:null,t:0},CAMF=null,PVU=null;const OPEN=new Set();let openInit=false;
/* Actualiza los promedios en pantalla sin volver a dibujar todo (así no se pierde el cursor al escribir) */
const refreshAvg=()=>{D.career.semesters.forEach(sm=>{const el=document.querySelector(`details.sem[data-n="${sm.n}"] .avg b`);if(el)el.textContent=fp(prom(sm.items))});
 const all=Object.keys(SUBJ()),g=$('.gpn');if(g)g.textContent=fp(prom(all))};
/* Gráfico de notas (solo las que esta persona escribió en este dispositivo). Meta: promedio 90 */
function chartNotas(){
 const G=[];D.career.semesters.forEach(sm=>{const oi=k=>(S.nord||[]).indexOf(k),p=sm.items.map(k=>({k,v:notaOf(k)})).filter(x=>x.v!=null&&!isNaN(x.v)).sort((x,y)=>oi(x.k)-oi(y.k));if(p.length)G.push({n:sm.n,p})});
 const n=G.reduce((t,g)=>t+g.p.length,0);
 const head=`<div class="nth"><div class="ntt"><b>Evolución de notas</b><small>INGENIERÍA INDUSTRIAL</small></div><div class="ntp"><i>Prom. General</i><span class="ntc" aria-label="Promedio general">${fp(prom(Object.keys(SUBJ())))}</span></div></div>`;
 const foot=`<div class="ntf"><span class="ntl"><span><i style="background:#336B75"></i>Sobre 90</span><span><i style="background:#9b1c28"></i>Bajo 90</span></span><span class="ntm"><i></i>Meta 90</span></div>`;
 if(!n)return `<div class="ntcard">${head}<p class="ntempty">Escribe tus notas en cada materia y aquí verás cómo van.</p>${foot}</div>`;
 const vs=G.flatMap(g=>g.p.map(x=>x.v)),lo=Math.min(80,Math.floor(Math.min(...vs)/10)*10),hi=100;
 const Y=v=>118-(Math.min(hi,v)-lo)*104/(hi-lo),slots=n+G.length-1,st=280/slots;
 let s=0,pts=[],seps='',labs='';
 G.forEach((g,gi)=>{
  if(gi){const x=(30+st*(s+.5)).toFixed(1);seps+=`<line x1="${x}" y1="14" x2="${x}" y2="118" stroke="#d1d5db" stroke-dasharray="3 4"/>`;s++}
  const xs=[];g.p.forEach(x=>{const cx=30+st*(s+.5);xs.push(cx);pts.push({k:x.k,v:x.v,cx,cy:Y(x.v)});s++});
  labs+=`<text x="${((xs[0]+xs[xs.length-1])/2).toFixed(1)}" y="146" text-anchor="middle" fill="#6b7280">${g.n}.º sem</text>`});
 const ticks=[...new Set([lo,90,100])].map(t=>`<text x="24" y="${(Y(t)+4).toFixed(1)}" text-anchor="end" fill="#6b7280">${t}</text>`).join('');
 const line=pts.map(p=>`${p.cx.toFixed(1)},${p.cy.toFixed(1)}`).join(' ');
 const dots=pts.map(p=>{const ok=p.v>=90,c=ok?'#336B75':'#9b1c28',ly=ok?p.cy-9:p.cy+17;
  return `<g data-act="gpt" data-k="${p.k}" data-v="${p.v}"><circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="12" fill="transparent"/><circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="4.5" fill="${c}" stroke="#fff" stroke-width="2"/><text x="${p.cx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" fill="${ok?'#374151':'#9b1c28'}">${fp(p.v)}</text></g>`}).join('');
 const y90=Y(90).toFixed(1);
 return `<div class="ntcard">${head}<svg class="ntsvg" viewBox="0 -8 320 160" role="img" aria-label="Gráfico de tus notas por materia con la meta de 90"><rect x="30" y="14" width="280" height="${(Y(90)-14).toFixed(1)}" fill="#336B75" fill-opacity=".08"/><line x1="30" y1="118" x2="310" y2="118" stroke="#d1d5db"/><line x1="30" y1="14" x2="310" y2="14" stroke="#e5e7eb"/>${seps}<line x1="30" y1="${y90}" x2="310" y2="${y90}" stroke="#8b5e3c" stroke-width="1.5" stroke-dasharray="5 4"/>${ticks}<polyline class="ntln" points="${line}" fill="none" stroke="#111" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${dots}${labs}</svg>${foot}</div>`}
function carrera(){
 openInit=true;
 const all=Object.keys(SUBJ());
 return `<div class="chead"><h1>Ingeniería Industrial</h1><div class="gpm" title="${gpText(all)}"><i>general</i><b class="gpn">${fp(prom(all))}</b></div></div>`+D.career.semesters.map(sm=>`<details class="card sem ${sm.items.includes(curId())?'hascur':''}" data-n="${sm.n}" ${OPEN.has(sm.n)?'open':''}><summary><span class="num" style="color:${SEMC[(sm.n-1)%SEMC.length]}">${sm.n}</span>${ORD[sm.n]||sm.n+'.º'} Semestre<span class="avg"><i>PROM.</i><b>${fp(prom(sm.items))}</b></span><span class="cv">${ic('chevR',20)}</span></summary>${
  sm.items.map(k=>{const s=SUBJ()[k],on=k==curId(),sel=k==(SEL??curId()),e=estOf(k),n=notaOf(k);return `<div class="srow ${sel?'act':''}" data-act="setsel" data-k="${k}" data-e="${e}" style="--c:${s.color}"><div class="srt"><span class="row"><span class="sn" data-act="setsel" data-k="${k}"><i class="ok" aria-label="Aprobada">✓</i><i class="sd" aria-hidden="true"></i><span class="nm">${s.name}</span></span><a class="go ${on?'r':'g'}" href="#/materia/${k}" aria-label="Abrir temario de ${s.name}">${ic('chevR',16)}</a></span><button class="cbtn ${on?'on':''}" data-act="setcur" data-k="${k}">${on?'✓ Actual':'Usar'}</button></div><div class="srm"><span class="nw"><span class="nac" data-k="${k}" hidden><button class="ns" data-act="nsave" data-k="${k}" aria-label="Guardar nota">✓</button><button class="nc" data-act="ncancel" data-k="${k}" aria-label="Cancelar">✕</button></span><input class="nota" type="number" inputmode="decimal" min="0" max="100" step="any" placeholder="---" value="${n??''}" data-k="${k}" data-orig="${n??''}" aria-label="Nota de ${s.name}"></span></div></div>`}).join('')}</details>`).join('')}

function materia(sid){
 const s=SUBJ()[sid],d=D.sub[sid];if(!s)return nf();
 if(!d)return `<div class="thead" style="--c:${s.color}"><div class="r"><p class="eyebrow">${semTxt(sid)}</p><a class="back vb" href="#/carrera">${ic('chevL',18)}<span class="bk">Volver</span></a></div><h1>${s.name}</h1></div><div class="empty">Contenido próximamente.<br><small>Se activa subiendo <code>${sid}.json</code> y agregando <code>"data": "${sid}"</code> a esta materia en career.json.</small></div>`;
 const T=topics(sid),n=S.done.filter(x=>x.startsWith(sid+'/')).length,p=T.length?Math.round(n/T.length*100):0;
 return `<div class="thead sh" style="--c:${s.color}"><div class="r"><p class="eyebrow">${semTxt(sid)}</p><a class="back vb" href="#/carrera">${ic('chevL',18)}<span class="bk">Volver</span></a></div><h1>${s.name}</h1><div class="bar"><i class="${p>=100?'full':''}" style="width:${p}%"></i></div><small class="pgt">${p}% de avance · ${n}/${T.length} temas</small></div>
 <h2>Unidades temáticas</h2>`+d.units.map(u=>`<details class="card unit" data-k="${sid}/${u.n}" style="--c:${PAL[(u.n-1)%10]}"${UOPEN().includes(sid+'/'+u.n)?' open':''}><summary><span class="num">${u.n}</span>${u.title}<span class="ucv" aria-hidden="true">${ic('chevR',16)}</span></summary>${
  u.topics.map((t,i)=>{const id=`u${u.n}t${i+1}`;return `<a class="row" href="#/tema/${sid}/${id}"><span class="idx">${u.n}.${i+1}</span><span>${t}${S.done.includes(sid+'/'+id)?'<i class="tk" aria-label="Estudiado">✓</i>':''}${S.last[sid]==id?'<i class="ldot" aria-label="Último tema visto"></i>':''}</span><span class="go2">${ic('chevR',16)}</span></a>`}).join('')}</details>`).join('')}

function tema(sid,tid){
 const s=SUBJ()[sid],T=topics(sid),k=T.findIndex(x=>x.id==tid);if(k<0)return nf();
 if(S.last[sid]!==tid){S.last[sid]=tid;kvSet('last',S.last)}
 const t=T[k],c=D.sub[sid].content?.[tid]||{},key=`${sid}/${tid}`,fav=S.favs.includes(key),dn=S.done.includes(key);
 if(tab=='g')tab='c';const tabs=[['c','Contenido','book'],['f','Fórmulas','sigma']],TC={c:'#9b1c2e',f:'#2b7f8c'};
 const lst=a=>`<ul class="chk">${a.map(i=>`<li>${i}</li>`).join('')}</ul>`,emp=m=>`<div class="empty">${m}</div>`;
 let p;
 if(tab=='c'){const secs=c.sections||[];
  p=secs.length?secs.map(x=>`<section class="sec">${x.h?`<h3${secP(x.h)?` class="hs hs-${secP(x.h).n}"`:''}>${secH(x.h)}</h3>`:''}${x.p?`<p>${x.p}</p>`:''}${x.html||''}${x.l?lst(x.l):''}</section>`).join('')
  :emp(`Plantilla lista. Agrega el contenido en <code>${sid}.json</code> → <code>content.${tid}</code>.`);
  p+=`<button class="btn ghost ${dn?'done':''}" data-act="done" data-k="${key}">${dn?'✓ Estudiado':'Marcar como estudiado'}</button>`}
 if(tab=='f'){const bar=`<div class="fbar"><p class="tabnote">Para leer y repasar. Toca <b>la calculadora</b> de cada fórmula para usarla.</p><a class="flink" href="#/formulario/${sid}">Formulario</a><button class="cbk cbk-s" data-act="sci" aria-label="Calculadora científica">${ic('calc',20)}</button></div>`;
  p=c.frm?bar+'<div class="fhd"><span>Nombre</span><span>Fórmula</span></div>'+c.frm.map((h,n)=>h.replace(/(<div class="fn">)([\s\S]*?)(<\/div>)/,`$1$2<button class="cbk cbk-s fcb" data-act="sci" data-fr="${sid}/${tid}:${n}" aria-label="Abrir esta fórmula en la calculadora">${ic('calc',18)}</button>$3`)).join(''):bar+emp('Este tema es conceptual: no tiene fórmulas esenciales.')}
  return `<div class="thead tm" style="--tc:${TC[tab]}"><div class="r"><button class="icb" data-act="fav" data-k="${key}" aria-label="Favorito">${ic('bookmark',20,fav?'#000':'none')}</button><span class="eyebrow">Unidad ${t.u.n}</span><a class="icb vb" href="#/materia/${sid}" aria-label="Volver al índice">${ic('chevL',18)}<span class="bk">Volver</span></a></div>
 <p class="eyebrow un" style="margin-top:10px">${t.u.title}</p><h1>${t.u.n}.${t.i} ${t.t}</h1></div>
 <div class="tabs">${tabs.map(([k,n,i])=>`<button class="tab ${tab==k?'on':''}" data-act="tab" data-t="${k}" style="--tc:${TC[k]}">${ic(i,14)}${n}</button>`).join('')}</div>${p}
 <div class="nav2">${k>0?`<a href="#/tema/${sid}/${T[k-1].id}">${ic('chevL',16)}Anterior</a>`:'<span>Anterior</span>'}<a href="#/materia/${sid}">${ic('list',16)}Índice</a>${k<T.length-1?`<a class="pri" href="#/tema/${sid}/${T[k+1].id}">Siguiente${ic('chevR',16)}</a>`:'<span>Siguiente</span>'}</div>`}

function formulario(a){
 fsub=(a&&SUBJ()[a])?a:curId();const s=SUBJ()[fsub],fs=D.formulas.filter(f=>f.subject==fsub),cats=[...new Set(fs.map(f=>f.cat))];
 const sm=D.career.semesters.find(x=>x.items.includes(fsub))||D.career.semesters[0],pick=x=>x.n==sm.n?fsub:(x.items.find(k=>D.formulas.some(f=>f.subject==k))||x.items[0]);
 return `<div class="fhead"><h1>Formulario</h1><div class="fh-r"><div class="fb"><button class="abk" data-act="addf" aria-label="Agregar fórmula">${ic('plus',26)}</button><small>Agregar</small></div><div class="fb"><button class="vbk" data-act="conv" aria-label="Tabla de conversiones">${ic('swp',26)}</button><small>Conversiones</small></div><div class="fb"><button class="cbk" data-act="sci" aria-label="Calculadora científica">${ic('calc',26)}</button><small>Calculadora</small></div></div></div> <div class="semrow"><span class="fl">Semestre</span><button class="sbtn on semtg" data-act="semtg" aria-label="Elegir semestre" style="--sc:${SEMC[(sm.n-1)%SEMC.length]}">${sm.n}<svg class="ic" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button></div><div class="sems" id="semList" hidden>${D.career.semesters.map(x=>`<a class="sbtn ${x.n==sm.n?'on':''}" href="#/formulario/${pick(x)}" style="--sc:${SEMC[(x.n-1)%SEMC.length]}">${x.n}</a>`).join('')}</div>
 <div class="pills">${(()=>{const cu=curId(),H=S.curh||[],rk=k=>k==cu?-1:(H.indexOf(k)<0?1e6:H.indexOf(k));return sm.items.map((k,i)=>({k,i})).filter(({k})=>{const nm=SUBJ()[k].name||SUBJ()[k].short||'',tx=/ética|etica|metodolog|inglés|ingles/i.test(nm);return sm.n>=3||k==fsub||!tx}).sort((x,y)=>rk(x.k)-rk(y.k)||x.i-y.i)})().map(({k,i})=>`<a class="pl ${k==fsub?'on':''}" href="#/formulario/${k}" style="--c:${PIL[i%PIL.length]}">${k==curId()?'<i class="pdot" aria-label="Materia en uso"></i>':''}${SUBJ()[k].short}</a>`).join('')}</div>
 ${fs.length?cats.map(c=>`<h3 class="th" style="--c:${catC(fs.find(f=>f.cat==c))}">${c}</h3><div class="grid2">${fs.filter(f=>f.cat==c).map(fcard).join('')}</div>`).join(''):`<div class="empty">${s.name}: fórmulas próximamente.</div>`}`}

const DZ={"nprop":{"v":[["n0","Tamaño de muestra n₀","n0 = Z^2*p*(1-p)/e^2"],["Z","Valor Z (1,96 para 95 %)","Z = ±e*sqrt(n0/(p*(1-p)))"],["e","Error máximo e","e = ±Z*sqrt(p*(1 - p)/n0)"]]},"zeta":{"v":[["z","Puntaje z","z = (x-xbar)/s"],["x","Dato x","x = xbar + s*z"],["xb","Media x̄","xbar = x - s*z"],["s","Desviación estándar s","s = (x - xbar)/z"]]},"frel":{"v":[["fr","Frecuencia relativa fr","fr = f/n"],["f","Frecuencia absoluta f","f = fr*n"],["n","Total de datos n","n = f/fr"]]},"facum":{"v":[["Fi","Acumulada Fᵢ","F_i = F_ant+f"],["Fa","Acumulada anterior F₍ᵢ₋₁₎","F_ant = F_i - f"],["f","Frecuencia fᵢ","f = F_i - F_ant"]]},"marca":{"v":[["xi","Marca de clase xᵢ","x_i = (L_i+L_s)/2"],["Li","Límite inferior Lᵢ","L_i = -L_s + 2*x_i"],["Ls","Límite superior Lₛ","L_s = -L_i + 2*x_i"]]},"rango":{"v":[["R","Rango R","R = x_max-x_min"],["xmax","Dato mayor x_máx","x_max = R + x_min"],["xmin","Dato menor x_mín","x_min = x_max - R"]]},"sturges":{"v":[["k","Número de intervalos k","k = 1+3.322*log(n)"],["n","Total de datos n","n = 10^((k-1)/3.322)"]]},"amplitud":{"v":[["A","Amplitud A","A = R/k"],["R","Rango R","R = A*k"],["k","Número de intervalos k","k = R/A"]]},"medianaagr":{"v":[["Me","Mediana Me","Me = L_i+((n/2-F_ant)/f_i)*A"],["Li","Límite inferior Lᵢ","L_i = (A*F_ant + Me*f_i - A*n/2)/f_i"],["n","Total de datos n","n = 2*(A*F_ant + Me*f_i - L_i*f_i)/A"],["Fa","Acumulada anterior F₍ᵢ₋₁₎","F_ant = (L_i*f_i + A*n/2 - Me*f_i)/A"],["fi","Frecuencia fᵢ","f_i = A*(-n + 2*F_ant)/(2*(L_i - Me))"],["A","Amplitud A","A = 2*f_i*(L_i - Me)/(-n + 2*F_ant)"]]},"modaagr":{"v":[["Mo","Moda Mo","Mo = L_i+(d1/(d1+d2))*A"],["Li","Límite inferior Lᵢ","L_i = (Mo*d1 + Mo*d2 - A*d1)/(d1 + d2)"],["d1","Diferencia d₁","d1 = d2*(Mo - L_i)/(A + L_i - Mo)"],["d2","Diferencia d₂","d2 = d1*(Mo - A - L_i)/(L_i - Mo)"],["A","Amplitud A","A = -(L_i - Mo)*(d1 + d2)/d1"]]},"cuantilagr":{"v":[["Ck","Cuantil Cₖ","C_k = L_i+((k*n/m-F_ant)/f_i)*A"],["Li","Límite inferior Lᵢ","L_i = C_k + A*F_ant/f_i - A*k*n/(f_i*m)"],["k","Orden k","k = m*(A*F_ant + f_i*(C_k - L_i))/(A*n)"],["n","Total de datos n","n = m*(A*F_ant + f_i*(C_k - L_i))/(A*k)"],["m","m (4, 10 o 100)","m = A*k*n/(A*F_ant + C_k*f_i - L_i*f_i)"],["Fa","Acumulada anterior F₍ᵢ₋₁₎","F_ant = (A*k*n + f_i*m*(L_i - C_k))/(A*m)"],["fi","Frecuencia fᵢ","f_i = A*(k*n - F_ant*m)/(m*(C_k - L_i))"],["A","Amplitud A","A = f_i*m*(L_i - C_k)/(F_ant*m - k*n)"]]},"cv":{"v":[["CV","Coeficiente de variación CV (%)","CV = s/xbar*100"],["s","Desviación estándar s","s = CV*xbar/100"],["xb","Media x̄","xbar = 100*s/CV"]]},"ric":{"v":[["RIC","Rango intercuartílico RIC","RIC = q3-q1"],["q3","Tercer cuartil Q₃","q3 = RIC + q1"],["q1","Primer cuartil Q₁","q1 = q3 - RIC"]]},"ap2":{"v":[["AP2","Asimetría AP₂","AP2 = 3*(xbar-Me)/s"],["xb","Media x̄","xbar = Me + AP2*s/3"],["Me","Mediana Me","Me = xbar - AP2*s/3"],["s","Desviación estándar s","s = 3*(xbar - Me)/AP2"]]},"intercepto":{"v":[["a","Intercepto a","a = ybar-b*xbar"],["yb","Media de Y (ȳ)","ybar = a + b*xbar"],["b","Pendiente b","b = (ybar - a)/xbar"],["xb","Media de X (x̄)","xbar = (ybar - a)/b"]]},"recta":{"v":[["yh","Valor estimado ŷ","y_est = a+b*x"],["a","Intercepto a","a = y_est - b*x"],["b","Pendiente b","b = (y_est - a)/x"],["x","Valor de X","x = (y_est - a)/b"]]},"indice":{"v":[["It","Índice Iₜ","I_t = P_t/P0*100"],["Pt","Precio actual Pₜ","P_t = I_t*P0/100"],["P0","Precio base P₀","P0 = 100*P_t/I_t"]]},"varpct":{"v":[["dp","Variación Δ% ","Δ_pct = (I_t-I_ant)/I_ant*100"],["It","Índice Iₜ","I_t = I_ant + I_ant*Δ_pct/100"],["Ia","Índice anterior Iₜ₋₁","I_ant = 100*I_t/(100 + Δ_pct)"]]},"eemedia":{"v":[["ee","Error estándar σₓ̄","EE = σ/sqrt(n)"],["sg","Desviación σ","σ = EE*sqrt(n)"],["n","Tamaño n","n = σ^2/EE^2"]]},"tstat":{"v":[["t","Estadístico t","t = (xbar-μ_0)/(s/sqrt(n))"],["xb","Media muestral x̄","xbar = μ_0 + s*t/sqrt(n)"],["mu0","Media hipotética μ₀","μ_0 = xbar - s*t/sqrt(n)"],["s","Desviación s","s = sqrt(n)*(xbar - μ_0)/t"],["n","Tamaño n","n = s^2*t^2/(μ_0 - xbar)^2"]]},"f1-velocidad-media":{"v":[["v","Velocidad media v","v = Δx/Δt"],["dx","Desplazamiento Δx","Δx = Δt*v"],["dt","Tiempo Δt","Δt = Δx/v"]]},"f1-aceleracion-media":{"v":[["a","Aceleración media a","a = (v_f-v_i)/Δt"],["vf","Velocidad final v_f","v_f = v_i + a*Δt"],["vi","Velocidad inicial vᵢ","v_i = v_f - a*Δt"],["dt","Tiempo Δt","Δt = (v_f - v_i)/a"]]},"f1-mruv-velocidad-en-funcion-de":{"v":[["v","Velocidad final v","v = v0+a*t"],["v0","Velocidad inicial v₀","v0 = v - a*t"],["a","Aceleración a","a = (v - v0)/t"],["t","Tiempo t","t = (v - v0)/a"]]},"f1-mruv-posicion-en-funcion-del":{"v":[["x","Posición x","x = x0+v0*t+a*t^2/2"],["x0","Posición inicial x₀","x0 = x - t*v0 - a*t^2/2"],["v0","Velocidad inicial v₀","v0 = (x - x0 - a*t^2/2)/t"],["t","Tiempo t","t = -v0/a ± sqrt(v0^2 - 2*a*x0 + 2*a*x)/a"],["a","Aceleración a","a = 2*(x - x0 - t*v0)/t^2"]]},"f1-mruv-velocidad-sin-conocer-e":{"v":[["v","Velocidad final v","v = ±sqrt(v0^2 + 2*a*Δx)"],["v0","Velocidad inicial v₀","v0 = ±sqrt(v^2 - 2*a*Δx)"],["a","Aceleración a","a = (v^2 - v0^2)/(2*Δx)"],["dx","Desplazamiento Δx","Δx = (v^2 - v0^2)/(2*a)"]]},"f1-alcance-en-movimiento-parabo":{"v":[["R","Alcance R","R = v0^2*sin(2*θ)/g"],["v0","Velocidad inicial v₀","v0 = ±sqrt(R*g/sin(2*θ))"],["th","Ángulo θ (grados)","θ = asin(R*g/v0^2)/2"],["g","Gravedad g","g = v0^2*sin(2*θ)/R"]],"g":["th"]},"f1-aceleracion-centripeta-mcu":{"v":[["ac","Aceleración centrípeta a_c","a_c = v^2/r"],["v","Velocidad v","v = ±sqrt(a_c*r)"],["r","Radio r","r = v^2/a_c"]]},"f1-peso-de-un-cuerpo":{"v":[["W","Peso W","W = m*g"],["m","Masa m","m = W/g"],["g","Gravedad g","g = W/m"]]},"f1-segunda-ley-de-newton":{"v":[["a","Aceleración a","a = F/m"],["F","Fuerza neta ΣF","F = a*m"],["m","Masa m","m = F/a"]]},"f1-fuerza-de-friccion":{"v":[["f","Fuerza de fricción f","f = μ*N"],["mu","Coeficiente μ","μ = f/N"],["N","Fuerza normal N","N = f/μ"]]},"f1-ley-de-hooke":{"v":[["F","Fuerza F","F = -k*x"],["k","Constante k","k = -F/x"],["x","Elongación x","x = -F/k"]]},"f1-bloque-en-un-plano-inclinado":{"v":[["a","Aceleración a","a = g*(sin(θ)-μ*cos(θ))"],["g","Gravedad g","g = a/(sin(θ)-μ*cos(θ))"],["mu","Coeficiente μₖ","μ = -a/(g*cos(θ)) + tan(θ)"]],"g":["th"]},"f1-momento-de-una-fuerza-torque":{"v":[["tau","Torque τ","τ = F*d"],["F","Fuerza F","F = τ/d"],["d","Brazo d⊥","d = τ/F"]]},"f1-trabajo-mecanico":{"v":[["W","Trabajo W","W = F*d*cos(θ)"],["F","Fuerza F","F = W/(d*cos(θ))"],["d","Distancia d","d = W/(F*cos(θ))"],["th","Ángulo θ (grados)","θ = acos(W/(F*d))"]],"g":["th"]},"f1-energia-cinetica":{"v":[["K","Energía cinética K","K = m*v^2/2"],["m","Masa m","m = 2*K/v^2"],["v","Velocidad v","v = ±sqrt(2*K/m)"]]},"f1-energia-potencial-gravitator":{"v":[["U","Energía potencial U","U = m*g*h"],["m","Masa m","m = U/(g*h)"],["g","Gravedad g","g = U/(h*m)"],["h","Altura h","h = U/(g*m)"]]},"f1-potencia-mecanica":{"v":[["P","Potencia P","P = W/t"],["W","Trabajo W","W = P*t"],["t","Tiempo t","t = W/P"]]},"f1-rendimiento-o-eficiencia":{"v":[["eta","Eficiencia η (%)","η = P_u/P_e*100"],["Pu","Potencia útil","P_u = P_e*η/100"],["Pe","Potencia de entrada","P_e = 100*P_u/η"]]},"f1-impulso-y-cantidad-de-movimi":{"v":[["F","Fuerza F","F = m*(v_f-v_i)/Δt"],["m","Masa m","m = F*Δt/(v_f - v_i)"],["vf","Velocidad final v_f","v_f = v_i + F*Δt/m"],["vi","Velocidad inicial vᵢ","v_i = v_f - F*Δt/m"],["dt","Tiempo Δt","Δt = m*(v_f - v_i)/F"]]},"f1-choque-perfectamente-inelast":{"v":[["vf","Velocidad final v_f","v_f = (m1*v1+m2*v2)/(m1+m2)"],["m1","Masa m₁","m1 = m2*(v_f - v2)/(v1 - v_f)"],["v1","Velocidad v₁","v1 = (m1*v_f + m2*v_f - m2*v2)/m1"],["m2","Masa m₂","m2 = m1*(v_f - v1)/(v2 - v_f)"],["v2","Velocidad v₂","v2 = (m1*v_f + m2*v_f - m1*v1)/m2"]]},"f1-densidad":{"v":[["rho","Densidad ρ","ρ = m/V"],["m","Masa m","m = V*ρ"],["V","Volumen V","V = m/ρ"]]},"f1-presion":{"v":[["P","Presión P","P = F/A"],["F","Fuerza F","F = A*P"],["A","Área A","A = F/P"]]},"f1-presion-hidrostatica":{"v":[["P","Presión P","P = P0+ρ*g*h"],["P0","Presión P₀","P0 = P - g*h*ρ"],["rho","Densidad ρ","ρ = (P - P0)/(g*h)"],["g","Gravedad g","g = (P - P0)/(h*ρ)"],["h","Profundidad h","h = (P - P0)/(g*ρ)"]]},"f1-principio-de-arquimedes-empu":{"v":[["E","Empuje E","E = ρ*g*V"],["rho","Densidad del fluido ρ","ρ = E/(V*g)"],["g","Gravedad g","g = E/(V*ρ)"],["V","Volumen sumergido V","V = E/(g*ρ)"]]},"f1-resultante-de-dos-vectores-l":{"v":[["R","Resultante R","R = sqrt(A^2+B^2+2*A*B*cos(θ))"],["A","Vector A","A = -B*cos(θ) ± sqrt(R^2 - B^2*sin(θ)^2)"],["B","Vector B","B = -A*cos(θ) ± sqrt(R^2 - A^2*sin(θ)^2)"],["th","Ángulo θ (grados)","θ = acos((R^2 - A^2 - B^2)/(2*A*B))"]],"g":["th"]},"f2-coulomb":{"v":[["F","Fuerza F","F = k*q1*q2/r^2"],["k","Constante k","k = F*r^2/(q1*q2)"],["q1","Carga q₁","q1 = F*r^2/(k*q2)"],["q2","Carga q₂","q2 = F*r^2/(k*q1)"],["r","Distancia r","r = ±sqrt(k*q1*q2/F)"]]},"f2-campoE":{"v":[["E","Campo eléctrico E","E = k*Q/r^2"],["k","Constante k","k = E*r^2/Q"],["Q","Carga Q","Q = E*r^2/k"],["r","Distancia r","r = ±sqrt(Q*k/E)"]]},"f2-potencialV":{"v":[["V","Potencial V","V = k*Q/r"],["k","Constante k","k = V*r/Q"],["Q","Carga Q","Q = V*r/k"],["r","Distancia r","r = Q*k/V"]]},"f2-trabajoE":{"v":[["W","Trabajo W","W = q*V"],["q","Carga q","q = W/V"],["V","Voltaje V","V = W/q"]]},"f2-corriente":{"v":[["I","Corriente I","I = Q/t"],["Q","Carga Q","Q = I*t"],["t","Tiempo t","t = Q/I"]]},"f2-resistividad":{"v":[["R","Resistencia R","R = ρ*L/A"],["rho","Resistividad ρ","ρ = A*R/L"],["L","Longitud L","L = A*R/ρ"],["A","Área A","A = L*ρ/R"]]},"f2-ohm":{"v":[["V","Voltaje V","V = I*R"],["I","Corriente I","I = V/R"],["R","Resistencia R","R = V/I"]]},"f2-potencia":{"v":[["P","Potencia P","P = V*I"],["V","Voltaje V","V = P/I"],["I","Corriente I","I = P/V"]]},"f2-joule":{"v":[["P","Potencia P","P = I^2*R"],["I","Corriente I","I = ±sqrt(P/R)"],["R","Resistencia R","R = P/I^2"]]},"f2-energiaE":{"v":[["E","Energía E","E = P*t"],["P","Potencia P","P = E/t"],["t","Tiempo t","t = E/P"]]},"f2-serie":{"v":[["Req","Resistencia equivalente R_eq","R_eq = R1+R2"],["R1","Resistencia R₁","R1 = R_eq - R2"],["R2","Resistencia R₂","R2 = R_eq - R1"]],"n":"Para dos resistencias en serie."},"f2-paralelo":{"v":[["Req","Resistencia equivalente R_eq","R_eq = R1*R2/(R1+R2)"],["R1","Resistencia R₁","R1 = R2*R_eq/(R2 - R_eq)"],["R2","Resistencia R₂","R2 = R1*R_eq/(R1 - R_eq)"]],"n":"Para dos resistencias en paralelo."},"f2-omegaT":{"v":[["w","Frecuencia angular ω","ω = 2*pi*f"],["f","Frecuencia f","f = ω/(2*pi)"]]},"f2-rms":{"v":[["Vrms","Valor eficaz V_rms","V_rms = V_max/sqrt(2)"],["Vmax","Valor máximo V_máx","V_max = V_rms*sqrt(2)"]]},"f2-fuerzaCarga":{"v":[["F","Fuerza F","F = q*v*B*sin(θ)"],["q","Carga q","q = F/(B*v*sin(θ))"],["v","Velocidad v","v = F/(B*q*sin(θ))"],["B","Campo B","B = F/(q*v*sin(θ))"],["th","Ángulo θ (grados)","θ = asin(F/(B*q*v))"]],"g":["th"]},"f2-fuerzaCable":{"v":[["F","Fuerza F","F = B*I*L*sin(θ)"],["B","Campo B","B = F/(I*L*sin(θ))"],["I","Corriente I","I = F/(B*L*sin(θ))"],["L","Longitud L","L = F/(B*I*sin(θ))"],["th","Ángulo θ (grados)","θ = asin(F/(B*I*L))"]],"g":["th"]},"f2-Bcable":{"v":[["B","Campo B","B = μ_0*I/(2*pi*r)"],["mu0","Constante μ₀","μ_0 = 2*pi*B*r/I"],["I","Corriente I","I = 2*pi*B*r/μ_0"],["r","Distancia r","r = I*μ_0/(2*pi*B)"]]},"f2-Bsolenoide":{"v":[["B","Campo B","B = μ_0*N/L*I"],["mu0","Constante μ₀","μ_0 = B*L/(I*N)"],["N","Número de vueltas N","N = B*L/(I*μ_0)"],["L","Longitud L","L = I*N*μ_0/B"],["I","Corriente I","I = B*L/(N*μ_0)"]]},"f2-femGen":{"v":[["Emax","FEM máxima ℰ_máx","E_max = N*B*A*ω"],["N","Vueltas N","N = E_max/(A*B*ω)"],["B","Campo B","B = E_max/(A*N*ω)"],["A","Área A","A = E_max/(B*N*ω)"],["w","Frecuencia angular ω","ω = E_max/(A*B*N)"]]},"f2-flujo":{"v":[["Phi","Flujo Φ","Φ = B*A*cos(θ)"],["B","Campo B","B = Φ/(A*cos(θ))"],["A","Área A","A = Φ/(B*cos(θ))"],["th","Ángulo θ (grados)","θ = acos(Φ/(A*B))"]],"g":["th"]},"f2-faraday":{"v":[["emf","FEM ℰ","ε = -N*ΔΦ/Δt"],["N","Vueltas N","N = -Δt*ε/ΔΦ"],["dPhi","Cambio de flujo ΔΦ","ΔΦ = -Δt*ε/N"],["dt","Tiempo Δt","Δt = -N*ΔΦ/ε"]]},"f2-femMov":{"v":[["emf","FEM ℰ","ε = B*L*v*sin(θ)"],["B","Campo B","B = ε/(L*v*sin(θ))"],["L","Longitud L","L = ε/(B*v*sin(θ))"],["v","Velocidad v","v = ε/(B*L*sin(θ))"],["th","Ángulo θ (grados)","θ = asin(ε/(B*L*v))"]],"g":["th"]},"f2-trafoV":{"v":[["V1","Voltaje V₁","V1 = N1*V2/N2"],["V2","Voltaje V₂","V2 = N2*V1/N1"],["N1","Vueltas N₁","N1 = N2*V1/V2"],["N2","Vueltas N₂","N2 = N1*V2/V1"]]},"f2-trafoI":{"v":[["I1","Corriente I₁","I1 = I2*N2/N1"],["I2","Corriente I₂","I2 = I1*N1/N2"],["N1","Vueltas N₁","N1 = I2*N2/I1"],["N2","Vueltas N₂","N2 = I1*N1/I2"]]},"f2-eficiencia":{"v":[["eta","Eficiencia η (%)","η = P_s/P_e*100"],["Ps","Potencia de salida","P_s = P_e*η/100"],["Pe","Potencia de entrada","P_e = 100*P_s/η"]]},"f2-velSinc":{"v":[["ns","Velocidad síncrona nₛ","n_s = 120*f/p"],["f","Frecuencia f","f = n_s*p/120"],["p","Número de polos p","p = 120*f/n_s"]]},"f2-deslizamiento":{"v":[["s","Deslizamiento s","s = (n_s-n)/n_s"],["ns","Velocidad síncrona nₛ","n_s = n/(1-s)"],["n","Velocidad del rotor n","n = n_s - n_s*s"]]},"fm-primer-grado":{"v":[["a","Coeficiente a","a = -b/x"],["x","Incógnita x","x = -b/a"],["b","Coeficiente b","b = -a*x"]]},"fm-discriminante":{"v":[["D","Discriminante Δ","Δ = b^2-4*a*c"],["a","Coeficiente a","a = (b^2 - Δ)/(4*c)"],["b","Coeficiente b","b = ±sqrt(Δ + 4*a*c)"],["c","Coeficiente c","c = (b^2 - Δ)/(4*a)"]]},"fm-distancia-puntos":{"v":[["d","Distancia d","d = sqrt((x2-x1)^2+(y2-y1)^2)"],["x1","x₁","x1 = x2 ± sqrt(d^2-(y2-y1)^2)"],["y1","y₁","y1 = y2 ± sqrt(d^2-(x2-x1)^2)"],["x2","x₂","x2 = x1 ± sqrt(d^2-(y2-y1)^2)"],["y2","y₂","y2 = y1 ± sqrt(d^2-(x2-x1)^2)"]]},"fm-pendiente-recta":{"v":[["m","Pendiente m","m = (y2-y1)/(x2-x1)"],["y1","y₁","y1 = y2 + m*x1 - m*x2"],["y2","y₂","y2 = y1 + m*x2 - m*x1"],["x1","x₁","x1 = (y1 - y2 + m*x2)/m"],["x2","x₂","x2 = (y2 - y1 + m*x1)/m"]]},"fm-interes-compuesto":{"v":[["M","Monto M","M = C*(1+r/n)^(n*t)"],["C","Capital C","C = M/(1 + r/n)^(n*t)"],["r","Tasa r (ej. 0,05)","r = n*((M/C)^(1/(n*t))-1)"],["t","Tiempo t (años)","t = ln(M/C)/(n*ln(1 + r/n))"]]},"fm-pitagoras":{"v":[["c","Hipotenusa c","c = ±sqrt(a^2 + b^2)"],["a","Cateto a","a = ±sqrt(c^2 - b^2)"],["b","Cateto b","b = ±sqrt(c^2 - a^2)"]]},"fm-ley-cosenos":{"v":[["c","Lado c","c = ±sqrt(a^2 + b^2 - 2*a*b*cos(C))"],["a","Lado a","a = b*cos(C) ± sqrt(c^2 - b^2*sin(C)^2)"],["b","Lado b","b = a*cos(C) ± sqrt(c^2 - a^2*sin(C)^2)"],["C","Ángulo C (grados)","C = acos((a^2 + b^2 - c^2)/(2*a*b))"]],"g":["C"]},"fm-regla-tres":{"v":[["a","a","a = b*c/x"],["b","b","b = a*x/c"],["c","c","c = a*x/b"],["x","x","x = b*c/a"]]},"fm-proporcionalidad":{"v":[["y","y","y = k*x"],["k","Constante k","k = y/x"],["x","x","x = y/k"]],"n":"Proporcionalidad directa."},"fm-grados-radianes":{"v":[["rad","Ángulo en radianes","θ_rad = θ_gr*pi/180"],["gr","Ángulo en grados","θ_gr = 180*θ_rad/pi"]]},"fm-cambio-base":{"v":[["lg","log_b x","y = ln(x)/ln(b)"],["x","Argumento x","x = b^y"],["b","Base b","b = x^(1/y)"]]},"al-det-2x2":{"v":[["det","Determinante","det = a*d-b*c"],["a","a","a = (det + b*c)/d"],["b","b","b = (-det + a*d)/c"],["c","c","c = (-det + a*d)/b"],["d","d","d = (det + b*c)/a"]]},"molaridad":{"v":[["M","Molaridad M","M = n/V"],["n","Moles n","n = M*V"],["V","Volumen V (L)","V = n/M"]]}};
/* ===== Despejar: muestra la fórmula con la variable elegida despejada (ventana propia; no toca otras vistas) ===== */
function dzMl(src){
 const i=src.indexOf('='),L=src.slice(0,i),R=src.slice(i+1);let dep=0,cut=[-1];
 for(let k=0;k<R.length;k++){const c=R[k];if(c=='(')dep++;else if(c==')')dep--;else if(c=='±'&&!dep)cut.push(k)}
 cut.push(R.length);
 const parts=[];for(let k=0;k<cut.length-1;k++){const a=cut[k]+1,b=cut[k+1],t=R.slice(a,b);if(k==0&&!t.trim())continue;if(k>0)parts.push('<mo>±</mo>');if(t.trim())parts.push(mlExpr(t.replace(/sqrt\(/g,'√('),false))}
 let m=`<math display="block"><mrow>${mlExpr(L,false)}<mo>=</mo>${parts.join('')}</mrow></math>`;
 return m.replace(/<mi mathvariant="normal">([xy])bar<\/mi>/g,'<mi>$1\u0304</mi>').replace(/<mi>(asin|acos|atan)<\/mi>/g,(q,f)=>'<mi>arc'+f.slice(1)+'</mi>')
}
let DZS=null;
function dzOpen(id){
 const z=DZ[id],f=D.formulas.find(x=>x.id==id);if(!z||!f)return;
 DZS={id,t:null};
 let o=document.getElementById('dzO');if(o)o.remove();
 o=document.createElement('div');o.id='dzO';o.className='dz-o';
 o.innerHTML=`<div class="dz-p" role="dialog" aria-label="Despejar fórmula"><div class="dz-h"><b>Despejar</b><button class="dz-x" data-dz="close" aria-label="Cerrar">${ic('x',18)}</button></div><div class="dz-sc" id="dzB"></div></div>`;
 document.body.appendChild(o);
 o.addEventListener('click',e=>{const b=e.target.closest('[data-dz]');if(e.target===o){o.remove();return}if(!b)return;const a=b.dataset.dz;
  if(a=='close')o.remove();
  else if(a=='var'){DZS.t=b.dataset.v;dzDraw()}
  else if(a=='calc'){const q=DZS.id;o.remove();sciOpen(q)}});
 dzDraw()
}
function dzDraw(){
 const{id,t}=DZS,z=DZ[id],f=D.formulas.find(x=>x.id==id),B=document.getElementById('dzB');
 const chips=z.v.map(([k,l])=>`<button class="dz-c ${k==t?'on':''}" data-dz="var" data-v="${k}">${esc(l)}</button>`).join('');
 const orig=f.mathml?`<div class="fx dz-fx">${mx({mathml:tintMath(f.mathml)})}</div>`:`<div class="dz-f">${esc(f.plain||'')}</div>`;
 let res='';
 if(t){const s=z.v.find(x=>x[0]==t)[2];let h='';try{h=fixM(mx({mathml:dzMl(s)}))}catch(e){h=`<div class="dz-f">${esc(s)}</div>`}
  res=`<p class="dz-l">Fórmula despejada</p><div class="dz-res"><div class="fx dz-fx">${h}</div>${s.includes('±')?'<small>± indica dos soluciones (una positiva y otra negativa); usa la que tenga sentido en tu problema.</small>':''}${(z.g||[]).includes(t)?'<small>El ángulo sale en grados al calcularlo.</small>':''}<button class="cbk cbk-s dz-cb" data-dz="calc" aria-label="Abrir la calculadora">${ic('calc',22)}</button></div>`}
 B.innerHTML=`<p class="dz-n">${esc(f.name)}</p>${orig}${z.n?`<p class="dz-t">${esc(z.n)}</p>`:''}<p class="dz-l">¿Qué variable quieres despejar?</p><div class="dz-cs">${chips}</div>${res}`;
 fitMath()
}
/* ===== Calendario: exámenes y trabajos (se guarda en este celular y entra en el respaldo) ===== */
const CALT={ex:'Examen',ta:'Tarea',pr:'Proyecto',eo:'Exposición',ot:'Otro'};
/* Color de cada tipo (en el mismo orden de las pastillas): rojo oscuro, café, turquesa del tema, celeste, naranja */
const CALC={ex:'#a3161f',ta:'#7a4a24',pr:'#2f7f8c',eo:'#3aa8e6',ot:'#e8650a'};
const MESES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],DSEM=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const p2=n=>String(n).padStart(2,'0'),dkey=(y,m,d)=>y+'-'+p2(m+1)+'-'+p2(d),tkey=()=>{const t=new Date();return dkey(t.getFullYear(),t.getMonth(),t.getDate())};
const dparse=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)},ddiff=k=>Math.round((dparse(k)-dparse(tkey()))/864e5);
const dlong=k=>{const t=dparse(k);return DSEM[t.getDay()]+' '+t.getDate()+' de '+MESES[t.getMonth()].toLowerCase()};
const drel=k=>{const n=ddiff(k);return n==0?'Hoy':n==1?'Mañana':n>1?`En ${n} días`:n==-1?'Ayer':`Hace ${-n} días`};
const csort=(a,b)=>(a.d+(a.h||'99:99')).localeCompare(b.d+(b.h||'99:99'));
let CAL={y:new Date().getFullYear(),m:new Date().getMonth(),sel:null};
const csub=k=>SUBJ()[k]||{};
function calEv(e){
 const s=csub(e.k),c=CALC[e.ty]||CALC.ot,n=ddiff(e.d),vn=!e.ok&&n<0;
 return `<div class="ce ${e.ok?'ok':''} ${vn?'ven':''}" style="--c:${c}"><button class="ck" data-act="calok" data-id="${esc(e.id)}" aria-label="${e.ok?'Marcar como pendiente':'Marcar como hecho'}">${e.ok?ic('check',16):''}</button><div class="cb" data-act="caledit" data-id="${esc(e.id)}"><b>${esc(e.t)}</b><small>${esc(s.short||s.name||'Sin materia')} · ${CALT[e.ty]||'Otro'}</small><small>${dlong(e.d)}${e.h?' · '+esc(e.h):''}</small>${e.n?`<small class="cn">${esc(e.n)}</small>`:''}</div><span class="cr">${e.ok?'Hecho':drel(e.d)}</span></div>`}
function calendario(){
 const ev=S.cal||[],td=tkey(),off=(new Date(CAL.y,CAL.m,1).getDay()+6)%7,nd=new Date(CAL.y,CAL.m+1,0).getDate(),by={};
 ev.forEach(e=>{(by[e.d]=by[e.d]||[]).push(e)});
 let cells='<span class="cd-e"></span>'.repeat(off);
 for(let d=1;d<=nd;d++){const k=dkey(CAL.y,CAL.m,d),pend=(by[k]||[]).filter(e=>!e.ok);
  const dots=pend.slice(0,3).map(e=>`<i style="background:${CALC[e.ty]||CALC.ot}"></i>`).join('');
  cells+=`<button class="cd ${k==td?'hoy':''} ${k==CAL.sel?'sel':''} ${k<td&&pend.length?'ven':''}" data-act="calday" data-d="${k}" aria-label="${dlong(k)}"><b>${d}</b><span class="cds">${dots}</span></button>`}
 const wk=['L','M','M','J','V','S','D'].map(x=>`<span>${x}</span>`).join('');
 let list;
 if(CAL.sel){const es=ev.filter(e=>e.d==CAL.sel).sort(csort);
  list=`<h3 class="cth">${dlong(CAL.sel)}</h3>${es.length?es.map(calEv).join(''):'<p class="cem">No hay nada este día. Toca + para agregar.</p>'}<button class="cva" data-act="calall">Ver todo lo que viene</button>`}
 else{const pend=ev.filter(e=>!e.ok).sort(csort),ve=pend.filter(e=>e.d<td),pr=pend.filter(e=>e.d>=td),hc=ev.filter(e=>e.ok).sort(csort).reverse();
  list=(ve.length?`<h3 class="cth cv">Vencidos</h3>${ve.map(calEv).join('')}`:'')+`<h3 class="cth">Lo que viene</h3>`+(pr.length?pr.map(calEv).join(''):'<p class="cem">No tienes pendientes. Toca + para agregar un examen o un trabajo.</p>')+(hc.length?`<details class="chd"><summary>Hechos (${hc.length})</summary>${hc.map(calEv).join('')}</details>`:'')}
 return `<div class="card cal"><div class="cmh"><button class="cnv" data-act="calp" aria-label="Mes anterior">${ic('chevL',20)}</button><div class="cmt"><b>${MESES[CAL.m]} ${CAL.y}</b><button class="cho" data-act="calhoy">Hoy</button></div><button class="cnv" data-act="caln" aria-label="Mes siguiente">${ic('chevR',20)}</button></div><div class="cwk">${wk}</div><div class="cgr">${cells}</div><p class="chint">Pulsa 2 veces un día para agregar una actividad</p></div>
 <div class="cli">${list}</div>`}
function calOpen(id){
 const e=id?(S.cal||[]).find(x=>x.id==id):null;
 const base=e||{t:'',k:curId(),ty:'ex',d:CAL.sel||tkey(),h:'',n:''};
 let o=document.getElementById('calO');if(o)o.remove();
 const opts=D.career.semesters.map(sm=>`<optgroup label="${ORD[sm.n]||sm.n+'.º'} Semestre">${sm.items.map(k=>`<option value="${k}" ${k==base.k?'selected':''}>${esc(csub(k).name||k)}</option>`).join('')}</optgroup>`).join('');
 o=document.createElement('div');o.id='calO';o.className='dz-o noswipe';
 o.innerHTML=`<div class="dz-p" role="dialog" aria-label="${e?'Editar evento':'Nuevo evento'}"><div class="dz-h"><b>${e?'Editar evento':'Nuevo evento'}</b><button class="dz-x" data-cf="close" aria-label="Cerrar">${ic('x',18)}</button></div><div class="dz-sc">
 <p class="dz-l dz-l0">Tipo</p><div class="dz-cs" id="cfY">${Object.entries(CALT).map(([k,v])=>`<button class="dz-c ty ${k==base.ty?'on':''}" style="--tc:${CALC[k]}" data-cf="ty" data-v="${k}">${v}</button>`).join('')}</div>
 <label class="cfl">Título<input id="cfT" autocomplete="off" placeholder="Ej.: Examen parcial de Álgebra" value="${esc(base.t)}"></label>
 <label class="cfl">Materia<select id="cfK">${opts}</select></label>
 <div class="cfr"><label class="cfl">Fecha<input id="cfD" type="date" value="${base.d}"></label><div class="cfl">Hora (opcional)<button type="button" class="cft" id="cfH" data-cf="hora" data-v="${esc(base.h||'')}">${ic('clock',18)}<span>${base.h?esc(base.h):'Sin hora'}</span></button></div></div>
 <label class="cfl">Nota (opcional)<input id="cfN" autocomplete="off" placeholder="Ej.: capítulos 1 al 3" value="${esc(base.n||'')}"></label>
 <button class="dz-go" data-cf="save">Guardar</button>${e?'<button class="cfd" data-cf="del">Eliminar</button>':''}</div></div>`;
 document.body.appendChild(o);
 let ty=base.ty;
 o.addEventListener('click',async ev=>{const b=ev.target.closest('[data-cf]');if(ev.target===o){o.remove();return}if(!b)return;const a=b.dataset.cf;
  if(a=='close')o.remove();
  else if(a=='hora')tpOpen(b);
  else if(a=='ty'){ty=b.dataset.v;o.querySelectorAll('#cfY .dz-c').forEach(x=>x.classList.toggle('on',x==b))}
  else if(a=='save'){const t=o.querySelector('#cfT').value.trim(),d=o.querySelector('#cfD').value;
   if(!t){o.querySelector('#cfT').focus();toast('Escribe un título');return}
   if(!d){toast('Elige una fecha');return}
   const n={id:e?e.id:'e'+Date.now(),t,k:o.querySelector('#cfK').value,ty,d,h:o.querySelector('#cfH').dataset.v||'',n:o.querySelector('#cfN').value.trim(),ok:e?!!e.ok:false};
   S.cal=[...(S.cal||[]).filter(x=>x.id!=n.id),n];await kvSet('cal',S.cal);
   const dt=dparse(d);CAL.y=dt.getFullYear();CAL.m=dt.getMonth();CAL.sel=d;o.remove();calRefresh();toast('Guardado ✓')}
  else if(a=='del'){if(!confirm('¿Eliminar este evento?'))return;S.cal=(S.cal||[]).filter(x=>x.id!=e.id);await kvSet('cal',S.cal);o.remove();calRefresh();toast('Evento eliminado')}})
}
/* Selector de hora propio (reemplaza el reloj nativo): primero la hora, luego los minutos */
function tpOpen(btn){
 const m=(btn.dataset.v||'').match(/^(\d{2}):(\d{2})$/),T={h:m?+m[1]:new Date().getHours(),m:m?+m[2]:0,mode:'h'};
 const o=document.createElement('div');o.className='tp-o noswipe';
 const setV=v=>{btn.dataset.v=v;btn.querySelector('span').textContent=v||'Sin hora'};
 const draw=()=>{
  const g=T.mode=='h'?Array.from({length:24},(_,i)=>`<button class="tp-c ${i==T.h?'on':''}" data-tp="h" data-v="${i}">${p2(i)}</button>`).join('')
   :Array.from({length:12},(_,i)=>i*5).map(v=>`<button class="tp-c ${v==T.m?'on':''}" data-tp="m" data-v="${v}">${p2(v)}</button>`).join('')+`<button class="tp-c tp-st" data-tp="mm">− 1 min</button><button class="tp-c tp-st" data-tp="mp">+ 1 min</button>`;
  o.innerHTML=`<div class="tp-p" role="dialog" aria-label="Elegir hora"><div class="tp-d"><button class="${T.mode=='h'?'on':''}" data-tp="mode" data-v="h">${p2(T.h)}</button><i>:</i><button class="${T.mode=='m'?'on':''}" data-tp="mode" data-v="m">${p2(T.m)}</button></div><p class="tp-l">${T.mode=='h'?'Elige la hora':'Elige los minutos'}</p><div class="tp-g ${T.mode}">${g}</div><div class="tp-f"><button data-tp="clr">Borrar</button><button data-tp="cancel">Cancelar</button><button class="tp-ok" data-tp="ok" aria-label="Listo">${ic('check',26)}</button></div></div>`};
 draw();
 o.addEventListener('click',e=>{if(e.target===o){o.remove();return}const b=e.target.closest('[data-tp]');if(!b)return;const a=b.dataset.tp;
  if(a=='h'){T.h=+b.dataset.v;T.mode='m';draw()}
  else if(a=='m'){T.m=+b.dataset.v;draw()}
  else if(a=='mm'||a=='mp'){T.m=(T.m+(a=='mp'?1:59))%60;draw()}
  else if(a=='mode'){T.mode=b.dataset.v;draw()}
  else if(a=='clr'){setV('');o.remove()}
  else if(a=='cancel')o.remove();
  else if(a=='ok'){setV(p2(T.h)+':'+p2(T.m));o.remove()}});
 document.body.appendChild(o)}
/* Ventana flotante del calendario (igual que Conversiones): ocupa casi toda la pantalla y se cierra con la X */
function calClose(){const p=document.getElementById('calw');if(p&&!p.hidden){p.hidden=true;document.body.style.overflow='';document.documentElement.classList.remove('sci-lock')}}
function calRefresh(){const p=document.getElementById('calw');if(!p||p.hidden)return;const b=p.querySelector('.cw-b'),y=b.scrollTop;b.innerHTML=calendario();b.scrollTop=y}
function calWin(){let p=document.getElementById('calw');
 if(!p){p=document.createElement('div');p.id='calw';p.className='cw';
  p.innerHTML=`<div class="cw-bk" data-cw="close"></div><div class="cw-p noswipe" role="dialog" aria-label="Calendario"><div class="cw-hd"><b>Calendario</b><button class="pl" data-act="caladd" aria-label="Agregar evento">${ic('plus',22)}<span>Agregar</span></button><button class="x" data-cw="close" aria-label="Cerrar">${ic('x',20)}</button></div><div class="cw-b"></div></div>`;
  p.addEventListener('click',e=>{if(e.target.closest('[data-cw="close"]'))calClose()});
  document.body.appendChild(p)}
 p.hidden=false;document.body.style.overflow='hidden';document.documentElement.classList.add('sci-lock');calRefresh()}
addEventListener('hashchange',calClose);
addEventListener('keydown',e=>{if(e.key=='Escape')calClose()});
/* Aviso del calendario: sale una vez al abrir la app (y una vez por día) si hay algo pendiente para hoy, mañana o pasado mañana */
function calRemind(){
 const td=tkey();if(SS.get('rem','')===td)return;
 const es=(S.cal||[]).filter(e=>!e.ok&&ddiff(e.d)>=0&&ddiff(e.d)<=2).sort(csort);if(!es.length)return;
 SS.set('rem',td);const e=es[0],m=es.length-1;
 let t=document.getElementById('rt');if(!t){t=document.createElement('div');t.id='rt';t.setAttribute('role','status');t.addEventListener('click',()=>{t.classList.remove('show');calWin()});document.body.appendChild(t)}
 t.innerHTML=`${ic('clock',22)}<span><b>${esc(e.t)}</b> · ${CALT[e.ty]||'Otro'} · ${drel(e.d).toLowerCase()}${e.h?' '+esc(e.h):''}${m?` (+${m} más)`:''}</span>`;
 t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),5200)}
async function calOk(id){const e=(S.cal||[]).find(x=>x.id==id);if(!e)return;e.ok=!e.ok;await kvSet('cal',S.cal);calRefresh()}
function calc(id){
 const f=D.formulas.find(x=>x.id==id);if(!f)return nf();const s=SUBJ()[f.subject];
 const fx=f.mathml?`<div class="fx">${mx({mathml:tintMath(f.mathml)})}</div>`:`<div class="fx"><code>${f.tex}</code></div>`;
 const dd=f.donde?(f.donde.length?`<ul class="dd">${f.donde.map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>`:''):`<h3>Variables</h3><ul class="vars">${f.vars.map(v=>`<li><b>${v.id}</b>${v.meaning||v.label||''}</li>`).join('')}</ul>`;
 return `<div class="bkrow"><a class="back" href="#/formulario/${f.subject}">${ic('chevL')}<span class="bk">Formulario</span></a><button class="back ed" data-act="editf" data-f="${f.id}">Editar fórmula</button></div><div class="card" style="--c:${catC(f)}"><p class="eyebrow">${s.short} · ${f.cat}</p><h1>${f.name}</h1>${f.short?`<p class="muted" style="margin:0 0 4px">${f.short}</p>`:''}
 ${fx}${dd}
 <button class="cbk cbk-w" data-act="sci" data-f="${f.id}" aria-label="Abrir la calculadora con esta fórmula">${ic('calc',26)}<span>Calculadora</span></button>${DZ[f.id]?`<button class="cbk cbk-w dzb" data-act="dz" data-f="${f.id}" aria-label="Despejar una variable de esta fórmula">${ic('sigma',26)}<span>Despejar</span></button>`:''}${S.misf.some(x=>x.id==f.id)?`<div class="rowb"><button class="btn2 del" data-act="delf" data-f="${f.id}">${f.over?'Restaurar original':'Eliminar'}</button></div>`:''}</div>`}

/* ===== Biblioteca: archivos guardados en este dispositivo (IndexedDB, sin servidores externos) ===== */
const LMAX=150*1024*1024; // límite por archivo (150 MB)
const DOC_EXT=['pdf','doc','docx','odt','rtf','txt','md','xls','xlsx','ods','csv','ppt','pptx','odp'],
 IMG_EXT=['jpg','jpeg','png','gif','webp','bmp','heic','heif','avif'],
 MIME={pdf:'application/pdf',doc:'application/msword',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',odt:'application/vnd.oasis.opendocument.text',rtf:'application/rtf',txt:'text/plain',md:'text/markdown',xls:'application/vnd.ms-excel',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',ods:'application/vnd.oasis.opendocument.spreadsheet',csv:'text/csv',ppt:'application/vnd.ms-powerpoint',pptx:'application/vnd.openxmlformats-officedocument.presentationml.presentation',odp:'application/vnd.oasis.opendocument.presentation',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',gif:'image/gif',webp:'image/webp',bmp:'image/bmp',heic:'image/heic',heif:'image/heif',avif:'image/avif'};
const fext=n=>{const m=/\.([a-z0-9]+)$/i.exec(n||'');return m?m[1].toLowerCase():''};
const fsize=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(0)+' KB':(n/1048576).toFixed(1)+' MB';
const isImg=(e,m)=>/^image\//.test(m||'')||IMG_EXT.includes(e);
/* Tipo de archivo → etiqueta, color e icono */
function fk(r){
 const e=r.ext||fext(r.title),m=r.mime||(r.blob&&r.blob.type)||'',E=(e||'?').toUpperCase().slice(0,4);
 if(isImg(e,m))return{k:'img',c:'#336B75',i:'image',l:E};
 if(e=='pdf'||m=='application/pdf')return{k:'pdf',c:'#b3202c',i:'file',l:'PDF'};
 if(['doc','docx','odt','rtf'].includes(e))return{k:'word',c:'#1d6fe0',i:'file',l:E};
 if(['xls','xlsx','ods','csv'].includes(e))return{k:'xls',c:'#16a34a',i:'file',l:E};
 if(['ppt','pptx','odp'].includes(e))return{k:'ppt',c:'#ea580c',i:'file',l:E};
 if(['txt','md'].includes(e))return{k:'txt',c:'#64748b',i:'file',l:E};
 return{k:'otro',c:'#8b5e3c',i:'file',l:E};
}
/* Acceso a la tabla 'files' con manejo de errores (cuota llena, transacción abortada) */
const lt=async(m,f)=>{const d=await db;return new Promise((ok,ko)=>{let q;const t=d.transaction('files',m);
 try{q=f(t.objectStore('files'))}catch(e){return ko(e)}
 t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>ko(t.error||(q&&q.error));t.onabort=()=>ko(t.error||(q&&q.error)||Error('abort'))})};
const lall=()=>lt('readonly',s=>{const out=[],q={};const r=s.openCursor();r.onsuccess=()=>{const c=r.result;if(c){const v=c.value;if(v.blob)out.push({...v,blob:{size:v.blob.size,type:v.blob.type}});c.continue()}else q.result=out};return q}),
 
 lget=id=>lt('readonly',s=>s.get(id)),lput=r=>lt('readwrite',s=>s.add(r)),ldelRaw=id=>lt('readwrite',s=>s.delete(id));
const lkey=(n,s)=>n+'|'+s;

/* Unidades / temas sugeridos para la materia elegida (opcional) */
const unitOpts=sid=>((D.sub[sid]&&D.sub[sid].units)||[]).flatMap(u=>[`Unidad ${u.n} · ${u.title}`,...u.topics.map((t,i)=>`${u.n}.${i+1} ${t}`)]).map(v=>`<option value="${esc(v)}">`).join('');

/* Guardar uno o varios archivos */
async function lsave(){
 const inp=$('#fi'),fl=CAMF?[CAMF]:(inp?[...inp.files]:[]);if(!fl.length)return alert('Selecciona un archivo o toma una foto primero.');
 const nmv=(($('#fnm')||{}).value||'').trim().replace(/[\\/:*?"<>|]/g,' ').replace(/\s+/g,' ').trim();
 if(fl.length==1&&nmv){const e0=fext(fl[0].name)||'jpg';fl[0]=new File([fl[0]],nmv.replace(new RegExp('\\.'+e0+'$','i'),'')+'.'+e0,{type:fl[0].type,lastModified:fl[0].lastModified})}
 const btn=$('[data-act="savef"]');if(btn)btn.disabled=true;
 const base={cat,subject:$('#fs').value,unit:$('#fu').value.trim()};
 let ok=0;const dup=[],bad=[];
 try{
  const have=new Set((await lall()).filter(x=>x.cat==cat).map(x=>lkey(x.title,x.blob.size)));
  for(const f of fl){
   const e=fext(f.name),im=isImg(e,f.type);
   if(cat=='foto'&&!im){bad.push(f.name+': en Apuntes solo se guardan fotografías e imágenes.');continue}
   if(cat=='pdf'&&(im||!DOC_EXT.includes(e))){bad.push(f.name+(im?': las imágenes se guardan en Apuntes.':': formato no compatible.'));continue}
   if(f.size>LMAX){bad.push(f.name+': supera los 150 MB.');continue}
   const key=lkey(f.name,f.size);if(have.has(key)){dup.push(f.name);continue}
   try{
    const mime=MIME[e]||f.type||'application/octet-stream',blob=f.slice(0,f.size,mime); // referencia, sin cargar el archivo en RAM
    await lput({...base,title:f.name,ext:e,mime,size:f.size,date:Date.now(),blob});have.add(key);ok++}
   catch(er){bad.push(f.name+(er&&er.name=='QuotaExceededError'?': no hay espacio suficiente en el dispositivo.':': no se pudo leer o guardar el archivo.'))}}
  if(ok&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
 }catch(er){bad.push('No se pudo acceder al almacenamiento del navegador.')}
 CAMF=null;await render();
 const m=[];if(ok)m.push(ok==1?'Archivo guardado ✓':ok+' archivos guardados ✓');
 if(dup.length)m.push('Ya estaba guardado: '+dup.join(', '));
 bad.forEach(x=>m.push(x));
 if(dup.length||bad.length)alert(m.join('\n'));else if(m.length)toast(m[0])}

/* Abrir / visualizar */
function closeVisor(){const v=document.getElementById('vw');if(v){URL.revokeObjectURL(v.dataset.u);v.remove()}}
function visor(r,u,k){
 closeVisor();const v=document.createElement('div');v.id='vw';v.dataset.u=u;
 v.innerHTML=`<div class="vh"><b>${esc(r.title)}</b><button class="vx" data-act="vclose" aria-label="Cerrar">${ic('x',20)}</button></div><div class="vbody">${k.k=='img'?`<img src="${u}" alt="${esc(r.title)}">`:`<iframe src="${u}" title="${esc(r.title)}"></iframe>`}</div>`;
 document.body.appendChild(v)}
async function lopen(id){
 let r;try{r=await lget(id)}catch(e){}
 if(!r||!r.blob)return toast('No se encontró el archivo');
 const k=fk(r),u=URL.createObjectURL(r.blob);
 if(k.k=='img'||(k.k=='pdf'&&navigator.pdfViewerEnabled))return visor(r,u,k);
 const a=document.createElement('a');a.href=u;
 if(k.k=='pdf'){a.target='_blank';a.rel='noopener'}else{a.download=r.title;toast('Se descargará para abrirlo con otra app')}
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),120000)}
addEventListener('hashchange',closeVisor);
addEventListener('keydown',e=>{if(e.key=='Escape')closeVisor()});

async function ldel(id){
 if(!confirm('¿Eliminar este archivo del dispositivo? Esta acción no se puede deshacer.'))return;
 try{await ldelRaw(id);await render();toast('Archivo eliminado')}catch(e){alert('No se pudo eliminar el archivo.')}}

/* Glosario de Ingeniería Industrial: datos en glosario.json (se guarda en caché y funciona sin conexión) */
const GC=['#1d6fe0','#ea580c','#16a34a','#dc2626','#7c3aed','#0d9488','#0284c7','#8b5e3c','#4f46e5','#475569','#0891b2','#9a3412','#166534','#1e3a8a','#581c87'];
let GL=null,GQ='',GF=new Set(),GP=false;const GOPEN=new Set();
async function loadGlos(){if(GL)return;try{const r=await fetch('glosario.json');if(r.ok)GL=await r.json()}catch(e){}}
const gcol=n=>GC[(n-1)%GC.length];
function gData(){
 const q=norm(GQ.trim()),act=!!q||GF.size>0;let tot=0;
 const secs=GL.secciones.filter(s=>!GF.size||GF.has(s.n)).map(s=>{
  const it=q?s.items.filter(x=>norm(x[0]).includes(q)||norm(x[1]).includes(q)):s.items;tot+=it.length;return{...s,it}}).filter(s=>s.it.length);
 return{secs,tot,act,q}}
function gBody(){
 const{secs,tot,act}=gData(),all=GL.secciones.reduce((a,s)=>a+s.items.length,0);
 const info=act?`${tot} resultado${tot==1?'':'s'}`:`${all} términos · ${GL.secciones.length} grupos`;
 if(!secs.length)return`<p class="gcount">${info}</p><div class="empty">Sin resultados${GQ.trim()?' para «'+esc(GQ.trim())+'»':''}.</div>`;
 return`<p class="gcount">${info}</p>`+secs.map(s=>`<details class="gs card" data-n="${s.n}" style="--c:${gcol(s.n)}" ${act||GOPEN.has(s.n)?'open':''}><summary><span class="gnum">${s.n}</span><span class="gst">${esc(s.t)}</span><span class="muted">${s.it.length}</span>${ic('chevR',16)}</summary>${s.it.map((x,i)=>(x[2]&&x[2]!=(s.it[i-1]||[])[2]?`<div class="ga">${esc(x[2])}</div>`:'')+`<div class="gt"><b>${esc(x[0])}</b><p>${esc(x[1])}</p></div>`).join('')}</details>`).join('')}
const gPanel=()=>`<div class="gfh"><b>Filtrar por área</b><button class="gclr" data-act="gfclr"${GF.size?'':' disabled'}>Limpiar</button></div><div class="gchips">${GL.secciones.map(s=>`<button class="gchip${GF.has(s.n)?' on':''}" style="--c:${gcol(s.n)}" data-act="gfsec" data-n="${s.n}">${esc(s.t)}</button>`).join('')}</div>`;
function gRefresh(){
 const b=document.getElementById('gbody'),p=document.getElementById('gfp'),d=document.getElementById('gbd');
 if(b)b.innerHTML=gBody();if(p){p.hidden=!GP||!!GQ.trim();p.innerHTML=gPanel()}if(d){d.textContent=GF.size;d.hidden=!GF.size}}
function glosarioHTML(){
 if(!GL)return'<div class="empty">No se pudo cargar el glosario. Conéctate una vez a internet para descargarlo; luego funcionará sin conexión.</div>';
 return`<h2 class="gtit">${esc(GL.titulo)}</h2><p class="muted gsub">${esc(GL.sub)}</p>
 <div class="gsb"><span class="gsi">${ic('search',20)}</span><input id="gq" type="search" placeholder="Buscar término o definición…" autocomplete="off" enterkeyhint="search" value="${esc(GQ)}"><button class="gfb" data-act="gfilt" aria-label="Filtros">${ic('menu',20)}<i class="gbd" id="gbd"${GF.size?'':' hidden'}>${GF.size}</i></button></div>
 <div class="gfp card" id="gfp"${GP&&!GQ.trim()?'':' hidden'}>${gPanel()}</div><div id="gbody">${gBody()}</div>`}
document.addEventListener('input',e=>{if(e.target&&e.target.id=='gq'){GQ=e.target.value;gRefresh()}});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target&&e.target.id=='gq')e.target.blur()});
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches&&d.matches('details.gs')&&!GQ.trim()&&!GF.size){const n=+d.dataset.n;d.open?GOPEN.add(n):GOPEN.delete(n)}},true);

async function biblioteca(){
 const C=[['pdf','Documentos','file','tpdf'],['foto','Apuntes','image','tapu'],['eval','Glosario','bookopen','tglo']];
 const head=`<h1 class="up">Biblioteca</h1><p class="muted">Guarda tus archivos en este dispositivo y ábrelos sin conexión.</p>
 <div class="tabs">${C.map(([k,n,i,c])=>`<button class="tab ${c} ${cat==k?'on':''}" data-act="cat" data-c="${k}">${ic(i,14)}${n}</button>`).join('')}</div>`;
 const drive=`<a class="btn gdrv" href="https://drive.google.com/" target="_blank" rel="noopener noreferrer">${ic('cloud',20)}<span>Consultar en Google Drive</span>${ic('ext',16)}</a>`;
 if(cat=='eval'){await loadGlos();return head+glosarioHTML()+drive}
 let all=[],err='';try{all=await lall()}catch(e){err='No se pudo acceder al almacenamiento de este navegador. Si estás en modo privado, abre la app en una ventana normal.'}
 const L=all.filter(x=>x.cat==cat);
 const order=[...D.career.semesters.flatMap(s=>s.items),...new Set(L.map(x=>x.subject))].filter((k,i,a)=>a.indexOf(k)==i);
 const list=order.map(k=>{const it=L.filter(x=>x.subject==k).sort((a,b)=>b.date-a.date);if(!it.length)return'';
  return`<div class="lgh">${esc((SUBJ()[k]&&SUBJ()[k].name)||'Otra materia')} · ${it.length}</div>`+it.map(x=>{const t=fk(x);
   return`<div class="card lf"><div class="r2"><span class="fic" style="--c:${t.c}">${ic(t.i,20)}<em>${esc(t.l)}</em></span><div><b>${esc(x.title)}</b><br><small>${x.unit?esc(x.unit)+' · ':''}${fsize(x.blob.size)} · ${new Date(x.date).toLocaleDateString('es',{day:'numeric',month:'short',year:'numeric'})}</small></div><button class="btn sm" data-act="open" data-id="${x.id}">Abrir</button><button class="btn ghost sm" data-act="del" data-id="${x.id}" aria-label="Eliminar">${ic('trash',16)}</button></div></div>`}).join('')}).join('');
 const acc=cat=='foto'?'accept="image/*"':'accept="'+DOC_EXT.map(e=>'.'+e).join(',')+',application/pdf"';
 return head+`<div class="lbar"><h3 class="lh">En este dispositivo</h3><button class="btn ghost sm" data-act="lrefresh" aria-label="Actualizar lista">${ic('refresh',16)} Actualizar</button></div>
 ${err?`<div class="empty">${esc(err)}</div>`:L.length?list:'<div class="empty">Aún no hay archivos en esta categoría.</div>'}
 <div class="card"><h3 style="margin-top:0">Añadir archivo</h3>
 <div class="fpick${cat=='foto'?' cam':''}"><label class="fbtn" for="fi">${ic('plus',18)} Seleccionar archivo</label>${cat=='foto'?`<span class="camdeco" aria-hidden="true">${ic('image',34)}</span><label class="cambtn" for="fc">${ic('camera',18)} Cámara</label>`:''}<span class="fname" id="fn">Sin archivo</span></div><input type="file" id="fi" multiple style="display:none" ${acc}>${cat=='foto'?'<input type="file" id="fc" accept="image/*" capture="environment" style="display:none"><div class="fpv" id="fpv" hidden><img id="fpvi" alt="Vista previa"></div><label>Nombre (opcional)<input id="fnm" autocomplete="off" placeholder="Ej. Pizarra Unidad 3"></label>':''}
 <label>Materia<select id="fs">${D.career.semesters.map(sm=>`<optgroup label="Semestre ${sm.n}">${sm.items.map(k=>`<option value="${k}" ${k==curId()?'selected':''}>${SUBJ()[k].name}</option>`).join('')}</optgroup>`).join('')}</select></label>
 <div class="sep"></div><label>Unidad / tema (opcional)<input id="fu" list="fus" autocomplete="off"><datalist id="fus">${unitOpts(curId())}</datalist></label><button class="btn gbtn" data-act="savef">${ic('plus',18)}<span>Guardar archivo</span></button></div>`+drive}

function results(q){
 q=norm(q.trim());if(q.length<2)return'<p class="muted">Escribe al menos 2 letras.</p>';const o=[];
 for(const[k,s]of Object.entries(SUBJ()))if(norm(s.name).includes(q))o.push(row(`#/materia/${k}`,s.icon,s.name,'Materia',s.color));
 for(const k in D.sub)for(const t of topics(k))if(norm(t.t).includes(q))o.push(row(`#/tema/${k}/${t.id}`,'book',t.t,`Tema ${t.u.n}.${t.i}`,SUBJ()[k].color));
 D.formulas.forEach(f=>{if(norm(f.name+' '+f.cat+' '+f.short).includes(q))o.push(row(`#/calc/${f.id}`,'calc',f.name,'Fórmula',SUBJ()[f.subject].color))});
 return o.join('')||'<p class="muted">Sin resultados.</p>'}
const buscar=()=>`<div class="searchbox">${ic('search')}<input id="q" placeholder="Materias, temas, fórmulas…" autocomplete="off"></div><div id="res"><p class="muted">Escribe al menos 2 letras.</p></div>`;

/* ===== Router (hash): #/inicio #/carrera #/materia/id #/tema/id/tid #/biblioteca #/formulario/id #/calc/id #/buscar ===== */
async function render(){
 let[r,a,b]=location.hash.slice(2).split('/');if(r=='calendario'){history.replaceState(null,'',location.pathname+location.search+'#/inicio');r='inicio';setTimeout(calWin,0)}
 const route=r||'inicio';
 const V={inicio:home,carrera,biblioteca,formulario:()=>formulario(a),materia:()=>materia(a),tema:()=>tema(a,b),calc:()=>calc(a),calendario,buscar};
 const need=(!V[route]||route=='inicio')?[curId(),...S.favs.map(f=>f.split('/')[0])]:(route=='materia'||route=='tema')?[a]:route=='biblioteca'?[curId()]:[];
 await Promise.all([...new Set(need)].map(ensureSub));
 app.innerHTML=fixM(await (V[route]||home)());
 const act={materia:'carrera',tema:'carrera',calc:'formulario',buscar:'inicio',calendario:'inicio'}[route]||route;
 if(route!='buscar'){const m=SS.get('lt',{});m[act]=location.hash||'#/inicio';SS.set('lt',m)}
 document.querySelectorAll('nav a').forEach(n=>n.classList.toggle('on',n.dataset.r==act));
 if(route=='buscar'){const q=$('#q');q.focus();q.oninput=async()=>{const v=q.value;if(norm(v.trim()).length>=2)await ensureAll();if(q.value===v)$('#res').innerHTML=results(v)}}
 fitMath();document.querySelectorAll('.sbtn.on,.pl.on').forEach(e=>e.scrollIntoView({block:'nearest',inline:'center'}));if(document.fonts)document.fonts.ready.then(fitMath)}
/* Fórmulas más anchas que su tarjeta: se reducen para que quepan completas */
function fitMath(){document.querySelectorAll('.fit').forEach(c=>{const w=c.querySelector('.mw'),m=c.querySelector('math,.mx');if(!w||!m)return;m.style.fontSize='';const cw=c.clientWidth-6,mw=w.getBoundingClientRect().width;if(cw>0&&mw>cw){const fs=parseFloat(getComputedStyle(m).fontSize);m.style.fontSize=Math.max(c.classList.contains('fx')?fs*.78:10,fs*cw/mw)+'px'}})}
addEventListener('resize',fitMath);
const SS={get:(k,d)=>{try{return JSON.parse(sessionStorage.getItem(k))||d}catch(e){return d}},set:(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let RESTORE=false,SLD='';
/* Deslizar entre pestañas: dedo hacia la izquierda = siguiente, hacia la derecha = anterior */
const SW_TABS=['inicio','carrera','biblioteca','formulario'];let swX=0,swY=0,swT=0,swOk=false;
const swBlock=el=>{for(;el&&el!==document.body&&el.nodeType==1;el=el.parentElement){if(el.matches('input,textarea,select,[contenteditable],#vw,#sci,#af,canvas,.noswipe'))return true;const o=getComputedStyle(el).overflowX;if((o=='auto'||o=='scroll')&&el.scrollWidth>el.clientWidth+2)return true}return false};
document.addEventListener('touchstart',e=>{if(e.touches.length!=1){swOk=false;return}const t=e.touches[0];swX=t.clientX;swY=t.clientY;swT=Date.now();swOk=swX>28&&swX<innerWidth-28&&!swBlock(e.target)},{passive:true});
document.addEventListener('touchcancel',()=>{swOk=false},{passive:true});
document.addEventListener('touchend',e=>{if(!swOk)return;swOk=false;const t=e.changedTouches[0],dx=t.clientX-swX,dy=t.clientY-swY;if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.7||Date.now()-swT>700)return;if(String(getSelection()||''))return;const cur=document.querySelector('nav a.on');if(!cur)return;const j=SW_TABS.indexOf(cur.dataset.r)+(dx<0?1:-1);if(j<0||j>=SW_TABS.length)return;SLD=dx<0?'sl-n':'sl-p';const n=document.querySelector(`nav a[data-r="${SW_TABS[j]}"]`);if(n)n.click()},{passive:true});
window.addEventListener('hashchange',async e=>{if(SKIP){SKIP=false;return}const oh='#'+((e.oldURL||'').split('#')[1]||'/inicio'),sc=SS.get('scr',{});sc[oh]=scrollY;SS.set('scr',sc);const rs=RESTORE;RESTORE=false;tab='c';scrollTo(0,0);await render();if(SLD){app.classList.remove('sl-n','sl-p');void app.offsetWidth;app.classList.add(SLD);SLD=''}if(rs){const y=SS.get('scr',{})[location.hash||'#/inicio'];if(y)scrollTo(0,y)}});
/* Al tocar otra pestaña del menú, vuelve al lugar donde la dejaste (materia, tema, fórmula…) y a su posición; tocar la pestaña activa va a su inicio */
document.addEventListener('click',e=>{const n=e.target.closest&&e.target.closest('nav a[data-r]');if(!n||n.classList.contains('on'))return;const h=SS.get('lt',{})[n.dataset.r];if(!h||h===(location.hash||'#/inicio'))return;e.preventDefault();RESTORE=true;location.hash=h},true);

document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,d=b.dataset;
 if(a=='fav'){toggle(S.favs,d.k);save();render()}
 else if(a=='done'){toggle(S.done,d.k);save();render()}
 else if(a=='setst'){S.est[d.k]=d.v;kvSet('est',S.est);[...b.parentNode.querySelectorAll('.stb')].forEach(x=>x.classList.toggle('on',x==b));b.closest('.srow').dataset.e=d.v;refreshAvg()}
 else if(a=='nsave')notaSave(d.k);
 else if(a=='ncancel')notaCancel(d.k);
 else if(a=='conv')convOpen();
 else if(a=='dz')dzOpen(d.f);
 else if(a=='calwin'){e.preventDefault();calWin()}
 else if(a=='calcdir'){e.preventDefault();sciOpen()}
 else if(a=='calp'||a=='caln'){CAL.m+=a=='caln'?1:-1;if(CAL.m<0){CAL.m=11;CAL.y--}if(CAL.m>11){CAL.m=0;CAL.y++}CAL.sel=null;calRefresh()}
 else if(a=='calhoy'){const t=new Date();CAL.y=t.getFullYear();CAL.m=t.getMonth();CAL.sel=null;calRefresh()}
 else if(a=='calday'){const t=Date.now();CAL.sel=d.d;if(CAL.td==d.d&&t-(CAL.tt||0)<450){CAL.tt=0;calRefresh();calOpen(null)}else{CAL.td=d.d;CAL.tt=t;calRefresh()}}
 else if(a=='calall'){CAL.sel=null;calRefresh()}
 else if(a=='caladd')calOpen(null);
 else if(a=='caledit')calOpen(d.id);
 else if(a=='calok')calOk(d.id);
 else if(a=='semtg'){const e=document.getElementById('semList');if(e){e.hidden=!e.hidden;if(!e.hidden){const o=e.querySelector('.sbtn.on');if(o)o.scrollIntoView({block:'nearest',inline:'center'})}}}
 else if(a=='setsel'){if(e.target.closest('a,input,button'))return;const t=Date.now();if(TAP.k==d.k&&t-TAP.t<500){TAP={k:null,t:0};location.hash='#/materia/'+d.k}else{TAP={k:d.k,t};SEL=d.k;render()}}
 else if(a=='gpt'){toast(`${SUBJ()[d.k].name}: ${fp(+d.v)}`)}
 else if(a=='setcur'){S.cur=d.k;SEL=d.k;kvSet('cur',S.cur);S.curh=[d.k,...(S.curh||[]).filter(x=>x!==d.k)];kvSet('curh',S.curh);render()}
 else if(a=='tab'){tab=d.t;render()}
 else if(a=='cat'){cat=d.c;CAMF=null;render()}
 else if(a=='sci'){d.fr?sciOpen(null,frGuide(d.fr)):sciOpen(d.f)}
 else if(a=='addf')afOpen();
 else if(a=='editf')afOpen(d.f);
 else if(a=='delf'){const f=S.misf.find(x=>x.id==d.f);if(f&&confirm(f.over?'¿Volver a la fórmula original?':'¿Eliminar esta fórmula?')){S.misf=S.misf.filter(x=>x.id!=d.f);kvSet('misf',S.misf);mergeF();location.hash=f.over?'#/calc/'+f.id:'#/formulario/'+f.subject;if(f.over)render()}}
 else if(a=='inst'){if(ip){ip.prompt();await ip.userChoice;ip=null}else alert('Para instalar: menú ⋮ de Chrome → "Instalar app" o "Agregar a la pantalla de inicio".')}
 else if(a=='ans'){[...b.parentNode.children].forEach((x,i)=>{x.disabled=true;if(i==+d.a)x.classList.add('ok')});const ok=+d.i==+d.a,hoy=new Date().toDateString();
  if(!ok)b.classList.add('bad');if(S.sc.day!==hoy){S.sc.day=hoy;ok?S.sc.ok++:S.sc.bad++;save();$('.sc').innerHTML=`<i class="g">✓ ${S.sc.ok}</i><i class="r">✕ ${S.sc.bad}</i>`}}
 else if(a=='lrefresh'){await render();toast('Lista actualizada ✓')}
 else if(a=='savef')lsave();
 else if(a=='open')lopen(+d.id);
 else if(a=='del')ldel(+d.id);
 else if(a=='vclose')closeVisor()
 else if(a=='dtgo'){cat='eval';CAMF=null;location.hash='#/biblioteca'}
 else if(a=='dtn')dtMove(1);
 else if(a=='dtp')dtMove(-1);
 else if(a=='gfilt'){GP=!GP;gRefresh()}
 else if(a=='gfsec'){const n=+d.n;GF.has(n)?GF.delete(n):GF.add(n);gRefresh()}
 else if(a=='bkload'){const i=$('#bki');if(i)i.click()}
 else if(a=='bkdown')bkDown();
 else if(a=='gfclr'){GF.clear();gRefresh()}});

/* ===== Respaldo del avance: descargar y cargar un archivo JSON (notas, temas estudiados, favoritos…) ===== */
const BKK=['nord','last','favs','done','cur','notas','est','misf','cal'];
const bkFmt=t=>t?new Date(t).toLocaleString('es',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):null;
const bkDates=()=>`<span><b>Última carga</b>${bkFmt(S.bk.carga)||'Sin cargas todavía'}</span><span><b>Último respaldo</b>${bkFmt(S.bk.resp)||'Sin respaldos todavía'}</span>`;
function bkHTML(){const bt=(act,c,i,t)=>`<button class="bkbtn" data-act="${act}" style="--c:${c}">${ic(i,18)}<span>${t}</span></button>`;
 return `<section class="bk"><h2 class="acch">${ic('cloud',20)} Respaldo del avance</h2>
 <div class="bkb">${bt('bkload','#15965a','upload','Cargar datos')}${bt('bkdown','#b3202c','download','Descargar datos')}</div>
 <p class="bkn">Los archivos se descargan y cargan en formato JSON (texto).</p>
 <p class="bkd" id="bkd">${bkDates()}</p><input type="file" id="bki" accept=".json,.txt,application/json,text/plain" hidden></section>`}
const bkRefresh=()=>{const e=$('#bkd');if(e)e.innerHTML=bkDates()};
const bkPersist=()=>{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})};
const bkStamp=async k=>{S.bk[k]=Date.now();await kvSet('bk',S.bk);bkRefresh()};
const bkJSON=()=>JSON.stringify({app:'IndustriApp',tipo:'respaldo',version:1,fecha:new Date().toISOString(),datos:Object.fromEntries(BKK.map(k=>[k,S[k]]))},null,1);
const bkName=()=>{const d=new Date(),p=x=>String(x).padStart(2,'0');return `IndustriApp-respaldo-${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`};
function bkSave(blob,name){const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
async function bkDown(){try{bkSave(new Blob([bkJSON()],{type:'application/json'}),bkName()+'.json');await bkStamp('resp');bkPersist();toast('Respaldo descargado ✓')}catch(e){alert('No se pudo descargar el respaldo.')}}
async function bkImport(file){let j;
 try{j=JSON.parse(await file.text())}catch(e){alert('El archivo no es un respaldo válido de IndustriApp.');return}
 const d=j&&j.app=='IndustriApp'&&j.datos&&typeof j.datos=='object'?j.datos:null;
 if(!d){alert('El archivo no es un respaldo válido de IndustriApp.');return}
 const arr=x=>Array.isArray(x)?x:[],obj=x=>x&&typeof x=='object'&&!Array.isArray(x)?x:{};
 const nN=Object.values(obj(d.notas)).filter(v=>v!=null).length,nT=arr(d.done).length;
 if(!confirm(`Respaldo del ${bkFmt(j.fecha)||'archivo'}:\n• ${nN} ${nN==1?'nota':'notas'}\n• ${nT} ${nT==1?'tema estudiado':'temas estudiados'}\n\nSe combinará con los datos de este dispositivo: no se borra nada de lo que ya tienes. Si una misma nota está en ambos, se usa la del archivo.\n\n¿Continuar?`))return;
 try{S.notas={...S.notas,...obj(d.notas)};S.est={...S.est,...obj(d.est)};S.last={...S.last,...obj(d.last)};
  S.done=[...new Set([...S.done,...arr(d.done)])];S.favs=[...new Set([...S.favs,...arr(d.favs)])];
  S.nord=[...new Set([...arr(d.nord),...S.nord])].filter(k=>S.notas[k]!=null&&!isNaN(S.notas[k]));
  const mf=new Map(S.misf.map(f=>[f.id,f]));arr(d.misf).forEach(f=>{if(f&&f.id!=null)mf.set(f.id,f)});S.misf=[...mf.values()];
  const ce=new Map((S.cal||[]).map(x=>[x.id,x]));arr(d.cal).forEach(x=>{if(x&&x.id!=null&&x.d)ce.set(x.id,x)});S.cal=[...ce.values()];
  if(!S.cur&&d.cur)S.cur=d.cur;
  await Promise.all(['notas','est','last','done','favs','nord','misf','cur','cal'].map(k=>kvSet(k,S[k])));
  S.bk.carga=Date.now();await kvSet('bk',S.bk);bkPersist();mergeF();await render();toast('Datos cargados ✓')}
 catch(e){alert('No se pudieron guardar los datos en este dispositivo.')}}
document.addEventListener('change',e=>{const t=e.target;if(t&&t.id=='bki'){const f=t.files[0];t.value='';if(f)bkImport(f)}});

const toast=m=>{let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),1600)};
const notaIn=k=>document.querySelector(`input.nota[data-k="${k}"]`),notaAc=k=>document.querySelector(`.nac[data-k="${k}"]`);
function notaSave(k){const i=notaIn(k);let n=i.value.trim()===''?null:parseFloat(i.value.replace(',','.'));if(n!=null&&isNaN(n))n=null;
 if(n!=null){n=Math.min(100,Math.max(0,n));i.value=n}
 S.notas[k]=n;kvSet('notas',S.notas);{const j=S.nord.indexOf(k);if(n==null){if(j>=0)S.nord.splice(j,1)}else if(j<0)S.nord.push(k);kvSet('nord',S.nord)}i.dataset.orig=n??'';notaAc(k).hidden=true;i.closest('.srow').dataset.e=estOf(k);refreshAvg();toast(n==null?'Nota borrada':'Nota guardada ✓')}
function notaCancel(k){const i=notaIn(k);i.value=i.dataset.orig;notaAc(k).hidden=true}
document.addEventListener('input',e=>{const i=e.target;if(i.classList&&i.classList.contains('nota'))notaAc(i.dataset.k).hidden=(i.value.trim()===i.dataset.orig)});
document.addEventListener('keydown',e=>{const i=e.target;if(e.key==='Enter'&&i.classList&&i.classList.contains('nota')){e.preventDefault();notaSave(i.dataset.k);i.blur()}});
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches&&d.matches('details.sem')){const n=+d.dataset.n;d.open?OPEN.add(n):OPEN.delete(n)}},true);

/* ===== Fórmula dibujada con cuadritos para escribir los números ===== */
const SUBU={'0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','i':'ᵢ','s':'ₛ','t':'ₜ','+':'₊','−':'₋','n':'ₙ','x':'ₓ','u':'ᵤ','p':'ₚ'};
const symU=g=>{g=GREEK[g]||g;return g.replace(/_(.+)$/,(_,s)=>[...s].map(c=>SUBU[c]||c).join(''))};
const RAD='<svg viewBox="0 0 10 20" preserveAspectRatio="none"><path d="M0.4 11.2 L2.6 9.6 L5.6 19.2 L9.6 0.4 L10 0.4" fill="none" stroke="currentColor" stroke-width="1.3" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>';
function mathHTML(mathml,opt={}){
 const t=document.createElement('template');t.innerHTML=mathml;const root=t.content.firstElementChild,used=new Set(),map=opt.map||{},sigs=Object.keys(map).sort((a,b)=>b.length-a.length);
 const ln=e=>e.localName,tx=e=>e.textContent.trim();
 const sig=e=>{const n=ln(e);if(n=='mi')return tx(e);
  if(n=='msub'){const b=sig(e.children[0]);return b==null?null:b+'_'+tx(e.children[1])}
  if(n=='mover'&&/^[‾¯ˉ]$/.test(tx(e.children[1]))){const b=sig(e.children[0]);return b==null?null:b+'\u0304'}return null};
 const box=(v,lab)=>{used.add(v);return`<input class="bx" data-v="${v}" inputmode="decimal" enterkeyhint="next" autocomplete="off" placeholder="${lab}" aria-label="${lab}">`};
 function seq(kids,on){let h='';for(let i=0;i<kids.length;){const k=kids[i],dv=k.getAttribute&&k.getAttribute('data-v');
   if(on&&dv){h+=box(dv,symU(dv));i++;continue}
   if(on&&sigs.length){let hit=null;for(const s of sigs){let acc='',j=i;while(j<kids.length&&acc.length<s.length){const g=sig(kids[j]);if(g==null)break;acc+=g;j++}if(acc==s){hit={s,n:j-i};break}}
    if(hit){h+=box(map[hit.s],symU(hit.s));i+=hit.n;continue}}
   h+=node(k,on);i++}return h}
 function node(e,on){const n=ln(e),K=[...e.children];
  switch(n){
   case'math':case'mrow':{
    if(n=='math'&&K.length==1)return node(K[0],on);
    if(n=='mrow'&&K.length>=2){const a=K[0],z=K[K.length-1];
     if(ln(a)=='mo'&&/^[(\[]$/.test(tx(a))&&ln(z)=='mo'&&/^[)\]]$/.test(tx(z))){const inner=seq(K.slice(1,-1),on),tall=/class="(fr|sm|sq)"/.test(inner);
      return tall?`<span class="pg"><span class="lp"></span><span class="in">${inner}</span><span class="rp"></span></span>`:`${tx(a)}${inner}${tx(z)}`}}
    const q=K.findIndex(k=>ln(k)=='mo'&&tx(k)=='=');
    return q>=0?seq(K.slice(0,q+1),false)+seq(K.slice(q+1),on):seq(K,on)}
   case'mi':{const s=tx(e);return s.length==1&&e.getAttribute('mathvariant')!='normal'?`<i class="v">${s}</i>`:`<span class="up">${s}</span>`}
   case'mn':return tx(e);
   case'mo':{const s=tx(e);if(s=='min')return'<span class="up">mín</span>';return s&&'=+−·×÷±≤≥≈≠/'.includes(s)?`<span class="op">${s}</span>`:s}
   case'mspace':return'<span class="ts"></span>';
   case'mtext':return`<span class="tx">${tx(e)}</span>`;
   case'msub':return seq([K[0]],on)+`<sub>${seq([K[1]],false)}</sub>`;
   case'msup':return seq([K[0]],on)+`<sup>${seq([K[1]],false)}</sup>`;
   case'msubsup':return seq([K[0]],on)+`<span class="ssp"><sup>${seq([K[2]],false)}</sup><sub>${seq([K[1]],false)}</sub></span>`;
   case'mfrac':if(e.getAttribute('linethickness')==='0')return`<span class="pg"><span class="lp"></span><span class="in"><span class="fr nl"><span class="nu">${seq([K[0]],on)}</span><span class="de">${seq([K[1]],on)}</span></span></span><span class="rp"></span></span>`;
    return`<span class="fr"><span class="nu">${seq([K[0]],on)}</span><span class="de">${seq([K[1]],on)}</span></span>`;
   case'msqrt':return`<span class="sq">${RAD}<span class="ra">${seq(K,on)}</span></span>`;
   case'mover':return/^[‾¯ˉ]$/.test(tx(K[1]))?`<span class="ba">${seq([K[0]],on)}</span>`:`<span class="ht">${seq([K[0]],on)}</span>`;
   case'munderover':return`<span class="sm"><span class="up2">${seq([K[2]],false)}</span><span class="sg">Σ</span><span class="lo">${seq([K[1]],false)}</span></span>`;
   default:return seq(K,on)}}
 return{html:`<span class="mx">${node(root,!opt.plain)}</span>`,used}}
document.addEventListener('input',e=>{const t=e.target;if(!t.classList||!t.classList.contains('bx'))return;t.classList.remove('miss');
 if(t.dataset.v)document.querySelectorAll(`[data-v="${t.dataset.v}"]`).forEach(x=>{if(x!==t)x.value=t.value})});
document.addEventListener('keydown',e=>{const t=e.target;if(e.key!='Enter'||!t.classList||!t.classList.contains('bx'))return;e.preventDefault();
 const all=[...document.querySelectorAll('#app .bx')],nx=all[all.indexOf(t)+1];if(nx)nx.focus();else{t.blur();const b=document.querySelector('[data-act=calc]');if(b)b.click()}});
/* ===== Fórmulas propias (botón +) ===== */
const FNS=['asin','acos','atan','sin','cos','tan','log','ln','abs'];
const GREEK={alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ε',eta:'η',theta:'θ',lambda:'λ',mu:'μ',nu:'ν',rho:'ρ',sigma:'σ',tau:'τ',phi:'φ',chi:'χ',omega:'ω',Delta:'Δ',Sigma:'Σ',Omega:'Ω'};
const IDRE=/[A-Za-zα-ωΑ-Ω][A-Za-z0-9_]*/g;
const mergeF=()=>{const ov=new Map(S.misf.filter(o=>o.over).map(o=>[o.id,o]));D.formulas=[...D.fbase.map(f=>ov.get(f.id)||f),...S.misf.filter(o=>!o.over)]};
const plainOf=f=>(f.plain||'').replace(/([A-Za-zα-ωΑ-Ω])([₀-₉]+)/g,(m,a,d)=>a+'_'+[...d].map(c=>c.charCodeAt(0)-8320).join('')).replace(/²/g,'^2').replace(/³/g,'^3').replace(/−/g,'-').replace(/[·×]/g,'*').trim();
const normE=t=>t.replace(/\s+/g,'').replace(/\^\{([^}]*)\}/g,'^($1)').replace(/[{}]/g,'').replace(/\*|·/g,'×').replace(/²/g,'^2').replace(/³/g,'^3').replace(/sqrt\(/g,'√(').replace(/(^|[^A-Za-z0-9_])pi(?![A-Za-z0-9_])/g,'$1π');
const varsOf=t=>[...new Set((t.match(IDRE)||[]).filter(n=>n!='π'&&!FNS.includes(n)))];
const symHTML=v=>{v=GREEK[v]||v;const m=v.match(/^(.+?)_(.+)$/);return m?`${GREEK[m[1]]||m[1]}<sub>${GREEK[m[2]]||m[2]}</sub>`:v};
/* Texto escrito (F = m*a) → MathML apilado */
function mlExpr(src,BOX=true){
 const s=src.replace(/\s+/g,'').replace(/\*|·/g,'×').replace(/²/g,'^2').replace(/³/g,'^3').replace(/(^|[^A-Za-z0-9_])pi(?![A-Za-z0-9_])/g,'$1π');
 let i=0;const G=new Map(),bad=m=>{throw Error(m)};
 const mi=x=>`<mi>${x}</mi>`,mo=x=>`<mo>${x}</mo>`,mn=x=>`<mn>${x}</mn>`,un=x=>G.has(x)?G.get(x):x;
 const ID=new Map(),dv=n=>BOX?` data-v="${n}"`:'';
 const idm=(n,v)=>GREEK[n]?`<mi${v||''}>${GREEK[n]}</mi>`:n.length==1?`<mi${v||''}>${n}</mi>`:`<mi mathvariant="normal"${v||''}>${n}</mi>`;
 const atomStart=()=>{const c=s[i];return c!==undefined&&/[A-Za-z0-9α-ωΑ-Ω(√,.]/.test(c)};
 const close=()=>{if(s[i]!=')')bad('Falta cerrar un paréntesis');i++};
 function pAtom(){const c=s[i];if(c===undefined)bad('La fórmula está incompleta');
  if(c=='('){i++;const e=pExpr();close();const ml=`<mrow>${mo('(')}${e}${mo(')')}</mrow>`;G.set(ml,e);return ml}
  if(c=='√'){i++;if(s[i]!='(')bad('Después de sqrt va un paréntesis');i++;const e=pExpr();close();return `<msqrt>${e}</msqrt>`}
  const n=s.slice(i).match(/^(\d+(?:[.,]\d+)?|[.,]\d+)/);if(n){i+=n[0].length;return mn(n[0])}
  const f=s.slice(i).match(/^(asin|acos|atan|sin|cos|tan|log|ln|abs)\(/);
  if(f){i+=f[1].length+1;const e=pExpr();close();return f[1]=='abs'?`<mrow>${mo('|')}${e}${mo('|')}</mrow>`:`<mrow>${mi(f[1])}${mo('⁡')}<mrow>${mo('(')}${e}${mo(')')}</mrow></mrow>`}
  if(/[A-Za-zα-ωΑ-Ω]/.test(c)){const m=s.slice(i).match(/^[A-Za-zα-ωΑ-Ω][A-Za-z0-9]*/)[0];i+=m.length;const d=m.match(/^([A-Za-z])(\d+)$/);if(d)return `<msub${dv(m)}>${mi(d[1])}${mn(d[2])}</msub>`;const ml=idm(m,dv(m));ID.set(ml,m);return ml}
  bad('No entiendo el símbolo «'+c+'»')}
 function pScript(){if(s[i]=='{'){i++;const e=pExpr();if(s[i]!='}')bad('Falta cerrar una llave');i++;return e}
  if(s[i]=='(')return un(pAtom());
  const m=s.slice(i).match(/^(\d+|[A-Za-zα-ωΑ-Ω]+)/);if(!m)bad('Falta el valor del exponente o del subíndice');i+=m[0].length;return/^\d/.test(m[0])?mn(m[0]):idm(m[0])}
 function pPow(){const b=pAtom();let sub=null,sup=null,raw='';
  while(s[i]=='_'||s[i]=='^'){const t=s[i++];let sg='';if(s[i]=='-'||s[i]=='−'){i++;sg=mo('−')}const a0=i,v=pScript(),w=sg?`<mrow>${sg}${v}</mrow>`:v;if(t=='_'){sub=w;raw=s.slice(a0,i).replace(/[{}]/g,'')}else sup=w}
  if(sub&&!sup&&BOX&&ID.has(b))return `<msub data-v="${ID.get(b)}_${raw}">${b}${sub}</msub>`;
  return sub&&sup?`<msubsup>${b}${sub}${sup}</msubsup>`:sup?`<msup>${b}${sup}</msup>`:sub?`<msub>${b}${sub}</msub>`:b}
 function pTerm(){let acc=[pPow()];for(;;){const c=s[i];
  if(c=='×'){i++;acc.push(mo('·'));acc.push(pPow())}
  else if(c=='/'||c=='÷'){i++;const d=pPow();acc=[`<mfrac><mrow>${acc.length==1?un(acc[0]):acc.join('')}</mrow><mrow>${un(d)}</mrow></mfrac>`]}
  else if(atomStart())acc.push(pPow());else return acc.join('')}}
 function pExpr(){const p=[];if(s[i]=='-'||s[i]=='−'){i++;p.push(mo('−'))}p.push(pTerm());
  while(s[i]=='+'||s[i]=='-'||s[i]=='−'){p.push(mo(s[i]=='+'?'+':'−'));i++;p.push(pTerm())}return p.join('')}
 const e=pExpr();if(i<s.length)bad('No entiendo «'+s.slice(i,i+6)+'»');return e}
function buildF(text,deg=true){
 const t=text.trim();if(!t)throw Error('Escribe la fórmula.');const p=t.split('=');if(p.length>2)throw Error('Usa un solo signo =.');
 const rhs=p.length==2?p[1]:p[0],lhs=p.length==2?p[0]:'';
 if(!rhs.trim())throw Error('Falta la parte derecha de la fórmula.');if(p.length==2&&!lhs.trim())throw Error('Falta el nombre del resultado (a la izquierda del =).');
 const mathml=`<math display="block"><mrow>${lhs?mlExpr(lhs,false)+'<mo>=</mo>':''}${mlExpr(rhs)}</mrow></math>`;
 const expr=normE(rhs),vars=varsOf(expr);if(!vars.length)throw Error('La fórmula necesita al menos una variable (una letra).');
 const test={};vars.forEach(v=>test[v]=0.5);
 try{sciEval(expr,deg,0,test)}catch(e){if(/^(Expresión|Símbolo)/.test(e.message))throw Error('La fórmula no es válida: '+e.message.charAt(0).toLowerCase()+e.message.slice(1))}
 return{mathml,expr,vars,lhs:lhs.trim()}}
let AF=null,AFV='',AFB=false,AFO='';
function afCats(sub){return[...new Set(D.formulas.filter(f=>f.subject==sub).map(f=>f.cat))]}
function afOpen(id){AF=id?D.formulas.find(x=>x.id==id)||null:null;AFB=!!AF&&!AF.custom;AFO=AFB?plainOf(AF):'';AFV='';let p=$('#af');
 if(!p){p=document.createElement('div');p.id='af';p.className='af';document.body.appendChild(p);
  p.addEventListener('click',e=>{const b=e.target.closest('[data-af]');if(!b)return;b.dataset.af=='close'?afClose():afSave()});
  p.addEventListener('input',e=>afSync(e.target.id=='afS'));p.addEventListener('change',e=>afSync(e.target.id=='afS'))}
 const sub=AF?AF.subject:fsub;
 p.innerHTML=`<div class="af-bk" data-af="close"></div><div class="af-p"><div class="af-h"><b>${AF?'Editar fórmula':'Nueva fórmula'}</b><button data-af="close" aria-label="Cerrar">✕</button></div>
 <label>Materia<select id="afS">${D.career.semesters.map(sm=>`<optgroup label="${ORD[sm.n]||sm.n+'.º'} Semestre">${sm.items.map(k=>`<option value="${k}" ${k==sub?'selected':''}>${SUBJ()[k].name}</option>`).join('')}</optgroup>`).join('')}</select></label>
 <label>Sección (tema)<select id="afC"></select></label>
 <label id="afCnW" hidden>Nombre de la nueva sección<input id="afCn" placeholder="Ej.: Tema 6 · Mis fórmulas" autocomplete="off"></label>
 <label>Nombre de la fórmula<input id="afN" placeholder="Ej.: Segunda ley de Newton" autocomplete="off" value="${AF?esc(AF.name):''}"></label>
 <label>Fórmula<input id="afF" placeholder="F = m * a" autocomplete="off" autocapitalize="off" spellcheck="false" value="${AF?esc(AFB?AFO:AF.plain):''}"></label>
 <div class="af-pv" id="afPv"></div>
 <p class="af-hint">Usa <b>*</b> para multiplicar, <b>/</b> para dividir (se dibuja como fracción), <b>^</b> para potencias, <b>_</b> para subíndices (<b>x_i</b>), <b>sqrt( )</b>, <b>sin( )</b>, <b>cos( )</b>, <b>tan( )</b>, <b>log( )</b>, <b>ln( )</b> y <b>pi</b>. Cada letra o nombre distinto se pedirá como dato.</p>
 <div id="afV"></div>
 <label id="afDnW" hidden>Qué significa cada letra (una por línea, así: símbolo: significado)<textarea id="afDn" rows="6" autocomplete="off">${AFB?esc((AF.donde||[]).map(([a,b])=>a.replace(/<[^>]+>/g,'')+': '+b.replace(/<[^>]+>/g,'')).join('\n')):''}</textarea></label>
 <label>Unidad del resultado (opcional)<input id="afU" placeholder="Ej.: N, m/s, %" autocomplete="off" value="${AF?esc(AF.unit||''):''}"></label>
 <label>Ángulos (si usas sin, cos o tan)<select id="afD"><option value="1" ${AF&&AF.deg===false?'':'selected'}>Grados</option><option value="0" ${AF&&AF.deg===false?'selected':''}>Radianes</option></select></label>
 <div class="af-err" id="afE"></div><button class="btn" data-af="save">Guardar fórmula</button></div>`;
 afSync(true);p.hidden=false;document.body.style.overflow='hidden'}
function afClose(){const p=$('#af');if(p)p.hidden=true;document.body.style.overflow=''}
addEventListener('hashchange',afClose);
/* Mantiene al día secciones, vista previa y lista de variables */
function afSync(subChanged){
 const sub=$('#afS').value,C=$('#afC');
 if(subChanged||!C.options.length){const prev=C.value||(AF&&AF.cat)||'',cs=afCats(sub);
  C.innerHTML=cs.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('')+`<option value="__new">＋ Nueva sección…</option>`;
  C.value=cs.includes(prev)?prev:(cs[0]||'__new')}
 $('#afCnW').hidden=C.value!='__new';
 const pv=$('#afPv'),V=$('#afV');
 const same=AFB&&$('#afF').value.trim()==AFO;$('#afDnW').hidden=!same;
 if(same){pv.innerHTML=fixM(`<span class="fm2 fit"><span class="mw">${AF.mathml}</span></span>`);V.innerHTML='';AFV='';$('#afE').textContent='';fitMath();return}
 try{const b=buildF($('#afF').value,$('#afD').value=='1');pv.innerHTML=fixM(`<span class="fm2 fit"><span class="mw">${b.mathml}</span></span>`);
  const names=[...(b.lhs&&/^[A-Za-zα-ωΑ-Ω][A-Za-z0-9_]*$/.test(b.lhs)?[b.lhs]:[]),...b.vars],sig=names.join('|');
  if(sig!=AFV){const old={};V.querySelectorAll('[data-var]').forEach(x=>old[x.dataset.var]=x.value);const ex={};if(AF)(AF.donde||[]).forEach(([a,m])=>ex[a]=m);
   V.innerHTML=names.length?`<div class="fl">Qué significa cada letra (opcional)</div>`+names.map((n,k)=>`<label>${symHTML(n)}${k==0&&b.lhs==n?' (resultado)':''}<input data-var="${esc(n)}" placeholder="Ej.: fuerza, masa…" autocomplete="off" value="${esc(old[n]??ex[n]??'')}"></label>`).join(''):'';AFV=sig}
  $('#afE').textContent='';fitMath()}
 catch(e){pv.innerHTML=$('#afF').value.trim()?`<span class="af-bad">${esc(e.message)}</span>`:'<span class="af-ph">Aquí verás cómo se dibuja tu fórmula</span>';V.innerHTML='';AFV=''}}
function afSave(){
 const E=$('#afE'),name=$('#afN').value.trim(),sub=$('#afS').value,deg=$('#afD').value=='1';let cat=$('#afC').value;
 try{if(cat=='__new')cat=$('#afCn').value.trim();if(!cat)throw Error('Escribe el nombre de la nueva sección.');if(!name)throw Error('Escribe el nombre de la fórmula.');
  const text=$('#afF').value.trim();
  if(AFB&&text==AFO){const old=AF.donde||[],donde=$('#afDn').value.split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const k=l.indexOf(':');const a=(k<0?'':l.slice(0,k)).trim(),m=(k<0?l:l.slice(k+1)).trim(),h=old.find(([x])=>x.replace(/<[^>]+>/g,'')==a);return[h?h[0]:a,m]});
   const o={...AF,over:true,subject:sub,cat,name,unit:$('#afU').value.trim(),donde};
   S.misf=S.misf.some(x=>x.id==o.id)?S.misf.map(x=>x.id==o.id?o:x):[...S.misf,o];kvSet('misf',S.misf);mergeF();afClose();render();return}
  const b=buildF(text,deg),desc={};document.querySelectorAll('#afV [data-var]').forEach(x=>desc[x.dataset.var]=x.value.trim());
  const donde=[];if(b.lhs&&desc[b.lhs])donde.push([symHTML(b.lhs),desc[b.lhs]]);b.vars.forEach(v=>{if(desc[v])donde.push([symHTML(v),desc[v]])});
  const o={id:AF?AF.id:'u'+Date.now(),custom:true,over:AFB||!!(AF&&AF.over),subject:sub,cat,name,short:'',icon:'sigma',plain:text,mathml:b.mathml,expr:b.expr,deg,unit:$('#afU').value.trim(),donde,
   vars:b.vars.map(v=>({id:v,label:desc[v]?`${symHTML(v)} · ${esc(desc[v])}`:`Valor de ${symHTML(v)}`}))};
  S.misf=AF&&S.misf.some(x=>x.id==AF.id)?S.misf.map(x=>x.id==AF.id?o:x):[...S.misf,o];kvSet('misf',S.misf);mergeF();afClose();
  const h='#/formulario/'+sub;if(location.hash==h)render();else location.hash=h}
 catch(e){E.textContent=e.message}}

/* ===== Calculadora científica estilo Casio (sin eval: analizador propio) ===== */
const E_=m=>{throw Error(m)},isInt=Number.isInteger;let AUX=null;
const fct=n=>{if(!isInt(n)||n<0)E_('n! requiere un entero mayor o igual a 0');if(n>170)E_('n! demasiado grande');let r=1;for(let k=2;k<=n;k++)r*=k;return r};
const combN=(n,r)=>{if(!isInt(n)||!isInt(r)||n<0||r<0||r>n)E_('nCr: n y r enteros con 0 ≤ r ≤ n');const k=Math.min(r,n-r);let c=1;for(let j=1;j<=k;j++)c=c*(n-k+j)/j;return Math.round(c)};
const SFN='asinh|acosh|atanh|sinh|cosh|tanh|asin|acos|atan|sin|cos|tan|log|ln|abs|cbrt|exp|Floor|Ceil|Int|Rnd|sgn|GCD|LCM|RanInt|Pol|Rec|logb|rt';
const SFR=new RegExp('^('+SFN+')(?=\\()'),SFR2=new RegExp('^('+SFN+')'),LZR=/^(Σ|Π|∫|ddx)(?=\()/;
function sciEval(src,deg=true,ans=0,vars=null,pre=0){
 const s=src.replace(/\s+/g,''),err=E_,names=vars?Object.keys(vars).sort((a,b)=>b.length-a.length):[];let i=0;
 const rad=x=>deg?x*Math.PI/180:x,back=x=>deg?x*180/Math.PI:x,clean=x=>Math.abs(x)<1e-12?0:x;
 const starts=()=>{const c=s[i];if(c===undefined)return false;const t=s.slice(i);
  return /[0-9,(πe√ΣΠ∫]/.test(c)||/^(Ans|PreAns|Ran#|ddx)/.test(t)||names.some(n=>t.startsWith(n))||SFR.test(t)};
 function f1(n,a){switch(n){
  case'sin':return clean(Math.sin(rad(a)));case'cos':return clean(Math.cos(rad(a)));
  case'tan':if(deg&&Math.abs(((a%180)+180)%180-90)<1e-9)err('tan no está definida en ese ángulo');return clean(Math.tan(rad(a)));
  case'asin':if(Math.abs(a)>1)err('sin⁻¹ solo admite valores entre −1 y 1');return back(Math.asin(a));
  case'acos':if(Math.abs(a)>1)err('cos⁻¹ solo admite valores entre −1 y 1');return back(Math.acos(a));
  case'atan':return back(Math.atan(a));
  case'sinh':return Math.sinh(a);case'cosh':return Math.cosh(a);case'tanh':return Math.tanh(a);case'asinh':return Math.asinh(a);
  case'acosh':if(a<1)err('cosh⁻¹ requiere x ≥ 1');return Math.acosh(a);
  case'atanh':if(Math.abs(a)>=1)err('tanh⁻¹ requiere |x| < 1');return Math.atanh(a);
  case'log':if(a<=0)err('log: el valor debe ser positivo');return Math.log10(a);
  case'ln':if(a<=0)err('ln: el valor debe ser positivo');return Math.log(a);
  case'cbrt':return Math.cbrt(a);case'exp':return Math.exp(a);
  case'Floor':return Math.floor(a);case'Ceil':return Math.ceil(a);case'Int':return Math.trunc(a);
  case'Rnd':return +a.toPrecision(10);case'sgn':return Math.sign(a);default:return Math.abs(a)}}
 function call(n,A){const[a,b]=A;
  if(/^(GCD|LCM|RanInt|logb|Pol|Rec|rt)$/.test(n)&&b===undefined)err('Falta un argumento (sepáralos con ;)');
  switch(n){
  case'GCD':case'LCM':{if(!isInt(a)||!isInt(b))err('GCD y LCM requieren enteros');let x=Math.abs(a),y=Math.abs(b);while(y)[x,y]=[y,x%y];return n=='GCD'?x:(x?Math.abs(a*b)/x:0)}
  case'RanInt':return Math.floor(a+Math.random()*(b-a+1));
  case'logb':if(a<=0||a==1||b<=0)err('logₐb: base y argumento positivos (base ≠ 1)');return Math.log(b)/Math.log(a);
  case'rt':if(a==0)err('El índice de la raíz no puede ser 0');if(b<0){if(isInt(a)&&Math.abs(a)%2==1)return -Math.pow(-b,1/a);err('Raíz par de un número negativo')}return Math.pow(b,1/a);
  case'Pol':{const r=Math.hypot(a,b);AUX=['r',r,'θ',back(Math.atan2(b,a))];return r}
  case'Rec':{const x=clean(a*Math.cos(rad(b))),y=clean(a*Math.sin(rad(b)));AUX=['x',x,'y',y];return x}
  default:return f1(n,a)}}
 function args(){if(s[i]!='(')err('Falta (');i++;const a=[];if(s[i]!=')')for(;;){a.push(expr());if(s[i]==';'){i++;continue}break}if(s[i]==')')i++;return a}
 function raw(){if(s[i]!='(')err('Falta (');i++;let d=0,st=i;const p=[];for(;i<s.length;i++){const c=s[i];if(c=='(')d++;else if(c==')'){if(!d)break;d--}else if(c==';'&&!d){p.push(s.slice(st,i));st=i+1}}p.push(s.slice(st,i));if(i<s.length)i++;return p}
 function lazy(n){const P=raw(),ev=(t,v)=>sciEval(t,deg,ans,{...(vars||{}),...v},pre);
  if(n=='ddx'){const[b,at]=P;if(at===undefined||!at)err('Falta el punto x');const x=ev(at,{}),g=t=>ev(b,{X:t}),h=1e-3*Math.max(1,Math.abs(x)),D=h=>(g(x+h)-g(x-h))/(2*h);return +((4*D(h/2)-D(h))/3).toPrecision(10)}
  const[lo,hi,b]=P;if(b===undefined||!lo||!hi)err('Faltan datos en '+n);const a=ev(lo,{}),z=ev(hi,{});
  if(n=='∫'){const N=2000,h=(z-a)/N;let t=ev(b,{X:a})+ev(b,{X:z});for(let k=1;k<N;k++)t+=(k%2?4:2)*ev(b,{X:a+k*h});return +(t*h/3).toPrecision(10)}
  if(!isInt(a)||!isInt(z))err('Los límites de '+n+' deben ser enteros');if(z-a>1e6)err('Rango demasiado grande');
  let t=n=='Σ'?0:1;for(let k=a;k<=z;k++){const v=ev(b,{X:k});if(n=='Σ')t+=v;else t*=v}return t}
 function arg(){if(s[i]=='('){i++;const v=expr();if(s[i]==')')i++;return v}return power()}
 function prim(){const c=s[i];if(c===undefined)err('Expresión incompleta');
  if(c=='('){i++;const v=expr();if(s[i]==')')i++;return v}
  const m=s.slice(i).match(/^(\d+(?:,\d*)?|,\d+)(E[+−-]?\d+)?/);
  if(m){i+=m[0].length;return parseFloat(m[1].replace(',','.')+(m[2]?'e'+m[2].slice(1).replace('−','-'):''))}
  const t=s.slice(i);let f=t.match(LZR);if(f){i+=f[0].length;return lazy(f[0])}
  f=t.match(SFR);if(f){i+=f[0].length;return call(f[0],args())}
  if(t.startsWith('PreAns')){i+=6;return pre}if(t.startsWith('Ans')){i+=3;return ans}
  if(t.startsWith('Ran#')){i+=4;return Math.round(Math.random()*1000)/1000}
  for(const n of names)if(t.startsWith(n)){i+=n.length;return vars[n]}
  if(c=='π'){i++;return Math.PI}if(c=='e'){i++;return Math.E}
  if(c=='√'){i++;const a=arg();if(a<0)err('Raíz de un número negativo');return Math.sqrt(a)}
  f=t.match(SFR2);if(f){i+=f[0].length;return call(f[0],[arg()])}
  err('Símbolo no válido: '+c)}
 function post(){let v=prim();for(;;){if(s[i]=='!'){i++;v=fct(v)}else if(s[i]=='%'){i++;v/=100}else if(s[i]=='°'){i++;v=deg?v:v*Math.PI/180}else return v}}
 function power(){const b=post();if(s[i]=='^'){i++;const e=unary(),r=Math.pow(b,e);if(isNaN(r))err('Resultado no definido');return r}return b}
 function unary(){if(s[i]=='−'||s[i]=='-'){i++;return -unary()}if(s[i]=='+'){i++;return unary()}return power()}
 function pc(){let v=unary();for(;;){
  if(s.startsWith('nPr',i)){i+=3;const r=unary();if(!isInt(v)||!isInt(r)||v<0||r<0||r>v)err('nPr: n y r enteros con 0 ≤ r ≤ n');v=fct(v)/fct(v-r)}
  else if(s.startsWith('nCr',i)){i+=3;v=combN(v,unary())}
  else if(s.startsWith('mod',i)){i+=3;const d=unary();if(!d)err('mod: no se puede dividir entre cero');v=v-d*Math.floor(v/d)}
  else return v}}
 function term(){let v=pc();for(;;){const c=s[i];
  if(c=='×'||c=='*'){i++;v*=pc()}
  else if(c=='÷'||c=='/'){i++;const d=pc();if(d==0)err('No se puede dividir entre cero');v/=d}
  else if(starts())v*=pc();else return v}}
 function expr(){let v=term();while(s[i]=='+'||s[i]=='−'||s[i]=='-'){const o=s[i++],r=term();v=o=='+'?v+r:v-r}return v}
 const v=expr();if(i<s.length)err('Expresión no válida');if(!isFinite(v))err('Resultado no definido');return v}
/* Φ(z) por Simpson; Φ⁻¹ por bisección */
const Phi=z=>{const a=Math.abs(z);if(a>10)return z>0?1:0;if(a===0)return .5;const N=2000,h=a/N;let s=1+Math.exp(-a*a/2);
 for(let i=1;i<N;i++){const t=i*h;s+=(i%2?4:2)*Math.exp(-t*t/2)}const I=s*h/3/Math.sqrt(2*Math.PI);return z>0?.5+I:.5-I};
const invPhi=p=>{let a=-10,b=10;for(let k=0;k<80;k++){const m=(a+b)/2;Phi(m)<p?a=m:b=m}return(a+b)/2};
/* Formato de resultados */
const SCI={deg:true,ans:0,pre:0,eq:false,sh:false,al:false,hyp:false,sd:false,eng:false,err:'',res:'',aux:null,pend:null,dec:'.',dk:false,fid:null,hist:[],
 mem:{A:0,B:0,C:0,D:0,E:0,F:0,X:0,Y:0,M:0}};
const sciFmt=x=>{if(!isFinite(x))return 'Error';const a=Math.abs(x);let t;
 if(SCI.eng&&x!=0){const e=Math.floor(Math.log10(a)/3)*3;t=`${+(x/10**e).toPrecision(10)}E${e}`}
 else if(a!=0&&(a>=1e10||a<1e-9)){const[m,e]=x.toExponential(9).split('e');t=`${+m}E${+e}`}else t=String(+x.toPrecision(10));
 return t.replace('.',SCI.dec).replace('-','−')};
function cf(y){let h1=1,h2=0,k1=0,k2=1,b=y;for(let n=0;n<24;n++){const a=Math.floor(b),h=a*h1+h2,k=a*k1+k2;h2=h1;h1=h;k2=k1;k1=k;if(Math.abs(y-h/k)<1e-9*Math.max(1,y))return k<=1e4?[h,k]:null;if(b-a<1e-12)return null;b=1/(b-a)}return null}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function exact(x){if(!isFinite(x)||isInt(x)||!x)return null;const sg=x<0?'−':'',ax=Math.abs(x),F=(n,d)=>d==1?`${sg}${n}`:`${sg}<span class="fr"><span class="nu">${n}</span><span class="de">${d}</span></span>`;
 let r=cf(ax);if(r)return F(r[0],r[1]);
 r=cf(ax/Math.PI);if(r&&r[0]<=1000&&r[1]<=1000)return F((r[0]>1?r[0]:'')+'π',r[1]);
 r=cf(ax*ax);if(r&&r[1]<=1000&&r[0]*r[1]<=1e7){let m=r[0]*r[1],c=1,t=m;for(let f=2;f*f<=t;f++)while(t%(f*f)==0){c*=f;t/=f*f}
  if(t>1){const g=gcd(c,r[1]);return F((c/g>1?c/g:'')+'√'+t,r[1]/g)}}
 return null}
/* ---- Pantalla natural: filas y nodos editables con flechas ---- */
const NSL={frac:2,sqrt:1,nroot:2,abs:1,logb:2,sum:3,prod:3,int:3,ddx:2};
const mkRow=(node,k)=>({it:[],node,k}),mkNode=(t,n)=>{const nd={t,s:[]};for(let k=0;k<n;k++)nd.s.push(mkRow(nd,k));return nd};
let CR=mkRow(null,0),CC={r:CR,i:0};
const sciReset=()=>{CR=mkRow(null,0);CC={r:CR,i:0};SCI.err='';SCI.aux=null};
const addC=v=>{CC.r.it.splice(CC.i,0,{c:v});CC.i++};
const addText=t=>{[...t].forEach(ch=>addC(ch=='.'?',':ch))};
function addN(nd,into){const r=CC.r;r.it.splice(CC.i,0,nd);nd.row=r;CC.i++;if(into!=null)CC={r:nd.s[into],i:0};return nd}
const addNode=(t,into)=>addN(mkNode(t,NSL[t]),into==null?0:into);
function addSup(txt){const nd=mkNode('sup',1);addN(nd);if(txt!=null)[...txt].forEach(ch=>nd.s[0].it.push({c:ch}));else CC={r:nd.s[0],i:0}}
function insFrac(){const r=CC.r,j=CC.i;let st=j;const isNum=x=>x.c&&/^([0-9,]|π|e|Ans|[A-FXYM])$/.test(x.c);
 if(j>0&&r.it[j-1].c==')'){let d=0;for(let q=j-1;q>=0;q--){const c=r.it[q].c;if(c==')')d++;else if(c&&c.endsWith('('))d--;if(d==0){st=q;break}}}
 else while(st>0&&isNum(r.it[st-1]))st--;
 let taken=r.it.splice(st,j-st);if(taken.length>2&&taken[0].c=='('&&taken[taken.length-1].c==')')taken=taken.slice(1,-1);
 const nd=mkNode('frac',2);r.it.splice(st,0,nd);nd.row=r;taken.forEach(x=>{nd.s[0].it.push(x);if(x.t)x.row=nd.s[0]});
 CC={r:nd.s[taken.length?1:0],i:0}}
function mvR(){const{r,i}=CC;if(i<r.it.length){const x=r.it[i];if(x.t)CC={r:x.s[0],i:0};else CC.i++;return}
 const nd=r.node;if(!nd)return;if(r.k<nd.s.length-1)CC={r:nd.s[r.k+1],i:0};else{const pr=nd.row;CC={r:pr,i:pr.it.indexOf(nd)+1}}}
function mvL(){const{r,i}=CC;if(i>0){const x=r.it[i-1];if(x.t){const lr=x.s[x.s.length-1];CC={r:lr,i:lr.it.length}}else CC.i--;return}
 const nd=r.node;if(!nd)return;if(r.k>0){const pr=nd.s[r.k-1];CC={r:pr,i:pr.it.length}}else{const pr=nd.row;CC={r:pr,i:pr.it.indexOf(nd)}}}
function mvV(d){for(let rr=CC.r;rr.node;rr=rr.node.row){const nd=rr.node,t=nd.t;let to=-1;
  if(t=='frac'||t=='nroot'||t=='logb'||t=='ddx'){if((d>0&&rr.k==0)||(d<0&&rr.k==1))to=d>0?1:0}
  else if(t=='sum'||t=='prod'||t=='int'){if(d<0&&rr.k==0)to=1;else if(d>0&&rr.k==1)to=0}
  if(to>=0){const tr=nd.s[to];CC={r:tr,i:Math.min(CC.r==rr?CC.i:0,tr.it.length)};return}}
 if(d>0&&CC.r.node&&CC.r.node.t=='sup')mvR()}
const rowEmpty=r=>!r.it.length;
function bs(){const{r,i}=CC;
 if(i>0){const x=r.it[i-1];if(x.t){if(x.s.every(rowEmpty)){r.it.splice(i-1,1);CC.i--}else{const lr=x.s[x.s.length-1];CC={r:lr,i:lr.it.length}}}else{r.it.splice(i-1,1);CC.i--}return}
 const nd=r.node;if(!nd)return;const pr=nd.row,ix=pr.it.indexOf(nd);if(nd.s.every(rowEmpty))pr.it.splice(ix,1);CC={r:pr,i:ix}}
const serI=x=>{if(x.c!==undefined)return x.c;const[a,b,c]=x.s.map(ser);switch(x.t){
 case'frac':return`((${a})÷(${b}))`;case'sqrt':return`√(${a})`;case'sup':return`^(${a})`;case'abs':return`abs(${a})`;
 case'nroot':return`rt(${a};${b})`;case'logb':return`logb(${a};${b})`;
 case'sum':return`Σ(${a};${b};${c})`;case'prod':return`Π(${a};${b};${c})`;case'int':return`∫(${a};${b};${c})`;default:return`ddx(${a};${b})`}};
const ser=r=>r.it.map(serI).join('');
const PAR=s=>s.replace(/[()\[\]]/g,'<span class="pr">$&</span>'),CURH='<span class="sc-cur"></span>',FNL={'asin(':'sin⁻¹(','acos(':'cos⁻¹(','atan(':'tan⁻¹(','asinh(':'sinh⁻¹(','acosh(':'cosh⁻¹(','atanh(':'tanh⁻¹('};
function rowH(r){let h='';const here=CC.r==r;r.it.forEach((x,i)=>{if(here&&CC.i==i)h+=CURH;h+=itemH(x)});if(here&&CC.i==r.it.length)h+=CURH;return r.node&&!r.it.length?`<span class="ph">${h}</span>`:h}
function itemH(x){if(x.c!==undefined){const c=x.c;return`<span class="ch${'+−×÷='.includes(c)||/^(nPr|nCr|mod)$/.test(c)?' o':''}">${PAR(c==','?SCI.dec:FNL[c]||c)}</span>`}
 const[a,b,c]=x.s;switch(x.t){
  case'frac':return`<span class="fr"><span class="nu">${rowH(a)}</span><span class="de">${rowH(b)}</span></span>`;
  case'sqrt':return`<span class="sq">${RAD}<span class="ra">${rowH(a)}</span></span>`;
  case'sup':return`<sup class="sp">${rowH(a)}</sup>`;
  case'abs':return`<span class="ab">|</span>${rowH(a)}<span class="ab">|</span>`;
  case'logb':return`<span class="ch">log</span><sub class="sp">${rowH(a)}</sub><span class="ch pr">(</span>${rowH(b)}<span class="ch pr">)</span>`;
  case'sum':case'prod':case'int':{const g=x.t=='sum'?'Σ':x.t=='prod'?'Π':'∫';return`<span class="sm"><span class="up2">${rowH(b)}</span><span class="sg">${g}</span><span class="lo">${x.t=='int'?'':'X='}${rowH(a)}</span></span>${rowH(c)}${x.t=='int'?'<span class="ch"> d<i>x</i></span>':''}`}
  case'ddx':return`<span class="fr"><span class="nu">d</span><span class="de">d<i>x</i></span></span><span class="ch pr">(</span>${rowH(a)}<span class="ch pr">)</span><sub class="sp">x=${rowH(b)}</sub>`;
  default:return`<span class="sq"><sup class="ix">${rowH(a)}</sup>${RAD}<span class="ra">${rowH(b)}</span></span>`}}
/* ---- Teclado: [id, etiqueta, id con SHIFT, id con ALPHA, clase] ---- */
const LB={eq:'=',solve:'SOLVE',ddx:'d/dx','!':'x!',cbrt:'∛',cube:'x³',nroot:'ˣ√','10x':'10ˣ',ex:'eˣ',abs:'|x|',asin:'sin⁻¹',acos:'cos⁻¹',atan:'tan⁻¹',sto:'STO',mminus:'M−',const:'CONST',clrall:'CLR ALL',func:'FUNC',stat:'STAT',distr:'DISTR',hist:'History',sum:'Σ',prod:'Π','Ran#':'Ran#',PreAns:'PreAns'};
const KR=[
 [['shift','SHIFT',0,0,'m'],['alpha','ALPHA',0,0,'m'],'DPAD',['mode','MODE',0,0,'m'],['2nd','2nd',0,0,'m'],
  ['calc','CALC','solve','eq'],['int','∫dx','ddx',';'],['inv','x⁻¹','!'],['logb','Logₓy','sum','prod']],
 [['frac','<span class="fq"><b>a</b><b>b</b></span>'],['sqrt','√x','cbrt','mod'],['sq','x²','cube'],['pow','xʸ','nroot'],['log','Log','10x'],['ln','Ln','ex'],
  ['neg','(−)',0,'A'],['deg','°′″',0,'B'],['hyp','hyp','abs','C'],['sin','Sin','asin','D'],['cos','Cos','acos','E'],['tan','Tan','atan','F'],
  ['rcl','RCL','sto'],['eng','ENG'],['(','(','%'],[')',')',';','X'],['sd','S⇔D',0,'Y'],['mplus','M+','mminus','M']],
 [['7','7','const',0,'n'],['8','8',0,0,'n'],['9','9',0,0,'n'],['bs','⌫',0,0,'r'],['ac','AC','clrall',0,'r'],
  ['4','4',0,0,'n'],['5','5',0,0,'n'],['6','6','func',0,'n'],['×','×','nPr','GCD','o'],['÷','÷','nCr','LCM','o'],
  ['1','1','stat',0,'n'],['2','2',0,0,'n'],['3','3','distr',0,'n'],['+','+','Pol','Ceil','o'],['−','−','Rec','Floor','o'],
  ['0','0',0,0,'n'],[',','.','Ran#','RanInt','n'],['exp','Exp','π','e'],['ans','Ans','PreAns'],['=','=','hist',0,'g']]];
const kc=([id,l,sh,al,cl])=>`<div class="kc"><span class="kl">${sh?`<i class="s">${LB[sh]||sh}</i>`:''}${al?`<i class="a">${LB[al]||al}</i>`:''}</span><button class="k k${cl||'f'}" data-k="${id}" ${sh?`data-s="${sh}"`:''} ${al?`data-a="${al}"`:''} ${id=='shift'?'id="sciSh"':id=='alpha'?'id="sciAl"':''}>${l}</button></div>`;
const DPAD='<div class="dpad"><button data-k="▲" class="au" aria-label="Arriba">▲</button><button data-k="◀" class="al" aria-label="Izquierda">◀</button><button data-k="▶" class="ar" aria-label="Derecha">▶</button><button data-k="▼" class="ad" aria-label="Abajo">▼</button></div>';
const $o=()=>$('#sciO'),OV=h=>{$o().innerHTML=h;$o().hidden=false},OVX=()=>{$o().hidden=true};
const ovh=t=>`<div class="ov-h"><b>${t}</b><button data-sk="ox" aria-label="Cerrar">✕</button></div>`;
function guideHTML(fid){const f=fid&&D.formulas.find(x=>x.id==fid);if(!f)return '';
 const fx=f.mathml?tintMath(f.mathml):`<code>${esc(f.tex||f.plain||'')}</code>`,
  dd=(f.donde&&f.donde.length?f.donde:(f.vars||[]).map(v=>[v.id,v.meaning||v.label||''])).map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('');
 return fixM(`<div class="gf fit"><span class="mw">${fx}</span></div><ul class="gd">${dd}</ul><button class="gt" data-sk="gtog" aria-label="Contraer o expandir">▴</button>`)}
function frGuide(k){const[st,n]=k.split(':'),[sid,tid]=st.split('/'),h=(((D.sub[sid]||{}).content||{})[tid]||{}).frm?.[+n];if(!h)return'';
 const m=/<div class="fm">([\s\S]*?)<\/div><\/div>(<ul class="dd">[\s\S]*?<\/ul>)?/.exec(h);if(!m)return'';
 return fixM(`<div class="gf fit"><span class="mw">${tintMath(m[1])}</span></div>${(m[2]||'').replace('class="dd"','class="gd"')}<button class="gt" data-sk="gtog" aria-label="Contraer o expandir">▴</button>`)}
const SV=(p,s=20,w=1.8)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICO_LIST=SV('<circle cx="4.5" cy="6" r="1.2" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="1.2" fill="currentColor" stroke="none"/><path d="M9.5 6H21M9.5 12H21M9.5 18H21"/>'),
 ICO_MOON=SV('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
 ICO_SUN=SV('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
 ICO_X=SV('<path d="M6 6l12 12M18 6 6 18"/>',16,2.2),
 ICO_GEAR=SV(I.gear,20,1.9);
const ICO_PASTE=SV('<rect x="8" y="3" width="8" height="4" rx="1"/><path d="M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2"/>',20,1.9);
function thIcon(){const b=document.querySelector('#sci [data-sk="theme"]');if(!b)return;const t=SCI.dk?'sun':'moon';if(b.dataset.t!==t){b.dataset.t=t;b.innerHTML=SCI.dk?ICO_SUN:ICO_MOON;b.setAttribute('aria-label',SCI.dk?'Cambiar a tema claro':'Cambiar a tema oscuro')}}
function sciOpen(fid,gh){let p=$('#sci');
 if(!p){p=document.createElement('div');p.id='sci';p.className='sci';
  p.innerHTML=`<div class="sci-bk" data-sk="close"></div><div class="sci-p" id="sciP"><div class="sci-h"><b>Calculadora científica</b><button data-sk="paste" aria-label="Pegar">${ICO_PASTE}</button><button data-sk="hist" aria-label="Historial">${ICO_LIST}</button><button data-sk="mode" aria-label="Ajustes y modos">${ICO_GEAR}</button><button data-sk="theme" data-t="moon" aria-label="Cambiar a tema oscuro">${ICO_MOON}</button><button data-sk="close" aria-label="Cerrar">${ICO_X}</button></div>
  <div class="sci-g" id="sciG" hidden></div>
  <div class="sci-d"><div class="sci-s" id="sciM"></div><div id="sciE" class="mx"></div><div id="sciR"></div></div>
  <div class="sci-k c6">${KR[0].map(k=>k=='DPAD'?DPAD:kc(k)).join('')}${KR[1].map(kc).join('')}</div><div class="sci-k c5">${KR[2].map(kc).join('')}</div><div class="sci-o" id="sciO" hidden></div></div>`;
  p.addEventListener('click',e=>{const b=e.target.closest('[data-k],[data-sk]');if(!b)return;b.dataset.sk?sciSk(b.dataset.sk,b):sciKey(b.dataset.k,b)});
  document.body.appendChild(p);
  Promise.all(['deg','dec','dk'].map(k=>kvGet(k).catch(()=>undefined))).then(([d,c,k])=>{if(typeof d=='boolean')SCI.deg=d;if(c)SCI.dec=c;if(typeof k=='boolean')SCI.dk=k;sciDraw()})}
 SCI.fid=fid||null;const g=$('#sciG'),hg=gh||(fid?guideHTML(fid):'');g.hidden=!hg;g.classList.remove('col');g.innerHTML=hg;OVX();
 p.hidden=false;document.body.style.overflow='hidden';document.documentElement.classList.add('sci-lock');sciDraw();if(hg)fitMath()}
function sciClose(){const p=$('#sci');if(p)p.hidden=true;document.body.style.overflow='';document.documentElement.classList.remove('sci-lock')}
addEventListener('hashchange',sciClose);
const ANN=(on,t)=>`<span class="${on?'on':''}">${t}</span>`;
function sciDraw(){const E=$('#sciE');if(!E)return;E.innerHTML=rowH(CR);const t=ser(CR),S_=SCI;let r='';
 if(S_.err)r=esc(S_.err);else if(S_.eq)r=S_.res;else if(t){try{r='= '+sciFmt(sciEval(t,S_.deg,S_.ans,S_.mem,S_.pre))}catch(e){r=''}}
 const R=$('#sciR');R.innerHTML=r;R.classList.toggle('bad',!!S_.err);R.classList.toggle('big',S_.eq&&!S_.err);
 $('#sciM').innerHTML=ANN(S_.sh,'S')+ANN(S_.al,'A')+ANN(S_.pend,S_.pend=='sto'?'STO':'RCL')+ANN(S_.hyp,'hyp')+ANN(S_.eng,'ENG')+ANN(S_.sd,'S⇔D')+`<span class="rt" data-sk="deg">${S_.deg?'DEG':'RAD'}</span>`;
 const dk=document.querySelector('#sci [data-k=","]');if(dk)dk.textContent=S_.dec;$('#sciSh').classList.toggle('on',S_.sh);$('#sciAl').classList.toggle('on',S_.al);thIcon();$('#sciP').classList.toggle('dk',S_.dk);
 const c=E.querySelector('.sc-cur');if(c)c.scrollIntoView({block:'nearest',inline:'nearest'})}
function showRes(){const S_=SCI;let h=(S_.sd&&exact(S_.ans))||sciFmt(S_.ans);if(S_.aux)h+=`<small>${S_.aux[0]} = ${sciFmt(S_.aux[1])} ; ${S_.aux[2]} = ${sciFmt(S_.aux[3])}</small>`;S_.res=h}
function snap(){const sv=CC;CC={r:null,i:-1};const h=rowH(CR);CC=sv;return h}
function doEval(){const S_=SCI,t=ser(CR);if(!t)return;
 try{if(t.includes('='))E_('Para ecuaciones usa SOLVE');AUX=null;const v=sciEval(t,S_.deg,S_.ans,S_.mem,S_.pre);S_.pre=S_.ans;S_.ans=v;S_.aux=AUX;S_.eq=true;showRes();S_.hist.unshift({h:snap(),r:S_.res,v:sciFmt(v)});S_.hist.length=Math.min(S_.hist.length,40)}
 catch(e){S_.err=e.message=='Expresión incompleta'?'Completa los cuadritos vacíos':e.message}sciDraw()}
const usedVars=t=>[...new Set((t.replace(/(\d)E([+−-]?\d)/g,'$1$2').replace(/Floor|Ceil|GCD|LCM|RanInt|Ran#|PreAns|Ans|Pol|Rec|Int|Rnd|nPr|nCr/g,'').match(/[A-FXYM]/g)||[]))];
function varDlg(solve){const S_=SCI,t=ser(CR);if(!t)return sciDraw();const vs=usedVars(t);if(solve&&!vs.includes('X'))vs.unshift('X');
 if(!vs.length)return doEval();
 OV(ovh(solve?'SOLVE · valores':'CALC · valores')+`<div class="cv">${vs.map(v=>`<label><span>${v}${solve&&v=='X'?' (valor inicial)':''} =</span><input data-cv="${v}" inputmode="decimal" value="${sciFmt(S_.mem[v]).replace('−','-')}"></label>`).join('')}</div><button class="ob" data-sk="${solve?'solve':'calcgo'}">${solve?'Resolver':'Evaluar'}</button>`)}
const readNum=v=>{const n=parseFloat(String(v).replace(',','.').replace('−','-'));return isNaN(n)?0:n};
function runVars(solve){const S_=SCI;$o().querySelectorAll('[data-cv]').forEach(x=>S_.mem[x.dataset.cv]=readNum(x.value));OVX();
 if(!solve)return doEval();
 try{const t=ser(CR).split('=');if(t.length>2)E_('Solo puede haber un signo =');const L=t[0],R=t[1]||'0',ev=(e,x)=>sciEval(e,S_.deg,S_.ans,{...S_.mem,X:x},S_.pre),f=x=>ev(L,x)-ev(R,x);
  const ok=(x,y)=>isFinite(x)&&Math.abs(y)<1e-9*Math.max(1,Math.abs(x));let x=S_.mem.X,found=null;
  for(let k=0;k<80&&found===null;k++){try{const y=f(x),h=1e-6*Math.max(1,Math.abs(x)),d=(f(x+h)-f(x-h))/(2*h);if(Math.abs(y)<1e-13){found=x;break}if(!d||!isFinite(d))break;const nx=x-y/d;if(Math.abs(nx-x)<1e-13*Math.max(1,Math.abs(x))){found=nx;break}x=nx}catch(e){break}}
  if(found===null||!ok(found,(()=>{try{return f(found)}catch(e){return 1}})())){found=null;let a=-1000,fa;try{fa=f(a)}catch(e){fa=NaN}
   for(let k=1;k<=4000&&found===null;k++){const b=-1000+k*.5;let fb;try{fb=f(b)}catch(e){fb=NaN}
    if(isFinite(fa)&&isFinite(fb)&&fa*fb<=0){let lo=a,hi=b,flo=fa;for(let j=0;j<200;j++){const m=(lo+hi)/2,fm=f(m);if(flo*fm<=0)hi=m;else{lo=m;flo=fm}}found=(lo+hi)/2}a=b;fa=fb}}
  if(found===null)E_('No se encontró solución: prueba otro valor inicial');
  found=+found.toPrecision(12);S_.mem.X=found;S_.pre=S_.ans;S_.ans=found;S_.aux=null;S_.eq=true;S_.res='X = '+sciFmt(found);
 }catch(e){S_.err=e.message}sciDraw()}
const menu=(t,items)=>OV(ovh(t)+`<div class="ml">${items.map(([l,id])=>`<button data-sk="${id}">${l}</button>`).join('')}</div>`);
const CONSTS=[['Velocidad de la luz c','299792458'],['Gravedad estándar g','9.80665'],['Gravitación G','6.6743E−11'],['Planck h','6.62607015E−34'],['Avogadro Nₐ','6.02214076E23'],['Gases R','8.314462618'],['Boltzmann k','1.380649E−23'],['Carga elemental e','1.602176634E−19'],['Permitividad ε₀','8.8541878128E−12'],['Permeabilidad μ₀','1.25663706212E−6'],['Masa del electrón','9.1093837015E−31'],['Masa del protón','1.67262192369E−27']];
const EXTRA=[['sinh','sinh('],['cosh','cosh('],['tanh','tanh('],['sinh⁻¹','asinh('],['cosh⁻¹','acosh('],['tanh⁻¹','atanh('],['∛x','cbrt('],['eˣ (exp)','exp('],['Int (parte entera)','Int('],['Floor (piso)','Floor('],['Ceil (techo)','Ceil('],['Rnd (redondear)','Rnd('],['sgn (signo)','sgn('],['GCD (mcd)','GCD('],['LCM (mcm)','LCM('],['Ran#','Ran#'],['RanInt(a;b)','RanInt(']];
const nums=t=>t.split(/[\s;]+/).filter(Boolean).map(s=>parseFloat(s.replace(',','.').replace('−','-')));
const med=a=>{const n=a.length;return n%2?a[(n-1)/2]:(a[n/2-1]+a[n/2])/2};
const ores=R=>`<div class="ores">${R.map(([l,v])=>{const t=typeof v=='number'?sciFmt(v):v;return`<button data-sk="ins" data-v="${t}"><span>${l}</span><b>${t}</b></button>`}).join('')}</div><p class="oh">Toca un resultado para insertarlo en la calculadora.</p>`;
function statUI(){OV(ovh('Estadística')+`<label class="ol">Datos X<textarea id="stX" rows="2" inputmode="decimal" placeholder="Ej: 4 7 7 9 12 (separados por espacio)"></textarea></label><label class="ol">Datos Y (opcional, para regresión)<textarea id="stY" rows="2" inputmode="decimal"></textarea></label><label class="ol">Predecir ŷ para x = <input id="stP" inputmode="decimal"></label><button class="ob" data-sk="statgo">Calcular</button><div id="stR"></div>`)}
function statGo(){const o=$o(),x=nums(o.querySelector('#stX').value),y=nums(o.querySelector('#stY').value),out=o.querySelector('#stR');
 try{if(!x.length||x.some(isNaN))E_('Escribe al menos un dato X válido.');const n=x.length,S=a=>a.reduce((s,v)=>s+v,0),m=S(x)/n,sx2=S(x.map(v=>v*v)),ss=S(x.map(v=>(v-m)**2)),b=[...x].sort((p,q)=>p-q),h=Math.floor(n/2);
  const R=[['n',n],['Σx',S(x)],['Σx²',sx2],['x̄ (media)',m],['σx (poblacional)',Math.sqrt(ss/n)]];if(n>1)R.push(['sx (muestral)',Math.sqrt(ss/(n-1))]);
  R.push(['mín',b[0]],['Q₁',n>1?med(b.slice(0,h)):b[0]],['Me (mediana)',med(b)],['Q₃',n>1?med(b.slice(n%2?h+1:h)):b[0]],['máx',b[n-1]]);
  if(y.length){if(y.length!=n||y.some(isNaN))E_('X e Y deben tener la misma cantidad de datos.');const my=S(y)/n,sxy=S(x.map((v,i)=>(v-m)*(y[i]-my))),syy=S(y.map(v=>(v-my)**2));
   R.push(['Σy',S(y)],['Σy²',S(y.map(v=>v*v))],['Σxy',S(x.map((v,i)=>v*y[i]))],['ȳ (media)',my],['σy',Math.sqrt(syy/n)]);
   if(ss>0){const bb=sxy/ss,aa=my-bb*m;R.push(['b (pendiente)',bb],['a (intercepto)',aa]);if(syy>0)R.push(['r (correlación)',sxy/Math.sqrt(ss*syy)]);
    const p=o.querySelector('#stP').value;if(p!=='')R.push([`ŷ para x = ${p}`,aa+bb*readNum(p)])}}
  out.innerHTML=ores(R)}catch(e){out.innerHTML=`<div class="oe">${esc(e.message)}</div>`}}
const DS={
 N:{t:'Normal',f:[['m','μ (media)','0'],['s','σ (desviación)','1'],['a','a (límite inferior)',''],['b','b (límite superior)',''],['p','p (para hallar x)','']],
  run:v=>{const{m,s,a,b,p}=v,R=[],F=x=>Phi((x-m)/s),H=x=>!isNaN(x);if(!(s>0))E_('σ debe ser mayor que 0');
   if(H(b))R.push(['P(X ≤ b)',F(b)],['z de b',(b-m)/s]);if(H(a))R.push(['P(X ≥ a)',1-F(a)],['z de a',(a-m)/s]);if(H(a)&&H(b))R.push(['P(a ≤ X ≤ b)',F(b)-F(a)]);
   if(H(p)){if(!(p>0&&p<1))E_('p debe estar entre 0 y 1');R.push(['x con P(X ≤ x) = p',m+s*invPhi(p)])}if(!R.length)E_('Escribe a, b o p.');return R}},
 B:{t:'Binomial',f:[['n','n (ensayos)',''],['p','p (éxito)',''],['x','x (éxitos)','']],
  run:v=>{const{n,p,x}=v;if(!isInt(n)||n<1||!isInt(x)||x<0||x>n)E_('n y x enteros, con 0 ≤ x ≤ n.');if(!(p>=0&&p<=1))E_('p debe estar entre 0 y 1.');
   const pm=k=>combN(n,k)*p**k*(1-p)**(n-k);let c=0;for(let k=0;k<=x;k++)c+=pm(k);return[['P(X = x)',pm(x)],['P(X ≤ x)',c],['P(X ≥ x)',1-c+pm(x)],['Media np',n*p],['Varianza npq',n*p*(1-p)]]}},
 P:{t:'Poisson',f:[['l','λ (media)',''],['x','x',''],],
  run:v=>{const{l,x}=v;if(!(l>0)||!isInt(x)||x<0)E_('λ > 0 y x entero ≥ 0.');let pr=Math.exp(-l),c=pr;for(let k=1;k<=x;k++){pr*=l/k;c+=pr}return[['P(X = x)',pr],['P(X ≤ x)',c],['P(X ≥ x)',1-c+pr],['Media y varianza',l]]}}};
function distrUI(k){if(!k)return menu('Distribuciones',[['Normal','d:N'],['Binomial','d:B'],['Poisson','d:P']]);
 OV(ovh(DS[k].t)+DS[k].f.map(([id,l,d])=>`<label class="ol">${l}<input data-dv="${id}" inputmode="decimal" value="${d}"></label>`).join('')+`<button class="ob" data-sk="dgo:${k}">Calcular</button><div id="dR"></div>`)}
function distrGo(k){const v={};$o().querySelectorAll('[data-dv]').forEach(x=>v[x.dataset.dv]=x.value.trim()===''?NaN:readNum(x.value));
 try{$o().querySelector('#dR').innerHTML=ores(DS[k].run(v))}catch(e){$o().querySelector('#dR').innerHTML=`<div class="oe">${esc(e.message)}</div>`}}
function histUI(){const H=SCI.hist;OV(ovh('Historial')+(H.length?`<div class="hl">${H.map((x,i)=>`<button data-sk="hi:${i}"><span class="mx">${x.h}</span><b>= ${x.r}</b></button>`).join('')}</div>`:'<p class="oh">Aún no hay cálculos.</p>'))}
/* ===== Ecuaciones (polinomios y sistemas) y Tabla de valores ===== */
const nz=v=>{v=String(v).trim().replace(',','.').replace('−','-');if(v==='')return 0;const m=/^(-?[\d.]+)\/(-?[\d.]+)$/.exec(v);return m?parseFloat(m[1])/parseFloat(m[2]):Number(v)};
const z0=x=>Math.abs(x)<1e-12?0:x;
const cxf=(re,im)=>{re=z0(re);im=z0(im);return(re===0?'':sciFmt(re)+(im<0?' − ':' + '))+(re===0&&im<0?'−':'')+sciFmt(Math.abs(im))+'i'};
function cubicRoots(a,b,c,d){const B=b/a,C=c/a,D=d/a,p=C-B*B/3,q=2*B*B*B/27-B*C/3+D,disc=(q/2)**2+(p/3)**3,eps=1e-13*(1+q*q+Math.abs(p*p*p)),sh=-B/3;
 if(disc>eps){const s=Math.sqrt(disc),u=Math.cbrt(-q/2+s),v=Math.cbrt(-q/2-s);return[[u+v+sh,0],[-(u+v)/2+sh,(u-v)*Math.sqrt(3)/2],[-(u+v)/2+sh,-(u-v)*Math.sqrt(3)/2]]}
 if(Math.abs(disc)<=eps){if(Math.abs(p)<1e-14&&Math.abs(q)<1e-14)return[[sh,0],[sh,0],[sh,0]];const t1=3*q/p,t2=-3*q/(2*p);return[[t1+sh,0],[t2+sh,0],[t2+sh,0]]}
 const r=2*Math.sqrt(-p/3),ph=Math.acos(Math.max(-1,Math.min(1,(3*q/(2*p))*Math.sqrt(-3/p))));return[0,1,2].map(k=>[r*Math.cos((ph-2*Math.PI*k)/3)+sh,0])}
function gauss(M){const n=M.length,sc=Math.max(1,...M.flat().map(Math.abs));let det=1;
 for(let i=0;i<n;i++){let p=i;for(let r=i+1;r<n;r++)if(Math.abs(M[r][i])>Math.abs(M[p][i]))p=r;if(Math.abs(M[p][i])<1e-12*sc)return{det:0};if(p!==i){[M[i],M[p]]=[M[p],M[i]];det=-det}det*=M[i][i];
  for(let r=i+1;r<n;r++){const f=M[r][i]/M[i][i];for(let c=i;c<=n;c++)M[r][c]-=f*M[i][c]}}
 const x=Array(n);for(let i=n-1;i>=0;i--){let s=M[i][n];for(let c=i+1;c<n;c++)s-=M[i][c]*x[c];x[i]=s/M[i][i]}return{det,x}}
const cxl=L=>L.map(([l,re,im])=>`<p class="oc"><span>${l}</span><b>${cxf(re,im)}</b></p>`).join('');
const EQ={
 q:{t:'Cuadrática · ax² + bx + c = 0',f:['a','b','c'],run:v=>{const{a,b,c}=v;if(a===0)E_('a debe ser distinto de 0 (si a = 0 la ecuación es lineal).');
  const D=b*b-4*a*c,R=[['Δ = b² − 4ac',z0(D)]];
  if(D>=0){let x1,x2;if(D===0)x1=x2=-b/(2*a);else{const s=Math.sqrt(D),q=-(b+(b<0?-s:s))/2;x1=q/a;x2=c/q}if(x1>x2)[x1,x2]=[x2,x1];R.push(['x₁',z0(x1)],['x₂',z0(x2)]);R.push(['Vértice xᵥ = −b/2a',z0(-b/(2*a))],['Vértice yᵥ',z0(c-b*b/(4*a))]);return ores(R)}
  const re=-b/(2*a),im=Math.abs(Math.sqrt(-D)/(2*a));return ores(R)+cxl([['x₁',re,im],['x₂',re,-im]])+'<p class="oh">Δ &lt; 0: no hay raíces reales (son complejas).</p>'}},
 c:{t:'Cúbica · ax³ + bx² + cx + d = 0',f:['a','b','c','d'],run:v=>{const{a,b,c,d}=v;if(a===0)E_('a debe ser distinto de 0 (si a = 0 usa la cuadrática).');
  const rt=cubicRoots(a,b,c,d),re=rt.filter(r=>Math.abs(r[1])<1e-9).map(r=>r[0]).sort((x,y)=>x-y),cp=rt.filter(r=>Math.abs(r[1])>=1e-9);
  return ores(re.map((x,i)=>['x'+'₁₂₃'[i],z0(x)]))+(cp.length?cxl(cp.map((r,i)=>['x'+'₁₂₃'[re.length+i],r[0],r[1]])):'')}},
 s2:{t:'Sistema 2 × 2',n:2,run:v=>{const M=[[v['00'],v['01'],v['0k']],[v['10'],v['11'],v['1k']]],r=gauss(M);if(!r.det)E_('Sin solución única: el determinante es 0 (puede no tener solución o tener infinitas).');return ores([['x',z0(r.x[0])],['y',z0(r.x[1])],['Determinante',z0(r.det)]])}},
 s3:{t:'Sistema 3 × 3',n:3,run:v=>{const M=[0,1,2].map(i=>[v[i+'0'],v[i+'1'],v[i+'2'],v[i+'k']]),r=gauss(M);if(!r.det)E_('Sin solución única: el determinante es 0 (puede no tener solución o tener infinitas).');return ores([['x',z0(r.x[0])],['y',z0(r.x[1])],['z',z0(r.x[2])],['Determinante',z0(r.det)]])}}};
const einp=k=>`<input data-ev="${k}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
function eqnUI(k){if(!k)return menu('Ecuaciones',[['Cuadrática · ax² + bx + c = 0','e:q'],['Cúbica · ax³ + bx² + cx + d = 0','e:c'],['Polinomio · cualquier grado (2 a 10)','e:p'],['Sistema lineal n × n (2 a 6)','e:sn'],['Sistema no lineal (2 o 3 ecuaciones)','e:nl']]);if(k=='p')return polyUI();if(k=='sn')return lsUI();if(k=='nl')return nlUI();
 const q=EQ[k];let body;
 if(q.n){const vs=['x','y','z'].slice(0,q.n);body=`<div class="og" style="--n:${q.n+1}">${vs.map(v=>`<span class="oc2">${v}</span>`).join('')}<span class="oc2">=</span>`+vs.map((_,r)=>vs.map((__,c)=>einp(r+''+c)).join('')+einp(r+'k')).join('')+'</div>'}
 else body=`<div class="og" style="--n:${q.f.length}">${q.f.map(l=>`<span class="oc2">${l}</span>`).join('')}${q.f.map(einp).join('')}</div>`;
 OV(ovh(q.t)+body+'<p class="oh">Escribe números (también fracciones como 1/2). Para negativos usa el signo − del teclado. Un cuadro vacío vale 0.</p>'+`<button class="ob" data-sk="ego:${k}">Resolver</button><div id="eR"></div>`)}
function eqnGo(k){if(k=='nl')return nlGo();const o=$o(),out=o.querySelector('#eR'),v={};o.querySelectorAll('[data-ev]').forEach(x=>v[x.dataset.ev]=nz(x.value));
 try{if(Object.values(v).some(isNaN))E_('Revisa los números escritos.');out.innerHTML=EQ[k].run(v)+polyPlot(k,v)}catch(e){out.innerHTML=`<div class="oe">${esc(e.message)}</div>`}}
/* ===== v94: polinomios de grado n, sistemas n×n, sistemas no lineales y gráficas ===== */
const EX={pn:4,sn:3,nn:2},sb=n=>String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]),sp=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const chips=(L,cur,p)=>`<div class="och">${L.map(g=>`<button class="${g==cur?'on':''}" data-sk="${p}:${g}">${g}</button>`).join('')}</div>`;
function polyRoots(c){let n=c.length-1;const a=c.map(x=>x/c[0]);let z=0;while(n>0&&a[n]===0){n--;z++}a.length=n+1;
 const r0=1+Math.max(0,...a.slice(1).map(Math.abs)),R=Array.from({length:n},(_,k)=>{const t=2*Math.PI*k/n+.4;return[.7*r0*Math.cos(t),.7*r0*Math.sin(t)]});
 for(let it=0;it<800;it++){let mx=0;for(let i=0;i<n;i++){let re=1,im=0;for(let k=1;k<=n;k++)[re,im]=[re*R[i][0]-im*R[i][1]+a[k],re*R[i][1]+im*R[i][0]];let dr=1,di=0;
  for(let j=0;j<n;j++)if(j!==i){const xr=R[i][0]-R[j][0],xi=R[i][1]-R[j][1];[dr,di]=[dr*xr-di*xi,dr*xi+di*xr]}
  const q=dr*dr+di*di||1e-300,sr=(re*dr+im*di)/q,si=(im*dr-re*di)/q;R[i]=[R[i][0]-sr,R[i][1]-si];mx=Math.max(mx,Math.hypot(sr,si))}if(mx<1e-15)break}
 const o=R.map(([r,i])=>[r,Math.abs(i)<1e-6*(1+Math.abs(r))?0:i]);for(let k=0;k<z;k++)o.push([0,0]);return o}
function curveSvg(f,xa,xb,mk){const W=320,H=200,N=240,ys=[];for(let i=0;i<=N;i++){const y=f(xa+(xb-xa)*i/N);ys.push(isFinite(y)?y:NaN)}
 const s=ys.filter(isFinite).sort((p,q)=>p-q);if(!s.length)return'';let ya=Math.min(0,s[Math.floor(s.length*.04)]),yb=Math.max(0,s[Math.ceil(s.length*.96)-1]);if(ya===yb){ya-=1;yb+=1}const pd=(yb-ya)*.1;ya-=pd;yb+=pd;
 const X=x=>(x-xa)/(xb-xa)*W,Y=y=>H-(y-ya)/(yb-ya)*H;let d='',on=false;ys.forEach((y,i)=>{if(isFinite(y)&&y>=ya&&y<=yb){d+=(on?'L':'M')+X(xa+(xb-xa)*i/N).toFixed(1)+' '+Y(y).toFixed(1);on=true}else on=false});
 return`<svg viewBox="0 0 ${W} ${H}" style="width:100%;display:block;margin:10px 0;background:#fff;border-radius:12px"><path d="M0 ${Y(0)}H${W}" stroke="#8a7d6a" stroke-width="1"/>${xa<0&&xb>0?`<path d="M${X(0)} 0V${H}" stroke="#8a7d6a" stroke-width="1"/>`:''}<path d="${d}" fill="none" stroke="#1488c8" stroke-width="2.4"/>${(mk||[]).map(x=>`<circle cx="${X(x)}" cy="${Y(0)}" r="4.5" fill="#e0620d"/>`).join('')}</svg><p class="oh">Curva azul · puntos naranja = raíces reales.</p>`}
function polyPlot(k,v){const c=k=='q'?[v.a,v.b,v.c]:k=='c'?[v.a,v.b,v.c,v.d]:k=='p'?Array.from({length:EX.pn+1},(_,i)=>v['c'+i]):null;if(!c||!c[0])return'';
 const re=polyRoots(c).filter(r=>!r[1]).map(r=>r[0]);let lo=Math.min(...re,-1),hi=Math.max(...re,1);if(!re.length){lo=-5;hi=5}const m=(hi-lo)*.25||1;return curveSvg(x=>c.reduce((s,t)=>s*x+t,0),lo-m,hi+m,re)}
function polyUI(){const n=EX.pn;OV(ovh('Polinomio · grado '+n)+chips([2,3,4,5,6,7,8,9,10],n,'pg')+`<div class="og" style="--n:${Math.min(n+1,5)}">${Array.from({length:n+1},(_,i)=>`<label class="pc"><span>${i==n?'1':i==n-1?'x':'x'+sp(n-i)}</span>${einp('c'+i)}</label>`).join('')}</div><p class="oh">Escribe los coeficientes de mayor a menor grado (el primero no puede ser 0). Un cuadro vacío vale 0.</p><button class="ob" data-sk="ego:p">Resolver</button><div id="eR"></div>`)}
EQ.p={run:v=>{const n=EX.pn,c=Array.from({length:n+1},(_,i)=>v['c'+i]);if(!c[0])E_('El coeficiente del término de mayor grado no puede ser 0.');
 const rt=polyRoots(c),re=rt.filter(r=>!r[1]).map(r=>r[0]).sort((x,y)=>x-y),cp=rt.filter(r=>r[1]>0).sort((x,y)=>x[0]-y[0]);let i=0;
 return ores(re.map(x=>['x'+sb(++i),z0(x)]))+cxl(cp.flatMap(r=>[['x'+sb(++i),r[0],r[1]],['x'+sb(++i),r[0],-r[1]]]))+(cp.length?'<p class="oh">Las raíces complejas aparecen en pares conjugados.</p>':'')}};
function lsUI(){const n=EX.sn,vs=Array.from({length:n},(_,i)=>'x'+sb(i+1));OV(ovh('Sistema lineal '+n+' × '+n)+chips([2,3,4,5,6],n,'sg')+`<div class="og" style="--n:${n+1}">${vs.map(v=>`<span class="oc2">${v}</span>`).join('')}<span class="oc2">=</span>${vs.map((_,r)=>vs.map((__,c)=>einp(r+'_'+c)).join('')+einp(r+'_k')).join('')}</div><p class="oh">Escribe los coeficientes de cada ecuación y el término independiente (fracciones como 1/2 sirven).</p><button class="ob" data-sk="ego:sn">Resolver</button><div id="eR"></div>`)}
EQ.sn={run:v=>{const n=EX.sn,M=Array.from({length:n},(_,i)=>Array.from({length:n+1},(_,j)=>v[i+'_'+(j==n?'k':j)])),M0=M.map(r=>[...r]),sc=Math.max(1,...M.flat().map(Math.abs)),pv=[],nm=Array.from({length:n},(_,i)=>'x'+sb(i+1));let r=0;
 for(let c=0;c<n&&r<n;c++){let p=r;for(let i=r+1;i<n;i++)if(Math.abs(M[i][c])>Math.abs(M[p][c]))p=i;if(Math.abs(M[p][c])<1e-11*sc)continue;[M[r],M[p]]=[M[p],M[r]];const d=M[r][c];M[r]=M[r].map(x=>x/d);for(let i=0;i<n;i++)if(i!==r){const f=M[i][c];if(f)M[i]=M[i].map((x,j)=>x-f*M[r][j])}pv.push(c);r++}
 for(let i=r;i<n;i++)if(Math.abs(M[i][n])>1e-9*sc)E_('Sistema incompatible: no tiene solución.');
 if(r<n){const fr=nm.map((_,c)=>c).filter(c=>!pv.includes(c));return ores([['Rango',r],['Variables libres',fr.map(c=>nm[c]).join(', ')]])+pv.map((c,i)=>`<p class="oc"><span>${nm[c]}</span><b>${sciFmt(z0(M[i][n]))}${fr.map(f=>Math.abs(M[i][f])>1e-11?(M[i][f]>0?' − ':' + ')+sciFmt(Math.abs(M[i][f]))+'·'+nm[f]:'').join('')}</b></p>`).join('')+'<p class="oh">Infinitas soluciones: las variables libres pueden valer cualquier número.</p>'}
 return ores(M.map((row,i)=>[nm[i],z0(row[n])]).concat([['Determinante',z0(gauss(M0).det||0)]]))}};
const NLV=['x','y','z'];
function nlUI(){const n=EX.nn;OV(ovh('Sistema no lineal')+chips([2,3],n,'ng')+NLV.slice(0,n).map((_,i)=>`<label class="ol">Ecuación ${i+1}<input data-nl="${i}" placeholder="${['x^2 + y^2 = 25','x - y = 1','z = x + y'][i]}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`).join('')+`<p class="oh">Usa ${NLV.slice(0,n).join(', ')}. Potencias con ^ · sin, cos, tan, sqrt, ln, exp, abs, pi, e (ángulos en radianes).</p><button class="ob" data-sk="ego:nl">Resolver</button><div id="eR"></div>`)}
function nlFn(s,vs){s=s.toLowerCase().replace(/−/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/,/g,'.');const p=s.split('=');if(p.length>2)E_('Cada ecuación debe tener un solo signo =.');let t=p.length==2?`(${p[0]})-(${p[1]})`:p[0];if(!t.trim()||(p.length==2&&(!p[0].trim()||!p[1].trim())))E_('Completa todas las ecuaciones.');
 if(/[^0-9a-z+\-*/^().\s]/.test(t))E_('Símbolo no permitido en: '+s);t=t.replace(/(\d|\))\s*(?=[a-z(])/g,'$1*').replace(/\^/g,'**').replace(/\b(sin|cos|tan|asin|acos|atan|sqrt|exp|abs)\b/g,'Math.$1').replace(/\bln\b/g,'Math.log').replace(/\bpi\b/g,'Math.PI').replace(/\be\b/g,'Math.E');
 if((t.replace(/Math\.[A-Za-z]+/g,'').match(/[a-z]+/g)||[]).some(w=>!vs.includes(w)))E_('Solo puedes usar '+vs.join(', ')+' y funciones conocidas.');try{return new Function(...vs,'return '+t)}catch(e){E_('No pude leer: '+s)}}
function nlGo(){const o=$o(),out=o.querySelector('#eR'),n=EX.nn,vs=NLV.slice(0,n);try{const F=[...o.querySelectorAll('[data-nl]')].map(x=>nlFn(x.value,vs)),sol=[];let sd=12345;const rnd=()=>(sd=(sd*1664525+1013904223)%4294967296)/4294967296;
 for(let t=0;t<80&&sol.length<6;t++){let x=vs.map(()=>(rnd()*2-1)*(t<30?5:t<55?20:100));
  for(let it=0;it<100;it++){const f=F.map(g=>g(...x));if(f.some(v=>!isFinite(v)))break;const M=F.map((g,i)=>{const row=x.map((_,j)=>{const h=1e-7*(1+Math.abs(x[j])),y=x.slice();y[j]+=h;return(g(...y)-f[i])/h});row.push(-f[i]);return row}),r=gauss(M);if(!r.det)break;x=x.map((v,i)=>v+r.x[i]);if(Math.max(...r.x.map(Math.abs))<1e-13*(1+Math.max(...x.map(Math.abs))))break}
  const f=F.map(g=>g(...x));if(f.every(v=>Math.abs(v)<1e-8)&&!sol.some(s=>s.every((v,i)=>Math.abs(v-x[i])<1e-6*(1+Math.abs(v)))))sol.push(x)}
 if(!sol.length)E_('No encontré solución real. Revisa las ecuaciones o prueba reescribirlas.');sol.sort((p,q)=>p[0]-q[0]);
 out.innerHTML=ores(sol.flatMap((s,k)=>s.map((v,i)=>[vs[i]+(sol.length>1?' (sol. '+(k+1)+')':''),z0(+v.toPrecision(12))])))+(sol.length>1?'<p class="oh">Hay varias soluciones: pueden existir más que no se encontraron.</p>':'')}catch(e){out.innerHTML=`<div class="oe">${esc(e.message)}</div>`}}
function vecSvg(A,B){const S=[A,B,[A[0]+B[0],A[1]+B[1]]],m=Math.max(1,...S.flat().map(Math.abs))*1.25,W=300,c=W/2,k=c/m,P=v=>[c+v[0]*k,c-v[1]*k],r=m/4,p=10**Math.floor(Math.log10(r)),f=r/p,st=(f<1.5?1:f<3.5?2:f<7.5?5:10)*p;let g='';
 for(let t=-Math.floor(m/st)*st;t<=m;t+=st){const q=+(c+t*k).toFixed(1),q2=+(c-t*k).toFixed(1);g+=`<path d="M${q} 0V${W}M0 ${q2}H${W}" stroke="#e5ddd0" stroke-width="1"/>`}
 const ar=(v,col,lb,dash)=>{if(!v[0]&&!v[1])return'';const[x0,y0]=P([0,0]),[x,y]=P(v),an=Math.atan2(y-y0,x-x0),h=10,q=e=>[x-h*Math.cos(an+e),y-h*Math.sin(an+e)],[a1,a2]=[q(-.4),q(.4)];return`<path d="M${x0} ${y0}L${x} ${y}" stroke="${col}" stroke-width="2.6" fill="none"${dash?' stroke-dasharray="6 4"':''}/><path d="M${x} ${y}L${a1.join(' ')}L${a2.join(' ')}Z" fill="${col}"/><text x="${x+(x>=c?6:-6)}" y="${y+(y<=c?-6:14)}" font-size="13" font-weight="700" fill="${col}" text-anchor="${x>=c?'start':'end'}">${lb}</text>`},[ax,ay]=P(A),[bx,by]=P(B),[sx,sy]=P(S[2]);
 return`<svg viewBox="0 0 ${W} ${W}" style="width:100%;max-width:340px;display:block;margin:10px auto;background:#fff;border-radius:12px">${g}<path d="M0 ${c}H${W}M${c} 0V${W}" stroke="#8a7d6a" stroke-width="1.4"/><path d="M${ax} ${ay}L${sx} ${sy}M${bx} ${by}L${sx} ${sy}" stroke="#aaa" stroke-dasharray="3 3" fill="none"/>${ar(S[2],'#1a9a5a','A+B',1)}${ar(A,'#1488c8','A')}${ar(B,'#d92b3a','B')}<text x="${W-4}" y="${c-5}" font-size="11" text-anchor="end" fill="#8a7d6a">x</text><text x="${c+5}" y="12" font-size="11" fill="#8a7d6a">y</text></svg><p class="oh">Cuadrícula cada ${sciFmt(st)} · A azul, B rojo, A + B verde.</p>`}
function tableUI(){const t=ser(CR);
 if(!t||!/X/.test(t))return OV(ovh('Tabla de valores f(X)')+'<p class="oh">Primero escribe la función en la pantalla usando X (tecla ALPHA y luego X). Ejemplo: X² + 3X − 5. Después vuelve a abrir esta opción.</p>');
 OV(ovh('Tabla de valores')+`<p class="oh">f(X) =</p><div class="mx tfx">${snap()}</div><div class="og" style="--n:3"><span class="oc2">Inicio</span><span class="oc2">Fin</span><span class="oc2">Paso</span><input data-tv="a" value="1" autocomplete="off"><input data-tv="b" value="10" autocomplete="off"><input data-tv="s" value="1" autocomplete="off"></div><button class="ob" data-sk="tgo">Generar tabla</button><div id="tR"></div>`)}
function tableGo(){const S_=SCI,o=$o(),g=k=>nz(o.querySelector(`[data-tv="${k}"]`).value),out=o.querySelector('#tR');
 try{const t=ser(CR),a=g('a'),b=g('b'),s=g('s');if([a,b,s].some(isNaN))E_('Revisa los números escritos.');if(s===0)E_('El paso no puede ser 0.');if((b-a)*s<0)E_('Con ese paso nunca se llega al valor final: cambia el signo del paso.');
  const n=Math.floor((b-a)/s+1e-9)+1;if(n>200)E_('Máximo 200 filas: aumenta el paso.');
  const f=x=>sciEval(t,S_.deg,S_.ans,{...S_.mem,X:x},S_.pre);try{f(a)}catch(e){if(/^Expresión|Símbolo/.test(e.message))E_('Completa los cuadritos vacíos de la función.')}
  const rows=[];for(let i=0;i<n;i++){const x=+(a+i*s).toPrecision(12);let y;try{y=f(x)}catch(e){y=NaN}rows.push(`<tr><td>${sciFmt(x)}</td><td>${isFinite(y)?sciFmt(y):'—'}</td></tr>`)}
  out.innerHTML=`<div class="otw"><table class="otb"><thead><tr><th>X</th><th>f(X)</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`}catch(e){out.innerHTML=`<div class="oe">${esc(e.message)}</div>`}}
/* ===== Matrices y vectores ===== */
const MX={op:'mul',A:{r:2,c:2,d:{}},B:{r:2,c:2,d:{}},k:'2'},VX={n:3,A:['','',''],B:['','',''],k:'2'};
const MOPS=[['A + B','add'],['A − B','sub'],['A × B','mul'],['k · A','esc'],['det A','det'],['A⁻¹','inv'],['Aᵀ','tr']];
const mclamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
function mxFix(){const o=MX;if(o.op=='det'||o.op=='inv')o.A.c=o.A.r;if(o.op=='add'||o.op=='sub'){o.B.r=o.A.r;o.B.c=o.A.c}if(o.op=='mul')o.B.r=o.A.c}
function mxSave(){const q=$o();q.querySelectorAll('[data-mx]').forEach(x=>{const[m,i,j]=x.dataset.mx.split(':');MX[m].d[i+','+j]=x.value});const k=q.querySelector('[data-mk]');if(k)MX.k=k.value}
const einpM=(m,i,j)=>`<input data-mx="${m}:${i}:${j}" value="${esc(MX[m].d[i+','+j]??'')}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
const mxGrid=m=>{const M=MX[m];return`<div class="og" style="--n:${M.c}">`+Array.from({length:M.r},(_,i)=>Array.from({length:M.c},(__,j)=>einpM(m,i,j)).join('')).join('')+'</div>'};
const mst=(lab,key,val)=>`<span class="ost">${lab}<button data-sk="ms:${key}:-1" aria-label="Menos">−</button><b>${val}</b><button data-sk="ms:${key}:1" aria-label="Más">+</button></span>`;
function mxUI(){const o=MX;mxFix();const sq=o.op=='det'||o.op=='inv',two=['add','sub','mul'].includes(o.op);
 let st=sq?mst('Orden','Ar',o.A.r):mst('Filas A','Ar',o.A.r)+mst('Col. A','Ac',o.A.c);if(o.op=='mul')st+=mst('Col. B','Bc',o.B.c);
 OV(ovh('Matrices')+`<div class="och">${MOPS.map(([l,id])=>`<button class="${o.op==id?'on':''}" data-sk="mo:${id}">${l}</button>`).join('')}</div><div class="ostw">${st}</div><p class="oh">Matriz A</p>${mxGrid('A')}`+(two?`<p class="oh">Matriz B</p>${mxGrid('B')}`:'')+(o.op=='esc'?`<label class="ol">k (escalar)<input data-mk value="${esc(o.k)}" autocomplete="off"></label>`:'')+'<p class="oh">Escribe números (también fracciones como 1/2). Un cuadro vacío vale 0.</p><button class="ob" data-sk="mgo">Calcular</button><div id="mR"></div>')}
function mxStep(k,d){mxSave();const M=k[0]=='A'?MX.A:MX.B,f=k[1]=='r'?'r':'c';M[f]=mclamp(M[f]+d,1,4);mxUI()}
const mread=M=>Array.from({length:M.r},(_,i)=>Array.from({length:M.c},(__,j)=>nz(M.d[i+','+j]??'')));
const mmul=(X,Y)=>X.map(r=>Y[0].map((_,j)=>r.reduce((s,v,k)=>s+v*Y[k][j],0)));
function mdet(M){const n=M.length,sc=Math.max(1,...M.flat().map(Math.abs)),A=M.map(r=>r.slice());let d=1;
 for(let i=0;i<n;i++){let p=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;if(Math.abs(A[p][i])<1e-12*sc)return 0;if(p!==i){[A[i],A[p]]=[A[p],A[i]];d=-d}d*=A[i][i];
  for(let r=i+1;r<n;r++){const f=A[r][i]/A[i][i];for(let c=i;c<n;c++)A[r][c]-=f*A[i][c]}}return d}
function minv(M){const n=M.length,sc=Math.max(1,...M.flat().map(Math.abs)),A=M.map((r,i)=>[...r,...Array.from({length:n},(_,j)=>+(i===j))]);
 for(let i=0;i<n;i++){let p=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;if(Math.abs(A[p][i])<1e-12*sc)return null;[A[i],A[p]]=[A[p],A[i]];const d=A[i][i];A[i]=A[i].map(v=>v/d);
  for(let r=0;r<n;r++)if(r!==i){const f=A[r][i];if(f)A[r]=A[r].map((v,c)=>v-f*A[i][c])}}return A.map(r=>r.slice(n))}
const mhtml=M=>`<div class="omat" style="--n:${M[0].length}">${M.flat().map(v=>`<span>${sciFmt(z0(v))}</span>`).join('')}</div>`;
function mxGo(){mxSave();const o=MX,out=$o().querySelector('#mR');
 try{const A=mread(o.A),B=mread(o.B),two=['add','sub','mul'].includes(o.op);if(A.flat().some(isNaN)||(two&&B.flat().some(isNaN)))E_('Revisa los números escritos.');let h='';
  if(o.op=='add'||o.op=='sub')h=mhtml(A.map((r,i)=>r.map((v,j)=>o.op=='add'?v+B[i][j]:v-B[i][j])));
  else if(o.op=='mul')h=mhtml(mmul(A,B));
  else if(o.op=='esc'){const k=nz(o.k);if(isNaN(k))E_('Revisa el valor de k.');h=mhtml(A.map(r=>r.map(v=>v*k)))}
  else if(o.op=='tr')h=mhtml(A[0].map((_,j)=>A.map(r=>r[j])));
  else if(o.op=='det')h=ores([['det A',z0(mdet(A))]]);
  else{const I=minv(A);if(!I)E_('La matriz no tiene inversa (su determinante es 0).');h=mhtml(I)+ores([['det A',z0(mdet(A))]])}
  out.innerHTML=h}catch(e){out.innerHTML=`<div class="oe">${esc(e.message)}</div>`}}
function vxSave(){const q=$o();q.querySelectorAll('[data-vx]').forEach(x=>{const[m,i]=x.dataset.vx.split(':');VX[m][+i]=x.value});const k=q.querySelector('[data-vk]');if(k)VX.k=k.value}
function vecUI(){const n=VX.n,inp=m=>`<div class="og" style="--n:${n}">${Array.from({length:n},(_,i)=>`<span class="oc2">${'xyz'[i]}</span>`).join('')}${Array.from({length:n},(_,i)=>`<input data-vx="${m}:${i}" value="${esc(VX[m][i]??'')}" autocomplete="off" autocapitalize="off" spellcheck="false">`).join('')}</div>`;
 OV(ovh('Vectores')+`<div class="och"><button class="${n==2?'on':''}" data-sk="vn:2">2D · (x, y)</button><button class="${n==3?'on':''}" data-sk="vn:3">3D · (x, y, z)</button></div><p class="oh">Vector A</p>${inp('A')}<p class="oh">Vector B</p>${inp('B')}<label class="ol">k (para k · A)<input data-vk value="${esc(VX.k)}" autocomplete="off"></label><p class="oh">Escribe números (también fracciones como 1/2). Un cuadro vacío vale 0.</p><button class="ob" data-sk="vgo">Calcular todo</button><div id="vR"></div>`)}
function vecGo(){vxSave();const out=$o().querySelector('#vR'),S_=SCI,n=VX.n;
 try{const A=VX.A.slice(0,n).map(nz),B=VX.B.slice(0,n).map(nz),k=nz(VX.k);if([...A,...B,k].some(isNaN))E_('Revisa los números escritos.');
  const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0),nm=u=>Math.sqrt(dot(u,u)),vt=u=>'('+u.map(x=>sciFmt(z0(x))).join(' ; ')+')',a=nm(A),b=nm(B),d=dot(A,B);
  const R=[['|A| (magnitud)',a],['|B| (magnitud)',b],['A · B (producto punto)',z0(d)]],L=[['A + B',A.map((x,i)=>x+B[i])],['A − B',A.map((x,i)=>x-B[i])],['k · A',A.map(x=>k*x)]];
  if(n==3){const c=[A[1]*B[2]-A[2]*B[1],A[2]*B[0]-A[0]*B[2],A[0]*B[1]-A[1]*B[0]];L.push(['A × B (producto cruz)',c]);R.push(['Área del paralelogramo |A × B|',nm(c)])}
  else{const cz=A[0]*B[1]-A[1]*B[0];R.push(['A × B (componente z)',z0(cz)],['Área del paralelogramo',Math.abs(cz)])}
  if(a>0&&b>0){const th=Math.acos(Math.max(-1,Math.min(1,d/(a*b))));R.push(['Ángulo θ entre A y B ('+(S_.deg?'°':'rad')+')',S_.deg?th*180/Math.PI:th])}
  if(b>0){R.push(['Proyección escalar de A sobre B',d/b]);L.push(['Proyección vectorial de A sobre B',B.map(x=>x*d/(b*b))])}
  if(a>0)L.push(['Vector unitario Â',A.map(x=>x/a)]);
  out.innerHTML=ores(R)+L.map(([l,v])=>`<p class="oc"><span>${l}</span><b>${vt(v)}</b></p>`).join('')+(a>0&&b>0?'':'<p class="oh">Con un vector nulo, el ángulo y la proyección no están definidos.</p>')+(n==2?vecSvg(A,B):'')}
 catch(e){out.innerHTML=`<div class="oe">${esc(e.message)}</div>`}}
function modeUI(){const S_=SCI;menu('Ajustes y modos',[['Calculadora (cálculo normal)','ox'],['Estadística · 1 y 2 variables','stat'],['Distribuciones · Normal, Binomial, Poisson','distr'],['Matrices · suma, producto, det, inversa','mat'],['Vectores · punto, cruz, ángulo','vec'],['Ecuaciones · polinomios y sistemas','eqn'],['Tabla de valores f(X)','table'],[`Ángulo: ${S_.deg?'DEG (grados) → cambiar a RAD':'RAD (radianes) → cambiar a DEG'}`,'deg'],[`Separador decimal: «${S_.dec}» → cambiar`,'dec'],['Tema claro / oscuro','theme']])}
/* Pegar un número copiado (acepta 5E-10, 5×10^-10, 5×10⁻¹⁰, 1 234,5…) */
function sciPasteText(t){const S_=SCI;t=String(t||'').trim();if(!t){toast('No hay nada para pegar');return}
 t=t.replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'^'+[...m].map(c=>c=='⁻'?'-':'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')).replace(/[\u2009\u202f\u00a0]/g,'');
 t=t.replace(/(\d) (?=\d{3}(?!\d))/g,'$1');
 const RX=/^\s*([-+−]?\d[\d.,]*|[-+−]?[.,]\d+)\s*(?:(?:[eE]|[×x·*]\s*10\s*\^?)\s*\(?([-+−]?\d+)\)?)?/,RF=/^([-+−]?\d[\d.,]*|[-+−]?[.,]\d+)(?:(?:[eE]|[×x·*]10\^?)\(?([-+−]?\d+)\)?)?$/,x0=t.replace(/\s+/g,''),EXPR=/^[0-9.,+\-−×÷*\/()^π!]+$/;
 let mant,ex,M=x0.match(RF)||(EXPR.test(x0)?null:t.match(RX));
 if(M){mant=M[1];ex=M[2]}
 else if(/^[0-9.,+\-−×÷*\/()^π!]+$/.test(x0)){if(S_.eq){S_.eq=false;sciReset()}addText(x0.replace(/\*/g,'×'));sciDraw();return}
 else{toast('Lo copiado no es un número');return}
 mant=mant.replace(/^\+/,'').replace(/-/g,'−');if(/,/.test(mant)&&/\./.test(mant))mant=mant.replace(/,/g,'');else mant=mant.replace(/,/g,'.');
 if(S_.eq){S_.eq=false;sciReset()}
 addText(mant);
 if(ex!==undefined){addC('×');addC('1');addC('0');addSup(ex.replace(/^\+/,'').replace(/-/g,'−'))}
 sciDraw()}
async function sciPaste(){let t='';try{t=await navigator.clipboard.readText()}catch(e){}if(!t||!t.trim())t=CLIPLAST;sciPasteText(t)}
function sciSk(id,el){const S_=SCI;if(id=='paste')return sciPaste();
 if(id=='close')return sciClose();if(id=='ox'){OVX();return}if(id=='gtog'){$('#sciG').classList.toggle('col');fitMath();return}
 if(id=='theme'){S_.dk=!S_.dk;kvSet('dk',S_.dk);return sciDraw()}
 if(id=='deg'){S_.deg=!S_.deg;kvSet('deg',S_.deg);OVX();return sciDraw()}
 if(id=='dec'){S_.dec=S_.dec=='.'?',':'.';kvSet('dec',S_.dec);OVX();if(S_.eq)showRes();return sciDraw()}
 if(id=='hist')return histUI();if(id=='mode')return modeUI();if(id=='stat')return statUI();if(id=='distr')return distrUI();
 if(id=='mat')return mxUI();if(id.startsWith('mo:')){mxSave();MX.op=id.slice(3);return mxUI()}if(id.startsWith('ms:')){const p=id.split(':');return mxStep(p[1],+p[2])}if(id=='mgo')return mxGo();if(id=='vec')return vecUI();if(id.startsWith('vn:')){vxSave();VX.n=+id.slice(3);return vecUI()}if(id=='vgo')return vecGo();if(id=='eqn')return eqnUI();if(id.startsWith('e:'))return eqnUI(id.slice(2));if(id.startsWith('pg:')){EX.pn=+id.slice(3);return polyUI()}if(id.startsWith('sg:')){EX.sn=+id.slice(3);return lsUI()}if(id.startsWith('ng:')){EX.nn=+id.slice(3);return nlUI()}if(id.startsWith('ego:'))return eqnGo(id.slice(4));if(id=='table')return tableUI();if(id=='tgo')return tableGo();if(id=='statgo')return statGo();if(id=='calcgo')return runVars(false);if(id=='solve')return runVars(true);
 if(id.startsWith('d:'))return distrUI(id.slice(2));if(id.startsWith('dgo:'))return distrGo(id.slice(4));
 if(id=='ins'){OVX();if(S_.eq){S_.eq=false;sciReset()}addText(el.dataset.v);return sciDraw()}
 if(id.startsWith('hi:')){OVX();const h=S_.hist[+id.slice(3)];if(S_.eq){S_.eq=false;sciReset()}addText(h.v);return sciDraw()}
 if(id.startsWith('c:')){OVX();if(S_.eq){S_.eq=false;sciReset()}addText(CONSTS[+id.slice(2)][1]);return sciDraw()}
 if(id.startsWith('f:')){OVX();if(S_.eq){S_.eq=false;sciReset()}addC(EXTRA[+id.slice(2)][1]);return sciDraw()}}
const OPS=['+','−','×','÷','pow','sq','cube','inv','!','%','nPr','nCr','mod'];
const FNS1=['sin','cos','tan','asin','acos','atan','log','ln'],NODES={sqrt:'sqrt',abs:'abs',logb:'logb',sum:'sum',prod:'prod',int:'int',ddx:'ddx',nroot:'nroot'};
const TOK={eq:'=',nPr:'nPr',nCr:'nCr',mod:'mod',neg:'−',deg:'°',Ans:'Ans',ans:'Ans',PreAns:'PreAns','Ran#':'Ran#',π:'π',e:'e'};
function sciKey(k0,el){const S_=SCI;let k=k0;
 if(k=='shift'){S_.sh=!S_.sh;S_.al=false;return sciDraw()}
 if(k=='alpha'){S_.al=!S_.al;S_.sh=false;return sciDraw()}
 if(el){if(S_.al&&el.dataset.a)k=el.dataset.a;else if(S_.sh&&el.dataset.s)k=el.dataset.s}
 S_.sh=false;S_.al=false;S_.err='';OVX();
 if(S_.hyp&&/^a?(sin|cos|tan)$/.test(k)){k+='h';S_.hyp=false}
 const nav={'◀':mvL,'▶':mvR,'▲':()=>mvV(-1),'▼':()=>mvV(1)};
 if(nav[k]){S_.eq=false;nav[k]();return sciDraw()}
 if(k=='mode')return modeUI();if(k=='2nd'||k=='func')return menu('Más funciones',EXTRA.map(([l],i)=>[l,'f:'+i]));
 if(k=='const')return menu('Constantes',CONSTS.map(([l],i)=>[l,'c:'+i]));
 if(k=='stat')return statUI();if(k=='distr')return distrUI();if(k=='hist')return histUI();
 if(k=='ac'){sciReset();S_.eq=false;S_.pend=null;return sciDraw()}
 if(k=='clrall'){sciReset();S_.eq=false;S_.hist=[];S_.mem={A:0,B:0,C:0,D:0,E:0,F:0,X:0,Y:0,M:0};S_.ans=S_.pre=0;return sciDraw()}
 if(k=='bs'){S_.eq=false;bs();return sciDraw()}
 if(k=='=')return doEval();
 if(k=='calc')return varDlg(false);if(k=='solve')return varDlg(true);
 if(k=='hyp'){S_.hyp=!S_.hyp;return sciDraw()}
 if(k=='sd'){S_.sd=!S_.sd;if(S_.eq)showRes();return sciDraw()}
 if(k=='eng'){S_.eng=!S_.eng;if(S_.eq)showRes();return sciDraw()}
 if(k=='sto'){S_.pend='sto';S_.al=true;return sciDraw()}
 if(k=='rcl'){S_.pend='rcl';S_.al=true;return sciDraw()}
 if(/^[A-FXYM]$/.test(k)&&S_.pend=='sto'){S_.mem[k]=S_.ans;S_.pend=null;S_.eq=true;S_.res=`${k} ← ${sciFmt(S_.ans)}`;return sciDraw()}
 if(k=='mplus'||k=='mminus'){let v=S_.ans;const t=ser(CR);if(t&&!S_.eq){try{v=sciEval(t,S_.deg,S_.ans,S_.mem,S_.pre)}catch(e){S_.err=e.message;return sciDraw()}}
  S_.mem.M+=k=='mplus'?v:-v;S_.eq=true;S_.res=`M = ${sciFmt(S_.mem.M)}`;return sciDraw()}
 S_.pend=null;
 if(S_.eq){S_.eq=false;const cont=OPS.includes(k);sciReset();if(cont)addC('Ans')}
 if(FNS1.includes(k)||/^a?(sinh|cosh|tanh)$/.test(k))addC(k+'(');
 else if(k=='frac')insFrac();else if(NODES[k])addNode(NODES[k],0);
 else if(k=='sq')addSup('2');else if(k=='cube')addSup('3');else if(k=='inv')addSup('−1');else if(k=='pow')addSup(null);
 else if(k=='10x'){addC('1');addC('0');addSup(null)}else if(k=='ex'){addC('e');addSup(null)}
 else if(k=='exp'){addC('×');addC('1');addC('0');addSup(null)}else if(k=='!')addC('!');
 else if(/^(Pol|Rec|GCD|LCM|Ceil|Floor|RanInt)$/.test(k))addC(k+'(');
 else if(k=='cbrt'){const nd=addNode('nroot',1);nd.s[0].it.push({c:'3'})}
 else addC(TOK[k]||k);
 sciDraw()}

/*BACKNAV-START*/
/* ===== Botón «atrás» del sistema: sube un nivel (tema → materia → carrera → inicio) y al llegar a Inicio se cierra todo ===== */
const SID=Math.random().toString(36).slice(2);let HI=0,CUR='#/inicio',SKIP=false,NORM=false;
try{sessionStorage.removeItem('lt');sessionStorage.removeItem('scr');sessionStorage.removeItem('uopen')}catch(e){}
try{history.replaceState({s:SID,i:0},'',location.pathname+location.search+'#/inicio')}catch(e){}
const parOf=h=>{const[r,x]=String(h).replace(/^#\/?/,'').split('/');return !r||r=='inicio'?null:r=='materia'?'#/carrera':r=='tema'?'#/materia/'+x:r=='calc'?(x?'#/formulario/'+x:'#/formulario'):'#/inicio'};
const resetOpen=()=>{UO.clear();OPEN.clear();GOPEN.clear();GQ='';GF.clear();try{sessionStorage.removeItem('lt');sessionStorage.removeItem('scr')}catch(e){}};
const ovOpen=()=>{const p=document.getElementById('sci'),f=document.getElementById('af');return !!document.getElementById('vw')||!!(p&&!p.hidden)||!!(f&&!f.hidden)};
const closeOv=()=>{closeVisor();sciClose();afClose()};
const showAt=(j,t)=>{if(j===0&&t!=='#/inicio'){history.pushState({s:SID,i:1},'',t);HI=1}else{history.replaceState({s:SID,i:j},'',t);HI=j}};
addEventListener('popstate',e=>{
 const st=e.state,h=location.hash||'#/inicio',chg=h!==CUR;
 if(NORM){NORM=false;HI=0;if(chg){history.replaceState({s:SID,i:0},'','#/inicio');SKIP=true}CUR='#/inicio';return}
 if(!st){/* navegación nueva (enlace o botón del menú) */
  HI++;history.replaceState({s:SID,i:HI},'');CUR=h;
  if(h==='#/inicio'){resetOpen();if(HI>0){NORM=true;history.go(-HI)}}
  return}
 if(st.s!==SID){/* entradas de una sesión anterior: seguir hacia atrás y salir */
  if(chg)SKIP=true;history.back();return}
 const j=st.i;
 if(j>=HI){HI=j;CUR=h;return}
 /* retroceso del sistema */
 if(chg)SKIP=true;
 const cur=CUR;
 if(ovOpen()){closeOv();showAt(j,cur);return}
 const t=parOf(cur);
 if(!t){history.back();return}
 closeOv();CUR=t;tab='c';scrollTo(0,0);
 if(t==='#/inicio'){
  resetOpen();
  if(j>0){history.replaceState({s:SID,i:j},'',t);HI=j;NORM=true;history.go(-j)}else{history.replaceState({s:SID,i:0},'',t);HI=0}
 }else showAt(j,t);
 render()});
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
/*BACKNAV-END*/
/* ===== Arranque, estado de conexión y PWA ===== */
document.querySelectorAll('[data-i]').forEach(n=>n.innerHTML=ic(n.dataset.i,+n.dataset.s||22));
/* Modo oscuro: se activa tocando la tuerquita del encabezado y se recuerda en este celular */
{const g=document.querySelector('#top img.lg:not(.u)'),H=document.documentElement,LBL=()=>g&&g.setAttribute('aria-label',H.classList.contains('oscuro')?'Cambiar a modo claro':'Cambiar a modo oscuro');
 if(g){g.setAttribute('role','button');g.setAttribute('tabindex','0');LBL();
  const sw=()=>{const on=H.classList.toggle('oscuro');try{localStorage.setItem('ii-oscuro',on?'1':'0')}catch(e){}LBL();toast(on?'Modo oscuro':'Modo claro')};
  g.addEventListener('click',sw);g.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();sw()}})}}
{const lu=document.querySelector('#top img.u');if(lu){lu.style.cursor='pointer';lu.setAttribute('role','button');lu.setAttribute('tabindex','0');lu.setAttribute('aria-label','Abrir el calendario');lu.addEventListener('click',()=>calWin())}}
(async()=>{
 const j=async u=>(await fetch(u)).json();
 try{D.career=await j('career.json');D.formulas=await j('formulas.json');D.fbase=D.formulas;D.sub={};
  S.nord=(await kvGet('nord'))||[];S.last=(await kvGet('last'))||{};S.favs=(await kvGet('favs'))||[];S.done=(await kvGet('done'))||[];S.sc=(await kvGet('sc'))||S.sc;S.cur=(await kvGet('cur'))||null;S.curh=(await kvGet('curh'))||[];S.notas=(await kvGet('notas'))||{};S.est=(await kvGet('est'))||{};S.misf=(await kvGet('misf'))||[];S.cal=(await kvGet('cal'))||[];S.bk=(await kvGet('bk'))||{};
  if(/[?&]migrar\b/.test(location.search)){let c=0;for(const[k,s]of Object.entries(D.career.subjects))if(s.nota!=null&&S.notas[k]===undefined){S.notas[k]=s.nota;c++}await kvSet('notas',S.notas);history.replaceState(history.state,'',location.pathname+location.hash);setTimeout(()=>toast(c?`Notas copiadas a este celular: ${c}`:'No había notas por copiar'),700)}
 tx('kv','readwrite',s=>s.delete('gdrive')).catch(()=>{});mergeF();render();bkPersist();setTimeout(calRemind,1300)}
 catch(e){app.innerHTML='<div class="empty">No se pudieron cargar los datos. Abre la app desde un servidor (no con doble clic) o conéctate una vez a internet.</div>'}})();
if('serviceWorker'in navigator){const had=navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)location.reload()});
 addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}))}

/* Instalación PWA: guarda el evento para el botón Instalar de Inicio */
let ip;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ip=e});

document.addEventListener('change',e=>{const t=e.target;if(!t)return;
 if(t.id=='fi'||t.id=='fc'){const fi=document.getElementById('fi'),n=document.getElementById('fn'),pv=document.getElementById('fpv'),pi=document.getElementById('fpvi'),nm=document.getElementById('fnm');
  let f;
  if(t.id=='fc'){const c=t.files[0];CAMF=null;if(c){const d=new Date(),p=x=>String(x).padStart(2,'0'),ex=(c.type.split('/')[1]||'jpg').replace('jpeg','jpg').replace('+xml',''),base='Apunte '+d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+'.'+p(d.getMinutes());
    CAMF=new File([c],base+'.'+ex,{type:c.type||'image/jpeg',lastModified:Date.now()});if(nm)nm.value=base}
   if(fi)fi.value='';f=CAMF?[CAMF]:[]}
  else{CAMF=null;f=[...t.files]}
  if(n){n.textContent=!f.length?'Sin archivo':f.length==1?f[0].name:f.length+' archivos';n.classList.toggle('on',!!f.length)}
  if(PVU){URL.revokeObjectURL(PVU);PVU=null}
  if(pv&&pi){if(f.length==1&&/^image\//.test(f[0].type||'')){PVU=URL.createObjectURL(f[0]);pi.src=PVU;pv.hidden=false}else pv.hidden=true}
  if(t.id=='fi'&&nm&&f.length!=1)nm.value=''}
 else if(t.id=='fs'){ensureSub(t.value).then(()=>{const l=document.getElementById('fus');if(l)l.innerHTML=unitOpts(t.value)})}});

/* ===== Conversiones (v94): ventana grande con convertidor rápido y tablas. Los datos viven en conversiones.json (se carga solo al abrir) ===== */
let CND=null,CNP=null,CLIPLAST='';
const CNC=['#d92b3a','#14b8a6','#22c55e','#d9822b','#3b82f6','#a855f7','#0891b2','#b0601b','#8f1d2c','#16a34a'];
const CN={tab:'c',cat:'long',sel:{},val:'1',dk:false,dec:'.',cp:'',ld:false};
const CNT={'°C>K':'K = °C + 273,15','K>°C':'°C = K − 273,15','°C>°F':'°F = (9/5)·°C + 32','°F>°C':'°C = (5/9)·(°F − 32)','°F>K':'K = (5/9)·(°F − 32) + 273,15','K>°F':'°F = (9/5)·(K − 273,15) + 32','°F>°R':'°R = °F + 459,67','°R>°F':'°F = °R − 459,67','K>°R':'°R = 1,8·K','°R>K':'K = °R / 1,8','°C>°R':'°R = 1,8·(°C + 273,15)','°R>°C':'°C = °R / 1,8 − 273,15'};
const cnLoad=()=>CND?Promise.resolve(CND):(CNP||(CNP=fetch('conversiones.json').then(r=>{if(!r.ok)throw new Error('http');return r.json()}).then(j=>(CND=j)).catch(e=>{CNP=null;throw e})));
const cnCat=()=>CND.cats.find(c=>c.id==CN.cat)||CND.cats[0];
const cnSel=c=>{let s=CN.sel[c.id];if(!s||!c.u.some(u=>u[0]==s[0])||!c.u.some(u=>u[0]==s[1]))s=CN.sel[c.id]=[c.d[0],c.d[1]];return s};
const cnU=(c,s)=>c.u.find(u=>u[0]==s)||c.u[0];
const cnKv=k=>Promise.race([kvGet(k).catch(()=>undefined),new Promise(r=>setTimeout(()=>r(undefined),800))]);
const cnSave=()=>{try{kvSet('conv',{cat:CN.cat,sel:CN.sel}).catch(()=>{})}catch(e){}};
function cnRich(t){t=esc(t);let o='',i=0;
 while(i<t.length){const c=t[i];
  if(c=='^'){i++;let s='';if(t[i]=='('){let d=0,j=i;for(;j<t.length;j++){if(t[j]=='(')d++;else if(t[j]==')'){d--;if(!d)break}}s=t.slice(i+1,j);i=j+1}else{const m=/^[−-]?\d+/.exec(t.slice(i));if(m){s=m[0];i+=s.length}else{o+='^';continue}}o+='<sup>'+s+'</sup>'}
  else if(c=='='){o+='<span class="cn-eq">=</span>';i++}
  else if(c=='_'){i++;const m=/^[A-Za-z0-9]+/.exec(t.slice(i));if(m){o+='<sub>'+m[0]+'</sub>';i+=m[0].length}else o+='_'}
  else{o+=c;i++}}
 return o}
function cnParse(t){t=String(t).trim().replace(/[\s\u2009\u202f]/g,'').replace(/−/g,'-');if(!t)return NaN;
 if(t.includes(',')&&!t.includes('.'))t=t.replace(',','.');else t=t.replace(/,/g,'');
 return /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(t)?parseFloat(t):NaN}
/* devuelve [html, texto para copiar] con 7 cifras significativas; notación científica si es muy grande o pequeño */
function cnFmt(x){if(!isFinite(x))return['—','—'];if(x===0)return['0','0'];const d=CN.dec,a=Math.abs(x);
 if(a>=1e9||a<1e-4){const[m,e]=x.toExponential(6).split('e'),mm=String(parseFloat(m)).replace('.',d),ex=parseInt(e,10);return[`${mm}×10<sup>${ex<0?'−'+(-ex):ex}</sup>`,`${mm}E${ex}`]}
 const s=String(Number(x.toPrecision(7))),neg=s[0]=='-',p=s.replace('-','').split('.'),i=p[0],f=p[1],g=i.length>=5?i.replace(/\B(?=(\d{3})+(?!\d))/g,'\u2009'):i;
 return[(neg?'−':'')+g+(f?d+f:''),(neg?'-':'')+i+(f?d+f:'')]}
const cnK=(s,x)=>s=='K'?x:s=='°C'?x+273.15:s=='°F'?(x-32)*5/9+273.15:x/1.8;
const cnFromK=(s,k)=>s=='K'?k:s=='°C'?k-273.15:s=='°F'?(k-273.15)*9/5+32:k*1.8;
const cnConv=(c,fu,tu,x)=>c.tmp?cnFromK(tu[0],cnK(fu[0],x)):x*fu[2]/tu[2];
function cnOp(c,fu,tu,x,y){if(fu[0]==tu[0])return 'Es la misma unidad.';
 if(c.tmp)return esc(CNT[fu[0]+'>'+tu[0]]||'');
 return `${cnFmt(x)[0]} ${esc(fu[0])} × ${cnFmt(fu[2]/tu[2])[0]} = ${cnFmt(y)[0]} ${esc(tu[0])}`}
const cnRd=h=>h.replace(/ ([=×·+−]) /g,' <span class="cn-rd">$1</span> ');
const ICO_COPY=SV('<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/>',24,2.2);
function cnRes(){const R=$('#cnR');if(!R||!CND)return;const c=cnCat(),s=cnSel(c),fu=cnU(c,s[0]),tu=cnU(c,s[1]),x=cnParse(CN.val);
 if(isNaN(x)){R.innerHTML=`<p class="cn-err">${CN.val.trim()?'Escribe solo números (ej. 12 o 1,5).':'Escribe un valor para convertir.'}</p>`;CN.cp='';cnAll(c,fu,NaN);return}
 if(c.tmp&&cnK(fu[0],x)<0){R.innerHTML='<p class="cn-err">Ese valor está por debajo del cero absoluto.</p>';CN.cp='';cnAll(c,fu,NaN);return}
 const y=cnConv(c,fu,tu,x),f=cnFmt(y);CN.cp=f[1];
 R.innerHTML=`<div class="cn-rt"><div class="cn-lf"><div class="cn-big"><span class="cn-n">${f[0]}</span><span class="cn-u">${esc(tu[0])}</span></div><div class="cn-op">${cnRd(cnOp(c,fu,tu,x,y))}</div></div><div class="cn-bt"><button class="cn-cp" data-nk="copy" aria-label="Copiar resultado">${ICO_COPY}<small>Copiar</small></button></div></div>`;cnAll(c,fu,x)}
function cnAll(c,fu,x){const A=$('#cnA');if(!A)return;const t=cnSel(c)[1];
 A.innerHTML=c.u.filter(u=>u[0]!=fu[0]).map(u=>{const bad=isNaN(x)||(c.tmp&&cnK(fu[0],x)<0);return`<button data-nk="to:${esc(u[0])}" class="${u[0]==t?'on':''}"><span>${esc(u[1])}</span><b>${bad?'—':cnFmt(cnConv(c,fu,u,x))[0]} ${esc(u[0])}</b></button>`}).join('')}
const cnOpts=(c,v)=>c.u.map(u=>`<option value="${esc(u[0])}"${u[0]==v?' selected':''}>${esc(u[0])} · ${esc(u[1])}</option>`).join('');
function cnSecs(L,cp){return `<label class="cn-s"><input id="cnQ" type="search" placeholder="${cp?'Buscar: Avogadro, pH, Nernst…':'Buscar: pie, galón, psi…'}" autocomplete="off" aria-label="Buscar"></label><p class="cn-hint">${cp?'Toca una fila para copiar su valor.':'Toca una fila con borde marrón para abrirla en Convertir.'}</p><div id="cnT">${L.map((s,i)=>`<details class="cn-d"><summary>${esc(s.t)}<i>${s.rows.length}</i></summary>${s.rows.map(r=>{const q=esc(norm(r[0]+' '+r[1])),in_=`<b>${cnRich(r[0])}</b><span>${cnRich(r[1])}</span>`;
  return cp?`<button class="cn-r cn-lk" data-q="${q}" data-nk="cp:" data-c="${esc(r[1])}">${in_}</button>`:r[2]?`<button class="cn-r cn-lk" data-q="${q}" data-nk="go:${esc(r[2])}" data-v="${esc(r[1])}">${in_}</button>`:`<div class="cn-r" data-q="${q}">${in_}</div>`}).join('')}</details>`).join('')}</div><p class="cn-hint" id="cnNo" hidden>Sin resultados. Prueba con otra palabra.</p>`}
function cnFilter(v){const q=norm(String(v).trim()),T=$('#cnT');if(!T)return;let any=false;
 T.querySelectorAll('details').forEach(d=>{let n=0;d.querySelectorAll('.cn-r').forEach(r=>{const ok=!q||r.dataset.q.includes(q);r.hidden=!ok;if(ok)n++});d.hidden=!n;if(q)d.open=!!n;if(n)any=true});
 const no=$('#cnNo');if(no)no.hidden=any}
function cnDraw(top){const B=$('#cnB');if(!B||!CND)return;
 {const P=$('#cnP');if(P){const i=CND.cats.findIndex(x=>x.id==CN.cat);P.style.setProperty('--cc',CN.tab=='t'?'#14b8a6':CN.tab=='k'?'#22c55e':CNC[Math.max(i,0)%CNC.length])}}
 document.querySelectorAll('#cnw .cn-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.nk=='tab:'+CN.tab));
 if(CN.tab=='c'){const c=cnCat(),s=cnSel(c);
  B.innerHTML=`<div class="cn-chips">${CND.cats.map((x,i)=>`<button data-nk="cat:${x.id}" style="--c:${CNC[i%CNC.length]}" class="${x.id==c.id?'on':''}">${esc(x.n)}</button>`).join('')}</div>
<div class="cn-vr cn-vh"><label class="cn-l" for="cnV">Valor</label><span class="cn-l cn-kl">Calculadora</span></div><div class="cn-vr"><div class="cn-iw"><input id="cnV" inputmode="decimal" autocomplete="off" value="${esc(CN.val)}"><button class="cn-sg" data-nk="sign" aria-label="Cambiar signo">±</button></div><button class="cn-kc" data-nk="tocalc" aria-label="Abrir la calculadora">${ic('calc',24)}</button></div>
<div class="cn-pair"><label class="cn-l">De<select id="cnF">${cnOpts(c,s[0])}</select></label><button class="cn-sw" data-nk="swap" aria-label="Invertir unidades">⇄</button><label class="cn-l">A<select id="cnT2">${cnOpts(c,s[1])}</select></label></div>
<div class="cn-res" id="cnR"></div><p class="cn-h">Equivale en las demás unidades</p><div class="cn-all" id="cnA"></div>`;cnRes()}
 else B.innerHTML=cnSecs(CN.tab=='t'?CND.tablas:CND.const,CN.tab=='k');
 if(top){B.scrollTop=0;requestAnimationFrame(()=>{B.scrollTop=0})}}
function cnCopy(t){if(!t)return;CLIPLAST=t;const ok=()=>toast('Copiado'),no=()=>toast('No se pudo copiar');try{navigator.clipboard.writeText(t).then(ok,no)}catch(e){no()}}
function cnGuess(c,from,txt){for(const p of String(txt||'').split('=')){const m=p.trim().match(/^[\d\s.,×^\-−]+\s*(.+)$/);if(m){const u=c.u.find(u=>u[0]==m[1].trim()&&u[0]!=from);if(u)return u[0]}}return null}
function cnClick(e){const b=e.target.closest('[data-nk]');if(!b)return;const k=b.dataset.nk,i=k.indexOf(':'),a=i<0?k:k.slice(0,i),v=i<0?'':k.slice(i+1);
 if(a=='close')convClose();
 else if(a=='theme'){CN.dk=!CN.dk;try{kvSet('cndk2',CN.dk).catch(()=>{})}catch(e){}cnTheme()}
 else if(a=='tab'){CN.tab=v;cnDraw(true)}
 else if(a=='cat'){CN.cat=v;cnSave();cnDraw(false)}
 else if(a=='swap'){const s=cnSel(cnCat());s.reverse();cnSave();$('#cnF').value=s[0];$('#cnT2').value=s[1];cnRes()}
 else if(a=='to'){const s=cnSel(cnCat());s[1]=v;cnSave();$('#cnT2').value=v;cnRes()}
 else if(a=='sign'){const t=$('#cnV');let x=t.value.trim();x=x.startsWith('-')||x.startsWith('−')?x.slice(1):'-'+x;t.value=x;CN.val=x;cnRes()}
 else if(a=='copy')cnCopy(CN.cp);
 else if(a=='tocalc'){const v=CN.cp;if(v)CLIPLAST=v;convClose();sciOpen();if(v)sciPasteText(v)}
 else if(a=='cp')cnCopy(b.dataset.c);
 else if(a=='go'){const[cid,fs,ts]=v.split('|'),c=CND.cats.find(x=>x.id==cid);if(!c)return;
  const to=ts&&c.u.some(u=>u[0]==ts)?ts:(cnGuess(c,fs,b.dataset.v)||(c.d[1]!=fs?c.d[1]:c.d[0]));
  CN.cat=cid;CN.sel[cid]=[fs,to];CN.val='1';CN.tab='c';cnSave();cnDraw(true)}}
function cnInput(e){const t=e.target;
 if(t.id=='cnV'){CN.val=t.value;cnRes()}
 else if(t.id=='cnF'||t.id=='cnT2'){const s=cnSel(cnCat());if(t.id=='cnF')s[0]=t.value;else s[1]=t.value;cnSave();cnRes()}
 else if(t.id=='cnQ')cnFilter(t.value)}
function cnTheme(){const P=$('#cnP');if(!P)return;P.classList.toggle('dk',CN.dk);const b=P.querySelector('[data-nk="theme"]');if(b){b.innerHTML=CN.dk?ICO_SUN:ICO_MOON;b.setAttribute('aria-label',CN.dk?'Cambiar a tema claro':'Cambiar a tema oscuro')}}
function convClose(){const p=$('#cnw');if(p&&!p.hidden){p.hidden=true;document.body.style.overflow='';document.documentElement.classList.remove('sci-lock')}}
async function convOpen(){let p=$('#cnw');
 if(!p){p=document.createElement('div');p.id='cnw';p.className='cnw';
  p.innerHTML=`<div class="cn-bk" data-nk="close"></div><div class="cn-p" id="cnP" role="dialog" aria-label="Conversiones"><div class="cn-hd"><b>Conversiones</b><button data-nk="theme" aria-label="Cambiar a tema oscuro">${ICO_MOON}</button><button class="x" data-nk="close" aria-label="Cerrar">${ICO_X}</button></div><div class="cn-tabs"><button data-nk="tab:c" class="on">Convertir</button><button data-nk="tab:t">Tablas</button><button data-nk="tab:k">Constantes</button></div><div class="cn-b" id="cnB"></div></div>`;
  p.addEventListener('click',cnClick);p.addEventListener('input',cnInput);p.addEventListener('change',cnInput);
  p.addEventListener('focusin',e=>{if(e.target.id=='cnV')e.target.select()});
  document.body.appendChild(p)}
 p.hidden=false;document.body.style.overflow='hidden';document.documentElement.classList.add('sci-lock');CN.tab='c';cnTheme();
 $('#cnB').innerHTML='<p class="cn-hint">Cargando…</p>';
 const[dec,dk,cd,st]=await Promise.all(['dec','cndk2','dk','conv'].map(cnKv));
 CN.dec=dec||'.';
 if(!CN.ld){CN.ld=true;CN.dk=typeof dk=='boolean'?dk:true;if(st){if(st.cat)CN.cat=st.cat;if(st.sel&&typeof st.sel=='object')CN.sel=st.sel}}
 cnTheme();
 try{await cnLoad();if(!CND.cats.some(c=>c.id==CN.cat))CN.cat='long';cnDraw(true)}
 catch(e){$('#cnB').innerHTML='<p class="cn-err">No se pudo cargar conversiones.json. Revisa que esté subido al repositorio, junto a index.html.</p>'}}
addEventListener('hashchange',convClose);
addEventListener('keydown',e=>{if(e.key=='Escape')convClose()});
