const $=id=>document.getElementById(id);
const COL={qusai:"#4F46E5",qays:"#0EA5A4",aws:"#F59E0B"};
let user,code,list=[],quiz,title,token,qs,idx,picks,busy=false;
const colorOf=n=>COL[n.toLowerCase()]||"#4F46E5";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const show=id=>{["login","menu","play","result"].forEach(x=>$(x).hidden=x!==id);window.scrollTo(0,0)};
const say=m=>{$("err").textContent=m||""};
API.get({action:"names"}).then(d=>(d.names||[]).forEach(n=>{
  const b=document.createElement("button");b.className="chip";b.type="button";
  b.innerHTML='<div class="av" style="background:'+colorOf(n)+'">'+esc(n[0])+'</div><b>'+esc(n)+'</b>';
  b.onclick=()=>{$("name").value=n;[...$("chips").children].forEach(x=>x.classList.remove("on"));b.classList.add("on");$("code").focus()};
  $("chips").appendChild(b)})).catch(()=>{});
async function login(){
  if(busy)return;busy=true;$("go").disabled=true;say("");
  try{
    const n=$("name").value.trim(),c=$("code").value.trim();
    const d=await API.get({action:"login",name:n,code:c});
    if(!d.ok){say(ERR[d.err]||ERR.server);return}
    user=d.name;code=c;list=d.quizzes;$("code").value="";menu();
  }catch(e){say("تعذّر الاتصال، تحقق من الإنترنت")}finally{busy=false;$("go").disabled=false}
}
$("go").onclick=login;$("code").onkeydown=e=>{if(e.key==="Enter")login()};
$("out").onclick=()=>{user=code=null;$("name").value="";[...$("chips").children].forEach(x=>x.classList.remove("on"));show("login")};
function menu(){
  $("hello").textContent="أهلًا "+user;$("av").textContent=user[0];$("av").style.background=colorOf(user);
  const box=$("list");box.innerHTML="";
  $("sum").textContent=list.length?"اختر اختبارًا للبدء":"لا توجد اختبارات لك حاليًا";
  list.forEach(Q=>{const left=Q.max-Q.used,c=document.createElement("button");c.className="qcard";c.disabled=left<=0;
    c.innerHTML='<div class="qi">📝</div><div class="qt"><b class="en">'+esc(Q.title)+'</b><span>'+Q.n+' أسئلة'+(Q.subject?' · '+esc(Q.subject):'')+' · '+(left>0?'المتبقي '+left+' من '+Q.max+' محاولات':'انتهت المحاولات')+(Q.used?' · أفضل نتيجة '+Q.best+' من '+Q.n:'')+'</span></div><div class="go">'+(left>0?'←':'🔒')+'</div>';
    c.onclick=()=>start(Q.id);box.appendChild(c)});
  show("menu");
}
async function refresh(){try{const d=await API.get({action:"login",name:user,code});if(d.ok)list=d.quizzes}catch(e){}menu()}
async function start(id){
  if(busy)return;busy=true;
  try{
    const d=await API.get({action:"start",name:user,code,quiz:id});
    if(!d.ok){alert(ERR[d.err]||ERR.server);await refresh();return}
    quiz=id;title=d.title;token=d.token;qs=d.questions;idx=0;picks=[];draw();
  }catch(e){alert("تعذّر الاتصال، تحقق من الإنترنت")}finally{busy=false}
}
function draw(){
  const q=qs[idx];show("play");
  $("prog").textContent=(idx+1)+" من "+qs.length;$("ttl").textContent=title;
  $("bar").style.width=(idx/qs.length*100)+"%";$("qn").textContent="سؤال "+(idx+1);$("q").textContent=q.q;
  $("prev").style.visibility=idx?"visible":"hidden";
  $("next").disabled=picks[idx]===undefined;$("next").textContent=idx===qs.length-1?"إنهاء الاختبار":"التالي";
  const o=$("opts");o.innerHTML="";
  q.options.forEach((t,i)=>{const b=document.createElement("button");b.className="opt"+(picks[idx]===t?" sel":"");
    b.innerHTML='<i>'+"ABCDEF"[i]+'</i><span></span>';b.lastChild.textContent=t;
    b.onclick=()=>{picks[idx]=t;[...o.children].forEach(x=>x.classList.remove("sel"));b.classList.add("sel");$("next").disabled=false};o.appendChild(b)});
}
$("next").onclick=()=>{idx<qs.length-1?(idx++,draw()):finish()};
$("prev").onclick=()=>{if(idx){idx--;draw()}};
async function finish(){
  if(busy)return;busy=true;$("next").disabled=true;$("next").textContent="جارٍ التصحيح...";
  const a={};qs.forEach((q,i)=>a[q.id]=picks[i]);
  let d;try{d=await API.post({action:"submit",name:user,code,token,a})}catch(e){busy=false;$("next").disabled=false;$("next").textContent="إنهاء الاختبار";alert("تعذّر الاتصال. إجاباتك محفوظة في الصفحة، اضغط إنهاء مرة أخرى بعد عودة الإنترنت");return}
  busy=false;
  if(!d.ok){alert(ERR[d.err]||ERR.server);await refresh();return}
  const score=d.score,total=d.total,pct=Math.round(score/total*100);
  show("result");
  $("rt").textContent=pct+"%";$("rs").textContent=score+" من "+total;
  $("rf").style.strokeDashoffset=339.3;setTimeout(()=>{$("rf").style.strokeDashoffset=339.3*(1-pct/100)},80);
  $("rf").style.stroke=pct>=80?"#16A34A":pct>=60?"#F59E0B":"#DC2626";
  const st=pct>=90?3:pct>=70?2:pct>=50?1:0;$("stars").textContent="★".repeat(st)+"☆".repeat(3-st);$("stars").style.color="#F59E0B";
  $("msg").textContent=pct===100?"ممتاز! علامة كاملة 🎉":pct>=80?"عمل رائع 👏":pct>=60?"جيد، راجع الأخطاء بالأسفل":"لا بأس، اقرأ الشرح وأعد المحاولة 💪";
  $("again").style.display=d.left>0?"":"none";
  const r=$("review");r.innerHTML="";
  if(!d.review.length){r.innerHTML='<div class="card perfect"><div>🏆</div><b>لا توجد أخطاء، أحسنت!</b></div>';return}
  r.insertAdjacentHTML("beforeend",'<div class="rvh">أسئلة أخطأت فيها ('+d.review.length+') وطريقة حلها</div>');
  d.review.forEach(x=>r.insertAdjacentHTML("beforeend",'<div class="rv"><div class="rq">'+esc(x.q)+'</div>'+
    '<div class="ans bad"><span>إجابتك</span><b>'+esc(x.picked||"—")+'</b></div>'+
    '<div class="ans good"><span>الإجابة الصحيحة</span><b>'+esc(x.answer)+'</b></div>'+
    (x.why?'<div class="why"><b>طريقة الحل</b>'+esc(x.why)+'</div>':'')+'</div>'));
}
$("again").onclick=()=>start(quiz);$("home").onclick=refresh;
