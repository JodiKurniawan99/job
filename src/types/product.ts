export type Category = "clothing" | "electronics" | "home" | "accessories";

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  featured?: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
