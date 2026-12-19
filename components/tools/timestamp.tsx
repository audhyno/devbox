"use client";

import { useMemo, useState } from "react";
import { Field, Out } from "@/components/ui";

export function TimestampTool() {
  const [ms, setMs] = useState(() => Date.now());
  const [unix, setUnix] = useState(() => Math.floor(Date.now() / 1000).toString());
  const [iso, setIso] = useState(() => new Date().toISOString());

  const fromMs = useMemo(() => {
    const n = Number(ms);
    if (!Number.isFinite(n) || n <= 0) return null;
    const d = new Date(n);
    return {
      utc: d.toUTCString(),
      iso: d.toISOString(),
      local: d.toLocaleString("id-ID", { dateStyle: "full", timeStyle: "medium" }),
      rel: relTime(d),
    };
  }, [ms]);

  const fromIso = useMemo(() => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return { ms: d.getTime(), unix: Math.floor(d.getTime() / 1000), local: d.toLocaleString("id-ID", { dateStyle: "full", timeStyle: "medium" }) };
  }, [iso]);

  const fromUnix = useMemo(() => {
    const n = Number(unix);
    if (!Number.isFinite(n) || n <= 0) return null;
    return new Date(n * 1000).toLocaleString("id-ID", { dateStyle: "full", timeStyle: "medium" });
  }, [unix]);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Field label="Unix (detik)">
            <div className="flex gap-2">
              <input className="input mono" value={unix} onChange={(e) => setUnix(e.target.value)} inputMode="numeric" />
              <button type="button" className="btn" onClick={() => { const now = Math.floor(Date.now() / 1000); setUnix(String(now)); setMs(now * 1000); setIso(new Date(now * 1000).toISOString()); }}>
                Sekarang
              </button>
            </div>
          </Field>
          {fromUnix && (
            <p className="mt-1.5 text-xs" style={{ color: "var(--muted)" }}>
              {fromUnix}
            </p>
          )}
        </div>
        <div>
          <Field label="Tanggal ISO 8601">
            <input className="input mono" value={iso} onChange={(e) => setIso(e.target.value)} spellCheck={false} />
          </Field>
          {fromIso ? (
            <p className="mt-1.5 text-xs" style={{ color: "var(--muted)" }}>
              {fromIso.unix} · {fromIso.local}
            </p>
          ) : (
            <p className="stat-err mt-1.5 text-xs">Format tidak dikenali</p>
          )}
        </div>
      </div>
      <Out text={fromMs ? JSON.stringify(fromMs, null, 2) : ""} label="Unix milidetik → semua format" />
    </div>
  );
}

function relTime(d: Date): string {
  const diff = Math.round((Date.now() - d.getTime()) / 1000);
  const abs = Math.abs(diff);
  const unit = abs < 60 ? "detik" : abs < 3600 ? "menit" : abs < 86400 ? "jam" : abs < 2592000 ? "hari" : "bulan";
  const v = abs < 60 ? abs : abs < 3600 ? Math.round(abs / 60) : abs < 86400 ? Math.round(abs / 3600) : abs < 2592000 ? Math.round(abs / 86400) : Math.round(abs / 2592000);
  return diff >= 0 ? `${v} ${unit} lalu` : `${v} ${unit} lagi`;
}
