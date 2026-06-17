import type { Category, Product } from "@/types/product";

export const categories: { id: Category; label: string }[] = [
  { id: "clothing", label: "Clothing" },
  { id: "electronics", label: "Electronics" },
  { id: "home", label: "Home" },
  { id: "accessories", label: "Accessories" },
];

export const products: Product[] = [
  {
    id: "1",
    slug: "linen-overshirt",
    name: "Linen Overshirt",
    description:
      "A relaxed-fit overshirt woven from breathable linen. Perfect for layering through every season.",
    price: 89,
    category: "clothing",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
    featured: true,
  },
  {
    id: "2",
    slug: "wireless-earbuds-pro",
    name: "Wireless Earbuds Pro",
    description:
      "Active noise cancellation, 32-hour battery life, and crystal-clear calls in a compact design.",
    price: 149,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
    featured: true,
  },
  {
    id: "3",
    slug: "ceramic-pour-over-set",
    name: "Ceramic Pour-Over Set",
    description:
      "Hand-glazed ceramic dripper and carafe for a slow, ritualistic morning brew.",
    price: 64,
    category: "home",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=80",
    featured: true,
  },
  {
    id: "4",
    slug: "leather-weekender",
    name: "Leather Weekender",
    description:
      "Full-grain leather bag with a removable shoulder strap. Fits a weekend's worth of essentials.",
    price: 220,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
    featured: true,
  },
  {
    id: "5",
    slug: "merino-crew-sweater",
    name: "Merino Crew Sweater",
    description:
      "Fine-gauge merino wool with a soft hand feel. Naturally temperature-regulating and odor-resistant.",
    price: 98,
    category: "clothing",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80",
  },
  {
    id: "6",
    slug: "smart-watch-series",
    name: "Smart Watch Series",
    description:
      "Health tracking, GPS, and a always-on display in a slim aluminum case.",
    price: 299,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
  },
  {
    id: "7",
    slug: "wool-throw-blanket",
    name: "Wool Throw Blanket",
    description:
      "Soft merino-blend throw with a subtle herringbone weave. Machine washable.",
    price: 78,
    category: "home",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
  },
  {
    id: "8",
    slug: "minimalist-sunglasses",
    name: "Minimalist Sunglasses",
    description:
      "Acetate frames with polarized lenses and UV400 protection. Includes a hard case.",
    price: 55,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1572635196233-14b4f7fb98bb?w=800&q=80",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductsByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}
