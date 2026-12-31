/* חיבור השיתוף ל-Firebase. בלי Firebase האתר ממשיך לעבוד כרגיל */
(function(){
if(!window.firebase||!firebase.apps.length)return;
var auth=firebase.auth(),db=firebase.firestore(),stop=[];
window.adminLogin=function(){auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(function(){toast("הכניסה לא הצליחה")})};
function none(){}
function watch(ref,fn){stop.push(ref.onSnapshot(fn,none))}
function doc(path,fn){watch(db.doc(path),function(s){if(s.exists)fn(s.data())})}
auth.onAuthStateChanged(function(u){
  if(!u){auth.signInAnonymously().catch(none);return}
  stop.forEach(function(f){f()});stop=[];
  sdb=db;myUid=u.uid;isOwnerV=false;subsAll={};
  watch(db.collection("ustories"),onStSnap);
  watch(db.collection("graves"),function(s){userShared=s.docs.map(function(d){return cleanG(d.data())}).filter(Boolean);render(false);route();updQueue()});
  doc("admin/locs",onLocs);
  doc("admin/hidden",function(v){var h={};(v.wiki||[]).forEach(function(i){h[i]=1});hiddenWiki=h;render(false);route()});
  watch(db.doc("admin/queue"),function(s){onQueue(s.exists?s.data():{});flushSubs().catch(none);flushStories()});
  updQueue();
  /* הרשאת מנהל נבדקת בשרת: רק מנהל מצליח לקרוא את התור */
  if(!u.isAnonymous)watch(db.collection("subs"),function(s){isOwnerV=true;subsAll={};s.docs.forEach(function(d){var v=d.data();subsAll[d.id]=Array.isArray(v.items)?v.items:[]});updQueue()});
});
})();
