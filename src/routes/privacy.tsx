import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site-url";
import { PageShell, PageHero } from "@/components/site/PageShell";
import { useSite } from "@/lib/cms";

function LegalPage({ title, sections }: { title: string; sections: { h: string; p: string[] }[] }) {
  const site = useSite();
  return (
    <PageShell>
      <PageHero eyebrow="Legal" title={title} />
      <section className="py-20 bg-background">
        <div className="container-x max-w-3xl space-y-12">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="font-display text-2xl mb-4">{s.h}</h2>
              {s.p.map((para, i) => (
                <p key={i} className="text-muted-foreground leading-relaxed mb-4">
                  {para}
                </p>
              ))}
            </div>
          ))}
          {site.email && (
            <p className="text-xs text-muted-foreground pt-8 border-t border-border">
              For questions about this notice, contact {site.email}.
            </p>
          )}
        </div>
      </section>
    </PageShell>
  );
}

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | LOOK AFRICA GROUP LIMITED" },
      { name: "description", content: "How LOOK AFRICA GROUP LIMITED collects, uses and protects personal information." },
      { property: "og:title", content: "Privacy Policy | LOOK AFRICA GROUP LIMITED" },
      { property: "og:url", content: absUrl("/privacy") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absUrl("/privacy") }],
  }),
  component: () => (
    <LegalPage
      title="Privacy Policy"
      sections={[
        { h: "Introduction", p: ["LOOK AFRICA GROUP LIMITED is committed to protecting the personal information of visitors to this website and people who contact us."] },
        { h: "Information we collect", p: ["We collect the information you provide when you contact us through the enquiry form: your name, email address, phone number (optional), organisation (optional) and your message."] },
        { h: "How we use information", p: ["We use this information to respond to your enquiry and to manage our business relationships. We do not sell personal information."] },
        { h: "Data sharing", p: ["We share information only with service providers that help us operate this website and handle enquiries, and where required by law."] },
        { h: "Retention", p: ["We keep enquiry information only for as long as it is needed for the purpose for which it was collected."] },
        { h: "Your rights", p: ["You may ask to access, correct or delete the personal information we hold about you by contacting us."] },
      ]}
    />
  ),
});
