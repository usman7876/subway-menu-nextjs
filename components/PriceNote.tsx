import { SNAPSHOT_LABEL } from "@/lib/site";
import { PRICE_POLICY } from "@/lib/data";

/** Honest-price explainer, shown on every page that lists a price. */
export default function PriceNote({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <p className="rounded-md bg-brand-light px-3 py-2 text-sm text-ink">
        <strong>About prices:</strong> Subway does not publish national menu
        prices. The only national prices are the advertised value-menu promos
        ($3.99 / $4.99 / $6.99). Other prices on this page are a single-store
        snapshot: {SNAPSHOT_LABEL}
      </p>
    );
  }
  return (
    <section aria-label="About prices" className="rounded-lg border border-line bg-cream p-4">
      <h2 className="text-base font-bold">About prices — please read</h2>
      <p className="mt-2 text-sm leading-relaxed">{PRICE_POLICY}</p>
      <p className="mt-2 text-sm leading-relaxed">
        Snapshot prices on this page: {SNAPSHOT_LABEL} Where no price is
        shown, check in-store or in the Subway app — your local price will
        differ.
      </p>
    </section>
  );
}
