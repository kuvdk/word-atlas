/* Curriculum metadata follows the publisher's book-specific tables of contents.
 * All dialogues, readings, activity cards, responses and projects are original.
 * Q rows: prompt | correct reply | distractor | distractor | explanation.
 */
(() => {
'use strict';
const row = (line) => line.split('|').map(s=>s.trim());
const rows = (line) => line.split('~').map(row);
function unit(raw) {
  const [head,goal,scene,dlg,q1,q2,read,q3,build,mission,model,words,items] = raw.trim().split('\n').map(s=>s.trim());
  const [name,zh,kind]=row(head);
  return {name,zh,kind,goal,scene,lines:rows(dlg),choices:[row(q1),row(q2)],read,check:row(q3),build:row(build),mission,model,words:rows(words),items:rows(items)};
}
const root='https://www.pep.com.cn/zslth/yyptzy/xypep/';
const current='人教 PEP（三年级起点）· 新修订教材';
const books=[
{id:'5a',grade:5,term:'上册',edition:current,source:root+'5s/',extra:['Revision: New Year’s party'],note:'封面核对：第1单元 Different friends。活动为配套原创，不是教材原文。',units:[
unit(`Different friends|朋友的不同本领|profile
询问性格与本领，按任务需要推荐同学，并给出理由。
班报小组少一位采访员和一位插画员。两张报名卡掉在了一起，请帮编辑安排合适的人。
Mae|We need someone to draw the cover.|我们需要一个人画封面。~Lin|Jia can draw animals very well.|佳很擅长画动物。~Mae|What is Bo like? Can he help too?|博是什么样的人？他也能帮忙吗？~Lin|He is friendly. He can talk to new people.|他很友好，能和不熟悉的人交谈。
Who should draw the cover?|Jia.|Bo.|Mae's teacher.|林明确说佳擅长画动物。题目问画封面，不是做采访。
Which job fits Bo best?|Talking to new students.|Painting animal pictures.|Fixing the printer.|friendly 加上能和新朋友交谈，构成做采访的两条依据。
Two children join our news team. Pia is quiet, but her pictures tell good stories. Tom likes asking questions. Today Pia draws the school garden and Tom talks to the gardener. Tomorrow they will put their work on one page.
Why do the two jobs go together?|The page will have pictures and an interview.|Both children only want to draw.|The gardener needs a new garden.|一个画花园，一个访谈园丁，两份成果合成一页班报。
She can draw animals very well.|告诉编辑：她很擅长画动物。
写两张招募卡：每张说出一项本领或特点，并把它和一份实际工作连起来。
Mia is careful. She can check our names. Jay likes telling stories, so he can read the news.
friendly|友好的~quiet|安静的~draw|画画~interview|采访
draw the cover|画封面~ask a question|提一个问题~check the names|核对名字`),
unit(`My feelings|听见朋友的心情|notice
从原因判断心情，用一句询问和一个具体建议回应朋友。
广播剧马上开演，一张台词卡却空了。你的任务不是猜笑脸，而是听出搭档需要什么帮助。
Ming|My hands are cold. I can't remember my first line.|我的手很凉。我想不起第一句台词了。~Eva|Are you worried about the show?|你在为演出担心吗？~Ming|Yes. Could we try the first part together?|是的。我们能一起试试第一段吗？~Eva|Of course. I can read the other part.|当然可以。我来读另一个角色的台词。
Ming asks for one thing. What is it?|To practise the first part together.|To cancel the show.|To wear warmer shoes.|他明确请求的是一起练第一段，而不是取消演出。
What can Eva say as she helps?|Let's try that line slowly.|You must feel excited.|The show ended yesterday.|慢慢练第一句直接回应当前的困难，也没有替别人断定心情。
At lunch, a note falls out of Ann's bag. It says, “Please save me a seat at the show.” Ben thinks Ann is afraid to act. He asks her first. Ann laughs: she is excited to watch her sister and just wants a good seat.
What helps Ben understand Ann?|Asking her how she feels.|Guessing from her bag.|Giving his part to her sister.|同一张纸条可能有不同解释；询问本人后才知道安的心情。
Are you worried about the show?|演出前，轻声询问对方是不是为演出担心。
写一张「先问再帮」纸条：先请求朋友描述心情，再写你愿意做的具体小事。
How do you feel about reading aloud? I can listen while you practise.
worried|担心的~excited|兴奋的~feel|感觉~practise|练习
ask how they feel|先问心情~listen to the answer|听对方回答~offer help|提出帮助`),
unit(`Work and play|拼出一周的空档|calendar
用日期和先后顺序解释一周安排，找到两人共同有空的时段。
借来的球只能用半小时。你得同时查看两位队员的安排，不能只看自己哪天有空。
Tao|Can we play on Wednesday after school?|我们能周三放学后玩吗？~May|I have art club then. What about Friday?|那时我有美术社团。周五呢？~Tao|On Friday I finish my reading at four.|周五我四点读完书。~May|Good. Let's meet at a quarter past four.|好。我们四点一刻见。
Why is Wednesday a poor choice?|May has art club.|Tao plays all day.|The ball is lost.|美术社团已经占用了周三放学后的时间。
When do they agree to meet?|At 4:15 on Friday.|At 4:00 on Wednesday.|At 3:45 on Friday.|a quarter past four 是四点一刻；两人在讨论周五。
On Monday, Eli waters the class plants. On Tuesday, he takes a music lesson. His friend is free on both days, but the school yard opens only on Tuesdays and Thursdays. They choose Thursday because neither has a lesson then.
Why not Tuesday?|Eli has a music lesson.|The yard is always closed on Tuesdays.|His friend waters plants on Tuesdays.|场地周二开放，冲突来自埃利的音乐课。
Let's meet after school on Friday.|约同学周五放学后碰面。
给两个人安排一个共同活动：写出一次冲突、改约的日期和最后时间。
I have music on Tuesday. Can we play on Thursday? Let's meet at four.
after school|放学后~Thursday|星期四~lesson|课~quarter|一刻钟
finish reading|完成阅读~meet a friend|与朋友会合~play ball|去玩球`),
unit(`Healthy habits|给作息表找回休息时间|calendar
用频率与时间描述作息，针对故事中的一种习惯提出可行的小改变。
图书社的小读者一连读了很久。你要在不取消阅读的前提下，帮大家改一改安排。
Ivy|I sometimes read from four to five without a break.|我有时从四点读到五点，一直不休息。~Leo|Our club has a short break in the middle.|我们社团中间会休息一会儿。~Ivy|What do you do then?|你们那时做什么？~Leo|We stand up and look out of the window.|我们站起来往窗外看看。
What is Ivy's habit in the story?|Reading for an hour without a break.|Reading only before breakfast.|Playing outside from four to five.|from four to five 表示一小时；without a break 表示不间断。
Which message matches the club's plan?|Take a short break in the middle.|Stop reading for the whole week.|Read through every break.|社团保留阅读，同时在中段安排休息。
Here is our new club timetable: 3:20, choose a book; 3:25, read quietly; 3:45, stretch and look outside; 3:50, share a page with a partner. Last week we forgot the break, so today a bell will remind us.
What happens just after the break?|Partners share a page.|Everyone chooses a book.|The club starts its first reading time.|3:45 是休息，紧接着的 3:50 是两人分享一页。
We take a short break after reading.|向新社员介绍：我们读完会休息一会儿。
写出一张三格课后作息卡，其中一格是可以做到的小休息，并注明什么时候做。
At four I read. At half past four I stretch. Then I put my book away.
habit|习惯~break|休息~sometimes|有时~stretch|伸展
choose a book|选一本书~take a break|休息片刻~share a page|分享一页`),
unit(`Food we eat|从菜园到午餐盘|sort
询问一道食物的原料，区分吃的是植物的哪一部分，并照顾点餐要求。
学校菜园做午餐展。一张菜名卡洒了水，你要问清配料，再帮客人选餐。
Yun|What is in this soup?|这道汤里有什么？~Ana|Carrots and tomatoes. There are no beans in it.|胡萝卜和西红柿。里面没有豆子。~Yun|Great. I'd like a small bowl, please.|好极了。我想要一小碗，谢谢。~Ana|Here you are. Carrots grow under the ground.|给你。胡萝卜长在地面下。
Which bowl fits Yun's order?|A small bowl of soup.|A large bowl of beans.|Two small bowls of rice.|small 和 soup 都要匹配；豆子不是该汤的配料。
Where does the carrot part we eat grow?|Under the ground.|On the tree.|Above the leaves.|阿娜最后一句说明了胡萝卜食用部分的位置。
Today's plate has spinach leaves, a carrot root and peas. Our cards say which part we eat. The card for peas says “seeds”. One card says “leaves”, but it is beside the carrot. Please move that card before the visitors arrive.
Where should the “leaves” card go?|Beside the spinach.|Beside the peas.|Under the carrot card.|短文明确把菠菜与叶对应、胡萝卜与根对应、豌豆与种子对应。
I'd like a small bowl of soup.|向摊主礼貌地点一小碗汤。
写一张午餐摊位卡：介绍一种菜、两样原料，再写客人点一份时说的话。
Our salad has peas and carrots. I'd like one small plate, please.
bowl|碗~root|根~seed|种子~leaf|叶
carrot root|胡萝卜的根~spinach leaf|菠菜叶~pea seed|豌豆种子`),
unit(`Nature and us|雨后的自然公园|route
读导览牌中的位置和关闭信息，向访客推荐可以通行的观察路线。
雨后开放了两个观景点，但一段步道还没干。你来当向导，给观察小组改道。
Bo|Is there a path to the pond?|有路通往池塘吗？~Rae|Yes, but the lower path is closed today.|有，不过下面那条路今天关闭了。~Bo|Can we take the hill path instead?|我们可以改走山坡上的路吗？~Rae|Yes. It ends at the bird shelter.|可以。它的尽头是观鸟棚。
Which path can the group take today?|The hill path.|The closed lower path.|A road across the pond.|下面的路已关闭；Rae 同意走山坡上的路。
Where does the open path end?|At the bird shelter.|At the bus station.|At the school gate.|ends at 表示终点是观鸟棚。
A note on the park gate says: “The west bridge is wet. Please use the stone path on the east side. The pond is open for quiet bird watching. Leave the reeds where they grow.” Two visitors want a photo of a bird without disturbing its home.
What should the visitors do?|Use the east path and watch quietly.|Cross the wet west bridge.|Pick the reeds to clear their view.|东侧道路开放；观鸟要安静，芦苇须留在原处。
The hill path ends at the bird shelter.|给访客解释山坡小路通到哪里。
画或写一条公园路线：一处地标、一条可走的路、一句保护自然的提醒。
Take the east path to the pond. Please leave the reeds by the water.
pond|池塘~path|小路~shelter|遮蔽处~quietly|安静地
park gate|公园入口~hill path|山坡小路~bird shelter|观鸟棚`)
]},
{id:'5b',grade:5,term:'下册',edition:current,source:root+'5x/',corroboration:'https://www.yeyulingfeng.com/a/1496274.html',extra:['Revision: Travelling in China'],note:'首单元 Following the rules；人教社配套目录核单元顺序，册末副题 Travelling in China 另据本册目录影印核对。',units:[
unit(`Following the rules|给新访客做规则向导|notice
用祈使句说明一个公共空间的规则，再说明它为什么有用。
共享阅览车上有图书、耳机和一张排队卡。新来的读者想马上大声试听，你要用一句合适的话引导他。
Kim|Can I play this story for everyone?|我能把这个故事放给大家听吗？~Mo|Please use the headphones here.|请在这里用耳机。~Kim|Why? Is someone reading nearby?|为什么？旁边有人在看书吗？~Mo|Yes. People need a quiet place to read.|是的，大家需要一个安静的地方看书。
What should Kim use?|The headphones.|The big speaker.|The queue card as a book.|耳机既允许试听，也不打扰旁边的读者。
Which reason belongs on the sign?|Other people are reading.|The stories are too short.|The bus is painted green.|规则的目的在于保持安静，不是车的颜色或故事的长短。
Our reading bus has three signs. At the door, wait for your turn. At the listening desk, use headphones. At the exit, return your book to the blue box. Eli has finished his story and is ready to leave.
What should Eli do next?|Put his book in the blue box.|Go back to the queue.|Turn up the sound.|时间线索 ready to leave 对应出口和还书箱。
Please wait for your turn at the door.|请在入口处礼貌提醒大家排队等候。
设计两张小时候也能看懂的标牌：每张写出位置、规则，再选一张解释原因。
At the listening desk, please use headphones. People are reading next to you.
rule|规则~turn|轮次~quiet|安静的~return|归还
queue card|等候卡~headphones|耳机~return box|还书箱`),
unit(`Our community|设计社区共享角|route
从居民的请求中找出缺少的设施，用方位和功能介绍改造方案。
社区活动室只能添一个服务点。你要先分清已有和缺少的设施，避免再做一个一模一样的角落。
Wei|Is there a place to read in our community room?|社区活动室里有阅读区吗？~Nia|Yes, beside the window. But there is no place to fix things.|有，就在窗边。不过没有修理东西的地方。~Wei|Could we put a repair table near the door?|能在门旁放一张修理桌吗？~Nia|Good idea. People can bring broken toys there.|好主意，人们可以把坏玩具带到那儿。
What do they already have?|A reading place.|A repair table.|A toy shop.|Nia 用 Yes 回应阅读区，并用 no place 说明缺少维修区。
Where does Wei suggest putting the new table?|Near the door.|Under the window outside.|Inside a shop.|near the door 是明确的放置提议。
People left three ideas in our box. Kai wanted more books. Jun needed somewhere to mend his kite. Sue wanted to read in the sunlight. The room already has a sunny reading corner. We can lend Jun a table without moving the books.
Whose request creates a new use for the room?|Jun's.|Sue's.|Kai's.|Jun 想修风筝；另两人的想法仍是阅读角的功能。
There is a reading corner beside the window.|给新居民介绍窗边的阅读角。
给想象中的社区画一张小平面图，用英语介绍两处设施的位置和各自用途。
There is a repair table near the door. We fix toys there. The reading corner is by the window.
community|社区~beside|在旁边~corner|角落~fix|修理
reading corner|阅读角~repair table|修理桌~idea box|意见箱`),
unit(`Life in different seasons|替换画错的月历页|calendar
把月份、季节与当地活动联系起来，利用地点线索解释不同安排。
友校寄来两张七月月历。一张画了雪人，一张画着游泳池：你需要读懂地点，而不是给其中一张打叉。
Ali|Our July page shows a beach. What is yours like?|我们的七月页画着海滩。你们的呢？~Jo|We live in Australia. July is in winter here.|我们住在澳大利亚。这里七月是冬季。~Ali|So shall I put your scarf beside “July” too?|那也要把你们的围巾画在“七月”旁边吗？~Jo|Yes. Write our town's name under the picture.|对，请在图下写上我们小镇的名字。
Why does Jo draw a scarf for July?|July is in winter where Jo lives.|Jo has put July after December.|Every beach is cold in July.|月份相同，两地所处季节可能不同。
What extra label does Jo ask for?|The name of the town.|The price of a scarf.|The length of a beach.|小镇名让读者能把季节和地点相联。
Our class in China plans a spring walk in April. Our partner class in Australia sends pictures of autumn leaves that month. Both captions say April. We keep both pictures and add a place under each one. Now visitors can understand our calendar.
Which pair of labels best explains the pictures?|The month and the place.|The colour and the price.|The number and the letter.|两地月份相同，地点不同；标明两项才能解释差异。
July is in winter where Jo lives.|告诉同伴：在乔住的地方，七月属于冬季。
做两格交换月历：选同一个月份，写出两个地点的季节，并给每格配一项合适的活动。
In July we swim in the summer sun. In Australia, Lee wears a coat for a winter walk.
season|季节~July|七月~April|四月~autumn|秋天
spring walk in China|中国的春日散步~summer swim in China|中国的夏季游泳~winter walk in Australia|澳大利亚的冬日散步`),
unit(`My hometown|给家乡声音配上导览词|gallery
用地点、活动、理由三种信息推荐家乡的一站，而不只列景点名。
班级为家乡录制听觉地图。想听手艺的人和想安静赏景的人各有一站，你要把录音交给合适的游客。
Ren|What can we hear in your hometown?|在你的家乡能听到什么？~Lu|At the old market, you can hear people making bamboo baskets.|在老市场，你能听见人们制作竹篮的声音。~Ren|Is there a quiet place too?|也有安静的地方吗？~Lu|Yes. Walk along the river early in the morning.|有。清晨沿河散步就好。 
Who should visit the market?|A visitor interested in basket making.|A visitor looking only for a silent walk.|A visitor going to a concert hall.|市场录音与手艺制作对应，不是安静散步。
When does Lu recommend the river walk?|Early in the morning.|At midnight only.|After the last concert.|early in the morning 是明确的时间信息。
My hometown has a bell tower and a small paper shop. Many visitors take photos at the tower. I send my pen pal to the shop instead. She likes making things, and the shopkeeper lets visitors fold a paper bird on Saturday mornings.
Why does the writer choose the shop?|The friend can make something there.|The tower is closed every day.|There are no photos of the town.|选择依据是笔友的兴趣与周六可以折纸的活动。
You can make a paper bird at the shop.|向喜欢动手的朋友推荐一家能折纸鸟的小店。
做一段三句家乡导览：地点、可以做的事、适合什么样的访客。可以使用想象地名。
Visit Green Bridge in my hometown. You can draw the river there. It is a good place for young artists.
hometown|家乡~market|市场~visitor|访客~along|沿着
old market|老市场~riverside path|河边小路~paper shop|纸艺小店`),
unit(`Travelling around|比较两张出行记录|route
询问并比较交通方式和用时，按不同旅客的条件做推荐。
调查台要为赶时间的人和想看河景的人各配一张出行卡。别把更快误当作对每个人都更好。
Sol|How did you get to the island?|你怎么到岛上的？~Wen|I took a boat. It took forty minutes, but I saw the river birds.|我坐船，用了四十分钟，但看到了河上的鸟。~Sol|I took the bus across the bridge. It took twenty minutes.|我坐公交过桥，用了二十分钟。~Wen|Then the bus was quicker for this trip.|那么这次行程坐公交更快。
Which traveller saw birds on the river?|Wen, on the boat.|Sol, on the boat.|Wen, on the bus.|Wen 提到 boat 和 saw the river birds。
A friend has just half an hour. Which trip fits?|The twenty-minute bus trip.|The forty-minute boat trip.|Both take less than half an hour.|半小时是三十分钟；二十分钟符合限制。
We asked eight visitors how they arrived. Five came by bus, two came by bike and one walked. The bus stop is next to the gate. The bike park is behind the hall. Our guide wants to put a welcome sign where the largest group first arrives.
Where should the first sign go?|At the bus stop.|Behind the hall by the bikes.|On the walking path only.|八人中五人乘公交，是最大的组。
The bus took twenty minutes.|用过去时报告这趟公交用了二十分钟。
采访一位同伴或自拟两份行程，记录交通方式和用时，并为限时三十分钟的旅客推荐一种。
Mei went by bus in twenty minutes. Ben walked for forty minutes. Take the bus if you have half an hour.
by boat|乘船~bridge|桥~minute|分钟~quicker|更快
boat ticket|船票~bus pass|公交乘车证~bike parking card|自行车停车卡`),
unit(`Making a travel plan|把两日行程排进时间窗|calendar
用将来时写出行程，综合开门日期、地点和先后关系调整安排。
两日通行证只有周五和周六可用。博物馆有专属开放日，你必须先锁定那一天，再排另一个景点。
Fen|Shall we go to the museum on Friday?|我们周五去博物馆好吗？~Max|It only opens on Saturday this week.|这周它只在周六开门。~Fen|Then we can visit the lake on Friday.|那我们可以周五去湖边。~Max|Great. I'll write both places on our plan.|好，我把两处都写进行程。
When must the museum visit happen?|On Saturday.|On Friday morning.|On both days.|only opens on Saturday 是安排的限制条件。
What will they do on Friday instead?|Visit the lake.|Wait inside the museum.|Go home before the trip.|Fen 根据开馆日把湖边安排在周五。
Our train leaves at eight on Friday. We reach the lake before lunch. On Saturday we will visit the museum at ten. Our train home leaves at three that afternoon. Jay wants to add a four o'clock puppet show on Saturday.
Can the group see the puppet show as planned?|No. The train home leaves first.|Yes. The show ends before ten.|Yes. The train leaves on Sunday.|周六返程列车三点开，演出四点开始，二者冲突。
We will visit the museum on Saturday.|向小组说明周六的参观计划。
写一张两日行程卡：各写一个地点、一个时间，再写一项会冲突而放弃的活动。
We will visit the lake on Friday. On Saturday we will go to the museum at ten. We will miss the late show.
plan|计划~leave|出发~arrive|到达~Saturday|星期六
Friday lake visit|周五游湖~Saturday museum visit|周六参观博物馆~afternoon train home|下午乘车返程`)
]},
{id:'6a',grade:6,term:'上册',edition:current,source:root+'6s/',extra:['Revision: Learning in museums'],note:'第1单元 Amazing places；下方游记、展签和预算均为游戏原创案例。',units:[
unit(`Amazing places|给旅行剪贴簿找证据|gallery
根据旅行描述和照片信息准确写一条图注，区分亲眼所见与原本计划。
一页剪贴簿留下两张照片，却只有一张来自昨天的参观。用对话中的线索替编辑写图注。
Pia|Which place did you visit yesterday?|你昨天去了哪儿？~Nan|We visited a stone arch beside a waterfall.|我们参观了瀑布旁的一座石拱。~Pia|Did you climb the hill as well?|你们也爬山了吗？~Nan|No. We planned to, but the path was closed.|没有。我们本来想去，但小路关闭了。
Which caption describes their real visit?|We saw a stone arch by the waterfall.|We climbed the hill after lunch.|We saw the sea from the hill.|要选实际发生的事；planned to 不等于已经去过。
Why did they miss the climb?|The path was closed.|The waterfall was too small.|The stone arch was missing.|but 后交代了计划改变的原因。
Our scrapbook has a picture of a high bridge and a small drawing of a cave. We crossed the bridge and took the picture ourselves. The cave was closed, so a guide drew its shape for us. We kept the drawing but added a note about the guide.
Which note should go below the drawing?|Our guide drew the cave for us.|We took this photo inside the cave.|We crossed the cave on a bridge.|绘画作者和参观状态都得与记录一致。
We visited a stone arch beside a waterfall.|给昨天拍的照片写一句使用过去时的图注。
给一张真实或想象的旅行照片写两句图注：你亲眼看见什么，另有什么是没能做的。
We crossed a stone bridge. We wanted to see the cave, but the gate was closed.
arch|拱~waterfall|瀑布~beside|在旁边~guide|向导
waterfall photo|瀑布实拍照~hill plan|爬山计划卡~cave drawing|山洞速写`),
unit(`Getting together|寄出真正能用的邀请|notice
核对日期、时间与地点，邀请同伴、回应邀约并说明分工。
社团海报把开始时间和布置时间混在了一起。你要分清客人与志愿者分别什么时候到。
Nora|Would you like to come to our story night on Thursday?|你愿意周四来参加故事之夜吗？~Jin|I'd love to. What time does it start?|我很愿意。几点开始？~Nora|Guests arrive at five. Helpers meet at half past four.|客人五点到，帮忙的人四点半集合。~Jin|I can help with the chairs, so I'll come early.|我可以帮忙摆椅子，那我提前来。
When should Jin arrive if he helps?|At 4:30 on Thursday.|At 5:30 on Thursday.|At 5:00 on Friday.|他愿意当助手，应按 helpers 的集合时间。
Which reply accepts the invitation?|I'd love to. Where shall we meet?|I couldn't come yesterday.|The chairs were blue.|表达愿意参加并询问地点，是对邀请的有效回应。
The first invitation said “Meet in the garden.” On Thursday, rain taps on the window. Our group sends a new message: “Same time, different place. Please meet in the library.” Lin checks her old card and sets off for the garden.
What should a friend tell Lin?|Go to the library at the original time.|Come to the garden an hour later.|Stay home because the event is over.|更新只改变地点，没有改时间或取消活动。
Would you like to join our story night?|向朋友发出故事之夜的邀请。
为一次小聚会写完整邀请：活动、时间、地点各一个；再以客人身份回一句。
Would you like to join our book picnic on Friday at three? Meet by the school gate. Yes, I'll bring a book.
guest|客人~invite|邀请~helper|帮手~event|活动
helper badge|助手胸牌~guest ticket|来宾入场券~new location card|新地点通知卡`),
unit(`Healthy life|为校园休息角读懂留言|profile
理解人物习惯和感受的联系，用不武断的建议帮助同伴安排休息或活动。
运动日编辑部收到了两张匿名生活记录。你要先读明白每个人的经历，不把一条建议套给所有人。
Bo|You look tired this morning. Did you stay up late?|你今天早上看起来很累。昨晚睡得很晚吗？~Iris|Yes. I read until midnight and missed my usual bedtime.|是的，我一直读到午夜，错过了平常的睡觉时间。~Bo|Would an earlier reading time work for you?|把读书时间提前一点，对你有用吗？~Iris|I think so. I'll read before dinner tonight.|我想会的。我今晚会在晚饭前读。 
What change does Iris choose?|Read before dinner.|Stop reading books forever.|Read later than midnight.|她选的是改时间，不是放弃爱好。
Which question helped Bo understand?|Did you stay up late?|What colour is your book?|Did the sports day end last week?|这个问题能核对疲倦背后的作息线索。
In our class diary, Han says he stayed indoors all afternoon and would like more time outside. Fay says she ran with her team after school and wants a quiet end to her evening. The class has a walking club and a calm reading corner. Each child can choose one.
Which plan matches the diary?|A walk for Han and quiet reading for Fay.|Quiet reading for both because no one went outside.|Another long run for Fay and no choice for Han.|韩想增加户外时间；费伊已运动且想安静收尾。
I will read before dinner tonight.|用将来时写下今晚打算尝试的一项改变。
为虚构同伴写三句生活计划：一个习惯、一种感受、一个可以自己选择的小改变。
Kai reads very late and feels tired the next day. He will try reading earlier this week.
tired|疲倦的~bedtime|就寝时间~earlier|更早~outside|在外面
earlier reading time|把阅读提前~walking club|户外散步社~quiet reading corner|安静阅读角`),
unit(`Managing money well|展台采购，先留好必需开支|order
读价格与预算，辨别需要和想要，在保留必要开支后比较两种选择。
班级小展台有三十元。你要提交一份既能买标签、又能留出十元备用金的采购单。
Mia|We have thirty yuan. We need labels for twelve yuan.|我们有三十元，需要花十二元买标签。~Kev|Can we buy the fifteen-yuan ribbon too?|我们还能买十五元的丝带吗？~Mia|Remember, we must keep ten yuan for tomorrow.|记住，我们明天必须留十元。~Kev|Then let's choose the six-yuan string instead.|那我们改选六元的绳子吧。
How much can they spend after buying labels and saving ten yuan?|Eight yuan.|Eighteen yuan.|Twenty yuan.|30 减 12 再减 10，只有 8 元可自由支配。
Why does the string fit the plan?|It costs less than the eight yuan left to spend.|It uses all thirty yuan.|The label shop gives it away.|绳子 6 元，小于可用的 8 元；丝带 15 元超出该额度。
Tara has twenty-five yuan. She plans to save five. Her notebook costs eleven, and a blue pen costs four. The gold pen costs ten. She needs one notebook and one pen. She wants to keep her saving promise.
Which basket keeps Tara's promise?|The notebook and the blue pen.|The notebook and the gold pen.|Both pens and the notebook.|可花 20 元。11+4=15，11+10=21 超出；三件也超出。
We must keep ten yuan for tomorrow.|提醒组员保留明天的十元预算。
写一张采购单：写总预算、必需品和一种可选品的价格，以及结余。自己检查减法。
We have thirty yuan. Labels cost twelve yuan and string costs six. We have twelve yuan left.
budget|预算~save|储蓄；留存~cost|花费~left|剩余的
twelve-yuan labels|十二元标签~six-yuan string|六元绳子~fifteen-yuan ribbon|十五元丝带`),
unit(`Exploring space|区分观察到的和想追问的|gallery
读取一组观察记录，围绕太阳与太空提出能用记录检验的问题，分清观察和猜想。
天文角把一张观察表和一张问题卡混放。你要告诉来访者哪句话有记录支持，哪句还只是问题。
Li|What did we record in the school yard?|我们在校园里记录了什么？~Noor|We measured the shadow of the same post three times.|我们分三次测了同一根柱子的影子。~Li|Was it shortest at noon in our table?|在我们的记录表里，中午时它最短吗？~Noor|Yes. Let's check it again on another clear day.|是的。另找个晴天再观察一次吧。
What stayed the same in their observation?|The post they measured.|The length of its shadow.|The time of every measurement.|same post 表示柱子不变；时间和影长不同。
Which question can another day of shadow records help answer?|Is the noon shadow shortest in our new table too?|What does every planet smell like?|How many books are in the town?|再次观测同一物体的影长，可检查原先发现的模式。
At nine our post had a long shadow. At noon it had a short one. At three the shadow was long again. A cloud hid the Sun at four, so we left that space empty. Mei said the empty space meant the shadow was zero. Rui said it meant we had no measurement.
Whose reading of the empty space is supported?|Rui's, because no measurement was taken.|Mei's, because empty spaces always mean zero.|Both, because the post was removed.|没有观测结果，不等于数值为零。
We measured the same post three times.|汇报你们对同一根柱子做了几次测量。
写两条观察日志和一个新问题；给每条标记 Observation 或 Question。可以用班级模拟数据。
Observation: The noon shadow was short. Observation: We missed the four o'clock reading. Question: Will the pattern repeat tomorrow?
space|太空~Sun|太阳~shadow|影子~record|记录
measured length|实测长度~missing reading|缺失读数~new question|待探问题`),
unit(`Energy, nature and us|给小展台选供电方案|sort
比较不同能源的适用条件，用原因与证据说明节能选择。
小组有太阳能灯模型和一盏可充电台灯。露天展览临时改到无窗大厅，需要重新作选择。
Lu|Our small solar panel worked well outside.|我们的小太阳能板在外面运转得很好。~Sam|The new hall has no windows. Will the panel get sunlight there?|新的大厅没有窗户。板子在那里能晒到太阳吗？~Lu|No. Let's use our charged lamp inside.|不能。我们在里面用充好电的灯吧。~Sam|And let's switch it off when the show ends.|还有，展览结束时就把它关掉。
Why do they change the plan?|The indoor panel will not receive sunlight.|All panels are broken.|The outside model never worked.|地点改变带来了采光条件改变；模型在室外工作正常。
What will save energy after the show?|Switching the lamp off.|Moving all the chairs away.|Leaving both lamps on.|三项中只有关灯能避免演出结束后的无谓耗电。
Two class monitors check empty rooms. On Monday three empty rooms have lights on. On Friday only one does. The monitors counted rooms, not electricity. Their poster says, “Fewer empty rooms had lights on.” They leave the exact amount of energy saved blank.
Why is no exact energy number on the poster?|They counted rooms but did not measure electricity.|No lights were ever on.|The school had only one room.|记录的单位是房间数，不能把它直接换成确切耗电量。
Let's switch off the lamp after the show.|给工作人员一条结束展览后的节能提醒。
为展台写一个两种条件的用能建议，再写能测量什么来判断有没有改进。
Use the panel in sunlight. Use the charged lamp in the dark hall. Count how many empty rooms still have lights on.
energy|能源~sunlight|阳光~switch off|关掉~panel|板
solar panel|太阳能板~charged lamp|充好电的灯~off switch|关灯开关`)
]},
{id:'6b',grade:6,term:'下册',edition:'人教 PEP（三年级起点）· 新修订目录参照',source:'https://www.yeyulingfeng.com/a/1496274.html',corroboration:'https://zy.21cnjy.com/26795602',extra:['Revision: Graduation week'],note:'以所示分册目录影印核单元与 Graduation week，以二一教育教研资源交叉核对四个单元及主题词。核对时人教社新版配套索引尚未列出本册，未作官方逐课核验。若课本第1单元是 How tall are you?，属于另一版，不适用此路径。关卡与作品均原创。',units:[
unit(`Happy together|营地伙伴接力|profile
礼貌询问伙伴所用的语言与喜好，邀请对方参与，并按真实意愿安排搭档。
国际营的交换桌来了新伙伴。名牌只写了名字；先问，再选合作方式，不凭姓名猜语言。
Yan|Hi, I'm Yan. Which language would you like to use?|你好，我是晏。你想用哪种语言？~Emi|English, please. I can speak Japanese too.|请用英语。我也会说日语。~Yan|Would you like to teach a song or draw a camp map?|你想教一首歌，还是画营地地图？~Emi|I'd like to draw. Can you write the place names?|我想画画。你能写上地点名称吗？~Yan|Sure. Let's make one map for the whole camp.|当然。我们一起为整个营地做一张地图吧。
How should Yan start the map activity with Emi?|Speak English and give her a pencil.|Speak Japanese and ask her to sing.|Speak English and do all the drawing.|语言和任务都要符合她的选择；会说日语不表示此刻想用日语。
What did Yan agree to do?|Write the place names.|Draw the whole map alone.|Teach everyone a song.|Emi 请他写地名；他答应两人合做一张图。
At the camp fair, Sol has two cards. One says “I can sing.” The other says “Today I want to tell a story.” Nia needs a partner for a story about a lost hat. She asks Sol to join her. He smiles and brings his story card.
Why is Nia's invitation a good match?|It fits what Sol wants to do today.|Sol has lost his own hat.|Nia wants him to sing alone.|不要只看会做什么：第二张卡说明 Sol 今天想讲故事。
Would you like to draw a camp map?|礼貌地邀请伙伴画一张营地地图。
设计营地双人桌的邀请卡：先问来宾想用什么语言，再请其从两件事中选一件，给自己留一项分工。
Which language would you like to use? Would you like to draw or tell a story? I can write the title.
camp|营地~language|语言~Japanese|日语~partner|搭档
welcome card|可填写语言偏好的欢迎卡~map pencils|绘制路线的铅笔~place labels|可写地名的标签`),
unit(`Our traditions|给家传故事补一张展签|gallery
通过采访讲清传统由谁传下、在什么场合怎样延续；区分一个家庭的故事和概括性的说法。
展柜有一只小布鱼，原标签只有两个字：布鱼。你得问清谁做、为什么保留这一习惯，才好请游客停下来听。
Nora|Did you buy this cloth fish for the festival?|你是为过节买了这条布鱼吗？~Bo|No. My aunt made it with me. Her father taught her.|不是。是姑姑和我一起做的。她是跟她爸爸学的。~Nora|Why does your family make one each spring?|为什么你们家每年春天都做一条？~Bo|We give it to a friend. It's our way to say thank you.|我们把它送给一个朋友。这是我们家道谢的方式。~Nora|May I put that story beside the fish?|我可以把这个故事放在布鱼旁边吗？~Bo|Yes. Please say it's our family tradition.|可以。请注明这是我们家的传统。
Who taught Bo's aunt to make the fish?|Her father.|Nora.|Bo's friend.|Her father taught her 中 her 指姑姑；不是本次一起做鱼的 Bo。
Which label tells Bo's story without adding a claim?|Bo's family makes a fish to thank a friend.|Every family makes a fish in spring.|Bo buys a fish at every festival.|材料讲的是一个家庭的做法，不能推成所有家庭的传统。
Grandma sings a short folk song when our family makes rice cakes. I want to save the song. Before lunch I ask if I may record her. She says yes, but wants to sing with my little brother. We wait for him. Our recording has two voices.
Why did they wait before recording?|Grandma wanted the boy to sing with her.|They had to buy another rice cake.|Grandma had forgotten all the words.|她已经同意录音，但提出一起唱的愿望，等的是弟弟。
This is our way to say thank you.|在家传作品边写一句：这是我们道谢的方式。
做一张「我们家／我们班的传统」展签。写谁教谁、何时做、这件事意味着什么。可以自创一个班级传统。
Mum taught me this song. We sing it when a friend leaves. It means we will remember our friend.
tradition|传统~folk song|民歌~record|录制~festival|节庆
maker label|制作者标签~story card|说明意义的故事卡~voice recording|留住声音的录音`),
unit(`Then and now|有证据的通信时间线|order
用过去与现在的时间线索对比两种通信方式，说明快慢或形式的改变，也指出没有变化的事。
校史馆要展示两封「周五见！」：一封是老信，一封是手机上的留言，不能只按纸张的新旧猜先后。
Jia|How did you send news to your sister then?|你那时怎么把消息告诉姐姐？~Gran|I wrote letters. This one took three days to reach her.|我写信。这封信花了三天才到她手里。~Jia|How do you send news now?|现在你怎么告诉她呢？~Gran|I send a voice message. She can hear it in seconds.|我发语音。几秒后她就能听到。~Jia|So you still share news, but it travels much faster now.|所以你们还是分享消息，不过现在传得快多了。
Which sentence belongs on the old letter's label?|It took three days to reach her sister.|Her sister heard it in seconds.|She recorded it on her phone.|过去的这封信花了三天；秒是语音消息的线索。
What stayed the same for Gran?|She shares news with her sister.|Each message takes three days.|She always uses the same tool.|不用同一种工具，交流的对象和分享消息的目的仍一样。
A photo from 1998 shows a radio on Mei's kitchen table. Grandad says he listened to the news on it every morning. Today Mei listens to the news on a phone at breakfast. Both like hearing about the world. The old radio still sits on the shelf.
What changed in this family's mornings?|The way they listen to the news.|Their interest in the news disappeared.|Breakfast moved to the evening.|爱听新闻没变，从收音机改成手机才是变化；仍有旧收音机不等于仍用它听新闻。
Messages travel faster now than they did then.|为对照展写标题：消息现在比那时传得快。
制作三格时间线，写「以前的做法」「现在的做法」「没有变的目的」，每格给一个可验证的例子。
We wrote letters then. Now we send voice messages. We still share news with our family.
in the past|过去~message|消息~radio|收音机~quickly|快速地
old letter|写在纸上的旧信~voice message|手机语音消息~family news label|两种通信方式共有的目的`),
unit(`Great inventions|发明展的开馆测试|notice
描述一项发明能解决的问题，说明用途、限制与试验结果；在需要时提出可验证的改进。
校园发明馆的路标被风吹倒了。一个组想靠指南针认方向，另一个组准备一张地图。你要证明两者怎么配合才有用。
Ming|Can this compass tell me where the reading tent is?|这个指南针能告诉我阅读帐篷在哪儿吗？~Ari|Not by itself. It shows north, but not the tents.|单靠它不行。它能指示北方，却不会显示帐篷。~Ming|Our map shows the tents. Let's turn the map to face north.|地图标着帐篷。我们把地图转向北方吧。~Ari|Good. Now the path on the map matches the path in front of us.|好。现在图上的小路和我们面前的小路一致了。~Ming|Let's explain that on the sign for our visitors.|我们把这点写在给游客看的指示牌上吧。
What information is missing from the compass alone?|The place of the reading tent.|Which way is north.|Whether a compass can show a direction.|指南针可指方向，但不记录帐篷等地点；地点要查地图。
Why do the children turn the map?|To match the paths on paper to the paths around them.|To move the tent to the north gate.|To make the compass point south.|转动地图改变图与现场的对应，不改变帐篷位置或指南针的指向。
Our team makes a paper stand to hold a reading card. The first stand falls when we put the card on it. We fold a wider base but keep the same card. Now it stands. Our label says it held this card. We have not tried a heavier book.
Which claim does the test support?|The new stand can hold the reading card.|The new stand can hold every book.|The card became lighter in the second test.|两次用同一张卡，改变的是底座；没有测试重书，不能说所有书都能立住。
A compass shows us which way is north.|给指南针写一句功能说明，而不是只写名称。
为一项发明写三行展签：它解决什么问题？试过什么？哪些情况尚未试过？可选指南针，也可选纸架。
Our stand holds a reading card. We tried it with a wider base. We still need to test it with a book.
invention|发明~compass|指南针~model|模型~without|没有
compass|辨方向的指南针~site map|标注帐篷位置的营地图~test card|写实测结果的记录卡`)
]}
];
const briefings={
'5a':[
['C 板块听同伴介绍朋友并辨别信息；游戏把性格、本领转成有证据的编辑部分工。','Jia is good at pictures. The front page is blank. Which job needs her?@0','Bo has found a new pupil. The reporter needs to learn her story. What should Bo do?@1','The page is ready, but the editor is unsure how to spell three pupils’ names. Which job remains?@2'],
['C 板块听辨人物感受；游戏先听原因，再选择不会替别人下判断的回应。','A friend is silent before a show. You do not know why yet. What should you do first?@0','Your friend has begun explaining the problem. What should you do before giving advice?@1','Your friend says, “Please read the other part with me.” You have already heard the reason. What comes next?@2'],
['C 板块区分人物不同日期的安排；游戏叠合两人的时间表，找出没有冲突的时段。','Tao has two pages left before he can go out on Friday. What comes first?@0','May is waiting at the gate at 4:15. Tao has closed his book. Which step happens at the gate?@1','The two friends are together on the court and have the ball. What was their final plan?@2'],
['C 板块根据日常习惯找人物；游戏把听到的习惯变成能执行的阅读社时间表。','It is 3:20. Lee has not decided what to read. What should he do?@0','The bell rings in the middle of quiet reading time. What does it remind readers to do?@1','The break is over. A partner asks, “What interesting thing did you read?” Which task fits?@2'],
['C 板块听午餐需求；游戏把需求与菜园原料匹配，完成点餐及食用部位说明。','The next card belongs below the ground and is the orange part in our soup. Choose it.@0','The cook wants the green part we pick above ground, not a seed. Choose it.@1','Open the pod. The small round things inside will go on the plate. Which label fits?@2'],
['C 板块听公园介绍并辨认景物；游戏根据公园地标、开闭提示规划可通行路线。','A new visitor is outside the park. Where should you meet before showing the route?@0','The lower way is closed after rain. Which open way will take the group uphill?@1','The group wants to sit quietly at the end of the open way and watch birds. Pick its destination.@2']
],
'5b':[
['C 板块把听到的规则与情境对应；游戏把排队、试听、归还分别送到正确的位置。','Three visitors arrive together. Which object helps them wait in order?@0','One visitor wants to hear a story while others are reading. What does the visitor need?@1','A child has finished the book and is leaving. Which place receives it?@2'],
['C 板块听取理想社区的设施信息；游戏以居民愿望、空间位置与现有设施设计共享角。','An older neighbour wants a sunny seat and a story, but no tools. Which part of the room fits?@0','A toy has lost a wheel. The owner would like to mend it, not buy a new one. Which station?@1','The room is closed today. You want the team to read a suggestion tomorrow. Where can it go?@2'],
['C 板块听月份制作日历；游戏结合中澳交流情境，将月份、地点、季节和活动对齐。','Our class in China wants an April outing to see new leaves. Which calendar card fits?@0','It is July in China. The class wants to cool down at a pool. Pick the card.@1','A friend in Australia needs a scarf for a July outing. Choose the card for that place and season.@2'],
['C 板块听家乡介绍后选图和补信息；游戏用游客兴趣决定选哪段家乡导览。','A visitor hopes to watch someone weave a bamboo basket. Where should the guide take her?@0','Another visitor wants an early walk by the water, away from the busy stalls. Which stop?@1','A visitor wants to fold a bird on Saturday morning. Which stop has a hands-on activity?@2'],
['C 板块听出行调查并填表、角色扮演；游戏根据用时与观景偏好分发交通卡。','A traveller has an hour and wants to see birds from the water. Give out the right card.@0','A traveller has only 25 minutes. The road trip takes 20 and the river trip takes 40. Which card?@1','A visitor arrives on two wheels and needs to leave them behind the hall. Which card is for this visitor?@2'],
['C 板块听假期安排；游戏把将来计划、开馆日期、回程时间拼成可执行的两日行程。','It is the first day. The museum is closed, but the water is calm. Which visit can we keep?@0','Only one day is left. It is ten in the morning and the exhibition has just opened. What is next?@1','At three the group must be ready to leave town. Which booking must come last?@2']
],
'6a':[
['C 板块整理假日剪贴簿并核对信息；游戏区分实拍照片、原计划和别人提供的资料。','This card must show the stone arch that Nan actually visited. Which evidence can be attached?@0','The team meant to climb, but the way was closed. Which card should be marked “not completed”?@1','Visitors never entered the cave. A guide put its shape on paper. Which item is not a photo?@2'],
['C 板块谈论学校活动；游戏用邀请、回应、分工和临时改址完成通知。','You promised to put out chairs before the guests arrive. What should you collect at 4:30?@0','You have no set-up job and simply want to hear the stories from five o’clock. Which pass fits?@1','The garden is wet and the event moved indoors. Which card should replace the old directions?@2'],
['C 板块听懂人物状态与原因；游戏读生活记录、确认原因，再选具体可行的下阶段活动。','Iris wants to keep reading but stop missing bedtime. Which change matches both wishes?@0','Han has stayed indoors and wants time outside after class. Which choice fits him?@1','Fay has already run with her team. She wants a calm activity with a book. Which choice fits?@2'],
['C 板块根据听力填支出计划；游戏先预留资金，再依据价格做预算内取舍。','The first purchase must show names beside our exhibits. Which necessary item should we buy?@0','After saving ten yuan and buying labels, eight yuan may be spent. Choose the decoration that fits.@1','Which decoration costs more than the eight yuan left and should stay off the order?@2'],
['C 板块围绕太阳补全科学问题；游戏区分可检验的问题、已有观测和缺失证据。','The ruler showed 21 cm beside the same post at nine. Where on the board does this belong?@0','A cloud hid the Sun at four and the group left a blank. Which tag is honest?@1','“Will we see the same pattern on Friday?” belongs under which heading?@2'],
['C 板块辨听绿色能源含义；游戏比较能源适用条件，再根据观察提出节能行动。','An outdoor table is in bright sunshine and the model needs power. Which device can use that light?@0','The show has moved into a windowless hall. Which ready-to-use item can shine there?@1','All visitors have left, but the room is still lit. Which control will stop the waste?@2']
],
'6b':[
['目录及教研材料交叉确认营地、语言、交往主题；原创任务练习询问偏好、发出邀请并分工。','A new visitor arrives. You know her name but not which language she wants to use. What lets her tell you?@0','Emi wants to show visitors the paths between tents. The lines are missing. Which tools should she get?@1','The paths are drawn. Yan promised to tell visitors what each place is called. Which supplies finish his job?@2'],
['参照传统、民间文化和记录主题；原创任务把制作者、意义与自己的家庭实例写成展签。','A visitor asks who made the cloth fish. Which part of the display should name the people?@0','A visitor knows who made the fish but wonders why a friend receives it each spring. Which card helps?@1','Grandma gives permission to keep her song. The tune matters as much as the words. Which item can keep both?@2'],
['参照生活与通信方式的今昔变化；原创任务用日期、工具和目的建立对照。','This message went into an envelope and arrived three days later. Which object belongs on the left of the timeline?@0','Gran spoke into her phone and her sister heard her seconds later. Which object goes on the right?@1','Both objects have their own captions. Which label could go under both to show why Gran used them?@2'],
['参照发明及其用途；原创任务用地图、方向与测试证据区分工具能解决和不能解决的问题。','The wind moved all the signs. You need to find north before turning anything. Which tool helps?@0','You know which way is north but not which path leads to the reading tent. What shows the tents?@1','The class tried a wider paper stand. What should say which object it held and what still needs a test?@2']
]};
for (const b of books) {
  const notes=briefings[b.id];
  if(notes.length!==b.units.length) throw Error('Curriculum notes do not match '+b.id);
  b.units.forEach((u,i)=>{const [anchor,...moves]=notes[i];u.anchor=anchor;u.puzzle=moves.map(t=>{const cut=t.lastIndexOf('@');return [t.slice(0,cut),Number(t.slice(cut+1))]});});
}
(window.ATLAS_BOOKS=window.ATLAS_BOOKS||[]).push(...books);
})();
