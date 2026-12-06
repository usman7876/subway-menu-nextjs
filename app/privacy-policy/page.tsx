import type { Metadata } from "next";
import { pageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LastUpdated } from "@/components/Shared";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for this independent Subway menu reference guide.",
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Privacy Policy", path: "/privacy-policy" },
            ]),
          ),
        }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Privacy Policy" }]} />
      <h1 className="text-3xl font-extrabold">Privacy Policy</h1>
      <p className="mt-3 max-w-3xl leading-relaxed">
        This is an independent, informational menu guide. It does not sell
        food, take orders, or ask you to create an account.
      </p>
      <h2 className="mt-6 text-xl font-bold">What we collect</h2>
      <p className="mt-2 max-w-3xl leading-relaxed">
        We do not collect names, email addresses, payment details or any other
        personal information through this site. The contact page does not
        store messages on this site.
      </p>
      <h2 className="mt-6 text-xl font-bold">Cookies and analytics</h2>
      <p className="mt-2 max-w-3xl leading-relaxed">
        This site does not currently run advertising or third-party analytics.
        If that changes, this policy will be updated before any new tracking
        is switched on.
      </p>
      <h2 className="mt-6 text-xl font-bold">External links</h2>
      <p className="mt-2 max-w-3xl leading-relaxed">
        This site links to subway.com and to Subway&apos;s official nutrition
        document. Those sites have their own privacy policies, which apply
        once you leave this site.
      </p>
      <h2 className="mt-6 text-xl font-bold">Changes</h2>
      <p className="mt-2 max-w-3xl leading-relaxed">
        This policy may be updated from time to time. The date below shows
        when this page was last updated.
      </p>
      <div className="mt-8">
        <LastUpdated />
      </div>
    </div>
  );
}
