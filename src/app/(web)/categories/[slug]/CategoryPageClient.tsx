"use client";

import { useCategoryDetail } from "@/app/(web)/hooks/useCategoryDetail";
import DynamicHeroSection from "@/app/(web)/sections/DynamicHeroSection";
import ProductDetailSkeleton from "@/app/(web)/skeletons/ProductDetailSkeleton";
import Link from "next/link";
import { useParams } from "next/navigation";
import CategoryProductsGrid from "../components/CategoryProductsGrid";
import CategoryInfoCards from "../components/CategoryInfoCards";
import CategoryCTASection from "../components/CategoryCTASection";

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { category, products, loading, error } = useCategoryDetail(slug);

  if (loading) {
    return <ProductDetailSkeleton />;
  }

  if (error || !category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Category Not Found</h1>
          <p className="text-slate-400 mb-8">The category you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/categories" className="text-cyan-500 hover:text-cyan-400 font-semibold">
            Back to Categories
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <DynamicHeroSection
        pageName={category.name}
        description={
          category.shortDescription ||
          category.longDescription ||
          `Explore ${category.name} systems engineered for modern architecture.`
        }
        backgroundImage="/assets/image/hero2.png"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: category.name },
        ]}
        ctaButton={{ text: "View Products", href: "#products-grid" }}
      />

      {/* Category Details */}
      <section className="max-w-9xl mx-auto px-4 md:px-6 lg:px-8 py-10 md:py-14 ">
        

        {/* Products Grid */}
        <div id="products-grid">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight mb-8 md:mb-12">
            Products in <span className="text-cyan-500">{category.name}</span>
          </h2>

          <CategoryProductsGrid products={products} />
        </div>

        <CategoryInfoCards category={category} />

        <CategoryCTASection
          categoryName={category.name}
          productCount={products.length}
        />
      </section>
    </div>
  );
}
