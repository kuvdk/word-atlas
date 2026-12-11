'use strict';
/* An optional spatial game: read the manifest, chart a route, fetch goods, return to dock. */
const waters=[
['S..#..','.#.A..','.F.#.B','..#...','C...D.'],
['..AS..','.#..#.','..F..B','.#.##.','C...D.'],
['A...#.','.#...S','.F.#..','.#B.#.','D...C.'],
['...A.S','.#.##.','B..F..','.#..#.','D...C.'],
['S.C...','.##.#.','...F.B','.#.#..','..DA..'],
['A..D..','.#..#.','B.#..S','..#F..','C.....']
], vectors={up:[0,-1],right:[1,0],down:[0,1],left:[-1,0]};let boat=null;
function sailStart(){const map=waters[u].join('');boat={map,pos:map.indexOf('S'),moves:0,buoy:false,found:0,words:shuf(U().words.filter(w=>w[2])).slice(0,3),hint:false,finished:false,note:'读货单，再掌舵前进。'};goto('sail')}
function sailPage(){if(!boat)return '';const b=boat;let task=b.found<3?b.words[b.found]:null;return head('FREE SAIL / SUPPLY RUN',U().name+' · 补给航行','读货单，掌舵去找对应图标。收齐三件货、点亮浮标，再把小船驶入码头。',btn('← 回港','unit','backbtn'))+
`<div class="activity sailview"><div class="waterboard" aria-label="六列五行航行海图">${Array.from(b.map,(c,j)=>{const n='ABC'.indexOf(c);const thing=c==='#'?'🪨':c==='F'?(b.buoy?'✨':'🛟'):c==='D'?'⚓':n>=0&&n>=b.found?b.words[n][2]:c==='S'?'⚐':'';return `<button class="watercell ${c==='#'?'reef':''} ${j===b.pos?'current':''}" data-act="sailcell" data-i="${j}" aria-label="${Math.floor(j/6)+1}行${j%6+1}列，${j===b.pos?'我的小船':n>=0&&n>=b.found?esc(b.words[n][1]):c==='#'?'礁石':c==='F'?'浮标':c==='D'?'码头':'水面'}"><span>${j===b.pos?'⛵':thing}</span></button>`}).join('')}</div>
<div class="taskbody"><span class="overline">CARGO MANIFEST / 货运清单</span><h2>${b.finished?'全部送达！':task?'寻找 '+esc(task[0]):!b.buoy?'先驶向 🛟 浮标':'返回 ⚓ 码头'}</h2><div class="row"><span class="tag">货物 ${b.found} / 3</span><span class="tag">${b.buoy?'✨ 浮标点亮':'🛟 浮标未亮'}</span></div><p class="help">${b.finished?'小船已回港，换个岛还会遇到不同的水道和货物。':'键盘方向键、下方舵盘或点击相邻水格，每次航行一格。礁石不可穿过。'}</p>${task?`<div class="actions">${btn('▷ 听货名','sailsound','tiny')}${btn(b.hint?esc(task[1]):'看中文货签','sailhint','tiny')}</div>`:''}
${b.finished?btn('再航一次','sail','primary'): `<div class="rudder">${['up','left','down','right'].map((k,i)=>btn(['↑','←','↓','→'][i],'steer','alt steer '+k,k)).join('')}</div>`}<div class="notearea" role="status">${esc(b.note)}</div><div class="small">已走 ${b.moves} 格 · 每岛首次送达奖励 2 贝壳</div></div></div>`}
function moveBoat(dx,dy){if(!boat||boat.finished)return;let b=boat,x=b.pos%6,y=Math.floor(b.pos/6),nx=x+dx,ny=y+dy;
if(nx<0||nx>=6||ny<0||ny>=5){b.note='到海图边缘了，换个方向吧。';render();return}let pos=ny*6+nx,c=b.map[pos];if(c==='#'){b.note='前方是礁石，需要绕行。';render();return}
b.moves++;b.pos=pos;b.note='小船前进了一格。';if(c==='F'){b.buoy=true;b.note='浮标亮了！可以引导小船回港。'}
const n='ABC'.indexOf(c);if(n>=0&&n===b.found){const w=b.words[n];const key=keyW(u,w[0]);save.seen[key]=num(save.seen[key])+1;storeSave();b.found++;b.hint=false;b.note='已装船：'+w[0]+' · '+w[1]+'。'}else if(n>=b.found&&n>=0)b.note='货单上的顺序不同；先找 '+b.words[b.found][0]+'。';
if(c==='D'){if(b.found===3&&b.buoy){let first=!save.sailed.includes(u);if(first){save.sailed.push(u);save.shells+=2}storeSave();b.finished=true;b.note=first?'补给任务完成，收下 2 枚贝壳！':'本次补给已送达。'}else b.note='码头等你回来，还要收齐货物并点亮浮标。'}
render()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(!a)return;let k=a.dataset.act;if(k==='sail'){sailStart();return}if(view!=='sail'||!boat)return;if(k==='sailhint'){boat.hint=true;render()}else if(k==='sailsound'&&boat.found<3){say(boat.words[boat.found][0],true)}else if(k==='steer'){let v=vectors[a.dataset.i];if(v)moveBoat(...v)}else if(k==='sailcell'){const j=Number(a.dataset.i),dx=j%6-boat.pos%6,dy=Math.floor(j/6)-Math.floor(boat.pos/6);if(Math.abs(dx)+Math.abs(dy)===1)moveBoat(dx,dy);else if(!boat.finished){boat.note='一次可航行一格，点小船上下左右相邻的水格。';render()}}});
window.addEventListener('keydown',e=>{if(view!=='sail'||e.ctrlKey||e.metaKey||e.altKey)return;let k={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];if(k){e.preventDefault();moveBoat(...vectors[k])}});

