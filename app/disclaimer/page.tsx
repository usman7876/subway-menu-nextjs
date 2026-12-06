import type { Metadata } from "next";
import { pageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import { DISCLAIMER } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LastUpdated } from "@/components/Shared";

export const metadata: Metadata = pageMetadata({
  title: "Disclaimer",
  description: "Disclaimer for this independent Subway menu reference guide.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Disclaimer", path: "/disclaimer" },
            ]),
          ),
        }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Disclaimer" }]} />
      <h1 className="text-3xl font-extrabold">Disclaimer</h1>
      <p className="mt-3 max-w-3xl leading-relaxed">{DISCLAIMER}</p>
      <p className="mt-3 max-w-3xl leading-relaxed">
        Subway does not publish national menu prices. The only national prices
        on this site are Subway&apos;s advertised value-menu promos. All other
        prices are a single-store snapshot from Subway, 165 Church St, New
        York, NY, checked 6 December 2026, and will differ at your local
        restaurant.
      </p>
      <p className="mt-3 max-w-3xl leading-relaxed">
        Nutrition figures are from Subway&apos;s official U.S. Nutrition
        Information, October 2026 edition, for standard builds. Values may
        vary slightly by season, supplier, region and assembly. This site is
        for general reference only and is not medical, dietary or nutritional
        advice. If you have allergies or dietary requirements, confirm
        ingredients with the restaurant before ordering.
      </p>
      <p className="mt-3 max-w-3xl leading-relaxed">
        Subway and related marks are trademarks of Subway IP LLC. Their use
        here is only to identify the restaurant whose menu this guide
        describes.
      </p>
      <div className="mt-8">
        <LastUpdated />
      </div>
    </div>
  );
}
