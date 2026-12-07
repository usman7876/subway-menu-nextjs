import type { Metadata } from "next";
import Link from "next/link";
import { DELI_FAVES, PROTEIN_POCKETS, SUB_OF_THE_DAY } from "@/lib/data";
import { todayNY } from "@/lib/dates";
import { TodaySub } from "@/components/SubOfTheDay";
import { pageMetadata, buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LastUpdated, FaqSection } from "@/components/Shared";

export const metadata: Metadata = pageMetadata({
  title: "Subway Deals & Value Menu — $3.99, $4.99 & $6.99 (USA) 2026",
  description:
    "Subway's value menu: $3.99 Deli Faves, $3.99 Protein Pockets, $4.99 Sub of the Day and $6.99 Meal of the Day — the only national prices Subway advertises, at participating restaurants.",
  path: "/deals",
  keywords: ["subway deals", "subway value menu", "subway $3.99", "subway sub of the day", "subway meal of the day"],
});

const FAQS = [
  {
    q: "What is on Subway's $3.99 value menu?",
    a: "Four Deli Faves 6-inch subs (Cold Cut Combo, B.L.T., Ham & Salami, Spicy Pepperoni) for $3.99, and all four Protein Pockets for $3.99, at participating U.S. restaurants. Footlong Deli Faves are $6.99.",
  },
  {
    q: "What is the $6.99 Meal of the Day?",
    a: "A 6-inch Sub of the Day plus a side (chips or 2 cookies) and a drink, for $6.99 at participating restaurants. The Footlong Meal of the Day was $9.99 at the store checked on 6 Dec 2026.",
  },
  {
    q: "Are these deals available at every Subway?",
    a: "No — all of these are advertised at participating U.S. restaurants, and prices may vary by location. Prices are higher in CA, AK and HI, per Subway's own promo terms.",
  },
];

export default function DealsPage() {
  // Build-time day (US Eastern) — first paint only; TodaySub re-computes
  // it in the visitor's browser after mount (see components/SubOfTheDay.tsx).
  const { dayName } = todayNY();
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Deals", path: "/deals" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(FAQS)) }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Deals" }]} />
      <h1 className="text-3xl font-extrabold">Subway Deals &amp; Value Menu</h1>
      <p className="mt-2 max-w-3xl leading-relaxed">
        These are the only national prices Subway advertises — everything else
        on the menu is priced per restaurant. All prices below are at
        participating U.S. restaurants; prices may vary by location.
      </p>

      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border-2 border-accent bg-cream p-5">
          <p className="text-3xl font-extrabold text-brand">$3.99</p>
          <h2 className="mt-1 text-xl font-bold">Deli Faves — 6-inch</h2>
          <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed">
            {DELI_FAVES.map((d) => (
              <li key={d.slug}>{d.name}</li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-muted">Footlong Deli Faves: $6.99.</p>
        </div>
        <div className="rounded-lg border-2 border-accent bg-cream p-5">
          <p className="text-3xl font-extrabold text-brand">$3.99</p>
          <h2 className="mt-1 text-xl font-bold">Protein Pockets</h2>
          <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed">
            {PROTEIN_POCKETS.map((p) => (
              <li key={p.slug}>{p.name} — {p.calories} cal</li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-muted">9-inch wrap pockets, all four for $3.99.</p>
        </div>
        <div className="rounded-lg border-2 border-accent bg-cream p-5">
          <p className="text-3xl font-extrabold text-brand">$4.99</p>
          <h2 className="mt-1 text-xl font-bold">Sub of the Day — 6-inch</h2>
          <p className="mt-2 text-sm leading-relaxed">
            One sandwich a day. <TodaySub serverDayName={dayName} variant="deals" />. Footlong: $7.99.
          </p>
          <Link href="/menu/sub-of-the-day" className="mt-2 inline-block font-semibold text-brand hover:underline">
            See the full week&apos;s rotation →
          </Link>
        </div>
        <div className="rounded-lg border-2 border-accent bg-cream p-5">
          <p className="text-3xl font-extrabold text-brand">$6.99</p>
          <h2 className="mt-1 text-xl font-bold">Meal of the Day — 6-inch</h2>
          <p className="mt-2 text-sm leading-relaxed">
            {SUB_OF_THE_DAY.mealOfTheDay.includes} Footlong Meal of the Day: $9.99.
          </p>
        </div>
      </section>

      <p className="mt-6 rounded-md bg-brand-light px-3 py-2 text-sm text-ink">
        {SUB_OF_THE_DAY.note}
      </p>
      <div className="mt-6">
        <LastUpdated />
      </div>
      <FaqSection faqs={FAQS} />
    </div>
  );
}
