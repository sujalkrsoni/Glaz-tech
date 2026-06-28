import type { Metadata } from "next";
import CategoryPageClient from "./CategoryPageClient";
import { getSeoMetadata } from "@/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getSeoMetadata("web", `categories/${slug}`, {
    title: "Category Details · Glaztech Aluminium & Glass",
    description: "Explore our category of architectural glass and aluminium products.",
  });
}

export default function CategoryPage() {
  return <CategoryPageClient />;
}

