import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';
export const runtime = 'nodejs';
const hits = new Map<string, number[]>();
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const fail = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });
export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return fail('Permintaan tidak valid.', 400); }
  const nama = String(b.nama ?? '').trim().slice(0, 80), pesan = String(b.pesan ?? '').trim().slice(0, 3000), harapan = String(b.harapan ?? '').trim().slice(0, 2000);
  if (b.website) return NextResponse.json({ ok: true }); // honeypot: bot diam-diam diabaikan
  if (Date.now() - Number(b.t ?? 0) < 2500) return fail('Terlalu cepat, coba lagi sebentar.', 429);
  if (!nama) return fail('Nama wajib diisi.', 400);
  if (!pesan) return fail('Isi pesan wajib diisi.', 400);
  const ip = (req.headers.get('x-forwarded-for') ?? 'x').split(',')[0].trim(), now = Date.now();
  const recent = (hits.get(ip) ?? []).filter(t => now - t < 600000);
  if (recent.length >= 3) return fail('Terlalu banyak pengiriman. Coba lagi dalam beberapa menit.', 429);
  const { SMTP_USER, SMTP_APP_PASSWORD } = process.env, to = process.env.RECIPIENT_EMAIL || 'lucienexe.id@gmail.com';
  if (!SMTP_USER || !SMTP_APP_PASSWORD) return fail('Server email belum dikonfigurasi.', 503);
  const waktu = new Date().toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'long', timeZone: 'Asia/Jakarta' });
  const row = (l: string, v: string) => `<tr><td style="padding:18px 0;border-top:1px solid #2a2d36"><div style="font:11px monospace;letter-spacing:2px;color:#9aa0ac">${l}</div><div style="font:16px/1.7 Arial;color:#f5f5f5;white-space:pre-wrap;margin-top:8px">${esc(v) || '—'}</div></td></tr>`;
  const html = `<div style="background:#08090c;padding:32px"><table width="100%" style="max-width:600px;margin:auto;background:#111318;padding:32px"><tr><td><div style="font:900 56px Impact,Arial;color:#f5f5f5">40</div><div style="font:11px monospace;letter-spacing:3px;color:#c5c8d0">GENERASI 40 PPI 73 GAROGOL</div></td></tr>${row('NAMA PENGIRIM', nama)}${row('ISI PESAN', pesan)}${row('HARAPAN UNTUK GENERASI 40', harapan)}${row('WAKTU PENGIRIMAN', waktu)}</table></div>`;
  try {
    const tr = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user: SMTP_USER, pass: SMTP_APP_PASSWORD } });
    await tr.sendMail({ from: `"Website Generasi 40" <${SMTP_USER}>`, to, subject: `PESAN UNTUK GENERASI 40 — ${nama.replace(/[\r\n]/g, ' ')}`, html, text: `Nama Pengirim:\n${nama}\n\nIsi Pesan:\n${pesan}\n\nHarapan untuk Generasi 40:\n${harapan || '-'}\n\nWaktu Pengiriman:\n${waktu}` });
    hits.set(ip, [...recent, now]);
    return NextResponse.json({ ok: true });
  } catch (e) { console.error('SMTP error', e instanceof Error ? e.message : e); return fail('Pesan gagal dikirim. Silakan coba lagi nanti.', 502); }
}
