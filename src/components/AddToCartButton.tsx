"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/product";

type AddToCartButtonProps = {
  product: Product;
  className?: string;
  withQuantity?: boolean;
};

export function AddToCartButton({
  product,
  className = "",
  withQuantity = false,
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  function decrease() {
    setQuantity((q) => Math.max(1, q - 1));
  }

  function increase() {
    setQuantity((q) => q + 1);
  }

  if (withQuantity) {
    return (
      <div className={`flex flex-wrap items-center gap-4 ${className}`}>
        <div className="flex items-center rounded-full border border-stone-200 bg-white">
          <button
            type="button"
            onClick={decrease}
            disabled={quantity <= 1}
            className="flex h-11 w-11 items-center justify-center text-lg text-stone-600 transition-colors hover:text-stone-900 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span
            className="min-w-10 text-center text-sm font-semibold text-stone-900"
            aria-live="polite"
            aria-label={`Quantity: ${quantity}`}
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={increase}
            className="flex h-11 w-11 items-center justify-center text-lg text-stone-600 transition-colors hover:text-stone-900"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={added}
          className="rounded-full bg-stone-900 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-800 disabled:opacity-70"
        >
          {added ? "Added to cart" : "Add to cart"}
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => addItem(product)}
      className={`rounded-full bg-stone-900 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-800 disabled:opacity-70 ${className}`}
      disabled={added}
    >
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}
