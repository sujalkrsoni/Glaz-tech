import { products, ProductCategory } from "./products";

// Extract unique categories from products
export const getUniqueCategories = (): ProductCategory[] => {
  const categoryMap = new Map<string, ProductCategory>();

  products.forEach((product) => {
    if (!categoryMap.has(product.category.slug)) {
      categoryMap.set(product.category.slug, product.category);
    }
  });

  // Sort by priority (highest first)
  return Array.from(categoryMap.values()).sort(
    (a, b) => b.priority - a.priority
  );
};

export const getCategoryBySlug = (
  slug: string
): ProductCategory | undefined => {
  return getUniqueCategories().find((cat) => cat.slug === slug);
};

export const categories = getUniqueCategories();
