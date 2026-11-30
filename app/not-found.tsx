import Link from 'next/link';
export default function NotFound() {
  return (<main className="nf"><div className="mono">ERROR / 404</div><h1>40<span>4</span></h1><p>Halaman ini tidak ada dalam arsip.</p><Link className="btn" href="/">KEMBALI KE ARSIP</Link></main>);
}
