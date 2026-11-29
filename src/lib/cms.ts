/**
 * Firestore-backed content layer.
 *
 * Every editable part of the website lives in the `cms` collection as one document
 * per key listed below. Each document stores either `items` (a list) or `data`
 * (a single record). While Firestore is unreachable, empty, or during SSR, the
 * built-in fallback shipped with the code is rendered, so the site never breaks.
 *
 * Public pages read through `useCms` / `useSite` / `usePublished`. The dashboard
 * writes through `saveCmsDoc`. Writes are protected by firestore.rules.
 */

import { useQuery } from "@tanstack/react-query";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { getFirebaseDb, isFirebaseConfigured } from "@/lib/firebase";
import { recordAudit } from "@/lib/audit";

import {
  SITE,
  DIVISIONS,
  SECTORS,
  ARTICLES,
  HOME,
  ABOUT,
  SITE_FAQ,
  GALLERY,
  SEO_PAGES,
  type SiteSettings,
} from "@/lib/la-content";
import { PILLARS, STATS, TESTIMONIALS, NAV_CONFIG, FOOTER_LINKS } from "@/lib/la-nav";
import { HERO_SLIDES } from "@/lib/hero-content";
import { SOLUTIONS } from "@/lib/solutions-content";
import { CLIENT_LOGOS } from "@/lib/clients-content";

export type CmsKind = "list" | "object";
export type CmsGroup = "Branding & site" | "Pages & sections" | "Business" | "Media" | "Publishing";

export type CmsCollection = {
  key: string;
  label: string;
  description: string;
  group: CmsGroup;
  kind: CmsKind;
  /** Minimum role required to edit. */
  editableBy: "editor" | "admin";
  fallback: unknown;
};

export const CMS_COLLECTIONS: CmsCollection[] = [
  {
    key: "site",
    label: "Branding, contact & footer",
    description:
      "Company name, tagline, light/dark logos, favicon, social links, contact details, footer text, default SEO and website visibility (publish / maintenance).",
    group: "Branding & site",
    kind: "object",
    editableBy: "admin",
    fallback: SITE,
  },
  {
    key: "navigation",
    label: "Header navigation",
    description: "Header menu links. 'dropdown' fills the submenu from divisions, sectors or articles. Untick 'show' to hide a link.",
    group: "Branding & site",
    kind: "list",
    editableBy: "admin",
    fallback: NAV_CONFIG,
  },
  {
    key: "footer_links",
    label: "Footer links",
    description: "Links shown in the footer 'Useful Links' column.",
    group: "Branding & site",
    kind: "list",
    editableBy: "admin",
    fallback: FOOTER_LINKS,
  },
  {
    key: "seo",
    label: "SEO & Open Graph",
    description: "Per-page SEO title, description and Open Graph image. Leave blank to use the default.",
    group: "Branding & site",
    kind: "list",
    editableBy: "admin",
    fallback: SEO_PAGES,
  },
  {
    key: "hero",
    label: "Hero slides & banners",
    description: "Homepage hero: image, alt text, eyebrow, headline, sub-copy and both buttons. Untick 'published' to hide a slide.",
    group: "Pages & sections",
    kind: "list",
    editableBy: "editor",
    fallback: HERO_SLIDES,
  },
  {
    key: "home",
    label: "Homepage text",
    description: "Headings, descriptions, images, button labels and cards for every homepage section.",
    group: "Pages & sections",
    kind: "object",
    editableBy: "editor",
    fallback: HOME,
  },
  {
    key: "pillars",
    label: "Focus areas (homepage band)",
    description: "The four focus-area blurbs under the hero.",
    group: "Pages & sections",
    kind: "list",
    editableBy: "editor",
    fallback: PILLARS,
  },
  {
    key: "stats",
    label: "Counters",
    description: "Animated counters. Only add figures that are verified.",
    group: "Pages & sections",
    kind: "list",
    editableBy: "editor",
    fallback: STATS,
  },
  {
    key: "about",
    label: "About, vision, mission & values",
    description: "Company introduction, vision, mission and core values.",
    group: "Pages & sections",
    kind: "object",
    editableBy: "editor",
    fallback: ABOUT,
  },
  {
    key: "faqs",
    label: "FAQs",
    description: "Questions and answers shown on the homepage.",
    group: "Pages & sections",
    kind: "list",
    editableBy: "editor",
    fallback: SITE_FAQ,
  },
  {
    key: "divisions",
    label: "Business divisions",
    description:
      "Create, edit, reorder and publish divisions. Each has a logo, image, description, external link and its own page.",
    group: "Business",
    kind: "list",
    editableBy: "editor",
    fallback: DIVISIONS,
  },
  {
    key: "solutions",
    label: "Products & services",
    description: "Products and services (with category, image, link and order). Shown in 'What we offer'.",
    group: "Business",
    kind: "list",
    editableBy: "editor",
    fallback: SOLUTIONS,
  },
  {
    key: "industries",
    label: "Sectors & opportunities",
    description: "African and international opportunity areas shown on the homepage and /industries.",
    group: "Business",
    kind: "list",
    editableBy: "editor",
    fallback: SECTORS,
  },
  {
    key: "blog",
    label: "News & articles",
    description:
      "Articles: title, summary, content sections, cover image, category, tags and status (published / draft).",
    group: "Business",
    kind: "list",
    editableBy: "editor",
    fallback: ARTICLES,
  },
  {
    key: "testimonials",
    label: "Testimonials",
    description: "Only add real quotes that you have permission to publish. The section stays hidden while empty.",
    group: "Business",
    kind: "list",
    editableBy: "editor",
    fallback: TESTIMONIALS,
  },
  {
    key: "logos",
    label: "Client & partner logos",
    description: "Logo grid with alt text. The section stays hidden while empty.",
    group: "Media",
    kind: "list",
    editableBy: "editor",
    fallback: CLIENT_LOGOS,
  },
  {
    key: "gallery",
    label: "Galleries",
    description: "Gallery images with alt text and album. Shown on the About page when not empty.",
    group: "Media",
    kind: "list",
    editableBy: "editor",
    fallback: GALLERY,
  },
];

export function getCmsCollection(key: string): CmsCollection | undefined {
  return CMS_COLLECTIONS.find((c) => c.key === key);
}

async function fetchCmsDoc(key: string): Promise<unknown | null> {
  const snap = await getDoc(doc(getFirebaseDb(), "cms", key));
  if (!snap.exists()) return null;
  const data = snap.data() as { items?: unknown[]; data?: Record<string, unknown> };
  if (Array.isArray(data.items)) return data.items;
  if (data.data && typeof data.data === "object") return data.data;
  return null;
}

/**
 * Read a CMS entry, falling back to the static content that ships with the build.
 * Safe during SSR (returns the fallback immediately).
 */
export function useCms<T>(key: string, fallback: T): T {
  const enabled = typeof window !== "undefined" && isFirebaseConfigured;
  const { data } = useQuery({
    queryKey: ["cms", key],
    queryFn: () => fetchCmsDoc(key),
    enabled,
    staleTime: 60 * 1000,
    retry: false,
  });
  if (data == null) return fallback;
  // Single records are merged over the fallback so newly added fields never go missing.
  if (!Array.isArray(data) && typeof fallback === "object" && fallback !== null && !Array.isArray(fallback)) {
    return { ...(fallback as object), ...(data as object) } as T;
  }
  return data as T;
}

/** A list with unpublished / draft items removed. Items without a flag count as published. */
export function usePublished<T extends { published?: boolean; status?: string }>(key: string, fallback: T[]): T[] {
  return useCms<T[]>(key, fallback).filter((x) => x.published !== false && x.status !== "draft");
}

/** Site-wide settings (branding, contact, footer, SEO, visibility). */
export function useSite(): SiteSettings {
  return useCms<SiteSettings>("site", SITE);
}

/** Per-page SEO override (title, description, OG image) with the default as fallback. */
export function useSeo(path: string) {
  const list = useCms("seo", SEO_PAGES);
  const site = useSite();
  const row = list.find((r) => r.path === path);
  return {
    title: row?.title || site.seoTitle,
    description: row?.description || site.seoDescription,
    ogImage: row?.ogImage || site.ogImage,
  };
}

/** Admin write path. Guarded by Firestore rules on the server side. */
export async function saveCmsDoc(key: string, value: unknown, uid: string, email?: string | null) {
  const collectionDef = getCmsCollection(key);
  if (!collectionDef) throw new Error(`Unknown content collection: ${key}`);

  const payload =
    collectionDef.kind === "list"
      ? { items: value as unknown[] }
      : { data: value as Record<string, unknown> };

  await setDoc(
    doc(getFirebaseDb(), "cms", key),
    { ...payload, updatedAt: serverTimestamp(), updatedBy: uid },
    { merge: true },
  );

  await recordAudit({
    action: "content.publish",
    target: key,
    targetLabel: collectionDef.label,
    summary:
      collectionDef.kind === "list"
        ? `Published ${(value as unknown[])?.length ?? 0} item(s)`
        : `Updated ${Object.keys((value ?? {}) as Record<string, unknown>).length} field(s)`,
    actorUid: uid,
    actorEmail: email,
  });
}

/** Load the current stored value for the admin editor (null when unset). */
export async function loadCmsDoc(key: string) {
  return fetchCmsDoc(key);
}
