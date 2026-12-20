/* لوحة الأب: حالة الإتقان لكل ولد ومادة. 100% = أتقن */
(function(){
const RX=/^(.+-final-\d+)([a-z]?)$/,oNav=nav,oRender=render;
const tm=t=>new Date(t).toLocaleString("ar-SA-u-ca-gregory-nu-latn",{timeZone:"Asia/Riyadh",weekday:"short",hour:"numeric",minute:"2-digit"});
nav=function(){oNav();const n=$("nav"),mark='<div class="grp">الأبناء</div>';n.innerHTML=n.innerHTML.replace(mark,nb("mastery","🎯","الإتقان")+mark)};
render=function(){if(view==="mastery"){nav();show($("main"))}else oRender()};
function show(m){
  let h='<h2>الإتقان</h2><div class="pt">المطلوب 100%. إذا حققها تفتح له النسخة التالية مباشرة، وإذا نقص تفتح بعد ساعة من إنهاء السابقة</div>';
  kids().forEach(k=>{
    h+='<div class="sec"><b>'+avc(k)+' '+esc(cap(k))+'</b></div>';const by={};
    D.quizzes.filter(q=>String(q.open).toUpperCase()!=="N"&&(q.users||[]).some(u=>lc(u)===k)).forEach(q=>{const x=RX.exec(q.id);if(x)(by[x[1]]=by[x[1]]||[]).push({v:x[2],q:q})});
    const K=Object.keys(by);if(!K.length){h+='<div class="empty">لا توجد مواد بعد</div>';return}
    K.forEach(g=>{
      const a=by[g].sort((x,y)=>x.v<y.v?-1:1),R=[];
      a.forEach((x,i)=>D.rows.filter(r=>r.status!=="void"&&r.total&&r.quiz===x.q.id&&lc(r.user)===k).sort((p,q)=>p.ts-q.ts).forEach(r=>R.push({n:i+1,r:r})));
      const ok=R.some(x=>x.r.score>=x.r.total),last=a[a.length-1].q,out=R.filter(x=>x.r.quiz===last.id).length>=(last.max||1);
      const s=ok?["g","أتقن"]:out?["r","انتهت النسخ ولم يتقن"]:R.length?["m","باقي له"]:String(a[0].q.open).toUpperCase()==="L"?["m","مقفل"]:["m","لم يبدأ"];
      h+='<div class="lr"><div class="i"><b>'+esc(a[0].q.subject||a[0].q.title)+'</b><span>'+(a.length===1?"نسخة واحدة":a.length===2?"نسختان":a.length+" نسخ")+'</span></div><span class="pill '+s[0]+'">'+s[1]+'</span></div>';
      R.forEach(x=>{h+='<div class="mut" style="margin:-4px 0 8px;padding-inline-start:14px">النسخة '+x.n+': '+x.r.score+'/'+x.r.total+' · '+esc(tm(x.r.ts))+'</div>'})})});
  m.innerHTML=h}
})();
