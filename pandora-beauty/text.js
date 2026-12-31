// Shop details live here. Change them once and every page section follows.
const SITE={
  demo:true,                 // true: booking opens WhatsApp without Ms. Junnie's number. Set false at launch.
  whatsapp:'60164030332',
  hours:{open:10,close:21,last:19,closed:[1]}, // last = last bookable hour, to be confirmed
  daysAhead:21
};
// price = starting price in RM. show:false takes a facial off the menu and the booking form.
const FACIALS=[
 {id:'clean',rm:98,show:true,en:['Customised Deep Cleansing','Cleansing, extraction only where your skin needs it, then a mask to calm it down. A good first visit.'],zh:['深层清洁护理','洁面，只在需要的地方清粉刺，再敷面膜舒缓。第一次来，做这个就好。'],ms:['Cucian Muka Mendalam','Cuci, keluarkan komedo di tempat yang perlu sahaja, kemudian masker untuk menenangkan kulit. Sesuai untuk kali pertama.']},
 {id:'aging',rm:150,show:true,en:['Aging Solution','Slow hand work along the cheeks and jaw, for skin that has started to feel dry or slack.'],zh:['抗老护理','沿着脸颊和下颌慢慢手工按抚，适合开始觉得干、觉得松的皮肤。'],ms:['Rawatan Penuaan','Urutan tangan perlahan di pipi dan rahang, untuk kulit yang mula terasa kering atau kendur.']},
 {id:'carbon',rm:180,show:true,en:['Black Carbon Laser','A black carbon lotion goes on, your eyes are covered, then the light passes over. For oily skin.'],zh:['黑娃娃碳粉激光','先敷一层黑色碳粉，遮好眼睛，再用光扫过。适合油性皮肤。'],ms:['Laser Karbon Hitam','Losyen karbon hitam disapu, mata ditutup, kemudian cahaya dilalukan. Untuk kulit berminyak.']},
 {id:'rf',rm:180,show:true,en:['Radiofrequency','A warm, rounded handpiece glides over gel on your face. No needles.'],zh:['射频护理','脸上涂凝胶，用温热的圆头仪器慢慢滑过。不用针。'],ms:['Radiofrekuensi','Alat berkepala bulat yang hangat digerakkan atas gel di muka. Tiada jarum.']},
 {id:'meso',rm:200,show:true,en:['Mesotherapy','A serum facial for thirsty skin. Ask Ms. Junnie to walk you through how she does it before you book.'],zh:['美塑护理','给缺水皮肤的精华护理。预约前，可以先请 Junnie 说明做法。'],ms:['Mesoterapi','Rawatan serum untuk kulit dahaga. Minta Ms. Junnie terangkan caranya sebelum tempah.']},
 {id:'stem',rm:250,show:true,en:['Stem Cell','The richest serum on the menu, pressed in by hand. For mature-looking skin.'],zh:['干细胞护理','全店最滋润的精华，用手慢慢按进皮肤。适合熟龄肌。'],ms:['Sel Stem','Serum paling kaya dalam menu, ditekap dengan tangan. Untuk kulit yang nampak matang.']}
].filter(f=>f.show);

const T={en:{},
zh:{skip:'跳到护理项目',concept:'Panthera 为 Pandora 做的概念网站。',opening:'开场',nav1:'护理项目',nav2:'Junnie',nav3:'评价',nav4:'怎么来',book:'预约护理',
h1a:'沿着红墙上楼，',h1b:'一次只做一张脸。',lede:'Junnie 亲手做脸，就在乔治市 Lorong Selamat 64 号楼上。',proof:'17 条 Google 评价',goup:'上楼看看',jump:'跳过',
h2a:'{N}种护理，',door:'楼梯在这里',h2b:'同一双手。',lede2:'每一位客人都由 Junnie 亲自做，就在 Lorong Selamat 64 号楼上。',nexth:'最近可以约的时间',
fh:'{N}种护理，价钱先讲清楚。',fp:'以下是起价。Junnie 看过你的皮肤，会先告诉你最后价钱，才开始做。',
jh:'她先看，再动手。',jp1:'先在白色桌子前坐下。Junnie 会看你的皮肤，问你最近有什么困扰，再告诉你今天适合做哪一种。',jp2:'接着由她从头做到尾。楼上一次只接待一位客人，不会把你转给别人。',jl1:'大约 2012 年起就在 Lorong Selamat',jl2:'男女都欢迎',jl3:'只做脸部护理，不做按摩和美甲',
rh:'Google 评分 4.7，共 17 条评价。',pq:'想直接跟 Poby 说？',pp:'像发信息一样打字，他会帮你安排日期和时间。',pg:'问他',q5:'Google 五星评价',qg:'Google 评价',rall:'到 Google 看全部评价',
bh:'选个时间，Junnie 会回复确认。',b1:'想做哪一种？',b2:'哪一天？',b3:'几点？',b4:'你的名字',b5:'有什么要先告诉她的？（可不填）',b6:'过敏、最近做过的疗程，或皮肤的困扰。',send:'用 WhatsApp 发送',mh:'Junnie 会收到这样的信息',
gh:'认住黑色招牌。',copy:'复制',w1:'就在有名的炒粿条那条街。Pandora 的招牌是黑底银字。',w2:'楼下是另一家店。进门后，走红墙旁边的棕色楼梯。',w3:'拖鞋放在楼梯口。看到墙上画的藤蔓，就到了。',gm:'Google 地图',hh:'营业时间',hn:'需要预约。部分公共假期休息，过节前后请先问一声。',
qh:'楼梯口常有人问',ft1:'乔治市 Lorong Selamat 64 号。星期二至星期日，早上 10 点到晚上 9 点。',ft2:'Panthera 制作的概念网站，还不是官方网站。照片来自 Google 和店内视频。价钱和时间以 Pandora 确认为准。',wa:'WhatsApp'},
ms:{skip:'Terus ke rawatan',concept:'Konsep oleh Panthera untuk Pandora.',opening:'Pembukaan',nav1:'Rawatan',nav2:'Ms. Junnie',nav3:'Ulasan',nav4:'Cari kami',book:'Tempah rawatan',
h1a:'Naik ikut dinding merah.',h1b:'Satu wajah pada satu masa.',lede:'Rawatan muka oleh Ms. Junnie, di tingkat atas 64 Lorong Selamat, George Town.',proof:'daripada 17 ulasan Google',goup:'Naik ke atas',jump:'Langkau',
h2a:'{N} rawatan muka.',door:'Tangga di sini',h2b:'Sepasang tangan.',lede2:'Ms. Junnie buat setiap satu sendiri, di tingkat atas 64 Lorong Selamat.',nexth:'Masa terdekat yang boleh diminta',
fh:'{N} rawatan, harga terus terang.',fp:'Ini harga permulaan. Ms. Junnie beritahu harga akhir selepas melihat kulit anda, sebelum apa-apa bermula.',
jh:'Dia lihat dulu, baru sentuh.',jp1:'Anda duduk di meja putih dahulu. Ms. Junnie periksa kulit anda, tanya apa yang mengganggu, dan beritahu rawatan yang sesuai hari ini.',jp2:'Kemudian dia buat sendiri dari mula hingga habis. Hanya seorang pelanggan pada satu masa, jadi anda tidak bertukar tangan.',jl1:'Di Lorong Selamat sejak sekitar 2012',jl2:'Wanita dan lelaki dialu-alukan',jl3:'Rawatan muka sahaja. Tiada urutan, tiada kuku',
rh:'4.7 di Google, daripada 17 ulasan.',pq:'Nak beritahu Poby sahaja?',pp:'Taip macam mesej biasa. Dia uruskan hari dan masa.',pg:'Tanya',q5:'lima bintang di Google',qg:'di Google',rall:'Baca semuanya di Google',
bh:'Pilih masa. Ms. Junnie balas untuk sahkan.',b1:'Rawatan yang mana?',b2:'Hari apa?',b3:'Pukul berapa?',b4:'Nama anda',b5:'Ada apa-apa dia perlu tahu? (pilihan)',b6:'Alahan, rawatan terkini, atau masalah kulit anda.',send:'Hantar di WhatsApp',mh:'Mesej yang Ms. Junnie terima',
gh:'Cari papan tanda hitam.',copy:'Salin',w1:'Sama jalan dengan char koay teow yang terkenal. Papan tanda Pandora hitam dengan huruf perak.',w2:'Kedai di tingkat bawah ialah perniagaan lain. Masuk dan naik tangga coklat di sebelah dinding merah.',w3:'Tanggalkan selipar di anak tangga bawah. Nampak lukisan pokok menjalar di dinding, maknanya dah sampai.',gm:'Google Maps',hh:'Waktu buka',hn:'Dengan temu janji. Tutup pada sesetengah cuti umum, jadi tanya dahulu sekitar musim perayaan.',
qh:'Soalan di kaki tangga',ft1:'64 Lorong Selamat, George Town. Selasa hingga Ahad, 10 pagi hingga 9 malam.',ft2:'Laman konsep oleh Panthera. Belum laman rasmi. Foto daripada Google dan video kedai. Harga dan waktu perlu disahkan oleh Pandora.',wa:'WhatsApp'}};

// strings used by the scripts
const S={
en:{from:'from RM',pick:'Book this one',let:'Not sure? Let Ms. Junnie choose',letS:'Let Ms. Junnie choose',today:'Today',tom:'Tomorrow',closed:'Closed',
 openN:'Open now, till 9pm',opens:'Opens 10am today',opensT:'Closed now, opens 10am tomorrow',opensTu:'Closed now, opens 10am Tuesday',am:'Morning',pm:'Afternoon',eve:'Evening',
 days:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],full:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],mon:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
 e:{t:'Pick a facial, or let her choose.',d:'Pick a day.',h:'Pick a time.',n:'Add your name so she knows who is coming.'},
 m:(n,f,d,h,t)=>`Hi Ms. Junnie${n?`, I'm ${n}`:''}. Can I come for ${f||'a facial'}${d?` on ${d}`:''}${h?` at ${h}`:''}?${t?`\n\nNote: ${t}`:''}`,fl:'a facial (you choose for me)',
 okD:'This is a demo, so nothing was sent to Ms. Junnie. This is the exact message she would get.',ok:'WhatsApp should be open with your message ready. Press send there, and she will reply to confirm.',okB:'Open it in WhatsApp',copied:'Copied',hi:"Hi Ms. Junnie, I'd like to ask about a facial.",
 stops:{street:['Lorong Selamat'],stairs:['The stairs','Slippers off here','Leave them at the bottom step and hold the rail. These are proper old shophouse stairs.'],landing:['The vine','See the vine? You found us','It is painted on the wall at the top of the stairs. The swirls match the ones on the sign outside.','Get directions','#find'],desk:['Ms. Junnie\'s desk','This is Ms. Junnie','Take a chair at the white desk. She looks at your skin and tells you which facial makes sense before anything starts.','Book a facial','#book'],room:['Treatment room','Then lie down','White sheets, a warm lamp and a magnifier. This is where the facial happens.','See facials and prices','#facials'],room2:['Second room','There\'s a second room too','Same warm lamp, with her trolley of bottles and bowls beside the bed.','See facials and prices','#facials']},
 next:'Next: ',back:'Back to the street',
 faq:[['Which floor are you on?','Upstairs. The shop at street level is a different business, so walk in and take the stairs with the red wall.'],['Is the price on the menu the final price?','It is the starting price. Ms. Junnie confirms the final one after looking at your skin, before the facial begins.'],['Do men come too?','Yes. Women and men are both welcome.'],['Can I change my booking?','Yes. WhatsApp or call as early as you can and she will find another time.'],['Will one facial clear my acne?','Nobody honest can promise that. Ms. Junnie will tell you what a facial can help with, and if your skin needs a doctor, see a doctor.']]},
zh:{from:'起价 RM',pick:'约这个',let:'不确定？让 Junnie 帮你选',letS:'让 Junnie 帮我选',today:'今天',tom:'明天',closed:'休息',
 openN:'营业中，到晚上 9 点',opens:'今天早上 10 点开门',opensT:'已休息，明早 10 点开门',opensTu:'已休息，星期二早上 10 点开门',am:'早上',pm:'下午',eve:'傍晚',
 days:['日','一','二','三','四','五','六'],full:['星期日','星期一','星期二','星期三','星期四','星期五','星期六'],mon:['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
 e:{t:'请选一种护理，或让她帮你选。',d:'请选日期。',h:'请选时间。',n:'请写下名字，让她知道是谁要来。'},
 m:(n,f,d,h,t)=>`Junnie 你好${n?`，我是${n}`:''}。想预约${f||'脸部护理'}${d?`，${d}`:''}${h?` ${h}`:''}，可以吗？${t?`\n\n备注：${t}`:''}`,fl:'脸部护理（请你帮我选）',
 okD:'这是示范网站，信息没有发给 Junnie。她收到的内容就是这样。',ok:'WhatsApp 应该已经打开，信息也写好了。按发送，她会回复确认。',okB:'在 WhatsApp 打开',copied:'已复制',hi:'Junnie 你好，我想问一下脸部护理。',
 stops:{street:['Lorong Selamat'],stairs:['楼梯','拖鞋放这里','放在最下面一级，扶着栏杆上来。这是老店屋原本的楼梯。'],landing:['藤蔓','看到藤蔓，就到了','它画在楼梯顶的墙上，和外面招牌的花纹是一对。','怎么来','#find'],desk:['Junnie 的桌子','这位就是 Junnie','在白色桌子前坐下。她会看你的皮肤，先告诉你适合做哪一种，才开始。','预约护理','#book'],room:['护理房','然后躺下','白床单、暖灯和放大镜灯。护理就在这里做。','看项目和价钱','#facials'],room2:['第二间房','还有第二间','一样的暖灯，床边是她放瓶瓶罐罐的小推车。','看项目和价钱','#facials']},
 next:'下一站：',back:'回到街上',
 faq:[['你们在几楼？','在楼上。楼下是另一家店，进门后走红墙旁边的楼梯。'],['菜单上的就是最后价钱吗？','那是起价。Junnie 看过你的皮肤，会先告诉你最后价钱才开始。'],['男生可以来吗？','可以，男女都欢迎。'],['可以改时间吗？','可以。请尽早 WhatsApp 或打电话，她会帮你换时间。'],['做一次就能去掉痘痘吗？','老实说，没有人能保证。Junnie 会告诉你护理能帮到什么；如果皮肤需要看医生，就请看医生。']]},
ms:{from:'dari RM',pick:'Tempah yang ini',let:'Tak pasti? Biar Ms. Junnie pilih',letS:'Biar Ms. Junnie pilih',today:'Hari ini',tom:'Esok',closed:'Tutup',
 openN:'Buka sekarang, hingga 9 malam',opens:'Buka 10 pagi hari ini',opensT:'Tutup sekarang, buka 10 pagi esok',opensTu:'Tutup sekarang, buka 10 pagi Selasa',am:'Pagi',pm:'Petang',eve:'Lewat petang',
 days:['Ahd','Isn','Sel','Rab','Kha','Jum','Sab'],full:['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'],mon:['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogo','Sep','Okt','Nov','Dis'],
 e:{t:'Pilih rawatan, atau biar dia pilih.',d:'Pilih hari.',h:'Pilih masa.',n:'Tulis nama anda supaya dia tahu siapa yang datang.'},
 m:(n,f,d,h,t)=>`Hai Ms. Junnie${n?`, saya ${n}`:''}. Boleh saya datang untuk ${f||'rawatan muka'}${d?` pada ${d}`:''}${h?`, pukul ${h}`:''}?${t?`\n\nNota: ${t}`:''}`,fl:'rawatan muka (tolong pilihkan)',
 okD:'Ini demo, jadi tiada mesej dihantar kepada Ms. Junnie. Inilah mesej yang dia akan terima.',ok:'WhatsApp sepatutnya sudah terbuka dengan mesej anda. Tekan hantar, dan dia akan balas untuk sahkan.',okB:'Buka di WhatsApp',copied:'Disalin',hi:'Hai Ms. Junnie, saya nak tanya tentang rawatan muka.',
 stops:{street:['Lorong Selamat'],stairs:['Tangga','Tanggalkan selipar di sini','Letak di anak tangga bawah dan pegang susur tangan. Ini tangga rumah kedai lama yang asli.'],landing:['Pokok menjalar','Nampak lukisan ini? Dah sampai','Ia dilukis di dinding atas tangga. Coraknya sepadan dengan papan tanda di luar.','Dapatkan arah','#find'],desk:['Meja Ms. Junnie','Inilah Ms. Junnie','Duduk di meja putih. Dia lihat kulit anda dan beritahu rawatan yang sesuai sebelum bermula.','Tempah rawatan','#book'],room:['Bilik rawatan','Kemudian baring','Cadar putih, lampu hangat dan lampu pembesar. Di sinilah rawatan dibuat.','Lihat rawatan dan harga','#facials'],room2:['Bilik kedua','Ada bilik kedua juga','Lampu hangat yang sama, dengan troli botol dan mangkuk di sebelah katil.','Lihat rawatan dan harga','#facials']},
 next:'Seterusnya: ',back:'Balik ke jalan',
 faq:[['Di tingkat berapa?','Di tingkat atas. Kedai di bawah ialah perniagaan lain, jadi masuk dan naik tangga di sebelah dinding merah.'],['Adakah harga di menu harga akhir?','Itu harga permulaan. Ms. Junnie sahkan harga akhir selepas melihat kulit anda, sebelum rawatan bermula.'],['Lelaki boleh datang?','Boleh. Wanita dan lelaki dialu-alukan.'],['Boleh tukar masa tempahan?','Boleh. WhatsApp atau telefon seawal mungkin dan dia akan cari masa lain.'],['Satu rawatan boleh hilangkan jerawat?','Tiada siapa yang jujur boleh janji begitu. Ms. Junnie akan beritahu apa yang rawatan boleh bantu, dan jika kulit anda perlukan doktor, jumpa doktor.']]}};
const NUM={en:['No','One','Two','Three','Four','Five','Six','Seven','Eight'],zh:['零','一','两','三','四','五','六','七','八'],ms:['Tiada','Satu','Dua','Tiga','Empat','Lima','Enam','Tujuh','Lapan']};
