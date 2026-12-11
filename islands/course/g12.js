/* 原创低龄课程包。只采用目录/主题作为索引；故事、练习、图卡、作品范例均为本项目创编。 */
(() => {
  'use strict';
  const series='人教版英语（PEP）预备级 · 地方选用';
  const publisher='https://www.pep.com.cn/xw/zt/hd/12/xjcjs/xx/202409/t20240920_1995564.html';
  const rows=s=>s.split('；').map(r=>r.split('|'));
  const fields=s=>s.split('|');
  function unit(name,zh,anchor,goal,scene,speakers,dialog,questions,read,rc,build,mission,model,kind,cards,clues,gloss){
    const who=fields(speakers);
    return {name,zh,anchor,goal,scene,
      lines:rows(dialog).map(([en,ch],i)=>[who[i%2],en,ch]),
      choices:rows(questions),read,check:fields(rc),build:fields(build),mission,model,kind,
      words:rows(gloss),items:rows(cards),puzzle:rows(clues).map(([prompt,index])=>[prompt,Number(index)])};
  }
  function book(id,grade,term,url,other,note,revision,units){
    return {id,grade,term,edition:series,source:url,publisher,corroboration:other,note,extra:[revision],units};
  }
  const books=[];
  books.push(book('1a',1,'上册','https://yy.suyang123.com/xiaoxue/yinianji/rjbp_shangce.html',
    'https://www.51jiaoxi.com/yy/tb_b3002831/',
    '预备级一年级上册：本册单元名、顺序用点读目录与第二个分册索引交叉核对；复习名取自点读目录。出版社的系列说明不是本册电子书。','Revision A robot show',[
    unit('Hello!','见面与告别','见面、报名字和告别 → 在渡口轮换当迎宾员和乘客。','按见面或告别的时机选用问候，并介绍自己的名字。','晨雾散开，第一艘纸船靠岸。你要让新乘客认出渡口接应的人。','诺诺|阿桥',
      "Good morning! I'm Nono.|早上好！我是诺诺。；Hello, Nono! I'm Qiao.|你好，诺诺！我是阿桥。；My boat is here. Goodbye, Qiao!|我的船到了。再见，阿桥！；Bye, Nono!|再见，诺诺！",
      "你刚见到第一次上岛的乘客，先说哪一句？|Hello!|Goodbye!|Good night!|刚见面先问好，再见和晚安都不是这次见面的开场。；渡船开走了，你向岸上的人挥手说什么？|Bye, Qiao!|I'm Qiao.|Good morning!|挥手离开是告别，不是在介绍自己或刚刚见面。",
      "Hello! I'm Pip. This is my boat. Bye!","哪句能做小船主人的姓名标签？|I'm Pip.|I'm Qiao.|I'm Nono.|小船主人先说了自己的名字 Pip。",
      "Hello, I'm Pip.|初次见面，向伙伴介绍叫 Pip 的自己。","画两格渡口小剧场，第一格站在伙伴面前问好，第二格登船后告别；配音或用手偶演出来。","Hello! I'm Pip. Bye, Nono!",
      'order','Good morning!|早晨问候；I\'m Pip.|自报姓名；Goodbye!|道别','太阳刚升起，你在渡口迎接邻居，把哪块牌子举高？|0；乘客指着你的空白名牌，帮它选一行自我介绍。|1；船离开岸边，把哪块牌子转向码头？|2','hello|你好；name|名字；goodbye|再见；morning|早晨'),
    unit('My first class','第一次上课','听懂打开书、展示文具等课堂指令 → 指挥纸偶完成上课准备。','听懂起立、坐下和打开书等指令，轮流向纸偶发出指令。','贝壳教室的纸偶今天第一天上课；它会看错动作，要由你来当小老师。','周老师|纸偶',
      "Stand up, please.|请起立。；Hello, Ms Zhou!|您好，周老师！；Now sit down, please.|现在请坐下。；OK. I'm ready!|好。我准备好了！",
      "纸偶坐着看不见窗外的鸟。请它站起来看，应说什么？|Stand up, please.|Sit down, please.|Open your book, please.|stand up 是从坐着变成站着。；上课了，老师请站着的纸偶回到座位。你传哪句话？|Sit down, please.|Stand up, please.|Close your book, please.|回到座位并坐下要用 sit down。",
      "Pip is in class. He sits down. He opens a book.","坐下之后，Pip 做了什么？|He opens a book.|He stands up.|He closes a book.|最后一句中的 opens 表示打开。",
      "Open your book, please.|请伙伴翻开书准备看图。","用一个折纸人、铅笔和小书排练课堂指令：让纸偶打开书、展示铅笔。你发两条不同指令，第二遍交换角色。","Open your book, please. Show me your pencil, please.",
      'order','Stand up.|站起来；Sit down.|坐下来；Open your book.|打开书','纸偶坐得太低，看不到黑板上的船。挑一条让它站起来的指令。|0；纸偶还站着，要开始坐好听课了，挑哪一条？|1；小书合着，选一张让纸偶看到书里插图的卡。|2','stand up|起立；sit down|坐下；open|打开；book|书'),
    unit('Look, listen and learn','看、听、学','区分看、听、说等学习动作 → 给声音探险队选择观察方式。','能听懂学习动作，按线索指示伙伴先看、再听或开口说。','雾灯塔正在播放神秘的叫声。观察员和声音员要合作判断窗外的客人是谁。','小禾|波波',
      "Look at the window.|看看窗户。；I see a bird!|我看见一只鸟！；Listen to the bird.|听听这只鸟。；Tweet, tweet!|啾啾，啾啾！",
      "塔上的灯一闪一闪，提醒伙伴用哪句话？|Look at the light.|Listen to the bell.|Say hello.|闪光是用眼睛看的，look 是看。；看不见雾里的铃铛，想让伙伴听声音，应说什么？|Listen to the bell.|Look at the bell.|Draw a bell.|看不清时听声音可以辨认铃铛，用 listen。",
      "Look at the box. Listen! Meow! A cat is in the box.","哪条线索帮你在打开箱子之前认出猫？|Meow!|Tweet!|Woof!|箱子里传来猫的叫声 Meow!",
      "Listen to the bird.|邀请伙伴听听鸟的声音。","做三张侦察指令卡：眼睛、耳朵、嘴巴各画一张。让搭档按你的英文指令举卡并做动作。","Look at the box. Listen to the bird. Say hello!",
      'sort','Look.|用眼睛看；Listen.|用耳朵听；Say hello.|开口问好','旗杆上出现一个图案，需要看清它。把什么动作卡交给观察员？|0；雾里传来声音，给声音员什么指令？|1；客人从雾里走来了，要开口欢迎它，选哪张？|2','look|看；listen|听；say|说；learn|学习'),
    unit('Ready for school','准备去上学','用 This is my ... 展示上学用品 → 整理随身物品并做一次出门前的展示。','能用完整短句介绍自己的学习与生活用品，听清同伴已带了什么、还缺什么。','小海狸要搭渡船去上课。船长看着出发单，请每位乘客拿出自己带的东西，一件一件说。','米米|阿桥',
      "This is my bag, Qiao.|阿桥，这是我的书包。；And your bottle, Mimi?|米米，那你的水瓶呢？；Here! This is my blue bottle.|在这里！这是我的蓝色水瓶。；Great. You're ready for school!|好极了。你准备好去上学了！",
      "轮到你给大家展示自己的水瓶，该说什么？|This is my bottle.|This is my book.|This is my cap.|要拿出自己的物品介绍，水瓶是 bottle。；天气晴朗，伙伴举起自己的帽子说 This is my cap. 他在做什么？|介绍自己的帽子。|向别人借一支铅笔。|请别人递来一本书。|This is my ... 是介绍自己的物品，不是在索取别人的东西。",
      "My book is in my bag. My cap is on my head. Oh! My bottle is on the desk.","什么东西还在桌上，需要带走？|My bottle.|My book.|My cap.|书在包里，帽子戴着，最后才发现水瓶留在了桌上。",
      "This is my blue bottle.|举起自己的蓝色水瓶，介绍给船长听。","画三个小口袋，每袋画一件上学用品。听到一种用途就从对应口袋取出图卡，再用 This is my ... 给主人配音。","This is my cap. This is my blue bottle. I'm ready!",
      'pack','a pencil|一支铅笔；a bottle|一个水瓶；a cap|一顶帽子','出发单上说要在名牌写下船号。选一件能写字的用品。|0；到学校会口渴，船长提醒你带上装水的东西。选哪个？|1；甲板上日光强，找出能戴在头上遮阳的东西。|2','pencil|铅笔；bottle|水瓶；cap|帽子；bag|书包'),
    unit('People around me','身边的人','介绍身边人的身份 → 给来访者介绍教室和家庭里的伙伴。','用 This is my ... 介绍一位熟悉的人，并向被介绍的人问好。','岛上办开放日；门口三个人在等你，你领新同学认识他们。','诺诺|小禾',
      "This is my teacher, Ms Lin.|这是我的老师，林老师。；Hello, Ms Lin!|您好，林老师！；And this is my friend, Mo.|这是我的朋友默默。；Hi, Mo!|你好，默默！",
      "你把自己的老师介绍给来访者，先说什么？|This is my teacher.|This is my sister.|This is my friend.|是在介绍身份，老师是 teacher。；朋友向你介绍了 Mo。哪句话是在直接跟 Mo 打招呼？|Hi, Mo!|This is Mo.|Bye, Ms Lin!|Hi 后接名字，是直接向那个人问好。",
      "This is my friend, Jo. This is my sister, May. Hello, May!","Jo 和介绍人是什么关系？|A friend.|A sister.|A teacher.|第一句话明确说 Jo 是朋友，May 才是姐妹。",
      "This is my friend.|把自己的朋友介绍给来岛做客的人。","画三张人物徽章（可以全部用虚构角色）。选两张介绍不同身份，换伙伴后把你听到的人物卡交给对方。","This is my friend, Jo. This is my teacher, Ms Lin.",
      'profile','my friend|我的朋友；my teacher|我的老师；my sister|我的姐妹','你要把一起玩纸船的好朋友介绍给新生，把什么名签交给他？|0；今天带全班上英语课的人站在讲台边，给她哪张身份牌？|1；合影里的人与你是姐妹，照片下贴哪张英文名签？|2','friend|朋友；teacher|老师；sister|姐妹；my|我的')
  ]));
  books.push(book('1b',1,'下册','https://zy.21cnjy.com/21902836','https://www.51jiaoxi.com/yy/tb_b3002919/',
    '据公开转载教材的 Contents 表核对单元、交际结构和项目方向，另以分册索引交叉核对。游戏不复刻原书课文、人物图或课件。','Revision We are great!',[
    unit('Nice boys and girls','有礼貌的小伙伴','根据场合致歉、致谢或请求 → 给邮局配上说得合时宜的礼貌语。','能在失手碰掉东西、得到帮助等不同情境中选对礼貌表达。','邮局柜台上堆着新明信片；你不小心碰掉一张，旁边的人弯腰帮忙捡起。','邮递员默默|小禾',
      "Oh! Your card! I'm sorry.|哎呀！你的卡片！对不起。；It's OK. Here, Mo.|没关系。给你，默默。；Thank you, He!|谢谢你，小禾！；You're welcome.|不客气。",
      "你不小心弄掉伙伴的卡片，该先说什么？|I'm sorry.|You're welcome.|Good morning.|因为自己的失误给别人带来不便，先用 sorry 道歉。；伙伴对你说 Thank you. 你想回应这声感谢，应该说什么？|You're welcome.|I'm sorry.|Excuse me.|对方向你道谢，回答 You're welcome. 表示不客气。",
      "My card is on the floor. Jo picks it up. I say, “Thank you, Jo!”","谁帮忙捡起了卡片？|Jo.|Mo.|Pip.|第二句的主语 Jo 就是弯腰捡卡片的人。",
      "Thank you, Jo.|向帮你捡卡片的 Jo 道谢。","设计三张表情邮票：表示道谢、道歉、礼貌请求。抽一张，和伙伴演一个不用写字的小场景。","Excuse me. A card, please. Thank you!",
      'gallery',"I'm sorry.|我很抱歉；Thank you.|谢谢你；Excuse me.|打扰一下",'你踩到了别人的信封。把哪枚邮票贴在道歉卡上？|0；邻居帮你捡起邮票。你想送他一张感谢卡，用哪枚？|1；你还没有开口，要礼貌地请柜台的人注意你。先举哪张？|2','sorry|抱歉；please|请；thank you|谢谢；welcome|受欢迎的'),
    unit('Wash, brush, clean!','洗洗刷刷','表达个人清洁习惯 → 给晨间洗漱台配动作提示。','能把洗脸、洗手和刷牙分别说清楚，描述自己的日常动作。','营地的洗漱牌被水冲到了地面；每个水台缺一张动作牌，你来重新布置。','米米|默默',
      "Look at my hands!|看我的手！；Oh, mud! Wash your hands.|呀，有泥！洗洗手吧。；My hands are clean now.|现在我的手干净了。；Great! Time for breakfast.|真好！该吃早饭了。",
      "镜子里你的脸上有泥点。你准备做什么？|I wash my face.|I brush my teeth.|I wash my hands.|镜子里的泥在脸上，face 是脸。；伙伴拿起牙刷，会怎么描述自己的动作？|I brush my teeth.|I wash my face.|I wash my feet.|牙刷是用来刷牙的，teeth 指牙齿。",
      "I wash my hands. I wash my face. Now I brush my teeth.","这个孩子最后做了什么？|Brushes teeth.|Washes hands.|Washes face.|短文最后用 Now 引出刷牙的动作。",
      "I wash my hands.|用第一人称说出自己洗手的动作。","用纸或空中比画制作晨间动作带。选两张，先做动作让人猜，再用 I ... 给动作配音。","I wash my face. I brush my teeth.",
      'order','Wash your hands.|洗手；Brush your teeth.|刷牙；Wash your face.|洗脸','手指刚捏过泥巴，要吃点心了。水台前立哪块动作牌？|0；桌上放了牙刷和杯子。镜子旁贴哪张？|1；鼻尖和脸颊有颜料，该提醒洗哪里？|2','wash|洗；brush|刷；face|脸；hands|双手；teeth|牙齿'),
    unit('Eat well','选一份喜欢的午餐','用喜欢和不喜欢说明饮食偏好 → 按口头订单组一份餐盘。','能从 I like / I don’t like 中听出肯定和否定，给伙伴挑合适的食物。','午餐船只有三种餐牌，点餐员只收语音或指卡订单；给客人配餐时留意他说的“不”。','阿桥|米米',
      "Rice or noodles, Mimi?|米米，要米饭还是面条？；I like noodles. I don't like rice.|我喜欢面条。我不喜欢米饭。；Tomatoes too?|也要番茄吗？；Yes, please. Thank you!|是的，请给我一些。谢谢！",
      "客人说 I don't like rice. I like noodles. 哪一碗合适？|Noodles.|Rice.|Rice and noodles.|don't like 表达不喜欢，所以要排除带米饭的选项。；想告诉搭档自己同时喜欢米饭和番茄，选哪句？|I like rice and tomatoes.|I don't like rice.|I don't like tomatoes.|用 and 把两种喜欢的食物连起来。",
      "I like rice. I like fish too. I don't like bananas.","这个孩子不想把什么放进自己的餐盘？|Bananas.|Fish.|Rice.|前两样是喜欢的，最后用 don't like 说不喜欢香蕉。",
      "I like rice and fish.|告诉点餐员你喜欢米饭和鱼。","剪画一只午餐盘，给自己挑两种食物。轮流当客人和厨师，厨师要先听完肯定和否定再摆图卡。","I like noodles and fish. I don't like rice.",
      'pack','rice|米饭；noodles|面条；tomatoes|番茄','客人喜欢米饭，不要面条。哪张主食卡上船？|0；第二份订单要长长的面条，不要米饭。换哪张卡？|1；客人想加红色的番茄，选哪张配菜卡？|2','rice|米饭；noodles|面条；fish|鱼；tomatoes|番茄'),
    unit('My pet','宠物小档案','询问动物喜好并作肯定或否定回答 → 采访伙伴，为班级纸宠物造名牌。','能用 Do you like ...? 询问，依据 Yes, I do / No, I don’t 区分两人的选择。','布偶工坊打算做一只全班喜欢的纸宠物。先采访值日生，再把名字别到票数最高的布偶身上。','小禾|诺诺',
      "Do you like cats, Nono?|诺诺，你喜欢猫吗？；No, I don't. I like rabbits.|不，我不喜欢猫。我喜欢兔子。；I like rabbits too! A rabbit for our class?|我也喜欢兔子！我们班选兔子好吗？；Yes! Its name is Bean.|好！它叫豆豆。",
      "你第一次采访同伴，想知道她喜不喜欢鸟。问哪句？|Do you like birds?|I like birds.|It's a bird.|Do you like ...? 是问别人的喜好，不是汇报自己的。；伙伴问 Do you like cats? 你想说自己不喜欢猫。选哪句？|No, I don't.|Yes, I do.|It's a cat.|对以 Do 开头的问题，用 No, I don't. 表示否定。",
      "My pet is a fish. Its name is Dot. My friend likes Dot too.","Dot 的名牌应挂在哪只纸宠物旁？|The fish.|The rabbit.|The cat.|第一句是物种，第二句给它取名 Dot。",
      "Do you like rabbits?|采访朋友：你喜欢兔子吗？","给一只虚构的班级宠物画名牌，给它取名，再问两位伙伴是否喜欢它。点头摇头后可以试着用英语回答。","This is Dot. Dot is a fish. Do you like fish?",
      'profile','a rabbit|一只兔子；a fish|一条鱼；a cat|一只猫','第一位客人要给长耳朵的兔子取名 Bean。把名签别给谁？|0；Dot 住在水里，有鳍，没有腿。它的名签别给谁？|1；最后一张画的是会喵喵叫的动物，选哪张档案卡？|2','pet|宠物；rabbit|兔子；bird|鸟；cat|猫；fish|鱼'),
    unit('Everyone is special!','每个伙伴都有拿手好戏','用 can 交流本领 → 给表演团分配与本领相符的角色。','能用 I can ... 介绍本领，听懂 Can you ...? 并选择肯定或否定答句。','布偶剧团招募水面、天空和跑道上的演员；这里不比谁最强，每个角色都需要自己的本领。','小鸟|小鱼',
      "I can fly. Can you fly?|我会飞。你会飞吗？；No, I can't. I can swim.|不，我不会飞。我会游泳。；Great! You can swim in our show.|太好了！你可以在我们的表演中游泳。；And you can fly!|你可以在表演中飞！",
      "纸鱼不能飞，但会游泳。别人问 Can you fly? 它怎样如实回答？|No, I can't.|Yes, I can.|I can fly.|问题问的是飞，不是游泳。；你想报名跑步角色，哪句话最清楚？|I can run.|Can you run?|I can't run.|报名要说明你自己的本领，I can run. 是肯定陈述。",
      "Pip can run. May can swim. I can sing. We have a show!","谁可以演水中游泳的角色？|May.|Pip.|The singer.|May 的本领是 swim。不同本领能组成一台节目。",
      "I can swim.|用一句话说明你扮演的布偶会游泳。","设计一张演员通行证：画或指一项本领。伙伴用 Can you ...? 面试，你替角色回答并组成不同本领的小队。","Can you sing? Yes, I can. I can sing!",
      'gallery','swim|游泳；fly|飞；run|跑','第一幕的纸鱼游过水池，给它配哪个动作？|0；第二幕的纸鸟从树枝飞向云朵，给它什么本领卡？|1；最后纸兔沿跑道飞奔，把哪张卡送到跑道？|2','can|会；swim|游泳；fly|飞；run|跑；sing|唱歌')
  ]));
  books.push(book('2a',2,'上册','https://www.ai2book.com/diandu/book/45821','https://www.megbook.com.hk/mall/detail.jsp?proID=4082070',
    '据点读版目录及附录常用表达核对，并以独立教辅目录复核复习模块。本册作品和语料是围绕主题的原创设计。','Revision Happy time!',[
    unit('Fun numbers and letters','数字与字母寻宝','分辨数字、字母和数量 → 报出看见的线索并拼出船票编号。','能区分编码中的字母与数字，用 I see ... 报出观察到的符号或物件数量。','档案室的三扇柜门写着相近的编号。查票员只读线索，不让你碰运气试锁。','查票员|小禾',
      "Look at this ticket. What do you see?|看这张票，你看见了什么？；I see a B.|我看见一个字母 B。；And the number?|还有什么数字？；Three! My ticket is B3.|三！我的票号是 B3。",
      "票面写着 B3，检查员只问字母，应该怎么答？|I see a B.|I see a three.|I see a D.|B 是字母，3 是数字，D 不在这张票上。；有四条小船排在一起，你要汇报数量。说什么？|I see four boats.|I see a four.|I see a B.|four boats 说的是四条船，不是写下来的数字 4。",
      "A2 is on a blue boat. B2 is on a red boat. My boat is red.","读出你那条红船的编号。|B2.|A2.|B3.|第二句把红船与 B2 相连。两张票数字相同，只看数字会走错。",
      "I see three boats.|报告你数到了三条船。","在纸上画三张含字母和数字的不同船票，口头读出其中一张的两条线索，让检票人找到完全匹配的票。","I see a B. I see a two. My ticket is B2.",
      'route','A2|A 区 2 号；B2|B 区 2 号；B3|B 区 3 号','乘客说自己在 B 区，号码是 three，给他通往哪扇门的票？|2；下一位的数字一样是 2，但她点名 A 区，选哪张票？|0；最后一位说 B 和 two，指哪一个柜门？|1','number|数字；letter|字母；two|二；three|三；four|四'),
    unit('A great picture','一起画一幅画','描述物件的颜色并提出绘画建议 → 为画室补齐限定配色的展画。','能说出“物件是什么颜色”，并用 Let’s draw ... 发起共同创作。','港口画室收到一幅没上完色的画。主画师看得到订单，你掌管颜料，两人要合作完成。','画师|调色师',
      "Let's draw a boat.|我们画一条船吧。；A blue boat?|一条蓝船吗？；Yes! And let's draw a red sun.|对！再画一个红太阳吧。；Look! The sun is red now.|瞧！太阳现在是红色的。",
      "画师问 What colour is the boat? 船身是蓝色。怎么答？|It's blue.|It's a boat.|Let's draw.|问的是颜色，不是物品名称或下一步动作。；你想邀请同伴和你画一片绿色的叶子，应该说什么？|Let's draw a green leaf.|The leaf is green.|I see a green leaf.|只有 Let's draw ... 是发出共同绘画的邀请。",
      "We draw a red boat and a blue fish. The fish is under the boat. What a picture!","展画中船下的动物是什么颜色？|Blue.|Red.|Green.|船下的是鱼，第一句说鱼是蓝色。",
      "Let's draw a blue fish.|邀请同伴一起画一条蓝色的鱼。","给岛上画廊做双人拼画。先用英语商量画什么颜色的东西，再各画一半。合起来时用一句话介绍成品。","Let's draw a yellow boat. Look! The boat is yellow.",
      'gallery','a blue boat|一条蓝船；a red sun|一个红太阳；a green leaf|一片绿叶','订单要求画面上方是一轮红色的太阳。把哪个图样贴到天空？|1；一艘蓝色小船要入港，水面上放哪个图样？|0；树枝上少了一片春天的绿叶，补上哪个？|2','red|红色；blue|蓝色；green|绿色；yellow|黄色；draw|画'),
    unit('Helpful hands','帮忙小分队','用 can 询问和表达帮忙的本领 → 依任务需要给值日员分工。','能问别人能否帮忙，也能用 I can ... 认领一项做得到的小事。','风过客厅，地上有纸屑，桌上有水，小狗也到饭点了。值日小队要领不同的任务。','米米|阿桥',
      "Can you sweep the floor, Qiao?|阿桥，你能扫地吗？；Yes, I can. I have a broom.|能。我有一把扫帚。；I can feed the dog.|我能喂狗。；Good! Let's help together.|好！我们一起帮忙吧。",
      "你只有一把扫帚，地上有纸屑。能认领哪项工作？|I can sweep the floor.|I can feed the dog.|I can wash the cups.|扫帚对应扫地，线索是地上的纸屑。；要问伙伴能不能喂狗，哪句话是在提问而不是自我介绍？|Can you feed the dog?|I can feed the dog.|I feed the dog.|用 Can you ...? 问对方是否能做这件事。",
      "Lin can feed the dog. Mo can sweep the floor. I can clean the table. We all help.","桌面还没擦，短文里谁会来做？|The speaker.|Lin.|Mo.|I can clean the table. 中的 I 指说话的人自己。",
      "Can you feed the dog?|礼貌询问同伴能否负责喂狗。","画三张值日牌，让搭档当队长提问。每个队员认领一项不同的事，把头像或画的符号贴在岗位旁。","Can you sweep the floor? Yes, I can. I can help.",
      'sort','feed the dog|喂狗；sweep the floor|扫地；clean the table|擦桌子','饮料洒在桌面上，要给拿着抹布的人哪张值日牌？|2；小狗的食盆空了，把哪件工作分给照看它的人？|0；地上落了纸屑，给拿着扫帚的人哪张值日牌？|1','sweep|扫；floor|地面；feed|喂；table|桌子；help|帮忙'),
    unit("I'm happy!",'我的心情气象站','表达与辨认感受 → 根据伙伴自己的话登记心情，不凭表情武断猜测。','会用 I’m ... 描述自己当下的感受，并区分开心、难过、疲倦。','风铃小站的心情板还空着。不要替别人猜心情，先听伙伴怎么说，再帮他放上卡片。','站长|默默',
      "How do you feel, Mo?|默默，你感觉怎么样？；I'm tired. I want to sit down.|我累了。我想坐下。；Here is a chair.|这里有一把椅子。；Thank you. I feel better now.|谢谢。我现在感觉好些了。",
      "伙伴说 I'm sad. My picture is lost. 记录哪一种感受？|Sad.|Happy.|Tired.|伙伴明确说 sad，说明丢了画让他难过。；你很开心，想登记的是你自己的心情。说哪句？|I'm happy.|Are you happy?|She's happy.|I 表示自己，问题和描述她的句子都不是在登记自己的感受。",
      "May is sad. Her kite is in a tree. Mo helps her get it back. Now May is happy.","风筝拿回来以后，May 的心情变成怎样？|Happy.|Sad.|Tired.|第一句是原先的心情，最后一句的 Now 是拿回来以后的状态。",
      "I'm tired now.|刚走到休息站，用一句话说自己现在累了。","做一张可翻面的心情窗。用虚构角色也可以：前后各选一种感觉，翻面时口头说明发生了什么变化。","I'm sad. My hat is gone. Look, my hat! Now I'm happy.",
      'profile',"I'm happy.|我很开心；I'm sad.|我很难过；I'm tired.|我累了",'伙伴明确说自己跑累了，想休息。登记哪种状态？|2；她找到了自己的宝贝，还说自己现在很开心。把指针拨向哪张？|0；他说比赛取消让他有点难过。替他把哪块卡挂上？|1','happy|高兴的；sad|难过的；tired|累的；feel|感觉'),
    unit('Work time','收好玩具开始做事','描述玩具及其颜色，收拾东西专心做事 → 给共享桌挑对收纳盒。','能根据物品与颜色准确找到东西，并用 I put away ... 说明自己的整理行动。','制作工坊马上要开工。上一批小船员把玩具落在桌上，要让工匠能把大画纸摊开。','工匠|诺诺',
      "Is this red car yours?|这辆红色的小汽车是你的吗？；Yes. I have a red car.|是的。我有一辆红色的小汽车。；Work time, Nono.|诺诺，该做事了。；OK. I put away my car.|好。我把我的小汽车收起来。",
      "桌上有蓝球、蓝车和红球，伙伴说 I have a blue ball. 你递哪件？|The blue ball.|The blue car.|The red ball.|要同时匹配 blue 和 ball，只有蓝球符合。；准备专心工作，玩偶还在图纸上。下一步怎么说？|I put away my doll.|I play with my doll.|I draw a doll.|put away 是收好，让桌面腾出位置。",
      "I put my doll in the box. My ball is under the chair. I pick up the ball too. Now I can work.","最初在椅子下面的是什么？|A ball.|A box.|A doll.|玩偶放在盒子里，球才在椅子下。",
      "I put away my ball.|告诉队长你把球收好了。","布置一个工作前后的桌面。先摆两张玩具卡，报出颜色和名称，再真的把卡收进纸盒，给整理动作配音。","I have a blue ball. I put away my ball. Now I can work.",
      'pack','a red car|一辆红色小汽车；a blue ball|一个蓝球；a yellow doll|一个黄色玩偶','盒上写着 blue，圆圆的球应该先收哪一件？|1；下一格是给四个轮子的红色玩具留的，放哪个？|0；最后一个座位留给穿黄色衣服的玩偶，放哪张？|2','toy|玩具；car|小汽车；doll|玩偶；ball|球；put away|收好')
  ]));
  books.push(book('2b',2,'下册','https://zy.21cnjy.com/21902809','https://www.51jiaoxi.com/yy/tb_b3002920/',
    '据公开转载教材的 Contents 表核对单元、结构、字母和项目。分册索引另行复核。教材主题是路径，游戏中的地点、角色和台词另行创编。','Revision Summer camp',[
    unit('Put on my coat!','随天气穿衣','把冷热和穿上、脱下连起来 → 给旅行者制定出门与进屋的穿衣提示。','能听懂天气冷热，区别 put on 与 take off，同一件衣服也能随情境调整。','温室花园门里暖、门外冷。衣帽管理员不能只发一件衣服，还得提醒旅客什么时候穿、什么时候脱。','花匠|米米',
      "It's cold outside, Mimi.|米米，外面冷。；I put on my coat.|我穿上外套。；Now we're in the greenhouse. It's hot here.|现在我们在温室里了。这里热。；I take off my coat.|我脱下外套。",
      "走进温暖的玻璃房，穿着厚外套很热。你会说什么？|I take off my coat.|I put on my coat.|I put on my sweater.|take off 是脱下，才能解决穿厚外套太热的问题。；你正要出门，外面很冷。怎么提醒只穿一件薄衣服的朋友？|Put on your coat.|Take off your coat.|Take off your sweater.|给别人提示可以用 Put on your coat.，让他穿上外套。",
      "It is cold by the lake. Jo puts on her sweater. At home it is hot. She takes off her sweater.","Jo 在哪里脱下了毛衣？|At home.|By the lake.|On a boat.|短文先说湖边冷，再说家里热，脱毛衣在家里发生。",
      "I take off my coat.|从寒冷的室外进了暖房，描述你脱外套的动作。","做一张可以折叠的穿衣指南：一面画天冷出门，一面画进入暖房。用同一件纸外套演示相反动作。","It's cold. I put on my coat. It's hot. I take off my coat.",
      'pack','Put on your coat.|穿上外套；Take off your coat.|脱下外套；Put on your T-shirt.|穿上 T 恤','玻璃门里热，伙伴已经穿着厚外套发热了。给他哪张提示？|1；凉风从室外吹来，伙伴手里拿着外套，要带他出门。先给哪张？|0；夏装架只有一件还没穿上的 T 恤，帮纸娃娃选匹配的穿衣动作。|2','coat|外套；sweater|毛衣；T-shirt|T 恤；put on|穿上；take off|脱下'),
    unit('Play safely','安全游乐场','用 Don’t ... 制作具体的安全提醒 → 在园区正确地点布置标识。','会将 push、climb 等动作与具体风险情境匹配，用 Don’t ... 给出明确提醒。','园区开放前，入口排队处、花架和安静角都少了告示。把告示放对地方，朋友们就看得懂。','管理员|小禾',
      "Look at the line. Don't push.|看看队伍。不要推挤。；OK. I can wait.|好的。我可以等。；And don't climb the fence.|还有，不要爬围栏。；Let's use the gate.|我们走门吧。",
      "队友想翻过围栏抄近路，你最该提醒什么？|Don't climb the fence.|Don't shout.|Don't open your book.|要直接指出眼前的问题：climb the fence 是攀爬围栏。；队伍后面有人推前面的人。哪块牌子贴在这里最有用？|Don't push.|Don't jump.|Don't climb.|push 是推，正好对应排队时的问题。",
      "There is a blue gate. The sign says, “Don't push.” Tim waits. Then he walks in.","Tim 看到提示后是怎么进门的？|He waits and walks in.|He pushes in.|He climbs over the gate.|waits 表示等待，随后他步行进门，没有推别人。",
      "Don't push, please.|向排队的伙伴提出不要推挤的提醒。","画两块标识，一块放在队伍边，一块放在围栏边。伙伴改变地点时，你要换一条正确而具体的英文提醒。","Don't push. Please wait. Don't climb. Use the gate.",
      'notice',"Don't push.|不要推挤；Don't climb.|不要攀爬；Don't shout.|不要大喊",'大家排队上车，有人伸手推前面的伙伴。贴哪块牌子？|0；读书角需要轻声，门口贴哪块牌子？|2；花架不是梯子，管理员要提醒孩子别往上爬。选哪块？|1','push|推；climb|爬；shout|大声喊；jump|跳；wait|等'),
    unit('I can do it!','再试一次','询问次数、计数并鼓励再试 → 实施只与自己上次相比的练习记录。','能用 How many? 问次数，能读出两轮结果，并用 Try again / Good job 给予支持。','练习站的球会从手里溜走。这里不排谁第一，只为同一个人保留两次机会，记录一点进步。','教练|默默',
      "Bounce the ball, Mo. How many?|默默，拍拍球。拍了几下？；Ten. Oh, the ball!|十下。哎呀，球跑了！；Try again. I'll count.|再试一次。我来数。；Twelve this time!|这次十二下！",
      "球刚掉了，伙伴还想再试。你说哪句能邀请他再来一轮？|Try again!|Time to go home.|Put the ball away.|Try again. 是鼓励再试，不是叫停。；你想知道伙伴跳了几下绳，只问次数时说什么？|How many?|What colour?|What's this?|问可数的次数用 How many?",
      "May jumps rope eleven times. She tries again. This time she jumps thirteen times. Good job, May!","第二轮的记录员应该写下哪个数？|Thirteen.|Eleven.|Three.|This time 引出第二轮，thirteen 是 13。",
      "I can jump rope.|报名参加跳绳练习时，说出你能做的活动。","把两个瓶盖当计数棋，记录纸偶两轮拍球或跳绳的次数；可以坐着轻点桌面代替。让搭档先问次数再鼓励你。","How many? Ten. Try again! This time, twelve. Good job!",
      'order','eleven|十一；twelve|十二；thirteen|十三','记录员刚数到 ten，又拍了一下。应翻开哪张数牌？|0；第二张记录纸上写着 13，把它换成相同的英文卡。|2；最后一条记录比 eleven 多一，比 thirteen 少一。选哪张？|1','bounce a ball|拍球；jump rope|跳绳；eleven|十一；twelve|十二；thirteen|十三'),
    unit("Let's design a park!",'设计一座公园','询问并辨认模型中的设施 → 先定目标，再共同设计并介绍公园。','用 What’s this? / It’s a ... 解释设计中的一个设施，用不同设施满足不同活动需要。','岛民想在空地上看鱼、乘凉和看远方。设计师只能搬三个模型，要让每个模型都有用。','米米|设计师',
      "What's this on the map?|地图上这个是什么？；It's a lake. Fish can swim here.|这是一个湖。鱼可以在这里游泳。；And what's this by the lake?|那湖边的这个是什么？；It's a tree. We can sit here.|这是一棵树。我们可以坐在这里。",
      "蓝色椭圆代表湖。同伴指着它问 What's this? 你怎么介绍？|It's a lake.|It's a hill.|It's a tree.|问的是模型代表什么，湖是 lake。；搭档不认识你搭的模型。怎么主动询问它是什么？|What's this?|How many?|What colour is it?|What's this? 用来询问物件是什么，不只问颜色或数量。",
      "Our park has a hill. A house is on the hill. A lake is by the hill. We can see fish in the lake.","游客要去看鱼，应该先指给他哪个地方？|The lake.|The house.|The hill.|最后一句说鱼在湖里。山坡和房子也在图上，但不是看鱼的位置。",
      "It's a hill.|向来访者介绍你用纸搭的小山。","摆出公园的三个设施。先选一个公园想解决的需要，再放模型，最后当导游。搭档至少问一次 What's this?","What's this? It's a tree. This is a lake. Fish can swim here.",
      'route','a lake|一个湖；a tree|一棵树；a hill|一座小山','居民想找能望远的高处，要搬哪一个地形模型？|2；想让小鱼有地方游，需要哪个模型？|0；小路旁缺树荫，添加哪个模型最合适？|1','lake|湖；tree|树；hill|小山；house|房子；flower|花'),
    unit("Let's play together!",'大家一起玩','用 can / can’t 约定身体动作规则 → 共同设计并试运行一项可遵守的合作游戏。','能区分“可以用”和“不可以用”，听清本轮规则，再把自己的规则讲给队友。','纸球接力有好几轮：每轮规则不同。队友先听裁判，确认能用的身体部位再出发。','队长|阿桥',
      "Can I use my hands?|我能用手吗？；Not this time. You can use your arms.|这轮不行。你可以用胳膊。；OK. I'll use my arms.|好的。我用胳膊。；Ready? Pass the soft ball to me.|准备好了吗？把软球传给我吧。",
      "本轮写着 You can use your arms. You can't use your hands. 哪个动作遵守规定？|Use your arms.|Use your hands.|Hold it in one hand.|规则特别区分胳膊和手，两种用手的动作都不符合本轮约定。；要告诉大家这轮不能用脚，应该说什么？|You can't use your feet.|You can use your feet.|Can I use my feet?|要表达规则中的禁止，用 can't，别漏听否定。",
      "In our game, we sit in a circle. We can use our hands. We can't use our feet. We pass a paper ball.","在短文这一轮里，哪一种传球方式符合规则？|With our hands.|With our feet.|With one foot.|短文这轮的规则允许用手，不能照搬上一轮的规则。",
      "You can use your arms.|向队友说明本轮允许使用胳膊。","用软纸团设计坐着也能玩的双人传球游戏。做两张规则卡：一张允许、一张不允许。先试一轮，再互换裁判说明新规则。","Pass the paper ball. You can use your hands. You can't use your feet.",
      'notice','Use your arms.|用胳膊；Use your hands.|用手；Use your feet.|用脚','胳膊接力这一轮，只能用胳膊。裁判把哪张挂在允许区？|0；下一轮裁判允许轻轻踢纸团。允许区换成哪张？|2；桌面传球轮只准用手。把哪张动作卡移到允许区？|1','arm|胳膊；hand|手；leg|腿；pass|传递；use|使用')
  ]));
  // 每一题的答案指向同单元的物件本身。轮换各单元的物件位置，避免按固定位置通关。
  books.forEach((b,bi)=>b.units.forEach((u,ui)=>{
    const n=u.items.length,k=(bi+ui)%n;
    u.items=u.items.slice(k).concat(u.items.slice(0,k));
    u.puzzle=u.puzzle.map(([p,i])=>[p,(i-k+n)%n]);
  }));
  (window.ATLAS_BOOKS=window.ATLAS_BOOKS||[]).push(...books);
})();
