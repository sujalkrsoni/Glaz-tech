import type { Metadata } from "next";
import ProjectPageClient from "./ProjectPageClient";
import { getSeoMetadata } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata("web", "project", {
    title: "Our Projects · Glaztech Aluminium & Glass",
    description: "Discover our landmark installations and portfolio of premium glass and aluminium projects across the UAE.",
    keywords: "glaztech projects, dubai architecture, glass installations",
  });
}

export default function ProjectPage() {
  return <ProjectPageClient />;
}
