/* نظام الإتقان: مجموعة النسخ <ولد>-<مادة>-final-<رقم> ثم b ثم c. النسخة التالية تفتح فور إنهاء السابقة مهما كانت الدرجة (بلا فاصل، بطلب الأب 2026-12-21). */
(function(){
const RX=/^(.+-final-\d+)([a-z]?)$/;
/* كلمات توجيهية تحت كل اختبار */
function tip(Q,i,next,won){
  const sub=Q.subject||"this subject";
  if(full(Q))return "🏆 Perfect score! Your hard work paid off. You have mastered "+sub+"!"+(next?" Round "+(i+2)+" is open now. Can you do it again?":"");
  if(Q.used>=Q.max)return "";
  if(Q.wait)return "";
  if(won)return "🌟 You got 100%! Round "+(i+1)+" is open right away, with all-new questions. Keep your focus and show that you can do it again!";
  if(i)return "🔥 Round "+(i+1)+" is here! You have worked on your weak points, so trust yourself and show what you know."+(next?" Reach 100% to master "+sub+", or try again with a new test.":" This is the final round, so make it your best one!");
  return "🎯 Your goal is 100%! Stay calm, read every question twice, and check your answers before you finish."+(next?" If you miss it, don't worry: round 2 opens as soon as you finish, so fix your mistakes and try again.":"")}
const full=Q=>(Q.atts||[]).some(a=>a.total&&a.score>=a.total);
const og=API.get.bind(API);
async function chain(p,L){
  const by={},hide={},g=[];
  L.forEach(Q=>{const m=RX.exec(Q.id);if(m)(by[m[1]]=by[m[1]]||[]).push({v:m[2],Q:Q})});
  for(const k of Object.keys(by)){
    const a=by[k].sort((x,y)=>x.v<y.v?-1:1);let st=null,i=0,any=false;
    for(;i<a.length&&!st;i++){
      const Q=a[i].Q;
      const won=i>0&&full(a[i-1].Q); /* 100% في السابقة */
      Q.round=i+1;Q.fix=i>0&&!won&&!Q.used; /* خطوات تصحيح الأخطاء تظهر مع الجولة التالية */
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
  if(p&&p.action==="login"&&d&&d.ok&&Array.isArray(d.quizzes)){const r=await chain(p,d.quizzes);d.quizzes=r.L;API.mastery=r.g}
  return d};
})();
