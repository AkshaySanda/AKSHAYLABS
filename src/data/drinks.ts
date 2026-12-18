export type DrinkId = "yuzu" | "negroni" | "absinthe" | "amber";

export interface FlavorMetric {
  label: string;
  score: number;
}

export interface BotanicalSpec {
  name: string;
  origin: string;
  role: string;
}

export interface DrinkSpec {
  id: DrinkId;
  code: string;
  name: string;
  shortName: string;
  subtitle: string;
  category: string;
  abv: string;
  volume: string;
  origin: string;
  batch: string;
  serveTemp: string;
  price: string;
  accentHex: string;
  secondaryHex: string;
  liquidHex: string;
  glassTintHex: string;
  emissiveHex: string;
  glowRgb: string;
  secondaryRgb: string;
  description: string;
  nose: string;
  palate: string;
  finish: string;
  flavorProfile: FlavorMetric[];
  botanicals: BotanicalSpec[];
  recommendedServe: {
    glass: string;
    ice: string;
    garnish: string;
    ritual: string;
  };
  bottleFinish: {
    capMetal: string;
    glassRoughness: number;
    effervescence: number;
  };
}

export const DRINKS: DrinkSpec[] = [
  {
    id: "yuzu",
    code: "01",
    name: "CYBER YUZU",
    shortName: "YUZU // 01",
    subtitle: "Sparkling Yuzu & Green Sansho Botanical Highball",
    category: "BOTANICAL SPIRIT",
    abv: "14.5%",
    volume: "700 ML",
    origin: "KYOTO // LAB 01",
    batch: "BATCH KY-2604",
    serveTemp: "4.0 °C",
    price: "$68",
    accentHex: "#00F0FF",
    secondaryHex: "#38BDF8",
    liquidHex: "#06D6E8",
    glassTintHex: "#B8F9FF",
    emissiveHex: "#00E5FF",
    glowRgb: "0, 240, 255",
    secondaryRgb: "56, 189, 248",
    description:
      "Cold-pressed Kochi yuzu distillate suspended in micro-carbonated alpine spring water with electric green sansho peppercorn and hinoki cedar mist.",
    nose: "Crushed yuzu zest, wet cedarwood, ozone mist",
    palate: "Sharp citrus tension, tingling sansho hum, saline mineral lift",
    finish: "Crisp, weightless, enduring electric zest",
    flavorProfile: [
      { label: "Citrus", score: 94 },
      { label: "Botanical", score: 78 },
      { label: "Spice", score: 62 },
      { label: "Sweetness", score: 24 },
      { label: "Finish", score: 88 },
    ],
    botanicals: [
      { name: "Kochi Yuzu", origin: "Shikoku, JP", role: "High-voltage peel oil" },
      { name: "Green Sansho", origin: "Wakayama, JP", role: "Effervescent palate tingle" },
      { name: "Hinoki Cypress", origin: "Kiso Valley", role: "Architectural wood spine" },
      { name: "Sea Salt", origin: "Noto Peninsula", role: "Saline clarity" },
    ],
    recommendedServe: {
      glass: "Fluted Crystal Highball",
      ice: "Hand-carved 120mm Spear",
      garnish: "Expressed Yuzu Oil Mist",
      ritual: "Pour slowly down chilled glass wall at 4°C; stir once clockwise.",
    },
    bottleFinish: {
      capMetal: "#CBD5E1",
      glassRoughness: 0.05,
      effervescence: 1.0,
    },
  },
  {
    id: "negroni",
    code: "02",
    name: "NEON NEGRONI",
    shortName: "NEGRONI // 02",
    subtitle: "Crimson Hibiscus, Blood Orange & Charred Gentian Aperitivo",
    category: "BARREL APERITIVO",
    abv: "24.0%",
    volume: "700 ML",
    origin: "MILAN // VAULT 02",
    batch: "BATCH MI-1189",
    serveTemp: "6.5 °C",
    price: "$76",
    accentHex: "#FF1F8F",
    secondaryHex: "#FB7185",
    liquidHex: "#E11D68",
    glassTintHex: "#FFC2DF",
    emissiveHex: "#FF1F8F",
    glowRgb: "255, 31, 143",
    secondaryRgb: "251, 113, 133",
    description:
      "Vacuum-macerated hibiscus petals and Sicilian blood orange rested 42 days in toasted chestnut casks over alpine gentian root and cacao husk.",
    nose: "Torched blood orange, wild hibiscus, smoked cacao",
    palate: "Velvet bitterness, ruby orchard acidity, charred oak warmth",
    finish: "Long, architectural bittersweet resonance",
    flavorProfile: [
      { label: "Bitterness", score: 90 },
      { label: "Citrus", score: 76 },
      { label: "Botanical", score: 89 },
      { label: "Sweetness", score: 42 },
      { label: "Finish", score: 95 },
    ],
    botanicals: [
      { name: "Crimson Hibiscus", origin: "Oaxaca, MX", role: "Floral pigment & tartness" },
      { name: "Tarocco Orange", origin: "Mount Etna, IT", role: "Volatile red citrus" },
      { name: "Alpine Gentian", origin: "Piedmont, IT", role: "Deep bitter backbone" },
      { name: "Toasted Chestnut", origin: "Emilia, IT", role: "Velvet cask texture" },
    ],
    recommendedServe: {
      glass: "Weighted Obsidian Rocks",
      ice: "55mm Optical Crystal Sphere",
      garnish: "Flamed Blood Orange Coin",
      ritual: "Rest over sphere 12 seconds to open aromatics before first sip.",
    },
    bottleFinish: {
      capMetal: "#F472B6",
      glassRoughness: 0.06,
      effervescence: 0.35,
    },
  },
  {
    id: "absinthe",
    code: "03",
    name: "ACID ABSINTHE",
    shortName: "ABSINTHE // 03",
    subtitle: "Ceremonial Matcha, Wormwood & Meyer Lemon Distillate",
    category: "BOTANICAL ELIXIR",
    abv: "38.0%",
    volume: "500 ML",
    origin: "GENEVA // LAB 03",
    batch: "BATCH GE-0732",
    serveTemp: "-8.0 °C",
    price: "$92",
    accentHex: "#B8FF00",
    secondaryHex: "#34D399",
    liquidHex: "#8CE800",
    glassTintHex: "#E3FF9E",
    emissiveHex: "#B8FF00",
    glowRgb: "184, 255, 0",
    secondaryRgb: "52, 211, 153",
    description:
      "A high-clarity emerald vapor distillation pairing Swiss Roman wormwood and sweet fennel with cold-whisked Uji matcha and Meyer lemon.",
    nose: "Electric star anise, fresh verbena, ceremonial tea leaf",
    palate: "Silky herbal density, bright acid snap, green peppercorn lift",
    finish: "Cooling mentholated mist, razor-clean precision",
    flavorProfile: [
      { label: "Herbal", score: 96 },
      { label: "Citrus", score: 68 },
      { label: "Spice", score: 74 },
      { label: "Sweetness", score: 18 },
      { label: "Finish", score: 92 },
    ],
    botanicals: [
      { name: "Roman Wormwood", origin: "Val-de-Travers", role: "Classic botanical structure" },
      { name: "Uji Matcha", origin: "Kyoto, JP", role: "Umami emerald depth" },
      { name: "Meyer Lemon", origin: "Amalfi, IT", role: "High-acid brightness" },
      { name: "Lemon Verbena", origin: "Provence, FR", role: "Aromatic lift" },
    ],
    recommendedServe: {
      glass: "Ultra-Thin Coupe (-12°C)",
      ice: "None (Sub-Zero Neat)",
      garnish: "Bruised Verbena Leaf",
      ritual: "Serve freezer-chilled neat or misted with 4ml cold mineral water.",
    },
    bottleFinish: {
      capMetal: "#A3E635",
      glassRoughness: 0.04,
      effervescence: 0.55,
    },
  },
  {
    id: "amber",
    code: "04",
    name: "SOLAR AMBER",
    shortName: "AMBER // 04",
    subtitle: "Kashmiri Saffron, Burnt Honey & Single-Malt Cask Reserve",
    category: "RESERVE SPIRIT",
    abv: "43.2%",
    volume: "750 ML",
    origin: "ISLAY // CASK 04",
    batch: "BATCH IS-4091",
    serveTemp: "16.0 °C",
    price: "$118",
    accentHex: "#FFB000",
    secondaryHex: "#F97316",
    liquidHex: "#F59E0B",
    glassTintHex: "#FFE3A3",
    emissiveHex: "#FFB000",
    glowRgb: "255, 176, 0",
    secondaryRgb: "249, 115, 22",
    description:
      "Peated coastal single malt finished in saffron-infused Mizunara oak with caramelized wildflower honey and roasted Venezuelan tonka bean.",
    nose: "Golden saffron thread, sea spray, caramelized honeycomb",
    palate: "Molten amber velvet, peat smoke ribbon, warm baking spice",
    finish: "Interminable copper glow, toasted vanilla & smoke",
    flavorProfile: [
      { label: "Oak & Smoke", score: 89 },
      { label: "Spice", score: 84 },
      { label: "Honey", score: 78 },
      { label: "Citrus", score: 46 },
      { label: "Finish", score: 98 },
    ],
    botanicals: [
      { name: "Pampore Saffron", origin: "Kashmir, IN", role: "Golden floral spice" },
      { name: "Burnt Honey", origin: "Highlands, UK", role: "Caramelized viscosity" },
      { name: "Peated Barley", origin: "Islay, UK", role: "Coastal mineral smoke" },
      { name: "Tonka Bean", origin: "Orinoco, VE", role: "Roasted almond warmth" },
    ],
    recommendedServe: {
      glass: "Hand-Blown Tulip Snifter",
      ice: "Neat (Optional 1 Drop Saline)",
      garnish: "Charred Cedar Coil",
      ritual: "Warm gently in palm for 20 seconds to unlock Mizunara aromatics.",
    },
    bottleFinish: {
      capMetal: "#FBBF24",
      glassRoughness: 0.05,
      effervescence: 0.2,
    },
  },
];

export interface SignatureServe {
  id: string;
  drinkId: DrinkId;
  code: string;
  title: string;
  glassware: string;
  ratio: string;
  abvServe: string;
  accentHex: string;
  glowRgb: string;
  method: string;
  ingredients: string[];
  note: string;
}

export const SIGNATURE_SERVES: SignatureServe[] = [
  {
    id: "volt-highball",
    drinkId: "yuzu",
    code: "SERVE // 01",
    title: "ZERO-G HIGHBALL",
    glassware: "Chilled Fluted Chimney",
    ratio: "50ML YUZU : 110ML TONIC",
    abvServe: "8.2% IN GLASS",
    accentHex: "#00F0FF",
    glowRgb: "0, 240, 255",
    method: "Build over crystal spear at 4°C",
    ingredients: [
      "50ml Cyber Yuzu // 01",
      "110ml Micro-bubble Bergamot Soda",
      "2 dashes Hinoki tincture",
      "Expressed Kochi yuzu coin",
    ],
    note: "Engineered for maximum bubble retention without diluting citrus tension.",
  },
  {
    id: "afterdark-negroni",
    drinkId: "negroni",
    code: "SERVE // 02",
    title: "MIDNIGHT BOULEVARD",
    glassware: "Heavy Base Rocks",
    ratio: "45ML NEGRONI : 30ML VERMOUTH",
    abvServe: "21.4% IN GLASS",
    accentHex: "#FF1F8F",
    glowRgb: "255, 31, 143",
    method: "Stir 28 rotations over chipped ice",
    ingredients: [
      "45ml Neon Negroni // 02",
      "30ml Cold-brewed Rosso Vermouth",
      "15ml Smoked Mezcal rinse",
      "Flamed blood orange zest",
    ],
    note: "Velvet bittersweet cadence designed for slow late-night evolution.",
  },
  {
    id: "solar-old-fashioned",
    drinkId: "amber",
    code: "SERVE // 03",
    title: "SOLAR ECLIPSE",
    glassware: "Double-Walled Coupe",
    ratio: "60ML AMBER : 5ML SAFFRON",
    abvServe: "34.5% IN GLASS",
    accentHex: "#FFB000",
    glowRgb: "255, 176, 0",
    method: "Throw from tin to tin, serve neat",
    ingredients: [
      "60ml Solar Amber // 04",
      "5ml Burnt honey & saffron reduction",
      "1 drop 12% sea saline solution",
      "Charred cedar smoke veil",
    ],
    note: "Aeration via throwing amplifies saffron aromatics before the smoke hits.",
  },
];
