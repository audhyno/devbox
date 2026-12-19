"use client";

import { useMemo, useState } from "react";
import { b64ToUtf8, utf8ToB64 } from "@/lib/tools";
import { Err, Field, Out } from "@/components/ui";

export function Base64Tool() {
  const [mode, setMode] = useState<"enc" | "dec">("enc");
  const [src, setSrc] = useState("Halo Dunia!");
  const res = useMemo(() => {
    try {
      return { ok: true as const, out: mode === "enc" ? utf8ToB64(src) : b64ToUtf8(src) };
    } catch (e) {
      return { ok: false as const, err: e instanceof Error ? e.message : "Base64 tidak valid" };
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
      <Field label={mode === "enc" ? "Teks asli (UTF-8)" : "Base64"}>
        <textarea className="textarea mono !min-h-[120px]" value={src} onChange={(e) => setSrc(e.target.value)} spellCheck={false} />
      </Field>
      {res.ok ? <Out text={res.out} label={mode === "enc" ? "Base64" : "Teks"} /> : <Err msg={res.err} />}
    </div>
  );
}
