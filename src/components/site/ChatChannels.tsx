import { Mail, Phone } from "lucide-react";
import { useSite } from "@/lib/cms";

export type Channel = { name: "WhatsApp" | "Email" | "Call"; href: string; note: string; primary: boolean; external: boolean };

/** Contact channels built from the dashboard's contact settings. Empty values are skipped. */
export function useChannels(): Channel[] {
  const site = useSite();
  const out: Channel[] = [];
  const wa = (site.whatsapp || "").replace(/\D/g, "");
  if (wa) {
    const msg = encodeURIComponent(`Hello ${site.short || site.name}, I would like to make a business enquiry.`);
    out.push({ name: "WhatsApp", href: `https://wa.me/${wa}?text=${msg}`, note: "Fastest reply", primary: true, external: true });
  }
  if (site.email) out.push({ name: "Email", href: `mailto:${site.email}`, note: site.email, primary: false, external: false });
  if (site.phone) out.push({ name: "Call", href: `tel:${site.phone.replace(/\s/g, "")}`, note: site.phone, primary: false, external: false });
  return out;
}

export function ChannelIcon({ name, size = 22 }: { name: string; size?: number }) {
  if (name === "WhatsApp") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.53 3.75 1.46 5.3L2 22l4.98-1.6a9.9 9.9 0 0 0 5.06 1.38h.01c5.43 0 9.83-4.4 9.83-9.84C21.88 6.4 17.48 2 12.04 2Zm5.75 14.03c-.24.68-1.4 1.3-1.93 1.35-.53.06-1.03.26-3.55-.85-2.9-1.28-4.7-4.3-4.84-4.5-.14-.2-1.13-1.6-1.13-3.06 0-1.45.75-2.16 1.02-2.46.27-.3.58-.37.78-.37h.55c.18 0 .42-.02.64.51.24.6.83 2.06.9 2.2.07.15.12.32.02.51-.1.2-.16.32-.3.5l-.45.53c-.15.15-.3.32-.13.62.17.3.75 1.28 1.6 2.07 1.1 1.01 1.86 1.31 2.13 1.46.27.15.43.13.6-.06.16-.18.7-.8.9-1.08.2-.28.38-.22.64-.12.26.1 1.66.8 1.94.94.28.15.47.22.54.34.07.13.07.75-.17 1.43Z" />
      </svg>
    );
  }
  if (name === "Email") return <Mail size={size} aria-hidden="true" />;
  return <Phone size={size} aria-hidden="true" />;
}

/** Row of contact channels. `variant` controls the surface it sits on. */
export function ChatChannels({
  variant = "light",
  showNotes = false,
}: {
  variant?: "light" | "dark";
  showNotes?: boolean;
}) {
  const channels = useChannels();
  const site = useSite();
  if (channels.length === 0) return null;

  return (
    <div>
      <ul className="flex flex-wrap items-center gap-3">
        {channels.map((c) => (
          <li key={c.name}>
            <a
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={`${c.name}: ${site.short || site.name}`}
              className={`inline-flex items-center gap-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 ${
                c.primary
                  ? "bg-[#25D366] text-white px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.08em]"
                  : variant === "dark"
                    ? "border border-white/30 text-white px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] hover:bg-white/10"
                    : "border border-[var(--navy)]/20 text-[var(--navy)] px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] hover:bg-[var(--grey)]"
              }`}
            >
              <ChannelIcon name={c.name} />
              {c.name}
            </a>
          </li>
        ))}
      </ul>
      {showNotes && (
        <ul className={`mt-5 space-y-2 text-sm leading-relaxed ${variant === "dark" ? "text-white/70" : "text-muted-foreground"}`}>
          {channels.map((c) => (
            <li key={c.name}>
              <strong className="font-semibold">{c.name}</strong>, {c.note}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
