# Subway Menu (USA) — Data Notes

**Last checked: 6 December 2026.** All figures below are from the sources listed. Nothing is estimated, averaged, or copied from a third-party price/calorie site.

## Sources

1. **Subway's U.S. Nutrition Information, October 2026 edition** (official PDF, media.subway.com) — all sandwich, wrap, salad, bowl, protein pocket, breakfast, bread, cheese and sauce calories. Its own rule: a Footlong is two 6-inch servings, so Footlong calories are exactly 2× the 6-inch figure.
2. **subway.com/en-us/menunutrition/menu** — the 14 official category names, checked 6 Dec 2026.
3. **Live subway.com store menu, 6 Dec 2026** — Subway 19027-0, 165 Church St, New York, NY. Snack, soup, drink, cookie prices and calories; the Sub of the Day rotation; single-store snapshot prices. Nothing was ordered.
4. **Subway's official value-menu announcements (April–May 2026)** — $3.99 Deli Faves, $3.99 Protein Pockets, $4.99 Sub of the Day, $6.99 Meal of the Day.

## Prices — the honest rule

Subway publishes **no national menu prices**. The nutrition PDF contains no prices, and the menu hub shows none. Prices are set per restaurant.

- **National promo prices (advertised, participating restaurants):** Deli Faves 6-inch $3.99 / Footlong $6.99; Protein Pockets $3.99; Sub of the Day 6-inch $4.99 / Footlong $7.99; Meal of the Day 6-inch $6.99 / Footlong $9.99.
- **Single-store snapshot prices:** every other price on the site is from the one New York store above, checked 6 Dec 2026, and is labelled with the store and date on every page. Only three sandwiches carry a snapshot price (Steak Philly $7.99, Italian B.M.T. $7.59, Roast Beef $7.99) because those were the sandwich prices recorded at that store.
- **Everything else:** `price: null` and the site says "Check in-store — prices vary by location".

## What is verified

- 26 core sandwiches (6-inch + Footlong + wrap + salad + bowl calories), from the October 2026 PDF. Two gaps where the PDF gives no figure: Meatball Marinara salad calories and Veggie Delite bowl calories — both are `null` in `menu.json`, shown as "Not listed".
- Full nutrition (fat, sodium, carbs, protein) is published for the Italian B.M.T. only, because that was the only item for which full nutrition was included in the research data. All other items show calories only, with the other fields `null`.
- Snacks (15 items), cookies (6 flavours + 6 Pack Cookie Box), soups (3), drinks (10 bottled + 5 fountain + hot beverage) — from the live store menu. One discrepancy: the live menu shows White Chip Macadamia Nut Cookie at 220 cal; the PDF lists 210 cal. The live figure is used and the difference is noted in the data.
- Sub of the Day rotation Sun–Sat, verified on subway.com: Sun Spicy Italian, Mon Meatball Marinara, Tue Tuna, Wed Sweet Onion Chicken Teriyaki, Thu Oven-Roasted Turkey, Fri Black Forest Ham, Sat Italian B.M.T.
- Breakfast: 4 items × 3 formats, from the PDF, marked "at participating locations". **No breakfast hours claim is made anywhere** — no hours statement was found on subway.com, and the checked store offered no Breakfast category.
- Personal Pizza: Cheese only ($7.99 / 700 cal) — the only pizza on the live store menu.
- Fresh Fit builds (7) and Kids' Mini Subs (3) — from the PDF; shown on the Calories page, not as a live category (the checked store had no Fresh Fit for Kids category).
- Sliders (4) and sides Applesauce / Hash Browns — from the PDF, shown with a note that they were not on the live store menu.

## What was excluded, and why

- **Subway Series numbered builds** (#1 The Philly … #99 Homerun Ham): in the April 2025 nutrition data, absent from the October 2026 PDF and absent from the live store menu. Treated as discontinued/renamed.
- **Footlong Chocolate Chip Cookie / 1,330 cal**: no Footlong cookie on the live menu or in the October 2026 PDF. The figure comes only from third-party sites and is not published.
- **Personal Pizza Bacon / Meatball / Pepperoni**: in the PDF, but not on the live store menu.
- **Cheesy Garlic Steak, Spicy Nacho Chicken, The Beast, Fritos Chicken Enchilada**: third-party/delivery listings only, absent from the PDF and the live menu.
- **Breakfast all-day claim**: no statement found on subway.com (menu, store menu, nutrition page, official FAQ).

## Theme colours

Green `#00964A` and yellow `#FFC72C` are commonly cited Subway brand colours, used here as an approximation — the live-browser check could not read exact hex values from subway.com. No logo, no brand assets, no food photos: the wordmark is plain text ("SUBWAY MENU").

## How to update

Re-check the October 2026 PDF link and the live store menu, update `data/menu.json` (regenerate with `/tmp/gen_subway_data.py` if the structure changes), bump the date in `lib/site.ts` (`LAST_UPDATED` / `LAST_UPDATED_ISO`), and rebuild. Do not fill `null` fields from third-party sites.
