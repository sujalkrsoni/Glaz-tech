import { useState, useEffect } from "react";

export interface ProductDetail {
  _id?: string;
  heading: string;
  name: string;
  image?: string;
  description: string;
  features: string[];
}

export interface ProductData {
  _id: string;
  id?: string;
  name: string;
  slug: string;
  category: {
    _id: string;
    name: string;
    slug: string;
  };
  shortDescription?: string;
  longDescription?: string;
  mainImage?: string;
  images?: string[];
  details?: ProductDetail[];
  status: string;
  priority?: number;
  metaTitle?: string;
  metaDescription?: string;
  sku?: string;
}

interface UseProductDetailState {
  product: ProductData | null;
  relatedProducts: ProductData[];
  loading: boolean;
  error: string | null;
}

const BASEURL = (process.env.NEXT_PUBLIC_BASE_URL || "").replace(/\/$/, "");

export function useProductDetail(slug: string) {
  const [state, setState] = useState<UseProductDetailState>({
    product: null,
    relatedProducts: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!slug) return;

    const fetchProductDetail = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        // Fetch product by slug
        const productUrl = `${BASEURL}/api/product/public/slug/${slug}`;
        const productResponse = await fetch(productUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!productResponse.ok) {
          throw new Error("Product not found");
        }

        const productData = await productResponse.json();
        const product = productData.data || productData;

        if (!product || !product._id) {
          throw new Error("Invalid product data");
        }

        // Fetch related products (same category)
        let relatedProducts: ProductData[] = [];
        if (product.category?._id) {
          const relatedUrl = `${BASEURL}/api/product/public/category/${product.category._id}`;
          const relatedResponse = await fetch(relatedUrl, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          });

          if (relatedResponse.ok) {
            const relatedData = await relatedResponse.json();
            const allCategoryProducts = relatedData.data?.result || relatedData.data || [];
            // Filter out the current product
            relatedProducts = allCategoryProducts.filter(
              (p: ProductData) => p._id !== product._id
            );
          }
        }

        setState({
          product,
          relatedProducts,
          loading: false,
          error: null,
        });
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to fetch product details";
        setState({
          product: null,
          relatedProducts: [],
          loading: false,
          error: errorMessage,
        });
      }
    };

    fetchProductDetail();
  }, [slug]);

  return state;
}
