import type { Metadata } from "next";
import ProductPageClient from "./ProductPageClient";
import { getSeoMetadata } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata("web", "product", {
    title: "Our Products · Glaztech Aluminium & Glass",
    description: "Explore our comprehensive range of high-performance architectural glass and aluminium products.",
    keywords: "glass products, aluminium products, architectural systems",
  });
}

export default function ProductPage() {
  return <ProductPageClient />;
}
