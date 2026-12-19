"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";

export function CopyBtn({ text, label = "Salin" }: { text: string; label?: string }) {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setOk(true);
    setTimeout(() => setOk(false), 1400);
  };
  return (
    <button type="button" className="btn" onClick={copy} disabled={!text} aria-label={label}>
      {ok ? <Check size={14} /> : <Copy size={14} />}
      {ok ? "Tersalin" : label}
    </button>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
    </label>
  );
}

export function Err({ msg }: { msg: string | null }) {
  if (!msg) return null;
  return (
    <p className="stat-err mt-2 text-xs font-medium" role="alert">
      {msg}
    </p>
  );
}

export function Out({ text, label = "Hasil" }: { text: string; label?: string }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <span className="label !mb-0">{label}</span>
        <CopyBtn text={text} />
      </div>
      <div className="code-out no-scrollbar">{text || <span style={{ color: "var(--faint)" }}>—</span>}</div>
    </div>
  );
}
