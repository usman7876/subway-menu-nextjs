import type { Metadata } from "next";
import Link from "next/link";
import {
  CATEGORIES, SANDWICHES, PROTEIN_POCKETS, DELI_FAVES, BREAKFAST,
  PERSONAL_PIZZA, SOUPS, SNACKS, COOKIES, DRINKS, SLIDERS, SIDES,
} from "@/lib/data";
import { todayNY } from "@/lib/dates";
import { TodaySub } from "@/components/SubOfTheDay";
import { pageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import PriceNote from "@/components/PriceNote";
import { LastUpdated, CalCell } from "@/components/Shared";

export const metadata: Metadata = pageMetadata({
  title: "Full Subway Menu — Every Item, Calories & Prices (USA) 2026",
  description:
    "The complete US Subway menu on one page: 26 sandwiches, wraps, salads, protein bowls, breakfast, soups, snacks, cookies and drinks, with calories from Subway's official October 2026 data and honest, labelled prices.",
  path: "/menu",
  keywords: ["subway menu", "full subway menu", "subway menu with prices", "subway calories"],
});

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-10">
      <h2 className="text-2xl font-bold">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Price({ price, type }: { price: number | null; type?: string | null }) {
  if (price == null) return <span className="text-sm text-muted">Check in-store</span>;
  return (
    <span className="text-sm font-semibold">
      ${price.toFixed(2)}
      {type === "national-promo" && <span className="ml-1 text-xs font-normal text-muted">(promo)</span>}
      {type === "snapshot-nyc" && <span className="ml-1 text-xs font-normal text-muted">(snapshot)</span>}
    </span>
  );
}

export default function FullMenuPage() {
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
              { name: "Full Menu", path: "/menu" },
            ]),
          ),
        }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Full Menu" }]} />
      <h1 className="text-3xl font-extrabold">Full Subway Menu (USA)</h1>
      <p className="mt-2 max-w-3xl leading-relaxed">
        Every item on the US Subway menu, with calories from Subway&apos;s
        official October 2026 nutrition data. Subway does not publish national
        prices: the only national prices are the $3.99 / $4.99 / $6.99
        value-menu promos, and every other price on this page is a labelled
        single-store snapshot.
      </p>
      <nav aria-label="Menu sections" className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
        {CATEGORIES.map((c) => (
          <Link key={c.slug} href={`/menu/${c.slug}`} className="rounded-full bg-brand-light px-3 py-1 text-brand hover:bg-accent hover:text-ink">
            {c.name}
          </Link>
        ))}
      </nav>

      <Section id="sandwiches" title="Sandwiches — 26 items">
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand text-white">
              <tr><th className="px-3 py-2">Sandwich</th><th className="px-3 py-2">6-inch</th><th className="px-3 py-2">Footlong</th><th className="px-3 py-2">Wrap</th><th className="px-3 py-2">Price</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {SANDWICHES.map((s) => (
                <tr key={s.slug}>
                  <td className="px-3 py-2">
                    <Link href={`/menu/sandwiches/${s.slug}`} className="font-semibold text-brand hover:underline">{s.name}</Link>
                    {s.participatingOnly && <span className="ml-2 text-xs text-muted">participating locations</span>}
                  </td>
                  <td className="px-3 py-2"><CalCell value={s.calories.sixInch} /></td>
                  <td className="px-3 py-2"><CalCell value={s.calories.footlong} /></td>
                  <td className="px-3 py-2"><CalCell value={s.calories.wrap} /></td>
                  <td className="px-3 py-2"><Price price={s.price} type={s.priceType} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="value" title="Value menu — the only national prices">
        <p className="text-sm leading-relaxed">
          Deli Faves 6-inch <strong>$3.99</strong> (Footlong $6.99) · Protein
          Pockets <strong>$3.99</strong> · Sub of the Day 6-inch{" "}
          <strong>$4.99</strong> · Meal of the Day 6-inch <strong>$6.99</strong>.
          Advertised national promo prices at participating restaurants.{" "}
          <Link href="/deals" className="font-semibold text-brand hover:underline">See all deals →</Link>
        </p>
        <ul className="mt-3 list-disc pl-5 text-sm leading-relaxed">
          {DELI_FAVES.map((d) => (
            <li key={d.slug}>{d.name} — $3.99 (6-inch)</li>
          ))}
          {PROTEIN_POCKETS.map((p) => (
            <li key={p.slug}>{p.name} — $3.99, {p.calories} cal</li>
          ))}
          <li>Sub of the Day — $4.99 (6-inch). <TodaySub serverDayName={dayName} variant="menu" />.</li>
        </ul>
      </Section>

      <Section id="breakfast" title="Breakfast — at participating locations">
        <p className="text-sm text-muted">
          Calories are for the standard build. Footlong breakfast subs are
          double the 6-inch figure. No breakfast hours are claimed on this
          site — Subway publishes no breakfast hours statement.
        </p>
        <div className="mt-3 overflow-x-auto rounded-lg border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand text-white">
              <tr><th className="px-3 py-2">Breakfast sub</th><th className="px-3 py-2">6-inch Italian</th><th className="px-3 py-2">6-inch Flatbread</th><th className="px-3 py-2">12-inch Wrap</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {BREAKFAST.map((b) => (
                <tr key={b.slug}>
                  <td className="px-3 py-2 font-semibold">{b.name}</td>
                  <td className="px-3 py-2"><CalCell value={b.calories.sixInchItalian} /></td>
                  <td className="px-3 py-2"><CalCell value={b.calories.sixInchFlatbread} /></td>
                  <td className="px-3 py-2"><CalCell value={b.calories.wrap} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="pizza-soups" title="Personal Pizza & Soups">
        <ul className="list-disc pl-5 text-sm leading-relaxed">
          {PERSONAL_PIZZA.map((p) => (
            <li key={p.slug}>{p.name} — {p.calories} cal, ${p.price?.toFixed(2)} (snapshot)</li>
          ))}
          {SOUPS.map((s) => (
            <li key={s.slug}>{s.name} ({s.size}) — {s.calories} cal, ${s.price?.toFixed(2)} (snapshot)</li>
          ))}
          {SLIDERS.map((s) => (
            <li key={s.name}>{s.name} — {s.calories} cal, no price listed (not on the live store menu)</li>
          ))}
          {SIDES.map((s) => (
            <li key={s.name}>{s.name} — {s.calories} cal, at participating locations</li>
          ))}
        </ul>
      </Section>

      <Section id="snacks" title="Snacks, Sides & Desserts">
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand text-white">
              <tr><th className="px-3 py-2">Item</th><th className="px-3 py-2">Calories</th><th className="px-3 py-2">Price (snapshot)</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[...SNACKS, ...COOKIES].map((s) => (
                <tr key={s.name}>
                  <td className="px-3 py-2 font-semibold">{s.name}</td>
                  <td className="px-3 py-2"><CalCell value={s.calories} /></td>
                  <td className="px-3 py-2"><Price price={s.price} type={s.priceType} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="drinks" title="Drinks">
        <p className="text-sm text-muted">{DRINKS.note}</p>
        <div className="mt-3 overflow-x-auto rounded-lg border border-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand text-white">
              <tr><th className="px-3 py-2">Drink</th><th className="px-3 py-2">Calories</th><th className="px-3 py-2">Price (snapshot)</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[...DRINKS.bottled, ...DRINKS.fountain, ...DRINKS.hot].map((d) => (
                <tr key={d.name}>
                  <td className="px-3 py-2 font-semibold">{d.name}</td>
                  <td className="px-3 py-2"><CalCell value={d.calories} /></td>
                  <td className="px-3 py-2"><Price price={d.price} type={d.priceType} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <div className="mt-10">
        <PriceNote />
      </div>
      <div className="mt-6">
        <LastUpdated />
      </div>
    </div>
  );
}
