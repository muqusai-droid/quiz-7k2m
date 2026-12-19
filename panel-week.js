(function(){
let RAW=null,WK=null;
fetch("week.json?x="+Date.now()).then(r=>r.json()).then(j=>{RAW=j;if(typeof D!=="undefined"&&D&&!$("app").hidden)render()}).catch(()=>{});
const today=()=>new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Riyadh"});
/* يتجدد الأسبوع السبت 12:00 ظهرًا بتوقيت الرياض. الاختبارات السبت-الأربعاء، والنتيجة من الخميس حتى ظهر السبت */
const addD=(d,n)=>new Date(Date.parse(d)+n*864e5).toISOString().slice(0,10);
const cur=j=>{const t=new Date(Date.now()-432e5).toLocaleDateString("en-CA",{timeZone:"Asia/Riyadh"}),w=addD(t,-((new Date(t).getUTCDay()+1)%7));return Object.assign({},j,{week:w,final:addD(w,4),quizzes:(j.quizzes||[]).filter(e=>e.day>=w&&e.day<=addD(w,6))})};
const oNav=nav,oRender=render;
nav=function(){oNav();const n=$("nav"),h=n.innerHTML,mark='<div class="grp">الأبناء</div>';
  n.innerHTML=h.replace(mark,nb("week","📌","التقييم الأسبوعي")+mark)};
render=function(){if(view==="week"){nav();weekv($("main"))}else oRender()};
function calc(boy){
  const td=today(),T=WK.threshold;
  const rows=WK.quizzes.filter(e=>e.boy===boy).map(e=>{
    const all=D.rows.filter(r=>r.status!=="void"&&r.total&&r.quiz===e.id&&lc(r.user)===boy).sort((a,b)=>a.attempt-b.attempt);
    const f=all.find(r=>Number(r.attempt)===1),due=e.day<=td;
    return{e:e,all:all,p:f?f.score/f.total*100:null,taken:!!f,due:due,title:(D.quizzes.find(q=>q.id===e.id)||{}).title||e.id}});
  /* النتيجة تصدر فور إنهاء أول محاولة لاختبار الأربعاء، وإلا فمنتصف ليل الأربعاء */
  const we=rows.filter(r=>r.e.day===WK.final),closed=td>WK.final||(we.length>0&&we.every(r=>r.p!==null));
  const by={};rows.forEach(r=>{const s=by[r.e.subject]=by[r.e.subject]||{s:r.e.subject,v:[]};
    if(r.p!==null)s.v.push(r.p);else if(closed&&r.due)s.v.push(0)});
  const subs=Object.values(by).map(s=>({s:s.s,done:s.v.length>0,avg:s.v.length?s.v.reduce((a,b)=>a+b,0)/s.v.length:null}));
  const N=closed?subs.length:Math.max(WK.slots||4,subs.length);
  const taken=subs.filter(s=>s.done),sumT=taken.reduce((a,s)=>a+s.avg,0),r=N-taken.length;
  const bal=N?(sumT+100*r)/N:null;
  return{rows:rows,subs:subs,N:N,bal:bal,r:r,closed:closed,ok:bal!==null&&bal>=T&&subs.length>=WK.minSubjects}
}
const r1=x=>(Math.round(x*10)/10)+"%";
function weekv(m){
  if(RAW)WK=cur(RAW);
  if(!WK){m.innerHTML='<h2>التقييم الأسبوعي</h2><div class="empty">جارٍ التحميل...</div>';return}
  let h='<h2>التقييم الأسبوعي</h2><div class="pt">الأسبوع من '+esc(WK.week)+' · '+(WK.slots||4)+' مواد · النتيجة بعد اختبار الأربعاء '+esc(WK.final)+' أو 12 منتصف الليل إن لم يختبره · الجائزة من '+WK.threshold+'% بمادتين على الأقل · تُحسب المحاولة الأولى فقط</div>';
  kids().forEach(k=>{
    const c=calc(k);
    h+='<div class="sec"><b>'+avc(k)+' '+esc(cap(k))+'</b></div>';
    if(!c.rows.length){h+='<div class="empty">لم يُختبر هذا الأسبوع — لا جائزة ولا خميس</div>';return}
    c.rows.forEach(r=>{
      h+='<div class="lr"><div class="i"><b>'+esc(r.title)+'</b><span>'+esc(r.e.subject)+' · '+esc(r.e.day)+' · يفتح '+esc(r.e.opens)+'</span></div><span class="pill '+(r.p===null?"m":cls(Math.round(r.p)))+'">'+(r.p===null?(r.due?(c.closed?"0% (لم يختبر)":"لم يختبر بعد"):"قادم"):r1(r.p))+'</span></div>';
      r.all.forEach(a=>{h+='<div class="mut" style="margin:-4px 0 8px;padding-inline-start:14px">المحاولة '+a.attempt+': '+a.score+'/'+a.total+' — '+(Number(a.attempt)===1?'<b>محتسبة</b>':'غير محتسبة')+'</div>'})});
    c.subs.forEach(s=>{h+='<div style="display:flex;justify-content:space-between;padding:4px 0"><span>'+esc(s.s)+'</span><b>'+(s.done?r1(s.avg):'100% (لم يُختبر)')+'</b></div>'});
    if(!c.closed&&c.N>c.subs.length)h+='<div class="mut" style="padding:4px 0">+ '+(c.N-c.subs.length)+' مادة لم تُحدَّد بعد (محسوبة 100%)</div>';
    h+='<div class="'+(c.closed?(c.ok?"okb":"alert"):"empty")+'" style="margin-top:8px"><b>رصيد الأسبوع'+(c.closed?' (نهائي)':'')+': '+r1(c.bal)+'</b><br>'+
      (!c.closed?'يبدأ 100% وينقص مع كل اختبار، وتصدر النتيجة بعد اختبار الأربعاء':c.ok?'🎮 الجائزة مفتوحة تلقائيًا (PC)':c.bal>=WK.threshold?'⚠️ تجاوز '+WK.threshold+' لكن بمادة واحدة فقط: القرار لك':'📚 أقل من '+WK.threshold+': اختبارات الخميس للمواد المقيّمة فقط')+'</div>'
  });
  m.innerHTML=h}
})();
