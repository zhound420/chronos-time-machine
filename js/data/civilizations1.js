// Civilizations, part 1: Near East, Egypt, Aegean, Mediterranean, Europe.
// Territorial polygons are [lon, lat] rings — coarse scholarly approximations of
// scholarly estimates; pre-modern frontiers were never fixed lines.
// Tones map to the palette in core/territory.js: gold | amber | bronze | steel | teal

export const CIVS1 = [
  // ───────────────────────── EGYPT & NUBIA ─────────────────────────
  {
    id: "egypt", name: "Ancient Egypt", region: "Egypt & Nubia", tone: "gold",
    summary: "Three thousand years of pharaohs along the Nile — the longest-lived cultural tradition in history, from the Old Kingdom pyramids to the temples of Nubia.",
    population: "c. 2.5–3 million (Old Kingdom estimates); ~8 million at Roman-era peak",
    eras: [
      { name: "Old Kingdom", from: -2680, to: -2181, polys: [
        [[29.9,31.2],[31.0,31.5],[32.3,31.0],[32.2,29.0],[32.6,27.0],[32.9,24.5],[31.6,22.0],[30.7,22.3],[31.3,25.0],[31.0,28.0],[30.3,30.5]] ]},
      { name: "Middle Kingdom", from: -2055, to: -1650, polys: [
        [[29.9,31.2],[31.0,31.5],[32.3,31.0],[32.3,28.5],[32.8,26.0],[33.0,22.5],[32.0,21.5],[30.6,22.3],[31.2,25.0],[30.9,28.0],[30.2,30.5]] ]},
      { name: "New Kingdom", from: -1550, to: -1069, polys: [
        [[29.9,31.2],[31.0,31.5],[32.3,31.0],[32.4,28.5],[32.9,25.5],[33.8,22.0],[35.0,18.5],[34.0,17.8],[32.5,19.5],[31.5,20.8],[30.7,22.3],[31.2,25.0],[30.9,28.0],[30.2,30.5]],
        [[34.2,31.3],[35.5,33.0],[36.3,34.7],[36.5,36.0],[38.0,36.5],[38.5,34.5],[37.5,32.5],[35.5,30.8],[34.4,30.0]] ]},
    ],
    rulers: [
      { name: "Narmer / Menes", span: "c. 3100 BCE", note: "traditionally unifies Upper and Lower Egypt" },
      { name: "Djoser", span: "c. 2670 BCE", note: "Step Pyramid of Saqqara, designed by Imhotep" },
      { name: "Khufu", span: "c. 2560 BCE", note: "Great Pyramid of Giza" },
      { name: "Hatshepsut", span: "c. 1473 BCE", note: "pharaoh, expedition to Punt, mortuary temple at Deir el-Bahari" },
      { name: "Ramses II", span: "1279–1213 BCE", note: "Kadesh campaign, first written peace treaty" },
    ],
    achievements: ["Hieroglyphic writing and 22-month calendar", "Pyramid construction and 3D surgery (Edwin Smith papyrus)", "Decimal-metric land surveying re-established after Nile floods"],
    landmarks: ["Great Pyramid of Giza", "Karnak temple complex", "Valley of the Kings", "Abu Simbel"],
    conflicts: ["First Cataract campaigns into Nubia", "Hyksis rule (c. 1650 BCE)", "Sea Peoples crisis under Ramses III (c. 1177 BCE)"],
  },

  // ───────────────────────── MESOPOTAMIA ─────────────────────────
  {
    id: "sumer", name: "Sumer", region: "Near East", tone: "amber",
    summary: "The world's first urban civilization in the land between the rivers — cities, temples, cuneiform, and the wheel, invented between the Tigris and Euphrates.",
    population: "c. 675,000 (c. 2400 BCE estimate)",
    eras: [
      { name: "Early Dynastic & Uruk period", from: -3000, to: -2004, polys: [
        [[44,33],[46.5,32.5],[48,31.5],[47,29.8],[44.5,29.5],[43,31],[43.2,32.5]] ]},
    ],
    rulers: [
      { name: "Lugalzagesi of Umma", span: "c. 2500 BCE", note: "first known attempt at a Sumerian empire" },
      { name: "Ur-Nammu", span: "c. 2112 BCE", note: "Ziggurat of Ur; oldest known law code" },
    ],
    achievements: ["Cuneiform writing (c. 3200 BCE)", "The wheel and potter's wheel", "Sexagesimal mathematics; 60-minute hour", "The epic of Gilgamesh"],
    landmarks: ["Ziggurat of Ur", "White Temple at Uruk", "Great ziggurats of Eridu and Lagash"],
    conflicts: ["Umma–Uruk wars", "Gutian and Amorite incursions"],
  },
  {
    id: "akkad", name: "Akkadian Empire", region: "Near East", tone: "amber",
    summary: "Sargon of Akkad forges the world's first multi-ethnic empire, binding Sumerian city-states under a single Semitic throne.",
    population: "empire-wide estimate: several hundred thousand to a million in core cities",
    eras: [
      { name: "Imperial age", from: -2334, to: -2154, polys: [
        [[35.5,34.5],[37,36],[39.5,37],[43,37.5],[46.5,35.5],[48,32.5],[46,30.5],[43,30],[40,31],[38,33],[36.5,34],[35.2,33.5]] ]},
    ],
    rulers: [
      { name: "Sargon the Great", span: "c. 2334–2279 BCE", note: "unites Sumer and Akkad; 'king of the four quarters'" },
      { name: "Naram-Sin", span: "c. 2254–2218 BCE", note: "first ruler to claim divinity; stele at Louvre" },
    ],
    achievements: ["Akkadian language as diplomacy across the Near East", "Standards of weight and measure", "Imperial provincial administration"],
    landmarks: ["Ishtar gate of Akkad (mentioned, never found)", "Stele of Naram-Sin"],
    conflicts: ["Collapse amid drought (4.2-kiloyear event) and Gutian incursions"],
  },
  {
    id: "babylon", name: "Babylon", region: "Near East", tone: "amber",
    summary: "The city that rose and fell like a tide over two millennia — Hammurabi's law, Nebuchadnezzar's gardens, and the astronomy that would shape both Greece and Islam.",
    population: "c. 200,000 (c. 575 BCE, among the largest cities on earth)",
    eras: [
      { name: "Old Babylonian Empire", from: -1894, to: -1595, polys: [
        [[37.5,35.5],[40,36.5],[43.5,36],[46,34],[47,32],[46,30.5],[43,30],[40,31],[38,33],[37,34.5]] ]},
      { name: "Neo-Babylonian Empire", from: -626, to: -539, polys: [
        [[34.5,36],[37.5,37.5],[41.5,38],[45.5,36.5],[48,34],[48,31],[45.5,29.5],[41.5,30],[38,31.5],[35.5,32],[34,34],[33.8,35.5]] ]},
    ],
    rulers: [
      { name: "Hammurabi", span: "1792–1750 BCE", note: "Code of Hammurabi; 'king of justice'" },
      { name: "Nebuchadnezzar II", span: "605–562 BCE", note: "Ishtar Gate, Hanging Gardens, defeat of Judah" },
      { name: "Nabonidus", span: "556–539 BCE", note: "archaeological astronomer-king; last Babylonian monarch" },
    ],
    achievements: ["Codified law (Code of Hammurabi)", "Base-60 mathematics and astronomy — the zodiac, 12/60 divisions", "Marduk cosmogony (Enuma Elish)"],
    landmarks: ["Ishtar Gate and Processional Way", "Etemenanki ziggurat (Tower of Babel?)", "Hanging Gardens (listed among the Seven Wonders)"],
    conflicts: ["Old Babylonian wars with Elam — the Code stele carried off to Susa", "Neo-Babylonian conquest of Judah (586 BCE)"],
  },
  {
    id: "assyria", name: "Assyria", region: "Near East", tone: "amber",
    summary: "From a modest trading colony of Karum at Nineveh to history's first military empire — with roads, relay stations, deported peoples, and the largest library the world had yet seen.",
    population: "empire c. 20+ million (c. 650 BCE estimate); Nineveh ~150,000",
    eras: [
      { name: "Neo-Assyrian expansion", from: -911, to: -705, polys: [
        [[35.5,37],[39,38],[42.5,37.5],[45,35.5],[44.5,33],[41,31.5],[38,32.5],[36,34],[35,35.5]] ]},
      { name: "Empire at its height", from: -705, to: -612, polys: [
        [[35.5,37],[39,38],[42.5,37.5],[45,35.5],[44.5,33],[41,31.5],[38,32.5],[36,34],[35,35.5]],
        [[34.2,34.5],[36.5,35],[36.5,33],[35.5,31],[34.5,29.5],[33.8,31],[33.8,33]] ]},
    ],
    rulers: [
      { name: "Ashurnasirpal II", span: "883–859 BCE", note: "palace at Nimrud; vast deportations" },
      { name: "Sennacherib", span: "705–681 BCE", note: "aqueduct of Jerwan; destroys Babylon; besieges Jerusalem" },
      { name: "Ashurbanipal", span: "668–627 BCE", note: "library of 30,000 tablets at Nineveh" },
    ],
    achievements: ["Relay postal system (later echoed by Persia)", "Library of Ashurbanipal — preserving Gilgamesh", "Iron weapons at imperial scale; siege engineering"],
    landmarks: ["North Palace of Sennacherib at Nineveh", "Lamassu guardian colossi", "Walled city of Khorsabad (Dur-Sharrukin)"],
    conflicts: ["Wars with Babylonia and Elam", "Campaigns against Israel and Judah (722 BCE fall of Samaria)", "Fall of Nineveh to Medes and Babylonians (612 BCE)"],
  },

  // ───────────────────────── ANATOLIA & LEVANT ─────────────────────────
  {
    id: "hittites", name: "Hittite Empire", region: "Near East", tone: "bronze",
    summary: "The forgotten Anatolian great power — masters of iron-working, chariot warfare, and treaty diplomacy, who faced Egypt near-stalemate at Kadesh.",
    population: "Anatolia c. 1–1.5 million (estimate); Hattusa ~50,000",
    eras: [
      { name: "Old & Middle Kingdoms", from: -1650, to: -1350, polys: [
        [[27,41],[32,41.8],[37,41.2],[40,39.5],[38.5,37.5],[34,36.8],[30,37],[27,38],[26.5,39.5]] ]},
      { name: "New Kingdom (Empire)", from: -1350, to: -1180, polys: [
        [[26.5,41.2],[33,42],[38,41.5],[41,40],[42,38],[39,36.5],[35,36],[34,34.5],[30,36],[27,37.5],[26,39]] ]},
    ],
    rulers: [
      { name: "Hattusili I", span: "c. 1650 BCE", note: "sacks Babylon" },
      { name: "Suppiluliuma I", span: "c. 1344–1322 BCE", note: "Hittite empire's architect; matches Egypt for Syria" },
      { name: "Muwatalli II / Hattusili III", span: "c. 1290 BCE", note: "Kadesh; the Egyptian-Hittite peace treaty" },
    ],
    achievements: ["Iron working and iron ritual objects", "Earliest known peace treaty (Egypt, 1259 BCE)", "Cuneiform diplomatic correspondence (Amarna letters context)"],
    landmarks: ["Hattusa — lion gate and rock sanctuaries", "Yazılıkaya sanctuary", "Göbekli Tepe context (pre-Hittite Anatolia)"],
    conflicts: ["Hittite–Egyptian war (Kadesh)", "Sea Peoples pressure in the collapse (c. 1180 BCE)"],
  },
  {
    id: "phoenicia", name: "Phoenicia", region: "Near East", tone: "teal",
    summary: "The seafaring merchants of Tyre, Sidon, and Byblos — inventors (or spreaders) of the alphabet who seeded colonies from Cyprus to Cádiz and made Tyrian purple a royal dye.",
    population: "city-state estimates: Tyre ~40–80,000 at peak; colonies across the Mediterranean",
    eras: [
      { name: "City-state flowering", from: -1500, to: -800, polys: [
        [[35.1,32.9],[35.4,33.9],[35.9,34.6],[36.1,35.9],[36.4,34.6],[35.7,33.3],[35.2,32.4]] ]},
      { name: "Colonial network & Carthage", from: -800, to: -320, polys: [
        [[35.1,32.9],[35.4,33.9],[35.9,34.6],[36.1,35.9],[36.4,34.6],[35.7,33.3],[35.2,32.4]],
        [[32.4,35.2],[34.6,35.6],[33.9,34.9],[32.4,34.9]] ]},
    ],
    rulers: [
      { name: "Hiram of Tyre", span: "c. 969–936 BCE", note: "ally of Solomon and David; ships of Tarshish" },
      { name: "Pygmalion of Tyre", span: "c. 832–785 BCE", note: "founder-legend of Carthage" },
    ],
    achievements: ["Alphabetic script — ancestor of Greek, Latin, Arabic", "Tyrian purple dye industry", "Mediterranean colonization and navigation", "Spread of the concept of the coin (with Lydia context)"],
    landmarks: ["Temple of Melqart at Tyre", "Byblos — papyrus port", "Carthage (founded as colony, 814 BCE)"],
    conflicts: ["Assyrian tribute demands", "Rise of Carthage beyond Tyre's control", "Alexander's siege of Tyre (332 BCE)"],
  },

  // ───────────────────────── GREECE ─────────────────────────
  {
    id: "greece", name: "Hellenic Greece", region: "Europe", tone: "bronze",
    summary: "The age of the polis — hoplite warfare, democracy at Athens, philosophy at every symposium, and colonies ringing the Aegean, Asia Minor, and the western sea.",
    population: "Attica ~300,000 (incl. slaves, 431 BCE); Aegean world several million",
    eras: [
      { name: "Archaic expansion", from: -750, to: -480, polys: [
        [[19.5,41.5],[23,41.2],[26,41],[28,40.8],[30,39.5],[32,38.5],[30,37],[27,36.8],[26,38.5],[24,40.5],[23,36.4],[21,36.6],[20,38.5],[19,40.5]],
        [[12.2,38.1],[15.6,38.3],[15.2,36.7],[12.5,37.6]],
        [[23,35.4],[26.5,35.7],[26,34.9],[23.5,34.9]] ]},
      { name: "Classical age", from: -480, to: -338, polys: [
        [[19.5,41.5],[23,41.2],[26,41],[28,40.8],[30,39.5],[32,38.5],[30,37],[27,36.8],[26,38.5],[24,40.5],[23,36.4],[21,36.6],[20,38.5],[19,40.5]],
        [[12.2,38.1],[15.6,38.3],[15.2,36.7],[12.5,37.6]],
        [[23,35.4],[26.5,35.7],[26,34.9],[23.5,34.9]] ]},
      { name: "League of Corinth era", from: -338, to: -146, polys: [
        [[19.5,41.5],[23,41.2],[26,41],[28,40.8],[30,39.5],[28,38],[26,38.5],[24,40.5],[23,36.4],[21,36.6],[20,38.5],[19,40.5]] ]},
    ],
    rulers: [
      { name: "Solon", span: "c. 594 BCE", note: "Athenian reforms; debts cancelled" },
      { name: "Cleisthenes", span: "508/7 BCE", note: "founder of Athenian democracy" },
      { name: "Pericles", span: "461–429 BCE", note: "Age of Pericles; Parthenon program" },
      { name: "Philip II of Macedon", span: "359–336 BCE", note: "ends Greek independence at Chaeronea" },
    ],
    achievements: ["Democracy and trial by jury", "Philosophy: Socrates, Plato, Aristotle", "History writing: Herodotus and Thucydides", "Drama: Aeschylus, Sophocles, Euripides; comedy by Aristophanes", "Hippocratic medicine; Euclidean geometry (in the Hellenistic world)"],
    landmarks: ["Parthenon and Acropolis", "Sanctuary at Delphi", "Oracle of Zeus at Dodona"],
    conflicts: ["Persian Wars (Marathon, Salamis, Plataea)", "Peloponnesian War (431–404 BCE)", "Sacred Wars against Amphictyonic powers"],
  },
  {
    id: "macedon", name: "Macedon & Alexander's Empire", region: "Europe", tone: "bronze",
    summary: "From the pine-clad highlands of Pella, Philip and Alexander forged an empire from Greece to the Indus — in thirteen years, changing the map of three continents.",
    population: "empire estimate: ~30 million subjects (various scholarly guesses)",
    eras: [
      { name: "Hegemony of Philip II", from: -359, to: -336, polys: [
        [[19,42],[26,42.4],[28.5,41.5],[26,40],[24,40.5],[23,36.4],[21,36.6],[20,38.5],[19,40.5]],
        [[26,41],[33,41.8],[38,41],[40,39.5],[37,37.5],[31,37],[27,37.5],[26,39]] ]},
      { name: "Conquests of Alexander", from: -336, to: -323, polys: [
        [[19,42],[26,42.4],[28.5,41.5],[26,40],[24,40.5],[23,36.4],[21,36.6],[20,38.5],[19,40.5]],
        [[26,41],[33,41.8],[40,41],[44,39.5],[42,37],[37,36],[31,36.5],[27,37.5],[26,39]],
        [[34,36.5],[36.5,36],[37.5,34],[36,31],[34.5,29],[33,30],[33,33],[33.5,35]],
        [[29.9,31.3],[34.2,31.3],[33.2,24],[31.5,22],[30.5,24],[30.2,28]],
        [[44,40],[52,42],[60,41],[68,39],[73,36],[73,31],[70,27],[62,25],[55,25],[48,28],[44,31],[42,35],[43,38]],
        [[60,42],[70,44],[78,42],[80,38],[74,36],[66,37],[60,39]] ]},
    ],
    rulers: [
      { name: "Philip II", span: "359–336 BCE", note: "Macedonian phalanx; League of Corinth" },
      { name: "Alexander the Great", span: "336–323 BCE", note: "Gaugamela, Persepolis, the Hydaspes; dies at Babylon aged 32" },
    ],
    achievements: ["Hellenistic culture: Koine Greek as world language", "Alexandria library tradition; Museion", "Trade links from Mediterranean to India; Greed-Bactrian fusion"],
    landmarks: ["Pella (Macedonian capital)", "Petra-style necropolis at Aigai", "Alexandria ad Nile (founded 331 BCE)"],
    conflicts: ["Persian Wars reversed (Granicus, Issus, Gaugamela)", "Sutlly campaign against Porus (326 BCE)", "Successor wars after 323 BCE"],
  },
  {
    id: "ptolemaic", name: "Ptolemaic Egypt", region: "Egypt & Nubia", tone: "teal",
    summary: "Alexander's general turned pharaoh: a Greek-Macedonian dynasty that made Alexandria the intellectual capital of the ancient world and ran Egypt as the granary of the Mediterranean.",
    population: "Egypt c. 4–7 million (estimates vary widely); Alexandria ~300–500,000",
    eras: [
      { name: "Early Ptolemaic kingdom", from: -305, to: -145, polys: [
        [[29.9,31.3],[34.2,31.3],[33.5,24],[31.5,21.8],[30.5,24],[30.2,28]],
        [[20,32.8],[23.5,32.7],[23,31],[20,31.2]],
        [[32.3,35.2],[34.6,35.6],[33.9,34.9],[32.4,34.9]] ]},
      { name: "Decline", from: -145, to: -30, polys: [
        [[29.9,31.3],[34.2,31.3],[33.5,24],[31.5,21.8],[30.5,24],[30.2,28]] ]},
    ],
    rulers: [
      { name: "Ptolemy I Soter", span: "305–283 BCE", note: "general turned pharaoh; begins the Library" },
      { name: "Ptolemy II Philadelphus", span: "283–246 BCE", note: "lighthouse of Pharos; Serapeum" },
      { name: "Cleopatra VII", span: "51–30 BCE", note: "last pharaoh; Caesar and Antony alliances" },
    ],
    achievements: ["Library and Mouseion of Alexandria — ~400,000 scrolls (estimate)", "Euclid's Elements compiled in Alexandria", "Eratosthenes measures Earth's circumference (c. 240 BCE)", "Hero of Alexandria's steam engine (aeolipile)"],
    landmarks: ["Lighthouse (Pharos) — Wonder of the world", "Library of Alexandria", "Serapeum"],
    conflicts: ["Wars of the Diadochi", "Syrian Wars with the Seleucids", "Loss of Coele-Syria after Panium (200 BCE)"],
  },
  {
    id: "seleucid", name: "Seleucid Empire", region: "Near East", tone: "amber",
    summary: "The largest of Alexander's successor states — from Anatolia to the mountains of Gandhara, a Hellenistic super-state that slowly contracted toward Mesopotamia.",
    population: "core estimate: several million; Seleucid-era Mesopotamia among densest on earth",
    eras: [
      { name: "Maximal extent", from: -305, to: -200, polys: [
        [[27,40],[33,41.5],[40,41],[47,40],[55,41],[63,39],[70,37],[73,34],[71,29],[64,27],[56,26],[49,28],[44,31],[40,34],[36,36],[31,37],[27,38.5]] ]},
      { name: "Contracted kingdom", from: -190, to: -63, polys: [
        [[30,37],[36,38.5],[41,38],[46,37],[50,35],[48,32],[45,30],[41,31],[37,33],[33,35],[30,36]] ]},
    ],
    rulers: [
      { name: "Seleucus I Nicator", span: "305–281 BCE", note: "founder; named dozens of cities Seleucia and Antioch across Asia" },
      { name: "Antiochus III the Great", span: "223–187 BCE", note: "eastern reconquest; defeated at Thermopylae and Magnesia" },
    ],
    achievements: ["Hellenistic urbanism — Antioch, Seleucia on the Tigris", "Selucid astronomy (Alchindas? Naburian temple records)", "Religious pluralism policy toward temples"],
    landmarks: ["Antioch on the Orontes", "Seleucia on the Tigris", "Tower of the Winds (context)"],
    conflicts: ["Syrian Wars with Ptolemaic Egypt", "War with Rome — Magnesia (190 BCE)", "Maccabean Revolt in Judaea (167 BCE), Parthian secession"],
  },

  // ───────────────────────── IRAN ─────────────────────────
  {
    id: "achaemenid", name: "Achaemenid Persia", region: "Near East", tone: "amber",
    summary: "The first true world empire — from Thrace to the Indus, ruled by 'King of Kings' who tolerated local gods, languages, and laws. Darius's road from Sardis to Susa moved information faster than anything before the telegraph.",
    population: "c. 30–50 million (widely cited estimate; contested)",
    eras: [
      { name: "Imperial maximum", from: -550, to: -400, polys: [
        [[26,41],[32,42],[38,41],[44,39.5],[44,37],[38,36.5],[32,36.5],[27,37],[26,38.5]],
        [[34.2,33.5],[36.5,36],[37,34],[35.5,31],[34.2,29.5],[33,31],[33.5,32.5]],
        [[29.9,31.3],[34.2,31.3],[33.2,24],[31.5,22],[30.5,24],[30.2,28]],
        [[44,40],[52,42],[60,41],[68,39],[73,36],[73,31],[70,27],[62,25],[55,25],[48,28],[44,31],[42,35],[43,38]],
        [[60,42],[70,44],[78,42],[80,38],[74,36],[66,37],[60,39]],
        [[19,42],[28,42.5],[29,40.5],[24,39.5],[20,40.5]] ]},
      { name: "Later empire", from: -400, to: -330, polys: [
        [[26,41],[32,42],[38,41],[44,39.5],[44,37],[38,36.5],[32,36.5],[27,37],[26,38.5]],
        [[34.2,33.5],[36.5,36],[37,34],[35.5,31],[34.2,29.5],[33,31],[33.5,32.5]],
        [[29.9,31.3],[34.2,31.3],[33.2,24],[31.5,22],[30.5,24],[30.2,28]],
        [[44,40],[52,42],[60,41],[68,39],[73,36],[73,31],[70,27],[62,25],[55,25],[48,28],[44,31],[42,35],[43,38]],
        [[60,42],[70,44],[78,42],[80,38],[74,36],[66,37],[60,39]] ]},
    ],
    rulers: [
      { name: "Cyrus the Great", span: "550–530 BCE", note: "founder; Cylinder of Cyrus; liberator of the Jewish exiles" },
      { name: "Darius I", span: "522–486 BCE", note: "Behistun inscription; satrapies; Royal Road" },
      { name: "Xerxes I", span: "486–465 BCE", note: "Greek campaigns; Persepolis fortifications" },
      { name: "Artaxerxes II", span: "404–358 BCE", note: "decline after revolts; 'Peace of Antalcidas'" },
    ],
    achievements: ["Satrapal administration with royal tolerance of local cults", "Royal Road + postal relay system", "Persepolitan architecture; Persepolis fortification tablets", "Zoroastrian cosmology (dating debated; influence certain)"],
    landmarks: ["Persepolis (Apadana, Gate of All Nations)", "Behistun inscription", "Pasargadae tomb of Cyrus", "Naqsh-e Rustam rock tombs"],
    conflicts: ["Greco-Persian Wars", "Ionian Revolt", "Egyptian revolts under Artaxerxes III"],
  },
  {
    id: "parthia", name: "Parthia", region: "Near East", tone: "amber",
    summary: "The horse-archers of the steppe who became Rome's eastern mirror — a feudal monarchy of noble houses that contested Mesopotamia for four centuries and never lost.",
    population: "core estimate: several million (sparse data)",
    eras: [
      { name: "Arsacid kingdom", from: -247, to: 224, polys: [
        [[26,36],[33,38],[40,39],[48,39],[56,39],[62,37],[66,34],[62,29],[55,26],[48,27],[42,30],[36,32],[30,34],[26,35]] ]},
    ],
    rulers: [
      { name: "Mithradates I", span: "171–138 BCE", note: "conquers Mesopotamia and western Iran" },
      { name: "Mithradates II", span: "123–88 BCE", note: "'King of Kings'; Roman embassy of 93 BCE" },
    ],
    achievements: ["Cataphract heavy cavalry", "Silk Road intermediary wealth — Nisa and Hatra", "Coins mixing Greek and Iranian iconography"],
    landmarks: ["Nisa (Parthian necropolis)", "Hatra — UNESCO desert city", "Assyrian-heritage bridges over the Tigris"],
    conflicts: ["Roman–Parthian wars (Crassus defeated at Carrhae, 53 BCE)", "Dynastic feuds with Sasanian house"],
  },
  {
    id: "sassanid", name: "Sasanian Persia", region: "Near East", tone: "amber",
    summary: "Iran's last pre-Islamic empire — a Zoroastrian establishment rivaling Byzantium in wealth and bureaucracy, exhausting itself in a final war that paved the way for Islam.",
    population: "c. 20+ million (estimate); Ctesiphon among world's largest cities",
    eras: [
      { name: "Imperial height", from: 224, to: 628, polys: [
        [[26,38],[35,41],[44,42],[54,41],[62,40],[68,38],[72,35],[68,30],[60,26],[52,25],[45,28],[38,31],[32,34],[27,36]],
        [[30,31.3],[36,36],[38,33],[36,29],[34,27],[32,28],[30,29]],
        [[26,41],[33,42],[38,41],[36,39],[30,39],[26,40]] ]},
      { name: "Conquest & collapse", from: 628, to: 651, polys: [
        [[26,38],[35,41],[44,42],[54,41],[62,40],[68,38],[72,35],[68,30],[60,26],[52,25],[45,28],[38,31],[32,34],[27,36]] ]},
    ],
    rulers: [
      { name: "Shapur I", span: "240–270 CE", note: "captures Roman Emperor Valerian; Naqsh-e Rustam reliefs" },
      { name: "Khusrau I Anushirvan", span: "531–579 CE", note: "lawgiver-king; Nisibis academy; gold coins copied worldwide" },
      { name: "Khusrau II", span: "590–628 CE", note: "conquers Egypt and Jerusalem; then deposed and murdered" },
    ],
    achievements: ["University of Jundishapur — Greek-Ayurvedic medicine", "Pahlavi legal and administrative tradition", "Silver anchus? (silver vessel culture); Silk-weaving monopoly"],
    landmarks: ["Tagh-e Kasra (Ctesiphon arch palace)", "Naqsh-e Rustam rock reliefs", "Bishapur murals", "Fire temples of Arrajan"],
    conflicts: ["Roman–Persian wars (four centuries)", "Sasanian–Byzantine War of 602–628", "Arab-Muslim conquest after Nahavand (642)"],
  },

  // ───────────────────────── ROME ─────────────────────────
  {
    id: "rome", name: "Rome", region: "Europe", tone: "bronze",
    summary: "From a marsh-village on the Tiber to the largest empire the world had seen — a million people within its walls, roads from Hadrian's Wall to the Euphrates, law, concrete, and Latin for eternity.",
    population: "City: ~1 million (2nd c. CE, likely ancient high-end); Empire: c. 60–70 million (c. 150 CE)",
    eras: [
      { name: "Early Republic", from: -509, to: -264, polys: [
        [[7,44.2],[12,44.2],[13.8,43.4],[14.2,42.3],[16.2,41.8],[18.5,40.1],[17,39],[16.1,37.9],[15.6,38.3],[15,40],[13,41.4],[11,42.9],[8.5,44.2]] ]},
      { name: "Republic overseas", from: -264, to: -146, polys: [
        [[7,44.2],[12,44.2],[13.8,43.4],[14.2,42.3],[16.2,41.8],[18.5,40.1],[17,39],[16.1,37.9],[15.6,38.3],[15,40],[13,41.4],[11,42.9],[8.5,44.2]],
        [[12.2,38.1],[15.6,38.3],[15.2,36.7],[12.5,37.6]],
        [[8.1,41.3],[9.8,41.3],[9.6,39.1],[8.3,38.9],[8.2,40.6]],
        [[-9.5,37],[-6.5,36],[-4,36.7],[-1,37.5],[0,39.5],[-0.5,41],[-3,41.2],[-6,39.5],[-8.8,38.3]] ]},
      { name: "Late Republic & Augustan age", from: -146, to: -27, polys: [
        [[7,44.2],[12,44.2],[13.8,43.4],[14.2,42.3],[16.2,41.8],[18.5,40.1],[17,39],[16.1,37.9],[15.6,38.3],[15,40],[13,41.4],[11,42.9],[8.5,44.2]],
        [[12.2,38.1],[15.6,38.3],[15.2,36.7],[12.5,37.6]],
        [[8.1,41.3],[9.8,41.3],[9.6,39.1],[8.3,38.9],[8.2,40.6]],
        [[-9.5,37],[-6.5,36],[-4,36.7],[-1,37.5],[0,39.5],[-0.5,41],[-3,41.2],[-6,39.5],[-8.8,38.3]],
        [[19.5,41.5],[23,41.2],[26,41],[28,40.8],[30,39.5],[28,38],[26,38.5],[24,40.5],[23,36.4],[21,36.6],[20,38.5],[19,40.5]] ]},
      { name: "Early Principate", from: -27, to: 69, polys: [
        [[7,44.2],[12,44.2],[13.8,43.4],[14.2,42.3],[16.2,41.8],[18.5,40.1],[17,39],[16.1,37.9],[15.6,38.3],[15,40],[13,41.4],[11,42.9],[8.5,44.2]],
        [[-9.5,37],[-9,43.5],[-2,43.5],[1,42.8],[3,43.3],[7,43.8],[8,45],[8,47.5],[10.5,47.5],[13,46.8],[10,46],[7,45.9],[4,44.2],[0,41],[-3,39],[-6,37.5]],
        [[13,46],[16,47],[20,46.2],[23,45.8],[26,44.5],[28,44.8],[29,43.5],[28,41.5],[29,41],[33,42],[38,41.5],[41,40.5],[41,38],[38,36.8],[34,36.2],[30,36.4],[27,37.5],[26,39.5],[23,38.5],[23,36.4],[21,36.6],[20,38.5],[19,40],[18,41],[15,43],[13,44.5]],
        [[25,31.5],[34.2,31.5],[34,30],[33,26],[32,22],[31,21.8],[30.4,23],[30,27],[29.5,30],[25,31]],
        [[34.2,31.5],[34.5,33],[35.5,34.5],[36.3,36.2],[37,36.5],[38.5,36.5],[38,34],[37,32],[36,30],[34.8,29.3],[34.2,30]] ]},
      { name: "High Empire", from: 69, to: 235, polys: [
        [[7,44.2],[12,44.2],[13.8,43.4],[14.2,42.3],[16.2,41.8],[18.5,40.1],[17,39],[16.1,37.9],[15.6,38.3],[15,40],[13,41.4],[11,42.9],[8.5,44.2]],
        [[-9.5,37],[-9,43.5],[-2,43.5],[1,42.8],[3,43.3],[7,43.8],[8,45],[8,47.5],[10.5,47.5],[13,46.8],[10,46],[7,45.9],[4,44.2],[0,41],[-3,39],[-6,37.5]],
        [[13,46],[16,47],[20,46.2],[23,45.8],[26,44.5],[28,44.8],[29,43.5],[28,41.5],[29,41],[33,42],[38,41.5],[41,40.5],[41,38],[38,36.8],[34,36.2],[30,36.4],[27,37.5],[26,39.5],[23,38.5],[23,36.4],[21,36.6],[20,38.5],[19,40],[18,41],[15,43],[13,44.5]],
        [[25,31.5],[34.2,31.5],[34,30],[33,26],[32,22],[31,21.8],[30.4,23],[30,27],[29.5,30],[25,31]],
        [[34.2,31.5],[34.5,33],[35.5,34.5],[36.3,36.2],[37,36.5],[38.5,36.5],[38,34],[37,32],[36,30],[34.8,29.3],[34.2,30]],
        [[-5.5,50.2],[-3,51.3],[1.4,51.4],[1.6,52.8],[0.2,53.5],[-1.2,54.4],[-3,55.8],[-5,55.5],[-4.8,54],[-3.2,53.3],[-4.5,51.8],[-5.8,51]],
        [[-9,35.5],[-5,36.5],[0,36.8],[6,37],[10,37.2],[11.2,34],[9,32],[2,31.5],[-4,33],[-8,34]] ]},
      { name: "Dacian province", from: 106, to: 271, polys: [
        [[21,47.5],[24,48],[27,47.5],[29,45.5],[28,44],[24,44.5],[21,45.5],[20,46.5]] ]},
      { name: "Trajan's Mesopotamian conquest", from: 116, to: 117, polys: [
        [[38,37.5],[42,38],[46,35.5],[47,32.5],[44,31],[40,32],[38,34.5]] ]},
      { name: "Late Empire", from: 235, to: 395, polys: [
        [[7,44.2],[12,44.2],[13.8,43.4],[14.2,42.3],[16.2,41.8],[18.5,40.1],[17,39],[16.1,37.9],[15.6,38.3],[15,40],[13,41.4],[11,42.9],[8.5,44.2]],
        [[-9.5,37],[-9,43.5],[-2,43.5],[1,42.8],[3,43.3],[7,43.8],[8,45],[8,47.5],[10.5,47.5],[13,46.8],[10,46],[7,45.9],[4,44.2],[0,41],[-3,39],[-6,37.5]],
        [[13,46],[16,47],[20,46.2],[23,45.8],[26,44.5],[28,44.8],[29,43.5],[28,41.5],[29,41],[33,42],[38,41.5],[41,40.5],[41,38],[38,36.8],[34,36.2],[30,36.4],[27,37.5],[26,39.5],[23,38.5],[23,36.4],[21,36.6],[20,38.5],[19,40],[18,41],[15,43],[13,44.5]],
        [[25,31.5],[34.2,31.5],[34,30],[33,26],[32,22],[31,21.8],[30.4,23],[30,27],[29.5,30],[25,31]],
        [[34.2,31.5],[34.5,33],[35.5,34.5],[36.3,36.2],[37,36.5],[38.5,36.5],[38,34],[37,32],[36,30],[34.8,29.3],[34.2,30]],
        [[-9,35.5],[-5,36.5],[0,36.8],[6,37],[10,37.2],[11.2,34],[9,32],[2,31.5],[-4,33],[-8,34]],
        [[-5.5,50.2],[-3,51.3],[1.4,51.4],[1.6,52.8],[0.2,53.5],[-1.2,54.4],[-3,55.8],[-5,55.5],[-4.8,54],[-3.2,53.3],[-4.5,51.8],[-5.8,51]] ]},
      { name: "Western collapse", from: 395, to: 476, polys: [
        [[7,44.2],[12,44.2],[13.8,43.4],[14.2,42.3],[16.2,41.8],[18.5,40.1],[17,39],[16.1,37.9],[15.6,38.3],[15,40],[13,41.4],[11,42.9],[8.5,44.2]],
        [[-9,35.5],[-5,36.5],[0,36.8],[6,37],[10,37.2],[11.2,34],[9,32],[2,31.5],[-4,33],[-8,34]],
        [[-9.5,37],[-6.5,36],[-4,36.7],[-1,37.5],[0,39.5],[-0.5,40],[-3,40.5],[-6,39.5],[-8.8,38.3]],
        [[-2,43.5],[-1.2,46],[0,47.5],[2,49],[4,49.5],[6,48],[5,46],[3,44],[0,43.5]] ]},
    ],
    rulers: [
      { name: "Romulus (legendary)", span: "753 BCE", note: "traditional founder" },
      { name: "Julius Caesar", span: "102–44 BCE", note: "Gaul, cross the Rubicon, dictator perpetuo — stabbed in the Curia" },
      { name: "Augustus", span: "27 BCE – 14 CE", note: "first emperor; Pax Romana begins" },
      { name: "Trajan", span: "98–117 CE", note: "empire at maximal extent; Dacia, Mesopotamia" },
      { name: "Marcus Aurelius", span: "161–180 CE", note: "philosopher-emperor; Antonine Wall" },
      { name: "Diocletian", span: "284–305 CE", note: "tetrarchy; reorganizes the empire; abdicates to gardeners" },
      { name: "Constantine I", span: "306–337 CE", note: "Christianity legalized; New Rome at Byzantium" },
      { name: "Romulus Augustulus", span: "475–476 CE", note: "last Western emperor, deposed by Odoacer" },
    ],
    achievements: ["Roman law — foundation of continental legal systems", "Concrete, aqueducts, road network (~80,000 km)", "Julian calendar (46 BCE)", "Latin literature: Virgil, Cicero, Horace; Latin language across three continents"],
    landmarks: ["Colosseum", "Pantheon (world's largest unreinforced dome)", "Roman Forum", "Aqueduct of the Pont du Gard"],
    conflicts: ["Punic Wars (264–146 BCE)", "Social War, civil wars of Caesar and Augustus", "Third-century crisis (235–284)", "Barbarian settlements and the Vandal crossing (429)"],
  },
  {
    id: "carthage", name: "Carthage", region: "Mediterranean", tone: "teal",
    summary: "The Phoenician super-power of the western sea — naval commercial empire, agricultural manuals, and three wars with Rome that ended with the city salted into legend.",
    population: "Africa ~1 million? (estimates); city ~400,000 at peak (contested high-end)",
    eras: [
      { name: "Naval empire", from: -814, to: -241, polys: [
        [[-2,36.5],[3,37],[8,37.2],[11.5,37],[12,34],[10.5,32],[4,32],[0,33],[-2,35]],
        [[-9.5,37],[-6.5,36],[-4,36.7],[-1,37.5],[0,39.5],[-0.5,41],[-3,41.2],[-6,39.5],[-8.8,38.3]] ]},
      { name: "After the First Punic War", from: -238, to: -146, polys: [
        [[-2,36.5],[3,37],[8,37.2],[11.5,37],[12,34],[10.5,32],[4,32],[0,33],[-2,35]],
        [[8.1,41.3],[9.8,41.3],[9.6,39.1],[8.3,38.9],[8.2,40.6]],
        [[-9.5,37],[-6.5,36],[-4,36.7],[-2,38],[-1,39],[-3,40],[-6,39],[-9,37.8]] ]},
    ],
    rulers: [
      { name: "Hanno the Navigator", span: "c. 500 BCE", note: "carries down the Atlantic coast — possibly to Sierra Leone" },
      { name: "Hamilcar Barca", span: "247–229 BCE", note: "consolidates Spanish base; father of Hannibal" },
      { name: "Hannibal", span: "221–183 BCE", note: "crosses the Alps with war elephants; Trebia, Cannae, Zama" },
      { name: "Hasdrubal", span: "reform era, c. 310–298 BCE", note: "'the Good' — aristocratic republic praised by Polybius" },
    ],
    achievements: ["Mago's agricultural handbook (28 books, copied into Latin)", "Shipbuilding and the empirical science of Mediterranean navigation", "Carthaginian cosmography — Hanno's Atlantic coastal survey"],
    landmarks: ["Byrsa citadel", "Cothon — circular military harbor", "Tophet sanctuary (debated archaeology)"],
    conflicts: ["Punic Wars I–III (264–146 BCE)", "Mercenary War (241–238 BCE)", "Rome's final siege and razing (146 BCE)"],
  },

  // ───────────────────────── BYZANTIUM ─────────────────────────
  {
    id: "byzantium", name: "Byzantine Empire", region: "Europe", tone: "bronze",
    summary: "Eastern Rome for eleven centuries — Roman law, Greek fire, and the city that thought itself the center of the world until 1453. Keeper of antiquity; shield of Europe.",
    population: "estimates vary widely; Constantinople ~500,000 before the Plague of Justinian",
    eras: [
      { name: "Justinianic reconquest", from: 330, to: 565, polys: [
        [[19.5,42],[24,42.5],[28,42],[29,41],[28,40],[24,40],[22.5,38],[23,36.4],[21,36.6],[20,38.5],[19,40.5]],
        [[26,41],[33,42],[40,41],[42,39],[39,37],[33,36.4],[27,37],[26,38.5]],
        [[34,36.5],[37,36],[38,34],[37,31],[35,29],[34,30],[34,33],[33.5,35]],
        [[7,44.5],[12,44.2],[14,42.5],[16,41.9],[18.5,40.1],[17,39],[16.1,37.9],[15.6,38.3],[15,40],[12.5,41.5],[10,43],[8,44.2]],
        [[-9,35.5],[-5,36.5],[0,36.8],[6,37],[10,37.2],[11,34],[8,32],[0,32],[-6,33]],
        [[-7.5,37.2],[-5,37.5],[-2,37.5],[-1,38.5],[-2,39.5],[-5,39.5],[-7,38.5]],
        [[12.2,38.1],[15.6,38.3],[15.2,36.7],[12.5,37.6]],
        [[8.1,41.3],[9.8,41.3],[9.6,39.1],[8.3,38.9],[8.2,40.6]] ]},
      { name: "After the Arab conquests", from: 641, to: 802, polys: [
        [[19.5,42],[24,42.5],[28,42],[29,41],[28,40],[24,40],[22.5,38],[23,36.4],[21,36.6],[20,38.5],[19,40.5]],
        [[26,41],[33,42],[40,41],[42,39],[39,37],[33,36.4],[27,37],[26,38.5]] ]},
      { name: "Macedonian renaissance", from: 802, to: 1081, polys: [
        [[19.5,42],[24,42.5],[28,42],[29,41],[28,40],[24,40],[22.5,38],[23,36.4],[21,36.6],[20,38.5],[19,40.5]],
        [[26,41],[33,42],[40,41],[42,39],[39,37],[33,36.4],[27,37],[26,38.5]],
        [[35,36.5],[37,36.5],[37,35.5],[35.5,35.8]],
        [[23,35.4],[26.5,35.7],[26,34.9],[23.5,34.9]],
        [[32.3,35.2],[34.6,35.6],[33.9,34.9],[32.4,34.9]] ]},
      { name: "Comnenian & Angeloi", from: 1081, to: 1204, polys: [
        [[19.5,42],[24,42.5],[28,42],[29,41],[28,40],[24,40],[22.5,38],[23,36.4],[21,36.6],[20,38.5],[19,40.5]],
        [[26,41],[33,42],[40,41],[42,39],[39,37],[33,36.4],[27,37],[26,38.5]] ]},
      { name: "Latin occupations", from: 1204, to: 1261, polys: [
        [[21,40.5],[23,41],[24,39.5],[22,39]],
        [[29,40.5],[32,40.5],[31,39.5],[29,39.5]],
        [[21,38],[23,38],[22.5,36.3],[21.2,36.6]] ]},
      { name: "Palaiologan restoration", from: 1261, to: 1453, polys: [
        [[19.5,42],[24,42.5],[27,42],[29,41.2],[28,40],[24,40],[22,39],[20,40]],
        [[21,38],[23,38],[22.5,36.3],[21.2,36.6]] ]},
    ],
    rulers: [
      { name: "Constantine XI Palaiologos", span: "1449–1453", note: "last emperor; dies at the breach in the walls" },
      { name: "Justinian I", span: "527–565", note: "Corpus Juris Civilis; Hagia Sophia; Nika riots" },
      { name: "Basil II", span: "976–1025", note: "'Bulgar-slayer'; Macedonian dynasty's peak" },
      { name: "Alexios I Komnenos", span: "1081–1118", note: "calls the First Crusade; restores the state" },
    ],
    achievements: ["Corpus Juris Civilis — foundation of modern civil law", "Greek fire — sealed weapon of the sieges", "Hagia Sophia's pendentive dome", "Manuscript transmission of classical texts to Renaissance Italy"],
    landmarks: ["Hagia Sophia", "Theodosian Walls", "Hippodrome of Constantinople", "Chora Church mosaics"],
    conflicts: ["Nika riots (532)", "Arab sieges (674–678, 717–718)", "Manzikert (1071)", "Fourth Crusade sack (1204)", "Fall (1453)"],
  },

  // ───────────────────────── WESTERN & EASTERN EUROPE ─────────────────────────
  {
    id: "franks", name: "Franks & Carolingians", region: "Europe", tone: "bronze",
    summary: "From Clovis's baptism to Charlemagne's coronation — the Frankish fusion of Roman, Germanic, and Christian that made the political template of medieval Europe.",
    population: "Francia population estimates vary widely (c. 12 million often cited)",
    eras: [
      { name: "Merovingian Francia", from: 481, to: 751, polys: [
        [[-2,43.5],[-1.2,46],[0,47.5],[2,49],[4,50],[6,50.5],[8,49],[8,47.5],[7,46],[6,45],[4,43.5],[1,43.2],[-1,43.2]] ]},
      { name: "Carolingian Empire", from: 751, to: 843, polys: [
        [[-2,43.5],[-1.2,46],[0,47.5],[2,49],[4,50.5],[6,52],[8,54],[10,54.5],[12,53],[13,51],[12,49.5],[10,48.5],[8,47.5],[7,46],[5,45],[3,43.8],[0,43.3],[-1.5,43.3]],
        [[7,44.5],[12,44.2],[13.8,43.4],[14.2,42.3],[16.2,41.8],[18.5,40.1],[17,39],[16.1,37.9],[15.6,38.3],[15,40],[12.5,41.5],[10,43],[8,44.2]],
        [[13,48.5],[16,48.8],[17,48],[16,47],[14,47.3],[12.5,47.8]] ]},
    ],
    rulers: [
      { name: "Clovis I", span: "481–511", note: "baptism at Reims (c. 496/508); Salic Law" },
      { name: "Charles Martel", span: "714–741", note: "Tours (732); reforms the cavalry" },
      { name: "Charlemagne", span: "768–814", note: "crowned emperor by Leo III on Christmas Day, 800" },
      { name: "Louis the Pious", span: "814–840", note: "empire divided among sons at Verdun (843)" },
    ],
    achievements: ["Carolingian minuscule — ancestor of our lowercase", "Carolingian Renaissance: Alcuin, court school, scriptoria save Latin texts", "Missi dominici — royal inspection system"],
    landmarks: ["Palatine chapel at Aachen", "Saint-Gall plan (monastic ideal)", "Lorsch Torhall"],
    conflicts: ["Lombard wars", "Saxon Wars (772–804)", "Breton resistance", "Viking raids after 845"],
  },
  {
    id: "rus", name: "Kievan Rus", region: "Europe", tone: "steel",
    summary: "Varangian traders and Slavic farmers become a European power — baptism in 988, written law (Russkaia Pravda), and birch-bark letters from the market of Novgorod.",
    population: "estimate: several hundred thousand in the heartland (sparse data)",
    eras: [
      { name: "Unified state", from: 882, to: 1132, polys: [
        [[22,52],[26,54],[30,56],[34,57],[38,57],[40,54],[38,50],[34,47],[30,46],[26,47],[22,49],[21,50.5]] ]},
    ],
    rulers: [
      { name: "Oleg of Novgorod", span: "c. 879–912", note: "'mother of Rus cities'; shifts capital to Kyiv" },
      { name: "Vladimir the Great", span: "980–1015", note: "baptism of Rus (988); pagan-to-Christian turn" },
      { name: "Yaroslav the Wise", span: "1019–1054", note: "Russkaia Pravda law code; Hagia Sophia of Kyiv" },
    ],
    achievements: ["Russkaia Pravda — earliest Rus legal code", "Birch-bark documents (everyday literacy)", "Cyrillic-adjacent Glagolitic script adoption"],
    landmarks: ["Saint Sophia Cathedral, Kyiv", "Golden Gate of Kyiv", "Wooden Tserkva? (later)"],
    conflicts: ["Constantinopolitan campaigns (860, 907? 1043)", "Pecheneg and Cumans pressure", "Fragmentation after 1132"],
  },
];