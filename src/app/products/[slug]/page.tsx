import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { formatPrice } from "@/lib/format";
import { getProductBySlug, products } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Link
        href="/products"
        className="text-sm font-medium text-stone-500 hover:text-stone-900"
      >
        ← Back to shop
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col">
          <p className="text-sm font-medium uppercase tracking-wide text-stone-400">
            {product.category}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-stone-900">
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-semibold text-stone-900">
            {formatPrice(product.price)}
          </p>
          <p className="mt-6 leading-relaxed text-stone-600">
            {product.description}
          </p>

          <div className="mt-10">
            <p className="mb-3 text-sm font-medium text-stone-700">Quantity</p>
            <AddToCartButton product={product} withQuantity />
          </div>

          <div className="mt-10 space-y-3 border-t border-stone-200 pt-8 text-sm text-stone-500">
            <p>Free shipping on orders over $100</p>
            <p>30-day return policy</p>
            <p>Ships within 1–2 business days</p>
          </div>
        </div>
      </div>
    </div>
  );
}
