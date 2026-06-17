import Link from "next/link";
import { categories } from "@/lib/products";
import type { Category } from "@/types/product";

type CategoryFilterProps = {
  active?: Category | null;
};

export function CategoryFilter({ active }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Link
        href="/products"
        className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
          !active
            ? "bg-stone-900 text-white"
            : "bg-stone-100 text-stone-600 hover:bg-stone-200"
        }`}
      >
        All
      </Link>
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/products?category=${cat.id}`}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            active === cat.id
              ? "bg-stone-900 text-white"
              : "bg-stone-100 text-stone-600 hover:bg-stone-200"
          }`}
        >
          {cat.label}
        </Link>
      ))}
    </div>
  );
}
