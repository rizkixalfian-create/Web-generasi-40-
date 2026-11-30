'use client';
import { useCallback, useEffect, useState } from 'react';
import type { Photo } from '@/lib/data';
const STEP = 12;
export default function Gallery({ photos }: { photos: Photo[] }) {
  const [n, setN] = useState(STEP), [cur, setCur] = useState<number | null>(null);
  const go = useCallback((d: number) => setCur(c => (c === null ? c : (c + d + photos.length) % photos.length)), [photos.length]);
  useEffect(() => {
    if (cur === null) return; document.body.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setCur(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    addEventListener('keydown', k); return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [cur, go]);
  if (!photos.length) return <p className="empty mono">BELUM ADA FOTO DALAM ARSIP.</p>;
  const p = cur !== null ? photos[cur] : null;
  return (<>
    <div className="masonry">{photos.slice(0, n).map((f, i) => (
      <button key={f.src} className="tile rv" onClick={() => setCur(i)} aria-label={`Buka ${f.title}`}>
        <img src={f.src} alt={f.title} width={f.w} height={f.h} loading="lazy" decoding="async" />
        <span className="cap"><i className="mono">{String(i + 1).padStart(2, '0')}</i>{f.title}</span>
      </button>))}</div>
    {n < photos.length && <button className="btn more" onClick={() => setN(n + STEP)}>LOAD MORE ({photos.length - n})</button>}
    {p && (<div className="lb" role="dialog" aria-modal="true" aria-label={p.title} onClick={() => setCur(null)}>
      <button className="lb-x mono" onClick={() => setCur(null)} aria-label="Tutup">CLOSE ✕</button>
      <button className="lb-n l" onClick={e => { e.stopPropagation(); go(-1); }} aria-label="Sebelumnya">←</button>
      <figure onClick={e => e.stopPropagation()}><img src={p.src} alt={p.title} /><figcaption><span className="mono">{String((cur ?? 0) + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</span>{p.title}</figcaption></figure>
      <button className="lb-n r" onClick={e => { e.stopPropagation(); go(1); }} aria-label="Berikutnya">→</button>
    </div>)}
  </>);
}
