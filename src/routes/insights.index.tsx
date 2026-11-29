import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { absUrl } from "@/lib/site-url";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { ARTICLES, type Article } from "@/lib/la-content";
import { usePublished } from "@/lib/cms";
import { img } from "@/lib/cloudinary";

export const Route = createFileRoute("/insights/")({
  head: () => ({
    meta: [
      { title: "News & Articles | LOOK AFRICA GROUP LIMITED" },
      { name: "description", content: "Company news and articles from LOOK AFRICA GROUP LIMITED." },
      { property: "og:title", content: "News & Articles | LOOK AFRICA GROUP LIMITED" },
      { property: "og:url", content: absUrl("/insights") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absUrl("/insights") }],
  }),
  component: InsightsPage,
});

export function sortArticles<T extends { date: string }>(list: T[]): T[] {
  return [...list].sort((a, b) => (a.date < b.date ? 1 : -1));
}

function InsightsPage() {
  const posts = sortArticles(usePublished<Article>("blog", ARTICLES));
  const [cat, setCat] = useState<string>("All");
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category).filter(Boolean)))];
  const shown = cat === "All" ? posts : posts.filter((p) => p.category === cat);

  return (
    <PageShell>
      <PageHero
        eyebrow="News & articles"
        title="Company news and articles."
        lead="Updates from LOOK AFRICA GROUP LIMITED and perspectives on business and technology in Africa."
        image="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=80"
      />
      <section className="py-24 bg-background">
        <div className="container-x">
          {categories.length > 2 && (
            <div className="mb-12 flex flex-wrap gap-3">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`rounded-full border px-5 py-2.5 text-[12px] uppercase tracking-[0.12em] transition-colors ${
                    cat === c ? "bg-[var(--navy)] text-white border-[var(--navy)]" : "border-border hover:bg-[var(--grey)]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
          {shown.length === 0 ? (
            <p className="text-muted-foreground">No articles have been published yet.</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {shown.map((p, i) => (
                <Reveal key={p.slug} delay={i * 70}>
                  <Link to="/insights/$slug" params={{ slug: p.slug }} className="group block">
                    <div className="overflow-hidden mb-6">
                      <img
                        src={img(p.image, 900)}
                        alt=""
                        className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="text-xs uppercase tracking-[0.2em] text-[var(--gold)]">{p.category}</div>
                    <h3 className="font-display text-2xl mt-3 leading-tight group-hover:text-[var(--gold)] transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{p.excerpt}</p>
                    <div className="text-xs text-muted-foreground mt-4">
                      {new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {p.readTime}
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
