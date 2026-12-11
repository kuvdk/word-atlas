/* file: implementations may give index.html and freeport.html different storage areas.
   Carry only an existing legacy save to the new side-game route on first visit.
   It is never sent to a server, and never replaces a newer save. */
(function(){
if(location.protocol!=='file:')return;
const k='wordatlas.islands.v1';
if(location.pathname.endsWith('/freeport.html')&&location.hash.startsWith('#oldport=')){
try{const old=decodeURIComponent(location.hash.slice(9));if(old.length<100000&&old.startsWith('{')&&!localStorage.getItem(k)){let a=JSON.parse(old);if(a&&typeof a==='object'&&!Array.isArray(a))localStorage.setItem(k,old)}history.replaceState(null,'',location.pathname+location.search)}catch{}return}
document.addEventListener('click',e=>{let a=e.target.closest('a');if(!a||a.getAttribute('href')!=='freeport.html')return;try{let v=localStorage.getItem(k);if(v&&v.length<100000)a.href='freeport.html#oldport='+encodeURIComponent(v)}catch{}});
})();
