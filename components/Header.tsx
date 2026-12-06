import Link from "next/link";

const NAV = [
  { href: "/menu", label: "Full Menu" },
  { href: "/menu/sandwiches", label: "Sandwiches" },
  { href: "/menu/calories", label: "Calories" },
  { href: "/deals", label: "Deals" },
  { href: "/menu/sub-of-the-day", label: "Sub of the Day" },
  { href: "/menu/nutrition", label: "Nutrition" },
];

export default function Header() {
  return (
    <header className="border-b-4 border-accent bg-brand text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-white">
          SUBWAY <span className="text-accent">MENU</span>
          <span className="ml-2 hidden text-xs font-semibold text-white/80 sm:inline">
            USA — independent guide
          </span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-white hover:text-accent">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
