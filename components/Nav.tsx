'use client';
import { useEffect, useState } from 'react';
import { NAV, IG } from '@/lib/data';
const IgIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></svg>);
export default function Nav() {
  const [open, setOpen] = useState(false), [active, setActive] = useState(''), [scrolled, setScrolled] = useState(false), [p, setP] = useState(0);
  useEffect(() => {
    const on = () => { const h = document.documentElement; setScrolled(scrollY > 40); setP(scrollY / Math.max(1, h.scrollHeight - innerHeight)); };
    on(); addEventListener('scroll', on, { passive: true });
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { removeEventListener('scroll', on); io.disconnect(); };
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [open]);
  return (<>
    <div className="progress" style={{ transform: `scaleX(${p})` }} />
    <header className={`nav${scrolled ? ' sc' : ''}`}>
      <a href="#top" className="brand" aria-label="Generasi 40"><b>40</b><span className="mono">GENERATION 40</span></a>
      <nav className="links" aria-label="Utama">{NAV.map(([id, l], i) => (<a key={id} href={`#${id}`} className={active === id ? 'on' : ''}><i className="mono">0{i + 1}</i>{l.replace(' untuk Generasi 40', '').replace('Tentang Generasi 40', 'Tentang')}</a>))}</nav>
      <a className="ig" href={IG} target="_blank" rel="noopener noreferrer" aria-label="Instagram @40generationsblack_zoo"><IgIcon /></a>
      <button className="burger" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /></button>
    </header>
    <div className={`sheet${open ? ' open' : ''}`} aria-hidden={!open}>
      {NAV.map(([id, l], i) => (<a key={id} href={`#${id}`} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}><i className="mono">0{i + 1}</i>{l}</a>))}
      <a className="sheet-ig mono" href={IG} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>@40GENERATIONSBLACK_ZOO ↗</a>
    </div>
    <a href="#top" className={`totop mono${scrolled ? ' show' : ''}`} aria-label="Kembali ke atas">↑</a>
  </>);
}
