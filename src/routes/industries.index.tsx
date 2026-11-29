import { createFileRoute, Link } from "@tanstack/react-router";
import { absUrl } from "@/lib/site-url";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { SECTORS } from "@/lib/la-content";
import { ArrowRight } from "lucide-react";
import { usePublished } from "@/lib/cms";
import { img } from "@/lib/cloudinary";

export const Route = createFileRoute("/industries/")({
  head: () => ({
    meta: [
      { title: "Opportunities Across Africa & Internationally | LOOK AFRICA" },
      {
        name: "description",
        content:
          "Business services, digital solutions, technology, brokerage and international opportunities with LOOK AFRICA GROUP LIMITED.",
      },
      { property: "og:title", content: "Opportunities | LOOK AFRICA GROUP LIMITED" },
      { property: "og:url", content: absUrl("/industries") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absUrl("/industries") }],
  }),
  component: IndustriesPage,
});

function IndustriesPage() {
  const sectors = usePublished("industries", SECTORS);
  return (
    <PageShell>
      <PageHero
        eyebrow="Opportunities"
        title="Opportunities Across Africa And Beyond."
        lead="From business services and digital solutions to technology and brokerage, explore where LOOK AFRICA creates opportunity."
        image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2000&q=80"
      />
      <section className="py-24 bg-background">
        <div className="container-x grid md:grid-cols-2 gap-px bg-border">
          {sectors.map((i, idx) => (
            <Reveal key={i.slug} delay={idx * 50}>
              <Link
                to="/industries/$slug"
                params={{ slug: i.slug }}
                className="group block bg-background p-10 hover:bg-[var(--navy-deep)] hover:text-[var(--bone)] transition-colors"
              >
                <div className="flex items-start gap-6">
                  <img src={img(i.image, 300)} alt="" className="w-24 h-24 object-cover shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-display text-2xl group-hover:text-[var(--bone)]">{i.name}</h3>
                    <p className="text-sm text-muted-foreground group-hover:text-white/70 mt-2 leading-relaxed">{i.short}</p>
                    <span className="inline-flex items-center gap-2 mt-4 text-xs uppercase tracking-[0.18em] text-[var(--gold)]">
                      Explore <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
