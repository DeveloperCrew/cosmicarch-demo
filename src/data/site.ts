import { projects, toProject } from "./projects";

export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Cosmic",
  description:
    "An architecture and interior studio shaping homes, hotels and places to work.",
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Studio", href: "/studio" },
  { label: "Services", href: "/services" },
];

export const headerCta = { label: "Start a project", href: "/#contact" } as const;

export const heroContent = {
  meta: {
    left: "Architecture and interiors",
    center: "Kundapura and Bengaluru, since 2012",
    right: "Selected work, 2016 to 2026",
  },
  headlineTop: "Quiet rooms",
  headlineBottom: "lasting light.",
  intro:
    "An architecture and interior studio shaping homes, hotels and places to work, with a slow and material first approach.",
  cta: { label: "Explore the work", href: "/projects" },
  image: {
    src: "/images/hero.webp",
    alt: "Tulasi Courtyard House in Kundapura, a tiled-roof house among coconut palms and paddy fields",
  },
  footer: {
    left: { label: "Scroll to explore", href: "#projects" },
    right: "Featured: Tulasi Courtyard House, Kundapura, 2025",
  },
} as const;

export interface StudyStep {
  number: string;
  label: string;
}

export const lightStudyContent = {
  id: "studio",
  label: "Light study",
  titleLines: ["From the", "first sketch to", "evening light."],
  text: "Every house starts as a pencil sketch. Scroll to watch it become a model, take on timber, glass and water, then catch the evening sun.",
  steps: [
    { number: "01", label: "Sketch" },
    { number: "02", label: "Model" },
    { number: "03", label: "Materials" },
    { number: "04", label: "Light" },
  ] satisfies StudyStep[],
} as const;

export const aboutContent = {
  id: "about",
  label: "About the studio",
  statementStrong:
    "We design homes, hotels and workplaces around light, proportion and the way people really live.",
  statementMuted:
    "Every project starts as a line on paper and ends as a place that feels calm, honest and built to last.",
  image: {
    src: "/images/studio.webp",
    alt: "A linen armchair beside a travertine side table in a quiet, plastered room",
  },
  stats: [
    { value: "14", label: "Years shaping homes, hotels and places of work" },
    { value: "160+", label: "Projects completed across nine countries" },
    { value: "38", label: "Architects, interior designers and makers in two studios" },
  ],
  quote:
    "Design is not only what you see. It is how a room feels at seven in the morning and again at midnight.",
  link: { label: "Meet the studio", href: "/studio" },
} as const;

export interface Project {
  number: string;
  name: string;
  location: string;
  year: string;
  typology: string;
  area: string;
  href: string;
}

export const projectsContent = {
  id: "projects",
  label: "Selected work",
  range: "Houses, hotels and workplaces across South India, 2021 to 2025",
  indexLink: { label: "Full index of 6 projects", href: "/projects" },
  featured: {
    label: "Featured project",
    description:
      "A courtyard house of laterite and timber, organised around an old mango tree and the evening light.",
    image: {
      src: "/images/case-1.webp",
      alt: "Tulasi Courtyard House with a clay-tiled roof, a timber-screened balcony and a tall arched window",
    },
    project: toProject(projects[0]) satisfies Project,
    cta: "View project",
  },
  index: projects.slice(1).map(toProject) satisfies Project[],
  footer: {
    cta: { label: "See the full index", href: "/projects" },
    note: "Six projects, from Kundapura to Kochi",
  },
} as const;

export const planStudyContent = {
  id: "plan-study",
  label: "Plan study",
  titleLines: ["Every room starts", "as a line on a plan."],
  text: "Before materials and light, there is the plan. Scroll to watch Tulasi Courtyard House drawn the way we draw every project: walls, openings, dimensions, furniture, then the ideas behind it.",
  cta: { label: "View the project", href: "/projects/tulasi-courtyard-house" },
  steps: [
    { number: "01", label: "Walls" },
    { number: "02", label: "Openings" },
    { number: "03", label: "Dimensions" },
    { number: "04", label: "Furniture" },
    { number: "05", label: "Notes" },
  ] satisfies StudyStep[],
  notes: [
    "Morning sun reaches the kitchen first",
    "Every room opens onto the courtyard",
    "The old mango tree stays where it grew",
  ],
} as const;

export const compareContent = {
  id: "compare",
  label: "From drawing to built",
  titleLines: ["Drawn", "then built"],
  text: "Every room we hand over existed first as a drawing. Slide across Athangudi Apartment to see how closely the finished apartment follows the section we drew on day one.",
  hint: "Drag the line to compare",
  caption: "Athangudi Apartment, Chennai, 2023",
  before: {
    label: "Drawing",
    src: "/images/linen-drawing.webp",
    alt: "Pencil section drawing of the Athangudi Apartment stair and double-height living room, with orange dimensions",
  },
  after: {
    label: "Built",
    src: "/images/linen-built.webp",
    alt: "The finished Athangudi Apartment living room with an oak stair, a linen sofa and tall garden glazing",
  },
} as const;

export interface Discipline {
  number: string;
  title: string;
  description: string;
  tags: string;
  image: { src: string; alt: string };
}

export const disciplinesContent = {
  id: "disciplines",
  label: "Disciplines",
  titleLines: ["One studio, from the", "first line to the last chair."],
  text: "Most clients come to us for one thing and stay for the rest. Architecture, interiors, renovation and the objects inside are drawn by the same small team.",
  items: [
    {
      number: "01",
      title: "Architecture",
      description:
        "New houses, extensions and small buildings, from the first site visit to the last inspection.",
      tags: "Feasibility, concept, permits, site supervision",
      image: {
        src: "/images/discipline-01.webp",
        alt: "A tall timber-framed window set deep in a plastered wall above a concrete bench with a folded throw",
      },
    },
    {
      number: "02",
      title: "Interiors",
      description:
        "Complete interiors for homes, hotels and restaurants, down to the light fittings and fabric.",
      tags: "Space planning, joinery, lighting, styling",
      image: {
        src: "/images/discipline-02.webp",
        alt: "A linen sofa beside an oak cube table with a dried branch in a ceramic vase, in soft window light",
      },
    },
    {
      number: "03",
      title: "Renovation",
      description:
        "Careful work on existing buildings, keeping what has character and fixing what does not.",
      tags: "Surveys, heritage advice, structure, restoration",
      image: {
        src: "/images/discipline-03.webp",
        alt: "A slim black steel window set into an old limestone wall above a flagstone path",
      },
    },
    {
      number: "04",
      title: "Objects",
      description:
        "Furniture and fittings designed for our own projects and made with local workshops.",
      tags: "Tables, lighting, hardware, small editions",
      image: {
        src: "/images/discipline-04.webp",
        alt: "A brass table lamp with a linen shade on a travertine side table, beside a small dark bowl",
      },
    },
  ] satisfies Discipline[],
} as const;

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  text: string;
  /** Image shown on the left while this step is in view. */
  image: { src: string; alt: string };
  stage: string;
  caption: string;
}

export const processContent = {
  id: "services",
  label: "How we work",
  titleLines: ["Five steps from the first", "visit to the day you move in."],
  // NOTE: steps 02, 03 and 05 reuse other site photos as stand-ins.
  // Replace their `image.src` with dedicated photos when you have them.
  steps: [
    {
      number: "01",
      title: "First visit",
      duration: "1 to 2 weeks",
      text: "We walk the site or the rooms with you, listen, measure and photograph. You leave with a short brief written in your own words.",
      image: { src: "/images/process-01.webp", alt: "A hand-drawn plan on tracing paper beside a tape measure and two pencils" },
      stage: "Stage 01",
      caption: "Sketch on tracing paper",
    },
    {
      number: "02",
      title: "Concept",
      duration: "3 to 6 weeks",
      text: "Sketches, simple card models and a first idea of cost, so we agree on direction before anything becomes expensive.",
      image: { src: "/images/process-02.webp", alt: "Pencil section drawing of a double-height room with a stair" },
      stage: "Stage 02",
      caption: "Concept section drawing",
    },
    {
      number: "03",
      title: "Design and permits",
      duration: "2 to 4 months",
      text: "Detailed drawings, materials and planning applications, coordinated with engineers from the very start.",
      image: { src: "/images/process-03.webp", alt: "Courtyard of a house with an old mango tree" },
      stage: "Stage 03",
      caption: "Courtyard studied in detail",
    },
    {
      number: "04",
      title: "Construction",
      duration: "6 to 14 months",
      text: "We are on site every week with the builder, checking details, samples and the budget, so nothing is decided by accident.",
      image: { src: "/images/process-04.webp", alt: "Concrete walls and timber screens under construction among pine trees" },
      stage: "Stage 04",
      caption: "Formwork and first walls",
    },
    {
      number: "05",
      title: "Handover",
      duration: "2 to 4 weeks",
      text: "Snagging, styling and a final walk through together. We come back after a year to see how the place is being lived in.",
      image: { src: "/images/process-05.webp", alt: "A linen armchair beside a travertine side table in a finished room" },
      stage: "Stage 05",
      caption: "The finished room",
    },
  ] satisfies ProcessStep[],
} as const;

export interface Material {
  name: string;
  origin: string;
  note: string;
  image: { src: string; alt: string };
}

// NOTE: Concrete, Brushed brass, Terrazzo and Stoneware use generated stand-in
// textures and placeholder copy. Replace them with real photos and wording.
export const materialsContent = {
  id: "materials",
  label: "Material library",
  titleLines: ["Eight materials we", "keep coming back to."],
  text: "We would rather use a few honest materials well than many badly. Each one is chosen to age slowly and to look better after ten years of use.",
  items: [
    {
      name: "Concrete",
      origin: "Aarhus, DK",
      note: "Board-marked, cast in place",
      image: { src: "/images/material-concrete.webp", alt: "Board-marked cast concrete with faint horizontal joints" },
    },
    {
      name: "Walnut",
      origin: "Ohio, US",
      note: "Black walnut, hard wax oil",
      image: { src: "/images/material-walnut.webp", alt: "Dark black walnut veneer with a flowing grain" },
    },
    {
      name: "Travertine",
      origin: "Tivoli, IT",
      note: "Roman travertine, honed and filled",
      image: { src: "/images/material-travertine.webp", alt: "Honed cream travertine with soft bands and small pores" },
    },
    {
      name: "Pale oak",
      origin: "Jutland, DK",
      note: "European oak, white oiled",
      image: { src: "/images/material-pale-oak.webp", alt: "White oiled European oak boards with a fine straight grain" },
    },
    {
      name: "Limewash",
      origin: "Alentejo, PT",
      note: "Lime plaster in three coats",
      image: { src: "/images/material-limewash.webp", alt: "Soft white lime plaster with visible brush strokes" },
    },
    {
      name: "Brushed brass",
      origin: "Birmingham, UK",
      note: "Solid brass, left unlacquered",
      image: { src: "/images/material-brass.webp", alt: "Brushed solid brass with fine horizontal lines" },
    },
    {
      name: "Terrazzo",
      origin: "Venice, IT",
      note: "Cast terrazzo, honed",
      image: { src: "/images/material-terrazzo.webp", alt: "Cast terrazzo with small chips of marble in warm and grey tones" },
    },
    {
      name: "Stoneware",
      origin: "Faro, PT",
      note: "Hand-glazed, fired twice",
      image: { src: "/images/material-stoneware.webp", alt: "Speckled sand-coloured stoneware glaze" },
    },
  ] satisfies Material[],
} as const;

export const footerContent = {
  // NOTE: placeholder email and legal links. Replace with the real ones.
  email: "hello@cosmic.studio",
  links: [
    { label: "Home", href: "/#top" },
    { label: "Projects", href: "/projects" },
    { label: "Studio", href: "/studio" },
    { label: "Services", href: "/services" },
  ] satisfies NavItem[],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
  ] satisfies NavItem[],
  credit: { prefix: "© 2026 by", name: "SOZOQ", href: "https://sozoq.in", suffix: "All rights reserved." },
} as const;
