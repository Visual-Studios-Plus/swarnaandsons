"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

/* ---- small silver motifs ---- */
function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} transform={`rotate(${i * 30} 32 32)`} d="M32 10 C 36 20 36 26 32 34 C 28 26 28 20 32 10 Z" />
      ))}
      <circle cx="32" cy="32" r="5" />
    </svg>
  );
}
function Mandala({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      <circle cx="60" cy="60" r="52" strokeOpacity=".4" />
      <circle cx="60" cy="60" r="40" strokeDasharray="1 4" />
      {Array.from({ length: 24 }).map((_, i) => (
        <path key={i} transform={`rotate(${i * 15} 60 60)`} d="M60 14 C 64 26 64 34 60 44 C 56 34 56 26 60 14 Z" />
      ))}
      <circle cx="60" cy="60" r="18" />
      <circle cx="60" cy="60" r="7" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ---- data (per brand guide) ---- */
const NAV: [string, string][] = [
  ["Our Story", "#craftsman"],
  ["Collections", "#collections"],
  ["Commissions", "#contact"],
  ["Journal", "#signature"],
  ["Visit", "#showrooms"],
  ["Enquire", "#contact"],
];

const HERITAGE = [
  ["1950s", "The workshop opens in Kandy"],
  ["1970s", "Temple caskets & ceremonial work"],
  ["2000s", "A commission for Buckingham Palace"],
  ["Today", "Kandy & Colombo, patrons worldwide"],
];
const COLLECTIONS = [
  ["Sacred", "/work/ig/i09.jpg"],
  ["Ceremonial", "/work/ig/i11.jpg"],
  ["Awards", "/work/ig/i05.jpg"],
  ["Tableware", "/work/ig/i06.jpg"],
  ["Home", "/work/ig/i10.jpg"],
];
const MAKING = [
  ["I", "Design", "A pencil sketch shaped around your intent", "1 week"],
  ["II", "Raising", "Sheet metal beaten and hammered into form", "2 weeks"],
  ["III", "Chasing", "Each motif carved and engraved by hand", "3–4 weeks"],
  ["IV", "Finishing", "Gilding, polish, hallmark and engraving", "1 week"],
];
const TRUSTED = ["Royal households", "Sacred temples", "Ministries", "Grand hotels"];
const SHOWROOMS = [
  ["I", "Kandy", "Queens Hotel Building", "Mon–Sat · 9–6"],
  ["II", "Colombo", "Main showroom", "Mon–Sat · 10–7"],
  ["III", "Online", "Video consultation", "Worldwide shipping"],
];

/* framed section wrapper — silver vine borders left & right */
function Framed({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative overflow-hidden py-24 md:py-28 ${className}`}>
      <img src="/brand/frame-sides.jpg" alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-fill opacity-90" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-noir/30 via-noir/85 to-noir/30" />
      <div className="zoom-rise rail relative mx-auto max-w-[640px] text-center">{children}</div>
    </section>
  );
}
function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="reveal kicker text-gold">◆ {children}</p>;
}

export default function Home() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal, .img-reveal, .zoom-rise").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* hero parallax */
  useEffect(() => {
    const imgs = Array.from(document.querySelectorAll<HTMLElement>(".hero-art"));
    if (!imgs.length) return;
    let raf = 0;
    const update = () => {
      const y = window.scrollY;
      const max = window.innerHeight * 0.3;
      const t = Math.min(y * 0.3, max);
      // translate only — no scaling; revealed area is black and blends with the section
      imgs.forEach((img) => { img.style.transform = `translate3d(0, ${t.toFixed(1)}px, 0)`; });
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="relative bg-noir text-silver">
      {/* ===================== NAV ===================== */}
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <div className="relative mx-auto flex max-w-[1180px] items-center justify-between overflow-hidden rounded-full border border-silver/20 bg-noir/60 px-6 py-3 shadow-[0_8px_30px_rgba(0,0,0,.5)] backdrop-blur-md md:px-10">
          {/* faint engraving texture */}
          <img src="/brand/frame-sides.jpg" alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-noir/50 via-noir/90 to-noir/50" />

          <nav className="relative hidden flex-1 gap-6 text-[10px] uppercase tracking-[0.22em] text-silver-2 md:flex">
            {NAV.slice(0, 3).map(([label, href]) => (
              <a key={label} href={href} className="transition-colors hover:text-ivory">{label}</a>
            ))}
          </nav>
          <a href="#top" className="relative flex-1 text-center">
            <span className="display text-base tracking-[0.32em] text-ivory md:text-lg">SWARNA &amp; SONS</span>
          </a>
          <nav className="relative hidden flex-1 items-center justify-end gap-6 text-[10px] uppercase tracking-[0.22em] text-silver-2 md:flex">
            {NAV.slice(3).map(([label, href]) => (
              <a key={label} href={href} className="transition-colors hover:text-ivory">{label}</a>
            ))}
          </nav>
          {/* mobile wordmark only (links collapse) */}
          <a href="#contact" className="relative text-[10px] uppercase tracking-[0.2em] text-gold md:hidden">Enquire</a>
        </div>
      </header>

      {/* ===================== 01 · HERO ===================== */}
      <section id="top" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-noir">
        <img src="/brand/hero-art.webp" alt="" aria-hidden className="hero-art absolute inset-0 hidden h-full w-full object-cover will-change-transform md:block" />
        <img src="/brand/hero-art-mobile.webp" alt="" aria-hidden className="hero-art absolute inset-0 h-full w-full object-cover will-change-transform md:hidden" />
        <div className="relative z-10 px-6 text-center">
          <h1 className="reveal display leading-[0.92] text-ivory">
            <span className="block text-[15vw] md:text-[8.5vw]">SWARNA</span>
            <span className="block text-[11vw] md:text-[6vw]">&amp; SONS</span>
          </h1>
          <div className="reveal mt-12 flex flex-wrap items-center justify-center gap-4">
            <a href="#collections" className="btn-line rounded-full px-9 py-4 text-[11px] uppercase tracking-[0.2em]">Explore collections</a>
            <a href="#contact" className="btn-line rounded-full px-9 py-4 text-[11px] uppercase tracking-[0.2em]">Begin a commission</a>
          </div>
        </div>
      </section>

      {/* ===================== 02 · THE CRAFTSMAN ===================== */}
      <Framed id="craftsman">
        <Eyebrow>The master craftsman</Eyebrow>
        <h2 className="reveal display mt-5 text-3xl text-ivory md:text-5xl">
          Hands that <span className="accent-i lowercase text-silver">honour tradition</span>
        </h2>
        <div className="reveal mx-auto mt-10 w-48 overflow-hidden rounded-sm border border-ivory/15 md:w-56">
          <img src="/work/ig/i09.jpg" alt="The master craftsman's work" className="aspect-[3/4] w-full object-cover grayscale" />
        </div>
        <div className="reveal mx-auto my-7 flex w-fit items-center"><Lotus className="h-6 w-6 text-gold" /></div>
        <p className="reveal mx-auto max-w-lg leading-relaxed text-silver">
          Trained at his father&apos;s bench in Kandy, our master has spent a lifetime raising, chasing
          and engraving metal by hand — for temples, heads of state and families across the world.
        </p>
        <p className="reveal accent-i mt-6 text-lg text-silver-2">“The metal remembers every strike of the hammer.”</p>
        <a href="#craftsman" className="reveal btn-line mt-9 inline-block px-8 py-3.5 text-[11px] uppercase tracking-[0.2em]">Read our story</a>
      </Framed>

      {/* ===================== 03 · HERITAGE ===================== */}
      <Framed id="heritage">
        <div className="reveal mx-auto flex w-fit"><Mandala className="h-16 w-16 text-silver/70" /></div>
        <Eyebrow>Since the 1950s</Eyebrow>
        <h2 className="reveal display mt-4 text-3xl text-ivory md:text-5xl">
          A legacy <span className="accent-i lowercase text-silver">in silver</span>
        </h2>
        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 text-left sm:grid-cols-4">
          {HERITAGE.map(([y, t], i) => (
            <div key={y} className="reveal border-t border-ivory/20 pt-4" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="display text-lg text-gold">{y}</div>
              <p className="mt-2 text-sm text-silver-2">{t}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-12 flex flex-wrap justify-center gap-x-10 gap-y-2 kicker text-silver-2">
          <span>70+ years</span><span>·</span><span>100% handmade</span><span>·</span><span>3 generations</span>
        </div>
      </Framed>

      {/* ===================== 04 · COLLECTIONS ===================== */}
      <Framed id="collections">
        <div className="reveal mx-auto flex w-fit"><Lotus className="h-8 w-8 text-gold" /></div>
        <h2 className="reveal display mt-4 text-3xl text-ivory md:text-5xl">
          Our <span className="accent-i lowercase text-silver">collections</span>
        </h2>
        <p className="reveal accent-i mt-3 text-lg text-silver-2">Each piece shaped by hand, each one a story.</p>
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-5">
          {COLLECTIONS.map(([name, img], i) => (
            <a key={name} href="#contact" className="reveal group" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="arched img-reveal relative aspect-[3/4] border border-ivory/15 bg-black">
                <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/70 to-transparent" />
              </div>
              <div className="kicker mt-3 text-silver transition-colors group-hover:text-gold">{name}</div>
            </a>
          ))}
        </div>
        <a href="#contact" className="reveal btn-line mt-12 inline-block px-8 py-3.5 text-[11px] uppercase tracking-[0.2em]">View all pieces</a>
      </Framed>

      {/* ===================== 05 · THE MAKING ===================== */}
      <Framed id="making">
        <Eyebrow>From sketch to heirloom</Eyebrow>
        <h2 className="reveal display mt-4 text-3xl text-ivory md:text-5xl">
          The art <span className="accent-i lowercase text-silver">of the hand</span>
        </h2>
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {MAKING.map(([n, t, d, w], i) => (
            <div key={n} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="mx-auto flex w-fit"><Mandala className="h-12 w-12 text-silver/60" /></div>
              <div className="display mt-4 text-sm text-gold">{n} · {t}</div>
              <p className="mt-2 text-xs leading-relaxed text-silver-2">{d}</p>
              <p className="accent-i mt-2 text-sm text-silver">{w}</p>
            </div>
          ))}
        </div>
        <a href="#collections" className="reveal btn-line mt-12 inline-block px-8 py-3.5 text-[11px] uppercase tracking-[0.2em]">Watch the workshop</a>
      </Framed>

      {/* ===================== 06 · SIGNATURE WORKS ===================== */}
      <Framed id="signature">
        <Eyebrow>Gallery</Eyebrow>
        <h2 className="reveal display mt-4 text-3xl text-ivory md:text-5xl">
          Signature <span className="accent-i lowercase text-silver">works</span>
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          <div className="img-reveal plate col-span-2 row-span-2 aspect-[3/4] md:col-span-2">
            <img src="/work/ig/i08.jpg" alt="Seated Bodhisattva" loading="lazy" />
          </div>
          {["/work/ig/i02.jpg", "/work/ig/i01.jpg", "/work/ig/i12.jpg", "/work/ig/i11.jpg"].map((s) => (
            <div key={s} className="img-reveal plate aspect-square">
              <img src={s} alt="Signature work" loading="lazy" />
            </div>
          ))}
        </div>
        <p className="reveal mt-8 text-sm text-silver-2">Pieces now held in temples, palaces and private collections around the world.</p>
        <a href="#collections" className="reveal btn-line mt-8 inline-block px-8 py-3.5 text-[11px] uppercase tracking-[0.2em]">Full gallery</a>
      </Framed>

      {/* ===================== 07 · COMMISSION ===================== */}
      <Framed id="contact">
        <Eyebrow>Bespoke</Eyebrow>
        <h2 className="reveal display mt-4 text-3xl text-ivory md:text-5xl">Begin a commission</h2>
        <p className="reveal accent-i mt-3 text-lg text-silver-2">Tell us the story — we will shape it in silver.</p>
        <form className="reveal mx-auto mt-12 max-w-md space-y-7 text-left" onSubmit={(e) => e.preventDefault()}>
          <input placeholder="Your name" />
          <input placeholder="Email or WhatsApp" />
          <input placeholder="Occasion — temple · award · gift · wedding" />
          <textarea placeholder="Describe your piece" rows={3} />
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <button className="btn-silver px-8 py-3.5 text-[11px] uppercase tracking-[0.2em]">Send enquiry</button>
            <button className="btn-line px-8 py-3.5 text-[11px] uppercase tracking-[0.2em]">Request brochure</button>
          </div>
        </form>
      </Framed>

      {/* ===================== 08 · TESTIMONIALS ===================== */}
      <Framed>
        <div className="reveal mx-auto flex w-fit"><Lotus className="h-8 w-8 text-gold" /></div>
        <blockquote className="reveal accent-i mx-auto mt-8 max-w-xl text-xl leading-relaxed text-ivory md:text-2xl">
          “A remarkable house with a long history of work produced with the utmost craftsmanship —
          loyal, committed, and of the highest integrity.”
        </blockquote>
        <div className="reveal mt-7">
          <p className="display text-sm text-silver">Michael Samacki</p>
          <p className="kicker mt-1 text-silver-2">Patron · Colombo</p>
        </div>
        <div className="reveal mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 kicker text-silver-2">
          {TRUSTED.map((t, i) => (
            <span key={t} className="flex items-center gap-6">{t}{i < TRUSTED.length - 1 && <span className="text-gold">◆</span>}</span>
          ))}
        </div>
      </Framed>

      {/* ===================== 09 · SHOWROOMS ===================== */}
      <Framed id="showrooms">
        <Eyebrow>Visit us</Eyebrow>
        <h2 className="reveal display mt-4 text-3xl text-ivory md:text-5xl">
          Our <span className="accent-i lowercase text-silver">showrooms</span>
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {SHOWROOMS.map(([n, city, place, hrs], i) => (
            <div key={city} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="display text-2xl text-gold">{n}</div>
              <div className="display mt-3 text-lg text-ivory">{city}</div>
              <p className="mt-2 text-sm text-silver-2">{place}</p>
              <p className="accent-i mt-1 text-sm text-silver">{hrs}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-12 flex flex-wrap justify-center gap-4">
          <a href="#" className="btn-line px-8 py-3.5 text-[11px] uppercase tracking-[0.2em]">Get directions</a>
          <a href="#" className="btn-silver px-8 py-3.5 text-[11px] uppercase tracking-[0.2em]">WhatsApp</a>
        </div>
      </Framed>

      {/* ===================== 10 · FOOTER ===================== */}
      <footer className="relative overflow-hidden">
        <img src="/brand/footer.jpg" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-noir/45" />
        <div className="relative mx-auto max-w-[1100px] px-6 py-24 md:py-28">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-8">
            {/* wordmark */}
            <div>
              <div className="display text-2xl leading-tight text-ivory md:text-3xl">SWARNA<br />&amp; SONS</div>
              <span className="lotus-rule accent-i mt-4 inline-flex text-sm text-gold">Heritage in Every Detail</span>
            </div>
            {/* quick links */}
            <div>
              <h4 className="font-body text-lg text-ivory">Quick Links</h4>
              <ul className="mt-4 space-y-2 text-sm text-silver-2">
                {[["Home", "#top"], ["About Us", "#craftsman"], ["Collections", "#collections"], ["Our Story", "#craftsman"], ["Contact", "#contact"]].map(([l, h]) => (
                  <li key={l}><a href={h} className="transition-colors hover:text-ivory">{l}</a></li>
                ))}
              </ul>
            </div>
            {/* follow us */}
            <div>
              <h4 className="font-body text-lg text-ivory">Follow Us</h4>
              <div className="mt-4 flex gap-3">
                {[
                  { l: "Instagram", d: "M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.1.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.1-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.1-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.1 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Z M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.2-8.4a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z", url: "https://instagram.com/swrsnslk" },
                  { l: "Facebook", d: "M15 8h-2c-.6 0-1 .4-1 1v2h3l-.5 3H12v7H9v-7H7v-3h2V8.5C9 6 10.5 4.5 13 4.5c1.1 0 2 .1 2 .1V8Z", url: "https://facebook.com/swrsns" },
                  { l: "YouTube", d: "M22 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.5A2.5 2.5 0 0 0 2.4 7.3C2 8.8 2 12 2 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8C5.7 19 12 19 12 19s6.3 0 7.8-.5a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12Zm-12 3V9l5 3-5 3Z", url: "#" },
                  { l: "X", d: "M17.5 3h3l-6.6 7.5L21.5 21h-6l-4.7-6.1L5.4 21H2.4l7-8L2.5 3h6.1l4.2 5.6L17.5 3Zm-1 16h1.7L7.6 4.8H5.8L16.5 19Z", url: "#" },
                ].map((s) => (
                  <a key={s.l} href={s.url} target="_blank" rel="noreferrer" aria-label={s.l} className="grid h-9 w-9 place-items-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-gold hover:text-gold">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d={s.d} /></svg>
                  </a>
                ))}
              </div>
            </div>
            {/* newsletter */}
            <div>
              <h4 className="font-body text-lg text-ivory">Newsletter</h4>
              <p className="accent-i mt-3 text-sm text-silver-2">Stay connected with our latest updates.</p>
              <form onSubmit={(e) => e.preventDefault()} className="mt-5 flex items-center gap-2 rounded-full border border-ivory/25 py-1 pl-5 pr-1">
                <input placeholder="Your email address" className="!border-0 !py-1 flex-1 text-sm" />
                <button aria-label="Subscribe" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ivory text-noir transition-colors hover:bg-gold">→</button>
              </form>
            </div>
          </div>

          <div className="mt-16 flex items-center justify-center gap-5 text-gold/60">
            <span className="h-px w-24 bg-ivory/15" />
            <Lotus className="h-5 w-5" />
            <span className="h-px w-24 bg-ivory/15" />
          </div>
          <p className="mt-6 text-center text-sm text-silver-2">© 2026 Swarna &amp; Sons. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
