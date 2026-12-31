// Poby, Pandora's helper. Runs in the visitor's browser: no server, no monthly fee, nothing typed here is sent anywhere.
// He only answers from the facts below and in text.js. When he doesn't know, he says so and points to Ms. Junnie.
(()=>{
const $=s=>document.querySelector(s),B=PAN.book,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const rm=f=>`RM${f.rm}`;
const F=id=>FACIALS.find(f=>f.id===id),nm=(id,l)=>F(id)?.[l][0];

/* ---------- what he says ---------- */
const P={
en:{sub:"Pandora's helper dog",ph:'Ask me, or say "Saturday 3pm"',send:'Send',ask:'Ask Poby',close:'Close chat',
 hi:"Hi, I'm Poby! I know the facials, the prices and the way up the stairs. I can also set up your booking. What do you need?",
 chips:['Book a facial','Which facial for me?','Prices','Where are you?'],
 menu:()=>`Here's the menu, starting prices:\n${FACIALS.map(f=>`${f.en[0]}: ${rm(f)}`).join('\n')}\n\nMs. Junnie tells you the final price after she looks at your skin, before she starts.`,
 one:f=>`${f.en[0]} starts at ${rm(f)}. ${f.en[1]}`,oneC:['Book this one','Other facials'],
 oY:d=>`Yes, ${d} from 10am to 9pm, by appointment only. If it's a public holiday, she'll tell you when she confirms.`,oN:d=>`No, closed ${d}. She's in Tuesday to Sunday, 10am to 9pm.`,oL:"She's closed for today. Back at 10am on the next open day, Tuesday to Sunday.",
 hours:"By appointment only, Tuesday to Sunday, 10am to 9pm. Closed Mondays, and some public holidays.",
 walk:"It's by appointment only, so please don't just come over. Want me to set up a time?",
 where:"64 Lorong Selamat, George Town. Look for the big black Pandora sign. The business at street level is a different one, so walk in and take the brown stairs with the red wall.",whereC:['Open Google Maps','Which floor?'],
 floor:"Upstairs. Slippers off at the bottom step, then come up. Ms. Junnie's desk is at the top!",
 park:"I'm not sure about parking, sorry. Ask Ms. Junnie before you drive over, Lorong Selamat gets busy.",
 long:"I don't have exact times yet. Ms. Junnie can tell you, so you can plan your day.",
 pay:"Google lists debit cards and tap-to-pay by phone. For cash, e-wallet or credit card, check with Ms. Junnie.",
 junnie:"Ms. Junnie does every facial herself, one customer at a time. She looks at your skin first, then tells you what makes sense.",
 men:"Yes, men are welcome too!",only:"No, just facials here. No massage, nails or body treatments.",
 group:"She sees one person at a time, so two of you need two slots. Ask Ms. Junnie how she'd like to arrange it.",resume:'Back to my booking',
 change:"No problem. WhatsApp or call as early as you can on 016-403 0332 and she'll find another time.",
 promo:"I don't know of any promotion right now. Ms. Junnie would know the latest.",
 pain:"It depends on the facial and your skin. Tell Ms. Junnie if you're sensitive, and say so any time it's uncomfortable.",
 care:"That's one to check with a doctor first, and please tell Ms. Junnie before you book. I'm a good boy, but I'm not a doctor.",
 machine:"Good question to ask before you book. Ms. Junnie can tell you which machine it is, who operates it and whether it suits you.",
 acne:"No honest place can promise to clear acne. The closest fit on the menu is Customised Deep Cleansing: cleansing, extraction where it's needed, then a calming mask. If it's painful or spreading, see a doctor.",
 oily:"For oily skin, the menu has Customised Deep Cleansing and Black Carbon Laser. Ms. Junnie decides after she looks at your skin.",
 dry:"For dry skin, look at Aging Solution, or ask about Mesotherapy, the serum facial. Ms. Junnie decides after she looks at your skin.",
 age:"For fine lines or skin that feels slack, look at Aging Solution, Radiofrequency or Stem Cell. No facial can promise to remove wrinkles, and Ms. Junnie will be straight with you.",
 unsure:"What bothers you most about your skin right now?",unsureC:['Oily or pimples','Dry','Fine lines','No idea, let her choose'],
 who:"I'm Poby, a toy poodle and Pandora's chat helper. I'm a computer program, not a person. I answer from the shop's own info, and Ms. Junnie confirms everything.",
 trick:"*lifts paw* Did I do good?",good:"Hehe, tail is wagging!",thanks:"Anytime! Want me to set up a booking?",bye:"See you up the stairs!",
 phone:"WhatsApp or call 016-403 0332. The shop line is 04-226 0589.",
 no:"I don't know that one, and I don't want to guess. Want to ask Ms. Junnie?",noC:['Ask Ms. Junnie','Prices','Book a facial'],
 bT:"Yay! Which facial?",bD:"Which day?",bH:d=>`What time on ${d}?`,bN:"And your name?",any:'Let her choose',mon:"She's closed on Mondays. How about another day?",full:"That time isn't available. Here's what is:",half:"Bookings start on the hour. Which one?",past:"I can only book the next three weeks. Which day?",
 done:"All set. Here's your message to Ms. Junnie:",doneC:['Send on WhatsApp','Change something'],what:"Sure, what should I change?",whatC:['Facial','Day','Time','Name'],demo:"This is a demo, so it opens WhatsApp without her number.",cancel:"Okay, forgotten. Anything else?",got:'Got it.'},
zh:{sub:'Pandora 的小帮手',ph:'问我，或直接说“星期六下午3点”',send:'发送',ask:'问 Poby',close:'关闭聊天',
 hi:'你好，我是 Poby！护理项目、价钱、怎么上楼我都知道，也可以帮你预约。需要什么呢？',chips:['我要预约','我适合哪一种？','价钱','在哪里？'],
 menu:()=>`这是起价：\n${FACIALS.map(f=>`${f.zh[0]}：${rm(f)}`).join('\n')}\n\nJunnie 看过你的皮肤，会先告诉你最后价钱才开始。`,
 one:f=>`${f.zh[0]}，${rm(f)} 起。${f.zh[1]}`,oneC:['约这个','看其他项目'],
 oY:d=>`${d}有开，早上 10 点到晚上 9 点，只限预约。如果是公共假期，Junnie 确认时会告诉你。`,oN:d=>`${d}休息。星期二到星期日，早上 10 点到晚上 9 点营业。`,oL:'今天已经关门了。下一个营业日早上 10 点开门，星期二到星期日。',
 hours:'只限预约，星期二到星期日，早上 10 点到晚上 9 点。星期一和部分公共假期休息。',walk:'只限预约哦，请先约好再来。要我帮你约时间吗？',
 where:'乔治市 Lorong Selamat 64 号。认住黑色大招牌。楼下是另一家店，进门后走红墙旁边的棕色楼梯。',whereC:['打开 Google 地图','在几楼？'],
 floor:'在楼上。拖鞋放在楼梯口，上去就是 Junnie 的桌子！',park:'停车我不太确定，不好意思。开车来之前先问问 Junnie，Lorong Selamat 常常很多人。',
 long:'确切时间我还没有。可以问 Junnie，方便你安排。',pay:'Google 上写可以用借记卡和手机感应付款。现金、电子钱包或信用卡，请先问 Junnie。',
 junnie:'每一次护理都由 Junnie 亲自做，一次只接待一位客人。她会先看你的皮肤，再告诉你适合做什么。',men:'可以，男生也欢迎！',only:'这里只做脸部护理，没有按摩、美甲或身体护理。',
 group:'她一次只接待一位客人，两位就需要两个时段。可以先问 Junnie 怎么安排。',resume:'继续预约',
 change:'没问题。尽早 WhatsApp 或打 016-403 0332，她会帮你换时间。',promo:'目前我没听说有优惠，最新的要问 Junnie。',pain:'要看项目和你的皮肤。皮肤敏感请先告诉 Junnie，过程中不舒服也随时说。',
 care:'这个请先问医生，预约前也要告诉 Junnie。我是乖狗狗，但不是医生。',machine:'这个问题预约前问最好。Junnie 可以告诉你用什么仪器、由谁操作、适不适合你。',
 acne:'老实说，没有人能保证去掉痘痘。菜单里最接近的是深层清洁护理：洁面、在需要的地方清粉刺，再敷舒缓面膜。如果会痛或越来越多，请看医生。',
 oily:'油性皮肤可以看深层清洁护理和黑娃娃碳粉激光。Junnie 看过你的皮肤才决定。',dry:'皮肤干燥可以看抗老护理，或问问美塑护理（精华护理）。Junnie 看过你的皮肤才决定。',
 age:'细纹或觉得松，可以看抗老护理、射频护理或干细胞护理。没有护理能保证去掉皱纹，Junnie 会老实跟你说。',
 unsure:'现在最困扰你的是什么？',unsureC:['出油或痘痘','干燥','细纹','不知道，让她选'],
 who:'我是 Poby，一只玩具贵宾，也是 Pandora 的聊天小帮手。我是电脑程序，不是真人。我只根据店里的资料回答，一切以 Junnie 确认为准。',
 trick:'*举起小手* 我乖不乖？',good:'嘻嘻，尾巴摇起来了！',thanks:'不客气！要我帮你预约吗？',bye:'楼上见！',phone:'WhatsApp 或电话：016-403 0332。店里电话：04-226 0589。',
 no:'这个我不知道，不想乱猜。要不要问 Junnie？',noC:['问 Junnie','价钱','我要预约'],
 bT:'好呀！想做哪一种？',bD:'哪一天？',bH:d=>`${d}几点？`,bN:'怎么称呼你？',any:'让她帮我选',mon:'星期一休息哦，换一天好吗？',full:'那个时间不行，可以选这些：',half:'预约都是整点，要哪一个？',past:'我只能预约未来三个星期。哪一天？',
 done:'好了！这是给 Junnie 的信息：',doneC:['用 WhatsApp 发送','我要改'],what:'好，要改哪里？',whatC:['项目','日期','时间','名字'],demo:'这是示范网站，打开 WhatsApp 时不会带她的号码。',cancel:'好，取消了。还有什么吗？',got:'收到。'},
ms:{sub:'Pembantu comel Pandora',ph:'Tanya saya, atau taip "Sabtu 3 petang"',send:'Hantar',ask:'Tanya Poby',close:'Tutup sembang',
 hi:'Hai, saya Poby! Saya tahu semua rawatan, harga dan jalan naik tangga. Saya juga boleh sediakan tempahan. Nak apa hari ini?',chips:['Nak tempah','Mana sesuai untuk saya?','Harga','Di mana?'],
 menu:()=>`Ini harga permulaan:\n${FACIALS.map(f=>`${f.ms[0]}: ${rm(f)}`).join('\n')}\n\nMs. Junnie beritahu harga akhir selepas melihat kulit anda, sebelum bermula.`,
 one:f=>`${f.ms[0]} bermula ${rm(f)}. ${f.ms[1]}`,oneC:['Tempah yang ini','Rawatan lain'],
 oY:d=>`Ya, ${d} dari 10 pagi hingga 9 malam, dengan temu janji sahaja. Kalau cuti umum, dia akan beritahu semasa mengesahkan.`,oN:d=>`Tidak, ${d} tutup. Dia ada Selasa hingga Ahad, 10 pagi hingga 9 malam.`,oL:'Hari ini sudah tutup. Buka semula 10 pagi pada hari kerja seterusnya, Selasa hingga Ahad.',
 hours:'Dengan temu janji sahaja, Selasa hingga Ahad, 10 pagi hingga 9 malam. Tutup hari Isnin dan sesetengah cuti umum.',walk:'Dengan temu janji sahaja, jadi jangan terus datang ya. Nak saya aturkan masa?',
 where:'64 Lorong Selamat, George Town. Cari papan tanda hitam Pandora yang besar. Kedai di bawah ialah perniagaan lain, jadi masuk dan naik tangga coklat di sebelah dinding merah.',whereC:['Buka Google Maps','Tingkat berapa?'],
 floor:'Di tingkat atas. Tanggalkan selipar di anak tangga bawah, kemudian naik. Meja Ms. Junnie di atas!',park:'Maaf, saya tak pasti tentang parkir. Tanya Ms. Junnie dahulu, Lorong Selamat selalu sibuk.',
 long:'Saya belum ada masa yang tepat. Ms. Junnie boleh beritahu supaya senang anda rancang.',pay:'Google senaraikan kad debit dan bayaran sentuh telefon. Untuk tunai, e-dompet atau kad kredit, tanya Ms. Junnie.',
 junnie:'Ms. Junnie buat setiap rawatan sendiri, seorang pelanggan pada satu masa. Dia lihat kulit anda dahulu, baru cadangkan yang sesuai.',men:'Boleh, lelaki pun dialu-alukan!',only:'Di sini rawatan muka sahaja. Tiada urutan, kuku atau rawatan badan.',
 group:'Dia layan seorang pelanggan pada satu masa, jadi dua orang perlu dua slot. Tanya Ms. Junnie cara susunannya.',resume:'Sambung tempahan',
 change:'Tiada masalah. WhatsApp atau telefon 016-403 0332 seawal mungkin dan dia akan cari masa lain.',promo:'Setahu saya tiada promosi sekarang. Ms. Junnie tahu yang terkini.',pain:'Bergantung pada rawatan dan kulit anda. Beritahu Ms. Junnie jika kulit sensitif, dan cakap bila-bila masa jika tak selesa.',
 care:'Yang ini tanya doktor dahulu, dan beritahu Ms. Junnie sebelum tempah. Saya anjing baik, tapi bukan doktor.',machine:'Soalan bagus sebelum tempah. Ms. Junnie boleh beritahu mesin apa, siapa yang kendalikan dan sama ada sesuai untuk anda.',
 acne:'Tiada tempat yang jujur boleh janji jerawat hilang. Yang paling hampir dalam menu ialah Cucian Muka Mendalam: cuci, keluarkan komedo di tempat perlu, kemudian masker. Jika sakit atau merebak, jumpa doktor.',
 oily:'Untuk kulit berminyak, ada Cucian Muka Mendalam dan Laser Karbon Hitam. Ms. Junnie tentukan selepas melihat kulit anda.',dry:'Untuk kulit kering, lihat Rawatan Penuaan, atau tanya tentang Mesoterapi (rawatan serum). Ms. Junnie tentukan selepas melihat kulit anda.',
 age:'Untuk garis halus atau kulit kendur, lihat Rawatan Penuaan, Radiofrekuensi atau Sel Stem. Tiada rawatan boleh janji kedutan hilang, dan Ms. Junnie akan berterus terang.',
 unsure:'Apa yang paling mengganggu tentang kulit anda sekarang?',unsureC:['Berminyak atau jerawat','Kering','Garis halus','Tak tahu, biar dia pilih'],
 who:'Saya Poby, toy poodle dan pembantu sembang Pandora. Saya program komputer, bukan orang. Saya jawab daripada maklumat kedai, dan Ms. Junnie yang sahkan semuanya.',
 trick:'*angkat tangan* Pandai tak?',good:'Hehe, ekor dah bergoyang!',thanks:'Sama-sama! Nak saya sediakan tempahan?',bye:'Jumpa di atas!',phone:'WhatsApp atau telefon 016-403 0332. Talian kedai 04-226 0589.',
 no:'Yang itu saya tak tahu, dan saya tak mahu teka. Nak tanya Ms. Junnie?',noC:['Tanya Ms. Junnie','Harga','Nak tempah'],
 bT:'Yay! Rawatan yang mana?',bD:'Hari apa?',bH:d=>`Pukul berapa pada ${d}?`,bN:'Nama anda?',any:'Biar dia pilih',mon:'Hari Isnin tutup. Hari lain?',full:'Masa itu tak boleh. Ini yang ada:',half:'Tempahan bermula tepat pada jam. Yang mana?',past:'Saya hanya boleh tempah tiga minggu akan datang. Hari apa?',
 done:'Siap! Ini mesej untuk Ms. Junnie:',doneC:['Hantar di WhatsApp','Tukar sesuatu'],what:'Boleh, nak tukar apa?',whatC:['Rawatan','Hari','Masa','Nama'],demo:'Ini demo, jadi WhatsApp dibuka tanpa nombor dia.',cancel:'Okey, batal. Ada apa-apa lagi?',got:'Okey.'}};

/* ---------- what he understands: English, Chinese, Malay and the usual mix ---------- */
const K={
 care:/pregnan|breast ?feed|accutane|roaccutane|isotretinoin|eczema|psoriasis|rosacea|infect|bleed|wound|allerg|medication|medicine|surgery|botox|filler|diabet|怀孕|孕妇|哺乳|湿疹|过敏|吃药|服药|手术|发炎|感染|伤口|hamil|mengandung|menyusu|ekzema|\balah(an)?\b|alergi|\bubat|\bluka|jangkitan/,
 machine:/licen[sc]|certif|qualif|legal|safe\b|is it safe|side effect|risk|machine|安全|执照|牌照|证书|副作用|风险|仪器|selamat tak|lesen|sijil|kesan sampingan|mesin|risiko/,
 walk:/walk.?in|just (come|drop|show)|drop by|(without|no|need|must) (an? )?(appointment|booking)|(need|must|have to) (to )?book|直接(来|去|上门)|不用预约|没有?预约|要预约吗|需要预约|terus datang|tanpa (temu ?janji|tempahan)|(perlu|kena) (temu ?janji|tempah|buat)/,
 change:/cancel|resched|change my (booking|appoint|time)|postpone|改时间|改期|取消预约|换时间|batalkan|tukar masa|tukar tarikh|tangguh/,
 park:/park(ing)?\b|停车|泊车|parkir|letak kereta/,
 floor:/floor|upstairs|stairs|\belevator|(?<!face ?)\blift\b|elevator|几楼|哪一楼|楼上|电梯|tingkat|tangga/,
 where:/char ?ko[ae]y|炒粿条|where|address|location|direction|map\b|waze|how to (go|get)|find you|在哪|哪里|地址|地点|怎么去|怎么来|地图|di ?mana|alamat|lokasi|\barah\b|kat mana/,
 hours:/\bhours?\b|open|close[ds]?\b|what time|when are|营业|几点开|几点关|开门|关门|休息|开吗|waktu|buka|tutup|pukul berapa (buka|tutup)/,
 long:/how long|duration|minutes|多久|多长时间|几分钟|berapa lama|tempoh/,
 pay:/\bpay|cash|credit|debit|tng|touch ?n ?go|grab ?pay|duitnow|qr\b|e-?wallet|deposit|付款|付钱|现金|信用卡|刷卡|电子钱包|订金|bayar|tunai|kad\b|dompet/,
 men:/\bmen\b|\bman\b|\bmale\b|\bguys?\b|boyfriend|husband|男生|男士|男的|男人|老公|lelaki|suami/,
 only:/massage|nails?\b|manicure|pedicure|\bspa\b|\bbody|\bwax|brow|\blash|\bhair|按摩|美甲|身体|脱毛|睫毛|眉|头发|urut|kuku|badan|rambut|kening|bulu mata/,
 group:/(\b[2-9]|two|three|four|few) ?(people|persons?|pax|of us|friends)|\bpax\b|\bgroup\b|couple|together|with my (friend|mum|mom|mother|sister|wife|husband|boyfriend|girlfriend|daughter|son)|(两|三|几|2|3)个?人|一起|(dua|tiga) orang|berdua|sama-sama/,
 promo:/promo|discount|\boffers?\b|\bdeals?\b|voucher|package|优惠|折扣|打折|配套|promosi|diskaun|tawaran|pakej/,
 pain:/pain|hurt|sting|uncomfort|会痛|痛吗|痛不痛|疼|sakit|pedih/,
 phone:/phone|contact|number|whats ?app|call\b|电话|联系|号码|telefon|nombor|hubungi/,
 junnie:/junnie|therapist|beautician|owner|who does|who will|老板|美容师|谁做|siapa (yang )?buat|pemilik/,
 acne:/acne|pimple|breakout|zit|blackhead|whitehead|痘|粉刺|黑头|jerawat|komedo/,
 oily:/oily|oil\b|greasy|pores?\b|出油|油性|很油|毛孔|berminyak|minyak|liang pori/,
 dry:/\bdry\b|dehydrat|flak|dull|干燥|缺水|很干|脱皮|暗沉|kering|kusam/,
 age:/wrinkle|fine line|sagging|slack|aging skin|ageing|older|lifting|face ?lift|firm|皱纹|细纹|松弛|老化|kedut|garis halus|kendur|\btua\b/,
 unsure:/which (one|facial)|recommend|suggest|suits? me|best for|don'?t know|not sure|help me choose|for me\?|适合|推荐|哪一种|哪种|不知道|选什么|sesuai|cadang|syor|tak tahu|tak pasti|mana satu/,
 menu:/price|how much|\bcost|\brates?\b|menu|facials?$|treatments?|\blist\b|价钱|价格|多少钱|几钱|收费|项目|菜单|harga|berapa|rawatan apa|senarai/,
 who:/who are you|are you (a )?(real|human|bot|robot|ai)|your name|what are you|你是谁|你叫什么|真人|机器人|siapa (kamu|awak)|robot|bot\b/,
 trick:/\bpaw\b|\bsit\b|roll over|shake hand|high five|\btrick|treat\b|握手|坐下|举手|零食|duduk|\bsalam\b/,
 good:/good (boy|dog)|cute|adorable|love you|poby|可爱|好乖|乖狗|爱你|comel|sayang/,
 thanks:/thank|\bthx\b|\btq\b|\bty\b|谢谢|多谢|感谢|terima kasih|tq/,
 bye:/\bbye|see (you|ya)|再见|拜拜|jumpa lagi|selamat tinggal/,
 hi:/^(hi+|hello+|hey+|yo|hai|helo|你好|您好|嗨|哈喽|assalam|selamat (pagi|petang|malam)|good (morning|afternoon|evening))\b|^(你好|您好|嗨|哈喽)/};
const BOOK=/\bbook|appoint|reserv|schedule|slot|come (in|on|at|tomorrow|today)|预约|预定|订位|我要约|想约|约这个|tempah|temujanji|nak datang|booking/,STOP=/^(cancel|stop|never ?mind|nvm|forget it|算了|不要了|取消|batal|tak jadi|tak nak)/;
const FK={clean:/deep clean|cleansing|\bclean(ing)?\b|customi[sz]ed|basic facial|深层|清洁|洁面|cucian/,aging:/aging solution|ageing solution|anti.?ag|抗老|penuaan/,carbon:/carbon|laser|黑娃娃|碳粉|激光|镭射|karbon/,rf:/radio ?freq|\brf\b|射频|radiofrek/,meso:/meso|美塑|中胚/,stem:/stem ?cell|干细胞|sel stem/};
const ANY=/let (her|ms\.? ?junnie|junnie) choose|she choose|any(thing)?( is)? (fine|ok)|up to her|让她|帮我选|随便|biar (dia|ms)|mana-mana/;
const zhN={一:1,二:2,两:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10,十一:11,十二:12};

const near=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,d=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++d>1)return false;if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++}}return d+(a.length-i)+(b.length-j)<=1};
const FIX=['facial','price','prices','acne','pimple','pimples','address','location','parking','tomorrow','booking','appointment','laser','carbon','mesotherapy','radiofrequency','cleansing','wrinkle','wrinkles','monday','tuesday','wednesday','thursday','friday','saturday','sunday','payment','massage','harga','tempah','jerawat','alamat','selasa','khamis','jumaat','sabtu','rawatan','berminyak'];
const tidy=t=>t.toLowerCase().normalize('NFKC').replace(/[’`]/g,"'").split(/(\s+)/).map(w=>w.length>4&&/^[a-z]+$/.test(w)&&!FIX.includes(w)?FIX.find(f=>f.length>4&&near(w,f))||w:w).join('').trim();
const tongue=t=>/[\u4e00-\u9fff]/.test(t)?'zh':/\b(saya|nak|boleh|tak|harga|berapa|mana|tempah|esok|hari|pukul|awak|ada|untuk|apa|rawatan|kulit|jerawat|terima|isnin|selasa|rabu|khamis|jumaat|sabtu|ahad|petang|pagi|lusa|biar|dia|nama|buka|tutup|sekarang|ini|itu|dengan|kedai|muka|bayar|parkir|jam|hai|tukar|dua|orang)\b/i.test(t)?'ms':/\b(the|is|are|you|your|do|does|can|how|what|where|when|which|who|book|my|have|want|need|for|price|today|tomorrow|please|hello|hi|open|and|thanks)\b/i.test(t)?'en':null;

function when(t){const n=B.now(),D=864e5;let d=null,h=null,half=false,m,far=false;
 if(/\btoday\b|今天|hari ini|tonight|今晚|malam ini/.test(t))d=n.day;else if(/day after tomorrow|后天|lusa/.test(t))d=n.day+2*D;else if(/tomorrow|\btmr\b|\btmrw\b|明天|esok/.test(t))d=n.day+D;
 else{const W=[/\bsun(day)?\b|星期[日天]|周[日天]|礼拜[日天]|\bahad\b/,/\bmon(day)?\b|星期一|周一|礼拜一|\bisnin\b/,/\btue(s|sday)?\b|星期二|周二|礼拜二|\bselasa\b/,/\bwed(nesday)?\b|星期三|周三|礼拜三|\brabu\b/,/\bthu(r|rs|rsday)?\b|星期四|周四|礼拜四|\bkhamis\b/,/\bfri(day)?\b|星期五|周五|礼拜五|\bjumaat\b/,/\bsat(urday)?\b|星期六|周六|礼拜六|\bsabtu\b/],i=W.findIndex(r=>r.test(t));
  if(i>=0){let k=(i-B.dow(n.day)+7)%7;if(/next |下(个)?(星期|周|礼拜)|depan/.test(t)&&k<7&&(k===0||B.dow(n.day)<=i))k+=k?7:7;d=n.day+k*D}
  else{const M='jan|feb|mar|mac|apr|may|mei|jun|jul|aug|ogo|sep|oct|okt|nov|dec|dis',mi=s=>({jan:0,feb:1,mar:2,mac:2,apr:3,may:4,mei:4,jun:5,jul:6,aug:7,ogo:7,sep:8,oct:9,okt:9,nov:10,dec:11,dis:11})[s];let dd,mm;
   if(m=t.match(new RegExp(`(\\d{1,2})(?:st|nd|rd|th)?\\s*(?:of\\s*)?(${M})`)))[dd,mm]=[+m[1],mi(m[2])];else if(m=t.match(new RegExp(`(${M})[a-z]*\\s*(\\d{1,2})`)))[dd,mm]=[+m[2],mi(m[1])];else if(m=t.match(/(\d{1,2})月(\d{1,2})/))[dd,mm]=[+m[2],m[1]-1];else if(m=t.match(/\b(\d{1,2})\/(\d{1,2})\b/))[dd,mm]=[+m[1],m[2]-1];
   if(dd&&mm>=0&&mm<12){const y=new Date(n.day).getUTCFullYear();d=Date.UTC(y,mm,dd);if(d<n.day)d=Date.UTC(y+1,mm,dd)}}}
 if(d!=null&&!B.days().includes(d)){far=true;d=null}
 const pm=/\bpm\b|\dpm|afternoon|evening|tonight|下午|晚上|傍晚|今晚|petang|malam|tengah hari/.test(t),am=/\bam\b|\dam|morning|早上|上午|\bpagi\b/.test(t);
 if(m=t.match(/(\d{1,2})[:.](\d{2})\s*(am|pm)?/)){h=+m[1];half=m[2]!=='00'}else if(m=t.match(/\b(\d{1,2})\s*(am|pm)\b/))h=+m[1];else if(m=t.match(/(\d{1,2})\s*点(半)?/)){h=+m[1];half=!!m[2]}else if(m=t.match(/(十[一二]?|[一二两三四五六七八九])点(半)?/)){h=zhN[m[1]];half=!!m[2]}else if(m=t.match(/(?:pukul|jam|at|around|@)\s*(\d{1,2})\b/))h=+m[1];else if(m=t.match(/\b(\d{1,2})\s*(pagi|petang|malam|tengah hari|o'?clock)/))h=+m[1];else if(/\bnoon\b|中午/.test(t))h=12;
 if(h!=null){if(h<12&&(pm||(!am&&h<9)))h+=12}
 return{d,h,half,far,am:am&&h==null,pm:pm&&h==null}}

/* ---------- talking ---------- */
let L=PAN.lang(),bk=null,ask=null,topic=null,last='';const st={};
const facialIn=t=>Object.keys(FK).find(k=>F(k)&&FK[k].test(t))||FACIALS.find(f=>['en','zh','ms'].some(l=>t.includes(f[l][0].toLowerCase())))?.id;
const say=(x,c=[],mood='idle',extra)=>({x,c,mood,extra});
const dayChips=()=>B.days().filter(d=>B.slots().some(h=>B.free(d,h))).slice(0,6).map(d=>({x:B.short(d,L),v:{d}}));
const hourChips=(d,f=()=>1)=>B.slots().filter(h=>B.free(d,h)&&f(h)).map(h=>({x:B.hour(h,L),v:{h}}));
const facialChips=()=>[...FACIALS.map(f=>({x:f[L][0],v:{t:f.id}})),{x:P[L].any,v:{t:'any'}}];
function step(pre=''){const p=P[L],a=pre?pre+' ':'';
 if(bk.d!=null&&bk.h!=null&&!B.free(bk.d,bk.h)){bk.h=null;ask='h';return say(p.full,hourChips(bk.d),'tilt')}
 if(!bk.t){ask='t';return say(p.bT,facialChips(),'happy')}
 if(bk.d==null){ask='d';return say(a+p.bD,dayChips(),'idle')}
 if(bk.h==null){ask='h';return say(a+p.bH(B.date(bk.d,L)),hourChips(bk.d,bk.am?h=>h<12:bk.pm?h=>h>=12:undefined),'idle')}
 if(!bk.n){ask='n';return say(a+p.bN,[],'tilt')}
 ask=null;B.set(bk);return say(p.done,[{x:p.doneC[0],go:'send'},{x:p.doneC[1],go:'what'}],'happy',B.text(L,bk))}
function reply(raw,v){const t=tidy(raw);if(!v){const g=tongue(raw);if(g&&ask!=='n')L=g}const p=P[L];
 if(v){bk??={};Object.assign(bk,v);return step()}
 if(STOP.test(t)&&bk){bk=null;ask=null;return say(p.cancel,p.chips)}
 const w=when(t),f=facialIn(t),any=ANY.test(t),name=raw.match(/(?:my name is|i'?m called|nama saya|我叫|我是)\s*([\p{L}' ]{2,24})/iu)?.[1]?.trim(),hits=Object.keys(K).filter(k=>K[k].test(t));
 if(ask==='h'&&w.h==null&&/^\d{1,2}$/.test(t)){w.h=+t;if(w.h<9)w.h+=12}
 const other=w.h!=null||f||(w.d!=null&&/day\b|tomorrow|tmr|esok|星期|明天|今天/.test(t))||hits.some(k=>['where','hours','pay','park','menu','long','machine','care','change','promo','pain','floor','phone','only','group'].includes(k));
 if(ask==='n'&&!/[?？]/.test(raw)&&(name||!other)){const m=name||raw.replace(/^\s*(?:(?:hi|hello|hey|yes)[, ]+)?(?:i'?m|i am|my name is|it'?s|this is|nama saya|saya|我是|我叫|叫我)\s*/i,'').replace(/[.!。！]+$/,'').trim();if(m&&m.length<40){bk.n=m[0].toUpperCase()+m.slice(1);return step()}}
 if(hits.includes('care'))return say(p.care,[{x:p.noC[0],go:'ask'}],'tilt');
 if(hits.includes('walk')&&w.d==null&&w.h==null&&!f&&!/^(i|we) (need|want|have|would like) (to |an? )/.test(t))return say(p.walk,bk?[]:[p.chips[0]],'tilt');
 if(hits.includes('group'))return say(p.group,[{x:p.noC[0],go:'ask'},...(bk?[]:[p.chips[0]])],'tilt');
 const wants=BOOK.test(t)||bk||((w.d!=null||w.h!=null)&&(w.h!=null&&!hits.includes('hours')||!hits.some(k=>['hours','change','where','floor','park'].includes(k))));
 if(hits.includes('change')&&!bk)return say(p.change,[{x:p.noC[0],go:'ask'}]);
 if(wants&&(BOOK.test(t)||w.d!=null||w.h!=null||f||any||w.am||w.pm||w.far)){bk??={};if(f)bk.t=f;else if(any)bk.t='any';else if(topic&&!bk.t&&BOOK.test(t))bk.t=topic;if(name)bk.n=name;
  if(w.far){ask='d';return say(p.past,dayChips(),'tilt')}
  if(w.d!=null){if(B.shut(w.d)){bk.d=null;if(w.h!=null)bk.h=w.h;ask='d';return say(p.mon,dayChips(),'tilt')}bk.d=w.d}
  if(w.am)bk.am=1;if(w.pm)bk.pm=1;
  if(w.h!=null){if(w.half){const d=bk.d??B.days().find(d=>B.free(d,Math.min(w.h+1,SITE.hours.last)));bk.d??=d;ask='h';return say(p.half,hourChips(d,h=>h===w.h||h===w.h+1),'tilt')}bk.h=w.h;if(w.h<SITE.hours.open||w.h>SITE.hours.last){bk.h=null;const d=bk.d??B.days().find(d=>B.slots().some(h=>B.free(d,h)));bk.d=d;ask='h';return say(p.full,hourChips(d),'tilt')}}
  return step(bk.t||bk.d!=null?p.got:'')}
 if(f&&!hits.some(k=>['machine','pain','long'].includes(k))){topic=f;return say(p.one(F(f)),[{x:p.oneC[0],v:{t:f}},{x:p.oneC[1],go:'menu'}],'happy')}
 const order=['machine','pain','long','acne','oily','dry','age','park','floor','where','hours','pay','men','only','promo','phone','menu','unsure','who','trick','junnie','thanks','bye','good','hi'];
 if(hits.includes('hours')&&(w.d!=null||/\bnow\b|现在|sekarang/.test(t))){const n=B.now(),d=w.d??n.day,day=d===n.day?S[L].today:d===n.day+864e5?S[L].tom:S[L].full[B.dow(d)],nice=L==='en'?(d-n.day<2*864e5?day.toLowerCase():'on '+day):L==='ms'?day.toLowerCase():day;
  return say(B.shut(d)?p.oN(nice):d===n.day&&n.hr>=SITE.hours.close?p.oL:p.oY(nice),B.shut(d)?[p.chips[0]]:[{x:p.chips[0],v:{d:B.slots().some(h=>B.free(d,h))?d:null}},p.chips[2]])}
 const h=order.filter(k=>hits.includes(k));if(h[0]==='hours'&&h.includes('menu'))h.splice(h.indexOf('menu'),1);
 if(!h.length){if(bk)return step();last=raw;return say(p.no,[{x:p.noC[0],go:'ask'},p.noC[1],p.noC[2]],'tilt')}
 if(h[0]==='acne')topic='clean';
 const one=k=>{const s=typeof p[k]==='function'?p[k]():p[k];
  const c={where:[{x:p.whereC[0],go:'map'},p.whereC[1]],unsure:p.unsureC,acne:[{x:nm('clean',L),v:{t:'clean'}},{x:p.any,v:{t:'any'}}],oily:[{x:p.any,v:{t:'any'}},p.chips[2]],dry:[{x:p.any,v:{t:'any'}},p.chips[2]],age:[{x:p.any,v:{t:'any'}},p.chips[2]],menu:[p.chips[0],p.chips[1]],thanks:[p.chips[0]],phone:[{x:p.noC[0],go:'ask'}],park:[{x:p.noC[0],go:'ask'}],long:[{x:p.noC[0],go:'ask'}],pay:[{x:p.noC[0],go:'ask'}],machine:[{x:p.noC[0],go:'ask'}],promo:[{x:p.noC[0],go:'ask'}],hi:p.chips,who:p.chips,bye:[]}[k]||[p.chips[0],p.chips[2]];
  return say(s,c,{trick:'wave',good:'happy',thanks:'happy',hi:'wave',bye:'wave',unsure:'tilt'}[k]||'idle')};
 last=raw;const a=one(h[0]),two=h[1]&&!['good','hi','junnie','thanks','who','unsure','menu'].includes(h[1])&&!['trick','good','hi','thanks','bye','who'].includes(h[0])?one(h[1]):null;
 return two?say(a.x+'\n\n'+two.x,a.c,a.mood):a}

/* ---------- the chat window ---------- */
const box=el('section','pb');box.id='poby';box.setAttribute('role','dialog');box.setAttribute('aria-label','Poby');box.hidden=true;
box.innerHTML='<div class="pb-top"><div class="pb-dog"></div><div><h2>Poby</h2><p></p></div><button type="button" class="pb-x"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div><div class="pb-log" role="log" aria-live="polite" tabindex="0"></div><div class="pb-chips"></div><form class="pb-in"><input autocomplete="off" maxlength="200" enterkeyhint="send"><button type="submit" class="btn"></button></form>';
const fab=el('button','pb-fab');fab.type='button';fab.innerHTML='<img src="img/poby-head.webp" alt="" width="180" height="180"><span></span>';document.body.append(box,fab);$('#bar')?.append(Object.assign(el('button','pb-bar'),{type:'button',innerHTML:'<img src="img/poby-head.webp" alt="" width="180" height="180">'}));
const dog=box.querySelector('.pb-dog'),log=box.querySelector('.pb-log'),chips=box.querySelector('.pb-chips'),inp=box.querySelector('input'),pics={};
function load(){for(const m of['idle','blink','tilt','happy','wave','wag'])if(!pics[m]){const i=pics[m]=new Image;i.src=`img/poby-${m}.webp`;i.alt='';dog.append(i)}}
let mood='idle',tick=0;const face=m=>{for(const k in pics)pics[k].classList.toggle('on',k===m)};
function feel(m){mood=m;face(m);clearInterval(tick);if(calm)return;let n=0;tick=setInterval(()=>{if(box.hidden)return clearInterval(tick);n++;
  if(mood==='happy'||mood==='wave'){face(n%2?'wag':mood);if(n>7)feel('idle')}else if(n%9===0){face('blink');setTimeout(()=>face(mood),150)}},mood==='happy'||mood==='wave'?260:420)}
const down=()=>log.scrollTo({top:log.scrollHeight,behavior:calm?'auto':'smooth'});
function put(cls,x){const b=el('div','pb-m '+cls,x);log.append(b);down();return b}
function setChips(c){chips.innerHTML='';for(const k of c){const o=typeof k==='string'?{x:k}:k,b=el('button','',o.x);b.type='button';b.onclick=()=>o.go?act(o.go,o.x):send(o.x,o.v);chips.append(b)}chips.scrollLeft=0}
let busy=0;function answer(r){if(bk&&ask&&!r.c.some(c=>c.v||c.go==='resume')&&ask!=='n')r.c=[{x:P[L].resume,go:'resume'},...r.c];setChips([]);feel('tilt');const w=put('him wait','');w.innerHTML='<i></i><i></i><i></i>';const id=++busy;setTimeout(()=>{w.remove();if(id!==busy)return;put('him',r.x);if(r.extra){put('him msg',r.extra);if(SITE.demo)put('note',P[L].demo)}setChips(r.c);down();feel(r.mood)},calm?0:Math.min(900,360+r.x.length*4))}
function send(x,v){x=x.trim();if(!x)return;put('me',x);answer(reply(x,v))}
function act(k,x){const p=P[L];
 if(k==='send'){window.open(B.wa(B.text(L,bk)),'_blank','noopener');feel('happy');return}
 if(k==='ask'){window.open(B.wa(last&&last!==x?last:S[L].hi),'_blank','noopener');return}
 if(k==='map'){window.open('https://www.google.com/maps?cid=9126273155880929036','_blank','noopener');return}
 put('me',x);if(k==='resume')return answer(step());if(k==='menu')return answer(say(p.menu(),facialChips()));
 if(k==='what')return answer(say(p.what,p.whatC.map((c,i)=>({x:c,go:'c'+i})),'tilt'));
 const f=['t','d','h','n'][k[1]];if(f==='d')bk.h=null;bk[f]=null;answer(step())}
function open(text){load();const first=!log.childElementCount;box.hidden=false;document.body.classList.add('pb-open');words();if(first){L=PAN.lang();put('him',P[L].hi);setChips(P[L].chips)}feel('wave');if(text)send(text);else if(matchMedia('(hover:hover)').matches)inp.focus();down()}
function shut(){box.hidden=true;document.body.classList.remove('pb-open');clearInterval(tick);(fab.offsetParent?fab:$('.pb-bar'))?.focus()}
function words(){const p=P[PAN.lang()];const q=$('#pbq');if(q)q.placeholder={en:'Saturday 3pm?',zh:'星期六下午3点？',ms:'Sabtu 3 petang?'}[PAN.lang()];box.querySelector('.pb-top p').textContent=p.sub;inp.placeholder=p.ph;inp.setAttribute('aria-label',p.ph);box.querySelector('.pb-in button').textContent=p.send;box.querySelector('.pb-x').setAttribute('aria-label',p.close);fab.querySelector('span').textContent=p.ask;$('.pb-bar')?.setAttribute('aria-label',p.ask);if(log.childElementCount===1){L=PAN.lang();log.innerHTML='';put('him',P[L].hi);setChips(P[L].chips)}}
fab.onclick=()=>open();$('.pb-bar')&&($('.pb-bar').onclick=()=>open());box.querySelector('.pb-x').onclick=shut;
box.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
box.querySelector('form').onsubmit=e=>{e.preventDefault();const x=inp.value;inp.value='';send(x)};
$('#pbask')?.addEventListener('submit',e=>{e.preventDefault();const i=$('#pbq'),x=i.value.trim();i.value='';open(x||undefined)});
addEventListener('scroll',()=>fab.classList.toggle('sm',scrollY>400),{passive:true});
PAN.on.push(words);words();
window.POBY={reply:(x,l)=>{L=l||L;return reply(x)},reset:()=>{bk=ask=topic=null},get bk(){return bk}};
})();
