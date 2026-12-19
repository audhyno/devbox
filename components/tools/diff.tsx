"use client";

import { useMemo, useState } from "react";
import { diffLines } from "@/lib/tools";
import { Field } from "@/components/ui";

const A = `function hitung(a, b) {\n  return a + b;\n}\nconsole.log(hitung(1, 2));`;
const B = `function hitung(a, b, c = 0) {\n  return a + b + c;\n}\nconsole.log(hitung(1, 2, 3));`;

export function DiffTool() {
  const [a, setA] = useState(A);
  const [b, setB] = useState(B);
  const [hideSame, setHideSame] = useState(false);
  const rows = useMemo(() => diffLines(a, b), [a, b]);
  const shown = hideSame ? rows.filter((r) => r.type !== "same") : rows;
  const adds = rows.filter((r) => r.type === "add").length;
  const dels = rows.filter((r) => r.type === "del").length;

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Teks lama">
          <textarea className="textarea mono !min-h-[130px]" value={a} onChange={(e) => setA(e.target.value)} spellCheck={false} />
        </Field>
        <Field label="Teks baru">
          <textarea className="textarea mono !min-h-[130px]" value={b} onChange={(e) => setB(e.target.value)} spellCheck={false} />
        </Field>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="chip stat-ok">+{adds} ditambah</span>
        <span className="chip stat-err">-{dels} dihapus</span>
        <label className="chip cursor-pointer">
          <input type="checkbox" checked={hideSame} onChange={(e) => setHideSame(e.target.checked)} /> Sembunyikan baris sama
        </label>
      </div>
      <div className="code-out no-scrollbar !p-0">
        {shown.length === 0 && <div className="p-3 text-xs" style={{ color: "var(--faint)" }}>Tidak ada perbedaan.</div>}
        {shown.map((r, i) => (
          <div
            key={i}
            className="flex gap-2 px-2 py-[2px]"
            style={{
              background: r.type === "add" ? "rgba(52,211,153,0.12)" : r.type === "del" ? "rgba(251,113,133,0.12)" : "transparent",
              color: r.type === "add" ? "var(--ok)" : r.type === "del" ? "var(--err)" : "var(--muted)",
            }}
          >
            <span className="w-3 shrink-0 select-none">{r.type === "add" ? "+" : r.type === "del" ? "-" : " "}</span>
            <span className="whitespace-pre-wrap break-all">{r.text || " "}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
