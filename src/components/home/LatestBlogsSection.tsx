import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { db } from "@/lib/db";
import { PILLAR_GUIDES } from "@/data/resource-guides";

interface LatestArticleCard {
  key: string;
  href: string;
  title: string;
  excerpt: string;
  coverImage: string | null;
  category: string;
  readTimeMinutes: number;
  publishedAt: Date;
}

export async function LatestBlogsContent() {
  let dbPosts: LatestArticleCard[] = [];

  try {
    const rows = await db.blogPost.findMany({
      where: { isPublished: true },
      select: {
        id: true,
        slug: true,
        title: true,
        excerpt: true,
        coverImage: true,
        category: true,
        readTimeMinutes: true,
        publishedAt: true,
      },
      orderBy: { publishedAt: "desc" },
      take: 3,
    });
    dbPosts = rows.map((p) => ({
      key: `db-${p.id}`,
      href: `/resources/${p.slug}`,
      title: p.title,
      excerpt: p.excerpt,
      coverImage: p.coverImage,
      category: p.category,
      readTimeMinutes: p.readTimeMinutes,
      publishedAt: new Date(p.publishedAt),
    }));
  } catch {
    dbPosts = [];
  }

  const staticPosts: LatestArticleCard[] = PILLAR_GUIDES.map((g) => ({
    key: `guide-${g.slug}`,
    href: g.slug,
    title: g.title,
    excerpt: g.description,
    coverImage: g.image,
    category: g.category,
    readTimeMinutes: g.readTimeMinutes,
    publishedAt: new Date(g.publishedAt),
  }));

  const posts = [...dbPosts, ...staticPosts]
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
    .slice(0, 3);

  if (posts.length === 0) return null;

  return (
    <div className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
      {posts.map((post) => (
        <article
          key={post.key}
          className="group flex w-[72vw] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-surface shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-accent/70 hover:shadow-md sm:w-[56vw] md:w-auto"
        >
          <Link
            href={post.href}
            className="relative block aspect-[16/10] w-full overflow-hidden bg-brand-surface-warm"
          >
            {post.coverImage ? (
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 72vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-brand-primary">
                <BookOpen className="h-7 w-7" />
              </div>
            )}
            <span className="absolute left-3 top-3 rounded-full bg-brand-surface/95 px-2.5 py-0.5 text-[11px] font-semibold text-brand-primary shadow-xs">
              {post.category}
            </span>
          </Link>

          <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
            <div>
              <div className="flex items-center gap-3 text-[11px] text-brand-ink-muted">
                <span>
                  {post.publishedAt.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.readTimeMinutes} min read
                </span>
              </div>

              <h3 className="mt-2 font-serif text-base font-bold leading-snug text-brand-ink group-hover:text-brand-primary sm:text-lg">
                <Link href={post.href}>{post.title}</Link>
              </h3>

              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-brand-ink-secondary sm:text-sm">
                {post.excerpt}
              </p>
            </div>

            <Link
              href={post.href}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent-ink hover:text-brand-primary"
            >
              <span>Read More</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
