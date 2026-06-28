import { useState, useEffect } from "react";
import { Blog } from "./useBlogs";

interface UseBlogDetailState {
  blog: Blog | null;
  loading: boolean;
  error: string | null;
}

const BASEURL = (process.env.NEXT_PUBLIC_BASE_URL || "").replace(/\/$/, "");

export function useBlogDetail(slug: string) {
  const [state, setState] = useState<UseBlogDetailState>({
    blog: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!slug) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: "No slug provided",
      }));
      return;
    }

    const fetchBlogDetail = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        const url = `${BASEURL}/api/blog/public/slug/${slug}`;
        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch blog: ${response.statusText}`);
        }

        const data = await response.json();

        let blog = null;
        if (data.data?.result && Array.isArray(data.data.result) && data.data.result.length > 0) {
          blog = data.data.result[0];
        } else if (data.data && typeof data.data === 'object' && !Array.isArray(data.data)) {
          blog = data.data;
        }

        setState((prev) => ({
          ...prev,
          blog,
          loading: false,
          error: null,
        }));
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Failed to fetch blog";
        setState((prev) => ({
          ...prev,
          loading: false,
          error: errorMessage,
        }));
      }
    };

    fetchBlogDetail();
  }, [slug]);

  return {
    blog: state.blog,
    loading: state.loading,
    error: state.error,
  };
}
