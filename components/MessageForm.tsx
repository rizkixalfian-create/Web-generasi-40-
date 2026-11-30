'use client';
import { useRef, useState } from 'react';
type St = { kind: 'idle' | 'ok' | 'err'; msg?: string };
export default function MessageForm() {
  const t0 = useRef(Date.now()), busy = useRef(false);
  const [loading, setLoading] = useState(false), [st, setSt] = useState<St>({ kind: 'idle' }), [errs, setErrs] = useState<{ nama?: string; pesan?: string }>({});
  const [last, setLast] = useState({ nama: '', pesan: '', harapan: '' });
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (busy.current) return;
    const f = new FormData(e.currentTarget), nama = String(f.get('nama') ?? '').trim(), pesan = String(f.get('pesan') ?? '').trim(), harapan = String(f.get('harapan') ?? '').trim();
    const ve = { nama: nama ? undefined : 'Nama wajib diisi.', pesan: pesan ? undefined : 'Isi pesan wajib diisi.' }; setErrs(ve);
    if (ve.nama || ve.pesan) return;
    busy.current = true; setLoading(true); setSt({ kind: 'idle' }); setLast({ nama, pesan, harapan });
    try {
      const r = await fetch('/api/message', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nama, pesan, harapan, website: f.get('website'), t: t0.current }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { setSt({ kind: 'ok', msg: 'Pesanmu sudah terkirim. Terima kasih sudah meninggalkan jejak.' }); (e.target as HTMLFormElement).reset(); t0.current = Date.now(); }
      else setSt({ kind: 'err', msg: j.error || 'Pesan gagal dikirim.' });
    } catch { setSt({ kind: 'err', msg: 'Koneksi bermasalah. Pesan belum terkirim.' }); }
    finally { busy.current = false; setLoading(false); }
  }
  const mailto = `mailto:lucienexe.id@gmail.com?subject=${encodeURIComponent('PESAN UNTUK GENERASI 40 — ' + last.nama)}&body=${encodeURIComponent(`Nama Pengirim:\n${last.nama}\n\nIsi Pesan:\n${last.pesan}\n\nHarapan untuk Generasi 40:\n${last.harapan}`)}`;
  return (
    <form className="form" onSubmit={submit} noValidate>
      <label><span className="mono">01 — NAMA PENGIRIM *</span><input name="nama" maxLength={80} autoComplete="name" aria-invalid={!!errs.nama} disabled={loading} />{errs.nama && <em>{errs.nama}</em>}</label>
      <label><span className="mono">02 — ISI PESAN *</span><textarea name="pesan" rows={5} maxLength={3000} aria-invalid={!!errs.pesan} disabled={loading} />{errs.pesan && <em>{errs.pesan}</em>}</label>
      <label><span className="mono">03 — HARAPAN UNTUK GENERASI 40 (OPSIONAL)</span><textarea name="harapan" rows={3} maxLength={2000} disabled={loading} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hp" />
      <button className="btn solid" disabled={loading}>{loading ? 'SENDING…' : 'SEND YOUR MESSAGE'}</button>
      <div role="status" aria-live="polite" className={`toast ${st.kind}`}>{st.msg}{st.kind === 'err' && last.nama && <> <a href={mailto}>Kirim lewat aplikasi email →</a></>}</div>
    </form>
  );
}
