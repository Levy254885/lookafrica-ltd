import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { useSite, useSeo } from "@/lib/cms";
import { SITE } from "@/lib/la-content";
import { useRouterState } from "@tanstack/react-router";
import { absUrl, SITE_URL } from "@/lib/site-url";



function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE.name,
      alternateName: [SITE.short],
      url: absUrl("/"),
      logo: absUrl("/favicon.png"),
      image: absUrl("/og-share.jpg"),
      description: SITE.seoDescription,
      areaServed: ["Africa", "International"],
      sameAs: [] as string[],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: absUrl("/"),
      name: SITE.name,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
  ],
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: SITE.name },
      { name: "theme-color", content: "#142135" },
      { name: "description", content: SITE.seoDescription },
      {
        name: "keywords",
        content:
          "LOOK AFRICA, LOOK AFRICA GROUP LIMITED, African business group, technology group Africa, business services Africa, digital solutions Africa, brokerage Africa, lead generation, web hosting, SME software, SEO audit",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE.name },
      { property: "og:locale", content: "en" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Hanken+Grotesk:wght@300;400;500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(ORG_JSONLD),
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

/**
 * Applies dashboard-managed runtime settings: the favicon, and the "website visibility"
 * switch (a maintenance page for visitors when the site is unpublished; /admin stays reachable).
 */
function SiteRuntime({ children }: { children: ReactNode }) {
  const site = useSite();
  const pathname = useRouterState({ select: (r) => r.location.pathname });

  // Dashboard SEO overrides (applied in the browser; the static defaults stay in the server HTML).
  const seo = useSeo(pathname);
  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    const known = ["/", "/about", "/divisions", "/industries", "/insights", "/contact"];
    if (!known.includes(pathname)) return;
    if (seo.title) document.title = seo.title;
    const setMeta = (attr: "name" | "property", key: string, content: string) => {
      if (!content) return;
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta("name", "description", seo.description);
    setMeta("property", "og:title", seo.title);
    setMeta("property", "og:description", seo.description);
    setMeta("property", "og:image", seo.ogImage);
    setMeta("name", "twitter:image", seo.ogImage);
  }, [pathname, seo.title, seo.description, seo.ogImage]);

  useEffect(() => {
    if (!site.favicon) return;
    const link =
      document.querySelector<HTMLLinkElement>('link[rel="icon"]') ??
      Object.assign(document.createElement("link"), { rel: "icon" });
    link.href = site.favicon;
    if (!link.parentNode) document.head.appendChild(link);
  }, [site.favicon]);

  if (site.siteVisible === false && !pathname.startsWith("/admin")) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--navy)] px-6 text-center">
        <div className="max-w-lg">
          <div className="font-display text-3xl font-extrabold text-white">{site.name}</div>
          <p className="mt-5 text-base leading-[1.9] text-white/75">{site.maintenanceMessage}</p>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SiteRuntime>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </SiteRuntime>
      <Toaster position="top-right" />
    </QueryClientProvider>

  );
}
