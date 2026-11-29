import { createFileRoute, Link } from "@tanstack/react-router";
import { absUrl, SITE_URL } from "@/lib/site-url";
import { PageShell } from "@/components/site/PageShell";
import { Reveal, TextReveal } from "@/components/site/Reveal";
import { DIVISIONS, SECTORS, ARTICLES, HOME, ABOUT, SITE_FAQ, SITE, type Division, type Sector, type Article } from "@/lib/la-content";
import { PILLARS, STATS, TESTIMONIALS, type Testimonial } from "@/lib/la-nav";
import { ContactForm } from "@/components/site/ContactForm";
import { PastClients } from "@/components/site/PastClients";
import { HeroSlider } from "@/components/site/HeroSlider";
import { HERO_SLIDES, type HeroSlide } from "@/lib/hero-content";
import { SOLUTIONS, type SolutionItem } from "@/lib/solutions-content";
import { useCms, usePublished } from "@/lib/cms";
import { img } from "@/lib/cloudinary";
import { SmartLink } from "@/components/site/SmartLink";
import { Counter } from "@/components/site/Counter";
import { ChatChannels, useChannels } from "@/components/site/ChatChannels";
import { Briefcase, Cpu, Globe2, Handshake } from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

const PILLAR_ICONS = [Briefcase, Globe2, Cpu, Handshake] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE.seoTitle },
      { name: "description", content: SITE.seoDescription },
      { property: "og:title", content: SITE.seoTitle },
      { property: "og:description", content: SITE.seoDescription },
      { property: "og:url", content: absUrl("/") },
      { property: "og:image", content: absUrl("/og-share.jpg") },
      { name: "twitter:title", content: SITE.seoTitle },
      { name: "twitter:description", content: SITE.seoDescription },
      { name: "twitter:image", content: absUrl("/og-share.jpg") },
    ],
    links: [{ rel: "canonical", href: absUrl("/") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": absUrl("/"),
          url: absUrl("/"),
          name: SITE.seoTitle,
          description: SITE.seoDescription,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "en",
        }),
      },
    ],
  }),
  component: HomePage,
});

function ArrowCircle() {
  return (
    <span className="shrink-0 h-14 w-14 rounded-full border border-[var(--navy)]/25 flex items-center justify-center transition-all duration-300 group-hover:bg-[var(--navy)] group-hover:text-white">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 17L17 7M17 7H8M17 7v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function HomePage() {
  const heroAll = usePublished<HeroSlide>("hero", HERO_SLIDES);
  const heroSlides = heroAll.length ? heroAll : HERO_SLIDES;
  const home = useCms("home", HOME);
  const about = useCms("about", ABOUT);
  const solutions = usePublished<SolutionItem>("solutions", SOLUTIONS);
  const pillars = useCms<typeof PILLARS>("pillars", PILLARS);
  const stats = useCms<typeof STATS>("stats", STATS);
  const testimonials = usePublished<Testimonial>("testimonials", TESTIMONIALS);
  const divisions = usePublished<Division>("divisions", DIVISIONS);
  const sectors = usePublished<Sector>("industries", SECTORS);
  const posts = usePublished<Article>("blog", ARTICLES);
  const faqs = useCms("faqs", SITE_FAQ);
  const channels = useChannels();
  const latest = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);

  return (
    <PageShell transparentHeader>
      {/* HERO, animated image slides with per-slide headline reveal */}
      <HeroSlider slides={heroSlides} />

      {/* PILLARS, navy band with notch */}
      <section className="relative bg-[var(--navy)] text-white/72 pt-20 pb-32">
        <div className="container-x grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => {
            const Icon = PILLAR_ICONS[i] ?? Briefcase;
            return (
              <Reveal key={p.title} delay={i * 90}>
                <div className="group">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] border border-white/30 mb-7 text-white transition-colors duration-300 group-hover:bg-white/10">
                    <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-2xl md:text-[1.75rem] font-extrabold text-white leading-tight">
                    {p.title}
                  </h3>
                  <p className="mt-4 text-sm leading-[1.95]">{p.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="absolute left-1/2 -bottom-9 -translate-x-1/2">
          <a
            href="#about"
            aria-label="Scroll to next section"
            className="h-[74px] w-[74px] rounded-full bg-[var(--navy)] border-[10px] border-background text-white flex items-center justify-center transition-transform duration-300 hover:translate-y-1"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 5v14M12 19l7-7M12 19l-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </section>

      {/* ABOUT, overlapping images + stats */}
      <section id="about" className="py-24 md:py-32 scroll-mt-24">
        <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative pb-24 sm:pb-32">
              <img
                src={img(home.aboutImage1, 1200)}
                alt={home.aboutImage1Alt}
                className="w-full sm:w-[78%] h-[320px] sm:h-[420px] object-cover rounded-[18px]"
                loading="lazy"
              />
              <img
                src={img(home.aboutImage2, 1200)}
                alt={home.aboutImage2Alt}
                className="w-[72%] h-[240px] sm:h-[300px] object-cover rounded-[18px] absolute right-0 bottom-0 border-8 border-background"
                loading="lazy"
              />
            </div>
          </Reveal>

          <div>
            <Reveal><div className="eyebrow mb-6">{home.aboutEyebrow}</div></Reveal>
            <TextReveal
              text={home.aboutTitle}
              className="font-display text-[2.1rem] md:text-[3.1rem] font-extrabold leading-[1.08]"
            />
            <Reveal delay={240}>
              <p className="mt-7 text-base leading-[1.95] text-muted-foreground max-w-xl">{home.aboutBody}</p>
            </Reveal>

            {stats.length > 0 && (
              <div className="mt-12 pt-10 border-t border-border grid grid-cols-3 divide-x divide-border">
                {stats.map((s, i) => (
                  <Reveal key={s.label} delay={i * 110} className={i === 0 ? "pr-4" : "px-4"}>
                    <div className="text-sm text-muted-foreground">{s.label}</div>
                    <div className="font-display text-3xl md:text-[2.6rem] font-extrabold mt-2">
                      <Counter value={s.value} />
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY & DIGITAL SOLUTIONS (products & services) */}
      {solutions.length > 0 && (
        <section className="py-24 md:py-28 surface-grey">
          <div className="container-x">
            <div className="text-center max-w-3xl mx-auto">
              <Reveal><div className="eyebrow justify-center mb-5">{home.solutionsEyebrow}</div></Reveal>
              <TextReveal
                text={home.solutionsTitle}
                className="font-display text-[2.2rem] md:text-[3.4rem] font-extrabold leading-tight justify-center text-center"
              />
            </div>

            <div className="mt-16 grid md:grid-cols-2 gap-x-20">
              {solutions.map((s, i) => (
                <Reveal key={`${s.code}-${i}`} delay={(i % 2) * 90}>
                  <SmartLink
                    to={s.link || "/divisions"}
                    className="group relative flex items-center gap-6 py-8 border-b border-[var(--grey-2)]"
                  >
                    <span className="text-sm text-muted-foreground tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-[12px] uppercase tracking-[0.12em] text-muted-foreground">
                        {s.label}
                      </span>
                      <span className="block font-display text-xl md:text-[1.7rem] font-extrabold mt-2 transition-transform duration-300 group-hover:translate-x-1">
                        {s.code}
                      </span>
                    </span>
                    <span className="relative">
                      <ArrowCircle />
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute right-0 bottom-full mb-4 w-72 opacity-0 translate-y-2 scale-[0.98] transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 z-30"
                      >
                        <span className="block rounded-[14px] bg-[var(--navy)] text-white p-5 shadow-[0_24px_60px_-24px_rgba(20,33,53,0.55)]">
                          <span className="block text-[11px] uppercase tracking-[0.14em] text-white/60">
                            {s.label}
                          </span>
                          <span className="block font-display text-lg font-extrabold mt-1">{s.code}</span>
                          <span className="block mt-3 text-[13px] leading-[1.6] text-white/80">{s.desc}</span>
                        </span>
                      </span>
                    </span>
                  </SmartLink>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* VISION, MISSION & VALUES */}
      <section className="py-24 md:py-28">
        <div className="container-x">
          <div className="max-w-3xl">
            <Reveal><div className="eyebrow mb-5">{home.valuesEyebrow}</div></Reveal>
            <TextReveal
              text={home.valuesTitle}
              className="font-display text-[2rem] md:text-[2.9rem] font-extrabold leading-[1.08]"
            />
            <Reveal delay={200}>
              <p className="mt-7 text-base leading-[1.95] text-muted-foreground">{home.valuesBody}</p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { title: about.visionTitle, body: about.vision },
              { title: about.missionTitle, body: about.mission },
              { title: about.valuesTitle, body: about.values.map((v) => v.title).join(" · ") },
            ].map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <div className="h-full surface-grey rounded-[18px] p-8">
                  <h3 className="font-display text-xl font-extrabold leading-snug">{p.title}</h3>
                  <p className="mt-4 text-sm leading-[1.95] text-muted-foreground">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 grid lg:grid-cols-2 gap-6 items-start">
            <Reveal>
              <div className="rounded-[18px] bg-[var(--navy)] p-8 md:p-10 text-white">
                <div className="eyebrow eyebrow-light mb-5">{home.ctaLabel}</div>
                <p className="font-display text-xl md:text-[1.6rem] font-extrabold leading-snug max-w-3xl">
                  {home.ctaBanner}
                </p>
                <Link to="/contact" className="btn-outline-gold mt-8">
                  {home.ctaLabel}
                </Link>
              </div>
            </Reveal>
            {faqs.length > 0 && (
              <Reveal>
                <div className="rounded-[18px] border border-border p-8">
                  <Accordion.Root type="single" collapsible>
                    {faqs.map((f, i) => (
                      <Accordion.Item key={i} value={String(i)} className="border-b border-border last:border-b-0">
                        <Accordion.Trigger className="w-full flex justify-between items-start py-4 text-left">
                          <span className="font-display text-xl font-extrabold pr-6">{f.q}</span>
                          <ChevronDown className="text-[var(--gold)] mt-1 shrink-0" size={18} />
                        </Accordion.Trigger>
                        <Accordion.Content className="overflow-hidden">
                          <p className="pb-4 text-sm leading-[1.95] text-muted-foreground">{f.a}</p>
                        </Accordion.Content>
                      </Accordion.Item>
                    ))}
                  </Accordion.Root>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* WHY WORK WITH US */}
      <section className="py-24 md:py-32">
        <div className="container-x grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <Reveal><div className="eyebrow mb-6">{home.whyEyebrow}</div></Reveal>
            <TextReveal
              text={home.whyTitle}
              className="font-display text-[2.1rem] md:text-[3.1rem] font-extrabold leading-[1.08]"
            />
            <Reveal delay={220}>
              <p className="mt-7 text-base leading-[1.95] text-muted-foreground max-w-md">{home.whyBody}</p>
            </Reveal>
            <Reveal delay={300}>
              <Link to="/about" className="btn-gold mt-10">{home.whyLabel}</Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {home.why.map((w, i) => (
              <Reveal key={w.t} delay={i * 90}>
                <div
                  className={`h-full rounded-[18px] p-8 transition-transform duration-300 hover:-translate-y-1.5 ${
                    w.dark ? "bg-[var(--navy)] text-white/72" : "surface-grey text-muted-foreground"
                  }`}
                >
                  <span
                    className={`block h-11 w-11 rounded-[12px] border mb-7 ${
                      w.dark ? "border-white/30" : "border-[var(--navy)]/25"
                    }`}
                  />
                  <h3 className={`font-display text-2xl font-extrabold leading-snug ${w.dark ? "text-white" : ""}`}>
                    {w.t}
                  </h3>
                  <p className="mt-4 text-sm leading-[1.95]">{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DIVISIONS */}
      <section className="py-24 surface-grey">
        <div className="container-x">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Reveal><div className="eyebrow justify-center mb-5">{home.divisionsEyebrow}</div></Reveal>
            <TextReveal
              text={home.divisionsTitle}
              className="font-display text-[2.2rem] md:text-[3.2rem] font-extrabold leading-tight text-center"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {divisions.map((s, i) => (
              <Reveal key={s.slug} delay={i * 70}>
                <Link
                  to="/divisions/$slug"
                  params={{ slug: s.slug }}
                  className="group h-full flex flex-col rounded-[18px] bg-background p-8 transition-all duration-300 hover:-translate-y-1.5 hover:bg-[var(--navy)]"
                >
                  {s.logo ? (
                    <img src={img(s.logo, 160)} alt="" className="h-11 w-11 rounded-full bg-white object-contain" />
                  ) : (
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--navy)] text-white text-sm font-bold transition-colors group-hover:bg-white group-hover:text-[var(--navy)]">
                      {s.number}
                    </span>
                  )}
                  <h3 className="font-display text-xl font-extrabold mt-7 leading-snug transition-colors group-hover:text-white">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.9] flex-1 text-muted-foreground transition-colors group-hover:text-white/70">
                    {s.short}
                  </p>
                  <span className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-[var(--navy)] transition-colors group-hover:text-white">
                    {home.divisionsReadMore}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={divisions.length * 70}>
              <div className="h-full rounded-[18px] bg-[var(--navy)] p-8 flex flex-col justify-between">
                <p className="font-display text-2xl font-extrabold leading-snug text-white">{home.divisionsCtaText}</p>
                <Link to="/contact" className="btn-outline-gold mt-10 self-start">{home.divisionsCtaLabel}</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OPPORTUNITIES */}
      <section className="py-24">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <Reveal><div className="eyebrow mb-5">{home.sectorsEyebrow}</div></Reveal>
              <TextReveal
                text={home.sectorsTitle}
                className="font-display text-[2rem] md:text-[3rem] font-extrabold max-w-xl leading-tight"
              />
            </div>
            <Reveal delay={100}>
              <Link to="/industries" className="link-arrow">{home.sectorsLink}</Link>
            </Reveal>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
            {sectors.map((i, idx) => (
              <Reveal key={i.slug} delay={idx * 40}>
                <Link
                  to="/industries/$slug"
                  params={{ slug: i.slug }}
                  className="group block relative overflow-hidden rounded-[18px] aspect-[4/5]"
                >
                  <img
                    src={img(i.image, 700)}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy)] via-[var(--navy)]/55 to-transparent" />
                  <div className="relative h-full flex flex-col justify-end p-5 text-white">
                    <div className="font-display font-bold text-sm leading-tight">{i.name}</div>
                    <span className="mt-3 h-px w-8 bg-white/60 transition-all duration-300 group-hover:w-14" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS & ARTICLES */}
      {latest.length > 0 && (
        <section className="py-24 surface-grey">
          <div className="container-x">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <Reveal><div className="eyebrow justify-center mb-5">{home.articlesEyebrow}</div></Reveal>
              <TextReveal
                text={home.articlesTitle}
                className="font-display text-[2.2rem] md:text-[3.4rem] font-extrabold leading-tight text-center"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {latest.map((p, i) => (
                <Reveal key={p.slug} delay={i * 100}>
                  <article className="h-full flex flex-col">
                    <Link
                      to="/insights/$slug"
                      params={{ slug: p.slug }}
                      className="group relative block overflow-hidden rounded-[16px] h-[290px]"
                    >
                      <img
                        src={img(p.image, 900)}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[var(--navy)]/78" />
                      <div className="relative h-full p-7 flex flex-col justify-center text-white">
                        <h3 className="font-display text-xl font-extrabold leading-snug">{p.title}</h3>
                        <p className="mt-4 text-[12px] text-white/70 leading-relaxed">
                          By {p.author || SITE.short} · {p.category}
                        </p>
                        <span className="mt-4 self-start rounded-full bg-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.14em]">
                          {p.category}
                        </span>
                      </div>
                    </Link>

                    <div className="pt-7 flex flex-col flex-1">
                      <div className="text-[12px] uppercase tracking-[0.12em] text-muted-foreground">
                        {new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · {p.readTime}
                      </div>
                      <h4 className="font-display text-[1.35rem] font-extrabold leading-snug mt-3">{p.title}</h4>
                      <div className="mt-6 pt-6 border-t border-[var(--grey-2)]">
                        <Link to="/insights/$slug" params={{ slug: p.slug }} className="btn-gold px-7 py-3.5">
                          {home.articlesReadMore}
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS (only real ones added in the dashboard; hidden while empty) */}
      {testimonials.length > 0 && (
        <section className="py-24 md:py-32">
          <div className="container-x grid lg:grid-cols-12 gap-14">
            <div className="lg:col-span-5">
              <Reveal><div className="eyebrow mb-6">{home.testimonialsEyebrow}</div></Reveal>
              <TextReveal
                text={home.testimonialsTitle}
                className="font-display text-[2.1rem] md:text-[3.1rem] font-extrabold leading-[1.08]"
              />
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              {testimonials.filter((t) => t.featured).map((t, i) => (
                <Reveal key={t.name} delay={i * 100}>
                  <figure className="h-full flex flex-col rounded-[18px] overflow-hidden">
                    <blockquote className="flex-1 surface-grey p-8 text-sm leading-[1.95] text-muted-foreground">
                      {t.quote}
                    </blockquote>
                    <figcaption className="bg-[var(--navy)] p-7 flex items-center gap-4">
                      <span className="h-12 w-12 rounded-full bg-white/15 border border-white/25 flex items-center justify-center font-display font-extrabold text-white">
                        {t.name.charAt(0)}
                      </span>
                      <span>
                        <span className="block font-display text-lg font-extrabold text-white leading-tight">{t.name}</span>
                        <span className="block text-xs text-white/60 mt-1">{t.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>

            <div className="lg:col-span-12 grid md:grid-cols-3 gap-6">
              {testimonials.filter((t) => !t.featured).map((t, i) => (
                <Reveal key={t.name} delay={i * 90}>
                  <figure className="h-full surface-grey rounded-[18px] p-8">
                    <blockquote className="text-sm leading-[1.95] text-muted-foreground">{t.quote}</blockquote>
                    <figcaption className="mt-6 pt-5 border-t border-[var(--grey-2)]">
                      <span className="block font-display font-extrabold">{t.name}</span>
                      <span className="block text-xs text-muted-foreground mt-1">{t.role}</span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PARTNERS & CLIENTS (hidden while no logos are published) */}
      <PastClients />

      {/* CONTACT CHANNELS (hidden until WhatsApp / email / phone are set in the dashboard) */}
      {channels.length > 0 && (
        <section className="py-24 bg-[var(--navy)] text-white">
          <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <Reveal><div className="eyebrow eyebrow-light mb-6">{home.chatEyebrow}</div></Reveal>
              <TextReveal
                text={home.chatTitle}
                className="font-display text-[2.1rem] md:text-[3rem] font-extrabold leading-[1.08] text-white"
              />
              <Reveal delay={200}>
                <p className="mt-7 text-base leading-[1.95] text-white/75 max-w-xl">{home.chatBody}</p>
              </Reveal>
            </div>
            <Reveal delay={140}>
              <ChatChannels variant="dark" showNotes />
            </Reveal>
          </div>
        </section>
      )}

      {/* CONTACT */}
      <section className="py-24 surface-grey">
        <div className="container-x grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <Reveal><div className="eyebrow mb-6">{home.contactEyebrow}</div></Reveal>
            <TextReveal
              text={home.contactTitle}
              className="font-display text-[2.2rem] md:text-[3.2rem] font-extrabold leading-[1.08] mb-10"
            />
            <Reveal delay={200}>
              <div className="rounded-[18px] bg-background p-7 md:p-9">
                <ContactForm compact />
              </div>
            </Reveal>
          </div>

          <Reveal delay={160} className="hidden lg:block">
            <img src={home.mapImage} alt="World map" className="w-full opacity-25" loading="lazy" />
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
