'use client';
import { useEffect, useState } from 'react';
export default function Intro() {
  const [on, setOn] = useState(true), [out, setOut] = useState(false);
  const close = () => { try { sessionStorage.setItem('g40-intro', '1'); } catch {} setOut(true); setTimeout(() => setOn(false), 900); };
  useEffect(() => {
    let seen = false; try { seen = !!sessionStorage.getItem('g40-intro'); } catch {}
    if (seen || matchMedia('(prefers-reduced-motion: reduce)').matches) { setOn(false); return; }
    document.body.style.overflow = 'hidden';
    const t = setTimeout(close, 6200);
    return () => { clearTimeout(t); document.body.style.overflow = ''; };
  }, []);
  useEffect(() => { if (!on) document.body.style.overflow = ''; }, [on]);
  if (!on) return null;
  return (
    <div className={`intro${out ? ' out' : ''}`} role="dialog" aria-label="Opening">
      <div className="mono i-top"><span>ESTABLISHED BY MEMORIES</span><span>40 GENERATIONS BLACK ZOO</span></div>
      <div className="i-mid"><div className="i-40" data-t="40">40</div><div className="i-gen">GENERATIONS</div><div className="mono i-ppi">PPI 73 GAROGOL</div></div>
      <p className="mono i-slogan">SIX YEARS. ONE GENERATION. COUNTLESS MEMORIES.</p>
      <button className="mono i-skip" onClick={close}>SKIP INTRO →</button>
    </div>
  );
}
