import { Link } from "@tanstack/react-router";
import { CalendarDays, ChevronRight, Phone } from "lucide-react";
import CTASection from "../components/CTASection";
import { siteConfig } from "../data/siteConfig";
import { PostCard, formatDate } from "./BlogListPage";

export function BlogPostPage({ post, recent }) {
  return (
    <>
      <article className="container-x py-12 lg:py-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
        >
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <Link to="/blog" className="hover:text-primary">
            Blog
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="line-clamp-1 text-foreground">{post.title}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <div className="min-w-0">
            <header>
              <h1 className="font-display text-3xl font-bold leading-tight md:text-4xl">
                {post.title}
              </h1>
              <p className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground">
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
                <span aria-hidden="true">·</span>
                <span>{siteConfig.name}</span>
              </p>
            </header>

            {post.image_url ? (
              <img
                src={post.image_url}
                alt={post.title}
                className="mt-8 aspect-[16/9] w-full rounded-xl border border-border object-cover"
                fetchPriority="high"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : null}

            <div
              className="article-content mt-8"
              dangerouslySetInnerHTML={{ __html: post.content_html }}
            />
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border border-border bg-card p-6 shadow-soft">
              <p className="eyebrow">Need a technician?</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Advance Thermo Care repairs furnaces, AC, refrigeration and high-end appliances in
                Pingree Grove and nearby towns.
              </p>
              <a
                href={siteConfig.phoneHref}
                className="mt-5 flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {siteConfig.phone}
              </a>
              <Link
                to="/contact"
                className="mt-3 block rounded-md border border-border px-5 py-3 text-center text-sm font-semibold transition hover:border-primary hover:text-primary"
              >
                Request service online
              </Link>
            </div>
          </aside>
        </div>
      </article>

      {recent.length ? (
        <section className="border-t border-border bg-surface">
          <div className="container-x py-14">
            <h2 className="font-display text-2xl font-bold">More from our blog</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {recent.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CTASection />
    </>
  );
}

export default BlogPostPage;
