import type { Metadata } from "next";
import { pageMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LastUpdated } from "@/components/Shared";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "How to report a correction or an out-of-date figure on this Subway menu guide.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]),
          ),
        }}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact" }]} />
      <h1 className="text-3xl font-extrabold">Contact</h1>
      <p className="mt-3 max-w-3xl leading-relaxed">
        Spotted a figure that looks out of date, or a menu item that has
        changed? The fastest way to get it fixed is to say which page it is
        on, what it currently says, and what the official Subway source says
        instead — with a link to that source if you have one.
      </p>
      <p className="mt-3 max-w-3xl leading-relaxed">
        This site does not take orders, handle deliveries, or answer questions
        about a specific Subway restaurant. For orders and restaurant
        questions, please contact Subway directly through subway.com.
      </p>
      <p className="mt-3 max-w-3xl leading-relaxed">
        For corrections to this guide, use the contact details shown on the
        site owner&apos;s main channels. No contact form is provided on this
        page, and no personal information is collected here.
      </p>
      <div className="mt-8">
        <LastUpdated />
      </div>
    </div>
  );
}
