import type { Metadata } from "next";
import Link from "next/link";
import { EXCLUDED } from "@/lib/data";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LastUpdated, FaqSection } from "@/components/Shared";

export const metadata: Metadata = pageMetadata({
  title: "Subway Nutrition — Sources, Data & What We Left Out (USA) 2026",
  description:
    "Where every calorie and price on this Subway menu guide comes from: Subway's official October 2026 nutrition data and a live subway.com check on 6 Dec 2026 — plus everything we deliberately left out and why.",
  path: "/menu/nutrition",
  keywords: ["subway nutrition", "subway nutrition pdf", "subway calories", "subway menu nutrition"],
});

const FAQS = [
  {
    q: "Where does this site get its nutrition data?",
    a: "From Subway's own U.S. Nutrition Information, October 2026 edition, published by Subway at media.subway.com, and from a live check of the subway.com store menu on 6 Dec 2026 (Subway, 165 Church St, New York, NY). No third-party calorie or price site is used as a data source.",
  },
  {
    q: "Why are some nutrition fields blank?",
    a: "Only calories are published for every item. Full nutrition (fat, sodium, carbohydrates, protein) was included in the research data for the Italian B.M.T. only, so only that item page shows it. Other fields are left blank rather than estimated or copied from unverified sites.",
  },
  {
    q: "Why is there no Footlong Cookie on this site?",
    a: "No Footlong cookie appears on the live subway.com menu or in Subway's October 2026 nutrition data. The 1,330-calorie figure quoted by third-party sites is not supported by any official Subway source, so it is not published here.",
  },
];

export default function NutritionPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Full Menu", path: "/menu" },
              { name: "Nutrition", path: "/menu/nutrition" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(FAQS)) }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Full Menu", href: "/menu" }, { name: "Nutrition" }]} />
      <h1 className="text-3xl font-extrabold">Subway Nutrition — Sources &amp; Method</h1>
      <p className="mt-2 max-w-3xl leading-relaxed">
        This page explains exactly where every figure on this site comes from,
        and what was deliberately left out. Nothing here is estimated,
        averaged or copied from a third-party price or calorie site.
      </p>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">Sources</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
          <li>
            <strong>Subway&apos;s U.S. Nutrition Information, October 2026 edition</strong> —
            the official nutrition PDF published by Subway. All sandwich, wrap,
            salad, bowl, pocket, breakfast, bread, cheese and sauce calories
            come from this document. Its own rule: a Footlong is two 6-inch
            servings, so Footlong figures are exactly double.
          </li>
          <li>
            <strong>subway.com menu hub</strong> (subway.com/en-us/menunutrition/menu) —
            the 14 official category names, checked 6 December 2026.
          </li>
          <li>
            <strong>Live subway.com store menu, 6 December 2026</strong> — Subway
            19027-0, 165 Church St, New York, NY. Snacks, soups, drinks,
            cookies, the Sub of the Day rotation and all single-store snapshot
            prices come from this live check. Nothing was ordered.
          </li>
          <li>
            <strong>Subway&apos;s official value-menu announcements</strong> (April–May
            2026) — the $3.99 Deli Faves, $3.99 Protein Pockets, $4.99 Sub of
            the Day and $6.99 Meal of the Day prices.
          </li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">How prices work on this site</h2>
        <p className="mt-3 text-sm leading-relaxed">
          Subway does not publish national menu prices, and its nutrition PDF
          contains no prices at all. Prices are set per restaurant. So this
          site publishes only two kinds of price, and labels each one:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
          <li>
            <strong>Advertised national promo prices</strong> — $3.99, $4.99
            and $6.99 value-menu prices, at participating restaurants.
          </li>
          <li>
            <strong>Single-store snapshot prices</strong> — prices seen at
            Subway, 165 Church St, New York, NY, on 6 Dec 2026, labelled with
            the store and date on every page. Your local price will differ.
          </li>
        </ul>
        <p className="mt-3 text-sm leading-relaxed">
          Where no price is shown, the honest answer is to check in-store or
          in the Subway app.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">What we left out — and why</h2>
        <ul className="mt-3 space-y-3">
          {EXCLUDED.map((e) => (
            <li key={e.item} className="rounded-lg border border-line p-4 text-sm leading-relaxed">
              <strong>{e.item}</strong>
              <span className="block mt-1 text-muted">{e.reason}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold">Caveats from Subway&apos;s own data</h2>
        <p className="mt-3 text-sm leading-relaxed">
          Subway&apos;s nutrition data states that values are for standard
          recipes and that slight variations may occur due to season, supplier,
          region and small differences in product assembly. Items marked
          &ldquo;at participating locations&rdquo; may not be available at every
          restaurant. Drink calories on this site are from the live store
          menu, not from the nutrition PDF, which contains no drinks table.
        </p>
        <p className="mt-3 text-sm leading-relaxed">
          See also:{" "}
          <Link href="/menu/breads" className="font-semibold text-brand hover:underline">
            Breads, Cheeses &amp; Sauces
          </Link>{" "}
          ·{" "}
          <Link href="/menu/calories" className="font-semibold text-brand hover:underline">
            Calorie table
          </Link>{" "}
          ·{" "}
          <Link href="/disclaimer" className="font-semibold text-brand hover:underline">
            Disclaimer
          </Link>
        </p>
      </section>

      <div className="mt-10">
        <LastUpdated />
      </div>
      <FaqSection faqs={FAQS} />
    </div>
  );
}
