import { createFileRoute } from "@tanstack/react-router";
import { absUrl } from "@/lib/site-url";
import { PageShell, PageHero } from "@/components/site/PageShell";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie Policy | LOOK AFRICA GROUP LIMITED" },
      { name: "description", content: "How the LOOK AFRICA GROUP LIMITED website uses cookies and similar technologies." },
      { property: "og:title", content: "Cookie Policy | LOOK AFRICA GROUP LIMITED" },
      { property: "og:url", content: absUrl("/cookies") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absUrl("/cookies") }],
  }),
  component: () => (
    <PageShell>
      <PageHero eyebrow="Legal" title="Cookie Policy" />
      <section className="py-20 bg-background">
        <div className="container-x max-w-3xl space-y-6 text-muted-foreground leading-relaxed">
          <p>Our website uses a limited set of cookies and similar technologies so that it works correctly.</p>
          <p><strong className="text-foreground">Essential storage</strong>. Required for the website to operate, including secure sign-in for administrators.</p>
          <p>You can control cookies through your browser settings. Restricting them may affect how the website works.</p>
        </div>
      </section>
    </PageShell>
  ),
});
