/* لوحة الأب: استيراد اختبار من ملف JSON أو نص ملصوق. الرمز يبقى في ذاكرة الصفحة فقط، والأسئلة لا تُحفظ في الجهاز */
(function(){
const oNav=nav,oRender=render,DAD="الوالد";
const NAMES={"قصي":"qusai","قيس":"qays","أوس":"aws","اوس":"aws","الوالد":DAD,"self":DAD,"dad":DAD,"parent":DAD};
const GRADE={qusai:"10",qays:"9",aws:"4"},HOURS={0:"18:00",1:"18:00",2:"18:00",3:"18:00",6:"16:00"};
const SLUG={english:"english",science:"science",math:"math",mathematics:"math",chemistry:"chem",biology:"bio",physics:"physics","social studies":"social","اجتماعيات":"ijtimaiyat"};
const I={items:[],text:"",sys:"t",open:"lock",day:"",time:"",busy:false,msg:"",done:null};
const today=()=>new Date(Date.now()+108e5).toISOString().slice(0,10);
const timeOk=()=>D.quizzes.some(q=>"from" in q); /* الخادم المنشور يدعم ساعة خاصة؟ */
const live=()=>I.items.filter(x=>!x.ok);

nav=function(){oNav();const n=$("nav"),mark='<div class="grp">الأبناء</div>';n.innerHTML=n.innerHTML.replace(mark,nb("import","📥","استيراد اختبار")+mark)};
render=function(){if(view==="import"){nav();show()}else oRender()};

/* ---------- القراءة والفحص ---------- */
function parse(t){
  t=String(t).replace(/^\uFEFF/,"").trim();
  const f=[...t.matchAll(/```(?:json)?\s*([\s\S]*?)```/g)].map(m=>m[1]);
  const out=[];(f.length?f:[t]).forEach(s=>{const j=JSON.parse(s);out.push(...(Array.isArray(j)?j:Array.isArray(j&&j.quizzes)?j.quizzes:[j]))});
  if(!out.length||out.some(q=>!q||!Array.isArray(q.questions)))throw new Error("shape");
  return out}
/* الخادم يصحح بنص الخيار: رقم الإجابة (0 إلى 3) يتحول إلى نصه */
function answer(a,o,idx){
  if(typeof a==="number"){if(!Number.isInteger(a)||a<0||a>=o.length)return{e:"رقم الإجابة خارج 0 إلى 3"};
    const j=o.indexOf(String(a));if(!idx&&j>=0&&j!==a)return{e:"الإجابة رقم ملتبس مع الخيارات، اكتبها نصًا"};return{v:o[a]}}
  a=String(a===undefined||a===null?"":a);return o.indexOf(a)>=0?{v:a}:{e:"الإجابة ليست من الخيارات"}}
function read(q){
  const errs=[],warn=[],nums=[],idx=q.questions.every(x=>x&&Number.isInteger(x.answer)); /* كل الإجابات أرقام = ترتيب الخيار */
  const Q=q.questions.map((x,i)=>{x=x||{};const n="س"+(i+1)+": ",o=(Array.isArray(x.options)?x.options:[]).map(String),a=answer(x.answer,o,idx);
    if(typeof x.answer==="number")nums.push(x.answer);
    if(!String(x.q||"").trim())errs.push(n+"بلا نص");
    if(o.length!==4||new Set(o.map(s=>s.trim())).size!==4||o.some(s=>!s.trim()))errs.push(n+"يلزم 4 خيارات مختلفة");else if(a.e)errs.push(n+a.e);else if(idx&&o.indexOf(String(x.answer))>=0&&a.v!==String(x.answer))warn.push(n+"خياراته أرقام، والإجابة المعتمدة «"+a.v+"»");
    if(!String(x.why||"").trim())errs.push(n+"بلا شرح");
    if(!/^\s*\[[^\]]+\]/.test(String(x.q||"")))warn.push(n+"بلا وسم موضوع");
    return{q:String(x.q||""),options:o,answer:a.v||"",why:String(x.why||"")}});
  if(Q.length!==25)errs.push("عدد الأسئلة "+Q.length+" وليس 25");
  if(new Set(Q.map(x=>x.q.trim())).size!==Q.length)errs.push("فيه سؤال مكرر");
  if(nums.length===Q.length&&nums.indexOf(0)<0)warn.push("لا توجد إجابة برقم 0، تأكد أن الترقيم يبدأ من 0 لا من 1");
  const who=q.student||(Array.isArray(q.assign)?q.assign[0]:q.assign)||String(q.id||"").split("-")[0],w=lc(who||"").trim();
  const u=D.users.map(String).find(u=>lc(u)===(NAMES[w]||w))||"";
  return{title:String(q.title||"").trim(),subject:String(q.subject||"").trim(),user:u,fid:String(q.id||""),from:String(q.open_from||""),Q,errs,warn,ok:false}}
function canon(s){const q=D.quizzes.find(q=>lc(q.subject||"")===lc(s));return q?q.subject:s}
/* رقم جديد دائمًا: الأعلى الموجود (حتى المؤرشف) + 1 */
function ids(){
  const G={},T=new Set(D.quizzes.map(q=>q.id));
  live().forEach(x=>{if(x.keep)return;x.id="";if(!x.user||!x.subject)return;
    const dad=x.user===DAD,b=dad?"self":lc(x.user),rx=new RegExp("^"+b+"-([a-z]+\\d*)-"+(dad?"\\d+$":"(?:t|final-)\\d+[a-z]?$"));
    let s="";D.quizzes.forEach(q=>{const m=rx.exec(q.id);if(m&&lc(q.subject||"")===lc(x.subject))s=m[1]});
    if(!s)s=(SLUG[lc(x.subject)]||lc(x.subject).replace(/[^a-z]/g,"")||"quiz")+(dad?"":GRADE[b]||"");
    const fin=!dad&&I.sys==="final",base=b+"-"+s+(dad?"-":fin?"-final-":"-t"),r2=new RegExp("^"+base+"(\\d+)[a-z]?$");
    const g=G[base]||(G[base]={n:Math.max(0,...[...T].map(i=>{const m=r2.exec(i);return m?Number(m[1]):0}))+1,i:0});
    x.id=fin?base+g.n+(g.i?String.fromCharCode(97+g.i):""):base+(g.n+g.i);g.i++;x.max=dad?99:fin?1:2})}
function problems(){
  const e=[],seen={};
  live().forEach(x=>{const p=m=>e.push((x.title||"اختبار بلا عنوان")+": "+m);
    if(!x.title)p("اكتب العنوان");if(!x.subject)p("اكتب المادة");if(!x.user)p("اختر الولد");
    if(x.errs.length)p(x.errs.length+" خطأ في الأسئلة");
    if(!x.sent&&D.quizzes.some(q=>q.title===x.title))p("العنوان موجود في اختبار سابق، غيّره");
    if(seen[x.title])p("العنوان مكرر");seen[x.title]=1});
  if(I.open==="date"&&live().some(x=>x.user!==DAD)){
    if(!I.day)e.push("اختر يوم الفتح");else if(I.day<today())e.push("يوم الفتح مضى");
    else if(I.sys==="t"&&!at().slice(11)&&!HOURS[new Date(I.day).getUTCDay()])e.push(timeOk()?"الخميس والجمعة يحتاجان ساعة":"الخميس والجمعة خارج جدول الفتح، اختر يومًا آخر أو «مقفل»")}
  return e}
const at=()=>I.day+(I.time&&timeOk()?"T"+I.time:"");
const t12=v=>((Number(v.slice(0,2))+11)%12+1)+v.slice(2)+(Number(v.slice(0,2))>=12?" م":" ص");
function when(x){
  if(I.open==="lock")return"مقفل حتى تفتحه أنت";
  if(x.user===DAD)return"مفتوح لك الآن";
  if(I.open==="now")return I.sys==="final"?"مفتوح الآن":"مفتوح حسب جدول الأيام المعتاد";
  const h=at().slice(11);
  return"يفتح "+WD[new Date(I.day).getUTCDay()]+" "+I.day+(h?" الساعة "+t12(h):I.sys==="final"?" من أول اليوم (12 منتصف الليل)":" الساعة "+t12(HOURS[new Date(I.day).getUTCDay()]))}

/* ---------- العرض ---------- */
const opt=(v,l,c)=>'<option value="'+esc(v)+'"'+(v===c?" selected":"")+'>'+esc(l)+'</option>';
const seg=(k,v,l)=>'<button type="button" class="cp'+(I[k]===v?" on":"")+'" data-im="set" data-k="'+k+'" data-v="'+v+'"'+(I.busy||k==="sys"&&I.items.some(x=>x.sent)?" disabled":"")+'>'+l+'</button>';
function card(x,i){
  const L=x.sent||I.busy?" disabled":"";
  return'<div class="dk"><div class="dh"><b>'+x.Q.length+' سؤالًا</b>'+(x.ok?'<span class="st d">✅ دخل</span>':x.sent?'<span class="st l">دخل مقفلًا ولم يكتمل</span>':x.errs.length?'<span class="st l">فيه أخطاء</span>':'<span class="st d">الأسئلة سليمة</span>')+(L?"":'<button type="button" class="ib2" data-im="rm" data-i="'+i+'" title="إزالة من القائمة">✕</button>')+'</div>'+
  '<label>العنوان</label><input class="en" data-f="title" data-i="'+i+'" value="'+esc(x.title)+'"'+L+'>'+
  '<div class="im2"><div><label>الولد</label><select data-f="user" data-i="'+i+'"'+L+'>'+opt("","اختر",x.user)+D.users.map(u=>opt(String(u),cap(u),x.user)).join("")+'</select></div><div><label>المادة</label><input data-f="subject" data-i="'+i+'" value="'+esc(x.subject)+'"'+L+'></div></div>'+
  '<div class="mut" style="margin-top:8px">رقم الاختبار: <bdi>'+esc(x.id||"—")+'</bdi>'+(x.id?" · المحاولات: "+(x.max===99?"مفتوحة":x.max):"")+'</div>'+
  (x.errs.length?'<div class="alert" style="margin-top:10px">'+x.errs.slice(0,8).map(esc).join("<br>")+(x.errs.length>8?"<br>و"+(x.errs.length-8)+" غيرها":"")+'</div>':"")+
  (x.warn.length?'<div class="mut" style="margin-top:8px">تنبيه: '+x.warn.slice(0,3).map(esc).join("، ")+(x.warn.length>3?" و"+(x.warn.length-3)+" غيرها":"")+'</div>':"")+
  '<details style="margin-top:10px"><summary>راجع الأسئلة والإجابات</summary>'+x.Q.map((q,n)=>'<div class="imq" dir="auto"><b>'+(n+1)+'. '+esc(q.q)+'</b>'+q.options.map(o=>'<div'+(o===q.answer?' class="ok"':"")+'>'+(o===q.answer?"✓ ":"• ")+esc(o)+'</div>').join("")+'<div class="mut">'+esc(q.why)+'</div></div>').join("")+'</details></div>'}
function show(){
  const m=$("main");ids();
  let h='<h2>استيراد اختبار</h2><div class="pt">اختر ملف الاختبار الذي أعطاك إياه Claude، أو الصق نصه</div>';
  if(I.done){h+='<div class="okb">'+I.done.map(esc).join("<br>")+'</div><div class="row"><button type="button" class="btn" data-im="new">استيراد اختبار آخر</button></div>';m.innerHTML=h;return}
  if(I.msg)h+='<div class="alert">'+esc(I.msg)+'</div>';
  if(!I.items.length){
    h+='<div class="card" style="margin:0;animation:none"><label for="imf">ملف أو أكثر (JSON)</label><input id="imf" type="file" multiple><label for="imt" style="margin-top:14px">أو الصق النص هنا</label><textarea id="imt" rows="7" dir="ltr">'+esc(I.text)+'</textarea><button type="button" class="btn" data-im="read">فحص الاختبار</button></div>';
    m.innerHTML=h;return}
  const kid=live().some(x=>x.user!==DAD);
  h+=I.items.map(card).join("");
  h+='<div class="card" style="margin:0;animation:none">'+(kid?'<label>النظام</label><div class="ch imc">'+seg("sys","t","عادي (محاولتان)")+seg("sys","final","إتقان (نسخ متتالية)")+'</div><div class="mut">'+(I.sys==="final"?"محاولة واحدة لكل نسخة، والنسخة التالية تفتح بعد السابقة":"كل ملف اختبار مستقل")+'</div>':"")+
    '<label style="margin-top:12px">الفتح</label><div class="ch imc">'+seg("open","lock","🔒 مقفل حتى أفتحه")+(kid?seg("open","date","📅 في يوم محدد"):"")+seg("open","now","▶️ مفتوح الآن")+'</div>'+
    (I.open==="date"&&kid?'<div class="im2"><div><label>اليوم</label><input type="date" data-g="day" min="'+today()+'" value="'+esc(I.day)+'"></div>'+(timeOk()?'<div><label>الساعة (اختياري)</label><input type="time" data-g="time" value="'+esc(I.time)+'"></div>':"")+'</div>':"")+
    '<div id="imz"></div></div>';
  m.innerHTML=h;foot()}
function foot(){const z=$("imz");if(!z)return;const e=problems(),n=live().length;
  z.innerHTML=(e.length?'<div class="alert" style="margin-top:14px">'+e.map(esc).join("<br>")+'</div>':'<div class="okb" style="margin-top:14px">'+live().map(x=>esc(x.title)+" ← "+esc(cap(x.user))+" · "+esc(when(x))).join("<br>")+'</div>')+
  '<button type="button" class="btn" data-im="go"'+(e.length||I.busy?" disabled":"")+'>'+(I.busy?"جارٍ الاستيراد... لا تغلق الصفحة":n===1?"استيراد وإسناد":"استيراد وإسناد ("+n+")")+'</button>'+(I.busy||I.items.some(x=>x.sent)?"":'<button type="button" class="btn ghost" data-im="new">إلغاء</button>')}

/* ---------- الأفعال ---------- */
function take(texts){
  try{const q=texts.flatMap(parse);
    I.items=q.map(read).sort((a,b)=>a.title.localeCompare(b.title,"en",{numeric:true}));I.items.forEach(x=>x.subject=canon(x.subject));
    const g=I.items.map(x=>lc(x.user+"|"+x.subject));
    I.sys=new Set(g).size<g.length||I.items.some(x=>/-final-/.test(x.fid))?"final":"t";
    const f=I.items.map(x=>x.from).find(v=>/^\d{4}-\d\d-\d\d(T\d\d:\d\d)?$/.test(v));
    I.open=f?"date":"lock";I.day=f?f.slice(0,10):"";I.time=f?f.slice(11):"";
    I.msg=f&&f.length>10&&!timeOk()?"الملف يطلب الساعة "+t12(f.slice(11))+"، والخادم الحالي يقبل اليوم فقط. راجع موعد الفتح تحت.":"";I.text=""}
  catch(e){I.items=[];I.msg="ما قدرت أقرأ الملف. تأكد أنه ملف الاختبار كاملًا (JSON) وما انقص منه شيء."}
  render()}
const fresh=async()=>{let d;try{d=await API.get({action:"results",key})}catch(e){return null}if(!d||!d.ok)return null;D=d;return d};
const inDb=x=>{const q=D.quizzes.find(q=>q.id===x.id);return q&&q.title===x.title&&x.Q.every((y,i)=>D.qtext[x.id+"-"+(i+1)]===y.q)&&(q.users||[]).some(u=>lc(u)===lc(x.user))?q:null};
async function run(){
  if(I.busy||problems().length)return;
  const plan=live().map(x=>x.id).join();
  I.busy=true;I.msg="";show();
  let opening=false;
  const stop=m=>{I.busy=false;if(!I.items.some(x=>x.sent))I.items.forEach(x=>x.keep=false);I.msg=m+(opening?" قد يكون بعضها انفتح للولد. اضغط الزر مرة ثانية للإكمال.":I.items.some(x=>x.sent&&!x.ok)?" الذي دخل منها باقٍ مقفلًا ولا يقدر الولد يبدأه. اضغط الزر مرة ثانية للإكمال.":" لم يدخل شيء.");show()};
  if(!await fresh())return stop("تعذّر الاتصال بالخادم.");
  ids();if(live().map(x=>x.id).join()!==plan||problems().length)return stop("تغيّرت قائمة الاختبارات أثناء العمل، راجع الأرقام ثم أعد المحاولة.");
  live().forEach(x=>x.keep=true); /* يثبت الرقم حتى لو انقطع الاتصال في النص */
  const L=live(),want=x=>I.open==="date"&&x.user!==DAD?at():"";
  /* 1) الكل يدخل مقفلًا. 2) نتحقق من الخادم. 3) يُفك القفل فقط بعد التأكد */
  for(const x of L){
    if(x.sent&&inDb(x)&&x.from2===want(x))continue;
    if(D.quizzes.some(q=>q.id===x.id&&(!x.sent||q.title!==x.title)))return stop("الرقم "+x.id+" مستخدم.");
    const quiz={id:x.id,title:x.title,subject:x.subject,max_attempts:x.max,lock:true,questions:x.Q};if(want(x)||x.sent)quiz.open_from=want(x);
    x.sent=true;let r=null;try{r=await API.post({action:"import",key,quiz,assign:[x.user]})}catch(e){}
    if(r&&!r.ok){if(r.err==="bad")x.sent=false;return stop(r.err==="bad"?"الرمز غير مقبول.":"الخادم رفض «"+x.title+"».")}
    if(!r)return stop("انقطع الاتصال أثناء إرسال «"+x.title+"».");
    if((r.from||"")!==want(x))return stop("الخادم لم يقبل موعد الفتح لـ«"+x.title+"».");
    x.from2=want(x)}
  if(!await fresh())return stop("تعذّر التحقق بعد الإرسال.");
  for(const x of L){const q=inDb(x);if(!q||q.max!==x.max)return stop("التحقق من «"+x.title+"» لم يكتمل.")}
  opening=I.open!=="lock";
  for(const x of L){let r=null;try{r=await API.get({action:"lock",key,quiz:x.id,on:opening?"0":"1"})}catch(e){}if(!r||!r.ok)return stop("تعذّر ضبط قفل «"+x.title+"».")}
  if(!await fresh())return stop("تعذّر التحقق الأخير.");
  const st=I.open==="lock"?"L":"Y";
  for(const x of L){const q=inDb(x);if(!q||String(q.open).toUpperCase()!==st)return stop("حالة «"+x.title+"» غير متوقعة.")}
  L.forEach(x=>x.ok=true);I.busy=false;
  I.done=["✅ دخل وأُسند وتأكدت من الخادم:"].concat(L.map(x=>x.id+" · "+x.Q.length+" سؤالًا · "+cap(x.user)+" · "+when(x)));
  loadReqs();if(view==="import")show()}
const reset=()=>Object.assign(I,{items:[],text:"",sys:"t",open:"lock",day:"",time:"",msg:"",done:null});
const M=$("main");
M.addEventListener("click",e=>{const b=e.target.closest("[data-im]");if(!b||view!=="import")return;const d=b.dataset;
  if(d.im==="read"){I.text=$("imt").value;if(I.text.trim())take([I.text]);else{I.msg="اختر ملفًا أو الصق النص أولًا.";show()}}
  else if(d.im==="set"){I[d.k]=d.v;show()}
  else if(d.im==="rm"){I.items.splice(Number(d.i),1);show()}
  else if(d.im==="new"){reset();show()}
  else if(d.im==="go")run()});
M.addEventListener("change",async e=>{const t=e.target,d=t.dataset;if(view!=="import")return;
  if(t.id==="imf"){const f=[...t.files];if(f.length)take(await Promise.all(f.map(x=>x.text())))}
  else if(d.f){const x=I.items[Number(d.i)];x[d.f]=d.f==="subject"?canon(t.value.trim()):t.value.trim();show()}
  else if(d.g){I[d.g]=t.value;foot()}});
})();
