import type { Metadata } from "next";
import HomePageClient from "./HomePageClient";
import { getSeoMetadata } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata("web", "home", {
    title: "Glaztech Aluminium & Glass · Premium Architectural Solutions",
    description: "Glaztech offers premium aluminium and glass systems, including frameless, bi-folding, and automatic solutions for modern architecture.",
    keywords: "glass, aluminium, architecture, dubai, glaztech",
  });
}

export default function HomePage() {
  return <HomePageClient />;
}
