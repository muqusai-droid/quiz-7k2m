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
function go(s){subj=s;pane();window.scrollTo(0,0)}
function row(Q){
  const n=left(Q),gate=gated(Q)&&n>0,w=document.createElement("div");w.className="qr";
  const st=n<=0?null:gate?["l",Q.req==="pending"?"⏳ Waiting for Dad":Q.req==="denied"?"❌ Request declined":"🔒 Locked"]:Q.wait?["l","🕓 "+esc(Q.wait)]:null;
  const last=(Q.atts||[]).slice(-1)[0];
  w.innerHTML='<div class="i"><b>'+esc(Q.title)+'</b><span>'+(n>0?Q.n+" questions":last?"Your score: "+last.score+" / "+last.total:"Finished")+'</span></div>'+(st?'<span class="st '+st[0]+'">'+st[1]+'</span>':"");
  (Q.atts||[]).forEach(a=>{const b=document.createElement("button");b.type="button";b.className="sb2 g";b.textContent=Q.atts.length>1?"Review "+a.a+" ("+a.score+"/"+a.total+")":"Review";b.onclick=()=>openRev(Q.id,a.a);w.appendChild(b)});
  if(n>0&&!Q.wait){const b=document.createElement("button");b.type="button";b.className="sb2";b.textContent=gate?"Ask to open":Q.used?"Retry":"Start";b.onclick=()=>gate?ask(Q):start(Q.id);w.appendChild(b)}
  if(Q.tip&&n>0)w.insertAdjacentHTML("beforeend",'<div class="qtip">'+esc(Q.tip)+'</div>');
  return w}
function home(box){
  box.innerHTML='<div class="kh"><div class="av" style="background:'+colorOf(user)+'">'+esc(user[0])+'</div><div><h2>Hi '+esc(user)+'</h2><div class="mut">Pick a subject to start</div></div></div>';
  if(!list.length){box.insertAdjacentHTML("beforeend",'<div class="empty">No quizzes for you yet</div>');return}
  [...new Set(list.map(subOf))].map(s=>({s:s,st:state(s)})).sort((a,b)=>RANK[a.st[0]]-RANK[b.st[0]]).forEach(x=>{
    const b=document.createElement("button");b.type="button";b.className="sj "+x.st[0];
    b.innerHTML='<span class="si">'+icon(x.s)+'</span><span class="sn"><b>'+esc(x.s)+'</b><span>'+esc(x.st[1])+'</span></span><span class="sa">›</span>';
    b.onclick=()=>go(x.s);box.appendChild(b)})}
function subject(box){
  const a=list.filter(Q=>subOf(Q)===subj),now=a.filter(Q=>left(Q)>0),old=a.filter(Q=>left(Q)<=0).reverse();
  box.innerHTML='<button type="button" class="lk bk">← All subjects</button><h2 class="sh">'+icon(subj)+' '+esc(subj)+'</h2>';
  box.querySelector(".bk").onclick=()=>go(null);
  if(now.length)now.forEach(Q=>box.appendChild(row(Q)));
  else box.insertAdjacentHTML("beforeend",'<div class="okb">'+esc(state(subj)[1])+'</div>');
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
