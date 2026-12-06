import type { Metadata } from "next";
import Link from "next/link";
import { SANDWICHES, PROTEIN_POCKETS, FRESH_FIT, KIDS_MINI_SUBS } from "@/lib/data";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LastUpdated, FaqSection } from "@/components/Shared";

export const metadata: Metadata = pageMetadata({
  title: "Subway Calories — Every Item Ranked by Calories (USA) 2026",
  description:
    "Every Subway menu item ranked by calories, from the 140-calorie Veggie Delite salad to the 1,050-calorie Meatball Pepperoni wrap — all from Subway's official October 2026 nutrition data.",
  path: "/menu/calories",
  keywords: ["subway calories", "subway calorie chart", "lowest calorie subway", "subway menu calories"],
});

const FAQS = [
  {
    q: "What is the lowest-calorie item at Subway?",
    a: "From Subway's official October 2026 data, the lowest-calorie sandwich build is the Veggie Delite salad at 140 calories, and the lowest-calorie 6-inch sandwich is the Veggie Delite at 310 calories. The lowest-calorie Fresh Fit build is the Veggie Delite at 220 calories.",
  },
  {
    q: "How many calories are in a Footlong vs a 6-inch?",
    a: "A Footlong is exactly double the 6-inch figure, per Subway's own rule in its nutrition data. For example, a 6-inch Italian B.M.T. is 590 calories and a Footlong is 1,180 calories.",
  },
  {
    q: "Where do these calorie figures come from?",
    a: "Subway's official U.S. Nutrition Information, October 2026 edition, published by Subway. Figures are for standard builds and may vary slightly by season, supplier, region and assembly.",
  },
];

export default function CaloriesPage() {
  const rows = SANDWICHES.map((s) => ({
    name: s.name,
    slug: s.slug,
    sixInch: s.calories.sixInch,
    footlong: s.calories.footlong,
    wrap: s.calories.wrap,
    salad: s.calories.salad,
    bowl: s.calories.bowl,
  })).sort((a, b) => a.sixInch - b.sixInch);
  const lowest = rows[0];
  const highest = rows[rows.length - 1];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Full Menu", path: "/menu" },
              { name: "Calories", path: "/menu/calories" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(FAQS)) }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Full Menu", href: "/menu" }, { name: "Calories" }]} />
      <h1 className="text-3xl font-extrabold">Subway Calories — Every Item, Ranked</h1>
      <p className="mt-2 max-w-3xl leading-relaxed">
        All 26 sandwiches ranked by 6-inch calories, from {lowest.name} (
        {lowest.sixInch} cal) to {highest.name} ({highest.sixInch} cal).
        Calories are from Subway&apos;s official October 2026 nutrition data.
        A Footlong is exactly double the 6-inch figure.
      </p>

      <div className="mt-6 overflow-x-auto rounded-lg border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-brand text-white">
            <tr>
              <th className="px-3 py-2">Sandwich</th>
              <th className="px-3 py-2">6-inch</th>
              <th className="px-3 py-2">Footlong</th>
              <th className="px-3 py-2">Wrap</th>
              <th className="px-3 py-2">Salad</th>
              <th className="px-3 py-2">Bowl</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={r.slug}>
                <td className="px-3 py-2">
                  <Link href={`/menu/sandwiches/${r.slug}`} className="font-semibold text-brand hover:underline">
                    {r.name}
                  </Link>
                </td>
                <td className="px-3 py-2 font-semibold">{r.sixInch}</td>
                <td className="px-3 py-2">{r.footlong}</td>
                <td className="px-3 py-2">{r.wrap ?? "Not listed"}</td>
                <td className="px-3 py-2">{r.salad ?? "Not listed"}</td>
                <td className="px-3 py-2">{r.bowl ?? "Not listed"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Fresh Fit lighter builds</h2>
        <p className="mt-1 text-sm text-muted">
          Multigrain bread with fresh vegetables and no heavy sauce, from the
          October 2026 nutrition data.
        </p>
        <ul className="mt-3 divide-y divide-line rounded-lg border border-line">
          {[...FRESH_FIT].sort((a, b) => a.calories - b.calories).map((f) => (
            <li key={f.name} className="flex justify-between px-4 py-2 text-sm">
              <span className="font-semibold">{f.name}</span>
              <span>{f.calories} cal</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Protein Pockets &amp; Kids&apos; Mini Subs</h2>
        <ul className="mt-3 divide-y divide-line rounded-lg border border-line">
          {PROTEIN_POCKETS.map((p) => (
            <li key={p.slug} className="flex justify-between px-4 py-2 text-sm">
              <span className="font-semibold">{p.name} (Protein Pocket)</span>
              <span>{p.calories} cal · $3.99</span>
            </li>
          ))}
          {KIDS_MINI_SUBS.map((k) => (
            <li key={k.name} className="flex justify-between px-4 py-2 text-sm">
              <span className="font-semibold">{k.name}</span>
              <span>{k.calories} cal</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-muted">
          Kids&apos; mini subs are from the October 2026 nutrition data. The
          Fresh Fit for Kids category was not on the live store menu checked
          on 6 Dec 2026.
        </p>
      </section>

      <div className="mt-10">
        <LastUpdated />
      </div>
      <FaqSection faqs={FAQS} />
    </div>
  );
}
