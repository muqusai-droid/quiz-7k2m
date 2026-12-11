(function(){
var AR=/[؀-ۿ]/;
function fix(){document.querySelectorAll("#q,.opt,.rq,.ans,.why,.qt b,#ttl,td.en,.rv .mut,.ol span,.rvh").forEach(function(e){if(AR.test(e.textContent)){e.style.direction="rtl";e.style.textAlign="right"}})}
new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});fix();
})();
