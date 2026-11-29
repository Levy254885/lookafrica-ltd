import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { DIVISIONS, SECTORS, ARTICLES } from "@/lib/la-content";
import { SITE_URL } from "@/lib/site-url";

interface SitemapEntry {
  path: string;
  changefreq?: string;
  priority?: string;
}

type FsValue = {
  stringValue?: string;
  booleanValue?: boolean;
  arrayValue?: { values?: FsValue[] };
  mapValue?: { fields?: Record<string, FsValue> };
};

function decode(v: FsValue | undefined): unknown {
  if (!v) return undefined;
  if (v.stringValue !== undefined) return v.stringValue;
  if (v.booleanValue !== undefined) return v.booleanValue;
  if (v.arrayValue) return (v.arrayValue.values ?? []).map(decode);
  if (v.mapValue) return Object.fromEntries(Object.entries(v.mapValue.fields ?? {}).map(([k, x]) => [k, decode(x)]));
  return undefined;
}

/** Reads a public `cms/{key}` list through the Firestore REST API (cms is publicly readable). */
async function readList<T extends { slug: string; published?: boolean; status?: string }>(
  key: string,
  fallback: T[],
): Promise<T[]> {
  const project = import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined;
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY as string | undefined;
  if (!project || !apiKey) return fallback;
  try {
    const res = await fetch(
      `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/cms/${key}?key=${apiKey}`,
    );
    if (!res.ok) return fallback;
    const json = (await res.json()) as { fields?: { items?: FsValue } };
    const items = decode(json.fields?.items);
    if (!Array.isArray(items)) return fallback;
    return (items as T[]).filter((x) => x.published !== false && x.status !== "draft" && x.slug);
  } catch {
    return fallback;
  }
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const [divisions, sectors, articles] = await Promise.all([
          readList("divisions", DIVISIONS),
          readList("industries", SECTORS),
          readList("blog", ARTICLES),
        ]);
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/about", changefreq: "monthly", priority: "0.8" },
          { path: "/divisions", changefreq: "monthly", priority: "0.9" },
          { path: "/industries", changefreq: "monthly", priority: "0.8" },
          { path: "/insights", changefreq: "weekly", priority: "0.7" },
          { path: "/contact", changefreq: "yearly", priority: "0.6" },
          { path: "/careers", changefreq: "monthly", priority: "0.5" },
          { path: "/privacy", changefreq: "yearly", priority: "0.3" },
          { path: "/terms", changefreq: "yearly", priority: "0.3" },
          { path: "/cookies", changefreq: "yearly", priority: "0.3" },
          ...divisions.map((s) => ({ path: `/divisions/${s.slug}`, changefreq: "monthly", priority: "0.8" })),
          ...sectors.map((i) => ({ path: `/industries/${i.slug}`, changefreq: "monthly", priority: "0.7" })),
          ...articles.map((p) => ({ path: `/insights/${p.slug}`, changefreq: "monthly", priority: "0.7" })),
        ];
        const urls = entries.map(
          (e) =>
            `  <url>\n    <loc>${SITE_URL}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
        );
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
