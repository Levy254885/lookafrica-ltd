import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site-url";
import { ContactForm } from "@/components/site/ContactForm";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { Reveal } from "@/components/site/Reveal";
import { useSite } from "@/lib/cms";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact LOOK AFRICA GROUP LIMITED | Business Enquiries" },
      {
        name: "description",
        content: "Contact LOOK AFRICA GROUP LIMITED for business enquiries, partnerships and opportunities across Africa and internationally.",
      },
      { property: "og:title", content: "Contact LOOK AFRICA GROUP LIMITED" },
      { property: "og:url", content: absUrl("/contact") },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absUrl("/contact") }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const SITE = useSite();
  const address = [SITE.addressLine1, SITE.addressLine2, SITE.city, SITE.country].filter(Boolean).join(", ");
  const rows: { l: string; v: string; href?: string }[] = [
    address ? { l: "Office", v: address } : null,
    SITE.phone ? { l: "Telephone", v: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` } : null,
    SITE.email ? { l: "Email", v: SITE.email, href: `mailto:${SITE.email}` } : null,
  ].filter((r): r is { l: string; v: string; href?: string } => r !== null);

  return (
    <PageShell>
      <PageHero
        eyebrow="Contact us"
        title="Our Team Will Respond"
        lead="For business enquiries, partnerships and questions about any LOOK AFRICA division, send us a message."
      />
      <section className="py-24">
        <div className="container-x grid lg:grid-cols-12 gap-14">
          {rows.length > 0 && (
            <div className="lg:col-span-5 space-y-10">
              {rows.map((row, i) => (
                <Reveal key={row.l} delay={i * 90}>
                  <div className="border-b border-border pb-6">
                    <div className="eyebrow mb-3">{row.l}</div>
                    {row.href ? (
                      <a href={row.href} className="text-lg font-display font-extrabold hover:underline">
                        {row.v}
                      </a>
                    ) : (
                      <div className="leading-relaxed text-muted-foreground">{row.v}</div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          <Reveal delay={150} className={rows.length > 0 ? "lg:col-span-7" : "lg:col-span-12"}>
            <div className="surface-grey rounded-[22px] p-8 md:p-10">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
