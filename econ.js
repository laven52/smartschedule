/* Раздел «Микро- и макроэкономика» для prep.html.
   Данные — в econ_data.js (EC: лекции). Здесь только интерфейс.
   Лекция: {n, w:"недели", t:"название", file:true, kon:[[заголовок,[пункты]]], defs:[[термин,определение]],
            gr:[{t:"название", svg:{...}, how:[пункты]}], q:[[вопрос, верный, [неверные], пояснение]]} */
(function(){
var EC=window.EC||[];
var KEY="ec_v1",ecSt={best:{},err:[],ts:0,cards:{}};
try{var raw=localStorage.getItem(KEY);if(raw){var p=JSON.parse(raw);if(p&&p.best)ecSt=p}}catch(e){}
function norm(){ecSt.best=ecSt.best||{};ecSt.err=ecSt.err||[];ecSt.cards=ecSt.cards||{};ecSt.ts=ecSt.ts||0}norm();
var tg=window.Telegram&&Telegram.WebApp,API="",AUTH={};
(function(){var sp=new URLSearchParams(location.search);API=(sp.get("api")||"").replace(/\/$/,"");if(sp.get("u")&&sp.get("t"))AUTH={u:sp.get("u"),t:sp.get("t")}})();
function srv(path,extra){return fetch(API+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.assign({initData:tg?tg.initData:"",subject:"econ"},AUTH,extra||{}))}).then(function(r){return r.json()})}
var pushT=null;
function save(){ecSt.ts=Date.now();try{localStorage.setItem(KEY,JSON.stringify(ecSt))}catch(e){}
  clearTimeout(pushT);pushT=setTimeout(function(){if(API)srv("/api/prep/save",{data:ecSt}).catch(function(){})},700)}
var pulled=false;
function pull(){if(pulled||!API)return;pulled=true;srv("/api/prep/get").then(function(j){
  if(j&&j.ok&&j.data&&j.data.ts&&j.data.ts>=ecSt.ts){ecSt=j.data;norm();try{localStorage.setItem(KEY,JSON.stringify(ecSt))}catch(e){}if(!$("ec").hidden&&ecTab!=="run")ecOpen(ecTab)}
  else if(ecSt.ts)srv("/api/prep/save",{data:ecSt}).catch(function(){})}).catch(function(){})}

var $=function(id){return document.getElementById(id)};
function esc(s){var d=document.createElement("div");d.textContent=s==null?"":String(s);return d.innerHTML}
/* **жирный** внутри пунктов конспекта */
function rich(s){return esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>")}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function btn(attr,title,small){return '<button type="button" class="tk" '+attr+' style="align-items:flex-start;text-align:left;padding:14px"><b>'+title+'</b>'+(small?'<small>'+small+'</small>':'')+'</button>'}
function show(id){["subjects","start","quiz","result","top","theory","ak","ec"].forEach(function(x){var e=$(x);if(e)e.hidden=(x!==id)});window.scrollTo(0,0)}
function mark(p){return p===undefined?"":p>=90?" 🟩":p>=60?" 🟨":" 🟥"}

/* ---------- Графики: координаты 0..100, (0,0) — левый нижний угол ---------- */
var COL={d:"#2F5FC4",s:"#D6342C",x:"#1A8F5A",y:"#B26B00",g:"#8A94A6"};
function graph(G){
  var W=340,H=250,L=44,B=34,T=14,R=16,w=W-L-R,h=H-T-B;
  function X(v){return L+v/100*w}function Y(v){return T+h-v/100*h}
  var o='<svg viewBox="0 0 '+W+' '+H+'" class="ec-svg" role="img" aria-label="'+esc(G.t||"график")+'">';
  o+='<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs>';
  o+='<g fill="none" stroke="currentColor" stroke-width="1.6"><line x1="'+L+'" y1="'+(T+h)+'" x2="'+(L+w+6)+'" y2="'+(T+h)+'" marker-end="url(#ar)"/><line x1="'+L+'" y1="'+(T+h)+'" x2="'+L+'" y2="'+(T-6)+'" marker-end="url(#ar)"/></g>';
  o+='<text x="'+(L-6)+'" y="'+(T+4)+'" text-anchor="end" class="ec-ax">'+esc(G.yl||"P")+'</text>';
  o+='<text x="'+(L+w)+'" y="'+(T+h+24)+'" text-anchor="end" class="ec-ax">'+esc(G.xl||"Q")+'</text>';
  (G.dash||[]).forEach(function(d){/* пунктир до осей от точки [x,y,"подпись X","подпись Y"] */
    o+='<path d="M'+X(d[0])+','+Y(0)+'V'+Y(d[1])+'H'+X(0)+'" fill="none" stroke="'+COL.g+'" stroke-width="1.2" stroke-dasharray="4 4"/>';
    if(d[2])o+='<text x="'+X(d[0])+'" y="'+(T+h+16)+'" text-anchor="middle" class="ec-lb">'+esc(d[2])+'</text>';
    if(d[3])o+='<text x="'+(L-6)+'" y="'+(Y(d[1])+4)+'" text-anchor="end" class="ec-lb">'+esc(d[3])+'</text>'});
  (G.area||[]).forEach(function(a){/* закрашенная область: [[x,y],...], цвет */
    o+='<polygon points="'+a[0].map(function(p){return X(p[0])+","+Y(p[1])}).join(" ")+'" fill="'+(COL[a[1]]||a[1])+'" opacity=".18"/>'});
  (G.ln||[]).forEach(function(l){/* линия: [[x,y],...], цвет, подпись, пунктир, кривая(1=сгладить через точки) */
    var pts=[],k=0,d;while(Array.isArray(l[k]))pts.push(l[k++]);
    l=[pts].concat(l.slice(k));var c=COL[l[1]]||l[1];
    if(l[4]&&pts.length===3)d="M"+X(pts[0][0])+","+Y(pts[0][1])+"Q"+X(pts[1][0])+","+Y(pts[1][1])+" "+X(pts[2][0])+","+Y(pts[2][1]);
    else d="M"+pts.map(function(p){return X(p[0])+","+Y(p[1])}).join("L");
    o+='<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="2.6"'+(l[3]?' stroke-dasharray="7 5" opacity=".8"':'')+' stroke-linecap="round"/>';
    if(l[2]){var e=pts[pts.length-1];o+='<text x="'+(X(e[0])+4)+'" y="'+(Y(e[1])+(e[1]>50?-4:12))+'" class="ec-lb" fill="'+c+'" style="font-weight:700">'+esc(l[2])+'</text>'}});
  (G.arr||[]).forEach(function(a){/* стрелка сдвига: [x1,y1,x2,y2] */
    o+='<line x1="'+X(a[0])+'" y1="'+Y(a[1])+'" x2="'+X(a[2])+'" y2="'+Y(a[3])+'" stroke="currentColor" stroke-width="1.6" marker-end="url(#ar)"/>'});
  (G.pt||[]).forEach(function(p){/* точка: [x,y,"подпись"] */
    o+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="4.5" fill="currentColor"/>';
    if(p[2])o+='<text x="'+(X(p[0])+7)+'" y="'+(Y(p[1])-7)+'" class="ec-lb" style="font-weight:700">'+esc(p[2])+'</text>'});
  (G.tx||[]).forEach(function(t){/* текст: [x,y,"текст"] */
    o+='<text x="'+X(t[0])+'" y="'+Y(t[1])+'" class="ec-lb" text-anchor="middle">'+esc(t[2])+'</text>'});
  return o+'</svg>'}

/* ---------- экраны ---------- */
var ecTab="lec",ecSub0=null,run=null;
function header(){if(ecSub0===null)ecSub0=$("sub").textContent;$("sub").textContent="Подготовка к экзамену по микро- и макроэкономике."}
function tabs(){var T=[["lec","📚 Лекции"],["fmt","📝 Формат экзамена"],["test","🧪 Стресс-тест"],["tk","🎫 Билеты"],["defs","🃏 Определения"],["grs","📊 Все графики"]];
  $("ec-tabs").innerHTML=T.map(function(x){return '<button type="button" data-t="'+x[0]+'"'+(x[0]===ecTab?' class="on"':'')+'>'+x[1]+'</button>'}).join("");
  [].forEach.call($("ec-tabs").querySelectorAll("button"),function(b){b.onclick=function(){ecOpen(b.dataset.t)}})}
function lname(l){return (l.w||("Лекция "+l.n))+". "+l.t}
function ecOpen(tab){ecTab=tab||ecTab;run=null;header();tabs();pull();var h="";
  if(!EC.length){h='<p class="note">Материалы загружаются. Загляните чуть позже.</p>'}
  else if(ecTab==="lec"){h='<p class="note" style="margin:0 0 10px">Конспект по каждой лекции: главное, определения, графики с объяснением. Ниже каждой лекции — её файл и стресс-тест.</p><div class="tks" style="grid-template-columns:1fr">'+
      EC.map(function(l,i){return btn('data-l="'+i+'"',esc(lname(l))+mark(ecSt.best[l.n]),(l.w?esc(l.w)+" · ":"")+(l.gr&&l.gr.length?l.gr.length+" граф. · ":"")+(l.q?l.q.length:0)+" вопр.")}).join("")+'</div>'}
  else if(ecTab==="test"){var all=0;EC.forEach(function(l){all+=(l.q||[]).length});
    h='<p class="note" style="margin:0 0 10px">Вопросы с вариантами: ответ сразу подсвечивается, ниже — объяснение. 🟩 от 90% · 🟨 60–89% · 🟥 ниже 60%.</p><div class="tks" style="grid-template-columns:1fr">'+
      btn('data-s="exam"','🎓 Пробный экзамен: 30 вопросов по всем лекциям','лучший результат: '+(ecSt.best.exam===undefined?'—':ecSt.best.exam+'%')+mark(ecSt.best.exam))+
      (ecSt.err.length?btn('data-s="err"','❗ Мои ошибки ('+ecSt.err.length+')','вопросы, где ошиблись последний раз'):'')+
      EC.map(function(l,i){return btn('data-s="'+i+'"',esc(lname(l))+mark(ecSt.best[l.n]),(l.q||[]).length+' вопросов · лучший: '+(ecSt.best[l.n]===undefined?'—':ecSt.best[l.n]+'%'))}).join("")+'</div>'+
      '<p class="note">Всего вопросов: '+all+'.</p><div class="btnrow"><button type="button" class="btn ghost" id="ec-reset">Сбросить результаты</button></div>'}
  else if(ecTab==="tk"){h='<p class="note" style="margin:0 0 10px">Письменный формат экзамена: по 4 вопроса на тему. Сначала ответьте сами (вслух или на листке), потом откройте пример ответа. Важно: точное определение, график или формула, все факторы.</p>'+
      EC.filter(function(l){return l.tk&&l.tk.length}).map(function(l,i){return '<details'+(i===0?' open':'')+'><summary>Билет '+(i+1)+'. '+esc(lname(l))+'</summary><div class="th-b">'+
        l.tk.map(function(t,j){return '<div class="ak-card"><div class="ak-q">'+(j+1)+'. '+esc(t[0])+'</div><details><summary>Показать пример ответа</summary><div class="ak-ans">'+t[1].split("\n").map(function(p){return '<p style="margin:0 0 8px">'+esc(p)+'</p>'}).join("")+'</div></details></div>'}).join("")+'</div></details>'}).join("")}
  else if(ecTab==="fmt"){if(window.exOpen){exOpen($("ec-body"));show("ec");return}h='<p class="note">Загружается…</p>'}
  else if(ecTab==="defs"){cards();return}
  else{h='<p class="note" style="margin:0 0 10px">Все графики курса в одном месте. Нажмите, чтобы раскрыть объяснение.</p>';
    EC.forEach(function(l){(l.gr||[]).forEach(function(g){h+='<details><summary>'+esc(g.t)+' <small style="opacity:.6">· '+esc(l.w||"")+'</small></summary><div class="th-b">'+grBlock(g)+'</div></details>'})})}
  $("ec-body").innerHTML=h;
  [].forEach.call($("ec-body").querySelectorAll("[data-l]"),function(b){b.onclick=function(){lecture(+b.dataset.l)}});
  [].forEach.call($("ec-body").querySelectorAll("[data-s]"),function(b){b.onclick=function(){test(b.dataset.s)}});
  if($("ec-reset"))$("ec-reset").onclick=function(){if(confirmReset()){ecSt.best={};ecSt.err=[];save();ecOpen("test")}};
  show("ec")}
function confirmReset(){try{return window.confirm("Сбросить все результаты стресс-тестов?")}catch(e){return true}}
function grBlock(g){return graph(g.svg)+'<ul>'+(g.how||[]).map(function(x){return '<li>'+rich(x)+'</li>'}).join("")+'</ul>'}

function lecture(i){var l=EC[i];ecTab="lec";tabs();
  var h='<div class="btnrow" style="margin:0 0 8px"><button type="button" class="btn ghost" id="ec-lb">← Все лекции</button>'+
    (l.file?'<button type="button" class="btn ghost ec-file" id="ec-f">📎 Открыть файл лекции</button>':'')+'</div><p class="note" id="ec-fs" style="margin:0 0 6px"></p>'+
    '<div class="ak-h3">'+esc(lname(l))+'</div>'+(l.w?'<p class="note" style="margin:0 0 10px">'+esc(l.w)+'</p>':'');
  if(l.kon&&l.kon.length)h+='<div class="ec-h">Главное</div>'+l.kon.map(function(k,j){return '<details'+(j<2?' open':'')+'><summary>'+esc(k[0])+'</summary><div class="th-b"><ul>'+k[1].map(function(x){return '<li>'+rich(x)+'</li>'}).join("")+'</ul></div></details>'}).join("");
  if(l.defs&&l.defs.length)h+='<div class="ec-h">Определения</div><div class="ec-defs">'+l.defs.map(function(d){return '<p><b>'+esc(d[0])+'</b> — '+rich(d[1])+'</p>'}).join("")+'</div>';
  if(l.gr&&l.gr.length)h+='<div class="ec-h">Графики и как они работают</div>'+l.gr.map(function(g){return '<div class="ak-card"><div class="ak-q" style="margin-bottom:6px">📊 '+esc(g.t)+'</div>'+grBlock(g)+'</div>'}).join("");
  h+='<div class="btnrow">'+(l.q&&l.q.length?'<button type="button" class="btn" id="ec-lt">🧪 Стресс-тест по лекции ('+l.q.length+')</button>':'')+
    (i>0?'<button type="button" class="btn ghost" id="ec-lp">← Назад</button>':'')+(i<EC.length-1?'<button type="button" class="btn ghost" id="ec-ln">'+esc(EC[i+1].w)+' →</button>':'')+'</div>';
  $("ec-body").innerHTML=h;
  $("ec-lb").onclick=function(){ecOpen("lec")};
  if($("ec-lt"))$("ec-lt").onclick=function(){test(String(i))};
  if($("ec-lp"))$("ec-lp").onclick=function(){lecture(i-1)};if($("ec-ln"))$("ec-ln").onclick=function(){lecture(i+1)};
  if($("ec-f"))$("ec-f").onclick=function(){var b=$("ec-f"),s=$("ec-fs");b.disabled=true;s.textContent="Отправляю файл в чат с ботом…";
    if(!API){s.textContent="Откройте подготовку из бота, чтобы получить файл.";b.disabled=false;return}
    srv("/api/prep/lecture",{n:l.n,title:lname(l)}).then(function(j){
      s.textContent=j&&j.ok?"✅ Файл отправлен в чат с ботом. Закройте окно, чтобы открыть его.":"⚠️ "+((j&&j.err)||"Не получилось отправить файл.");b.disabled=false})
      .catch(function(){s.textContent="⚠️ Нет связи с ботом, попробуйте ещё раз.";b.disabled=false})};
  show("ec")}

/* ---------- стресс-тест ---------- */
function pool(){var a=[];EC.forEach(function(l,i){(l.q||[]).forEach(function(q,j){a.push(i+":"+j)})});return a}
function getQ(id){var p=id.split(":");var l=EC[+p[0]];return l&&l.q&&l.q[+p[1]]?{q:l.q[+p[1]],l:l}:null}
function test(k){var ids;
  if(k==="exam")ids=shuffle(pool()).slice(0,30);
  else if(k==="err")ids=ecSt.err.filter(getQ);
  else{var i=+k;ids=shuffle((EC[i].q||[]).map(function(q,j){return i+":"+j}))}
  if(!ids.length)return;
  run={k:k,ids:ids,i:0,ok:0,bad:[]};ecTab="run";step()}
function step(){var r=run;
  if(r.i>=r.ids.length){finish();return}
  var x=getQ(r.ids[r.i]),q=x.q,opts=shuffle([q[1]].concat(q[2]));
  $("ec-body").innerHTML='<p class="note" style="margin:0 0 4px">Вопрос '+(r.i+1)+' из '+r.ids.length+' · верно: '+r.ok+'</p><div class="pbar"><i style="width:'+Math.round(100*r.i/r.ids.length)+'%"></i></div>'+
    '<div class="ak-card"><div class="ak-t">'+esc(lname(x.l))+'</div><div class="ak-q">'+rich(q[0])+'</div></div><div id="ec-opts">'+
    opts.map(function(o,j){return '<button type="button" class="opt" data-o="'+j+'">'+esc(o)+'</button>'}).join("")+'</div><div id="ec-fb"></div>'+
    '<div class="btnrow"><button type="button" class="btn" id="ec-next" hidden>'+(r.i+1<r.ids.length?'Дальше':'Результат')+'</button><button type="button" class="btn ghost" id="ec-stop">Выйти</button></div>';
  [].forEach.call($("ec-opts").querySelectorAll(".opt"),function(b){b.onclick=function(){
    var ok=opts[+b.dataset.o]===q[1];if(ok)r.ok++;else r.bad.push(r.ids[r.i]);
    [].forEach.call($("ec-opts").querySelectorAll(".opt"),function(z){z.disabled=true;if(opts[+z.dataset.o]===q[1])z.classList.add("right");else if(z===b)z.classList.add("wrong")});
    $("ec-fb").innerHTML='<div class="ak-model" style="background:'+(ok?'var(--good-bg)':'var(--bad-bg)')+'"><b>'+(ok?'✅ Верно':'❌ Неверно')+'</b>'+(ok?'':'<p style="margin:6px 0 0">Правильно: '+esc(q[1])+'</p>')+(q[3]?'<p style="margin:6px 0 0">'+rich(q[3])+'</p>':'')+'</div>';
    $("ec-next").hidden=false;$("ec-next").focus()}});
  $("ec-next").onclick=function(){r.i++;step()};$("ec-stop").onclick=function(){ecOpen("test")};window.scrollTo(0,0)}
function finish(){var r=run,pc=Math.round(100*r.ok/r.ids.length),label,key=null;
  if(r.k==="exam"){key="exam";label="Пробный экзамен"}else if(r.k==="err")label="Мои ошибки";else{key=EC[+r.k].n;label=lname(EC[+r.k])}
  if(key!==null&&(ecSt.best[key]===undefined||pc>ecSt.best[key]))ecSt.best[key]=pc;
  r.bad.forEach(function(i){if(ecSt.err.indexOf(i)<0)ecSt.err.push(i)});
  r.ids.forEach(function(i){if(r.bad.indexOf(i)<0){var j=ecSt.err.indexOf(i);if(j>-1)ecSt.err.splice(j,1)}});save();
  $("ec-body").innerHTML='<div class="ak-card"><div class="ak-t">'+esc(label)+'</div><div class="ak-q">'+(pc===100?'🎉 ':'')+r.ok+' из '+r.ids.length+' ('+pc+'%)</div>'+(key!==null?'<p style="margin:8px 0 0">Лучший результат: '+ecSt.best[key]+'%</p>':'')+'</div>'+
    (r.bad.length?'<div class="ak-h3">Ошибки</div>'+r.bad.map(function(id){var x=getQ(id);return '<div class="ak-card"><div class="ak-t">'+esc(lname(x.l))+'</div><p class="ak-q2">'+rich(x.q[0])+'</p><p>✅ '+esc(x.q[1])+'</p>'+(x.q[3]?'<p class="note">'+rich(x.q[3])+'</p>':'')+'</div>'}).join(""):'')+
    '<div class="btnrow"><button type="button" class="btn" id="ec-re">Пройти ещё раз</button>'+(r.bad.length?'<button type="button" class="btn ghost" id="ec-er">Только ошибки</button>':'')+'<button type="button" class="btn ghost" id="ec-tm">К тестам</button></div>';
  $("ec-re").onclick=function(){test(r.k==="err"?"exam":r.k)};if($("ec-er"))$("ec-er").onclick=function(){test("err")};$("ec-tm").onclick=function(){ecOpen("test")};window.scrollTo(0,0)}

/* ---------- карточки определений ---------- */
var cardRun=null;
function cards(){var all=[];EC.forEach(function(l){(l.defs||[]).forEach(function(d){all.push([l.n,d[0],d[1],l.w])})});
  if(!cardRun){var sel=$("ec-body").dataset.cl||"all";
    $("ec-body").innerHTML='<p class="note" style="margin:0 0 10px">Карточка: термин → вспомните определение сами → откройте и оцените себя. «Не знаю» вернутся в конце круга. На письменном экзамене оценивают точность формулировок.</p><div class="tks" style="grid-template-columns:1fr">'+
      btn('data-c="all"','Все определения ('+all.length+')','вперемешку по всем лекциям')+
      EC.filter(function(l){return l.defs&&l.defs.length}).map(function(l){return btn('data-c="'+l.n+'"',esc(lname(l)),l.defs.length+' терминов')}).join("")+'</div>';
    [].forEach.call($("ec-body").querySelectorAll("[data-c]"),function(b){b.onclick=function(){var c=b.dataset.c;
      cardRun={list:shuffle(all.filter(function(x){return c==="all"||String(x[0])===c})),i:0,know:0};cardStep()}});
    show("ec");return}
  cardStep()}
function cardStep(){var r=cardRun;
  if(r.i>=r.list.length){$("ec-body").innerHTML='<div class="ak-card"><div class="ak-q">🎉 Круг пройден</div><p>С первого раза знали: '+r.know+'.</p></div><div class="btnrow"><button type="button" class="btn" id="ec-cb">К карточкам</button></div>';
    $("ec-cb").onclick=function(){cardRun=null;cards()};return}
  var c=r.list[r.i];
  $("ec-body").innerHTML='<p class="note" style="margin:0 0 4px">Карточка '+(r.i+1)+' из '+r.list.length+'</p><div class="pbar"><i style="width:'+Math.round(100*r.i/r.list.length)+'%"></i></div>'+
    '<div class="ak-card"><div class="ak-t">'+esc(c[3]||"")+'</div><div class="ak-q" style="font-size:20px">'+esc(c[1])+'</div><div id="ec-ca" class="ak-ans" hidden>'+rich(c[2])+'</div></div>'+
    '<div class="btnrow" id="ec-c1"><button type="button" class="btn" id="ec-show">Показать определение</button><button type="button" class="btn ghost" id="ec-cx">Выйти</button></div>'+
    '<div class="btnrow" id="ec-c2" hidden><button type="button" class="btn" id="ec-yes">✅ Знал</button><button type="button" class="btn ghost" id="ec-no">🔁 Не знал</button></div>';
  $("ec-show").onclick=function(){$("ec-ca").hidden=false;$("ec-c1").hidden=true;$("ec-c2").hidden=false};
  $("ec-cx").onclick=function(){cardRun=null;cards()};
  $("ec-yes").onclick=function(){if(!c.again)r.know++;r.i++;cardStep()};
  $("ec-no").onclick=function(){c.again=1;r.list.push(c);r.i++;cardStep()};window.scrollTo(0,0)}

window.ecOpen=ecOpen;
window.ecSaveExtra=function(k,v){ecSt[k]=v;save()};
window.ecBack=function(){if(ecSub0!==null){$("sub").textContent=ecSub0;ecSub0=null}cardRun=null;run=null};
})();
