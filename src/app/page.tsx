import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { getFeaturedProducts } from "@/lib/products";

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-stone-900">
              Featured products
            </h2>
            <p className="mt-2 text-stone-500">
              Hand-picked favorites from our latest collection.
            </p>
          </div>
          <Link
            href="/products"
            className="hidden text-sm font-medium text-amber-800 hover:text-amber-900 sm:block"
          >
            View all →
          </Link>
        </div>

        <div className="mt-10">
          <ProductGrid products={featured} />
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/products"
            className="text-sm font-medium text-amber-800 hover:text-amber-900"
          >
            View all products →
          </Link>
        </div>
      </section>

      <section className="bg-stone-100">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-amber-800">
                Free shipping
              </p>
              <p className="mt-2 text-stone-600">
                On all orders over $100. Delivered in 3–5 business days.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-amber-800">
                Easy returns
              </p>
              <p className="mt-2 text-stone-600">
                30-day hassle-free returns on every purchase.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-amber-800">
                Secure checkout
              </p>
              <p className="mt-2 text-stone-600">
                Your payment information is always encrypted and protected.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
