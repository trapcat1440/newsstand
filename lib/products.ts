export interface Product {
  id: string
  name: string
  tagline: string
  description: string
  category: string
  issue: string
  priceInCents: number
  originalPriceInCents?: number
  image: string
  accent: string
}

// Source of truth for the newsstand. All product UI reads from this array,
// and the checkout session validates the price server-side by looking up
// the product id here — the client can never set its own price.
export const PRODUCTS: Product[] = [
   {
    id: "Home",
    name: "The Excellent Place",
    tagline: "Avenue52 NY releasing the excellent place magazine strikes into architecture endavour with classy chairs and sofas..",
    description:
      "Avenue52 NY releasing the excellent place magazine strikes into architecture endavour with classy chairs and sofas..",
    category: "Home & Room",
    issue: "Issue NEW",
    originalPriceInCents: 3599,
    priceInCents: 2199,
    image: "/covers/The Excellent Place(Edited) (Magazines (Large)).jpeg",
    accent: "oklch(0.55 0.2 260)",
},
  {
    id: "Archaeology",
    name: "Archaeology",
    tagline: "Archaeology magazine brings the ancient world to life. Archaeology offers readers incisive reporting, vivid storytelling, compelling photography -- and the latest news from around the globe -- all devoted to exploring the world's ancient pas.",
    description:
      "Archaeology magazine brings the ancient world to life. Archaeology offers readers incisive reporting, vivid storytelling, compelling photography -- and the latest news from around the globe -- all devoted to exploring the world's ancient pas.",
    category: "Nature & Animal",
    issue: "Issue NEW",
    originalPriceInCents: 3599,
    priceInCents: 2199,
    image: "/covers/Archaeology-514.jpeg",
    accent: "oklch(0.55 0.2 260)",
  },
  {
    id: "BOMB Magazine",
    name: "BOMB Magazine",
    tagline: "Conversations between artists, writers, directors, and musicians since 1981. Covers new art, writing, theater and film. Publishes interviews with people in the arts and publishes contemporary fiction and original artwork.",
    description:
      "Conversations between artists, writers, directors, and musicians since 1981. Covers new art, writing, theater and film. Publishes interviews with people in the arts and publishes contemporary fiction and original artwork.",
    category: "Entertainment",
    issue: "Issue NEW",
    originalPriceInCents: 7999,
    priceInCents: 6599,
    image: "/covers/Bomb Magazine-40048.jpeg",
    accent: "oklch(0.62 0.24 25)",
  },
  {
    id: "Boating",
    name: "Boating",
    tagline: "For the informed powerboat and power-oriented yachting enthusiast, saltwater or freshwater. If you own a boat or are thinking of buying one. Boating is a must publication for all boat owners..",
    description:
      "For the informed powerboat and power-oriented yachting enthusiast, saltwater or freshwater. If you own a boat or are thinking of buying one. Boating is a must publication for all boat owners.",
    category: "Daily Life",
    issue: "Issue NEW",
    originalPriceInCents: 5899,
    priceInCents: 3999,
    image: "/covers/Boating-228.jpeg",
    accent: "oklch(0.75 0.16 85)",
  },
  {
    id: "Adult",
    name: "Barely Legal ",
    tagline: "Barely Legal can be described in three words: girls, girls, girls. Need three more words?",
    description:
      "Barely Legal can be described in three words: girls, girls, girls. Need three more words?.",
    category: "Adult",
    issue: "Issue NEW",
    originalPriceInCents: 19899,
    priceInCents: 16099,
    image: "/covers/Barely Legal (no DVD)-40058.jpeg",
    accent: "oklch(0.5 0.02 240)",
  },
  {
    id: "Gardening",
    name: "Fine Gardening",
    tagline: "Covers fundamentals & practical design ideas, as well as how to care for specific plants, build garden structures, handle trouble spots in the garden & keep a healthy lawn. Written by first hand gardeners.",
    description:
      "Covers fundamentals & practical design ideas, as well as how to care for specific plants, build garden structures, handle trouble spots in the garden & keep a healthy lawn. Written by first hand gardeners.",
    category: "Garden",
    issue: "Issue NEW",
    originalPriceInCents: 4099,
    priceInCents: 2895,
    image: "/covers/Fine Gardening-1114.jpeg",
    accent: "oklch(0.55 0.15 155)",
  },
  {
    id: "Media",
    name: "Forbes",
    tagline: "Edited for management in U.S. corporations and those aspiring to senior executive positions. Provides readers with a broad range of information useful in their business and personal lives.",
    description:
      "Edited for management in U.S. corporations and those aspiring to senior executive positions. Provides readers with a broad range of information useful in their business and personal lives..",
    category: " Media",
    issue: "Issue NEW",
    originalPriceInCents: 4599,
    priceInCents: 3999,
    image: "/covers/Forbes-55.jpeg",
    accent: "oklch(0.6 0.22 350)",
  },
  {
    id: "Family & Kids",
    name: "Highlights",
    tagline: "Every issue of Highlights offers ‘Fun with a Purpose’—rich, thoughtful content that helps them grow to become curious, creative, caring, and confident. Kids will love the stories, articles, games, puzzles, riddles, recipes, crafts, and activities. Ages 6-12",
    description:
      "Every issue of Highlights offers ‘Fun with a Purpose’—rich, thoughtful content that helps them grow to become curious, creative, caring, and confident. Kids will love the stories, articles, games, puzzles, riddles, recipes, crafts, and activities. Ages 6-12.",
    category: "Kids & Family",
    issue: "Issue NEW",
    originalPriceInCents: 8599,
    priceInCents: 5299,
    image: "/covers/Highlights-40245.jpeg",
    accent: "oklch(0.5 0.13 160)",
  },
  {
    id: "Government",
    name: "Newsmax",
    tagline: "Newsmax Magazine is the one source that brings you in-depth cover stories, unvarnished truth you deserve, and hard hitting investigative reports that you can't find in mainstream media outlets.",
    description:
      "Newsmax Magazine is the one source that brings you in-depth cover stories, unvarnished truth you deserve, and hard hitting investigative reports that you can't find in mainstream media outlets.",
    category: "Government",
    issue: "Issue NEW",
    originalPriceInCents: 8999,
    priceInCents: 7599,
    image: "/covers/Newsmax-54222.jpeg",
    accent: "oklch(0.55 0.24 310)",
  },
]

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id)
}

export function formatPrice(priceInCents: number) {
  return `$${(priceInCents / 100).toFixed(2)}`
}
