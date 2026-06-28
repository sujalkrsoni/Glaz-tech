import type { Metadata } from "next";
import TermsPageClient from "./TermsPageClient";
import { getSeoMetadata } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata("web", "terms", {
    title: "Terms & Conditions · Glaztech Aluminium & Glass",
    description: "Review the terms and conditions that apply to our products and services.",
    keywords: "terms and conditions, glaztech terms",
  });
}

export default function TermsPage() {
  return <TermsPageClient />;
}

