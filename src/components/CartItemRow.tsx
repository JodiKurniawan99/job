"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import type { CartItem } from "@/types/product";

export function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCart();
  const { product, quantity } = item;

  return (
    <div className="flex gap-4 border-b border-stone-200 py-6">
      <Link
        href={`/products/${product.slug}`}
        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-stone-100"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="96px"
          className="object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href={`/products/${product.slug}`}
            className="font-medium text-stone-900 hover:text-amber-800"
          >
            {product.name}
          </Link>
          <p className="mt-1 text-sm text-stone-500">{formatPrice(product.price)}</p>
        </div>

        <div className="mt-4 flex items-center gap-4 sm:mt-0">
          <div className="flex items-center rounded-full border border-stone-200">
            <button
              type="button"
              onClick={() => updateQuantity(product.id, quantity - 1)}
              className="px-3 py-1.5 text-stone-600 hover:text-stone-900"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="min-w-8 text-center text-sm font-medium">{quantity}</span>
            <button
              type="button"
              onClick={() => updateQuantity(product.id, quantity + 1)}
              className="px-3 py-1.5 text-stone-600 hover:text-stone-900"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <p className="min-w-20 text-right text-sm font-semibold text-stone-900">
            {formatPrice(product.price * quantity)}
          </p>

          <button
            type="button"
            onClick={() => removeItem(product.id)}
            className="text-sm text-stone-400 hover:text-red-600"
            aria-label="Remove item"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
