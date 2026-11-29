import { createFileRoute, Link } from "@tanstack/react-router";
import { absUrl } from "@/lib/site-url";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { SiteBreadcrumbs } from "@/components/site/SiteBreadcrumbs";
import { ABOUT, GALLERY, SITE, type GalleryItem } from "@/lib/la-content";
import { useCms, usePublished, useSite } from "@/lib/cms";
import { img } from "@/lib/cloudinary";
import { Reveal } from "@/components/site/Reveal";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About ${SITE.name}` },
      {
        name: "description",
        content:
          "LOOK AFRICA GROUP LIMITED is a diversified African business and technology group. Our vision, mission, values and business divisions.",
      },
      { property: "og:title", content: `About ${SITE.name}` },
      { property: "og:url", content: absUrl("/about") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absUrl("/about") }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const about = useCms("about", ABOUT);
  const site = useSite();
  const gallery = usePublished<GalleryItem>("gallery", GALLERY);

  return (
    <PageShell>
      <SiteBreadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <PageHero
        eyebrow={about.introEyebrow}
        title={about.introTitle}
        lead={about.introBody[0]}
        image={img(about.image, 1200)}
      />

      <section className="py-16 bg-background border-b border-border">
        <div className="container-x grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="eyebrow mb-4">Company profile</div>
              <h2 className="font-display text-3xl leading-tight">Who is {site.short || site.name}?</h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8 space-y-5 text-muted-foreground leading-relaxed">
            {about.introBody.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={160}>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/divisions" className="btn-outline-navy">
                  Our divisions
                </Link>
                <Link to="/industries" className="btn-outline-navy">
                  Opportunities
                </Link>
                <Link to="/contact" className="btn-gold">
                  Contact us
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container-x grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="eyebrow mb-6">Vision &amp; mission</div>
              <h2 className="font-display text-4xl leading-tight">{about.visionTitle}</h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 space-y-6 text-muted-foreground leading-relaxed">
            <Reveal delay={100}>
              <p>{about.vision}</p>
            </Reveal>
            <Reveal delay={200}>
              <h3 className="font-display text-2xl text-foreground">{about.missionTitle}</h3>
            </Reveal>
            <Reveal delay={260}>
              <p>{about.mission}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[var(--bone)]">
        <div className="container-x">
          <Reveal>
            <div className="eyebrow mb-4">{about.valuesTitle}</div>
            <h2 className="font-display text-4xl md:text-5xl max-w-2xl leading-tight mb-14">
              The principles that shape everything we do.
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-px bg-border">
            {about.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <div className="bg-background p-10">
                  <div className="font-display text-[var(--gold)] tracking-[0.3em] text-sm">0{i + 1}</div>
                  <h3 className="font-display text-2xl mt-4">{v.title}</h3>
                  <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="py-24 bg-background">
          <div className="container-x">
            <Reveal>
              <div className="eyebrow mb-4">Gallery</div>
            </Reveal>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-5">
              {gallery.map((g, i) => (
                <Reveal key={`${g.title}-${i}`} delay={i * 40}>
                  <figure className="overflow-hidden rounded-[18px] aspect-[4/5]">
                    <img
                      src={img(g.image, 800)}
                      alt={g.alt || g.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-24 bg-[var(--navy-deep)] text-[var(--bone)]">
        <div className="container-x grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="eyebrow eyebrow-light mb-6">Africa &amp; international</div>
            <h2 className="font-display text-4xl md:text-5xl leading-tight text-white">
              Rooted in Africa. Open to the world.
            </h2>
            <p className="mt-6 text-white/70 leading-relaxed">
              LOOK AFRICA works with businesses and partners across Africa and internationally, with a long-term
              view and a commitment to credibility.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-outline-gold inline-flex">
                Talk to Us <ArrowRight size={14} />
              </Link>
              <Link to="/industries" className="btn-outline-gold inline-flex">
                Opportunities
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <img
              src={img(about.image, 1400)}
              alt={about.imageAlt}
              className="w-full h-[500px] object-cover"
            />
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
