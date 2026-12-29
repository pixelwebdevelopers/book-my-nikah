import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { db } from "@/lib/db";
import { buildBreadcrumbSchema, constructMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await db.blogPost.findUnique({
      where: { slug, isPublished: true },
      select: { title: true, excerpt: true, coverImage: true },
    });
    if (!post) {
      return constructMetadata({ title: "Article Not Found", noIndex: true });
    }
    return constructMetadata({
      title: post.title,
      description: post.excerpt,
      path: `/resources/${slug}`,
      image: post.coverImage || undefined,
      type: "article",
    });
  } catch {
    return constructMetadata({ title: "Nikah Guide", path: `/resources/${slug}` });
  }
}

function renderMarkdownBlocks(content: string) {
  const blocks = content.split(/\n\n+/);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("## ")) {
      return (
        <h2
          key={idx}
          className="mt-8 font-serif text-2xl font-bold tracking-tight text-brand-ink"
        >
          {trimmed.replace(/^##\s+/, "")}
        </h2>
      );
    }

    if (trimmed.startsWith("- ")) {
      const items = trimmed
        .split("\n")
        .map((line) => line.replace(/^-\s+/, "").trim())
        .filter(Boolean);
      return (
        <ul key={idx} className="list-disc space-y-2 pl-5">
          {items.map((item, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
          ))}
        </ul>
      );
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = trimmed
        .split("\n")
        .map((line) => line.replace(/^\d+\.\s+/, "").trim())
        .filter(Boolean);
      return (
        <ol key={idx} className="list-decimal space-y-2.5 pl-5">
          {items.map((item, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
          ))}
        </ol>
      );
    }

    return (
      <p
        key={idx}
        className="leading-relaxed"
        dangerouslySetInnerHTML={{ __html: formatInline(trimmed) }}
      />
    );
  });
}

function formatInline(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong class='font-semibold text-brand-ink'>$1</strong>");
}

async function ArticleContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const post = await db.blogPost.findUnique({
    where: { slug, isPublished: true },
  });

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    ...(post.coverImage
      ? { image: new URL(post.coverImage, siteConfig.url).toString() }
      : {}),
    datePublished: post.publishedAt.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: {
      "@type": "Organization",
      name: post.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: new URL(
      `/resources/${post.slug}`,
      siteConfig.url
    ).toString(),
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Resources", path: "/resources" },
    { name: post.title, path: `/resources/${post.slug}` },
  ]);

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema]} />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/resources"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent-ink hover:text-brand-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Resources</span>
        </Link>

        <header className="mt-5">
          <span className="inline-flex rounded-full bg-brand-primary-soft px-3 py-1 text-xs font-semibold text-brand-primary">
            {post.category}
          </span>
          <h1 className="mt-3 font-serif text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-brand-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5" />
              {post.authorName}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {post.readTimeMinutes} min read
            </span>
          </div>
        </header>

        {post.coverImage ? (
          <div className="relative mt-7 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-brand-border bg-brand-surface-warm">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              unoptimized
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="mt-8 space-y-5 rounded-3xl border border-brand-border bg-brand-surface p-6 text-sm text-brand-ink-secondary shadow-xs sm:p-10 sm:text-base">
          {renderMarkdownBlocks(post.content)}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl bg-brand-primary p-6 text-brand-ink-on-dark sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-serif text-xl font-bold">
              Need a Verified Nikah Khawan?
            </h2>
            <p className="mt-1 text-sm text-brand-ink-on-dark-muted">
              Connect with licensed registrars in Lahore, Karachi, Islamabad,
              Rawalpindi, Faisalabad, and Multan.
            </p>
          </div>
          <Link
            href="/#featured-nikah-khwans"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-accent-light px-5 py-2.5 text-sm font-semibold text-brand-primary-deep transition-colors hover:bg-brand-accent hover:text-brand-ink-on-dark"
          >
            <span>Browse Nikah Khawans</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </article>
    </>
  );
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-ink">
      <SiteHeader />
      <main className="flex-1 py-12 sm:py-16">
        <Suspense
          fallback={
            <div className="mx-auto max-w-3xl px-4">
              <div className="h-96 animate-pulse rounded-3xl border border-brand-border bg-brand-surface" />
            </div>
          }
        >
          <ArticleContent paramsPromise={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
