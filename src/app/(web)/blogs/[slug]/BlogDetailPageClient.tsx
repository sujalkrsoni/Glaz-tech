"use client";

import BlueCTA from "@/app/(web)/sections/blue-cta";
import { motion } from "framer-motion";
import Image from "next/image";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useBlogDetail } from "@/app/(web)/hooks/useBlogDetail";
import { useBlogs } from "@/app/(web)/hooks/useBlogs";
import ProductDetailSkeleton from "@/app/(web)/skeletons/ProductDetailSkeleton";

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { blog, loading, error } = useBlogDetail(slug);
  const { blogs } = useBlogs();

  if (loading) {
    return <ProductDetailSkeleton />;
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Blog Not Found</h1>
          <p className="text-slate-400 mb-8">
            The blog you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/blogs"
            className="text-cyan-500 hover:text-cyan-400 font-semibold"
          >
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-white ">
      {/* ===== HERO IMAGE ===== */}
      <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[300px] overflow-hidden">
        <Image
          src={blog.image || "/assets/image/blog-main.jpg"}
          alt={blog.title}
          className="w-full h-full object-cover"
          fill
          priority
        />

        {/* overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/60" />

        {/* title */}
        <div className="absolute bottom-10 left-6 right-6 max-w-4xl">
          <div className="flex items-center gap-4 mb-4">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xs font-medium uppercase tracking-[0.25em] text-cyan-400"
            >
              <span className="text-cyan-200 px-3 py-1 rounded-full font-bold  backdrop-blur-sm">
                {new Date(blog.createdAt).toLocaleDateString()}
              </span>
            </motion.p>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold italic font-serif text-white/80 leading-tight">
            {blog.title}
          </h1>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <section className="py-20">
        <div className="max-w-9xl mx-auto px-4 md:px-6 lg:px-8">
          {/* section */}
          <div className="space-y-6 text-slate-600 leading-relaxed text-[15px]">
            <div
              className="prose prose-sm prose-p:mb-4 prose-p:text-slate-600 prose-h2:text-slate-900 prose-h2:text-2xl prose-h2:font-semibold prose-h2:mt-8 prose-h2:mb-4 prose-strong:font-semibold prose-strong:text-slate-900 prose-ul:list-disc prose-ul:ml-6 prose-li:mb-2 max-w-none"
              dangerouslySetInnerHTML={{
                __html: blog.description,
              }}
            />
          </div>

          {/* CTA */}
          <div className="mt-16 flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50 p-6 rounded-2xl">
            <p className="text-slate-700 font-medium">
              Need similar solutions for your project?
            </p>
            <BlueCTA
              text="Contact Us"
              href="/contact-us"
              className="px-6 py-3 text-[11px] tracking-[0.18em]"
            />
          </div>

          {/* RELATED POSTS */}
          <div className="mt-20">
            <h3 className="text-2xl font-semibold text-slate-900 mb-8">
              Related Articles
            </h3>

            <div className="grid sm:grid-cols-3 gap-6">
              {blogs
                .filter((b) => b.slug !== slug)
                .slice(0, 3)
                .map((relatedBlog) => (
                  <Link
                    key={relatedBlog._id}
                    href={`/blogs/${relatedBlog.slug}`}
                    className="block"
                  >
                    <div className="group rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition">
                      <div className="relative h-40 overflow-hidden">
                        <Image
                          src={relatedBlog.image || "/assets/image/blog.jpg"}
                          alt={relatedBlog.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition"
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>

                      <div className="p-4">
                        <h4 className="text-sm font-semibold text-slate-800 group-hover:text-cyan-600 transition">
                          {relatedBlog.title}
                        </h4>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
