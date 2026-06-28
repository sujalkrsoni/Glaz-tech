import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";
import { getSeoMetadata } from "@/utils/seo";

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata("web", "contact-us", {
    title: "Contact Us · Glaztech Aluminium & Glass",
    description: "Get in touch with the Glaztech team to discuss your architectural glass and aluminium project requirements.",
    keywords: "contact glaztech, glass suppliers uae, dubai aluminium",
  });
}

export default function ContactPage() {
  return <ContactPageClient />;
}

