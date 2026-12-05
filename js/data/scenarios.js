// Butterfly Effect Explorer — hypothetical alternate histories.
// Every entry is SPECULATION, clearly labeled as such. The `patch` field adds
// hypothetical territory overlays (rendered in electric blue) when a scenario is active.
// `from`/`to` on patch eras are hypothetical year ranges.

export const SCENARIOS = [
  {
    id: "rome-survives",
    title: "Rome Never Falls",
    pivot: { year: 476, lat: 44.42, lng: 12.20, label: "476 CE — Odoacer deposes Romulus Augustulus" },
    divergence: "Instead of sending the imperial regalia to Constantinople, Odoacer rules Italy as a Roman general under a Western emperor. The Germanic settlements become federated Roman provinces with land, law, and taxes — not successor kingdoms.",
    outcomes: [
      "Western imperial institutions — Roman law, Latin administration, the tax cadaster — survive the fifth century instead of fragmenting.",
      "No Charlemagne coronation in 800: 'empire' stays singular, and the medieval papal-imperial struggle takes a different shape or never happens.",
      "A Latin-speaking West avoids the feudal fragmentation that defined early medieval Europe; cities like Ravenna and Arles never shrink to villages.",
      "The East and West may still drift apart linguistically over centuries — but with shared institutions, a reconceived 'Roman commonwealth' becomes plausible rather than a dream.",
    ],
    confidence: "Plausibility: moderate. Federated 'barbarian' settlement inside the empire already existed (foederati); the leap to institutional survival is the speculative step.",
    patch: {
      civName: "Surviving Western Empire (hypothetical)",
      color: "blue",
      eras: [
        { name: "Reformed West", from: 476, to: 700, polys: [
          [[7,44.5],[12,44.2],[13.8,43.4],[14.2,42.3],[16.2,41.8],[18.5,40.1],[17,39],[16.1,37.9],[15.6,38.3],[15,40],[13,41.4],[11,42.9],[8.5,44.2]],
          [[-2,43.5],[-1.2,46],[0,47.5],[2,49],[4,50],[6,50.5],[8,49],[8,47.5],[7,46],[6,45],[4,43.5],[1,43.2],[-1,43.2]],
          [[-9.5,37],[-6.5,36],[-4,36.7],[-1,37.5],[0,39.5],[-0.5,41],[-3,41.2],[-6,39.5],[-8.8,38.3]],
          [[-9,35.5],[-5,36.5],[0,36.8],[6,37],[10,37.2],[11.2,34],[9,32],[2,31.5],[-4,33],[-8,34]] ]},
        { name: "Christian Roman Commonwealth", from: 700, to: 1100, polys: [
          [[7,44.5],[12,44.2],[13.8,43.4],[14.2,42.3],[16.2,41.8],[18.5,40.1],[17,39],[16.1,37.9],[15.6,38.3],[15,40],[13,41.4],[11,42.9],[8.5,44.2]],
          [[-2,43.5],[-1.2,46],[0,47.5],[2,49],[4,50],[6,50.5],[8,49],[8,47.5],[7,46],[6,45],[4,43.5],[1,43.2],[-1,43.2]],
          [[-9.5,37],[-6.5,36],[-4,36.7],[-1,37.5],[0,39.5],[-0.5,41],[-3,41.2],[-6,39.5],[-8.8,38.3]],
          [[-9,35.5],[-5,36.5],[0,36.8],[6,37],[10,37.2],[11.2,34],[9,32],[2,31.5],[-4,33],[-8,34]],
          [[13,46],[16,47],[20,46.2],[23,45.8],[26,44.5],[28,44.8],[29,43.5],[28,41.5],[29,41],[33,42],[38,41.5],[41,40.5],[41,38],[38,36.8],[34,36.2],[30,36.4],[27,37.5],[26,39.5],[23,38.5],[23,36.4],[21,36.6],[20,38.5],[19,40],[18,41],[15,43],[13,44.5]] ]},
      ],
    },
  },
  {
    id: "alexandria-survives",
    title: "The Library of Alexandria Survives",
    pivot: { year: -48, lat: 31.20, lng: 29.92, label: "48 BCE — Caesar's fire at Alexandria's docks" },
    divergence: "The fire is contained to the warehouses. The Library and its daughter collection, the Serapeum, survive the centuries of decline, civil war, and religious conflict — maintained, copied, and eventually catalogued.",
    outcomes: [
      "Hundreds of thousands of scrolls — tragedy, comedy, science, astronomy — survive in a living institutional chain rather than in fragments quoted by later authors.",
      "Lost works become recoverable: more of Sappho, more of Livy (35 of 142 books survive), complete Greek scientific corpora — and with them, potentially, the empirical tradition Aristarchus began.",
      "No single 'burning' myth anchors the narrative of lost knowledge; instead, a continuous (if turbulent) scholarly institution demonstrates that knowledge decays without maintenance, not without enemies.",
      "The Renaissance would still happen — but with a deeper, better-documented chain of transmission from antiquity.",
    ],
    confidence: "Plausibility: high for survival; unknowable for consequences. The library's decline was gradual (several events, centuries), not one fire.",
    patch: null, // no territory change — this scenario lights up the city of Alexandria instead
    highlight: { city: "Alexandria" },
  },
  {
    id: "mongol-unified",
    title: "The Mongol Empire Remains Unified",
    pivot: { year: 1259, lat: 40.5, lng: 116.0, label: "1259 — Möngke Khan dies; the succession crisis that fractured the empire" },
    divergence: "A designated successor is accepted by all branches. Kublai's authority over the quriltai holds; Toluid, Chagatai, Jochid, and Ilkhan houses remain provincial governors rather than independent khaganates.",
    outcomes: [
      "The Pax Mongolica becomes permanent: a single postal-relay empire from Korea to Hungary keeps Eurasian trade, technology, and diplomacy under one roof for generations.",
      "Russia's 'Tatar yoke' becomes provincial administration rather than two centuries of separate khanates — the Muscovy path to unification looks very different.",
      "The Song conquest completes without the century-long resistance that cost millions; Chinese technology (paper, gunpowder, printing) spreads westward decades earlier.",
      "Without the fragmentation, the Black Death's path across the empire's networks may be faster — and equally catastrophic.",
    ],
    confidence: "Plausibility: low-moderate. Succession among steppe empires was structurally volatile; sustained unity required an institutional innovation the Mongols never fully made.",
    patch: {
      civName: "Unified Mongol Khanate (hypothetical)",
      color: "blue",
      eras: [
        { name: "Pax Mongolica perpetual", from: 1260, to: 1500, polys: [
          [[27,55],[45,60],[65,60],[85,56],[100,53],[115,51],[128,48],[131,45],[125,41],[121,37],[118,32],[112,26],[106,23],[102,28],[96,33],[88,39],[80,37],[72,36],[64,33],[56,29],[50,27],[46,30],[42,36],[38,40],[34,44],[30,50]] ]},
      ],
    },
  },
  {
    id: "han-survives",
    title: "The Han Dynasty Survives",
    pivot: { year: 184, lat: 34.62, lng: 112.45, label: "184 CE — the Yellow Turban Rebellion begins" },
    divergence: "The court suppresses the Yellow Turbans through reform rather than warlordism: land redistribution, eunuch accountability, and provincial budgets that keep the garrisons loyal. The warlord era never begins.",
    outcomes: [
      "China's classical imperial model survives unbroken for another two centuries — no Three Kingdoms romance, no 'hero age' that still defines Chinese identity.",
      "Buddhism and Daoist institutions develop under a stable center; the eventual spread of printing and exams follows a smoother, less fractured curve.",
      "Without the Han collapse, the 'period of disunity' that made the Tang a renewal story never happens — continuity instead of restoration.",
      "The steppe south of the Wall faces a unified, wealthy north: Xiongnu, Xianbei, and later Turks negotiate with a single empire rather than exploiting a fractured China.",
    ],
    confidence: "Plausibility: low. The rebellion's aftermath (warlordization) was structural — but reform scenarios are the point of the sandbox.",
    patch: {
      civName: "Han Restored (hypothetical)",
      color: "blue",
      eras: [
        { name: "Han continues", from: 220, to: 600, polys: [
          [[74,40],[82,43],[95,44],[105,43],[112,42.5],[118,41.5],[122,42.5],[127,42],[129,40],[126,37],[122,36],[121,32],[120,28],[116,24],[112,21],[108,19],[105,23],[102,26],[96,29],[90,30],[82,33],[76,36],[74,38]] ]},
      ],
    },
  },
  {
    id: "carthage-wins",
    title: "Carthage Wins the Punic Wars",
    pivot: { year: -202, lat: 36.0, lng: 9.5, label: "202 BCE — Zama; Hannibal fails to take Rome, but wins the peace" },
    divergence: "Instead of total destruction, Carthage wins a negotiated peace: Spain is ceded, Hannibal returns as hero-reformer, and Carthage converts its navy into a Mediterranean commonwealth of trading ports rather than an empire of subjects.",
    outcomes: [
      "Rome remains an Italian power — no overseas provinces, no Mediterranean lake, and a very different republic: more merchant, less agrarian-military.",
      "A Punic-Latin commercial culture blooms around the western sea; Carthaginian agriculture (Mago's manuals) and navigation knowledge spread without being burned.",
      "Without the wars that enriched Rome and destabilized its aristocracy, the crisis of the Gracchi and the rise of Caesar and Augustus may never arrive — or arrive differently.",
      "The eastern Mediterranean still falls to successor states and eventually Rome's eastern heirs — but the west keeps its own language, gods, and alphabet for centuries longer.",
    ],
    confidence: "Plausibility: moderate. Carthage had the money and the man; it lacked the manpower to hold Italy — which is exactly why the negotiated peace is the plausible branch.",
    patch: {
      civName: "Carthaginian Commonwealth (hypothetical)",
      color: "blue",
      eras: [
        { name: "Punic peace", from: -201, to: 0, polys: [
          [[-2,36.5],[3,37],[8,37.2],[11.5,37],[12,34],[10.5,32],[4,32],[0,33],[-2,35]],
          [[12.2,38.1],[15.6,38.3],[15.2,36.7],[12.5,37.6]],
          [[8.1,41.3],[9.8,41.3],[9.6,39.1],[8.3,38.9],[8.2,40.6]],
          [[-9.5,37],[-6.5,36],[-4,36.7],[-1,37.5],[0,39.5],[-0.5,41],[-3,41.2],[-6,39.5],[-8.8,38.3]] ]},
        { name: "Punic maritime network", from: 0, to: 400, polys: [
          [[-2,36.5],[3,37],[8,37.2],[11.5,37],[12,34],[10.5,32],[4,32],[0,33],[-2,35]],
          [[12.2,38.1],[15.6,38.3],[15.2,36.7],[12.5,37.6]],
          [[8.1,41.3],[9.8,41.3],[9.6,39.1],[8.3,38.9],[8.2,40.6]],
          [[-9.5,37],[-6.5,36],[-4,36.7],[-1,37.5],[0,39.5],[-0.5,41],[-3,41.2],[-6,39.5],[-8.8,38.3]],
          [[34.2,33.5],[36.5,36],[37,34],[35.5,31],[34.2,29.5],[33,31],[33.5,32.5]] ]},
      ],
    },
  },
];