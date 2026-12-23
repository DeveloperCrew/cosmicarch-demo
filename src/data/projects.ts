/**
 * All project details live here. Edit text, rooms and facts in one place;
 * the home page, the Projects page and every project page read from this file.
 *
 * IMAGES: drop files into public/images/projects/<slug>/ using these names and they appear
 * automatically (jpg, jpeg, png or webp): hero, site, materials, gallery-1, gallery-2, gallery-3.
 * Use `img` below only to point a slot at a file somewhere else.
 */
export type ImgKey = "hero" | "site" | "materials" | "gallery-1" | "gallery-2" | "gallery-3";

/** Plan cell: [width (rows add up to 720), name, area m², "court" | "terrace" for open spaces] */
export type Cell = [number, string, number, ("court" | "terrace")?];
/** Plan row: [height (rows add up to 420), cells] */
export type Row = [number, Cell[]];

export interface ProjectData {
  slug: string; number: string; name: string; location: string; year: string;
  typology: string; area: string; services: string; lead: string;
  steps: { t: string; p: string }[];
  rows: Row[];
  img?: Partial<Record<ImgKey, string>>;
}

const T = ["The brief", "Reading the site", "The plan", "Materials", "Building it"];
const steps = (p: string[]) => p.map((x, i) => ({ t: T[i], p: x }));

export const projects: ProjectData[] = [
  {
    slug: "tulasi-courtyard-house", number: "01", name: "Tulasi Courtyard House", location: "Kundapura, Karnataka", year: "2025",
    typology: "Residential", area: "380 m²", services: "Architecture, interiors",
    lead: "A courtyard house of laterite and timber, organised around an old mango tree and the evening light.",
    img: { hero: "/projects/tulasi-courtyard-house/hero.webp", "gallery-1": "/projects/tulasi-courtyard-house/hero.webp", "gallery-2": "/projects/tulasi-courtyard-house/gallery-2.webp", "gallery-3": "/projects/tulasi-courtyard-house/gallery-3.webp", "site": "/projects/tulasi-courtyard-house/site.webp", "materials": "/projects/tulasi-courtyard-house/materials.webp"  },
    steps: steps([
      "A joint family wanted a house for three generations: a pooja room, a big kitchen and quiet bedrooms, without losing the feel of their ancestral home.",
      "The plot sits between paddy fields and coconut palms, with an old mango tree near the middle. We kept it and built the house around it.",
      "Rooms wrap an open courtyard with a tulasi platform. Deep verandahs shade the walls from monsoon rain and let air move through every room.",
      "Local laterite, Mangalore clay tiles, teak joinery and red oxide floors. Everything comes from within a few hours of the site and keeps the house cool.",
      "Built with local masons and carpenters over 14 months, with details drawn on site. We checked roof slopes and verandah depths against the real monsoon rain.",
    ]),
    rows: [
      [130, [[200, "Primary bedroom", 30], [100, "Bathroom", 11], [210, "Bedroom 2", 22], [210, "Bedroom 3", 20]]],
      [160, [[220, "Kitchen & dining", 28], [300, "Courtyard", 36, "court"], [200, "Side verandah", 24, "terrace"]]],
      [130, [[150, "Poomukham verandah", 18, "terrace"], [300, "Living hall", 40], [90, "Pooja room", 8], [180, "Study", 16]]],
    ],
  },
  {
    slug: "coromandel-boutique-hotel", number: "02", name: "Coromandel Boutique Hotel", location: "Puducherry, Tamil Nadu", year: "2025",
    typology: "Hospitality", area: "3,600 m²", services: "Architecture, interiors, landscape",
    lead: "A 24-room hotel in a restored street of the old quarter, with shaded courtyards, lime plaster and a rooftop open to the sea breeze.",
    steps: steps([
      "The owners wanted a calm, small hotel that feels like a Puducherry townhouse, not a resort, with rooms that open onto shaded courtyards.",
      "A narrow plot in the old quarter with a heritage facade to keep. We kept the street front and opened the inside to light and air.",
      "Rooms line two courtyards, one planted and one with a plunge pool. The restaurant and library bar sit at the centre, with a deep verandah on the street.",
      "Lime plaster in ochre and yellow, Athangudi floor tiles, teak doors and Kadappa stone. The palette follows the town's colonial and Tamil traditions.",
      "Craftspeople from Karaikudi laid the floor tiles by hand, while local lime masons restored the old facade over 18 months.",
    ]),
    rows: [
      [140, [[240, "Courtyard suite", 46], [240, "Garden suite", 46], [240, "Terrace suite", 46]]],
      [140, [[200, "Lobby & lounge", 120], [320, "Pool courtyard", 200, "court"], [200, "Restaurant", 110]]],
      [140, [[150, "Reception", 40], [170, "Library bar", 65], [140, "Kitchen & service", 60], [260, "Street verandah", 90, "terrace"]]],
    ],
  },
  {
    slug: "kaveri-tech-workplace", number: "03", name: "Kaveri Tech Workplace", location: "Bengaluru, Karnataka", year: "2024",
    typology: "Workplace", area: "1,250 m²", services: "Architecture, interiors",
    lead: "A daylit workplace built around a garden court, with deep shade and cross ventilation instead of glass walls.",
    steps: steps([
      "A growing software team wanted a workplace that feels like a campus, with space to focus, meet and eat together, without air conditioning everywhere.",
      "A corner plot in Indiranagar with mature rain trees. We placed the building to keep the trees and shade the west side.",
      "A central garden court links the open studio, the café and the library. Meeting rooms and focus pods sit on the quiet edges.",
      "Exposed concrete, Kota stone floors, perforated brick screens and timber. Heavy materials keep the building cool through long afternoons.",
      "Built in 11 months with local contractors. The brick screens were laid by hand to let breeze and soft light into every floor.",
    ]),
    rows: [
      [150, [[360, "Open studio", 420], [180, "Meeting rooms", 90], [180, "Focus pods", 60]]],
      [120, [[240, "Garden court", 150, "court"], [240, "Café & commons", 160], [240, "Library", 80]]],
      [150, [[160, "Reception", 70], [200, "Leadership", 110], [200, "Prototype lab", 140], [160, "Roof terrace", 120, "terrace"]]],
    ],
  },
  {
    slug: "athangudi-apartment", number: "04", name: "Athangudi Apartment", location: "Chennai, Tamil Nadu", year: "2023",
    typology: "Interiors", area: "240 m²", services: "Interiors, furniture",
    lead: "A family apartment with handmade Athangudi floors, teak screens and a calm, light palette that suits Chennai's heat.",
    steps: steps([
      "A couple with two children wanted an apartment that feels grounded and personal, with their grandmother's furniture at its heart.",
      "A sixth-floor apartment facing east, with a long balcony. We opened the walls to let the sea breeze pass through.",
      "A central living hall connects the foyer, balcony and kitchen. Bedrooms sit on the quiet side with teak sliding screens.",
      "Athangudi tiles from Chettinad, Kadappa stone, teak, cane and cotton. Each tile was chosen by hand and laid in a simple pattern.",
      "Built in 8 months with a small team of carpenters and tile masons. The family's old teak pieces were restored and reused.",
    ]),
    rows: [
      [160, [[220, "Primary bedroom", 30], [110, "Bathroom", 9], [190, "Bedroom 2", 20], [200, "Study", 16]]],
      [140, [[130, "Foyer", 12], [330, "Living & dining", 58], [260, "Balcony", 20, "terrace"]]],
      [120, [[260, "Kitchen", 24], [140, "Utility", 10], [120, "Pooja niche", 6], [200, "Guest room", 16]]],
    ],
  },
  {
    slug: "kalari-pavilion", number: "05", name: "Kalari Pavilion", location: "Kochi, Kerala", year: "2022",
    typology: "Cultural", area: "95 m²", services: "Architecture",
    lead: "A small open pavilion for dance and martial arts, with a deep sloping roof and a floor made for bare feet.",
    steps: steps([
      "A cultural trust asked for a simple, open space to host Kalaripayattu and Kathakali classes, with room for visitors to watch.",
      "A quiet plot beside a temple pond in Fort Kochi, shaded by old trees. We kept the building low so it sits below the tree line.",
      "A central practice floor is ringed by verandahs. A green room, store and tea verandah sit along the sides, and a small court welcomes visitors.",
      "Red oxide floors, laterite, rubberwood and a clay-tiled roof with deep eaves. The floor is soft underfoot and stays cool all day.",
      "Built in 6 months with local carpenters, who cut the roof timbers by hand. The pavilion opens fully to breeze and monsoon light.",
    ]),
    rows: [
      [120, [[240, "Green room", 14], [160, "Store", 8], [140, "Toilets", 6], [180, "Office", 10]]],
      [200, [[140, "West verandah", 12, "terrace"], [440, "Performance floor", 52], [140, "East verandah", 12, "terrace"]]],
      [100, [[240, "Entrance court", 30, "court"], [160, "Ticket desk", 6], [320, "Tea verandah", 20, "terrace"]]],
    ],
  },
  {
    slug: "malabar-filter-cafe", number: "06", name: "Malabar Filter Café", location: "Kozhikode, Kerala", year: "2021",
    typology: "Hospitality", area: "180 m²", services: "Architecture, interiors",
    lead: "A neighbourhood coffee house with a tree court, a small roastery and long benches made for slow mornings.",
    steps: steps([
      "The owners wanted a café that feels like a Malabar home, with filter coffee, a reading room and a place to sit under a tree.",
      "A 1950s tile-roofed house on a busy road. We kept its roof and walls and opened the middle into a small tree court.",
      "The café hall, tree court and reading room share one open floor. The roastery and kitchen sit at the back, with a street terrace in front.",
      "Reclaimed teak, red oxide floors, original Mangalore tiles and lime plaster. Old doors were reused as tables and shelves.",
      "Built in 5 months while the old roof stayed in place. Local craftspeople rebuilt the walls and repaired the timber.",
    ]),
    rows: [
      [140, [[240, "Kitchen", 30], [200, "Roastery", 24], [120, "Store & wash", 12], [160, "Office", 8]]],
      [180, [[320, "Café hall", 70], [200, "Tree court", 30, "court"], [200, "Reading room", 28]]],
      [100, [[160, "Entrance", 10, "terrace"], [260, "Counter", 20], [140, "Toilets", 8], [160, "Street terrace", 16, "terrace"]]],
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** The small shape the home page and lists use. */
export const toProject = (p: ProjectData) => ({
  number: p.number, name: p.name, location: p.location, year: p.year,
  typology: p.typology, area: p.area, href: `/projects/${p.slug}`,
});
