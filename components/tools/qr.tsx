"use client";

import { useMemo, useState } from "react";
import qrcode from "qrcode-generator";
import { Field, Out } from "@/components/ui";

export function QrTool() {
  const [text, setText] = useState("https://cv-beasiswa.vercel.app");
  const [size, setSize] = useState(240);
  const [level, setLevel] = useState<"L" | "M" | "Q" | "H">("M");
  const [dark, setDark] = useState("#0a0d12");

  const svg = useMemo(() => {
    const src = text.trim();
    if (!src) return "";
    try {
      const qr = qrcode(0, level);
      qr.addData(src);
      qr.make();
      const n = qr.getModuleCount();
      const quiet = 3;
      const total = n + quiet * 2;
      let path = "";
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (qr.isDark(r, c)) path += `M${c + quiet} ${r + quiet}h1v1h-1z`;
        }
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${size}" height="${size}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${path}" fill="${dark}"/></svg>`;
    } catch {
      return "";
    }
  }, [text, size, level, dark]);

  const download = () => {
    if (!svg) return;
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "qrcode.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3">
      <Field label="Isi QR (URL / teks)">
        <textarea className="textarea mono !min-h-[80px]" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} />
      </Field>
      <div className="flex flex-wrap items-end gap-3">
        <label className="block">
          <span className="label">Ukuran {size}px</span>
          <input type="range" min={120} max={480} step={20} value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-40" />
        </label>
        <label className="block">
          <span className="label">Eror koreksi</span>
          <select className="select !w-auto" value={level} onChange={(e) => setLevel(e.target.value as "L" | "M" | "Q" | "H")}>
            <option value="L">L (7%)</option>
            <option value="M">M (15%)</option>
            <option value="Q">Q (25%)</option>
            <option value="H">H (30%)</option>
          </select>
        </label>
        <label className="block">
          <span className="label">Warna modul</span>
          <input type="color" value={dark} onChange={(e) => setDark(e.target.value)} className="h-9 w-16 rounded-lg border-0 bg-transparent" />
        </label>
        <button type="button" className="btn" onClick={download} disabled={!svg}>
          Unduh SVG
        </button>
      </div>
      <div className="flex justify-center rounded-xl border p-3" style={{ background: "var(--surface-2)" }}>
        {svg ? (
          <div dangerouslySetInnerHTML={{ __html: svg }} style={{ width: size, height: size, maxWidth: "100%" }} />
        ) : (
          <span className="text-xs" style={{ color: "var(--faint)" }}>
            Isi teks untuk membuat QR
          </span>
        )}
      </div>
      {svg && <Out text={svg} label="Kode SVG (tempel di HTML)" />}
    </div>
  );
}
