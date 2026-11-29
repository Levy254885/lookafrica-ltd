import { createFileRoute, Link } from "@tanstack/react-router";
import { absUrl, OG_IMAGE } from "@/lib/site-url";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { SiteBreadcrumbs } from "@/components/site/SiteBreadcrumbs";
import { Reveal } from "@/components/site/Reveal";
import { SECTORS, DIVISIONS, type Sector } from "@/lib/la-content";
import { ArrowRight, Check } from "lucide-react";
import { usePublished } from "@/lib/cms";
import { img } from "@/lib/cloudinary";

export const Route = createFileRoute("/industries/$slug")({
  loader: ({ params }) => ({ slug: params.slug, fallback: SECTORS.find((s) => s.slug === params.slug) ?? null }),
  head: ({ loaderData }) => {
    const i = loaderData?.fallback;
    if (!i) return { meta: [{ title: "Opportunities | LOOK AFRICA GROUP LIMITED" }] };
    const url = absUrl(`/industries/${i.slug}`);
    return {
      meta: [
        { title: `${i.name} | LOOK AFRICA GROUP LIMITED` },
        { name: "description", content: i.short },
        { property: "og:title", content: `${i.name} | LOOK AFRICA GROUP LIMITED` },
        { property: "og:description", content: i.short },
        { property: "og:url", content: url },
        { property: "og:image", content: OG_IMAGE },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: SectorDetail,
});

function SectorDetail() {
  const { slug, fallback } = Route.useLoaderData() as { slug: string; fallback: Sector | null };
  const sectors = usePublished("industries", SECTORS);
  const divisions = usePublished("divisions", DIVISIONS);
  const i = sectors.find((x) => x.slug === slug) ?? (fallback && sectors.length === 0 ? fallback : undefined);

  if (!i) {
    return (
      <PageShell>
        <div className="container-x py-40 text-center">
          <h1 className="font-display text-4xl">Not found</h1>
          <Link to="/industries" className="btn-outline-navy mt-8 inline-flex">
            All opportunities
          </Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <SiteBreadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Opportunities", href: "/industries" }, { label: i.name }]}
      />
      <PageHero eyebrow="Opportunity area" title={i.name} lead={i.short} image={img(i.image, 1200)} />

      <section className="py-24 bg-background">
        <div className="container-x grid lg:grid-cols-2 gap-14">
          <Reveal>
            <div className="eyebrow mb-4">Opportunities</div>
            <h2 className="font-display text-3xl mb-8 leading-tight">Where we see opportunity.</h2>
            <ul className="space-y-4">
              {i.opportunities.map((r) => (
                <li key={r} className="flex gap-3 border-t border-border pt-4">
                  <span className="text-[var(--gold)]">•</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <div className="eyebrow mb-4">Focus</div>
            <h2 className="font-display text-3xl mb-8 leading-tight">Areas of focus.</h2>
            <div className="flex flex-wrap gap-3">
              {i.focus.map((r) => (
                <span key={r} className="px-4 py-2 border border-[var(--gold)]/40 text-sm">
                  {r}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-[var(--navy-deep)] text-[var(--bone)]">
        <div className="container-x grid lg:grid-cols-2 gap-14">
          <Reveal>
            <div className="eyebrow eyebrow-light mb-4">Our approach</div>
            <h2 className="font-display text-3xl md:text-4xl leading-tight mb-6">How LOOK AFRICA works.</h2>
            <p className="text-white/70 leading-relaxed">{i.approach}</p>
          </Reveal>
          <Reveal delay={120}>
            <div className="eyebrow eyebrow-light mb-4">Expected outcomes</div>
            <ul className="space-y-4">
              {i.outcomes.map((o) => (
                <li key={o} className="flex gap-3 items-start">
                  <Check size={18} className="text-[var(--gold)] mt-1 shrink-0" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn-gold mt-10 inline-flex">
              Make an enquiry <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container-x">
          <Reveal>
            <div className="eyebrow mb-4">Related divisions</div>
            <h2 className="font-display text-3xl md:text-4xl leading-tight mb-10 max-w-2xl">
              Divisions that support {i.name.toLowerCase()}.
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisions.slice(0, 5).map((s, idx) => (
              <Reveal key={s.slug} delay={idx * 50}>
                <Link
                  to="/divisions/$slug"
                  params={{ slug: s.slug }}
                  className="block border border-border rounded-[18px] p-6 h-full hover:border-[var(--gold)]/50 transition-colors"
                >
                  <div className="text-xs tracking-[0.2em] text-[var(--gold)] mb-3">DIVISION {s.number}</div>
                  <h3 className="font-display text-lg leading-snug text-foreground">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3">{s.short}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--navy)]">
                    View division <ArrowRight size={14} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <Link to="/divisions" className="btn-outline-navy inline-flex">
              All divisions
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
