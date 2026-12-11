/* Word Atlas • Original activity scripts, arranged by PEP Grade 3A themes. */
'use strict';
const ISLANDS=[
{name:'招呼港',en:'Hello Harbour',unit:'交朋友',theme:'Making friends',mark:'旗',icon:'⛵',sky:'#c4e8e2',ink:'#28675f',color:'#4a9a85',desc:'在码头举起信号旗，把问候送给新伙伴。',words:[
 ['hello','你好','👋'],['friend','朋友','🤝'],['hand','手','🖐️'],['ear','耳朵','👂'],['eye','眼睛','👁️'],['mouth','嘴巴','👄'],['smile','微笑','😊'],['wave','挥手','🙋'],['listen','听','🎧']],
 routes:[
 ['初次见面','第一艘客船到了。用英语欢迎新朋友。','Hello! I am Pip.','Hello, Pip!','Good night!','Two apples.','Hello, my friend.','你好，我的朋友。'],
 ['信号小队','观察灯塔边的手势，找到发信的人。','Can you wave to me?','Yes! Hello!','It is red.','Four cats.','Wave your hand.','挥一挥你的手。'],
 ['微笑邮局','把装着问候的小信封送到码头。','How can we greet a friend?','We can smile.','I have a tree.','It is blue.','Listen to your friend.','听听朋友说什么。']],
 mini:[
 {title:'发出欢迎信号',hint:'依次听口令，点亮码头动作旗。',items:[['Wave your hand.','wave','挥挥手'],['Give a smile.','smile','微笑'],['Listen to Pip.','listen','听伙伴说']]},
 {title:'身体信号旗',hint:'找出指令里对应的身体部位。',items:[['Touch your ear.','ear','摸耳朵'],['Show your hand.','hand','伸出手'],['Point to your mouth.','mouth','指嘴巴']]},
 {title:'小小领航员',hint:'跟着三道指令帮船进港。',items:[['Point to your eye.','eye','指眼睛'],['Wave to the boat.','wave','挥手'],['Smile at a friend.','smile','对朋友笑']]}]},
{name:'相册湾',en:'Family Cove',unit:'不同的家庭',theme:'Different families',mark:'家',icon:'🏡',sky:'#f6d7b9',ink:'#9a5928',color:'#db9061',desc:'走进海湾照相馆，为到访的一家人排好相册。',words:[
 ['mother','妈妈','👩'],['father','爸爸','👨'],['sister','姐妹','👧'],['brother','兄弟','👦'],['grandmother','祖母或外祖母','👵'],['grandfather','祖父或外祖父','👴'],['family','家人；家庭','🏠'],['baby','婴儿','👶'],['cousin','堂（表）兄弟姐妹','🧒']],
 routes:[
 ['海边全家福','小米的相机洗出了三张没有标签的照片。','Who is this?','This is my mother.','It is green.','I see five.','This is my family.','这是我的家人。'],
 ['周末访客','祖辈来到海湾，准备一份相册礼物。','Is he your grandfather?','Yes, he is.','Yes, she is.','It is a bird.','I love my grandfather.','我爱我的爷爷（或外公）。'],
 ['新家的明信片','给每张明信片贴上正确的家庭标签。','Do you have a brother?','Yes, I do.','It is ten.','I like red.','My sister is here.','我的姐妹在这里。']],
 mini:[
 {title:'拼好第一册照片',hint:'看相册空位上的亲属称呼，为它选一张人物卡。',targets:['mother','brother','father']},
 {title:'认认长辈',hint:'听摄影师报出的称呼，帮访客找到照片。',targets:['grandmother','grandfather','sister']},
 {title:'海湾家庭树',hint:'帮小米贴好三个亲属标签。',targets:['cousin','baby','sister']}]},
{name:'足迹林',en:'Pawprint Woods',unit:'神奇的动物',theme:'Amazing animals',mark:'爪',icon:'🦊',sky:'#d3dec7',ink:'#497144',color:'#81a266',desc:'循着草丛里的脚印，为林中的动物做向导。',words:[
 ['cat','猫','🐱'],['dog','狗','🐶'],['bird','鸟','🐦'],['fish','鱼','🐟'],['panda','大熊猫','🐼'],['tiger','老虎','🐯'],['monkey','猴子','🐵'],['elephant','大象','🐘'],['rabbit','兔子','🐰']],
 routes:[
 ['林间小屋','森林观察站要给小动物准备落脚处。','What pet do you have?','I have a cat.','I have a pen.','It is two.','I see a little bird.','我看见一只小鸟。'],
 ['雨后足印','沿着湿漉漉的小路，找出足迹的主人。','Is it a tiger?','Yes, it is.','Five trees.','I am fine.','The panda eats bamboo.','大熊猫吃竹子。'],
 ['森林观察站','新的观察船到了，带它认识三位森林居民。','Which animal swings from branch to branch?','A monkey!','A blue boat!','My shoes!','The elephant has big ears.','大象有大耳朵。']],
 mini:[
 {title:'带动物去休息',hint:'根据英文线索，从草地上的三个邻居中找出它。',items:[['I say meow.','cat','我会喵喵叫'],['I swim in water.','fish','我在水里游'],['I say woof.','dog','我会汪汪叫']]},
 {title:'追踪神秘住客',hint:'辨认线索，连续找到三个住客。',items:[['I eat bamboo.','panda','我吃竹子'],['I have orange and black stripes.','tiger','我有橙黑色条纹'],['I have feathers.','bird','我有羽毛']]},
 {title:'夜间观察手册',hint:'读一读，给找到的朋友盖章。',items:[['I have a long trunk.','elephant','我有长鼻子'],['I hop and have long ears.','rabbit','我跳跃、耳朵长'],['I swing from branches.','monkey','我在树枝间荡来荡去']]}]},
{name:'种子坡',en:'Sprout Hill',unit:'身边的植物',theme:'Plants around us',mark:'芽',icon:'🌱',sky:'#d1e6c2',ink:'#46723d',color:'#8dbd72',desc:'打开工具箱，把空空的坡地种成一片小花园。',words:[
 ['seed','种子','🫘'],['water','水；浇水','💧'],['sun','太阳','☀️'],['tree','树','🌳'],['flower','花','🌷'],['grass','草','🌿'],['leaf','叶子','🍃'],['apple','苹果','🍎'],['orange','橙子','🍊']],
 routes:[
 ['第一颗种子','风吹来了种子，帮园丁种下第一盆花。','What does a seed need?','It needs water.','It needs a hat.','It needs a boat.','Water the little seed.','给这颗小种子浇水。'],
 ['叶子工作台','把观察到的植物材料放进正确的样本格。','What is green here?','The grass.','The red apple.','The orange pot.','Look at this leaf.','看这片叶子。'],
 ['果园午后','在果园按清单取样，装一份水果礼盒。','Which fruit is orange?','An orange.','A leaf.','A tree.','I like this apple.','我喜欢这个苹果。']],
 mini:[
 {title:'培育一盆新芽',hint:'按园丁日志使用三件物品，看看花盆如何变化。',items:[['Plant a seed.','seed','埋入种子'],['Give it water.','water','浇水'],['Move it into the sun.','sun','移到阳光下']]},
 {title:'组装植物标本',hint:'把工具篮里的植物放进观察台。',items:[['Find a leaf.','leaf','找一片叶子'],['Add a flower.','flower','加入一朵花'],['Find some grass.','grass','放入青草']]},
 {title:'果园收获清单',hint:'按日志逐项完成采集。',items:[['Find the apple.','apple','摘苹果'],['Pick an orange.','orange','摘橙子'],['Water the tree.','water','给树浇水']]}]},
{name:'彩虹礁',en:'Palette Reef',unit:'多彩的世界',theme:'The colourful world',mark:'彩',icon:'🎨',sky:'#edcfcb',ink:'#965163',color:'#d58c9c',desc:'调制颜料，让被海雾藏起的礁石重新有颜色。',words:[
 ['red','红色','🔴'],['yellow','黄色','🟡'],['blue','蓝色','🔵'],['green','绿色','🟢'],['orange','橙色','🟠'],['purple','紫色','🟣'],['black','黑色','⚫'],['white','白色','⚪'],['pink','粉色','🌸']],
 routes:[
 ['灯塔颜料铺','照着调色师的配方，为灯塔补上一抹橙色。','What colour is the lemon?','It is yellow.','It is pink.','It is black.','The boat is red.','这艘船是红色的。'],
 ['海绿色的浪','修补画板，用两种颜料调出绿色。','What colour is the grass?','It is green.','It is red.','It is purple.','Mix blue and yellow.','把蓝色和黄色混合。'],
 ['暮色画室','画室缺少紫色，为夜航的船染一面帆。','What colour are milk and snow?','They are white.','It is three.','It is a dog.','I like the pink shell.','我喜欢这枚粉色贝壳。']],
 mini:[
 {title:'调出 orange',hint:'按传统颜料配方，在颜料盘中选两种不同的颜色。',mix:['red','yellow','orange']},
 {title:'调出 green',hint:'在颜料盘里混合蓝色和另一种颜色。',mix:['blue','yellow','green']},
 {title:'调出 purple',hint:'混合两种颜料，为夜航的船染帆。',mix:['red','blue','purple']}]},
{name:'数星埠',en:'Counting Quay',unit:'有用的数字',theme:'Useful numbers',mark:'数',icon:'⭐',sky:'#d1dced',ink:'#45668b',color:'#84a4c9',desc:'核对装船清单，让每只篮子都装上恰好的星星。',words:[
 ['one','一','1️⃣'],['two','二','2️⃣'],['three','三','3️⃣'],['four','四','4️⃣'],['five','五','5️⃣'],['six','六','6️⃣'],['seven','七','7️⃣'],['eight','八','8️⃣'],['nine','九','9️⃣'],['ten','十','🔟']],
 routes:[
 ['星星小摊','第一份订单到了，数一数星星再装船。','How many stars? ★ ★ ★','Three.','Seven.','Ten.','I have three stars.','我有三颗星星。'],
 ['码头装箱','商船需要两只不同数量的星星篮。','What comes after five?','Six.','Four.','Two.','Count the little stars.','数一数这些小星星。'],
 ['十颗星的夜航','最后一班船准备启航，核对夜航订单。','How many fingers on two hands?','Ten.','Five.','Six.','We can count to ten.','我们能数到十。']],
 mini:[
 {title:'完成小摊订单',hint:'用加减按钮装星；每篮的实物数量都要与英文订单一致。',nums:[2,3]},
 {title:'给商船备货',hint:'按两张订单分别装篮，数量正确后盖章。',nums:[4,6]},
 {title:'夜航星星篮',hint:'用星星装满两张指定数量的清单。',nums:[8,10]}]}
];
const BUILDINGS=[
 ['帐篷','⛺','探险营地',3],['小树','🌳','海边树荫',3],['花坛','🌷','彩色花圃',4],
 ['灯塔','🗼','导航灯塔',5],['风车','🌬️','微风磨坊',5],['果园','🍊','橙香果园',5],
 ['小屋','🏡','海岸小屋',6],['观察站','🔭','观星小站',6],['喷泉','⛲','海湾喷泉',7]
];
