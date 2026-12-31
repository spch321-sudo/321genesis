/* 321聖經講義 · 記在心裡（mem321.js，創世記）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["神照著甚麼造人？",27,27], cloze: ["要有光","就有了光"],
       keys: [["光","神說要有光，就有了光，把光暗分開","1:1–5"],["分","神把上下的水、海與旱地分開，使世界有秩序","1:6–13"],["好","神造日月星辰、動物與人，看著一切所造的都甚好","1:14–31"]],
       pic: "一片漆黑的深水上，一道光從上方照下來，光暗分開；接著綠地升起，星辰掛上天空，最後一男一女站在朝陽裡。" },
  2: { ask: ["神把人安置在伊甸園，要他作甚麼？",15,15], cloze: ["伊甸園","修理看守"],
       keys: [["安","第七日神歇了工，賜福給這日，定為聖日","2:1–3"],["園","耶和華神把人安置在伊甸園，使他修理看守","2:4–17"],["配","神為那人造配偶幫助他，二人成為一體","2:18–25"]],
       pic: "一座有河流過的園子，中間立著兩棵樹；一個人在園中工作，旁邊另一個人從沉睡中被領到他面前。" },
  3: { ask: ["耶和華神呼喚那人，對他說甚麼？",9,9], cloze: ["呼喚那人","你在哪裡"],
       keys: [["誘","蛇質疑神的話，女人見果子好就吃了，又給丈夫","3:1–7"],["藏","人聽見神的聲音就躲藏，神卻問他：你在哪裡","3:8–13"],["衣","在審判之中，神仍用皮子為他們做衣服","3:14–24"]],
       pic: "一棵結著果子的樹，兩個人躲在樹叢後面；傍晚的涼風裡，一位在園中行走的身影正在呼喚。" },
  4: { ask: ["耶和華怎樣警告該隱？",7,7], cloze: ["罪就伏在門前","制伏它"],
       keys: [["供","該隱與亞伯各把供物獻給耶和華，耶和華看中亞伯和他的供物","4:1–5"],["怒","該隱發怒，神警告罪伏在門前，他卻殺了兄弟","4:6–16"],["名","後代各有發展，到塞特的時候，人才求告耶和華的名","4:17–26"]],
       pic: "兩座祭壇，一座升起直直的煙，另一座的主人低著頭、握緊拳頭；門口蹲伏著一個黑影，一隻手從天上伸向他。" },
  5: { ask: ["以諾與神同行，結局如何？",24,24], cloze: ["與神同行","神將他取去"],
       keys: [["傳","神造人之後，一代傳一代，生兒養女","5:1–20"],["行","以諾與神同行三百年，神將他取去","5:21–24"],["慰","拉麥給兒子起名挪亞，盼望他安慰人脫離勞苦","5:25–32"]],
       pic: "一條長長的家譜，每一代手牽著手向前走；其中一個人走在路上，身旁有一位同行，路的盡頭向天上開了一扇門。" },
  6: { ask: ["誰在耶和華眼前蒙恩？",8,8], cloze: ["惟有挪亞","蒙恩"],
       keys: [["敗","世界在神面前敗壞，地上滿了強暴，耶和華心中憂傷","6:1–7"],["恩","惟有挪亞在耶和華眼前蒙恩，是義人，與神同行","6:8–13"],["舟","神吩咐造方舟，並與挪亞立約，挪亞就照樣行了","6:14–22"]],
       pic: "一片陰沉暴力的大地，只有一個人在角落安靜地鋸木；一艘巨大的方舟正在他手中成形，天上有一束光落在他身上。" },
  7: { ask: ["是誰把挪亞關在方舟裡？",16,16], cloze: ["耶和華","關在方舟裡頭"],
       keys: [["入","神吩咐挪亞全家進入方舟，挪亞就遵著耶和華所吩咐的行了","7:1–9"],["關","洪水來的那日，耶和華親自把挪亞關在方舟裡","7:10–16"],["水","洪水氾濫，淹沒高山，只留下挪亞和同在方舟的","7:17–24"]],
       pic: "一艘巨大的方舟，一道門正被一隻看不見的大手從外面關上；舟外是漫天的大水，舟裡亮著一盞燈。" },
  8: { ask: ["神記念了誰和誰？",1,1], cloze: ["神記念挪亞","一切走獸牲畜"],
       keys: [["記","神記念挪亞，叫風吹地，水勢漸落","8:1–5"],["鴿","挪亞放出鴿子，鴿子叼回橄欖葉子，終於不再回來","8:6–14"],["壇","挪亞出方舟，為耶和華築壇獻祭，神應許不再咒詛地","8:15–22"]],
       pic: "一隻鴿子叼著橄欖葉，飛向方舟的窗口；遠處山頂露出水面，山腳下一座新築的祭壇升起細細的煙。" },
  9: { ask: ["神立約的記號是甚麼？",13,13], cloze: ["我把虹放在雲彩中","立約的記號"],
       keys: [["福","神賜福給挪亞和他的兒子，要生養眾多，遍滿了地","9:1–7"],["約","神與挪亞和一切活物立約，不再有洪水毀壞地","9:8–11"],["虹","神把虹放在雲彩中，作立約的記號","9:12–17"]],
       pic: "雨後的天空，一道大大的彩虹從一座山峰跨到另一座；山下方舟靜靜停著，一家人抬頭仰望。" },
  10: { ask: ["這些人的後裔各隨甚麼立國？",5,5], cloze: ["分開居住","各隨各的方言"],
       keys: [["雅","雅弗的後代分開居住，各隨方言、宗族立國","10:2–5"],["含","含的後代有古實、麥西、迦南，寧錄是英勇的獵戶","10:6–20"],["閃","閃是希伯子孫之祖，他的後代也各自立國","10:21–32"]],
       pic: "一幅大地圖，三條河流各自向不同方向流去；每一條河邊都有帳棚、村莊與不同樣式的衣飾，天上有一雙手護著全圖。" },
  11: { ask: ["他們要建造甚麼，為要怎樣？",4,4], cloze: ["建造一座城和一座塔","傳揚我們的名"],
       keys: [["塔","人們要建造城和塔，塔頂通天，為要傳揚自己的名","11:1–4"],["散","耶和華降臨，變亂他們的言語，使眾人分散在全地上","11:5–9"],["亞","閃的後代傳到他拉，生了亞伯蘭，撒萊不生育","11:10–32"]],
       pic: "一座越蓋越高的磚塔，工人們各說各的話，互相比劃；塔頂的雲裡，一隻手輕輕俯身，往下看這座城。" },
  12: { ask: ["耶和華對亞伯蘭說甚麼？",1,1], cloze: ["離開本地、本族、本家","指示你的地"],
       keys: [["召","耶和華召亞伯蘭離開本地，應許叫他成為大國，萬族因他得福","12:1–4"],["壇","亞伯蘭到了迦南，在示劍和伯特利築壇求告耶和華的名","12:5–9"],["下","遇饑荒下埃及，說撒萊是妹子，耶和華降災與法老","12:10–20"]],
       pic: "一個老人帶著妻子與羊群，走在一條通向遠方的路上；他身後是熟悉的家，前方只有一束光和一座將要築起的壇。" },
  13: { ask: ["亞伯蘭對羅得說甚麼，為甚麼？",8,8], cloze: ["舉目向東西南北觀看","賜給你和你的後裔"],
       keys: [["爭","亞伯蘭與羅得財物甚多，牧人相爭，那地容不下他們","13:1–7"],["讓","亞伯蘭讓羅得先選，羅得選了約旦河的全平原","13:8–13"],["望","羅得離別後，耶和華叫亞伯蘭舉目觀看，應許賜地給他和後裔","13:14–18"]],
       pic: "兩個人站在高處，一個手指向綠色的平原，另一個靜靜退到山地；他身後，天空的光展開向東西南北四個方向。" },
  14: { ask: ["麥基洗德帶著甚麼出來迎接亞伯蘭？",18,18], cloze: ["麥基洗德","至高神的祭司"],
       keys: [["戰","四王擄掠所多瑪，擄走羅得；亞伯蘭率領三百一十八人追回","14:1–16"],["祝","麥基洗德帶著餅和酒迎接，為亞伯蘭祝福，亞伯蘭獻上十分之一","14:17–20"],["拒","亞伯蘭不拿所多瑪王的財物，免得人說是他使亞伯蘭富足","14:21–24"]],
       pic: "夜裡一小隊人馬悄悄追趕敵軍；天亮後，一位老王端著餅和酒在路上迎接凱旋的人，遠處另一位王伸手要給他財物，他把手推回去。" },
  15: { ask: ["亞伯蘭信了耶和華，耶和華怎樣看他？",6,6], cloze: ["亞伯蘭信耶和華","以此為他的義"],
       keys: [["盾","耶和華對亞伯蘭說：不要懼怕，我是你的盾牌，必大大地賞賜你","15:1–5"],["信","亞伯蘭信耶和華，耶和華就以此為他的義","15:6–11"],["約","日落天黑，冒煙的爐和火把從肉塊中經過，耶和華與亞伯蘭立約","15:12–21"]],
       pic: "夜空裡滿天的星，一個老人仰著頭；地上擺著劈開的祭牲，一個冒煙的爐和一把火把從中間緩緩走過。" },
  16: { ask: ["夏甲稱那對她說話的耶和華為甚麼？",13,13], cloze: ["那對她說話的耶和華","看顧人的神"],
       keys: [["急","撒萊不生育，把使女夏甲給亞伯蘭為妾，家裡起了紛爭","16:1–6"],["逃","夏甲從主母面前逃走，耶和華的使者在曠野水泉旁遇見她","16:7–12"],["見","夏甲稱耶和華為看顧人的神，後來生了以實瑪利","16:13–16"]],
       pic: "曠野裡的一口水泉，一個疲憊的婦人坐在泉邊；一位使者從光裡向她說話，她抬起頭，眼裡有淚也有光。" },
  17: { ask: ["神向亞伯蘭顯現，怎樣介紹自己？",1,1], cloze: ["全能的神","作完全人"],
       keys: [["全","耶和華向九十九歲的亞伯蘭顯現：我是全能的神，你當在我面前作完全人","17:1–2"],["名","亞伯蘭改名亞伯拉罕，撒萊改名撒拉，神應許他作多國的父","17:3–16"],["約","神與以撒堅立永遠的約，以割禮作立約的證據","17:17–27"]],
       pic: "一個白髮的老人俯伏在地，天上有一個聲音在呼喚他的新名字；遠處一位老婦站在帳棚門口，手遮著嘴微笑。" },
  18: { ask: ["耶和華怎樣回應撒拉的暗笑？",14,14], cloze: ["耶和華豈有難成的事嗎","撒拉必生一個兒子"],
       keys: [["迎","亞伯拉罕熱情接待三位客人，預備餅和牛犢","18:1–8"],["笑","撒拉在帳棚裡暗笑，耶和華說：豈有難成的事","18:9–15"],["求","亞伯拉罕為所多瑪求情，從五十個義人一路問到十個","18:16–33"]],
       pic: "帳棚門口，一位老人跪著端上餅和牛犢，三位客人坐在樹下；帳棚後面，一位老婦人用手掩著嘴，笑著也流著淚。" },
  19: { ask: ["羅得遲延不走的時候，二人怎麼做？",16,16], cloze: ["羅得遲延不走","憐恤羅得"],
       keys: [["催","天使催逼羅得帶著家人離開所多瑪，但羅得遲延不走","19:1–15"],["領","因為耶和華憐恤羅得，二人拉著他的手，把他們領出城外","19:16–22"],["回","羅得的妻子回頭一看變成鹽柱，亞伯拉罕清早看見煙氣上騰","19:23–29"]],
       pic: "天剛亮，一座城冒著濃煙；兩位使者各拉著一個人的手，往山上走，後面有一個人站在原地，回頭望著。" },
  20: { ask: ["神怎樣對亞比米勒說，攔阻了他？",6,6], cloze: ["心中正直","攔阻了你"],
       keys: [["謊","亞伯拉罕在基拉耳稱撒拉為妹子，亞比米勒把撒拉取了去","20:1–2"],["夢","神在夢中對亞比米勒說話，攔阻他沒有得罪神","20:3–7"],["禱","亞比米勒歸還撒拉，亞伯拉罕禱告，神醫好了亞比米勒的家","20:8–18"]],
       pic: "夜裡一位君王躺在床上，夢中有光向他說話；天亮後，一個老人把手放在他的頭上為他禱告。" },
  21: { ask: ["神使夏甲的眼睛明亮，她看見甚麼？",19,19], cloze: ["眼睛明亮","一口水井"],
       keys: [["笑","神按先前的話眷顧撒拉，在亞伯拉罕一百歲時生了以撒，撒拉喜笑","21:1–8"],["逐","撒拉要夏甲母子離開，神說也必使以實瑪利的後裔成立一國","21:9–13"],["井","神聽見童子的聲音，使夏甲的眼睛明亮，看見一口水井","21:14–21"]],
       pic: "帳棚裡一個老人抱著新生的嬰孩，老婦人笑出聲；另一幅，曠野樹下的婦人抬頭，眼前出現了一口亮晶晶的水井。" },
  22: { ask: ["亞伯拉罕怎樣回答以撒，燔祭的羊羔在哪裡？",8,8], cloze: ["神必自己預備","燔祭的羊羔"],
       keys: [["試","神試驗亞伯拉罕，吩咐他把獨生的兒子以撒獻為燔祭","22:1–10"],["備","天使攔阻他下手，神預備了一隻公羊代替，那地方名叫耶和華以勒","22:11–14"],["福","神指著自己起誓，要賜大福，地上萬國都必因他的後裔得福","22:15–19"]],
       pic: "山上一座壇，一個老人高舉的手被一位天使從天上握住；旁邊的灌木叢裡，一隻公羊的角被卡在樹枝中。" },
  23: { ask: ["亞伯拉罕對赫人說，自己是怎樣的人？",4,4], cloze: ["外人","寄居的"],
       keys: [["哀","撒拉享壽一百二十七歲，死在希伯崙，亞伯拉罕為她哀慟哭號","23:1–2"],["買","亞伯拉罕向赫人買麥比拉洞，平了四百舍客勒銀子給以弗崙","23:3–16"],["葬","那塊田和洞定準歸與亞伯拉罕作墳地，撒拉埋葬在那裡","23:17–20"]],
       pic: "一個白髮老人在城門口向眾人鞠躬，他手中的銀子一塊塊秤好；遠處山坡上，一個洞口靜靜等著。" },
  24: { ask: ["僕人說，耶和華在路上怎樣待他？",27,27], cloze: ["耶和華在路上引領我","我主人的兄弟家裡"],
       keys: [["命","亞伯拉罕吩咐老僕人為以撒回本族娶妻，不要娶迦南的女子","24:1–9"],["禱","僕人在井旁禱告求神使他遇見好機會，話還沒有說完利百加就出來","24:10–27"],["隨","利百加的家人說這事出於耶和華，利百加說：我去","24:28–67"]],
       pic: "黃昏的水井旁，一個疲倦的僕人跪在駱駝旁禱告；一位少女扛著水瓶走來，天上的晚霞像一道門開著。" },
  25: { ask: ["以掃怎樣對待了他長子的名分？",34,34], cloze: ["紅豆湯","輕看了他長子的名分"],
       keys: [["終","亞伯拉罕享壽一百七十五歲，歸到列祖那裡，以撒和以實瑪利把他埋葬","25:1–18"],["爭","以撒為不生育的利百加祈求，雙子在腹中相爭，神說大的要服事小的","25:19–26"],["輕","以掃為一碗紅豆湯，輕看了長子的名分","25:27–34"]],
       pic: "田野回來的獵人累得癱坐著，手伸向冒煙的一碗紅湯；帳棚口的弟弟低頭看著他，身後地上放著一卷寫著名分的卷軸。" },
  26: { ask: ["以撒怎樣對待他父親所挖的水井？",18,18], cloze: ["重新挖出來","父親所叫的"],
       keys: [["福","耶和華向以撒顯現，應許同在、賜福，以撒耕種得百倍收成","26:1–14"],["井","非利士人塞了井，以撒重挖父親的井，最後得了利河伯","26:15–22"],["約","耶和華在別是巴再顯現，亞比米勒見耶和華與他同在，來與他立約","26:23–33"]],
       pic: "一個壯年人跪在乾涸的舊井旁，一鏟一鏟把土挖出來；井底慢慢湧出清水，遠處有人放下了手裡的石頭。" },
  27: { ask: ["以撒摸著雅各，說了甚麼？",22,22], cloze: ["你近前來","手卻是以掃的手"],
       keys: [["詭","利百加幫雅各用詭計，穿上以掃的衣服，帶著羊羔皮去見以撒","27:1–29"],["福","以撒發覺祝福已經給了雅各，以掃放聲痛哭，也得到一個祝福","27:30–40"],["逃","以掃恨雅各，要殺他；利百加叫雅各逃往哈蘭拉班那裡","27:41–46"]],
       pic: "昏暗的帳棚裡，一位年老的父親伸手摸著跪在面前的兒子；帳棚門口，另一個兒子正站在外面，手裡捧著一碗熱湯。" },
  28: { ask: ["耶和華向雅各應許了甚麼？",15,15], cloze: ["我必保佑你","總不離棄你"],
       keys: [["囑","以撒祝福雅各，囑咐他不要娶迦南的女子，往巴旦‧亞蘭去","28:1–9"],["夢","雅各夢見梯子立在地上，頂著天，耶和華應許與他同在","28:10–15"],["願","雅各醒來說這是神的殿、天的門，立石柱許願，要把十分之一獻給神","28:16–22"]],
       pic: "曠野裡一個年輕人頭枕石頭睡著，一道梯子從他身邊升向天上，上面有光與人影上去下來。" },
  29: { ask: ["雅各為拉結服事七年，覺得怎樣？",20,20], cloze: ["深愛拉結","如同幾天"],
       keys: [["井","雅各在井旁遇見拉結，把石頭轉離井口，為她飲羊","29:1–14"],["愛","雅各愛拉結，為她服事七年，看如同幾天","29:15–20"],["欺","拉班把利亞送給雅各，雅各再服事七年才得拉結；耶和華看見利亞失寵，使她生育","29:21–35"]],
       pic: "井口一塊大石被一個年輕人推開，一位牧羊女站在旁邊；另一幅，帳棚裡一個婦人低著頭，天上卻有一道光落在她身上。" },
  30: { ask: ["神顧念了拉結，賜給她甚麼？",22,22], cloze: ["神顧念拉結","使她能生育"],
       keys: [["爭","拉結與利亞彼此相爭，各把使女給雅各，孩子一個一個出生","30:1–21"],["念","神顧念拉結，應允了她，生了約瑟","30:22–24"],["富","雅各與拉班議定工價，神賜福，雅各極其發大","30:25–43"]],
       pic: "兩個婦人各抱著孩子坐在帳棚外，中間隔著一道距離；其中一位仰頭望天，天上有一隻手伸下來，輕輕按在她的肩上。" },
  31: { ask: ["耶和華對雅各說甚麼？",3,3], cloze: ["回你祖、你父之地","我必與你同在"],
       keys: [["命","耶和華叫雅各回祖父之地，說我必與你同在","31:1–16"],["逃","雅各帶著家人暗暗離開，拉班追到基列山","31:17–42"],["證","雅各與拉班堆石為證，彼此立約，各自回去","31:43–55"]],
       pic: "一支載著人與羊群的隊伍在夜裡趕路；山上兩個人相對而立，中間堆起一堆石頭，上空懸著一輪明月。" },
  32: { ask: ["那人說，雅各的名要改為甚麼？為甚麼？",28,28], cloze: ["要叫以色列","與神與人較力"],
       keys: [["懼","雅各聽說以掃帶著四百人迎面而來，就甚懼怕，把人口分成兩隊","32:1–8"],["禱","雅各向神禱告，求神救他脫離以掃的手，又預備禮物","32:9–21"],["名","雅各在雅博渡口與一個人摔跤，得了新名以色列，大腿卻瘸了","32:22–32"]],
       pic: "黎明前的河邊，一個人與另一個身影緊緊抱在一起；天邊露出一線金光，他的腿彎了，手卻沒有鬆開。" },
  33: { ask: ["雅各對以掃說，見了他的面如同甚麼？",10,10], cloze: ["如同見了神的面","你容納了我"],
       keys: [["迎","雅各把家人分隊，自己在前頭過去，七次俯伏在地才就近以掃","33:1–3"],["擁","以掃跑來擁抱雅各，兩個人哭了；雅各再三求他收下禮物","33:4–11"],["居","雅各到疏割，後來到示劍買地，在那裡築壇","33:12–20"]],
       pic: "曠野的路上，一個人跪伏在地，另一個人張開雙臂跑向他；兩個人緊緊擁抱，淚水都落在塵土上。" },
  34: { ask: ["雅各聽見女兒的事，怎樣反應？",5,5], cloze: ["閉口不言","等他們回來"],
       keys: [["辱","底拿出去見那地的女子們，被示劍玷辱","34:1–5"],["詐","雅各的兒子們用割禮作條件，詭詐地回答示劍和他父親","34:6–24"],["殺","西緬和利未用刀殺了城裡的男丁，雅各責備他們連累自己","34:25–31"]],
       pic: "一座城門口，一個老父親低著頭沉默；他身後有兩把出鞘的刀，地上留下長長的影子。" },
  35: { ask: ["神對雅各說甚麼？",1,1], cloze: ["上伯特利去","築一座壇給神"],
       keys: [["潔","雅各吩咐家人除掉外邦神，自潔，更換衣裳","35:1–5"],["伯","雅各回到伯特利，築壇，神再賜福，重申新名以色列","35:6–15"],["喪","拉結產子後死去，以撒也過世，雅各一家經歷喪親","35:16–29"]],
       pic: "一堆舊神像和耳環被埋在橡樹底下，一家人換上乾淨的衣服，沿著山路走向一座新築的祭壇。" },
  36: { ask: ["以掃又叫甚麼名字？",1,1], cloze: ["未有君王治理以先","在以東地作王"],
       keys: [["東","以掃就是以東，他的後代記在下面","36:1–8"],["族","以掃的子孫住在西珥山裡，各按宗族作族長","36:9–30"],["王","以色列人未有君王以先，以東地已有君王相繼作王","36:31–43"]],
       pic: "一座紅色的山，山腳下一條長長的名單捲軸展開；每個名字旁邊都亮著一盞小燈。" },
  37: { ask: ["哥哥們遠遠看見約瑟，怎樣？",18,18], cloze: ["同謀要害死他","遠遠地看見他"],
       keys: [["夢","約瑟做了兩個夢，哥哥們越發恨他","37:1–11"],["坑","哥哥們看見約瑟，同謀要害他，把他丟在坑裡","37:12–24"],["賣","猶大提議把約瑟賣給以實瑪利人，帶到埃及；雅各以為他被惡獸吃了","37:25–36"]],
       pic: "一個穿彩衣的少年被一雙雙手推下枯坑；坑口的天空，一輪太陽、一輪月亮和十一顆星，靜靜看著他。" },
  38: { ask: ["猶大認出印、帶子和杖之後，承認說甚麼？",26,26], cloze: ["猶大承認","她比我更有義"],
       keys: [["諾","猶大答應給她瑪示拉，卻遲遲沒有履行","38:1–11"],["計","她瑪用計討回她應得的權利，並留下印、帶子和杖","38:12–23"],["承","猶大認出自己的印、帶子和杖，承認她比我更有義","38:24–30"]],
       pic: "城門口，一位老人看著手裡的印、帶子和杖，低下了頭；他面前一位婦人安靜站著，手裡抱著兩個嬰兒。" },
  39: { ask: ["約瑟在監裡，耶和華怎樣待他？",21,21], cloze: ["耶和華與約瑟同在","向他施恩"],
       keys: [["同","約瑟在波提乏家，耶和華與他同在，百事順利","39:1–6"],["逃","主人的妻引誘約瑟，約瑟說我怎能作這大惡，得罪神，丟下衣裳跑出去","39:7–18"],["獄","約瑟被下在監裡，耶和華仍與他同在，使他在司獄眼前蒙恩","39:19–23"]],
       pic: "一件衣裳被丟在門口，一個年輕人頭也不回地跑出去；另一幅，監牢的牆上有一道光，照在一個低頭禱告的人身上。" },
  40: { ask: ["約瑟請酒政為他做甚麼？",14,14], cloze: ["求你記念我","救我出這監牢"],
       keys: [["夢","埃及王的酒政和膳長在監裡同夜各做一夢","40:1–8"],["解","約瑟說解夢出於神，解出酒政復職、膳長被掛","40:9–19"],["忘","事情都照約瑟所解成就，酒政卻忘了他","40:20–23"]],
       pic: "牢房裡兩個人面帶愁容坐著，一個年輕人在他們中間聽他們說夢；牢房外面，一個人端著酒杯走過，沒有回頭。" },
  41: { ask: ["約瑟怎樣回答法老？",16,16], cloze: ["這不在乎我","平安的話"],
       keys: [["夢","法老做了兩個夢：七隻母牛和七個穗子","41:1–8"],["解","約瑟說這不在乎我，神已將所要做的事指示法老：七個豐年、七個荒年","41:9–36"],["升","法老立約瑟治理埃及全地；他在豐年積蓄，荒年開倉糶糧","41:37–57"]],
       pic: "一座大倉庫堆滿了麥子，一位穿著細麻衣的年輕總理站在門口；遠處排隊的人群，都是從各地來糴糧的。" },
  42: { ask: ["哥哥們彼此說了甚麼？",21,21], cloze: ["兄弟身上實在有罪","這場苦難臨到我們身上"],
       keys: [["認","約瑟認得哥哥們，他們卻不認得他","42:1–8"],["試","約瑟說他們是奸細，要他們帶最小的弟弟來證明","42:9–20"],["悔","哥哥們彼此說，我們在兄弟身上實在有罪，約瑟聽見轉身哭了","42:21–38"]],
       pic: "一位穿著官服的總理背對著一群俯伏在地的人，肩膀微微顫動；他的手掩著臉，眼淚沒有讓他們看見。" },
  43: { ask: ["猶大對父親說，他願意怎樣為弟弟負責？",9,9], cloze: ["我為他作保","永遠擔罪"],
       keys: [["保","猶大向父親為便雅憫作保，情願永遠擔罪","43:1–14"],["禮","兄弟們帶著禮物和加倍的銀子，來到約瑟的屋裡","43:15–25"],["宴","約瑟見到便雅憫，哭了一場，然後與弟兄們一同宴樂","43:26–34"]],
       pic: "一張長桌，兩邊分坐著不同的人；主位的總理偷偷抹淚，桌上最大的一份擺在最小的弟弟面前。" },
  44: { ask: ["猶大向約瑟求甚麼？",33,33], cloze: ["替那童子作我主的奴僕","一同上去"],
       keys: [["杯","約瑟吩咐把銀杯放在便雅憫的口袋裡，家宰追上他們","44:1–10"],["搜","家宰搜出銀杯，眾人撕裂衣服，回到約瑟的屋裡","44:11–17"],["代","猶大願意替便雅憫作奴僕，求約瑟讓童子回去","44:18–34"]],
       pic: "總理的屋裡，一個人跪著，指著身後的少年，把自己的手放在胸口，像是說：讓我代替他。" },
  45: { ask: ["約瑟說，差他到埃及的是誰？",8,8], cloze: ["差我到這裡來","乃是神"],
       keys: [["認","約瑟情不自禁，對弟兄們說：我是約瑟，我的父親還在嗎","45:1–4"],["差","約瑟說這是神差他在他們以先來，為要保全生命","45:5–15"],["召","法老吩咐接雅各全家下埃及，雅各聽見約瑟還在，心就甦醒了","45:16–28"]],
       pic: "一位總理把所有的僕人都請出去，獨自面對一群驚呆的人；他的眼淚落下，卻張開了雙臂。" },
  46: { ask: ["神應許雅各，會怎樣與他同行？",4,4], cloze: ["同下埃及去","帶你上來"],
       keys: [["祭","雅各到別是巴獻祭，神在夜間異象中對他說話","46:1–4"],["同","神應許同下埃及，也必帶他上來；一家七十人來到埃及","46:5–27"],["見","約瑟迎接父親，伏在父親頸項上哭了許久","46:28–34"]],
       pic: "夜裡的帳棚外，一位老人仰望星空；一道光輕輕落在他身上，遠處一輛車正等著，載他們往南去。" },
  47: { ask: ["雅各向法老說，他一生的年日怎樣？",9,9], cloze: ["一百三十歲","又少又苦"],
       keys: [["居","雅各一家住在歌珊地，法老容他們住在國中最好的地","47:1–12"],["荒","饑荒使埃及人賣盡銀子、牲畜和田地，換得糧食","47:13–26"],["誓","雅各要約瑟起誓，將他葬在列祖所葬的地方","47:27–31"]],
       pic: "一位白髮蒼蒼的老人站在王的面前，雙手舉起為王祝福；窗外是荒涼的田野，遠處有一片肥美的草地。" },
  48: { ask: ["雅各說，神是怎樣的神？",15,16], cloze: ["一生牧養我直到今日的神","賜福與這兩個童子"],
       keys: [["見","雅各說：我想不到得見你的面，不料，神又使我得見你的兒子","48:1–12"],["按","雅各交叉雙手，右手按在次子以法蓮頭上，左手按在長子瑪拿西頭上","48:13–20"],["福","雅各說神必與你們同在，領你們回到列祖之地","48:21–22"]],
       pic: "一位年老的父親坐在床上，雙手交叉按在兩個孩子頭上；旁邊的父親俯身看著，眼睛裡有淚也有光。" },
  49: { ask: ["雅各說，圭必不離誰？",10,10], cloze: ["圭必不離猶大","萬民都必歸順"],
       keys: [["聚","雅各叫兒子們來聚集，要把他們日後必遇的事告訴他們","49:1–2"],["祝","雅各按各人的福分為十二個兒子祝福，其中說圭必不離猶大","49:3–28"],["葬","雅各囑咐要葬在麥比拉洞，與列祖在一處，然後氣絕而死","49:29–33"]],
       pic: "一位老人躺在床上，十二個兒子圍著床邊；他一個一個地伸手按他們，床頭一盞燈把他們的臉照得很亮。" },
  50: { ask: ["約瑟對哥哥們說，神的意思原是甚麼？",20,20], cloze: ["神的意思原是好的","保全許多人的性命"],
       keys: [["哀","約瑟為父親哀哭，埃及人哀哭七十天，約瑟依誓言把父親葬在迦南地","50:1–14"],["赦","哥哥們怕約瑟報復，約瑟說不要害怕，神的意思原是好的","50:15–21"],["約","約瑟臨終說神必定看顧你們，要他們把他的骸骨搬上去","50:22–26"]],
       pic: "一個握著哥哥們雙手的總理，淚水落在手上；身後的窗外，一片金色的田野，遠處是通往迦南的路。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^創/, '創世記 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '創世記 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memGrade(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【創世記 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321創世記講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memGrade(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
