(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let WK=null;
const today=()=>new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Riyadh"});
const hm=()=>new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Riyadh",hour:"2-digit",minute:"2-digit"});
const t12=s=>{const p=s.split(":").map(Number),h=p[0];return((h+11)%12+1)+":"+String(p[1]).padStart(2,"0")+(h>=12?" PM":" AM")};
const ent=id=>WK&&(WK.quizzes||[]).find(e=>e.id===id);
const first=Q=>(Q.atts||[]).find(a=>a.a===1);
const pct=a=>a&&a.total?a.score/a.total*100:null;
const U=()=>typeof user!=="undefined"&&user&&typeof list!=="undefined"?list:null;
function calc(){
  const L=U(),td=today(),closed=td>WK.final;
  const rows=(WK.quizzes||[]).map(e=>({e:e,Q:L.find(q=>q.id===e.id)})).filter(x=>x.Q).map(x=>{
    const p=pct(first(x.Q)),due=x.e.day<=td;return{e:x.e,Q:x.Q,taken:p!==null,due:due,p:p===null&&closed&&due?0:p}});
  const by={};rows.forEach(r=>{if(r.p!==null)(by[r.e.subject]=by[r.e.subject]||[]).push(r.p)});
  const subs=Object.keys(by).map(s=>({s:s,avg:by[s].reduce((a,b)=>a+b,0)/by[s].length}));
  const pending=rows.filter(r=>r.due&&!r.taken&&!closed).length;
  const ready=rows.length>0&&td>=WK.final&&pending===0;
  const overall=subs.length?subs.reduce((a,b)=>a+b.avg,0)/subs.length:null;
  return{rows:rows,subs:subs,ready:ready,overall:overall,closed:closed}
}
function cardHTML(){
  const c=calc();
  let h='<div id="wkc" style="margin:12px 0;padding:12px;border:1px solid #e5e7eb;border-radius:12px"><b>📌 Weekly assessment</b>';
  if(!c.rows.length)return h+'<div style="margin-top:8px;opacity:.7">No assessments this week</div></div>';
  c.rows.forEach(r=>{
    let v;
    if(r.taken)v=Math.round(r.p*10)/10+"%";
    else if(r.p===0)v="Not taken (0)";
    else if(r.e.day===today()&&hm()<r.e.opens)v="Opens "+t12(r.e.opens);
    else if(r.e.day>today())v="Coming "+r.e.day;
    else v="Not taken yet";
    h+='<div style="display:flex;justify-content:space-between;margin-top:8px"><span>'+esc(r.e.subject)+' · '+esc(r.e.day)+'</span><b>'+v+'</b></div>'});
  h+='<div style="margin-top:10px;padding-top:8px;border-top:1px solid #e5e7eb">';
  if(!c.ready)h+='<span style="opacity:.75">Your overall appears after the last assessment of the week.</span>';
  else{
    const ov=Math.round(c.overall*10)/10,ok=c.overall>=WK.threshold,enough=c.subs.length>=WK.minSubjects;
    h+='<div>Overall: <b>'+ov+'%</b></div><div style="margin-top:6px">'+
      (ok&&enough?'🎮 PC time is unlocked!':ok?'⏳ Dad will decide about the reward':'📚 Thursday retakes are coming — review your weak topics')+'</div>'}
  return h+'</div></div>'
}
function dec(){
  const L=U();if(!L||!WK)return;
  document.querySelectorAll("#menu .qr:not([data-wk])").forEach(w=>{
    w.setAttribute("data-wk","1");
    const t=w.querySelector(".i b");if(!t)return;
    const Q=L.find(q=>q.title===t.textContent),e=Q&&ent(Q.id);if(!e)return;
    const left=Q.max-Q.used,st=w.querySelector(".st"),sp=w.querySelector(".i span");
    if(sp)sp.textContent+=" · 📌 Assessment: first attempt counts";
    if(Q.lock&&Q.req!=="approved"&&left>0){
      if(st){st.className="st l";st.textContent=(e.day===today()&&hm()<e.opens)?"🕕 Opens today at "+t12(e.opens)+" — study until then":"🔒 Opening soon"}
      w.querySelectorAll("button.sb2:not(.g)").forEach(b=>b.remove())}
    w.querySelectorAll("button.sb2.g").forEach(b=>{const m=b.textContent.match(/Review (\d+)/);if(m)b.textContent+=m[1]==="1"?" · counted":" · not counted"});
    w.querySelectorAll("button.sb2:not(.g)").forEach(b=>{if(b.textContent==="Retry")b.textContent="Practice again (not counted)"})
  })
}
function card(){
  const L=U(),p=$("pane-h");if(!L||!WK||!p||$("wkc"))return;
  const k=p.querySelector(".kh");if(k)k.insertAdjacentHTML("afterend",cardHTML())
}
function run(){try{dec();card()}catch(e){}}
fetch("week.json?x="+Date.now()).then(r=>r.json()).then(j=>{WK=j;run()}).catch(()=>{});
new MutationObserver(run).observe($("menu"),{childList:true,subtree:true});
})();
