"use client";

import { useEffect, useState } from "react";
import { toHex } from "@/lib/tools";
import { Err, Field, Out } from "@/components/ui";

type Algo = "SHA-256" | "SHA-1" | "SHA-512";

export function HashTool() {
  const [src, setSrc] = useState("halo");
  const [algo, setAlgo] = useState<Algo>("SHA-256");
  const [out, setOut] = useState("");
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const buf = await crypto.subtle.digest(algo, new TextEncoder().encode(src));
        if (alive) {
          setOut(toHex(new Uint8Array(buf)));
          setErr(null);
        }
      } catch (e) {
        if (alive) setErr(e instanceof Error ? e.message : "Gagal hash");
      }
    })();
    return () => {
      alive = false;
    };
  }, [src, algo]);

  return (
    <div className="space-y-3">
      <Field label="Teks">
        <textarea className="textarea mono !min-h-[90px]" value={src} onChange={(e) => setSrc(e.target.value)} spellCheck={false} />
      </Field>
      <Field label="Algoritma">
        <select className="select !w-auto" value={algo} onChange={(e) => setAlgo(e.target.value as Algo)}>
          <option>SHA-256</option>
          <option>SHA-1</option>
          <option>SHA-512</option>
        </select>
      </Field>
      <Err msg={err} />
      <Out text={out} label={`Hash ${algo} (hex)`} />
    </div>
  );
}
