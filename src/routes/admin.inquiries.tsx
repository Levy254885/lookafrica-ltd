import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { collection, deleteDoc, doc, getDocs, limit, orderBy, query } from "firebase/firestore";
import { toast } from "sonner";
import { RefreshCw, Trash2 } from "lucide-react";
import { getFirebaseDb } from "@/lib/firebase";
import { useAuth, roleAtLeast } from "@/lib/auth";

export const Route = createFileRoute("/admin/inquiries")({
  ssr: false,
  component: InquiriesPage,
});

type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  org: string;
  service: string;
  message: string;
  at: Date | null;
};

function InquiriesPage() {
  const { role } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const canView = roleAtLeast(role, "admin");

  async function refresh() {
    setLoading(true);
    try {
      const snap = await getDocs(query(collection(getFirebaseDb(), "contactLeads"), orderBy("timestamp", "desc"), limit(200)));
      setLeads(
        snap.docs.map((d) => {
          const x = d.data() as Record<string, unknown> & { timestamp?: { toDate?: () => Date } };
          return {
            id: d.id,
            name: String(x.name ?? ""),
            email: String(x.email ?? ""),
            phone: String(x.phone ?? ""),
            org: String(x.org ?? ""),
            service: String(x.service ?? ""),
            message: String(x.message ?? ""),
            at: x.timestamp?.toDate?.() ?? null,
          };
        }),
      );
    } catch {
      toast.error("Could not load inquiries.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (canView) void refresh();
  }, [canView]);

  async function remove(id: string) {
    if (!window.confirm("Delete this inquiry permanently?")) return;
    try {
      await deleteDoc(doc(getFirebaseDb(), "contactLeads", id));
      setLeads((l) => l.filter((x) => x.id !== id));
    } catch {
      toast.error("Could not delete the inquiry.");
    }
  }

  if (!canView) {
    return <p className="text-sm text-muted-foreground">Only Admins can view business inquiries.</p>;
  }

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-extrabold">Inquiries</h1>
          <p className="mt-2 text-sm text-muted-foreground">Messages sent through the website contact forms.</p>
        </div>
        <button type="button" onClick={() => void refresh()} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm">
          <RefreshCw size={15} aria-hidden="true" /> Refresh
        </button>
      </div>

      {loading ? (
        <p className="mt-10 text-sm text-muted-foreground">Loading…</p>
      ) : leads.length === 0 ? (
        <p className="mt-10 text-sm text-muted-foreground">No inquiries yet.</p>
      ) : (
        <ul className="mt-8 space-y-4">
          {leads.map((l) => (
            <li key={l.id} className="rounded-[16px] border border-border bg-background p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="font-display text-lg font-extrabold">{l.name}</div>
                  <div className="text-sm text-muted-foreground">
                    <a href={`mailto:${l.email}`} className="underline">{l.email}</a>
                    {l.phone && ` · ${l.phone}`}
                    {l.org && ` · ${l.org}`}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  {l.at?.toLocaleString()}
                  <button type="button" aria-label="Delete inquiry" onClick={() => void remove(l.id)} className="rounded-full border border-border p-2 text-[var(--red)]">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <div className="mt-3 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{l.service}</div>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{l.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
