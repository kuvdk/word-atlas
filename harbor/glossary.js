/* Fog Harbor click dictionary. All numbered senses refer to the original 48
   transmissions (zero-based). Spellings are looked up locally; no text leaves
   the page. A masked sentence never supplies the missing words of a phrase. */
(function(g){
'use strict';
const clean=s=>String(s??'').normalize('NFKC').replace(/[‘’]/g,"'").replace(/[‐‑–—]/g,'-').trim();
const key=s=>clean(s).toLowerCase().replace(/\s+/g,' ');
const lex=new Map((g.HARBOR_LEXICON||[]).map(([w,meaning])=>[key(w),{lemma:w,meaning}]));
const words=new Map(), special=new Map(), phrases=new Map();
function add(pos,data,target=words){
 for(const row of data.trim().split(/[|\n]+/)){
  if(!row.trim())continue;
  const [a,b]=row.trim().split('='),[surface,lemma=surface]=a.split(':');
  if(!surface||!b||target.has(key(surface)))throw Error('Invalid or duplicated glossary entry: '+row);
  target.set(key(surface),{lemma,meaning:b,pos});
 }
}
function at(num,pos,data){
 let t=special.get(num);if(!t)special.set(num,t=new Map());add(pos,data,t);
}
function setPhrases(index,text){
 phrases.set(index,text.split('|').map(row=>{
  const [phrase,phraseMeaning]=row.split('=');
  if(!phrase||!phraseMeaning)throw Error('Invalid phrase: '+row);
  return {phrase,phraseMeaning,whole:key(phrase),tokens:tokens(phrase)};
 }));
}
function tokens(s){return key(s).match(/[a-z]+(?:[-'][a-z]+)*|_+|…/g)||[]}
add('冠词','a=一个；表示泛指|an=一个；用于元音音素前|the=这、那；表示特指');
add('代词','we=我们|you=你；你们|me=我（宾格）|us:we=我们（宾格）|its=它的|our=我们的|her=她的|mine=我的（东西）；本句指我的钥匙|it=它|them:they=它们；他们（宾格）|others:other=其余的人或事物|that=那；那个');
add('关系代词','who=指人，可在从句中作主语|whose=谁的；表示所属关系|whom=指人，在从句中作宾语');
add('限定词','each=每一；各个|all=所有的；全部的|every=每；每一|no=没有一个；没有任何|neither=两者都不');
add('数词','one=一|two=二；两个|three=三；三个|five=五|six=六|eight=八|nine=九|ten=十|twenty=二十');
add('介词','across=横过；穿过|after=在……之后|at=在（某时刻或地点）|before=在……之前|behind=在……后面|beside=在……旁边|by=通过；在……旁边|for=为了；供……使用|from=从；来自|in=在……中；在……期间|into=进入……里面|near=在……附近|of=……的；表示所属或部分|on=在……上|onto=到……上面|opposite=在……对面|over=越过；在……上方|through=穿过；透过|to=到；向|towards=朝；向|until=直到……为止|with=用；和……一起|without=没有；缺少');
add('连词','although=虽然；尽管|and=和；并且|as=随着；当……时|because=因为|but=但是|if=如果|so=所以；因此|unless=除非；如果不|when=当……时|yet=然而；但是');
add('情态动词','can=能；能够|may=可以；允许|must=必须|should=应该|will=将要；会');
add('助动词','do=与 not 连用，表示不要做某事|did:do=代替前文的动作，避免重复');
add('动词','be=是；处于某种状态|have=有；拥有|approach=靠近；接近|bring=带来|check=检查；核对|confirm=确认；证实|contribute=促成；有助于|deepen=使变深；加深|deliver=运送；递送|depend=取决于；依靠|detect=察觉；探测到|disconnect=断开；切断|drift=随水漂流|enter=进入|flicker=闪烁；忽明忽暗|form=构成；组成|keep=使……保持某种状态|leave=离开|look=看起来|mean=表示；意味着|meet=会面；碰头|need=需要|offer=提供|open=打开|prevent=阻止；防止|receive=接收；收到|restore=恢复；使复原|return=返回；返航|see=看见|send=发送|suggest=建议|take=拿；带走|tell=告诉|try=尝试；试用|turn=转向|use=使用|wait=等待|work=工作；值班');
add('动词 · 过去式','approached:approach=靠近了；接近了|arrived:arrive=到达了；送达了|began:begin=开始了|blamed:blame=将……归咎于；认为是……造成的|called:call=呼叫了；联系过|came:come=来；进来|carried:carry=带着……移动；把……冲走|changed:change=改变了|disappeared:disappear=消失了；看不见了|failed:fail=失灵了；出了故障|fell:fall=掉落；下降|forced:force=迫使|grew:grow=变得|had:have=有；拥有|handed:hand=递给|joined:join=连接起来|kept:keep=使……保持|left:leave=离开了；出发了|listened:listen=听；听取|measured:measure=测量了|missed:miss=漏掉了；错过了|moved:move=移动了；挪动了|offered:offer=提供了|prevented:prevent=阻止了|rattled:rattle=发出急促的敲击声|reached:reach=到达了|received:receive=接收了|remained:remain=仍然是；保持原状|replaced:replace=更换了|rose:rise=上升；涌上来|suggested:suggest=建议|switched:switch=切换了；改用了|was:be=是；处于（过去时）|were:be=是；处于（过去时）');
add('动词 · 第三人称单数','changes:change=发生变化|drops:drop=（风力）减弱|expects:expect=预期；等着收到|goes:go=变得；进入某种状态|has:have=有；拥有|helps:help=帮助|is:be=是；处于|marks:mark=标出；标示|means:mean=表示；意味着|needs:need=需要|receives:receive=收到；接收|sees:see=看见|takes:take=花费（时间）');
add('动词 · 过去分词','been:be=是；处于（用于完成时）|broken:break=断了的；坏了的|equipped:equip=配备；装备|hidden:hide=隐藏的；暗藏的|removed:remove=被移走；被拆除|seen:see=被看见；从……看去|sent:send=发送；送出');
add('动词 · -ing 形式','changing:change=正在变化的|checking:check=检查；核对|choosing:choose=选择|doing:do=做；进行|entering:enter=进入|falling:fall=落下；掉入|seeing:see=看见|waiting:wait=正在等候');
add('固定用法','used:use=与 to 连用，表示过去常常');
add('副词','ahead=在前面；提前|along=向前；一起|already=已经|apart=分开地；相隔|back=返回；往回|carefully=仔细地；认真地|deeply=深深地；非常|earlier:early=先前；早些时候|east=向东|enough=足够地|even=甚至；即使|first=首先；先|forward=向前|higher:high=向更高处|most=最；程度最高|never=从不；未曾|not=不；没有|now=现在；如今|only=仅仅；只有|please=请|right=正好；恰好|still=仍然；依然|then=然后；那时|tonight=今晚|yesterday=昨天');
add('形容词','alike=相似的；一样的|aware=知道的；意识到的|blue=蓝色的|brief=简短的|careful=小心的；仔细的|clear=清晰的；明确的|deep=深的|dry=干燥的|eastern=东边的；东部的|empty=空着的；闲置的|free=空闲的；可用的|high=高的|long=长的；持续时间长的|main=主要的|noisy=嘈杂的|north=北面的；北边的|off=关着的；不运转的|old=旧的；原先的|outer=外面的；外围的|red=红色的|reserve=备用的；留着应急的|responsible=负责的；负有责任的|rough=（海面）风浪大的；汹涌的|safe=安全的|short=短暂的；时间短的|silent=无声的；没有信号的|spare=备用的；额外准备的|steady=稳定的；持续不变的|strong=强的；强劲的|thick=（雾）浓的|tiny=很小的|upper=上层的|visible=看得见的|wooden=木制的|yellow=黄色的');
add('形容词 · 比较级','clearer:clear=更清晰的|larger:large=更大的|safer:safe=更安全的|smoother:smooth=更平稳的；更顺利的');
add('形容词 · 最高级','safest:safe=最安全的');
add('人名','Leo=利奥（人名）|Li=李（姓氏）|Noor=努尔（人名）|Sana=萨娜（人名）');
add('缩略语','sth:something=某事；某物（something 的缩写）|sb:somebody=某人（somebody 的缩写）|m:metre=米（长度单位）');
add('名词 · 复数','ambulances:ambulance=救护车|books:book=书本|buoys:buoy=浮标|cells:cell=一节节电池|crews:crew=各船的船员|crossings:crossing=渡口；渡运路线|ends:end=两端；末端|flashes:flash=闪光；闪烁的光信号|instructions:instruction=指示；操作说明|lamps:lamp=灯；照明灯|messages:message=消息；电文|metres:metre=米（长度单位）|minutes:minute=分钟|parcels:parcel=包裹|rocks:rock=岩石；礁石|signals:signal=信号|stations:station=台站；电台');
add('名词',`
access=进入的权利；通行许可|account=考虑；计及|advance=事先；预先|adverb=副词|agreement=（语法上的）一致关系|antenna=天线|assistant=助手|backup=后备；备用方案|bag=包；袋子|battery=电池|beam=光束；一道光|blanket=毯子；毛毯|boat=小船|bridge=桥|budget=预算；可支配的数量|buoy=浮标
cable=电缆；缆线|captain=船长|care=小心；注意|cause=原因|channel=航道；频道|charge=主管；负责|chart=海图；航海图|clause=从句|clinic=诊所|clock=钟；时钟|code=代码；信号规则|comparison=比较|concession=让步（语法关系）|conditional=条件句|course=航向；航线|cover=盖子；护盖|crack=裂缝|crew=全体船员；船员们|crossing=渡船航程|current=水流；海流|curtain=幕；像帘幕一样遮挡视线的东西
dawn=黎明；破晓|deck=甲板|delay=延误；推迟|delivery=运送；递送|departure=启航；出发|depth=深度；水深|effect=结果；影响|emergency=紧急情况；应急用途|engine=发动机|engineer=工程师|evidence=证据；依据|ferry=渡船|flash=闪光；闪烁一下|floor=地板|fog=雾|formation=构成；构造
gate=大门；入口|gerund=动名词|harbour=港口；港湾|hill=小山；山丘|hour=小时|infinitive=动词不定式|instruction=指令；指示|island=岛屿|key=钥匙|lamp=灯；照明灯|landing=着陆；靠岸|light=灯光；亮光|lighthouse=灯塔|log=值班日志；航海日志|map=地图|medicine=药品|meeting=会合；碰面|message=消息；电文|microphone=麦克风|midnight=午夜|minute=分钟|mouth=入海口；河口
net=网；拦网|night=夜间；夜晚|noon=中午；正午|office=办事处；售票处|operator=操作员；电台值班员|order=先后次序；顺序|participle=分词|pier=码头；栈桥|pilot=驾驶员；领航员|place=位置；地方|plan=计划；方案|point=地点；位置|power=电源；电力
radio=无线电；电台|raft=木筏；筏子|rain=雨水；雨|repair=修理；维修|report=报告；汇报|rescue=救援；营救|response=回应；反应|river=河流|roof=屋顶|roster=值班表；人员名单|route=路线；航线|sandbank=沙洲；浅滩|scanner=扫描器|schedule=时间安排；时刻表|school=学校|sea=海；海面|shelter=避风雨的地方；庇护|ship=船；轮船|signal=信号|spot=地点；位置|stamp=印记；标记|station=站点；电台|stop=停靠站；停止|stripe=条纹；色带
team=团队；小组|ticket=票；船票|tide=潮汐；潮水|time=时间；时刻|tower=塔；信号塔|triangle=三角形|update=更新；修订|visibility=能见度；能看清的距离|voice=语态（语法术语）|warning=警报；警告|water=水|weather=天气|whisper=耳语；很小的声音|wind=风|window=合适的时间段；时机|wire=电线；导线|workshop=车间；工场|word=单词；词
`);
add('语法术语','passive=被动的；表示承受动作的|relative=关系词引导的；修饰先行词的|past=过去的；表示过去时间的|perfect=完成的；表示完成体的');
add('动词短语','had / left=先前已经离开（过去完成时）|has / left=已经离开（现在完成时）|will / leave=将要离开|to check=去检查；检查（不定式）');
add('形容词短语','most safe=最安全的（通常用 safest）');
add('名词','passive voice=被动语态|relative clause=定语从句；关系从句|past perfect=过去完成时|word formation=构词法；词形变化|tide window=潮位适宜通航的时段|backup plan=备用方案|delivery order=送货顺序|map update=地图更新|battery budget=电池用量规划|weather delay=天气造成的延误|instruction order=操作顺序|signal code=信号代码|meeting point=会合地点|crew roster=船员值班表|cause and effect=因果关系');
// A specific sense here supersedes both the common signal sense and the
// isolated vocabulary-card meaning. No answer-option position is consulted.
at(0,'名词','curtain=像帘幕一样遮挡视线的东西；这里指雾幕');
at(0,'动词 · 过去式','fell:fall=下降；降到了较低的数值');
at(0,'介词','to=降至；到达某一数值');
at(1,'介词','on=在……表面；落在……上');
at(2,'人名','May=梅（人名）');
at(2,'介词','to=切换到；改用');
at(2,'形容词','main=主用的；主要的');
at(3,'不定式标记','to=接动词原形，表示开始做的动作');
at(4,'固定用法','to=与 used 搭配，后接过去常做的动作');
at(4,'名词','beam=灯发出的光束');
at(5,'连词','when=在……的时候');
at(6,'不定式标记','to=引出被迫做的动作');
at(7,'不定式标记','to=为了；表示连接电线的目的');
at(8,'动词 · 过去式','fell:fall=掉下去；掉落');
at(9,'连词','as=随着；当……时');
at(10,'介词','on=通过（无线电）');
at(11,'形容词','strong=（水流）湍急的；强劲的');
at(12,'动词','take=将……纳入考虑，与后面的 account 搭配');
at(12,'介词','into=到……之中；进入');
at(13,'介词','in=以……的方式|to=对；针对');
at(14,'介词','for=就……而言；针对某事');
at(15,'名词','access=进入的权利；通行许可');
at(15,'介词','to=到；通向');
at(16,'介词','on=表示所依靠的条件或对象');
at(17,'介词','from=表示被制止的行为');
at(18,'介词','in=处于……状态|of=……的；引出所管理的对象');
at(19,'名词','landing=着陆；靠岸');
at(19,'介词','to=对；对于');
at(20,'介词','as=作为；以……身份');
at(21,'介词','with=带有；连同');
at(22,'名词','landing=着陆；降落|pilot=飞行员；驾驶员');
at(23,'副词','apart=分开地；此处表示把两者区分开');
at(23,'动词','tell=辨认；区分');
at(23,'代词','them:they=它们；指前面两只浮标');
at(24,'助动词','was:be=过去时，可和过去分词构成被动语态|has:have=可与过去分词构成现在完成时');
at(25,'助动词','is:be=与动词的 -ing 形式构成现在进行时');
at(26,'助动词','had:have=与过去分词连用可构成过去完成时|has:have=与过去分词连用可构成现在完成时');
at(26,'动词 · 过去分词','left:leave=离开；启航');
at(26,'介词','by=到……的时候；在……之前');
at(27,'不定式标记','to=为了；引出动作的目的');
at(28,'不定式标记','to=后接动词原形，构成不定式');
at(29,'介词','at=在……时候');
at(29,'助动词','had:have=与过去分词连用可构成过去完成时');
at(30,'形容词','strong=（信号）强的');
at(30,'助动词','have=与过去分词连用可构成完成时');
at(31,'名词','light=灯光；雾中能看见的光');
at(32,'名词','channel=航道；供船通行的水道');
at(33,'不定式标记','to=放在动词原形前，构成不定式');
at(34,'连词','so=与 that 一起引出做事的目的|that=与 so 连用，引出目的');
at(34,'动词 · 过去分词','missed:miss=被漏听；被遗漏');
at(35,'代词','one=代替前面的 crossing，指其中一个渡口');
at(35,'介词','of=在……之中');
at(36,'介词','at=在某个时刻');
at(36,'代词','it=它；这里指水深');
at(37,'名词','channel=无线电频道；通信频道');
at(37,'形容词','free=（频道）空着的；未被占用的');
at(37,'代词','it=它；指先前使用的六频道');
at(37,'数词','six=六；这里指六频道|nine=九；这里指九频道|two=二；这里指二频道');
at(38,'动词','take=把……送到；带去');
at(38,'介词','to=到；向（目的地）');
at(39,'名词','May=五月');
at(39,'指示限定词','that=那座；指上句提到的桥');
at(40,'动词','stay=留在原处；继续留用');
at(40,'名词','emergency=紧急情况；这里指应急用途');
at(41,'名词','crossing=渡船从一岸到另一岸的航程');
at(41,'动词 · 过去分词','moved:move=被改到（另一个时间）');
at(41,'介词','to=到；改到某一时间');
at(42,'动词','leave=让……保持原样；不要移动');
at(42,'情态动词','may=可以；得到允许');
at(42,'副词','then=那时；完成上一步之后');
at(43,'名词','flash=闪光信号；一次闪光');
at(43,'动词','enter=进入港口|return=返航；返回');
at(44,'动词','meet=见面；会合');
at(44,'名词','office=办事处；本句指售票处');
at(45,'形容词','free=有空的；能来值班的');
at(45,'固定用法','has:have=与 to 连用，表示不得不');
at(45,'数词','eight=八；这里指八点|nine=九；这里指九点|ten=十；这里指十点');
at(46,'动词 · 过去式','rose:rise=（水）上升；涌上来');
at(46,'名词','log=值班日志；事件记录');
at(47,'序数词','first=第一条；最早的');
at(47,'助动词','did:do=代替前文的 arrived，表示到达');
at(47,'连接副词','when=什么时候；何时');
at(47,'代词','others:other=其余的；这里指另外两条消息');
at(47,'指示限定词','that=那；特指前面说的第一条消息');
setPhrases(0,'a thick curtain of fog=一层遮住视线的浓雾|thick fog=浓雾|fell to=降至|twenty metres=二十米');
setPhrases(1,'offered the crew shelter=给船员提供避雨的地方|offer shelter=提供庇护|on the roof=在屋顶上|empty workshop=空着的车间');
setPhrases(2,'main battery=主电池|reserve battery=备用电池|switched to=切换到；改用');
setPhrases(3,'without its engine=没有发动机动力|began to drift=开始随水漂流|towards the sandbank=朝着沙洲');
setPhrases(4,'used to flicker=过去常常闪烁|used to=过去常常|after the repair=修好之后');
setPhrases(5,'detect a whisper=听到细微的低语声|even when=即使在……的时候');
setPhrases(6,'rough sea=波涛汹涌的海面|turn back=掉头返回|tiny ferry=小渡船');
setPhrases(7,'joined the two ends=把两端接起来|restore the signal=恢复信号');
setPhrases(8,'handed me=递给我|spare key=备用钥匙|fell through=从……掉下去|wooden floor=木地板');
setPhrases(9,'grew larger=变得越来越大|approached the island=靠近岛屿');
setPhrases(10,'on the radio=通过无线电|kept her report brief=使她的报告保持简短|only a minute=仅仅一分钟');
setPhrases(11,'was off=处于关闭状态|strong current=湍急的水流|carried the raft east=把木筏向东冲去');
setPhrases(12,'take … into account=把……考虑在内|changing tide=不断变化的潮汐|choosing a route=选择航线');
setPhrases(13,'changed course=改变了航向|in response to=作为对……的回应|radio warning=无线电警报');
setPhrases(14,'night operator=夜班值班员|is responsible for=负责……|be responsible for=负责……|checking the signal=检查信号|every hour=每小时');
setPhrases(15,'repair team=维修组|has access to=有权进入；可以使用|have access to=有权进入；可以使用|upper deck=上层甲板');
setPhrases(16,'depend on=取决于；依靠|outer harbour=外港');
setPhrases(17,'prevented the parcels from falling=阻止包裹掉落|falling into the water=掉进水里|prevent sb./sth. from doing sth.=阻止某人或某物做某事');
setPhrases(18,'in charge of=负责；主管|north tower=北塔');
setPhrases(19,'clear instructions=清楚的指令|contribute to=有助于；促成|smoother landing=更平稳地着陆或靠岸');
setPhrases(20,'be aware of=注意到；意识到|hidden rocks=暗礁|near the pier=在码头附近');
setPhrases(21,'rescue boat=救生艇|is equipped with=配备有……|be equipped with=配备有……|dry blanket=干燥的毯子');
setPhrases(22,'in advance=提前；预先|landing time=着陆时间');
setPhrases(23,'look alike=看上去相似|red stripe=红色条纹|tell … apart=区分；辨别');
setPhrases(24,'passive voice=被动语态|was sent=已被发出|has sent=已经发出（主动）|will send=将会发送|all three stations=全部三个台站');
setPhrases(25,'relative clause=定语从句；关系从句|called us=联系过我们|is waiting=正在等候|at the gate=在门口');
setPhrases(26,'past perfect=过去完成时|by the time=到……的时候|had already left=已经离开了|reached the pier=到达码头');
setPhrases(27,'to receive=为了接收|clearer signal=更清晰的信号');
setPhrases(28,'from the hill=从山丘上|form a triangle=构成一个三角形|to see=去看；要看');
setPhrases(29,'the wind drops=风力减弱|at dawn=在黎明时|will leave=将要启航|had left=当时已经离开了');
setPhrases(30,'neither of=两者都不|strong enough=足够强|right now=此刻；现在|have been=一直处于……状态');
setPhrases(31,'remained visible=仍然看得见');
setPhrases(32,'word formation=构词法|before entering=进入之前|depth of the channel=航道的水深');
setPhrases(33,'suggest doing sth.=建议做某事|checking the cable=检查电缆|replaced the lamp=更换了灯');
setPhrases(34,'so that=以便；为了|listened carefully=认真听取|no instruction was missed=没漏听任何一条指示');
setPhrases(35,'of the two crossings=在两个渡口之中|the eastern one=东边的那个渡口');
setPhrases(36,'tide window=潮位合适的通航时段|two metres of water=两米水深');
setPhrases(37,'backup plan=备用方案|channel six=六频道|until midnight=直到午夜|goes silent=没有了声音；信号中断|channel two=二频道|free for ambulances=空出来供救护车使用');
setPhrases(38,'delivery order=送货顺序|take the medicine to the clinic=把药送到诊所|deliver the lamps=运送灯具|at noon=在正午');
setPhrases(39,'map update=地图更新|old chart=旧海图|river mouth=河口|was removed=被拆除了|in May=在五月|yellow buoy=黄色浮标|marks the spot=标示这个位置');
setPhrases(40,'battery budget=电池用量规划|three cells=三节电池|emergency lamp=应急灯');
setPhrases(41,'weather delay=天气造成的延误|was moved=被改期；被调整时间|because of=因为；由于|twenty minutes=二十分钟');
setPhrases(42,'instruction order=操作顺序|disconnect the power=切断电源|only then=只有在那之后|open the cover=打开盖子|in place=在原位；保持不动|red wire=红色电线');
setPhrases(43,'signal code=信号代码|two short flashes=两次短促的闪光|one short flash=一次短促的闪光|a long flash=一次持续较长时间的闪光');
setPhrases(44,'meeting point=会合地点|do not=不要|main gate=正门|beside the clock=在钟旁边|ticket office=售票处|blue bag=蓝色的包');
setPhrases(45,'crew roster=船员排班表|after ten=十点以后|from eight until nine=从八点到九点|has to leave=必须离开|from eight to nine=从八点到九点');
setPhrases(46,'cause and effect=因果关系|through a crack=透过一道裂缝|high tide=高潮；涨潮时的高水位');
setPhrases(47,'time stamp=时间戳；记录时间的标记|the others=其余的消息|the first=第一条消息');
const leftVerb={lemma:'leave',meaning:'离开；启航',pos:'动词 · 过去分词'};
const toInfinitive={lemma:'to',meaning:'表示要做的动作；接动词原形',pos:'不定式标记'};

function matchPhrase(idx,w,ctx){
 if(!ctx||!phrases.has(idx)||/^(?:a|an|the)$/.test(w))return null;
 // Match whole words only. A gap in the task is never silently completed.
 const whole=' '+tokens(ctx).join(' ')+' ';
 for(const p of phrases.get(idx)){
  if(!p.tokens.includes(w))continue;
  let matched=whole.includes(' '+p.tokens.join(' ')+' ');
  if(!matched&&p.phrase==='take … into account')matched=whole.includes(' take the changing tide into account ');
  if(!matched&&p.phrase==='tell … apart')matched=whole.includes(' tell them apart ');
  if(matched)return {phrase:p.phrase,phraseMeaning:p.phraseMeaning};
 }
 return null;
}
function indexOfScene(n){
 if(typeof n==='string'&&/^s?\d+$/.test(n))n=Number(n.replace(/^s/,''));
 return Number.isInteger(n)&&n>=0&&n<48?n:-1;
}
function lookup(word,sceneIndex,contextText){
 const surface=clean(word).replace(/^[^a-z]+|[^a-z]+$/ig,''),w=key(surface);
 if(!w)return null;
 const idx=indexOfScene(sceneIndex);
 if(idx<0){
  const entry=lex.get(w)||words.get(w);
  return entry?{word:surface,...entry}:null;
 }
 const ctx=key(contextText==null?g.HARBOR_SIGNALS?.[idx]?.[2]:contextText);
 const phrase=matchPhrase(idx,w,ctx);
 let entry=special.get(idx)?.get(w)||words.get(w)||lex.get(w);
 if(idx===24&&w==='sent'&&/\bwas sent\b/.test(ctx))entry={lemma:'send',meaning:'被发出；被发送',pos:'动词 · 过去分词'};
 if(idx===29&&w==='left'&&/\bhad\s+left\b/i.test(ctx))entry=leftVerb;
 if(idx===45&&w==='to'&&/\bto leave\b/.test(ctx)&&!/\bto nine\b/.test(ctx))entry=toInfinitive;
 if(w.includes(' ')){
  const exact=phrases.get(idx)?.find(p=>p.whole===w);
  if(exact)entry={lemma:exact.phrase,meaning:exact.phraseMeaning,pos:'词组'};
 }
 if(!entry)return null;
 return {word:surface,...entry,...(phrase||{})};
}
g.HarborGlossary=Object.freeze({lookup});
})(globalThis);
