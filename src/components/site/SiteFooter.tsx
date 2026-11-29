import { Link } from "@tanstack/react-router";
import { DIVISIONS } from "@/lib/la-content";
import { FOOTER_LINKS } from "@/lib/la-nav";
import { useCms, usePublished, useSite } from "@/lib/cms";
import { BrandLogo } from "./BrandLogo";

const SOCIALS = [
  ["linkedin", "LinkedIn"],
  ["x", "X"],
  ["facebook", "Facebook"],
  ["instagram", "Instagram"],
  ["youtube", "YouTube"],
] as const;

export function SiteFooter() {
  const SITE = useSite();
  const links = useCms("footer_links", FOOTER_LINKS).filter((l) => l.show !== false);
  const divisions = usePublished("divisions", DIVISIONS);
  const address = [SITE.addressLine1, SITE.addressLine2, SITE.city, SITE.country].filter(Boolean).join(", ");
  const socials = SOCIALS.filter(([k]) => Boolean(SITE[k]));
  const half = Math.ceil(links.length / 2);
  return (
    <footer className="bg-[var(--navy)] text-white/65">
      <div className="container-x pt-20 pb-16">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <h2 className="lg:col-span-8 font-display text-3xl md:text-5xl font-extrabold leading-[1.1] text-white">
            {SITE.footerHeadline}
          </h2>
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="relative h-[170px] w-[170px]">
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full spin-slow" aria-hidden="true">
                <defs>
                  <path id="la-badge" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text fill="rgba(255,255,255,0.8)" fontSize="13" letterSpacing="3.4">
                  <textPath href="#la-badge">{SITE.footerBadgeText}</textPath>
                </text>
              </svg>
              <div className="absolute inset-[34px] flex items-center justify-center">
                <BrandLogo onDark className="w-[86%] max-h-full" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 h-px w-full bg-white/12" />

        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mb-6">
              <BrandLogo onDark className="h-7 w-auto" />
              <span className="mt-3 block text-[9px] uppercase tracking-[0.14em] text-white/40">
                {SITE.name}
              </span>
            </div>

            <p className="text-sm leading-[1.9] max-w-sm">
              {SITE.footerBlurb}
            </p>
            {socials.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {socials.map(([k, label]) => (
                  <li key={k}>
                    <a href={SITE[k]} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-white/12 lg:pl-14">
            <div className="font-display text-xl font-extrabold text-white mb-7">Useful Links</div>
            <div className="grid grid-cols-2 gap-x-8">
              <ul className="space-y-4 text-sm">
                {links.slice(0, half).map((l) => (
                  <li key={l.to + l.label}>
                    <Link to={l.to} className="footer-dash hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-4 text-sm">
                {links.slice(half).map((l) => (
                  <li key={l.to + l.label}>
                    <Link to={l.to} className="footer-dash hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
                {divisions.slice(0, 3).map((d) => (
                  <li key={d.slug}>
                    <Link
                      to="/divisions/$slug"
                      params={{ slug: d.slug }}
                      className="footer-dash hover:text-white transition-colors"
                    >
                      {d.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="font-display text-xl font-extrabold text-white mb-7">Contact Info</div>
            <ul className="space-y-5 text-sm leading-[1.9]">
              {address && (
                <li>
                  <span className="block text-white mb-1">Address:</span>
                  {address}
                </li>
              )}
              {SITE.email && (
                <li>
                  <span className="block text-white mb-1">Email:</span>
                  <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
                </li>
              )}
              {SITE.phone && (
                <li>
                  <span className="block text-white mb-1">Phone:</span>
                  <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-white">{SITE.phone}</a>
                </li>
              )}
              {!address && !SITE.email && !SITE.phone && (
                <li>
                  <Link to="/contact" className="hover:text-white">Send us a business enquiry</Link>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center text-xs uppercase tracking-[0.14em] text-white/40">
          <div>© {new Date().getFullYear()} {SITE.copyright}</div>
          <div className="flex flex-wrap gap-6">
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
            <Link to="/cookies" className="hover:text-white">Cookies</Link>
            <Link to="/careers" className="hover:text-white">Careers</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
