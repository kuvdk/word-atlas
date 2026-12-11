/* Original finale studio; no network dependencies. Content is authored per volume. */
(() => {
'use strict';
const split=s=>s.split('|');
function kit(title,eng,brief,goal,roles,gear,scenes,times,lines,keys){
 return {title,eng,brief,goal,roles:split(roles).map(x=>x.split('~')),gear:split(gear).map(x=>x.split('~')),steps:split(scenes).map(x=>x.split('~')),times:split(times),lines:split(lines),keys:keys.map(g=>g.split('|'))}
}
const projects={
'1a':kit('机器人首秀','Hello, Robots!','给三个原创小机器人排一场短秀：先认识观众，再带观众看动作，最后一起收拾上学用品。','打招呼 + 听动作指令 + 上学准备','Pip~会向人打招呼|Zoom~会做动作示范|Pack~会整理物品|Dot~会问候和示范动作','name cards~姓名卡|action flags~动作旗|school bags~书包|bells~铃铛','迎宾~让一位会问候的机器人帮观众认识彼此，拿上写名字的卡。~03~0|指令舞台~安排能示范动作的机器人，让大家看旗并模仿。~13~1|整装出发~找擅长收拾的机器人，把散落的文具装好。~2~2','09:00|09:10|09:20|09:30','Hello, friends!|Look at me!|This is my bag.',['hello|hi','look|bag']),
'1b':kit('小伙伴健康日','We Can Help!','为班级安排一场健康体验日：饭前清洁、选择食物，最后介绍自己能做的事。','清洁习惯 + 餐点选择 + 表达能力','Ruby~会示范清洁动作|Pea~负责餐点|Kit~会展示本领|Mai~会配餐也能示范本领','clean towels~干净毛巾|lunch boxes~餐盒|show cards~才艺卡|toy boxes~玩具箱','清洁第一站~请清洁示范员带全班练习洗手擦干，给他合适的用品。~0~0|午餐第二站~安排懂配餐的同学，带上盛放午餐的用品。~13~1|我能做到~才艺伙伴要抽卡展示本领，不是吃午饭。~23~2','10:00|10:20|11:00|13:30','Wash your hands.|I like apples.|I can draw.',['wash|clean','like|can']),
'2a':kit('快乐工作坊','Happy Makers','把礼堂变成有顺序的工作坊：先布置数字桌，再画活动海报，最后互相帮忙整理。','数字计数 + 颜色图画 + 合作劳动','Wen~会清点材料|Lou~会设计海报|Bo~会整理角落|May~会清点也会设计','number tiles~数字牌|colour pens~彩笔|baskets~收纳篮|rain hats~雨帽','签到计数~把数字牌送到入口，让擅长清点的人记人数。~03~0|共绘海报~海报缺颜色，请让懂设计的同学带上画具。~13~1|快乐收工~派整理员把散落的东西分类收好。~2~2','09:00|09:15|09:30|09:45','I see six cards.|Let’s draw a picture.|I can help.',['six|cards|picture|draw','help|happy']),
'2b':kit('营地开放日','Our Summer Camp','营地要接待新伙伴。安排好天气装备、安全指引和最后的合作游戏，做一张半日活动单。','合适着装 + 活动安全 + 邀请同伴','Cloud~懂天气与穿衣|Safe~会讲安全规则|Team~会带集体游戏|Mia~会讲安全也会带游戏','sun hats~遮阳帽|safety signs~安全牌|team balls~团队球|art books~画册','阳光入口~天晴又热，请懂穿衣的队员准备头部遮阳用品。~0~0|规则先行~开玩前请安全讲解员用标志提醒大家。~13~1|合作游戏~找带队伙伴，用球邀请营员一起玩。~23~2','08:30|09:00|09:30|10:00','Put on your hat.|Play safely.|Let’s play together.',['hat|coat|wear','play|safe|together']),
'3a':kit('做客行动剧','Welcome to Our Home','排练一次去同学家做客的三幕小剧：介绍主人、照料窗台植物，再把饮品分给客人。','介绍朋友与家庭 + 植物需求 + 数量','Nan~会介绍家庭|Jo~会照顾植物|Bo~会按数分杯|Lin~能介绍家庭也能数杯','family photos~家庭合照|a watering can~浇水壶|four cups~四只杯子|two kites~两只风筝','敲门问好~介绍者指着全家合照，告诉客人家里有哪些人。~03~0|窗边一刻~请懂植物的人给缺水的花浇水。~1~1|招待四人~派会数物品的人，为四位客人各准备一只杯子。~23~2','14:00|14:10|14:20|14:30','Welcome! This is my family.|My plant needs water.|We have four cups.',['welcome|family|friend','water|cups|four']),
'3b':kit('校内集市摊主','At Our School Fair','办一个接待、旧物交换、健康餐点三合一的学校小集市。每站要指派能帮上忙的人。','结识新人 + 旧物再利用 + 健康餐点','Jun~会迎接访客|Ada~会整理旧物|Kai~会搭配点心|Mo~能迎宾及整理旧物','welcome badges~迎宾名牌|a toy boat~旧玩具船|pears and milk~梨和牛奶|a raincoat~雨衣','迎宾台~给接待伙伴身份牌，让陌生来宾先认识彼此。~03~0|旧物台~旧物整理员要给一艘小船找新主人，不是再买新玩具。~13~1|补给台~派餐点伙伴，准备一份水果和饮品。~2~2','10:00|10:20|10:40|11:00','Nice to meet you!|This toy boat needs a home.|Would you like some milk?',['meet|hello|welcome','toy|boat|milk|pear']),
'4a':kit('社区互助日','Our Helping Hands','社区想办一个互助日，先为访客指路，再清理公园，最后根据雨讯调整室外活动。','社区地点 + 正在提供的帮助 + 天气安排','Ari~读得懂街区地图|Tao~会组织环境清理|Yun~会解读天气|Bo~会清理环境也会看天气','a street map~街区图|recycling bags~回收袋|a weather report~天气预报|birthday hats~生日帽','接待游客~把街区图交给会认路的人，指明公园的位置。~0~0|公园行动~组织员分发可装回收物的袋子，安排清洁。~13~1|雨天替代~现场伙伴要读新预报并提醒大家去室内。~23~2','08:30|09:00|10:00|11:00','The park is near the library.|We are picking up paper.|It is rainy. Let’s go inside.',['park|library|community','rain|inside|picking|help']),
'4b':kit('周末农场一日游','A Great Weekend Plan','把周末安排做成三站行程：按时集合、在预算内买用品，最后合作备餐。','时间表 + 购买决策 + 从农场到餐桌','Lin~能排时间表|Yu~会在预算内采购|Wen~会组织备餐|Bo~能排时间也能采购','a timetable~时间表|a price list~价目单|a salad bowl~沙拉碗|a storybook~故事书','集合出发~派能守时的人带上有钟点的资料，向家人报告时间。~03~0|小摊采购~先看每件多少钱再购买，请会管钱的人负责。~13~1|农场午餐~请备餐员用合适的容器处理已经洗好的蔬菜。~2~2','08:15|09:00|10:30|12:00','We meet at eight fifteen.|How much is the bag?|Please pass me a bowl.',['at |o’clock|o\'clock|meet','much|yuan|bowl|salad|farm']),
'5a':kit('新年联欢会','A New Year for Everyone','设计一场照顾不同感受的联欢会：轻松签到、健康自助餐、户外精力游戏。','不同感受 + 饮食习惯 + 学习与活动平衡','Ava~擅长安慰紧张的来客|Zhi~熟悉健康食物|Kai~会带轻运动|Rui~能安慰来客也会带运动','feeling cards~心情卡|a balanced menu~搭配均衡的菜单|a skipping rope~跳绳|a bus map~公交图','情绪迎宾~签到时为紧张的同学准备表达感受的工具和一个倾听者。~03~0|分享午餐~请配餐员安排食物种类，带上能显示选择的资料。~1~1|轻快收尾~餐后休息后安排短时活动，派带运动的人准备跳绳。~23~2','09:00|10:00|12:00|14:00','I feel happy to see you.|You can choose fruit and rice.|Let’s play outside.',['feel|happy|worried|sad','fruit|rice|play|outside']),
'5b':kit('中国旅行小向导','Travelling in China','给来中国旅行的同伴设计半日行程。你们从西安一座城门旁的集合点出发，先确认路线，再讲参观约定；预报有雨，最后一站要能避雨。路线和时间是游戏情境。','用英语介绍目的地 + 交通安排 + 旅行规则与雨天预案','Min~会选择出行路线|Ivy~能讲参观规则|Leo~能调整雨天行程|Lin~会选路线也懂场馆规则','a route map~有站点的路线图|a rule board~参观规则牌|an indoor ticket~室内展厅门票|a picnic mat~野餐垫','城门集合~给能查路线的向导一份标出集合点和目的地的资料，说明先去哪里。~03~0|参观约定~请懂场馆规则的伙伴展示提醒牌，帮助旅伴照顾其他游客。~13~1|换到室内~雨临时变大。让懂得调整活动的伙伴带上适合室内新去处的凭证。~2~2','08:30|09:30|11:00|13:30','Our trip starts in Xi’an.|Please speak quietly inside.|If it rains, we can visit the museum.',['trip|start|travel|train|bus','quietly|rule|rain|museum|inside']),
'6a':kit('未来博物馆策展','A Museum of Tomorrow','一起策划“健康、太空与地球”限时展：先讲清入场预算，再设置探索展项与节能收官。','预算决策 + 太空探索 + 能源与自然','Kai~会核算活动开支|June~能讲解太空|Ava~会做节能方案|Luo~能核算开支也能讲太空','a budget sheet~预算表|a planet model~行星模型|an energy checklist~节能清单|a game ticket~游戏票','开馆核算~把费用资料交给能算开支的策展人，说明票款安排。~03~0|太空展厅~让懂太空的讲解员用立体展品帮助观众认识行星。~13~1|节能闭馆~由熟悉节能的人逐项检查哪些灯和设备可以关闭。~2~2','09:00|10:30|13:00|15:30','Our tickets cost five yuan.|The model shows a planet.|We can save energy by turning off lights.',['cost|yuan|budget|ticket','planet|space|energy|lights']),
'6b':kit('毕业周时间胶囊','Our Graduation Week','毕业周请各组把校园生活留给下一届：向来宾问好、把过去和现在的片段配成展签，再把一个经过试用的小发明交给学弟学妹。','国际伙伴交流 + 过去与现在 + 发明解决什么问题','Yan~会询问来宾想用的语言|Ben~会配对旧照与今日照片|Tia~能讲解发明及试用结果|Mo~会接待来宾也会整理照片','language cards~可填写的语言卡|paired photos~成对的今昔照片|a paper stand~实际试过的纸架|a football~足球','欢迎下一届~请会接待的伙伴询问来宾想用哪种语言，由来宾自己填卡。~03~0|记忆墙~让懂得对照资料的伙伴把旧照和今天同地点的照片并排摆好。~13~1|发明交接~让懂得解说发明的伙伴展示支撑过阅读卡的实物，说明它已试过什么。~2~2','09:00|09:30|10:00|11:30','Which language would you like to use?|Look at our school then and now.|Our paper stand can hold a reading card.',['language|welcome|partner|speak','then|now|stand|invent|hold|card'])
};
const q=new URLSearchParams(location.search).get('book'),id=Object.prototype.hasOwnProperty.call(projects,q)?q:'1a',p=projects[id],book=(window.ATLAS_BOOKS||[]).find(x=>x.id===id);
const label=book?('零一二三四五六'[book.grade]+'年级'+book.term):id;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FKEY='wordatlas.finale.v1',DKEY='wordatlas.finale.drafts.v1';let disk=true;
function storage(k){try{const s=JSON.parse(localStorage.getItem(k)||'{}');return s&&typeof s==='object'&&!Array.isArray(s)?s:{}}catch{return {}}}
function write(k,v){try{const all=storage(k);all[id]=v;localStorage.setItem(k,JSON.stringify(all));return true}catch{disk=false;return false}}
const fresh=()=>({title:p.eng,script:'',slots:[0,1,2].map(()=>({role:'',gear:'',time:''}))});
function safeDraft(obj){
 const v=fresh();if(!obj||typeof obj!=='object')return v;
 if(typeof obj.title==='string')v.title=obj.title.slice(0,64);if(typeof obj.script==='string')v.script=obj.script.slice(0,650);
 if(Array.isArray(obj.slots))v.slots.forEach((s,j)=>{for(const k of ['time','role','gear'])if(/^\d$/.test(String(obj.slots[j]?.[k]??''))&&Number(obj.slots[j][k])<4)s[k]=String(obj.slots[j][k]);});
 return v
}
let saved=storage(FKEY)[id],draft=safeDraft(storage(DKEY)[id]||saved?.draft),storeTimer,dirty=false;
const app=document.getElementById('project');
function options(arr,value,label){return '<option value="">'+esc(label)+'</option>'+arr.map((x,i)=>'<option value="'+i+'" '+(String(i)===value?'selected':'')+'>'+esc(Array.isArray(x)?x[0]+' · '+x[1]:x)+'</option>').join('')}
function sel(j,k,cap,ar){return '<label class="field">'+cap+'<select data-slot="'+j+'" data-key="'+k+'" aria-label="第'+(j+1)+'幕'+cap+'">'+options(ar,draft.slots[j][k],'待安排')+'</select></label>'}
function sheet(){app.innerHTML=`
<div class="hero"><div><div class="kicker">FIELD PROJECT · ISSUE ${esc(id.toUpperCase())}</div><h1>${esc(p.title)}</h1><p>${esc(p.brief)}</p></div><div class="brief"><strong>${esc(label)} · 册末整合</strong><em>${esc(p.goal)}</em><em>${esc(book?.extra?.join(' · ')||'')} ／ 游戏原创方案</em></div></div>
<div class="bench"><section class="paper"><div class="paperlabel"><span>EDITABLE PROGRAMME</span><span class="edition">可编辑的节目单</span></div><h2>你的活动画板</h2>
<label class="field">① 给作品起名<input id="title" maxlength="64" value="${esc(draft.title)}"></label><div class="field">② 布置三幕：分配人手、物资与时段</div>
<div class="slots">${p.steps.map((s,i)=>`<article class="slot"><span class="num">ACT 0${i+1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p><div class="picks">${sel(i,'role','伙伴',p.roles)}${sel(i,'gear','物资',p.gear)}${sel(i,'time','开始时间',p.times)}</div></article>`).join('')}</div>
<label class="field">③ 给来宾的英文导览<textarea id="script" maxlength="650" placeholder="写下两句英文，也可以点下面的句卡开始编排。">${esc(draft.script)}</textarea></label><p class="small">至少用英文连起两类学习内容：${esc(p.goal)}。可以先放句卡，再替换人物、地点或物品。</p>
<div class="assist" aria-label="表达支架">${p.lines.map((x,i)=>'<button data-line="'+i+'" type="button">＋ '+esc(x)+'</button>').join('')}</div>
<div id="feedback" class="feedback" role="status" aria-live="polite"></div><div class="actions"><button id="publish" class="primary">核对并制成作品</button><button id="inspect" class="quiet">查看未完成条件</button><span id="stored" class="small"></span></div></section>
<aside class="sidebar"><div class="sidebox"><div class="kicker">CAST BOARD</div><h2>伙伴名单</h2><ul>${p.roles.map(x=>'<li><b>'+esc(x[0])+'</b>'+esc(x[1])+'</li>').join('')}</ul></div><div class="sidebox"><div class="kicker">DESIGN BRIEF</div><h2>制作约定</h2><p>同一位伙伴不能独占两幕；从四名伙伴中选三名。物资要和各幕任务相符。</p><p>三幕按时间先后排，相邻场次不能同时开始。每个项目不只一种可行方案。</p><p>英语导览检查两类内容线索，不代替老师评语法。完成的成品会存入本机作品护照，可打印。</p></div></aside></div><section id="printpiece" class="printpiece" hidden></section>`;
 preview(saved);
}
function preview(s){const card=document.getElementById('printpiece');if(!s?.done||!s.draft){card.hidden=true;return}
 const d=safeDraft(s.draft);if(d.slots.some(x=>['role','gear','time'].some(k=>x[k]===''))){card.hidden=true;return}
 card.hidden=false;card.innerHTML=`<div class="kicker">ATLAS STUDIO · FINISHED PROGRAMME</div><h2>${esc(d.title)}</h2><p>${esc(label)} ／ ${esc(p.title)}</p><ol>${d.slots.map((v,i)=>'<li><strong>'+esc(p.times[v.time])+' · '+esc(p.steps[i][0])+'</strong><br>'+esc(p.roles[v.role][0])+' / '+esc(p.gear[v.gear][0])+'</li>').join('')}</ol><p>${esc(d.script)}</p><div class="actions noprint"><button id="print">打印成品</button><button id="export">保存为文本</button><a href="../index.html">回教材书架</a></div>`;
 document.getElementById('print').onclick=()=>window.print();document.getElementById('export').onclick=()=>{const a=document.createElement('a'),url=URL.createObjectURL(new Blob([posterText(d)],{type:'text/plain;charset=utf-8'}));a.href=url;a.download='课本群岛-'+id+'-册末作品.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
}
function posterText(d){return [d.title,label+' · '+p.title,...d.slots.map((v,j)=>p.times[v.time]+' '+p.steps[j][0]+' — '+p.roles[v.role][0]+', '+p.gear[v.gear][0]),'',d.script].join('\n')}
function update(){
 dirty=true;clearTimeout(storeTimer);storeTimer=setTimeout(()=>{const ok=write(DKEY,draft);const n=document.getElementById('stored');n.textContent=ok?'草稿已保存到本机':'当前浏览器仅临时保留草稿'},120);
 document.getElementById('feedback').textContent=saved?.done?'画板已更改。再次制成作品可更新下方成品。':'';
}
function tokenTest(str,token){const tx=token.trim();let escaped=tx.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return new RegExp('\\b'+escaped+'(?:s|ed|ing)?\\b','i').test(str)}
function audit(){
 const issues=[];if(!draft.title.trim())issues.push('先给节目单起个名字。');
 const roles=new Set;let prev=-1;draft.slots.forEach((x,j)=>{
 const s=p.steps[j],at='第'+(j+1)+'幕「'+s[0]+'」：';
 if(x.role==='')issues.push(at+'还没有选伙伴。');
 else{if(!s[2].includes(x.role))issues.push(at+p.roles[x.role][0]+' 的特长与委托不符，请对照伙伴名单。');if(roles.has(x.role))issues.push(at+'这位伙伴已经负责另一幕；请让其他伙伴参与。');roles.add(x.role)}
 if(x.gear==='')issues.push(at+'还没有放入物资。');else if(!s[3].includes(x.gear))issues.push(at+'这件物资解决不了本幕任务，再读一次委托。');
 if(x.time==='')issues.push(at+'请安排开始时间。');else {if(Number(x.time)<=prev)issues.push(at+'开始时间必须晚于前一幕。');prev=Number(x.time)}
 });
 const val=draft.script.replace(/’/g,"'");if((val.match(/[A-Za-z]+/g)||[]).length<4)issues.push('英语导览至少要有几个英语词；可以用两张不同用途的句卡作为起点。');
 if(!p.keys[0].some(w=>tokenTest(val,w))||!p.keys[1].some(w=>tokenTest(val,w)))issues.push('英语导览还没有连起两类内容。可参考第一张句卡，再选后两张中的一张，自由改写。');
 return issues;
}
function finish(previewOnly){const errors=audit(),n=document.getElementById('feedback');if(errors.length){n.innerHTML='<b>画板还需调整</b><ul>'+errors.map(m=>'<li>'+esc(m)+'</li>').join('')+'</ul>';return}
 if(previewOnly){n.textContent='三幕的分工、物资、顺序与英语线索均已满足。可以制成作品。';return}
 saved={done:true,title:draft.title.trim(),text:posterText(draft),draft:JSON.parse(JSON.stringify(draft)),updated:new Date().toISOString()};const ok=write(FKEY,saved);write(DKEY,draft);dirty=false;preview(saved);n.textContent=ok?'成品已进入本机作品护照！下方可打印或保存。':'已制成作品；当前环境不保存档案，请用下方按钮保存成品。';document.getElementById('printpiece').scrollIntoView({block:'start'});
}
sheet();document.getElementById('title').oninput=e=>{draft.title=e.target.value;update()};document.getElementById('script').oninput=e=>{draft.script=e.target.value;update()};
app.addEventListener('change',e=>{if(e.target.matches('select[data-slot]')){draft.slots[Number(e.target.dataset.slot)][e.target.dataset.key]=e.target.value;update()}});
app.addEventListener('click',e=>{const b=e.target.closest('[data-line]');if(!b)return;const t=p.lines[Number(b.dataset.line)],out=document.getElementById('script');if(!draft.script.includes(t)){draft.script=(draft.script.trim()+' '+t).trim().slice(0,650);out.value=draft.script;update()}out.focus()});
document.getElementById('inspect').onclick=()=>finish(true);document.getElementById('publish').onclick=()=>finish(false);
window.addEventListener('pagehide',()=>{if(dirty)write(DKEY,draft)});
})();

