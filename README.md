# DevBox

12 tools developer dalam satu halaman. Semua proses jalan di browser, tidak ada data yang dikirim ke server.

## Fitur

- **JSON Formatter**: rapikan (indent 2/4/8) atau minify, pesan error jelas
- **Diff Teks**: bandingkan dua teks baris per baris (LCS), sembunyikan baris sama
- **JWT Decoder**: baca header dan payload, tandai kedaluwarsa (`exp`)
- **Base64**: encode/decode teks UTF-8
- **Hash**: SHA-256, SHA-1, SHA-512 via Web Crypto
- **Regex Tester**: uji pola, lihat kecocokan, indeks, dan grup tangkapan
- **UUID v4**: buat 1-50 UUID sekaligus
- **Password**: generator dengan opsi huruf besar/angka/simbol + estimasi entropi
- **QR Code**: buat QR SVG (koreksi eror L/M/Q/H, warna modul, unduh SVG)
- **Unix Timestamp**: konversi Unix detik, milidetik, ISO 8601, waktu lokal, relative time
- **Warna & Kontras**: HEX / RGB / HSL dan cek kontras WCAG vs putih & hitam
- **URL Encode**: percent-encode / decode query dan path

Plus: dark/light mode, pratinjau langsung di setiap ketikan, responsif mobile (nav geser horizontal, target sentuh 44px), tanpa backend.

## Jalankan lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Build & deploy

```bash
npm run build
npx vercel --prod
```

Atau import repo di vercel.com (framework auto-detect Next.js, tanpa env var).

## Privasi

Tidak ada backend, database, atau API key. Semua perhitungan (hash, QR, regex, diff) terjadi di perangkat kamu.

## Stack

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · TypeScript · lucide-react · qrcode-generator
