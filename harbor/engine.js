(function(g){
'use strict';
const DAY=86400000, packages=100;
const stations=['北岬灯塔','回声船坞','南岸电站'];
const lanes=[
 {id:'A',name:'北岬引航',en:'NORTH CAPE',tag:'入门航线',turns:4,goal:3,base:3,blurb:'雾墙遮住引航灯。让第一批船员摸黑前找到北岬。',desc:'4 班 · 护送 3 艘 · 全程单点雾压',log:'北岬的晨雾散开，第一艘渡船回传了平安信号。'},
 {id:'B',name:'深湾补给',en:'DEEPWATER BAY',tag:'进阶航线',turns:6,goal:5,base:2,blurb:'物资船在深水湾集结。风暴将同时试探两处中继站。',desc:'6 班 · 护送 5 艘 · 间歇双点雾压',log:'补给船靠岸时，岸上的窗户一盏接一盏地亮了起来。'},
 {id:'C',name:'无光航道',en:'BLACKOUT STRAIT',tag:'挑战航线',turns:8,goal:8,base:2,blurb:'最后一批船队要穿过无光海峡。让电台一直亮到天明。',desc:'8 班 · 护送 8 艘 · 强潮与双点雾压',log:'最后一盏尾灯穿过海峡，远方传来值班员的第一声早安。'}
];
const acts={
 guard:{name:'架设屏障',cost:1,text:'目标站本班减伤 2',icon:'shield'},
 mend:{name:'修复站点',cost:2,text:'目标站恢复 3 格',icon:'tool'},
 ferry:{name:'引航护送',cost:2,text:'指定港区护送 1 艘',icon:'ship'},
 relay:{name:'升级中继',cost:3,text:'以后每班多 1 电能',icon:'bolt'}
};
const kits=[
 {name:'手摇发电机',en:'DYNAMO',text:'调度阶段立即补充 3 点电能（仍受上限限制）。'},
 {name:'伴航拖轮',en:'TUGBOAT',text:'本班已引航后，在同一站花 1 电能额外护送 1 艘。'},
 {name:'全网相位器',en:'PHASER',text:'本班三座站各获得 1 点临时屏障。'}
];
const lex=()=>g.HARBOR_LEXICON||[], scenes=()=>g.HARBOR_SIGNALS||[];
function parseID(key){return [key.charAt(0),Number(key.slice(1))]}
function valid(key){const [k,i]=parseID(key);return /^(w|s)\d+$/.test(key)&&Number.isInteger(i)&&i>=0&&i<(k==='w'?lex().length:scenes().length);}
const pick=(a,r)=>a[Math.floor(r()*a.length)];
function shuffle(a,r=Math.random){for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function random(run){return ()=>{run.seed=(Math.imul(run.seed,1664525)+1013904223)>>>0;return run.seed/4294967296}}
function normalize(s){return String(s).normalize('NFKC').trim().replace(/[’‘]/g,"'").replace(/[‐‑–]/g,'-').replace(/\s+/g,' ').toLowerCase()}
function fresh(){return {v:2,mem:{},archive:[],cert:{},sort:0,run:null,drill:null}}
function stats(mem,now=Date.now()){const vals=Object.entries(mem);return {seen:vals.filter(([k])=>k[0]==='w').length,steady:vals.filter(([k,v])=>k[0]==='w'&&v.stage>=3).length,due:vals.filter(([,v])=>v.due<=now).length,wrongs:vals.filter(([,v])=>v.lapse).length}}
function record(mem,key,ok,now=Date.now()){
 const m=mem[key]||{seen:0,correct:0,stage:0,errors:0,lapse:false,due:0};const wasDue=now>=m.due;
 m.seen++;if(ok){m.correct++;if(wasDue||m.stage===0){m.stage=Math.min(6,m.stage+1);m.due=now+[0,1,3,7,14,30,60][m.stage]*DAY;}m.lapse=false}
 else{m.stage=0;m.errors++;m.lapse=true;m.due=now+10*60000}
 mem[key]=m;return m;
}
function packCount(){return Math.ceil(lex().length/packages)}
function pool(pack){let start=pack<0?0:pack*packages, end=pack<0?lex().length:Math.min(start+packages,lex().length);return Array.from({length:Math.max(0,end-start)},(_,i)=>'w'+(start+i))}
function card(key,mode='meaning',r=Math.random){
 const [kind,i]=parseID(key);
 if(kind==='s'){const [tag,word,passage,prompt,answer,b,c,why]=scenes()[i];return {key,tag,word,passage,prompt,mode:'choice',answer,opts:shuffle([answer,b,c],r),why}}
 const [word,cn]=lex()[i];const gloss=String(cn);
 if(mode==='spell')return {key,tag:'拼写回传',word,passage:gloss,prompt:'输入此档案的英文词条（首字母 '+word[0]+'，共 '+(word.match(/[a-z]/gi)||[]).length+' 个字母）。',mode:'spell',answer:word,why:word+' · '+gloss};
 const direction=mode==='reverse',answer=direction?word:gloss, opts=[answer];
 // Reject a candidate if any substantial gloss segment matches the target.
 const pieces=s=>normalize(s).replace(/\b(?:adj|adv|n|v|vi|vt|prep|conj|pron|num|det|aux)\./g,'').split(/[、，,；;/\n]/).map(x=>x.trim()).filter(Boolean);
 const target=new Set(pieces(gloss));
 const usedWords=new Set([normalize(word)]), usedDefs=new Set([normalize(gloss)]);
 function consider(j){const [w,c]=lex()[j];if(usedWords.has(normalize(w))||usedDefs.has(normalize(c))||pieces(c).some(v=>target.has(v)))return;usedWords.add(normalize(w));usedDefs.add(normalize(c));opts.push(direction?w:c)}
 const n=lex().length;for(let k=0;k<80&&opts.length<4;k++)consider(Math.floor(r()*n));for(let j=0;j<n&&opts.length<4;j++)consider(j);
 return {key,tag:direction?'反向检索':'词义译码',word,passage:direction?gloss:word,prompt:direction?'选出与电文释义相符的英文。':'选出这个英文词条的对应释义。',mode:'choice',answer,opts:shuffle(opts,r),why:word+' · '+gloss}
}
function label(key){const [k,i]=parseID(key);return k==='w'?lex()[i]:[scenes()[i][1],scenes()[i][0]+' · '+scenes()[i][3]]}
function makeQueue(ids,mem,n,r=Math.random,now=Date.now()){
 const due=[],unseen=[],later=[];for(const id of ids){if(!valid(id))continue;const m=mem[id];if(!m)unseen.push(id);else if(m.due<=now||m.lapse)due.push(id);else later.push(id)}
 shuffle(due,r);shuffle(unseen,r);shuffle(later,r);later.sort((a,b)=>mem[a].due-mem[b].due);
 return [...due,...unseen,...later].slice(0,n)
}
function newRun(route,pack,mem,seed=Math.floor(Math.random()*4294967296),kit=0){
 const spec=lanes[route],run={route,pack,seed,kit,kitSpent:false,turn:1,energy:spec.base,hp:[5,5,5],cap:6,upgrade:0,rescued:0,correct:0,total:0,qpos:0,phase:'listen',used:[],sceneUsed:[],log:[],ended:false,win:false };
 startShift(run,mem);return run
}
function startShift(x,mem){
 const r=random(x),spec=lanes[x.route];x.phase='listen';x.qpos=0;x.feedback=null;x.shields=[0,0,0];x.ferried=false;x.pier=Math.floor(r()*3);x.target=x.pier;x.threats=[0,0,0];
 const first=Math.floor(r()*3),second=(first+1+Math.floor(r()*2))%3;
 x.threats[first]=(x.route===2?3:2)+(x.turn===spec.turns?1:0);
 if(x.route>0&&x.turn%2===0)x.threats[second]=2;
 const weather=Math.floor(r()*4);x.weather=['海雾涌入','浮标偏航','冷潮过境','静电弥漫'][weather];
 const available=pool(x.pack),freshIds=available.filter(id=>!x.used.includes(id));
 const ids=makeQueue(freshIds.length>=2?freshIds:available,mem,2,r);x.used.push(...ids);
 let candidates=scenes().map((_,i)=>'s'+i).filter(id=>!x.sceneUsed.includes(id));
 if(!candidates.length)candidates=scenes().map((_,i)=>'s'+i);
 const timed=makeQueue(candidates.filter(id=>mem[id]?.lapse||mem[id]?.due<=Date.now()),mem,1,r);
 const scene=timed[0]||pick(candidates,r);x.sceneUsed.push(scene);
 x.questions=[card(scene,'choice',r),...ids.map((id,i)=>card(id,i===0?((x.turn%2)?'meaning':'reverse'):'spell',r))];
 x.log.unshift('班次 '+x.turn+' / '+x.weather+'；待引航船在'+stations[x.pier]+'。');x.log=x.log.slice(0,18);
}
function answer(run,mem,input,giveup=false,now=Date.now()){
 if(run.ended||run.phase!=='listen'||run.feedback)return false;
 const q=run.questions[run.qpos],ok=!giveup&&normalize(input)===normalize(q.answer);const energyBefore=run.energy;record(mem,q.key,ok,now);run.total++;if(ok){run.correct++;run.energy=Math.min(10,run.energy+1)}
 run.feedback={ok,giveup,answer:q.answer,why:q.why,gain:run.energy-energyBefore};return true
}
function next(run){if(!run.feedback)return false;run.feedback=null;run.qpos++;if(run.qpos>=run.questions.length){run.phase='deploy'}return true}
function can(x,id,target=x.target){
 let a=acts[id];if(!a||x.ended||x.phase!=='deploy')return '先完成本班译码';
 if(!Number.isInteger(target)||target<0||target>2)return '请先选择站点';
 if(x.energy<a.cost)return '电能不足';if(id==='guard'&&x.shields[target]>=4)return '屏障已满';
 if(id==='mend'&&x.hp[target]>=x.cap)return '站点完好';
 if(id==='ferry'&&(x.ferried||target!==x.pier||x.hp[target]===0))return x.ferried?'本班船队已出港':target!==x.pier?'请选择待引航站':'先修复该站';
 if(id==='relay'&&x.upgrade>=2)return '中继已满级';return ''
}
function act(x,id,target=x.target){if(can(x,id,target))return false;x.energy-=acts[id].cost;
 if(id==='guard')x.shields[target]+=2;if(id==='mend')x.hp[target]=Math.min(x.cap,x.hp[target]+3);
 if(id==='ferry'){x.rescued++;x.ferried=true}if(id==='relay')x.upgrade++;
 if(id==='relay')x.log.unshift('全网中继升至 '+x.upgrade+' 级。');else x.log.unshift(stations[target]+'：'+acts[id].name+'。');return true}
function kitReason(x){if(x.ended||x.phase!=='deploy')return '仅在调度时可用';if(x.kitSpent)return '已使用';
 if((x.kit||0)===0&&x.energy>=10)return '电能已满';if(x.kit===1&&(!x.ferried||x.target!==x.pier||x.energy<1))return '本班先引航，再选船队所在站并留 1 电';return ''}
function useKit(x){if(kitReason(x))return false;x.kitSpent=true;const k=x.kit||0;if(k===0)x.energy=Math.min(10,x.energy+3);if(k===1){x.energy--;x.rescued++}if(k===2)x.shields=x.shields.map(v=>v+1);x.log.unshift('专用设备：'+kits[k].name+'已使用。');return true}
function settle(x,mem){if(x.ended||x.phase!=='deploy')return false;const spec=lanes[x.route];
 x.damage=x.threats.map((d,i)=>Math.min(x.hp[i],Math.max(0,d-x.shields[i])));
 x.damage.forEach((d,i)=>{x.hp[i]-=d});
 x.log.unshift('班次 '+x.turn+' 潮后：'+(x.damage.some(Boolean)?x.damage.map((d,i)=>d?stations[i]+' −'+d:'').filter(Boolean).join('、'):'各站无损')+'。');
 const live=x.hp.filter(v=>v>0).length;
 if(x.turn===spec.turns||live===0){x.ended=true;x.phase='end';x.win=live>=2&&x.rescued>=spec.goal;x.reason=live===0?'三个中继全部离线。':live<2?'终局仅余一个中继在线。':x.rescued<spec.goal?'港区守住了，但护送船数未达标。':spec.log}
 else{x.phase='report'}return true
}
function advance(x,mem){if(x.phase!=='report'||x.ended)return false;x.turn++;x.energy=Math.min(10,x.energy+lanes[x.route].base+x.upgrade);startShift(x,mem);return true}
g.Harbor={stations,lanes,acts,kits,kitReason,useKit,lex,scenes,fresh,stats,record,packCount,pool,card,label,makeQueue,newRun,answer,next,can,act,settle,advance,normalize,valid,shuffle,DAY};
})(globalThis);
