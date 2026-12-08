"use client";
import { useRef, useState } from "react";
import { ui } from "./api";

/** Shrinks big photos in the browser so each upload stays well under the host's request-size limit. */
async function shrink(f: File): Promise<File> {
  if (f.size < 3 * 1024 * 1024) return f;
  try {
    const bmp = await createImageBitmap(f);
    const k = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const blob: Blob | null = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.85));
    return blob ? new File([blob], f.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : f;
  } catch { return f; }
}

/** Upload photos, reorder them (first = main photo) and remove them. */
export default function PhotoUploader({ value, onChange, single = false }: { value: string[]; onChange: (v: string[]) => void; single?: boolean }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("");
  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true); setMsg("");
    const urls: string[] = [], errors: string[] = [];
    for (const f of [...files].slice(0, single ? 1 : 20)) {
      const fd = new FormData(); fd.append("files", await shrink(f));
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd }).then((x) => x.json()).catch(() => null);
      if (r?.urls?.length) urls.push(...r.urls); else errors.push(...(r?.errors?.length ? r.errors : [r?.error || `${f.name}: upload failed`]));
    }
    setBusy(false);
    if (ref.current) ref.current.value = "";
    if (urls.length) onChange(single ? [urls[0]] : [...value, ...urls]);
    setMsg(errors.join(" · "));
  }
  const move = (i: number, d: number) => { const a = [...value]; const j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; onChange(a); };
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {value.map((u, i) => (
          <div key={u + i} className="overflow-hidden rounded border border-silver-dark bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u} alt="" className="aspect-[4/3] w-full object-cover" />
            <div className="flex items-center justify-between gap-1 p-1.5 text-xs">
              {i === 0 && !single ? <b className="rounded bg-navy px-1.5 py-0.5 text-white">Main</b> : <span />}
              <span className="flex gap-1">
                {!single && <><button type="button" onClick={() => move(i, -1)} className="rounded border px-1.5" aria-label="Move earlier">←</button><button type="button" onClick={() => move(i, 1)} className="rounded border px-1.5" aria-label="Move later">→</button></>}
                <button type="button" onClick={() => onChange(value.filter((_, k) => k !== i))} className="rounded border border-rose-300 px-1.5 text-rose-700" aria-label="Remove">✕</button>
              </span>
            </div>
          </div>
        ))}
      </div>
      <input ref={ref} type="file" accept="image/jpeg,image/png,image/webp" multiple={!single} className="hidden" onChange={(e) => upload(e.target.files)} />
      <button type="button" disabled={busy} onClick={() => ref.current?.click()} className={ui.btn2 + " mt-3"}>{busy ? "Uploading…" : single ? "Upload image" : "Upload photos"}</button>
      <span className="ml-3 text-xs text-navy/55">JPG, PNG or WebP · large photos are shrunk automatically{single ? "" : " · the first photo is the main one"}</span>
      {msg && <p className="mt-2 text-sm text-rose-700">{msg}</p>}
    </div>
  );
}
