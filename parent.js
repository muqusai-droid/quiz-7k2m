const $=id=>document.getElementById(id);
const COL={qusai:"#4F46E5",qays:"#0EA5A4",aws:"#F59E0B"},colr=n=>COL[String(n).toLowerCase()]||"#7C3AED";
const cap=s=>String(s)[0].toUpperCase()+String(s).slice(1);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=t=>new Date(Number(t)).toLocaleString("ar-SA-u-nu-latn",{dateStyle:"medium",timeStyle:"short"});
const pc=r=>Math.round(r.score/r.total*100),cls=p=>p>=80?"g":p>=60?"m":"r";
const dur=s=>s?(s>=60?Math.floor(s/60)+" د "+(s%60)+" ث":s+" ث"):"-";
let key="",D=null,view=[],page=0;const PS=15;
async function load(){
  let d;try{d=await API.get({action:"results",key})}catch(e){alert("تعذّر جلب النتائج");return}
  if(!d.ok){alert("الرمز غير صحيح أو الدخول موقوف مؤقتًا");return}
  D=d;
  const fill=(id,first,opts)=>{const s=$(id),v=s.value;s.innerHTML='<option value="">'+first+'</option>'+opts.map(([a,b])=>'<option value="'+esc(a)+'">'+esc(b)+'</option>').join("");s.value=v};
  fill("fu","كل الأولاد",d.users.map(u=>[u,cap(u)]));
  fill("fq","كل الاختبارات",d.quizzes.map(q=>[q.id,q.title]));
  fill("fs","كل المواد",[...new Set(d.quizzes.map(q=>q.subject).filter(Boolean))].map(s=>[s,s]));
  render();loadReqs();
}
function renderQ(locked){
  const rows=D.rows.filter(r=>r.status!=="void"&&r.total);
  $("qcnt").textContent="("+D.quizzes.length+")";
  $("qlist").innerHTML=D.quizzes.map(q=>{
    const on=locked.indexOf(q.id)>=0;
    const us=(q.users||[]).map(u=>{const lu=String(u).toLowerCase(),a=rows.filter(r=>r.user===lu&&r.quiz===q.id);
      return'<div class="kv"><span>'+esc(cap(u))+'</span><b>'+(a.length?"✅ حاول "+a.length+" من "+q.max+" · أفضل "+Math.max(...a.map(r=>r.score))+"/"+a[0].total:"⏳ لم يحاول بعد")+'</b></div>'}).join("")||'<div class="mut">غير معيّن لأحد</div>';
    return'<div class="rv" style="margin-bottom:12px"><div class="rq en">'+esc(q.title)+'</div><div class="mut" style="margin-bottom:6px">'+esc(q.subject||"")+(String(q.open).toUpperCase()==="N"?" · مخفي":"")+'</div>'+us+'<div class="row" style="margin-top:8px"><button class="act" data-a="lock" data-q="'+esc(q.id)+'" data-on="'+(on?0:1)+'">'+(on?"🔒 يحتاج موافقة (إلغاء القفل)":"🔓 مفتوح (قفل)")+'</button><button class="act" style="color:#DC2626" data-a="del" data-q="'+esc(q.id)+'">🗑 حذف الاختبار</button></div></div>'}).join("");
  $("qlist").querySelectorAll("button").forEach(b=>b.onclick=async()=>{
    const q=D.quizzes.find(x=>x.id===b.dataset.q);
    if(b.dataset.a==="del"){
      if(!confirm("حذف الاختبار نهائيًا؟\n\n"+q.title+"\n\nسيُحذف معه كل أسئلته ونتائج المحاولات، ولا يمكن التراجع."))return;
      b.disabled=true;let d;try{d=await API.get({action:"delquiz",key,quiz:q.id})}catch(e){d=null}
      if(!d||!d.ok){alert("تعذّر الحذف، حاول مرة أخرى");b.disabled=false;return}
      await load();return}
    b.disabled=true;try{await API.get({action:"lock",key,quiz:q.id,on:b.dataset.on})}catch(e){}loadReqs()});
}
async function loadReqs(){
  let d;try{d=await API.get({action:"reqs",key})}catch(e){return}
  if(!d||!d.ok||!D)return;
  $("rcnt").textContent=d.reqs.length?"("+d.reqs.length+")":"";
  $("reqs").innerHTML=d.reqs.length?d.reqs.map(r=>'<div class="rv" style="margin-bottom:10px"><div class="rq en">'+esc(r.title)+'</div><div class="mut" style="margin-bottom:8px">'+esc(cap(r.user))+' · '+fmt(r.ts)+'</div><div class="row"><button class="btn" style="margin-top:0" data-d="1" data-ts="'+r.ts+'" data-u="'+esc(r.user)+'">قبول</button><button class="btn ghost" style="margin-top:0" data-d="0" data-ts="'+r.ts+'" data-u="'+esc(r.user)+'">رفض</button></div></div>').join(""):'<div class="mut">لا توجد طلبات الآن</div>';
  $("reqs").querySelectorAll("button").forEach(b=>b.onclick=async()=>{b.disabled=true;try{await API.get({action:"decide",key,ts:b.dataset.ts,user:b.dataset.u,ok:b.dataset.d})}catch(e){}loadReqs()});
  renderQ(d.locked);
}
setInterval(()=>{if(key&&D&&!$("dash").hidden)loadReqs()},15000);
function render(){
  const u=$("fu").value,q=$("fq").value,s=$("fs").value,p=Number($("fp").value),o=$("fo").value;
  const subj={};D.quizzes.forEach(x=>subj[x.id]=x.subject);
  const now=Date.now();
  let rows=D.rows.filter(r=>r.total&&r.status!=="void"&&(!u||r.user===u)&&(!q||r.quiz===q)&&(!s||subj[r.quiz]===s)&&(!p||now-r.ts<=p*864e5));
  rows.sort(o==="s"?(a,b)=>pc(b)-pc(a):o==="w"?(a,b)=>pc(a)-pc(b):(a,b)=>b.ts-a.ts);
  view=rows;
  const st=$("stats");st.innerHTML="";
  (u?[u]:D.users).forEach(n=>{
    const a=rows.filter(r=>r.user===n).sort((x,y)=>y.ts-x.ts),avg=a.length?Math.round(a.reduce((t,r)=>t+pc(r),0)/a.length):null,best=a.length?Math.max(...a.map(pc)):null;
    st.insertAdjacentHTML("beforeend",'<div class="sc"><div class="h"><div class="av" style="background:'+colr(n)+'">'+esc(cap(n)[0])+'</div><b>'+esc(cap(n))+'</b></div>'+
      '<div class="kv"><span>المحاولات</span><b>'+a.length+'</b></div><div class="kv"><span>المتوسط</span><b>'+(avg===null?"-":avg+"%")+'</b></div>'+
      '<div class="kv"><span>أفضل نتيجة</span><b>'+(best===null?"-":best+"%")+'</b></div><div class="kv"><span>آخر محاولة</span><b>'+(a.length?fmt(a[0].ts):"-")+'</b></div></div>')});
  chart(rows);page=0;table();
  const cnt={};rows.forEach(r=>r.wrong.forEach(id=>{(cnt[id]=cnt[id]||{n:0,u:new Set()}).n++;cnt[id].u.add(r.user)}));
  const top=Object.entries(cnt).sort((a,b)=>b[1].n-a[1].n).slice(0,8);
  $("weak").innerHTML=top.length?top.map(([id,c])=>'<div class="rv" style="margin-bottom:10px"><div class="rq">'+esc(D.qtext[id]||id)+'</div><div class="mut">أخطأ فيه '+c.n+' مرة · '+[...c.u].map(cap).join("، ")+'</div></div>').join(""):'<div class="mut">لا أخطاء مسجلة</div>';
}
function table(){
  const n=view.length,pages=Math.max(1,Math.ceil(n/PS));page=Math.min(page,pages-1);
  $("cnt").textContent="("+n+")";$("pg").textContent=(page+1)+" / "+pages;$("pp").disabled=page===0;$("pn").disabled=page>=pages-1;
  $("rows").innerHTML=n?view.slice(page*PS,page*PS+PS).map((r,i)=>'<tr><td><b>'+esc(cap(r.user))+'</b></td><td class="en">'+esc(r.title||r.quiz)+'</td><td>'+r.score+' من '+r.total+'</td><td><span class="pill '+cls(pc(r))+'">'+pc(r)+'%</span></td><td>'+dur(r.seconds)+'</td><td>'+fmt(r.ts)+'</td><td><button type="button" class="act" data-i="'+(page*PS+i)+'">عرض ('+r.wrong.length+')</button></td></tr>').join(""):'<tr><td colspan="7" class="mut">لا توجد محاولات</td></tr>';
  document.querySelectorAll("#rows .act").forEach(b=>b.onclick=()=>openRev(view[Number(b.dataset.i)],b));
}
async function openRev(r,b){
  const box=$("rvbox"),card=$("rvcard");card.hidden=false;box.innerHTML='<div class="mut">جارٍ التحميل...</div>';card.scrollIntoView({behavior:"smooth",block:"start"});
  try{
    const R=await API.get({action:"areview",key,user:r.user,quiz:r.quiz,attempt:r.attempt});
    if(!R.ok){box.innerHTML='<div class="mut">لا توجد تفاصيل لهذه المحاولة</div>';return}
    box.innerHTML='<h3>'+esc(cap(r.user))+' — '+esc(r.title||r.quiz)+'</h3><div class="mut" style="margin-bottom:10px">'+fmt(r.ts)+'</div><div id="rvin"></div>';
    window.renderReview($("rvin"),R,R.items.some(x=>!x.ok)?"w":"a");
  }catch(e){box.innerHTML='<div class="mut">تعذّر الاتصال</div>'}
}
function chart(rows){
  const W=640,H=200,P=30,box=$("chart");
  if(rows.length<2){box.innerHTML='<div class="mut">يلزم محاولتان على الأقل لعرض التقدّم</div>';return}
  const a=[...rows].sort((x,y)=>x.ts-y.ts),t0=a[0].ts,t1=a[a.length-1].ts||t0+1,span=Math.max(1,t1-t0);
  const X=t=>P+(W-2*P)*((t-t0)/span),Y=p=>H-P-(H-2*P)*(p/100);
  let s='<svg viewBox="0 0 '+W+' '+H+'" class="cht">';
  [0,50,100].forEach(g=>s+='<line x1="'+P+'" x2="'+(W-P)+'" y1="'+Y(g)+'" y2="'+Y(g)+'" stroke="#E5E7EB"/><text x="4" y="'+(Y(g)+4)+'" font-size="11" fill="#6B7280">'+g+'%</text>');
  const us=[...new Set(a.map(r=>r.user))];
  us.forEach(n=>{const pts=a.filter(r=>r.user===n);
    s+='<polyline fill="none" stroke="'+colr(n)+'" stroke-width="2.5" points="'+pts.map(r=>X(r.ts)+","+Y(pc(r))).join(" ")+'"/>'+pts.map(r=>'<circle cx="'+X(r.ts)+'" cy="'+Y(pc(r))+'" r="4" fill="'+colr(n)+'"/>').join("")});
  s+='</svg><div class="leg">'+us.map(n=>'<span><i style="background:'+colr(n)+'"></i>'+esc(cap(n))+'</span>').join("")+'</div>';
  box.innerHTML=s;
}
["fu","fq","fs","fp","fo"].forEach(i=>$(i).onchange=render);
$("pp").onclick=()=>{page--;table()};$("pn").onclick=()=>{page++;table()};
$("csv").onclick=()=>{
  const q=v=>'"'+String(v).replace(/"/g,'""')+'"';
  const l=[["الولد","الاختبار","الدرجة","من","النسبة","المدة بالثواني","التاريخ"].map(q).join(",")].concat(view.map(r=>[cap(r.user),r.title,r.score,r.total,pc(r)+"%",r.seconds,new Date(r.ts).toISOString()].map(q).join(",")));
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+l.join("\n")],{type:"text/csv"}));a.download="results.csv";a.click();
};
async function enter(){const c=$("code").value.trim();key=c;$("err").textContent="";
  try{const d=await API.get({action:"results",key});if(!d.ok){$("err").textContent="الرمز غير صحيح أو الدخول موقوف مؤقتًا";return}
    $("login").hidden=true;$("dash").hidden=false;$("wrap").classList.add("wide");load()}catch(e){$("err").textContent="تعذّر الاتصال"}}
$("go").onclick=enter;$("code").onkeydown=e=>{if(e.key==="Enter")enter()};$("refresh").onclick=load;
