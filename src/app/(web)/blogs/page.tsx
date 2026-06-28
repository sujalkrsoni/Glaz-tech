import type { Metadata } from "next";
import BlogPageClient from "./BlogPageClient";
import { getSeoMetadata } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata("web", "blogs", {
    title: "Blog & Insights · Glaztech Aluminium & Glass",
    description: "Stay updated with the latest trends, insights, and industry news about glass and aluminium solutions.",
    keywords: "glass industry news, aluminium trends, architecture blog uae",
  });
}

export default function BlogPage() {
  return <BlogPageClient />;
}

