/* Original optional listening route, for practice rather than transcription of a textbook. */
(() => {
'use strict';
const records=[
['1a','门铃的第一个音','首音','听单词开头的声音，给同一个开头投递邮件。',[
['map','哪张邮票的开头和录音相同？','moon','sun','cat','map 和 moon 都以双唇合起的 /m/ 开头。'],
['fish','哪张邮票也从来信里的第一个音开始？','fan','bed','pen','fish、fan 都从 /f/ 开始；不是看词有多长。']]],
['1a','小小押韵箱','押韵','忽略不同的开头，找到末尾听起来像一家人的词。',[
['cat','找一个和来信里的词押韵的词。','hat','cup','sun','cat 和 hat 的开头不同，但从元音到末尾都是 /æt/。'],
['sun','哪一个词与录音押韵？','run','sit','red','sun 和 run 都以 /ʌn/ 收尾。']]],
['1b','耳朵认短元音','中间音','比较三个小词，注意两个辅音中间的短元音。',[
['pen','录音中的词是哪张卡？','pen','pan','pin','在 pen 中间听到短 e 音；pan 是 /æ/，pin 是 /ɪ/。'],
['sit','录音中的词是哪张卡？','sit','sat','set','sit 的中间是短 /ɪ/，不是 sat 的 /æ/。']]],
['1b','听见最后一站','尾音','从开头一路听到结尾，不要把开头相同的词误认成同一个词。',[
['cap','听结尾：录音里的是哪一个？','cap','cat','cab','cap 以清辅音 /p/ 收尾，cat 以 /t/、cab 以 /b/ 收尾。'],
['bag','听结尾：录音里的是哪一个？','bag','bat','bad','bag 结尾是 /g/；bat 与 bad 的结尾不同。']]],
['2a','换头不换韵','听音换字母','保留韵脚，根据新开头给信封换一张词签。',[
['fan','保留后面的 -an，把第一个音换成 /m/，得到什么？','man','men','map','fan 的 /æn/ 不变，/m/ 加 /æn/ 得到 man。'],
['pin','保留后面的 -in，把第一个音换成 /t/，得到什么？','tin','ten','tip','pin 换掉 /p/ 后得到 /tɪn/。']]],
['2a','敲出单词拍子','音节计数','一拍对应一个音节；末尾的字母不一定单独占一拍。',[
['rabbit','一共能拍几下？','2 拍','1 拍','3 拍','rabbit 有两个音节，可听成 rab-bit。'],
['cat','一共能拍几下？','1 拍','2 拍','3 拍','cat 的三个字母合成一个音节。']]],
['2b','两字母的一封信','sh 与 ch','两个字母有时共同表示一个起始辅音。',[
['ship','给听到的词补开头：__ip。','sh','ch','th','ship 的开头是 /ʃ/，由 sh 表示。'],
['chin','给听到的词补开头：__in。','ch','sh','th','chin 从 /tʃ/ 开始，用 ch。']]],
['2b','拼读尾站','韵脚拼写','把听到的词与有相同韵脚的词连起来。',[
['rock','哪个词和录音有相同的韵脚？','sock','sick','sand','rock 和 sock 的元音与词尾相同；sick 的元音不同。'],
['bell','哪个词和录音有相同的韵脚？','shell','ball','bill','bell 和 shell 押韵。不要只看最后都有字母 l。']]],
['3a','短元音分拣台','CVC 辨音','听辨中间元音，给三个辅音框架相同的词找正确标签。',[
['bag','在 b_g 的词签中认出录音。','bag','big','bug','bag 的中间是 /æ/；big 是 /ɪ/，bug 是 /ʌ/。'],
['hot','在 h_t 的词签中认出录音。','hot','hat','hit','听范音中 hot 的元音。hat、hit 分别是 /æ/ 和 /ɪ/。']]],
['3a','留下起音的一半','辅音连缀','识别词首相邻的两个辅音，不漏掉第二个音。',[
['stop','给 __op 填一组表示开头两个音的字母。','st','sl','sp','stop 的开头依次是 /s/ 和 /t/。'],
['flag','给 __ag 填一组表示开头两个音的字母。','fl','fr','pl','flag 的开头是 /f/ 紧接 /l/，不是 /fr/ 或 /pl/。']]],
['3b','安静的尾字母','末尾 e','比较有无词尾 e 的一对词，凭听觉选标签。',[
['kite','邮差送来的词是什么？','kite','kit','cut','kite 中的 i 读 /aɪ/，结尾 e 不单独发音；kit 的 i 是 /ɪ/。'],
['hop','邮差送来的词是什么？','hop','hope','heap','hop 不以不发音的 e 结尾；hope 的元音和它不同。']]],
['3b','长元音字母队','ee 与 ai','根据听到的元音，为词干选出正确的字母组合。',[
['rain','听音填空：r__n。','ai','ee','oa','rain 的中间是 /eɪ/，在这个词里写作 ai。'],
['seed','听音填空：s__d。','ee','ai','oa','seed 的长元音 /iː/ 在这个词里写作 ee。']]],
['4a','短长元音驿站','oo 双读法','同样写成 oo，所表示的元音可能不同。',[
['book','哪个词里的 oo 和录音里的 oo 同音？','look','moon','food','book 与 look 中 oo 读 /ʊ/；另两词中的 oo 表示 /uː/。'],
['moon','哪个词里的 oo 和录音里的 oo 同音？','spoon','book','foot','moon 与 spoon 中 oo 都表示 /uː/。']]],
['4a','合成词拼包','听辨词块','把两个能单独使用的词按听到的次序组成一个词。',[
['sunflower','哪两个小词可以还原录音？','sun + flower','sun + light','rain + flower','sunflower 先听到 sun，再听到 flower。'],
['toothbrush','哪两个小词可以还原录音？','tooth + brush','brush + tooth','tooth + paste','录音里是 toothbrush，不是 toothpaste，也不是反序组合。']]],
['4b','重音的第一盏灯','词重音','同为双音节，重读位置可以不同。',[
['garden','在自然单读时，哪一拍更突出？','第 1 拍：GAR-den','第 2 拍：gar-DEN','两个音节都不重读','garden 的词重音在第一音节。'],
['begin','在自然单读时，哪一拍更突出？','第 2 拍：be-GIN','第 1 拍：BE-gin','两个音节都不重读','begin 的词重音在第二音节，不因有两个音节就总重读第一拍。']]],
['4b','三拍邮件','数读音不数字母','按范音的音节核对运单，长拼写并不一定有更多音节。',[
['banana','按录音数一数：这个词有几个音节？','3 拍','2 拍','4 拍','banana 可分成 ba-NA-na，三个音节，中间一拍较强。'],
['desk','按录音数一数：这个词有几个音节？','1 拍','2 拍','3 拍','desk 尾部的 /sk/ 是辅音组合，没有另加一个元音。']]],
['5a','复数尾音分仓','名词复数','复数词尾不总读同一个音；听词干的最后一个音。',[
['cats','范音中表示复数的词尾属于哪一类？','/s/','/z/','/ɪz/（多一拍）','cat 以清辅音 /t/ 结尾，复数 -s 读 /s/，不增加音节。'],
['dogs','范音中表示复数的词尾属于哪一类？','/z/','/s/','/ɪz/（多一拍）','dog 以浊辅音 /g/ 结尾，复数 -s 读 /z/。']]],
['5a','多出来的一拍','复数音节','辨别词尾是否要增加音节，不要给所有复数都加上一拍。',[
['buses','相对 bus，变复数后有什么变化？','增加一个音节','音节数不变','减少一个音节','bus 以 /s/ 结尾，buses 的后缀自成一个音节。'],
['cups','相对 cup，变复数后有什么变化？','音节数不变','增加一个音节','减少一个音节','cup 以 /p/ 结尾，cups 中的 -s 读 /s/，不额外成拍。']]],
['5b','长词的重读音节','三音节重音','在多音节词里找到最突出的那一拍。',[
['potato','按听到的词重音选择一枚邮戳。','po-TA-to','PO-ta-to','po-ta-TO','potato 重读第二音节。'],
['elephant','按听到的词重音选择一枚邮戳。','EL-e-phant','el-E-phant','el-e-PHANT','elephant 重读第一音节。']]],
['5b','换字不换音','同音词辨义','先听整句，再用上下文决定同音词的拼写。',[
['We can see the moon.','选择正确拼写：We can ___ the moon.','see','sea','seed','see 与 sea 同音；这里需要动词“看见”，不是名词“大海”。'],
['I have two bags.','选择正确拼写：I have ___ bags.','two','too','to','这里用数词 two 表示两个，不能只用声音选择拼写。']]],
['6a','过去式轻声站','-ed 的 /t/ 与 /d/','看词干最后的实际发音，不按最后一个字母死记。',[
['washed','过去式 -ed 在本词中读什么？','/t/','/d/','/ɪd/（多一拍）','wash 以清辅音 /ʃ/ 结尾，washed 的 -ed 读 /t/。'],
['played','过去式 -ed 在本词中读什么？','/d/','/t/','/ɪd/（多一拍）','play 以元音结尾，played 的 -ed 读 /d/，不用多加一拍。']]],
['6a','过去式加拍站','-ed 音节','比较原形与过去式：只有一部分 -ed 需要另起一个音节。',[
['wanted','与 want 相比，哪项符合范音？','词尾增加一个音节','仍然只有一个音节','词尾的 t 完全不发音且无后缀','want 末尾是 /t/，wanted 的 -ed 自成一个音节。'],
['helped','与 help 相比，哪项符合范音？','仍是一个音节','-ed 单独占一拍','多出来两个音节','help 以清辅音 /p/ 收尾；helped 最后是 /t/，没有新音节。']]],
['6b','信息焦点换班','句子对比重音','根据要纠正的具体信息，决定朗读时应该突出哪个词。范音呈现句子，语境决定焦点。',[
['I need the blue bag.','同伴拿的是红色的同款包。你想纠正颜色，最该突出哪个词？','blue','bag','need','包的种类已确定，唯一区别是颜色，所以强调 blue。'],
['We meet on Friday.','同伴把日期记成周四。你只想纠正日期，最该突出哪个词？','Friday','meet','We','行动和人物没有变化，Friday 与误记的 Thursday 形成对比。']]],
['6b','寄给谁的句子','意义分组','听完整句并留意呼语或时间短语。选出保留原意、读起来好理解的分组；竖线表示意群边界。',[
['Mia, please open the gate.','Mia 是被叫到的人。哪种分组把呼语单独留出？','Mia | please open the gate.','Mia please open | the gate.','Mia please | open the gate.','先叫对方 Mia，再说完整的请求 please open the gate。'],
['After lunch, we visited the park.','哪种分组让开头完整的时间短语和后面的事件分开？','After lunch | we visited the park.','After | lunch we visited the park.','After lunch we visited | the park.','After lunch 是完整的时间信息，后面 we visited the park 是事件。']]]
];
globalThis.ATLAS_SOUND_POST=records;
if(typeof document==='undefined')return;
const post=document.querySelector('#post'),storeKey='wordatlas.sounds.v1',grades=['一','二','三','四','五','六'];
const books=Array.from(new Set(records.map(r=>r[0]))), getLabel=id=>grades[Number(id[0])-1]+'年级'+(id[1]==='a'?'上册':'下册');
const srcFor=(clip)=>Object.prototype.hasOwnProperty.call(window.ATLAS_AUDIO||{},clip)?'voice/'+window.ATLAS_AUDIO[clip]+'.mp3':'sounds-voice/'+clip.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.mp3';
const audioOpt=t=>/^[a-z]{2,}$/i.test(t)&&!/^(?:sh|ch|th|st|sl|sp|fl|fr|pl|ee|ai|oa)$/i.test(t),esc=x=>String(x??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
let saved={},memory=false;try{const a=JSON.parse(localStorage.getItem(storeKey));if(a&&typeof a==='object'&&!Array.isArray(a))saved=a;}catch{memory=true}
const initial=new URLSearchParams(location.search);let book=books.includes(initial.get('book'))?initial.get('book'):books[0],lesson=initial.get('task')==='2'?1:0,step=0,bag={},audio=null,token=0,line='';
const get=()=>records.filter(r=>r[0]===book)[lesson],q=()=>get()[4][step],key=()=>book+'-'+lesson;
const b=(label,a,cls='',extra='')=>'<button class="'+cls+'" data-a="'+a+'" '+extra+'>'+label+'</button>';
const mix=items=>{const out=items.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out};
function stop(){token++;if(audio){audio.onplaying=audio.onerror=audio.onended=null;audio.pause();audio=null}}
function promptReset(){stop();line='';Object.assign(bag,{heard:false,caption:false,taps:0,answered:false,wrong:'',order:mix([2,3,4])})}
function restart(){step=0;bag={errors:0,withText:false,star:0,done:false,pure:true};promptReset();render()}
function play(t,main){stop();const id=token;const a=new Audio(srcFor(t));audio=a;
 const err=()=>{if(id!==token)return;line='暂未播出这段范音。可重播，或用「看文字线索」完成本题。';live()};
 a.onerror=err;a.onplaying=()=>{if(id!==token)return;if(main)bag.heard=true;line=main?'正在播放来信范音。':'正在播放选项范音。';live()};
 a.onended=()=>{if(id!==token)return;line=main?'范音已播完。可以重播或提交答案。':'选项范音已播完。';live()};
 a.play().catch(err);
}
function live(){const n=document.querySelector('#sound-status');if(n)n.textContent=line}
function textHint(){if(!bag.answered){bag.caption=true;bag.withText=true;}render()}
function choose(v){if(bag.done||bag.answered)return;if(!bag.heard&&!bag.caption){line='先听来信范音；如果现在不方便听，点「看文字线索」。';live();return}
 stop();line='';if(v===q()[2]){bag.answered=true;bag.wrong='';bag.pure&&=bag.heard&&!bag.caption;}else{bag.wrong=v;bag.errors++}render()}
function next(){if(!bag.answered)return;if(step<1){step++;promptReset();render();return}
 bag.done=true;bag.star=bag.withText?1:bag.errors>0?2:3;const k=key(),old=saved[k]||{};saved[k]={best:Math.max(Number(old.best)||0,bag.star),runs:(Number(old.runs)||0)+1,heardRuns:(Number(old.heardRuns)||0)+(bag.pure&&!bag.withText?1:0)};try{localStorage.setItem(storeKey,JSON.stringify(saved))}catch{memory=true}render()}
function render(){
 const r=get(),entry=saved[key()]||{},scores=Object.keys(saved).filter(k=>/^[1-6][ab]-[01]$/.test(k)&&saved[k]?.best>0).length;
 let body='';if(bag.done){body='<div class="done"><div class="stamp">'+('★'.repeat(bag.star)+'☆'.repeat(3-bag.star))+'</div><h3>两封来信已分拣</h3><p>'+(bag.withText?'文字辅助完成，不计入独立听音。':bag.errors?'听音后订正完成。':'两题均独立听音，一次通过。')+'</p><div class="actions">'+b('再挑战一次','restart','major')+b(lesson===0?'下一项练习':'下一册练习','forward')+'</div></div>'}
 else{const a=q(),beat=/音节计数|数读音不数字母/.test(r[2]),newOpts=bag.order.map(j=>{const o=a[j];return '<div class="optrow">'+b(esc(o),'choice','answer','data-v="'+j+'"'+(bag.answered?' disabled':''))+(audioOpt(o)?b('▷ 听选项','opt','listenopt','aria-label="听选项 '+esc(o)+'" data-v="'+j+'"'):'')+'</div>'}).join('');
 body='<div class="eng">LETTER '+(step+1)+' / 2 · '+esc(r[2])+'</div><h2>'+esc(r[1])+'</h2><p>'+esc(r[3])+'</p><div class="radio">'+b('▶ 听来信','listen','play')+'<div><span class="display" aria-hidden="true">'+[8,15,26,18,31,11,23,15,28,10,19,12].map(h=>'<i style="--h:'+h+'px"></i>').join('')+'</span><small>ENGLISH / OFFLINE</small></div></div><p id="sound-status" class="muted" role="status">'+esc(line||'先点击播放，听清后再动手。')+'</p><div class="actions">'+b('看文字线索','caption','minor',bag.answered?'disabled':'')+'</div>'+(bag.caption?'<div class="caption">本题录音：<b lang="en">'+esc(a[0])+'</b>（文字辅助）</div>':'')+'<p class="prompt">'+esc(a[1])+'</p>';
 if(beat){body+='<div class="tapdisplay" aria-label="已敲 '+bag.taps+' 拍">'+('●'.repeat(bag.taps)||'—')+'</div><div class="actions">'+b('敲一下','tap','major',bag.answered?'disabled':'')+b('清除拍数','clear','minor',bag.answered?'disabled':'')+b('提交拍数','beat','minor',bag.answered||!bag.taps?'disabled':'')+'</div>'}
 else body+='<div class="opts">'+newOpts+'</div>';
 if(bag.answered){body+='<div class="feedback" role="status"><b>投递正确！</b> '+esc(a[5])+'</div>'+b(step===0?'收下一封信':'领取邮戳','next','major')}
 else if(bag.wrong){body+='<div class="feedback no" role="status">还不匹配：'+esc(bag.wrong)+'。请重听，也可以看文字线索再试。</div>'};}
 post.innerHTML='<section class="hero"><div class="eng">WORD ATLAS / SOUND MAIL</div><h1>声音邮局</h1><p>有些信要按第一个音投递，有些要听韵脚、找重音。先听英语，再亲手分拣；这里不考单词的中文意思。</p></section><div class="layout"><aside class="box"><div class="eng">POSTBOX / SELECT</div><h2>选一个年级信箱</h2><label for="sound-book">教材册次</label><select id="sound-book" class="select">'+books.map(k=>'<option value="'+k+'" '+(k===book?'selected':'')+'>'+getLabel(k)+'</option>').join('')+'</select><div class="levels">'+records.filter(t=>t[0]===book).map((t,i)=>b('<span>'+esc(t[1])+'</span><b>'+((saved[book+'-'+i]?.best||0)?'★'+saved[book+'-'+i].best:'○')+'</b>','task','lbtn '+(lesson===i?'active':''),'data-v="'+i+'" aria-pressed="'+(lesson===i)+'"')).join('')+'</div><p class="rubric muted">已完成 '+scores+' / 24 项 · 本项最佳 '+(entry.best||0)+' / 3 星</p><p class="note">每册两项原创分龄拓展，不是课本逐页音频。每项两题；范音为预制英语合成音。文字辅助也可通关，另记成绩。</p>'+(memory?'<p class="muted">当前仅在本页暂存。</p>':'')+'</aside><section class="sheet">'+body+'</section></div>';
}
post.addEventListener('change',e=>{if(e.target.id==='sound-book'){book=e.target.value;lesson=0;restart()}});
post.addEventListener('click',e=>{const el=e.target.closest('button[data-a]');if(!el||el.disabled)return;const a=el.dataset.a,i=Number(el.dataset.v);
 if(a==='task'){lesson=i;return restart()}if(a==='forward'){if(lesson===0)lesson=1;else{lesson=0;book=books[(books.indexOf(book)+1)%books.length]}return restart()}if(a==='restart')return restart();if(bag.done)return;
 if(a==='listen')return play(q()[0],true);if(a==='opt')return play(q()[i],false);if(a==='caption')return textHint();if(a==='choice')return choose(q()[i]);
 if(a==='next')return next();if(a==='tap'){bag.taps=Math.min(6,bag.taps+1);bag.wrong='';render()}if(a==='clear'){bag.taps=0;render()}if(a==='beat')choose(bag.taps+' 拍');
});
window.addEventListener('pagehide',stop);restart();
})();
