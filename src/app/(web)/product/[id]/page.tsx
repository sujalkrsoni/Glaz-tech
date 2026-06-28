import type { Metadata } from "next";
import ProductDetailPageClient from "./ProductDetailPageClient";
import { getSeoMetadata } from "@/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return getSeoMetadata("web", `product/${id}`, {
    title: "Product Details · Glaztech Aluminium & Glass",
    description: "Detailed information about our premium architectural solutions.",
  });
}

export default function ProductDetailPage() {
  return <ProductDetailPageClient />;
}

