import { createFileRoute, Link } from "@tanstack/react-router";
import { absUrl } from "@/lib/site-url";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { ArrowRight } from "lucide-react";
import { useSite } from "@/lib/cms";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers | LOOK AFRICA GROUP LIMITED" },
      { name: "description", content: "Careers and opportunities at LOOK AFRICA GROUP LIMITED." },
      { property: "og:title", content: "Careers | LOOK AFRICA GROUP LIMITED" },
      { property: "og:url", content: absUrl("/careers") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absUrl("/careers") }],
  }),
  component: CareersPage,
});

function CareersPage() {
  const site = useSite();
  return (
    <PageShell>
      <PageHero
        eyebrow="Careers"
        title="Build the future of African business and technology with us."
        lead="LOOK AFRICA GROUP LIMITED is a growing business and technology group. We are always interested in hearing from capable, motivated people."
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=80"
      />
      <section className="py-24 bg-background">
        <div className="container-x max-w-3xl">
          <Reveal>
            <h2 className="font-display text-3xl mb-6">Current openings</h2>
            <p className="text-muted-foreground leading-relaxed">
              There are no openings listed at the moment. If you would like to introduce yourself, send us a message.
            </p>
            {site.email && (
              <p className="text-muted-foreground leading-relaxed mt-4">
                You can also email{" "}
                <a href={`mailto:${site.email}`} className="text-[var(--gold)] underline">
                  {site.email}
                </a>
                .
              </p>
            )}
            <Link to="/contact" className="btn-gold mt-10 inline-flex">
              Contact us <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
