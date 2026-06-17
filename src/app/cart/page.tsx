"use client";

import Link from "next/link";
import { CartItemRow } from "@/components/CartItemRow";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, subtotal, clearCart } = useCart();
  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 9.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-2xl font-semibold text-stone-900">Your cart is empty</h1>
        <p className="mt-2 text-stone-500">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          href="/products"
          className="mt-8 inline-block rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white hover:bg-stone-800"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
          Shopping cart
        </h1>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm text-stone-400 hover:text-red-600"
        >
          Clear cart
        </button>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {items.map((item) => (
            <CartItemRow key={item.product.id} item={item} />
          ))}
        </div>

        <div className="h-fit rounded-2xl border border-stone-200 bg-stone-50 p-6">
          <h2 className="text-lg font-semibold text-stone-900">Order summary</h2>

          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-stone-500">Subtotal</dt>
              <dd className="font-medium text-stone-900">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone-500">Shipping</dt>
              <dd className="font-medium text-stone-900">
                {shipping === 0 ? "Free" : formatPrice(shipping)}
              </dd>
            </div>
            {subtotal > 0 && subtotal < 100 && (
              <p className="text-xs text-amber-800">
                Add {formatPrice(100 - subtotal)} more for free shipping
              </p>
            )}
            <div className="flex justify-between border-t border-stone-200 pt-3">
              <dt className="font-semibold text-stone-900">Total</dt>
              <dd className="font-semibold text-stone-900">{formatPrice(total)}</dd>
            </div>
          </dl>

          <button
            type="button"
            className="mt-6 w-full rounded-full bg-stone-900 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-800"
          >
            Proceed to checkout
          </button>

          <Link
            href="/products"
            className="mt-4 block text-center text-sm font-medium text-stone-500 hover:text-stone-900"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
