"use client";
import DynamicHeroSection from "@/app/(web)/sections/DynamicHeroSection";
import Image from "next/image";
import Link from "next/link";
import { useBlogs } from "@/app/(web)/hooks/useBlogs";
import { CategoryGridSkeleton } from "@/app/(web)/skeletons/CategorySkeleton";

export default function BlogPage() {
  const { blogs, loading, error } = useBlogs();
  return (
    <div className="min-h-screen">
      <DynamicHeroSection
        pageName="Blog & Insights"
        description="Stay updated with the latest trends, insights, and industry news about glass and aluminium solutions."
        backgroundImage="/assets/image/blog-main.jpg"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
        ctaButton={{ text: "Read Articles", href: "#blog-posts" }}
      />

      {/* BLOG SECTION */}
      <section
        id="blog-posts"
        className="relative w-full py-24 bg-gradient-to-b from-white via-slate-50 to-white"
      >
        <div className="max-w-9xl mx-auto px-4 md:px-6 lg:px-8">

          {/* ===== SECTION HEADER ===== */}
          <div className="mb-16 max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-cyan-500 mb-4">
              Insights
            </p>

            <h2 className="text-4xl sm:text-5xl font-light leading-tight mb-4">
              Latest{" "}
              <span className="italic font-serif text-slate-400">
                Articles
              </span>
            </h2>

            <p className="text-slate-500 text-base leading-relaxed">
              Explore industry insights, project highlights, and expert perspectives on aluminium and glass solutions.
            </p>
          </div>


          {/* ===== FEATURED BLOG ===== */}
          <div className="mb-16">
            {loading && !error ? (
              <CategoryGridSkeleton count={1} />
            ) : error || blogs.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-slate-400">No blogs available</p>
              </div>
            ) : (
              <Link href={`/blogs/${blogs[0]?.slug}`}>
                <div className="group relative overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer">

                {/* image */}
                <div className="relative h-[280px] sm:h-[350px] overflow-hidden">
                  <Image
                    src={blogs[0]?.image && blogs[0]?.image.trim() ? blogs[0]?.image : "/assets/image/blog-main.jpg"}
                    alt={blogs[0]?.title}
                    fill
                    style={{ objectFit: "cover" }}
                    priority
                    sizes="100vw"
                    className="group-hover:scale-105 transition duration-500"
                  />
                </div>

                {/* content */}
                <div className="p-8 sm:p-10">

                  <p className="text-xs uppercase tracking-widest text-cyan-600 mb-3">
                    {new Date(blogs[0]?.createdAt).toLocaleDateString()}
                  </p>

                  <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 mb-4 leading-snug">
                    {blogs[0]?.title}
                  </h3>

                  <div 
                    className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-2"
                    dangerouslySetInnerHTML={{ 
                      __html: blogs[0]?.description 
                    }}
                  />

                  <div className="inline-flex items-center gap-2 text-sm font-medium text-slate-800 hover:text-cyan-600 transition cursor-pointer">
                    Read Article
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </div>

                </div>
              </div>
              </Link>
            )}
          </div>


          {/* ===== BLOG GRID ===== */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {loading && !error ? (
              <CategoryGridSkeleton count={6} />
            ) : error || blogs.length === 0 ? (
              <div className="col-span-full text-center py-16">
                <p className="text-slate-400">No blogs available</p>
              </div>
            ) : (
              blogs.slice(1).map((blog) => (
                <Link 
                  key={blog._id}
                  href={`/blogs/${blog.slug}`}
                  className="block group"
                >
                  <div
                    className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer h-full flex flex-col p-6"
                  >

                  {/* Image */}
                  <div className="relative h-52 overflow-hidden rounded-lg mb-4">
                    <Image
                      src={blog.image && blog.image.trim() ? blog.image : "/assets/image/blog.jpg"}
                      alt={blog.title}
                      fill
                      style={{ objectFit: "cover" }}
                      sizes="100vw"
                      className="w-full h-full object-cover group-hover:scale-105 transition"
                    />
                  </div>

                  {/* Date */}
                  <p className="text-[11px] uppercase tracking-widest text-cyan-600 mb-3">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </p>

                  {/* Title */}
                  <h4 className="text-lg font-semibold text-slate-900 mb-4 leading-snug group-hover:text-cyan-600 transition">
                    {blog.title}
                  </h4>

                  {/* Description as HTML with line clamp */}
                  <div 
                    className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-3 flex-grow"
                    dangerouslySetInnerHTML={{ 
                      __html: blog.description.substring(0, 200) + '...' 
                    }}
                  />

                  {/* Read More Link */}
                  <div
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-800 group-hover:text-cyan-600 transition"
                  >
                    Read More
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>

                </div>
                </Link>
              ))
            )}

          </div>

        </div>
      </section>
    </div>
  );
}
