// Civilizations, part 2: Asia, Islamic world, Africa, Americas.
// Polygons are [lon, lat] rings — coarse approximations of scholarly estimates.
// Population figures, where given, are scholarly estimates and often contested.

export const CIVS2 = [
  // ───────────────────────── EAST ASIA ─────────────────────────
  {
    id: "qin", name: "Qin Dynasty", region: "East Asia", tone: "gold",
    summary: "Fifteen years that made China: Qin Shi Huang unified the warring states, standardized writing, weights, and axle lengths, and buried an army in terracotta beside his mound-tomb.",
    population: "estimates for the unified realm vary widely (c. 20–40 million cited)",
    eras: [
      { name: "Unification", from: -221, to: -206, polys: [
        [[98,40],[105,41],[112,40],[118,39],[122,37],[120,32],[117,27],[112,22],[108,21],[104,24],[100,28],[98,33]] ]},
    ],
    rulers: [
      { name: "Qin Shi Huang", span: "221–210 BCE", note: "First Emperor; 'my dynasty for ten thousand generations'" },
      { name: "Li Si", span: "chancellor", note: "Legalist architect; standardization edicts" },
    ],
    achievements: ["Standardized script, currency, measures, and axle widths", "Great Wall linkage of northern fortifications", "Commandery administration replacing feudal states"],
    landmarks: ["Terracotta Army", "Epang Palace (recorded in texts; never located)", "Mound-tomb of the First Emperor"],
    conflicts: ["Warring States unification campaigns", "Expeditions against the Xiongnu and Baiyue"],
  },
  {
    id: "han", name: "Han Dynasty", region: "East Asia", tone: "gold",
    summary: "One of two parallel empires — Han of China and Rome of the Mediterranean, linked by silk. Paper, seismographs, Confucian examinations, and the Silk Road's opening defined a civilization model for two millennia.",
    population: "57,671,400 registered (2 CE census); estimates rise toward 60 million at peak",
    eras: [
      { name: "Western Han (Former)", from: -202, to: 9, polys: [
        [[74,40],[82,43],[95,44],[105,43],[112,42.5],[118,41.5],[122,42.5],[127,42],[129,40],[126,37],[122,36],[121,32],[120,28],[116,24],[112,21],[108,19],[105,23],[102,26],[96,29],[90,30],[82,33],[76,36],[74,38]] ]},
      { name: "Han restored", from: 25, to: 188, polys: [
        [[74,40],[82,43],[95,44],[105,43],[112,42.5],[118,41.5],[122,42.5],[127,42],[129,40],[126,37],[122,36],[121,32],[120,28],[116,24],[112,21],[108,19],[105,23],[102,26],[96,29],[90,30],[82,33],[76,36],[74,38]] ]},
      { name: "Three Kingdoms: Wei", from: 220, to: 280, polys: [
        [[100,34],[106,35],[112,34],[118,32],[121,30],[120,27],[116,24],[112,22],[108,23],[104,26],[101,30]] ]},
    ],
    rulers: [
      { name: "Liu Bang (Emperor Gaozu)", span: "202–195 BCE", note: "peasant rebel turned founder" },
      { name: "Emperor Wu", span: "141–87 BCE", note: "Silk Road embassies; Confucian statecraft; wars with the Xiongnu" },
      { name: "Emperor Guangwu", span: "25–57 CE", note: "restores Han after the Wang interregnum" },
    ],
    achievements: ["Paper (Cai Lun, standardized 105 CE)", "Seismoscope (Zhang Heng, 132 CE)", "Confucian civil service model; Sima Qian's Records of the Grand Historian", "Silk economics and lacquer craft"],
    landmarks: ["Chang'an (Weiyang palace complex)", "Maoling Mausoleum of Emperor Wu", "Dujiangyan irrigation system"],
    conflicts: ["Chu–Han contention", "Han–Xiongnu wars (over a century)", "Wang Mang's Xin usurpation (9 CE)"],
  },
  {
    id: "tang", name: "Tang Dynasty", region: "East Asia", tone: "gold",
    summary: "Cosmopolitan China at its zenith — Chang'an of perhaps a million, Sogdian and Persian merchants, Buddhist pilgrims, and poetry (Li Bai, Du Fu) that still defines Chinese culture.",
    population: "c. 50–80 million (census records; registration disrupted by the An Lushan rebellion)",
    eras: [
      { name: "Imperial Tang", from: 618, to: 790, polys: [
        [[74,40],[82,43],[95,44],[105,43],[112,42.5],[118,41.5],[122,42.5],[127,42],[129,40],[126,37],[122,36],[121,32],[120,28],[116,24],[112,21],[108,19],[105,23],[102,26],[96,29],[90,30],[82,33],[76,36],[74,38]] ]},
      { name: "After An Lushan", from: 763, to: 907, polys: [
        [[98,35],[105,36],[112,35],[118,33],[121,31],[120,28],[116,24],[112,22],[108,24],[104,27],[100,31]] ]},
    ],
    rulers: [
      { name: "Li Shimin (Taizong)", span: "626–649", note: "'Heavenly Khan'; the Zhenguan era's cosmopolitan governance" },
      { name: "Wu Zetian", span: "690–705", note: "the sole woman to rule China by title; expanded the examinations" },
      { name: "Xuanzong", span: "712–756", note: "high Tang culture and the An Lushan catastrophe" },
    ],
    achievements: ["Woodblock printing (Diamond Sutra, 868 CE — earliest dated printed book)", "Gunpowder's earliest recipes", "Buddhist translation bureaus; Xuanzang's pilgrimage account", "Chang'an as a planned world-city"],
    landmarks: ["Tang Chang'an grid (Daxing City)", "Famen Temple pagoda", "Longmen Grottoes (continued patronage)"],
    conflicts: ["An Lushan Rebellion (755–763)", "Wars with the Tibetan Empire", "Rivalry with the rising Abbasids in Central Asia (Talas context, 751)"],
  },
  {
    id: "tibet", name: "Tibetan Empire", region: "Steppe", tone: "steel",
    summary: "A high-altitude super-state that pressured Tang China on two fronts for two centuries — then dissolved into the monasteries and chiefdoms that define Himalayan history.",
    population: "several million (sparse records)",
    eras: [
      { name: "Imperial expansion", from: 618, to: 790, polys: [
        [[72,36],[80,38],[90,37],[98,35],[102,33],[100,30],[94,29],[88,28],[82,30],[76,32],[72,34]] ]},
    ],
    rulers: [
      { name: "Songtsen Gampo", span: "c. 618–650", note: "unifier; Buddhism introduced; Lhasa founded" },
      { name: "Trisong Detsen", span: "755–797", note: "Samye monastery; council of translators" },
      { name: "Ralpacan", span: "c. 783–815", note: "Tibetan-Tang peace stele at Chang'an (821/822)" },
    ],
    achievements: ["First Tibetan script (adapted from Brahmi)", "Royal patronage of Buddhism across Asia", "Tibetan-period Dunhuang culture (8th–9th c.)"],
    landmarks: ["Jokhang Temple, Lhasa", "Samye monastic university", "Lhasa peace stele (822/823)"],
    conflicts: ["Tibetan–Tang wars over the Tarim and Gansu", "Post-Talas struggles in Central Asia"],
  },
  {
    id: "xiongnu", name: "Xiongnu Confederacy", region: "Steppe", tone: "steel",
    summary: "The first great steppe empire — a confederation that forced Han China into the Wall and tribute, and whose western shadow may have become the Huns.",
    population: "confederation estimate: c. 2 million (highly uncertain)",
    eras: [
      { name: "Imperial confederation", from: -209, to: 93, polys: [
        [[62,47],[75,50],[90,51],[105,50],[115,49],[120,47],[118,44],[110,42],[100,42],[88,42],[75,43],[64,44]] ]},
    ],
    rulers: [
      { name: "Modu Chanyu", span: "209–174 BCE", note: "unites the tribes; 'my thousand-chariot plain'" },
      { name: "Huhanye Chanyu", span: "48 BCE–33 CE", note: "submitted to Han; the Wang Zhaojun story follows" },
    ],
    achievements: ["Steppe confederation statecraft (echoed by Turks and Mongols)", "Horse-archery military organization", "Han diplomacy: heqin marriage and border markets"],
    landmarks: ["Xiongnu burial sites at Noin-Ula", "Ordos bronze culture"],
    conflicts: ["Century-long Han–Xiongnu wars", "Split: Southern Xiongnu submit to Han (48 CE)"],
  },
  {
    id: "mongol", name: "Mongol Empire", region: "Steppe", tone: "steel",
    summary: "From the yurts of the Kerulen valley to the largest contiguous land empire in history — postal relay, religious tolerance, and the Pax Mongolica that linked Hangzhou to Hungary.",
    population: "empire-wide estimates vary widely (data sparse)",
    eras: [
      { name: "Unified empire (approximate)", from: 1206, to: 1260, polys: [
        [[27,55],[45,60],[65,60],[85,56],[100,53],[115,51],[128,48],[131,45],[125,41],[121,37],[118,32],[112,26],[106,23],[102,28],[96,33],[88,39],[80,37],[72,36],[64,33],[56,29],[50,27],[46,30],[42,36],[38,40],[34,44],[30,50]] ]},
      { name: "Fragmentation era", from: 1260, to: 1368, polys: [
        [[27,55],[45,58],[65,58],[85,55],[100,52],[115,50],[126,47],[128,44],[122,40],[118,35],[114,30],[110,25],[106,23],[102,27],[97,32],[90,37],[82,36],[74,35],[66,33],[58,29],[51,27],[46,30],[42,35],[38,39],[33,43],[29,48]] ]},
    ],
    rulers: [
      { name: "Genghis Khan", span: "1206–1227", note: "temujin unifies the steppe; Yassa code; decimal army" },
      { name: "Kublai Khan", span: "1260–1294", note: "founds the Yuan dynasty of China; takes the title Khagan" },
      { name: "Hulagu Khan", span: "1256–1265", note: "sacks Baghdad (1258); founds the Ilkhanate" },
    ],
    achievements: ["Yam postal relay — fastest information of its age", "Pax Mongolica: Eurasian trade reopens (Marco Polo's journey)", "Religious pluralism edicts; Maragheh observatory astronomy"],
    landmarks: ["Karakorum (heartland capital)", "Xanadu (Shangdu) summer palace", "Maragheh observatory"],
    conflicts: ["Conquests of Jin, Xia, Khwarazm, Rus, and Song", "Ain Jalut (1260) halts the advance toward Egypt and the Levant"],
  },

  // ───────────────────────── SOUTH ASIA ─────────────────────────
  {
    id: "maurya", name: "Maurya Empire", region: "South Asia", tone: "gold",
    summary: "From Kalinga's bloodshed to the Indus — Chandragupta's empire, Ashoka's conversion, and edicts of dhamma carved across India in Brahmi and Kharosthi.",
    population: "estimates vary widely (c. 15–25 million sometimes cited)",
    eras: [
      { name: "Empire under the Mauryas", from: -321, to: -185, polys: [
        [[66,34],[72,35.5],[78,34],[82,30],[85,27],[88,26],[92,25],[89,22],[85,20],[80,15],[77,12],[74,15],[72,20],[68,24],[66,29]] ]},
    ],
    rulers: [
      { name: "Chandragupta Maurya", span: "321–297 BCE", note: "overthrows the Nanda dynasty; Chanakya tradition" },
      { name: "Bindusara", span: "297–273 BCE", note: "expansion south; hosts ambassador Megasthenes" },
      { name: "Ashoka the Great", span: "268–232 BCE", note: "Kalinga; conversion to dhamma; edicts and stupas" },
    ],
    achievements: ["Ashokan dhamma edicts — earliest widely-scaled inscriptions in India", "Indica of Megasthenes at the Mauryan court", "Arthashastra statecraft tradition"],
    landmarks: ["Sanchi Great Stupa (core)", "Lion capital at Sarnath", "Barabar rock-cut caves"],
    conflicts: ["Kalinga War (c. 261 BCE)", "Succession wars after Ashoka"],
  },
  {
    id: "gupta", name: "Gupta Empire", region: "South Asia", tone: "gold",
    summary: "The classical age of India — decimal system and zero perfected, Aryabhata's astronomy, Kalidasa's Sanskrit drama, and temples rising from brick to stone.",
    population: "estimates vary widely (c. 20–30 million sometimes cited)",
    eras: [
      { name: "Imperial Gupta", from: 320, to: 535, polys: [
        [[67,31],[72,34],[78,32],[84,28],[88,26],[92,25],[88,22],[82,21],[76,22],[70,25],[67,28]] ]},
    ],
    rulers: [
      { name: "Samudragupta", span: "c. 335–375", note: "'Napoleon of India' (V.V. Smith); conquests from Bengal to the frontier" },
      { name: "Chandragupta II", span: "c. 380–413", note: "'Vikramaditya'; court of nine gems tradition" },
    ],
    achievements: ["Decimal place-value and zero (Aryabhata, Brahmagupta)", "Aryabhata's astronomy; Earth rotates on its axis", "Sanskrit drama (Kalidasa)", "Delhi iron pillar metallurgy — corrosion-resistant for 1,600 years"],
    landmarks: ["Ajanta caves (Gupta patronage)", "Delhi iron pillar (c. 400 CE)", "Sanchi stupa expansion"],
    conflicts: ["Huna (Hephthalite) invasions", "Fragmentation after 535"],
  },
  {
    id: "delhi", name: "Delhi Sultanate", region: "South Asia", tone: "amber",
    summary: "Five Turkic-Afghan dynasties ruling medieval India — from the Qutb Minch to Ibn Battuta's account of a sultanate where 'justice is universal'.",
    population: "sultanate-era estimates vary widely",
    eras: [
      { name: "Sultanate era", from: 1206, to: 1526, polys: [
        [[66,34],[72,36],[78,33],[82,29],[86,26],[90,25],[88,21],[82,20],[76,22],[70,26],[66,30]] ]},
    ],
    rulers: [
      { name: "Qutb al-Din Aibak", span: "1206–1210", note: "slave dynasty founder; Qutb Minch begun" },
      { name: "Iltutmish", span: "1211–1236", note: "consolidates the sultanate; iqta system" },
      { name: "Alauddin Khalji", span: "1296–1316", note: "market controls; repels Mongol invasions five times" },
      { name: "Sher Shah Suri", span: "1540–1545", note: "interregnum: Grand Trunk Road, postal relays" },
    ],
    achievements: ["Indo-Islamic architecture: arcades, domes, and arches fused", "Iqta military-administrative system", "Grand Trunk Road and courier system (Sher Shah)"],
    landmarks: ["Qutb Minch complex", "Humayun's tomb (Suri era)", "Tughlaqabad"],
    conflicts: ["Mongol invasions repelled (1298–1305)", "Vijayanagara secession in the south"],
  },
  {
    id: "vijayanagara", name: "Vijayanagara Empire", region: "South Asia", tone: "gold",
    summary: "The great empire of the south — two and a half centuries of wealth from horse and spice trade, temple cities of stone chariots, and merchants whose accounts reached Istanbul and Mecca.",
    population: "capital estimates 250,000–500,000 (contested); empire: several million",
    eras: [
      { name: "Imperial Vijayanagara", from: 1336, to: 1565, polys: [
        [[74,19],[78,20],[80,16],[79,12],[77,9],[75,12],[74,16]] ]},
    ],
    rulers: [
      { name: "Harihara & Bukka I", span: "1336–1377", note: "co-founders; Vaishnavite patronage" },
      { name: "Dev Raya II (Krishna Dev Raya)", span: "1509–1529", note: "golden age; Vittala temple architecture" },
      { name: "Ram Raja", span: "d. 1565", note: "last ruler; dies at Talikota" },
    ],
    achievements: ["Temple architecture — the stone chariot at Vittala", "Diplomacy with Portugal, the Bahmanis, and Red Sea traders", "Sanskrit, Telugu, Kannada, and Tamil literary flowering"],
    landmarks: ["Group of Monuments at Hampi (UNESCO)", "Vittala Temple", "Lotus Mahal"],
    conflicts: ["Battle of Talikota / Rakasi-Tangadi (1565) — Deccan coalition sacks the capital"],
  },

  // ───────────────────────── SOUTHEAST ASIA ─────────────────────────
  {
    id: "khmer", name: "Khmer Empire", region: "Southeast Asia", tone: "gold",
    summary: "Hydraulic kingship at its most spectacular — Angkor's temple-mountain and moat system, irrigating rice for a region that may have held the pre-industrial world's largest agglomeration.",
    population: "Angkor region estimate: 750,000 (widely cited, contested)",
    eras: [
      { name: "Angkor era", from: 802, to: 1431, polys: [
        [[97,19],[102,20],[105,16],[106,12],[104,10],[102,12],[100,15],[98,17.5]] ]},
    ],
    rulers: [
      { name: "Jayavarman II", span: "802–850", note: "declares himself 'king of kings'; deity-king cult" },
      { name: "Suryavarman II", span: "1113–1150", note: "builds Angkor Wat" },
      { name: "Jayavarman VII", span: "1181–1218", note: "Mahayana-Buddhist builder; Bayon; hospital roads" },
    ],
    achievements: ["Angkor Wat — largest religious monument on earth", "Barays and hydraulic city planning", "Bayon's 216 face-towers"],
    landmarks: ["Angkor Wat", "Bayon", "Preah Khan", "East Mebon baray"],
    conflicts: ["Cham raids", "Ayutthaya pressure and abandonment (1431)"],
  },
  {
    id: "pagan", name: "Pagan Empire", region: "Southeast Asia", tone: "gold",
    summary: "The kingdom of thousands of temples — Burmese kings built brick monasteries on the Irrawaddy plain until earthquakes and Kublai's Yuan invasions emptied the city.",
    population: "several hundred thousand in central Burma (sparse data)",
    eras: [
      { name: "Pagan era", from: 1044, to: 1287, polys: [
        [[92,27],[96,28],[98,24],[97,20],[95,16],[94,18],[93,22]] ]},
    ],
    rulers: [
      { name: "Anawrahta", span: "1044–1077", note: "unifies Pagan; Theravada Buddhism adopted" },
      { name: "Kyanzittha", span: "1084–1112", note: "Shwedagon renovations; Shwezigon pagoda" },
    ],
    achievements: ["Brick temple architecture (thousands of temples)", "Burmese script development from Mon", "Pali Buddhist scholarship"],
    landmarks: ["Ananda Temple", "Shwezigon Pagoda", "Thatbyinnyu"],
    conflicts: ["Earthquake damage (1183? — 12th c.)", "Yuan invasions (1277, 1283–87) end the city"],
  },
  {
    id: "srivijaya", name: "Srivijaya", region: "Southeast Asia", tone: "teal",
    summary: "Maritime empire of the strait — a Malay thalassocracy that taxed the sea-lane between India and China for five centuries and spread Buddhism across the archipelago.",
    population: "dispersed; Palembang estimates contested (c. 100,000 sometimes cited)",
    eras: [
      { name: "Thalassocracy", from: 650, to: 1100, polys: [
        [[95,16],[102,18],[106,14],[106,8],[104,4],[101,2],[98,4],[97,10],[96,13]] ]},
    ],
    rulers: [
      { name: "Dapunta Hyang Sri Jayanasa", span: "c. 686", note: "founder-king per the Kedukan Bukit inscription" },
    ],
    achievements: ["Straits control and entrepot economy", "Buddhist learning center — I-Tsing studies Sanskrit here (685–688)", "Dockyard and shipbuilding tradition"],
    landmarks: ["Bukit Sigintung (royal site)", "Muara Takis (harbor site)"],
    conflicts: ["Champa raids (1017, 1025)", "Rise of Majapahit and loss of the strait"],
  },
  {
    id: "japan", name: "Yamato Japan", region: "East Asia", tone: "bronze",
    summary: "From burial-mound kings to Heian-kyo's court — an island polity that borrowed China's script, Buddhism, and bureaucracy, then made them its own: kana, tea, and the Tale of Genji.",
    population: "estimates vary widely (c. 5–10 million sometimes cited)",
    eras: [
      { name: "Asuka–Nara period", from: 592, to: 794, polys: [
        [[129,31],[131,33.5],[135,34.5],[137,37],[140,38],[141,41],[140,42],[139,40],[138,37],[135,35.5],[132,34],[130,32]] ]},
      { name: "Heian court", from: 794, to: 1185, polys: [
        [[129,31],[131,33.5],[135,34.5],[137,37],[140,38],[141,41],[140,42],[139,40],[138,37],[135,35.5],[132,34],[130,32]] ]},
      { name: "Kamakura shogunate", from: 1185, to: 1333, polys: [
        [[129,31],[131,33.5],[135,34.5],[137,37],[140,38],[141,41],[140,42],[139,40],[138,37],[135,35.5],[132,34],[130,32]] ]},
    ],
    rulers: [
      { name: "Prince Shotoku", span: "574–622", note: "Seventeen-article constitution; Buddhism patron" },
      { name: "Emperor Monmu", span: "697–707", note: "Taiho reforms; Fujiwara capital moves" },
      { name: "Minamoto no Yoritomo", span: "1185–1199", note: "first shogun; Kamakura bakufu" },
    ],
    achievements: ["Kana syllabaries; the Tale of Genji — often called the first novel", "Tang-inspired capital planning (Heian-kyo)", "Zen aesthetics and garden arts"],
    landmarks: ["Horyu-ji (world's oldest wooden structures)", "Todai-ji Great Buddha", "Byodo-in"],
    conflicts: ["Battle of Dan-no-ura (1185)", "Genpei and later warrior conflicts"],
  },

  // ───────────────────────── ISLAMIC WORLD ─────────────────────────
  {
    id: "rashidun", name: "Rashidun Caliphate", region: "Middle East", tone: "amber",
    summary: "The 'Rightly Guided' — four caliphs in thirty years who carried a revelation from Arabia to Egypt, Syria, and Persia, and whose consultation (shura) became a constitutional ideal.",
    population: "empire estimate: c. 10+ million (data sparse)",
    eras: [
      { name: "Conquest generation", from: 632, to: 661, polys: [
        [[34,31],[40,32],[48,30],[52,24],[55,20],[52,16],[45,13],[43,16],[39,20],[35,25],[33,28]],
        [[34.2,34.5],[36.5,35.5],[38,34],[37,31],[35.5,29.5],[34,30],[33.5,32.5]],
        [[30,31.3],[34.2,31.3],[33.2,24],[31.5,22],[30.5,24],[30.2,28]],
        [[44,38],[56,38],[62,35],[60,28],[52,26],[46,29],[43,33]] ]},
    ],
    rulers: [
      { name: "Abu Bakr", span: "632–634", note: "apostasy wars; Quran compilation begun" },
      { name: "Umar ibn al-Khattab", span: "634–644", note: "Jerusalem surrender; Hijri calendar; greatest expansion" },
      { name: "Uthman ibn Affan", span: "644–656", note: "standard Quran text; first fitna begins" },
      { name: "Ali ibn Abi Talib", span: "656–661", note: "first fitna; assassination" },
    ],
    achievements: ["Quran standardization", "Diwan stipends and garrison cities (Basra, Kufa, Fustat)", "Early Islamic administrative continuity from Byzantium and Sasanian Persia"],
    landmarks: ["Prophet's Mosque, Medina", "Kufa and Basra foundations"],
    conflicts: ["Ridda (apostasy) wars", "First Fitna: Siffin, Nahrawan; assassinations of Uthman and Ali"],
  },
  {
    id: "umayyad", name: "Umayyad Caliphate", region: "Middle East", tone: "amber",
    summary: "The first hereditary caliphate — from Córdoba to Samarkand in a single generation, Arab-leaning, mosaic-building, and Arabic-speaking in the chancery for the first time.",
    population: "estimates highly contested (c. 25–35 million sometimes cited)",
    eras: [
      { name: "Maximal extent", from: 661, to: 750, polys: [
        [[-9.5,37],[-9,43.5],[-2,43.5],[1,42.8],[3,42],[0,39],[-2,36.5],[-6,36],[-9,37]],
        [[-9,34],[-5,35.8],[0,36.8],[6,37],[11,37.2],[20,32.8],[30,31.5],[34,29],[33,22],[28,18],[10,18],[-2,22],[-8,27]],
        [[34,36],[38,37.5],[44,38],[52,38],[60,38],[66,36],[70,34],[66,29],[58,26],[50,26],[44,29],[39,32],[35,34]] ]},
    ],
    rulers: [
      { name: "Muawiya I", span: "661–680", note: "founder; capital Damascus; establishes hereditary saltana (kingship)" },
      { name: "Abd al-Malik", span: "685–705", note: "Arabization of the divan; Dome of the Rock; first pure Islamic coinage" },
      { name: "Hisham", span: "724–743", note: "last of the great Umayyads; crosses the Pyrenees (732)" },
    ],
    achievements: ["Dome of the Rock — earliest surviving Islamic monument", "Arabization and coinage reform", "Umayyad dams and desert castles; Jordanian mosaics"],
    landmarks: ["Dome of the Rock, Jerusalem", "Great Mosque of Damascus", "Qusayr Amra desert castles"],
    conflicts: ["Second Fitna (683–692)", "Berber revolt (740)", "Abbasid revolution — dynasty overthrown except for the Córdoba remnant"],
  },
  {
    id: "abbasid", name: "Abbasid Caliphate", region: "Middle East", tone: "gold",
    summary: "The golden caliphate — paper, algebra, and the House of Wisdom; a merchant civilization from Baghdad to Samarkand that ended, literally, in a river of ink.",
    population: "early 9th-century estimates contested (c. 30+ million cited); Baghdad c. 700,000 (contested high end)",
    eras: [
      { name: "Golden age", from: 750, to: 936, polys: [
        [[30,36],[36,38],[44,40],[52,40],[60,40],[66,38],[70,36],[68,32],[62,28],[54,26],[48,27],[42,30],[36,32],[32,34]],
        [[30,31.3],[34.2,31.3],[33.2,24],[31.5,22],[30.5,24],[30.2,28]],
        [[34,31],[40,32],[48,28],[52,22],[48,14],[43,12],[40,18],[36,24],[33,28]] ]},
      { name: "Decentralized caliphate", from: 936, to: 1258, polys: [
        [[34,34],[38,36],[44,37],[52,37],[58,36],[62,33],[58,29],[52,27],[46,28],[40,30],[36,32]] ]},
    ],
    rulers: [
      { name: "al-Mansur", span: "754–775", note: "founds Baghdad, the Round City" },
      { name: "Harun al-Rashid", span: "786–809", note: "the Arabian Nights court; scholarly patronage" },
      { name: "al-Ma'mun", span: "813–833", note: "translation movement at its peak; House of Wisdom" },
      { name: "al-Mu'tasim", span: "833–842", note: "Turkish guards; Samarra palace city" },
    ],
    achievements: ["House of Wisdom translation movement — algebra, algorithms, trigonometry", "Paper mills (Samarkand 790s; Baghdad by 795)", "Medicine (al-Razi; later Ibn Sina) and optics (Ibn al-Haytham)", "Commercial law and partnership contracts"],
    landmarks: ["Round City of Baghdad", "Great Mosque of Samarra (spiral minaret)", "House of Wisdom (library context)"],
    conflicts: ["Tulunid and Zanj revolts", "Qaramita raids (sack of Mecca, 930)", "Sack by the Mongols (1258)"],
  },
  {
    id: "ottoman", name: "Ottoman Empire", region: "Middle East", tone: "bronze",
    summary: "From a Beylik in Bithynia to three continents — cannon, janissaries, millet autonomy, and the strait that made Istanbul a world-capital twice.",
    population: "16th-century estimates contested (c. 25–30 million cited); Istanbul c. 500,000+",
    eras: [
      { name: "Rise of the Beylik", from: 1299, to: 1453, polys: [
        [[26,41],[33,42],[40,41],[42,39],[38,37],[32,36.5],[27,37],[26,38.5]],
        [[19,42],[23,42.5],[27,42.5],[28,41],[24,40.5],[20,41]] ]},
      { name: "Imperial height", from: 1453, to: 1683, polys: [
        [[19,42],[23,42.5],[28,42.5],[33,42],[40,41.5],[42,39],[38,37],[32,36.5],[27,37],[26,38.5],[23,38],[21,39]],
        [[19,46],[23,46.5],[28,46],[29,44],[26,43],[22,43.5],[20,44.5]],
        [[33.5,36.5],[37,36.5],[38.5,34],[37,31],[35,29],[34,30],[33,33],[33,35]],
        [[25,31.5],[34.2,31.5],[34,30],[33,26],[32,22],[31,21.8],[30.4,23],[30,27],[29.5,30],[25,31]],
        [[-6,35.5],[-2,35.5],[3,36.8],[10,37.2],[11,34],[8,32],[0,32],[-5,33]],
        [[34,31],[40,32],[48,28],[55,24],[52,17],[45,13],[42,16],[38,21],[35,26],[33,29]],
        [[36,37],[42,38],[46,35],[44,31],[40,31],[37,34]] ]},
      { name: "Long nineteenth century", from: 1699, to: 1918, polys: [
        [[19,42],[23,42.5],[28,42.5],[33,42],[40,41.5],[42,39],[38,37],[32,36.5],[27,37],[26,38.5],[23,38],[21,39]],
        [[19,46],[23,46.5],[28,46],[29,44],[26,43],[22,43.5],[20,44.5]],
        [[33.5,36.5],[37,36.5],[38.5,34],[37,31],[35,29],[34,30],[33,33],[33,35]],
        [[34,31],[40,32],[48,28],[55,24],[52,17],[45,13],[42,16],[38,21],[35,26],[33,29]],
        [[36,37],[42,38],[46,35],[44,31],[40,31],[37,34]] ]},
    ],
    rulers: [
      { name: "Osman I", span: "c. 1299–1323", note: "eponymous bey; the 'lucky one' dream-legend" },
      { name: "Mehmed II the Conqueror", span: "1451–1481", note: "takes Constantinople at 21; studied the classics; patron of arts" },
      { name: "Suleiman the Magnificent", span: "1520–1566", note: "the Lawgiver; artistic zenith; sieges of Vienna" },
      { name: "Selim III", span: "1789–1807", note: "Nizam-i Jedid reforms; deposed" },
    ],
    achievements: ["Mimar Sinan's architecture — Suleymaniye, Selimiye", "Tanzimat legal codes (19th century)", "Gunfoundry and naval engineering of the Mediterranean", "Millet system religious self-government"],
    landmarks: ["Hagia Sophia (converted 1453)", "Topkapi Palace", "Suleymaniye Mosque", "Bursa and Edirne early capitals"],
    conflicts: ["Ottoman–Mamluk war (1516–17)", "Lepanto (1571)", "Long wars with the Habsburgs", "Greek independence war (1821–29)"],
  },
  {
    id: "safavid", name: "Safavid Persia", region: "Middle East", tone: "gold",
    summary: "Iran reborn as a Safavid-Shi'i state — Isfahan's 'half the world', carpet looms, and a Shia identity that still defines Iran two and a half centuries later.",
    population: "c. 7–9 million (estimates vary)",
    eras: [
      { name: "Imperial Safavid", from: 1501, to: 1736, polys: [
        [[26,40],[40,42],[50,40],[60,38],[62,34],[58,28],[50,27],[42,30],[34,34],[28,37]] ]},
    ],
    rulers: [
      { name: "Ismail I", span: "1501–1524", note: "founder; declares Twelver Shi'ism the state religion" },
      { name: "Abbas the Great", span: "1588–1629", note: "Isfahan; gunpowder empire against Ottomans and Uzbeks" },
    ],
    achievements: ["Isfahan: 'half the world' — Naqsh-e Jahan square", "Persian carpet weaving and miniature painting (Behzad)", "Shi'i scholarly networks with Qom and Najaf"],
    landmarks: ["Naqsh-e Jahan Square", "Sheikh Lotfollah Mosque", "Ardabil shrine"],
    conflicts: ["Ottoman–Safavid wars (Chaldiran, 1514)", "Uzbek pressure in Khorasan"],
  },
  {
    id: "mughal", name: "Mughal Empire", region: "South Asia", tone: "gold",
    summary: "From Babur's gardens to the Peacock Throne — Chagatai-Timurid invaders who became emperors of India, ruling some 150 million through art, the mansabdari bureaucracy, and (for a time) religious accommodation.",
    population: "c. 150 million (1700, widely cited); over 100 million under Akbar",
    eras: [
      { name: "Imperial Mughal", from: 1526, to: 1707, polys: [
        [[66,35],[73,37],[79,34],[83,30],[87,28],[91,27],[94,26],[92,22],[87,21],[83,18],[80,14],[77,11],[74,14],[72,19],[69,23],[67,27],[65,31]] ]},
      { name: "Later Mughal", from: 1707, to: 1857, polys: [
        [[68,32],[74,33],[80,30],[85,27],[90,26],[92,23],[88,21],[83,19],[78,17],[74,20],[70,25]] ]},
    ],
    rulers: [
      { name: "Babur", span: "1526–1530", note: "Timurid; Baburnama memoirs; Panipat" },
      { name: "Akbar", span: "1556–1605", note: "sulh-i kul (universal peace); jagirdari system; Din-i Ilahi experiment" },
      { name: "Shah Jahan", span: "1628–1658", note: "Taj Mahal; Peacock Throne" },
      { name: "Aurangzeb", span: "1658–1707", note: "orthodoxy; maximal extent; Deccan exhaustion" },
    ],
    achievements: ["Taj Mahal and Mughal garden design", "Mansabdari administration and land revenue (Todar Mal)", "Mughal miniature painting; the Akbarnama", "Rekhta (early Urdu) literary emergence"],
    landmarks: ["Taj Mahal", "Red Fort, Delhi", "Fatehpur Sikri", "Shalimar Gardens, Lahore"],
    conflicts: ["First Battle of Panipat (1526)", "Maratha wars under Aurangzeb", "Nader Shah's sack of Delhi (1739)"],
  },

  // ───────────────────────── AFRICA ─────────────────────────
  {
    id: "aksum", name: "Aksum", region: "Africa", tone: "gold",
    summary: "Red Sea empire and the first African kingdom to mint coinage — obelisk city, Christian before most of Europe (330), and the legend of the Queen of Sheba's son.",
    population: "estimates vary widely",
    eras: [
      { name: "Imperial Aksum", from: 100, to: 700, polys: [
        [[33,18],[38,18],[42,14],[43,11],[40,8],[36,9],[33,13]],
        [[43,16],[48,15],[48,13],[44,13]] ]},
      { name: "Zagwe & Solomonic era", from: 900, to: 1270, polys: [
        [[33,18],[38,18],[41,14],[40,10],[37,9],[34,12],[33,15]] ]},
    ],
    rulers: [
      { name: "Ezana", span: "c. 330–360", note: "adopts Christianity; rock inscriptions" },
      { name: "Kaleb", span: "c. 511–542", note: "siege of Marib; campaign in Yemen" },
      { name: "Lalibela", span: "c. 1200", note: "rock-hewn church city" },
    ],
    achievements: ["Aksumite script and coinage", "Great stelae — including a 33-metre fallen obelisk", "Rock-hewn churches of Lalibela"],
    landmarks: ["Great Obelisk stele of Aksum", "Rock-hewn churches of Lalibela", "Royal tombs of the Aksum necropolis"],
    conflicts: ["Himyarite (Yemen) war", "Islamic expansion cuts Red Sea trade (7th c.)"],
  },
  {
    id: "mali", name: "Mali Empire", region: "Africa", tone: "gold",
    summary: "The gold-sand-salt empire — Sundiata's epic, Mansa Musa's hajj that crashed Cairo's gold market, and Timbuktu's manuscript schools in the 14th–15th centuries.",
    population: "estimates vary widely (c. 2–4 million sometimes cited)",
    eras: [
      { name: "Imperial Mali", from: 1235, to: 1556, polys: [
        [[-14,13],[-8,16],[-2,17],[0,15],[-4,11],[-10,10.5],[-13,11.5]],
        [[-12,16],[-6,19],[-2,19],[2,18],[2,16],[-4,14],[-10,14]] ]},
    ],
    rulers: [
      { name: "Sundiata Keita", span: "c. 1235–1255", note: "Epic of Sundiata; founding of the Manding empire" },
      { name: "Mansa Musa", span: "1312–1337", note: "the hajj; patron of Timbuktu's mosques and scholars" },
    ],
    achievements: ["Timbuktu manuscript culture and Sankore scholars", "Great Mosque of Djenné — mud-brick tradition", "Oral epic as constitutional archive (griot tradition)"],
    landmarks: ["Djinguereber Mosque, Timbuktu", "Great Mosque of Djenné", "Kangaba ruins (early capital region)"],
    conflicts: ["Songhai secession under Sonni Ali (1460s)", "Tuareg pressure and the Fulani jihads (18th c.)"],
  },
  {
    id: "songhai", name: "Songhai Empire", region: "Africa", tone: "gold",
    summary: "The greatest of the Sahelian states — Askia Muhammad's centralized administration from Timbuktu to the Aïr mountains, and a jurisprudence that made Gao a scholarly capital.",
    population: "estimates vary widely (c. 3–5 million sometimes cited)",
    eras: [
      { name: "Songhai empire", from: 1464, to: 1591, polys: [
        [[-12,14],[-8,17],[-2,19],[2,19],[4,17],[0,14],[-6,12],[-11,12]] ]},
    ],
    rulers: [
      { name: "Sonni Ali", span: "1464–1492", note: "conquers Timbuktu and Djenné; controversial religious patronage" },
      { name: "Askia Muhammad", span: "1493–1528", note: "pilgrimage to Mecca; provincial administration; Timbuktu law" },
      { name: "Askia Ishaq I", span: "1588–1591", note: "last great king; falls at Tondibi" },
    ],
    achievements: ["Provincial administration with governors", "Timbuktu as center of Islamic law and astronomy", "Sudanic architectural traditions"],
    landmarks: ["Gao palace mounds", "Djenné (under Songhai rule)"],
    conflicts: ["Moroccan invasion and the battle of Tondibi (1591) — gunpowder ends the empire"],
  },

  // ───────────────────────── AMERICAS ─────────────────────────
  {
    id: "olmec", name: "Olmec", region: "Americas", tone: "teal",
    summary: "The 'mother culture' of Mesoamerica — colossal heads in the Gulf swamp, possibly the earliest writing and calendar, and jade veneration that every later civilization inherited.",
    population: "heartland estimates vary widely (c. 50,000 sometimes cited)",
    eras: [
      { name: "Formative Olmec", from: -1500, to: -400, polys: [
        [[-96,18],[-94,18.5],[-92,17.8],[-93,16.5],[-96,16.5]] ]},
    ],
    rulers: [
      { name: "'Lords of La Venta'", span: "c. 900 BCE", note: "colossal heads traditionally identified as portrait rulers" },
    ],
    achievements: ["Colossal basalt heads (up to 3 m and 20+ tons)", "Possibly earliest Mesoamerican writing and Long Count usage", "Rubber processing and highland latex trade"],
    landmarks: ["La Venta Great Mound", "San Lorenzo colossal heads", "Tres Zapotes Altar"],
    conflicts: ["Decline amid environmental shifts and internal transformation (c. 400 BCE)"],
  },
  {
    id: "maya", name: "Classic Maya", region: "Americas", tone: "teal",
    summary: "City-states of jade and calendar — priests who mapped Venus and counted 144,000 years, kings with dynastic stelas, and no single empire: a civilization at its height without unified rule.",
    population: "estimates vary widely (c. 2–9 million sometimes cited)",
    eras: [
      { name: "Preclassic villages", from: -1000, to: 250, polys: [
        [[-93,18],[-90,19.5],[-88,21],[-86,19],[-86,16],[-88,14],[-91,14.5],[-93,16]] ]},
      { name: "Classic city-states", from: 250, to: 900, polys: [
        [[-93,18],[-90,19.5],[-88,21],[-86,19],[-86,16],[-88,14],[-91,14.5],[-93,16]] ]},
      { name: "Postclassic polities", from: 900, to: 1520, polys: [
        [[-91,20],[-88,21.3],[-87,20],[-88,18],[-91,18]],
        [[-90,16],[-88,16.5],[-87,15],[-89,14.5]] ]},
    ],
    rulers: [
      { name: "K'inich Janaab Pakal", span: "615–683", note: "of Palenque; Temple of the Inscriptions and its tomb" },
      { name: "Yax K'uk' Mo'", span: "426–437", note: "founder of the Copán dynasty" },
      { name: "Lady K'abal K'awiil", span: "8th c.", note: "of Palenque; mother of Pakal, depicted in dynastic reliefs" },
    ],
    achievements: ["Full writing system — the only fully developed Mesoamerican script", "Zero concept and Long Count calendar; Venus tables", "Corbel-vault temple architecture; painted codices (four survive)"],
    landmarks: ["Tikal Temples I & II", "Palenque", "Copán", "Chichén Itzá (Postclassic)"],
    conflicts: ["Tikal–Calakmul superpower wars", "Classic collapse: drought and dynastic crisis (c. 800–950)"],
  },
  {
    id: "aztec", name: "Aztec Triple Alliance", region: "Americas", tone: "teal",
    summary: "Tenochtitlan's empire of tribute — an island city of causeways and chinampas, a double temple atop the great pyramid, and an alliance that ruled millions through awe and obligation.",
    population: "estimates vary widely (valley c. 1.5 million cited); tribute states: several million",
    eras: [
      { name: "Triple Alliance", from: 1428, to: 1521, polys: [
        [[-100,20],[-98,21],[-97,19.5],[-96,18.5],[-98,17],[-100,17.5],[-101,19]] ]},
    ],
    rulers: [
      { name: "Itzcóatl", span: "1428–1440", note: "forms the Triple Alliance; administrative reforms" },
      { name: "Moctezuma II", span: "1502–1520", note: "confronts the Spanish; falls from power" },
      { name: "Cuauhtémoc", span: "1520–1521", note: "last tlatoani; captured and executed" },
    ],
    achievements: ["Chinampa intensive agriculture", "Tenochtitlan aqueducts and causeways", "Codex pictographic records; the sun stone (calendar monolith)"],
    landmarks: ["Templo Mayor (double pyramid)", "Sacred Precinct of Tenochtitlan", "Chapultepec palace and gardens"],
    conflicts: ["Flower wars (xochiyaoyotl)", "Spanish siege and smallpox epidemic (1521)"],
  },
  {
    id: "inca", name: "Inca Empire", region: "Americas", tone: "teal",
    summary: "Tawantinsuyu — the four quarters: tens of thousands of kilometres of road from Colombia to Chile, a census empire without writing, and masonry so precise a blade cannot pass between stones.",
    population: "estimates vary widely (c. 10–16 million sometimes cited)",
    eras: [
      { name: "Tawantinsuyu", from: 1438, to: 1533, polys: [
        [[-81,-5],[-79.5,-2.5],[-77.5,-1],[-75.5,-1],[-74,-3],[-72,-6],[-70,-14],[-70,-20],[-70.5,-27],[-71.5,-33],[-73,-36],[-74,-33],[-72.5,-27],[-71.5,-20],[-71,-14],[-72,-9],[-73.5,-5],[-76,-2.5],[-79,-4]] ]},
    ],
    rulers: [
      { name: "Pachacuti", span: "1438–1471", note: "conqueror-reformer; Cusco re-planned; Chimor absorbed" },
      { name: "Huayna Capac", span: "1493–1525", note: "empire at maximum; succession crisis begins" },
      { name: "Atahualpa", span: "1532–1533", note: "captured at Cajamarca; executed" },
      { name: "Túpac Amaru", span: "1536–1572", note: "Vilcabamba resistance; the Neo-Inca state falls" },
    ],
    achievements: ["Qhapaq Ñan road system (30,000+ km)", "Quipu record-keeping", "Andean terrace agriculture and freeze-drying (chuño)", "Ashlar masonry: Sacsayhuamán, Ollantaytambo"],
    landmarks: ["Machu Picchu (royal estate)", "Sacsayhuamán", "Moray terraces"],
    conflicts: ["Inca civil war: Huáscar vs Atahualpa (1529–32)", "Spanish conquest and epidemics (1532–72)"],
  },
  {
    id: "qing", name: "Qing Dynasty", region: "East Asia", tone: "gold",
    summary: "The last imperial dynasty — Manchu conquerors who presided over the largest extent of China ever, and over the crises that would end empire itself.",
    population: "c. 430 million at mid-19th-century peak (estimates vary)",
    eras: [
      { name: "Imperial Qing", from: 1644, to: 1912, polys: [
        [[74,39],[80,45],[92,49],[105,50],[118,51],[127,50],[131,46],[130,42],[124,40],[121,37],[121,31],[120,27],[116,23],[111,21],[108,21],[106,23],[104,22],[100,21.5],[98,24],[98,28],[92,28],[85,28],[80,31],[76,35],[74,37]] ]},
    ],
    rulers: [
      { name: "Kangxi", span: "1661–1722", note: "longest reign; Jesuit astronomers at court" },
      { name: "Qianlong", span: "1735–1796", note: "empire at maximum extent; abdicated in 1796 by his own vow" },
      { name: "Cixi", span: "1861–1908", note: "de facto ruler through the crisis decades" },
    ],
    achievements: ["Encyclopaedia and library compilation (Siku Quanshu)", "Territorial integration of Inner Asia", "Gunpowder empire before industrialization"],
    landmarks: ["Forbidden City, Beijing", "Old Summer Palace (destroyed 1860)", "Jehol summer palaces"],
    conflicts: ["Opium Wars (1839–42, 1856–60)", "Taiping Rebellion (1850–64)", "Abdication (1912)"],
  },
];