export type JsonResult = { ok: true; out: string } | { ok: false; err: string };

export function formatJson(text: string, indent: number, minify: boolean): JsonResult {
  const src = text.trim();
  if (!src) return { ok: true, out: "" };
  try {
    const v = JSON.parse(src);
    return { ok: true, out: JSON.stringify(v, null, minify ? 0 : indent) };
  } catch (e) {
    return { ok: false, err: e instanceof Error ? e.message : "JSON tidak valid" };
  }
}

export type DiffRow = { type: "same" | "add" | "del" | "skip"; text: string };

/** LCS line diff. Baris yang sama dikelompokkan agar ringkas. */
export function diffLines(a: string, b: string): DiffRow[] {
  const A = a.split(/\r?\n/);
  const B = b.split(/\r?\n/);
  const n = A.length;
  const m = B.length;
  const MAX = 1200;
  if (n * m > MAX * MAX) {
    return [
      ...A.map((t) => ({ type: "del" as const, text: t })),
      ...B.map((t) => ({ type: "add" as const, text: t })),
    ];
  }
  const dp: Uint16Array[] = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const rows: DiffRow[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) {
      rows.push({ type: "same", text: A[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      rows.push({ type: "del", text: A[i++] });
    } else {
      rows.push({ type: "add", text: B[j++] });
    }
  }
  while (i < n) rows.push({ type: "del", text: A[i++] });
  while (j < m) rows.push({ type: "add", text: B[j++] });
  return rows;
}

export type JwtParts = {
  ok: true;
  header: string;
  payload: string;
  exp: number | null;
  iat: number | null;
  expired: boolean | null;
};

export function decodeJwt(token: string): JwtParts | { ok: false; err: string } {
  const parts = token.trim().split(".");
  if (parts.length < 2) return { ok: false, err: "Token JWT harus punya 3 bagian dipisah titik" };
  try {
    const dec = (s: string) => {
      const b64 = s.replace(/-/g, "+").replace(/_/g, "/");
      const pad = b64 + "=".repeat((4 - (b64.length % 4)) % 4);
      const bin = atob(pad);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    };
    const header = dec(parts[0]);
    const payload = dec(parts[1]);
    const parsed = JSON.parse(payload) as { exp?: number; iat?: number };
    const exp = typeof parsed.exp === "number" ? parsed.exp : null;
    return {
      ok: true,
      header: JSON.stringify(JSON.parse(header), null, 2),
      payload: JSON.stringify(parsed, null, 2),
      exp,
      iat: typeof parsed.iat === "number" ? parsed.iat : null,
      expired: exp ? exp * 1000 < Date.now() : null,
    };
  } catch (e) {
    return { ok: false, err: e instanceof Error ? e.message : "Gagal decode JWT" };
  }
}

export function utf8ToB64(s: string): string {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

export function b64ToUtf8(s: string): string {
  const clean = s.replace(/\s+/g, "");
  const bin = atob(clean);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function uuidV4(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  return `${toHex(b.subarray(0, 4))}-${toHex(b.subarray(4, 6))}-${toHex(b.subarray(6, 8))}-${toHex(b.subarray(8, 10))}-${toHex(b.subarray(10, 16))}`;
}

export function genPassword(len: number, opts: { upper: boolean; digits: boolean; symbols: boolean }): string {
  let pool = "abcdefghijkmnopqrstuvwxyz";
  if (opts.upper) pool += "ABCDEFGHJKLMNPQRSTUVWXYZ";
  if (opts.digits) pool += "23456789";
  if (opts.symbols) pool += "!@#$%^&*-_=+?";
  const n = Math.max(4, Math.min(128, len));
  const out: string[] = [];
  const max = 256 - (256 % pool.length);
  while (out.length < n) {
    const b = new Uint8Array(n * 2);
    crypto.getRandomValues(b);
    for (const x of b) {
      if (x >= max) continue;
      out.push(pool[x % pool.length]);
      if (out.length === n) break;
    }
  }
  return out.join("");
}

export type Rgb = { r: number; g: number; b: number };

export function hexToRgb(hex: string): Rgb | null {
  const h = hex.replace("#", "").trim();
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return { r: parseInt(full.slice(0, 2), 16), g: parseInt(full.slice(2, 4), 16), b: parseInt(full.slice(4, 6), 16) };
}

export function rgbToHex({ r, g, b }: Rgb): string {
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`;
}

export function rgbToHsl({ r, g, b }: Rgb): { h: number; s: number; l: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToRgb(h: number, s: number, l: number): Rgb {
  const sn = s / 100;
  const ln = l / 100;
  const hh = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
  const m = ln - c / 2;
  let rp = 0;
  let gp = 0;
  let bp = 0;
  if (hh < 60) [rp, gp, bp] = [c, x, 0];
  else if (hh < 120) [rp, gp, bp] = [x, c, 0];
  else if (hh < 180) [rp, gp, bp] = [0, c, x];
  else if (hh < 240) [rp, gp, bp] = [0, x, c];
  else if (hh < 300) [rp, gp, bp] = [x, 0, c];
  else [rp, gp, bp] = [c, 0, x];
  return { r: Math.round((rp + m) * 255), g: Math.round((gp + m) * 255), b: Math.round((bp + m) * 255) };
}

export function relativeLuminance({ r, g, b }: Rgb): number {
  const f = (v: number) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

export function contrastRatio(a: Rgb, b: Rgb): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}
