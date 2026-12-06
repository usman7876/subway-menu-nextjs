import type { Metadata } from "next";
import { pageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { DISCLAIMER, EDITOR_NAME, EDITOR_ROLE, LAST_UPDATED } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LastUpdated } from "@/components/Shared";

export const metadata: Metadata = pageMetadata({
  title: "About This Subway Menu Guide",
  description:
    "An independent, fan-run reference guide to the US Subway menu — what it is, where its data comes from, and what it is not.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ]),
          ),
        }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About" }]} />
      <h1 className="text-3xl font-extrabold">About this guide</h1>
      <p className="mt-3 max-w-3xl leading-relaxed">
        This site is an independent, fan-run reference guide to the Subway
        menu in the United States. It exists to answer two simple questions
        quickly: what is on the menu, and how many calories does it have?
      </p>
      <p className="mt-3 max-w-3xl leading-relaxed">{DISCLAIMER}</p>
      <h2 className="mt-8 text-2xl font-bold">Where the data comes from</h2>
      <p className="mt-3 max-w-3xl leading-relaxed">
        Calories and nutrition come from Subway&apos;s official U.S. Nutrition
        Information, October 2026 edition. Snack, soup, drink and cookie
        prices and calories come from a live check of the subway.com store
        menu on 6 December 2026 (Subway, 165 Church St, New York, NY). The
        only national prices on this site are Subway&apos;s advertised
        value-menu promos ($3.99 / $4.99 / $6.99). Nothing is estimated, and
        nothing is copied from third-party price or calorie sites. See the{" "}
        <a href="/menu/nutrition" className="font-semibold text-brand hover:underline">Nutrition page</a>{" "}
        for the full method, including what was deliberately left out.
      </p>
      <h2 className="mt-8 text-2xl font-bold">Editor</h2>
      <p className="mt-3 max-w-3xl leading-relaxed">
        {EDITOR_NAME} — {EDITOR_ROLE}. Last updated {LAST_UPDATED}.
      </p>
      <div className="mt-8">
        <LastUpdated />
      </div>
    </div>
  );
}
