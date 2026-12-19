(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const today=()=>new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Riyadh"});
const hm=()=>new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Riyadh",hour:"2-digit",minute:"2-digit"});
const t12=s=>{const p=s.split(":").map(Number),h=p[0];return((h+11)%12+1)+":"+String(p[1]).padStart(2,"0")+(h>=12?" PM":" AM")};
let CF=null,ALL=[];
const cfp=fetch("final.json?x="+Date.now()).then(r=>r.json()).then(j=>{CF=j}).catch(()=>{});
const isOpen=()=>!!CF&&(today()>CF.day||(today()===CF.day&&hm()>=CF.opens));
const mine=()=>CF&&typeof user!=="undefined"&&user&&String(user).toLowerCase()===CF.boy;
/* the four parts are hidden from every normal list; they are started only from the Comprehensive Test card */
const og=API.get.bind(API);
API.get=function(p){
  return cfp.then(()=>og(p)).then(d=>{
    if(CF&&p&&p.action==="login"&&d&&d.ok&&Array.isArray(d.quizzes)){
      const ids=CF.parts.map(x=>x.id);
      ALL=d.quizzes.filter(q=>ids.indexOf(q.id)>=0);
      const pl=$("play");
      if(!pl||pl.hidden)d.quizzes=d.quizzes.filter(q=>ids.indexOf(q.id)<0);
    }
    return d;
  });
};
const pctOf=Q=>{
  if(!Q||!(Q.used>0))return null;
  const a=(Q.atts||[]).find(x=>x.a===1);
  if(a&&a.total)return Math.round(a.score/a.total*100);
  return Q.n?Math.round(Q.best/Q.n*100):0;
};
function html(){
  const T=CF.threshold||90;
  const parts=CF.parts.map((pt,i)=>{const Q=ALL.find(q=>q.id===pt.id);return{pt:pt,i:i,Q:Q,p:pctOf(Q)}});
  const nxt=parts.findIndex(x=>x.p===null);
  let h='<div id="fin" style="margin:14px 0;padding:14px;border:2px solid #4F46E5;border-radius:14px">';
  h+='<div style="font-size:17px"><b>🏁 Comprehensive Test</b></div>';
  h+='<div style="margin-top:4px;font-size:14px;opacity:.85">4 parts · 25 questions each · 100 questions in total. You need <b>'+T+'%+</b> in every part.</div>';
  if(!isOpen()){
    const d=CF.day===today()?"today":CF.day;
    h+='<div style="margin-top:10px;font-size:15px">🕔 Opens <b>'+esc(d)+' at '+t12(CF.opens)+'</b>. Study all four subjects until then:</div>';
    h+='<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'+parts.map(x=>'<span style="padding:4px 10px;border-radius:999px;font-size:13px;background:rgba(127,127,127,.25)">Part '+(x.i+1)+' · '+esc(x.pt.subject)+'</span>').join("")+'</div>';
    return h+'</div>';
  }
  h+='<div style="margin-top:10px;display:flex;flex-direction:column;gap:8px">';
  parts.forEach(x=>{
    if(x.p!==null){
      const ok=x.p>=T;
      h+='<div style="padding:8px 12px;border-radius:10px;background:'+(ok?'rgba(22,163,74,.15)':'rgba(245,158,11,.18)')+'">✅ <b>Part '+(x.i+1)+' · '+esc(x.pt.subject)+'</b> — '+x.p+'% '+(ok?'· 90+ ✔':'· below '+T+'%')+'</div>';
    }else if(x.i===nxt){
      h+='<div style="padding:12px;border-radius:12px;background:rgba(79,70,229,.12)">';
      if(x.i>0){
        h+='<div style="font-size:15px">☕ <b>Break time!</b> Part '+x.i+' is finished. Stand up, drink some water, do anything you like. There is no timer.</div>';
        h+='<div dir="rtl" style="margin-top:4px;font-size:15px">☕ <b>استراحة!</b> انتهى الجزء '+x.i+'. قم واشرب ماء وسوّ أي شي تبغاه، وما فيه وقت محدد.</div>';
      }else{
        h+='<div style="font-size:15px">📝 Ready? Take a deep breath and press the button when you want to begin.</div>';
        h+='<div dir="rtl" style="margin-top:4px;font-size:15px">📝 جاهز؟ اضغط الزر متى ما بغيت تبدأ.</div>';
      }
      h+='<div style="margin-top:8px;font-size:14px;opacity:.85">When you are ready, press to start <b>Part '+(x.i+1)+' — '+esc(x.pt.subject)+'</b> (25 questions).</div>';
      h+='<div style="margin-top:8px"><button type="button" class="sb2" data-fin="'+esc(x.pt.id)+'">Start Part '+(x.i+1)+' — '+esc(x.pt.subject)+'</button></div></div>';
    }else{
      h+='<div style="padding:8px 12px;border-radius:10px;opacity:.6;background:rgba(127,127,127,.2)">🔒 Part '+(x.i+1)+' · '+esc(x.pt.subject)+' — after Part '+x.i+'</div>';
    }
  });
  h+='</div>';
  if(nxt<0){
    const low=parts.filter(x=>x.p<T);
    if(!low.length)h+='<div style="margin-top:12px;font-size:16px;font-weight:600;color:#16a34a">🎮 Congratulations! You scored '+T+'%+ in all four parts — PC time is unlocked!</div><div dir="rtl" style="margin-top:4px;font-size:16px;font-weight:600;color:#16a34a">🎮 مبروك! جبت '+T+'% وأكثر في الأجزاء الأربعة — انفتح لك البي سي!</div>';
    else h+='<div style="margin-top:12px;font-size:15px;font-weight:600;color:#d97706">📚 Below '+T+'% in: '+low.map(x=>esc(x.pt.subject)+' '+x.p+'%').join(", ")+'. Dad will decide the next step.</div>';
  }
  return h+'</div>';
}
function card(){
  try{
    if(!mine())return;
    /* بعد انتهاء أسبوع الاختبار الشامل وإكمال أجزائه الأربعة تختفي بطاقته */
    const end=new Date(Date.parse(CF.day)+((5-new Date(CF.day).getUTCDay()+7)%7)*864e5).toISOString().slice(0,10);
    if(today()>end&&CF.parts.every(x=>pctOf(ALL.find(q=>q.id===x.id))!==null))return;
    const p=$("pane-h");if(!p||p.hidden||$("fin"))return;
    const k=p.querySelector(".kh");if(!k)return;
    k.insertAdjacentHTML("afterend",html());
    document.querySelectorAll("#fin [data-fin]").forEach(b=>b.onclick=()=>start(b.dataset.fin));
  }catch(e){}
}
new MutationObserver(card).observe($("menu"),{childList:true,subtree:true});
})();
