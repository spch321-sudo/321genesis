/* mem321.en.js — 由 assemble_en.py 產生（題庫：bank/321genesis.json ＋ mem_en_code.js）。請勿手改；要改題庫改 JSON、要改程式改 mem_en_code.js，再重新組裝。 */
const MEM_BOOK = "Genesis", MEM_REF = "Genesis", MEM_ABBR = [], MEM_UNIT = "Chapter", MEM_APP = "321 Genesis Study Notes";
const MEM_BANK = {
  1: { ask: ["In whose image did God create man?", 27, 27], cloze: ["Let there be light", "there was light"],
       keys: [["Light", "God said, “Let there be light,” and there was light, and he divided the light from the darkness", "1:1–5"], ["Dividing", "God divided the waters above from the waters below, and the sea from the dry land, giving the world its order", "1:6–13"], ["Good", "God made the sun, moon and stars, the animals and man, and saw that everything he had made was very good", "1:14–31"]],
       pic: "Over pitch-black deep water, a beam of light shines down from above, and light and darkness are divided; then green land rises, the stars are hung in the sky, and at last a man and a woman stand in the morning sun." },
  2: { ask: ["God put the man into the garden of Eden. What was he to do there?", 15, 15], cloze: ["garden of Eden", "cultivate and keep"],
       keys: [["Rest", "On the seventh day God rested from his work, blessed that day and made it holy", "2:1–3"], ["Garden", "Yahweh God put the man into the garden of Eden to cultivate and keep it", "2:4–17"], ["Helper", "God made a helper comparable to the man, and the two became one flesh", "2:18–25"]],
       pic: "A garden with a river flowing through it, and two trees standing in the middle; one person is working in the garden, and another, out of a deep sleep, is brought to stand before him." },
  3: { ask: ["Yahweh God called to the man. What did he say to him?", 9, 9], cloze: ["called to the man", "Where are you"],
       keys: [["Tempted", "The serpent questions God’s word; the woman sees that the tree is good for food, eats its fruit, and gives some to her husband", "3:1–7"], ["Hiding", "The man hears God’s voice and hides, but God asks him, “Where are you?”", "3:8–13"], ["Garment", "In the middle of judgment, God still makes coats of animal skins for them and clothes them", "3:14–24"]],
       pic: "A tree heavy with fruit, and two people hiding behind the bushes; in the cool evening breeze, a figure walking in the garden is calling." },
  4: { ask: ["How did Yahweh warn Cain?", 7, 7], cloze: ["sin crouches at the door", "rule over it"],
       keys: [["Offering", "Cain and Abel each bring an offering to Yahweh, and Yahweh respects Abel and his offering", "4:1–5"], ["Anger", "Cain is angry; God warns him that sin crouches at the door, yet he kills his brother", "4:6–16"], ["Name", "The later generations each go their own way; in the time of Seth, men begin to call on Yahweh’s name", "4:17–26"]],
       pic: "Two altars: from one the smoke rises straight up, and the owner of the other hangs his head and clenches his fists; a dark shadow crouches at the door, and a hand reaches toward him from heaven." },
  5: { ask: ["Enoch walked with God. How did it end?", 24, 24], cloze: ["walked with God", "God took him"],
       keys: [["Generations", "After God made man, one generation follows another, fathering sons and daughters", "5:1–20"], ["Walking", "Enoch walks with God three hundred years, and God takes him", "5:21–24"], ["Comfort", "Lamech names his son Noah, hoping he will comfort them in their toil", "5:25–32"]],
       pic: "A long family line, each generation walking forward hand in hand; one of them walks along the road with Someone walking beside him, and at the end of the road a door opens toward heaven." },
  6: { ask: ["Who found favor in Yahweh’s eyes?", 8, 8], cloze: ["Noah", "favor"],
       keys: [["Corrupt", "The world is corrupt before God, the earth is filled with violence, and Yahweh is grieved in his heart", "6:1–7"], ["Favor", "But Noah found favor in Yahweh’s eyes; he was a righteous man and walked with God", "6:8–13"], ["Ship", "God tells Noah to make a ship and establishes his covenant with him, and Noah does all that God commanded him", "6:14–22"]],
       pic: "A gloomy, violent land, and only one man quietly sawing wood in a corner; a huge ship is taking shape under his hands, and a beam of light from heaven falls on him." },
  7: { ask: ["Who shut Noah in the ship?", 16, 16], cloze: ["Yahweh", "shut him in"],
       keys: [["Enter", "Yahweh tells Noah to come with all his household into the ship, and Noah does everything that Yahweh commanded him", "7:1–9"], ["Shut", "On the day the flood comes, Yahweh himself shuts Noah in the ship", "7:10–16"], ["Waters", "The waters rise and cover all the high mountains; only Noah is left, and those who are with him in the ship", "7:17–24"]],
       pic: "A huge ship, its door being shut from the outside by a great unseen hand; outside the ship the waters fill the sky, and inside it a lamp is burning." },
  8: { ask: ["Whom did God remember, and what else with him?", 1, 1], cloze: ["God remembered Noah", "all the livestock"],
       keys: [["Remembered", "God remembers Noah and makes a wind pass over the earth, and the waters subside", "8:1–5"], ["Dove", "Noah sends out a dove; it brings back an olive leaf, and at last it does not return", "8:6–14"], ["Altar", "Noah goes out of the ship and builds an altar to Yahweh, and God promises not to curse the ground again", "8:15–22"]],
       pic: "A dove with an olive leaf in its beak flies toward the window of the ship; in the distance the mountaintops show above the water, and at the foot of a mountain a thin thread of smoke rises from a newly built altar." },
  9: { ask: ["What is the sign of God’s covenant?", 13, 13], cloze: ["I set my rainbow in the cloud", "sign of a covenant"],
       keys: [["Blessing", "God blesses Noah and his sons: be fruitful, multiply, and replenish the earth", "9:1–7"], ["Covenant", "God makes a covenant with Noah and every living creature: never again will a flood destroy the earth", "9:8–11"], ["Rainbow", "God sets the rainbow in the cloud as the sign of the covenant", "9:12–17"]],
       pic: "The sky after rain, with a great rainbow arching from one mountain peak to another; below, the ship rests quietly, and a family lifts their heads to look up." },
  10: { ask: ["When these peoples were divided in their lands, after what was each one divided?", 5, 5], cloze: ["divided in their lands", "after his language"],
       keys: [["Japheth", "The descendants of Japheth are divided in their lands, each after his language and family, in their nations", "10:2–5"], ["Ham", "The descendants of Ham include Cush, Mizraim and Canaan; Nimrod is a mighty hunter", "10:6–20"], ["Shem", "Shem is the father of all the children of Eber, and his descendants also form their own nations", "10:21–32"]],
       pic: "A great map, with three rivers each flowing off in a different direction; beside every river there are tents, villages and clothing of different styles, and in the sky a pair of hands keeps watch over the whole map." },
  11: { ask: ["What did they want to build, and for what purpose?", 4, 4], cloze: ["a city, and a tower", "make a name for ourselves"],
       keys: [["Tower", "The people want to build a city and a tower whose top reaches to the sky, to make a name for themselves", "11:1–4"], ["Scattered", "Yahweh comes down, confuses their language, and scatters them over the whole earth", "11:5–9"], ["Abram", "The line of Shem comes down to Terah, who becomes the father of Abram; Sarai is barren", "11:10–32"]],
       pic: "A brick tower rising higher and higher, the workers each speaking a different tongue and gesturing at one another; in the clouds at the top of the tower, a hand gently bends down to look at the city below." },
  12: { ask: ["What did Yahweh say to Abram?", 1, 1], cloze: ["Leave your country", "the land that I will show you"],
       keys: [["Call", "Yahweh calls Abram to leave his country and promises to make of him a great nation; all the families of the earth will be blessed through him", "12:1–4"], ["Altar", "Abram arrives in Canaan, and at Shechem and Bethel he builds an altar and calls on Yahweh’s name", "12:5–9"], ["Going down", "In a famine he goes down to Egypt and says that Sarai is his sister, and Yahweh sends plagues on Pharaoh", "12:10–20"]],
       pic: "An old man with his wife and his flocks, walking a road that leads far away; behind him is the home he knows, and ahead there is only a beam of light and an altar yet to be built." },
  13: { ask: ["What did Abram say to Lot, and why?", 8, 8], cloze: ["lift up your eyes", "to you and to your offspring"],
       keys: [["Strife", "Abram and Lot have great possessions, their herdsmen quarrel, and the land cannot support them both", "13:1–7"], ["Yielding", "Abram lets Lot choose first, and Lot chooses all the plain of the Jordan", "13:8–13"], ["Looking", "After Lot has left, Yahweh tells Abram to lift up his eyes and look, and promises the land to him and his offspring", "13:14–18"]],
       pic: "Two men stand on a height: one points toward the green plain, and the other quietly draws back to the hill country; behind him, the light of the sky spreads out to the east, west, south and north." },
  14: { ask: ["What did Melchizedek bring out when he came to meet Abram?", 18, 18], cloze: ["Melchizedek", "priest of God Most High"],
       keys: [["Battle", "Four kings plunder Sodom and carry off Lot; Abram leads three hundred eighteen men and brings him back", "14:1–16"], ["Blessing", "Melchizedek meets him with bread and wine and blesses Abram, and Abram gives him a tenth", "14:17–20"], ["Refusal", "Abram will not take the goods of the king of Sodom, so that no one can say he made Abram rich", "14:21–24"]],
       pic: "By night a small band quietly pursues the enemy army; after daybreak an old king, carrying bread and wine, meets the victors on the road, and in the distance another king holds out goods to him, and he pushes the hand back." },
  15: { ask: ["Abram believed in Yahweh. How did Yahweh regard that?", 6, 6], cloze: ["believed", "righteousness"],
       keys: [["Shield", "Yahweh says to Abram: “Don’t be afraid. I am your shield, your exceedingly great reward”", "15:1–5"], ["Believing", "Abram believed in Yahweh, who credited it to him for righteousness", "15:6–11"], ["Covenant", "The sun goes down and it is dark; a smoking furnace and a flaming torch pass between the pieces, and Yahweh makes a covenant with Abram", "15:12–21"]],
       pic: "A night sky full of stars, and an old man with his head tilted back; on the ground lie the divided sacrifices, and a smoking furnace and a torch pass slowly between them." },
  16: { ask: ["What name did Hagar give to Yahweh who spoke to her?", 13, 13], cloze: ["Yahweh who spoke to her", "a God who sees"],
       keys: [["Impatience", "Sarai is barren and gives her servant Hagar to Abram as a wife, and strife breaks out in the household", "16:1–6"], ["Flight", "Hagar flees from her mistress, and Yahweh’s angel finds her by a fountain of water in the wilderness", "16:7–12"], ["Seen", "Hagar calls Yahweh a God who sees, and later she gives birth to Ishmael", "16:13–16"]],
       pic: "A fountain of water in the wilderness, with a weary woman sitting beside it; an angel speaks to her out of the light, and she lifts her head, with both tears and light in her eyes." },
  17: { ask: ["When God appeared to Abram, how did he introduce himself?", 1, 1], cloze: ["God Almighty", "blameless"],
       keys: [["Blameless", "Yahweh appears to Abram at ninety-nine: “I am God Almighty. Walk before me and be blameless”", "17:1–2"], ["Name", "Abram is renamed Abraham and Sarai is renamed Sarah, and God promises to make him the father of many nations", "17:3–16"], ["Covenant", "God establishes an everlasting covenant with Isaac, with circumcision as the token of the covenant", "17:17–27"]],
       pic: "A white-haired old man lies face down on the ground, and a voice from heaven calls him by his new name; in the distance an old woman stands at the tent door, smiling behind her hand." },
  18: { ask: ["How did Yahweh respond when Sarah laughed to herself?", 14, 14], cloze: ["Is anything too hard for Yahweh", "Sarah will have a son"],
       keys: [["Welcome", "Abraham warmly welcomes three guests and prepares bread and a calf", "18:1–8"], ["Laughter", "Sarah laughs to herself in the tent, and Yahweh says, “Is anything too hard for Yahweh?”", "18:9–15"], ["Intercession", "Abraham pleads for Sodom, asking all the way down from fifty righteous to ten", "18:16–33"]],
       pic: "At the tent door an old man kneels to serve bread and a calf, and three guests sit under the tree; behind the tent an old woman covers her mouth with her hand, laughing and weeping at once." },
  19: { ask: ["When Lot lingered, what did the two men do?", 16, 16], cloze: ["he lingered", "merciful"],
       keys: [["Hurrying", "The angels hurry Lot to take his family out of Sodom, but Lot lingers", "19:1–15"], ["Led out", "Because Yahweh is merciful to Lot, the two men take him by the hand and lead them outside the city", "19:16–22"], ["Looking back", "Lot’s wife looks back and becomes a pillar of salt, and early in the morning Abraham sees the smoke going up", "19:23–29"]],
       pic: "Day is just breaking, and thick smoke rises from a city; two angels each lead a person by the hand up toward the mountains, and behind them one person stands still, looking back." },
  20: { ask: ["What did God say to Abimelech about withholding him?", 6, 6], cloze: ["integrity of your heart", "withheld you"],
       keys: [["Lie", "In Gerar Abraham says that Sarah is his sister, and Abimelech takes Sarah", "20:1–2"], ["Dream", "God speaks to Abimelech in a dream and withholds him from sinning against God", "20:3–7"], ["Prayer", "Abimelech restores Sarah, Abraham prays, and God heals Abimelech’s household", "20:8–18"]],
       pic: "By night a king lies on his bed, and in his dream a light speaks to him; after daybreak an old man lays his hand on the king’s head and prays for him." },
  21: { ask: ["God opened Hagar’s eyes. What did she see?", 19, 19], cloze: ["opened", "well of water"],
       keys: [["Laughter", "God visits Sarah as he had said; Isaac is born when Abraham is a hundred years old, and Sarah laughs", "21:1–8"], ["Casting Out", "Sarah wants Hagar and her son to leave, and God says he will make a nation of Ishmael’s offspring too", "21:9–13"], ["Well", "God hears the voice of the boy and opens Hagar’s eyes, and she sees a well of water", "21:14–21"]],
       pic: "In the tent an old man holds a newborn baby, and an old woman laughs out loud; in the other scene, a woman under a tree in the wilderness lifts her head, and a sparkling well of water appears before her eyes." },
  22: { ask: ["Isaac asked where the lamb for a burnt offering was. How did Abraham answer him?", 8, 8], cloze: ["God will provide himself", "the lamb"],
       keys: [["Test", "God tests Abraham and tells him to offer his only son Isaac as a burnt offering", "22:1–10"], ["Provide", "The angel stops his hand, God provides a ram in Isaac’s place, and that place is called “Yahweh Will Provide”", "22:11–14"], ["Blessing", "God swears by himself to bless him greatly; all the nations of the earth will be blessed by his offspring", "22:15–19"]],
       pic: "An altar on a mountain, and an old man’s upraised hand caught by an angel from heaven; in the thicket beside them, a ram’s horns are caught in the branches." },
  23: { ask: ["What did Abraham tell the children of Heth that he was?", 4, 4], cloze: ["stranger", "foreigner"],
       keys: [["Mourning", "Sarah lives one hundred twenty-seven years and dies in Hebron, and Abraham mourns and weeps for her", "23:1–2"], ["Purchase", "Abraham buys the cave of Machpelah from the children of Heth, weighing out four hundred shekels of silver to Ephron", "23:3–16"], ["Burial", "The field and the cave are deeded to Abraham as a burial place, and Sarah is buried there", "23:17–20"]],
       pic: "A white-haired old man bows to the people at the city gate, and the silver in his hand is weighed out piece by piece; on the hillside in the distance, the mouth of a cave waits quietly." },
  24: { ask: ["What does the servant say Yahweh did for him on the way?", 27, 27], cloze: ["led me on the way", "my master's relatives"],
       keys: [["Charge", "Abraham charges his old servant to go back to his own relatives to find a wife for Isaac, and not to take a daughter of the Canaanites", "24:1–9"], ["Prayer", "By the well the servant prays that God will give him success, and before he has finished speaking Rebekah comes out", "24:10–27"], ["Going", "Rebekah’s family says the thing proceeds from Yahweh, and Rebekah says, “I will go”", "24:28–67"]],
       pic: "Beside a well at dusk, a tired servant kneels by his camels and prays; a young woman comes walking with a water jar on her shoulder, and the evening glow in the sky stands open like a door." },
  25: { ask: ["How did Esau treat his birthright?", 34, 34], cloze: ["lentil stew", "despised his birthright"],
       keys: [["Gathered", "Abraham lives one hundred seventy-five years and is gathered to his people, and Isaac and Ishmael bury him", "25:1–18"], ["Struggle", "Isaac prays for Rebekah, who is barren; the twins struggle within her, and God says the elder will serve the younger", "25:19–26"], ["Despised", "For one bowl of lentil stew, Esau despises his birthright", "25:27–34"]],
       pic: "A hunter back from the field slumps down exhausted, his hand reaching for a steaming bowl of red stew; his younger brother at the tent door looks down at him, and on the ground behind lies a scroll with the birthright written on it." },
  26: { ask: ["What did Isaac do with the wells that had been dug in his father’s days?", 18, 18], cloze: ["dug them again", "his father had called them"],
       keys: [["Blessing", "Yahweh appears to Isaac and promises to be with him and bless him, and Isaac sows and reaps a hundredfold", "26:1–14"], ["Wells", "The Philistines had stopped the wells; Isaac digs his father’s wells again, and in the end he gains Rehoboth", "26:15–22"], ["Covenant", "Yahweh appears again at Beersheba; Abimelech sees that Yahweh is with him and comes to make a covenant with him", "26:23–33"]],
       pic: "A man in his prime kneels beside a dried-up old well, digging out the earth one shovelful at a time; clear water slowly wells up from the bottom, and in the distance someone lays down the stone in his hand." },
  27: { ask: ["When Isaac felt Jacob, what did he say?", 22, 22], cloze: ["come near", "the hands are the hands of Esau"],
       keys: [["Deceit", "Rebekah helps Jacob deceive: he puts on Esau’s clothes and goes in to Isaac wearing the goatskins", "27:1–29"], ["Blessing", "Isaac discovers that the blessing has already gone to Jacob; Esau cries out bitterly, and he too receives a blessing", "27:30–40"], ["Flight", "Esau hates Jacob and means to kill him; Rebekah tells Jacob to flee to Laban in Haran", "27:41–46"]],
       pic: "In a dim tent an aged father reaches out to feel the son kneeling before him; at the tent door the other son is standing outside, holding a bowl of hot broth in his hands." },
  28: { ask: ["What did Yahweh promise Jacob?", 15, 15], cloze: ["will keep you", "I will not leave you"],
       keys: [["Charge", "Isaac blesses Jacob and charges him not to take a wife from the daughters of Canaan, but to go to Paddan Aram", "28:1–9"], ["Dream", "Jacob dreams of a stairway set on the earth with its top reaching to heaven, and Yahweh promises to be with him", "28:10–15"], ["Vow", "Jacob wakes and says this is God’s house and the gate of heaven; he sets up a pillar and vows to give God a tenth", "28:16–22"]],
       pic: "In the wilderness a young man sleeps with his head on a stone; beside him a stairway rises to heaven, with light and figures going up and coming down on it." },
  29: { ask: ["Jacob served seven years for Rachel. How did those years seem to him?", 20, 20], cloze: ["the love he had for her", "a few days"],
       keys: [["Well", "Jacob meets Rachel by the well, rolls the stone from the well’s mouth, and waters her flock", "29:1–14"], ["Love", "Jacob loves Rachel and serves seven years for her, and they seem to him but a few days", "29:15–20"], ["Deceived", "Laban gives Leah to Jacob, and Jacob serves seven more years for Rachel; Yahweh sees that Leah is hated and opens her womb", "29:21–35"]],
       pic: "A young man rolls a great stone away from the mouth of a well, and a shepherdess stands beside him; in the other scene, a woman in a tent hangs her head, yet a beam of light from heaven falls on her." },
  30: { ask: ["God remembered Rachel. What did he do for her?", 22, 22], cloze: ["God remembered Rachel", "opened her womb"],
       keys: [["Rivalry", "Rachel and Leah compete with each other, each giving her servant to Jacob, and the children are born one after another", "30:1–21"], ["Remembered", "God remembers Rachel and listens to her, and she gives birth to Joseph", "30:22–24"], ["Wealth", "Jacob and Laban agree on his wages; God blesses him, and Jacob increases exceedingly", "30:25–43"]],
       pic: "Two women sit outside the tents, each holding a child, with a distance between them; one of them lifts her face to the sky, and a hand reaches down from heaven and rests gently on her shoulder." },
  31: { ask: ["What did Yahweh say to Jacob?", 3, 3], cloze: ["the land of your fathers", "I will be with you"],
       keys: [["Command", "Yahweh tells Jacob to return to the land of his fathers, and says, “I will be with you”", "31:1–16"], ["Flight", "Jacob leaves secretly with his family, and Laban overtakes him in the mountain of Gilead", "31:17–42"], ["Witness", "Jacob and Laban pile up a heap of stones as a witness, make a covenant with each other, and each goes his own way", "31:43–55"]],
       pic: "A caravan loaded with people and flocks hurries along by night; on the mountain two men stand facing each other with a heap of stones piled up between them, and a bright moon hangs overhead." },
  32: { ask: ["What did the man say Jacob’s name would now be, and why?", 28, 28], cloze: ["Israel", "fought with God and with men"],
       keys: [["Fear", "Jacob hears that Esau is coming to meet him with four hundred men; he is greatly afraid and divides the people into two companies", "32:1–8"], ["Prayer", "Jacob prays to God to deliver him from the hand of Esau, and he also prepares a present", "32:9–21"], ["Name", "At the ford of the Jabbok Jacob wrestles with a man; he receives the new name Israel, but he limps on his thigh", "32:22–32"]],
       pic: "By the river before dawn, a man and another figure are locked tightly together; a line of golden light shows on the horizon, his leg has given way, but his hands have not let go." },
  33: { ask: ["What did Jacob tell Esau that seeing his face was like?", 10, 10], cloze: ["the face of God", "pleased with me"],
       keys: [["Meeting", "Jacob divides his family into groups and goes on ahead of them himself, bowing to the ground seven times before he comes near to Esau", "33:1–3"], ["Embrace", "Esau runs to embrace Jacob, and the two of them weep; Jacob urges him again and again to accept the present", "33:4–11"], ["Settling", "Jacob goes to Succoth, and later he buys land at Shechem and builds an altar there", "33:12–20"]],
       pic: "On a road in the wilderness one man bows down to the ground, and another runs toward him with open arms; the two hold each other tightly, and their tears fall into the dust." },
  34: { ask: ["How did Jacob react when he heard what had happened to his daughter?", 5, 5], cloze: ["held his peace", "until they came"],
       keys: [["Violation", "Dinah goes out to see the daughters of the land and is defiled by Shechem", "34:1–5"], ["Deceit", "The sons of Jacob make circumcision the condition and answer Shechem and his father with deceit", "34:6–24"], ["The Sword", "Simeon and Levi kill the males of the city with the sword, and Jacob rebukes them for bringing trouble on him", "34:25–31"]],
       pic: "At a city gate an old father hangs his head in silence; behind him are two drawn swords, casting long shadows on the ground." },
  35: { ask: ["What did God say to Jacob?", 1, 1], cloze: ["go up to Bethel", "an altar to God"],
       keys: [["Purify", "Jacob tells his household to put away the foreign gods, purify themselves, and change their garments", "35:1–5"], ["Bethel", "Jacob returns to Bethel and builds an altar; God blesses him again and confirms his new name, Israel", "35:6–15"], ["Loss", "Rachel dies after giving birth, Isaac also dies, and Jacob’s family goes through bereavement", "35:16–29"]],
       pic: "A heap of old idols and earrings is buried under an oak tree; a family, changed into clean clothes, walks along the mountain road toward a newly built altar." },
  36: { ask: ["By what other name is Esau known?", 1, 1], cloze: ["before any king reigned", "reigned in the land of Edom"],
       keys: [["Edom", "Esau is Edom, and his generations are recorded here", "36:1–8"], ["Chiefs", "The descendants of Esau live in the hill country of Seir, and are chiefs according to their families", "36:9–30"], ["Kings", "Before any king reigned over the children of Israel, kings were already reigning one after another in the land of Edom", "36:31–43"]],
       pic: "A red mountain, and at its foot a long scroll of names is unrolled; beside every name a small lamp is shining." },
  37: { ask: ["What did the brothers do when they saw Joseph afar off?", 18, 18], cloze: ["conspired against him", "saw him afar off"],
       keys: [["Dreams", "Joseph has two dreams, and his brothers hate him all the more", "37:1–11"], ["Pit", "The brothers see Joseph, conspire against him, and throw him into a pit", "37:12–24"], ["Sold", "Judah proposes selling Joseph to the Ishmaelites, who take him to Egypt; Jacob thinks an evil animal has devoured him", "37:25–36"]],
       pic: "A boy in a coat of many colors is pushed down into a dry pit by one pair of hands after another; in the sky above the mouth of the pit, a sun, a moon and eleven stars quietly look down on him." },
  38: { ask: ["After Judah recognized the signet, the cord and the staff, what did he acknowledge?", 26, 26], cloze: ["Judah acknowledged", "She is more righteous than I"],
       keys: [["Promise", "Judah promises to give Shelah to Tamar, but keeps putting it off and does not do it", "38:1–11"], ["Scheme", "By a scheme Tamar claims back the right that is due to her, and keeps the signet, the cord and the staff", "38:12–23"], ["Acknowledged", "Judah recognizes his own signet, cord and staff, and acknowledges, “She is more righteous than I”", "38:24–30"]],
       pic: "At the city gate an old man looks at the signet, the cord and the staff in his hand and bows his head; before him a woman stands quietly, holding two babies in her arms." },
  39: { ask: ["When Joseph was in prison, how did Yahweh treat him?", 21, 21], cloze: ["Yahweh was with Joseph", "showed kindness to him"],
       keys: [["With him", "In Potiphar’s house Yahweh is with Joseph, and everything he does prospers", "39:1–6"], ["Running", "His master’s wife tempts Joseph; he says, “How can I do this great wickedness, and sin against God?” and leaves his garment and runs outside", "39:7–18"], ["Prison", "Joseph is put into prison, yet Yahweh is still with him and gives him favor in the sight of the keeper of the prison", "39:19–23"]],
       pic: "A garment is left lying at the door, and a young man runs out without looking back; in the other scene, a beam of light on the prison wall falls on a man bowed in prayer." },
  40: { ask: ["What did Joseph ask the chief cup bearer to do for him?", 14, 14], cloze: ["remember me", "bring me out of this house"],
       keys: [["Dreams", "In prison the chief cup bearer and the chief baker of the king of Egypt each dream a dream on the same night", "40:1–8"], ["Interpretations", "Joseph says interpretations belong to God, and interprets: the chief cup bearer will be restored and the chief baker hanged", "40:9–19"], ["Forgotten", "Everything happens just as Joseph interpreted, yet the chief cup bearer forgets him", "40:20–23"]],
       pic: "In a prison cell two men sit with troubled faces, and a young man between them listens as they tell their dreams; outside the cell a man walks past carrying a cup of wine, and does not look back." },
  41: { ask: ["How did Joseph answer Pharaoh?", 16, 16], cloze: ["It isn't in me", "an answer of peace"],
       keys: [["Dreams", "Pharaoh has two dreams: seven cattle and seven heads of grain", "41:1–8"], ["Interpretation", "Joseph says, “It isn’t in me”; God has shown Pharaoh what he is about to do: seven years of plenty and seven years of famine", "41:9–36"], ["Raised up", "Pharaoh sets Joseph over all the land of Egypt; he stores up grain in the years of plenty and opens the storehouses to sell it in the famine", "41:37–57"]],
       pic: "A great storehouse piled full of grain, and a young governor dressed in fine linen standing at its door; the people lined up in the distance have all come from every land to buy grain." },
  42: { ask: ["What did the brothers say to one another?", 21, 21], cloze: ["guilty concerning our brother", "this distress has come upon us"],
       keys: [["Recognition", "Joseph recognizes his brothers, but they do not recognize him", "42:1–8"], ["Test", "Joseph says they are spies and requires them to bring their youngest brother to prove otherwise", "42:9–20"], ["Remorse", "The brothers say to one another, “We are certainly guilty concerning our brother,” and Joseph hears it, turns away and weeps", "42:21–38"]],
       pic: "A governor in his robes of office stands with his back to a group of men bowed to the ground, his shoulders trembling slightly; his hand covers his face, and he does not let them see his tears." },
  43: { ask: ["What did Judah tell his father he was willing to do to answer for his brother?", 9, 9], cloze: ["I'll be collateral for him", "bear the blame forever"],
       keys: [["Surety", "Judah stands surety for Benjamin before his father, willing to bear the blame forever", "43:1–14"], ["Present", "The brothers come to Joseph’s house, bringing a present and double the money", "43:15–25"], ["Feast", "Joseph sees Benjamin and weeps, and then his brothers eat and drink and are merry with him", "43:26–34"]],
       pic: "A long table, with different people seated apart on its two sides; the governor at the head quietly wipes away tears, and the largest portion on the table is set before the youngest brother." },
  44: { ask: ["What did Judah ask of Joseph?", 33, 33], cloze: ["instead of the boy, my lord's slave", "go up with his brothers"],
       keys: [["Cup", "Joseph orders the silver cup to be put in Benjamin’s sack, and the steward overtakes them", "44:1–10"], ["Search", "The steward finds the silver cup; they all tear their clothes and return to Joseph’s house", "44:11–17"], ["Substitute", "Judah is willing to be a slave in Benjamin’s place, and begs Joseph to let the boy go back", "44:18–34"]],
       pic: "In the governor’s house a man kneels, pointing to the boy behind him and laying his own hand on his chest, as if to say: let me take his place." },
  45: { ask: ["Who does Joseph say it was that sent him to Egypt?", 8, 8], cloze: ["sent me here", "God"],
       keys: [["Recognition", "Joseph cannot control himself and says to his brothers, “I am Joseph! Does my father still live?”", "45:1–4"], ["Sent", "Joseph says it was God who sent him ahead of them, to preserve life", "45:5–15"], ["Summons", "Pharaoh gives orders to bring Jacob’s whole household down to Egypt; when Jacob hears that Joseph is still alive, his spirit revives", "45:16–28"]],
       pic: "A governor sends all his servants out and faces a group of stunned men alone; his tears are falling, yet he opens his arms wide." },
  46: { ask: ["How did God promise Jacob that he would go with him?", 4, 4], cloze: ["go down with you", "bring you up"],
       keys: [["Sacrifice", "Jacob comes to Beersheba and offers sacrifices, and God speaks to him in the visions of the night", "46:1–4"], ["With you", "God promises to go down with him into Egypt and surely to bring him up again; the household of seventy comes into Egypt", "46:5–27"], ["Reunion", "Joseph goes to meet his father, and weeps on his neck a good while", "46:28–34"]],
       pic: "Outside a tent at night an old man looks up at the starry sky; a light falls gently on him, and in the distance a wagon is waiting to carry them south." },
  47: { ask: ["What did Jacob tell Pharaoh about the days of his life?", 9, 9], cloze: ["one hundred thirty years", "few and evil"],
       keys: [["Dwelling", "Jacob’s household lives in the land of Goshen; Pharaoh lets them dwell in the best of the land", "47:1–12"], ["Famine", "The famine makes the Egyptians give up all their money, their livestock and their land in exchange for food", "47:13–26"], ["Oath", "Jacob makes Joseph swear to bury him in the burying place of his fathers", "47:27–31"]],
       pic: "A white-haired old man stands before the king, both hands lifted to bless him; outside the window are desolate fields, and in the distance a stretch of rich pasture." },
  48: { ask: ["What kind of God does Jacob say God is?", 15, 16], cloze: ["fed me all my life long to this day", "bless the lads"],
       keys: [["Seeing", "Jacob says, “I didn’t think I would see your face, and behold, God has let me see your offspring also”", "48:1–12"], ["Hands", "Jacob crosses his hands, laying his right hand on the head of Ephraim the younger and his left hand on the head of Manasseh the firstborn", "48:13–20"], ["Blessing", "Jacob says God will be with you and bring you again to the land of your fathers", "48:21–22"]],
       pic: "An aged father sits on his bed with his crossed hands laid on the heads of two boys; their father beside them bends over to watch, with both tears and light in his eyes." },
  49: { ask: ["From whom did Jacob say the scepter will not depart?", 10, 10], cloze: ["depart from Judah", "obedience of the peoples"],
       keys: [["Gathering", "Jacob calls his sons to gather together, so that he may tell them what will happen to them in the days to come", "49:1–2"], ["Blessing", "Jacob blesses his twelve sons, each according to his own blessing, and among them he says that the scepter will not depart from Judah", "49:3–28"], ["Burial", "Jacob charges them to bury him in the cave of Machpelah with his fathers, and then he breathes his last", "49:29–33"]],
       pic: "An old man lies on his bed, with his twelve sons gathered around it; one by one he reaches out and lays his hand on them, and a lamp at the head of the bed lights up their faces brightly." },
  50: { ask: ["What did Joseph tell his brothers that God had meant it for?", 20, 20], cloze: ["God meant it for good", "save many people alive"],
       keys: [["Weeping", "Joseph weeps for his father, the Egyptians weep for seventy days, and Joseph keeps his oath and buries his father in the land of Canaan", "50:1–14"], ["Forgiveness", "The brothers fear that Joseph will pay them back, but Joseph says, “Don’t be afraid”; God meant it for good", "50:15–21"], ["Oath", "As he is dying Joseph says, “God will surely visit you,” and takes an oath from them to carry up his bones", "50:22–26"]],
       pic: "A governor holds his brothers’ hands in his own, and his tears fall on their hands; outside the window behind him lies a golden field, and in the distance is the road that leads to Canaan." }
};
const MEM_TIPS = [
  ["Close the book and recall", "Recalling a lesson once with the book closed does more than reading it ten times. It is fine if nothing comes: that moment of straining to remember is the memory taking root."],
  ["Come back after a few days", "We forget fastest in the first day or two after reading. Pull it back just before it slips away and it stays much longer — which is why the reviews come 1, 3, 7, 21 and 60 days apart."],
  ["Less is more", "Take away just one key verse and three keys from each chapter. What you can hold is what you can carry."],
  ["Add a picture", "Words plus a picture give memory one more handle. Call up the picture, and the verse comes back with it."],
  ["Connect it to yourself", "Ask, “What does this have to do with me?” What touches your own life, the heart keeps without being told."],
  ["Tell one person", "You have really understood something when you can tell it to someone else. And the one doing the telling remembers it best."],
  ["Thirty seconds before sleep", "Run the key verse through your mind as you go to bed; while you sleep, your brain files it away for you."]
];

/* 321 Bible Study Notes · Keep it in your heart (mem321.en.js — English edition of mem321.js)
   通用程式：不含題庫、不寫死書卷名。上方開頭由 assemble_en.py 產生：
     MEM_BOOK（書名）、MEM_REF（引用經節時的書名，例：Psalm）、MEM_ABBR（金句出處裡出現的書名簡稱）、
     MEM_UNIT（Chapter／Psalm）、MEM_APP（App 名稱）、MEM_BANK（題庫）、MEM_TIPS（七個要訣）。
   進度存在 S.mem（cards／ch／streak），資料結構與卡片代號（n.v n.r n.k n.w n.qN）和中文版 mem321.js 相同。
   與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak、D。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* after the Nth good answer, come back in this many days */
const MEM_MAX = 12;                         /* cards per day — about three minutes */
const MEM_U = String(MEM_UNIT).toLowerCase();

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memPl(n, one, many){ return n + ' ' + (n === 1 ? one : many); }
function memRef(n){   /* "Phil 1:21" / "Ps 1:2--3" → "Philippians 1:21" / "Psalm 1:2–3" */
  let r = String(meta(n).mv.r).replace(/(\d+)--(\d+)/g, function(m, a, b){ return a === b ? a : a + '\u2013' + b; }).trim();
  const ab = [MEM_BOOK].concat(MEM_ABBR || []).sort((a, b) => b.length - a.length);
  for (let i = 0; i < ab.length; i++){ if (r.indexOf(ab[i] + ' ') === 0){ r = MEM_REF + r.slice(ab[i].length); break; } }
  return r;
}
function memAskRef(n){ const k = MEM_BANK[n].ask; return MEM_REF + ' ' + n + ':' + k[1] + (k[2] > k[1] ? '\u2013' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(' '); }   /* the answer is the Bible text itself, never a paraphrase */
function memAskHtml(n){ return `<p style="margin:0">\u201C${esc(memAskTxt(n))}\u201D</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){   /* recall questions come from PHP_ASSESS when the page has an English one; otherwise there are simply none */
  try { const q = (typeof PHP_ASSESS !== 'undefined' && PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; return q.map(x => (x && !/[\u3400-\u9fff]/.test(String(x.q))) ? x : null); } catch(e){ return []; }
}
function memBlank(n){   /* each cloze phrase → a private-use placeholder, so a later phrase can never match inside an earlier one */
  let t = meta(n).mv.t;
  (MEM_BANK[n].cloze || []).forEach((w, i) => { const k = t.indexOf(w); if (k >= 0) t = t.slice(0, k) + String.fromCharCode(0xE000 + i) + t.slice(k + w.length); });
  return t;
}
function memGap(w){ const g = String(w).replace(/[^\s]/g, '_'); return g.length < 3 ? '___' : g; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = i < 0 ? '' : ref.slice(0, i), cv = ref.slice(i + 1), cz = MEM_BANK[n].cloze || [];   /* the reference is part of what we memorise: it is blanked too */
  return esc(memBlank(n)).replace(/[\uE000-\uE00F]/g, c => { const w = esc(cz[c.charCodeAt(0) - 0xE000]); return open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${memGap(w)}</span>`; })
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">__:__</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }
function memWho(n){ const b = MEM_BANK[n]; return (b && b.who) ? `<p class="muted sm mem-who" style="margin:14px 0 6px">These are the words of ${esc(b.who)}, not God\u2019s own words \u2014 we memorise them to practise the verse itself.</p>` : ''; }

/* ---------- cards ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => { if (q) a.push('q' + i); }); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = String(id).split('.'), n = +p[0], k = p[1], b = MEM_BANK[n]; if (!b || !k) return null;
  const m = meta(n); if (!m || !m.mv) return null;
  if (k === 'v') return { n, kind:'self', tag:'Key verse', q:`What is the key verse of ${MEM_UNIT} ${n}? Say it from memory, reference included.`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'Reference', q:`\u201C${m.mv.t}\u201D \u2014 which book, chapter and verse is this?`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'Three keys', q:`What are the three keys for ${MEM_UNIT} ${n}, and what does each one stand for?`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'Recall the text', q:b.ask[0] + ' (' + MEM_UNIT + ' ' + n + ')', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'Recall question', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('Added to your review \u2014 it starts tomorrow'); render();
}
function memRate(id, g){   /* g: 2 got it, 1 hazy, 0 forgot.（中文版叫 memGrade；英文頁主程式自己有一個 memGrade(n, ok) 給舊的金句複習用，這裡改名以免蓋掉它） */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- the Memory tab of each chapter ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* a few words blanked → (Show answer) whole verse → (Cover it all again) whole verse covered → (Show answer) … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = 'Show answer'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = 'Cover it all again'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* tap the verse: cover it / bring it back */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + ' ' + memRef(n) + '.', 'Key verse'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `${MEM_REF} ${n} \u2014 ${m.t}\n\u201C${m.mv.t}\u201D (${memRef(n)})\nThree keys: ${b.keys.map(x => x[0] + ' \u2014 ' + x[1]).join('; ')}\n`;
  if (st.rec.trim()) t += `What I received: ${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `Doing it today: when ${st.when.trim() || '___'}, I will ${st.act.trim() || '___'}.\n`;
  t += '\u2014 ' + MEM_APP;
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('Copied \u2014 paste it to the person you want to tell'); return; } catch(e){}
  prompt('Copy the text below', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">Ready \u2014 show the answer</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">1 \u00B7 One verse to take with you</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">Tap the verse to cover it, reference and all, and try to say it from memory. Tap again to bring it back.</p>
    <p class="muted" style="margin:0 0 6px">A few words and the reference are blanked out below. Fill them in silently, then check:</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">Show answer</button><button class="btn" onclick="memSay(${n})">\uD83D\uDD0A Hear the verse</button></div>${memWho(n)}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">2 \u00B7 Three keys</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join('<span class="muted"> \u00B7 </span>')}</p>
    <p class="muted" style="margin:0 0 4px">Recall what each one stands for before you open it. Tap an answer to cover it again.</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${esc(x[0])}</b> \u2014 what is it?</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">3 \u00B7 One picture</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">Close your eyes and look at this picture once in your mind.</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">4 \u00B7 Close the book and recall</p><p class="muted" style="margin:0 0 4px">Without looking back at the lesson, say your answer first (out loud is even better), then check. It\u2019s fine if nothing comes.</p>
    <p class="muted sm" style="margin:0 0 4px">Once you have seen an answer, tap it to cover it, think it over and say it; tap again to check yourself.</p>
    ${ask('1. ' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2. In your own words: what is the one most important thing in this ' + MEM_U + '?', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3. What is this ' + MEM_U + ' asking me to do this week?', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">5 \u00B7 God\u2019s word to me</p><p class="muted" style="margin:0 0 8px">What did God say to me in this ${MEM_U}? One sentence is enough.</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="The biggest thing I received from this ${MEM_U} is\u2026">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">6 \u00B7 Do it today</p><p class="muted" style="margin:0 0 8px">Name the time and the place, and it becomes much easier to do.</p>
    <p style="margin:0 0 6px">Today, when</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="e.g. dinner is over; the meeting is about to start" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">I will</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="e.g. say one word of thanks to my wife" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">7 \u00B7 Tell one person</p><p class="muted" style="margin:0 0 10px">Pass the key verse, the three keys and what you received on to your \u201C2\u201D (your spiritual companion) or your home group. Say it once, and you are the one who remembers it best.</p>
    <button class="btn" onclick="memShare(${n})">Share this ${MEM_U}</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">8 \u00B7 Come back to it in a few days</p>`
    + (st.on ? `<p style="margin:0 0 10px">\u2713 This ${MEM_U} is in your review. Cards that fall due appear under \u201CToday\u2019s review\u201D on the home page.</p><button class="btn" onclick="go('today')">Back to home</button>`
             : `<p style="margin:0 0 10px">Add this ${MEM_U} to \u201CToday\u2019s review\u201D: you recall it once tomorrow, then on day 3, day 7, day 21 and two months on \u2014 about three minutes each time.</p><button class="btn pri" onclick="memOn(${n})">Add to daily review</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">Thirty seconds before sleep: tonight, run the key verse through your mind once.</p></div>`;
  h += `<details class="card mem-c"><summary><b>Why does this make it stick? Seven tips</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}. ${esc(t[0])}</b><br><span class="muted">${esc(t[1])}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">Method only loosens the soil and waters it; it is the Holy Spirit who makes the truth take root and bear fruit. \u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p></details>`;
  return h + '</div>';
}
/* the summary card at the end of the Lesson tab */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  return memWho(n) + `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">Keep it in your heart</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">Tap the verse to cover or show it, reference included</p>
    <p style="margin:0 0 12px">Three keys: ${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join(' \u00B7 ')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">Do the memory practice</button>
    <p class="muted sm" style="margin:10px 0 0">Before you go: closing the lesson and recalling it once keeps it longer than reading it again.</p></div>`;
}
/* "Today's review" on the home page */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length, eb = '<p class="eyebrow">Today\u2019s review</p>';
  const last = MEM_BANK[S.last] ? S.last : +Object.keys(MEM_BANK)[0];
  if (!total) return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px">What we read, we soon forget. When you finish a ${MEM_U}, do the practice on its Memory tab and add it to your review \u2014 step by step the truth is stored in your heart.</p><button class="btn" onclick="go('course',${last},'mem')">Memory practice for ${MEM_UNIT} ${last}</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0, skt = sk ? ` ${memPl(sk, 'day', 'days')} in a row.` : '';
  if (due){ const k = Math.min(due, MEM_MAX); return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px"><b class="mem-key">${k}</b> ${k === 1 ? 'card is' : 'cards are'} due today \u2014 about three minutes.${skt}</p><button class="btn pri" onclick="memOpen()">Start the review</button></div>`; }
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home">${eb}<p style="margin:0">${memDoneToday() ? '\u2713 Today\u2019s review is done.' : 'No cards are due today.'}${skt}${nx ? ` Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : ''}</p></div>`;
}

/* ---------- the review screen (an overlay on top of everything) ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('No cards are due today'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* mix the chapters */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>Today\u2019s review \u00A0 ${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body"><p class="eyebrow">${MEM_UNIT} ${c.n} \u00B7 ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* shuffle the options so that "the second one" is never the thing remembered */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">Answer in your mind (or out loud) first, then check.</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">Show answer</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>How well did you remember it?</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">Forgot</button><button class="btn" onclick="memAns(1)">Hazy</button><button class="btn pri" onclick="memAns(2)">Got it</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? 'That\u2019s right.' : 'Take it in once more:'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">Next card</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* a forgotten card comes round once more at the end of this session (not scored twice) */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>Today\u2019s review</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">\u2713</p><p class="mem-ques">Today\u2019s review is done</p>
    <p>You remembered ${MEM_ST.ok} of ${memPl(MEM_ST.all, 'card', 'cards')}.${r.streak.n > 1 ? ` ${r.streak.n} days in a row.` : ''}</p>
    <p class="muted">${left ? `${memPl(left, 'more card is', 'more cards are')} due \u2014 they can wait until tomorrow.` : (nx ? `Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : '')}</p>
    <p class="muted" style="margin:22px 0">\u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p>
    <button class="btn pri mem-wide" onclick="memClose()">Done</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.65;overflow-wrap:break-word}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.55;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:4px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:23px;line-height:1.4;margin:0 0 8px}.mem-key{color:var(--pine);font-size:1.08em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px;white-space:normal;max-width:100%;text-align:left}.mem-top .btn{white-space:nowrap;flex:none}.mem-top span{min-width:0}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.65;overflow-wrap:break-word}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.45;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.5;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px;text-align:center!important}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px;text-align:center!important}`;
  document.head.appendChild(st);
  /* this file loads after the main script: the home page has already been drawn once, so draw it again to let "Today's review" appear */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習。
   英文頁與中文頁的 S 是分開存的、但 eco321.due 用同一個卷代號：英文頁有卡片才寫入；沒有卡片時，只清掉「自己上次寫的」，不去刪中文頁寫的。 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'), mk = 'eco321.due.en.' + id; if (n){ o[id] = by; localStorage.setItem(mk, '1'); } else if (localStorage.getItem(mk)){ delete o[id]; localStorage.removeItem(mk); } else return; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
