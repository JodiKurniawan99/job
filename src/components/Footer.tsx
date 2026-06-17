import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-200 bg-stone-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-lg font-semibold text-stone-900">
            JBO<span className="text-amber-700">.</span>
          </p>
          <p className="mt-1 text-sm text-stone-500">
            Curated goods for everyday life.
          </p>
        </div>
        <div className="flex gap-8 text-sm text-stone-600">
          <Link href="/products" className="hover:text-stone-900">
            Shop all
          </Link>
          <Link href="/cart" className="hover:text-stone-900">
            Cart
          </Link>
        </div>
        <p className="text-sm text-stone-400">
          &copy; {new Date().getFullYear()} JBO. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
