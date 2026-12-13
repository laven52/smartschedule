/* «📝 Формат экзамена»: тренажёр в структуре билета № 0 (5 блоков, 100 баллов). Данные — econ_exam_data.js. */
(function(){
var D=window.EXD||{mc:[],match:[],tf:[],seq:[]};
var $=function(id){return document.getElementById(id)};
function esc(s){var d=document.createElement("div");d.textContent=s==null?"":String(s);return d.innerHTML}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function fmt(x){var r=Math.round(x*100)/100;return String(r).replace(".",",")}
var L="ABCDEFG".split(""),l7="abcdefg".split("");
var BODY=null;

/* ---------- задачи со случайными числами ---------- */
var FORM=["ВВП = C + I + G + (X − M)","Дефлятор = ВВП ном / ВВП реал × 100","ВВП реал = ВВП ном / дефлятор × 100","Инфляция = (ИПЦ₁ − ИПЦ₀) / ИПЦ₀ × 100%","Мультипликатор = 1 / норма резерва","Новые кредиты = депозит × (1 − r) / r","Уровень безработицы = U / (E + U) × 100%","Qd = Qs → P*, затем Q*","ЧНД = ВВП + доходы из-за рубежа − доходы нерезидентов − амортизация","AC = (FC + VC) / Q","Реальная зарплата ≈ рост номинальной − инфляция"];
var GEN=[
function(){var C=ri(30,60)*10,I=ri(8,20)*10,G=ri(10,25)*10,X=ri(4,12)*10,M=ri(2,9)*10,y=C+I+G+X-M;
 return {t:"Рассчитайте ВВП методом расходов.",tab:[["Потребительские расходы (C)",C],["Валовые инвестиции (I)",I],["Госзакупки (G)",G],["Экспорт (X)",X],["Импорт (M)",M]],tu:"млрд тг",f:0,a:y,u:"млрд тг",
  sol:["ВВП = C + I + G + (X − M)","ВВП = "+C+" + "+I+" + "+G+" + ("+X+" − "+M+")","ВВП = "+y+" млрд тг"]}},
function(){var R=ri(40,90)*100,k=pick([105,110,115,120,125,130,140,150]),N=R*k/100;
 return {t:"Номинальный ВВП = "+N+" млрд тг, реальный ВВП = "+R+" млрд тг. Найдите дефлятор ВВП.",f:1,a:k,u:"%",
  sol:["Дефлятор = ВВП ном / ВВП реал × 100","Дефлятор = "+N+" / "+R+" × 100","Дефлятор = "+k+"% (цены выросли на "+(k-100)+"% к базовому году)"]}},
function(){var R=ri(40,90)*100,k=pick([110,115,120,125,140,150,160]),N=R*k/100;
 return {t:"Номинальный ВВП = "+N+" млрд тг, дефлятор ВВП = "+k+"%. Найдите реальный ВВП.",f:2,a:R,u:"млрд тг",
  sol:["ВВП реал = ВВП ном / дефлятор × 100","ВВП реал = "+N+" / "+k+" × 100","ВВП реал = "+R+" млрд тг"]}},
function(){var b=ri(40,80)*1000,p=pick([4,5,6,8,9,10,12,15,20]),c=b*(100+p)/100;
 return {t:"Стоимость потребительской корзины в базовом году — "+b+" тг, в текущем — "+c+" тг. Найдите уровень инфляции.",f:3,a:p,u:"%",
  sol:["Инфляция = (стоимость сейчас − стоимость в базовом) / стоимость в базовом × 100%","Инфляция = ("+c+" − "+b+") / "+b+" × 100%","Инфляция = "+p+"%"]}},
function(){var r=pick([5,10,12.5,20,25]),m=100/r;
 return {t:"Норма обязательных резервов — "+String(r).replace(".",",")+"%. Найдите банковский мультипликатор.",f:4,a:m,u:"раз",
  sol:["Мультипликатор = 1 / норма резерва","Мультипликатор = 1 / "+String(r/100).replace(".",","),"Мультипликатор = "+fmt(m)]}},
function(){var r=pick([10,20,25]),D=ri(2,9)*100000,a=D*(100-r)/r;
 return {t:"В банк внесён депозит "+D+" тг, норма обязательных резервов — "+r+"%. Какую максимальную сумму новых кредитов может создать банковская система?",f:5,a:a,u:"тг",
  sol:["Новые кредиты = депозит × (1 − r) / r","= "+D+" × "+String((100-r)/100).replace(".",",")+" / "+String(r/100).replace(".",","),"= "+a+" тг"]}},
function(){var U=ri(3,12)*50,LF=pick([2000,2500,4000,5000,8000,10000]),E=LF-U;
 var u=U/LF*100;return {t:"Занятых — "+E+" тыс. чел., безработных — "+U+" тыс. чел. Найдите уровень безработицы.",f:6,a:u,u:"%",
  sol:["Уровень безработицы = U / (E + U) × 100%","= "+U+" / ("+E+" + "+U+") × 100% = "+U+" / "+LF+" × 100%","= "+fmt(u)+"%"]}},
function(){var b=ri(1,4),d=ri(1,4),P=ri(5,40),c=ri(0,20),Q=c+d*P,a=Q+b*P;var askQ=Math.random()<.5;
 return {t:"Спрос: Qd = "+a+" − "+b+"P, предложение: Qs = "+c+" + "+d+"P. Найдите равновесн"+(askQ?"ый объём Q*.":"ую цену P*."),f:7,a:askQ?Q:P,u:askQ?"ед.":"тг",
  sol:["Равновесие: Qd = Qs","="+a+" − "+b+"P = "+c+" + "+d+"P → "+(b+d)+"P = "+(a-c)+" → P* = "+P+" тг".replace("=",""),"Q* = "+c+" + "+d+" × "+P+" = "+Q+" ед."]}},
function(){var Y=ri(50,90)*100,inn=ri(3,9)*100,out=ri(5,15)*100,am=ri(5,12)*100,c=Y+inn-out-am;
 return {t:"ВВП = "+Y+" млрд тг, доходы резидентов из-за рубежа = "+inn+", доходы нерезидентов в стране = "+out+", амортизация = "+am+" (млрд тг). Найдите ЧНД.",f:8,a:c,u:"млрд тг",
  sol:["ВНД = ВВП + доходы из-за рубежа − доходы нерезидентов = "+Y+" + "+inn+" − "+out+" = "+(Y+inn-out),"ЧНД = ВНД − амортизация = "+(Y+inn-out)+" − "+am,"ЧНД = "+c+" млрд тг"]}},
function(){var Q=pick([50,100,200,250,500]),ac=ri(20,90)*10,TC=ac*Q,FC=ri(2,6)*Q*10,VC=TC-FC;
 return {t:"Фирма выпустила "+Q+" ед. продукции. Постоянные издержки — "+FC+" тг, переменные — "+VC+" тг. Найдите средние издержки AC.",f:9,a:ac,u:"тг за ед.",
  sol:["AC = TC / Q = (FC + VC) / Q","AC = ("+FC+" + "+VC+") / "+Q+" = "+TC+" / "+Q,"AC = "+ac+" тг за ед."]}},
function(){var n=ri(5,20),p=ri(3,18),r=n-p;
 return {t:"Номинальная зарплата выросла на "+n+"%, инфляция за год — "+p+"%. Как приблизительно изменилась реальная зарплата?",f:10,a:r,u:"%",
  sol:["Реальная зарплата ≈ рост номинальной − инфляция","≈ "+n+"% − "+p+"%","≈ "+r+"% ("+(r>=0?"выросла":"снизилась")+")"]}}
];
GEN[7]=function(){var b=ri(1,4),d=ri(1,4),P=ri(5,40),c=ri(0,20),Q=c+d*P,a=Q+b*P,askQ=Math.random()<.5;
 return {t:"Спрос: Qd = "+a+" − "+b+"P, предложение: Qs = "+c+" + "+d+"P. Найдите "+(askQ?"равновесный объём Q*.":"равновесную цену P*."),f:7,a:askQ?Q:P,u:askQ?"ед.":"тг",
  sol:["Равновесие: Qd = Qs → "+a+" − "+b+"P = "+c+" + "+d+"P","→ "+(b+d)+"P = "+(a-c)+" → P* = "+P+" тг","Q* = "+c+" + "+d+" × "+P+" = "+Q+" ед."]}};
function makeProb(i){var p=GEN[i===undefined?ri(0,GEN.length-1):i]();var o=[p.f];while(o.length<4){var k=ri(0,FORM.length-1);if(o.indexOf(k)<0)o.push(k)}p.opts=shuffle(o);return p}

/* ---------- задания: построение, отрисовка, оценка ---------- */
function mk(type){
  if(type==="mc"){var q=pick(D.mc);var o=shuffle(q[1].map(function(x){return [x,1]}).concat(q[2].map(function(x){return [x,0]})));return {k:"mc",q:q,o:o,max:4}}
  if(type==="match"){var m=pick(D.match);return {k:"match",m:m,defs:shuffle(m[1].map(function(p,i){return [p[1],i]})),max:10}}
  if(type==="tf"){return {k:"tf",q:pick(D.tf),max:2}}
  if(type==="seq"){var s=pick(D.seq);return {k:"seq",s:s,o:shuffle(s[1].map(function(x,i){return [x,i]})),max:5}}
  return {k:"pr",p:makeProb(),max:5}}
function uniqueSet(type,n){var used={},out=[],tries=0;while(out.length<n&&tries<200){tries++;var t=mk(type);var key=t.k==="mc"?t.q[0]:t.k==="match"?t.m[0]:t.k==="tf"?t.q[0]:t.k==="seq"?t.s[0]:t.p.f;if(used[key])continue;used[key]=1;out.push(t)}return out}
var TITLE={mc:"Блок 1. Тест: выберите ТРИ правильных ответа",match:"Блок 2. Сопоставление",tf:"Блок 3. Верно / неверно",seq:"Блок 4. Последовательность",pr:"Блок 5. Решение задач"};

function render(t,box){var h="";
  if(t.k==="mc"){h='<div class="ak-q" style="margin-bottom:8px">'+esc(t.q[0])+' <span class="note">Выберите ТРИ.</span></div>'+t.o.map(function(x,i){return '<label class="opt ex-ck" style="display:flex;gap:10px;align-items:flex-start;cursor:pointer"><input type="checkbox" data-i="'+i+'" style="margin-top:4px;width:18px;height:18px;flex:none"><span><b>'+l7[i]+')</b> '+esc(x[0])+'</span></label>'}).join("")+'<p class="note" id="ex-cnt" style="margin:6px 0 0">Отмечено: 0 из 3</p>'}
  else if(t.k==="match"){h='<div class="ak-q" style="margin-bottom:8px">Сопоставьте понятия с определениями: '+esc(t.m[0])+'</div><div class="ex-defs">'+t.defs.map(function(d,i){return '<p style="margin:0 0 6px"><b>'+L[i]+'.</b> '+esc(d[0])+'</p>'}).join("")+'</div>'+
    t.m[1].map(function(p,i){return '<div style="display:flex;gap:10px;align-items:center;margin:6px 0"><select data-i="'+i+'" class="ex-sel" style="font-size:16px;padding:6px 8px;border-radius:8px;border:1px solid var(--line);flex:none"><option value="">—</option>'+L.slice(0,5).map(function(c,j){return '<option value="'+j+'">'+c+'</option>'}).join("")+'</select><span>'+(i+1)+'. <b>'+esc(p[0])+'</b></span></div>'}).join("")}
  else if(t.k==="tf"){h='<div class="ak-q" style="margin-bottom:10px">'+esc(t.q[0])+'</div><div class="btnrow" style="margin:0"><button type="button" class="opt" data-v="1" style="flex:1">Верно</button><button type="button" class="opt" data-v="0" style="flex:1">Неверно</button></div>'}
  else if(t.k==="seq"){h='<div class="ak-q" style="margin-bottom:6px">'+esc(t.s[0])+'</div><p class="note" style="margin:0 0 8px">Нажимайте шаги по порядку: первый, второй и т. д.</p>'+t.o.map(function(x,i){return '<button type="button" class="opt ex-st" data-i="'+i+'" style="text-align:left"><b>'+L[i]+'.</b> '+esc(x[0])+' <span class="ex-n" style="float:right;font-weight:700"></span></button>'}).join("")+
    '<p class="note" style="margin:6px 0 0">Ответ: <b id="ex-ord">_ → _ → _ → _ → _</b> <button type="button" class="btn ghost" id="ex-clr" style="padding:4px 10px;font-size:14px;margin-left:6px">Сбросить</button></p>'}
  else{var p=t.p;h='<div class="ak-q" style="margin-bottom:8px">'+esc(p.t)+'</div>'+(p.tab?'<table style="border-collapse:collapse;margin:0 0 10px;width:100%">'+p.tab.map(function(r){return '<tr><td style="border:1px solid var(--line);padding:5px 8px">'+esc(r[0])+'</td><td style="border:1px solid var(--line);padding:5px 8px;text-align:right">'+r[1]+'</td></tr>'}).join("")+'<tr><td colspan="2" class="note" style="padding:4px 8px">значения в '+esc(p.tu)+'</td></tr></table>':'')+
    '<p style="margin:0 0 6px"><b>1. Формула</b></p>'+p.opts.map(function(f){return '<label class="opt" style="display:flex;gap:10px;align-items:center;cursor:pointer"><input type="radio" name="ex-f" value="'+f+'" style="width:18px;height:18px;flex:none"><span>'+esc(FORM[f])+'</span></label>'}).join("")+
    '<p style="margin:10px 0 6px"><b>2. Ответ</b> (посчитайте на калькуляторе)</p><div style="display:flex;gap:8px;align-items:center"><input id="ex-num" inputmode="decimal" placeholder="число" style="font-size:18px;padding:8px 10px;border-radius:8px;border:1px solid var(--line);width:160px"><span>'+esc(p.u)+'</span></div>'}
  box.innerHTML=h;
  /* интерактив */
  if(t.k==="mc"){[].forEach.call(box.querySelectorAll("input[type=checkbox]"),function(c){c.onchange=function(){var n=box.querySelectorAll("input:checked").length;$("ex-cnt").textContent="Отмечено: "+n+" из 3"+(n>3?" — больше трёх = 0 баллов!":"");c.closest("label").classList.toggle("sel",c.checked)}})}
  if(t.k==="tf"){[].forEach.call(box.querySelectorAll("[data-v]"),function(b){b.onclick=function(){[].forEach.call(box.querySelectorAll("[data-v]"),function(z){z.classList.remove("sel")});b.classList.add("sel");t._v=b.dataset.v}})}
  if(t.k==="seq"){t._ord=[];var upd=function(){[].forEach.call(box.querySelectorAll(".ex-st"),function(b){var k=t._ord.indexOf(+b.dataset.i);b.querySelector(".ex-n").textContent=k<0?"":(k+1);b.classList.toggle("sel",k>=0)});
      var a=t._ord.map(function(i){return L[i]});while(a.length<5)a.push("_");$("ex-ord").textContent=a.join(" → ")};
    [].forEach.call(box.querySelectorAll(".ex-st"),function(b){b.onclick=function(){var i=+b.dataset.i,k=t._ord.indexOf(i);if(k>=0)t._ord.splice(k,1);else if(t._ord.length<5)t._ord.push(i);upd()}});
    $("ex-clr").onclick=function(){t._ord=[];upd()}}}
function collect(t,box){
  if(t.k==="mc")t.ans=[].map.call(box.querySelectorAll("input:checked"),function(c){return +c.dataset.i});
  else if(t.k==="match")t.ans=[].map.call(box.querySelectorAll(".ex-sel"),function(s){return s.value===""?-1:+s.value});
  else if(t.k==="tf")t.ans=t._v===undefined?null:t._v==="1";
  else if(t.k==="seq")t.ans=(t._ord||[]).slice();
  else{var f=box.querySelector("input[name=ex-f]:checked");var v=($("ex-num").value||"").replace(/\s/g,"").replace(",",".");t.ans={f:f?+f.value:-1,v:v===""?null:Number(v)}}}
function grade(t){var a=t.ans;
  if(t.k==="mc"){if(!a||!a.length||a.length>3)return 0;for(var i=0;i<a.length;i++)if(!t.o[a[i]][1])return 0;return [0,1,2,4][a.length]}
  if(t.k==="match"){var s=0;a.forEach(function(v,i){if(v>=0&&t.defs[v][1]===i)s+=2});return s}
  if(t.k==="tf")return a===t.q[1]?2:0;
  if(t.k==="seq"){var s2=0;for(var j=0;j<5;j++)if(a[j]!==undefined&&t.o[a[j]][1]===j)s2++;return s2}
  var p=t.p,ok=a.v!==null&&!isNaN(a.v)&&Math.abs(a.v-p.a)<=Math.max(0.011,Math.abs(p.a)*0.005);return (a.f===p.f?1:0)+(ok?4:0)}
function review(t){var g=grade(t),h='<p style="margin:0 0 6px"><b>'+(g===t.max?'✅':g?'🟨':'❌')+' '+g+' из '+t.max+' баллов</b></p>';
  if(t.k==="mc"){h+=t.o.map(function(x,i){var mine=t.ans.indexOf(i)>=0;return '<p style="margin:0 0 4px">'+(x[1]?'✅':mine?'❌':'▫️')+' <b>'+l7[i]+')</b> '+esc(x[0])+(mine?' <i>(ваш выбор)</i>':'')+'</p>'}).join("")+(t.q[3]?'<p class="note" style="margin:6px 0 0">'+esc(t.q[3])+'</p>':'')+
    (t.ans.length>3?'<p class="note">Выбрано больше трёх — по правилам 0 баллов.</p>':'')}
  else if(t.k==="match"){h+=t.m[1].map(function(p,i){var right=0;t.defs.forEach(function(d,j){if(d[1]===i)right=j});var ok=t.ans[i]===right;return '<p style="margin:0 0 4px">'+(ok?'✅':'❌')+' '+(i+1)+'. '+esc(p[0])+' → <b>'+L[right]+'</b>'+(ok?'':' (вы: '+(t.ans[i]>=0?L[t.ans[i]]:'—')+')')+'</p>'}).join("")}
  else if(t.k==="tf"){h+='<p style="margin:0">Правильно: <b>'+(t.q[1]?'Верно':'Неверно')+'</b>.'+(t.q[2]?' '+esc(t.q[2]):'')+'</p>'}
  else if(t.k==="seq"){var right=t.s[1].map(function(x,i){var k=0;t.o.forEach(function(o,j){if(o[1]===i)k=j});return L[k]});
    h+='<p style="margin:0 0 4px">Правильно: <b>'+right.join(" → ")+'</b></p><p style="margin:0 0 4px">Ваш ответ: '+(t.ans.length?t.ans.map(function(i){return L[i]}).join(" → "):"—")+'</p>'+t.s[1].map(function(x,i){return '<p class="note" style="margin:0 0 2px">'+(i+1)+'. '+esc(x)+'</p>'}).join("")+(t.s[2]?'<p class="note">'+esc(t.s[2])+'</p>':'')}
  else{var p=t.p;h+='<p style="margin:0 0 4px">Формула '+(t.ans.f===p.f?'✅':'❌')+': <b>'+esc(FORM[p.f])+'</b></p><p style="margin:0 0 4px">Ответ '+(g>=4?'✅':'❌')+': <b>'+fmt(p.a)+' '+esc(p.u)+'</b>'+(t.ans.v!==null?' (вы: '+fmt(t.ans.v)+')':'')+'</p><div class="ak-model" style="margin-top:6px"><b>Решение</b>'+p.sol.map(function(x,i){return '<p style="margin:4px 0 0">'+(i+1)+') '+esc(x)+'</p>'}).join("")+'</div>'}
  return h}

/* ---------- экраны ---------- */
var best=function(){try{return JSON.parse(localStorage.getItem("ec_fmt")||"{}")}catch(e){return {}}};
function saveBest(k,v){var b=best();if(b[k]===undefined||v>b[k]){b[k]=v;try{localStorage.setItem("ec_fmt",JSON.stringify(b))}catch(e){}if(window.ecSaveExtra)ecSaveExtra("fmt",b)}}
function card(attr,title,small){return '<button type="button" class="tk" '+attr+' style="align-items:flex-start;text-align:left;padding:14px"><b>'+title+'</b>'+(small?'<small>'+small+'</small>':'')+'</button>'}
function menu(){var b=best();
  BODY.innerHTML='<div class="ak-card"><div class="ak-q">Экзамен: 5 блоков, 23 задания, 100 баллов</div><p style="margin:6px 0 0">Тест «3 из 7» — 40 · Сопоставление — 20 · Верно/неверно — 10 · Последовательность — 15 · Задачи — 15. <b>Возьмите калькулятор.</b></p></div>'+
    '<div class="tks" style="grid-template-columns:1fr">'+card('data-m="mock"','🎓 Пробный билет на 100 баллов','23 задания как на экзамене, разбор в конце · лучший: '+(b.mock===undefined?'—':b.mock+' / 100'))+
    card('data-m="mc"','1️⃣ Тест «3 из 7» (40 б.)',''+D.mc.length+' вопросов · одна ошибка обнуляет вопрос')+card('data-m="match"','2️⃣ Сопоставление (20 б.)',D.match.length+' наборов по 5 понятий')+
    card('data-m="tf"','3️⃣ Верно / неверно (10 б.)',D.tf.length+' утверждений с подменой понятий')+card('data-m="seq"','4️⃣ Последовательности (15 б.)',D.seq.length+' цепочек «причина → следствие»')+
    card('data-m="pr"','5️⃣ Задачи (15 б.)','11 типов, каждый раз новые числа')+card('data-m="tips"','💡 Как набрать баллы','тактика по каждому блоку')+card('data-m="frm"','🧮 Шпаргалка формул','все формулы для блока 5')+'</div>';
  [].forEach.call(BODY.querySelectorAll("[data-m]"),function(x){x.onclick=function(){var m=x.dataset.m;if(m==="mock")mock();else if(m==="tips")tips();else if(m==="frm")formulas();else practice(m)}});window.scrollTo(0,0)}
function back(){return '<div class="btnrow" style="margin:0 0 10px"><button type="button" class="btn ghost" id="ex-back">← Формат экзамена</button></div>'}
function bindBack(){$("ex-back").onclick=menu}

var pr=null;
function practice(type){pr={type:type,n:0,pts:0,max:0};pStep()}
function pStep(){var t=mk(pr.type);pr.t=t;
  BODY.innerHTML=back()+'<p class="note" style="margin:0 0 6px">'+esc(TITLE[pr.type])+' · заданий: '+pr.n+' · баллы: '+pr.pts+' / '+pr.max+'</p><div class="ak-card" id="ex-box"></div><div id="ex-fb"></div><div class="btnrow"><button type="button" class="btn" id="ex-chk">Проверить</button><button type="button" class="btn" id="ex-nx" hidden>Следующее задание</button></div>';
  bindBack();render(t,$("ex-box"));
  $("ex-chk").onclick=function(){collect(t,$("ex-box"));var g=grade(t);pr.n++;pr.pts+=g;pr.max+=t.max;
    [].forEach.call($("ex-box").querySelectorAll("input,select,button"),function(e){e.disabled=true});
    $("ex-fb").innerHTML='<div class="ak-model" style="background:'+(g===t.max?'var(--good-bg)':'var(--bad-bg)')+'">'+review(t)+'</div>';
    $("ex-chk").hidden=true;$("ex-nx").hidden=false;$("ex-nx").scrollIntoView({block:"nearest"})};
  $("ex-nx").onclick=pStep;window.scrollTo(0,0)}

var mk_=null;
function mock(){var tasks=[].concat(uniqueSet("mc",10),uniqueSet("match",2),uniqueSet("tf",5),uniqueSet("seq",3));
  var used={},prs=[];while(prs.length<3){var p=makeProb();if(used[p.f])continue;used[p.f]=1;prs.push({k:"pr",p:p,max:5})}
  mk_={tasks:tasks.concat(prs),i:0,t0:Date.now()};mStep()}
function mStep(){var m=mk_,t=m.tasks[m.i],N=m.tasks.length;
  BODY.innerHTML='<p class="note" style="margin:0 0 4px">Задание '+(m.i+1)+' из '+N+' · '+esc(TITLE[t.k])+'</p><div class="pbar"><i style="width:'+Math.round(100*m.i/N)+'%"></i></div><div class="ak-card" id="ex-box"></div>'+
    '<div class="btnrow">'+(m.i>0?'<button type="button" class="btn ghost" id="ex-pv">← Назад</button>':'')+'<button type="button" class="btn" id="ex-nx">'+(m.i+1<N?'Дальше':'Сдать билет')+'</button><button type="button" class="btn ghost" id="ex-q">Выйти</button></div>';
  render(t,$("ex-box"));restore(t,$("ex-box"));
  $("ex-nx").onclick=function(){collect(t,$("ex-box"));if(m.i+1<N){m.i++;mStep()}else mDone()};
  if($("ex-pv"))$("ex-pv").onclick=function(){collect(t,$("ex-box"));m.i--;mStep()};
  $("ex-q").onclick=function(){try{if(!window.confirm("Выйти из пробного билета? Ответы не сохранятся."))return}catch(e){}menu()};window.scrollTo(0,0)}
function restore(t,box){if(!t.ans)return;
  if(t.k==="mc")t.ans.forEach(function(i){var c=box.querySelector('input[data-i="'+i+'"]');if(c){c.checked=true;c.onchange()}});
  else if(t.k==="match")[].forEach.call(box.querySelectorAll(".ex-sel"),function(s,i){if(t.ans[i]>=0)s.value=t.ans[i]});
  else if(t.k==="tf"&&t.ans!==null){var b=box.querySelector('[data-v="'+(t.ans?1:0)+'"]');if(b)b.click()}
  else if(t.k==="seq"){var o=t.ans.slice();t._ord=[];o.forEach(function(i){box.querySelector('.ex-st[data-i="'+i+'"]').click()})}
  else if(t.k==="pr"){if(t.ans.f>=0){var r=box.querySelector('input[name=ex-f][value="'+t.ans.f+'"]');if(r)r.checked=true}if(t.ans.v!==null)$("ex-num").value=String(t.ans.v).replace(".",",")}}
function mDone(){var m=mk_,by={mc:[0,40],match:[0,20],tf:[0,10],seq:[0,15],pr:[0,15]},tot=0;
  m.tasks.forEach(function(t){var g=grade(t);by[t.k][0]+=g;tot+=g});saveBest("mock",tot);var min=Math.round((Date.now()-m.t0)/60000);
  var weak=Object.keys(by).filter(function(k){return by[k][0]/by[k][1]<0.7});
  BODY.innerHTML=back()+'<div class="ak-card"><div class="ak-t">Пробный билет · '+min+' мин</div><div class="ak-q" style="font-size:26px">'+tot+' / 100</div>'+
    Object.keys(by).map(function(k){var v=by[k];return '<p style="margin:6px 0 0">'+(v[0]/v[1]>=0.7?'🟩':'🟥')+' '+esc(TITLE[k].replace(/^Блок \d\. /,""))+': <b>'+v[0]+' / '+v[1]+'</b></p>'}).join("")+
    (weak.length?'<p class="note" style="margin:8px 0 0">Где теряете баллы — тренируйте отдельно: '+weak.map(function(k){return TITLE[k].split(".")[0]}).join(", ")+'.</p>':'<p class="note" style="margin:8px 0 0">Все блоки от 70%. Отлично!</p>')+'</div>'+
    '<div class="ak-h3">Разбор</div>'+m.tasks.map(function(t,i){return '<details'+(grade(t)<t.max?' open':'')+'><summary>'+(i+1)+'. '+esc(TITLE[t.k].replace(/^Блок \d\. /,""))+' — '+grade(t)+' / '+t.max+'</summary><div class="th-b">'+review(t)+'</div></details>'}).join("")+
    '<div class="btnrow"><button type="button" class="btn" id="ex-again">Новый билет</button></div>';
  bindBack();$("ex-again").onclick=mock;window.scrollTo(0,0)}

function tips(){BODY.innerHTML=back()+[
  ["1️⃣ Тест «3 из 7» — 40 баллов",["3 верных = 4 б., 2 = 2 б., 1 = 1 б. Любой неверный или больше трёх = **0**.","Уверены только в двух — **отмечайте два**: это 2 гарантированных балла. Третий добавляйте, только если уверены в нём больше чем наполовину.","Неверные варианты выдают: **«всегда», «только», «исключительно»**; перепутанные роли (коммерческие банки «выпускают банкноты»); перевёрнутая связь (цены ↑ → покупательная способность ↑)."]],
  ["2️⃣ Сопоставление — 20 баллов",["Сначала расставьте пары, в которых уверены, остальное — методом исключения: каждая буква один раз.","Учите определения парами-противоположностями: фискальная / монетарная, мера стоимости / средство обращения, номинальный / реальный, фрикционная / структурная, инфляция спроса / издержек."]],
  ["3️⃣ Верно / неверно — 10 баллов",["Почти каждое «неверно» — это подмена соседним понятием: монетарная ↔ фискальная, монополия ↔ монопсония, номинальный ↔ реальный, прямой ↔ косвенный налог.","Спрашивайте себя: «это точно тот вид / та политика / тот агрегат?»"]],
  ["4️⃣ Последовательность — 15 баллов",["Балл за каждую верную позицию: даже верные первый и последний шаги — уже 2 из 5.","Шаблон почти любой цепочки: **кто действует → что дорожает или дешевеет → как меняется поведение людей и фирм → AD или AS → цены и выпуск**.","Если начало задано («начните с решения центрального банка»), первым ставьте именно его."]],
  ["5️⃣ Задачи — 15 баллов",["Баллы по шагам: формула 1 + подстановка 1 + расчёт 2 + ответ **с единицами** 1.","Даже если запутались в расчёте — запишите формулу и подставьте числа: это 2 балла.","Всегда пишите единицы: млрд тг, %, тг за ед."]]
 ].map(function(x){return '<div class="ak-card"><div class="ak-q" style="margin-bottom:6px">'+esc(x[0])+'</div><ul style="margin:0;padding-left:20px">'+x[1].map(function(y){return '<li style="margin:0 0 6px">'+esc(y).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>")+'</li>'}).join("")+'</ul></div>'}).join("");bindBack();window.scrollTo(0,0)}
function formulas(){var F=[["ВВП по расходам","ВВП = C + I + G + (X − M)"],["Дефлятор ВВП","ВВП ном / ВВП реал × 100"],["Реальный ВВП","ВВП ном / дефлятор × 100"],["ВНД","ВВП + доходы резидентов из-за рубежа − доходы нерезидентов"],["ЧНД","ВНД − амортизация"],["ИПЦ","стоимость корзины сейчас / в базовом периоде × 100"],["Темп инфляции","(P₁ − P₀) / P₀ × 100%"],["Мультипликатор","1 / норма обязательных резервов"],["Новые кредиты системы","депозит × (1 − r) / r"],["Уравнение обмена","M × V = P × Y"],["Уровень безработицы","U / (E + U) × 100%"],["Реальная зарплата","≈ рост номинальной − инфляция"],["Издержки","TC = FC + VC; AC = TC / Q; MC = ΔTC / ΔQ"],["Прибыль","выручка − издержки (экономическая: ещё − неявные)"],["Равновесие","Qd = Qs → P*, подставить → Q*"],["Совокупный спрос","AD = C + I + G + NX"],["Бюджетное ограничение","I = Px·X + Py·Y"]];
  BODY.innerHTML=back()+'<div class="ak-card">'+F.map(function(f){return '<p style="margin:0 0 8px"><b>'+esc(f[0])+':</b> '+esc(f[1])+'</p>'}).join("")+'</div><p class="note">Блок 5: формула → подстановка → расчёт → ответ с единицами.</p><div class="btnrow"><button type="button" class="btn" id="ex-gopr">Решать задачи</button></div>';
  bindBack();$("ex-gopr").onclick=function(){practice("pr")};window.scrollTo(0,0)}

window.exOpen=function(body){BODY=body;menu()};
})();
