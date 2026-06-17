import { CategoryFilter } from "@/components/CategoryFilter";
import { ProductGrid } from "@/components/ProductGrid";
import { categories, getProductsByCategory, products } from "@/lib/products";
import type { Category } from "@/types/product";

type ProductsPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category: categoryParam } = await searchParams;
  const validCategories = categories.map((c) => c.id);
  const category =
    categoryParam && validCategories.includes(categoryParam as Category)
      ? (categoryParam as Category)
      : null;

  const filtered = category ? getProductsByCategory(category) : products;
  const categoryLabel = category
    ? categories.find((c) => c.id === category)?.label
    : "All products";

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
          {categoryLabel}
        </h1>
        <p className="mt-2 text-stone-500">
          {filtered.length} {filtered.length === 1 ? "item" : "items"}
        </p>
      </div>

      <div className="mt-8">
        <CategoryFilter active={category} />
      </div>

      <div className="mt-10">
        <ProductGrid products={filtered} />
      </div>
    </div>
  );
}
