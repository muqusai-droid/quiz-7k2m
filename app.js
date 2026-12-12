const $=id=>document.getElementById(id);
const COL={qusai:"#4F46E5",qays:"#0EA5A4",aws:"#F59E0B"};
let user,code,list=[],quiz,title,token,qs,idx,picks,flags=[],busy=false;
const colorOf=n=>COL[n.toLowerCase()]||"#4F46E5";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
ERR.locked="هذا الاختبار مقفل، أرسل طلبًا للوالد من القائمة";
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const show=id=>{["login","menu","play","result","rev"].forEach(x=>$(x).hidden=x!==id);$("app").hidden=id==="login";document.body.classList.toggle("playing",id==="play");window.scrollTo(0,0)};
const say=m=>{$("err").textContent=m||""};
API.get({action:"names"}).then(d=>(d.names||[]).forEach(n=>{
  const b=document.createElement("button");b.className="chip";b.type="button";
  b.innerHTML='<div class="av" style="background:'+colorOf(n)+'">'+esc(n[0])+'</div><b>'+esc(n)+'</b>';
  b.onclick=()=>{$("name").value=n;[...$("chips").children].forEach(x=>x.classList.remove("on"));b.classList.add("on");$("code").focus()};
  $("chips").appendChild(b)})).catch(()=>{});
async function login(){
  if(busy)return;busy=true;$("go").disabled=true;$("go").textContent="جارٍ الدخول... انتظر قليلًا";say("");
  try{
    const n=$("name").value.trim(),c=$("code").value.trim();
    const d=await API.get({action:"login",name:n,code:c});
    if(!d.ok){say(ERR[d.err]||ERR.server);return}
    user=d.name;code=c;list=d.quizzes;$("code").value="";menu();
  }catch(e){say("تعذّر الاتصال، تحقق من الإنترنت")}finally{busy=false;$("go").disabled=false;$("go").textContent="دخول"}
}
$("go").onclick=login;$("code").onkeydown=e=>{if(e.key==="Enter")login()};
$("out").onclick=()=>{user=code=null;$("name").value="";[...$("chips").children].forEach(x=>x.classList.remove("on"));show("login")};
function menu(){
  $("hello").textContent="أهلًا "+user;$("av").textContent=user[0];$("av").style.background=colorOf(user);
  const box=$("list");box.innerHTML="";
  $("sum").textContent=list.length?"اختر اختبارًا للبدء":"لا توجد اختبارات لك حاليًا";
  list.forEach(Q=>{const left=Q.max-Q.used,w=document.createElement("div"),c=document.createElement("button");w.className="qwrap";c.className="qcard";c.disabled=left<=0;
    const gate=Q.lock&&Q.req!=="approved"&&left>0,st=!Q.lock||left<=0?"":Q.req==="approved"?"✅ تمت الموافقة، ابدأ الآن":Q.req==="pending"?"⏳ بانتظار موافقة الوالد":Q.req==="denied"?"❌ رُفض الطلب، يمكنك الطلب مرة أخرى":"🔒 مقفل: اضغط لإرسال طلب للوالد";
    c.innerHTML='<div class="qi">📝</div><div class="qt"><b class="en">'+esc(Q.title)+'</b><span>'+Q.n+' أسئلة'+(Q.subject?' · '+esc(Q.subject):'')+' · '+(st?st:left>0?'المتبقي '+left+' من '+Q.max+' محاولات':'انتهت المحاولات')+(Q.used?' · أفضل نتيجة '+Q.best+' من '+Q.n:'')+'</span></div><div class="go">'+(left<=0||gate?'🔒':'←')+'</div>';
    c.onclick=()=>gate?ask(Q):start(Q.id);w.appendChild(c);
    if((Q.atts||[]).length){const r=document.createElement("div");r.className="revs";
      Q.atts.forEach(a=>{const b=document.createElement("button");b.type="button";b.className="revb";b.textContent="مراجعة المحاولة "+a.a+" ("+a.score+"/"+a.total+")";b.onclick=()=>openRev(Q.id,a.a);r.appendChild(b)});w.appendChild(r)}
    box.appendChild(w)});
  show("menu");
}
async function ask(Q){
  if(busy)return;
  if(Q.req==="pending"){alert("طلبك وصل للوالد، انتظر الموافقة");return}
  busy=true;
  try{const d=await API.get({action:"request",name:user,code,quiz:Q.id});
    if(!d.ok){alert(ERR[d.err]||ERR.server)}else if(!d.free){alert("تم إرسال طلبك للوالد، انتظر الموافقة")}}
  catch(e){alert("تعذّر الاتصال، تحقق من الإنترنت")}finally{busy=false}
  await refresh();
}
setInterval(()=>{if(user&&!$("menu").hidden&&!busy)refresh()},15000);
async function refresh(){try{const d=await API.get({action:"login",name:user,code});if(d.ok)list=d.quizzes}catch(e){}menu()}
async function openRev(qid,att,into,back){
  if(busy)return;busy=true;
  try{
    const R=await API.get({action:"review",name:user,code,quiz:qid,attempt:att});
    if(!R.ok){alert(R.err==="none"?"لا توجد بيانات لهذه المحاولة":(ERR[R.err]||ERR.server));return}
    if(into){window.renderReview(into,R,"w");return}
    window.renderReview($("rvbox"),R);show("rev");
  }catch(e){alert("تعذّر الاتصال، تحقق من الإنترنت")}finally{busy=false}
}
$("rvback").onclick=refresh;
function tip(m){let t=document.getElementById("tip");if(!t){t=document.createElement("div");t.id="tip";t.style.cssText="position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:#111827;color:#fff;padding:10px 18px;border-radius:24px;z-index:60;font-size:15px";document.body.appendChild(t)}t.textContent=m;t.style.display=m?"block":"none"}
async function start(id){
  if(busy)return;busy=true;tip("جارٍ فتح الاختبار... انتظر قليلًا");
  try{
    const d=await API.get({action:"start",name:user,code,quiz:id});
    if(!d.ok){alert(ERR[d.err]||ERR.server);await refresh();return}
    quiz=id;title=d.title;token=d.token;qs=d.questions;idx=0;picks=[];flags=[];draw();
  }catch(e){alert("تعذّر الاتصال، تحقق من الإنترنت")}finally{busy=false;tip("")}
}
function draw(){
  const q=qs[idx];show("play");
  $("prog").textContent=(idx+1)+" من "+qs.length;$("ttl").textContent=title;
  $("bar").style.width=(idx/qs.length*100)+"%";$("qn").textContent="سؤال "+(idx+1);$("q").textContent=q.q;
  $("prev").style.visibility=idx?"visible":"hidden";
  syncNav();$("next").textContent=idx===qs.length-1?"إنهاء الاختبار":"التالي";
  const o=$("opts");o.innerHTML="";
  q.options.forEach((t,i)=>{const b=document.createElement("button");b.className="opt"+(picks[idx]===t?" sel":"");
    b.innerHTML='<i>'+"ABCDEF"[i]+'</i><span></span>';b.lastChild.textContent=t;
    b.onclick=()=>{picks[idx]=t;[...o.children].forEach(x=>x.classList.remove("sel"));b.classList.add("sel");syncNav()};o.appendChild(b)});
}
$("next").onclick=()=>{if(idx<qs.length-1){idx++;draw()}else if(picks.length<qs.length||qs.some((q,i)=>picks[i]===undefined))openMap(true);else finish()};
$("prev").onclick=()=>{if(idx){idx--;draw()}};
/* إرسال آمن: على الآيباد/الآيفون قد يفشل قراءة الرد رغم أن المحاولة انحفظت، فنتحقق بطلب GET */
async function submitSafe(payload){
  const before=(list.find(x=>x.id===quiz)||{}).used||0;
  try{const d=await API.post(payload);if(d&&(d.ok||d.err))return d}catch(e){}
  for(let i=0;i<5;i++){
    if(i===1){try{await fetch(CONFIG.endpoint,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify(payload)})}catch(e){}}
    await sleep(i?2500:1200);
    try{const L=await API.get({action:"login",name:user,code});
      if(L.ok){const Q=L.quizzes.find(x=>x.id===quiz);if(Q&&Q.used>before){list=L.quizzes;return{recovered:true,attempt:Q.used,left:Q.max-Q.used,score:Q.atts[Q.atts.length-1].score,total:Q.n}}}
    }catch(e){}
  }
  return null;
}
async function finish(){
  if(busy)return;busy=true;$("next").disabled=true;$("next").textContent="جارٍ التصحيح...";
  const a={};qs.forEach((q,i)=>a[q.id]=picks[i]);
  const d=await submitSafe({action:"submit",name:user,code,token,a});
  busy=false;
  if(!d){$("next").disabled=false;$("next").textContent="إنهاء الاختبار";alert("تعذّر الاتصال. إجاباتك محفوظة في الصفحة، اضغط إنهاء مرة أخرى بعد عودة الإنترنت");return}
  if(!d.ok&&!d.recovered){alert(ERR[d.err]||ERR.server);await refresh();return}
  const score=d.score,total=d.total,pct=Math.round(score/total*100);
  show("result");
  $("rt").textContent=pct+"%";$("rs").textContent=score+" من "+total;
  $("rf").style.strokeDashoffset=339.3;setTimeout(()=>{$("rf").style.strokeDashoffset=339.3*(1-pct/100)},80);
  $("rf").style.stroke=pct>=80?"#16A34A":pct>=60?"#F59E0B":"#DC2626";
  const st=pct>=90?3:pct>=70?2:pct>=50?1:0;$("stars").textContent="★".repeat(st)+"☆".repeat(3-st);$("stars").style.color="#F59E0B";
  $("msg").textContent=pct===100?"ممتاز! علامة كاملة 🎉":pct>=80?"عمل رائع 👏":pct>=60?"جيد، راجع الأخطاء بالأسفل":"لا بأس، اقرأ الشرح وأعد المحاولة 💪";
  $("again").style.display=d.left>0?"":"none";
  const r=$("review");r.innerHTML='<div class="mut" style="text-align:center">جارٍ تحميل المراجعة...</div>';
  const att=d.attempt||((list.find(x=>x.id===quiz)||{}).used);
  busy=false;
  try{const R=await API.get({action:"review",name:user,code,quiz:quiz,attempt:att});
    if(R.ok){window.renderReview(r,R,"w");return}}catch(e){}
  r.innerHTML="";
  if(d.review){
    if(!d.review.length){r.innerHTML='<div class="card perfect"><div>🏆</div><b>لا توجد أخطاء، أحسنت!</b></div>';return}
    r.insertAdjacentHTML("beforeend",'<div class="rvh">أسئلة أخطأت فيها ('+d.review.length+') وطريقة حلها</div>');
    d.review.forEach(x=>r.insertAdjacentHTML("beforeend",'<div class="rv"><div class="rq">'+esc(x.q)+'</div>'+
      '<div class="ans bad"><span>إجابتك</span><b>'+esc(x.picked||"—")+'</b></div>'+
      '<div class="ans good"><span>الإجابة الصحيحة</span><b>'+esc(x.answer)+'</b></div>'+
      (x.why?'<div class="why"><b>طريقة الحل</b>'+esc(x.why)+'</div>':'')+'</div>'))
  }else r.innerHTML='<div class="mut" style="text-align:center">تعذّر تحميل المراجعة الآن، افتحها من القائمة (مراجعة المحاولة).</div>';
}

/* ===== خريطة الأسئلة + علامة الرجوع ===== */
function syncNav(){
  const f=!!flags[idx];$("flag").classList.toggle("on",f);$("flag").textContent=f?"🚩 معلّم (اضغط للإلغاء)":"🚩 علّم للرجوع";
  $("next").disabled=picks[idx]===undefined&&!f;
}
function closeMap(){$("mapm").hidden=true}
function openMap(final){
  const g=$("mgrid");g.innerHTML="";let ans=0,fl=0,un=0;
  qs.forEach((q,i)=>{const b=document.createElement("button");b.type="button";const a=picks[i]!==undefined,f=!!flags[i];
    b.className="mq"+(a?" a":"")+(f?" f":"")+(i===idx?" cur":"");b.textContent=(i+1)+(f?" 🚩":"");
    b.onclick=()=>{idx=i;closeMap();draw()};g.appendChild(b);if(a)ans++;if(f)fl++;if(!a)un++});
  $("msum").textContent="جاوبت "+ans+" · معلّم "+fl+" · بدون جواب "+un;
  $("mwarn").textContent=final&&un?"باقي "+un+" سؤال بدون جواب، وتُحسب خطأ إذا سلّمت الآن":"";
  $("mfirst").hidden=!un;$("mfin").hidden=!(final||!un);$("mapm").hidden=false;
}
(function(){
  const st=document.createElement("style");st.textContent=".navbar{display:flex;gap:8px;margin:6px 0 10px}.nbtn{flex:1;border:1px solid #e5e7eb;background:#fff;border-radius:12px;padding:8px 6px;font:inherit;font-size:14px;cursor:pointer}.nbtn.on{background:#FFEDD5;border-color:#F97316;color:#C2410C;font-weight:700}"+
  "#mapm{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:50;display:flex;align-items:center;justify-content:center;padding:14px}#mapm[hidden]{display:none}"+
  ".mbox{background:#fff;border-radius:18px;padding:16px;width:100%;max-width:420px;max-height:90vh;overflow:auto}.mh{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.mh button{border:0;background:#f3f4f6;border-radius:50%;width:34px;height:34px;font-size:16px}"+
  "#mgrid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:10px}.mq{border:2px solid #e5e7eb;background:#f3f4f6;border-radius:12px;padding:10px 0;font:inherit;font-size:15px;cursor:pointer}.mq.a{background:#DBEAFE;border-color:#93C5FD}.mq.f{background:#FFEDD5;border-color:#F97316}.mq.cur{outline:3px solid #111827}"+
  ".mleg{font-size:12px;color:#6b7280;margin-bottom:8px}#msum{font-weight:700;margin:6px 0}#mwarn{color:#B91C1C;font-weight:700;margin-bottom:8px}.mbox .btn{width:100%;margin-top:8px}";
  document.head.appendChild(st);
  const bar=document.createElement("div");bar.className="navbar";
  bar.innerHTML='<button id="flag" type="button" class="nbtn"></button><button id="map" type="button" class="nbtn">☰ الأسئلة</button>';
  $("qn").parentNode.insertBefore(bar,$("qn"));
  const m=document.createElement("div");m.id="mapm";m.hidden=true;
  m.innerHTML='<div class="mbox"><div class="mh"><b>أسئلة الاختبار</b><button id="mx" type="button">✕</button></div><div id="mwarn"></div><div id="mgrid"></div><div class="mleg">⬜ بدون جواب · 🟦 تمت الإجابة · 🟧 معلّم للرجوع</div><div id="msum"></div><button id="mfirst" type="button" class="btn ghost">ارجع لأول سؤال ما انحل</button><button id="mfin" type="button" class="btn" hidden>إنهاء وتسليم</button></div>';
  document.body.appendChild(m);
  $("mx").onclick=closeMap;m.onclick=e=>{if(e.target===m)closeMap()};
  $("map").onclick=()=>openMap(false);
  $("flag").onclick=()=>{flags[idx]=!flags[idx];syncNav()};
  $("mfirst").onclick=()=>{const i=qs.findIndex((q,k)=>picks[k]===undefined);if(i>=0){idx=i;closeMap();draw()}};
  $("mfin").onclick=()=>{const un=qs.filter((q,k)=>picks[k]===undefined).length;if(un&&!confirm("باقي "+un+" سؤال بدون جواب وتُحسب خطأ. تسلّم الآن؟"))return;closeMap();finish()};
})();
$("again").onclick=()=>start(quiz);$("home").onclick=refresh;
