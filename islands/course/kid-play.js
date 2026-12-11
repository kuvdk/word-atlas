/* Postcard Pals: an illustrated, listen-first route over the same lesson and save record. */
(function(){'use strict';
const W=window;
const C=W.KID_PLAY_CUES={
 story:'看看谁在说话。听完，点箭头翻一页。',
 choose:'听听问题。点图卡听一听，再点对勾确定。',
 cargo:'听小任务。点图卡听一听，再把它送进箱子。',
 route:'听小任务，选一个小岛。点小船，去那里取件。',
 dock:'包裹收齐啦。点小房子，开船回邮局。',
 sorted:'三份包裹装好啦。点箭头继续。',
 reading:'听一封英文信。点小图可以单独听一句，再点箭头答题。',
 question:'信里是怎么说的？点图卡试听，再点对勾。',
 build:'听整句话，再点小积木。听对了，点加号把它放上车。',
 checkBuild:'车厢装好了。点纸飞机，发送这句话。',
 buildAgain:'顺序还不对。再听整句话，换个顺序试一试。',
 posted:'电报送到了！点箭头，去做明信片。',
 card:'点小卡片听句子。喜欢这句，就点加号贴到明信片上。',
 send:'你可以换邮票，也可以画画。做好后，点信封寄出去。',
 change:'可以选另一张听听。选好了，点对勾。',
 add:'如果想要这一块，点加号。',
 addCard:'喜欢这句话吗？点加号贴上去。',
 ok:'送对啦！点箭头继续。',
 bad:'再试试。听听任务，看看别的图卡。',
 wrongRead:'再听听小信，试试别的图卡。',
 keep:'包裹收好啦。再听下一个任务。',
 act:'先点一张图卡听听。',
 saved:'你的作品已经寄出啦！',
 noMore:'明信片写满啦。可以寄出了。',
 back:'刚刚放的那一块取下来了。',
 heard:'点图卡可以再听一遍。',
 draw:'用手指在框里画一画。',
 wipe:'最后一笔擦掉啦。',
 stamp:['信封邮票。','小花邮票。','太阳邮票。','帆船邮票。','星星邮票。','四叶草邮票。'],
 sticker:'挑一张喜欢的邮票。',
 help:'点小喇叭，可以再听一遍。',
 quit:'点小房子回到航线。下次可以接着玩。'
};
function lines(s){return String(s||'').match(/[^.!?]+[.!?]+(?:["”’])?|[^.!?]+$/g)?.map(x=>x.trim()).filter(Boolean)||[s]}
function parts(target){
 let words=String(target||'').trim().split(/\s+/).filter(Boolean);if(words.length<=3){if(words.length===3&&/[,!]$/.test(words[0]))return [words[0],words.slice(1).join(' ')];return words}
 const chunks=[],size=words.length>7?3:2;
 for(let i=0;i<words.length;i+=size)chunks.push(words.slice(i,i+size).join(' '));return chunks
}
function strips(u){return [...new Set(lines(u.model).concat([u.build[0]]))]}
W.KidPlayVoice={vocabulary(u){return [...new Set([...parts(u.build[0]),...strips(u),...lines(u.read)])]}};
})();
/* UI: the six stations use the real course record, not a copy of the lesson. */
(function(){'use strict';
const W=window, C=W.KID_PLAY_CUES, esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const stationIcons=['ear','choice','cargo','book','puzzle','mail'],stationNames=['听故事','选一选','送包裹','听来信','拼一句','做卡片'],stickers=['✉','✿','☀','⛵','★','☘'],stampNames=['信封','小花','太阳','帆船','星星','四叶草'],positions=[4,14,17,11];
const bookLines=s=>String(s||'').match(/[^.!?]+[.!?]+(?:["”’])?|[^.!?]+$/g)?.map(x=>x.trim()).filter(Boolean)||[s];
const split=s=>{const w=s.trim().split(/\s+/);if(w.length<=3){if(w.length===3&&/[,!]$/.test(w[0]))return [w[0],w.slice(1).join(' ')];return w}const o=[],n=w.length>7?3:2;for(let i=0;i<w.length;i+=n)o.push(w.slice(i,i+n).join(' '));return o};
const normalize=v=>String(v).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim();
const art=(m,...a)=>W.KidArt?.[m]?.(...a)||'';
const actionIcons={plus:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="#ffe4a4" stroke="#386951" stroke-width="2"/><path d="M16 9v14M9 16h14" stroke="#315d48" stroke-width="3" stroke-linecap="round"/></svg>',send:'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 14 29 3l-8 26-7-10-9-2z" fill="#f8d58d" stroke="#396851" stroke-width="2" stroke-linejoin="round"/><path d="m14 19 15-16" stroke="#396851" stroke-width="2"/></svg>'};
const icon=k=>'<span aria-hidden="true" class="kp-symbol">'+(actionIcons[k]||art('icon',k))+'</span>';
const cardArt=(t,h)=>'<span aria-hidden="true" class="kp-illustration">'+art('card',t,h)+'</span>';
const button=(a,i,t,b,cl='',attrs='')=>'<button type="button" class="kp-btn '+cl+'" data-kid="'+a+'" data-i="'+esc(i)+'" aria-label="'+esc(t)+'" '+attrs+'>'+b+'</button>';
const go=(a,t,k,i='',alt=false,attrs='')=>button(a,i,t,icon(k)+'<span>'+esc(t)+'</span>',alt?'kp-secondary':'kp-primary',attrs);
const aux=(a,t,k,i='')=>button(a,i,t,icon(k)+'<span>'+esc(t)+'</span>','kp-aux');
const round=(a,t,k)=>button(a,'',t,icon(k),'kp-round');
const warm=c=>!c.muted;
function speak(c,t){if(warm(c)&&t?.length)c.say(t)}
const state=new WeakMap();let active=null;
const guideStateKey='wordatlas.kid.tutorial.firstActions.v1';let practiced=new Set();
try{let rows=JSON.parse(localStorage.getItem(guideStateKey)||'[]');if(Array.isArray(rows))practiced=new Set(rows.filter(s=>typeof s==='string'))}catch{}
function guideKey(c){let R=c.R;return [c.B.grade, R.phase, R.phase===2?(fac(c).cells?(R.cargo.length>=fac(c).g.length?'dock':'move'):'pack'):R.phase===3&&R.kReadAnswer?'answer':''].join(':')}
function practicedNow(c){practiced.add(guideKey(c));try{localStorage.setItem(guideStateKey,JSON.stringify([...practiced]))}catch{}}

function s(c){let x=state.get(c.R);if(!x){state.set(c.R,x={sel:null,err:false,openPad:false,openStamps:false,after:'',sub:'',orders:{}})}return x}
function blank(x){x.sel=null;x.err=false}
function save(c){c.save?.()}
function redraw(c){c.render()}
function fac(c){const {U,R}=c;return {q:R.phase===3?U.check:U.choices[Math.min(R.turn||0,U.choices.length-1)],g:U.puzzle||[],chunk:split(U.build[0]),strips:[...new Set(bookLines(U.model).concat([U.build[0]]))],cells:['pack','route','gallery'].includes(U.kind)}}
function progress(n,len){return '<span class="kp-dots" aria-hidden="true">'+Array.from({length:len},(_,i)=>'<i class="'+(i<n?'passed':i===n?'now':'')+'"></i>').join('')+'</span>'}
function shuffle(c,a,scope){const x=s(c),k=c.B.id+'-'+c.N+'-'+scope;if(!x.orders[k]){let result=a.slice();for(let j=result.length-1;j>0;j--){let t=Math.floor(Math.random()*(j+1));[result[j],result[t]]=[result[t],result[j]]}if(result.length>1&&result.every((n,i)=>n===a[i]))result.push(result.shift());x.orders[k]=result}return x.orders[k]}
function sub(c){const {R}=c;switch(R.phase){case 0:return 'l'+R.line;case 1:return 'q'+R.turn+':'+!!R.answered;case 2:return 'p'+R.cargo.length+':'+!!R.kDocked;case 3:return 'r'+!!R.kReadAnswer+':'+!!R.answered;case 4:return 'w'+!!R.express;case 5:return 'post';default:return ''}}
function scene(c){let R=c.R,U=c.U,x=s(c),f=fac(c);switch(R.phase){
case 0:return {demo:'listen',pose:'listen',h:'跟伙伴听故事',q:U.lines[R.line][1],intro:R.line===0?[C.story,U.lines[R.line][1]]:[U.lines[R.line][1]],help:[C.story,U.lines[R.line][1],U.lines[R.line][2]]};
case 1:return R.answered?{demo:'next',pose:'cheer',h:'收到啦！',q:f.q[1],intro:[C.ok]}:{demo:'choose',pose:'point',h:'你来帮伙伴',q:f.q[0],intro:[f.q[0],C.choose]};
case 2:{let n=R.cargo.length;if(n>=f.g.length){let back=f.cells&&!R.kDocked;return {demo:back?'dock':'next',pose:'mail',h:back?'小船回港':'包裹齐啦！',q:back?'回到邮局':'三份线索装好了',intro:[back?C.dock:C.sorted]}}
return {demo:f.cells?'move':'pack',pose:'point',h:f.cells?'开船取件':'把图卡装进箱',q:f.g[n][0],intro:[f.g[n][0],f.cells?C.route:C.cargo]}}
case 3:return R.answered?{demo:'next',pose:'cheer',h:'线索找到了！',q:f.q[1],intro:[C.ok]}:R.kReadAnswer?{demo:'choose',pose:'think',h:'听懂了吗？',q:f.q[0],intro:[f.q[0],C.question]}:{demo:'read',pose:'listen',h:'听一封小来信',q:'点图听一句',intro:[C.reading,U.read],help:[C.reading,U.read]};
case 4:return R.express?{demo:'next',pose:'cheer',h:'电报发出去啦！',q:U.build[0],intro:[C.posted]}:{demo:'build',pose:'point',h:'把声音拼成一句话',q:U.build[0],intro:[C.build,U.build[0]]};
case 5:return {demo:'post',pose:'mail',h:'寄一张自己的明信片',q:'听句子，挑邮票，寄给伙伴',intro:[C.card],help:[U.mission,C.card,C.send]};
default:return {demo:'start',pose:'wave',h:'出发',q:'',intro:[]}}}
function frame(c,sc,body){let {B,U,N,R}=c,x=s(c);let demo='<span class="kp-demo" aria-hidden="true">'+art('demo',sc.demo)+'</span>';
const learned=practiced.has(guideKey(c)),showFirst=!learned&&!x.movie&&!R.answered&&!R.express || (!learned&&!x.movie&&R.phase===5);
const heroDemo=showFirst?'<button type="button" class="kp-firstfilm kp-grade'+c.B.grade+'" data-kid="help" data-i="" aria-label="泡泡示范，点击放大或再听一次"><span class="kp-filmtext"><b>泡泡示范</b><small>先看，再试试</small></span><span class="kp-inlineframes" aria-hidden="true">'+art('demo',sc.demo)+'</span></button>':'';
let movie=x.movie?'<div class="kp-movie" data-kp-demo="'+sc.demo+'" role="region" aria-label="操作示范"><div class="kp-movie-top">'+art('mascot',sc.pose)+'<div><small>泡泡放映室</small><b>先看我做</b></div></div><div class="kp-movie-screen" aria-hidden="true">'+art('demo',sc.demo)+'</div><div class="kp-movie-actions">'+aux('demo-replay','再看一次','retry')+go('demo-back','我来试试','hand')+'</div></div>':'';
return '<section class="kid-quest" data-kp-phase="'+R.phase+'" aria-label="跟我玩·'+esc(stationNames[R.phase])+'"><header class="kp-dashboard">'+round('home','回教材航线','home')+'<div class="kp-meter" aria-label="第 '+(R.phase+1)+' 站，共六站">'+stationIcons.map((name,i)=>'<span class="'+(i===R.phase?'current':i<R.phase?'past':'')+'" aria-hidden="true">'+icon(i<R.phase?'check':name)+'</span>').join('')+'</div>'+round('voice',c.muted?'开启引导声音':'关闭引导声音',c.muted?'mute':'sound')+'</header>'+
'<div class="kp-title"><div><small>'+esc(B.grade+' 年级 · 第 '+(N+1)+' 单元')+' · '+(R.phase+1)+'/6</small><h1>'+esc(sc.h)+'</h1></div>'+button('help','','泡泡示范：看我做，点一下看大图','<span class="kp-teacherpic">'+art('mascot','point')+'</span><span>看我做</span>','kp-teacher','aria-expanded="'+!!x.movie+'"')+'</div>'+
heroDemo+'<div class="kp-cardbox">'+(movie||body)+'</div></section>'}
function prompt(t,c,k='ear'){return '<div class="kp-prompt">'+round('prompt','再听这道小任务',k)+'<p>'+esc(t)+'</p></div>'}
function slot(c){let x=s(c);return x.err?'<div role="status" class="kp-mini-msg">'+icon('retry')+'<span>再试一张</span></div>':''}
function ribbon(c,label='收到了！'){return '<div class="kp-success" role="status"><span>'+art('mascot','cheer')+'</span><div>'+icon('check')+'<b>'+esc(label)+'</b></div></div>'}
function actions(...items){return '<div class="kp-actions">'+items.filter(Boolean).join('')+'</div>'}
function tile(c,i,t,h,typ='pick',o={}){let selected=s(c).sel===i;return button(typ,i,t+(selected?'，已选中':'，点一下试听'),cardArt(t,h)+'<span class="kp-cardword" dir="auto">'+esc(t)+'</span><span class="kp-badge" aria-hidden="true">'+icon(selected?'check':'sound')+'</span>',(o.cl||'kp-option')+(selected?' chosen':''),'aria-pressed="'+selected+'"')}
function selectCards(c,entries,typ,scope,cl){return '<div class="kp-picks '+(cl||'')+'">'+shuffle(c,entries.map(e=>e[0]),scope).map((i,j)=>{let x=entries.find(e=>e[0]===i);return tile(c,x[0],x[1],typeof x[2]==='string'?x[2]:j+1,typ)}).join('')+'</div>'}
function confirm(c,label,k='check'){return go('confirm',label,k,'',false,s(c).sel===null?'disabled':'')}
function story(c){let {U,R}=c,line=U.lines[R.line],last=R.line===U.lines.length-1,people=[...new Set(U.lines.map(l=>l[0]))],idx=people.indexOf(line[0]);return '<div class="kp-theater">'+(W.AtlasScene?W.AtlasScene(U):'')+'<div class="kp-cast">'+people.slice(0,2).map((p,i)=>'<div class="kp-actor '+(i===idx?'speaks':'')+'"><span class="kp-castpic">'+(W.AtlasArt?.avatar(i===0)||art('mascot',i===idx?'wave':'listen'))+'</span><b>'+esc(p)+'</b></div>').join('')+'</div></div><div class="kp-speech">'+round('prompt','再听这句英语','sound')+'<div><b lang="en">'+esc(line[1])+'</b><small>'+esc(line[2])+'</small></div></div>'+
'<div class="kp-scenepager">'+(R.line>0?round('line-prev','听上一句','back'):'<span></span>')+progress(R.line,U.lines.length)+go(last?'next-stage':'line-next',last?'去下一站':'下一句','next')+'</div>'}
function question(c){let {R}=c,{q}=fac(c);if(R.answered)return ribbon(c)+prompt(q[1],c)+actions(R.phase===1&&R.turn+1<c.U.choices.length?go('next-task','下一封','next'):go('next-stage','去下一站','next'));
let opts=[1,2,3].map(i=>[i,q[i],i]);return '<div class="kp-question-head">'+icon(R.phase===3?'book':'mail')+'<span>'+(R.phase===3?'来信小问题':'伙伴的信')+'</span>'+(R.phase===1?progress(R.turn,c.U.choices.length):'')+'</div>'+prompt(q[0],c)+selectCards(c,opts,'pick','q'+R.phase+'-'+R.turn)+slot(c)+actions(R.phase===3?aux('reread','再听来信','book'):null,confirm(c,'就选这张'))}
function route(c){const {R,U}=c,{g,cells}=fac(c),x=s(c),n=R.cargo.length;const tray='<div class="kp-tray '+(cells?'water':'')+'"><div class="kp-load-emblem">'+icon(cells?'boat':'cargo')+'</div>'+g.map((_,i)=>'<span class="kp-load '+(R.cargo[i]!=null?'full':'')+'">'+(R.cargo[i]!=null?cardArt(U.items[R.cargo[i]]?.[0]||'',U.items[R.cargo[i]]?.[1]):'<b>'+(i+1)+'</b>')+'</span>').join('')+'</div>';
if(n>=g.length){return tray+ribbon(c,cells&&!R.kDocked?'线索到齐啦':'任务完成！')+actions(cells&&!R.kDocked?go('dock','回邮局','home'):go('next-stage','去听来信','next'))}
return tray+prompt(g[n][0],c,'ear')+selectCards(c,U.items.map((it,i)=>[i,it[0],it[1]]),'pick','cargo',cells?'kp-islands':'')+slot(c)+actions(confirm(c,cells?'开船取件':'装进箱子',cells?'boat':'cargo'))}
function read(c){const {U,R}=c;if(R.kReadAnswer||R.answered)return question(c);const chunks=bookLines(U.read);
return '<div class="kp-letterhead">'+icon('mail')+'<b>从岛上寄来的信</b>'+round('prompt','听整封来信','sound')+'</div><div class="kp-reading">'+chunks.map((t,i)=>button('listen-line',i,'听第'+(i+1)+'句：'+t,'<b class="kp-num">'+(i+1)+'</b>'+cardArt(t)+'<span lang="en">'+esc(t)+'</span>'+icon('sound'),'kp-readrow '+(R.evidence===i?'chosen':''))).join('')+'</div>'+actions(go('letter-next','去答题','next'))}
function build(c){let {R,U}=c,{chunk}=fac(c),used=Array.isArray(R.kParts)?R.kParts:[],x=s(c);if(R.express)return ribbon(c,'电报送到啦')+prompt(U.build[0],c)+actions(go('next-stage','做明信片','mail'));
return prompt(U.build[0],c,'sound')+'<div class="kp-train" aria-label="我的句子">'+icon('puzzle')+chunk.map((_,j)=>'<span class="'+(j<used.length?'loaded':'')+'">'+(j<used.length?esc(chunk[used[j]]):'<i>'+(j+1)+'</i>')+'</span>').join('')+'</div>'+
'<div class="kp-picks kp-bits">'+shuffle(c,chunk.map((_,i)=>i),'bits').map(i=>used.includes(i)?'<div class="kp-parked">'+icon('check')+esc(chunk[i])+'</div>':tile(c,i,chunk[i],i+1,'pick',{cl:'kp-bit'})).join('')+'</div>'+
(x.err?'<div role="status" class="kp-mini-msg">'+icon('retry')+'再听一遍，换个顺序</div>':'')+
actions(used.length?aux('word-undo','取下一块','undo'):null,used.length===chunk.length?go('word-send','发送电报','send'):go('word-add','装上积木','plus','',false,x.sel===null?'disabled':''))}
function ink(path){return (path||[]).map(s=>'<polyline fill="none" stroke="'+(['#25594e','#cb7952','#588ca1'][s.c]||'#25594e')+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="'+esc((s.p||[]).map(p=>p.map(n=>Math.round(Number(n)||0)).join(',')).join(' '))+'"/>').join('')}
function post(c){let {R}=c,{strips}=fac(c),x=s(c);return '<div class="kp-postcard"><div class="kp-letterhead">'+icon('mail')+'<b>我的明信片</b>'+button('stamps','','挑选邮票','<span aria-hidden="true">'+stickers[R.stamp||0]+'</span>','kp-stamp')+'</div><p class="kp-myline" lang="en">'+esc(R.work||'…')+'</p>'+
(x.openStamps?'<div class="kp-stamps">'+stickers.map((t,i)=>button('stamp',i,'选择'+stampNames[i]+'邮票',t,'kp-stamp '+(R.stamp===i?'chosen':''))).join('')+'</div>':'')+
(x.openPad?'<svg viewBox="0 0 460 112" id="drawpad" role="img" aria-label="手绘配图画布，可用手指画画">'+ink(R.draw)+'</svg>':'')+
'<div class="kp-posttools">'+aux('draw',x.openPad?'收起画板':'画个小画','draw')+aux('stamps','换张邮票','stamp')+(x.openPad&&R.draw?.length?aux('draw-undo','撤销一笔','undo'):'')+'</div></div>'+
'<div class="kp-strips" aria-label="句条">'+strips.map((t,i)=>button('pick',i,t+'，点一下试听',icon(x.sel===i?'check':'sound')+'<span lang="en">'+esc(t)+'</span>','kp-strip '+(x.sel===i?'chosen':''),'aria-pressed="'+(x.sel===i)+'"')).join('')+'</div>'+
actions(R.work?aux('post-undo','取下句条','undo'):null,x.sel!==null?go('post-add','贴上这句','plus'):!R.work?go('post-add','贴上这句','plus','',false,'disabled'):null,R.work?go('post-send','寄出去','mail'):null)}
function render(c){let x=s(c),r=sub(c);if(x.sub!==c.R.phase+':'+r){blank(x);x.movie=false;x.sub=c.R.phase+':'+r}let sc=scene(c);return frame(c,sc,[story,question,route,read,build,post][c.R.phase](c))}
function after(c){if(!c){active=null;return}let x=s(c),key=c.B.id+'-'+c.N+':'+c.R.phase+':'+sub(c);if(active!==c.R||x.after!==key){active=c.R;x.after=key;speak(c,scene(c).intro)}}
function action(a,v,c){if(!c||!c.R)return false;let {U,R}=c,{q,g,cells,chunk,strips}=fac(c),x=s(c),i=Number(v),pick=x.sel,refresh=()=>{save(c);redraw(c)};
if(['line-next','confirm','listen-line','letter-next','word-add','post-add','dock'].includes(a))practicedNow(c);
function err(voice){c.wrong?.();blank(x);x.err=true;refresh();speak(c,voice)}
if(a==='home'){c.stop?.();active=null;c.goHome();return true}
if(a==='voice'){c.toggleMute();return true}
if(a==='help'||a==='demo-replay'){const sc=scene(c);x.movie=true;redraw(c);speak(c,sc.help||sc.intro);return true}
if(a==='demo-back'){x.movie=false;redraw(c);let sc=scene(c);speak(c,sc.intro);return true}
if(a==='prompt'){const sc=scene(c);let what=R.phase===0?U.lines[R.line][1]:R.phase===1?(R.answered?q[1]:q[0]):R.phase===2?sc.q:R.phase===3?(R.answered?q[1]:R.kReadAnswer?q[0]:U.read):R.phase===4?U.build[0]:U.mission;speak(c,what);return true}
if(a==='line-next'||a==='line-prev'){if(R.phase!==0)return false;R.line=Math.min(U.lines.length-1,Math.max(0,R.line+(a==='line-next'?1:-1)));refresh();return true}
if(a==='next-stage'){let ok=[R.line===U.lines.length-1,R.answered&&R.turn===U.choices.length-1,R.cargo.length===g.length&&(!cells||R.kDocked),R.answered,R.express];if(ok[R.phase]){blank(x);c.stop?.();c.advance()}return true}
if(a==='next-task'&&R.phase===1&&R.answered&&R.turn<U.choices.length-1){R.turn++;R.answered=false;refresh();return true}
if(a==='pick'){let msg;if(R.phase===1||R.phase===3){if(R.answered||i<1||i>3)return false;msg=q[i]}
else if(R.phase===2){if(!U.items[i]||R.cargo.length>=g.length)return false;msg=U.items[i][0]}
else if(R.phase===4){if(!chunk[i]||(R.kParts||[]).includes(i))return false;msg=chunk[i]}
else if(R.phase===5){msg=strips[i]}if(!msg)return false;let tip=R.phase===4?C.add:R.phase===5?C.addCard:(R.phase===1||R.phase===3)?C.change:null,first=x.nudge!==R.phase+':'+x.sub;if(tip)x.nudge=R.phase+':'+x.sub;x.sel=i;x.err=false;redraw(c);speak(c,tip&&first?[msg,tip]:msg);return true}
if(a==='confirm'&&pick!==null){
if(R.phase===1||R.phase===3){if(R.answered)return false;if(pick!==1){err([R.phase===3?C.wrongRead:C.bad,q[0]]);return true}R.answered=true;if(R.phase===1){R.replies=R.replies||[];R.replies.push(q[1])}refresh();return true}
if(R.phase===2){let target=g[R.cargo.length];if(!target)return false;if(pick!==Number(target[1])){err([C.bad,target[0]]);return true}
R.cargo.push(pick);if(cells)R.pos=positions[pick]||0;refresh();return true}
}
if(a==='dock'&&R.phase===2&&R.cargo.length>=g.length){R.pos=0;R.kDocked=true;refresh();return true}
if(a==='listen-line'&&R.phase===3&&!R.kReadAnswer){let t=bookLines(U.read)[i];if(!t)return false;R.evidence=i;refresh();speak(c,t);return true}
if(a==='letter-next'&&R.phase===3){R.kReadAnswer=true;refresh();return true}if(a==='reread'&&R.phase===3){speak(c,[U.read,q[0]]);return true}
if(a==='word-add'&&R.phase===4&&pick!==null&&!R.express){R.kParts=R.kParts||[];if(!chunk[pick]||R.kParts.includes(pick))return false;R.kParts.push(pick);blank(x);refresh();speak(c,R.kParts.length===chunk.length?C.checkBuild:chunk[pick]);return true}
if(a==='word-undo'&&R.phase===4){(R.kParts||[]).pop();blank(x);refresh();speak(c,C.back);return true}
if(a==='word-send'&&R.phase===4&&!R.express){if(normalize((R.kParts||[]).map(i=>chunk[i]).join(' '))!==normalize(U.build[0])){R.kParts=[];err([C.buildAgain,U.build[0]]);return true}R.express=true;R.spoke=false;refresh();return true}
if(a==='post-add'&&R.phase===5&&pick!==null&&strips[pick]){if((R.work||'').length+strips[pick].length+1>650){speak(c,C.noMore);return true}R.kUndo=R.kUndo||[];R.kUndo.push(R.work||'');if(R.kUndo.length>16)R.kUndo.shift();R.work=((R.work||'')+' '+strips[pick]).trim();blank(x);refresh();speak(c,C.send);return true}
if(a==='post-undo'&&R.phase===5&&R.work){R.work=R.kUndo?.length?R.kUndo.pop():bookLines(R.work).slice(0,-1).join(' ');blank(x);refresh();speak(c,C.back);return true}
if(a==='post-send'&&R.phase===5&&/[A-Za-z]/.test(R.work||'')){active=null;c.stop?.();c.finish();return true}
if(a==='stamps'){x.openStamps=!x.openStamps;redraw(c);if(x.openStamps)speak(c,C.sticker);return true}
if(a==='stamp'&&Number.isInteger(i)&&stickers[i]){R.stamp=i;x.openStamps=false;refresh();speak(c,C.stamp[i]);return true}
if(a==='draw'){x.openPad=!x.openPad;redraw(c);if(x.openPad)speak(c,C.draw);return true}
if(a==='draw-undo'){R.draw?.pop();refresh();speak(c,C.wipe);return true}
return false}
W.AtlasKidPlay={render,action,after};
})();
