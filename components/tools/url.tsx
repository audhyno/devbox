"use client";

import { useMemo, useState } from "react";
import { Field, Out } from "@/components/ui";

export function UrlTool() {
  const [src, setSrc] = useState("halo dunia & teman-teman");
  const [mode, setMode] = useState<"enc" | "dec">("enc");
  const res = useMemo(() => {
    try {
      return { ok: true as const, out: mode === "enc" ? encodeURIComponent(src) : decodeURIComponent(src) };
    } catch (e) {
      return { ok: false as const, err: e instanceof Error ? e.message : "Tidak valid" };
    }
  }, [src, mode]);
  return (
    <div className="space-y-3">
      <div className="flex gap-1 rounded-xl border p-1" style={{ borderColor: "var(--border)", background: "var(--surface-2)" }}>
        {(
          [
            ["enc", "Encode"],
            ["dec", "Decode"],
          ] as const
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            className="flex-1 rounded-lg px-2 py-1.5 text-xs font-bold"
            style={mode === m ? { background: "var(--accent)", color: "#06181c" } : { color: "var(--muted)" }}
            onClick={() => {
              setMode(m);
              setSrc("");
            }}
            aria-pressed={mode === m}
          >
            {label}
          </button>
        ))}
      </div>
      <Field label={mode === "enc" ? "Teks / query" : "Teks ter-encode"}>
        <textarea className="textarea mono !min-h-[110px]" value={src} onChange={(e) => setSrc(e.target.value)} spellCheck={false} />
      </Field>
      {res.ok ? <Out text={res.out} label="Hasil" /> : <p className="stat-err text-xs font-medium" role="alert">{res.err}</p>}
    </div>
  );
}
