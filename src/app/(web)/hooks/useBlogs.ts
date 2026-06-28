import { useState, useEffect } from "react";

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  image?: string;
  description: string;
  meta_title?: string;
  createdAt: string;
  updatedAt: string;
}

interface UseBlogsState {
  blogs: Blog[];
  loading: boolean;
  error: string | null;
}

const BASEURL = (process.env.NEXT_PUBLIC_BASE_URL || "").replace(/\/$/, "");

export function useBlogs() {
  const [state, setState] = useState<UseBlogsState>({
    blogs: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        const url = `${BASEURL}/api/blog/public/list`;
        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch blogs: ${response.statusText}`);
        }

        const data = await response.json();

        let blogs = [];
        if (data.data?.result && Array.isArray(data.data.result)) {
          blogs = data.data.result;
        } else if (Array.isArray(data.data)) {
          blogs = data.data;
        }

        setState((prev) => ({
          ...prev,
          blogs,
          loading: false,
          error: null,
        }));
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Failed to fetch blogs";
        setState((prev) => ({
          ...prev,
          loading: false,
          error: errorMessage,
        }));
      }
    };

    fetchBlogs();
  }, []);

  return {
    blogs: state.blogs,
    loading: state.loading,
    error: state.error,
  };
}
