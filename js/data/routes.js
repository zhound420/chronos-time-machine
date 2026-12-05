// Trade routes (gold) and migration patterns (electric blue).
// `via` lists waypoints as [lng, lat]; arcs are lifted above the globe between them.
export const ROUTES = [
  {
    id: "silk", name: "Silk Road", kind: "trade", from: -130, to: 1450,
    via: [[108.9, 34.3], [94.7, 40.1], [75.9, 39.5], [66.9, 39.7], [58.8, 37.7], [44.6, 33.1], [38.3, 34.6], [36.2, 36.2], [28.9, 41.0]],
    note: "The interlocking caravan routes from Chang'an to the Mediterranean — silk, paper, ideas, and plague all travelled them."
  },
  {
    id: "incense", name: "Incense Road", kind: "trade", from: -900, to: 300,
    via: [[45.0, 27.5], [39.0, 28.5], [36.0, 29.5], [35.4, 30.3], [34.9, 31.5], [32.3, 31.3], [29.9, 31.2]],
    note: "Frankincense and myrrh from southern Arabia to Gaza and Alexandria, carried by Nabataean caravans."
  },
  {
    id: "via-maris", name: "Via Maris", kind: "trade", from: -1500, to: -300,
    via: [[32.3, 31.3], [34.4, 31.5], [35.5, 32.5], [36.3, 34.6], [37.2, 36.6], [36.6, 38.0]],
    note: "The 'Way of the Sea' — Egypt's lifeline to Mesopotamia along the coastal plain of the Levant."
  },
  {
    id: "royal", name: "Persian Royal Road", kind: "trade", from: -520, to: -330,
    via: [[28.0, 38.5], [33.0, 39.0], [39.0, 39.0], [44.0, 36.5], [48.2, 31.9], [53.1, 29.9]],
    note: "Sardis to Susa to Persepolis — some 2,700 km with 111 relay stations; Herodotus praised its couriers: 'nothing can outrun them'."
  },
  {
    id: "spice-sea", name: "Maritime Spice Route", kind: "trade", from: 100, to: 1500,
    via: [[102.2, 2.2], [100.0, 6.5], [95.3, 5.9], [80.0, 8.0], [75.8, 11.2], [68.0, 18.0], [58.5, 23.5], [52.0, 25.5], [45.0, 12.8], [43.0, 15.0], [38.0, 21.0], [34.0, 28.0], [32.6, 30.0]],
    note: "Monsoon-driven sea lane: pepper and cinnamon from Malabar to Red Sea and Mediterranean."
  },
  {
    id: "sahara", name: "Trans-Saharan Gold Route", kind: "trade", from: 750, to: 1600,
    via: [[-3.0, 16.8], [-5.5, 20.0], [-4.3, 31.3], [-5.0, 34.0], [-8.0, 31.5]],
    note: "Gold of Bambuk and Boni for Saharan salt — camel caravans made Timbuktu and Gao rich."
  },
  {
    id: "amber", name: "Amber Road", kind: "trade", from: -500, to: 200,
    via: [[13.4, 45.8], [16.0, 48.0], [19.0, 50.0], [23.0, 52.5], [18.0, 54.5]],
    note: "Baltic amber carried south to Aquileia and the Roman world, over portage between rivers."
  },
  {
    id: "bantu", name: "Bantu Expansion", kind: "migration", from: -1000, to: 400,
    via: [[10.0, 5.0], [16.0, 2.0], [24.0, 0.0], [32.0, -2.0], [36.5, -4.0], [31.0, -18.0], [27.0, -27.0]],
    note: "Two millennia of farming peoples spreading from the Cameroon border across equatorial Africa — languages, iron, and yams follow."
  },
  {
    id: "lapita", name: "Lapita / Austronesian Voyaging", kind: "migration", from: -1500, to: 800,
    via: [[120.0, -3.0], [130.0, -4.0], [143.0, -5.0], [152.0, -7.0], [160.0, -9.0], [168.0, -13.0], [174.0, -18.0], [174.5, -37.0], [151.0, -33.5], [125.0, -27.0]],
    note: "The most extraordinary migration in history: double-hulled canoes leap-frogging from Island Southeast Asia to Rapa Nui."
  },
  {
    id: "turkish", name: "Turkic Migration into Anatolia", kind: "migration", from: 1000, to: 1300,
    via: [[62.0, 37.5], [56.0, 37.0], [50.0, 38.0], [44.0, 39.0], [38.0, 39.5], [33.0, 39.0], [31.0, 38.0]],
    note: "After Manzikert (1071), Turkic tribes flowed through Persia into the Anatolian plateau — the seed of the Sultanate of Rûm."
  },
  {
    id: "norse", name: "Norse Trade Routes", kind: "trade", from: 800, to: 1050,
    via: [[12.0, 55.0], [15.0, 57.0], [20.0, 59.5], [28.0, 59.0], [30.5, 59.9], [37.6, 59.9], [44.0, 56.0], [48.0, 53.0]],
    note: "Varangians from Scandinavia: rivers to the Volga and Dnieper, furs and amber for Dirhams and silk."
  },
];