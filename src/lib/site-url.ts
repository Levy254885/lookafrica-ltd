/**
 * Single source of truth for the canonical production origin.
 *
 * Set VITE_SITE_URL (for example https://www.your-domain.com) in Vercel. If it is not
 * set, Vercel's production domain is used when available at build/run time, and
 * otherwise URLs stay relative (the site still works; only absolute canonical /
 * Open Graph URLs are affected).
 */

function readEnvSiteUrl(): string | undefined {
  try {
    const fromVite = (import.meta as { env?: Record<string, string | undefined> }).env?.["VITE_SITE_URL"];
    if (fromVite) return fromVite;
  } catch {
    /* ignore */
  }
  try {
    const vercel =
      typeof process !== "undefined" ? process.env?.["VERCEL_PROJECT_PRODUCTION_URL"] : undefined;
    if (vercel) return `https://${vercel}`;
  } catch {
    /* ignore */
  }
  return undefined;
}

export const SITE_URL = (readEnvSiteUrl() || "").replace(/\/+$/, "");

/** Build an absolute URL for a site-relative path (relative when no origin is configured). */
export function absUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;

  const clean = `/${path}`.replace(/\/{2,}/g, "/");

  if (clean === "/") {
    return SITE_URL ? `${SITE_URL}/` : "/";
  }

  return `${SITE_URL}${clean.replace(/\/$/, "")}`;
}

export const OG_IMAGE = absUrl("/og-share.jpg");
