import { useRef, useState } from "react";
import { toast } from "sonner";
import { Plus, Trash2, Upload, ArrowUp, ArrowDown } from "lucide-react";
import { isCloudinaryConfigured, uploadImage, img } from "@/lib/cloudinary";

type Json = unknown;

const IMAGE_KEY = /(^|[a-z])(image|logo|favicon|photo|cover|banner|ogImage|logoLight|logoDark|mapImage|image1|image2)\d?$/i;
const INPUT =
  "mt-1.5 w-full rounded-[10px] border border-border bg-background px-3 py-2 text-sm normal-case tracking-normal text-foreground";
const LABEL = "block text-[11px] uppercase tracking-[0.12em] text-muted-foreground";

export function humanize(name: string) {
  return name.replace(/([A-Z])/g, " $1").replace(/^./, (m) => m.toUpperCase());
}

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v)) as T;
}

/** Blank value with the same shape as an example (used for "Add item"). */
export function blankLike(v: Json): Json {
  if (typeof v === "string") return "";
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return v === true && false;
  if (Array.isArray(v)) return [];
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blankLike(x)]));
  return "";
}

function ImageField({ name, value, onChange }: { name: string; value: string; onChange: (v: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  async function onFile(file?: File) {
    if (!file) return;
    setBusy(true);
    try {
      const res = await uploadImage(file);
      onChange(res.url);
      toast.success("Image uploaded");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div className={LABEL}>
      {humanize(name)}
      <div className="mt-1.5 flex items-center gap-3">
        {value ? (
          <img src={img(value, 160)} alt="" className="h-14 w-14 rounded-[10px] border border-border object-contain bg-white" />
        ) : (
          <span className="flex h-14 w-14 items-center justify-center rounded-[10px] border border-dashed border-border text-[10px]">
            none
          </span>
        )}
        <div className="flex-1 space-y-2">
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://… or /path"
            className="w-full rounded-[10px] border border-border bg-background px-3 py-2 text-sm normal-case tracking-normal text-foreground"
          />
          <div className="flex gap-2">
            <button
              type="button"
              disabled={busy || !isCloudinaryConfigured}
              title={isCloudinaryConfigured ? "Upload to Cloudinary" : "Cloudinary is not configured"}
              onClick={() => input.current?.click()}
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-[11px] normal-case tracking-normal disabled:opacity-50"
            >
              <Upload size={13} aria-hidden="true" /> {busy ? "Uploading…" : value ? "Replace" : "Upload"}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-[11px] normal-case tracking-normal text-[var(--red)]"
              >
                <Trash2 size={13} aria-hidden="true" /> Remove
              </button>
            )}
          </div>
        </div>
        <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => void onFile(e.target.files?.[0])} />
      </div>
    </div>
  );
}

/** Recursive editor: strings, numbers, booleans, string lists, object lists and nested objects. */
export function Field({
  name,
  value,
  onChange,
  depth = 0,
}: {
  name: string;
  value: Json;
  onChange: (next: Json) => void;
  depth?: number;
}) {
  const label = humanize(name);

  if (typeof value === "boolean") {
    return (
      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />
        {label}
      </label>
    );
  }

  if (typeof value === "number") {
    return (
      <label className={LABEL}>
        {label}
        <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} className={INPUT} />
      </label>
    );
  }

  if (typeof value === "string") {
    if (IMAGE_KEY.test(name)) return <ImageField name={name} value={value} onChange={onChange} />;
    if (name === "status") {
      return (
        <label className={LABEL}>
          Status
          <select value={value} onChange={(e) => onChange(e.target.value)} className={INPUT}>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </label>
      );
    }
    if (name === "dropdown") {
      return (
        <label className={LABEL}>
          Dropdown
          <select value={value} onChange={(e) => onChange(e.target.value)} className={INPUT}>
            {["none", "divisions", "sectors", "articles"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      );
    }
    const long = value.length > 80 || /(body|description|summary|detail|about|blurb|message|answer|desc|mission|vision|quote|footerBlurb|^a$)/i.test(name);
    return (
      <label className={`${LABEL} ${long ? "sm:col-span-2" : ""}`}>
        {label}
        {long ? (
          <textarea rows={4} value={value} onChange={(e) => onChange(e.target.value)} className={`${INPUT} leading-relaxed`} />
        ) : (
          <input value={value} onChange={(e) => onChange(e.target.value)} className={INPUT} />
        )}
      </label>
    );
  }

  if (Array.isArray(value)) {
    const items = value as Json[];
    const isStrings = items.every((x) => typeof x === "string");
    return (
      <div className="sm:col-span-2 rounded-[12px] border border-border p-4">
        <div className="mb-3 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{label}</div>
        <div className="space-y-3">
          {items.map((item, i) => (
            <div key={i} className={isStrings ? "flex items-start gap-2" : "rounded-[10px] bg-[var(--grey)] p-3"}>
              {isStrings ? (
                <textarea
                  rows={2}
                  value={item as string}
                  onChange={(e) => {
                    const next = clone(items);
                    next[i] = e.target.value;
                    onChange(next);
                  }}
                  className="w-full rounded-[10px] border border-border bg-background px-3 py-2 text-sm"
                />
              ) : (
                <Field
                  name={`${name} ${i + 1}`}
                  value={item}
                  depth={depth + 1}
                  onChange={(v) => {
                    const next = clone(items);
                    next[i] = v;
                    onChange(next);
                  }}
                />
              )}
              <span className="flex gap-1 pt-1">
                <button type="button" aria-label="Move up" disabled={i === 0} className="rounded-full border border-border p-1.5 disabled:opacity-40"
                  onClick={() => { const n = clone(items); [n[i - 1], n[i]] = [n[i], n[i - 1]]; onChange(n); }}>
                  <ArrowUp size={12} />
                </button>
                <button type="button" aria-label="Move down" disabled={i === items.length - 1} className="rounded-full border border-border p-1.5 disabled:opacity-40"
                  onClick={() => { const n = clone(items); [n[i + 1], n[i]] = [n[i], n[i + 1]]; onChange(n); }}>
                  <ArrowDown size={12} />
                </button>
                <button type="button" aria-label="Remove" className="rounded-full border border-border p-1.5 text-[var(--red)]"
                  onClick={() => onChange(items.filter((_, idx) => idx !== i))}>
                  <Trash2 size={12} />
                </button>
              </span>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onChange([...items, items.length ? blankLike(items[0]) : ""])}
          className="mt-3 inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-[12px]"
        >
          <Plus size={13} aria-hidden="true" /> Add
        </button>
      </div>
    );
  }

  if (value && typeof value === "object") {
    const obj = value as Record<string, Json>;
    return (
      <div className="sm:col-span-2 grid gap-4 sm:grid-cols-2">
        {Object.entries(obj).map(([k, v]) => (
          <Field key={k} name={k} value={v} depth={depth + 1} onChange={(next) => onChange({ ...obj, [k]: next })} />
        ))}
      </div>
    );
  }

  return null;
}
