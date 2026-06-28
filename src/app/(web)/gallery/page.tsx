import type { Metadata } from "next";
import GalleryPageClient from "./GalleryPageClient";
import { getSeoMetadata } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata("web", "gallery", {
    title: "Gallery · Glaztech Aluminium & Glass",
    description: "A showcase of our landmark installations redefining architectural glass engineering.",
    keywords: "glaztech gallery, glass architecture photos, aluminium projects",
  });
}

export default function GalleryPage() {
  return <GalleryPageClient />;
}

