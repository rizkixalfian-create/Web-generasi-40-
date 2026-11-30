'use client';
import { useEffect, useState } from 'react';
import type { Video } from '@/lib/data';
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
export default function Videos({ videos }: { videos: Video[] }) {
  const [cur, setCur] = useState<Video | null>(null), [loading, setLoading] = useState(true), [err, setErr] = useState(false);
  useEffect(() => {
    if (!cur) return; document.body.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setCur(null);
    addEventListener('keydown', k); return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [cur]);
  if (!videos.length) return <p className="empty mono">BELUM ADA VIDEO DALAM ARSIP.</p>;
  return (<>
    <div className="vgrid">{videos.map((v, i) => (
      <button key={v.src} className="vcard rv" onClick={() => { setLoading(true); setErr(false); setCur(v); }} aria-label={`Putar ${v.title}`}>
        <div className="vthumb"><img src={v.poster} alt="" loading="lazy" decoding="async" /><span className="play">▶</span><i className="mono dur">{fmt(v.duration)}</i></div>
        <div className="vmeta"><i className="mono">{String(i + 1).padStart(2, '0')} · {v.format.toUpperCase()}</i><h3>{v.title}</h3></div>
      </button>))}</div>
    {cur && (<div className="lb vb" role="dialog" aria-modal="true" aria-label={cur.title} onClick={() => setCur(null)}>
      <button className="lb-x mono" onClick={() => setCur(null)}>CLOSE ✕</button>
      <figure onClick={e => e.stopPropagation()}>
        {loading && !err && <div className="spin mono">LOADING…</div>}
        {err ? <div className="verr mono">VIDEO TIDAK DAPAT DIPUTAR DI BROWSER INI ({cur.format.toUpperCase()}).<br />File asli: {cur.original}</div>
          : <video src={cur.src} poster={cur.poster} controls autoPlay playsInline preload="metadata" onCanPlay={() => setLoading(false)} onError={() => setErr(true)} />}
        <figcaption>{cur.title}</figcaption>
      </figure></div>)}
  </>);
}
