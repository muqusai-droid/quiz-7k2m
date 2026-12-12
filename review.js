(function(){
var e=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var h=function(s){var x=0;for(var i=0;i<s.length;i++)x=(x*31+s.charCodeAt(i))|0;return x};
function order(it){var o=it.options.slice();if(o.length===2&&o.indexOf("True")>=0)return["True","False"];return o.sort(function(a,b){return h(it.q+a)-h(it.q+b)})}
window.renderReview=function(box,R,mode){
  var EN=document.documentElement.lang==="en",L=function(ar,en){return EN?en:ar};
  var items=R.items,wrong=items.filter(function(x){return!x.ok}).length;mode=mode||(wrong?"w":"a");
  var head='<div class="rvh en">'+e(R.title)+'</div><div class="rvs">'+L("محاولة","Attempt")+' '+R.attempt+': '+R.score+' '+L("من","of")+' '+R.total+' · '+L("الأخطاء","Mistakes")+' '+wrong+'</div>'+
   (R.saved?'':'<div class="note">'+L("هذه محاولة قديمة: إجاباتك فيها لم تُحفظ، لكن تظهر لك الأسئلة التي أخطأت فيها والإجابة الصحيحة والحل.","This is an old attempt: your answers weren\'t saved, but you can still see the questions you missed, the correct answers and the solutions.")+'</div>')+
   '<div class="tabs"><button type="button" class="tab'+(mode==="w"?" on":"")+'" data-m="w">'+L("الأخطاء","Mistakes")+' ('+wrong+')</button><button type="button" class="tab'+(mode==="a"?" on":"")+'" data-m="a">'+L("كل الأسئلة","All questions")+' ('+items.length+')</button></div>';
  var body=items.map(function(x,i){
    if(mode==="w"&&x.ok)return"";
    var opts=order(x).map(function(o,k){
      var c="ol",t="";
      if(o===x.answer){c+=" ok";t=(o===x.picked)?L("إجابتك وهي الصحيحة","Your answer, correct"):L("الإجابة الصحيحة","Correct answer")}else if(o===x.picked){c+=" no";t=L("إجابتك","Your answer")}
      return'<div class="'+c+'"><i>'+"ABCDEF"[k]+'</i><span>'+e(o)+'</span>'+(t?'<em>'+t+'</em>':'')+'</div>'}).join("");
    var msg=x.ok?"":(R.saved?(x.picked?"":'<div class="mut">'+L("لم تُجب عن هذا السؤال","You didn\'t answer this question")+'</div>'):'<div class="mut">'+L("إجابتك في هذه المحاولة غير محفوظة","Your answer for this attempt wasn\'t saved")+'</div>');
    var why=x.why?(x.ok?'<details class="why"><summary>'+L("طريقة الحل","How to solve")+'</summary>'+e(x.why)+'</details>':'<div class="why"><b>'+L("طريقة الحل","How to solve")+'</b>'+e(x.why)+'</div>'):"";
    return'<div class="rv '+(x.ok?"okq":"badq")+'"><div class="rqh"><span class="pill '+(x.ok?"g":"r")+'">'+(x.ok?L("صح","Correct"):L("خطأ","Wrong"))+'</span><span class="mut">'+L("سؤال","Question")+' '+(i+1)+'</span></div><div class="rq">'+e(x.q)+'</div>'+opts+msg+why+'</div>'}).join("");
  box.innerHTML=head+(body||'<div class="card perfect"><div>🏆</div><b>'+L("لا توجد أخطاء، أحسنت!","No mistakes, well done!")+'</b></div>');
  Array.prototype.forEach.call(box.querySelectorAll(".tab"),function(b){b.onclick=function(){window.renderReview(box,R,b.getAttribute("data-m"))}});
};
})();
