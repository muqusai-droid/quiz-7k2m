const D=window.DATA,$=id=>document.getElementById(id);
const COL={qusai:"#4F46E5",qays:"#0EA5A4",aws:"#F59E0B"};
let user,quiz,qs,idx,picks;
const cap=s=>s[0].toUpperCase()+s.slice(1),colorOf=n=>COL[n]||"#4F46E5";
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const show=id=>{["login","menu","play","result"].forEach(x=>$(x).hidden=x!==id);window.scrollTo(0,0)};
Object.keys(D.users).forEach(n=>{
  const b=document.createElement("button");b.className="chip";b.type="button";
  b.innerHTML='<div class="av" style="background:'+colorOf(n)+'">'+esc(cap(n)[0])+'</div><b>'+esc(cap(n))+'</b>';
  b.onclick=()=>{$("name").value=cap(n);[...$("chips").children].forEach(x=>x.classList.remove("on"));b.classList.add("on");$("code").focus()};
  $("chips").appendChild(b)});
function login(){
  const n=$("name").value.trim().toLowerCase(),c=$("code").value.trim(),u=D.users[n];
  if(!u||sha256(D.salt+"user:"+n+":"+c)!==u.h){$("err").textContent="الاسم أو الرمز غير صحيح، حاول مرة أخرى";return}
  user=n;$("err").textContent="";$("code").value="";menu();
}
$("go").onclick=login;$("code").onkeydown=e=>{if(e.key==="Enter")login()};
$("out").onclick=()=>{user=null;$("name").value="";[...$("chips").children].forEach(x=>x.classList.remove("on"));show("login")};
function menu(){
  $("hello").textContent="أهلًا "+cap(user);$("av").textContent=cap(user)[0];$("av").style.background=colorOf(user);
  const ids=D.users[user].quizzes,box=$("list");box.innerHTML="";
  $("sum").textContent=ids.length?"اختر اختبارًا للبدء":"لا توجد اختبارات لك حاليًا";
  ids.forEach(id=>{const Q=D.quizzes[id],m=Store.mine(user,id),c=document.createElement("button");c.className="qcard";
    c.innerHTML='<div class="qi">📝</div><div class="qt"><b>'+esc(Q.title)+'</b><span>'+Q.questions.length+' أسئلة'+(m.n?' · أفضل نتيجة '+m.best+' من '+Q.questions.length+' · '+m.n+' محاولات':'')+'</span></div><div class="go">←</div>';
    c.onclick=()=>start(id);box.appendChild(c)});
  show("menu");
}
function start(id){quiz=id;qs=D.quizzes[id].questions.map(q=>({...q,options:[...q.options].sort(()=>Math.random()-.5)}));idx=0;picks=[];draw()}
function draw(){
  const q=qs[idx];show("play");
  $("prog").textContent=(idx+1)+" من "+qs.length;$("ttl").textContent=D.quizzes[quiz].title;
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
function finish(){
  let score=0;const wrong=[];
  qs.forEach((q,i)=>{if(sha256(D.salt+q.id+":"+picks[i])===q.a)score++;else wrong.push(i)});
  const total=qs.length,pct=Math.round(score/total*100);
  Store.save({user,quiz,title:D.quizzes[quiz].title,score,total,ts:Date.now(),wrong:wrong.map(i=>qs[i].id)});
  show("result");
  $("rt").textContent=pct+"%";$("rs").textContent=score+" من "+total;
  $("rf").style.strokeDashoffset=339.3;setTimeout(()=>{$("rf").style.strokeDashoffset=339.3*(1-pct/100)},80);
  $("rf").style.stroke=pct>=80?"#16A34A":pct>=60?"#F59E0B":"#DC2626";
  const st=pct>=90?3:pct>=70?2:pct>=50?1:0;$("stars").textContent="★".repeat(st)+"☆".repeat(3-st);$("stars").style.color="#F59E0B";
  $("msg").textContent=pct===100?"ممتاز! علامة كاملة 🎉":pct>=80?"عمل رائع 👏":pct>=60?"جيد، راجع الأخطاء بالأسفل":"لا بأس، اقرأ الشرح وأعد المحاولة 💪";
  const r=$("review");r.innerHTML="";
  if(!wrong.length){r.innerHTML='<div class="card perfect"><div>🏆</div><b>لا توجد أخطاء، أحسنت!</b></div>';return}
  r.insertAdjacentHTML("beforeend",'<div class="rvh">أسئلة أخطأت فيها ('+wrong.length+') وطريقة حلها</div>');
  wrong.forEach(i=>{const q=qs[i],ok=q.options.find(o=>sha256(D.salt+q.id+":"+o)===q.a);
    let why="";try{if(q.e&&ok)why=decrypt(q.e,D.salt+"exp:"+ok)}catch(e){}
    r.insertAdjacentHTML("beforeend",'<div class="rv"><div class="rq">'+esc(q.q)+'</div>'+
      '<div class="ans bad"><span>إجابتك</span><b>'+esc(picks[i])+'</b></div>'+
      '<div class="ans good"><span>الإجابة الصحيحة</span><b>'+esc(ok||"")+'</b></div>'+
      (why?'<div class="why"><b>طريقة الحل</b>'+esc(why)+'</div>':'')+'</div>')});
}
$("again").onclick=()=>start(quiz);$("home").onclick=menu;
