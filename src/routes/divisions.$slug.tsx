import { createFileRoute, Link } from "@tanstack/react-router";
import { absUrl, OG_IMAGE } from "@/lib/site-url";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { SiteBreadcrumbs } from "@/components/site/SiteBreadcrumbs";
import { Reveal } from "@/components/site/Reveal";
import { DIVISIONS, ARTICLES, type Division } from "@/lib/la-content";
import { ArrowRight, Check, ChevronDown, ExternalLink } from "lucide-react";
import { useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { usePublished } from "@/lib/cms";
import { img } from "@/lib/cloudinary";

export const Route = createFileRoute("/divisions/$slug")({
  // No notFound() in the loader: divisions created in the dashboard only exist client-side,
  // so a missing static entry is resolved against live content in the component.
  loader: ({ params }) => ({ slug: params.slug, fallback: DIVISIONS.find((s) => s.slug === params.slug) ?? null }),
  head: ({ loaderData }) => {
    const s = loaderData?.fallback;
    if (!s) return { meta: [{ title: "Division | LOOK AFRICA GROUP LIMITED" }] };
    const url = absUrl(`/divisions/${s.slug}`);
    const og = s.image?.startsWith("http") ? OG_IMAGE : s.image || OG_IMAGE;
    return {
      meta: [
        { title: `${s.title} | LOOK AFRICA GROUP LIMITED` },
        { name: "description", content: s.summary },
        { property: "og:title", content: `${s.title} | LOOK AFRICA GROUP LIMITED` },
        { property: "og:description", content: s.summary },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { property: "og:image", content: og },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.title,
            description: s.summary,
            provider: { "@type": "Organization", name: "LOOK AFRICA GROUP LIMITED", url: absUrl("/") },
            url,
          }),
        },
      ],
    };
  },
  component: DivisionDetail,
});

function DivisionDetail() {
  const { slug, fallback } = Route.useLoaderData() as { slug: string; fallback: Division | null };
  const divisions = usePublished("divisions", DIVISIONS);
  const articles = usePublished("blog", ARTICLES);
  const [openFaq, setOpenFaq] = useState<string>();

  const s = divisions.find((d) => d.slug === slug) ?? (fallback && divisions.length === 0 ? fallback : undefined);

  if (!s) {
    return (
      <PageShell>
        <div className="container-x py-40 text-center">
          <h1 className="font-display text-4xl">Division not found</h1>
          <Link to="/divisions" className="btn-outline-navy mt-8 inline-flex">
            All divisions
          </Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <SiteBreadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Divisions", href: "/divisions" }, { label: s.title }]}
      />
      <PageHero eyebrow={`Division ${s.number}`} title={s.title} lead={s.short} image={img(s.image, 1200)} />

      <section className="py-12 border-b border-border bg-background">
        <div className="container-x max-w-3xl">
          <Reveal>
            {s.logo && <img src={img(s.logo, 240)} alt={`${s.title} logo`} className="mb-6 h-14 w-auto object-contain" />}
            <p className="text-base md:text-lg leading-relaxed text-foreground">{s.summary}</p>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              {s.title} is part of the LOOK AFRICA GROUP LIMITED ecosystem.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container-x grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="eyebrow mb-4">Overview</div>
              <h2 className="font-display text-3xl leading-tight">{s.summary}</h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8 space-y-5 text-muted-foreground leading-relaxed">
            {s.detail.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {s.highlights.length > 0 && (
        <section className="py-24 bg-[var(--bone)]">
          <div className="container-x grid lg:grid-cols-12 gap-14">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="eyebrow mb-4">Highlights</div>
                <h2 className="font-display text-3xl md:text-4xl leading-tight">What {s.title} is built for.</h2>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <ul className="space-y-4">
                {s.highlights.map((c, i) => (
                  <Reveal key={c} delay={i * 60}>
                    <li className="flex gap-4 border-t border-border pt-4">
                      <span className="font-display text-[var(--gold)] text-sm">0{i + 1}</span>
                      <span className="text-foreground">{c}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {s.capabilities.length > 0 && (
        <section className="py-24 bg-[var(--navy-deep)] text-[var(--bone)]">
          <div className="container-x">
            <Reveal>
              <div className="eyebrow eyebrow-light mb-4">Capabilities</div>
              <h2 className="font-display text-3xl md:text-5xl leading-tight max-w-2xl mb-14">What it offers.</h2>
            </Reveal>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
              {s.capabilities.map((m, i) => (
                <Reveal key={m.title} delay={i * 70}>
                  <div className="bg-[var(--navy-deep)] p-8">
                    <div className="font-display text-[var(--gold)] tracking-[0.3em] text-sm">0{i + 1}</div>
                    <h3 className="font-display text-xl mt-4 text-[var(--bone)]">{m.title}</h3>
                    <p className="text-sm text-white/60 mt-3 leading-relaxed">{m.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-24 bg-background">
        <div className="container-x grid lg:grid-cols-2 gap-14">
          <Reveal>
            <div className="eyebrow mb-4">Who it is for</div>
            <h2 className="font-display text-3xl mb-8 leading-tight">Designed for.</h2>
            <ul className="space-y-4">
              {s.audience.map((d) => (
                <li key={d} className="flex gap-3 items-start">
                  <Check size={18} className="text-[var(--gold)] mt-1 shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="eyebrow mb-4">Focus areas</div>
            <h2 className="font-display text-3xl mb-8 leading-tight">At a glance.</h2>
            <div className="flex flex-wrap gap-3">
              {s.tags.map((st) => (
                <span key={st} className="px-4 py-2 border border-[var(--gold)]/40 text-sm text-foreground">
                  {st}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {s.faqs.length > 0 && (
        <section className="py-24 bg-[var(--bone)]">
          <div className="container-x grid lg:grid-cols-12 gap-14">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="eyebrow mb-4">FAQ</div>
                <h2 className="font-display text-3xl md:text-4xl leading-tight">Common questions.</h2>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Accordion.Root type="single" collapsible value={openFaq} onValueChange={setOpenFaq}>
                {s.faqs.map((f, i) => (
                  <Accordion.Item key={i} value={String(i)} className="border-b border-border">
                    <Accordion.Trigger className="w-full flex justify-between items-start py-6 text-left group">
                      <span className="font-display text-lg pr-6">{f.q}</span>
                      <ChevronDown className="text-[var(--gold)] transition-transform data-[state=open]:rotate-180 mt-1 shrink-0" />
                    </Accordion.Trigger>
                    <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                      <p className="pb-6 text-muted-foreground leading-relaxed">{f.a}</p>
                    </Accordion.Content>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-background">
        <div className="container-x">
          <Reveal>
            <div className="eyebrow mb-4">Related</div>
            <h2 className="font-display text-3xl leading-tight mb-8">Continue exploring.</h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-display text-lg mb-4">News &amp; articles</h3>
              <ul className="space-y-3">
                {articles.slice(0, 4).map((post) => (
                  <li key={post.slug}>
                    <Link
                      to="/insights/$slug"
                      params={{ slug: post.slug }}
                      className="text-sm text-muted-foreground hover:text-[var(--navy)] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/insights" className="text-sm text-[var(--gold)]">
                    All articles →
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-display text-lg mb-4">Other divisions</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {divisions
                  .filter((d) => d.slug !== s.slug)
                  .map((d) => (
                    <li key={d.slug}>
                      <Link to="/divisions/$slug" params={{ slug: d.slug }} className="hover:text-[var(--navy)]">
                        {d.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--navy-deep)] text-[var(--bone)]">
        <div className="container-x text-center max-w-3xl mx-auto">
          <Reveal>
            <div className="eyebrow mb-6 flex justify-center">Get in touch</div>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Speak with the LOOK AFRICA team about {s.title}.
            </h2>
            <div className="mt-10 flex justify-center gap-4 flex-wrap">
              <Link to="/contact" className="btn-gold">
                Contact us <ArrowRight size={16} />
              </Link>
              {s.link && (
                <a href={s.link} target="_blank" rel="noopener noreferrer" className="btn-outline-gold inline-flex items-center gap-2">
                  Visit {s.title} <ExternalLink size={14} />
                </a>
              )}
              <Link to="/divisions" className="btn-outline-navy">
                All divisions
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
