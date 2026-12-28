/* Lời dịch tiếng Anh cho phần HƯỚNG DẪN của từng bài (29-11-2026), dùng khi người học chọn English.
   Không thay dữ liệu bài: lời bài, từ khó, câu cần học vẫn ở data/bai-hat.js và luôn giữ tiếng Việt.
   Theo mã bài: cungChoi (nguoi, cho, anToan), thuThach (cùng thứ tự với bài), diBan, goiY (theo bước).
   goiY (07-12-2026): không hiện trong bài nữa; cổng sinh chung/goi-y-goc.js từ đây (node tools/tao-goi-y-goc.js) cho Sổ tay #goc-hatca.
   Từ tiếng Việt trong ngoặc kép là chữ của bài, giữ nguyên. Sửa câu tiếng Việt ở data/bai-hat.js thì sửa câu dịch ở đây. */
window.HAT_CA_EN = {
  nguon: {
    "Đồng dao dân gian Việt Nam": "Vietnamese folk chant (đồng dao)",
    "Đồng dao, ca dao dân gian Việt Nam": "Vietnamese folk chant and folk verse (đồng dao, ca dao)",
    "Vè dân gian Việt Nam": "Vietnamese folk list-rhyme (vè)",
    "Vè nói ngược, dân gian Việt Nam": "Vietnamese topsy-turvy folk rhyme (vè nói ngược)",
    "Đồng dao, dân ca Nam Bộ": "Folk chant and folk song of Southern Vietnam",
    "Hát ru dân gian xứ Huế (Trung Bộ)": "Folk lullaby of Huế (Central Vietnam)",
    "Dân ca đồng bằng Bắc Bộ": "Folk song of the Northern delta",
    "Hát ru dân gian Bắc Bộ": "Folk lullaby of Northern Vietnam",
    "Dân ca Nam Bộ": "Folk song of Southern Vietnam",
    "Hát ru dân gian Bắc Bộ, lời ca dao “Con cò mà đi ăn đêm”": "Folk lullaby of Northern Vietnam, words from the folk verse “Con cò mà đi ăn đêm”",
    "Hát ru dân gian Nam Bộ": "Folk lullaby of Southern Vietnam"
  },
  mien: { "Bắc Bộ": "Northern Vietnam", "Trung Bộ": "Central Vietnam", "Nam Bộ": "Southern Vietnam" },
  // Tên trò chơi dân gian (trường troChoi của bài): ở English hiện kèm chú thích tiếng Anh, tên tiếng Việt giữ nguyên (lang="vi").
  troChoi: {
    "Bắt ngón tay": "Catch the finger", "Chọn người": "Pick a friend", "Cưỡi ngựa que": "Stick-horse riding",
    "Dắt tay đi chơi": "Walk hand in hand", "Gõ trống theo nhịp": "Drum to the beat", "Kéo cưa": "Saw back and forth", "Kiến leo cành": "Ant climbs the branch",
    "Làm voi đi": "Walk like an elephant", "Lộn cầu vồng": "Rainbow flip", "Mèo đuổi chuột": "Cat chases mouse",
    "Múa cánh cò": "Stork-wing dance", "Mẹ dắt con qua cầu": "Mother leads child across the bridge",
    "Ngắm trăng Trung thu": "Mid-Autumn moon watching", "Nói ngược, làm ngược": "Say it backwards, do it backwards",
    "Nối vòng cây trái": "Fruit-tree circle", "Ru em búp bê": "Rock the doll to sleep", "Rồng rắn": "Dragon-snake chain",
    "Vỗ tay đôi theo nhịp": "Partner clapping to the beat", "Đoán tay": "Guess which hand", "Đuổi bắt": "Tag",
    "Đóng vai": "Role play", "Đếm chân": "Count the legs", "Đố tên chim": "Name that bird"
  },

  bai: {
    "dung-dang-dung-de": {
      nguoi: "3 or more players – the more, the merrier",
      cho: "A yard or a living room",
      anToan: "Play in an open space on a non-slippery floor; walk slowly and don't pull your friends' hands hard.",
      thuThach: ["Say the whole chant by heart for your grandparents or parents", "Play “Dắt tay đi chơi” with your brothers, sisters or friends", "Ask your parents: Do we have a “cậu” and a “mợ”? Where do they live?"],
      diBan: "This chant has many versions: some places say “Đến ngõ nhà trời” or “Ngồi xệp xuống đây”. This corner uses the most common version.",
      goiY: {
        nghe: "Chant along to the beat 2–3 times before memorising, one clap per syllable. Four-syllable lines help learners say each syllable fully and each tone clearly. Choose the “Slow” beat the first time.",
        hieu: "Talk about the mother's side of the family: “cậu” is the mother's brother; “mợ” is his wife. Explain that “xì xà xì xụp” is just a fun sound for the rhythm – no need to look for a meaning.",
        nho: "Memorise by hiding words little by little: each round hides more words and the learner reads aloud. Don't interrupt mistakes; wait until the end, then read that line again together.",
        choi: "The rhyme-matching cards help learners hear rhymes: dẻ – trẻ, quê – dê. Ask: “Can you find another word that rhymes with ‘gà’?” (nhà, ba, hoa…).",
        cungChoi: "This is a real folk game. Play it together at home, or let the whole class play at break time. Teachers can use this chant as a 3-minute warm-up."
      }
    },
    "chi-chi-chanh-chanh": {
      nguoi: "3 or more players",
      cho: "Sitting around a table, on a mat or on the floor",
      anToan: "Close your hand gently, don't dig in with your nails, and don't yank your friends' fingers.",
      thuThach: ["Say the whole chant by heart for your grandparents or parents", "Play “Chi chi chành chành” with the whole family – everyone takes a turn as “it”", "Ask your grandparents or parents: When you were little, did you say this chant the same way?"],
      diBan: "Common version; other versions say “Bắt dế đi tìm” or “Cấp kế đi tìm”, and some add “Đóng sập cửa vào”. Many words are very old, and people explain them differently.",
      goiY: {
        nghe: "Short four-syllable lines, many with the rhymes “anh”, “ưa”, “ương”: clap once for each syllable. On “ập”, everyone closes their hand for fun.",
        hieu: "Many words are very old; even adults explain them differently. Tell learners the chant is mainly for keeping the rhythm while playing – they don't need to understand every word.",
        nho: "Only 6 lines: play the finger game a few times and it's memorised. When hiding words, remind learners of the rhyme pairs: chành – đanh, lửa – ngựa.",
        choi: "After the card game, ask: “Can you find a word that rhymes with ‘ngựa’?” (cửa, lửa, bữa…).",
        cungChoi: "This game can be played right at the dinner table or while waiting. An adult is “it” first, chanting slowly and then faster to make it exciting."
      }
    },
    "keo-cua-lua-xe": {
      nguoi: "2 players (or a child and an adult)",
      cho: "Sitting on the floor, a mat or a rug",
      anToan: "Pull gently, no jerking; sit on a rug so nobody gets hurt if they fall back.",
      thuThach: ["Say the whole chant by heart for your grandparents or parents", "Play “Kéo cưa” with an adult at home", "Ask your parents: In the old days, what did people use to saw wood? What things at home are made of wood?"],
      diBan: "Common version; another well-known version goes: “Kéo cưa lừa xẻ / Làm ít ăn nhiều / Nằm đâu ngủ đấy / Nó lấy mất cưa / Lấy gì mà kéo”. This corner uses the “Ông thợ nào khoẻ” version.",
      goiY: {
        nghe: "Only 5 lines of 4 syllables. Sit facing an adult and push and pull hands to the beat while chanting: the body remembers the beat, the mouth remembers the words.",
        hieu: "Explain that “cơm vua” is the prize, and “bú tí mẹ” is friendly teasing, not a put-down. You can add: before power saws, two sawyers pulled a hand saw all day.",
        nho: "The rhyme pair vua – thua helps with the last two lines. When hiding words, chant slowly and let the learner say the last word of each line.",
        choi: "Ask: “Which word rhymes with ‘cưa’?” (lừa, mưa, trưa…). Mention that the “Làm ít ăn nhiều” version is also “Kéo cưa lừa xẻ”.",
        cungChoi: "Good for young children: an adult sits opposite and pulls gently. Older children can play with a friend of the same age."
      }
    },
    "nu-na-nu-nong": {
      nguoi: "3 or more players",
      cho: "Sitting in a row on a mat, a rug or a step",
      anToan: "Tap gently with your hand, don't hit your friends' legs hard; sit on a rug or mat so it's soft.",
      thuThach: ["Say the whole chant by heart for your grandparents or parents", "Play “Nu na nu nống” with at least 3 people at home", "Try a food from the chant with your parents: sweet potato, sticky rice or sweet soup (chè)"],
      diBan: "Common version; other versions say “Bụt ngồi bụt khóc”, “Con gà ú ù”, “Nhà tôi cũng nấu chè”.",
      goiY: {
        nghe: "10 lines of 4 syllables. Chant slowly and tap the learner's foot once per syllable: they listen and count the beat with their body.",
        hieu: "The chant lists things, animals and foods familiar in the countryside. Ask whether the learner has tried sweet potato, sticky rice or chè – which is tastiest? “Phật” and “mụ” are there for the rhyme; no need to explain them in detail.",
        nho: "Many rhymes link the lines: nống – cống, trong – ong, ngoài – khoai… Point out that the last word of one line calls up a word in the next.",
        choi: "Show how rhymes link lines: “nống” in line 1 rhymes with “cống” in line 2. This is how chants help people remember the words.",
        cungChoi: "A good game for the whole family sitting on a mat. An adult is “it” first so the learner gets used to the beat, then the learner takes a turn."
      }
    },
    "tap-tam-vong": {
      nguoi: "2 or more players",
      cho: "Anywhere: at home, in the car, outdoors",
      anToan: "Only use objects bigger than a coin and never put them in your mouth; children under 3 just watch and don't hold small seeds.",
      thuThach: ["Say the whole chant by heart for your grandparents or parents", "Play “Tập tầm vông” 5 rounds with someone at home", "Hide a different object and say its name in Vietnamese"],
      diBan: "Common version; another version adds “Tay nào không / Tay nào có?”. The children's song “Tập tầm vông” by a named composer is a different piece; this corner only uses the folk chant.",
      goiY: {
        nghe: "Very short lines (3–4 syllables), good for beginners. Stress the two different tones: “có” (rising tone) and “không” (level tone).",
        hieu: "The opposites “có – không” are the focus. Ask: “Tay này có hay không?” and let the learner answer with a full sentence: “Tay này có.”",
        nho: "Lots of repetition; just remember the two pairs “vông – không” and “vó – có”.",
        choi: "After the cards, play the real guessing game and practise saying: “Tay trái có”, “Tay phải không”.",
        cungChoi: "Good while waiting (in the car, at the clinic). The adult speaks slowly and lets the learner ask with a sentence: “Tay nào có?”"
      }
    },
    "rong-ran-len-may": {
      nguoi: "5 or more players",
      cho: "A large yard, a lawn or a school playground",
      anToan: "Play on flat ground with no hard objects; run at a steady pace and don't yank shirts; with a big group, make several short dragons.",
      thuThach: ["Say the whole chant by heart for your grandparents or parents", "Play “Rồng rắn lên mây” with friends at break time", "Ask your grandparents or parents: When you were little, what did the “doctor” in the game answer?"],
      diBan: "Common version; other versions: “Có cây núc nắc”, “Có nhà hiển binh”, “Thầy thuốc có nhà hay không?”. The question-and-answer between the doctor and the dragon differs from place to place.",
      goiY: {
        nghe: "Chant while the group weaves along in a line: one step per syllable. The last line is a question: “Có nhà hay không?”.",
        hieu: "“Điểm binh” is an old word; it's enough to know it means “counting soldiers”. Add that “thầy thuốc” is the old word for a doctor.",
        nho: "Short, 5 lines. Learn it by really playing: say it aloud each time the dragon comes to ask the doctor.",
        choi: "Ask: “Which word rhymes with ‘mây’?” (cây, bay, tay…).",
        cungChoi: "A very active game, good for break time. The teacher can be the doctor in the first round to show the questions and answers, and remind everyone not to pull shirts."
      }
    },
    "tha-dia-ba-ba": {
      nguoi: "4 or more players",
      cho: "A large yard or lawn; draw two lines about 3–4 steps apart as the “river”",
      anToan: "Only tag gently with your hand, no pushing; flat, non-slippery ground; never play near a real river or lake.",
      thuThach: ["Say the whole chant by heart for your grandparents or parents", "Use the chant to choose who is “it” in another game", "Ask your parents: Where do leeches live? Are there many leeches in Vietnamese rice fields?"],
      diBan: "Common version; another version says “Nhà nấy phải chịu”; some places say a few middle lines differently.",
      goiY: {
        nghe: "Even four-syllable lines; point to one player per syllable so learners see that chants are used for “counting out”.",
        hieu: "The chant mentions many old kitchen things: fish sauce, salt, pepper, a clay pot, green tea. Show the pepper and fish sauce in your kitchen. The lines “Chớ bắt đàn bà / Phải tội đàn ông” are there for the rhyme and don't put anyone down.",
        nho: "Point out the lines that start with “Đổ”: đổ mắm, đổ chuối, đổ niêu, đổ phải nhà nào.",
        choi: "The pairs muối – chuối, tiêu – niêu help learners hear the rhymes “uôi”, “iêu”. Ask for words that rhyme with “bông” (ông, sông, không…).",
        cungChoi: "A running game, good for break time. Draw a narrow “river” for young children and a wider one for older ones."
      }
    },
    "lon-cau-vong": {
      nguoi: "Pairs; the more pairs playing at once, the more fun",
      cho: "An open space indoors or outdoors",
      anToan: "Turn slowly and don't twist your partner's arms; it's easier when partners are about the same height.",
      thuThach: ["Say the whole chant by heart for your grandparents or parents", "Play “Lộn cầu vồng” with a brother, sister or friend – turn 3 times without letting go", "Next time you see a rainbow, say it out loud in Vietnamese: “Cầu vồng!”"],
      diBan: "Common version; other versions say “Có em mười bảy”, “Cùng lộn cầu vồng”.",
      goiY: {
        nghe: "Swinging arms helps keep the four-syllable beat. Watch the tones: “vồng” (falling tone), “chảy”, “bảy” (dipping tone).",
        hieu: "Teach the numbers mười ba (13) and mười bảy (17). Ask: “Con bao nhiêu tuổi? Anh chị con bao nhiêu tuổi?”",
        nho: "The first and last lines are almost the same (lộn cầu vồng), so the chant feels like a circle.",
        choi: "The pair chảy – bảy has the same dipping tone; ask for more words that rhyme with “ba” (ta, nhà, gà…).",
        cungChoi: "When an adult plays with a small child, kneel down to the same height and turn very slowly."
      }
    },
    "xia-ca-me": {
      nguoi: "3 or more players",
      cho: "Sitting in a row on a mat, a rug or a step",
      anToan: "Point gently with a fingertip; never poke eyes or faces.",
      thuThach: ["Say the whole chant by heart for your grandparents or parents", "Use “Xỉa cá mè” to choose who is “it” in hide-and-seek", "Look at pictures with your parents, or go to the market to find carp (cá chép, cá mè)"],
      diBan: "The common 6-line version, ending with “Ở nhà nấu bếp” (stay home and cook; added 28-12-2026). Some places continue differently after “Chân nào đen” (be the dog, be the cat…); one version uses “tay” (hand) instead of “chân” (foot).",
      goiY: {
        nghe: "Only 3 syllables per line, a quick beat, great for beginners. Watch the heavy tone in “đẹp” and the rising tone in “chép”.",
        hieu: "Tell learners about carp on the Kitchen Gods day (the 23rd of the last lunar month): many families release carp into rivers and lakes.",
        nho: "Three rhyme pairs – mè – đè, chép – đẹp, men – đen – link the lines; remember the rhymes and you remember the chant.",
        choi: "Ask: which word rhymes with “men”? (đen, quen, sen…).",
        cungChoi: "Counting-out chants help children share roles fairly without arguing. It can replace rock-paper-scissors (oẳn tù tì)."
      }
    },
    "con-voi-con-voi": {
      nguoi: "1 or more players; a whole class can play",
      cho: "Indoors or outdoors",
      anToan: "Walk slowly and watch where you go; the elephant herd circles in an open space, no pushing.",
      thuThach: ["Say the whole chant by heart for your grandparents or parents", "Be an “elephant herd” walking around the house with the whole family", "Draw an elephant and point out in Vietnamese: vòi, chân trước, chân sau, đuôi"],
      diBan: "Common version; another version says “Còn cái đuôi đi sau rốt”.",
      goiY: {
        nghe: "Lines of different lengths (4 to 8 syllables); chant slowly, one elephant step per syllable.",
        hieu: "Teach the opposites “trước – sau” (front – back). Use a toy elephant or a picture to point to: vòi, chân trước, chân sau, đuôi.",
        nho: "The chant goes along the elephant's body from head to tail; remember the order and you remember the chant.",
        choi: "Ask: “Which word rhymes with ‘voi’?” (vòi, coi, soi…).",
        cungChoi: "Good for young children, gentle movement indoors. Teachers can use it as a transition activity."
      }
    },
    "ba-cong-di-cho": {
      nguoi: "3 or more players: one is the granny, two are the shrimp (tôm and tép)",
      cho: "At home or in class; a basket and some paper money",
      anToan: "Use a light pretend walking stick (a paper roll), walk slowly, and don't pull “granny's” hand.",
      thuThach: ["Say the whole chant by heart for your grandparents or parents", "Help your grandparents or parents with a small job when shopping (carry the basket or the vegetable bag)", "Say the sentence: “Bà ơi, tiền của bà đây ạ!”"],
      diBan: "Common version; another version says “Đưa bà qua quãng đường cong”. The words are folk verse and chant; song settings by named composers are not used here.",
      goiY: {
        nghe: "This is lục bát verse: a 6-syllable line, then an 8-syllable line. Tap a slow beat and pause for breath after each line.",
        hieu: "Talk about kindness and honesty: if you find something someone dropped, give it back. Ask whether the learner has ever helped their grandparents.",
        nho: "Lục bát rhymes link the lines: “mưa” at the end of the 6-syllable line rhymes with “đưa”, the sixth syllable of the 8-syllable line. Point this out.",
        choi: "Find more words that rhyme with “mưa” (đưa, trưa, dưa…) and with “bà” (ra, nhà, hoa…).",
        cungChoi: "A role-play following the words, good for class. Teachers stress the polite “ạ” when speaking to elders."
      }
    },
    "ong-giang-ong-giang": {
      nguoi: "The whole family or class",
      cho: "In the yard, on a balcony or by a window on a moonlit night",
      anToan: "Use lanterns with a flashlight or electric light – no candles when children carry them; an adult goes along outside at night.",
      thuThach: ["Say the whole chant by heart for your grandparents or parents", "Look at the moon with your family and say in Vietnamese: “Trăng tròn quá!”", "Name 3 foods for Tết or the Mid-Autumn Festival in Vietnamese"],
      diBan: "Common version; this corner uses the first 6 lines. The full chant is longer and continues differently in each place. “Giăng” is how some Northern areas say “trăng” (moon).",
      goiY: {
        nghe: "Even four-syllable lines, like the steps of a lantern parade. Watch “giẳng” (dipping tone) and “giăng” (level tone).",
        hieu: "Explain that “giăng” means “trăng” in some Northern areas. Tell learners about the Mid-Autumn Festival: lantern parades, mooncakes, moon-watching.",
        nho: "The “Có…” lines repeat; just remember the order of the foods: cơm xôi, cơm nếp, bánh chưng.",
        choi: "“Giăng – trăng” share the rhyme “ăng” and the same meaning: two ways of saying it in two regions. Point out this fun fact.",
        cungChoi: "Link the chant to the Mid-Autumn celebration of the Vietnamese community where you live, or to any full-moon night."
      }
    },
    "ve-chim": {
      nguoi: "2 teams, or an adult and a child",
      cho: "Anywhere",
      anToan: "Do the flying-bird moves in an open space; spread your arms without touching others.",
      thuThach: ["Say the first 8 lines by heart for your grandparents or parents", "Play the bird-name guessing game with someone at home", "Look out the window or go to a park, find a bird and say its name in Vietnamese"],
      diBan: "Common version (the well-known one in the Grade 2 Vietnamese textbook); other versions exist. This corner uses the first 16 lines; the full rhyme also has the koel and the owl.",
      goiY: {
        nghe: "Vè is said quickly and cheerfully, 4 syllables a line. Say the describing line with a rising voice like a riddle, and the name line firmly.",
        hieu: "Vè addresses birds like people: em, cậu, thím, bà, mẹ. A chance to review Vietnamese family terms of address. If possible, find pictures of the birds.",
        nho: "Learn in pairs of lines: one describing line, one name line. 2–4 lines a day is enough.",
        choi: "Let the learner make up a pair of lines about a family pet, e.g. “Hay nằm sưởi nắng / Là chú mèo con”.",
        cungChoi: "Call-and-response builds quick reactions. In class, two rows of desks answer each other; at home, the adult asks and the learner answers."
      }
    },
    "ve-ca": {
      nguoi: "6 or more players",
      cho: "A large yard or a big room",
      anToan: "Run at a steady pace; the players in the circle don't trip the cat or the mouse.",
      thuThach: ["Say the whole rhyme by heart for your grandparents or parents", "Play “Mèo đuổi chuột” (cat chases mouse) with friends", "Find the fish sauce bottle and the salt jar in your kitchen and name them in Vietnamese"],
      diBan: "Common version; another version says “Chú chuột đi chợ đằng xa”.",
      goiY: {
        nghe: "Lục bát verse: a 6-syllable line, then an 8-syllable line. Say it like a story and pause before the last line so learners wait for the funny part.",
        hieu: "Explain “giỗ”: the day a family remembers a relative who has passed away. The joke is that the mouse pretends to be shopping for the cat's father's memorial day, to escape the cat.",
        nho: "Lines 2 and 3 both have “chú chuột”; lines 1 and 4 both have “mèo”: point this out to help with the order.",
        choi: "Show the rhyme trèo – mèo at the start and end, and nhà – xa – cha linking the lục bát lines.",
        cungChoi: "A running game, good for break time. Remind players: the cat only counts if it follows the mouse's path."
      }
    },
    "ve-trai-cay": {
      nguoi: "3 or more players",
      cho: "Sitting in a circle, at home or in class",
      anToan: "A sitting game, safe; remind everyone to clap gently and not on their neighbour.",
      thuThach: ["Say the whole rhyme by heart for your grandparents or parents", "Go to the market with your parents and name in Vietnamese: dưa chuột, dưa hấu, ngô", "Name 3 other fruits in Vietnamese"],
      diBan: "Common version; other versions change the order or the names of some plants. Folk chant words; song settings by named composers are not used here.",
      goiY: {
        nghe: "6 syllables a line, with a rhyme inside the line (ngô – cô). Chant slowly so the two rhyming words are clear.",
        hieu: "Show real produce or pictures: ngô, đậu nành, dưa chuột, dưa gang, dưa hấu. Add the Southern words: bắp (corn), dưa leo (cucumber).",
        nho: "Memory trick: the name at the end of one line is the name at the start of the next. Remember the first line and you can chain the whole rhyme.",
        choi: "The rhyme cards are exactly the rhyme pairs in the chant. Ask: “Which word rhymes with ‘anh’?” (xanh, canh, nhanh…).",
        cungChoi: "A round-robin reading activity that builds focus and listening. Young children can hold a picture of the produce in their line."
      }
    },
    "ve-loai-vat": {
      nguoi: "1 or more players; more fun in pairs",
      cho: "Sitting, anywhere",
      anToan: "Walk your fingers very gently – no pinching or scratching your partner's arm.",
      thuThach: ["Say the whole chant by heart for your grandparents or parents", "Play Kiến leo cành with someone at home from the start to the end of the chant", "Find an ant in the garden or a park and say in Vietnamese: “Con kiến đang leo” (the ant is climbing)"],
      diBan: "Common version; some places say the peach-branch lines first, or swap “leo ra leo vào” and “leo vào leo ra”. Some places add more pairs of lines in the same pattern.",
      goiY: {
        nghe: "Lục bát verse: a 6-syllable line, then an 8-syllable line. Only 4 repeating lines – great for beginners; chant slowly so “ra vào” and “vào ra” are clear.",
        hieu: "Show pictures of a banyan tree, peach blossoms and an ant. The word “mà” in “Con kiến mà leo” only fills the rhythm; no need to explain it in depth.",
        nho: "Memory trick: lines 1 and 3 differ only in the tree (đa – đào); lines 2 and 4 only swap “ra vào” to “vào ra”.",
        choi: "Lục bát rhymes: “đa” rhymes with “ra”, “đào” with “vào”. Ask: which words rhyme with “leo”? (mèo, kéo, trèo…).",
        cungChoi: "An activity made for this chant (not a fixed traditional game); it practises rhythm and direction words “ra, vào, lên” (out, in, up)."
      }
    },
    "bac-kim-thang": {
      nguoi: "Pairs",
      cho: "Sitting or standing face to face – anywhere",
      anToan: "Clap at a comfortable strength; don't slap your partner's hands hard.",
      thuThach: ["Sing or say the whole song by heart for your grandparents or parents", "Play the partner clapping game with someone at home until the end of the song", "Ask your grandparents or parents: In the South, what do people say for “ngã” and for “bí đỏ”?"],
      diBan: "Common version; when singing, each place adds different filler sounds and repeats. The first line is explained in many ways.",
      goiY: {
        nghe: "Lines of 7–9 syllables, a quick, cheerful beat. Start with the Slow beat; once the school's sung recording is available, listen to the singing first, then clap along.",
        hieu: "The song has many Southern words: té (ngã, to fall), bí rợ (bí đỏ, pumpkin), làm chi (làm gì, what for). A chance to introduce regional speech. Adults explain the first line differently; no need to find a meaning for each word.",
        nho: "The song has matching pairs: chú bán dầu – chú bán ếch; con le le – con bìm bịp. Remember the pairs and you remember the song.",
        choi: "The pairs thang – lang and dầu – cầu sit inside one line. Ask for more words that rhyme with “cầu” (dầu, sâu, trâu…).",
        cungChoi: "Partner clapping keeps the beat and coordinates both hands. Young children can just clap alone, once per syllable."
      }
    },
    "ly-cay-bong": {
      nguoi: "1 or more players",
      cho: "At home, in a quiet spot",
      anToan: "Hang the doll's hammock low, close to the floor; children don't climb into the hammock themselves.",
      thuThach: ["Sing or say the lullaby for your grandparents or parents", "Sing a doll to sleep with this lullaby", "Ask your grandparents or parents: Who sang lullabies to you when you were little? Which songs?"],
      diBan: "Common version; another version says “Ru em em théc cho muồi”. The full lullaby lists more markets; this corner uses the first 4 lines.",
      goiY: {
        nghe: "Lullabies must be slow and soft. Choose the Slow beat; once the school's sung recording is available, let learners hear a real voice to feel the Huế lullaby melody.",
        hieu: "Show Huế on a map of Vietnam: it is in the Centre. Tell about the old custom of chewing betel and the saying “Miếng trầu là đầu câu chuyện” (betel opens a conversation).",
        nho: "4 lines of lục bát verse. Remember the order: lull the baby → mother goes to market → buys lime → buys areca nut and betel.",
        choi: "The relay reading helps remember the names of the markets in order. The rhyme trầu – Cầu links lines 2 and 3.",
        cungChoi: "A quiet activity, good before bedtime. An adult sings the lullaby to the learner, then the learner sings it to a doll."
      }
    },
    "trong-com": {
      nguoi: "The whole family or class",
      cho: "At home; use a cardboard box, an upturned pot or a tabletop as a drum",
      anToan: "Tap with your hands or gently with chopsticks; never tap glass.",
      thuThach: ["Sing or say the words for your grandparents or parents", "Make a drum from a cardboard box and tap the beat of the song", "Find out with your parents: besides the rice drum, what other drums does Vietnam have?"],
      diBan: "Words from the common version (re-checked 28-12-2026). When sung, the lines “Ố mấy bông mà nên bông”, “Một đàn tang tình con xít”, “Đôi con mắt ố mấy lim dim” and “Duyên nợ khách tang bồng” are usually sung twice; the filler sounds (tình bằng, tang tình, ố mấy…) differ between versions.",
      goiY: {
        nghe: "Folk songs have many filler sounds; let learners listen and chant to the beat – no need to sing the exact melody yet. Once the school's sung recording is available, listen many times before singing along.",
        hieu: "Explain the filler sounds: “tình bằng”, “tang tình”, “ố mấy” make the song flow and don't need translating. If possible, show a picture of a rice drum (trống cơm).",
        nho: "Learn lines 1 and 7 first (“Tình bằng có cái trống cơm”, “Một bầy tang tình con nhện”); when sung, many lines are repeated twice.",
        choi: "Ask for words that rhyme with “cơm” (thơm, rơm, đơm…).",
        cungChoi: "Drumming the beat helps learners feel the pulse of the song. This is a music activity for the song, not a separate folk game."
      }
    },
    "co-la": {
      nguoi: "1 or more players – even better with the whole class",
      cho: "An open space indoors or outdoors",
      anToan: "Stand on one leg next to a wall or table to hold on if needed; non-slippery floor.",
      thuThach: ["Sing or say the words for your grandparents or parents", "Do the stork-wing dance with your brothers, sisters or friends", "Find Lạng Sơn (Đồng Đăng) on a map of Vietnam with your parents"],
      diBan: "The main words come from the folk verse “Con cò bay lả bay la / Bay qua cửa phủ bay về Đồng Đăng”; when sung, filler sounds and repeated lines are added, different in each version.",
      goiY: {
        nghe: "Uneven line lengths with filler sounds. Listen many times and chant to the Slow beat; sing along once the school's sung recording is available.",
        hieu: "Talk about the stork in Vietnamese folk verse: an image of the hard-working, gentle farmer. Show Đồng Đăng (Lạng Sơn) on the map.",
        nho: "Line 1 has many repeated sounds (cò cò, lả lả); line 3 imitates a lute. Remember these two lines and half the song is learnt.",
        choi: "Find words that rhyme with “la” (ta, xa, nhà…) and with “chăng” (Đăng, trăng, răng…).",
        cungChoi: "The stork-wing dance is a gentle movement activity for the song, good for music class or class activities."
      }
    },
    "ly-con-sao": {
      nguoi: "2 or more players",
      cho: "A quiet spot at home",
      anToan: "Two people hold the towel hammock and swing it gently, close to the floor; never put a real baby in a towel hammock.",
      thuThach: ["Sing or say the lullaby for your grandparents or parents", "Sing a doll to sleep, starting with “À ơi…”", "Ask your grandparents or parents: How do you transplant rice? Have you ever done it?"],
      diBan: "Common version; other versions say “Bắt được con giếc con trê”, “Túm cổ lôi về…”. When singing, people add “à ơi” at the start and end of lines.",
      goiY: {
        nghe: "A slow, soft lullaby. Choose the Slow beat. You can add “À ơi” at the start, as in real lullabies. Once the school's sung recording is available, let learners hear the Northern lullaby melody.",
        hieu: "Explain: “mày” here is the singer talking to “sleep” itself; with elders we speak politely and never say “mày”. Talk about transplanting rice and the fish that live in rice fields.",
        nho: "4 lines of lục bát verse; remember the chain: sleep → mother goes to plant rice → catches fish → brings them home.",
        choi: "The rhymes lâu – sâu and trê – về link the lines; show how a rhyme links two lines.",
        cungChoi: "Good before bedtime; an adult sings this very lullaby to the learner."
      }
    },
    "ly-ngua-o": {
      nguoi: "1 or more players",
      cho: "A yard or a large room",
      anToan: "Use a light stick with a rounded end (a rolled paper tube is best); keep your distance when galloping and don't swing the stick.",
      thuThach: ["Sing or say the words for your grandparents or parents", "Make a hobby horse and gallop to the beat of the song", "Ask your grandparents or parents: How were weddings in the old days different from today?"],
      diBan: "Main words, common version; versions differ in many words and filler sounds. Central Vietnam also has its own “Lý ngựa ô” melody.",
      goiY: {
        nghe: "Short lines and a quick beat like hooves. Choose the Medium beat once learners are familiar. Once the school's sung recording is available, let them hear the Southern “lý” melody.",
        hieu: "Many words name a horse's gear (khớp, dây cương, lục lạc, roi): use pictures to explain. Tell about weddings long ago: the bride was brought home in a palanquin or on horseback.",
        nho: "The song is a chain of decorations: khớp bạc, lục lạc, búp sen, dây cương, cán roi. Remember them in order from the horse's head backwards.",
        choi: "The pairs vàng – nàng, bạc – lạc, đen – sen help remember neighbouring lines.",
        cungChoi: "Riding a hobby horse is a fun folk game; an adult counts the beat and reminds everyone to keep their distance."
      }
    },
    "ru-con": {
      nguoi: "1 or more players",
      cho: "A quiet spot at home",
      anToan: "Sit steadily while swaying; a real hammock needs an adult watching.",
      thuThach: ["Sing or say the lullaby for your grandparents or parents", "Ask your grandparents or parents to sing you the lullaby “Con cò mà đi ăn đêm”", "Say “Ngủ ngoan nhé!” when you sing a doll to sleep"],
      diBan: "Common version; when singing, people add “à ơi”, “ạ ời”. Another version says “Ông ơi ông vớt tôi vào”.",
      goiY: {
        nghe: "A lục bát lullaby, very slow. Once the school's sung recording is available, listen to a real lullaby voice; the reading voice and woodblock are only for practising the rhythm of the words.",
        hieu: "The lullaby tells a sad story; with young children, focus on the stork loving its babies and hoping for a kind old man. Explain that “nao” is an old word meaning “nào” (which).",
        nho: "Lục bát rhymes link the lines: đêm – mềm, ao – nao, trong – lòng. Remember the rhyme and you remember the next line.",
        choi: "Ask for words that rhyme with “đêm” (mềm, thêm, êm…).",
        cungChoi: "Suggest that parents sing this very lullaby at bedtime for a few nights in a row."
      }
    },
    "vi-dau": {
      nguoi: "A child and an adult",
      cho: "At home; stick a long strip of tape on the floor as the “bridge”",
      anToan: "The “bridge” is taped flat on the floor – don't walk on chairs or anything high; the adult always holds the child's hand.",
      thuThach: ["Sing or say the lullaby for your grandparents or parents", "Play “Mẹ dắt con qua cầu” (mother leads child across the bridge) with your mum or dad", "Ask your parents: Are there bamboo bridges in our hometown? Have you crossed one?"],
      diBan: "Common version; another version says “Cầu tre lắc lẻo gập ghềnh khó đi”. When singing, people start with “Ầu ơ…”.",
      goiY: {
        nghe: "Southern lullabies open with “Ầu ơ…”, sung very slowly, stretching the end of each line. Once the school's sung recording is available, let learners hear a real lullaby voice.",
        hieu: "Explain “trường đời” (the school of life): adults also have to learn and overcome difficulties every day. Ask: “What hard things has your mother helped you through?”",
        nho: "Line 2 ends with “khó đi” and line 3 begins with “Khó đi”: the linking words help with memory.",
        choi: "The rhyme đi – thi links lines 3 and 4; find more words that rhyme with “đi” (thi, ghi, bi…).",
        cungChoi: "A bonding activity for parent and child based on the lullaby; you can do it while getting ready for bed."
      }
    }
  }
};
