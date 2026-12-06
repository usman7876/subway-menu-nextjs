import type { Metadata } from "next";
import { BREADS, CHEESES, SAUCES } from "@/lib/data";
import { pageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LastUpdated } from "@/components/Shared";

export const metadata: Metadata = pageMetadata({
  title: "Subway Breads, Cheeses & Sauces — Calories (USA) 2026",
  description:
    "Calories for every Subway bread, cheese and sauce, from Subway's official October 2026 nutrition data — build your own sandwich and add up the calories.",
  path: "/menu/breads",
  keywords: ["subway bread calories", "subway sauces calories", "subway breads", "build your own subway"],
});

function CalTable({ title, note, rows }: { title: string; note?: string; rows: Array<{ name: string; calories: number }> }) {
  return (
    <section className="mt-8">
      <h2 className="text-2xl font-bold">{title}</h2>
      {note && <p className="mt-1 text-sm text-muted">{note}</p>}
      <div className="mt-3 overflow-x-auto rounded-lg border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-brand text-white">
            <tr><th className="px-3 py-2">Item</th><th className="px-3 py-2">Calories</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((r) => (
              <tr key={r.name}>
                <td className="px-3 py-2 font-semibold">{r.name}</td>
                <td className="px-3 py-2">{r.calories} cal</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function BreadsPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Full Menu", path: "/menu" },
              { name: "Breads, Cheeses & Sauces", path: "/menu/breads" },
            ]),
          ),
        }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Full Menu", href: "/menu" }, { name: "Breads, Cheeses & Sauces" }]} />
      <h1 className="text-3xl font-extrabold">Subway Breads, Cheeses &amp; Sauces</h1>
      <p className="mt-2 max-w-3xl leading-relaxed">
        Calories for every bread, cheese and sauce, from Subway&apos;s official
        October 2026 nutrition data. Sandwich calories on this site are for
        the standard build — use this page to estimate a custom build.
      </p>
      <CalTable title="Breads" rows={BREADS} />
      <CalTable title="Cheeses" note="6-inch portions." rows={CHEESES} />
      <CalTable title="Sauces" note="6-inch portions. Frank's RedHot Buffalo and Red Wine Vinegar are 0 calories." rows={SAUCES} />
      <div className="mt-10">
        <LastUpdated />
      </div>
    </div>
  );
}
