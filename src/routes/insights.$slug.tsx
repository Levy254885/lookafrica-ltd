import { createFileRoute, Link } from "@tanstack/react-router";
import { absUrl, OG_IMAGE, SITE_URL } from "@/lib/site-url";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { SiteBreadcrumbs } from "@/components/site/SiteBreadcrumbs";
import { ARTICLES, DIVISIONS, type Article } from "@/lib/la-content";
import { usePublished, useSite } from "@/lib/cms";
import { img } from "@/lib/cloudinary";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => ({ slug: params.slug, fallback: ARTICLES.find((p) => p.slug === params.slug) ?? null }),
  head: ({ loaderData }) => {
    const post = loaderData?.fallback;
    if (!post) return { meta: [{ title: "Article | LOOK AFRICA GROUP LIMITED" }] };
    const pageUrl = absUrl(`/insights/${post.slug}`);
    const ogImg = post.image?.startsWith("http") ? OG_IMAGE : post.image || OG_IMAGE;
    return {
      meta: [
        { title: `${post.title} | LOOK AFRICA GROUP LIMITED` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:url", content: pageUrl },
        { property: "og:type", content: "article" },
        { property: "og:image", content: ogImg },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: pageUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            image: post.image,
            author: { "@type": "Organization", name: "LOOK AFRICA GROUP LIMITED" },
            publisher: { "@type": "Organization", name: "LOOK AFRICA GROUP LIMITED" },
            mainEntityOfPage: pageUrl,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            inLanguage: "en",
          }),
        },
      ],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { slug, fallback } = Route.useLoaderData() as { slug: string; fallback: Article | null };
  const posts = usePublished<Article>("blog", ARTICLES);
  const divisions = usePublished("divisions", DIVISIONS);
  const site = useSite();
  const post = posts.find((p) => p.slug === slug) ?? (fallback && posts.length === 0 ? fallback : undefined);

  if (!post) {
    return (
      <PageShell>
        <div className="container-x py-40 text-center">
          <h1 className="font-display text-4xl">Article not found</h1>
          <Link to="/insights" className="btn-outline-navy mt-8 inline-flex">
            All articles
          </Link>
        </div>
      </PageShell>
    );
  }
  const sections = post.body ?? [];

  return (
    <PageShell>
      <SiteBreadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "News & articles", href: "/insights" }, { label: post.title }]}
      />
      <PageHero eyebrow={post.category} title={post.title} lead={post.excerpt} image={img(post.image, 1200)} />
      <article className="py-24 bg-background">
        <div className="container-x max-w-3xl">
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-10">
            {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {post.readTime}
            {post.author ? ` · ${post.author}` : ""}
          </div>
          <div className="max-w-none text-foreground leading-relaxed">
            {sections.map((s) => (
              <section key={s.h} className="mb-12">
                {s.h && <h2 className="font-display text-2xl md:text-3xl mb-5 leading-tight">{s.h}</h2>}
                <div className="space-y-5">
                  {s.p.map((para, i) => (
                    <p key={i} className="text-muted-foreground">
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            ))}
            {post.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span key={t} className="px-3 py-1 border border-[var(--gold)]/40 text-xs uppercase tracking-[0.12em]">
                    {t}
                  </span>
                ))}
              </div>
            )}
            {site.email && (
              <p className="mt-10 text-muted-foreground">
                To discuss this subject, write to{" "}
                <a href={`mailto:${site.email}`} className="text-[var(--gold)] underline">
                  {site.email}
                </a>
                .
              </p>
            )}
          </div>
          <div className="mt-16 pt-8 border-t border-border space-y-10">
            <div>
              <h2 className="font-display text-xl mb-4">Related divisions</h2>
              <ul className="space-y-2">
                {divisions.slice(0, 4).map((s) => (
                  <li key={s.slug}>
                    <Link
                      to="/divisions/$slug"
                      params={{ slug: s.slug }}
                      className="text-sm text-muted-foreground hover:text-[var(--navy)]"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-xl mb-4">More articles</h2>
              <ul className="space-y-2">
                {posts
                  .filter((x) => x.slug !== post.slug)
                  .slice(0, 4)
                  .map((x) => (
                    <li key={x.slug}>
                      <Link
                        to="/insights/$slug"
                        params={{ slug: x.slug }}
                        className="text-sm text-muted-foreground hover:text-[var(--navy)]"
                      >
                        {x.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/insights" className="text-sm uppercase tracking-[0.18em] text-[var(--gold)]">
                ← All articles
              </Link>
              <Link to="/contact" className="text-sm uppercase tracking-[0.18em] text-[var(--navy)]">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
