/* Fog Harbor's in-game English reader. Reading does not send answers or touch quiz state. */
(function(g){
'use strict';
const H=g.Harbor, esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const $=s=>document.querySelector(s),bookKey='wordatlas.harbor.clips.v1',speedKey='wordatlas.harbor.speed.v1';
const icons={
 sound:'<path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M15 8c2 2 2 6 0 8m3-11c4 4 4 10 0 14"/>',
 pause:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
 save:'<path d="M6 4h12v17l-6-4-6 4z"/>',
 saved:'<path d="M6 4h12v17l-6-4-6 4z" fill="currentColor"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 book:'<path d="M12 6C9 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-7-1-10 1v14"/>',
 slow:'<path d="M3 16a9 9 0 1 1 18 0M12 14l-5-4"/><circle cx="12" cy="14" r="1.6"/>'
};
const svg=k=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+icons[k]+'</svg>';
const speaker='<span class="hr-speaker">'+svg('sound')+svg('pause')+'</span>';
let slow=false,clips=[],memoryOnly=false,origin=null,serial=0,active=null,focusWord=null;
const norm=t=>String(t).trim().toLowerCase().replaceAll('’',"'");
const lex=new Map(H.lex().map(([w,d])=>[norm(w),d]));
const indexOf=k=>/^s\d+$/.test(k)?Number(k.slice(1)):-1;
const split=s=>s.trim().split(/(?<=[.!?])\s+/u).filter(Boolean);
function filled(s,a){let vals=a.split(/\s*\/\s*/);return s.replace(/_{2,}/g,()=>vals.shift()||'___')}
function data(w,si,ctx){
 const item=g.HarborGlossary?.lookup(w,si,ctx);
 const pron=g.HarborIPA?.(w,ctx,si)||'';
 return {...item,word:w,meaning:item?.meaning||lex.get(norm(w))||'',ipa:pron,scene:si,context:ctx}
}
try{
 slow=localStorage.getItem(speedKey)==='slow';
 const v=JSON.parse(localStorage.getItem(bookKey)||'[]');
 if(Array.isArray(v))clips=v.filter(x=>x&&typeof x.word==='string'&&x.word.length<100&&typeof x.context==='string'&&x.context.length<700&&Number.isInteger(x.scene)&&x.scene>=-1&&x.scene<H.scenes().length).slice(0,5000);
}catch{}
function voice(text,label,css='',rate=''){
 return '<button type="button" class="hr-hear '+css+'" data-hr="sound" data-utter="'+esc(text)+'" data-tempo="'+rate+'" aria-label="'+esc(label)+'" title="'+esc(label)+'" aria-pressed="false">'+speaker+(css.includes('hr-caption')?'<span>'+esc(label)+'</span>':'')+'</button>'
}
function speed(){return '<button class="hr-tempo" type="button" data-hr="speed" aria-label="切换正常或慢速朗读" aria-pressed="'+slow+'">'+svg('slow')+'<span>'+(slow?'慢速 0.78×':'常速 1×')+'</span></button>'}
function token(w,si,ctx,cl=''){
 return '<button class="hr-word '+cl+'" type="button" lang="en" data-hr="word" data-scene="'+si+'" data-ctx="'+esc(ctx)+'" data-term="'+esc(w)+'" aria-haspopup="dialog" aria-label="查读 '+esc(w)+'">'+esc(w)+'</button>'
}
function words(s,si,context=s){
 const pat=/[A-Za-z]+(?:['’\-][A-Za-z]+)*/g;let last=0,out='';
 for(const m of s.matchAll(pat)){
   out+=esc(s.slice(last,m.index));
   out+=token(m[0],si,context);
   last=m.index+m[0].length;
 }
 return out+esc(s.slice(last));
}
function scene(text,si){
 const lines=split(text),many=lines.length>1;
 return '<section class="hr-reader" aria-label="英语点读"><div class="hr-rail">'+voice(text,many?'听全文':'听句子','hr-caption hr-lead')+speed()+'</div><div class="passage hr-text" lang="en">'+lines.map((s,j)=>'<div class="hr-sentence">'+(many?voice(s,'听第 '+(j+1)+' 句','hr-inline'):'')+'<span class="hr-verse">'+words(s,si)+'</span></div>').join('')+'</div><div class="hr-note">'+svg('book')+'<span>点英文单词听发音、查词义'+(/_{2,}/.test(text)?' · 空格读作 blank':'')+'</span></div></section>'
}
function wordLine(w){
 const d=data(w,-1,'');
 return '<div class="passage hr-wordline"><div><div class="hr-target">'+token(w,-1,'','hr-large')+'</div>'+(d.ipa?'<div class="hr-ipa">/'+esc(d.ipa)+'/</div>':'')+'</div>'+voice(w,'听单词','hr-lead hr-iconbig')+'</div><div class="hr-under">'+speed()+'<span>点单词查释义</span></div>'
}
function question(q,f){
 const si=indexOf(q.key),word=q.word||H.label(q.key)[0];
 if(si>=0)return scene(f?filled(q.passage,q.answer):q.passage,si);
 if(q.mode!=='spell'&&q.passage===word)return wordLine(word);
 if(f)return wordLine(word);
 if(q.mode==='spell'){
  // Never store the written solution on the spelling button or speak it without a click.
  return '<div class="passage hr-clue">'+esc(q.passage)+'</div><div class="hr-rail hr-dictation"><button type="button" class="hr-hear hr-caption hr-lead" data-hr="dictate" data-ref="'+esc(q.key)+'" aria-label="听英文提示" aria-pressed="false">'+speaker+'<span>听英文提示</span></button>'+speed()+'</div>'
 }
 return '<div class="passage hr-clue">'+esc(q.passage)+'</div><div class="hr-note">'+svg('sound')+'点喇叭试听，点选项作答</div>'
}
function option(q,o,i,act,f){
 const audible=/^[A-Za-z][A-Za-z\s’'/.\-]*$/.test(o);
 const ans='<button type="button" class="choice '+(f&&o===q.answer?'right':'')+'" data-a="'+act+'" data-v="'+i+'" '+(f?'disabled':'')+'><span>'+String.fromCharCode(65+i)+'</span><span>'+esc(o)+'</span></button>';
 return audible?'<div class="hr-chopt">'+ans+voice(o,'试听选项 '+String.fromCharCode(65+i)+'：'+o,'hr-op')+'</div>':ans
}
function prompt(q){
 const si=indexOf(q.key);
 return si>=0?words(q.prompt,si,q.passage):esc(q.prompt);
}
function explain(q){
 const si=indexOf(q.key);
 if(si<0)return esc(q.why);
 return words(q.why,si,filled(q.passage,q.answer))
}
function bank(w,c,id,flag){
 const si=indexOf(id),s=si<0?w:H.scenes()[si][2];
 return '<div class="hr-item"><button class="entry" data-a="entry" data-v="'+id+'"><b>'+esc(w)+'</b><span>'+esc(c)+'</span><i aria-label="查看详情">'+(flag?'!':'↗')+'</i></button>'+voice(s,(si<0?'听单词：':'听电文：')+w,'hr-op')+'</div>'
}
function file(id){
 const [word,zh]=H.label(id),si=indexOf(id),head='<h2 lang="en">'+esc(word)+'</h2>';
 if(si>=0)return head+'<p>'+esc(zh)+'</p>'+scene(H.scenes()[si][2],si);
 const d=data(word,-1,'');
 return head+'<p class="hr-ipa">'+(d.ipa?'美音参考 /'+esc(d.ipa)+'/':'')+'</p><p class="hr-dfn">'+esc(zh)+'</p><div class="hr-fileline">'+voice(word,'听发音','hr-caption hr-lead','normal')+voice(word,'慢速','hr-caption','slow')+star(d)+'</div>'
}
function key(d){return norm(d.word)+'#'+d.scene}
function marked(d){return clips.some(c=>key(d)===key(c))}
function star(d){return '<button type="button" class="hr-save" data-hr="mark" data-term="'+esc(d.word)+'" data-scene="'+d.scene+'" data-ctx="'+esc(d.context||'')+'" aria-pressed="'+marked(d)+'">'+svg(marked(d)?'saved':'save')+'<span>'+(marked(d)?'已收藏':'收藏')+'</span></button>'}
function saveStar(d){
 const was=marked(d);
 if(was)clips=clips.filter(x=>key(x)!==key(d));else clips.unshift({word:d.word,scene:d.scene,context:d.context});
 try{localStorage.setItem(bookKey,JSON.stringify(clips));memoryOnly=false}catch{memoryOnly=true}
 document.querySelectorAll('[data-hr="mark"]').forEach(el=>{if(key(d)===key(dataset(el))){el.setAttribute('aria-pressed',!was);el.innerHTML=svg(was?'save':'saved')+'<span>'+(was?'收藏':'已收藏')+'</span>'}});
 document.querySelectorAll('.hr-clip-count').forEach(el=>{el.textContent=clips.length});
 status(memoryOnly?'仅在本页保留，关闭后会丢失。':was?'已移出本机生词本。':'已存到词库研习室的「生词本」。');if(dialog.open)place()
}
function savedButton(){return '<button type="button" data-hr="book" class="hr-book">'+svg('save')+'生词本 <span class="hr-clip-count">'+clips.length+'</span></button>'}
function dataset(el){return {word:el.dataset.term,scene:Number(el.dataset.scene),context:el.dataset.ctx||''}}
function modalShell(){
 const d=document.createElement('dialog');d.id='hr-dictionary';d.className='hr-pop';d.setAttribute('aria-labelledby','hr-head');document.body.appendChild(d);
 d.addEventListener('click',e=>{if(e.target!==d)return;const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)shut()});
 d.addEventListener('cancel',e=>{e.preventDefault();shut()});
 return d
}
const dialog=modalShell();
function dismiss(){if(dialog.open)dialog.close();if(origin){origin.classList.remove('hr-picked');if(origin.isConnected)origin.focus({preventScroll:true})}origin=null;focusWord=null}
function shut(){stop();dismiss()}
function place(){
 if(!dialog.open)return;
 if(dialog.classList.contains('hr-collection')){dialog.style.removeProperty('left');dialog.style.removeProperty('top');return}
 const vw=document.documentElement.clientWidth,vh=window.visualViewport?.height||innerHeight;
 const r=origin?.getBoundingClientRect(),w=dialog.offsetWidth,h=dialog.offsetHeight;
 let left=r?r.left+r.width/2-w/2:(vw-w)/2,y=r?r.bottom+12:(vh-h)/2;
 if(y+h>vh-12&&r)y=r.top-h-12;
 if(vw<570){left=(vw-w)/2;y=vh-h-12;if(r&&r.bottom+8>y&&r.top>h+18)y=12}
 dialog.style.left=Math.max(10,Math.min(left,vw-w-10))+'px';dialog.style.top=Math.max(10,Math.min(y,vh-h-10))+'px'
}
function openPanel(el,html,collection=false){
 stop();origin=el;el.classList.add('hr-picked');dialog.classList.toggle('hr-collection',collection);
 dialog.innerHTML='<button type="button" data-hr="close" class="hr-close" aria-label="关闭读音与释义">'+svg('close')+'</button>'+html;
 dialog.showModal();place()
}
function lookup(el){
 const {word,scene:si,context:ctx}=dataset(el);const d=data(word,si,ctx);
 const root=d.lemma&&norm(d.lemma)!==norm(word)?'<div class="hr-base">原形 <b lang="en">'+esc(d.lemma)+'</b>'+(g.HarborAudio?.knows(d.lemma)?voice(d.lemma,'听原形 '+d.lemma,'hr-inline'):'')+'</div>':'';
 const phrase=d.phrase&&d.phraseMeaning?'<div class="hr-phrase"><b lang="en">'+esc(d.phrase)+'</b><span>'+esc(d.phraseMeaning)+'</span>'+(g.HarborAudio?.knows(d.phrase)?voice(d.phrase,'听短语 '+d.phrase,'hr-inline'):'')+'</div>':'';
 const html='<span class="hr-eyebrow">'+(si<0?'词汇卡 · WORD':'句中词义 · IN CONTEXT')+'</span><h2 id="hr-head" lang="en">'+esc(word)+'</h2>'+(d.ipa?'<div class="hr-ipa">美音参考　/'+esc(d.ipa)+'/</div>':'')+'<p class="hr-dfn">'+(d.pos?'<small>'+esc(d.pos)+'</small> ':'')+esc(d.meaning||'这里是缩写或名称，试试回听原句。')+'</p>'+root+phrase+'<div class="hr-fileline">'+voice(word,'再听','hr-caption hr-lead','normal')+voice(word,'慢速','hr-caption','slow')+star(d)+'</div>'+(si>=0&&ctx&&ctx!==word&&g.HarborAudio?.knows(ctx)?voice(ctx,'回听原句','hr-caption hr-context'):'')+'<div id="hr-card-message" class="hr-status" role="status"></div>';
 openPanel(el,html);focusWord=d;
 play(word,dialog.querySelector('.hr-lead'),slow?.78:1)
}
let bookPage=0;
function collection(el){
 const count=clips.length;bookPage=Math.max(0,Math.min(bookPage,Math.ceil(count/20)-1));
 const list=clips.slice(bookPage*20,bookPage*20+20).map(x=>{
  const d=data(x.word,x.scene,x.context);
  return '<section class="hr-list-item" data-speech-scene="'+x.scene+'"><div class="hr-list-head"><div><b lang="en">'+esc(x.word)+'</b> <span class="hr-ipa">'+(d.ipa?'/'+esc(d.ipa)+'/':'')+'</span></div>'+voice(x.word,'听单词：'+x.word,'hr-op')+'<button class="hr-remove" type="button" data-hr="remove" data-term="'+esc(x.word)+'" data-scene="'+x.scene+'" data-ctx="'+esc(x.context)+'" aria-label="移出 '+esc(x.word)+'">'+svg('saved')+'</button></div><p>'+esc(d.meaning)+'</p>'+(x.context&&x.context!==x.word&&x.scene>=0?'<div class="hr-origin">'+(g.HarborAudio?.knows(x.context)?voice(x.context,'听例句','hr-inline'):'')+'<span lang="en">'+esc(x.context)+'</span></div>':'')+'</section>'
 }).join('');
 const html='<span class="hr-eyebrow">PRIVATE LOG · 本机收藏</span><h2 id="hr-head">生词本 · '+count+'</h2>'+(count?'<p class="hr-small">点喇叭回听单词或原句；点书签移出收藏。</p>'+list:'<p>在电文中点一个英文单词，选择「收藏」，这里就会保留它和原句。</p>')+(count>20?'<div class="hr-fileline"><button class="hr-save" data-hr="book-prev" '+(bookPage===0?'disabled':'')+'>上一页</button><span>'+(bookPage+1)+' / '+Math.ceil(count/20)+'</span><button class="hr-save" data-hr="book-next" '+((bookPage+1)*20>=count?'disabled':'')+'>下一页</button></div>':'')+'<div id="hr-card-message" class="hr-status" role="status"></div>';
 if(!dialog.open)openPanel(el,html,true);else{let pos=dialog.scrollTop;stop();dialog.innerHTML='<button type="button" data-hr="close" class="hr-close" aria-label="关闭生词本">'+svg('close')+'</button>'+html;dialog.scrollTop=pos;place()}
}
let errorTimeout;function status(s){clearTimeout(errorTimeout);const t=dialog.open?$('#hr-card-message'):$('#modal')?.open?$('#hr-modal-state'):$('#hr-voice-state');if(t){t.textContent=s;t.hidden=!s;if(s)errorTimeout=setTimeout(()=>{if(t.isConnected){t.textContent='';t.hidden=true}},3800)}}
function clear(){if(active){if(active.dataset.priorText){active.lastElementChild.textContent=active.dataset.priorText;delete active.dataset.priorText}if(active.dataset.priorLabel){active.setAttribute('aria-label',active.dataset.priorLabel);active.title=active.dataset.priorLabel;delete active.dataset.priorLabel;}active.classList.remove('hr-playing');active.setAttribute('aria-pressed','false');active.closest('.hr-sentence')?.classList.remove('hr-reading')}active=null}
function stop(){serial++;clear();g.HarborAudio?.stop();status('')}
function play(t,el,rate){
 const same=active===el;stop();if(same||!t||!el)return;
 let stamp=++serial;active=el;if(el.getAttribute('aria-label')){el.dataset.priorLabel=el.getAttribute('aria-label');el.setAttribute('aria-label','停止朗读');el.title='停止朗读'}if(el.classList.contains('hr-caption')&&el.lastElementChild){el.dataset.priorText=el.lastElementChild.textContent;el.lastElementChild.textContent='停止'}el.classList.add('hr-playing');el.setAttribute('aria-pressed','true');el.closest('.hr-sentence')?.classList.add('hr-reading');
 const fail=()=>{if(stamp!==serial)return;clear();status('暂时没能播放，请检查设备音量或稍后重试。')};
 if(!g.HarborAudio){fail();return}
 try{const p=g.HarborAudio.play(t,{scene:focusWord?.scene??Number(el.closest('[data-speech-scene]')?.dataset.speechScene??-1),rate:rate|| (slow?.78:1),onend(){if(stamp===serial)clear()},onerror:fail});Promise.resolve(p).then(ok=>{if(stamp===serial&&ok===false)fail()}).catch(fail)}catch{fail()}
}
function onAction(ev){
 const b=ev.target.closest?.('[data-hr]');if(!b||b.disabled)return;
 ev.preventDefault();const act=b.dataset.hr;
 if(act==='word'){lookup(b);return}
 if(act==='close'){shut();return}
 if(act==='sound'||act==='dictate'){
  const txt=act==='dictate'?H.label(b.dataset.ref)[0]:b.dataset.utter;
  play(txt,b,b.dataset.tempo==='normal'?1:b.dataset.tempo==='slow'?.78:undefined);return
 }
 if(act==='mark'){saveStar(dataset(b));return}
 if(act==='speed'){const here=active;stop();slow=!slow;try{localStorage.setItem(speedKey,slow?'slow':'normal')}catch{}
  document.querySelectorAll('.hr-tempo').forEach(n=>{n.setAttribute('aria-pressed',String(slow));n.querySelector('span').textContent=slow?'慢速 0.78×':'常速 1×'});
  if(here?.isConnected&&here.dataset.hr!=='word')play(here.dataset.hr==='dictate'?H.label(here.dataset.ref)[0]:here.dataset.utter,here);return}
 if(act==='book'){bookPage=0;collection(b);return}
 if(act==='remove'){saveStar(dataset(b));collection();return}
 if(act==='book-prev'||act==='book-next'){bookPage+=act==='book-next'?1:-1;collection();dialog.scrollTop=0}
}
document.addEventListener('click',onAction);
window.addEventListener('resize',place);window.visualViewport?.addEventListener('resize',place);
window.addEventListener('pagehide',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
$('#modal')?.addEventListener('close',()=>{if(!$('#modal').open&&!dialog.open)stop()});
g.HarborReader={question,prompt,option,file,bank,explain,savedButton,stop,shut,filled,split,scene,words};
})(window);
