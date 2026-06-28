"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "@/app/(web)/product/components/ProductCard";

interface ProductType {
  _id?: string;
  id?: string;
  name: string;
  slug: string;
  category?: any;
  shortDescription?: string;
  mainImage?: string;
  images?: string[];
  status: string;
  priority?: number;
  [key: string]: any;
}

interface CategoryProductsGridProps {
  products: ProductType[];
}

export default function CategoryProductsGrid({
  products,
}: CategoryProductsGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-400 text-lg mb-8">
          No products found in this category yet.
        </p>
        <Link
          href="/categories"
          className="text-cyan-500 hover:text-cyan-400 font-semibold"
        >
          Back to Categories
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      layout
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10"
    >
      <AnimatePresence mode="popLayout">
        {products.map((product, index) => (
          <motion.div
            key={product.id || product._id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
