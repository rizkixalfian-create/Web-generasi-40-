import Intro from '@/components/Intro';
import Nav from '@/components/Nav';
import Reveal from '@/components/Reveal';
import Gallery from '@/components/Gallery';
import Videos from '@/components/Videos';
import MessageForm from '@/components/MessageForm';
import { ABOUT, HERO, IG, IG_DEV, LOGO, PORTFOLIO, MEMBERS, NAV, PHOTOS, PORTRAITS, VIDEOS } from '@/lib/data';
const Head = ({ n, k, t, sub }: { n: string; k: string; t: string; sub?: string }) => (<div className="shead rv"><span className="mono">{n} / {k}</span><h2>{t}</h2>{sub && <p>{sub}</p>}</div>);
export default function Page() {
  return (<>
    <Intro /><Nav /><Reveal />
    <main id="top">
      <section className="hero">
        {HERO && <img className="hero-bg" src={HERO} alt="Foto bersama Generasi 40" />}
        <div className="hero-in">
          <div className="mono tag rv">PPI 73 GAROGOL — EST. BY MEMORIES</div>
          <h1 className="rv"><span className="big">40</span><span>GENERATIONS</span><em>PPI 73 GAROGOL</em></h1>
          <p className="sub rv">Six Years Together, A Lifetime of Memories.</p>
          <p className="lead rv">Enam tahun bukan sekadar perjalanan waktu. Ini tentang persahabatan, kebersamaan, perjuangan, perbedaan, dan cerita yang akan selalu menjadi bagian dari kehidupan kita.</p>
          <div className="cta rv"><a className="btn solid" href="#foto">EXPLORE OUR MEMORIES</a><a className="btn" href="#roster">MEET GENERATION 40</a></div>
        </div>
      </section>

      <section id="informasi" className="sec">
        <Head n="01" k="INFORMASI" t="GENERASI 40 PPI 73 GAROGOL" />
        <div className="info">
          <div className="rv"><p>Generasi 40 adalah bagian dari perjalanan kebersamaan yang telah dibangun selama bertahun-tahun.</p><p>Sebagian dari kami telah bersama selama enam tahun, ada yang bergabung sekitar tiga tahun lalu, dan ada pula yang memiliki perjalanan berbeda. Namun, semuanya memiliki satu kesamaan: pernah menjadi bagian dari cerita Generasi 40.</p><p>Di sini tersimpan berbagai cerita, kenangan, pengalaman, dan momen yang tidak bisa diulang.</p></div>
          <dl className="facts rv">{[['Nama generasi','Generasi 40'],['Asal','PPI 73 Garogol'],['Identitas','40 Generations Black Zoo'],['Perjalanan','6 tahun'],['Anggota terdaftar','14 orang']].map(([a, b]) => (<div key={a}><dt className="mono">{a}</dt><dd>{b}</dd></div>))}</dl>
        </div>
        <div id="roster" className="roster-h rv"><h3>THE PEOPLE BEHIND THE MEMORIES</h3><p className="mono">Fourteen names, countless stories, one generation.</p></div>
        <ol className="roster">{MEMBERS.map((m, i) => (<li key={m} className="rv"><span className="no">{String(i + 1).padStart(2, '0')}</span><span className="nm">{m}</span>{PORTRAITS[m] && <img src={PORTRAITS[m]} alt={m} width={120} height={160} loading="lazy" />}</li>))}</ol>
      </section>

      <section id="foto" className="sec">
        <Head n="02" k="FOTO" t="EVERY FRAME HAS A STORY." sub={`${PHOTOS.length} foto dari arsip dokumentasi.`} />
        <Gallery photos={PHOTOS} />
      </section>

      <section id="video" className="sec alt">
        <Head n="03" k="VIDEO" t="MOVING MEMORIES. UNFORGETTABLE MOMENTS." sub={`${VIDEOS.length} video dari arsip dokumentasi.`} />
        <Videos videos={VIDEOS} />
      </section>

      <section id="tentang" className="sec about">
        <Head n="04" k="TENTANG GENERASI 40" t="WE WERE HERE. WE GREW TOGETHER." />
        <div className="story">{LOGO && <img className="logo rv" src={LOGO} alt="Logo 40 Generation" />}<div>{ABOUT.map((t, i) => <p key={i} className="rv">{t}</p>)}</div></div>
        <p className="closing rv">NOT JUST A GENERATION.<br /><span>A PART OF OUR HISTORY.</span></p>
      </section>

      <section id="pesan" className="sec alt">
        <Head n="05" k="PESAN UNTUK GENERASI 40" t="LEAVE SOMETHING BEHIND." sub="Setiap orang punya cerita, setiap cerita punya arti. Tinggalkan pesan dan harapanmu untuk Generasi 40." />
        <MessageForm />
      </section>

      <section className="sec follow">
        <Head n="06" k="INSTAGRAM" t="FOLLOW OUR JOURNEY." />
        <a className="btn solid rv" href={IG} target="_blank" rel="noopener noreferrer">@40GENERATIONSBLACK_ZOO ↗</a>
      </section>
    </main>
    <footer className="foot">
      <div className="f-top"><div><div className="f-brand">40 GENERATIONS BLACK ZOO</div><div className="mono">PPI 73 GAROGOL</div><p>“One generation, countless memories.”</p></div>
        <nav aria-label="Footer"><h4 className="mono">QUICK LINKS</h4>{NAV.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>
        <nav aria-label="Sosial"><h4 className="mono">SOCIAL MEDIA</h4><a href={IG} target="_blank" rel="noopener noreferrer">Instagram Generasi 40</a><a href={IG_DEV} target="_blank" rel="noopener noreferrer">Instagram Developer</a><a href={PORTFOLIO} target="_blank" rel="noopener noreferrer">Portofolio Developer</a></nav></div>
      <div className="credit"><span className="mono">DESIGNED &amp; DEVELOPED BY</span><b>LUCIENSKIY</b><span>Rizki Muhamad Arifin · <a href={IG_DEV} target="_blank" rel="noopener noreferrer">@lucienskiy</a></span><a className="folio mono" href={PORTFOLIO} target="_blank" rel="noopener noreferrer">LIHAT PORTOFOLIO ↗</a><em>Built with memories, designed with purpose.</em></div>
      <div className="copy mono">© 2026 GENERASI 40 PPI 73 GAROGOL. ALL RIGHTS RESERVED. · Website designed &amp; developed by LUCIENSKIY.</div>
    </footer>
  </>);
}
