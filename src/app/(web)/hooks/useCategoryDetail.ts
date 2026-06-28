import { useState, useEffect } from "react";

export interface CategoryDetail {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  shortDescription?: string;
  longDescription?: string;
  metaTitle?: string;
  metaDescription?: string;
  status: string;
  priority: number;
}

export interface Product {
  _id: string;
  id?: string;
  name: string;
  slug: string;
  mainImage?: string;
  images?: string[];
  shortDescription?: string;
  category: string | CategoryDetail;
  status: string;
  price?: number;
}

interface UseCategoryDetailState {
  category: CategoryDetail | null;
  products: Product[];
  loading: boolean;
  error: string | null;
}

const BASEURL = (process.env.NEXT_PUBLIC_BASE_URL || "").replace(/\/$/, "");

export function useCategoryDetail(slug: string) {
  const [state, setState] = useState<UseCategoryDetailState>({
    category: null,
    products: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!slug) return;

    const fetchCategoryAndProducts = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        // Fetch category by slug
        const categoryUrl = `${BASEURL}/api/productcategory/public/${slug}`;
        const categoryResponse = await fetch(categoryUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!categoryResponse.ok) {
          throw new Error("Category not found");
        }

        const categoryData = await categoryResponse.json();
        const category = categoryData.data || categoryData;

        if (!category || !category._id) {
          throw new Error("Invalid category data");
        }

        // Fetch products by category ID
        const productsUrl = `${BASEURL}/api/product/public/category/${category._id}`;
        const productsResponse = await fetch(productsUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        let products: Product[] = [];
        if (productsResponse.ok) {
          const productsData = await productsResponse.json();
          products = productsData.data?.result || productsData.data || [];
        }

        setState({
          category,
          products: Array.isArray(products) ? products : [],
          loading: false,
          error: null,
        });
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to fetch category details";
        setState({
          category: null,
          products: [],
          loading: false,
          error: errorMessage,
        });
      }
    };

    fetchCategoryAndProducts();
  }, [slug]);

  return state;
}
