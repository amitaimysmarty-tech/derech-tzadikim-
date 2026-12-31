/* תרגום קודי המסכים בדשבורד לעברית. משנה רק את התצוגה, לא את הנתונים */
(function(){
var N={home:"מסך הבית",list:"רשימת הקברים",hillula:"ימי הילולה",about:"אודות",guide:"מדריך",luach:"לוח שנה עברי",tours:"טיולים ומסלולים",teh:"תהילים ותפילות","teh-ps":"ספר תהילים","teh-pr":"תפילות בקבר","teh-tk":"התיקון הכללי",reels:"רילס",admin:"מסך ניהול"};
var G={};
function he(n){var o="",v=[[100,"ק"],[90,"צ"],[80,"פ"],[70,"ע"],[60,"ס"],[50,"נ"],[40,"מ"],[30,"ל"],[20,"כ"],[10,"י"],[9,"ט"],[8,"ח"],[7,"ז"],[6,"ו"],[5,"ה"],[4,"ד"],[3,"ג"],[2,"ב"],[1,"א"]];
 v.forEach(function(p){while(n>=p[0]){if(n===15){o+="טו";n=0}else if(n===16){o+="טז";n=0}else{o+=p[1];n-=p[0]}}});return o}
function tr(k){var m;
 if(N.hasOwnProperty(k))return N[k];
 if(m=k.match(/^teh-ps-(\d{1,3})$/))return "תהילים פרק "+he(+m[1]);
 if(k.indexOf("g-")===0&&G[k.slice(2)])return "קבר: "+G[k.slice(2)];
 if(k.indexOf("reels?")===0)return "רילס";
 return null}
function run(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
 while(n=w.nextNode()){if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName))continue;
  var k=n.nodeValue.trim(),t=k&&tr(k);if(t)n.nodeValue=n.nodeValue.replace(k,function(){return t})}}
function walk(o){if(!o||typeof o!=="object")return;var nm=o.name||o.n||o.title;if(o.id!=null&&typeof nm==="string")G[o.id]=nm;for(var i in o)walk(o[i])}
run();
new MutationObserver(run).observe(document.body,{childList:true,subtree:true,characterData:true});
["data.json","places.json","world.json"].forEach(function(f){fetch(f).then(function(r){return r.json()}).then(function(d){walk(d);run()}).catch(function(){})});
})();
