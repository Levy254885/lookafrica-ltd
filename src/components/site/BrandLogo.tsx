import { useSite } from "@/lib/cms";
import { img } from "@/lib/cloudinary";

/**
 * Company logo. Uses the light/dark logos managed in the dashboard and falls back to a
 * text wordmark (same position and size as the original logo) until one is uploaded.
 * `onDark` = rendered over a dark or transparent-hero background.
 */
export function BrandLogo({
  onDark = false,
  className = "h-7 lg:h-9 w-auto",
  height,
}: {
  onDark?: boolean;
  className?: string;
  height?: number;
}) {
  const site = useSite();
  const src = onDark ? site.logoDark || "" : site.logoLight || "";
  // If only one logo exists, reuse it and invert it on dark backgrounds when needed.
  const single = !src ? (onDark ? site.logoLight : site.logoDark) : "";

  if (src || single) {
    const useInvert = Boolean(single) && onDark && !site.logoDark;
    return (
      <img
        src={img(src || single, height ? height * 3 : 600)}
        alt={site.name}
        className={`${className} object-contain ${useInvert ? "brightness-0 invert" : ""}`}
      />
    );
  }

  return (
    <span
      className={`font-display font-extrabold tracking-[0.06em] leading-none whitespace-nowrap ${
        onDark ? "text-white" : "text-[var(--navy)]"
      } text-[1.15rem] lg:text-[1.45rem]`}
    >
      {site.short || site.name}
    </span>
  );
}
