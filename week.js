(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let RAW=null,WK=null,stars="";
const today=()=>new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Riyadh"});
/* يتجدد الأسبوع السبت 12:00 ظهرًا بتوقيت الرياض. الاختبارات السبت-الأربعاء، والنتيجة من الخميس حتى ظهر السبت */
const addD=(d,n)=>new Date(Date.parse(d)+n*864e5).toISOString().slice(0,10);
const cur=j=>{const t=new Date(Date.now()-432e5).toLocaleDateString("en-CA",{timeZone:"Asia/Riyadh"}),w=addD(t,-((new Date(t).getUTCDay()+1)%7));return Object.assign({},j,{week:w,final:addD(w,4),quizzes:(j.quizzes||[]).filter(e=>e.day>=w&&e.day<=addD(w,6))})};
const hm=()=>new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Riyadh",hour:"2-digit",minute:"2-digit"});
const t12=s=>{const p=s.split(":").map(Number),h=p[0];return((h+11)%12+1)+":"+String(p[1]).padStart(2,"0")+(h>=12?" PM":" AM")};
const ent=id=>WK&&(WK.quizzes||[]).find(e=>e.id===id);
const first=Q=>(Q.atts||[]).find(a=>a.a===1);
const pct=a=>a&&a.total?a.score/a.total*100:null;
const U=()=>typeof user!=="undefined"&&user&&typeof list!=="undefined"?list:null;
const waiting=e=>e.day>today()||(e.day===today()&&hm()<e.opens);
const r1=x=>String(Math.round(x*10)/10);
function calc(){
  const L=U(),td=today(),T=WK.threshold;
  const rows=(WK.quizzes||[]).map(e=>({e:e,Q:L.find(q=>q.id===e.id)})).filter(x=>x.Q).map(x=>({e:x.e,p:pct(first(x.Q)),due:x.e.day<=td}));
  /* النتيجة تصدر فور إنهاء أول محاولة لاختبار الأربعاء، وإلا فمنتصف ليل الأربعاء */
  const we=rows.filter(r=>r.e.day===WK.final),closed=td>WK.final||(we.length>0&&we.every(r=>r.p!==null));
  const by={};rows.forEach(r=>{const s=by[r.e.subject]=by[r.e.subject]||{s:r.e.subject,v:[],e:r.e};
    if(r.p!==null)s.v.push(r.p);else if(closed&&r.due)s.v.push(0)});
  const subs=Object.values(by).map(s=>({s:s.s,e:s.e,done:s.v.length>0,avg:s.v.length?s.v.reduce((a,b)=>a+b,0)/s.v.length:null}));
  const N=closed?subs.length:Math.max(WK.slots||4,subs.length);
  const taken=subs.filter(s=>s.done),sumT=taken.reduce((a,s)=>a+s.avg,0),r=N-taken.length;
  const bal=N?(sumT+100*r)/N:null;
  const need=r>0?(T*N-sumT)/r:null;
  return{subs:subs,N:N,bal:bal,r:r,need:need,closed:closed,ok:bal!==null&&bal>=T&&subs.length>=WK.minSubjects,T:T}
}
function cardHTML(){
  const c=calc(),L=U(),end=c.closed,n=c.subs.filter(s=>s.done).length;
  const chip=(t,ok)=>'<span style="padding:3px 10px;border-radius:999px;font-size:13px;background:'+(ok?'rgba(22,163,74,.15)':'rgba(127,127,127,.18)')+'">'+t+'</span>';
  const col=c.bal>=c.T?"#16a34a":"#d97706";
  let h='<div id="wkc" style="margin:14px 0;padding:14px;border:1px solid rgba(127,127,127,.3);border-radius:14px">';
  h+='<div style="display:flex;justify-content:space-between;align-items:center"><b>📌 Weekly balance</b>'+(stars?'<span title="Daily review stars" style="font-size:14px">⭐ '+esc(stars)+'</span>':'')+'</div>';
  if(!c.subs.length)return h+'<div style="margin-top:8px;opacity:.7">'+(c.closed?'No quizzes this week':'New week — no quizzes yet')+'</div></div>';
  if(n||c.closed)h+='<div style="font-size:28px;font-weight:700;margin-top:4px;color:'+col+'">'+r1(c.bal)+'%'+(end?' <span style="font-size:13px;font-weight:500;opacity:.7">final</span>':'')+'</div>'+
    '<div style="height:8px;background:rgba(127,127,127,.25);border-radius:8px;margin:6px 0 10px"><div style="width:'+Math.max(0,Math.min(100,c.bal))+'%;height:100%;border-radius:8px;background:'+col+'"></div></div>';
  h+='<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'+c.subs.map(s=>s.done?chip(esc(s.s)+' '+r1(s.avg),true):chip(esc(s.s)+(waiting(s.e)&&s.e.day===today()?' · '+t12(s.e.opens):s.e.day>today()?' · '+new Date(s.e.day).toLocaleDateString("en-US",{weekday:"short",timeZone:"UTC"}):' —'))).join("")+'</div>';
  const m=end?(c.ok?['🎁 Passed! The PC is unlocked for you','#16a34a']:c.bal>=c.T?['📚 Only one subject this week — Dad will decide','#d97706']:['📚 Not passed (below '+c.T+'%) — a full re-test is next, God willing','#d97706']):
    n===0?['🎯 '+c.T+'%+ unlocks the PC']:c.need===null?['✅ All done — result at the end of Wednesday']:c.need<=0?['✅ You are safe — keep it up']:c.need>100?['⚠️ '+c.T+'% is out of reach now — keep trying']:['🎯 Need '+Math.ceil(c.need)+'%+ on the rest to unlock the PC'];
  h+='<div style="margin-top:10px;font-size:14px'+(m[1]?';font-weight:600;color:'+m[1]:'')+'">'+m[0]+'</div>';
  const pr=(WK.quizzes||[]).map(e=>({e:e,Q:L.find(q=>q.id===e.id)})).filter(x=>x.Q&&x.Q.used>0&&x.Q.max-x.Q.used>0&&!waiting(x.e)&&!x.Q.wait);
  if(pr.length)h+='<details style="margin-top:8px;font-size:14px"><summary style="cursor:pointer;opacity:.8">Practice again (not counted)</summary><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">'+pr.map(x=>'<button type="button" class="sb2 g" data-retry="'+esc(x.Q.id)+'">'+esc(x.e.subject)+'</button>').join("")+'</div></details>';
  return h+'</div>'
}
function dec(){
  const L=U();if(!L||!WK)return;
  document.querySelectorAll("#menu .qr:not([data-wk])").forEach(w=>{
    w.setAttribute("data-wk","1");
    const t=w.querySelector(".i b");if(!t)return;
    const Q=L.find(q=>q.title===t.textContent),e=Q&&ent(Q.id);if(!e)return;
    const st=w.querySelector(".st"),sp=w.querySelector(".i span"),inList=!!w.closest("#list");
    if(sp)sp.textContent+=" · 📌 Assessment: first attempt counts";
    if(Q.wait){}
    else if(waiting(e)){
      if(st){st.className="st l";st.textContent="🕕 Opens "+(e.day===today()?"today":e.day)+" at "+t12(e.opens)+" — study until then"}
      w.querySelectorAll("button.sb2:not(.g)").forEach(b=>b.remove())}
    else if(inList){
      if(st){st.className="st l";st.textContent="📌 Assessment — start it from the Home page"}
      w.querySelectorAll("button.sb2:not(.g)").forEach(b=>b.remove())}
    w.querySelectorAll("button.sb2.g").forEach(b=>{const m=b.textContent.match(/Review (\d+)/);if(m)b.textContent+=m[1]==="1"?" · counted":" · not counted"});
    w.querySelectorAll("button.sb2:not(.g)").forEach(b=>{if(b.textContent==="Retry")b.textContent="Practice again (not counted)"})
  })
}
function card(){
  const L=U(),p=$("pane-h");if(!L||!WK||!p)return;
  const mt=p.querySelector(".mt");
  if(mt){const b=mt.querySelector("div b");if(b&&/\d/.test(b.textContent))stars=b.textContent.trim();
    const pv=mt.previousElementSibling;if(pv&&pv.classList.contains("sec"))pv.remove();mt.remove();
    const old=$("wkc");if(old)old.remove()}
  if($("wkc"))return;
  const k=p.querySelector(".kh");if(k){k.insertAdjacentHTML("afterend",cardHTML());
    document.querySelectorAll("#wkc [data-retry]").forEach(b=>b.onclick=()=>start(b.dataset.retry))}
}
function run(){try{if(RAW)WK=cur(RAW);dec();card()}catch(e){}}
fetch("week.json?x="+Date.now()).then(r=>r.json()).then(j=>{RAW=j;run()}).catch(()=>{});
new MutationObserver(run).observe($("menu"),{childList:true,subtree:true});
})();
