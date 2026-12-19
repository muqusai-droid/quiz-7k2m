const $=id=>document.getElementById(id);
const COL={qusai:"#4F46E5",qays:"#0EA5A4",aws:"#F59E0B"},colr=n=>COL[String(n).toLowerCase()]||"#7C3AED";
const SELF="الوالد",lc=s=>String(s).toLowerCase();
const cap=s=>String(s)[0].toUpperCase()+String(s).slice(1);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=t=>new Date(Number(t)).toLocaleString("ar-SA-u-nu-latn",{dateStyle:"medium",timeStyle:"short"});
const pc=r=>Math.round(r.score/r.total*100),cls=p=>p>=80?"g":p>=60?"m":"r";
const dur=s=>s?(s>=60?Math.floor(s/60)+" د "+(s%60)+" ث":s+" ث"):"-";
const ago=t=>{const m=(Date.now()-t)/6e4;if(m<60)return"قبل "+Math.max(1,Math.round(m))+" دقيقة";const h=m/60;if(h<24)return"قبل "+Math.round(h)+" ساعة";return"قبل "+Math.round(h/24)+" يوم"};
let key="",D=null,R={reqs:[],locked:[]},view="home",tab="q";const S={},PS=6,AP=10;
const st=k=>S[k]||(S[k]={subj:"",q:"",pg:1,apg:1,asub:""});
const kids=()=>D.users.map(String).filter(u=>lc(u)!==lc(SELF)).map(lc);
const kq=k=>D.quizzes.filter(q=>String(q.open).toUpperCase()!=="N"&&(q.users||[]).some(u=>lc(u)===k));
const kr=k=>D.rows.filter(r=>r.status!=="void"&&r.total&&lc(r.user)===k);
const subjOf=id=>{const q=D.quizzes.find(x=>x.id===id);return q&&q.subject||""};
const avc=(k,c)=>'<span class="av '+(c||"")+'" style="background:'+colr(k)+'">'+esc(cap(k)[0])+'</span>';
function nb(v,ic,l,b){return'<button class="nv'+(view===v?" on":"")+'" data-act="go" data-v="'+v+'"><span class="ic">'+ic+'</span><span>'+l+'</span>'+(b?'<span class="bdg">'+b+'</span>':"")+'</button>'}
function nav(){let h='<div class="brand">📊 لوحة الأب</div>'+nb("home","🏠","الرئيسية")+nb("req","🔔","الطلبات",R.reqs.length||"")+nb("day","📝","المراجعة اليومية")+'<div class="grp">الأبناء</div>';
  h+=kids().map(k=>nb("k:"+k,avc(k,"s"),esc(cap(k)))).join("");
  h+='<div class="grp">أنا</div><a class="nv" href="self.html"><span class="ic">🧠</span><span>اختبر نفسك</span></a><a class="nv" href="vocab.html"><span class="ic">🔤</span><span>كلمات IELTS</span></a><div class="grp">النظام</div>'+nb("set","⚙️","الإعدادات");
  $("nav").innerHTML=h}
function pager(total,page,per,act){const pages=Math.ceil(total/per);if(pages<=1)return"";
  const b=(n,l,on,dis)=>'<button type="button" data-act="'+act+'" data-n="'+n+'"'+(on?' class="on"':"")+(dis?" disabled":"")+'>'+l+'</button>';
  let h=b(page-1,"›",0,page<=1),last=0;
  for(let i=1;i<=pages;i++){if(i===1||i===pages||Math.abs(i-page)<=1){if(last&&i-last>1)h+='<span class="mut">…</span>';h+=b(i,i,i===page);last=i}}
  return'<div class="pgr">'+h+b(page+1,"‹",0,page>=pages)+'</div><div class="cnt">'+total+' · صفحة '+page+' من '+pages+'</div>'}
function reqHTML(){return R.reqs.map(r=>'<div class="rq2"><div class="i"><b>'+esc(r.title)+'</b><span>'+esc(cap(r.user))+' · '+fmt(r.ts)+'</span></div><button class="sb2" data-act="dec" data-d="1" data-ts="'+r.ts+'" data-u="'+esc(r.user)+'">قبول</button><button class="sb2 g" data-act="dec" data-d="0" data-ts="'+r.ts+'" data-u="'+esc(r.user)+'">رفض</button></div>').join("")}
function revBtn(r){return'<button class="sb2 g" data-act="rev" data-ts="'+r.ts+'" data-u="'+esc(r.user)+'" data-q="'+esc(r.quiz)+'">عرض ('+r.wrong.length+')</button>'}
function home(m){
  let h='<h2>الرئيسية</h2><div class="pt">وش يحتاجني اليوم؟</div>';
  h+=R.reqs.length?'<div class="alert"><h3>🔔 '+R.reqs.length+' '+(R.reqs.length>1?"طلبات تنتظر":"طلب ينتظر")+' موافقتك</h3>'+reqHTML()+'</div>':'<div class="okb">✅ لا توجد طلبات بانتظارك</div>';
  h+='<div class="sec"><b>هذا الأسبوع</b></div><div class="cds">';
  kids().forEach(k=>{const rows=kr(k),w=rows.filter(r=>Date.now()-r.ts<=7*864e5),avg=w.length?Math.round(w.reduce((t,r)=>t+pc(r),0)/w.length)+"%":"-",last=rows.length?Math.max(...rows.map(r=>r.ts)):0,days=last?(Date.now()-last)/864e5:null;
    h+='<button class="kc" data-act="go" data-v="k:'+k+'"><div class="t">'+avc(k)+'<b>'+esc(cap(k))+'</b></div><div class="n"><b>'+w.length+'</b> محاولة · متوسط '+avg+'</div><div class="w'+(days===null||days>=3?" warn":"")+'">'+(last?(days>=3?"لم يحل منذ "+Math.floor(days)+" أيام":"آخر نشاط: "+ago(last)):"لم يحاول بعد")+'</div></button>'});
  h+='</div><div class="sec"><b>آخر المحاولات</b></div>';
  const all=D.rows.filter(r=>r.status!=="void"&&r.total&&lc(r.user)!==lc(SELF)).sort((a,b)=>b.ts-a.ts).slice(0,3);
  h+=all.length?all.map(r=>'<div class="lr">'+avc(r.user,"s")+'<div class="i"><b>'+esc(r.title||r.quiz)+'</b><span>'+esc(cap(r.user))+' · '+ago(r.ts)+'</span></div><span class="pill '+cls(pc(r))+'">'+r.score+'/'+r.total+'</span>'+revBtn(r)+'</div>').join(""):'<div class="empty">لا توجد محاولات بعد</div>';
  m.innerHTML=h}
function reqv(m){m.innerHTML='<h2>الطلبات</h2><div class="pt">أبناء ينتظرون فتح اختبار مقفل</div>'+(R.reqs.length?'<div class="alert">'+reqHTML()+'</div>':'<div class="okb">✅ لا توجد طلبات بانتظارك</div>')}
function kidv(m){const k=view.slice(2),rows=kr(k),qs=kq(k),avg=rows.length?Math.round(rows.reduce((t,r)=>t+pc(r),0)/rows.length)+"%":"-",fresh=qs.filter(q=>!rows.some(r=>r.quiz===q.id)).length;
  m.innerHTML='<div class="kh">'+avc(k)+'<div><h2>'+esc(cap(k))+'</h2><div class="mut">'+qs.length+' اختبارًا</div></div></div><div class="mt"><div><small>الاختبارات</small><b>'+qs.length+'</b></div><div><small>المتوسط</small><b>'+avg+'</b></div><div><small>لم تُحل بعد</small><b>'+fresh+'</b></div></div><div class="tb2">'+[["q","الاختبارات"],["a","المحاولات ("+rows.length+")"],["c","التقدّم"]].map(t=>'<button type="button" data-act="tab" data-t="'+t[0]+'"'+(tab===t[0]?' class="on"':"")+'>'+t[1]+'</button>').join("")+'</div><div id="tb"></div>';
  tabv(k)}
function chips(list,cur,act){return'<div class="ch">'+["",...list].map(s=>'<button type="button" class="cp'+(cur===s?" on":"")+'" data-act="'+act+'" data-s="'+esc(s)+'">'+(s?esc(s):"الكل")+'</button>').join("")+'</div>'}
function tabv(k){const box=$("tb"),s=st(k);
  if(tab==="q"){const subs=[...new Set(kq(k).map(q=>q.subject).filter(Boolean))];
    box.innerHTML='<div class="fl">'+chips(subs,s.subj,"subj")+'<input id="qs" placeholder="ابحث باسم الاختبار" value="'+esc(s.q)+'"></div><div id="ql"></div>';qlist(k)}
  else if(tab==="a"){const subs=[...new Set(kr(k).map(r=>subjOf(r.quiz)).filter(Boolean))];
    box.innerHTML='<div class="fl">'+chips(subs,s.asub,"asub")+'</div><div id="al"></div>';alist(k)}
  else{prog(k,box)}}
function qlist(k){const s=st(k),rows=kr(k),qq=s.q.trim().toLowerCase();
  const f=kq(k).filter(q=>(!s.subj||q.subject===s.subj)&&(!qq||q.title.toLowerCase().indexOf(qq)>=0)).reverse();
  const pages=Math.max(1,Math.ceil(f.length/PS));if(s.pg>pages)s.pg=pages;
  const h=f.slice((s.pg-1)*PS,s.pg*PS).map(q=>{const a=rows.filter(r=>r.quiz===q.id),lk=R.locked.indexOf(q.id)>=0,best=a.length?Math.max(...a.map(r=>r.score)):null;
    const chip=lk?'<span class="st l">🔒 يحتاج موافقة</span>':a.length?'<span class="st d">محلول</span>':'<span class="st n">جديد</span>';
    return'<div class="qr"><div class="i"><b>'+esc(q.title)+'</b><span>'+esc(q.subject||"")+' · المحاولات '+a.length+' من '+q.max+(best!==null?' · الأفضل '+best+'/'+a[0].total:"")+'</span></div>'+chip+
     (a.length?'<button class="ib2" title="مراجعة آخر محاولة" data-act="rev" data-ts="'+a[a.length-1].ts+'" data-u="'+esc(k)+'" data-q="'+esc(q.id)+'">📋</button>':"")+
     '<button class="ib2" title="'+(lk?"إلغاء القفل":"قفل (يحتاج موافقتك)")+'" data-act="lock" data-q="'+esc(q.id)+'" data-on="'+(lk?0:1)+'">'+(lk?"🔓":"🔒")+'</button><button class="ib2" title="أرشفة" data-act="arch" data-q="'+esc(q.id)+'">🗄</button></div>'}).join("");
  $("ql").innerHTML=(h||'<div class="empty">لا توجد اختبارات بهذا الفلتر</div>')+pager(f.length,s.pg,PS,"qpg")}
function alist(k){const s=st(k),f=kr(k).filter(r=>!s.asub||subjOf(r.quiz)===s.asub).sort((a,b)=>b.ts-a.ts);
  const pages=Math.max(1,Math.ceil(f.length/AP));if(s.apg>pages)s.apg=pages;
  const h=f.slice((s.apg-1)*AP,s.apg*AP).map(r=>'<div class="lr"><div class="i"><b>'+esc(r.title||r.quiz)+'</b><span>'+fmt(r.ts)+' · '+dur(r.seconds)+'</span></div><span class="pill '+cls(pc(r))+'">'+r.score+'/'+r.total+' · '+pc(r)+'%</span>'+revBtn(r)+'</div>').join("");
  $("al").innerHTML=(h||'<div class="empty">لا توجد محاولات</div>')+pager(f.length,s.apg,AP,"apg")}
function setv(m){const ar=D.quizzes.filter(q=>String(q.open).toUpperCase()==="N");
  m.innerHTML='<h2>الإعدادات</h2><div class="pt">الأرشيف والتصدير</div><div class="sec" style="margin-top:0"><b>الأرشيف ('+ar.length+')</b></div>'+(ar.length?ar.map(q=>'<div class="qr"><div class="i"><b>'+esc(q.title)+'</b><span>'+esc(q.subject||"")+' · '+(q.users||[]).map(cap).join("، ")+'</span></div><button class="sb2 g" data-act="unarch" data-q="'+esc(q.id)+'">استعادة</button><button class="ib2" title="حذف نهائي" data-act="del" data-q="'+esc(q.id)+'">🗑</button></div>').join(""):'<div class="empty">الأرشيف فارغ. الاختبارات المؤرشفة تختفي عن الأبناء وتبقى نتائجها محفوظة.</div>')+
  '<div class="sec"><b>أدوات</b></div><div class="row"><button class="btn ghost" style="flex:1" data-act="refresh">تحديث البيانات</button><button class="btn ghost" style="flex:1" data-act="csv">تصدير النتائج CSV</button></div><p class="mut" style="margin-top:14px">لإلغاء محاولة: اكتب void في عمود status بتبويب results في الجدول.</p>'}
function render(){nav();const m=$("main");if(view==="home")home(m);else if(view==="req")reqv(m);else if(view==="set")setv(m);else if(view==="day")dayv(m);else kidv(m)}
function go(v){view=v;tab="q";if(v==="day"){DD=null;dmsg="";loadDay("")}render();window.scrollTo(0,0)}
let DD=null,dmsg="";const WD=["أحد","اثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"];
async function loadDay(day,extra){let d;try{d=await API.get(Object.assign({action:"dailies",key,day:day||""},extra||{}))}catch(e){d=null}
  if(d&&d.ok){DD=d;dmsg=""}else dmsg="تعذّر جلب المراجعة، حاول مرة أخرى";if(view==="day")dayv($("main"));return !!(d&&d.ok)}
function dayv(m){let h='<h2>المراجعة اليومية</h2><div class="pt">وش كتب كل ولد</div>'+(dmsg?'<div class="alert">'+esc(dmsg)+' <button type="button" class="lk" data-act="dday" data-d="">إعادة المحاولة</button></div>':"");
  if(!DD){m.innerHTML=h+(dmsg?"":'<div class="empty">جارٍ التحميل...</div>');return}
  const days=[];for(let i=0;i<7;i++)days.push(new Date(Date.parse(DD.today)-i*864e5).toISOString().slice(0,10));
  h+='<div class="fl"><div class="ch">'+days.map((d,i)=>'<button type="button" class="cp'+(d===DD.day?" on":"")+'" data-act="dday" data-d="'+d+'">'+(i===0?"اليوم":i===1?"أمس":WD[new Date(d).getUTCDay()]+" "+d.slice(8)+"/"+d.slice(5,7))+'</button>').join("")+'</div></div>';
  h+=DD.kids.map(k=>{const e=k.entry;return'<div class="dk"><div class="dh">'+avc(k.user,"s")+'<b>'+esc(k.name)+'</b>'+(e?(e.cheer?'<span class="st d">👏 شجّعته</span>':'<button type="button" class="sb2" data-act="cheer" data-u="'+esc(k.user)+'">👏 شجّعه</button>'):'<span class="st l">ما كتب</span>')+'</div>'+
    (e?[["وش سوى",e.done],["وش ذاكر",e.studied],["عليه بكرة",e.tomorrow],["إنجازه",e.win]].map(x=>'<div class="dr"><span>'+x[0]+'</span><p>'+esc(x[1])+'</p></div>').join(""):"")+'</div>'}).join("");
  const B=DD.board;
  h+='<div class="sec"><b>هذا الأسبوع (من '+WD[new Date(B.ws).getUTCDay()]+')</b><span class="mut">هدف العيلة '+B.family.stars+' من '+B.family.goal+'</span></div>'+B.list.map(x=>'<div class="lr">'+avc(x.name,"s")+'<div class="i"><b style="direction:rtl;text-align:right">'+esc(x.name)+' · '+x.stars+' ⭐'+(x.badge?' · وسام '+x.badge:"")+'</b><span>'+x.days.map((v,i)=>(v?"★":"☆")+" "+WD[(i+new Date(B.ws).getUTCDay())%7]).join("  ")+'</span></div></div>').join("")+
    '<div class="sec"><b>جائزة هذا الأسبوع</b></div><div class="fl"><input id="rwd" maxlength="200" placeholder="مثال: طلعة يوم الجمعة" value="'+esc(B.reward)+'"><button type="button" class="sb2" data-act="rwd">حفظ الجائزة</button></div>';
  m.innerHTML=h}
async function loadReqs(){let d;try{d=await API.get({action:"reqs",key})}catch(e){return}
  if(!d||!d.ok||!D)return;R=d;nav();if(view==="home")home($("main"));else if(view==="req")reqv($("main"))}
async function load(){let d;try{d=await API.get({action:"results",key})}catch(e){alert("تعذّر جلب النتائج");return}
  if(!d.ok){alert("الرمز غير صحيح أو الدخول موقوف مؤقتًا");return}
  D=d;let q;try{q=await API.get({action:"reqs",key})}catch(e){q=null}if(q&&q.ok)R=q;render()}
async function openRev(ts,u,qz){const r=D.rows.find(x=>String(x.ts)===String(ts)&&lc(x.user)===lc(u)&&x.quiz===qz);if(!r)return;
  const box=$("rvin");$("rvm").hidden=false;box.innerHTML='<div class="mut">جارٍ التحميل...</div>';
  try{const A=await API.get({action:"areview",key,user:r.user,quiz:r.quiz,attempt:r.attempt});
    if(!A.ok){box.innerHTML='<div class="mut">لا توجد تفاصيل لهذه المحاولة</div>';return}
    box.innerHTML='<h3>'+esc(cap(r.user))+' — '+esc(r.title||r.quiz)+'</h3><div class="mut" style="margin-bottom:10px">'+fmt(r.ts)+'</div><div id="rvq"></div>';
    window.renderReview($("rvq"),A,A.items.some(x=>!x.ok)?"w":"a")}catch(e){box.innerHTML='<div class="mut">تعذّر الاتصال</div>'}}
function chart(rows){const W=640,H=200,P=30,box=$("chart");
  if(rows.length<2){box.innerHTML='<div class="mut">يلزم محاولتان على الأقل لعرض التقدّم</div>';return}
  const a=[...rows].sort((x,y)=>x.ts-y.ts),t0=a[0].ts,t1=a[a.length-1].ts||t0+1,span=Math.max(1,t1-t0);
  const X=t=>P+(W-2*P)*((t-t0)/span),Y=p=>H-P-(H-2*P)*(p/100);
  let s='<svg viewBox="0 0 '+W+' '+H+'" class="cht">';
  [0,50,100].forEach(g=>s+='<line x1="'+P+'" x2="'+(W-P)+'" y1="'+Y(g)+'" y2="'+Y(g)+'" stroke="#E5E7EB"/><text x="4" y="'+(Y(g)+4)+'" font-size="11" fill="#6B7280">'+g+'%</text>');
  const n=a[0].user;s+='<polyline fill="none" stroke="'+colr(n)+'" stroke-width="2.5" points="'+a.map(r=>X(r.ts)+","+Y(pc(r))).join(" ")+'"/>'+a.map(r=>'<circle cx="'+X(r.ts)+'" cy="'+Y(pc(r))+'" r="4" fill="'+colr(n)+'"/>').join("")+'</svg>';
  box.innerHTML=s}

const NOTOP=/^(true or false|fact or bluff.*|علوم|رياضيات|جغرافيا)$/i,PAL=["#4F46E5","#0EA5A4","#F59E0B","#DC2626","#7C3AED","#16A34A"];
const subOf=r=>subjOf(r.quiz)||"أخرى";
function prog(k,box){const s=st(k),rows=kr(k).sort((x,y)=>x.ts-y.ts);
  if(!rows.length){box.innerHTML='<div class="empty">لا توجد محاولات بعد</div>';return}
  const subs=[...new Set(rows.map(subOf))];if(s.psub&&subs.indexOf(s.psub)<0)s.psub="";
  if(s.psub)return psubv(k,box,rows,subs);
  let h='<div class="sec" style="margin-top:0"><b>المواد</b><span class="mut" style="font-size:13px">اضغط على المادة للتفاصيل</span></div><div class="cds">';
  subs.forEach((sb,i)=>{const a=rows.filter(r=>subOf(r)===sb),avg=Math.round(a.reduce((t,r)=>t+pc(r),0)/a.length);let tr='—',tc="#6B7280";
    if(a.length>=2){const last=pc(a[a.length-1]),prev=a.slice(0,-1).reduce((t,r)=>t+pc(r),0)/(a.length-1),df=last-prev;if(df>=5){tr="↑ يتحسّن";tc="#16A34A"}else if(df<=-5){tr="↓ يتراجع";tc="#DC2626"}else tr="→ ثابت"}
    h+='<button type="button" class="kc" data-act="psub" data-s="'+esc(sb)+'" style="border-top:4px solid '+PAL[i%6]+'"><div class="t"><b>'+esc(sb)+'</b></div><div class="n"><b>'+avg+'%</b> متوسط · '+a.length+' محاولة</div><div class="w" style="color:'+tc+';font-weight:700">'+tr+'</div></button>'});
  h+='</div>';
  const rt=kq(k).map(q=>{const a=rows.filter(r=>r.quiz===q.id);if(!a.length)return null;const l=a[a.length-1];return pc(l)<70&&a.length<q.max?{q,l,n:a.length}:null}).filter(Boolean);
  h+='<div class="sec"><b>يستحق إعادة</b></div>'+(rt.length?rt.map(x=>'<div class="lr"><div class="i"><b>'+esc(x.q.title)+'</b><span>'+esc(x.q.subject||"")+' · آخر نتيجة '+pc(x.l)+'% · بقي '+(x.q.max-x.n)+' محاولة</span></div></div>').join(""):'<div class="mut">لا يوجد</div>');
  h+='<div class="sec"><b>الدرجات عبر الوقت</b></div><div class="card" style="margin:0"><div id="chart"></div></div>';
  box.innerHTML=h;chartS(rows,subs)}
function psubv(k,box,rows,subs){const s=st(k),sb=s.psub,a=rows.filter(r=>subOf(r)===sb),avg=Math.round(a.reduce((t,r)=>t+pc(r),0)/a.length);
  let h='<button type="button" class="lk" data-act="pback" style="margin-bottom:10px">→ رجوع للملخص</button><h3 style="margin:0 0 4px">'+esc(sb)+'</h3><div class="mut" style="margin-bottom:12px">متوسط '+avg+'% · '+a.length+' محاولة</div>';
  h+='<div class="card" style="margin:0 0 14px"><div id="chart"></div></div>';
  const qs=[...new Set(a.map(r=>r.quiz))];
  h+='<div class="sec"><b>الاختبارات</b></div>'+qs.map(id=>{const z=a.filter(r=>r.quiz===id),l=z[z.length-1];return'<div class="lr"><div class="i"><b>'+esc(l.title||id)+'</b><span>'+z.length+' محاولة · الأفضل '+Math.max(...z.map(r=>pc(r)))+'%</span></div><span class="pill '+cls(pc(l))+'">'+pc(l)+'%</span></div>'}).join("");
  const T={};qs.forEach(id=>{const r=a.filter(x=>x.quiz===id).pop(),wr=new Set(r.wrong||[]);
    Object.keys(D.qtext).filter(q=>q.indexOf(id+"-")===0&&/^\d+$/.test(q.slice(id.length+1))).forEach(q=>{const m=String(D.qtext[q]).match(/^\s*\[([^\]]+)\]/);if(!m||NOTOP.test(m[1].trim()))return;
      const key=m[1].trim(),o=T[key]||(T[key]={t:key,n:0,w:0,z:r.title||id});o.n++;if(wr.has(q))o.w++})});
  const weak=Object.values(T).filter(o=>o.w>0).sort((x,y)=>y.w/y.n-x.w/x.n||y.w-x.w),WP=5,pages=Math.max(1,Math.ceil(weak.length/WP));if(s.wpg>pages)s.wpg=pages;if(!s.wpg)s.wpg=1;
  h+='<div class="sec"><b>مواضيع تحتاج مراجعة ('+weak.length+')</b></div>';
  h+=weak.length?weak.slice((s.wpg-1)*WP,s.wpg*WP).map(o=>'<div class="lr"><div class="i"><b style="direction:ltr">'+esc(o.t)+'</b><span>'+esc(o.z)+'</span></div><span class="pill '+(o.w/o.n>=.5?"r":"m")+'">أخطأ '+o.w+' من '+o.n+'</span></div>').join("")+pager(weak.length,s.wpg,WP,"wpg"):'<div class="okb">✅ لا أخطاء في آخر المحاولات</div>';
  box.innerHTML=h;chartS(rows.filter(r=>subOf(r)===sb),[sb],subs.indexOf(sb))}
function chartS(rows,subs,c0){c0=c0||0;const W=640,H=200,P=30,box=$("chart");
  if(rows.length<2){box.innerHTML='<div class="mut">يلزم محاولتان على الأقل</div>';return}
  const t0=rows[0].ts,span=Math.max(1,rows[rows.length-1].ts-t0),X=t=>P+(W-2*P)*((t-t0)/span),Y=p=>H-P-(H-2*P)*(p/100);
  let s='<svg viewBox="0 0 '+W+' '+H+'" class="cht">';
  [0,50,100].forEach(g=>s+='<line x1="'+P+'" x2="'+(W-P)+'" y1="'+Y(g)+'" y2="'+Y(g)+'" stroke="#E5E7EB"/><text x="4" y="'+(Y(g)+4)+'" font-size="11" fill="#6B7280">'+g+'%</text>');
  subs.forEach((sb,i)=>{const a=rows.filter(r=>subOf(r)===sb),c=PAL[(i+c0)%6];if(a.length>1)s+='<polyline fill="none" stroke="'+c+'" stroke-width="2.5" points="'+a.map(r=>X(r.ts)+","+Y(pc(r))).join(" ")+'"/>';s+=a.map(r=>'<circle cx="'+X(r.ts)+'" cy="'+Y(pc(r))+'" r="4" fill="'+c+'"/>').join("")});
  s+='</svg><div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:8px">'+subs.map((sb,i)=>'<span style="font-size:13px"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:'+PAL[(i+c0)%6]+'"></span> '+esc(sb)+'</span>').join("")+'</div>';
  box.innerHTML=s}
function csv(){const q=v=>'"'+String(v).replace(/"/g,'""')+'"';const rows=D.rows.filter(r=>r.total&&r.status!=="void"&&lc(r.user)!==lc(SELF)).sort((a,b)=>b.ts-a.ts);
  const l=[["الولد","الاختبار","الدرجة","من","النسبة","المدة بالثواني","التاريخ"].map(q).join(",")].concat(rows.map(r=>[cap(r.user),r.title,r.score,r.total,pc(r)+"%",r.seconds,new Date(r.ts).toISOString()].map(q).join(",")));
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["﻿"+l.join("\n")],{type:"text/csv"}));a.download="results.csv";a.click()}
async function act(b){const d=b.dataset,k=view.slice(2),a=d.act;
  if(a==="go")return go(d.v);
  if(a==="dday"){b.disabled=true;return loadDay(d.d||(DD&&DD.day)||"")}
  if(a==="cheer"){b.disabled=true;return loadDay(DD.day,{action:"cheer",user:d.u})}
  if(a==="rwd"){b.disabled=true;const ok=await loadDay(DD.day,{action:"reward",text:$("rwd").value});if(ok)alert("انحفظت الجائزة");return}
  if(a==="tab"){tab=d.t;return kidv($("main"))}
  if(a==="subj"){const s=st(k);s.subj=d.s;s.pg=1;return tabv(k)}
  if(a==="asub"){const s=st(k);s.asub=d.s;s.apg=1;return tabv(k)}
  if(a==="qpg"){st(k).pg=Number(d.n);return qlist(k)}
  if(a==="apg"){st(k).apg=Number(d.n);return alist(k)}
  if(a==="psub"){const s=st(k);s.psub=d.s;s.wpg=1;return tabv(k)}
  if(a==="pback"){st(k).psub="";return tabv(k)}
  if(a==="wpg"){st(k).wpg=Number(d.n);return tabv(k)}
  if(a==="rev")return openRev(d.ts,d.u,d.q);
  if(a==="refresh"){b.disabled=true;await load();return}
  if(a==="csv")return csv();
  if(a==="dec"){b.disabled=true;try{await API.get({action:"decide",key,ts:d.ts,user:d.u,ok:d.d})}catch(e){}return loadReqs()}
  if(a==="lock"){b.disabled=true;try{await API.get({action:"lock",key,quiz:d.q,on:d.on})}catch(e){}await loadReqs();return render()}
  const q=D.quizzes.find(x=>x.id===d.q);if(!q)return;
  if(a==="arch"){if(!confirm("أرشفة الاختبار؟\n\n"+q.title+"\n\nيختفي عن الأبناء وتبقى نتائجه محفوظة، وتقدر تستعيده من الإعدادات."))return;
    b.disabled=true;let r;try{r=await API.get({action:"archive",key,quiz:q.id,on:"1"})}catch(e){r=null}
    if(!r||!r.ok){alert("تعذّرت الأرشفة، حاول مرة أخرى");b.disabled=false;return}return load()}
  if(a==="unarch"){b.disabled=true;let r;try{r=await API.get({action:"archive",key,quiz:q.id,on:"0"})}catch(e){r=null}
    if(!r||!r.ok){alert("تعذّرت الاستعادة");b.disabled=false;return}return load()}
  if(a==="del"){if(!confirm("حذف الاختبار نهائيًا؟\n\n"+q.title+"\n\nسيُحذف معه كل أسئلته ونتائج المحاولات، ولا يمكن التراجع."))return;
    b.disabled=true;let r;try{r=await API.get({action:"delquiz",key,quiz:q.id})}catch(e){r=null}
    if(!r||!r.ok){alert("تعذّر الحذف، حاول مرة أخرى");b.disabled=false;return}return load()}}
$("main").onclick=e=>{const b=e.target.closest("[data-act]");if(b)act(b)};
$("nav").onclick=e=>{const b=e.target.closest("[data-act]");if(b)act(b)};
$("main").oninput=e=>{if(e.target.id==="qs"){const s=st(view.slice(2));s.q=e.target.value;s.pg=1;qlist(view.slice(2))}};
$("rvx").onclick=()=>{$("rvm").hidden=true};$("rvm").onclick=e=>{if(e.target.id==="rvm")$("rvm").hidden=true};
setInterval(()=>{if(key&&D&&!$("app").hidden)loadReqs()},15000);
async function enter(){key=$("code").value.trim();$("err").textContent="";
  try{const d=await API.get({action:"results",key});if(!d.ok){$("err").textContent="الرمز غير صحيح أو الدخول موقوف مؤقتًا";return}
    $("login").hidden=true;$("app").hidden=false;D=d;let q;try{q=await API.get({action:"reqs",key})}catch(e){q=null}if(q&&q.ok)R=q;render()}catch(e){$("err").textContent="تعذّر الاتصال"}}
$("go").onclick=enter;$("code").onkeydown=e=>{if(e.key==="Enter")enter()};
