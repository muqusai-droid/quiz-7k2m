/* صفحة الأولاد بنفس تنسيق لوحة الأب: الرئيسية + المواد + المراجعة اليومية + الإنجازات */
let find="";
(function(){
const DAYS=["أحد","اثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"],PER=5,F=[["done","وش سويت اليوم؟"],["studied","وش ذاكرت؟"],["tomorrow","وش عليك بكرة؟"],["win","إنجازك اليوم"]];
let who=null,tab="h",subj=null,page=1,W=null,draft=null,fail="",saving=false,msg="";
const subOf=Q=>String(Q.subject||"").trim()||"أخرى";
const todayEntry=()=>W&&W.mine.find(x=>x.day===W.today);
const stars=d=>'<div class="wk">'+d.map((v,i)=>'<div class="'+(v?"on":"")+'"><i>'+(v?"★":"☆")+'</i><span>'+DAYS[i]+'</span></div>').join("")+'</div>';
async function loadWeek(){const u=user;fail="";
  try{const d=await API.get({action:"week",name:u,code});if(u!==user)return;if(!d.ok){fail=ERR[d.err]||"المراجعة اليومية غير متاحة حاليًا"}else W=d}
  catch(e){fail="تعذّر الاتصال، تحقق من الإنترنت"}
  side();if(tab!=="q")pane()}
const head=(t,s)=>'<h2>'+t+'</h2><div class="pt">'+s+'</div>';
const fresh=a=>a.filter(Q=>!Q.used&&Q.max>0).length;
const subjects=()=>[...new Set(list.map(subOf))];
function nb(v,ic,l,b,s){const on=tab===v&&(v!=="q"||(s===undefined?!subj:subj===s));
  return '<button type="button" class="nv'+(on?" on":"")+'" data-t="'+v+'"'+(s!==undefined?' data-s="'+esc(s)+'"':"")+'><span class="ic">'+ic+'</span><span>'+esc(l)+'</span>'+(b?'<span class="bdg">'+b+'</span>':"")+'</button>'}
function side(){
  let h='<div class="brand">📚 اختباراتي</div>'+nb("h","🏠","الرئيسية")+nb("q","🗂️","الاختبارات",fresh(list)||"")+nb("d","📝","المراجعة اليومية",W&&!todayEntry()?"!":"")+nb("w","🏆","إنجازاتي");
  const subs=subjects();
  if(subs.length)h+='<div class="grp">المواد</div>'+subs.map(s=>nb("q","📘",s,"",s)).join("");
  h+='<div class="grp">'+esc(user||"")+'</div>';
  $("kside").innerHTML=h}
function go(t,s){tab=t;subj=s===undefined?null:s;page=1;find="";side();pane();window.scrollTo(0,0);if(t!=="q")loadWeek()}
function row(Q){
  const left=Q.max-Q.used,gate=Q.lock&&Q.req!=="approved"&&left>0,w=document.createElement("div");w.className="qr";
  const state=left<=0?["d","انتهت المحاولات"]:gate?["l",Q.req==="pending"?"⏳ بانتظار الوالد":Q.req==="denied"?"❌ رُفض الطلب":"🔒 مقفل"]:Q.used?["d","محلول"]:["n",Q.req==="approved"&&Q.lock?"✅ تمت الموافقة":"جديد"];
  const meta=Q.n+' أسئلة · '+(left>0?'المتبقي '+left+' من '+Q.max+' محاولات':'استخدمت '+Q.used+' من '+Q.max)+(Q.used?' · أفضل نتيجة '+Q.best+' من '+Q.n:'');
  w.innerHTML='<div class="i"><b>'+esc(Q.title)+'</b><span>'+meta+'</span></div><span class="st '+state[0]+'">'+state[1]+'</span>';
  (Q.atts||[]).forEach(a=>{const b=document.createElement("button");b.type="button";b.className="sb2 g";b.textContent="مراجعة "+a.a+" ("+a.score+"/"+a.total+")";b.onclick=()=>openRev(Q.id,a.a);w.appendChild(b)});
  if(left>0){const b=document.createElement("button");b.type="button";b.className="sb2";b.textContent=gate?"اطلب فتحه":Q.used?"أعد المحاولة":"ابدأ";b.onclick=()=>gate?ask(Q):start(Q.id);w.appendChild(b)}
  return w}
function cards(box){
  const g=document.createElement("div");g.className="cds";
  subjects().forEach(s=>{const a=list.filter(Q=>subOf(Q)===s),f=fresh(a),b=document.createElement("button");b.type="button";b.className="kc";
    b.innerHTML='<div class="t"><span class="qi">📘</span><b>'+esc(s)+'</b></div><div class="n"><b>'+a.length+'</b> اختبارات</div><div class="w'+(f?" warn":"")+'">'+(f?f+" جديد بانتظارك":"حليت الكل 👏")+'</div>';
    b.onclick=()=>go("q",s);g.appendChild(b)});
  box.appendChild(g)}
function home(){
  const box=$("pane-h"),atts=list.flatMap(Q=>Q.atts||[]).filter(a=>a.total),avg=atts.length?Math.round(atts.reduce((t,a)=>t+a.score/a.total*100,0)/atts.length)+"%":"-";
  const me=W&&W.board.list.find(x=>x.name===W.me),todo=list.filter(Q=>!Q.used&&Q.max>0).reverse();
  box.innerHTML='<div class="kh"><div class="av" style="background:'+colorOf(user)+'">'+esc(user[0])+'</div><div><h2>أهلًا '+esc(user)+'</h2><div class="mut">وش عليك اليوم؟</div></div></div>';
  if(W&&!todayEntry()){box.insertAdjacentHTML("beforeend",'<div class="alert"><h3>📝 ما كتبت مراجعة اليوم</h3><button type="button" class="sb2" id="kgo">اكتبها وخذ نجمتك ⭐</button></div>')}
  else if(W)box.insertAdjacentHTML("beforeend",'<div class="okb">✅ مراجعة اليوم محفوظة</div>');
  box.insertAdjacentHTML("beforeend",'<div class="sec"><b>هذا الأسبوع</b></div><div class="mt"><div><small>نجومي</small><b>'+(me?me.stars+" / 7":"-")+'</b></div><div><small>متوسط درجاتي</small><b>'+avg+'</b></div><div><small>لم تُحل بعد</small><b>'+todo.length+'</b></div></div>');
  if(list.length){box.insertAdjacentHTML("beforeend",'<div class="sec"><b>موادي</b></div>');cards(box)}
  else box.insertAdjacentHTML("beforeend",'<div class="empty">لا توجد اختبارات لك حاليًا</div>');
  if(todo.length){box.insertAdjacentHTML("beforeend",'<div class="sec"><b>اختبارات جديدة</b><button type="button" class="lk" id="kall">عرض الكل</button></div>');
    todo.slice(0,3).forEach(Q=>box.appendChild(row(Q)));$("kall").onclick=()=>go("q")}
  const k=$("kgo");if(k)k.onclick=()=>go("d");
}
function quizzes(){
  const box=$("list"),subs=subjects();if(subj&&subs.indexOf(subj)<0)subj=null;
  if(document.activeElement&&document.activeElement.id==="kfind"){rows();return}
  const all=subj?list.filter(Q=>subOf(Q)===subj):list;
  box.innerHTML=head(subj?esc(subj):"الاختبارات",subj?all.length+" اختبارًا":"اختر المادة");
  if(!list.length){box.insertAdjacentHTML("beforeend",'<div class="empty">لا توجد اختبارات لك حاليًا</div>');return}
  if(!subj){cards(box);return}
  box.insertAdjacentHTML("beforeend",'<div class="fl"><div class="ch">'+["",...subs].map(s=>'<button type="button" class="cp'+(s===subj?" on":"")+'" data-s="'+esc(s)+'">'+(s?esc(s):"كل المواد")+'</button>').join("")+'</div><input id="kfind" placeholder="ابحث باسم الاختبار" value="'+esc(find)+'"></div><div id="ql"></div>');
  box.querySelectorAll(".cp").forEach(b=>b.onclick=()=>go("q",b.dataset.s||undefined));
  $("kfind").oninput=e=>{find=e.target.value;page=1;rows()};
  rows()}
function rows(){
  const box=$("ql");if(!box)return;const q=find.trim().toLowerCase();
  const a=list.filter(Q=>subOf(Q)===subj&&(!q||Q.title.toLowerCase().indexOf(q)>=0)).reverse(),pages=Math.max(1,Math.ceil(a.length/PER));if(page>pages)page=pages;
  box.innerHTML="";
  if(!a.length){box.innerHTML='<div class="empty">لا توجد نتائج</div>';return}
  a.slice((page-1)*PER,page*PER).forEach(Q=>box.appendChild(row(Q)));
  if(pages>1){const p=document.createElement("div");p.className="pgr";
    for(let i=1;i<=pages;i++){const b=document.createElement("button");b.type="button";b.textContent=i;if(i===page)b.className="on";b.onclick=()=>{page=i;rows();window.scrollTo(0,0)};p.appendChild(b)}
    box.appendChild(p);box.insertAdjacentHTML("beforeend",'<div class="cnt">'+a.length+' · صفحة '+page+' من '+pages+'</div>')}
}
function daily(){
  const box=$("pane-d");
  if(!W){box.innerHTML='<div class="card mut">'+esc(fail||"جارٍ التحميل...")+'</div>';return}
  const t=todayEntry(),me=W.board.list.find(x=>x.name===W.me);
  if(!draft||draft.day!==W.today)draft={day:W.today,done:t?t.done:"",studied:t?t.studied:"",tomorrow:t?t.tomorrow:"",win:t?t.win:""};
  let h='<div class="card"><h3>📝 مراجعة اليوم</h3><div class="mut">سطر أو سطرين لكل خانة. تقدر تعدّلها لين الساعة ١٢ بالليل.</div>'+
    F.map(f=>'<label for="f-'+f[0]+'">'+f[1]+'</label><textarea id="f-'+f[0]+'" data-f="'+f[0]+'" rows="2" maxlength="200">'+esc(draft[f[0]])+'</textarea>').join("")+
    '<div class="err" id="derr">'+esc(msg)+'</div><button type="button" class="btn" id="dsave">'+(t?"حفظ التعديل":"احفظ وخذ نجمتك ⭐")+'</button>'+
    (t?'<div class="saved">✅ مراجعة اليوم محفوظة'+(t.cheer?' · 👏 الوالد شجّعك':'')+'</div>':'')+'</div>';
  if(me)h+='<div class="card"><b>نجومك هذا الأسبوع ('+me.stars+' من 7)</b>'+stars(me.days)+'</div>';
  const old=W.mine.filter(x=>x.day!==W.today);
  if(old.length)h+='<h3 class="kh3">الأيام السابقة</h3>'+old.map(x=>'<details class="card old"><summary>'+x.day+(x.cheer?' · 👏 الوالد شجّعك':'')+'</summary>'+F.map(f=>'<p><span class="mut">'+f[1]+'</span><br>'+esc(x[f[0]])+'</p>').join("")+'</details>').join("");
  box.innerHTML=head("المراجعة اليومية","آخر اليوم: وش سويت ووش عليك بكرة")+h;
  box.querySelectorAll("textarea").forEach(e=>e.oninput=()=>{draft[e.dataset.f]=e.value;msg="";$("derr").textContent=""});
  $("dsave").onclick=save;
}
async function save(){
  if(saving)return;
  if(F.some(f=>draft[f[0]].trim().length<2)){msg="عبّي الخانات الأربع قبل الحفظ";$("derr").textContent=msg;return}
  saving=true;msg="";$("dsave").disabled=true;$("dsave").textContent="جارٍ الحفظ...";const u=user;
  try{const d=await API.get({action:"daily",name:u,code,done:draft.done,studied:draft.studied,tomorrow:draft.tomorrow,win:draft.win});
    if(u!==user)return;if(d.ok){W=d;draft=null}else msg=d.err==="empty"?"عبّي الخانات الأربع قبل الحفظ":(ERR[d.err]||ERR.server)}
  catch(e){msg="تعذّر الحفظ، تحقق من الإنترنت واضغط مرة ثانية"}
  finally{saving=false}
  daily();
}
function week(){
  const box=$("pane-w");
  if(!W){box.innerHTML='<div class="card mut">'+esc(fail||"جارٍ التحميل...")+'</div>';return}
  const B=W.board,me=B.list.find(x=>x.name===W.me),pct=Math.min(100,Math.round(B.family.stars/B.family.goal*100));
  const bd=x=>x.badge?'<span class="badge">'+(x.badge==="ذهبي"?"🥇":x.badge==="فضي"?"🥈":"🥉")+' وسام '+x.badge+'</span>':'';
  box.innerHTML=head("إنجازاتي","نجومك وهدف العيلة")+'<div class="card"><h3>⭐ أسبوعك: '+me.stars+' من 7</h3>'+stars(me.days)+bd(me)+'<div class="mut">برونزي ٣ نجوم · فضي ٥ · ذهبي ٧</div></div>'+
    '<div class="card"><h3>👨‍👦‍👦 هدف العيلة: '+B.family.stars+' من '+B.family.goal+' نجمة</h3><div class="track"><div style="height:100%;width:'+pct+'%;background:#F59E0B"></div></div><div>'+(B.reward?'🎁 الجائزة: <b>'+esc(B.reward)+'</b>':'<span class="mut">الوالد ما كتب جائزة الأسبوع للحين</span>')+'</div>'+(pct>=100?'<div class="saved">🎉 وصلتوا الهدف!</div>':'')+'</div>'+
    B.list.map(x=>'<div class="card kidw"><div class="av" style="background:'+colorOf(x.name)+'">'+esc(x.name[0])+'</div><div><b>'+esc(x.name)+'</b> <span class="mut">'+x.stars+' ⭐</span><div>'+bd(x)+x.titles.map(t=>'<span class="badge t">'+(t==="أطول سلسلة"?"🔥 ":"📈 ")+t+'</span>').join("")+'</div></div></div>').join("");
}
function pane(){
  const id={h:"pane-h",q:"list",d:"pane-d",w:"pane-w"};
  Object.keys(id).forEach(t=>$(id[t]).hidden=t!==tab);
  if(tab==="h")home();else if(tab==="q")quizzes();else if(tab==="d")daily();else week();
}
menu=function(){
  const first=who!==user,opening=$("menu").hidden;
  if(first){who=user;tab="h";subj=null;page=1;find="";W=null;draft=null;msg="";fail=""}
  side();
  if(first||opening||tab==="h"||tab==="q")pane();
  if(opening)show("menu");
  if(first)loadWeek();
};
$("menu").innerHTML='<div id="pane-h"></div><div id="list" hidden></div><div id="pane-d" hidden></div><div id="pane-w" hidden></div>';
$("kside").onclick=e=>{const b=e.target.closest("[data-t]");if(b)go(b.dataset.t,b.dataset.s)};
$("out").addEventListener("click",()=>{who=null;W=null;draft=null;["pane-h","list","pane-d","pane-w"].forEach(x=>$(x).innerHTML="")});
})();
