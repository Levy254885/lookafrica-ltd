import { createFileRoute, Link } from "@tanstack/react-router";
import { absUrl } from "@/lib/site-url";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { DIVISIONS } from "@/lib/la-content";
import { ArrowRight } from "lucide-react";
import { usePublished } from "@/lib/cms";
import { img } from "@/lib/cloudinary";

export const Route = createFileRoute("/divisions/")({
  head: () => ({
    meta: [
      { title: "Our Divisions | LOOK AFRICA GROUP LIMITED" },
      {
        name: "description",
        content:
          "The LOOK AFRICA ecosystem: Lead Hunter, Hosting, Search, Leev Cel SME OS and Hukan SEO Auditor.",
      },
      { property: "og:title", content: "Our Divisions | LOOK AFRICA GROUP LIMITED" },
      { property: "og:url", content: absUrl("/divisions") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absUrl("/divisions") }],
  }),
  component: DivisionsPage,
});

function DivisionsPage() {
  const divisions = usePublished("divisions", DIVISIONS);

  return (
    <PageShell>
      <PageHero
        eyebrow="Our divisions"
        title="The LOOK AFRICA Ecosystem."
        lead="Five businesses under one group, covering lead generation, hosting, business discovery, SME software and SEO analysis."
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="py-24 bg-background">
        <div className="container-x space-y-px bg-border">
          {divisions.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60}>
              <Link
                to="/divisions/$slug"
                params={{ slug: s.slug }}
                className="group bg-background grid md:grid-cols-12 gap-8 p-10 hover:bg-[var(--navy-deep)] hover:text-[var(--bone)] transition-colors"
              >
                <div className="md:col-span-1 font-display text-[var(--gold)] text-sm tracking-[0.3em]">{s.number}</div>
                <div className="md:col-span-4 flex items-start gap-4">
                  {s.logo && (
                    <img src={img(s.logo, 160)} alt="" className="h-10 w-10 rounded-[10px] object-contain bg-white" />
                  )}
                  <h3 className="font-display text-2xl md:text-3xl leading-tight group-hover:text-[var(--bone)]">{s.title}</h3>
                </div>
                <div className="md:col-span-6 text-muted-foreground group-hover:text-white/70 leading-relaxed">
                  {s.short}
                </div>
                <div className="md:col-span-1 flex md:justify-end items-start">
                  <ArrowRight className="text-[var(--gold)] transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
