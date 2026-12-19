"use client";

import { useMemo, useState } from "react";
import { decodeJwt } from "@/lib/tools";
import { Err, Field, Out } from "@/components/ui";

const SAMPLE =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI0MiIsIm5hbWUiOiJEdWR1bmciLCJpYXQiOjE3MDAwMDAwMDAsImV4cCI6MTcwMDAwMzYwMH0.0kZ2g2aQ5V3w3sJp2Xy6k6J1M3b3Y5k6j5h6";

export function JwtTool() {
  const [token, setToken] = useState(SAMPLE);
  const res = useMemo(() => decodeJwt(token), [token]);
  return (
    <div className="space-y-3">
      <Field label="Token JWT">
        <textarea className="textarea mono !min-h-[100px]" value={token} onChange={(e) => setToken(e.target.value)} spellCheck={false} placeholder="header.payload.signature" />
      </Field>
      {!res.ok && <Err msg={res.err} />}
      {res.ok && (
        <>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="chip">
              exp: {res.exp ? new Date(res.exp * 1000).toLocaleString("id-ID") : "tidak ada"}
            </span>
            {res.expired !== null && (
              <span className={`chip ${res.expired ? "stat-err" : "stat-ok"}`}>{res.expired ? "Kedaluwarsa" : "Masih berlaku"}</span>
            )}
          </div>
          <Out text={res.header} label="Header" />
          <Out text={res.payload} label="Payload" />
          <p className="text-[11px]" style={{ color: "var(--faint)" }}>
            Tanda tangan tidak diverifikasi di sini (tanpa secret). Decode saja.
          </p>
        </>
      )}
    </div>
  );
}
