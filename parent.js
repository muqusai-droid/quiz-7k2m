const D=window.DATA,$=id=>document.getElementById(id);
const COL={qusai:"#4F46E5",qays:"#0EA5A4",aws:"#F59E0B"},cap=s=>s[0].toUpperCase()+s.slice(1);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const QMAP={};Object.values(D.quizzes).forEach(Q=>Q.questions.forEach(q=>QMAP[q.id]=q.q));
let key="";
const fmt=t=>new Date(Number(t)).toLocaleString("ar-SA-u-nu-latn",{dateStyle:"medium",timeStyle:"short"});
const pc=r=>Math.round(r.score/r.total*100),cls=p=>p>=80?"g":p>=60?"m":"r";
async function load(){
  $("note").textContent=window.CONFIG&&CONFIG.endpoint?"متصل بقاعدة النتائج المشتركة، تظهر نتائج كل الأجهزة.":"وضع تجريبي: تظهر هنا نتائج هذا الجهاز فقط. لعرض نتائج أجهزة الأولاد فعّل قاعدة النتائج المشتركة.";
  let rows;try{rows=await Store.all(key)}catch(e){$("note").textContent="تعذّر جلب النتائج، تحقق من الاتصال.";rows=[]}
  rows=(Array.isArray(rows)?rows:[]).map(r=>({...r,wrong:typeof r.wrong==="string"?(()=>{try{return JSON.parse(r.wrong)}catch(e){return[]}})():(r.wrong||[])}))
    .filter(r=>r.total).sort((a,b)=>b.ts-a.ts);
  const st=$("stats");st.innerHTML="";
  Object.keys(D.users).forEach(n=>{
    const a=rows.filter(r=>r.user===n),avg=a.length?Math.round(a.reduce((s,r)=>s+pc(r),0)/a.length):null,best=a.length?Math.max(...a.map(pc)):null;
    st.insertAdjacentHTML("beforeend",'<div class="sc"><div class="h"><div class="av" style="background:'+(COL[n]||"#4F46E5")+'">'+esc(cap(n)[0])+'</div><b>'+esc(cap(n))+'</b></div>'+
      '<div class="kv"><span>المحاولات</span><b>'+a.length+'</b></div><div class="kv"><span>المتوسط</span><b>'+(avg===null?"-":avg+"%")+'</b></div>'+
      '<div class="kv"><span>أفضل نتيجة</span><b>'+(best===null?"-":best+"%")+'</b></div><div class="kv"><span>آخر محاولة</span><b>'+(a.length?fmt(a[0].ts):"-")+'</b></div></div>')});
  $("rows").innerHTML=rows.length?rows.slice(0,50).map(r=>'<tr><td><b>'+esc(cap(r.user))+'</b></td><td class="en">'+esc(r.title||r.quiz)+'</td><td>'+r.score+' من '+r.total+'</td><td><span class="pill '+cls(pc(r))+'">'+pc(r)+'%</span></td><td>'+fmt(r.ts)+'</td></tr>').join(""):'<tr><td colspan="5" class="mut">لا توجد محاولات بعد</td></tr>';
  const cnt={};rows.forEach(r=>r.wrong.forEach(id=>{(cnt[id]=cnt[id]||{n:0,u:new Set()}).n++;cnt[id].u.add(r.user)}));
  const top=Object.entries(cnt).sort((a,b)=>b[1].n-a[1].n).slice(0,5);
  $("weak").innerHTML=top.length?top.map(([id,c])=>'<div class="rv" style="margin-bottom:10px"><div class="rq">'+esc(QMAP[id]||id)+'</div><div class="mut">أخطأ فيه '+c.n+' مرة · '+[...c.u].map(cap).join("، ")+'</div></div>').join(""):'<div class="mut">لا أخطاء مسجلة بعد</div>';
}
function enter(){const c=$("code").value.trim();
  if(sha256(D.salt+"parent:"+c)!==D.parent){$("err").textContent="الرمز غير صحيح";return}
  key=c;$("login").hidden=true;$("dash").hidden=false;$("wrap").classList.add("wide");load()}
$("go").onclick=enter;$("code").onkeydown=e=>{if(e.key==="Enter")enter()};$("refresh").onclick=load;
