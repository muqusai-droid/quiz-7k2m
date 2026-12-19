(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let WK=null,stars="";
const today=()=>new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Riyadh"});
const hm=()=>new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Riyadh",hour:"2-digit",minute:"2-digit"});
const t12=s=>{const p=s.split(":").map(Number),h=p[0];return((h+11)%12+1)+":"+String(p[1]).padStart(2,"0")+(h>=12?" PM":" AM")};
const ent=id=>WK&&(WK.quizzes||[]).find(e=>e.id===id);
const first=Q=>(Q.atts||[]).find(a=>a.a===1);
const pct=a=>a&&a.total?a.score/a.total*100:null;
const U=()=>typeof user!=="undefined"&&user&&typeof list!=="undefined"?list:null;
const waiting=e=>e.day>today()||(e.day===today()&&hm()<e.opens);
const r1=x=>String(Math.round(x*10)/10);
function calc(){
  const L=U(),td=today(),closed=td>WK.final,T=WK.threshold;
  const rows=(WK.quizzes||[]).map(e=>({e:e,Q:L.find(q=>q.id===e.id)})).filter(x=>x.Q).map(x=>({e:x.e,p:pct(first(x.Q)),due:x.e.day<=td}));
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
  const c=calc(),L=U();
  const trk='background:rgba(127,127,127,.25)';
  let h='<div id="wkc" style="margin:14px 0;padding:14px;border:1px solid rgba(127,127,127,.3);border-radius:14px">';
  h+='<div style="display:flex;justify-content:space-between;align-items:center"><b>📌 Weekly balance</b>'+(stars?'<span title="Daily review stars" style="font-size:14px">⭐ '+esc(stars)+'</span>':'')+'</div>';
  if(!c.subs.length)return h+'<div style="margin-top:8px;opacity:.7">No assessments this week</div></div>';
  const col=c.bal>=c.T?"#16a34a":"#f59e0b";
  h+='<div style="font-size:30px;font-weight:700;margin-top:6px;color:'+col+'">'+r1(c.bal)+'%'+(c.closed||c.r===0?' <span style="font-size:14px;font-weight:500;opacity:.7">final</span>':'')+'</div>';
  h+='<div style="position:relative;height:12px;'+trk+';border-radius:8px;margin:10px 0"><div style="width:'+Math.max(0,Math.min(100,c.bal))+'%;height:100%;border-radius:8px;background:'+col+'"></div><div style="position:absolute;left:'+c.T+'%;top:-4px;bottom:-4px;width:2px;background:currentColor;opacity:.7"></div></div>';
  h+='<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">';
  c.subs.forEach(s=>{
    const t=s.done?esc(s.s)+' '+r1(s.avg):waiting(s.e)&&s.e.day===today()?esc(s.s)+' · '+t12(s.e.opens):esc(s.s)+' —';
    h+='<span style="padding:4px 10px;border-radius:999px;font-size:13px;'+(s.done?'background:rgba(22,163,74,.15)':trk)+'">'+t+'</span>'});
  for(let i=c.subs.length;i<c.N;i++)h+='<span style="padding:4px 10px;border-radius:999px;font-size:13px;opacity:.6;'+trk+'">Day ? —</span>';
  h+='</div><div style="margin-top:10px;font-size:14px">';
  if(c.closed||c.r===0)h+=c.ok?'<div style="font-size:16px;font-weight:600;color:#16a34a">🎁 Congratulations! Your average is '+r1(c.bal)+'% — your reward: the PC is unlocked for you tomorrow after school, God willing.</div><div dir="rtl" style="margin-top:6px;font-size:16px;font-weight:600;color:#16a34a">🎁 مبروك! معدلك '+r1(c.bal)+'% — هديتك: فتح لك البي سي بكرة إن شاء الله بعد المدرسة.</div>':'<div style="font-size:16px;font-weight:600;color:#d97706">📚 Your average is '+r1(c.bal)+'% (below '+c.T+'%). You will be re-tested tomorrow, God willing: ONE test covering all 4 subjects, 100 questions.</div><div dir="rtl" style="margin-top:6px;font-size:16px;font-weight:600;color:#d97706">📚 معدلك '+r1(c.bal)+'% (أقل من '+c.T+'%). راح يعاد عليك غدًا إن شاء الله اختبار الـ4 مواد كاملة: اختبار واحد من 100 سؤال.</div>';
  else if(c.need===null)h+='All done';
  else if(c.need<=0)h+='✅ You are safe — keep it up';
  else if(c.need>100)h+='⚠️ Even perfect scores will not reach '+c.T+'% now — a re-test tomorrow is likely';
  else h+='🎯 Need an average of <b>'+Math.ceil(c.need)+'+</b> on the remaining '+c.r+' to unlock PC';
  h+='</div>';
  (WK.quizzes||[]).map(e=>({e:e,Q:L.find(q=>q.id===e.id)})).filter(x=>x.Q&&x.Q.used>0&&x.Q.max-x.Q.used>0&&!waiting(x.e)).forEach(x=>{
    h+='<div style="margin-top:8px"><button type="button" class="sb2" data-retry="'+esc(x.Q.id)+'">Practice again: '+esc(x.e.subject)+' (not counted)</button></div>'});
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
    if(Q.wait&&!waiting(e)){}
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
function run(){try{dec();card()}catch(e){}}
fetch("week.json?x="+Date.now()).then(r=>r.json()).then(j=>{WK=j;run()}).catch(()=>{});
new MutationObserver(run).observe($("menu"),{childList:true,subtree:true});
})();
