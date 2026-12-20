/* صفحة الأولاد بنفس تنسيق لوحة الأب: الرئيسية + المواد + المراجعة اليومية + الإنجازات */
let find="";
(function(){
const DAYS=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],PER=5,F=[["done","What did you do today?"],["studied","What did you study?"],["tomorrow","What's due tomorrow?"],["win","Today's win"]],
  BADGE={"برونزي":"Bronze","فضي":"Silver","ذهبي":"Gold"},TITLE={"أطول سلسلة":"Longest streak","أكثر تحسّن":"Most improved"};
Object.assign(ERR,{bad:"Wrong name or code",locked:"Sign-in paused after wrong tries. Try again in 15 minutes",max:"No attempts left for this quiz",closed:"This quiz isn't available right now",expired:"Session expired. Start the quiz again",server:"Something went wrong. Try again"});
const DAILY=false; /* Daily review مخفية بطلب الأب 2026-12-20. للإرجاع: true مع زر القائمة */
let who=null,tab="h",subj=null,page=1,W=null,draft=null,fail="",saving=false,msg="";
const subOf=Q=>String(Q.subject||"").trim()||"Other";
const todayEntry=()=>W&&W.mine.find(x=>x.day===W.today);
const stars=d=>'<div class="wk">'+d.map((v,i)=>'<div class="'+(v?"on":"")+'"><i>'+(v?"★":"☆")+'</i><span>'+DAYS[(i+(W?new Date(W.board.ws).getUTCDay():0))%7]+'</span></div>').join("")+'</div>';
async function loadWeek(){const u=user;fail="";
  try{const d=await API.get({action:"week",name:u,code});if(u!==user)return;if(!d.ok){fail=ERR[d.err]||"Daily review isn't available right now"}else W=d}
  catch(e){fail="Can't connect. Check your internet"}
  side();if(tab!=="q")pane()}
const head=(t,s)=>'<h2>'+t+'</h2><div class="pt">'+s+'</div>';
const fresh=a=>a.filter(Q=>!Q.used&&Q.max>0).length;
const subjects=()=>[...new Set(list.map(subOf))];
function nb(v,ic,l,b,s){const on=tab===v&&(v!=="q"||(s===undefined?!subj:subj===s));
  return '<button type="button" class="nv'+(on?" on":"")+'" data-t="'+v+'"'+(s!==undefined?' data-s="'+esc(s)+'"':"")+'><span class="ic">'+ic+'</span><span>'+esc(l)+'</span>'+(b?'<span class="bdg">'+b+'</span>':"")+'</button>'}
function side(){
  let h='<div class="brand">📚 My Quizzes</div>'+nb("h","🏠","Home")+nb("q","🗂️","Quizzes",fresh(list)||"")+nb("w","🏆","Achievements");
  const subs=subjects();
  if(subs.length)h+='<div class="grp">Subjects</div>'+subs.map(s=>nb("q","📘",s,"",s)).join("");
  h+='<div class="grp">'+esc(user||"")+'</div>';
  $("kside").innerHTML=h}
function go(t,s){tab=t;subj=s===undefined?null:s;page=1;find="";side();pane();window.scrollTo(0,0);if(t!=="q")loadWeek()}
function row(Q){
  const left=Q.max-Q.used,gate=Q.lock&&Q.req!=="approved"&&left>0,w=document.createElement("div");w.className="qr";
  const wait=left>0&&Q.wait;
  const state=left<=0?["d","No attempts left"]:wait&&!(Q.lock&&Q.req==="pending")?["l","🕓 "+esc(Q.wait)]:gate?["l",Q.req==="pending"?"⏳ Waiting for Dad":Q.req==="denied"?"❌ Request declined":"🔒 Locked"]:Q.used?["d","Done"]:["n",Q.req==="approved"&&Q.lock?"✅ Approved":"New"];
  const meta=Q.n+' questions · '+(left>0?left+' of '+Q.max+' attempts left':'Used '+Q.used+' of '+Q.max)+(Q.used?' · Best '+Q.best+'/'+Q.n:'');
  w.innerHTML='<div class="i"><b>'+esc(Q.title)+'</b><span>'+meta+'</span></div><span class="st '+state[0]+'">'+state[1]+'</span>';
  if(Q.tip){w.style.flexWrap="wrap";w.insertAdjacentHTML("beforeend",'<div class="qtip" dir="ltr" style="order:9;flex:1 0 100%;margin-top:4px;padding:10px 12px;border-radius:10px;background:rgba(79,70,229,.1);font-size:15px;line-height:1.5">'+esc(Q.tip)+'</div>')}
  (Q.atts||[]).forEach(a=>{const b=document.createElement("button");b.type="button";b.className="sb2 g";b.textContent="Review "+a.a+" ("+a.score+"/"+a.total+")";b.onclick=()=>openRev(Q.id,a.a);w.appendChild(b)});
  if(left>0&&!wait){const b=document.createElement("button");b.type="button";b.className="sb2";b.textContent=gate?"Ask to open":Q.used?"Retry":"Start";b.onclick=()=>gate?ask(Q):start(Q.id);w.appendChild(b)}
  return w}
function cards(box){
  const g=document.createElement("div");g.className="cds";
  subjects().forEach(s=>{const a=list.filter(Q=>subOf(Q)===s),f=fresh(a),b=document.createElement("button");b.type="button";b.className="kc";
    b.innerHTML='<div class="t"><span class="qi">📘</span><b>'+esc(s)+'</b></div><div class="n"><b>'+a.length+'</b> '+(a.length===1?'quiz':'quizzes')+'</div><div class="w'+(f?" warn":"")+'">'+(f?f+" new for you":"All done 👏")+'</div>';
    b.onclick=()=>go("q",s);g.appendChild(b)});
  box.appendChild(g)}
function home(){
  const box=$("pane-h"),atts=list.flatMap(Q=>Q.atts||[]).filter(a=>a.total),avg=atts.length?Math.round(atts.reduce((t,a)=>t+a.score/a.total*100,0)/atts.length)+"%":"-";
  const me=W&&W.board.list.find(x=>x.name===W.me),can=Q=>!Q.wait&&(!Q.lock||Q.req==="approved")?0:1,/* المفتوح الآن أولًا */todo=list.filter(Q=>!Q.used&&Q.max>0).reverse().sort((a,b)=>can(a)-can(b));
  box.innerHTML='<div class="kh"><div class="av" style="background:'+colorOf(user)+'">'+esc(user[0])+'</div><div><h2>Hi '+esc(user)+'</h2><div class="mut">What\'s on for today?</div></div></div>';
  if(DAILY&&W&&!todayEntry()){box.insertAdjacentHTML("beforeend",'<div class="alert"><h3>📝 You haven\'t written today\'s review</h3><button type="button" class="sb2" id="kgo">Write it and get your star ⭐</button></div>')}
  else if(DAILY&&W)box.insertAdjacentHTML("beforeend",'<div class="okb">✅ Today\'s review is saved</div>');
  box.insertAdjacentHTML("beforeend",'<div class="sec"><b>This week</b></div><div class="mt"><div><small>My stars</small><b>'+(me?me.stars+" / 7":"-")+'</b></div><div><small>My average</small><b>'+avg+'</b></div><div><small>Not tried yet</small><b>'+todo.length+'</b></div></div>');
  if(list.length){box.insertAdjacentHTML("beforeend",'<div class="sec"><b>My subjects</b></div>');cards(box)}
  else box.insertAdjacentHTML("beforeend",'<div class="empty">No quizzes for you yet</div>');
  if(todo.length){box.insertAdjacentHTML("beforeend",'<div class="sec"><b>New quizzes</b><button type="button" class="lk" id="kall">View all</button></div>');
    todo.slice(0,3).forEach(Q=>box.appendChild(row(Q)));$("kall").onclick=()=>go("q")}
  const k=$("kgo");if(k)k.onclick=()=>go("d");
}
function quizzes(){
  const box=$("list"),subs=subjects();if(subj&&subs.indexOf(subj)<0)subj=null;
  if(document.activeElement&&document.activeElement.id==="kfind"){rows();return}
  const all=subj?list.filter(Q=>subOf(Q)===subj):list;
  box.innerHTML=head(subj?esc(subj):"Quizzes",subj?all.length+(all.length===1?" quiz":" quizzes"):"Choose a subject");
  if(!list.length){box.insertAdjacentHTML("beforeend",'<div class="empty">No quizzes for you yet</div>');return}
  if(!subj){cards(box);return}
  box.insertAdjacentHTML("beforeend",'<div class="fl"><div class="ch">'+["",...subs].map(s=>'<button type="button" class="cp'+(s===subj?" on":"")+'" data-s="'+esc(s)+'">'+(s?esc(s):"All subjects")+'</button>').join("")+'</div><input id="kfind" placeholder="Search by quiz name" dir="auto" value="'+esc(find)+'"></div><div id="ql"></div>');
  box.querySelectorAll(".cp").forEach(b=>b.onclick=()=>go("q",b.dataset.s||undefined));
  $("kfind").oninput=e=>{find=e.target.value;page=1;rows()};
  rows()}
function rows(){
  const box=$("ql");if(!box)return;const q=find.trim().toLowerCase();
  const a=list.filter(Q=>subOf(Q)===subj&&(!q||Q.title.toLowerCase().indexOf(q)>=0)).reverse(),pages=Math.max(1,Math.ceil(a.length/PER));if(page>pages)page=pages;
  box.innerHTML="";
  if(!a.length){box.innerHTML='<div class="empty">No results</div>';return}
  a.slice((page-1)*PER,page*PER).forEach(Q=>box.appendChild(row(Q)));
  if(pages>1){const p=document.createElement("div");p.className="pgr";
    for(let i=1;i<=pages;i++){const b=document.createElement("button");b.type="button";b.textContent=i;if(i===page)b.className="on";b.onclick=()=>{page=i;rows();window.scrollTo(0,0)};p.appendChild(b)}
    box.appendChild(p);box.insertAdjacentHTML("beforeend",'<div class="cnt">'+a.length+' · page '+page+' of '+pages+'</div>')}
}
function daily(){
  const box=$("pane-d");
  if(!W){box.innerHTML='<div class="card mut">'+esc(fail||"Loading...")+'</div>';return}
  const t=todayEntry(),me=W.board.list.find(x=>x.name===W.me);
  if(!draft||draft.day!==W.today)draft={day:W.today,done:t?t.done:"",studied:t?t.studied:"",tomorrow:t?t.tomorrow:"",win:t?t.win:""};
  let h='<div class="card"><h3>📝 Today\'s review</h3><div class="mut">A line or two in each box. You can edit it until midnight.</div>'+
    F.map(f=>'<label for="f-'+f[0]+'">'+f[1]+'</label><textarea dir="auto" id="f-'+f[0]+'" data-f="'+f[0]+'" rows="2" maxlength="200">'+esc(draft[f[0]])+'</textarea>').join("")+
    '<div class="err" id="derr">'+esc(msg)+'</div><button type="button" class="btn" id="dsave">'+(t?"Save changes":"Save and get your star ⭐")+'</button>'+
    (t?'<div class="saved">✅ Today\'s review is saved'+(t.cheer?' · 👏 Dad cheered you':'')+'</div>':'')+'</div>';
  if(me)h+='<div class="card"><b>Your stars this week ('+me.stars+' of 7)</b>'+stars(me.days)+'</div>';
  const old=W.mine.filter(x=>x.day!==W.today);
  if(old.length)h+='<h3 class="kh3">Previous days</h3>'+old.map(x=>'<details class="card old"><summary>'+x.day+(x.cheer?' · 👏 Dad cheered you':'')+'</summary>'+F.map(f=>'<p dir="auto"><span class="mut">'+f[1]+'</span><br>'+esc(x[f[0]])+'</p>').join("")+'</details>').join("");
  box.innerHTML=head("Daily review","End of day: what you did and what's next")+h;
  box.querySelectorAll("textarea").forEach(e=>e.oninput=()=>{draft[e.dataset.f]=e.value;msg="";$("derr").textContent=""});
  $("dsave").onclick=save;
}
async function save(){
  if(saving)return;
  if(F.some(f=>draft[f[0]].trim().length<2)){msg="Fill in all four boxes before saving";$("derr").textContent=msg;return}
  saving=true;msg="";$("dsave").disabled=true;$("dsave").textContent="Saving...";const u=user;
  try{const d=await API.get({action:"daily",name:u,code,done:draft.done,studied:draft.studied,tomorrow:draft.tomorrow,win:draft.win});
    if(u!==user)return;if(d.ok){W=d;draft=null}else msg=d.err==="empty"?"Fill in all four boxes before saving":(ERR[d.err]||ERR.server)}
  catch(e){msg="Couldn't save. Check your internet and press again"}
  finally{saving=false}
  daily();
}
function week(){
  const box=$("pane-w");
  if(!W){box.innerHTML='<div class="card mut">'+esc(fail||"Loading...")+'</div>';return}
  const B=W.board,me=B.list.find(x=>x.name===W.me),pct=Math.min(100,Math.round(B.family.stars/B.family.goal*100));
  const bd=x=>x.badge?'<span class="badge">'+(x.badge==="ذهبي"?"🥇":x.badge==="فضي"?"🥈":"🥉")+' '+BADGE[x.badge]+' badge</span>':'';
  box.innerHTML=head("Achievements","Your stars and the family goal")+'<div class="card"><h3>⭐ Your week: '+me.stars+' of 7</h3>'+stars(me.days)+bd(me)+'<div class="mut">Bronze 3 stars · Silver 5 · Gold 7</div></div>'+
    '<div class="card"><h3>👨‍👦‍👦 Family goal: '+B.family.stars+' of '+B.family.goal+' stars</h3><div class="track"><div style="height:100%;width:'+pct+'%;background:#F59E0B"></div></div><div>'+(B.reward?'🎁 Reward: <b dir="auto">'+esc(B.reward)+'</b>':'<span class="mut">Dad hasn\'t set this week\'s reward yet</span>')+'</div>'+(pct>=100?'<div class="saved">🎉 You reached the goal!</div>':'')+'</div>'+
    B.list.map(x=>'<div class="card kidw"><div class="av" style="background:'+colorOf(x.name)+'">'+esc(x.name[0])+'</div><div><b>'+esc(x.name)+'</b> <span class="mut">'+x.stars+' ⭐</span><div>'+bd(x)+x.titles.map(t=>'<span class="badge t">'+(t==="أطول سلسلة"?"🔥 ":"📈 ")+(TITLE[t]||t)+'</span>').join("")+'</div></div></div>').join("");
}
function pane(){
  const id={h:"pane-h",q:"list",d:"pane-d",w:"pane-w"};
  Object.keys(id).forEach(t=>$(id[t]).hidden=t!==tab);
  if(tab==="h")home();else if(tab==="q")quizzes();else if(tab==="d")daily();else week();
}
menu=function(){
  const first=who!==user,opening=$("menu").hidden;
  if(first){who=user;tab="h";subj=null;page=1;find="";W=null;draft=null;msg="";fail=""}
  side();
  if(first||opening||tab==="h"||tab==="q")pane();
  if(opening)show("menu");
  if(first)loadWeek();
};
$("menu").innerHTML='<div id="pane-h"></div><div id="list" hidden></div><div id="pane-d" hidden></div><div id="pane-w" hidden></div>';
$("kside").onclick=e=>{const b=e.target.closest("[data-t]");if(b)go(b.dataset.t,b.dataset.s)};
$("out").addEventListener("click",()=>{who=null;W=null;draft=null;["pane-h","list","pane-d","pane-w"].forEach(x=>$(x).innerHTML="")});
})();
