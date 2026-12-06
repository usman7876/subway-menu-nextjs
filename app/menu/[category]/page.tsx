import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CATEGORIES, SANDWICHES, PROTEIN_POCKETS, DELI_FAVES, BREAKFAST, BREAKFAST_NOTE,
  PERSONAL_PIZZA, SOUPS, SNACKS, COOKIES, DRINKS, SUB_OF_THE_DAY, getSandwichByName,
} from "@/lib/data";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import PriceNote from "@/components/PriceNote";
import { LastUpdated, FaqSection, CalCell } from "@/components/Shared";

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) return {};
  const title =
    cat.slug === "sub-of-the-day"
      ? "Subway Sub of the Day — Today's $4.99 Sub & Weekly Rotation"
      : `Subway ${cat.name} Menu — Prices & Calories (USA) 2026`;
  return pageMetadata({
    title,
    description: `${cat.intro} Last updated 6 December 2026.`,
    path: `/menu/${cat.slug}`,
    keywords: [`subway ${cat.name.toLowerCase()} menu`, "subway menu", "subway calories", "subway menu with prices"],
  });
}

function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line">
      <table className="w-full text-left text-sm">
        <thead className="bg-brand text-white">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-3 py-2">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
    </div>
  );
}

function PriceCell({ price, type }: { price: number | null; type?: string | null }) {
  if (price == null) return <span className="text-muted">Check in-store</span>;
  return (
    <span className="font-semibold">
      ${price.toFixed(2)}
      {type === "national-promo" && <span className="ml-1 text-xs font-normal text-muted">(promo)</span>}
      {type === "snapshot-nyc" && <span className="ml-1 text-xs font-normal text-muted">(snapshot)</span>}
    </span>
  );
}

function SandwichRows({ field }: { field: "sixInch" | "wrap" | "salad" | "bowl" }) {
  return (
    <>
      {SANDWICHES.map((s) => (
        <tr key={s.slug}>
          <td className="px-3 py-2">
            <Link href={`/menu/sandwiches/${s.slug}`} className="font-semibold text-brand hover:underline">
              {s.name}
            </Link>
            {s.participatingOnly && <span className="ml-2 text-xs text-muted">participating locations</span>}
          </td>
          <td className="px-3 py-2"><CalCell value={s.calories[field]} /></td>
          {field === "sixInch" && (
            <>
              <td className="px-3 py-2"><CalCell value={s.calories.footlong} /></td>
              <td className="px-3 py-2"><PriceCell price={s.price} type={s.priceType} /></td>
            </>
          )}
        </tr>
      ))}
    </>
  );
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();

  const faqs = [
    {
      q: `How many calories are in a Subway ${cat.name.toLowerCase()} item?`,
      a: `${cat.intro} See the table on this page for the calorie figure of each item, from Subway's official October 2026 nutrition data.`,
    },
    {
      q: "Does Subway publish national prices for this menu?",
      a: "No. Subway does not publish national menu prices. The only national prices are the advertised value-menu promos ($3.99 Deli Faves, $3.99 Protein Pockets, $4.99 Sub of the Day, $6.99 Meal of the Day). Other prices on this page are a labelled single-store snapshot from Subway, 165 Church St, New York, NY, checked 6 Dec 2026.",
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Full Menu", path: "/menu" },
              { name: cat.name, path: `/menu/${cat.slug}` },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs
        items={[{ name: "Home", href: "/" }, { name: "Full Menu", href: "/menu" }, { name: cat.name }]}
      />
      <h1 className="text-3xl font-extrabold">Subway {cat.name} Menu</h1>
      <p className="mt-2 max-w-3xl leading-relaxed">{cat.intro}</p>

      <div className="mt-6">
        {cat.slug === "sandwiches" && (
          <Table head={["Sandwich", "6-inch", "Footlong", "Price"]}>
            <SandwichRows field="sixInch" />
          </Table>
        )}
        {cat.slug === "wraps" && (
          <Table head={["Wrap (12-inch, Footlong meat portion)", "Calories"]}>
            <SandwichRows field="wrap" />
          </Table>
        )}
        {cat.slug === "salads" && (
          <Table head={["Salad (no bread)", "Calories"]}>
            <SandwichRows field="salad" />
          </Table>
        )}
        {cat.slug === "protein-bowls" && (
          <Table head={["Protein Bowl (Footlong meat portion, no bread)", "Calories"]}>
            <SandwichRows field="bowl" />
          </Table>
        )}
        {cat.slug === "protein-pockets" && (
          <Table head={["Protein Pocket (9-inch wrap pocket)", "Calories", "Price"]}>
            {PROTEIN_POCKETS.map((p) => (
              <tr key={p.slug}>
                <td className="px-3 py-2 font-semibold">{p.name}</td>
                <td className="px-3 py-2"><CalCell value={p.calories} /></td>
                <td className="px-3 py-2"><PriceCell price={p.price} type={p.priceType} /></td>
              </tr>
            ))}
          </Table>
        )}
        {cat.slug === "deli-faves" && (
          <>
            <Table head={["Deli Fave (6-inch)", "Price", "Note"]}>
              {DELI_FAVES.map((d) => (
                <tr key={d.slug}>
                  <td className="px-3 py-2 font-semibold">{d.name}</td>
                  <td className="px-3 py-2"><PriceCell price={d.price} type={d.priceType} /></td>
                  <td className="px-3 py-2 text-sm text-muted">{d.note}</td>
                </tr>
              ))}
            </Table>
            <p className="mt-3 text-sm text-muted">Footlong Deli Faves are $6.99 (the $3.99 6-inch price plus the $3 Footlong upgrade).</p>
          </>
        )}
        {cat.slug === "breakfast" && (
          <>
            <p className="mb-4 rounded-md bg-brand-light px-3 py-2 text-sm text-ink">{BREAKFAST_NOTE}</p>
            <Table head={["Breakfast sub", "6-inch Italian", "6-inch Flatbread", "12-inch Wrap"]}>
              {BREAKFAST.map((b) => (
                <tr key={b.slug}>
                  <td className="px-3 py-2 font-semibold">{b.name}</td>
                  <td className="px-3 py-2"><CalCell value={b.calories.sixInchItalian} /></td>
                  <td className="px-3 py-2"><CalCell value={b.calories.sixInchFlatbread} /></td>
                  <td className="px-3 py-2"><CalCell value={b.calories.wrap} /></td>
                </tr>
              ))}
            </Table>
            <p className="mt-3 text-sm text-muted">Footlong breakfast subs are double the 6-inch figure, per Subway&apos;s own rule.</p>
          </>
        )}
        {cat.slug === "personal-pizza" && (
          <Table head={["Personal Pizza (8-inch)", "Calories", "Price"]}>
            {PERSONAL_PIZZA.map((p) => (
              <tr key={p.slug}>
                <td className="px-3 py-2 font-semibold">{p.name}</td>
                <td className="px-3 py-2"><CalCell value={p.calories} /></td>
                <td className="px-3 py-2"><PriceCell price={p.price} type={p.priceType} /></td>
              </tr>
            ))}
          </Table>
        )}
        {cat.slug === "soups" && (
          <Table head={["Soup (8 oz bowl)", "Calories", "Price"]}>
            {SOUPS.map((s) => (
              <tr key={s.slug}>
                <td className="px-3 py-2 font-semibold">{s.name}</td>
                <td className="px-3 py-2"><CalCell value={s.calories} /></td>
                <td className="px-3 py-2"><PriceCell price={s.price} type={s.priceType} /></td>
              </tr>
            ))}
          </Table>
        )}
        {cat.slug === "snacks-sides-desserts" && (
          <Table head={["Item", "Calories", "Price"]}>
            {[...SNACKS, ...COOKIES].map((s) => (
              <tr key={s.name}>
                <td className="px-3 py-2 font-semibold">
                  {s.name}
                  {s.note && <span className="block text-xs font-normal text-muted">{s.note}</span>}
                </td>
                <td className="px-3 py-2"><CalCell value={s.calories} /></td>
                <td className="px-3 py-2"><PriceCell price={s.price} type={s.priceType} /></td>
              </tr>
            ))}
          </Table>
        )}
        {cat.slug === "drinks" && (
          <>
            <p className="mb-4 rounded-md bg-brand-light px-3 py-2 text-sm text-ink">{DRINKS.note}</p>
            <Table head={["Drink", "Calories", "Price"]}>
              {[...DRINKS.bottled, ...DRINKS.fountain, ...DRINKS.hot].map((d) => (
                <tr key={d.name}>
                  <td className="px-3 py-2 font-semibold">
                    {d.name}
                    {d.note && <span className="block text-xs font-normal text-muted">{d.note}</span>}
                  </td>
                  <td className="px-3 py-2"><CalCell value={d.calories} /></td>
                  <td className="px-3 py-2"><PriceCell price={d.price} type={d.priceType} /></td>
                </tr>
              ))}
            </Table>
          </>
        )}
        {cat.slug === "sub-of-the-day" && (
          <>
            <div className="rounded-lg border-2 border-accent bg-cream p-4">
              <p className="text-lg font-bold">Sub of the Day — $4.99 (6-inch) · Footlong $7.99</p>
              <p className="mt-1 text-sm">
                Meal of the Day — $6.99 (6-inch) · Footlong $9.99. {SUB_OF_THE_DAY.mealOfTheDay.includes}
              </p>
              <p className="mt-2 text-sm text-muted">{SUB_OF_THE_DAY.note}</p>
            </div>
            <div className="mt-6">
              <Table head={["Day", "Sub of the Day", "Calories (6-inch)", "Item page"]}>
                {SUB_OF_THE_DAY.rotation.map((r) => {
                  const item = getSandwichByName(r.item);
                  return (
                    <tr key={r.day}>
                      <td className="px-3 py-2 font-semibold">{r.day}</td>
                      <td className="px-3 py-2">{r.item}</td>
                      <td className="px-3 py-2"><CalCell value={item?.calories.sixInch ?? null} /></td>
                      <td className="px-3 py-2">
                        {item ? (
                          <Link href={`/menu/sandwiches/${item.slug}`} className="font-semibold text-brand hover:underline">
                            See {item.name} →
                          </Link>
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </Table>
            </div>
            <p className="mt-3 text-sm text-muted">
              Rotation verified on subway.com on 6 December 2026. The same
              rotation applies to the Meal of the Day.
            </p>
          </>
        )}
      </div>

      <div className="mt-10">
        <PriceNote />
      </div>
      <div className="mt-6">
        <LastUpdated />
      </div>
      <FaqSection faqs={faqs} />
    </div>
  );
}
