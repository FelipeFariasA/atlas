const KEY="farmaObs26";
let S={best:{},cards:{},seen:{}};
try{const d=JSON.parse(localStorage.getItem(KEY)||"{}");if(d&&typeof d==="object")S={best:d.best||{},cards:d.cards||{},seen:d.seen||{}}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const app=document.getElementById("app");
const uc=m=>U[m.u-1].c;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const byId=id=>M.find(m=>m.id===id);
const allCards=ms=>ms.flatMap(m=>m.f.map((c,i)=>({id:m.id+"-"+i,q:c[0],a:c[1],src:"Clase "+m.n,u:m.u})));
const allQs=ms=>ms.flatMap(m=>m.q.map(q=>({p:q[0],o:q[1],c:q[2],x:q[3],src:"Clase "+m.n})));

function inicio(){app.innerHTML=V.home();V.after&&V.after()}

function deck(el,cards,opts={}){
let list=cards.slice(),i=0,back=false,only=false;
const filt=()=>only?cards.filter(c=>S.cards[c.id]!==1):cards;
const draw=()=>{
if(!list.length){el.innerHTML=`<div class="fc"><div class="card"><div class="q">¡No quedan tarjetas por repasar!</div></div><div class="row"><button class="btn" data-a="all">Ver todas</button></div></div>`;return}
if(i>=list.length)i=0;
const c=list[i],st=S.cards[c.id];
el.innerHTML=`<div class="fc"><div class="qhead"><span>Tarjeta ${i+1} de ${list.length} · ${esc(c.src)} · ${back?"Respuesta":"Pregunta"}</span><span>${st?(st===1?"La sabes · ":"Por repasar · "):""}${cards.filter(x=>S.cards[x.id]===1).length} sabidas</span></div>
<div class="card ${back?"back":""}" role="button" tabindex="0" data-a="flip" aria-label="Voltear tarjeta">
${back?`<div class="a">${esc(c.a)}</div>`:`<div class="q">${esc(c.q)}</div>`}</div>
<div class="row"><button class="btn" data-a="prev" aria-label="Anterior">‹ Anterior</button><button class="btn pri" data-a="flip">${back?"Ver pregunta":"Ver respuesta"}</button><button class="btn" data-a="next">Siguiente ›</button></div>
<div class="row"><button class="btn" data-a="know">La sé</button><button class="btn" data-a="rev">Repasar</button><button class="btn" data-a="shuf">Mezclar</button><button class="chip" data-a="only" aria-pressed="${only}">Solo por repasar</button></div></div>`};
el.onclick=e=>{const a=e.target.closest("[data-a]");if(!a)return;const k=a.dataset.a;
if(k==="flip")back=!back;
else if(k==="next"){i=(i+1)%list.length;back=false}
else if(k==="prev"){i=(i-1+list.length)%list.length;back=false}
else if(k==="know"||k==="rev"){S.cards[list[i].id]=k==="know"?1:2;save();if(only&&k==="know"){list=filt();back=false}else{i=(i+1)%list.length;back=false}}
else if(k==="shuf"){list=shuffle(list);i=0;back=false}
else if(k==="only"){only=!only;list=filt();i=0;back=false}
else if(k==="all"){only=false;list=cards.slice();i=0}
draw()};
el.onkeydown=e=>{if(e.target.classList.contains("card")&&(e.key===" "||e.key==="Enter")){e.preventDefault();back=!back;draw()}};
draw();
}

function quiz(el,qs,onEnd){
let i=0,score=0,wrong=[],locked=false,order=[];
const q0=()=>{order=shuffle(qs[i].o.map((t,k)=>({t,k})))};
const draw=()=>{
if(i>=qs.length){const pct=Math.round(score/qs.length*100);if(onEnd)onEnd(pct);
el.innerHTML=`<div class="qz"><div class="res">${pct}%</div><p class="lead">${score} de ${qs.length} correctas. ${pct>=80?"Muy bien: esta materia está dominada.":pct>=60?"Vas bien; repasa las que fallaste.":"Vale la pena volver al resumen y a las tarjetas."}</p>
<div class="row"><button class="btn pri" data-a="again">Repetir con otro orden</button></div>
${wrong.length?`<h3 style="margin-top:26px;font-size:20px">Para repasar</h3><div class="rev">${wrong.map(w=>`<div><b>${esc(w.p)}</b><br>Respuesta: ${esc(w.o[w.c])}<br><span style="color:var(--mute)">${esc(w.x)}</span></div>`).join("")}</div>`:""}</div>`;return}
const q=qs[i];
el.innerHTML=`<div class="qz"><div class="qhead"><span>Pregunta ${i+1} de ${qs.length}${q.src?" · "+esc(q.src):""}</span><span>${score}${score===1?" correcta":" correctas"}</span></div><div class="qbar"><span style="width:${i/qs.length*100}%"></span></div>
<div class="pr">${esc(q.p)}</div>${order.map((o,n)=>`<button class="opt" data-a="opt" data-k="${o.k}">${"ABCD"[n]}. ${esc(o.t)}</button>`).join("")}<div id="fb"></div></div>`;locked=false};
el.onclick=e=>{const a=e.target.closest("[data-a]");if(!a)return;
if(a.dataset.a==="opt"&&!locked){locked=true;const q=qs[i],k=+a.dataset.k,ok=k===q.c;if(ok)score++;else wrong.push(q);const qh=el.querySelector(".qhead span:last-child");if(qh)qh.textContent=score+(score===1?" correcta":" correctas");const qb=el.querySelector(".qbar span");if(qb)qb.style.width=((i+1)/qs.length*100)+"%";
el.querySelectorAll(".opt").forEach(b=>{b.disabled=true;if(+b.dataset.k===q.c)b.classList.add("right");else if(b===a)b.classList.add("wrong")});
el.querySelector("#fb").innerHTML=`<div class="exp"><b style="color:${ok?"var(--ok)":"var(--badInk)"}">${ok?"Correcto.":"No es correcta."}</b> ${esc(q.x)}</div><button class="btn pri" data-a="next">${i+1<qs.length?"Siguiente pregunta":"Ver resultado"}</button>`;el.querySelector("[data-a=next]").focus()}
else if(a.dataset.a==="next"){i++;if(i<qs.length)q0();draw()}
else if(a.dataset.a==="again"){qs=shuffle(qs);i=0;score=0;wrong=[];q0();draw()}};
q0();draw();
}

function clase(m,tab){
S.seen[m.id]=Date.now();save();const idx=M.indexOf(m),pv=M[idx-1],nx=M[idx+1];
const T=[["res","Resumen"],["tar","Tarjetas"],["quiz","Quiz"],["emb","Embarazo y lactancia"]];
app.innerHTML=`<div style="--u:${uc(m)}">${V.head(m)}
<div class="tabs" role="tablist">${T.map(t=>`<button role="tab" data-t="${t[0]}" aria-selected="${t[0]===tab}">${t[1]}</button>`).join("")}</div><div id="tc"></div>
<div class="pager">${pv?`<a href="#${pv.id}">‹ Clase ${esc(pv.n)}: ${esc(pv.s)}</a>`:"<span></span>"}${nx?`<a href="#${nx.id}">Clase ${esc(nx.n)}: ${esc(nx.s)} ›</a>`:""}</div></div>`;
const tc=document.getElementById("tc");
const show=t=>{app.querySelectorAll("[role=tab]").forEach(b=>b.setAttribute("aria-selected",b.dataset.t===t));
if(t==="res")tc.innerHTML=`<ul class="keys">${m.k.map(k=>`<li>${esc(k)}</li>`).join("")}</ul>${m.e.length?`<div class="preg" style="margin-top:16px"><h4>En el embarazo y la lactancia</h4><ul>${m.e.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}<div class="row" style="margin-top:20px"><button class="btn pri" data-go="tar">Repasar con tarjetas</button><button class="btn" data-go="quiz">Hacer el quiz</button></div>`;
else if(t==="tar")deck(tc,allCards([m]));
else if(t==="quiz")quiz(tc,shuffle(allQs([m]).map(q=>({...q,src:""}))),p=>{S.best[m.id]=Math.max(S.best[m.id]||0,p);save()});
else tc.innerHTML=m.e.length?`<div class="preg"><h4>Puntos clave para la matrona</h4><ul>${m.e.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div><p class="hint">Revisa también la tabla general en <a href="#embarazo" style="color:var(--accInk)">Embarazo y lactancia</a>.</p>`:`<p class="lead">Esta clase no trae indicaciones específicas para el embarazo. Revisa la tabla general en <a href="#embarazo" style="color:var(--accInk)">Embarazo y lactancia</a>.</p>`;
if(t!=="tar"&&t!=="quiz")tc.onclick=e=>{const g=e.target.closest("[data-go]");if(g)show(g.dataset.go)};};
app.querySelector(".tabs").onclick=e=>{const b=e.target.closest("[data-t]");if(b)show(b.dataset.t)};
show(tab||"res");
}

function unitPicker(sel){return U.map(u=>`<button class="chip" data-u="${u.n}" aria-pressed="${sel.has(u.n)}" style="--u:${u.c}">${esc(u.t)}</button>`).join("")}

function simulacro(){
const sel=new Set([1,2,3,4,5]);let n=20;
const draw=()=>{const pool=allQs(M.filter(m=>sel.has(m.u)));
app.innerHTML=`<div class="sec"><h2>Simulacro de prueba</h2><p class="lead">Preguntas al azar de las unidades que elijas, con la explicación de cada respuesta. Hay ${pool.length} preguntas disponibles.</p>
<div class="row">${unitPicker(sel)}</div><div class="row"><span style="font-weight:600">Cantidad:</span>${[10,20,30].map(k=>`<button class="chip" data-n="${k}" aria-pressed="${n===k}">${k}</button>`).join("")}</div>
<div class="row" style="margin-top:20px"><button class="btn pri" id="go" ${pool.length?"":"disabled"}>Comenzar simulacro</button></div><div id="qa" style="margin-top:24px"></div></div>`;
app.querySelector(".sec").onclick=e=>{const u=e.target.closest("[data-u]"),k=e.target.closest("[data-n]");
if(u){const v=+u.dataset.u;sel.has(v)?sel.delete(v):sel.add(v);draw()}
else if(k){n=+k.dataset.n;draw()}
else if(e.target.id==="go"){const qs=shuffle(pool).slice(0,n);app.querySelector(".sec").onclick=null;const qa=document.getElementById("qa");app.querySelectorAll(".row").forEach(r=>r.remove());quiz(qa,qs)}}};
draw();
}

function tarjetas(){
const sel=new Set([1,2,3,4,5]);
const draw=()=>{const cards=allCards(M.filter(m=>sel.has(m.u)));
app.innerHTML=`<div class="sec"><h2>Tarjetas de memoria</h2><p class="lead">${cards.length} tarjetas. Toca la tarjeta para ver la respuesta y marca si la sabes o debes repasarla; tu avance queda guardado.</p><div class="row" id="up">${unitPicker(sel)}</div><div id="dk" style="margin-top:22px"></div></div>`;
document.getElementById("up").onclick=e=>{const u=e.target.closest("[data-u]");if(!u)return;const v=+u.dataset.u;if(sel.has(v)&&sel.size===1)return;sel.has(v)?sel.delete(v):sel.add(v);draw()};
deck(document.getElementById("dk"),shuffle(cards))};
draw();
}

function embarazo(){
let f="all",s="";
const L={ok:"De elección o indicado",prec:"Con precaución",no:"Evitar o contraindicado"};
app.innerHTML=`<div class="sec"><h2>Embarazo y lactancia</h2><p class="lead">Lo que dicen las clases sobre cada fármaco o grupo en la embarazada y la nodriza. Toca el enlace para ir a la clase.</p>
<div class="row" id="ff"><button class="chip" data-f="all" aria-pressed="true">Todos</button><button class="chip" data-f="ok" aria-pressed="false">De elección</button><button class="chip" data-f="prec" aria-pressed="false">Con precaución</button><button class="chip" data-f="no" aria-pressed="false">Evitar</button><input class="srch" id="q" type="search" placeholder="Buscar fármaco o uso" aria-label="Buscar"></div>
<div class="scroll" style="margin-top:16px"><table class="tbl stack"><thead><tr><th>Fármaco</th><th>Uso</th><th>Nivel</th><th>Qué recordar</th><th>Clase</th></tr></thead><tbody id="tb"></tbody></table></div></div>`;
const tb=document.getElementById("tb");
const draw=()=>{const r=PREG.filter(p=>(f==="all"||p[2]===f)&&(!s||(p[0]+" "+p[1]+" "+p[3]).toLowerCase().includes(s)));
tb.innerHTML=r.length?r.map(p=>{const m=byId(p[4]);return `<tr><td data-l="Fármaco">${esc(p[0])}</td><td data-l="Uso">${esc(p[1])}</td><td data-l="Nivel"><span class="lv ${p[2]}">${L[p[2]]}</span></td><td data-l="Qué recordar">${esc(p[3])}</td><td data-l="Clase"><a href="#${m.id}">Clase ${esc(m.n)}</a></td></tr>`}).join(""):`<tr><td colspan="5">Sin resultados para esa búsqueda.</td></tr>`};
document.getElementById("ff").onclick=e=>{const b=e.target.closest("[data-f]");if(!b)return;f=b.dataset.f;app.querySelectorAll("[data-f]").forEach(x=>x.setAttribute("aria-pressed",x===b));draw()};
document.getElementById("q").oninput=e=>{s=e.target.value.trim().toLowerCase();draw()};
draw();
}

function dosis(){
const fmt=v=>String(v).replace(".",",");
app.innerHTML=`<div class="sec"><h2>Cálculo de dosis</h2><p class="lead">Los 18 ejercicios de la guía del Taller 1. Escribe tu resultado (puedes usar coma decimal) y compruébalo; si te equivocas, abre el desarrollo.</p>
<div class="exs">${DOS.map((d,i)=>`<div class="ex" data-i="${i}"><span class="n">${i+1}</span><div>${esc(d[0])}</div><div class="row" style="margin:0"><input id="d${i}" inputmode="decimal" aria-label="Respuesta ejercicio ${i+1}"><span>${esc(d[2])}</span><button class="btn pri" data-a="chk">Comprobar</button></div><div class="fb" aria-live="polite"></div><details><summary>Ver desarrollo</summary><ol>${d[3].map(s=>`<li>${esc(s)}</li>`).join("")}</ol><p style="margin:6px 0 0">Resultado: <b>${fmt(d[1])} ${esc(d[2])}</b></p></details></div>`).join("")}</div></div>`;
app.querySelector(".exs").onclick=e=>{const b=e.target.closest("[data-a=chk]");if(!b)return;const box=b.closest(".ex"),i=+box.dataset.i,d=DOS[i];
const raw=box.querySelector("input").value.trim().replace(/\./g,"").replace(",",".");const v=parseFloat(raw.replace(/[^\d.\-]/g,""));
const fb=box.querySelector(".fb");if(isNaN(v)){fb.className="fb w";fb.textContent="Escribe un número.";return}
const ok=Math.abs(v-d[1])<=Math.max(0.02*Math.abs(d[1]),0.02);fb.className="fb "+(ok?"r":"w");fb.textContent=ok?"Correcto: "+fmt(d[1])+" "+d[2]+".":"Aún no. Revisa unidades y conversiones.";if(!ok)box.querySelector("details").open=false};
app.querySelector(".exs").onkeydown=e=>{if(e.key==="Enter"&&e.target.tagName==="INPUT")e.target.closest(".ex").querySelector("[data-a=chk]").click()};
}

function talleres(){
app.innerHTML=`<div class="sec"><h2>Talleres</h2><p class="lead">Qué pide cada taller y con qué clases se prepara. Las respuestas se construyen con las clases, la bibliografía y los documentos de Canvas.</p>
<div class="tals">${TAL.map(t=>`<article class="tal"><span class="tn">${t[0]==="Caso"?"C":esc(t[0])}</span><h3>${t[0]==="Caso"?"":"Taller "+esc(t[0])+": "}${esc(t[1])}</h3><div style="color:var(--mute)">${esc(t[3])}</div><ul>${t[4].map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${t[2].length?`<div class="rel">Estudia: ${t[2].map(id=>{const m=byId(id);return `<a href="#${m.id}">Clase ${esc(m.n)}</a>`}).join(", ")}</div>`:""}${t[0]==="1"?`<div class="rel"><a href="#dosis">Ir a los ejercicios de dosis ›</a></div>`:""}</article>`).join("")}</div></div>`;
}

function route(){
const h=(location.hash||"#inicio").slice(1);
document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",!!(a.getAttribute("href")==="#"+h||(h==="inicio"&&a.getAttribute("href")==="#inicio")||(byId(h)&&a.getAttribute("href")==="#inicio"))));
const m=byId(h);
if(m)clase(m);else if(false);else if(h==="simulacro")simulacro();else if(h==="tarjetas")tarjetas();else if(h==="embarazo")embarazo();else if(h==="dosis")dosis();else if(h==="talleres")talleres();else inicio();
if(document.readyState==="complete")window.scrollTo({top:0});
}
window.addEventListener("hashchange",route);
route();