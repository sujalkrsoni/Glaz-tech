import type { Metadata } from "next";
import BlogDetailPageClient from "./BlogDetailPageClient";
import { getSeoMetadata } from "@/utils/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getSeoMetadata("web", `blogs/${slug}`, {
    title: "Blog Details · Glaztech Aluminium & Glass",
    description: "Read detailed insights and articles on industry trends by Glaztech.",
  });
}

export default function BlogDetailPage() {
  return <BlogDetailPageClient />;
}

