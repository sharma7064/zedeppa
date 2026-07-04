export type Product = {
  id: string;
  name: string;
  origin: string;
  altitude: string;
  description: string;
  priceCents: number;
  weight: string;
  accent: string;
};

export const products: Product[] = [
  {
    id: "kinnaur-reserve",
    name: "Kinnaur Reserve",
    origin: "Kinnaur, H.P.",
    altitude: "2,600 M+",
    description:
      "Our signature carton — deep-blush apples from the highest terraces of Kinnaur, where the cold comes earliest and the sugar runs deepest.",
    priceCents: 249900,
    weight: "5 KG Carton",
    accent: "var(--gold)",
  },
  {
    id: "shimla-classic",
    name: "Shimla Classic",
    origin: "Shimla, H.P.",
    altitude: "2,200 M+",
    description:
      "The variety that built the valley's reputation. Crisp, bright, and reliably exceptional — a carton for everyday indulgence.",
    priceCents: 189900,
    weight: "5 KG Carton",
    accent: "var(--apple)",
  },
  {
    id: "royal-delight",
    name: "Royal Delight",
    origin: "Sangla Valley",
    altitude: "2,500 M+",
    description:
      "Honeyed and dense, picked at the last possible week of the season for maximum depth of flavour. Limited harvest.",
    priceCents: 279900,
    weight: "5 KG Carton",
    accent: "var(--glow)",
  },
  {
    id: "gift-box",
    name: "The Alpenglow Gift Box",
    origin: "Shimla & Kinnaur",
    altitude: "2,500 M+",
    description:
      "Twelve apples, hand-selected and individually wrapped in tissue, presented in a branded carton box. Built for gifting.",
    priceCents: 349900,
    weight: "12 Apples",
    accent: "var(--gold-deep)",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(cents / 100);
}
