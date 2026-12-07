export type Product = {
  id: string;
  slug: string;
  name: string;
  brandSlug: string;
  categorySlug: string;
  description: string;
  images: string[];
  specifications?: Record<string, string>;
};

export const products: Product[] = [];

export function getProductsByBrand(brandSlug: string): Product[] {
  return products.filter((product) => product.brandSlug === brandSlug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((product) => product.categorySlug === categorySlug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
