"use client";

import { useMemo, useState } from "react";
import { formatJson } from "@/lib/tools";
import { Err, Field, Out } from "@/components/ui";

const SAMPLE = `{"user":{"id":7,"name":"Dudung","roles":["admin","dev"],"active":true},"meta":{"page":1}}`;

export function JsonTool() {
  const [src, setSrc] = useState(SAMPLE);
  const [indent, setIndent] = useState(2);
  const [minify, setMinify] = useState(false);
  const res = useMemo(() => formatJson(src, indent, minify), [src, indent, minify]);
  return (
    <div className="space-y-3">
      <Field label="JSON mentah">
        <textarea className="textarea mono !min-h-[180px]" value={src} onChange={(e) => setSrc(e.target.value)} spellCheck={false} />
      </Field>
      <div className="flex flex-wrap items-center gap-2">
        <label className="chip">
          Indent
          <select className="select !w-auto !py-1 !text-xs" value={indent} onChange={(e) => setIndent(Number(e.target.value))} aria-label="Indentasi">
            <option value={2}>2</option>
            <option value={4}>4</option>
            <option value={8}>8</option>
          </select>
        </label>
        <label className="chip cursor-pointer">
          <input type="checkbox" checked={minify} onChange={(e) => setMinify(e.target.checked)} /> Minify
        </label>
        <button type="button" className="btn" onClick={() => setSrc("")}>
          Kosongkan
        </button>
        <span className="ml-auto text-[11px]" style={{ color: "var(--muted)" }}>
          {res.ok ? `${res.out.length.toLocaleString("id-ID")} karakter` : "tidak valid"}
        </span>
      </div>
      {res.ok ? <Out text={res.out} label="JSON rapi" /> : <Err msg={res.err} />}
    </div>
  );
}
