import type { Metadata } from "next";

type SeoFallback = {
  title: string;
  description: string;
  keywords?: string;
};

type SeoRecord = {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  isIndexed?: boolean;
};

type ApiResponse<T> = {
  data?: T;
};

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export async function getSeoMetadata(
  pageType: string,
  slug: string,
  fallback: SeoFallback
): Promise<Metadata> {
  if (!BASE_URL) {
    return {
      title: fallback.title,
      description: fallback.description,
      keywords: fallback.keywords,
    };
  }

  try {
    const url = `${BASE_URL}/api/seo/public?pageType=${encodeURIComponent(pageType)}&slug=${encodeURIComponent(slug)}`;
    const response = await fetch(url, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return {
        title: fallback.title,
        description: fallback.description,
        keywords: fallback.keywords,
      };
    }

    const json = (await response.json()) as ApiResponse<SeoRecord>;
    const data = json?.data;

    return {
      title: data?.title || fallback.title,
      description: data?.description || fallback.description,
      keywords: data?.keywords || fallback.keywords,
      robots:
        data?.isIndexed === false
          ? { index: false, follow: false }
          : { index: true, follow: true },
      alternates: data?.canonical
        ? { canonical: data.canonical }
        : undefined,
    };
  } catch {
    return {
      title: fallback.title,
      description: fallback.description,
      keywords: fallback.keywords,
    };
  }
}
