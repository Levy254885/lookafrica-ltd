import { useChannels, ChannelIcon } from "./ChatChannels";

const STYLES: Record<string, string> = {
  WhatsApp: "h-14 w-14 bg-[#25D366] shadow-[0_10px_30px_-8px_rgba(37,211,102,0.6)]",
  Call: "h-12 w-12 bg-[var(--navy)] shadow-[0_10px_30px_-8px_rgba(20,33,53,0.6)]",
};

/** Floating contact buttons. Rendered only for channels that have been configured. */
export function FloatingCTA() {
  const channels = useChannels().filter((c) => c.name === "WhatsApp" || c.name === "Call");
  if (channels.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 print:hidden">
      {channels.map((c) => (
        <a
          key={c.name}
          href={c.href}
          {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          aria-label={c.name === "Call" ? `Call ${c.note}` : `Chat on ${c.name}`}
          title={c.name}
          className={`flex items-center justify-center rounded-full text-white transition-transform duration-300 hover:-translate-y-1 hover:scale-105 ${STYLES[c.name]}`}
        >
          <ChannelIcon name={c.name} size={c.name === "WhatsApp" ? 26 : 20} />
          <span className="sr-only">{c.name}</span>
        </a>
      ))}
    </div>
  );
}
