/**
 * All site copy and content lives here so it can be replaced in one place.
 * Anything marked [placeholder] below should be swapped for the photographer's
 * own details, prices and photographs before the site goes live.
 */

export const site = {
  // [placeholder] name shown in the header, footer and metadata
  name: "Your Name",
  role: "Photographer",
  // [placeholder] city / region
  location: "Based in [City]",
  // [placeholder] contact address — also used by every "email" link on the page
  email: "hello@example.com",
  availability: "Booking commissions and portrait sittings for [season].",
}

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
]

export const intro = {
  eyebrow: "Photography — [City]",
  // The italic word is wrapped in <em> by the page.
  headline: ["A quiet record of light,", "people and place."],
  body: "I photograph portraits, editorial stories and the landscape they sit in. Available light, unhurried framing, and the small details a room gives away when nobody is performing for the camera.",
  second:
    "Most of my work is made on location — homes, studios, coastlines and the walks in between. I keep the edit small and the colours honest.",
}

export const disciplines = [
  { title: "Portraits", note: "Sittings for individuals, families and artists." },
  { title: "Editorial", note: "Stories and commissions for print and digital." },
  { title: "Landscape", note: "Place, weather and the built environment." },
  { title: "Occasions", note: "Weddings, gatherings and quiet celebrations." },
]

export type Work = {
  id: string
  src: string
  width: number
  height: number
  alt: string
  title: string
  category: string
  /** column span on the 12-column desktop grid */
  span: string
}

/**
 * Photographs are free stock images from Unsplash, used while the site is a
 * demo. Replace them with your own work before publishing — see README.md.
 * Unsplash License: https://unsplash.com/license
 */
export const works: Work[] = [
  {
    id: "work-01",
    src: "/work/work-01.jpg",
    width: 2000,
    height: 1333,
    alt: "Snow-covered mountains reflected in a still lake beneath a cloudy sky.",
    title: "Frame 01",
    category: "Landscape",
    span: "lg:col-span-12",
  },
  {
    id: "work-02",
    src: "/work/work-02.jpg",
    width: 1600,
    height: 2000,
    alt: "Portrait of a woman looking towards the camera.",
    title: "Frame 02",
    category: "Portrait",
    span: "lg:col-span-6",
  },
  {
    id: "work-03",
    src: "/work/work-03.jpg",
    width: 1600,
    height: 2000,
    alt: "Close portrait of a man against a plain background.",
    title: "Frame 03",
    category: "Portrait",
    span: "lg:col-span-6",
  },
  {
    id: "work-04",
    src: "/work/work-04.jpg",
    width: 2000,
    height: 1333,
    alt: "Street-style editorial photograph of a person carrying shopping bags and wearing sunglasses.",
    title: "Frame 04",
    category: "Editorial",
    span: "lg:col-span-7",
  },
  {
    id: "work-05",
    src: "/work/work-05.jpg",
    width: 1600,
    height: 1600,
    alt: "A cup of coffee on a wooden table, seen from above.",
    title: "Frame 05",
    category: "Detail",
    span: "lg:col-span-5",
  },
  {
    id: "work-06",
    src: "/work/work-06.jpg",
    width: 1600,
    height: 2000,
    alt: "A person standing by the ocean under a wide blue sky.",
    title: "Frame 06",
    category: "Portrait",
    span: "lg:col-span-5",
  },
  {
    id: "work-07",
    src: "/work/work-07.jpg",
    width: 2000,
    height: 1333,
    alt: "Waves breaking on a beach at dusk.",
    title: "Frame 07",
    category: "Landscape",
    span: "lg:col-span-7 lg:self-end",
  },
]

/** Source of each stock photograph, for the credit notes in README.md. */
export const photoCredits = [
  { file: "hero.jpg", source: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d" },
  { file: "work-01.jpg", source: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606" },
  { file: "work-02.jpg", source: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
  { file: "work-03.jpg", source: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d" },
  { file: "work-04.jpg", source: "https://images.unsplash.com/photo-1483985988355-763728e1935b" },
  { file: "work-05.jpg", source: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085" },
  { file: "work-06.jpg", source: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f" },
  { file: "work-07.jpg", source: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
  { file: "about.jpg", source: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4" },
]

export type Tier = {
  name: string
  price: string
  unit: string
  description: string
  includes: string[]
}

/** [placeholder] prices and inclusions — edit to match real rates. */
export const pricing: Tier[] = [
  {
    name: "Sitting",
    price: "$450",
    unit: "from, 1 hour",
    description:
      "A single portrait session, on location or in the studio, with a calm edit.",
    includes: ["Up to 1 hour", "15 finished images", "Online gallery"],
  },
  {
    name: "Half day",
    price: "$1,200",
    unit: "from, 4 hours",
    description:
      "For editorial stories, small gatherings and families who need a little more time.",
    includes: ["Up to 4 hours", "60 finished images", "Usage licence"],
  },
  {
    name: "Full day",
    price: "$2,400",
    unit: "from, 8 hours",
    description:
      "A full commission, from first light to the last table setting, with room to follow the day.",
    includes: ["Up to 8 hours", "150 finished images", "Second location"],
  },
]

export const pricingNote =
  "Rates are a starting point and include editing. Travel beyond [region], prints and extended licensing are quoted separately."
