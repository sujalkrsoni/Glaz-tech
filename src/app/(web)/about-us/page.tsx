import type { Metadata } from "next";
import AboutPageClient from "./AboutPageClient";
import { getSeoMetadata } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata("web", "about-us", {
    title: "About Us · Glaztech Aluminium & Glass",
    description: "Learn more about Glaztech, our expertise, and our commitment to delivering world-class aluminium and glass solutions.",
    keywords: "about glaztech, glass manufacturing, aluminium solutions uae",
  });
}

export default function AboutPage() {
  return <AboutPageClient />;
}
