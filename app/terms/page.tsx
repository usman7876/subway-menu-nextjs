import type { Metadata } from "next";
import { pageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { DISCLAIMER } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LastUpdated } from "@/components/Shared";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description: "Terms of use for this independent Subway menu reference guide.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Terms", path: "/terms" },
            ]),
          ),
        }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Terms" }]} />
      <h1 className="text-3xl font-extrabold">Terms of Use</h1>
      <p className="mt-3 max-w-3xl leading-relaxed">{DISCLAIMER}</p>
      <h2 className="mt-6 text-xl font-bold">What this site is</h2>
      <p className="mt-2 max-w-3xl leading-relaxed">
        An informational reference guide. It does not sell food, take orders,
        or accept payments. Menu items, calories and prices change; always
        confirm with your local Subway restaurant or the Subway app before
        ordering.
      </p>
      <h2 className="mt-6 text-xl font-bold">Accuracy</h2>
      <p className="mt-2 max-w-3xl leading-relaxed">
        Figures are taken from Subway&apos;s official US sources and labelled
        with their source and date. Even so, recipes, availability and prices
        vary by restaurant and over time, and this site makes no guarantee
        that any figure is current at your local restaurant.
      </p>
      <h2 className="mt-6 text-xl font-bold">Use of content</h2>
      <p className="mt-2 max-w-3xl leading-relaxed">
        You may read and link to this site freely. Do not present its content
        as your own, and do not use it in a way that suggests an affiliation
        with Subway.
      </p>
      <div className="mt-8">
        <LastUpdated />
      </div>
    </div>
  );
}
