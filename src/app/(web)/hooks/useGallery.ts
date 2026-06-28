import { useState, useEffect } from "react";

export interface GalleryProduct {
  _id: string;
  name: string;
  slug: string;
  shortDescription?: string;
  images: string[];
}

interface UseGalleryState {
  products: GalleryProduct[];
  loading: boolean;
  error: string | null;
}

const BASEURL = (process.env.NEXT_PUBLIC_BASE_URL || "").replace(/\/$/, "");

export function useGallery() {
  const [state, setState] = useState<UseGalleryState>({
    products: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        const url = `${BASEURL}/api/product/public/gallery`;
        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch gallery: ${response.statusText}`);
        }

        const data = await response.json();

        let products: GalleryProduct[] = [];
        
        // Debug log
        console.log("Gallery API Response:", data);
        
        if (data.data?.result && Array.isArray(data.data.result)) {
          products = data.data.result.map((item: any) => ({
            _id: item._id || "",
            name: item.name || "",
            slug: item.slug || "",
            shortDescription: item.shortDescription || "",
            images: Array.isArray(item.images) ? item.images : [],
          }));
        } else if (Array.isArray(data.data)) {
          products = data.data.map((item: any) => ({
            _id: item._id || "",
            name: item.name || "",
            slug: item.slug || "",
            shortDescription: item.shortDescription || "",
            images: Array.isArray(item.images) ? item.images : [],
          }));
        }

        console.log("Processed products:", products);

        setState((prev) => ({
          ...prev,
          products,
          loading: false,
          error: null,
        }));
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Failed to fetch gallery";
        setState((prev) => ({
          ...prev,
          loading: false,
          error: errorMessage,
        }));
      }
    };

    fetchGallery();
  }, []);

  return {
    products: state.products,
    loading: state.loading,
    error: state.error,
  };
}
