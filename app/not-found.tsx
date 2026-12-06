import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold">Page not found</h1>
      <p className="mt-3 max-w-2xl leading-relaxed">
        That page does not exist on this Subway menu guide. Try the full menu
        or the calorie table instead.
      </p>
      <p className="mt-4 flex flex-wrap gap-3">
        <Link href="/menu" className="rounded-md bg-brand px-4 py-2 font-bold text-white hover:bg-brand-dark">
          Full menu
        </Link>
        <Link href="/" className="rounded-md bg-brand-light px-4 py-2 font-bold text-brand hover:bg-accent hover:text-ink">
          Home
        </Link>
      </p>
    </div>
  );
}
