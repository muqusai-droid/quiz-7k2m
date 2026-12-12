/* صفحة الأولاد: سايدبار + المواد + المراجعة اليومية + الإنجازات */
(function(){
const DAYS=["أحد","اثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"],PER=5,F=[["done","وش سويت اليوم؟"],["studied","وش ذاكرت؟"],["tomorrow","وش عليك بكرة؟"],["win","إنجازك اليوم"]];
let who=null,tab="q",subj=null,page=1,W=null,draft=null,fail="",saving=false,msg="";
const subOf=Q=>String(Q.subject||"").trim()||"أخرى";
const todayEntry=()=>W&&W.mine.find(x=>x.day===W.today);
const stars=d=>'<div class="wk">'+d.map((v,i)=>'<div class="'+(v?"on":"")+'"><i>'+(v?"★":"☆")+'</i><span>'+DAYS[i]+'</span></div>').join("")+'</div>';
async function loadWeek(){const u=user;fail="";
  try{const d=await API.get({action:"week",name:u,code});if(u!==user)return;if(!d.ok){fail=ERR[d.err]||"المراجعة اليومية غير متاحة حاليًا"}else W=d}
  catch(e){fail="تعذّر الاتصال، تحقق من الإنترنت"}
  side();if(tab!=="q")pane();else banner()}
function side(){const n=(v,ic,l)=>'<button type="button" class="kn'+(tab===v?" on":"")+'" data-t="'+v+'"><span>'+ic+'</span>'+l+'</button>';
  $("kside").innerHTML=n("q","📝","الاختبارات")+n("d","📓","المراجعة اليومية")+n("w","🏆","إنجازاتي")}
function banner(){const b=$("kban");b.hidden=!(tab==="q"&&W&&!todayEntry());}
function card(Q){
  const left=Q.max-Q.used,w=document.createElement("div"),c=document.createElement("button");w.className="qwrap";c.className="qcard";c.disabled=left<=0;
  const gate=Q.lock&&Q.req!=="approved"&&left>0,st=!Q.lock||left<=0?"":Q.req==="approved"?"✅ تمت الموافقة، ابدأ الآن":Q.req==="pending"?"⏳ بانتظار موافقة الوالد":Q.req==="denied"?"❌ رُفض الطلب، يمكنك الطلب مرة أخرى":"🔒 مقفل: اضغط لإرسال طلب للوالد";
  c.innerHTML='<div class="qi">📝</div><div class="qt"><b class="en">'+esc(Q.title)+'</b><span>'+Q.n+' أسئلة · '+(st?st:left>0?'المتبقي '+left+' من '+Q.max+' محاولات':'انتهت المحاولات')+(Q.used?' · أفضل نتيجة '+Q.best+' من '+Q.n:'')+'</span></div><div class="go">'+(left<=0||gate?'🔒':'←')+'</div>';
  c.onclick=()=>gate?ask(Q):start(Q.id);w.appendChild(c);
  if((Q.atts||[]).length){const r=document.createElement("div");r.className="revs";
    Q.atts.forEach(a=>{const b=document.createElement("button");b.type="button";b.className="revb";b.textContent="مراجعة المحاولة "+a.a+" ("+a.score+"/"+a.total+")";b.onclick=()=>openRev(Q.id,a.a);r.appendChild(b)});w.appendChild(r)}
  return w}
function quizzes(){
  const box=$("list");box.innerHTML="";
  const subs=[...new Set(list.map(subOf))];if(subj&&subs.indexOf(subj)<0)subj=null;
  if(!list.length)return;
  if(!subj){const g=document.createElement("div");g.className="subs";
    subs.forEach(s=>{const a=list.filter(Q=>subOf(Q)===s),fresh=a.filter(Q=>!Q.used).length,b=document.createElement("button");b.type="button";b.className="subc";
      b.innerHTML='<b>'+esc(s)+'</b><span>'+a.length+' اختبارات'+(fresh?' · <em>'+fresh+' جديد</em>':'')+'</span>';b.onclick=()=>{subj=s;page=1;quizzes()};g.appendChild(b)});
    box.appendChild(g);return}
  const a=list.filter(Q=>subOf(Q)===subj).reverse(),pages=Math.max(1,Math.ceil(a.length/PER));if(page>pages)page=pages;
  const back=document.createElement("button");back.type="button";back.className="kback";back.textContent="→ كل المواد";back.onclick=()=>{subj=null;quizzes()};box.appendChild(back);
  box.insertAdjacentHTML("beforeend",'<h3 class="kh3">'+esc(subj)+' <span class="mut">('+a.length+')</span></h3>');
  a.slice((page-1)*PER,page*PER).forEach(Q=>box.appendChild(card(Q)));
  if(pages>1){const p=document.createElement("div");p.className="knum";
    for(let i=1;i<=pages;i++){const b=document.createElement("button");b.type="button";b.textContent=i;if(i===page)b.className="on";b.onclick=()=>{page=i;quizzes();window.scrollTo(0,0)};p.appendChild(b)}
    box.appendChild(p)}
}
function daily(){
  const box=$("pane-d");
  if(!W){box.innerHTML='<div class="card mut">'+esc(fail||"جارٍ التحميل...")+'</div>';return}
  const t=todayEntry(),me=W.board.list.find(x=>x.name===W.me);
  if(!draft||draft.day!==W.today)draft={day:W.today,done:t?t.done:"",studied:t?t.studied:"",tomorrow:t?t.tomorrow:"",win:t?t.win:""};
  let h='<div class="card"><h3>📓 مراجعة اليوم</h3><div class="mut">سطر أو سطرين لكل خانة. تقدر تعدّلها لين الساعة ١٢ بالليل.</div>'+
    F.map(f=>'<label for="f-'+f[0]+'">'+f[1]+'</label><textarea id="f-'+f[0]+'" data-f="'+f[0]+'" rows="2" maxlength="200">'+esc(draft[f[0]])+'</textarea>').join("")+
    '<div class="err" id="derr">'+esc(msg)+'</div><button type="button" class="btn" id="dsave">'+(t?"حفظ التعديل":"احفظ وخذ نجمتك ⭐")+'</button>'+
    (t?'<div class="saved">✅ مراجعة اليوم محفوظة'+(t.cheer?' · 👏 الوالد شجّعك':'')+'</div>':'')+'</div>';
  if(me)h+='<div class="card"><b>نجومك هذا الأسبوع ('+me.stars+' من 7)</b>'+stars(me.days)+'</div>';
  const old=W.mine.filter(x=>x.day!==W.today);
  if(old.length)h+='<h3 class="kh3">الأيام السابقة</h3>'+old.map(x=>'<details class="card old"><summary>'+x.day+(x.cheer?' · 👏 الوالد شجّعك':'')+'</summary>'+F.map(f=>'<p><span class="mut">'+f[1]+'</span><br>'+esc(x[f[0]])+'</p>').join("")+'</details>').join("");
  box.innerHTML=h;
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
  box.innerHTML='<div class="card"><h3>⭐ أسبوعك: '+me.stars+' من 7</h3>'+stars(me.days)+bd(me)+'<div class="mut">برونزي ٣ نجوم · فضي ٥ · ذهبي ٧</div></div>'+
    '<div class="card"><h3>👨‍👦‍👦 هدف العيلة: '+B.family.stars+' من '+B.family.goal+' نجمة</h3><div class="track"><div style="height:100%;width:'+pct+'%;background:#F59E0B"></div></div><div>'+(B.reward?'🎁 الجائزة: <b>'+esc(B.reward)+'</b>':'<span class="mut">الوالد ما كتب جائزة الأسبوع للحين</span>')+'</div>'+(pct>=100?'<div class="saved">🎉 وصلتوا الهدف!</div>':'')+'</div>'+
    B.list.map(x=>'<div class="card kidw"><div class="av" style="background:'+colorOf(x.name)+'">'+esc(x.name[0])+'</div><div><b>'+esc(x.name)+'</b> <span class="mut">'+x.stars+' ⭐</span><div>'+bd(x)+x.titles.map(t=>'<span class="badge t">'+(t==="أطول سلسلة"?"🔥 ":"📈 ")+t+'</span>').join("")+'</div></div></div>').join("");
}
function pane(){
  $("list").hidden=$("sum").hidden=tab!=="q";$("pane-d").hidden=tab!=="d";$("pane-w").hidden=tab!=="w";banner();
  if(tab==="q")quizzes();else if(tab==="d")daily();else week();
}
menu=function(){
  const first=who!==user,opening=$("menu").hidden;
  if(first){who=user;tab="q";subj=null;page=1;W=null;draft=null;msg="";fail=""}
  $("hello").textContent="أهلًا "+user;$("av").textContent=user[0];$("av").style.background=colorOf(user);
  $("sum").textContent=list.length?"اختر المادة":"لا توجد اختبارات لك حاليًا";
  side();
  if(first||tab==="q")pane();
  if(opening){show("menu");document.querySelector("main").classList.add("wide")}
  if(first)loadWeek();
};
$("kside").onclick=e=>{const b=e.target.closest("[data-t]");if(!b)return;tab=b.dataset.t;side();pane();if(tab!=="q")loadWeek()};
$("kban").onclick=()=>{tab="d";side();pane()};
$("out").addEventListener("click",()=>{who=null;W=null;draft=null;document.querySelector("main").classList.remove("wide");$("pane-d").innerHTML=$("pane-w").innerHTML=""});
})();
