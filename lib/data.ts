import menu from "@/data/menu.json";

export type PriceType = "national-promo" | "snapshot-nyc" | null;

export interface Sandwich {
  slug: string;
  name: string;
  group: string;
  description: string;
  participatingOnly: boolean;
  verified: boolean;
  lastChecked: string;
  price: number | null;
  priceType: PriceType;
  snapshot: { store: string; date: string; label: string } | null;
  calories: {
    sixInch: number;
    footlong: number;
    wrap: number | null;
    salad: number | null;
    bowl: number | null;
  };
  nutrition6: {
    calories: number;
    fat: number | null;
    sodium: number | null;
    carbs: number | null;
    protein: number | null;
  };
}

export interface SimpleItem {
  name: string;
  calories: number | null;
  price: number | null;
  priceType?: PriceType;
  snapshot?: { store: string; date: string; label: string } | null;
  note?: string;
  size?: string;
  slug?: string;
}

export const SANDWICHES = menu.sandwiches as Sandwich[];
export const PROTEIN_POCKETS = menu.proteinPockets as SimpleItem[];
export const DELI_FAVES = menu.deliFaves as SimpleItem[];
export const BREAKFAST = menu.breakfast as Array<{
  slug: string;
  name: string;
  calories: { sixInchItalian: number; sixInchFlatbread: number; wrap: number };
}>;
export const BREAKFAST_NOTE = menu.breakfastNote as string;
export const PERSONAL_PIZZA = menu.personalPizza as SimpleItem[];
export const SOUPS = menu.soups as SimpleItem[];
export const SNACKS = menu.snacks as SimpleItem[];
export const COOKIES = menu.cookies as SimpleItem[];
export const DRINKS = menu.drinks as {
  bottled: SimpleItem[];
  fountain: SimpleItem[];
  hot: SimpleItem[];
  note: string;
};
export const SUB_OF_THE_DAY = menu.subOfTheDay as {
  price6: number;
  priceFootlong: number;
  rotation: Array<{ day: string; item: string }>;
  mealOfTheDay: { price6: number; priceFootlong: number; includes: string; note: string };
  note: string;
};
export const BREADS = menu.breads as Array<{ name: string; calories: number }>;
export const CHEESES = menu.cheeses as Array<{ name: string; calories: number }>;
export const SAUCES = menu.sauces as Array<{ name: string; calories: number }>;
export const FRESH_FIT = menu.freshFit as Array<{ name: string; calories: number }>;
export const FRESH_FIT_NOTE = menu.freshFitNote as string;
export const KIDS_MINI_SUBS = menu.kidsMiniSubs as Array<{ name: string; calories: number }>;
export const KIDS_NOTE = menu.kidsNote as string;
export const SLIDERS = menu.sliders as SimpleItem[];
export const SLIDERS_NOTE = menu.slidersNote as string;
export const SIDES = menu.sides as SimpleItem[];
export const EXCLUDED = menu.excluded as Array<{ item: string; reason: string }>;
export const PRICE_POLICY = (menu.meta as { pricePolicy: string }).pricePolicy;

export function getSandwich(slug: string): Sandwich | undefined {
  return SANDWICHES.find((s) => s.slug === slug);
}

export function getSandwichByName(name: string): Sandwich | undefined {
  return SANDWICHES.find((s) => s.name === name);
}

export function priceLabel(item: { price: number | null; priceType: PriceType }): string {
  if (item.price == null) return "Check in-store — prices vary by location";
  if (item.priceType === "national-promo")
    return `$${item.price.toFixed(2)} — advertised national promo price, at participating restaurants`;
  return `$${item.price.toFixed(2)} — single-store snapshot, see note below`;
}

export const CATEGORIES: Array<{
  slug: string;
  name: string;
  short: string;
  intro: string;
}> = [
  {
    slug: "sandwiches",
    name: "Sandwiches",
    short: "26 sandwiches, 6-inch and Footlong",
    intro:
      "All 26 Subway sandwiches in the US, with 6-inch and Footlong calories from Subway's official October 2026 nutrition data. Prices are not published nationally by Subway — only the three sandwiches below carry a labelled single-store snapshot price.",
  },
  {
    slug: "wraps",
    name: "Wraps",
    short: "The same 26 sandwiches as 12-inch wraps",
    intro:
      "Every Subway sandwich is also available as a 12-inch wrap with a Footlong meat portion. Calories below are from Subway's official October 2026 nutrition data.",
  },
  {
    slug: "salads",
    name: "Salads",
    short: "The same 26 sandwiches as salads, no bread",
    intro:
      "Every Subway sandwich is also available as a salad, with no bread. Calories below are from Subway's official October 2026 nutrition data; dressing is not included unless noted.",
  },
  {
    slug: "protein-bowls",
    name: "Protein Bowls",
    short: "The same 26 sandwiches as bowls, no bread",
    intro:
      "Every Subway sandwich is also available as a Protein Bowl with a Footlong meat portion and no bread. Calories below are from Subway's official October 2026 nutrition data.",
  },
  {
    slug: "protein-pockets",
    name: "Protein Pockets",
    short: "4 pockets, all $3.99",
    intro:
      "Four Protein Pockets in a 9-inch wrap pocket, all $3.99 at participating restaurants — one of Subway's advertised national value prices. Calories are from Subway's official October 2026 nutrition data.",
  },
  {
    slug: "deli-faves",
    name: "Deli Faves",
    short: "4 value subs, all $3.99 for a 6-inch",
    intro:
      "Subway's Deli Faves value menu: four 6-inch subs for $3.99, Footlong $6.99, at participating restaurants. This is an advertised national promo price, not a store snapshot.",
  },
  {
    slug: "breakfast",
    name: "Breakfast",
    short: "4 breakfast subs, at participating locations",
    intro:
      "Four breakfast subs from Subway's October 2026 nutrition data, each in three formats. Breakfast is listed as available at participating locations; no hours are claimed on this site because Subway publishes no breakfast hours statement.",
  },
  {
    slug: "personal-pizza",
    name: "Personal Pizza",
    short: "Cheese only, on the live menu",
    intro:
      "The only personal pizza on the live Subway store menu checked on 6 December 2026 is the Cheese pizza. The nutrition PDF lists three more, but they were not on the live menu, so they are not listed here as live items.",
  },
  {
    slug: "soups",
    name: "Soups",
    short: "3 soups, 8 oz bowls",
    intro:
      "Three soups in 8 oz bowls, with calories from Subway's official October 2026 nutrition data and prices from a single-store snapshot labelled below.",
  },
  {
    slug: "snacks-sides-desserts",
    name: "Snacks, Sides & Desserts",
    short: "Chips, nachos and cookies",
    intro:
      "Chips, nachos and cookies from the live Subway store menu checked on 6 December 2026, with calories and single-store snapshot prices labelled below.",
  },
  {
    slug: "drinks",
    name: "Drinks",
    short: "Bottled and fountain drinks, with calories",
    intro:
      "Bottled and fountain drinks from the live Subway store menu checked on 6 December 2026. Calories are shown on subway.com for drinks, and are included here with single-store snapshot prices.",
  },
  {
    slug: "sub-of-the-day",
    name: "Sub of the Day",
    short: "$4.99 6-inch, $6.99 Meal of the Day",
    intro:
      "One sandwich a day for $4.99 as a 6-inch, and the same sandwich as a $6.99 Meal of the Day with a side and a drink. Advertised national promo prices at participating restaurants.",
  },
];
