"use client";

import { useMemo, useState, type ComponentType } from "react";
import {
  Braces,
  CaseSensitive,
  Clock,
  Diff,
  Fingerprint,
  Hash,
  KeyRound,
  Link2,
  Palette,
  QrCode,
  Search,
  ShieldCheck,
  Terminal,
  Timer,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { JsonTool } from "@/components/tools/json";
import { DiffTool } from "@/components/tools/diff";
import { JwtTool } from "@/components/tools/jwt";
import { Base64Tool } from "@/components/tools/base64";
import { HashTool } from "@/components/tools/hash";
import { RegexTool } from "@/components/tools/regex";
import { UuidTool } from "@/components/tools/uuid";
import { PasswordTool } from "@/components/tools/password";
import { QrTool } from "@/components/tools/qr";
import { TimestampTool } from "@/components/tools/timestamp";
import { ColorTool } from "@/components/tools/color";
import { UrlTool } from "@/components/tools/url";

type Tool = { id: string; name: string; desc: string; icon: ComponentType<{ size?: number }>; Comp: ComponentType };

const TOOLS: Tool[] = [
  { id: "json", name: "JSON Formatter", desc: "Rapikan atau minify JSON, deteksi error", icon: Braces, Comp: JsonTool },
  { id: "diff", name: "Diff Teks", desc: "Bandingkan dua teks baris per baris", icon: Diff, Comp: DiffTool },
  { id: "jwt", name: "JWT Decoder", desc: "Baca header & payload token JWT", icon: ShieldCheck, Comp: JwtTool },
  { id: "base64", name: "Base64", desc: "Encode / decode teks UTF-8", icon: CaseSensitive, Comp: Base64Tool },
  { id: "hash", name: "Hash", desc: "SHA-256, SHA-1, SHA-512 dari teks", icon: Hash, Comp: HashTool },
  { id: "regex", name: "Regex Tester", desc: "Uji pola & lihat kecocokan + grup", icon: Search, Comp: RegexTool },
  { id: "uuid", name: "UUID v4", desc: "Buat UUID acak banyak sekaligus", icon: Fingerprint, Comp: UuidTool },
  { id: "password", name: "Password", desc: "Generator password kuat + entropi", icon: KeyRound, Comp: PasswordTool },
  { id: "qr", name: "QR Code", desc: "Buat QR SVG, bisa diunduh", icon: QrCode, Comp: QrTool },
  { id: "timestamp", name: "Unix Timestamp", desc: "Konversi detik / ISO / lokal", icon: Clock, Comp: TimestampTool },
  { id: "color", name: "Warna & Kontras", desc: "HEX, RGB, HSL, cek kontras WCAG", icon: Palette, Comp: ColorTool },
  { id: "url", name: "URL Encode", desc: "Percent-encode query & path", icon: Link2, Comp: UrlTool },
];

export default function Home() {
  const [active, setActive] = useState("json");
  const current = useMemo(() => TOOLS.find((t) => t.id === active) ?? TOOLS[0], [active]);
  const Active = current.Comp;

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-40 border-b backdrop-blur-xl" style={{ borderColor: "var(--border)", background: "color-mix(in srgb, var(--bg) 78%, transparent)" }}>
        <div className="mx-auto flex max-w-[1500px] items-center gap-2 px-3 py-2.5 sm:px-6 sm:py-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-[#06181c]" style={{ background: "linear-gradient(135deg,#22d3ee,#0891b2)" }} aria-hidden="true">
            <Terminal size={18} />
          </span>
          <div className="min-w-0">
            <div className="text-sm font-extrabold tracking-tight">DevBox</div>
            <div className="truncate text-[10px]" style={{ color: "var(--muted)" }}>
              {TOOLS.length} tools developer · semua offline di browser
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="chip hidden sm:inline-flex">
              <Timer size={11} /> 0 data dikirim
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1500px] gap-4 px-3 pb-10 pt-4 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <nav aria-label="Daftar tools" className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
          {TOOLS.map((t) => {
            const Icon = t.icon;
            const on = t.id === active;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActive(t.id)}
                aria-pressed={on}
                className="flex shrink-0 items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition lg:w-full"
                style={on ? { borderColor: "var(--accent)", background: "color-mix(in srgb, var(--accent) 12%, transparent)" } : { background: "var(--surface)" }}
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg" style={{ background: on ? "var(--accent)" : "var(--surface-2)", color: on ? "#06181c" : "var(--muted)" }}>
                  <Icon size={15} />
                </span>
                <span className="hidden min-w-0 flex-col lg:flex">
                  <span className="text-xs font-bold">{t.name}</span>
                  <span className="truncate text-[10px]" style={{ color: "var(--faint)" }}>
                    {t.desc}
                  </span>
                </span>
                <span className="whitespace-nowrap text-xs font-bold lg:hidden">{t.name}</span>
              </button>
            );
          })}
        </nav>

        <section className="card min-w-0 p-4 sm:p-5">
          <div className="mb-4 flex items-start gap-3 border-b pb-3" style={{ borderColor: "var(--border)" }}>
            <div className="min-w-0">
              <h1 className="text-lg font-extrabold tracking-tight">{current.name}</h1>
              <p className="text-xs" style={{ color: "var(--muted)" }}>
                {current.desc}
              </p>
            </div>
          </div>
          <Active />
        </section>
      </main>

      <footer className="mx-auto max-w-[1500px] px-3 pb-8 text-center text-[11px] sm:px-6" style={{ color: "var(--faint)" }}>
        DevBox · dibuat oleh <a href="https://audhyno.vercel.app" className="underline" target="_blank" rel="noopener">Dude Audhyno Danarto</a> dengan Next.js · <a href="https://github.com/audhyno/devbox" className="underline" target="_blank" rel="noreferrer">kode sumber</a>
      </footer>
    </div>
  );
}
