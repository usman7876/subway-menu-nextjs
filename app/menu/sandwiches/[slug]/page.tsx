import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SANDWICHES, getSandwich, priceLabel } from "@/lib/data";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd, buildMenuItemJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import PriceNote from "@/components/PriceNote";
import { LastUpdated, FaqSection, CalCell } from "@/components/Shared";

export async function generateStaticParams() {
  return SANDWICHES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getSandwich(slug);
  if (!item) return {};
  const priceText = item.price != null
    ? `$${item.price.toFixed(2)} (single-store snapshot)`
    : "price varies by location";
  return pageMetadata({
    title: `${item.name} Calories, Nutrition & Price (2026)`,
    description: `How many calories in a ${item.name} from Subway? ${item.calories.sixInch} cal for a 6-inch, ${item.calories.footlong} cal for a Footlong, plus wrap, salad and bowl calories — from Subway's official October 2026 data. ${priceText}.`,
    path: `/menu/sandwiches/${item.slug}`,
    keywords: [
      `${item.name.toLowerCase()} calories`,
      `${item.name.toLowerCase()} price`,
      "subway menu",
      "subway calories",
    ],
  });
}

export default async function ItemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getSandwich(slug);
  if (!item) notFound();
  const related = SANDWICHES.filter((s) => s.group === item.group && s.slug !== item.slug).slice(0, 4);
  const n = item.nutrition6;
  const hasNutrition = n.fat != null || n.sodium != null || n.carbs != null || n.protein != null;

  const faqs = [
    {
      q: `How many calories are in a 6-inch ${item.name}?`,
      a: `A 6-inch ${item.name} has ${item.calories.sixInch} calories, from Subway's official October 2026 nutrition data. A Footlong has ${item.calories.footlong} calories — exactly double, per Subway's own rule.`,
    },
    {
      q: `How much does a ${item.name} cost?`,
      a:
        item.price != null
          ? `Subway does not publish national prices. At the single store checked for this site (Subway, 165 Church St, New York, NY, 6 Dec 2026) it was $${item.price.toFixed(2)}. Your local price will differ — check in-store or in the Subway app.`
          : `Subway does not publish national prices, and no single-store snapshot price was recorded for the ${item.name}. Check in-store or in the Subway app — prices vary by location.`,
    },
    {
      q: `Can I get the ${item.name} as a wrap, salad or bowl?`,
      a: `Yes. As a 12-inch wrap it has ${item.calories.wrap ?? "unlisted"} calories${
        item.calories.salad != null ? `, as a salad ${item.calories.salad} calories` : ", and its salad calories are not listed in Subway's October 2026 data"
      }${
        item.calories.bowl != null ? `, and as a Protein Bowl ${item.calories.bowl} calories` : ", and its bowl calories are not listed in Subway's October 2026 data"
      }.`,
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
              { name: "Sandwiches", path: "/menu/sandwiches" },
              { name: item.name, path: `/menu/sandwiches/${item.slug}` },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildMenuItemJsonLd({
              name: item.name,
              description: item.description,
              path: `/menu/sandwiches/${item.slug}`,
              calories: item.calories.sixInch,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Full Menu", href: "/menu" },
          { name: "Sandwiches", href: "/menu/sandwiches" },
          { name: item.name },
        ]}
      />
      <p className="text-sm font-bold uppercase tracking-wide text-brand">{item.group}</p>
      <h1 className="mt-1 text-3xl font-extrabold">{item.name}</h1>
      <p className="mt-2 max-w-3xl leading-relaxed">{item.description}</p>
      {item.participatingOnly && (
        <p className="mt-2 rounded-md bg-brand-light px-3 py-2 text-sm font-semibold text-ink">
          Available at participating locations only.
        </p>
      )}

      <section className="mt-6">
        <h2 className="text-xl font-bold">Calories — {item.name}</h2>
        <div className="mt-3 overflow-x-auto rounded-lg border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand text-white">
              <tr><th className="px-3 py-2">Size / format</th><th className="px-3 py-2">Calories</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr><td className="px-3 py-2 font-semibold">6-inch</td><td className="px-3 py-2"><CalCell value={item.calories.sixInch} /></td></tr>
              <tr><td className="px-3 py-2 font-semibold">Footlong</td><td className="px-3 py-2"><CalCell value={item.calories.footlong} /></td></tr>
              <tr><td className="px-3 py-2 font-semibold">12-inch Wrap (Footlong meat portion)</td><td className="px-3 py-2"><CalCell value={item.calories.wrap} /></td></tr>
              <tr><td className="px-3 py-2 font-semibold">Salad (no bread)</td><td className="px-3 py-2"><CalCell value={item.calories.salad} /></td></tr>
              <tr><td className="px-3 py-2 font-semibold">Protein Bowl (Footlong meat portion, no bread)</td><td className="px-3 py-2"><CalCell value={item.calories.bowl} /></td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-sm text-muted">
          Calories are for the standard build, from Subway&apos;s official
          October 2026 nutrition data. Salad calories exclude dressing unless
          noted. Values may vary slightly by season, supplier, region and
          assembly.
        </p>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold">Nutrition — 6-inch {item.name}</h2>
        {hasNutrition ? (
          <div className="mt-3 overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand text-white">
                <tr><th className="px-3 py-2">Nutrient</th><th className="px-3 py-2">6-inch</th><th className="px-3 py-2">Footlong</th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                <tr><td className="px-3 py-2">Calories</td><td className="px-3 py-2 font-semibold">{n.calories}</td><td className="px-3 py-2 font-semibold">{n.calories * 2}</td></tr>
                <tr><td className="px-3 py-2">Fat</td><td className="px-3 py-2">{n.fat != null ? `${n.fat} g` : "Not listed"}</td><td className="px-3 py-2">{n.fat != null ? `${n.fat * 2} g` : "Not listed"}</td></tr>
                <tr><td className="px-3 py-2">Sodium</td><td className="px-3 py-2">{n.sodium != null ? `${n.sodium.toLocaleString()} mg` : "Not listed"}</td><td className="px-3 py-2">{n.sodium != null ? `${(n.sodium * 2).toLocaleString()} mg` : "Not listed"}</td></tr>
                <tr><td className="px-3 py-2">Carbohydrates</td><td className="px-3 py-2">{n.carbs != null ? `${n.carbs} g` : "Not listed"}</td><td className="px-3 py-2">{n.carbs != null ? `${n.carbs * 2} g` : "Not listed"}</td></tr>
                <tr><td className="px-3 py-2">Protein</td><td className="px-3 py-2">{n.protein != null ? `${n.protein} g` : "Not listed"}</td><td className="px-3 py-2">{n.protein != null ? `${n.protein * 2} g` : "Not listed"}</td></tr>
              </tbody>
            </table>
          </div>
        ) : (
          <p className="mt-3 rounded-md bg-cream px-3 py-2 text-sm leading-relaxed">
            Full nutrition (fat, sodium, carbohydrates and protein) for this
            item was not included in the research data used for this site, so
            it is not published here rather than estimated. Calories above are
            verified from Subway&apos;s official October 2026 nutrition data.
          </p>
        )}
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold">Price</h2>
        <p className="mt-2 leading-relaxed">{priceLabel(item)}</p>
        {item.price != null && item.snapshot && (
          <p className="mt-1 text-sm text-muted">
            Snapshot: {item.snapshot.label}
          </p>
        )}
      </section>

      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-bold">More {item.group} sandwiches</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug} className="rounded-lg border border-line p-3">
                <Link href={`/menu/sandwiches/${r.slug}`} className="font-semibold text-brand hover:underline">
                  {r.name}
                </Link>
                <span className="ml-2 text-sm text-muted">
                  {r.calories.sixInch} cal (6-inch)
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-10">
        <PriceNote compact />
      </div>
      <div className="mt-6">
        <LastUpdated />
      </div>
      <FaqSection faqs={faqs} />
    </div>
  );
}
