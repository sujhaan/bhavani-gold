import { LeadCapture } from './leads';
import { DESIGN_MAP } from './designMap';
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { BULLION, GALLERY, SITE, type GalleryCat } from './site';
import { POSTS, type Post } from './journal';
import { createPortal } from 'react-dom';
import { Icon } from '../studio/icons';

const Designer = lazy(() => import('./Designer'));
gsap.registerPlugin(ScrollTrigger);

const photo = (id: string) => `photos/${id}.jpg`;
/** A link to the picture that works when opened in WhatsApp: the site's own address once it is on a real domain, otherwise the public copy on GitHub. */
const photoLink = (id: string) => {
  try {
    const h = location.hostname;
    if (/^https?:$/.test(location.protocol) && !/claude|anthropic|usercontent|localhost|127\.0\.0\.1|stackblitz|webcontainer/.test(h)) return new URL(photo(id), location.href).href;
  } catch { /* sandboxed */ }
  return `https://raw.githubusercontent.com/sujhaan/bhavani-gold/main/public/photos/${id}.jpg`;
};
const designCode = (id: string) => 'BG-' + id.replace(/^ds-/, '').replace(/^real-/, '').toUpperCase();
/** WhatsApp message for "Ask price": names the piece, its design code and a link to its picture, and asks for grams and price. */
const askPrice = (id: string, name: string, karat?: string) => wa(
  `Hello Bhavani Gold, I would like this design from your website:\n\n*${name}*${karat ? ` (${karat})` : ''}\nDesign code: ${designCode(id)}\nPicture: ${photoLink(id)}\n\nPlease tell me how many grams it will take and the exact price to make it.`);
type ViewItem = { id: string; name: string; karat?: string; note?: string; mask?: string; noEdit?: boolean };
const openView = (v: ViewItem) => window.dispatchEvent(new CustomEvent('bhavani:view', { detail: v }));

type Rates = { gold24: number | null; gold22: number | null; silver: number | null; updatedAt: string };
/** Rates from the shop's published Google Sheet (if set), else the fixed values in site.ts. */
function useRates(): Rates {
  const [r, setR] = useState<Rates>(SITE.rates);
  useEffect(() => {
    if (!SITE.ratesSheetCsv) return;
    const ctl = new AbortController();
    const t = window.setTimeout(() => ctl.abort(), 8000);
    fetch(SITE.ratesSheetCsv + (SITE.ratesSheetCsv.includes('?') ? '&' : '?') + 't=' + Date.now(), { signal: ctl.signal })
      .then((res) => (res.ok ? res.text() : Promise.reject()))
      .then((csv) => {
        const map: Record<string, string> = {};
        for (const line of csv.split(/\r?\n/)) {
          const [k, ...v] = line.split(',');
          if (k) map[k.trim().toLowerCase().replace(/"/g, '')] = v.join(',').trim().replace(/^"|"$/g, '');
        }
        const n = (k: string) => { const x = Number((map[k] ?? '').replace(/[^0-9.]/g, '')); return x > 0 ? x : null; };
        setR({ gold24: n('gold24'), gold22: n('gold22'), silver: n('silver'), updatedAt: map.updated ?? '' });
      })
      .catch(() => undefined)
      .finally(() => window.clearTimeout(t));
    return () => ctl.abort();
  }, []);
  return r;
}
const wa = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const inr = (n: number) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 0 });

// ------------------------------------------------------------ motion
function useMotion(root: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = root.current; if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('js');
    let lenis: Lenis | null = null;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.09 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis!.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    // in-page links glide with Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const target = document.getElementById(a.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      document.documentElement.classList.remove('menu-open');
      if (lenis) lenis.scrollTo(target, { duration: 1.4, offset: -10 }); else target.scrollIntoView({ behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);

    // header: solid after the fold, hides on the way down, returns on the way up
    const hdr = el.querySelector('.hdr') as HTMLElement;
    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      hdr.classList.toggle('solid', y > 40);
      // keep the header out of the way while the 3D designer is on screen (it pins to the top on phones)
      const dz = document.querySelector('.designer');
      const r = dz?.getBoundingClientRect();
      const inDesigner = !!r && r.top < 80 && r.bottom > window.innerHeight * 0.4;
      hdr.classList.toggle('hidden', inDesigner || (y > lastY && y > 520));
      lastY = y;
    };
    addEventListener('scroll', onScroll, { passive: true });

    const ctx = gsap.context(() => {
      if (reduce) { el.classList.add('opened'); return; }
      // intro doors, then the headline rises line by line
      gsap.set('.hero .line > span', { yPercent: 115 });
      gsap.set('.hero [data-in]', { autoAlpha: 0, y: 20 });
      const tl = gsap.timeline({ delay: 0.35 });
      tl.to('.intro-logo', { autoAlpha: 0, y: -10, duration: 0.5, ease: 'power2.in' }, 0.7)
        .to('.door-l', { xPercent: -101, duration: 1.4, ease: 'power4.inOut' }, 1)
        .to('.door-r', { xPercent: 101, duration: 1.4, ease: 'power4.inOut' }, 1)
        .add(() => el.classList.add('opened'), 2.2)
        .from('.hero-arch img', { scale: 1.25, duration: 2.6, ease: 'power2.out' }, 1.1)
        .to('.hero .line > span', { yPercent: 0, duration: 1.4, stagger: 0.12, ease: 'power4.out' }, 1.5)
        .to('.hero [data-in]', { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08, ease: 'power3.out' }, 2);

      // reveals
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%', once: true,
        onEnter: (els) => els.forEach((e, n) => gsap.delayedCall(n * 0.08, () => e.classList.add('in'))),
      });
      // parallax on framed photos
      gsap.utils.toArray<HTMLElement>('[data-parallax] img').forEach((img) => {
        gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      gsap.to('.hero-arch img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-glow', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      // big statement: words light up as you scroll
      gsap.utils.toArray<HTMLElement>('.statement .w').forEach((w, i, all) => {
        gsap.to(w, { color: '#fbf9f5', ease: 'none', scrollTrigger: { trigger: '.statement', start: `top+=${(i / all.length) * 60}% 75%`, end: `top+=${((i + 1) / all.length) * 60}% 75%`, scrub: true } });
      });
      // counters
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((c) => {
        const o = { v: 0 }; const to = Number(c.dataset.count);
        c.textContent = '0';
        gsap.to(o, { v: to, duration: 2, ease: 'power2.out', onUpdate: () => { c.textContent = String(Math.round(o.v)); }, scrollTrigger: { trigger: c, start: 'top 92%', once: true } });
      });
      // final CTA: the photo opens like a doorway
      gsap.fromTo('.cta-media', { clipPath: 'inset(16% 9% 16% 9% round 240px 240px 0 0)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0 0)', ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top 85%', end: 'top 15%', scrub: true } });
      // marquee speeds up with scroll velocity
      const mq = gsap.to('.marquee-track', { xPercent: -50, duration: 26, ease: 'none', repeat: -1 });
      ScrollTrigger.create({ onUpdate: (s) => { const v = Math.min(4, 1 + Math.abs(s.getVelocity()) / 900); gsap.to(mq, { timeScale: v, duration: 0.3, overwrite: true }); gsap.to(mq, { timeScale: 1, duration: 1.2, delay: 0.3 }); } });
    }, el);

    // custom cursor (desktop only)
    const cur = el.querySelector('.cursor') as HTMLElement;
    let move: ((e: PointerEvent) => void) | null = null;
    if (cur && matchMedia('(pointer: fine)').matches && !reduce) {
      const xTo = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' }), yTo = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' });
      move = (e) => { xTo(e.clientX); yTo(e.clientY); const t = e.target as HTMLElement; cur.classList.toggle('big', !!t.closest('a,button')); cur.classList.toggle('view', !!t.closest('.gitem,.dz-stage')); };
      addEventListener('pointermove', move);
    }
    const refresh = () => ScrollTrigger.refresh();
    addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      ctx.revert(); lenis?.destroy(); document.removeEventListener('click', onClick); removeEventListener('scroll', onScroll);
      if (move) removeEventListener('pointermove', move); removeEventListener('load', refresh);
    };
  }, [root]);
}

// ------------------------------------------------------------ sections
function Header() {
  const toggle = () => document.documentElement.classList.toggle('menu-open');
  return (
    <header className="hdr">
      <a href="#top" className="logo">BHAVANI<small>Gold · Vijayawada</small></a>
      <nav className="links">
        <a href="#design">Design in 3D</a><a href="#gold">24K gold</a><a href="#creations">Our work</a><a href="#collections">Collections</a><a href="#styles">New styles</a><a href="#story">Our story</a><a href="#journal">Journal</a><a href="#visit">Visit</a>
      </nav>
      <a className="pill gold hide-s" href={wa('Hello Bhavani Gold!')} target="_blank" rel="noreferrer"><Icon name="wa" /> WhatsApp</a>
      <button className="menu-btn" onClick={toggle} aria-label="Menu"><span /><span /></button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" />
      <div className="hero-copy">
        <p className="kicker" data-in>30 years in gold · Bullion · Custom jewellery</p>
        <h1 className="mega">
          <span className="line"><span>Pure gold.</span></span>
          <span className="line"><span><em>Designed</em></span></span>
          <span className="line"><span>by you.</span></span>
        </h1>
        <p className="hero-sub" data-in>Design your jewellery in 3D in under a minute, send it to us on WhatsApp, and our goldsmiths make it. Or buy 24K coins and biscuits at today’s rate.</p>
        <div className="hero-cta" data-in>
          <a className="pill gold big" href="#design">Design yours in 3D <Icon name="arrow" /></a>
          <a className="pill ghost big" href="#gold">Buy gold coins</a>
        </div>
      </div>
      <figure className="hero-arch" data-in>
        <img src={photo('hero-fusion-chandbali')} alt="Fusion earring: Lakshmi coin top, polki and ruby chandbali with a jhumka inside, pearl ear-chain and emerald drops" />
        <figcaption><span className="dot" /> Jenda Street, Vijayawada</figcaption>
      </figure>
      <a href="#design" className="scroll-cue" data-in><span>Scroll</span><i /></a>
    </section>
  );
}

function Marquee() {
  const words = ['24K gold coins', 'Gold biscuits', 'Design in 3D', 'Harams', 'Chandbalis', 'Polki', 'Cuban chains', 'Signet rings', 'Kadas', 'Lab-grown diamonds', 'Mangalsutra', 'Navratna'];
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">{row.map((w, i) => <span key={i}>{w}<b>✦</b></span>)}</div>
    </div>
  );
}

function Statement() {
  const text = 'Making, weighing and selling gold is our daily work. Today we sell 24K pure gold and still make jewellery to your design — and you talk to a real goldsmith, not a call centre.';
  return (
    <section className="statement">
      <p>{text.split(' ').map((w, i) => <span key={i} className="w">{w} </span>)}</p>
      <div className="stats">
        <div data-reveal><b><span data-count="30">30</span> yrs</b><span>making and selling gold</span></div>
        <div data-reveal><b><span data-count="999">999</span></b><span>24K pure gold biscuits</span></div>
        <div data-reveal><b><span data-count="90">90</span>+</b><span>designs to customise in 3D</span></div>
        <div data-reveal><b><span data-count="1">1</span> tap</b><span>to send your design</span></div>
      </div>
    </section>
  );
}

const isPhone = () => typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches;
function DesignSection() {
  // Phones: the 3D studio opens full screen when the site opens; Back (button or phone back) returns to the normal page.
  const [full, setFull] = useState(() => {
    if (!isPhone()) return false;
    try { return sessionStorage.getItem('bg-studio-full') !== 'done'; } catch { return true; }
  });
  const pushed = useRef(false);
  useEffect(() => {
    document.body.classList.toggle('studio-full', full);
    if (!full) return;
    if (!pushed.current) { history.pushState({ studioFull: 1 }, ''); pushed.current = true; }
    const onPop = () => { pushed.current = false; setFull(false); };
    window.addEventListener('popstate', onPop);
    return () => { window.removeEventListener('popstate', onPop); document.body.classList.remove('studio-full'); };
  }, [full]);
  const exit = () => {
    try { sessionStorage.setItem('bg-studio-full', 'done'); } catch { /* private mode */ }
    if (pushed.current) history.back(); else setFull(false);
    requestAnimationFrame(() => window.scrollTo(0, 0));
  };
  const enter = () => { pushed.current = false; setFull(true); };
  useEffect(() => {
    // on phones every "Design yours in 3D" link opens the studio full screen
    const on = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest('a[href="#design"]');
      if (!a || !isPhone()) return;
      e.preventDefault(); enter();
    };
    document.addEventListener('click', on, true);
    return () => document.removeEventListener('click', on, true);
  }, []);
  useEffect(() => { if (!full) try { sessionStorage.setItem('bg-studio-full', 'done'); } catch { /* */ } }, [full]);
  return (
    <section className={`design${full ? ' dz-full' : ''}`} id="design" data-lenis-prevent={full ? '' : undefined}>
      {full && (
        <div className="dzf-bar">
          <button className="dzf-back" onClick={exit} aria-label="Back to the website"><span aria-hidden>←</span> Website</button>
          <p className="dzf-title"><b>Bhavani Gold</b> · 3D studio</p>
        </div>
      )}
      <div className="sec-head" data-reveal>
        <p className="kicker gold">01 — Design it yourself</p>
        <h2 className="h2">Make it yours.<br /><em>In five taps.</em></h2>
        <p className="lead">For women and men — harams, chandbalis, polki, Cuban chains, signet rings, kadas and more, with 35+ stones from kemp, polki and Gomedh to lab-grown diamonds. Turn it around in 3D, then send it to us. It’s a starting idea: our goldsmith refines the details and tells you the exact weight and price.</p>
        {!full && <button className="pill gold dzf-open" onClick={enter}>Open 3D studio full screen</button>}
      </div>
      <div data-reveal>
        <Suspense fallback={<div className="dz-loading"><span className="spinner" /> Loading 3D studio…</div>}><Designer /></Suspense>
      </div>
    </section>
  );
}

function ProductImage({ b }: { b: { kind: string; grams: number; purity: string; photo?: string } }) {
  if (b.photo?.startsWith('bar-')) return <div className="art photo bar"><img src={photo(b.photo)} alt={`${b.grams} g 24K gold ${b.kind.toLowerCase()}`} loading="lazy" /></div>;
  if (b.photo) return <div className={'art photo whole' + (b.photo.startsWith('real') ? ' dark' : '')}><img src={photo(b.photo)} alt={`${b.grams} g gold ${b.kind.toLowerCase()} at Bhavani Gold`} loading="lazy" /></div>;
  return (
    <div className="art plain">
      <span className="w">{b.grams >= 1000 ? b.grams / 1000 : b.grams}<small>{b.grams >= 1000 ? 'kg' : 'g'}</small></span>
      <span className="mono">{b.purity}</span>
    </div>
  );
}

function Gold() {
  const [tab, setTab] = useState<'Biscuit' | 'Coin'>('Biscuit');
  const r = useRates();
  const list = BULLION.filter((b) => b.kind === tab);
  return (
    <section className="gold-sec" id="gold">
      <div className="sec-head row-head" data-reveal>
        <div><p className="kicker">02 — 24K gold bullion</p><h2 className="h2 dark">Pure 999 gold<br /><em>biscuits &amp; coins.</em></h2></div>
        <p className="lead dark">24K biscuits of 100 g and 50 g, and small coins, for families, goldsmiths and karigars. Tell us the weight — we confirm today’s rate on WhatsApp before you pay.</p>
      </div>
      <div className="rates" data-reveal>
        {[['24K · 999', r.gold24], ['22K · 916', r.gold22]].map(([l, v]) => (
          <div key={l as string}><span className="mono">{l as string}</span><b>{v ? inr(v as number) : 'Ask us'}</b><small>{v ? 'per gram today' : 'today’s rate on WhatsApp'}</small></div>
        ))}
        <a className="pill dark" href={wa('Hello Bhavani Gold, please share today’s 24K and 22K gold rate.')} data-lead="Today's gold rate" target="_blank" rel="noreferrer"><Icon name="wa" /> Get today’s rate</a>
      </div>
      <div className="bull-media" data-reveal>
        <figure><img src={photo('bullion-banner')} alt="Gold biscuits and coins from 1 g to 100 g" loading="lazy" /></figure>
        <figure><img src={photo('real-bars')} alt="Al Etihad 100 g gold biscuits, 999.0 purity" loading="lazy" /><figcaption>Al Etihad 100 g · 999.0 · from our counter</figcaption></figure>
      </div>
      <div className="counter-strip" data-reveal>
        <p className="kicker gold">From our counter · this week</p>
        <div className="cs-row">
          {([['stock-i', 'Four 100 g bars · 999.0 · new stock'], ['stock-k', '100 g · 999.0 · single bar'], ['stock-j', '100 g bars · 999.0 · in a row'], ['stock-e', 'Heraeus · 100 g · 999.9'], ['stock-f', 'MMTC-PAMP · 100 g · 999.0 · with certificate'], ['stock-h', 'SAM Precious Metals · 100 g · 999.0 · with certificate'], ['stock-b', 'SAM Precious Metals · 100 g · 999.0'], ['stock-a', 'SAM and Emirates Gold · 100 g each'], ['stock-c', 'Emirates Gold · 100 g · with certificate'], ['stock-g', 'Siri Gold · 1 g · 999'], ['stock-d', 'Every bar comes with its certificate']] as const).map(([id, cap]) => (
            <figure key={id}><img src={photo(id)} alt={cap} loading="lazy" style={id === 'stock-c' ? { objectPosition: '18% center' } : undefined} /><figcaption>{cap}</figcaption></figure>
          ))}
        </div>
      </div>
      {r.updatedAt && <p className="rates-note mono">Rates updated {r.updatedAt} · final rate confirmed when you order</p>}
      <div className="tabs" data-reveal>{(['Biscuit', 'Coin'] as const).map((k) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{k === 'Biscuit' ? 'Biscuits' : k + 's'}</button>)}</div>
      <div className="bgrid">
        {list.map((b) => {
          const rate = b.purity.startsWith('24') ? r.gold24 : r.gold22;
          return (
            <article key={tab + b.id} className="bcard in">
              <ProductImage b={b} />
              <p className="mono">{b.kind} · {b.purity}</p>
              <h3>{b.grams >= 1000 ? b.grams / 1000 + ' kg' : b.grams + ' g'}</h3>
              <p className="small">{rate ? `≈ ${inr(rate * b.grams)} before GST` : b.note ?? 'Price at today’s rate'}</p>
              <a className="pill outline" href={wa(`Hello Bhavani Gold, I want to buy a ${b.grams} g ${b.purity} gold ${b.kind.toLowerCase()}. Please share today’s price.`)} data-lead={`Buy ${b.grams} g ${b.purity} ${b.kind}`} target="_blank" rel="noreferrer">Enquire <Icon name="arrow" /></a>
            </article>
          );
        })}
      </div>
      <p className="small fine-note">Biscuit pictures are illustrations. The biscuits we sell carry their refiner’s own stamp; ask us which ones are in stock today.</p>
    </section>
  );
}

function Creations() {
  const cats = useMemo(() => ['All', ...Array.from(new Set(GALLERY.map((g) => g.cat)))] as ('All' | GalleryCat)[], []);
  const [cat, setCat] = useState<'All' | GalleryCat>('All');
  const [open, setOpen] = useState<number | null>(null);
  const list = GALLERY.filter((g) => cat === 'All' || g.cat === cat);
  useEffect(() => { ScrollTrigger.refresh(); }, [cat]);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') setOpen((o) => (o! + 1) % list.length); if (e.key === 'ArrowLeft') setOpen((o) => (o! - 1 + list.length) % list.length); };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [open, list.length]);
  const cur = open !== null ? list[open] : null;
  return (
    <section className="creations" id="creations">
      <div className="sec-head row-head" data-reveal>
        <div><p className="kicker gold">03 — Designs we make</p><h2 className="h2">Pick a look.<br /><em>We’ll make it.</em></h2></div>
        <p className="lead">Necklaces, harams, earrings and pendants we can make for you. Tap one to see it bigger and ask the price on WhatsApp.</p>
      </div>
      <div className="chips" data-reveal>{cats.map((c) => <button key={c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="gallery">
        {list.map((g, i) => (
          <button key={g.id} className={'gitem in' + (i === 0 && list.length >= 6 ? ' big' : '')} style={gallerySpan(list.length, i)} onClick={() => setOpen(i)} data-parallax>
            <img src={photo(g.id)} alt={g.title} loading="lazy" />
            <span className="gcap"><span className="mono">{g.cat}</span>{g.title}</span>
          </button>
        ))}
      </div>
      <p className="small fine-note">Design pictures, shown for ideas. Each piece is made to order by our goldsmiths; weight and price are confirmed on WhatsApp before anything is made.</p>
      {cur && (
        <div className="lightbox" onClick={() => setOpen(null)} data-lenis-prevent>
          <div className="lb" onClick={(e) => e.stopPropagation()}>
            <img src={photo(cur.id)} alt={cur.title} />
            <div className="lb-side">
              <p className="mono gold">{cur.cat}</p>
              <h3>{cur.title}</h3>
              <p className="small">Weight and price depend on the exact piece — ask us.</p>
              <a className="pill gold" href={askPrice(cur.id, cur.title)} data-lead={`Price: ${cur.title}`} target="_blank" rel="noreferrer"><Icon name="wa" /> Ask price on WhatsApp</a>
              <div className="lb-nav"><button onClick={() => setOpen((open! - 1 + list.length) % list.length)}><Icon name="back" /></button><button onClick={() => setOpen((open! + 1) % list.length)}><Icon name="arrow" /></button><button onClick={() => setOpen(null)}><Icon name="x" /></button></div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const BARS24: { img: string; name: string; karat: string; note: string }[] = [
  { img: 'bar-100', name: '100 g gold biscuit', karat: '24K · 999.0', note: 'The thick cast biscuit families and goldsmiths buy most.' },
  { img: 'bar-50', name: '50 g gold bar', karat: '24K · 999.9', note: 'A flat minted bar, easy to keep and easy to sell back.' },
  { img: 'bar-20', name: '20 g Lakshmi bar', karat: '24K · 999.9', note: 'A minted bar with goddess Lakshmi, a favourite for gifts and festivals.' },
  { img: 'bar-10', name: '10 g bar & coins', karat: '24K · 999.9', note: 'A small bar or coins to start saving in gold.' },
];
type StyleTab = 'Diamonds' | 'Rose gold' | 'Beads' | '22K' | '18K' | '24K';
const STYLES: { tab: StyleTab[]; name: string; karat: string; img: string; note: string }[] = [
  { tab: ['Diamonds', '18K'], name: 'Diamond tennis bracelet', karat: '18K white gold & diamonds', img: 'ds-dia-tennis', note: 'A full circle of round diamonds with a hidden box clasp.' },
  { tab: ['Diamonds', '18K'], name: 'Solitaire diamond ring', karat: '18K gold & diamonds', img: 'ds-dia-solitaire', note: 'One large round diamond on a band set with small diamonds.' },
  { tab: ['Diamonds', '18K'], name: 'Diamond jhumkas', karat: '18K gold & diamonds', img: 'ds-dia-jhumka', note: 'The classic jhumka bell, fully set with diamonds.' },
  { tab: ['Diamonds', '18K'], name: 'Bridal diamond choker', karat: '18K gold & diamonds', img: 'ds-dia-choker', note: 'Rows of diamonds, a centre motif and a fringe of diamond drops.' },
  { tab: ['Diamonds', 'Rose gold', '18K'], name: 'Diamond bangles', karat: '18K rose gold & diamonds', img: 'ds-dia-bangles', note: 'Slim bangles lined with diamonds, a diamond flower at the front.' },
  { tab: ['Diamonds', '18K'], name: 'Pear diamond pendant', karat: '18K white gold & diamonds', img: 'ds-dia-pendant', note: 'A pear-shaped diamond with a halo of small diamonds.' },
  { tab: ['Rose gold', '18K'], name: 'Flower & pearl bracelet', karat: '18K rose gold', img: 'ds-rose-velvet', note: 'Small stone flowers and pearls along a woven gold band.' },
  { tab: ['Rose gold', '18K'], name: 'Pearl vine bangle', karat: '18K rose gold', img: 'ds-rose-pearl-vine', note: 'A stone flower in the centre, leaves and pearls on each side.' },
  { tab: ['Rose gold', '18K'], name: 'Pink blossom bangle', karat: '18K rose gold', img: 'ds-rose-pink-flower', note: 'Five pink petals with pearls and white stone leaves.' },
  { tab: ['Rose gold', '18K'], name: 'Pink vine bangle', karat: '18K rose gold', img: 'ds-rose-pink-vine', note: 'Curling vines lined with small stones, pink flower at the front.' },
  { tab: ['Rose gold', '18K'], name: 'Pearl wave bangle', karat: '18K rose gold', img: 'ds-rose-pearl-wave', note: 'A waved stone line with pearls; plain band at the back.' },
  { tab: ['Rose gold', '18K'], name: 'Single flower bangle', karat: '18K rose gold', img: 'ds-rose-flower-bangle', note: 'One stone flower and two pearls. Light and easy to wear daily.' },
  { tab: ['Rose gold', 'Beads', '18K'], name: 'Woven pearl bracelet', karat: '18K rose gold', img: 'ds-rose-pearl-weave', note: 'A flexible woven bracelet with pearls set all around.' },
  { tab: ['Rose gold', 'Beads', '18K'], name: 'Pearl drop bar necklace', karat: '18K rose gold', img: 'ds-rose-pearl-bar', note: 'A stone-set bar with five pearl drops on a fine chain.' },
  { tab: ['Beads', '22K'], name: 'Pearl strand with gold beads', karat: '22K gold & pearls', img: 'ds-pearl-strand', note: 'Round pearls with two filigree gold beads and a hook clasp.' },
  { tab: ['Beads', '18K'], name: 'Layered pearl necklace', karat: '18K gold & pearls', img: 'ds-layered-pearl', note: 'Three chains with pearls, gold beads and leaf charms.' },
  { tab: ['Beads', '22K'], name: 'Pearl bangles, pair', karat: '22K gold & pearls', img: 'ds-pearl-bangles', note: 'A row of pearls with small stone flowers.' },
  { tab: ['Beads', '22K'], name: 'Wave pearl bangles, pair', karat: '22K gold & pearls', img: 'ds-wave-bangles', note: 'Open gold waves holding pearls and stones.' },
  { tab: ['22K'], name: 'Pearl choker', karat: '22K gold & pearls', img: 'ds-choker-flower', note: 'Leaf work with a stone flower and a fringe of pearls.' },
  { tab: ['22K'], name: 'Leaf choker', karat: '22K gold & pearls', img: 'ds-choker-leaf', note: 'A slim leaf line with pearl drops and a centre pendant.' },
  { tab: ['22K'], name: 'Round maang tikka', karat: '22K gold & pearls', img: 'ds-tikka-round', note: 'Stone-set round tikka with a pearl drop.' },
  { tab: ['22K'], name: 'Drop maang tikka', karat: '22K gold & pearls', img: 'ds-tikka-drop', note: 'Teardrop tikka with a fringe of small pearls.' },
  { tab: ['Beads', '22K'], name: 'Pearl anklet', karat: '22K gold & pearls', img: 'ds-anklet-pearl', note: 'A fine chain with pearl drops all around.' },
  { tab: ['Beads', '22K'], name: 'Flower anklet', karat: '22K gold & pearls', img: 'ds-anklet-flower', note: 'Small stone flowers with a pearl under each one.' },
];
/** Opens a picture from the page in the photo editor of the 3D studio, ready to change. */
function editDesign(url: string, name: string, mask?: string, id?: string) {
  const m = id ? DESIGN_MAP[id] : undefined;
  if (m) {
    // open the closest real 3D model, set up like the picture; every option then changes it
    document.getElementById('design')?.scrollIntoView({ behavior: 'smooth' });
    window.dispatchEvent(new CustomEvent('bhavani:design', { detail: { cfg: m, url, name, mask } }));
    return;
  }
  const n = name.toLowerCase();
  const piece = /bangle/.test(n) ? 'Bangle' : /bracelet/.test(n) ? 'Bracelet' : /necklace|choker|strand|haram|mala/.test(n) ? 'Necklace' : /earring|jhumka|chandbali/.test(n) ? 'Earrings' : /pendant/.test(n) ? 'Pendant' : /ring/.test(n) ? 'Ring' : /chain/.test(n) ? 'Chain' : 'Other';
  document.getElementById('design')?.scrollIntoView({ behavior: 'smooth' });
  window.dispatchEvent(new CustomEvent('bhavani:edit', { detail: { url, name, piece, mask } }));
}
// "Change this design" buttons are switched off for this version; kept for a later release.
void editDesign;

function Styles() {
  const [tab, setTab] = useState<StyleTab>('Diamonds');
  const list = STYLES.filter((x) => x.tab.includes(tab));
  return (
    <section className="styles-sec" id="styles">
      <div className="sec-head row-head" data-reveal>
        <div><p className="kicker gold">New styles</p><h2 className="h2">Diamonds, rose gold,<br /><em>18K · 22K · 24K.</em></h2></div>
        <p className="lead">New-age designs we can make for you. Like one? Ask the price, or open the 3D studio to change it and send it to us.</p>
      </div>
      <div className="tabs dark" data-reveal>{(['Diamonds', 'Rose gold', 'Beads', '22K', '18K', '24K'] as const).map((t) => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</div>
      {tab === '24K' ? (
        <>
        <div className="style-grid fx-grid">
          {BARS24.map((x) => (
            <article key={x.img} className="style-card in">
              <button className="style-img zoomable" onClick={() => openView({ id: x.img, name: x.name, karat: x.karat, note: x.note })} aria-label={`See ${x.name} bigger`}><img src={photo(x.img)} alt={`${x.name}, ${x.karat}`} loading="lazy" /></button>
              <p className="mono">{x.karat}</p>
              <h3>{x.name}</h3>
              <p>{x.note}</p>
              <div className="style-cta"><a className="ul" href={askPrice(x.img, x.name, x.karat)} data-lead={`Price: ${x.name}`} target="_blank" rel="noreferrer">Ask today’s price</a></div>
            </article>
          ))}
        </div>
        <div className="style-24" data-reveal>
          <figure><img src={photo('real-bars')} alt="24K 999 gold biscuits" loading="lazy" /><figcaption>Al Etihad 100 g · 999.0 · from our counter</figcaption></figure>
          <div><h3>24K is pure gold: 99.9%.</h3><p>It is soft, so most families buy 24K as biscuits and coins and keep it as savings. We sell 24K 999 biscuits of 100 g and 50 g, and small coins. For jewellery, 22K and 18K are stronger for daily wear.</p>
            <a className="pill gold" href="#gold">See biscuits & coins <Icon name="arrow" /></a></div>
        </div>
        </>
      ) : (
        <div className="style-grid">
          {list.map((x) => (
            <article key={tab + x.img} className="style-card in">
              <button className="style-img zoomable" onClick={() => openView({ id: x.img, name: x.name, karat: x.karat, note: x.note, mask: `photos/cut-${x.img}.png` })} aria-label={`See ${x.name} bigger`}><img src={photo(x.img)} alt={`${x.name}, ${x.karat}`} loading="lazy" /></button>
              <p className="mono">{x.karat}</p>
              <h3>{x.name}</h3>
              <p>{x.note}</p>
              <div className="style-cta"><a className="ul" href={askPrice(x.img, x.name, x.karat)} data-lead={`Price: ${x.name}`} target="_blank" rel="noreferrer">Ask price</a></div>
            </article>
          ))}
        </div>
      )}
      <p className="small fine-note">Design pictures, shown for ideas. Each piece is made to order by our goldsmiths; weight and price are confirmed before anything is made.</p>
    </section>
  );
}

type GoldTab = 'Necklaces' | 'Earrings' | 'Bangles' | 'Bracelets' | 'Rings' | 'Pendants' | 'Anklets' | 'Light & modern' | "Men's rings" | 'Vaddanam';
/** Fusion designs: each joins 2–3 traditional pieces into one new design. Pictures are design photos made with Gemini (Day 1 re-run); the 3D studio opens the matching template. */
const GOLD: { tab: GoldTab; img: string; name: string; karat: string; note: string }[] = [
  { tab: 'Necklaces', img: 'ds-fx-peacock-kasu-haram', name: 'Peacock kasu haram', karat: '22K gold, antique finish', note: 'Kasu coin mala with a peacock pendant, kemp stones and pearl drops.' },
  { tab: 'Necklaces', img: 'ds-fx-polki-coin-choker', name: 'Polki choker with Lakshmi coin', karat: '22K gold & polki', note: 'Polki flower choker with pearl drops and a temple coin at the centre.' },
  { tab: 'Necklaces', img: 'ds-fx-mango-diamond-haram', name: 'Mango haram on a diamond line', karat: '22K gold & diamonds', note: 'Mango motifs each set with a diamond, a diamond drop pendant and pearls.' },
  { tab: 'Necklaces', img: 'ds-fx-leaf-chandbali-necklace', name: 'Emerald leaf necklace with chandbali centre', karat: '22K gold & emeralds', note: 'A line of emerald leaves with a crescent chandbali pendant and pearl fringe.' },
  { tab: 'Necklaces', img: 'ds-nk19-kundan-layered', name: 'Kundan polki layered necklace', karat: '22K gold & polki', note: 'Square kundan settings on top, polki flowers with ruby drops below.' },
  { tab: 'Necklaces', img: 'ds-nk19-guttapusalu', name: 'Guttapusalu necklace', karat: '22K gold & pearls', note: 'Engraved nakshi band with a ruby centre and rows of small pearl clusters.' },
  { tab: 'Necklaces', img: 'ds-nk19-bottu-mala', name: 'Bottu mala', karat: '22K gold, rubies & emeralds', note: 'Round domed gold discs, each with a ruby centre and an emerald rim.' },
  { tab: 'Necklaces', img: 'ds-nk19-hamsa', name: 'Hamsa (swan) necklace', karat: '22K gold, antique finish', note: 'A row of antique gold swans with kemp stones and a pearl fringe.' },
  { tab: 'Earrings', img: 'ds-fx-peacock-jhumka-chandbali', name: 'Peacock jhumka chandbali', karat: '22K gold & kemp', note: 'Peacock top, chandbali moon, and a pearl-rimmed jhumka bell below.' },
  { tab: 'Earrings', img: 'ds-fx-polki-jhumka-emerald', name: 'Polki jhumka with emerald drops', karat: '22K gold, polki & emeralds', note: 'Polki flower stud and a temple jhumka with a rim of emerald drops.' },
  { tab: 'Earrings', img: 'ds-fx-coin-halo-bell-drop', name: 'Kasu coin drops with kemp ring and bells', karat: '22K gold & kemp', note: 'Hook earrings: a temple coin ringed with kemp stones and ghungroo bells.' },
  { tab: 'Earrings', img: 'ds-fx-diamond-chandbali-pearl', name: 'Diamond chandbali with pearl fringe', karat: '18K gold & diamonds', note: 'Solitaire stud top, diamond-lined chandbali moon and a pearl fringe.' },
  { tab: 'Earrings', img: 'ds-er19-mattalu-jhumka', name: 'Jhumkas with pearl mattalu', karat: '22K gold, kemp & pearls', note: 'Kemp jhumkas with a pearl ear chain that hooks into the hair.' },
  { tab: 'Earrings', img: 'ds-er19-kemp-mango-stud', name: 'Kemp flower studs with mango drop', karat: '22K gold & kemp', note: 'A kemp flower stud with a small kemp mango hanging below.' },
  { tab: 'Earrings', img: 'ds-er19-diamond-cluster-drop', name: 'Three-flower diamond drops', karat: '18K gold & diamonds', note: 'Three diamond flower clusters falling in a line.' },
  { tab: 'Earrings', img: 'ds-er19-nakshi-bali', name: 'Nakshi bali with bells', karat: '22K gold', note: 'Engraved crescent bali hoops with a row of small gold bells.' },
  { tab: 'Earrings', img: 'ds-er19-polki-latkan', name: 'Polki earrings with gold tassels', karat: '22K gold, polki & rubies', note: 'Polki and ruby top with long tassels of small gold beads.' },
  { tab: 'Bangles', img: 'ds-fx-peacock-polki-kada', name: 'Peacock polki kada', karat: '22K gold & polki', note: 'Broad kada set with polki all round and a peacock at the front.' },
  { tab: 'Bangles', img: 'ds-fx-kasu-twist-kada', name: 'Kasu coin twisted kada', karat: '22K gold, antique finish', note: 'Rope-twist kada carrying a ring of small temple coins.' },
  { tab: 'Bangles', img: 'ds-fx-mango-diamond-bangle', name: 'Mango bangle with diamond line', karat: '18K gold & diamonds', note: 'Mango motifs all round, each set with a diamond.' },
  { tab: 'Bangles', img: 'ds-bg19-kemp-kadiyam', name: 'Kemp temple kadiyam, pair', karat: '22K gold & kemp', note: 'Broad kadiyams with red and green kemp flowers and a gold bead rim.' },
  { tab: 'Bangles', img: 'ds-bg19-polki-ruby-broad', name: 'Broad polki and ruby kada', karat: '22K gold, polki & rubies', note: 'Rows of uncut polki with ruby borders; opens with a screw at the side.' },
  { tab: 'Bangles', img: 'ds-bg19-cz-set4', name: 'CZ bangle stack', karat: '22K gold & CZ', note: 'Thin stone-set bangles with plain polished bangles between them.' },
  { tab: 'Bangles', img: 'ds-bg19-nakshi-gajjelu', name: 'Antique nakshi bangles, pair', karat: '22K gold, antique finish', note: 'Engraved antique bangles with fine gold bead edges.' },
  { tab: 'Bangles', img: 'ds-bg19-emerald-screw', name: 'Emerald and pearl screw kada', karat: '22K gold, emeralds & pearls', note: 'Oval emeralds and pearls in turn, with rope edges and a screw opening.' },
  { tab: 'Rings', img: 'ds-fx-peacock-diamond-ring', name: 'Peacock ring on a diamond band', karat: '22K gold & diamonds', note: 'A peacock with ruby eyes on a band set with diamonds.' },
  { tab: 'Rings', img: 'ds-fx-lotus-solitaire-ring', name: 'Kemp lotus ring in a solitaire setting', karat: '22K gold & kemp', note: 'A raised kemp stone in six prongs, inside a lotus of red and green kemp petals.' },
  { tab: 'Rings', img: 'ds-fx-halo-beaded-ring', name: 'Emerald cluster ring on gold beads', karat: '22K gold & emeralds', note: 'An oval emerald ringed by small emeralds, on a band of temple gold beads.' },
  { tab: 'Rings', img: 'ds-rg19-polki-cocktail', name: 'Polki cocktail ring', karat: '22K gold, polki & rubies', note: 'A big round cluster of uncut polki with a ruby border.' },
  { tab: 'Rings', img: 'ds-rg19-lakshmi-kemp', name: 'Kemp coin ring', karat: '22K gold & kemp', note: 'A round gold face with an embossed lotus, ringed with kemp stones and gold beads.' },
  { tab: 'Rings', img: 'ds-rg19-ruby-emerald-mango', name: 'Ruby and emerald mango ring', karat: '22K gold, rubies & emeralds', note: 'A mango shape filled with rubies and edged with emeralds.' },
  { tab: 'Rings', img: 'ds-rg19-cz-flower-cluster', name: 'Rose-gold flower ring', karat: '18K rose gold & CZ', note: 'White stone petals around a pink centre stone.' },
  { tab: 'Rings', img: 'ds-rg19-vanki', name: 'Vanki ring', karat: '22K gold, kemp & pearl', note: 'The traditional V-shaped vanki with kemp stones and a small pearl drop.' },
  { tab: 'Bracelets', img: 'ds-br-cuban-men', name: 'Men’s Cuban curb bracelet', karat: '22K gold · for men', note: 'Thick interlocking curb links with a strong box clasp.' },
  { tab: 'Bracelets', img: 'ds-br-om-box-men', name: 'Men’s box-link bracelet with Om', karat: '22K gold · for men', note: 'Square box links with a raised Om plaque at the centre.' },
  { tab: 'Bracelets', img: 'ds-br-nawabi-rope-men', name: 'Men’s Nawabi rope bracelet', karat: '22K gold · for men', note: 'Three twisted rope strands joined by lion-head caps.' },
  { tab: 'Bracelets', img: 'ds-br-rudraksha-men', name: 'Men’s rudraksha bead bracelet', karat: '22K gold · for men', note: 'Textured gold rudraksha beads with an Om charm.' },
  { tab: 'Bracelets', img: 'ds-br-ruby-flower', name: 'Ruby flower link bracelet', karat: '22K gold & rubies · for women', note: 'Small gold flowers linked together, each with a ruby centre.' },
  { tab: 'Bracelets', img: 'ds-br-lakshmi-coin', name: 'Lakshmi coin temple bracelet', karat: '22K gold & kemp · for women', note: 'Linked Lakshmi coins edged with kemp stones and gold bead drops.' },
  { tab: 'Bracelets', img: 'ds-br-pearl-heart', name: 'Pearl and gold bead bracelet', karat: '22K gold & pearls · for girls', note: 'Pearls and filigree beads with a heart charm and an emerald drop.' },
  { tab: 'Bracelets', img: 'ds-br-dubai-filigree', name: 'Dubai filigree bracelet', karat: '22K gold · for women', note: 'A lacy filigree band with tiny gold leaf and bead drops.' },
  { tab: 'Bracelets', img: 'ds-br19-polki-flower', name: 'Polki flower link bracelet', karat: '22K gold & polki', note: 'Round polki flowers with small ruby centres, linked in gold.' },
  { tab: 'Bracelets', img: 'ds-br19-rose-cz-tennis', name: 'Rose-gold colour tennis bracelet', karat: '18K rose gold & CZ', note: 'One row of white stones with pink and blue stones in between.' },
  { tab: 'Bracelets', img: 'ds-br19-kemp-cuff', name: 'Kemp lotus cuff', karat: '22K gold, kemp & pearls', note: 'An open cuff with kemp lotuses and a line of small pearls on each edge.' },
  { tab: 'Bracelets', img: 'ds-br19-pearl-ruby-string', name: 'Five-line pearl and ruby bracelet', karat: '22K gold, pearls & rubies', note: 'Pearl strings with ruby beads, held by engraved gold clasps.' },
  { tab: 'Bracelets', img: 'ds-br19-men-nakshi-kada', name: 'Men’s nakshi kada', karat: '22K gold', note: 'A heavy kada with deep floral engraving and plain polished edges.' },
  { tab: 'Anklets', img: 'ds-ak19-pearl-drop-gold', name: 'Gold anklets with pearl drops', karat: '22K gold & pearls', note: 'A fine gold chain with small pearls hanging all round.' },
  { tab: 'Anklets', img: 'ds-ak19-ghungroo-gold', name: 'Gold ghungroo anklets', karat: '22K gold', note: 'Flat engraved links with a fringe of small gold bells.' },
  { tab: 'Anklets', img: 'ds-ak19-flower-link-gold', name: 'Light flower-link anklets', karat: '18K gold & rubies', note: 'Small open gold flowers with ruby centres; light for daily wear.' },
  { tab: 'Light & modern', img: 'ds-lm19-butterfly-rose', name: 'Rose-gold butterfly set', karat: '18K rose gold & CZ', note: 'A butterfly pendant on a fine chain with matching small studs.' },
  { tab: 'Light & modern', img: 'ds-lm19-geometric-office', name: 'Hexagon office-wear set', karat: '18K gold & diamond', note: 'An open hexagon pendant with one small diamond, and matching studs.' },
  { tab: 'Light & modern', img: 'ds-lm19-evil-eye-charm', name: 'Evil-eye charm bracelet', karat: '18K gold & enamel', note: 'A fine chain with blue evil-eye charms, small stars and a heart.' },
  { tab: 'Light & modern', img: 'ds-lm19-infinity-stack', name: 'Infinity ring stack', karat: '18K gold & CZ', note: 'Three thin rings: an infinity knot, a twisted band and a pink-stone band.' },
  { tab: 'Light & modern', img: 'ds-lm19-leaf-climber', name: 'Leaf ear climbers', karat: '18K gold & CZ', note: 'A curving vine of small gold leaves that climbs up the ear.' },
  { tab: 'Necklaces', img: 'ds-rc19-geo-polki-collar', name: 'Geometric polki collar', karat: '22K gold, polki & emeralds', note: 'Clean hexagon frames set with uncut diamonds, finished with long emerald drops.' },
  { tab: 'Necklaces', img: 'ds-rc19-antique-baroque-choker', name: 'Baroque pearl choker', karat: '22K gold, antique finish', note: 'A smooth matte gold collar lined with baroque pearls and small rubies.' },
  { tab: 'Earrings', img: 'ds-rc19-asym-polki-ear', name: 'Asymmetric polki earrings', karat: '22K gold & polki', note: 'A climbing polki ear cuff on one side, a long polki drop on the other.' },
  { tab: 'Earrings', img: 'ds-rc19-antique-modern-jhumka', name: 'Modern bell jhumkas', karat: '22K gold, antique finish', note: 'A clean faceted bell under a hexagon top, with one baroque pearl drop.' },
  { tab: 'Bangles', img: 'ds-rc19-sculpt-cuff', name: 'Sculpted wave cuff', karat: '22K gold & polki', note: 'Flowing waves of gold with uncut diamonds set into the curves.' },
  { tab: 'Bangles', img: 'ds-rc19-antique-lotus-cuff', name: 'Lotus relief cuff', karat: '22K gold, antique finish', note: 'A broad matte cuff with a lotus outline in relief and a ruby edge.' },
  { tab: 'Rings', img: 'ds-rc19-twist-polki-ring', name: 'Twisted polki cocktail ring', karat: '22K gold & polki', note: 'An open twisted band holding one large oval uncut diamond.' },
  { tab: 'Pendants', img: 'ds-dw19-solitaire-chain', name: 'Solitaire chain', karat: '22K gold & diamond', note: 'A fine chain with one small diamond in a simple round setting.' },
  { tab: 'Earrings', img: 'ds-dw19-huggie-hoops', name: 'Diamond huggie hoops', karat: '22K gold & diamonds', note: 'Small hoops with a thin line of diamonds, easy for office and every day.' },
  { tab: 'Bangles', img: 'ds-dw19-thin-bangle-pair', name: 'Thin daily bangle pair', karat: '22K gold', note: 'One plain polished bangle and one with a fine sparkle cut.' },
  { tab: 'Necklaces', img: 'ds-pw19-diamond-line-necklace', name: 'Diamond line necklace', karat: '22K gold & diamonds', note: 'A slim line of graduated diamonds ending in a small pear drop.' },
  { tab: 'Earrings', img: 'ds-pw19-emerald-drop-ear', name: 'Emerald drop earrings', karat: '22K gold, diamonds & emeralds', note: 'A small diamond stud with one smooth emerald drop on a fine link.' },
  { tab: 'Bracelets', img: 'ds-pw19-diamond-bar-bracelet', name: 'Diamond bar bracelet', karat: '22K gold & diamonds', note: 'A fine chain with one slim bar of baguette and round diamonds.' },
  { tab: 'Pendants', img: 'ds-pw19-ruby-halo-pendant', name: 'Ruby halo pendant', karat: '22K gold, ruby & diamonds', note: 'An oval ruby framed by a ring of small diamonds, on a fine chain.' },
  { tab: 'Rings', img: 'ds-pw19-polki-band-ring', name: 'Polki half-eternity band', karat: '22K gold & polki', note: 'A slim band with one row of small uncut diamonds.' },
  { tab: 'Necklaces', img: 'ds-nm20-layered-bezel-chains', name: 'Layered diamond chains', karat: '22K gold & diamonds', note: 'Three fine chains of different lengths with small diamonds spaced along them.' },
  { tab: 'Earrings', img: 'ds-nm20-dome-hoops', name: 'Bold dome hoops', karat: '22K gold', note: 'Chunky puffed hoops in high-polish gold.' },
  { tab: 'Bracelets', img: 'ds-nm20-chunky-link-bracelet', name: 'Chunky link bracelet', karat: '22K gold', note: 'Large rounded oval links in high-polish gold.' },
  { tab: 'Rings', img: 'ds-nm20-stack-rings', name: 'Stackable ring set', karat: '22K gold & diamonds', note: 'Three thin rings worn together: plain, diamond-set and rope-twist.' },
  { tab: 'Necklaces', img: 'ds-dw20-modern-mangalsutra', name: 'Modern short mangalsutra', karat: '22K gold, black beads & diamonds', note: 'A fine chain with black bead sections and a small geometric diamond pendant.' },
  { tab: 'Earrings', img: 'ds-dw20-flower-studs', name: 'Gold flower studs', karat: '22K gold & diamonds', note: 'Small five-petal gold flowers with one diamond at the centre.' },
  { tab: 'Pendants', img: 'ds-rc20-polki-cascade-pendant', name: 'Polki cascade pendant', karat: '22K gold & polki', note: 'A large teardrop of uncut diamonds held in fine gold lines.' },
  { tab: 'Bracelets', img: 'ds-rc20-serpent-cuff-bracelet', name: 'Serpent bracelet', karat: '22K gold, diamonds & emeralds', note: 'A sleek gold serpent coiling round the wrist, its head set with diamonds.' },
  { tab: 'Necklaces', img: 'ds-rc20-antique-coin-collar', name: 'Modern coin collar', karat: '22K gold, antique finish', note: 'A smooth matte torque with three small engraved coins and ruby accents.' },
  { tab: 'Necklaces', img: 'ds-nm20-pearl-chain-choker', name: 'Pearl paperclip choker', karat: '22K gold & pearls', note: 'Paperclip links with pearls spaced along them and a toggle clasp at the front.' },
  { tab: 'Pendants', img: 'ds-nm20-initial-pendant', name: 'Diamond initial pendant', karat: '22K gold & diamonds', note: 'A script letter S outlined in small diamonds.' },
  { tab: 'Bangles', img: 'ds-dw20-slim-kada', name: 'Slim diamond kada', karat: '22K gold & diamonds', note: 'A light flat-polished kada with three small diamonds at the front.' },
  { tab: 'Bracelets', img: 'ds-dw20-heart-chain-bracelet', name: 'Heart chain bracelet', karat: '22K gold & diamond', note: 'A fine chain with one small gold heart and one small diamond.' },
  { tab: 'Earrings', img: 'ds-pw20-pear-drop-ear', name: 'Pink sapphire line drops', karat: '22K gold, diamonds & pink sapphire', note: 'A fine line of diamonds ending in a pear-shaped pink sapphire.' },
  { tab: 'Rings', img: 'ds-pw20-ruby-cluster-ring', name: 'Ruby cluster ring', karat: '22K gold, rubies & diamonds', note: 'A round cluster of small rubies inside a ring of diamonds.' },
  { tab: 'Pendants', img: 'ds-pw20-pearl-bow-pendant', name: 'Diamond bow pendant with pearl', karat: '22K gold, diamonds & pearl', note: 'A small bow outlined in diamonds with one pearl hanging below.' },
  { tab: 'Earrings', img: 'ds-rc20-diamond-fringe-ear', name: 'Diamond fringe earrings', karat: '22K gold & diamonds', note: 'A geometric top with a long cascade of fine diamond strands.' },
  { tab: 'Bangles', img: 'ds-rc20-geo-antique-kada', name: 'Faceted emerald kada', karat: '22K gold, antique finish', note: 'A broad matte kada with a faceted outline and a band of square emeralds.' },
  { tab: 'Bracelets', img: 'ds-nm20-ball-chain-bracelet', name: 'Gold bead bracelet', karat: '22K gold', note: 'Polished gold beads that grow larger toward the centre.' },
  { tab: 'Earrings', img: 'ds-nm20-open-circle-hoops', name: 'Open circle diamond hoops', karat: '22K gold & diamonds', note: 'Thin open circles with a line of diamonds on the lower half.' },
  { tab: 'Earrings', img: 'ds-dw20-stud-trio', name: 'Diamond stud trio', karat: '22K gold & diamonds', note: 'Three small diamond studs in different sizes for more than one piercing.' },
  { tab: 'Pendants', img: 'ds-dw20-coin-chain', name: 'Gold disc chain', karat: '22K gold & diamond', note: 'A fine chain with one small polished gold disc and a tiny diamond.' },
  { tab: 'Pendants', img: 'ds-fx-peacock-coin-pendant', name: 'Peacock on a Lakshmi coin', karat: '22K gold, antique finish', note: 'Temple coin carrying a small peacock, with kemp stones and pearl drops.' },
  { tab: 'Pendants', img: 'ds-fx-chandbali-jhumka-pendant', name: 'Chandbali pendant with jhumka drop', karat: '22K gold & kemp', note: 'A kemp-set chandbali crescent with a small jhumka bell below.' },
  { tab: 'Pendants', img: 'ds-fx-lotus-halo-pendant', name: 'Emerald lotus pendant with pearl drops', karat: '18K gold & emeralds', note: 'Flower pendant with an emerald cluster at the centre and pearl drops.' },
  { tab: 'Pendants', img: 'ds-fx-leaf-bell-pendant', name: 'Emerald leaf pendant with temple bells', karat: '22K gold & emeralds', note: 'Leaf pendant with a pear emerald, a line of small emeralds and ghungroo bells.' },
  { tab: 'Pendants', img: 'ds-pn19-polki-pearl', name: 'Polki round pendant with pearls', karat: '22K gold, polki & pearls', note: 'A ring of polki around a ruby centre, with a fringe of small pearls.' },
  { tab: 'Pendants', img: 'ds-pn19-mango-ruby-emerald', name: 'Ruby mango pendant', karat: '22K gold, rubies & emerald', note: 'A mango full of rubies with an emerald leaf and a gold bead drop.' },
  { tab: 'Pendants', img: 'ds-pn19-cz-om', name: 'Diamond Om pendant', karat: '18K gold & diamonds', note: 'The Om outlined in small diamonds, with a diamond bail.' },
  { tab: 'Pendants', img: 'ds-pn19-kemp-gopuram', name: 'Temple gopuram pendant', karat: '22K gold, antique finish & kemp', note: 'A temple tower in antique gold with kemp stones and a row of bells.' },
  { tab: 'Pendants', img: 'ds-pn19-navratna-round', name: 'Navratna round pendant', karat: '22K gold & navratna', note: 'A ruby centre ringed by the other eight stones and a border of small diamonds.' },
  { tab: "Men's rings", img: 'ds-mr19-onyx-signet', name: 'Onyx signet ring', karat: '22K gold & onyx', note: 'A black onyx oval in a polished frame with a fine rope edge.' },
  { tab: "Men's rings", img: 'ds-mr19-ruby-diamond-band', name: 'Ruby and diamond band', karat: '22K gold, rubies & diamonds', note: 'A broad band with rubies and diamonds set in a channel across the front.' },
  { tab: "Men's rings", img: 'ds-mr19-nakshi-dome', name: 'Nakshi dome ring', karat: '22K gold, antique finish', note: 'A heavy dome face with deep floral engraving and no stones.' },
  { tab: "Men's rings", img: 'ds-mr19-neelam', name: 'Neelam ring with diamond sides', karat: '22K gold, blue sapphire & diamonds', note: 'A large oval blue sapphire with three small diamonds on each shoulder.' },
  { tab: 'Vaddanam', img: 'ds-vd19-kasu', name: 'Kasu vaddanam', karat: '22K gold & kemp', note: 'A row of lotus coins with a kemp centre medallion and gold drops.' },
  { tab: 'Vaddanam', img: 'ds-vd19-kemp-temple', name: 'Temple vaddanam', karat: '22K gold, antique finish & kemp', note: 'Broad antique plates with kemp flowers and a big centre plate.' },
  { tab: 'Vaddanam', img: 'ds-vd19-polki-emerald', name: 'Polki and emerald vaddanam', karat: '22K gold, polki & emeralds', note: 'Uncut polki all along the band with a fringe of emerald drops.' },
  { tab: 'Vaddanam', img: 'ds-vd19-light-nakshi', name: 'Light nakshi vaddanam', karat: '22K gold', note: 'A slim engraved chain belt with a small leaf centre, for daily wear.' },
  { tab: 'Vaddanam', img: 'ds-vd19-peacock-pearl', name: 'Peacock vaddanam with pearls', karat: '22K gold, stones & pearls', note: 'Facing peacocks at the centre, small peacocks along the sides and a pearl fringe.' },
];

type Cat = 'gold' | 'bullion' | 'silver';
type Item = { tab: string; img: string; name: string; karat: string; note: string; tall?: boolean };
/** Day 2: gold bars & coins and silver. Pictures made with Gemini; shown as designs we can make or source on order. */
const BULLION_ITEMS: Item[] = [
  ...BARS24.map((x) => ({ tab: 'Bars', img: x.img, name: x.name, karat: x.karat, note: x.note, tall: true })),
  { tab: 'Coins', img: 'ds-coin-lakshmi', name: 'Lakshmi coin', karat: '24K · 999', note: 'Goddess Lakshmi on a lotus with two elephants, beaded rim.' },
  { tab: 'Coins', img: 'ds-coin-plain', name: 'Plain 999 coin', karat: '24K · 999', note: 'A mirror-polished coin with only the purity stamp.' },
  { tab: 'Coins', img: 'ds-coin-floral', name: 'Floral border coin', karat: '24K · 999', note: 'A lotus at the centre and a carved border of petals and vines.' },
  { tab: 'Coins', img: 'ds-coin-ganesha-set', name: 'Ganesha, kalash & lotus coins', karat: '24K · 999', note: 'Three small coins for pooja, festivals and return gifts.' },
  { tab: 'Gift boxes', img: 'ds-gift-bar-box', name: 'Bar in a velvet gift box', karat: '24K · 999.9', note: 'A small minted bar in a maroon velvet box.' },
  { tab: 'Gift boxes', img: 'ds-gift-coin-box', name: 'Lakshmi coin gift box', karat: '24K · 999', note: 'One coin in a round silk-lined box, ready for Diwali or a housewarming.' },
  { tab: 'Gift boxes', img: 'ds-gift-wood-set', name: 'Bar & coin wooden box', karat: '24K · 999.9', note: 'A small bar and a lotus coin side by side in a rosewood box.' },
  { tab: 'Gift boxes', img: 'ds-gift-pouch-coins', name: 'Coins in a silk potli', karat: '24K · 999', note: 'Small coins in a red brocade pouch for weddings and naming days.' },
];
const SILVER_ITEMS: Item[] = [
  { tab: 'Bars & coins', img: 'ds-sv-bar', name: 'Minted silver bar', karat: 'Silver · 999', note: 'A flat minted bar with a lotus and a plain purity stamp.' },
  { tab: 'Bars & coins', img: 'ds-sv-brick', name: 'Cast silver brick', karat: 'Silver · 999', note: 'A thick poured brick, the way silver is kept as savings.' },
  { tab: 'Bars & coins', img: 'ds-sv-coin-lakshmi', name: 'Silver Lakshmi coin', karat: 'Silver · 999', note: 'Lakshmi on a lotus with elephants; a common Dhanteras gift.' },
  { tab: 'Bars & coins', img: 'ds-sv-coin-stack', name: 'Silver lotus coins', karat: 'Silver · 999', note: 'Plain-edged coins with a lotus and floral border.' },
  { tab: 'Pooja items', img: 'ds-sv-diya', name: 'Silver lotus diya', karat: 'Silver · 925 / 999', note: 'A diya with a lotus-petal bowl on an engraved stand.' },
  { tab: 'Pooja items', img: 'ds-sv-kalash', name: 'Silver kalash', karat: 'Silver · 925 / 999', note: 'Engraved kalash with silver mango leaves and coconut.' },
  { tab: 'Pooja items', img: 'ds-sv-pooja-plate', name: 'Pooja thali set', karat: 'Silver · 925 / 999', note: 'Engraved plate with a diya, kumkum bowl and bell.' },
  { tab: 'Pooja items', img: 'ds-sv-panchapatra', name: 'Panchapatra & bell', karat: 'Silver · 925 / 999', note: 'Water tumbler, uddharini spoon and a Nandi bell.' },
  { tab: 'Anklets', img: 'ds-sv-pattilu-ghungroo', name: 'Ghungroo pattilu', karat: 'Silver · 925', note: 'Flexible chain anklets with small bells all round.' },
  { tab: 'Anklets', img: 'ds-sv-pattilu-flower', name: 'Flower pattilu', karat: 'Silver · 925', note: 'Linked flowers, each with a small drop below.' },
  { tab: 'Anklets', img: 'ds-sv-pattilu-heavy', name: 'Bridal pattilu', karat: 'Silver · 925', note: 'A broad engraved band with a fringe of bells.' },
  { tab: 'Anklets', img: 'ds-sv-pattilu-bead', name: 'Bead chain anklets', karat: 'Silver · 925', note: 'A fine chain with silver beads and a small heart charm.' },
  { tab: 'Anklets', img: 'ds-sv19-peacock-pattilu', name: 'Peacock pattilu', karat: 'Silver · 925', note: 'Linked silver peacocks with small enamel eyes and a bell under each.' },
  { tab: 'Anklets', img: 'ds-sv19-mesh-pattilu', name: 'Mesh pattilu', karat: 'Silver · 925', note: 'A wide woven silver mesh band with a scalloped edge of silver balls.' },
  { tab: 'Kada & bracelets', img: 'ds-sv-kada-plain', name: 'Plain silver kada', karat: 'Silver · 925', note: 'A heavy, rounded kada for daily wear.' },
  { tab: 'Kada & bracelets', img: 'ds-sv-kada-twist', name: 'Twisted silver kada', karat: 'Silver · 925', note: 'Two rope strands twisted into one kada.' },
  { tab: 'Kada & bracelets', img: 'ds-sv-kada-oxidised', name: 'Oxidised elephant cuff', karat: 'Silver · 925, oxidised', note: 'Elephants and lotus in dark and bright silver, open at the back.' },
  { tab: 'Kada & bracelets', img: 'ds-sv-baby-bangles', name: 'Baby bangles with bells', karat: 'Silver · 925', note: 'Small kadiyalu with ghungroo and a black bead, for a naming day.' },
  { tab: 'Gifts', img: 'ds-sv-gift-ganesha', name: 'Silver Ganesha idol', karat: 'Silver · 925 / 999', note: 'Ganesha seated on a lotus, a housewarming favourite.' },
  { tab: 'Gifts', img: 'ds-sv-gift-glass-set', name: 'Tumblers & bowl set', karat: 'Silver · 925', note: 'Two engraved tumblers and a small bowl, a return-gift set.' },
  { tab: 'Gifts', img: 'ds-sv-gift-kumkum', name: 'Peacock kumkum box', karat: 'Silver · 925', note: 'Kumkum and haldi box shaped like a peacock.' },
  { tab: 'Gifts', img: 'ds-sv-gift-tray', name: 'Engraved serving tray', karat: 'Silver · 925', note: 'A paisley-bordered tray with a small dry-fruit bowl.' },
];
const CATS: { id: Cat; label: string; tabs: string[]; items: Item[]; kicker: string; h: [string, string]; lead: string; fine: string }[] = [
  { id: 'gold', label: 'Gold jewellery', tabs: GOLD_STYLES, items: GOLD, kicker: 'Gold jewellery · Bhavani Gold, Jenda Street', h: ['Thirty years of trust,', 'designs for today.'],
    lead: 'Pick a look first, then the piece: rare collections, new modern, party wear, daily wear, antique and old authentic. Tap any design to see it bigger and ask the price on WhatsApp.',
    fine: 'Design pictures, shown for ideas. Each piece is made to order by our goldsmiths; weight and price are confirmed before anything is made.' },
  { id: 'bullion', label: 'Gold bars & coins', tabs: ['Bars', 'Coins', 'Gift boxes'], items: BULLION_ITEMS, kicker: 'Gold bars & coins · 24K', h: ['Biscuits, coins', 'and gift boxes.'],
    lead: 'We sell 24K 999 biscuits of 100 g and 50 g, and small coins. Coin designs and gift packing below are ideas we can make or source on order; ask us on WhatsApp.',
    fine: 'Pictures are illustrations, not our stock. Ask us for today’s rate and which coin designs are available.' },
  { id: 'silver', label: 'Silver', tabs: ['Bars & coins', 'Pooja items', 'Anklets', 'Kada & bracelets', 'Gifts'], items: SILVER_ITEMS, kicker: 'Silver · on order', h: ['Silver bars, pooja items,', 'pattilu and gifts.'],
    lead: 'Silver designs we can make or source on order. Like one? Ask us on WhatsApp.',
    fine: 'Design pictures, shown for ideas; we can make or source these on order — ask us on WhatsApp. Ask us for today’s rate.' },
];

type GoldStyle = 'Rare collections' | 'New modern' | 'Party wear' | 'Daily wear' | 'Antique' | 'Old authentic';
const GOLD_STYLES: GoldStyle[] = ['Rare collections', 'New modern', 'Party wear', 'Daily wear', 'Antique', 'Old authentic'];
/** Which look each gold design belongs to. */
const STYLE_OF: Record<string, GoldStyle> = {
  'ds-pw20-pear-drop-ear': 'Party wear',
  'ds-pw20-ruby-cluster-ring': 'Party wear',
  'ds-pw20-pearl-bow-pendant': 'Party wear',
  'ds-rc20-diamond-fringe-ear': 'Rare collections',
  'ds-rc20-geo-antique-kada': 'Rare collections',
  'ds-nm20-ball-chain-bracelet': 'New modern',
  'ds-nm20-open-circle-hoops': 'New modern',
  'ds-dw20-stud-trio': 'Daily wear',
  'ds-dw20-coin-chain': 'Daily wear',
  'ds-rc20-polki-cascade-pendant': 'Rare collections',
  'ds-rc20-serpent-cuff-bracelet': 'Rare collections',
  'ds-rc20-antique-coin-collar': 'Rare collections',
  'ds-nm20-pearl-chain-choker': 'New modern',
  'ds-nm20-initial-pendant': 'New modern',
  'ds-dw20-slim-kada': 'Daily wear',
  'ds-dw20-heart-chain-bracelet': 'Daily wear',
  'ds-pw19-emerald-drop-ear': 'Party wear',
  'ds-pw19-diamond-bar-bracelet': 'Party wear',
  'ds-pw19-ruby-halo-pendant': 'Party wear',
  'ds-pw19-polki-band-ring': 'Party wear',
  'ds-nm20-layered-bezel-chains': 'New modern',
  'ds-nm20-dome-hoops': 'New modern',
  'ds-nm20-chunky-link-bracelet': 'New modern',
  'ds-nm20-stack-rings': 'New modern',
  'ds-dw20-modern-mangalsutra': 'Daily wear',
  'ds-dw20-flower-studs': 'Daily wear',
  'ds-rc19-geo-polki-collar': 'Rare collections',
  'ds-rc19-antique-baroque-choker': 'Rare collections',
  'ds-rc19-asym-polki-ear': 'Rare collections',
  'ds-rc19-antique-modern-jhumka': 'Rare collections',
  'ds-rc19-sculpt-cuff': 'Rare collections',
  'ds-rc19-antique-lotus-cuff': 'Rare collections',
  'ds-rc19-twist-polki-ring': 'Rare collections',
  'ds-dw19-solitaire-chain': 'Daily wear',
  'ds-dw19-huggie-hoops': 'Daily wear',
  'ds-dw19-thin-bangle-pair': 'Daily wear',
  'ds-pw19-diamond-line-necklace': 'Party wear',
  'ds-nk19-guttapusalu': 'Old authentic',
  'ds-nk19-bottu-mala': 'Old authentic',
  'ds-fx-mango-diamond-haram': 'Old authentic',
  'ds-fx-coin-halo-bell-drop': 'Old authentic',
  'ds-er19-mattalu-jhumka': 'Old authentic',
  'ds-er19-kemp-mango-stud': 'Old authentic',
  'ds-er19-nakshi-bali': 'Old authentic',
  'ds-fx-kasu-twist-kada': 'Old authentic',
  'ds-bg19-kemp-kadiyam': 'Old authentic',
  'ds-rg19-lakshmi-kemp': 'Old authentic',
  'ds-rg19-vanki': 'Old authentic',
  'ds-br-lakshmi-coin': 'Old authentic',
  'ds-vd19-kasu': 'Old authentic',
  'ds-ak19-ghungroo-gold': 'Old authentic',
  'ds-br-rudraksha-men': 'Old authentic',
  'ds-fx-peacock-kasu-haram': 'Antique',
  'ds-nk19-hamsa': 'Antique',
  'ds-fx-peacock-jhumka-chandbali': 'Antique',
  'ds-bg19-nakshi-gajjelu': 'Antique',
  'ds-br19-kemp-cuff': 'Antique',
  'ds-fx-lotus-solitaire-ring': 'Antique',
  'ds-fx-peacock-coin-pendant': 'Antique',
  'ds-fx-chandbali-jhumka-pendant': 'Antique',
  'ds-fx-leaf-bell-pendant': 'Antique',
  'ds-pn19-kemp-gopuram': 'Antique',
  'ds-vd19-kemp-temple': 'Antique',
  'ds-mr19-nakshi-dome': 'Antique',
  'ds-br19-men-nakshi-kada': 'Antique',
  'ds-fx-polki-coin-choker': 'Party wear',
  'ds-nk19-kundan-layered': 'Party wear',
  'ds-fx-leaf-chandbali-necklace': 'Party wear',
  'ds-fx-polki-jhumka-emerald': 'Party wear',
  'ds-fx-diamond-chandbali-pearl': 'Party wear',
  'ds-er19-polki-latkan': 'Party wear',
  'ds-er19-diamond-cluster-drop': 'Party wear',
  'ds-fx-peacock-polki-kada': 'Party wear',
  'ds-bg19-polki-ruby-broad': 'Party wear',
  'ds-fx-mango-diamond-bangle': 'Party wear',
  'ds-fx-peacock-diamond-ring': 'Party wear',
  'ds-rg19-polki-cocktail': 'Party wear',
  'ds-rg19-ruby-emerald-mango': 'Party wear',
  'ds-br19-polki-flower': 'Party wear',
  'ds-br19-pearl-ruby-string': 'Party wear',
  'ds-pn19-polki-pearl': 'Party wear',
  'ds-pn19-mango-ruby-emerald': 'Party wear',
  'ds-pn19-navratna-round': 'Party wear',
  'ds-vd19-polki-emerald': 'Party wear',
  'ds-vd19-peacock-pearl': 'Party wear',
  'ds-mr19-ruby-diamond-band': 'Party wear',
  'ds-mr19-neelam': 'Party wear',
  'ds-bg19-cz-set4': 'New modern',
  'ds-bg19-emerald-screw': 'New modern',
  'ds-rg19-cz-flower-cluster': 'New modern',
  'ds-br19-rose-cz-tennis': 'New modern',
  'ds-br-dubai-filigree': 'New modern',
  'ds-pn19-cz-om': 'New modern',
  'ds-fx-lotus-halo-pendant': 'New modern',
  'ds-lm19-butterfly-rose': 'New modern',
  'ds-lm19-infinity-stack': 'New modern',
  'ds-lm19-leaf-climber': 'New modern',
  'ds-br-cuban-men': 'New modern',
  'ds-br-om-box-men': 'New modern',
  'ds-mr19-onyx-signet': 'New modern',
  'ds-fx-halo-beaded-ring': 'New modern',
  'ds-vd19-light-nakshi': 'Daily wear',
  'ds-br-pearl-heart': 'Daily wear',
  'ds-br-ruby-flower': 'Daily wear',
  'ds-ak19-pearl-drop-gold': 'Daily wear',
  'ds-ak19-flower-link-gold': 'Daily wear',
  'ds-lm19-evil-eye-charm': 'Daily wear',
  'ds-lm19-geometric-office': 'Daily wear',
  'ds-br-nawabi-rope-men': 'Daily wear',
};
/** Piece filter names that differ from the card's tab. */
const PIECE_OF: Record<string, string> = {
  'ds-br-cuban-men': 'Men',
  'ds-br-om-box-men': 'Men',
  'ds-br-nawabi-rope-men': 'Men',
  'ds-br-rudraksha-men': 'Men',
  'ds-br19-men-nakshi-kada': 'Men',
  'ds-lm19-butterfly-rose': 'Pendants',
  'ds-lm19-geometric-office': 'Pendants',
  'ds-lm19-evil-eye-charm': 'Bracelets',
  'ds-lm19-infinity-stack': 'Rings',
  'ds-lm19-leaf-climber': 'Earrings',
};
const PIECE_ORDER = ['Necklaces', 'Earrings', 'Bangles', 'Bracelets', 'Rings', 'Pendants', 'Anklets', 'Vaddanam', 'Men'];
const pieceOf = (x: Item) => PIECE_OF[x.img] ?? (x.tab === "Men's rings" ? 'Men' : x.tab);

function Collections() {
  const [cat, setCat] = useState<Cat>('gold');
  const c = CATS.find((x) => x.id === cat)!;
  const [tabs, setTabs] = useState<Record<Cat, string>>({ gold: 'Rare collections', bullion: 'Bars', silver: 'Bars & coins' });
  const [piece, setPiece] = useState('All');
  const isGold = cat === 'gold';
  const styles = GOLD_STYLES.filter((st) => GOLD.some((x) => STYLE_OF[x.img] === st));
  const tab = isGold && !styles.includes(tabs.gold as GoldStyle) ? styles[0] : tabs[cat];
  const inStyle = isGold ? c.items.filter((x) => STYLE_OF[x.img] === tab) : [];
  const pieces = isGold ? PIECE_ORDER.filter((pc) => inStyle.some((x) => pieceOf(x) === pc)) : [];
  const pc = pieces.includes(piece) ? piece : 'All';
  const list = isGold ? inStyle.filter((x) => pc === 'All' || pieceOf(x) === pc) : c.items.filter((x) => x.tab === tab);
  return (
    <section className="styles-sec collections" id="collections">
      <span id="gold-jewellery" className="anchor" />
      <div className="cat-switch" role="tablist" aria-label="Category" data-reveal>
        {CATS.map((x) => <button key={x.id} role="tab" aria-selected={cat === x.id} className={cat === x.id ? 'on' : ''} onClick={() => setCat(x.id)}>{x.label}<small>{x.items.length}</small></button>)}
      </div>
      <div className="sec-head row-head">
        <div><p className="kicker gold">{c.kicker}</p><h2 className="h2">{c.h[0]}<br /><em>{c.h[1]}</em></h2></div>
        <p className="lead">{c.lead}</p>
      </div>
      <div className="tabs dark scroll-tabs">{(isGold ? styles : c.tabs).map((t) => <button key={t} className={tab === t ? 'on' : ''} onClick={() => { setTabs({ ...tabs, [cat]: t }); setPiece('All'); }}>{t}</button>)}</div>
      {isGold && pieces.length > 1 && (
        <div className="piece-chips scroll-tabs" role="group" aria-label="Filter by piece">{['All', ...pieces].map((t) => <button key={t} className={pc === t ? 'on' : ''} onClick={() => setPiece(t)}>{t}</button>)}</div>
      )}
      <div className="style-grid fx-grid">
        {list.map((x) => {
          const mask = x.tall ? undefined : `photos/cut-${x.img}.png`;
          const canEdit = !!DESIGN_MAP[x.img];
          return (
            <article key={cat + x.img} className="style-card in">
              <button className={`style-img zoomable${x.tall ? ' tall' : ''}`} onClick={() => openView({ id: x.img, name: x.name, karat: x.karat, note: x.note, mask, noEdit: !canEdit })} aria-label={`See ${x.name} bigger`}><img src={photo(x.img)} alt={`${x.name}, ${x.karat}`} loading="lazy" /></button>
              <p className="mono">{x.karat}</p>
              <h3>{x.name}</h3>
              <p>{x.note}</p>
              <div className="style-cta"><a className="ul" href={askPrice(x.img, x.name, x.karat)} data-lead={`Price: ${x.name}`} target="_blank" rel="noreferrer">{cat === 'gold' ? 'Ask price' : 'Ask today’s rate'}</a></div>
            </article>
          );
        })}
      </div>
      <p className="small fine-note">{c.fine}</p>
      {cat === 'silver' && (
        <div className="counter-strip silver-counter">
          <p className="kicker gold">From our counter · silver</p>
          <div className="cs-row">
            {([['sv-counter-granules', 'Live counter · pure silver granules'], ['sv-counter-granules-tray', 'Live counter · silver granules by weight'], ['sv-counter-coin-set', 'Silver coins · Lakshmi, Ganesha & more'], ['sv-counter-lakshmi-pair', 'Lakshmi–Ganesha silver coins'], ['sv-counter-ganesha-coin', 'Ganesha silver coin'], ['sv-counter-om-coin', 'Om silver coin']] as const).map(([id, cap]) => (
              <figure key={id}><img src={photo(id)} alt={cap} loading="lazy" /><figcaption>{cap}</figcaption></figure>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/** Column spans so the gallery grid never ends with an empty hole (4 columns on desktop, 2 on phones). */
function gallerySpan(n: number, i: number): React.CSSProperties {
  const big = n >= 6;
  const fill = (cols: number, cells: number) => { const miss = (cols - (cells % cols)) % cols; return (k: number) => (miss && k >= n - miss ? 2 : 1); };
  const f4 = fill(4, n + (big ? 3 : 0)), f2 = fill(2, n + (big ? 1 : 0));
  const c4 = big && i === 0 ? 2 : f4(i), c2 = big && i === 0 ? 2 : f2(i);
  return { ['--c4' as string]: c4, ['--c2' as string]: c2 } as React.CSSProperties;
}

/** One viewer for every jewellery picture: fits the screen, with Ask price. */
function ItemViewer() {
  const [v, setV] = useState<ViewItem | null>(null);
  useEffect(() => {
    const on = (e: Event) => setV((e as CustomEvent<ViewItem>).detail);
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setV(null); };
    addEventListener('bhavani:view', on); addEventListener('keydown', k);
    return () => { removeEventListener('bhavani:view', on); removeEventListener('keydown', k); };
  }, []);
  useEffect(() => { document.documentElement.classList.toggle('lb-open', !!v); }, [v]);
  if (!v) return null;
  return (
    <div className="lightbox" onClick={() => setV(null)} data-lenis-prevent>
      <div className="lb" onClick={(e) => e.stopPropagation()}>
        <img src={photo(v.id)} alt={v.name} />
        <div className="lb-side">
          {v.karat && <p className="mono gold">{v.karat}</p>}
          <h3>{v.name}</h3>
          {v.note && <p className="small">{v.note}</p>}
          <p className="small">Design code {designCode(v.id)}. Grams and price depend on the size and stones you choose; we confirm both on WhatsApp before anything is made.</p>
          <a className="pill gold" href={askPrice(v.id, v.name, v.karat)} data-lead={`Price: ${v.name}`} target="_blank" rel="noreferrer"><Icon name="wa" /> Ask price on WhatsApp</a>
          <div className="lb-nav"><button onClick={() => setV(null)} aria-label="Close"><Icon name="x" /></button></div>
        </div>
      </div>
    </div>
  );
}

function Story() {
  const chapters: [string, string, string][] = [
    ['The beginning', 'A jewellery workshop', 'Under one roof: we made jewellery, weighed it and sold it. DD balls, ready-made seelalu and pusalu, chain machines and more.'],
    ['Over the years', 'A name for every item', 'Rings, chains, necklaces, harams, bracelets and new-age designs. Whenever new technology came to the market, we tried it.'],
    ['The last 5 years', 'Into gold bullion', '24K pure 999 gold biscuits of 100 g and 50 g, and small coins, for customers, goldsmiths and karigars.'],
    ['Today', 'Bhavani Gold', 'Bullion at the counter, and jewellery still made to your own design, now with a 3D designer on this page.'],
  ];
  return (
    <section className="story" id="story">
      <div className="sec-head row-head" data-reveal>
        <div><p className="kicker gold">04 — Our story</p><h2 className="h2">A lifetime<br /><em>in gold.</em></h2></div>
        <p className="lead">Thirty years of making, weighing and selling gold. The tools changed; the work didn’t.</p>
      </div>
      <ol className="timeline">
        {chapters.map(([when, title, text]) => (
          <li key={title} data-reveal><span className="mono">{when}</span><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ol>
      <a className="pill ghost" href="#journal-our-story">Read the full story <Icon name="arrow" /></a>
    </section>
  );
}

function PostBody({ p }: { p: Post }) {
  const out: React.ReactNode[] = []; let list: string[] = [];
  const flush = (k: number) => { if (list.length) { out.push(<ul key={'l' + k}>{list.map((x) => <li key={x}>{x}</li>)}</ul>); list = []; } };
  p.body.forEach((para, k) => {
    if (para.startsWith('- ')) { list.push(para.slice(2)); return; }
    flush(k);
    if (para.startsWith('## ')) out.push(<h4 key={k}>{para.slice(3)}</h4>);
    else if (para.startsWith('> ')) out.push(<blockquote key={k}>{para.slice(2)}</blockquote>);
    else if (para.startsWith('! ')) out.push(<div key={k} className="reader-promise">{para.slice(2).split(' · ').map((x) => <span key={x}><Icon name="check" size={16} />{x}</span>)}</div>);
    else out.push(<p key={k} className={k === 0 ? 'lede' : undefined}>{para}</p>);
  });
  flush(p.body.length);
  return <>{out}</>;
}

function Journal() {
  const [open, setOpen] = useState<Post | null>(null);
  useEffect(() => {
    const fromHash = () => { const m = location.hash.match(/^#journal-(.+)$/); setOpen(m ? POSTS.find((p) => p.slug === m[1]) ?? null : null); };
    fromHash(); addEventListener('hashchange', fromHash);
    // links to #journal-… open the post instead of scrolling
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#journal-"]') as HTMLAnchorElement | null;
      if (!a) return; e.preventDefault(); e.stopImmediatePropagation();
      const p = POSTS.find((x) => '#journal-' + x.slug === a.hash); if (p) { setOpen(p); try { history.replaceState(null, '', a.hash); } catch { /* sandboxed */ } }
    };
    document.addEventListener('click', onClick, true);
    return () => { removeEventListener('hashchange', fromHash); document.removeEventListener('click', onClick, true); };
  }, []);
  const close = () => { setOpen(null); try { history.replaceState(null, '', '#journal'); } catch { /* sandboxed */ } };
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => e.key === 'Escape' && close(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [open]);
  return (
    <section className="journal" id="journal">
      <div className="sec-head row-head" data-reveal>
        <div><p className="kicker">06 — Journal</p><h2 className="h2 dark">Notes from<br /><em>the counter.</em></h2></div>
        <p className="lead dark">Stories of family gold, and honest guides to buying pure gold and having jewellery made. Written at our counter, not by a marketing team.</p>
      </div>
      <div className="posts">
        {POSTS.map((p, k) => {
          const quote = k === 0 ? p.body.find((x) => x.startsWith('> '))?.slice(2) : undefined;
          return (
            <a key={p.slug} className={'post' + (k === 0 ? ' feature' : '') + (k > 0 && k > POSTS.length - 1 - ((POSTS.length - 1) % 3) ? ' wide' : '')} href={'#journal-' + p.slug} data-reveal>
              <div className="post-img"><img src={photo(p.photo)} alt="" loading="lazy" />{quote && <blockquote>“{quote}”</blockquote>}</div>
              <div className="post-txt">
                <p className="mono">{p.kicker} · {p.minutes} min read</p>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <span className="ul">{k === 0 ? 'Read our story →' : 'Read →'}</span>
              </div>
            </a>
          );
        })}
      </div>
      {open && createPortal(
        <div className="lightbox reader-wrap" onClick={close} data-lenis-prevent>
          <article className="reader" onClick={(e) => e.stopPropagation()}>
            <button className="pill-icon reader-x" aria-label="Close" onClick={close}><Icon name="x" /></button>
            <img src={photo(open.photo)} alt="" />
            <p className="mono gold">{open.kicker} · {open.minutes} min read</p>
            <h2>{open.title}</h2>
            <PostBody p={open} />
            <div className="reader-cta">
              <a className="pill gold" href={wa(`Hello Bhavani Gold, I read "${open.title}" on your website.`)} target="_blank" rel="noreferrer"><Icon name="wa" /> Ask us on WhatsApp</a>
              <div className="reader-more">{POSTS.filter((x) => x.slug !== open.slug).map((x) => <a key={x.slug} href={'#journal-' + x.slug}>{x.title}</a>)}</div>
            </div>
          </article>
        </div>, document.body)}
    </section>
  );
}

function Why() {
  const items: [string, string, string][] = [
    ['30 years in gold', 'We began as a jewellery workshop. Making, weighing and selling gold has been our daily work ever since.', 'real-bars'],
    ['Your design, your way', 'Show us a photo, a family piece or a 3D design. We make what you actually want.', 'p124'],
    ['Price before we start', 'You see the weight estimate first. We confirm rate, making and stone charges before anything is made.', 'p109'],
    ['Traditional craft', 'Mango harams, kasu malas, jhumkas and temple work by experienced goldsmiths.', 'p100'],
    ['A real person replies', 'Every message goes to us directly on WhatsApp.', 'p105'],
  ];
  const [i, setI] = useState(0);
  return (
    <section className="why" id="why">
      <div className="why-grid">
        <div>
          <p className="kicker" data-reveal>05 — Why Bhavani</p>
          <ul className="reasons">
            {items.map(([t, d], k) => (
              <li key={t} className={k === i ? 'on' : ''} onPointerEnter={() => setI(k)} onClick={() => setI(k)} data-reveal>
                <span className="num">0{k + 1}</span><div><h3>{t}</h3><p>{d}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <div className="why-frame" data-reveal>
          {items.map(([t, , img], k) => <img key={t} src={photo(img)} alt="" className={k === i ? 'on' : ''} loading="lazy" />)}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps: [string, string][] = [
    ['Design or choose', 'Design in 3D above, share a photo, or pick from our work.'],
    ['Send on WhatsApp', 'One tap sends your design and notes to us.'],
    ['Get the exact price', 'We reply with weight, today’s rate, making and stone charges.'],
    ['We make it', 'Confirm, and our goldsmiths start. Collect it on Jenda Street.'],
  ];
  return (
    <section className="process">
      <div className="sec-head" data-reveal><p className="kicker gold">How it works</p><h2 className="h2">From idea<br /><em>to gold.</em></h2></div>
      <ol className="steps">{steps.map(([t, d], k) => <li key={t} data-reveal><span>{String(k + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
    </section>
  );
}

function Cta() {
  return (
    <section className="cta">
      <div className="cta-media"><img src={photo('p124')} alt="" /></div>
      <div className="cta-copy">
        <p className="kicker gold">Your design. Our goldsmiths.</p>
        <h2 className="h2">Let’s make<br /><em>something golden.</em></h2>
        <div className="hero-cta">
          <a className="pill gold big" href={wa('Hello Bhavani Gold, I would like to order jewellery.')} target="_blank" rel="noreferrer"><Icon name="wa" /> Chat on WhatsApp</a>
          <a className="pill ghost big" href="#design">Design in 3D</a>
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <footer className="foot" id="visit">
      <div className="foot-grid">
        <div><a href="#top" className="logo big">BHAVANI<small>Gold · Vijayawada</small></a><p>24K gold bullion &amp; custom jewellery.</p></div>
        <div><p className="mono">Visit</p><p>{SITE.address}<br /><span className="small">{SITE.landmark}</span></p><a className="ul" href={SITE.mapsUrl} target="_blank" rel="noreferrer">Open in Google Maps ↗</a></div>
        <div><p className="mono">Talk to us</p><p>WhatsApp / call<br /><a className="gold" href={wa('Hello Bhavani Gold!')} target="_blank" rel="noreferrer"><b>{SITE.whatsappDisplay}</b></a></p>
          <p>Email<br /><a className="ul" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          {SITE.instagram && <p>Instagram<br /><a className="ul" href={`https://instagram.com/${SITE.instagram}`} target="_blank" rel="noreferrer">@{SITE.instagram}</a></p>}
          {SITE.hours && <p className="small">Hours: {SITE.hours}</p>}</div>
      </div>
      <p className="fine">3D weights are estimates from the model; the final weight and price are confirmed by us before any order. Rates appear here only when we publish them. © {new Date().getFullYear()} {SITE.shopName}.</p>
    </footer>
  );
}

export default function Landing() {
  const root = useRef<HTMLDivElement>(null);
  useMotion(root);
  // hide the floating WhatsApp button while the 3D studio fills the phone screen
  useEffect(() => {
    const el = document.getElementById('design'); if (!el) return;
    const io = new IntersectionObserver(([e]) => document.body.classList.toggle('in-studio', e.isIntersecting), { rootMargin: '-20% 0px -20% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="site" ref={root}>
      <div className="intro" aria-hidden><div className="door-l" /><div className="door-r" /><div className="intro-logo">BHAVANI<small>Gold · Vijayawada</small></div></div>
      <div className="cursor" aria-hidden />
      <div className="mobile-menu" onClick={() => document.documentElement.classList.remove('menu-open')}>
        <a href="#design">Design in 3D</a><a href="#gold">24K gold</a><a href="#creations">Our work</a><a href="#collections">Collections</a><a href="#styles">New styles</a><a href="#story">Our story</a><a href="#journal">Journal</a><a href="#visit">Visit</a>
        <a className="pill gold big" href={wa('Hello Bhavani Gold!')} target="_blank" rel="noreferrer"><Icon name="wa" /> WhatsApp us</a>
      </div>
      <Header />
      <Hero />
      <Marquee />
      <Statement />
      <DesignSection />
      <Gold />
      <Creations />
      <Styles />
      <Collections />
      <ItemViewer />
      <Story />
      <Why />
      <Process />
      <Journal />
      <Cta />
      <Visit />
      <LeadCapture />
      <a className="wa-float" id="wa-float" href={wa('Hello Bhavani Gold!')} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Icon name="wa" size={26} /></a>
    </div>
  );
}
