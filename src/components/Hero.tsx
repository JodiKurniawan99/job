import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-stone-900 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-900/40 via-stone-900 to-stone-900" />
      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
        <p className="text-sm font-medium uppercase tracking-widest text-amber-400">
          New season
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Thoughtfully curated products for modern living
        </h1>
        <p className="mt-6 max-w-lg text-lg text-stone-300">
          Discover quality clothing, tech, home goods, and accessories — shipped
          free on orders over $100.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/products"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-100"
          >
            Shop now
          </Link>
          <Link
            href="/products?category=clothing"
            className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Browse clothing
          </Link>
        </div>
      </div>
    </section>
  );
}
