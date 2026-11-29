import { Reveal, TextReveal } from "./Reveal";
import { CLIENT_LOGOS, type ClientLogo } from "@/lib/clients-content";
import { HOME } from "@/lib/la-content";
import { useCms, usePublished } from "@/lib/cms";
import { img } from "@/lib/cloudinary";

/** Client & partner logo grid. Hidden entirely until logos are added in the dashboard. */
export function PastClients() {
  const clients = usePublished<ClientLogo>("logos", CLIENT_LOGOS);
  const home = useCms("home", HOME);
  if (clients.length === 0) return null;

  return (
    <section className="py-24 md:py-28" aria-labelledby="past-clients-heading">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <Reveal>
              <div className="eyebrow mb-4">Partners &amp; clients</div>
            </Reveal>
            <TextReveal
              as="h2"
              text={home.partnersTitle}
              className="font-display text-[2rem] md:text-[3rem] font-extrabold leading-[1.05]"
            />
            <span id="past-clients-heading" className="sr-only">
              {home.partnersTitle}
            </span>
          </div>
          <Reveal delay={120}>
            <p className="text-muted-foreground max-w-md leading-relaxed">{home.partnersBody}</p>
          </Reveal>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-[var(--grey-2)] border border-[var(--grey-2)] rounded-[12px] overflow-hidden">
          {clients.map((c, i) => {
            const inner = (
              <>
                <img
                  src={img(c.logo, 400)}
                  alt={c.alt || `${c.name} logo`}
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 28vw, 42vw"
                  loading="lazy"
                  decoding="async"
                  className="max-h-[64%] max-w-[80%] object-contain grayscale opacity-80 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                />
                <span className="mt-3 text-[10.5px] uppercase tracking-[0.12em] text-muted-foreground text-center leading-tight">
                  {c.name}
                </span>
              </>
            );
            const cls =
              "group relative bg-background aspect-[3/2] flex flex-col items-center justify-center p-5 transition-colors duration-300 hover:bg-[var(--grey)]";
            return (
              <Reveal key={`${c.name}-${i}`} delay={i * 50}>
                <li>
                  {c.link ? (
                    <a href={c.link} target="_blank" rel="noopener noreferrer" className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
