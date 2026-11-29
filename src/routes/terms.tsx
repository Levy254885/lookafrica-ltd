import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site-url";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | LOOK AFRICA GROUP LIMITED" },
      { name: "description", content: "Terms governing use of the LOOK AFRICA GROUP LIMITED website." },
      { property: "og:title", content: "Terms & Conditions | LOOK AFRICA GROUP LIMITED" },
      { property: "og:url", content: absUrl("/terms") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absUrl("/terms") }],
  }),
  component: () => (
    <PageShell>
      <PageHero eyebrow="Legal" title="Terms & Conditions" />
      <section className="py-20 bg-background">
        <div className="container-x max-w-3xl space-y-8 text-muted-foreground leading-relaxed">
          <p>These terms govern your use of the LOOK AFRICA GROUP LIMITED website. By using the website you agree to them.</p>
          <h2 className="font-display text-2xl text-foreground">Use of content</h2>
          <p>Content on this website is provided for general information and does not constitute professional, legal or financial advice.</p>
          <h2 className="font-display text-2xl text-foreground">Intellectual property</h2>
          <p>All content, trademarks and materials on this website belong to LOOK AFRICA GROUP LIMITED or its licensors. You may not reproduce or distribute them without prior written consent.</p>
          <h2 className="font-display text-2xl text-foreground">Limitation of liability</h2>
          <p>To the maximum extent permitted by law, LOOK AFRICA GROUP LIMITED is not liable for any indirect or consequential loss arising from use of this website.</p>
        </div>
      </section>
    </PageShell>
  ),
});
