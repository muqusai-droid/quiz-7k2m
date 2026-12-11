async function retry(fn,n){for(let i=0;;i++){try{return await fn()}catch(e){if(i>=n)throw e;await new Promise(r=>setTimeout(r,800*(i+1)))}}}
const API={
  get(p){return retry(async()=>{const r=await fetch(CONFIG.endpoint+"?"+new URLSearchParams(p));return r.json()},3)},
  async post(b){const r=await fetch(CONFIG.endpoint,{method:"POST",headers:{"Content-Type":"text/plain"},body:JSON.stringify(b)});return r.json()}
};
const ERR={bad:"الاسم أو الرمز غير صحيح",locked:"تم إيقاف الدخول مؤقتًا بسبب محاولات خاطئة، حاول بعد 15 دقيقة",max:"انتهت محاولاتك لهذا الاختبار",closed:"هذا الاختبار غير متاح حاليًا",expired:"انتهت صلاحية الجلسة، ابدأ الاختبار من جديد",server:"حدث خطأ، حاول مرة أخرى"};
