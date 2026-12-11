(()=>{'use strict';
const $=x=>document.getElementById(x),e=v=>String(v??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[k]);
const books=window.ATLAS_BOOKS.sort((a,b)=>a.id.localeCompare(b.id));
function draw(){
 const g=$('grade').value,t=$('term').value,q=$('q').value.trim().toLocaleLowerCase();let nc=0,nu=0;
 $('list').innerHTML=books.filter(b=>(!g||b.grade===+g)&&(!t||b.term===t)).map(b=>{
 const rows=b.units.map((u,i)=>({u,i})).filter(({u,i})=>['unit '+(i+1),u.name,u.zh,u.anchor,u.goal,u.mission].join(' ').toLocaleLowerCase().includes(q));
 if(!rows.length)return '';nc++;nu+=rows.length;
 return '<section><div class="bookhead"><div><small>'+e(b.edition)+'</small><h2>'+e('一二三四五六'[b.grade-1]+'年级'+b.term)+'</h2></div><a href="'+e(b.source)+'" target="_blank" rel="noopener">查看分册来源</a></div><p class="note">'+e(b.note)+'</p><ol>'+rows.map(({u,i})=>'<li><span class="unit">UNIT '+String(i+1).padStart(2,'0')+'</span><div><h3><a href="../index.html?book='+b.id+'&amp;unit='+(i+1)+'">'+e(u.name)+'</a> <span>'+e(u.zh)+'</span></h3><p>'+e(u.goal)+'</p><p class="work"><b>寄出作品</b> '+e(u.mission)+'</p></div></li>').join('')+'</ol><p class="review"><b>册末</b> '+e(b.extra.join(' · '))+'　<a href="finale.html?book='+b.id+'">进入本册策展工坊</a></p></section>'
 }).join('')||'<section><h2>没有找到匹配的单元</h2><p>试试缩短关键词，或者清除年级和册次。</p></section>';
 $('total').textContent='当前显示 '+nc+' 册 · '+nu+' 个教学单元';
}
$('filter').addEventListener('submit',ev=>ev.preventDefault());$('filter').addEventListener('input',draw);
$('clear').onclick=()=>{$('filter').reset();draw();$('q').focus()};$('print').onclick=()=>window.print();draw()
})();
