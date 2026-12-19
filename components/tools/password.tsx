"use client";

import { useCallback, useEffect, useState } from "react";
import { genPassword } from "@/lib/tools";
import { CopyBtn } from "@/components/ui";

export function PasswordTool() {
  const [len, setLen] = useState(20);
  const [upper, setUpper] = useState(true);
  const [digits, setDigits] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [pw, setPw] = useState("");
  const gen = useCallback(() => setPw(genPassword(len, { upper, digits, symbols })), [len, upper, digits, symbols]);
  useEffect(() => {
    gen();
  }, [gen]);
  const bits = Math.round(len * Math.log2(26 + (upper ? 24 : 0) + (digits ? 8 : 0) + (symbols ? 14 : 0)));
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <CopyBtn text={pw} label="Salin" />
        <button type="button" className="btn btn-primary" onClick={gen}>
          Buat baru
        </button>
      </div>
      <div className="code-out no-scrollbar !text-base !font-bold" style={{ color: "var(--accent)" }}>
        {pw || "—"}
      </div>
      <div className="space-y-2">
        <label className="block">
          <span className="label">Panjang: {len}</span>
          <input type="range" min={8} max={64} value={len} onChange={(e) => setLen(Number(e.target.value))} className="w-full" />
        </label>
        <div className="flex flex-wrap gap-2">
          <label className="chip cursor-pointer">
            <input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} /> A-Z
          </label>
          <label className="chip cursor-pointer">
            <input type="checkbox" checked={digits} onChange={(e) => setDigits(e.target.checked)} /> 0-9
          </label>
          <label className="chip cursor-pointer">
            <input type="checkbox" checked={symbols} onChange={(e) => setSymbols(e.target.checked)} /> Simbol
          </label>
          <span className="chip">±{bits} bit entropi</span>
        </div>
      </div>
    </div>
  );
}
