import Link from "next/link";
import { CartButton } from "./CartButton";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-xl font-semibold tracking-tight text-stone-900">
          JBO<span className="text-amber-700">.</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-stone-600 sm:flex">
          <Link href="/products" className="transition-colors hover:text-stone-900">
            Shop
          </Link>
          <Link href="/products?category=clothing" className="transition-colors hover:text-stone-900">
            Clothing
          </Link>
          <Link href="/products?category=electronics" className="transition-colors hover:text-stone-900">
            Electronics
          </Link>
          <Link href="/products?category=home" className="transition-colors hover:text-stone-900">
            Home
          </Link>
        </nav>

        <CartButton />
      </div>
    </header>
  );
}
