import Link from "next/link";
import { DISCLAIMER, LAST_UPDATED } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-12 border-t-4 border-accent bg-brand-deep text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-8">
        <p className="text-sm leading-relaxed text-white/90">{DISCLAIMER}</p>
        <p className="mt-3 text-sm text-white/80">
          Menu data last updated {LAST_UPDATED}. Subway does not publish
          national menu prices — the only national prices on this site are
          Subway&apos;s advertised value-menu promos. All other prices are a
          labelled single-store snapshot and will differ at your local
          restaurant.
        </p>
        <nav aria-label="Footer navigation" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          <Link href="/menu" className="hover:text-accent">Full Menu</Link>
          <Link href="/menu/calories" className="hover:text-accent">Calories</Link>
          <Link href="/menu/nutrition" className="hover:text-accent">Nutrition</Link>
          <Link href="/menu/breads" className="hover:text-accent">Breads &amp; Sauces</Link>
          <Link href="/deals" className="hover:text-accent">Deals</Link>
          <Link href="/about" className="hover:text-accent">About</Link>
          <Link href="/contact" className="hover:text-accent">Contact</Link>
          <Link href="/privacy-policy" className="hover:text-accent">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-accent">Terms</Link>
          <Link href="/disclaimer" className="hover:text-accent">Disclaimer</Link>
        </nav>
        <p className="mt-5 text-xs text-white/60">
          SUBWAY MENU is an independent reference guide. It is not affiliated
          with, endorsed by, or connected to Subway or Subway IP LLC.
        </p>
      </div>
    </footer>
  );
}
