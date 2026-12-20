/* نظام الإتقان: مجموعة النسخ <ولد>-<مادة>-final-<رقم> ثم b ثم c. النسخة التالية تظهر بعد ساعة من إنهاء السابقة بأقل من 100%. */
(function(){
const RX=/^(.+-final-\d+)([a-z]?)$/,HOUR=36e5,TS={},el=id=>document.getElementById(id);
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const t12=t=>new Date(t).toLocaleTimeString("en-US",{timeZone:"Asia/Riyadh",hour:"numeric",minute:"2-digit"});
let G=[];
/* كلمات توجيهية تحت كل اختبار */
function tip(Q,i,next){
  if(full(Q))return "🏆 100%! Amazing work. You mastered this subject!";
  if(Q.used>=Q.max)return "";
  if(Q.wait)return "💪 Not 100% yet, but you can do it! Use this hour well: open "+(Q.subject||"the subject")+", press Review, learn from every mistake, and study your weak points. Your new test is coming!";
  const again=next?" If you get less than 100%, you will take a new test after 1 hour.":"";
  return i?"🔥 Your new test is here! You studied your mistakes, now show what you learned. Go for 100%!"+again:"🎯 Aim for 100%!"+again+" Take your time, read every question carefully, and do your best!"}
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
    const a=by[k].sort((x,y)=>x.v<y.v?-1:1);let st=null,i=0;
    for(;i<a.length&&!st;i++){
      const Q=a[i].Q;
      if(i){const t=await doneAt(p,a[i-1].Q);
        if(!Q.used&&!t)Q.wait="New version opens 1 hour after your last try";
        else if(!Q.used&&Date.now()<t+HOUR)Q.wait="New version opens at "+t12(t+HOUR)}
      Q.tip=tip(Q,i,i<a.length-1);
      if(full(Q))st=["ok","✅ Mastered"];
      else if(Q.used<Q.max)st=Q.wait?["w",(i?"🔁 ":"🕓 ")+Q.wait]:Q.lock&&Q.req!=="approved"?["w","🔒 Locked"]:["n",i?"🔁 New version is ready":"▶️ Ready to start"];
    }
    if(!st)st=["d","🙋 Dad will check it with you"];
    a.slice(i).forEach(x=>hide[x.Q.id]=1);
    g.push({s:a[0].Q.subject||a[0].Q.title,st:st});
  }
  return{g:g,L:L.filter(Q=>!hide[Q.id])}}
API.get=async function(p){
  const d=await og(p);
  if(p&&p.action==="login"&&d&&d.ok&&Array.isArray(d.quizzes)){const r=await chain(p,d.quizzes);d.quizzes=r.L;G=r.g}
  return d};
function html(){
  const n=G.filter(x=>x.st[0]==="ok").length;
  let h='<div id="wkc" style="margin:14px 0;padding:14px;border:1px solid rgba(127,127,127,.3);border-radius:14px"><div style="display:flex;justify-content:space-between"><b>🎯 Mastery</b><span>'+n+' of '+G.length+' mastered</span></div>';
  if(!G.length)return h+'<div style="margin-top:8px;opacity:.7">No subjects yet</div></div>';
  h+=G.map(x=>'<div style="display:flex;justify-content:space-between;gap:10px;margin-top:8px;padding:8px 12px;border-radius:10px;background:'+(x.st[0]==="ok"?"rgba(22,163,74,.15)":x.st[0]==="n"?"rgba(79,70,229,.12)":"rgba(127,127,127,.15)")+'"><b>'+E(x.s)+'</b><span>'+E(x.st[1])+'</span></div>').join("");
  return h+'<div style="margin-top:10px;font-size:14px;opacity:.8">Get 100% to master a subject. Below 100%? Study your mistakes, and a new version opens after 1 hour.</div></div>'}
function run(){
  const p=el("pane-h");if(!p||el("wkc"))return;
  const mt=p.querySelector(".mt");if(mt){const s=mt.previousElementSibling;if(s&&s.classList.contains("sec"))s.remove();mt.remove()}
  const k=p.querySelector(".kh");if(k)k.insertAdjacentHTML("afterend",html())}
new MutationObserver(run).observe(el("menu"),{childList:true,subtree:true});
})();
