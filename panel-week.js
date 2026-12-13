(function(){
let WK=null;
fetch("week.json?x="+Date.now()).then(r=>r.json()).then(j=>{WK=j;if(typeof D!=="undefined"&&D&&!$("app").hidden)render()}).catch(()=>{});
const today=()=>new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Riyadh"});
const oNav=nav,oRender=render;
nav=function(){oNav();const n=$("nav"),h=n.innerHTML,mark='<div class="grp">الأبناء</div>';
  n.innerHTML=h.replace(mark,nb("week","📌","التقييم الأسبوعي")+mark)};
render=function(){if(view==="week"){nav();weekv($("main"))}else oRender()};
function calc(boy){
  const td=today(),closed=td>WK.final;
  const es=WK.quizzes.filter(e=>e.boy===boy);
  const rows=es.map(e=>{
    const all=D.rows.filter(r=>r.status!=="void"&&r.total&&r.quiz===e.id&&lc(r.user)===boy).sort((a,b)=>a.attempt-b.attempt);
    const f=all.find(r=>Number(r.attempt)===1),p=f?f.score/f.total*100:null,due=e.day<=td;
    return{e:e,all:all,p:p===null&&closed&&due?0:p,taken:!!f,due:due,title:(D.quizzes.find(q=>q.id===e.id)||{}).title||e.id}});
  const by={};rows.forEach(r=>{if(r.p!==null)(by[r.e.subject]=by[r.e.subject]||[]).push(r.p)});
  const subs=Object.keys(by).map(s=>({s:s,avg:by[s].reduce((a,b)=>a+b,0)/by[s].length}));
  const pending=rows.filter(r=>r.due&&!r.taken&&!closed).length;
  const overall=subs.length?subs.reduce((a,b)=>a+b.avg,0)/subs.length:null;
  return{rows:rows,subs:subs,overall:overall,ready:rows.length>0&&td>=WK.final&&pending===0,pending:pending,closed:closed}
}
const r1=x=>(Math.round(x*10)/10)+"%";
function weekv(m){
  if(!WK){m.innerHTML='<h2>التقييم الأسبوعي</h2><div class="empty">جارٍ التحميل...</div>';return}
  let h='<h2>التقييم الأسبوعي</h2><div class="pt">الأسبوع من '+esc(WK.week)+' · الإغلاق '+esc(WK.final)+' · الجائزة من '+WK.threshold+'% بمادتين على الأقل · تُحسب المحاولة الأولى فقط</div>';
  kids().forEach(k=>{
    const c=calc(k);
    h+='<div class="sec"><b>'+avc(k)+' '+esc(cap(k))+'</b></div>';
    if(!c.rows.length){h+='<div class="empty">لم يُختبر هذا الأسبوع — لا جائزة ولا خميس</div>';return}
    c.rows.forEach(r=>{
      h+='<div class="lr"><div class="i"><b>'+esc(r.title)+'</b><span>'+esc(r.e.subject)+' · '+esc(r.e.day)+' · يفتح '+esc(r.e.opens)+'</span></div><span class="pill '+(r.p===null?"m":cls(Math.round(r.p)))+'">'+(r.p===null?(r.due?"لم يختبر بعد":"قادم"):(r.taken?r1(r.p):"0% (لم يختبر)"))+'</span></div>';
      r.all.forEach(a=>{h+='<div class="mut" style="margin:-4px 0 8px;padding-inline-start:14px">المحاولة '+a.attempt+': '+a.score+'/'+a.total+' — '+(Number(a.attempt)===1?'<b>محتسبة</b>':'غير محتسبة')+'</div>'})});
    c.subs.forEach(s=>{h+='<div class="kv" style="display:flex;justify-content:space-between;padding:4px 0"><span>معدل '+esc(s.s)+'</span><b>'+r1(s.avg)+'</b></div>'});
    if(c.overall!==null){
      const ok=c.overall>=WK.threshold,enough=c.subs.length>=WK.minSubjects;
      h+='<div class="'+(c.ready?(ok&&enough?"okb":"alert"):"empty")+'" style="margin-top:8px"><b>الأوفرول'+(c.ready?'':' (مؤقت)')+': '+r1(c.overall)+'</b><br>'+
        (!c.ready?'ينتظر انتهاء الأسبوع ('+c.pending+' اختبار معلّق)':ok&&enough?'🎮 الجائزة مفتوحة تلقائيًا (PC)':ok?'⚠️ تجاوز '+WK.threshold+' لكن بمادة واحدة فقط: القرار لك':'📚 أقل من '+WK.threshold+': اختبارات الخميس للمواد المقيّمة فقط')+'</div>'}
  });
  m.innerHTML=h}
})();
