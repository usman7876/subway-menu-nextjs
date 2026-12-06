import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, SANDWICHES, SUB_OF_THE_DAY } from "@/lib/data";
import { pageMetadata, buildFaqJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo";
import { DISCLAIMER, LAST_UPDATED } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import PriceNote from "@/components/PriceNote";
import { LastUpdated, FaqSection } from "@/components/Shared";

export const metadata: Metadata = pageMetadata({
  title: "Subway Menu with Prices & Calories (USA) 2026",
  description:
    "The full US Subway menu: all 26 sandwiches with 6-inch and Footlong calories from Subway's official October 2026 data, plus the $3.99 Deli Faves, $4.99 Sub of the Day and $6.99 Meal of the Day. Independent guide — not affiliated with Subway.",
  path: "/",
  keywords: ["subway menu", "subway menu with prices", "subway calories", "subway footlong menu", "subway menu prices"],
});

const FAQS = [
  {
    q: "Does Subway publish national menu prices?",
    a: "No. Subway does not publish national prices on subway.com, and prices are set per restaurant. The only national prices are Subway's advertised value-menu promos: $3.99 Deli Faves, $3.99 Protein Pockets, $4.99 Sub of the Day and $6.99 Meal of the Day. Other prices on this site are a labelled single-store snapshot from Subway, 165 Church St, New York, NY, checked 6 Dec 2026.",
  },
  {
    q: "How many calories are in a 6-inch Subway sandwich?",
    a: "From Subway's official October 2026 nutrition data, 6-inch sandwiches range from 310 calories (Veggie Delite) to 670 calories (Meatball Pepperoni). A Footlong is exactly double the 6-inch figure, per Subway's own rule.",
  },
  {
    q: "What is today's Sub of the Day?",
    a: "The rotation is: Sunday Spicy Italian, Monday Meatball Marinara, Tuesday Tuna, Wednesday Sweet Onion Chicken Teriyaki, Thursday Oven-Roasted Turkey, Friday Black Forest Ham, Saturday Italian B.M.T. — $4.99 for a 6-inch at participating restaurants.",
  },
  {
    q: "Does Subway still have the Subway Series menu?",
    a: "No. The numbered Subway Series builds (such as #1 The Philly and #30 The Beast) were in the April 2025 nutrition data but are absent from the October 2026 data and from the live subway.com menu checked on 6 Dec 2026. This site does not list them.",
  },
  {
    q: "Is this site affiliated with Subway?",
    a: "No. This is an independent fan-run menu reference. It is not affiliated with, endorsed by, or connected to Subway or Subway IP LLC.",
  },
];

const GROUPS = ["Cheesesteaks", "Chicken", "Italians", "Deli Classics", "Clubs", "Local Favorites"];

export default function HomePage() {
  // Date-aware: uses the build date in US Eastern time (Subway US).
  // Static pages freeze at build time, so this is correct on deploy day;
  // a rebuild updates it for a new day.
  const today = new Date();
  const dayName = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "long" }).format(today);
  const dateLabel = new Intl.DateTimeFormat("en-GB", { timeZone: "America/New_York", day: "numeric", month: "long", year: "numeric" }).format(today);
  const todays = SUB_OF_THE_DAY.rotation.find((r) => r.day === dayName);
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildBreadcrumbJsonLd([{ name: "Home", path: "/" }])),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(FAQS)) }}
      />
      <Breadcrumbs items={[{ name: "Home" }]} />
      <section className="rounded-xl bg-brand px-6 py-8 text-white">
        <p className="text-sm font-bold uppercase tracking-wide text-accent">Independent menu guide — USA</p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">Subway Menu with Prices &amp; Calories</h1>
        <p className="mt-3 max-w-3xl leading-relaxed text-white/90">
          All 26 US Subway sandwiches with 6-inch and Footlong calories from
          Subway&apos;s official October 2026 nutrition data — plus wraps,
          salads, protein bowls, breakfast, soups, snacks, drinks and the
          $3.99 / $4.99 / $6.99 value menu.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/menu" className="rounded-md bg-accent px-4 py-2 font-bold text-ink hover:bg-white">
            See the full menu
          </Link>
          <Link href="/menu/calories" className="rounded-md bg-white/15 px-4 py-2 font-bold text-white hover:bg-white/25">
            Calorie table
          </Link>
          <Link href="/deals" className="rounded-md bg-white/15 px-4 py-2 font-bold text-white hover:bg-white/25">
            Deals — from $3.99
          </Link>
        </div>
        <p className="mt-4 text-sm text-white/80">{DISCLAIMER}</p>
      </section>

      <section className="mt-8 rounded-lg border-2 border-accent bg-cream p-4">
        <h2 className="text-lg font-bold">Today&apos;s Sub of the Day — {dayName} {dateLabel}</h2>
        <p className="mt-1">
          <strong>{todays?.item}</strong> — $4.99 for a 6-inch, $6.99 as the
          Meal of the Day with a side and a drink, at participating
          restaurants.{" "}
          <Link href="/menu/sub-of-the-day" className="font-semibold text-brand hover:underline">
            See the full week&apos;s rotation →
          </Link>
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">Browse the menu by category</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/menu/${c.slug}`}
              className="rounded-lg border border-line bg-white p-4 shadow-sm hover:border-brand hover:shadow-md"
            >
              <h3 className="font-bold text-brand">{c.name}</h3>
              <p className="mt-1 text-sm text-muted">{c.short}</p>
            </Link>
          ))}
          <Link
            href="/menu/calories"
            className="rounded-lg border border-line bg-white p-4 shadow-sm hover:border-brand hover:shadow-md"
          >
            <h3 className="font-bold text-brand">Calories</h3>
            <p className="mt-1 text-sm text-muted">Every item ranked by calories, 6-inch to Footlong</p>
          </Link>
          <Link
            href="/menu/breads"
            className="rounded-lg border border-line bg-white p-4 shadow-sm hover:border-brand hover:shadow-md"
          >
            <h3 className="font-bold text-brand">Breads, Cheeses &amp; Sauces</h3>
            <p className="mt-1 text-sm text-muted">Build-your-own calories for breads, cheeses and sauces</p>
          </Link>
          <Link
            href="/menu/nutrition"
            className="rounded-lg border border-line bg-white p-4 shadow-sm hover:border-brand hover:shadow-md"
          >
            <h3 className="font-bold text-brand">Nutrition &amp; Sources</h3>
            <p className="mt-1 text-sm text-muted">Where every figure comes from, and what we left out</p>
          </Link>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold">All 26 sandwiches at a glance</h2>
        <p className="mt-1 text-sm text-muted">
          6-inch calories from Subway&apos;s official October 2026 nutrition
          data. A Footlong is exactly double. Prices: Subway publishes no
          national prices — where a price is shown it is a labelled
          single-store snapshot.
        </p>
        {GROUPS.map((group) => (
          <div key={group} className="mt-6">
            <h3 className="text-lg font-bold">{group}</h3>
            <ul className="mt-2 divide-y divide-line rounded-lg border border-line">
              {SANDWICHES.filter((s) => s.group === group).map((s) => (
                <li key={s.slug} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2">
                  <Link href={`/menu/sandwiches/${s.slug}`} className="font-semibold text-brand hover:underline">
                    {s.name}
                    {s.participatingOnly && (
                      <span className="ml-2 text-xs font-normal text-muted">at participating locations</span>
                    )}
                  </Link>
                  <span className="text-sm">
                    <strong>{s.calories.sixInch} cal</strong> (6-inch) ·{" "}
                    {s.calories.footlong} cal (Footlong)
                    {s.price != null && (
                      <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-ink">
                        ${s.price.toFixed(2)} snapshot
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <div className="mt-10">
        <PriceNote />
      </div>
      <div className="mt-6">
        <LastUpdated />
      </div>
      <FaqSection faqs={FAQS} />
    </div>
  );
}
