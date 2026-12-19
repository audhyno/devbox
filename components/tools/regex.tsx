"use client";

import { useMemo, useState } from "react";
import { Field } from "@/components/ui";

export function RegexTool() {
  const [pattern, setPattern] = useState("\\b\\w+@\\w+\\.\\w{2,}\\b");
  const [flags, setFlags] = useState("gi");
  const [text, setText] = useState("Hubungi admin@kampus.ac.id atau halo@contoh.com besok.");
  const res = useMemo(() => {
    try {
      const re = new RegExp(pattern, flags);
      const matches: { text: string; index: number; groups: string[] }[] = [];
      // Loop selalu pakai g supaya semua kecocokan tampil; flags asli tetap dipakai untuk error check.
      const loop = new RegExp(pattern, flags.includes("g") ? flags : flags + "g");
      let m: RegExpExecArray | null;
      while ((m = loop.exec(text)) && matches.length < 200) {
        matches.push({ text: m[0], index: m.index, groups: m.slice(1) });
        if (m[0] === "") loop.lastIndex++;
      }
      return { ok: true as const, matches, re: re.toString() };
    } catch (e) {
      return { ok: false as const, err: e instanceof Error ? e.message : "Regex tidak valid" };
    }
  }, [pattern, flags, text]);

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-[1fr_110px]">
        <Field label="Pola (tanpa / /)">
          <input className="input mono" value={pattern} onChange={(e) => setPattern(e.target.value)} spellCheck={false} />
        </Field>
        <Field label="Flags">
          <input className="input mono" value={flags} onChange={(e) => setFlags(e.target.value)} spellCheck={false} placeholder="gi" />
        </Field>
      </div>
      <Field label="Teks uji">
        <textarea className="textarea mono !min-h-[120px]" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} />
      </Field>
      {!res.ok && (
        <p className="stat-err text-xs font-medium" role="alert">
          {res.err}
        </p>
      )}
      {res.ok && (
        <>
          <p className="text-xs font-semibold" style={{ color: "var(--muted)" }}>
            {res.matches.length} kecocokan · /{pattern}/{flags}
          </p>
          <div className="space-y-1.5">
            {res.matches.map((m, i) => (
              <div key={i} className="flex flex-wrap items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs" style={{ background: "var(--surface-2)" }}>
                <span className="mono font-bold" style={{ color: "var(--ok)" }}>
                  {m.text || "(kosong)"}
                </span>
                <span style={{ color: "var(--faint)" }}>@ {m.index}</span>
                {m.groups.length > 0 && <span style={{ color: "var(--muted)" }}>grup: {m.groups.map((g) => g ?? "∅").join(", ")}</span>}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
