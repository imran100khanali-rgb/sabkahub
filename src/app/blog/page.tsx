import type { Metadata } from "next";
import { blogPosts } from "@/data/blog";
import { BlogListClient } from "@/components/BlogListClient";

export const metadata: Metadata = {
  title: "Blog & Digital Insights",
  description:
    "Explore practical articles on Meta Ads, SEO, AI SEO & GEO, web development, graphic design, video editing, and digital marketing from SAB KA HUB DIGITAL WORLD.",
};

export default function BlogPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--secondary)]">
              Knowledge Hub
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--primary)] sm:text-5xl">
              SAB KA HUB{" "}
              <span className="font-serif font-normal italic text-[var(--accent)]">
                Insights &amp; Articles
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              Practical perspectives, strategy guides, and industry insights on
              digital marketing, SEO, web design, branding, and video
              production.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface)] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <BlogListClient posts={blogPosts} />
        </div>
      </section>
    </>
  );
}
