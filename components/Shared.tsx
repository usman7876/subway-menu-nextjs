import { LAST_UPDATED } from "@/lib/site";

export function LastUpdated() {
  return (
    <p className="text-sm text-muted">
      Last updated: <time dateTime="2026-12-06">{LAST_UPDATED}</time>. Data
      from Subway&apos;s official US sources — see the{" "}
      <a href="/menu/nutrition" className="font-semibold text-brand hover:underline">
        Nutrition
      </a>{" "}
      page for sources.
    </p>
  );
}

export function FaqSection({ faqs }: { faqs: Array<{ q: string; a: string }> }) {
  return (
    <section aria-label="Frequently asked questions" className="mt-10">
      <h2 className="text-2xl font-bold">Frequently asked questions</h2>
      <div className="mt-4 space-y-4">
        {faqs.map((f) => (
          <div key={f.q} className="rounded-lg border border-line p-4">
            <h3 className="font-bold">{f.q}</h3>
            <p className="mt-1 text-sm leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CalCell({ value }: { value: number | null }) {
  return value == null ? (
    <span className="text-muted">Not listed</span>
  ) : (
    <span className="font-semibold">{value.toLocaleString()} cal</span>
  );
}
