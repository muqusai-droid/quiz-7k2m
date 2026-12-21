/* صفحة الأولاد المبسطة: الرئيسية = المواد فقط، وداخل كل مادة اختبارها ومراجعة جولاتها السابقة */
(function(){
Object.assign(ERR,{bad:"Wrong name or code",locked:"Sign-in paused after wrong tries. Try again in 15 minutes",max:"No attempts left for this quiz",closed:"This quiz isn't available right now",expired:"Session expired. Start the quiz again",server:"Something went wrong. Try again"});
const ICON={science:"🔬",english:"📖",math:"➗",mathematics:"➗",physics:"⚛️",chemistry:"🧪",biology:"🧬",french:"🗼","social studies":"🌍"};
let who=null,subj=null;
const subOf=Q=>String(Q.subject||"").trim()||"Other",icon=s=>ICON[s.toLowerCase()]||"📘";
const left=Q=>Q.max-Q.used,gated=Q=>Q.lock&&Q.req!=="approved";
/* حالة المادة: من نظام الإتقان إن وُجدت، وإلا من أول اختبار متبقٍ */
const RANK={n:0,w:1,d:2,ok:3};
function state(s){
  const a=(API.mastery||[]).filter(x=>x.s===s).map(x=>x.st),grouped=/-final-\d+[a-z]?$/;
  list.filter(Q=>subOf(Q)===s&&!grouped.test(Q.id)).forEach(Q=>a.push(left(Q)<=0?["ok","✅ Done"]:Q.wait?["w","🕓 "+Q.wait]:gated(Q)?["w","🔒 Locked"]:["n","▶️ Ready to start"]));
  return a.sort((x,y)=>RANK[x[0]]-RANK[y[0]])[0]}
/* خطوات ثابتة لكل المواد: ثلاث قبل الجولة الأولى، وثلاث لتصحيح الأخطاء. التأشير محفوظ في جهاز الولد فقط */
const STUDY=[["Read","Read your lesson from the book."],["Close and write","Close the book. Write 3 things you remember."],["Check","Open the book. Add what you forgot."]],
  FIX=[["Review","Read why each answer was wrong."],["Find it","Find the right answer in your book."],["Explain it","Say it in your own words."]];
const mem={},K=Q=>"study|"+user+"|"+Q.id;
const done=Q=>{let v=null;try{v=localStorage.getItem(K(Q))}catch(e){}return Math.min(3,Number(v===null?mem[K(Q)]:v)||0)};
const setDone=(Q,n)=>{mem[K(Q)]=n;try{localStorage.setItem(K(Q),n)}catch(e){}};
const studyFirst=Q=>!Q.used&&left(Q)>0&&!Q.wait&&!gated(Q)&&!(Q.round>1);
const line=(x,i)=>'<b>'+(i+1)+'. '+x[0]+'</b><br><span class="mut">'+x[1]+'</span>';
const fixList=()=>'<div class="stp">'+FIX.map((x,i)=>'<div class="sp"><span>'+line(x,i)+'</span></div>').join("")+'</div>';
function steps(Q){
  const n=done(Q),w=document.createElement("div");w.className="stp";
  STUDY.forEach((x,i)=>{const l=document.createElement("label");l.className="sp"+(i>n?" off":"");
    l.innerHTML='<input type="checkbox"'+(i<n?" checked":"")+(i>n?" disabled":"")+'><span>'+line(x,i)+'</span>';
    l.firstChild.onchange=e=>{setDone(Q,e.target.checked?i+1:i);pane()};w.appendChild(l)});
  return w}
function go(s){subj=s;pane();window.scrollTo(0,0)}
function row(Q){
  const n=left(Q),gate=gated(Q)&&n>0,w=document.createElement("div");w.className="qr";
  const st=n<=0?null:gate?["l",Q.req==="pending"?"⏳ Waiting for Dad":Q.req==="denied"?"❌ Request declined":"🔒 Locked"]:Q.wait?["l","🕓 "+esc(Q.wait)]:null;
  const last=(Q.atts||[]).slice(-1)[0];
  w.innerHTML='<div class="i"><b>'+esc(Q.title)+'</b><span>'+(n>0?Q.n+" questions":last?"Your score: "+last.score+" / "+last.total:"Finished")+'</span></div>'+(st?'<span class="st '+st[0]+'">'+st[1]+'</span>':"");
  (Q.atts||[]).forEach(a=>{const b=document.createElement("button");b.type="button";b.className="sb2 g";b.textContent=Q.atts.length>1?"Review "+a.a+" ("+a.score+"/"+a.total+")":"Review";b.onclick=()=>openRev(Q.id,a.a);w.appendChild(b)});
  if(n>0&&!Q.wait){const b=document.createElement("button");b.type="button";b.className="sb2";b.textContent=gate?"Ask to open":Q.used?"Retry":"Start";b.onclick=()=>gate?ask(Q):start(Q.id);
    if(studyFirst(Q)){const ok=done(Q)>=3;b.classList.add("wide");b.disabled=!ok;b.textContent=ok?"Start the test":"🔒 Finish the 3 steps first";
      w.insertAdjacentHTML("beforeend",'<div class="mut full">Study first, then take your test.</div>');w.appendChild(steps(Q))}
    w.appendChild(b)}
  if(Q.tip&&n>0)w.insertAdjacentHTML("beforeend",'<div class="qtip">'+esc(Q.tip)+'</div>');
  if(Q.fix)w.insertAdjacentHTML("beforeend",fixList());
  return w}
function home(box){
  box.innerHTML='<div class="kh"><div class="av" style="background:'+colorOf(user)+'">'+esc(user[0])+'</div><div><h2>Hi '+esc(user)+'</h2><div class="mut">Pick a subject to start</div></div></div>';
  if(!list.length){box.insertAdjacentHTML("beforeend",'<div class="empty">No quizzes for you yet</div>');return}
  [...new Set(list.map(subOf))].map(s=>({s:s,st:state(s)})).sort((a,b)=>RANK[a.st[0]]-RANK[b.st[0]]).forEach(x=>{
    const b=document.createElement("button");b.type="button";b.className="sj "+x.st[0];
    b.innerHTML='<span class="si">'+icon(x.s)+'</span><span class="sn"><b>'+esc(x.s)+'</b><span>'+esc(x.st[1])+'</span></span><span class="sa">›</span>';
    b.onclick=()=>go(x.s);box.appendChild(b)})}
const ALL='<div class="fin"><div class="fe">🌟</div><h3>All rounds finished!</h3><div class="okt">✅ Subject mastered</div><p>You studied by yourself and you did it. Be proud!</p></div>';
/* بعد تسليم الاختبار: تهنئة 100% مع الجولة التالية، أو خطوات تصحيح الأخطاء */
window.onResult=async function(id,score,total){
  const box=$("after"),u=user;box.innerHTML="";if(!/-final-/.test(id))return;
  try{const d=await API.get({action:"login",name:user,code});if(d.ok&&u===user)list=d.quizzes}catch(e){}
  if(u!==user||quiz!==id||$("result").hidden)return;
  const Q=list.find(x=>x.id===id);if(!Q)return;
  const g=id.replace(/[a-z]$/,""),next=list.find(x=>x.id!==id&&x.id.replace(/[a-z]$/,"")===g&&!x.used&&left(x)>0);
  if(score>=total){
    if(!next){box.innerHTML=ALL;return}
    box.innerHTML='<div class="fin"><div class="fe">🏆</div><h3>Perfect score!</h3><div class="okt">✅ Subject mastered</div><p>Your hard work paid off. Can you do it again with new questions?</p></div>';
    if(!next.wait&&!gated(next)){const b=document.createElement("button");b.type="button";b.className="btn";b.textContent="Start round "+next.round+" now";b.onclick=()=>start(next.id);box.firstChild.appendChild(b)}
  }else box.innerHTML='<div class="fin"><h3>'+"Fix your mistakes"+'</h3>'+fixList()+(!next?"":next.wait?'<div class="wt">🕓 '+esc(next.wait)+'</div>':gated(next)?"":'<div class="wt">🔁 Round '+next.round+' is open now</div>')+'</div>'};
function subject(box){
  const a=list.filter(Q=>subOf(Q)===subj),now=a.filter(Q=>left(Q)>0),old=a.filter(Q=>left(Q)<=0).reverse();
  box.innerHTML='<button type="button" class="lk bk">← All subjects</button><h2 class="sh">'+icon(subj)+' '+esc(subj)+'</h2>';
  box.querySelector(".bk").onclick=()=>go(null);
  if(now.length)now.forEach(Q=>box.appendChild(row(Q)));
  else box.insertAdjacentHTML("beforeend",state(subj)[0]==="ok"?ALL:'<div class="okb">'+esc(state(subj)[1])+'</div>');
  if(old.length){box.insertAdjacentHTML("beforeend",'<div class="sec"><b>Finished tests</b></div>');old.forEach(Q=>box.appendChild(row(Q)))}}
function pane(){
  if(subj&&!list.some(Q=>subOf(Q)===subj))subj=null;
  const box=$("menu");if(subj)subject(box);else home(box)}
menu=function(){
  const opening=$("menu").hidden;
  if(who!==user){who=user;subj=null}
  pane();if(opening)show("menu")};
$("out").addEventListener("click",()=>{who=null;subj=null;$("menu").innerHTML=""});
})();
