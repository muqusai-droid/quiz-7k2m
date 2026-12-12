(function(){
var RAW=[
"foreign|أجنبي|From or connected with another country.|Learning a foreign language takes time.|p|c",
"new language|لغة جديدة|A language that you are starting to learn.|I want to learn a new language.|p|b",
"serious|جاد أو خطير بحسب السياق|Important and needing attention; also not joking.|Pollution is a serious problem.|p|c",
"social|اجتماعي|Connected with meeting people or life in society.|Social activities help people make friends.|p|b",
"problems|مشكلات|Things that are wrong or need a solution.|The city faces several problems.|p|b",
"issues|قضايا أو مشكلات بحسب السياق|Topics that people discuss; sometimes problems.|We discussed environmental issues.|p|c",
"difficulties|صعوبات|Things that are hard to do or deal with.|Students may face difficulties abroad.|p|c",
"practical|عملي|Useful in real life and possible to do.|We need a practical solution.|p|c",
"cause|يسبب أو سبب|To make something happen; also the reason it happens.|Traffic can cause stress.|p|c",
"living|العيش أو الإقامة|Having your home somewhere; also the activity of life.|Living abroad can be expensive.|p|b",
"staying|البقاء أو الإقامة المؤقتة|Remaining somewhere, often for a short time.|She is staying with her family.|p|b",
"being|كون الشخص أو الشيء في حالة ما|The -ing form of be; used to describe a state.|Being abroad can be challenging.|p|b",
"country|دولة أو بلد|An area of land with its own government.|She moved to another country.|p|b",
"place|مكان|A location where someone or something is.|This is a quiet place to study.|p|b",
"belief|اعتقاد|An idea that you think is true.|It is a common belief.|p|c",
"opportunity|فرصة|A chance to do something useful or positive.|This course is a good opportunity.|p|c",
"acquire|يكتسب|To get or learn something, such as a skill.|Students acquire new skills.|p|c",
"motivation|دافع أو حافز|The reason or feeling that makes you want to act.|Clear goals increase motivation.|p|c",
"desiring|الرغبة في شيء|Wanting something strongly; the -ing form of desire.|Desiring change is only the first step.|p|c",
"necessity|ضرورة|Something that you need and cannot easily live without.|Clean water is a necessity.|p|c",
"invention|اختراع|A new thing that someone has created.|The telephone was an important invention.|p|c",
"traditions|تقاليد|Customs that people follow over many years.|Families have different traditions.|p|c",
"mainly|بشكل رئيسي|Mostly; more than anything else.|The course is mainly online.|p|b",
"amount|كمية|How much there is of something.|The amount of waste increased.|p|b",
"content|محتوى|The information or material in a book, lesson or website.|The course content is useful.|p|c",
"quickly|بسرعة|Fast; in a short time.|Technology is changing quickly.|p|b",
"critics|منتقدون أو نقاد|People who judge something or say what is wrong with it.|Critics argue that the plan is costly.|p|c",
"argue|يجادل أو يرى مع تقديم حجة|To give reasons for an opinion; also to disagree in words.|Some people argue that education should be free.|p|c",
"discussion|نقاش|A conversation in which people share ideas about a topic.|We had a discussion about education.|p|b",
"struggle|يواجه صعوبة أو يكافح|To try hard to do something difficult.|Some students struggle with spelling.|p|c",
"in contrast|في المقابل|Used to show a clear difference between two things.|City life is busy. In contrast, village life is quiet.|p|c",
"process|عملية|A series of steps used to do or make something.|Learning is a gradual process.|p|c",
"techniques|أساليب أو تقنيات|Ways of doing something that need a skill.|Teachers use different techniques.|p|c",
"encourage|يشجع|To help someone feel ready or willing to do something.|Parents should encourage reading.|p|c",
"blended learning|التعلم المدمج|Learning that combines online study and classroom lessons.|Blended learning combines online and classroom study.|p|c",
"culture|ثقافة|The ideas, customs and way of life of a group of people.|Language is part of culture.|p|c",
"possible|ممكن|Able to happen or be done.|It is possible to study online.|p|b",
"situation|وضع أو حالة|What is happening and the conditions around it.|The situation improved.|p|b",
"moreover|علاوة على ذلك|Used to add another point or reason.|The course is useful. Moreover, it is free.|p|c",
"especially|خصوصًا|More than usual, or more than other people or things.|Exercise is useful, especially for office workers.|p|c",
"various|متنوع أو متعدد|Several different kinds of something.|There are various ways to learn.|p|c",
"nationalities|جنسيات|The countries that people legally belong to.|Students have different nationalities.|p|c",
"between|بين|In the space separating things, or connecting them.|There is a difference between the two methods.|p|b",
"education|تعليم|Learning and teaching knowledge and skills.|Education improves opportunities.|p|b",
"methodology|منهجية|The set of methods used in a study or activity.|The study uses a qualitative methodology.|p|c",
"overall|إجمالًا|Considering everything together; in general.|Overall, the results were positive.|p|c",
"approach|نهج أو طريقة تناول|A way of dealing with a problem or doing a task.|This approach is practical.|p|c",
"teacher|معلم|A person who helps others learn.|The teacher explained the lesson.|p|b",
"depend|يعتمد|To need or be affected by something; usually depend on.|Results depend on regular practice.|p|c",
"deliver|يوصل أو يقدم بحسب السياق|To take something to someone; also to give a lesson or talk.|Teachers deliver lessons online.|p|c",
"information|معلومات|Facts or details about something.|The website provides useful information.|p|b",
"child|طفل|A young human. Plural: children. Related: childhood.|My childhood was full of adventures.|f|b",
"young|صغير السن|Not old; having lived for a short time.|I am the youngest among my siblings.|f|b",
"elderly|كبير السن|Old. A polite word for older people.|I respect elderly people.|f|c",
"open-minded|منفتح الذهن|Ready to listen to new ideas and opinions.|I became open-minded because I deal with many people.|f|c",
"supportive|داعم|Giving help and encouragement.|My family has always been supportive of my decisions.|f|c",
"cheerful|مرح ومتفائل|Happy and positive.|I like her cheerful personality.|f|c",
"extroverted|اجتماعي منفتح|Outgoing and happy to be with other people.|She is very extroverted and makes friends easily.|f|c",
"introverted|انطوائي|Quiet and happier alone than with many people.|Because of the difficulties he faced, he became introverted.|f|c",
"generous|كريم|Happy to give time, money or help.|I am overwhelmed by the generosity of my friends.|f|c",
"understanding|متفهم|Kind and patient with other people's feelings.|My teacher was very understanding.|f|c",
"set an example|يضرب مثالًا / يكون قدوة|To behave in a way that others can copy.|My brothers set a good example of courage.|f|c",
"admire|يُعجب بـ / يقدّر|To respect and like someone for what they do.|His generosity is admired by many people.|f|c",
"role model|قدوة|A person that others want to copy.|She was a role model for girls of her age.|f|c",
"proud|فخور|Pleased about something that you or other people did.|My mother was proud of my hard work.|f|c",
"inspiring|ملهم|Making you want to do something good.|My teacher was an inspiring person.|f|c",
"over the years|على مر السنين|During a long period of time.|My family has not changed over the years.|f|c",
"mitigate|يخفف|To make something less serious or harmful.|Governments should mitigate the effects of climate change.|w|c",
"substantial|كبير / ملموس|Large in amount or importance.|A substantial number of people work from home.|w|c",
"consequently|وبالتالي|As a result.|Prices rose; consequently, fewer people bought cars.|w|c",
"a growing number of|عدد متزايد من|More and more.|A growing number of students study online.|w|c",
"widespread|منتشر على نطاق واسع|Found or happening in many places.|Obesity is a widespread problem.|w|c",
"address|يعالج / يتناول (مشكلة)|To try to solve a problem or deal with an issue.|The government must address the housing shortage.|w|c",
"outweigh|تفوق أهمية / ترجح كفتها|To be more important than something else.|The benefits outweigh the costs.|w|c",
"tackle|يتصدى لـ|To make an effort to deal with a difficult problem.|Cities must tackle air pollution.|w|c",
"significant|ملحوظ / مهم|Large or important enough to notice.|There was a significant increase in sales.|w|c",
"contribute to|يسهم في|To help to cause something.|Poor diet contributes to health problems.|w|c",
"lead to|يؤدي إلى|To cause something to happen.|Stress can lead to illness.|w|c",
"result in|ينتج عنه / يسفر عن|To cause something as an effect.|Heavy traffic results in long delays.|w|c",
"facilitate|يسهّل|To make something easier.|Technology facilitates communication.|w|c",
"enhance|يعزز / يحسّن|To improve the quality of something.|Games can enhance learning.|w|c",
"promote|يشجع / يروّج|To support something so that it grows.|Schools should promote healthy habits.|w|c",
"fundamental|أساسي|Basic and very important.|Education is a fundamental right.|w|c",
"inevitable|حتمي|Impossible to avoid.|Some change is inevitable.|w|c",
"the majority of|غالبية|Most of a group.|The majority of people prefer cities.|w|c",
"in the long run|على المدى البعيد|After a long time; in the future.|Saving money pays off in the long run.|w|c",
"play a key role|يؤدي دورًا رئيسيًا|To be very important in a situation.|Parents play a key role in a child's education.|w|c",
"raise awareness|رفع الوعي|To make people notice and understand an issue.|Campaigns raise awareness of recycling.|w|c",
"a wide range of|مجموعة واسعة من|Many different kinds of something.|The course offers a wide range of subjects.|w|c",
"detrimental|ضار|Causing harm or damage.|Junk food is detrimental to health.|w|c",
"beneficial|مفيد|Having a good effect.|Exercise is beneficial for everyone.|w|c",
"adopt|يعتمد / يتبنى|To start using a new method or idea.|Many companies have adopted remote work.|w|c",
"implement|ينفّذ|To put a plan or rule into action.|The school will implement new rules.|w|c",
"sustainable|مستدام|Able to continue without harming the environment.|We need sustainable sources of energy.|w|c",
"drawback|عيب / سلبية|A disadvantage of something.|One drawback of online study is isolation.|w|c",
"to be honest|بصراحة|Used to say what you really think.|To be honest, I prefer studying at night.|s|c",
"it depends on|يعتمد على|Used when the answer changes in different situations.|It depends on the weather.|s|c",
"as far as I'm concerned|بالنسبة لي|Used to give your own opinion.|As far as I'm concerned, health is more important than money.|s|c",
"be keen on|متحمس لـ / يحب بشدة|To like something very much.|I'm keen on learning new languages.|s|c",
"be really into|مهتم جدًا بـ|To be very interested in something.|I'm really into football.|s|c",
"can't stand|لا أطيق|To dislike something very much.|I can't stand noisy places.|s|c",
"one of the main reasons|أحد الأسباب الرئيسية|Used to give an important reason.|One of the main reasons is the cost.|s|c",
"on the other hand|من ناحية أخرى|Used to give a different point of view.|The city is exciting. On the other hand, it is expensive.|s|c",
"hang out with|يقضي وقتًا مع|To spend free time with someone.|I often hang out with my cousins.|s|c",
"get along with|ينسجم مع|To have a good relationship with someone.|I get along with my colleagues.|s|c",
"grow up|يكبر / ينشأ|To change from a child to an adult.|I grew up in a small town.|s|c",
"look forward to|يتطلع إلى|To be happy about something that will happen.|I'm looking forward to the weekend.|s|c",
"from my point of view|من وجهة نظري|Used to give your opinion.|From my point of view, online classes are useful.|s|c",
"to some extent|إلى حد ما|Partly, but not completely.|To some extent, I agree with this idea.|s|c",
"quite a few|عدد لا بأس به|A fairly large number.|Quite a few of my friends live abroad.|s|c",
"used to|كنت أفعل (عادة سابقة)|Used for a habit or state in the past.|I used to play football every day.|s|c",
"be good at|بارع في|To do something well.|She is good at solving problems.|s|c",
"spend time on|يقضي وقتًا في|To use time for an activity.|I spend a lot of time on my studies.|s|c",
"crucial|حاسم / بالغ الأهمية|Extremely important. Use it instead of important.|Sleep is crucial for good health.|r|c",
"vital|حيوي|Absolutely necessary.|Water is vital for life.|r|c",
"rise|يرتفع / ارتفاع|To go up; an increase.|Prices continue to rise.|r|c",
"decline|يتراجع / تراجع|To become less; a fall.|The number of readers has declined.|r|c",
"obtain|يحصل على|To get something. Use it instead of get.|Students can obtain a visa online.|r|c",
"purchase|يشتري|To buy something. Use it instead of buy.|Many people purchase goods online.|r|c",
"assist|يساعد|To help someone. Use it instead of help.|Volunteers assist elderly people.|r|c",
"require|يتطلب|To need something. Use it instead of need.|This job requires experience.|r|c",
"indicate|يشير إلى / يدل على|To show that something is true.|The results indicate a clear trend.|r|c",
"demonstrate|يُظهر / يثبت|To show clearly.|The study demonstrates the benefits of exercise.|r|c",
"individuals|أفراد|People, seen as separate persons.|Individuals have different needs.|r|c",
"numerous|عديدة|Many.|Numerous studies support this idea.|r|c",
"residents|سكان|People who live in a place.|Residents complained about the noise.|r|c",
"concern|قلق / يقلق|A worry; to worry someone.|Pollution is a major concern.|r|c",
"a variety of|تشكيلة متنوعة من|Many different kinds.|Shops sell a variety of products.|r|c",
"approximately|تقريبًا|About; not exactly.|Approximately half of the students passed.|r|c",
"however|لكن / مع ذلك|Used to add a contrasting point.|Cars are fast. However, they cause pollution.|l|c",
"whereas|بينما|Used to compare two different things.|Cities are crowded, whereas villages are quiet.|l|c",
"as a result|نتيجة لذلك|Used to show the effect of something.|It rained heavily. As a result, the match was cancelled.|l|c",
"in addition|بالإضافة إلى ذلك|Used to add another point.|In addition, the course is cheap.|l|c",
"nevertheless|ومع ذلك|In spite of what was just said.|The test was hard. Nevertheless, most students passed.|l|c",
"furthermore|علاوة على ذلك|Used to add a stronger point.|The plan is expensive. Furthermore, it is slow.|l|c",
"for instance|على سبيل المثال|Used to give an example.|Some jobs, for instance teaching, need patience.|l|c",
"therefore|لذلك|For that reason.|Costs rose; therefore, prices increased.|l|c",
"although|رغم أنّ|Used to show a contrast inside one sentence.|Although it was late, we kept working.|l|c",
"despite|رغم|Used before a noun to show a contrast.|Despite the rain, they played outside.|l|c",
"similarly|وبالمثل|In the same way.|Cars cause pollution. Similarly, planes affect the air.|l|c",
"in conclusion|في الختام|Used to start the final summary.|In conclusion, technology has more benefits than risks.|l|c"
];
var CAT={p:"كلماتي",f:"الأسرة والأشخاص",w:"Writing",s:"Speaking",r:"Paraphrase",l:"Linking"};
var W=RAW.map(function(l){var a=l.split("|");return{w:a[0],ar:a[1],en:a[2],ex:a[3],c:a[4],b:a[5]==="b"}});
var $=function(i){return document.getElementById(i)},DAY=864e5,INT=[0,1,3,7,14,30],KEY="ielts.v1";
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var S={},cat="",qs="",shown=20,run=null;
try{S=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){S={}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(pt);pt=setTimeout(push,800)}
function st(w){return S[w.w]||null}
function mastered(w){var s=st(w);return !!s&&s.k>=4}
function isDue(w){var s=st(w);return !!s&&s.d<=Date.now()}
function status(w){return w.b?"أساسي":!st(w)?"جديد":mastered(w)?"متقن":"قيد التعلّم"}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function speak(t){try{var u=new SpeechSynthesisUtterance(t);u.lang="en-GB";u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
function inCat(){return W.filter(function(w){return !cat||w.c===cat})}
function bl(w){var i=w.ex.toLowerCase().indexOf(w.w.toLowerCase());if(i<0)return null;var a=w.ex.charAt(i-1),b=w.ex.charAt(i+w.w.length);if(/[a-z]/i.test(a)||/[a-z]/i.test(b))return null;return w.ex.slice(0,i)+"_____"+w.ex.slice(i+w.w.length)}
function show(v){$("home").hidden=v!=="home";$("play").hidden=v==="home";window.scrollTo(0,0)}
function play(h){$("play").innerHTML=h}
function bar(i,n,t){return'<div class="tp"><button class="btn ghost" data-a="end" style="padding:6px 14px">× إنهاء</button><span>'+t+' '+Math.min(i+1,n)+' / '+n+'</span></div><div class="tr"><i style="width:'+Math.round(i/n*100)+'%"></i></div>'}
function back(w){return'<div style="margin-top:14px;border-top:1px solid var(--line);padding-top:12px"><div style="font-size:20px;font-weight:700">'+esc(w.ar)+'</div><div dir="ltr" style="color:var(--mut);margin-top:6px">'+esc(w.en)+'</div><div class="ex">'+esc(w.ex)+'</div></div>'}
function home(){show("home");
  var act=W.filter(function(w){return !w.b}),due=act.filter(isDue),nw=act.filter(function(w){return !st(w)}),ms=W.filter(mastered);
  var left=Math.max(0,Math.ceil((new Date(2027,0,24)-new Date())/DAY));
  $("sub").textContent="امتحانك بعد "+left+" يوم";
  var pool=inCat().filter(function(w){return !w.b||true});
  var list=pool.filter(function(w){var t=(w.w+" "+w.ar+" "+w.en).toLowerCase();return !qs||t.indexOf(qs.toLowerCase())>=0});
  var todayN=due.length+Math.min(10,nw.length);
  var h='<a class="bk" href="self.html">← اختبر نفسك</a><div class="mg"><div><small>الكلمات</small><b>'+W.length+'</b></div><div><small>متقنة</small><b style="color:var(--ok)">'+ms.length+'</b></div><div><small>للمراجعة اليوم</small><b style="color:#B45309">'+todayN+'</b></div></div>';
  h+=synHTML();h+='<div class="cps">'+['',"p","f","w","s","r","l"].map(function(c){return'<button class="cp'+(cat===c?" on":"")+'" data-a="cat" data-c="'+c+'">'+(c?CAT[c]:"الكل")+'</button>'}).join("")+'</div>';
  h+='<div class="card"><button class="btn" data-a="rv" style="width:100%">ابدأ مراجعة اليوم</button><div class="row" style="margin-top:8px"><button class="btn ghost" data-a="qz" style="flex:1">اختبار (10)</button><button class="btn ghost" data-a="sp" style="flex:1">إملاء (10)</button></div><div class="mut" style="font-size:12px;margin-top:8px">المراجعة تستثني الكلمات الأساسية وتبقيها في الاختبار والإملاء. التقدم محفوظ في هذا المتصفح فقط.</div></div>';
  h+='<input id="srch" placeholder="ابحث عن كلمة" value="'+esc(qs)+'" style="margin:10px 0" autocomplete="off">';
  h+='<div id="wl">'+listHTML(list)+'</div>';
  $("home").innerHTML=h}
function listHTML(list){var h=list.slice(0,shown).map(function(w){var s=status(w),k=s==="متقن"?" m":s==="قيد التعلّم"?" l":"";
  return'<div class="wr" data-a="tg"><div class="wh"><b dir="ltr">'+esc(w.w)+'</b><span class="a">'+esc(w.ar)+'</span><span class="stc'+k+'">'+s+'</span></div><div class="wd" hidden><div dir="ltr" style="color:var(--mut)">'+esc(w.en)+'</div><div class="ex">'+esc(w.ex)+'</div><button class="btn ghost" data-a="say" data-w="'+esc(w.w)+'" style="margin-top:8px;padding:6px 14px">🔊 نطق</button></div></div>'}).join("");
  if(list.length>shown)h+='<button class="btn ghost" data-a="more" style="width:100%">عرض المزيد ('+(list.length-shown)+')</button>';
  return h||'<div class="mut" style="text-align:center;padding:20px">لا توجد نتائج</div>'}
function rv(){var act=inCat().filter(function(w){return !w.b});var due=act.filter(isDue).sort(function(a,b){return st(a).d-st(b).d});var nw=act.filter(function(w){return !st(w)}).slice(0,10);
  run={m:"r",q:due.concat(nw).slice(0,25),i:0,n0:0,again:{},g:[0,0,0],rev:false};run.n0=run.q.length;
  if(!run.q.length){play('<div class="card" style="text-align:center">لا توجد كلمات للمراجعة الآن. ارجع لاحقًا أو جرّب الاختبار.<button class="btn" data-a="end" style="width:100%;margin-top:12px">رجوع</button></div>');show("play");return}
  show("play");rCard()}
function rCard(){var r=run;if(r.i>=r.q.length)return rDone();var w=r.q[r.i];
  play(bar(r.i,r.q.length,"مراجعة")+'<div class="card" style="text-align:center;padding:26px 16px"><div class="mut" style="font-size:13px">'+CAT[w.c]+'</div><div dir="ltr" style="font-size:30px;font-weight:700;margin:8px 0">'+esc(w.w)+'</div><button class="btn ghost" data-a="say" data-w="'+esc(w.w)+'" style="padding:6px 14px">🔊 نطق</button>'+(r.rev?back(w)+'<div class="gr"><button class="btn ghost" data-a="g" data-g="0">ما أعرفها</button><button class="btn ghost" data-a="g" data-g="1">تقريبًا</button><button class="btn" data-a="g" data-g="2">أعرفها</button></div>':'<button class="btn" data-a="reveal" style="margin-top:16px;width:100%">أظهر المعنى</button>')+'</div>')}
function grade(g){var r=run,w=r.q[r.i],retry=r.i>=r.n0,s=S[w.w]||{k:0,d:0,sp:0},had=!!S[w.w];
  if(g===0){s.k=0;s.d=Date.now()+DAY;if(!r.again[w.w]){r.again[w.w]=1;r.q.push(w)}}
  else if(!retry){if(g===1){s.k=Math.max(s.k,1);s.d=Date.now()+2*DAY}else{s.k=had&&s.k>0?Math.min(5,s.k+1):2;s.d=Date.now()+INT[s.k]*DAY}}
  else if(!had||!s.d){s.d=Date.now()+DAY}
  if(!retry)r.g[g]++;s.u=Date.now();S[w.w]=s;save();r.i++;r.rev=false;rCard()}
function rDone(){var g=run.g;play('<div class="card" style="text-align:center"><div style="font-size:40px">🎉</div><h2>انتهت مراجعة اليوم</h2><div class="mut">أعرفها '+g[2]+' · تقريبًا '+g[1]+' · ما أعرفها '+g[0]+'</div><div class="mut" style="margin-top:8px;font-size:13px">الكلمات اللي ما تعرفها ترجع لك غدًا، والتي تعرفها تتباعد (3 ثم 7 ثم 14 ثم 30 يومًا).</div><button class="btn" data-a="end" style="width:100%;margin-top:14px">رجوع</button></div>')}
function mkQ(w,pool){var same=pool.filter(function(x){return x.c===w.c&&x.w!==w.w}),oth=shuffle(same.length>=3?same:pool.filter(function(x){return x.w!==w.w})).slice(0,3),types=["ar","en"];if(bl(w))types.push("blank");
  var t=types[Math.floor(Math.random()*types.length)],all=shuffle(oth.concat([w])),o;
  if(t==="ar")o=all.map(function(x){return{t:x.ar,ok:x===w}});else o=all.map(function(x){return{t:x.w,ok:x===w,l:1}});
  return{w:w,t:t,o:o,p:t==="ar"?w.w:t==="en"?w.en:bl(w)}}
function qz(){var pool=inCat();if(pool.length<4)pool=W;var pick=shuffle(pool).slice(0,10);
  run={m:"q",q:pick.map(function(w){return mkQ(w,pool)}),i:0,ok:0,bad:[],a:false};show("play");qCard()}
function qCard(){var r=run;if(r.i>=r.q.length)return qDone();var q=r.q[r.i];
  var ask=q.t==="ar"?"ما معنى هذه الكلمة؟":q.t==="en"?"أي كلمة تناسب هذا المعنى؟":"أكمل الجملة بالكلمة المناسبة";
  play(bar(r.i,r.q.length,"اختبار")+'<div class="card"><div class="mut" style="font-size:13px">'+ask+'</div><div dir="ltr" style="font-size:'+(q.t==="ar"?"28":"18")+'px;font-weight:700;margin:10px 0;text-align:left">'+esc(q.p)+'</div>'+q.o.map(function(x,i){return'<button class="opt" data-a="pk" data-i="'+i+'"'+(x.l?' dir="ltr" style="text-align:left"':'')+'>'+esc(x.t)+'</button>'}).join("")+'<div id="fb"></div></div>')}
function pick(i){var r=run,q=r.q[r.i];if(r.a)return;r.a=true;var bs=document.querySelectorAll(".opt");
  q.o.forEach(function(x,k){if(x.ok)bs[k].classList.add("ok")});
  if(q.o[i].ok)r.ok++;else{bs[i].classList.add("no");r.bad.push(q.w);var s=S[q.w.w]||{k:0,d:0,sp:0};s.k=0;s.d=Date.now()+DAY;s.u=Date.now();S[q.w.w]=s;save()}
  $("fb").innerHTML='<div class="ex">'+esc(q.w.w)+' — '+esc(q.w.ar)+'<br>'+esc(q.w.ex)+'</div><button class="btn" data-a="nx" style="width:100%;margin-top:12px">التالي</button>'}
function qDone(){var r=run;play('<div class="card" style="text-align:center"><div style="font-size:36px;font-weight:700">'+r.ok+' / '+r.q.length+'</div><div class="mut">نتيجة الاختبار</div>'+(r.bad.length?'<div style="margin-top:14px;text-align:start"><b>راجع هذي الكلمات:</b>'+r.bad.map(function(w){return'<div class="ex">'+esc(w.w)+' — '+esc(w.ar)+'</div>'}).join("")+'</div>':'<div style="margin-top:12px">ممتاز، لا أخطاء 👏</div>')+'<div class="row" style="margin-top:14px"><button class="btn ghost" data-a="qz" style="flex:1">اختبار آخر</button><button class="btn" data-a="end" style="flex:1">رجوع</button></div></div>')}
function sp(){var pool=inCat();var pick=shuffle(pool).sort(function(a,b){return ((S[b.w]&&S[b.w].sp)||0)-((S[a.w]&&S[a.w].sp)||0)}).slice(0,10);
  run={m:"s",q:pick,i:0,ok:0,bad:[],st:"a"};show("play");sCard()}
function norm(s){return String(s).toLowerCase().replace(/[’]/g,"'").replace(/\s+/g," ").trim()}
function sCard(){var r=run;if(r.i>=r.q.length)return sDone();var w=r.q[r.i];
  var hint=w.w.charAt(0)+" … ("+w.w.replace(/\s/g,"").length+" حرف)";
  play(bar(r.i,r.q.length,"إملاء")+'<div class="card"><div class="mut" style="font-size:13px">'+(r.st==="a"?"اكتب الكلمة أو العبارة من الذاكرة":"اكتبها مرة أخرى وأنت تنظر إليها")+'</div><div style="font-size:20px;font-weight:700;margin-top:8px">'+esc(w.ar)+'</div><div dir="ltr" style="color:var(--mut);margin-top:6px;text-align:left">'+esc(w.en)+'</div>'+(r.st==="a"?'<div class="mut" dir="ltr" style="text-align:left;margin-top:6px">'+esc(hint)+'</div>':'<div dir="ltr" style="font-size:26px;font-weight:700;margin-top:10px;text-align:left">'+esc(w.w)+'</div>')+'<input id="si" class="sp" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"><div id="fb"></div><button class="btn" data-a="chk" style="width:100%;margin-top:12px">تحقق</button></div>');
  var i=$("si");if(i){i.focus();i.onkeydown=function(e){if(e.key==="Enter")chk()}}}
function chk(){var r=run,w=r.q[r.i],v=norm($("si").value);if(!v){$("fb").innerHTML='<div style="color:var(--bad);margin-top:8px">اكتب إجابتك أولًا</div>';return}
  var ok=v===norm(w.w);
  if(r.st==="a"){if(ok){r.ok++;r.i++;sCard();return}
    r.bad.push(w);var s=S[w.w]||{k:0,d:0,sp:0};s.sp=(s.sp||0)+1;s.k=0;s.d=Date.now()+DAY;s.u=Date.now();S[w.w]=s;save();r.st="b";sCard();return}
  if(ok){r.st="a";r.i++;sCard()}else{$("fb").innerHTML='<div style="color:var(--bad);margin-top:8px">ليست مطابقة. انسخها حرفًا بحرف.</div>'}}
function sDone(){var r=run;play('<div class="card" style="text-align:center"><div style="font-size:36px;font-weight:700">'+r.ok+' / '+r.q.length+'</div><div class="mut">صحيحة من الذاكرة من أول مرة</div>'+(r.bad.length?'<div style="margin-top:14px;text-align:start"><b>كلمات تحتاج تدريب:</b>'+r.bad.map(function(w){return'<div class="ex">'+esc(w.w)+' — '+esc(w.ar)+'</div>'}).join("")+'</div>':'<div style="margin-top:12px">إملاء ممتاز 👏</div>')+'<div class="row" style="margin-top:14px"><button class="btn ghost" data-a="sp" style="flex:1">إملاء آخر</button><button class="btn" data-a="end" style="flex:1">رجوع</button></div></div>')}
document.addEventListener("click",function(e){var b=e.target.closest("[data-a]");if(!b)return;var a=b.dataset.a;
  if(a==="cat"){cat=b.dataset.c;shown=20;home()}
  else if(a==="more"){shown+=20;home()}
  else if(a==="tg"){if(e.target.closest("[data-a=say]")){speak(e.target.closest("[data-a=say]").dataset.w);return}var d=b.querySelector(".wd");d.hidden=!d.hidden}
  else if(a==="say"){speak(b.dataset.w)}
  else if(a==="rv")rv();else if(a==="qz")qz();else if(a==="sp")sp();
  else if(a==="reveal"){run.rev=true;rCard()}
  else if(a==="g")grade(Number(b.dataset.g));
  else if(a==="pk")pick(Number(b.dataset.i));
  else if(a==="nx"){run.i++;run.a=false;qCard()}
  else if(a==="chk")chk();
  else if(a==="end"){run=null;home()}});
document.addEventListener("input",function(e){if(e.target.id==="srch"){qs=e.target.value;shown=20;var l=inCat().filter(function(w){var t=(w.w+" "+w.ar+" "+w.en).toLowerCase();return !qs||t.indexOf(qs.toLowerCase())>=0});$("wl").innerHTML=listHTML(l)}});
var CODE="",pt=null,syncState="",E="https://quiz-api.muqusai.workers.dev/",NAME="الوالد";
try{CODE=localStorage.getItem("ielts.code")||""}catch(e){}
function api(b){return fetch(E,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(b)}).then(function(r){return r.json()})}
function push(){if(!CODE)return Promise.resolve();return api({action:"vput",name:NAME,code:CODE,data:S}).then(function(d){syncState=d.ok?"ok":"bad";paint()}).catch(function(){syncState="off";paint()})}
function merge(r){Object.keys(r||{}).forEach(function(k){var a=S[k],b=r[k];if(!a||(b.u||0)>(a.u||0))S[k]=b});try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function vget(code){return fetch(E+"?action=vget&name="+encodeURIComponent(NAME)+"&code="+encodeURIComponent(code)).then(function(r){return r.json()})}
function pull(){return vget(CODE).then(function(d){if(!d.ok){syncState="bad";return}merge(d.data);return push()}).catch(function(){syncState="off"})}
function synHTML(){var h;
  if(!CODE)h='<div class="card" style="margin-bottom:10px"><b>احفظ تقدّمك بشكل دائم</b><div class="mut" style="font-size:13px;margin:4px 0 8px">أدخل رمز «اختبر نفسك» مرة واحدة، فيتزامن تقدمك بين كل أجهزتك.</div><div class="row"><input id="scode" type="password" inputmode="numeric" autocomplete="off" placeholder="الرمز" style="flex:1"><button class="btn" data-a="sc">حفظ</button></div><div id="scm" class="err"></div></div>';
  else h='<div class="mut" style="font-size:13px;margin-bottom:8px">'+(syncState==="off"?"⚠️ تعذّر الاتصال، التقدم محفوظ على هذا الجهاز وسيتزامن لاحقًا":syncState==="bad"?"⚠️ الرمز لم يعد صحيحًا، أعد إدخاله من «اختبر نفسك»":"☁️ تقدمك محفوظ في حسابك على كل أجهزتك")+'</div>';
  return'<div id="syn">'+h+'</div>'}
function paint(){var el=$("syn");if(el)el.outerHTML=synHTML()}
document.addEventListener("click",function(e){var b=e.target.closest("[data-a=sc]");if(!b)return;var v=$("scode").value.trim();if(!v){$("scm").textContent="اكتب الرمز";return}
  $("scm").textContent="جارٍ التحقق...";
  vget(v).then(function(d){if(!d.ok){$("scm").textContent=d.err==="locked"?"محاولات كثيرة، انتظر قليلًا":"الرمز غير صحيح";return}
    CODE=v;try{localStorage.setItem("ielts.code",v)}catch(e){}merge(d.data);syncState="ok";push().then(function(){home()})}).catch(function(){$("scm").textContent="تعذّر الاتصال"})});
home();
if(CODE)pull().then(function(){if(!run)home()});
})();
