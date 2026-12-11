/* 人教社《英语（PEP）》配套目录；出版社目录只确定单元顺序。
   下列场景、交际选择、语篇及作品任务均为本游戏原创，不是教材原文。 */
(() => {
  'use strict';
  const books = window.ATLAS_BOOKS = window.ATLAS_BOOKS || [];
  const parts = s => s.split('|').map(x => x.trim());
  const rows = s => s.trim().split(/\n/).map(parts);
  function u(n,z,g,s,lines,choices,read,check,build,mission,model,words,kind,items) {
    return {name:n,zh:z,goal:g,scene:s,lines:rows(lines),choices:rows(choices),read,check:parts(check),build:parts(build),mission,model,words:rows(words),kind,items:rows(items)};
  }
  function book(id,grade,term,slug,extra,units){
    books.push({id,grade,term,edition:'人教版英语（PEP）修订教材',source:'https://www.pep.com.cn/zslth/yyptzy/xypep/'+slug+'/',extra:[extra],note:'单元名称与顺序核对自人教社分册数字配套资源；语言示例、故事与项目为原创配套练习。',units});
  }
  book('3a',3,'上册','3s','Revision · Being a good guest',[
    u('Making friends','交朋友','先互问名字，再邀请新同学一起活动。','新来的伙伴站在活动站门口。你要替她找到一个愿意一起画画的朋友。',
`June|Hello! My name is June.|你好！我叫琼。
Bo|Hi, June! I'm Bo.|你好，琼！我叫博。
June|Let's draw a boat.|我们来画一艘船吧。
Bo|Great! Here is a pen.|好呀！给你一支笔。`,
`你不知道来宾的名字。先问哪一句？|What's your name?|How many pens?|Is it blue?|询问姓名用 What's your name?；数字和颜色不能替代名字。
琼说 Let's draw a boat. 如果愿意加入，你会说什么？|Great!|Goodbye!|I'm Bo.|Great! 接受提议；自报姓名没有回应邀请。`,
'Hi! I am Nan. This is my new friend, Bo. We draw a big boat. It is for June.',
'这艘船的画要送给谁？|June.|Bo.|Nan.|最后一句明说 It is for June；画画的是 Nan 和 Bo。',
'My name is June.|用一句完整英文说“我的名字是琼”。','做一张虚构人物欢迎卡：给出名字，再邀请同伴做一件事。','Hi! I am Kit. Let’s draw a cat.',
`friend|朋友
name|名字
draw|画
together|一起`,'profile',`Say hello.|打招呼
Ask for a name.|询问姓名
Draw together.|一起画画`),
    u('Different families','不同的家庭','用 This is ... 介绍家庭成员，分清说话人和照片中的人。','家庭画廊征集“我的家”语音介绍。给一张原创家庭画配上正确的介绍。',
`Tao|This is my family.|这是我的家人。
Nia|Who is this?|这是谁？
Tao|This is my grandma.|这是我的奶奶。
Nia|And who is that boy?|那个男孩又是谁呢？
Tao|That's my brother, Yi.|那是我的弟弟，易。`,
`如果你是 Tao，要向 Nia 介绍奶奶，你会说什么？|This is my grandma.|This is my brother.|I am Grandma.|介绍家人用 This is my ...；不要把自己说成被介绍的人。
画里的 Yi 是 Tao 的谁？|His brother.|His father.|His grandpa.|Tao 介绍 Yi 时明确用了 my brother。`,'My name is Lulu. I live with my mum and grandpa. Grandpa and I draw a tree. Mum puts our picture on the wall.',
'谁和 Lulu 一起画了树？|Grandpa.|Mum.|Yi.|Grandpa and I 指爷爷和讲故事的 Lulu；妈妈挂起了画。',
'This is my family.|介绍整张家庭合照：这是我的家人。','为想象中的一个家庭制作两句展签；可以选择任何两位家人。','This is my mum. This is my brother, Mo.',
`family|家庭
grandma|奶奶或外婆
brother|兄弟
grandpa|爷爷或外公`,'gallery',`my mum|我的妈妈
my grandpa|我的爷爷或外公
my brother|我的兄弟`),
    u('Amazing animals','奇妙的动物','询问别人是否养宠物，并从外形和动作线索认出动物。','你在声音动物园值班。请听伙伴介绍饲养的动物，把解说牌送到相应展位。',
`Wen|Do you have a pet?|你养宠物吗？
Ada|Yes. I have a bird.|是的。我养了一只鸟。
Wen|Can it fly?|它会飞吗？
Ada|Yes! Look at its blue wings.|会！看它蓝色的翅膀。`,
`Wen 想知道 Ada 是否有宠物。他该怎么问？|Do you have a pet?|Is this a tree?|How old are you?|Do you have ... 询问对方是否拥有某物。
解说员要介绍 Ada 的宠物，应选哪句？|It has blue wings.|It has a long trunk.|It has big rabbit ears.|对话给了 blue wings 的线索；其他描述与小鸟不符。`,
'I have a rabbit and a fish. My rabbit can jump. My fish can swim. They do not share a home.',
'哪种动物应贴上 can swim 的牌子？|The fish.|The rabbit.|The bird.|语篇把游泳和鱼配对，跳跃和兔子配对。',
'My rabbit can jump.|在兔子展牌上写“我的兔子会跳”。','选两种想象中的动物，每种写一行“名称＋会做的事”。','My bird can fly. My fish can swim.',
`pet|宠物
bird|鸟
fish|鱼
jump|跳`,'gallery',`a bird can fly|鸟会飞
a fish can swim|鱼会游泳
a rabbit can jump|兔子会跳`),
    u('Plants around us','身边的植物','分清植物及其需要；用简短动词句安排照料工作。','温室的两盆植物需要不同的帮助：一盆缺水，一盆挡住了光。',
`Bo|Look at this little plant.|看这株小植物。
Lin|It needs water.|它需要水。
Bo|I can water it.|我可以给它浇水。
Lin|Good. That plant needs sun.|好。那株植物需要阳光。
Bo|Let's put it by the window.|我们把它放在窗边吧。`,
`Lin 指着缺水的那盆。Bo 怎么回应最合适？|I can water it.|I can draw a bird.|I can count to ten.|water 作动词时是“给……浇水”，恰好回应需要。
为什么把第二盆放在窗边？|It needs sun.|It needs a name.|It needs a pen.|Lin 先指出它需要阳光，然后 Bo 才提出去窗边。`,
'Two pots sit on a table. The red pot has a flower. The blue pot has a bean plant. Nan gives the bean plant water.',
'Nan 应该给哪只盆浇水？|The blue pot.|The red pot.|Both pots.|需要追踪 bean plant：它在蓝色的盆里。',
'My plant needs water.|写一张求助条：我的植物需要水。','给你的植物照料卡写两行，一行说明需要什么，另一行写你能做的事。','My plant needs sun. I can put it by the window.',
`plant|植物
flower|花
water|水；浇水
sun|太阳；阳光`,'pack',`a flower|一朵花
a pot|一个花盆
a watering can|一把浇水壶`),
    u('The colourful world','多彩的世界','询问并描述事物的颜色，在情境中用颜色传递信息。','小小设计师为两条航线挂旗。问清颜色，免得同学走错方向。',
`Nia|What colour is the flag for the park?|去公园的旗子是什么颜色？
Tao|It's green.|是绿色的。
Nia|Is the flag for the shop green too?|去商店的旗子也是绿色吗？
Tao|No, it's yellow.|不是，是黄色的。`,
`Tao 要描述去商店的那面旗，应该说什么？|It's yellow.|It's green.|It's red.|第二面旗不是绿色；Tao 明确说它是黄色。
你想知道一面新旗是什么颜色，应该问哪句？|What colour is it?|Where is my bag?|How many flags?|what colour 问颜色，how many 问数量。`,
'Ada paints two boats. The big boat is red. The little boat is blue. She draws a yellow sun above them.',
'为小船选哪种颜料？|Blue.|Red.|Yellow.|little boat 对应 blue；red 是大船的颜色，yellow 是太阳的颜色。',
'The flag is green.|给旗子加英文说明：这面旗子是绿色的。','设计两张颜色指示牌，各写一句话，别让两面的颜色一样。','The park flag is green. The shop flag is yellow.',
`green|绿色
yellow|黄色
blue|蓝色
flag|旗子`,'sort',`a green flag|一面绿旗
a blue boat|一艘蓝船
a yellow sun|一个黄色的太阳`),
    u('Useful numbers','有用的数字','在生日和小摊情境中区分询问年龄与询问数量。','生日船要装蜡烛和杯子。仔细分辨：有人在说年龄，有人在数货物。',
`Mo|How old are you, June?|琼，你几岁？
June|I'm eight.|我八岁。
Mo|How many cups do we need?|我们需要几个杯子？
June|Six cups. Thank you!|六个杯子。谢谢！`,
`想查生日船需要的杯数，该怎么问？|How many cups do we need?|How old are you?|What colour is the boat?|how many 后接物品复数，问的是个数。
订单上要填杯子的数量，不是年龄。选什么？|Six.|Eight.|Two.|eight 是 June 的年龄；six 才是杯数。`,
'Five children sit down. There are four cups on the table. Bo brings one more cup. Now each child has a cup.',
'Bo 带来的最后一个杯子解决了什么问题？|One child had no cup.|There were five extra cups.|There were no children.|五人只有四杯，差一杯；再拿一个刚好够。',
'We need six cups.|在出货单上写“我们需要六个杯子”。','写一份桌面清单，用英语说出两种物品的数量。','We need four cups and two plates.',
`eight|八
six|六
cup|杯子
count|数数`,'order',`two plates|两个盘子
four cups|四个杯子
six candles|六支蜡烛`)
  ]);
  book('3b',3,'下册','3x','Revision',[
    u('Meeting new people','结识新伙伴','在初次见面时问候、介绍来处，并将新朋友介绍给别人。','海报交换日来了两位访客。你是接待员，要把访客介绍给同桌。',
`Ari|Hi! I'm Ari. Where are you from?|你好！我叫阿里。你来自哪里？
Lin|I'm from China. And you?|我来自中国。你呢？
Ari|I'm from Canada.|我来自加拿大。
Lin|Bo, this is Ari. He's my new friend.|博，这是阿里。他是我的新朋友。
Bo|Nice to meet you, Ari!|很高兴认识你，阿里！`,
`你要打听来宾的来处，而不是姓名。用哪一句？|Where are you from?|What's your name?|How old are you?|where 问地点；回答可以是国家。
你是 Lin，向 Bo 介绍刚认识的人时说什么？|This is Ari.|I am Ari.|You are Ari.|This is ... 把别人介绍出来；I am ... 是自我介绍。`,
'At the art show, May meets two children. Kai is from China. Rose is from the UK. Rose and May make a card for Kai.',
'哪位来自英国的孩子参加了制卡？|Rose.|Kai.|Ari.|第二个孩子是 Rose，地点是 the UK。她和 May 制卡。',
'She is from the UK.|给来自英国的女孩配一句完整介绍。','为一位虚构的海报交换伙伴写名牌，介绍名字、来处和你们的关系。','This is Nan. She is from China. She is my new friend.',
`China|中国
Canada|加拿大
friend|朋友
from|来自`,'profile',`a name badge|姓名牌
a map|地图
a welcome card|欢迎卡`),
    u('Expressing yourself','表达自己','描述宠物的特征，用简短的话告诉同伴自己的感受。','图书角的宠物相册少了两张标签。根据描述认出宠物，再替主人写下心情。',
`May|Do you have a pet, Bo?|博，你养宠物吗？
Bo|Yes. My rabbit has long ears.|是的，我的兔子有长耳朵。
May|How do you feel when you play with it?|跟它玩时你有什么感觉？
Bo|I feel happy. My rabbit likes to jump.|我很开心。我的兔子喜欢跳。`,
`Bo 介绍的是自己养的小兔，要补充外形，哪句合适？|It has long ears.|I feel happy.|It is under the box.|形容外形要抓住 has long ears；心情与位置不是外形。
问题是 How do you feel?，依据对话应怎样答？|I feel happy.|I have a rabbit.|Its ears are long.|描述情绪可用 I feel 加表示心情的词。`,
'My cat has a long tail. I cannot find her this morning. I feel sad. Now she is on my bed. I smile.',
'这个故事的心情怎样变化？|From sad to happy.|From happy to angry.|From tired to cold.|先因找不到猫而难过，看到猫后笑了。',
'It has a long tail.|在宠物档案里写“它有一条长尾巴”。','给相册做一张宠物心情卡：先描述宠物，再说你和它在一起的心情。','My dog has big ears. I feel happy with him.',
`tail|尾巴
ears|耳朵
happy|高兴的
sad|难过的`,'gallery',`a long tail|长尾巴
long ears|长耳朵
a happy face|开心的表情`),
    u('Learning better','更好地学习','礼貌借学习工具，结合感官观察特征。','观察台上有两张几乎一样的叶片图。你需要向同桌借一支铅笔，把差别圈出来。',
`Ada|Can I use your pencil, please?|请问我可以用你的铅笔吗？
Kai|Sure. Here you are.|当然，给你。
Ada|Look! I can see a line on this leaf.|看！我能看到这片叶子上的一条线。
Kai|Let's draw the line on our card.|我们把这条线画在卡片上吧。`,
`要借橡皮，哪句既说明工具又有礼貌？|Can I use your eraser, please?|Where is the tree?|I have two ears.|Can I use your ...? 表示征求使用物品的许可。
观察员发现叶片上有细线，用的是哪种感官？|Seeing.|Hearing.|Smelling.|see 是用眼睛看；细线是看见的特征。`,
'Mo has a ruler and a pencil. He uses the ruler to draw a straight line. Then he closes his eyes and listens. He hears a bell.',
'Mo 闭上眼后靠什么发现铃声？|His ears.|His ruler.|His pencil.|listens 和 hears 是通过听觉获得的信息，直尺是画直线时用的。',
'Can I use your ruler?|在借物台询问：我可以用你的直尺吗？','写一张桌面实验卡：向伙伴借一样工具，再说你观察到了什么。','Can I use your pencil? I can see three dots.',
`pencil|铅笔
ruler|直尺
eraser|橡皮
see|看见`,'pack',`a ruler|一把直尺
an eraser|一块橡皮
a pencil|一支铅笔`),
    u('Healthy food','健康食物','用简单句提出用餐选择，在就餐时礼貌接受或婉拒。','郊游前要给队员分餐。有人想吃梨，有人不想吃，要按对方说的话装盒。',
`Nia|Would you like a pear, Wen?|文，你想要一个梨吗？
Wen|Yes, please. I like pears.|想要，谢谢。我喜欢梨。
Nia|Would you like some cake too?|你也想要些蛋糕吗？
Wen|No, thanks. Some milk, please.|不用了，谢谢。请给我一些牛奶。`,
`Wen 要婉拒蛋糕，他说什么？|No, thanks.|Yes, please.|It's a pear.|No, thanks. 既拒绝又表达谢意。
按 Wen 的实际选择，哪一份餐盒正确？|A pear and milk.|Cake and a pear.|Cake and milk.|先接受梨，再拒绝蛋糕并要了牛奶。`,
'We share lunch by the lake. Nan has rice and eggs. Rui brings apples. Nan gives Rui an egg. Rui gives Nan an apple.',
'交换后，Nan 从 Rui 手里得到了什么？|An apple.|An egg.|Rice.|留意方向：Rui gives Nan an apple，是 Rui 递给 Nan。',
'I would like some milk.|向餐车说“我想要一些牛奶”。','为两位队员写一段点餐对话：提出一个选择，另一人接受或婉拒。','Would you like an apple? Yes, please.',
`pear|梨
milk|牛奶
egg|鸡蛋
rice|米饭`,'order',`a pear|一个梨
some milk|一些牛奶
an egg|一个鸡蛋`),
    u('Old toys','让旧玩具有新用途','用方位词寻找旧玩具，介绍玩具并礼貌转赠。','交换日开始了，一辆准备送人的玩具车却不在架子上。跟着线索找到它。',
`Tao|Where is my toy car?|我的玩具车在哪里？
June|Is it in the bag?|它在包里吗？
Tao|No. Look! It's under the chair.|不在。看！它在椅子下面。
June|Can we give it to the toy shop?|我们可以把它送给玩具店吗？
Tao|Yes. Another child can play with it.|可以。另一个小朋友可以玩它。`,
`如果要确认玩具是不是在包里面，该问什么？|Is it in the bag?|Is it on the bag?|Is it under the bag?|in 指里面；on 是上面，under 是下面。
同伴要拿玩具车，最后应该去哪里找？|Under the chair.|In the bag.|On the shelf.|Tao 亲眼找到的线索 under the chair，比先前的猜测可靠。`,
'A boat is on the desk. A kite is under the desk. Only the boat has a green tag. Toys with green tags go to the swap table.',
'哪件玩具应该被送到交换桌？|The boat.|The kite.|Both toys.|交换需要绿色标签，只有船带绿色标签。',
'It is under the chair.|给寻物队留言：它在椅子下面。','替一件旧玩具写交换标签，说明它是什么，放在哪里。','This is a toy boat. It is in the blue box.',
`toy|玩具
under|在……下面
chair|椅子
box|盒子`,'route',`in the bag|包里面
under the chair|椅子下面
on the desk|桌子上面`),
    u('Numbers in life','生活中的数字','用十几至二十的数字询问数量，并比较现有数与所需数。','义卖桌的明信片快发完了。数清库存，再把每位来宾需要的都补齐。',
`Mo|How many cards do we have?|我们有多少张卡？
Ada|We have twelve cards.|我们有十二张。
Mo|We need fifteen.|我们需要十五张。
Ada|Let's make three more.|我们再做三张吧。`,
`要问还有多少张卡，哪句合适？|How many cards do we have?|How old is the card?|What colour is it?|How many 加可数名词复数，询问数量。
Mo 想要十五张。已有十二张，应补多少张？|Three.|Twelve.|Fifteen.|要补的是差额，15 减 12 等于 3。`,
'Sixteen children come to our show. We have twenty tickets. Each child takes one. Four tickets are left for the next show.',
'哪一个数是已经发出去的票数？|Sixteen.|Twenty.|Four.|每个孩子拿一张，共十六人；二十是总数，四是余数。',
'We have twelve cards.|向库存员报告：我们有十二张卡。',
'写一张两行的库存留言，分别说出有什么、还需要多少。','We have fourteen tickets. We need two more.',
`twelve|十二
fifteen|十五
sixteen|十六
twenty|二十`,'order',`twelve cards|十二张卡
fifteen cards|十五张卡
three more cards|再来三张卡`)
  ]);
  book('4a',4,'上册','4s','Revision · Let’s help!',[
    u('Helping at home','在家帮忙','交流自己能做的家务；用动作与对象说明分工。','晚饭前停了一小会儿电。值班表被风吹乱了，你要把每个人的工作重新安排好。',
`Nia|Mum is making soup. How can we help?|妈妈在煮汤，我们能怎样帮忙？
Wen|I can set the table.|我可以摆餐具。
Nia|Good. I can put the toys away.|好，我可以把玩具收起来。
Wen|What about the floor?|那地板呢？
Nia|Let's sweep it together after dinner.|晚饭后我们一起扫吧。`,
`Wen 的第一项工作是给饭桌做准备。他怎么接任务？|I can set the table.|I can water the flowers.|I can make the bed.|set the table 指在餐桌上摆放餐具。
地上有纸屑，按对话应该怎样解决？|Sweep the floor together.|Put toys on the table.|Make soup after dinner.|Nia 为地板提出的分工是晚饭后一起扫。`,
'Dad and I do jobs on Saturday. Dad washes the dishes. I wipe the table and feed the cat. My sister paints a little sign for the door: Thank you, helpers!',
'谁做了两项具体家务？|The child telling the story.|Dad.|The sister.|I 后接 wipe the table 和 feed the cat；爸爸洗碗，妹妹画牌子。',
'I can set the table.|认领家务：我可以摆餐具。','设计自己的家庭合作表：给两个人各写一项可以完成的家务。','I can wipe the table. Dad can wash the dishes.',
`sweep|扫
dishes|餐具
floor|地板
help|帮助`,'calendar',`set the table|摆餐具
put the toys away|收起玩具
sweep the floor|扫地`),
    u('My friends','我的朋友','组合外貌、性格和行为线索介绍一位朋友。','漫画社的新搭档和两位同学穿了同色外套。不能只靠颜色找人，听完介绍再配人物卡。',
`Kai|Who is your reading buddy?|谁是你的阅读搭档？
June|Her name is Mei. She has short hair.|她叫美，留着短发。
Kai|Does she wear glasses?|她戴眼镜吗？
June|Yes. She is kind. She reads with me every Friday.|戴。她很友善，每周五都和我一起读书。
Kai|I think I know her now!|我想现在我知道她是谁了！`,
`根据 June 提供的线索，哪张卡符合 Mei？|Short hair and glasses.|Long hair and glasses.|Short hair and no glasses.|短发、眼镜两条线索要同时成立。
想告诉新同学 Mei 的性格而非外貌，应说哪句？|She is kind.|She has short hair.|She wears glasses.|kind 描述待人的性格，而发型和眼镜描述外貌。`,
'Two children help at the book table. Yu is tall and has curly hair. Kai wears glasses and tells funny stories. The new reader wants to hear a funny story, so she goes to Kai.',
'新读者为什么找 Kai？|He tells funny stories.|He is the tallest child.|He has curly hair.|看读者的实际需要：她想听有趣的故事，并不是想找最高的人。',
'She has short hair.|给人物小传写外貌线索：她留着短发。','给一位虚构的同伴写两条观察：一条看得见的特征，一条做过的友好小事。','Lin has long hair. She shares her books with me.',
`kind|友善的
glasses|眼镜
short hair|短发
funny|有趣的`,'profile',`short hair|短发
glasses|眼镜
a kind act|一件友善的事`),
    u('Places we live in','我们生活的地方','介绍社区地点、位置以及人们能在那里做的事。','新同学想找一个可以借故事书的地方。你有三个地标，需要讲清去哪里以及它靠近什么。',
`Mo|Is there a library near your home?|你家附近有图书馆吗？
Nan|Yes. It is next to the park.|有。它就在公园旁边。
Mo|Can we read there after school?|我们放学后能在那里读书吗？
Nan|Yes. I go there with my sister.|能。我和妹妹一起去。
Mo|Great! Let's meet by the park gate.|太好了！我们在公园门口碰面吧。`,
`同学要借书，哪句能同时说对目的地和位置？|The library is next to the park.|The shop is in my bag.|The park is my home.|问题需要地点＋位置，且能借书的地方是图书馆。
最后约定在哪里碰面，而不是在哪里读书？|By the park gate.|Inside the library.|At Nan's home.|阅读地点与集合地点不同，最后一句指定了 park gate。`,
'Our library and our shop are on the same street. The library has a blue door. The shop has a red door. I need bread before I go home. I walk past the blue door and stop at the red one.',
'主人公为什么没有停在蓝门处？|The child needs bread, not a book.|The library has no door.|The shop has a blue door.|面包在商店买；蓝门是图书馆，红门才是商店。',
'The library is next to the park.|给地图标注“图书馆在公园旁边”。','画一条想象中的街道路线，写出一个地点的位置以及人们在那里能做什么。','There is a park near my home. We can play there.',
`library|图书馆
park|公园
street|街道
next to|紧挨着`,'route',`a library|图书馆
a shop|商店
a park|公园`),
    u('Helping in the community','帮助社区','辨认社区服务角色，用正在进行的动作说明谁在提供什么帮助。','社区活动日的广播稿少了几句现场报道。你要帮主播确认是在报道谁、现在正在做什么。',
`Ari|Look at the people by the gate.|看门旁边的人们。
Lin|What are they doing?|他们正在做什么？
Ari|Two children are picking up paper.|两个孩子正在捡纸屑。
Lin|And that worker?|那位工作人员呢？
Ari|She is helping an old man find his bus.|她正在帮一位老人找他要坐的公交车。`,
`现场连线要报告两个孩子此刻的行动，应说什么？|They are picking up paper.|They picked up paper yesterday.|They are reading a map.|are picking 表示正在做；对话中动作是捡纸屑。
老人需要找到公交车时，谁在帮助他？|The worker by the gate.|The two children.|A cook in a kitchen.|门口的工作人员在帮助老人找车；两个孩子有另一项工作。`,
'The park is busy. A gardener is watering the flowers. A driver is waiting beside the bus. Jo sees an empty bottle on the path. She puts it in the right bin so people can walk there safely.',
'哪一句最适合为 Jo 的行动配音？|She is keeping the path clean.|She is driving the bus.|She is watering the flowers.|Jo 把路上的瓶子投入桶内；另两句描述的是不同人物。',
'They are picking up paper.|写一条正在发生的现场消息：他们正在捡纸屑。','写一则双句社区报道，写出地点，并说谁正在做什么。','At the park, a gardener is watering the trees. We are helping her.',
`worker|工作人员
gardener|园艺工人
driver|司机
bin|垃圾桶`,'notice',`a gardener|园艺工人
a bus driver|公交车司机
a park helper|公园志愿者`),
    u('The weather and us','天气与我们','询问并报告天气，将天气信息用于当天的活动安排。','两个码头的天气不同。气象台要求你给户外写生队选一个合适地点。',
`Ada|What's the weather like at East Dock?|东码头天气怎么样？
Tao|It's rainy and windy there.|那里又下雨又刮风。
Ada|What about West Dock?|西码头呢？
Tao|It's sunny there. We can draw outside.|那里天气晴朗，我们可以在户外画画。
Ada|Let's take our hats to West Dock.|我们带上帽子去西码头吧。`,
`收到哪份报告后，写生队才决定去西码头？|It's sunny there.|It's rainy there.|It's snowy there.|要看 West Dock 的报告，而不是 East Dock 的雨和风。
要问远处码头此刻的天气，用哪一句？|What's the weather like there?|What colour is your coat?|How much is a hat?|天气询问关注 weather，而非衣物颜色和价格。`,
'It is sunny this morning. Our class wants to play on the grass after lunch. The afternoon report says rain. We put the balls away and move our games into the hall.',
'为什么把下午的游戏搬进大厅？|The afternoon report says rain.|It is cold in the hall.|The morning is rainy.|决定针对午后的预报，不是针对早晨的晴天。',
'It is rainy and windy.|给东码头发天气报告：又下雨又刮风。','录入一份两句天气播报：说出天气，再建议适合的一项活动。','It is rainy today. Let’s read in the library.',
`sunny|晴朗的
rainy|下雨的
windy|有风的
outside|在户外`,'calendar',`a sun hat|遮阳帽
a raincoat|雨衣
a warm scarf|保暖围巾`),
    u('Changing for the seasons','跟随季节而变化','描述季节及其影响，为不同季节选择衣物和活动。','旅行社要做两只不同季节的行李箱。请读清季节、冷暖和活动，再把装备送到相应地。',
`Rui|What is winter like here?|这里的冬天怎么样？
Kai|It is cold. Sometimes it snows.|天气很冷，有时会下雪。
Rui|Can I wear my thin summer shirt?|我可以穿那件薄薄的夏季衬衫吗？
Kai|Take your warm coat instead.|还是带上你的厚外套吧。
Rui|Good idea. I want to play in the snow.|好主意。我想在雪里玩。`,
`Rui 计划冬天在雪地活动，应该选哪件？|A warm coat.|A thin summer shirt.|A sun hat only.|根据 cold 和 snow 选衣物；薄衬衫适合另一季节。
哪一句支持“这里的冬天并非天天下雪”？|Sometimes it snows.|It always snows.|It never snows.|sometimes 指有时，不等于 always 或 never。`,
'It is autumn in our town. Leaves turn yellow and the air gets cool. Lian packs a light jacket for her walk. She puts her thick winter coat away until the really cold days come.',
'为什么 Lian 把厚外套先收起来？|A light jacket is enough for the cool autumn walk.|She is going swimming.|It is already snowing hard.|文本把 cool 的秋天与以后更冷的日子作了区分。',
'I wear a coat in winter.|写出自己的冬装选择：我冬天穿外套。','做两张四季旅行标签，每张写季节、天气与一样适合的物品。','It is cool in autumn. I take a jacket. In winter I take a warm coat.',
`winter|冬天
autumn|秋天
coat|外套
season|季节`,'pack',`a warm coat|厚外套
a light jacket|薄夹克
a thin summer shirt|薄夏衫`)
  ]);
  book('4b',4,'下册','4x','Revision · A great weekend plan',[
    u('Class rules','班级规则','用祈使句和 can/can’t 表达课堂规则，说明什么时候可做一件事。','轮到你主持小组讨论。有人想抢答，有人想边玩边听。拟出既礼貌又清楚的班约。',
`Tao|Can I answer now?|我现在可以回答吗？
Nan|Please put your hand up first.|请先举手。
Tao|All right. Can I show my toy boat too?|好。我也可以展示我的玩具船吗？
Nan|Not during the talk. You can show it after class.|讨论时先不要。下课后你可以展示。
Tao|I can wait. It's Mo's turn now.|我可以等等，现在轮到莫了。`,
`Tao 有答案时应先遵守哪条规则？|Put your hand up.|Shout the answer.|Show the toy.|同伴明确要求先举手，first 表明先后顺序。
这条班约究竟允许什么时候展示小船？|After class.|During the talk.|Never.|not during 不等于永远不可以；后一句给出允许的时间。`,
'Our class has a story circle. We listen when a classmate reads. We keep toys in our bags. When the story ends, we raise our hands to ask questions. Today Bo waits until the last page before he speaks.',
'Bo 哪个做法符合故事圈规则？|He waits to ask a question.|He talks over the reader.|He plays with his toy.|他等到故事读完，契合轮流倾听和提问的规则。',
'Please put your hand up.|写一句有礼貌的班约：请举手。','发一份迷你班约：用 Please 写一条该做的事，用 Don’t 写一条不该做的事。','Please listen to your partner. Don’t run in the classroom.',
`rule|规则
listen|听
turn|轮次
quiet|安静的`,'notice',`raise your hand|举手
listen quietly|安静倾听
put toys away|收好玩具`),
    u('Family rules','家庭约定','询问是否可以做某事，并理解许可所附带的条件和顺序。','客人要来家里玩。阅读家庭约定，在得到允许前先完成约定好的事情。',
`Mei|Can I play a board game now?|我现在可以玩桌游吗？
Dad|Yes, but please finish your homework first.|可以，但请先完成作业。
Mei|My homework is done. Can I play at the table?|我的作业做完了。我能在桌子旁玩吗？
Dad|Yes. Put the game away before dinner.|可以。晚饭前把游戏收好。
Mei|I will. Thanks, Dad.|我会的，谢谢爸爸。`,
`Dad 允许 Mei 玩之前提出了什么条件？|Finish her homework.|Eat dinner first.|Buy a new game.|but 后面才是许可的条件，first 指先完成作业。
晚饭开始的时候，桌游应该是什么状态？|Put away.|Spread across the table.|Still in use.|before dinner 表明晚饭开始前就该收好。`,
'At our home, we wash our hands before dinner. We do not use phones at the table. After dinner, we can call Grandpa together. Lan puts her phone down when the soup arrives.',
'Lan 想与爷爷通话而且不违反约定，应什么时候打？|After dinner.|While eating soup.|Before washing her hands at the table.|约定让大家用餐时放下手机，饭后可以一起通话。',
'Can I play after dinner?|征求家人的许可：晚饭后我可以玩吗？','给虚构家庭做一张约定便笺：写出一条规则和一次礼貌请求。','Please tidy your room first. Can I play after that?',
`homework|家庭作业
before|在……之前
after|在……之后
dinner|晚饭`,'calendar',`finish homework|完成作业
play a game|玩游戏
put the game away|收好游戏`),
    u('Time for school','校园时间表','读钟点、核对课程，按时间安排当天的校园活动。','校钟慢了，一年一度的校园剧场又临时改了排练表。用一张新时间表避免走错教室。',
`Bo|What time is it, Mei?|美，现在几点了？
Mei|It's eight thirty. It's time for music.|八点半了，该上音乐课了。
Bo|Is art at nine?|美术课是九点吗？
Mei|No. Art starts at ten. PE is at nine.|不是，美术课十点开始，体育课才是九点。
Bo|I'll take my trainers after music.|音乐课后我就去拿运动鞋。`,
`音乐课结束，下一项是九点的课。该去哪儿？|To PE.|To art.|To music again.|对话纠正了课程表：九点体育，十点美术。
想知道现在的钟点，应问哪句？|What time is it?|How many books are there?|What colour is it?|What time 询问时间；答案可以是 eight thirty。`,
'Today the first bell rings at eight. English starts at eight ten. The class play starts at nine in the hall. At eight fifty, the actors leave their classroom to get ready for the play.',
'演员八点五十分离开，是要赶哪项活动？|The play at nine.|The first bell at eight.|English at eight ten.|这个离开时间晚于前两项，紧接着是九点的短剧。',
'It is time for music.|写出课程提醒：该上音乐课了。','给同桌写三条校园时间提醒，钟点要与活动一一对应。','Music is at eight thirty. PE is at nine. Art is at ten.',
`time|时间
music|音乐
art|美术
start|开始`,'calendar',`music at eight thirty|八点半音乐课
PE at nine|九点体育课
art at ten|十点美术课`),
    u('Going shopping','去购物','用价格问答及预算信息做购买决定。','班级小摊只收游戏币。你想买一件能在晴天使用的物品，先问清价钱再做决定。',
`Ari|Excuse me. How much is this cap?|打扰了，这顶帽子多少钱？
Mo|It's twelve yuan.|十二元。
Ari|I have ten yuan. What about that blue cap?|我有十元，那顶蓝色帽子呢？
Mo|That one is nine yuan.|那顶九元。
Ari|I'll take the blue one, please.|请给我那顶蓝色的吧。`,
`Ari 的第一句话想获取什么信息？|The price of the cap.|The shop's address.|The colour of the bag.|How much is ...? 用来问价钱。
只按 Ari 手中的钱，他为什么选蓝帽？|It costs nine yuan.|It costs twelve yuan.|It is free.|十元可以买九元的帽子，却买不了十二元的。`,
'The fair has a green bag for eleven yuan and a small red bag for six yuan. Wen has eight yuan. She buys the red bag and keeps the rest for next time.',
'Wen 买完还能留下几元？|Two yuan.|Six yuan.|Three yuan.|原有八元，红色的小包六元；余下两元。',
'How much is this cap?|问卖家：这顶帽子多少钱？','设计一张小摊价目单和一段买卖对话，给出问价、回答、最后的选择。','How much is the bag? It is eight yuan. I’ll take it.',
`price|价格
yuan|元
cap|帽子
much|多少`,'order',`a nine-yuan cap|九元的帽子
a twelve-yuan cap|十二元的帽子
a six-yuan bag|六元的包`),
    u('Farms and us','农场与我们','询问并辨认近处和远处的农作物或动物，向参观者描述农场所见。','农场向游客招募双语向导。近处的苗和远处的动物不能只说“那个”，要说清指的是哪一组。',
`Lin|What are these by my feet?|我脚边这些是什么？
Jo|They're carrots. Look at the green leaves.|是胡萝卜，看这些绿叶。
Lin|And what are those near the tree?|那树旁边那些是什么？
Jo|They're goats. Please watch from here.|是山羊。请在这里看。
Lin|I can draw them for our farm map.|我可以把它们画在农场图上。`,
`远处树旁的山羊需要用复数指示语，怎么问？|What are those?|What is this?|Who am I?|远处用 those，一组动物用 are；this 指近处单个事物。
Lin 脚边田地的标签应该写什么？|Carrots.|Goats.|Trees.|by my feet 对应近处；goats 是远处树旁的动物。`,
'Our farm has ducks near the pond and hens behind the house. Today the farmer takes us to the pond first. We count six birds in the water. Then we go behind the house to collect eggs.',
'第一站数到的六只鸟应记在哪一栏？|Ducks.|Hens.|Goats.|第一站是池塘；文中说明鸭在池塘边，母鸡在房后。',
'What are those near the tree?|问向导：树旁边那些是什么？','给农场地图写两条图注，一条用 these 描述身旁，一条用 those 描述远处。','These are carrots. Those are goats near the tree.',
`farm|农场
carrot|胡萝卜
goat|山羊
these|这些`,'route',`the carrot field|胡萝卜地
the duck pond|鸭塘
the hen house|鸡舍`),
    u('From farm to table','从农场到餐桌','说明食物如何到达餐桌，在备餐过程中提出合作请求并回应。','采摘队要给客人做番茄沙拉。你要按合理顺序完成劳动，再给客人恰当的一份。',
`Ada|The tomatoes are ready. Let's pick some.|番茄熟了，我们采一些吧。
Mo|All right. I'll wash them before lunch.|好，我午餐前来洗番茄。
Ada|Can you pass me a bowl, please?|请把一只碗递给我，好吗？
Mo|Sure. Here you are. We can make a salad.|当然，给你。我们可以做沙拉。
Ada|Let's take only what we can eat.|我们只拿吃得下的分量吧。`,
`Ada 要 Mo 递碗时，哪句回应表示同意并递出物品？|Sure. Here you are.|No, it's a tree.|It costs nine yuan.|对方提出 pass me a bowl 的请求，Here you are 表达递物。
他们想避免食物浪费，哪一种做法符合最后的建议？|Take a small first serving.|Fill every bowl to the top.|Pick all the tomatoes.|最后一句说明只拿能吃完的量，不是越多越好。`,
'We pick beans at the farm in the morning. At home, Dad washes them and cooks them for dinner. I set the table. After dinner we clear the plates together. The food reaches our table because many hands help.',
'哪件事发生在菜煮熟以前？|Dad washes the beans.|We clear the plates.|We finish dinner.|食物流程是采摘、清洗、烹饪、吃饭、收拾。',
'Please pass me a bowl.|与同伴一起备餐，礼貌地请对方递一只碗。','给午餐取名，写三步从田间到餐桌的行动，再加一句合作请求。','Pick the beans. Wash them. Cook them. Please pass me a plate.',
`pick|采摘
wash|清洗
bowl|碗
plate|盘子`,'order',`pick the tomatoes|采番茄
wash the tomatoes|洗番茄
serve the salad|端上沙拉`)
  ]);
  const autumn=books.find(x=>x.id==='3a'),spring=books.find(x=>x.id==='3b');
  autumn.units[2].audioTitle=autumn.units[2].name; autumn.units[2].name='Our animal friends'; autumn.units[2].zh='我们的动物朋友';
  for(const [n,en,zh] of [[1,'My words and actions','用言行表达自己'],[2,'Tools and senses for learning','学习工具与感官'],[4,'Old things','旧物新用']]){
    spring.units[n].audioTitle=spring.units[n].name; spring.units[n].name=en; spring.units[n].zh=zh;
  }
  spring.extra=['Revision · Going to a school fair'];
  // 数字教材书目与人教社音频分册均可独立对照。只核目录；不声称特定地区印次。
  const onlineId={'3a':'dd6173ba-579a-356e-900c-cb53e152229c','3b':'9eb54ff2-1c7b-4441-abff-c44b714a2302','4a':'be6e00c8-0068-8453-927f-646f6f753a5a','4b':'18b54350-f833-4b5c-a1b9-ebbf02cf4545'};
  for(const b of books.filter(x=>Object.hasOwn(onlineId,x.id))){
    b.corroboration=b.source;
    b.source='https://basic.smartedu.cn/tchMaterial/detail?contentType=assets_document&contentId='+onlineId[b.id]+'&catalogType=tchMaterial&subCatalog=dzjc';
    b.note='目录（含册末 '+b.extra[0]+'）按人教社编著《英语（PEP）》分册 Contents 页核对；交叉链接为人教社配套音频。游戏活动与示例原创，不是电子课本。';
  }
  autumn.note+=' U3 课本目录为 Our animal friends；配套音频目录作 Amazing animals。';
  spring.note+=' 课本 U2/U3/U5 分别为 My words and actions、Tools and senses for learning、Old things；配套音频目录分别作 Expressing yourself、Learning better、Old toys。';
  spring.teachingSource='https://flts.bnu.edu.cn/index.php/node/17114';
  // Each station asks for a real-world decision; the index refers to this unit's item tray.
  const fieldwork = {
    '3a':[
      ['从第一次相遇到成为朋友：用问候、互报姓名和共同活动完成迎新。','一位陌生伙伴刚进门，还没有人和她说过话。先做哪一步？:0','伙伴已经问过好，但名牌上还是空的。下一步该做什么？:1','两人已经认识，桌上还有一张没画完的船图。用什么活动让两人合作？:2'],
      ['用家庭照片或画像介绍不同成员，从称呼辨认家庭关系。','主持人要录一段介绍妈妈的音轨，哪张人物卡应亮起？:0','介绍者说这位长辈是自己爸爸的爸爸，哪张卡可用？:1','两位是同一辈的男孩，其中一位介绍另一个为自己的哥哥。用哪张标签？:2'],
      ['从宠物问答到动物介绍：把外形、动作与观察到的动物联系起来。','展柜要标注一位有翅膀、在树枝间移动的小客人。挂哪张解说牌？:0','观察区只有一个水箱，牌子要说出里面的动物怎样移动。选哪张？:1','这位长耳朵小客人不用翅膀也不靠水，用后腿一蹦一蹦。选哪张？:2'],
      ['辨认身边的植物并为它们采取照料行动，把“需要什么”转化成分工。','你好！我的根长大了，旧容器太小，想搬个新家。该送什么？:1','盆已经放好，泥土很干，我还需要能盛水、慢慢洒下水的工具。选哪件？:2','照料完成，展台想展示植物开放的部分，而不是盛它的容器或工具。选什么？:0'],
      ['把颜色运用到真实物品和信息标识，区分问颜色和说颜色。','公园的路标掉了。找一件既能挂在杆上、又符合公园路线颜色的东西。:0','展板还缺一件漂在水面的东西，颜色和小船的描述相同。补什么？:1','海报的天空空着，请添上一个能给两艘船照亮的黄色图案。:2'],
      ['把数用于生活：区分年龄和数量，说清准备多少件物品。','两位客人都要放一片蛋糕，每人一个盘子。送哪张备货单？:0','另一桌四位儿童要喝水，每人需要一件可以盛饮料的用品。送哪份？:1','小蛋糕要插上六个亮点，不需要盘子或饮料用具。选哪张单？:2']
    ],
    '3b':[
      ['在第一次见面时问候、介绍来处，并把新朋友介绍给他人。','四位伙伴刚见面，胸前的身份信息空着。哪件物品能让别人知道他叫什么？:0','客人已经自我介绍完毕，希望用手指出自己的国家。给她什么？:1','客人要走了，大家想亲手写下一句话作为见面纪念。送什么？:2'],
      ['从介绍宠物外形，到表达与它相处时的感受。','展览需要标注猫身后随身体摆动的细长部分，选哪条特征？:0','听到“这只兔子听到声音，头顶的两只竖起来了”。该配哪条？:1','日记结尾写着 I smile，角落应贴一枚表示心情的图案。选哪枚？:2'],
      ['借学习用具、辨认感官信息；把观察结果记录到实验卡上。','请借我一种工具，让我在纸上画出一条尽可能笔直的线。送什么？:0','我的线画错了，要把铅笔痕迹去掉再画。哪样最有用？:1','记录台只差能在纸上留下可擦笔迹的物品。选什么？:2'],
      ['在点餐、分享食物的对话中表达个人选择，礼貌接受或拒绝。','我的午餐已有米和蛋，只缺一份水果。你能从托盘里给我哪样？:0','谢谢，我不需要再添食物了，只想要一杯喝的。请递什么？:1','我想加一份能剥壳的食物，不是喝的，也不是水果。选什么？:2'],
      ['询问玩具所在位置，从对旧物的描述过渡到整理、交换和再利用。','拉开书包拉链，手能伸进去才摸到积木。记录员该选哪个位置？:0','坐下时看不到小车，要弯腰往座位下面才看得到。写哪张寻物条？:1','小船就在写字的平面上，不用拉拉链，也不必弯腰。去哪里取？:2'],
      ['用数词报告数量、根据任务目标补足短缺，让“还要多少”与总数区分开。','工作台要做一打卡片，数到十一时又放入一张。贴哪张库存签？:0','三队来宾每队五人，每人要领一张。整批订单应写什么？:1','十五人的活动已备十二张，给补货员的追加单是什么？:2']
    ],
    '4a':[
      ['交流家务能力、观察家务分工，合作制定家庭任务表。','菜快上桌了，四个位置都没有盘子和杯子。请先做哪件事？:0','地毯上有积木和玩具车，柜子的收纳盒还空着。现在该做什么？:1','东西都收好了，但地板上有一片纸屑。值日员还要完成什么？:2'],
      ['介绍朋友，把外貌识别与能体现性格的具体行动区分开。','画师缺少发型说明；朋友说头发刚剪过，不过耳。选哪条？:0','画像上漏掉一件戴在眼前、能帮助看清字的物品。该添什么？:1','编辑问：“她主动给新同学分享书，适合放在哪一栏？”选哪张标签？:2'],
      ['用社区场所、相对位置和可以做的事向新来者介绍居住环境。','我不想买书，只想借一本回家读，然后归还。请带我去哪？:0','我出门前列了买面包的清单，不能去只借书的地方。应去哪里？:1','我们想在草地上做户外游戏，不想进入店铺或阅读室。去哪集合？:2'],
      ['谈论社区中的工作角色和服务，使用动作描写进行现场报道。','花池需要一个经常照料植物的人来看看生长情况。该找谁？:0','车辆停在路边，乘客要出发，需要能操纵这辆公共汽车的人。找谁？:1','散步道有一只空瓶子，今天志愿服务站安排了公园清洁任务。请派谁？:2'],
      ['播报天气，并根据不同时段和地点的天气选择活动与装备。','西码头要在太阳下画两小时，头顶没有树荫。带哪件？:0','东码头风大又下雨，行走时还要空出两只手拿画板。带什么？:1','山上清晨特别冷，队医让大家护住脖子。哪件最合适？:2'],
      ['从季节、冷暖变化出发选择衣物和活动，说明选择的理由。','预报低温且下雪。你在室外等车，不是短暂跑出门。哪件最合适？:0','凉爽秋日散步，厚冬装过热，又不适合单穿夏衫。选哪件？:1','炎热夏日的屋里已经很暖，不要夹克或大衣。行李中放哪件？:2']
    ],
    '4b':[
      ['提出并理解课堂请求，协商轮流发言、倾听与收纳等规则。','有人想提问，但台上的同学还在讲话。怎样示意老师而不打断？:0','现在轮到同桌朗读；你既不抢话也不玩玩具，应当怎样参与？:1','老师马上开始讲课，桌上还有玩具火车。先执行哪条？:2'],
      ['用许可问答理解家庭规则里的时间和条件，并表达自己的请求。','家人同意你玩之前，书桌上还留着一道未完成的作业。先做什么？:0','你已经完成作业，收拾时间还没到。哪一张是现在已经获得许可的活动？:1','晚饭要开了，棋子还铺在桌上。要为上菜腾地方，执行哪项？:2'],
      ['问钟点、核对一天中的学校活动，依据课程表安排校园行动。','校钟指向 8:30，合唱伙伴已在等你。去参加什么？:0','音乐课已经结束，伙伴提醒九点换上运动鞋。下一项是什么？:1','体育课在九点。再过一个小时，你会用到纸和画笔；找哪张时间卡？:2'],
      ['在购物对话中问价格、比较预算并确认想买的商品。','我只有十元，想遮太阳，不能买超过预算的款式。挑哪件？:0','我就是要标价十二元的展示帽，带来的钱刚好付清。取哪件？:1','我有八元，需要装下一本笔记本，买完还能剩两元。给我哪件？:2'],
      ['辨认近远处的农场动植物，把观察、数量和地点写进参观记录。','我们要去看长在泥土里的蔬菜，不是观察会游的或下蛋的动物。去哪？:0','导游第一站让大家数在水里游动的鸟。路线应到哪里？:1','告示写着“从屋后收鸡蛋”，请把收集篮送到哪里？:2'],
      ['把农场劳动与餐桌行动相连，合作备餐、礼貌递物并珍惜食物。','我们带着空篮子来到菜地，成熟的果实还挂在枝头。先做哪步？:0','番茄已经采回，表面还沾着泥土，不能直接放入盘中。接下来做什么？:1','食材都洗好并拌好了，客人坐在餐桌前。下一步做什么？:2']
    ]
  };
  for (const b of books.filter(x=>Object.hasOwn(fieldwork,x.id))) {
    b.units.forEach((unit,i)=>{
      const [anchor,...clues] = fieldwork[b.id][i];
      unit.anchor = anchor;
      unit.puzzle = clues.map(c=>{const k=c.lastIndexOf(':'); return [c.slice(0,k),Number(c.slice(k+1))];});
    });
  }
})();


