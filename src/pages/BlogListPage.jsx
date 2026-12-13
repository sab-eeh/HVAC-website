import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays } from "lucide-react";
import PageHero from "../components/PageHero";
import CTASection from "../components/CTASection";
import blogHero from "../assets/gallery-7.webp";

export function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "America/Chicago",
    });
  } catch {
    return "";
  }
}

export function PostCard({ post }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-soft">
      <Link
        to="/blog/$slug"
        params={{ slug: post.slug }}
        className="block aspect-[16/9] overflow-hidden bg-secondary"
      >
        {post.image_url ? (
          <img
            src={post.image_url}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            onError={(e) => {
              e.currentTarget.style.visibility = "hidden";
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-primary/10 font-display text-lg font-bold text-primary">
            Advance Thermo Care
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
        </p>
        <h2 className="mt-2 font-display text-lg font-bold leading-snug">
          <Link to="/blog/$slug" params={{ slug: post.slug }} className="hover:text-primary">
            {post.title}
          </Link>
        </h2>
        {post.excerpt ? (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        ) : null}
        <Link
          to="/blog/$slug"
          params={{ slug: post.slug }}
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary"
          aria-label={`Read: ${post.title}`}
        >
          Read article <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function BlogListPage({ posts, total, page, perPage }) {
  const pages = Math.max(1, Math.ceil(total / perPage));

  return (
    <>
      <PageHero
        eyebrow="Tips & Guides"
        title="HVAC, Refrigeration & Appliance Blog"
        text="Practical advice from Advance Thermo Care on keeping your furnace, air conditioner, refrigeration equipment and premium appliances running well in Northern Illinois."
        image={blogHero}
        imageAlt="High-efficiency gas furnace installed in a basement"
        crumbs={[{ label: "Home", to: "/" }, { label: "Blog" }]}
      />

      <section className="container-x py-16 lg:py-20">
        {posts.length ? (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>

            {pages > 1 ? (
              <nav
                aria-label="Blog pages"
                className="mt-12 flex items-center justify-center gap-3 text-sm"
              >
                {page > 1 ? (
                  <Link
                    to="/blog"
                    search={page - 1 > 1 ? { page: page - 1 } : {}}
                    className="rounded-md border border-border px-4 py-2 font-medium hover:border-primary hover:text-primary"
                  >
                    ← Newer
                  </Link>
                ) : null}
                <span className="text-muted-foreground">
                  Page {page} of {pages}
                </span>
                {page < pages ? (
                  <Link
                    to="/blog"
                    search={{ page: page + 1 }}
                    className="rounded-md border border-border px-4 py-2 font-medium hover:border-primary hover:text-primary"
                  >
                    Older →
                  </Link>
                ) : null}
              </nav>
            ) : null}
          </>
        ) : (
          <div className="mx-auto max-w-xl rounded-xl border border-border bg-card p-8 text-center">
            <h2 className="font-display text-xl font-bold">Articles are on the way</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              We're preparing helpful guides on heating, cooling and appliance care. In the
              meantime, call us with any question about your system.
            </p>
          </div>
        )}
      </section>

      <CTASection />
    </>
  );
}

export default BlogListPage;
