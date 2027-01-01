/* מדידת שימוש אנונימית */
(function(){
if(!window.firebase||!firebase.apps.length)return;
var S={},last=Date.now();
function add(path){S[path]=(S[path]||0)+1}
function gid(){var h=location.hash.slice(1);return h.indexOf("g-")===0?h.slice(2).replace(/[^\w-]/g,""):""}
function ev(f,k){add("f."+f);var g=gid();if(g&&k)add("g."+g+"."+k)}
function page(){var g=gid();if(g){add("f.grave");add("g."+g+".v")}else add("f."+(location.hash.slice(1).split("=")[0].replace(/[^\w-]/g,"")||"home"))}
addEventListener("hashchange",page);page();add("s");
addEventListener("appinstalled",function(){add("inst")});
document.addEventListener("click",function(e){var b=e.target.closest("a,button");if(!b)return;var h=b.href||"",x=b.textContent;
 if(/waze\.com\/ul|maps\/dir/.test(h))ev("navigate","n");else if(x.indexOf("הוסף לסיור")>-1)ev("trip","t");else if(/שתף|שיתוף/.test(x))ev("share","s")},true);
function flush(){if(document.visibilityState==="visible"||S.pend)S.sec=(S.sec||0)+Math.min(60,Math.round((Date.now()-last)/1000));last=Date.now();
 var u=firebase.auth().currentUser,keys=Object.keys(S);if(!u||!keys.length)return;var inc=firebase.firestore.FieldValue.increment,d={};
 keys.forEach(function(k){if(!S[k])return;var p=k.split("."),o=d;while(p.length>1){var n=p.shift();o=o[n]=o[n]||{}}o[p[0]]=inc(S[k])});S={};
 firebase.firestore().doc("stats/"+new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Jerusalem"})).set(d,{merge:true}).catch(function(){})}
setInterval(function(){if(document.visibilityState==="visible")flush();else last=Date.now()},30000);
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden"){S.pend=1;delete S.pend;S.sec=(S.sec||0)+Math.min(60,Math.round((Date.now()-last)/1000));last=Date.now();flush()}else last=Date.now()});
})();
