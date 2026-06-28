import type { Metadata } from "next";
import CategoriesPageClient from "./CategoriesPageClient";
import { getSeoMetadata } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata("web", "categories", {
    title: "Product Categories · Glaztech Aluminium & Glass",
    description: "Explore all categories of high-performance glass and aluminium systems by Glaztech.",
    keywords: "glass categories, aluminium systems, folding doors, automatic doors",
  });
}

export default function CategoriesPage() {
  return <CategoriesPageClient />;
}

