import type { Metadata } from "next";
import PrivacyPageClient from "./PrivacyPageClient";
import { getSeoMetadata } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata("web", "privacy", {
    title: "Privacy Policy · Glaztech Aluminium & Glass",
    description: "Learn how we collect, use, and protect your information across our website and services.",
    keywords: "privacy policy, glaztech privacy",
  });
}

export default function PrivacyPage() {
  return <PrivacyPageClient />;
}

