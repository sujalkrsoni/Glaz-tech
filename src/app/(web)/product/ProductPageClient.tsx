"use client";

import DynamicHeroSection from "@/app/(web)/sections/DynamicHeroSection";
import ProductListSection from "@/app/(web)/product/components/ProductListSection";

export default function ProductPage() {
  return (
    <div className="min-h-screen">
      <DynamicHeroSection
        pageName="Our Products"
        description="Explore our premium range of aluminium and glass solutions designed for excellence and innovation in modern architecture."
        backgroundImage="/assets/image/hero2.png"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Products" },
        ]}
        ctaButton={{ text: "Browse Products", href: "#products-list" }}
      />
      <div id="products-list">
        <ProductListSection />
      </div>
    </div>
  );
}
