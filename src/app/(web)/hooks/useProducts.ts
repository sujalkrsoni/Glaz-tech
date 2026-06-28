import { useState, useEffect } from "react";

export interface Product {
  _id: string;
  id?: string;
  name: string;
  slug: string;
  mainImage?: string;
  images?: string[];
  shortDescription?: string;
  category: {
    _id: string;
    name: string;
    slug: string;
  };
  status: string;
  priority?: number;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  shortDescription?: string;
  status: string;
  priority: number;
}

interface UseProductsState {
  products: Product[];
  categories: Category[];
  loading: boolean;
  error: string | null;
}

const BASEURL = (process.env.NEXT_PUBLIC_BASE_URL || "").replace(/\/$/, "");

export function useProducts() {
  const [state, setState] = useState<UseProductsState>({
    products: [],
    categories: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchProductsAndCategories = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        // Fetch all products
        const productsUrl = `${BASEURL}/api/product/public/all`;
        const productsResponse = await fetch(productsUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!productsResponse.ok) {
          throw new Error("Failed to fetch products");
        }

        const productsData = await productsResponse.json();
        let products: Product[] = [];
        
        if (productsData.data?.result && Array.isArray(productsData.data.result)) {
          products = productsData.data.result;
        } else if (Array.isArray(productsData.data)) {
          products = productsData.data;
        } else if (Array.isArray(productsData)) {
          products = productsData;
        }

        // Fetch all categories
        const categoriesUrl = `${BASEURL}/api/productcategory/public/list`;
        const categoriesResponse = await fetch(categoriesUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        let categories: Category[] = [];
        if (categoriesResponse.ok) {
          const categoriesData = await categoriesResponse.json();
          
          if (categoriesData.data?.result && Array.isArray(categoriesData.data.result)) {
            categories = categoriesData.data.result.sort((a: any, b: any) => a.priority - b.priority);
          } else if (Array.isArray(categoriesData.data)) {
            categories = categoriesData.data;
          } else if (Array.isArray(categoriesData)) {
            categories = categoriesData;
          }
        }

        setState({
          products,
          categories,
          loading: false,
          error: null,
        });
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to fetch data";
        setState({
          products: [],
          categories: [],
          loading: false,
          error: errorMessage,
        });
      }
    };

    fetchProductsAndCategories();
  }, []);

  return state;
}
