"use client";

import { useMemo, useState } from "react";
import { contrastRatio, hexToRgb, hslToRgb, rgbToHex, rgbToHsl } from "@/lib/tools";
import { Field, Out } from "@/components/ui";

export function ColorTool() {
  const [hex, setHex] = useState("#22d3ee");
  const rgb = hexToRgb(hex) ?? { r: 34, g: 211, b: 238 };
  const [h, s, l] = useMemo(() => {
    const v = rgbToHsl(rgb);
    return [v.h, v.s, v.l];
  }, [rgb.r, rgb.g, rgb.b]);
  const hslText = `hsl(${h}, ${s}%, ${l}%)`;
  const rgbText = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  const lum = (0.2126 * rgb.r + 0.7152 * rgb.g + 0.0722 * rgb.b) / 255;
  const white = contrastRatio(rgb, { r: 255, g: 255, b: 255 });
  const black = contrastRatio(rgb, { r: 0, g: 0, b: 0 });
  const best = white >= black ? "putih" : "hitam";
  const aaLarge = Math.max(white, black) >= 3;
  const aa = Math.max(white, black) >= 4.5;

  const setFromRgb = (patch: Partial<typeof rgb>) => setHex(rgbToHex({ ...rgb, ...patch }));
  const setFromHsl = (patch: Partial<{ h: number; s: number; l: number }>) => setHex(rgbToHex(hslToRgb(patch.h ?? h, patch.s ?? s, patch.l ?? l)));

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-3">
        <Field label="HEX">
          <div className="flex gap-2">
            <input type="color" value={hex.length === 7 ? hex : "#22d3ee"} onChange={(e) => setHex(e.target.value)} className="h-11 w-14 shrink-0 rounded-lg border-0 bg-transparent" aria-label="Pilih warna" />
            <input className="input mono" value={hex} onChange={(e) => setHex(e.target.value)} spellCheck={false} />
          </div>
        </Field>
        <div className="grid grid-cols-3 gap-2">
          {(["r", "g", "b"] as const).map((k) => (
            <label key={k} className="block">
              <span className="label">{k.toUpperCase()}</span>
              <input type="number" className="input mono" min={0} max={255} value={rgb[k]} onChange={(e) => setFromRgb({ [k]: Math.max(0, Math.min(255, Number(e.target.value) || 0)) })} />
            </label>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          <label className="block">
            <span className="label">H</span>
            <input type="number" className="input mono" min={0} max={360} value={h} onChange={(e) => setFromHsl({ h: Number(e.target.value) || 0 })} />
          </label>
          <label className="block">
            <span className="label">S%</span>
            <input type="number" className="input mono" min={0} max={100} value={s} onChange={(e) => setFromHsl({ s: Number(e.target.value) || 0 })} />
          </label>
          <label className="block">
            <span className="label">L%</span>
            <input type="number" className="input mono" min={0} max={100} value={l} onChange={(e) => setFromHsl({ l: Number(e.target.value) || 0 })} />
          </label>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex h-32 items-center justify-center overflow-hidden rounded-xl border text-sm font-extrabold" style={{ background: rgbToHex(rgb), color: best === "putih" ? "#fff" : "#000" }}>
          Contoh teks {best}
        </div>
        <Out text={`${rgbText}\n${hslText}\n${rgbToHex(rgb)}\n\nKontras vs putih: ${white.toFixed(2)}:1\nKontras vs hitam: ${black.toFixed(2)}:1\nTeks terbaik: ${best} (${aa ? "lolos AA" : aaLarge ? "lolos AA besar saja" : "kurang"})`} label="Format" />
      </div>
    </div>
  );
}
