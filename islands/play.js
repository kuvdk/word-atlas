'use strict';
const TOTAL=()=>run?.mode==='pack'?Math.min(5,pack.words.length-block*5)*2:run?.mode==='drill'?1:5;
const kind=()=>run?.mode==='pack'?(step%2?'speak':'meaning'):run?.mode==='drill'?'speak':['listen','speak','mini','talk','phrase'][step];
const keyW=(unit,word)=>{const j=ISLANDS[unit].words.findIndex(w=>w[0]===word);return j<0?null:unit+':'+j};
function word(){if(run.mode==='pack')return pack.words[block*5+Math.floor(step/2)];if(run.mode==='drill')return ISLANDS[run.u].words[run.j];return U().words[r*3+(step===1?1:0)]}
function recordWord(w,field='seen'){if(run.mode==='pack'||!w)return;const key=keyW(u,w);if(key)save[field][key]=num(save[field][key])+1}
function wrong(message,w){if(busy)return;run.wrong++;if(w)recordWord(w,'miss');storeRun();msg(message)}
function storeRun(){if(run?.mode==='main')save.resume={u,r,step,said:run.said,wrong:run.wrong};storeSave()}
function stepInit(){stopRec();const k=kind(),w=word();temp={sub:0,count:0,placed:[],mix:[],tokens:[],bank:[],note:'',spelling:false,hint:false};if(k==='listen'||k==='meaning'){const src=k==='listen'?U().words:pack.words;const decoys=shuf(src.filter(x=>x[0]!==w[0]&&x[1]!==w[1]));const choices=[w];for(const x of decoys.concat(shuf(ISLANDS.flatMap(d=>d.words)))){if(!choices.some(y=>y[0]===x[0]||y[1]===x[1]))choices.push(x);if(choices.length===3)break}temp.opts=shuf(choices)}
if(k==='speak'){let t=norm(w[0]);if(t.length<=18&&!t.includes(' ')){temp.bank=shuf(t.split(''));if(temp.bank.join('')===t&&new Set(t).size>1)temp.bank.push(temp.bank.shift())}}
if(k==='talk')temp.opts=shuf(R().slice(3,6));if(k==='phrase'){const tokens=R()[6].replace(/[.,!?]/g,'').split(' ');temp.bank=shuf(tokens);if(temp.bank.join(' ')===tokens.join(' '))temp.bank.push(temp.bank.shift())}
if(k==='mini')miniPrep()}
function miniTarget(){const m=U().mini[r],j=temp.sub;return u===1?m.targets[j]:m.items?.[j]?.[1]}
function miniPrep(){if(u<4){const w=U().words.find(x=>x[0]===miniTarget());temp.opts=shuf([w,...shuf(U().words.filter(x=>x[0]!==w[0])).slice(0,2)])}}
function start(mode,opts={}){cancel();if(mode==='main'){u=opts.u;r=opts.r;step=opts.step||0}else step=0;run={mode,wrong:opts.wrong||0,said:opts.said||0,...opts};if(mode==='drill')u=opts.u;prevResult=null;view='play';stepInit();storeRun();render();window.scrollTo({top:0,behavior:'instant'})}
function success(w='',method='other'){if(busy)return;busy=true;stopRec();hush();if(w)recordWord(w);if(method==='voice'){run.said++;if(run.mode==='pack')save.customSaid++;else recordWord(w,'spoken')}if(run.mode==='drill'){const k=run.u+':'+run.j;delete save.miss[k]}storeSave();msg(method==='voice'?'听到了！词语正确，正在前往下一站。':'完成！正在前往下一站。');timer=setTimeout(()=>{busy=false;if(step+1>=TOTAL()){finish();return}step++;stepInit();storeRun();render()},600)}
function finish(){const result={mode:run.mode,said:run.said,wrong:run.wrong,total:TOTAL(),reward:0,title:'',...run};if(run.mode==='main'){const k=u+'-'+r;result.reward=save.cleared[k]?1:5;save.cleared[k]=num(save.cleared[k])+1;save.runs++;save.shells+=result.reward;save.resume=null;result.title=R()[0]}else if(run.mode==='pack'){save.customRuns++;result.title=pack.title}else result.title=word()[0];prevResult=result;run=null;storeSave();goto('done')}
function donePage(){const x=prevResult,d=U();return `<div class="panel done" style="${style(u)}"><div class="seal">${x.mode==='main'?d.icon:x.mode==='pack'?'⚑':'✓'}</div><span class="overline">EXPEDITION LOG / ARRIVAL</span><h1>${x.mode==='main'?'航线已盖章':x.mode==='pack'?'课件航行完成':'词卡练习完成'}</h1><p><b>${esc(x.title)}</b> · ${x.total} 站已抵达</p><div class="statgrid"><div><b>${x.said}</b><span>口语识别通过</span></div><div><b>${x.wrong}</b><span>重试次数</span></div><div><b>${x.reward?'+'+x.reward:'✓'}</b><span>${x.reward?'贝壳':'已完成'}</span></div></div><div class="actions">${x.mode==='main'?btn('选下一条航线 →','unit','primary')+btn('去建设港湾','garden','alt'):x.mode==='pack'?btn('返回课件航线','lesson','primary'):btn('继续看图鉴','journal','primary')}${btn('航行记录','log','alt')}</div></div>`}
function optCards(opts,act,mode){return `<div class="tokenlist">${opts.map((w,i)=>btn(mode==='meaning'?esc(w[1]):`<em aria-hidden="true">${w[2]}</em><b>${esc(mode==='en'?w[0]:w[1])}</b>`,act,'ans',i)).join('')}</div>`}
function bankHTML(type){const {tokens,bank}=temp;return `<div class="well" aria-label="已选字卡">${tokens.map((n,i)=>btn(esc(bank[n]),'undochip','tokenused',i)).join('')}</div><div class="chips">${bank.map((t,j)=>`<button class="${type==='letter'?'tile':'wordchip'}" data-act="chip" data-i="${j}" ${tokens.includes(j)?'disabled':''}>${esc(t)}</button>`).join('')}</div>`}
function speakBody(){const w=word();return `<span class="overline">ECHO GATE / 回声门</span><h2>读出它，打开回声门</h2><p class="wordtarget" lang="en">${esc(w[0])}</p><p class="muted">${esc(w[1])}</p><div class="actions">${btn('▷ 听示范','model','tiny')}${btn('♩ 开始朗读','mic','primary')}${btn('用拼写通关','spellmode','alt')}</div><p class="small">点朗读才会请求麦克风。浏览器可能把声音送到其识别服务；游戏不保存录音。识别目标词后自动前进，不做发音评分。</p>
${temp.spelling?`<div class="inlinebox" style="margin-top:10px"><b>拼写通道</b><p class="small">拼对也能前进，单独计为拼写，不记口语通过。</p>${temp.bank.length?bankHTML('letter')+btn('核对字母','checkletters','tiny'):''}<form class="spell" id="spellform"><input id="typed" aria-label="输入英文单词" placeholder="或直接输入英文" maxlength="90" autocomplete="off" autocapitalize="none" spellcheck="false"><button class="tiny">提交</button></form></div>`:''}`}
function miniBody(){const m=U().mini[r],j=temp.sub;let act='';
if(u===0||u===2||u===3){let s=m.items[j];let marks=u===0?['⚐','⚑','⚑']:u===2?['🐾','🐾','🐾']:r===0?['🫘','🌱','🌷']:r===1?['🍃','🌷','🌿']:['🍎','🍊','💧'];act=`<div class="familyframe" aria-label="任务站">${marks.map((x,n)=>`<span>${n<j?x:'·'}</span>`).join('')}</div><p class="signal">${esc(s[0])}</p><div class="row">${btn('▷ 听指令','minisound','tiny')}${btn('中文线索','hint','tiny')}</div>${temp.hint?`<p class="small">${esc(s[2])}</p>`:''}${optCards(temp.opts,'minipick','en')}`}
if(u===1){act=`<div class="familyframe">${m.targets.map((t,n)=>`<span>${n<j?U().words.find(w=>w[0]===t)[2]:'·'}</span>`).join('')}</div><p class="signal">Photo ${j+1} · ${esc(m.targets[j])}</p>${btn('▷ 听称呼','minisound','tiny')}${optCards(temp.opts,'minipick','cn')}`}
if(u===4){act=`<p class="signal">目标：${esc(m.mix[2])} <span aria-hidden="true" style="color:${COLORS[m.mix[2]]}">●</span></p><div class="mixbox"><span class="paint" style="--paint:${COLORS[temp.mix[0]]||'white'}"></span> ＋ <span class="paint" style="--paint:${COLORS[temp.mix[1]]||'white'}"></span> → <b>${temp.mix.length===2?'已选 2 色':'待调配'}</b></div><div class="chips">${['red','blue','yellow','white','black'].map((t,i)=>btn(`<span style="display:inline-block;width:14px;height:14px;background:${COLORS[t]};border:1px solid #b7bfad;border-radius:50%"></span> ${t}`,'paint','swatch',i)).join('')}</div><div class="actions">${btn('混合颜料','mix','primary')}${btn('清空调色盘','clearpaint','tiny')}</div>`}
if(u===5){const n=m.nums[j];act=`<span class="tag">ORDER 0${j+1} / 02</span><p class="signal">${U().words[n-1][0]} stars</p><div class="starbasket" aria-label="已装${temp.count}颗星">${temp.count?'★'.repeat(temp.count):'空篮'}</div><div class="actions">${btn('− 取出一颗','minus','alt')}${btn('＋ 装入一颗','plus','alt')}${btn('核对装船','countcheck','primary')}</div>`}
return `<span class="overline">ISLAND LAB / 岛屿实作</span><h2>${m.title}</h2><p class="help">${m.hint}</p>${act}`}
function playPage(){let k=kind(),body='',w=word(),title=run.mode==='main'?R()[0]:run.mode==='pack'?pack.title:'词卡再练',sym='',sk='';
switch(k){case 'listen':body=`<span class="overline">LISTEN / 声音信标</span><h2>哪个是你听到的词？</h2><p class="help">点海螺听英语，再选出对应的图卡。安静的地方也可以看词辨义。</p><div class="actions">${btn('▷ 播放单词','model','primary')}${btn('看文字提示','hint','tiny')}</div>${temp.hint?`<p class="signal">${esc(w[0])}</p>`:''}${optCards(temp.opts,'pick','cn')}`;sym='🐚';break;
case 'meaning':body=`<span class="overline">CUSTOM / 认义补给</span><h2>给单词配上正确的意思</h2><p class="wordtarget">${esc(w[0])}</p>${btn('▷ 听示范','model','tiny')}${optCards(temp.opts,'pick','meaning')}`;sym='✦';break;
case 'speak':body=speakBody();sym=w[2];break;
case 'mini':body=miniBody();sym=u===3&&r===0?['🫘','🌱','🌷'][temp.sub]:U().icon;break;
case 'talk':body=`<span class="overline">DIALOGUE / 码头对讲机</span><h2>你会怎样回答？</h2><p class="help">读伙伴的问题，选一句合适的回应。</p><div class="dialogue">${esc(R()[2])}</div>${btn('▷ 听伙伴说','talksound','tiny')}${temp.opts.map((s,i)=>btn(esc(s),'reply','ans ansline',i)).join('')}`;sym='💬';break;
case 'phrase':body=`<span class="overline">MESSAGE / 航海电报</span><h2>把电报拼成一句话</h2><p class="help">${esc(R()[7])} 点字卡排序；点已选词能撤回。</p>${bankHTML('word')}<div class="actions">${btn('发送电报','checkphrase','primary')}${btn('听整句','phrasesound','tiny')}${btn('重新排列','clearchips','tiny')}</div>`;sym='✉';break}
return `<div class="taskhead spread"><div><span class="overline">${run.mode==='main'?'PORT 0'+(u+1)+' / VOYAGE 0'+(r+1):run.mode==='pack'?'CUSTOM VOYAGE':'FIELD NOTES'}</span><h1>${esc(title)}</h1></div>${btn(run.mode==='main'?'暂离航线':'返回','exitplay','backbtn')}</div><div class="row"><b>第 ${step+1} / ${TOTAL()} 站</b><span class="small">${run.mode==='main'?'听辨 → 回声门 → 岛屿实作 → 对话 → 电报':'每一步都是一次主动回想'}</span></div><div class="steps">${Array.from({length:TOTAL()},(_,i)=>`<span class="${i<=step?'on':''}"></span>`).join('')}</div><div class="activity" style="${style(u)}"><div class="stage"><span class="placard unitbadge">${run.mode==='pack'?'课件任务':U().en.toUpperCase()}</span>${scene(u,step+1,sym)}</div><div class="taskbody">${body}<div class="notearea" id="response" role="status">${esc(temp.note)}</div></div></div>`}
function mic(){if(busy)return;if(rec){stopRec();msg('已停止收音。');return}const Constructor=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Constructor){temp.spelling=true;temp.note='此浏览器没有语音识别，拼对单词也能通关。';render();return}
try{hush();const h=new Constructor();rec=h;h.lang='en-US';h.interimResults=false;h.continuous=false;h.maxAlternatives=3;
h.onresult=e=>{if(rec!==h)return;const alts=Array.from(e.results[e.resultIndex||0]||[],x=>x.transcript);stopRec();if(alts.some(t=>sndNorm(t)===sndNorm(word()[0])))success(word()[0],'voice');else{temp.spelling=true;wrong('听到的是「'+String(alts[0]||'未识别').slice(0,85)+'」。可以再读一次或改用拼写。',word()[0]);render()}};
h.onerror=e=>{if(rec!==h)return;stopRec();temp.spelling=true;temp.note=e.error==='not-allowed'?'麦克风未获准。请使用下方拼写通关。':e.error==='no-speech'?'没有听到声音。可再读一次，或改用拼写。':'语音服务暂不可用。请再试或使用拼写。';render()};
h.onend=()=>{if(rec!==h)return;rec=null;temp.spelling=true;temp.note='收音已结束，可重新朗读或改用拼写。';render()};h.start();msg('正在聆听… 请读出 '+word()[0]+'。再点朗读可以停止。')}catch{stopRec();temp.spelling=true;temp.note='这台设备尚未提供语音识别，可以拼写通关。';render()}}
function render(){const pages={map:mapPage,unit:unitPage,play:playPage,garden,journal,log:logPage,done:donePage,lesson:lessonPage};document.documentElement.style.cssText=style(u);app.innerHTML=view==='sail'?sailPage():pages[view]();if(view==='unit')app.insertAdjacentHTML('beforeend',section('自由航行','一局补给解谜')+'<div class="panel spread"><div><strong>⛵ 补给航行</strong><p class="small">在海图上亲手掌舵：绕礁石、找货物、点亮浮标。</p></div>'+btn('启航寻宝 →','sail','primary')+'</div>');document.querySelectorAll('nav button').forEach(b=>{const active=b.dataset.act===(['unit','play','done','lesson'].includes(view)?'map':view);b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});el('#audio').textContent=save.sound?'声音开':'静音';el('#wallet').textContent=String(save.shells)}
function checkTyped(t){if(!t.trim()){msg('先试着拼出英文吧。');return}if(norm(t)===norm(word()[0]))success(word()[0],'spell');else wrong('还差一点，看看示范，再拼一次。',word()[0])}
document.addEventListener('submit',e=>{if(e.target.id==='spellform'){e.preventDefault();if(view==='play'&&!busy)checkTyped(el('#typed').value)}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,i=Number(b.dataset.i),val=b.dataset.i;
if(a==='audio'){save.sound=!save.sound;storeSave();if(!save.sound)hush();notify(save.sound?'已开启示范音。':'静音模式；听辨关可查看文字提示。');return}
if(a==='guide'){modal('<span class="overline">CAPTAIN’S HANDBOOK</span><h2>怎么开始航行？</h2><p class="help">先选一座岛，再选一条航线；六座岛都可直接进入。</p><ol><li><b>主线：</b>每岛 3 条，每条 5 站：听词辨义、读词开门、岛屿实作、情境对话、句子电报。每站过关后自动前进，刷新可从本航线当前站继续。</li><li><b>读词开门：</b>在支持识别的浏览器中，允许麦克风并读目标英语；识别匹配就前进。不方便说话可直接选拼写。只记录通过次数，不保存录音或打发音分数。</li><li><b>掌舵寻宝：</b>从每座岛的「补给航行」进入。方向键或屏幕舵盘控制小船；找货、点亮浮标、回港。</li><li><b>建设：</b>主线首次通关得 5 贝壳，重玩得 1；补给航行每岛首次得 2。港湾工坊里先选地，再选设施。</li><li><b>复习：</b>单词图鉴里全部 55 张主题词卡都能听、说或拼写。错词到航行记录的回声修理站再练。</li></ol><p class="small">课件工坊导入的是额外练习，不改变主线印章。当前浏览器本地记录，与高中版分开。</p><div class="actions">'+btn('知道了，出航！','modalclose','primary')+'</div>');return}
if(a==='modalclose'){dlg.close();return}
if(['map','garden','journal','log','lesson'].includes(a)){goto(a);return}
if(a==='pin'){u=i;render();return}if(a==='openunit'||a==='unit'){if(a==='openunit')u=i;goto('unit');return}
if(a==='resume'&&save.resume){start('main',{...save.resume});return}
if(a==='start'){const same=save.resume?.u===u&&save.resume?.r===i;start('main',same?{...save.resume}:{u,r:i});return}
if(a==='packstart'&&pack){block=i;start('pack');return}
if(a==='hearword'||a==='sample'){const v=a==='hearword'?u:bookU,w=ISLANDS[v].words[i];say(w[0],true);notify(w[0]+' · '+w[1]);return}
if(a==='filter'){bookU=i;render();return}
if(a==='drill'||a==='repair'){const [unit,j]=a==='drill'?[bookU,i]:val.split(':').map(Number);bookU=unit;start('drill',{u:unit,j});return}
if(a==='plot'){pickedPlot=i;render();return}
if(a==='build'){const bld=BUILDINGS[i],have=save.owned.includes(i);if(!have&&save.shells<bld[3]){notify('贝壳还差 '+(bld[3]-save.shells)+' 枚；首次完成一条航线可得 5 枚。');return}if(!have){save.shells-=bld[3];save.owned.push(i)}save.plots[pickedPlot]=i;storeSave();render();notify(bld[2]+' 已安放在 '+(pickedPlot+1)+' 号地。');return}
if(view!=='play'||!run)return;
if(a==='exitplay'){if(run.mode==='main')goto('unit');else goto(run.mode==='pack'?'lesson':'journal');return}
if(busy)return;
if(a==='model'){say(word()[0],true);return}
if(a==='mic'){mic();return}
if(a==='spellmode'){stopRec();temp.spelling=true;render();el('#typed')?.focus({preventScroll:true});return}
if(a==='hint'){temp.hint=true;render();return}
if(a==='chip'){if(!temp.tokens.includes(i))temp.tokens.push(i);render();return}
if(a==='undochip'){temp.tokens.splice(i,1);render();return}
if(a==='clearchips'){temp.tokens=[];render();return}
if(a==='checkletters'){checkTyped(temp.tokens.map(x=>temp.bank[x]).join(''));return}
if(a==='checkphrase'){const attempt=temp.tokens.map(n=>temp.bank[n]).join(' ');if(norm(attempt)===norm(R()[6])){ISLANDS[u].words.filter(w=>(' '+norm(R()[6])+' ').includes(' '+norm(w[0])+' ')).forEach(w=>recordWord(w[0]));success()}else wrong('顺序还不对，点上方词卡撤回，或听一遍整句。');return}
if(a==='pick'){if(temp.opts[i][0]===word()[0])success(word()[0]);else wrong('还没有找到，听或看一遍英语提示再选。',word()[0]);return}
if(a==='reply'){if(temp.opts[i]===R()[3])success();else wrong('这句没有回答伙伴的问题。想一想他在问什么？');return}
if(a==='talksound'){say(R()[2],true);return}if(a==='phrasesound'){say(R()[6],true);return}
const m=U().mini[r];
if(a==='minisound'){say(u===1?miniTarget():m.items[temp.sub][0],true);return}
if(a==='minipick'){const target=miniTarget();if(temp.opts[i][0]!==target){wrong('这张卡和线索不一样，再找一找。',target);return}recordWord(target);temp.sub++;if(temp.sub===3){success();return}temp.hint=false;temp.note='找到了！继续下一条线索。';miniPrep();render();return}
if(a==='paint'){const c=['red','blue','yellow','white','black'][i];if(temp.mix.includes(c)){msg('两种颜色需要不同。');return}if(temp.mix.length>=2){msg('已选择两种，可混合或清空。');return}temp.mix.push(c);render();return}
if(a==='clearpaint'){temp.mix=[];render();return}
if(a==='mix'){if(temp.mix.length!==2){msg('请先选两种不同的颜料。');return}if(m.mix.slice(0,2).every(c=>temp.mix.includes(c))){m.mix.slice(0,2).forEach(w=>recordWord(w));success(m.mix[2])}else{temp.mix=[];wrong('这不是目标颜色的配方，再选两种。',m.mix[2]);render()}return}
if(a==='plus'||a==='minus'){temp.count=Math.max(0,Math.min(10,temp.count+(a==='plus'?1:-1)));render();return}
if(a==='countcheck'){let n=m.nums[temp.sub],w=U().words[n-1][0];if(temp.count!==n){wrong('数量不符；数一数篮中的星星，再加或减。',w);return}recordWord(w);temp.sub++;temp.count=0;if(temp.sub===2)success();else{temp.note='第一篮已装船！继续第二份订单。';render()}return}
});
window.addEventListener('pagehide',cancel);if(new URLSearchParams(location.search).get('lesson')==='1'||location.hash.startsWith('#pack='))view='lesson';render();

