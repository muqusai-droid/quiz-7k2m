/* نظام الإتقان: مجموعة النسخ <ولد>-<مادة>-final-<رقم> ثم b ثم c. النسخة التالية تفتح مباشرة بعد 100%، وبعد ساعة إن كانت الدرجة أقل. */
(function(){
const RX=/^(.+-final-\d+)([a-z]?)$/,HOUR=36e5,TS={},el=id=>document.getElementById(id);
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const t12=t=>new Date(t).toLocaleTimeString("en-US",{timeZone:"Asia/Riyadh",hour:"numeric",minute:"2-digit"});
let G=[];
/* كلمات توجيهية تحت كل اختبار */
function tip(Q,i,next,won){
  const sub=Q.subject||"this subject";
  if(full(Q))return "🏆 Perfect score! Your hard work paid off. You have mastered "+sub+"!"+(next?" Round "+(i+2)+" is open now. Can you do it again?":"");
  if(Q.used>=Q.max)return "";
  if(Q.wait)return "💪 Good effort! You are closer than you think. Make this hour count: open "+sub+", tap Review, and find out why each mistake happened. Then study those points until you can explain them yourself. Come back ready for 100%!";
  if(won)return "🌟 You got 100%! Round "+(i+1)+" is open right away, with all-new questions. Keep your focus and show that you can do it again!";
  if(i)return "🔥 Round "+(i+1)+" is here! You have worked on your weak points, so trust yourself and show what you know."+(next?" Reach 100% to master "+sub+", or come back stronger for a new test in 1 hour.":" This is the final round, so make it your best one!");
  return "🎯 Your goal is 100%! Stay calm, read every question twice, and check your answers before you finish."+(next?" Reach it and round 2 opens right away! If you miss it, don't worry: a new test opens 1 hour later, so you can learn from your mistakes and try again.":"")}
const full=Q=>(Q.atts||[]).some(a=>a.total&&a.score>=a.total);
const og=API.get.bind(API);
async function doneAt(p,Q){
  const a=(Q.atts||[])[Q.atts.length-1];if(!a)return null;const k=p.name+"|"+Q.id+"|"+a.a;
  if(TS[k])return TS[k];
  try{const r=await og({action:"review",name:p.name,code:p.code,quiz:Q.id,attempt:a.a});if(r&&r.ok&&Number(r.ts))return TS[k]=Number(r.ts)}catch(e){}
  return null}
async function chain(p,L){
  const by={},hide={},g=[];
  L.forEach(Q=>{const m=RX.exec(Q.id);if(m)(by[m[1]]=by[m[1]]||[]).push({v:m[2],Q:Q})});
  for(const k of Object.keys(by)){
    const a=by[k].sort((x,y)=>x.v<y.v?-1:1);let st=null,i=0,any=false;
    for(;i<a.length&&!st;i++){
      const Q=a[i].Q;
      const won=i>0&&full(a[i-1].Q); /* 100% في السابقة: بلا انتظار */
      if(i&&!won){const t=await doneAt(p,a[i-1].Q);
        if(!Q.used&&!t)Q.wait="New version opens 1 hour after your last try";
        else if(!Q.used&&Date.now()<t+HOUR)Q.wait="New version opens at "+t12(t+HOUR)}
      Q.tip=tip(Q,i,i<a.length-1&&!a[i+1].Q.used,won);
      if(full(Q))any=true;
      else if(Q.used<Q.max)st=Q.wait?["w",(i?"🔁 ":"🕓 ")+Q.wait]:Q.lock&&Q.req!=="approved"?["w","🔒 Locked"]:["n",won?"🌟 100%! Round "+(i+1)+" is open":i?"🔁 New version is ready":"▶️ Ready to start"];
    }
    if(!st)st=any?["ok","✅ Mastered"]:["d","🙋 Dad will check it with you"];
    a.slice(i).forEach(x=>hide[x.Q.id]=1);
    g.push({s:a[0].Q.subject||a[0].Q.title,st:st,ok:any});
  }
  return{g:g,L:L.filter(Q=>!hide[Q.id])}}
API.get=async function(p){
  const d=await og(p);
  if(p&&p.action==="login"&&d&&d.ok&&Array.isArray(d.quizzes)){const r=await chain(p,d.quizzes);d.quizzes=r.L;G=r.g}
  return d};
function html(){
  const n=G.filter(x=>x.ok).length;
  let h='<div id="wkc" style="margin:14px 0;padding:14px;border:1px solid rgba(127,127,127,.3);border-radius:14px"><div style="display:flex;justify-content:space-between"><b>🎯 Mastery</b><span>'+n+' of '+G.length+' mastered</span></div>';
  if(!G.length)return h+'<div style="margin-top:8px;opacity:.7">No subjects yet</div></div>';
  h+=G.map(x=>'<div style="display:flex;justify-content:space-between;gap:10px;margin-top:8px;padding:8px 12px;border-radius:10px;background:'+(x.st[0]==="ok"?"rgba(22,163,74,.15)":x.st[0]==="n"?"rgba(79,70,229,.12)":"rgba(127,127,127,.15)")+'"><b>'+E(x.s)+'</b><span>'+E(x.st[1])+'</span></div>').join("");
  return h+'<div style="margin-top:10px;font-size:14px;opacity:.8">Get 100% to master a subject, and the next round opens right away. Below 100%? Study your mistakes, and a new version opens after 1 hour.</div></div>'}
function run(){
  const p=el("pane-h");if(!p||el("wkc"))return;
  const mt=p.querySelector(".mt");if(mt){const s=mt.previousElementSibling;if(s&&s.classList.contains("sec"))s.remove();mt.remove()}
  const k=p.querySelector(".kh");if(k)k.insertAdjacentHTML("afterend",html())}
new MutationObserver(run).observe(el("menu"),{childList:true,subtree:true});
})();
