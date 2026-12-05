// Historical events. Years follow standard chronology (negative = BCE).
// Types: battle | founding | invention | migration | discovery | collapse
export const EVENTS = [
  // ── Foundings ──
  { id: "ur-peak", year: -2900, lat: 30.96, lng: 46.10, type: "founding", civ: "sumer", title: "Uruk dominates Sumer", desc: "Uruk — possibly 80,000 strong — is the largest city on earth; cuneiform writing matures in its temple economies." },
  { id: "hammurabi", year: -1792, lat: 32.54, lng: 44.42, type: "founding", civ: "babylon", title: "Hammurabi accedes to Babylon", desc: "The sixth king of the Old Babylonian dynasty begins the legal and administrative program that produces the Code of Hammurabi." },
  { id: "rome-found", year: -753, lat: 41.89, lng: 12.49, type: "founding", civ: "rome", title: "Traditional founding of Rome", desc: "By the Varronian chronology, Romani found a city on the Palatine Hill — a shepherd market that will govern the ancient world." },
  { id: "carthage-found", year: -814, lat: 36.85, lng: 10.32, type: "founding", civ: "carthage", title: "Phoenicians found Carthage", desc: "Settlers from Tyre raise a new city in North Africa; legend credits Queen Elissa (Dido). It will challenge Rome for the western sea." },
  { id: "alexandria", year: -331, lat: 31.20, lng: 29.92, type: "founding", civ: "macedon", title: "Alexander founds Alexandria", desc: "On the Nile delta, Alexander sketches the plan for the city that will house the greatest library of the ancient world." },
  { id: "constantinople", year: 330, lat: 41.01, lng: 28.98, type: "founding", civ: "byzantium", title: "Constantinople dedicated", desc: "Constantine the Great consecrates New Rome on the Bosporus — capital of an empire that will last eleven more centuries than the Western one." },
  { id: "baghdad-founded", year: 762, lat: 33.31, lng: 44.36, type: "founding", civ: "abbasid", title: "Baghdad founded", desc: "Caliph al-Mansur plans the Round City on the Tigris 'as a circle drawn by a ring' — the Abbasid world's beating heart." },
  { id: "tenochtitlan", year: 1325, lat: 19.43, lng: -99.13, type: "founding", civ: "aztec", title: "Tenochtitlan founded", desc: "The Mexica see the eagle on the cactus and build their island capital on Lake Texcoco — within two generations the largest city in the Americas." },
  { id: "timbuktu", year: 1100, lat: 16.77, lng: -3.01, type: "founding", civ: "mali", title: "Timbuktu rises", desc: "A caravan camp at the edge of the desert becomes a city of scholars and manuscripts under Mali and later Songhai." },

  // ── Battles & wars ──
  { id: "kadesh", year: -1274, lat: 34.02, lng: 36.56, type: "battle", civ: "hittites", title: "Battle of Kadesh", desc: "Ramesses II and Muwatalli II clash with chariots by the Orontes — history's first recorded battle whose peace treaty (1259 BCE) survives on display." },
  { id: "marathon", year: -490, lat: 38.15, lng: 23.95, type: "battle", civ: "greece", title: "Battle of Marathon", desc: "Athenian hoplites repel the first Persian invasion of Greece; the victory preserves the independent city-state world." },
  { id: "salamis", year: -480, lat: 37.97, lng: 23.50, type: "battle", civ: "greece", title: "Naval battle of Salamis", desc: "Aristides' trick lures Xerxes' fleet into the straits; the Greek navy survives, and with it Greek sea power." },
  { id: "gaugamela", year: -331, lat: 36.30, lng: 43.60, type: "battle", civ: "macedon", title: "Battle of Gaugamela", desc: "Alexander defeats Darius III with a wedge formation; the Achaemenid Empire collapses and the Hellenistic age begins." },
  { id: "actium", year: -31, lat: 38.93, lng: 20.70, type: "battle", civ: "rome", title: "Battle of Actium", desc: "Octavian's fleet breaks Antony and Cleopatra; the century of civil wars ends and the Principate of Augustus begins." },
  { id: "teutoburg", year: 9, lat: 52.00, lng: 7.70, type: "battle", civ: "rome", title: "Varus disaster in the Teutoburg Forest", desc: "Three legions walk into an ambush in Germanic woodland; Rome's frontier settles on the Rhine instead of the Elbe." },
  { id: "tours", year: 732, lat: 47.30, lng: 0.30, type: "battle", civ: "franks", title: "Battle of Tours", desc: "Charles Martel stops the Umayyad advance into Gaul — a frontier that shapes the political map of western Europe for a millennium." },
  { id: "manzikert", year: 1071, lat: 39.05, lng: 42.45, type: "battle", civ: "byzantium", title: "Manzikert", desc: "Seljuk Turks shatter Byzantine Asia Minor and capture Emperor Romanos IV; Anatolia's Turkification begins, and the First Crusade is summoned." },
  { id: "hus-hussites", year: 1419, lat: 49.40, lng: 15.50, type: "battle", civ: null, title: "Hussite Wars begin", desc: "After Jan Hus is burned at Constance (1415), Bohemia rises in armed reform — wagon-fortress tactics that break emperors and crusaders alike." },

  // ── Inventions & discoveries ──
  { id: "alphabet", year: -1050, lat: 34.26, lng: 35.84, type: "invention", civ: "phoenicia", title: "Phoenician alphabet spreads", desc: "The 22-letter consonantal script — easier to carry than cuneiform — seeds the Aramaic, Greek, and eventually Latin alphabets." },
  { id: "code-hammurabi", year: -1754, lat: 32.54, lng: 44.42, type: "invention", civ: "babylon", title: "Code of Hammurabi inscribed", desc: "282 laws in Akkadian carved on basalt: a program that justice should be public, fixed, and royal." },
  { id: "athens-democracy", year: -508, lat: 37.98, lng: 23.73, type: "invention", civ: "greece", title: "Athenian democracy under Kleisthenes", desc: "Council by lot, courts by citizen juries, ostracism — the radical experiment that will both illuminate and condemn Athens." },
  { id: "euclid", year: -300, lat: 31.20, lng: 29.92, type: "discovery", civ: "ptolemaic", title: "Euclid compiles the Elements", desc: "In Ptolemaic Alexandria, Euclid organizes geometry from first principles; for two thousand years it is the model of rigorous thought." },
  { id: "aristarchus", year: -270, lat: 37.60, lng: 26.90, type: "discovery", civ: "greece", title: "Aristarchus proposes a heliocentric cosmos", desc: "On Samothrace he reasons that the earth orbits the sun — a minority intuition two thousand years ahead of its time." },
  { id: "antikythera", year: -150, lat: 35.90, lng: 25.70, type: "invention", civ: "greece", title: "Antikythera mechanism built", desc: "Bronze gears predict eclipses and planetary positions — the surviving gearwork of an ancient analogue computer." },
  { id: "zhang-heng", year: 132, lat: 34.62, lng: 112.45, type: "invention", civ: "han", title: "Zhang Heng's seismoscope", desc: "The dragon-jar of Luoyang detects the direction of distant earthquakes — the world's first recorded seismograph." },
  { id: "paper", year: 105, lat: 34.62, lng: 112.45, type: "invention", civ: "han", title: "Cai Lun standardizes paper", desc: "Court official Cai Lun perfects a cheap writing surface from bark, hemp, and rags; paper will carry every civilization's memory." },
  { id: "house-wisdom", year: 830, lat: 33.31, lng: 44.36, type: "discovery", civ: "abbasid", title: "House of Wisdom flourishes", desc: "Under caliph al-Ma'mun, Baghdad's translators render Greek, Persian, and Indian science into Arabic — algebra ('al-jabr') is born here." },
  { id: "gunpowder", year: 850, lat: 34.26, lng: 108.94, type: "invention", civ: "tang", title: "Gunpowder discovered", desc: "Tang alchemists seeking immortality brew sulfur, saltpeter, and charcoal — and accidentally invent the weapon that ends feudal war." },
  { id: "khwarizmi", year: 825, lat: 39.77, lng: 64.42, type: "discovery", civ: "abbasid", title: "Al-Khwarizmi on algebra", desc: "From Khwarazm, the polymath's book of 'al-jabr wa'l-muqabala' gives mathematics its new name — and his name gives it 'algorithm'." },
  { id: "gutenberg", year: 1440, lat: 50.00, lng: 8.27, type: "invention", civ: null, title: "Gutenberg's movable type", desc: "Mainz goldsmith Johannes Gutenberg adapts the wine press; printed knowledge will make the Reformation and the Scientific Revolution possible." },

  // ── Migrations ──
  { id: "bantu", year: -900, lat: 8.0, lng: 9.5, type: "migration", civ: null, title: "Bantu expansion begins", desc: "Iron-working farming communities begin a two-thousand-year spread from the Cameroon highlands across equatorial Africa." },
  { id: "lapita", year: -1400, lat: -3.0, lng: 120.0, type: "migration", civ: null, title: "Lapita voyagers reach the Pacific", desc: "Double-hulled canoes with distinctive dentate-stamped pottery begin leap-frogging island chains toward Remote Oceania." },
  { id: "huns", year: 375, lat: 47.0, lng: 35.0, type: "migration", civ: null, title: "Huns crush the Goths, drive Europe west", desc: "At Aadberg the Huns break the Gothic confederation; the Great Migration of Peoples unravels the Rhine frontier and pushes tribes into the Roman Empire." },
  { id: "viking", year: 850, lat: 59.9, lng: 30.3, type: "migration", civ: null, title: "Varangians reach the rivers of Rus", desc: "Scandinavian traders and warriors follow the Dnieper and Volga, founding the polities that become Russia." },

  // ── Collapses & turning points ──
  { id: "bronze-collapse", year: -1177, lat: 35.50, lng: 35.75, type: "collapse", civ: null, title: "Bronze Age Collapse", desc: "In Ramesses III's words, 'the countries were ruined… no one made a stand.' Mycenae, the Hittites, Ugarit fall; only Egypt and peripheral Assyria endure the storm." },
  { id: "alexandria-fire", year: -48, lat: 31.20, lng: 29.92, type: "collapse", civ: "ptolemaic", title: "Fire at Alexandria's docks", desc: "Caesar's siege fire spreads to the warehouses; scrolls are lost — whether from the Great Library or its daughter collections is debated, but the myth of the burning is born here." },
  { id: "carthage-destroyed", year: -146, lat: 36.85, lng: 10.32, type: "collapse", civ: "carthage", title: "Carthage razed", desc: "After three Punic Wars, Scipio Aemilianus ploughs through the ruins and curses the site; Rome rules the western Mediterranean." },
  { id: "rome-sack-410", year: 410, lat: 41.89, lng: 12.49, type: "collapse", civ: "rome", title: "Sack of Rome by Alaric", desc: "Three days of looting by Visigoths shock the ancient world; Augustine writes 'The City of God' in reply to the claim that Rome's gods failed." },
  { id: "rome-fall", year: 476, lat: 44.42, lng: 12.20, type: "collapse", civ: "rome", title: "Fall of the Western Empire", desc: "Odoacer deposes the boy-emperor Romulus Augustulus and sends the regalia to Constantinople. In the East, no one notices for a thousand years." },
  { id: "maya-collapse", year: 900, lat: 17.22, lng: -89.62, type: "collapse", civ: "maya", title: "Classic Maya collapse", desc: "Drought and warfare empty the Petén lowland cities; the great stelas go unraised — but the Maya people and their northern cities live on." },
  { id: "mongol-flood", year: 1241, lat: 47.5, lng: 21.0, type: "battle", civ: "mongol", title: "Mongols smash Europe at Legnica and Mohi", desc: "On a single spring, Mongol detachments rout Polish-European and Hungarian armies — the deepest penetration of Europe by any steppe power." },
  { id: "baghdad-1258", year: 1258, lat: 33.31, lng: 44.36, type: "collapse", civ: "abbasid", title: "Sack of Baghdad by Hulagu", desc: "Mongol armies end the Abbasid caliphate; the Tigris is said to run black with ink and red with blood. The Islamic world's center never fully recovers." },
  { id: "angkor-falls", year: 1431, lat: 13.44, lng: 103.86, type: "collapse", civ: "khmer", title: "Angkor abandoned", desc: "Thai pressure, shifted trade routes, and perhaps drought empty the Khmer capital; the jungle reclaims the largest pre-industrial city on earth." },
  { id: "cst-1453", year: 1453, lat: 41.01, lng: 28.98, type: "collapse", civ: "byzantium", title: "Fall of Constantinople", desc: "Mehmed II's siege guns breach the Theodosian Walls; the last Byzantine emperor dies in the fighting. Scholars flee to Italy — and the Renaissance finds its manuscripts." },
  { id: "tenochtitlan-fall", year: 1521, lat: 19.43, lng: -99.13, type: "collapse", civ: "aztec", title: "Fall of Tenochtitlan", desc: "After an 80-day siege, Cortés and his Indigenous allies — smallpox-ravaged — take the island capital; the Aztec Triple Alliance ends." },
  { id: "cajamarca", year: 1532, lat: -13.53, lng: -72.0, type: "battle", civ: "inca", title: "Pizarro captures Atahualpa at Cajamarca", desc: "168 Spaniards ambush an army of tens of thousands and take the Inca emperor hostage — then execute him, and the empire fractures into civil war." },
];

export const EVENT_TYPES = {
  battle: { label: "Battles", color: "#e05d5d" },
  founding: { label: "Foundings", color: "#d9b45b" },
  invention: { label: "Inventions", color: "#59c7f0" },
  migration: { label: "Migrations", color: "#9adcf7" },
  discovery: { label: "Discoveries", color: "#8fd6a0" },
  collapse: { label: "Collapses", color: "#c07de0" },
};