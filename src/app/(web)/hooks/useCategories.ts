import { useState, useEffect } from "react";

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  shortDescription?: string;
  status: string;
  priority: number;
}

interface UseCategoriesState {
  categories: Category[];
  loading: boolean;
  error: string | null;
}

const BASEURL = (process.env.NEXT_PUBLIC_BASE_URL || "").replace(/\/$/, "");

export function useCategories() {
  const [state, setState] = useState<UseCategoriesState>({
    categories: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));
        
        const url = `${BASEURL}/api/productcategory/public/list`;
        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch categories: ${response.statusText}`);
        }

        const data = await response.json();
        
        // Handle API response structure - categories are in data.data.result
        let categories = [];
        if (data.data?.result && Array.isArray(data.data.result)) {
          categories = data.data.result.sort((a: any, b: any) => a.priority - b.priority);
        } else if (Array.isArray(data.data)) {
          categories = data.data;
        } else if (Array.isArray(data)) {
          categories = data;
        }
        
        setState({
          categories,
          loading: false,
          error: null,
        });
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to fetch categories";
        setState({
          categories: [],
          loading: false,
          error: errorMessage,
        });
      }
    };

    fetchCategories();
  }, []);

  return state;
}
