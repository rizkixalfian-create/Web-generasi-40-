# Generasi 40 PPI 73 Garogol — Digital Archive

Next.js 15 (App Router) + TypeScript + CSS murni. Email lewat Nodemailer (SMTP Gmail).

## Menjalankan
```bash
npm install
cp .env.example .env.local   # isi SMTP_USER, SMTP_APP_PASSWORD
npm run dev                  # http://localhost:3000
```

## Mengatur email ke lucienexe.id@gmail.com
1. Pilih akun Gmail pengirim (boleh akun yang sama), aktifkan verifikasi 2 langkah.
2. Buat App Password: https://myaccount.google.com/apppasswords
3. Isi `SMTP_USER`, `SMTP_APP_PASSWORD`, `RECIPIENT_EMAIL` di `.env.local` / Vercel → Settings → Environment Variables, lalu redeploy.
Tanpa konfigurasi ini API mengembalikan error 503 (tidak pernah mengklaim terkirim) dan form menawarkan fallback `mailto:` — yang hanya membuka aplikasi email pengunjung, jadi pengiriman tetap manual.

## Media
Semua media ada di `public/media` (±22 MB, aman untuk Vercel). Judul diambil dari nama file asli; nama asli + path relatif tersimpan di `lib/manifest.json`. Untuk menambah media: ekstrak arsip baru, lalu `python3 scripts/build_media.py <folder>` (butuh Pillow & ffmpeg). Jika total media >100 MB, pindahkan ke Vercel Blob / Cloudflare R2 dan ubah `src` di manifest.

## Deploy
Push ke GitHub → Import di Vercel → set env vars → Deploy. Opsional: `NEXT_PUBLIC_SITE_URL` untuk metadata Open Graph.
