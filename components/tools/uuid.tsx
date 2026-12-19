"use client";

import { useCallback, useEffect, useState } from "react";
import { uuidV4 } from "@/lib/tools";
import { CopyBtn } from "@/components/ui";

export function UuidTool() {
  const [ids, setIds] = useState<string[]>([]);
  const [count, setCount] = useState(5);
  const [upper, setUpper] = useState(false);
  const gen = useCallback(() => {
    setIds(Array.from({ length: Math.max(1, Math.min(50, count)) }, () => uuidV4()));
  }, [count]);
  useEffect(() => {
    gen();
  }, [gen]);
  const text = ids.join("\n");
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end gap-2">
        <label className="block w-24">
          <span className="label">Jumlah</span>
          <input type="number" className="input" min={1} max={50} value={count} onChange={(e) => setCount(Number(e.target.value) || 1)} />
        </label>
        <label className="chip cursor-pointer">
          <input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} /> HURUF BESAR
        </label>
        <button type="button" className="btn btn-primary" onClick={gen}>
          Buat ulang
        </button>
        <CopyBtn text={text} label="Salin semua" />
      </div>
      <div className="code-out no-scrollbar">{text || "—"}</div>
    </div>
  );
}
