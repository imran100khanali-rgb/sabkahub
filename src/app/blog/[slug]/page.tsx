import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { siteConfig } from "@/data/site";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      publishedTime: post.date,
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.date,
    image: `${siteConfig.url}${post.image}`,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}${siteConfig.logo}`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="bg-[var(--surface)]">
        {/* Header */}
        <header className="border-b border-[var(--border)] bg-[var(--bg)] py-14 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--primary)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Blog &amp; Insights
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-semibold text-[var(--accent)]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {post.formattedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[var(--primary)] sm:text-4xl lg:text-[2.65rem]">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {post.excerpt}
            </p>
          </div>
        </header>

        {/* Featured Image & Body */}
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="mb-10 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)]">
            <img
              src={post.image}
              alt={post.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div
            className="editorial-prose"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          {/* Author / CTA Box */}
          <div className="mt-14 rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-7 sm:p-9">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--secondary)]">
                  Published by SAB KA HUB DIGITAL WORLD
                </p>
                <h2 className="mt-1 text-xl font-bold text-[var(--primary)]">
                  Need Help Implementing These Strategies?
                </h2>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                  Talk with our Ajmer &amp; Jaipur team about SEO, websites, paid
                  campaigns, or creative branding.
                </p>
              </div>
              <Link
                href="/contact-us#quote"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-white"
              >
                Get a Free Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="border-t border-[var(--border)] bg-[var(--bg)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="mb-8 text-2xl font-bold text-[var(--primary)]">
            More Articles from SAB KA HUB
          </h2>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {related.map((r) => (
              <article
                key={r.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
              >
                <Link
                  href={`/blog/${r.slug}`}
                  className="block aspect-[16/9] overflow-hidden bg-[var(--surface-elevated)]"
                >
                  <img
                    src={r.image}
                    alt={r.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold text-[var(--accent)]">
                    {r.category}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[var(--primary)]">
                    <Link
                      href={`/blog/${r.slug}`}
                      className="hover:text-[var(--accent)]"
                    >
                      {r.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    {r.formattedDate}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
