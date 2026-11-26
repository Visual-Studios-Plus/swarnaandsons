"use client";

import { useEffect } from "react";

/* technical marks */
function Tick({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
function Heart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10Z" />
    </svg>
  );
}

const NAV = ["Catalog", "About", "Showrooms", "Stories", "Contact"];

const BEST = [
  { img: "/work/ig/i08.jpg", name: "Seated Bodhisattva", material: "Gilt brass", price: "$1,250" },
  { img: "/work/ig/i06.jpg", name: "Goblet Set", material: "Silver & gold", price: "$680" },
  { img: "/work/ig/i05.jpg", name: "Engraved Charger", material: "Gold-gilt", price: "$520" },
  { img: "/work/ig/i10.jpg", name: "Mirror Frame", material: "Silver & mirror", price: "$390" },
  { img: "/work/ig/i12.jpg", name: "Mirror Medallion", material: "Silver", price: "$360" },
];

const FEATURES = [
  { t: "Everything is hand made", d: "When it comes to art, no machine beats the human touch. Every piece is 100% handmade in our workshop." },
  { t: "Decades of experience", d: "Over seventy years we have had the privilege of making work for Buckingham Palace and beyond." },
  { t: "The personal touch", d: "Let your gifts and awards stand out with custom engraving and the hallmark of a personal touch." },
  { t: "The extra mile", d: "Need something in a hurry, or unsure what to give? Tell us and we will consult on anything you require." },
];

const SHOWROOMS = [
  { n: "01", t: "Queens Hotel Building", c: "Kandy, Sri Lanka" },
  { n: "02", t: "Main Showroom", c: "Jayampola Street, Colombo" },
  { n: "03", t: "Online Store", c: "Coming soon" },
];

const STORIES = [
  { d: "Jan 2026", t: "Crafting the royal gift", x: "Behind a ceremonial commission, from first drawing to final hallmark." },
  { d: "Feb 2026", t: "Our notable works, and where to find them", x: "A short tour of the temples and collections that hold our pieces." },
];

export default function Home() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal, .img-reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative font-sans text-ink">
      {/* ===================== HEADER ===================== */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
        <div className="rail flex items-center justify-between py-3">
          <nav className="hidden flex-1 gap-6 md:flex">
            {NAV.slice(0, 3).map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="kicker text-ink-2 transition-colors hover:text-rust">{n}</a>
            ))}
          </nav>
          <a href="#top" className="flex flex-1 items-center justify-center">
            <span className="display text-base tracking-[0.12em] md:text-lg">SWARNA &amp; SONS</span>
          </a>
          <div className="hidden flex-1 items-center justify-end gap-5 md:flex">
            {NAV.slice(3).map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="kicker text-ink-2 transition-colors hover:text-rust">{n}</a>
            ))}
            <a href="#contact" className="btn-rust px-4 py-2 text-[11px] uppercase tracking-[0.14em]">Enquire</a>
          </div>
        </div>
      </header>

      {/* ===================== HERO ===================== */}
      <section id="top" className="relative overflow-hidden pt-24">
        <div className="rail relative">
          <div className="flex items-center justify-between">
            <span className="kicker text-rust">◆ Handmade</span>
            <span className="kicker text-rust">Ceylon ◆</span>
          </div>

          <div className="relative mt-4 flex min-h-[64vh] items-center justify-center">
            {/* product */}
            <img
              src="/work/hero-statue.png"
              alt="Seated Bodhisattva — gilt brass"
              className="prod-shadow pointer-events-none absolute top-1/2 left-1/2 z-20 h-[48vh] max-h-[440px] -translate-x-1/2 -translate-y-1/2 object-contain"
            />
            {/* wordmark behind the statue */}
            <h1 className="reveal display relative z-0 text-center text-[17vw] leading-[0.82] text-ink md:text-[12vw]">
              SWARNA
              <br />
              &amp; SONS
            </h1>
          </div>

          <div className="mt-2 flex flex-col items-center gap-6 pb-16 text-center">
            <p className="reveal max-w-xl text-lg text-ink-2 md:text-xl">
              Authentic handicrafts, fine jewellery and gifts — for over seventy years.
            </p>
            <div className="reveal flex flex-wrap items-center justify-center gap-3">
              <a href="#about" className="btn-ink px-7 py-3.5 text-[12px] uppercase tracking-[0.14em]">Find out more</a>
              <a href="#catalog" className="btn-line px-7 py-3.5 text-[12px] uppercase tracking-[0.14em]">Explore the collection</a>
            </div>
          </div>
        </div>
        <div className="hline" />
      </section>

      {/* ===================== WHAT WE DO ===================== */}
      <section id="about" className="rail py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="reveal grid grid-cols-2 gap-5">
            <div className="img-reveal tile overflow-hidden self-start">
              <img src="/work/ig/i05.jpg" alt="Engraved gold charger" className="aspect-square w-full object-cover" />
            </div>
            <div className="img-reveal tile mt-16 overflow-hidden">
              <img src="/work/ig/i04.jpg" alt="Hand-raised silver ewer" className="aspect-[3/4] w-full object-cover" />
            </div>
          </div>
          <div className="reveal">
            <p className="kicker text-rust">◆ Who we are</p>
            <h2 className="display mt-4 text-4xl md:text-5xl">What we do &amp; who we are</h2>
            <p className="mt-6 max-w-lg text-ink-2">
              Let your gifts and awards truly stand out from forgettable generic offerings. A
              hand-made piece of silver, gold or brass carries meaning: a stunningly crafted,
              authentic masterpiece that speaks as sincerely as you do.
            </p>
            <p className="mt-4 max-w-lg text-ink-2">
              Each piece is a conversation — it tells the story of the gift as you describe the
              history of the moment, the meaning behind the purchase, or the religious significance
              of a casket.
            </p>
            <a href="#catalog" className="mt-8 inline-block border-b border-rust pb-1 text-sm uppercase tracking-[0.12em] text-rust">Learn more →</a>
          </div>
        </div>
      </section>

      {/* ===================== ELEGANCE / FEATURES ===================== */}
      <section className="rail py-20">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="reveal display max-w-xl text-4xl md:text-6xl">Elegance, exclusivity &amp; decades of experience</h2>
            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              {FEATURES.map((f, i) => (
                <div key={f.t} className="reveal border-t border-ink/15 pt-4" style={{ transitionDelay: `${i * 70}ms` }}>
                  <div className="mb-3 flex items-center gap-2">
                    <Tick className="h-3 w-3 text-rust" />
                    <h3 className="text-sm font-semibold uppercase tracking-[0.06em]">{f.t}</h3>
                  </div>
                  <p className="text-sm text-ink-2">{f.d}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="img-reveal tile overflow-hidden self-center">
            <img src="/work/ig/i11.jpg" alt="Gem-set gold and silver conch (shankha)" className="aspect-[4/5] w-full object-cover" />
          </div>
        </div>
      </section>

      {/* ===================== SHOWROOMS ===================== */}
      <section id="showrooms" className="bg-navy py-24 text-paper">
        <div className="rail">
          <div className="flex items-end justify-between">
            <p className="kicker text-paper/60">◆ Visit us</p>
            <span className="kicker text-paper/60">Kandy · Colombo</span>
          </div>
          <h2 className="display mt-3 text-5xl md:text-8xl">Showrooms</h2>
          <div className="mt-14 divide-y divide-paper/15 border-t border-paper/15">
            {SHOWROOMS.map((s) => (
              <div key={s.n} className="reveal grid grid-cols-[auto_1fr_auto] items-center gap-6 py-6 md:gap-12">
                <span className="font-mono text-2xl text-rust md:text-4xl">#{s.n}</span>
                <span className="display text-xl md:text-3xl">{s.t}</span>
                <span className="text-right text-sm text-paper/60">{s.c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== BESTSELLERS (catalog) ===================== */}
      <section id="catalog" className="rail py-24">
        <div className="reveal mb-12 flex items-end justify-between border-b border-ink/15 pb-5">
          <h2 className="display text-4xl md:text-6xl">Bestsellers</h2>
          <Tick className="h-5 w-5 text-rust" />
        </div>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-5">
          {BEST.map((w, i) => (
            <article key={w.name} className="reveal group" style={{ transitionDelay: `${(i % 5) * 60}ms` }}>
              <div className="tile relative aspect-square overflow-hidden">
                <button type="button" aria-label={`Add ${w.name}`} className="heart-btn !text-white"><Heart className="h-full w-full" /></button>
                <img src={w.img} alt={`${w.name} — ${w.material}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold leading-tight">{w.name}</h3>
                <span className="font-mono text-xs text-rust">{w.price}</span>
              </div>
              <p className="kicker mt-0.5 text-mute">{w.material}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ===================== GALLERY ===================== */}
      <section id="gallery" className="rail py-20">
        <div className="reveal mb-10 flex items-center gap-4">
          <Tick className="h-4 w-4 text-rust" />
          <h2 className="display text-3xl md:text-5xl">Gallery</h2>
          <div className="hline flex-1" />
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {["/work/ig/i06.jpg", "/work/ig/i02.jpg", "/work/ig/i09.jpg", "/work/ig/i10.jpg", "/work/ig/i12.jpg", "/work/ig/i01.jpg", "/work/ig/i07.jpg", "/work/ig/i08.jpg"].map((src, i) => (
            <div key={src} className={`img-reveal tile overflow-hidden ${i % 5 === 0 ? "col-span-2" : ""}`}>
              <img src={src} alt="Swarna & Sons work" loading="lazy" className={`w-full object-cover ${i % 5 === 0 ? "aspect-[2/1]" : "aspect-square"}`} />
            </div>
          ))}
        </div>
      </section>

      {/* ===================== TESTIMONIAL ===================== */}
      <section className="rail py-24 text-center">
        <Tick className="mx-auto h-5 w-5 text-rust" />
        <p className="kicker mt-4 text-mute">What our clients say</p>
        <blockquote className="reveal mx-auto mt-8 max-w-3xl display text-2xl leading-snug md:text-4xl">
          “Swarna &amp; Sons is a remarkable house with a long history of work designed and produced
          with the utmost craftsmanship — loyal, committed, and of the highest integrity.”
        </blockquote>
        <div className="mt-8">
          <p className="text-sm font-semibold">A. Bandara</p>
          <p className="kicker text-mute">Collector · Kandy</p>
        </div>
      </section>

      {/* ===================== STORIES ===================== */}
      <section id="stories" className="rail py-20">
        <div className="reveal mb-12 text-center">
          <p className="kicker text-rust">◆ Journal</p>
          <h2 className="display mt-3 text-4xl md:text-6xl">Stories, news &amp; events</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {STORIES.map((s, i) => (
            <article key={s.t} className="reveal tile group p-8 transition-colors hover:border-rust/50" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="flex items-center justify-between">
                <span className="kicker text-mute">{s.d}</span>
                <Tick className="h-3.5 w-3.5 text-rust" />
              </div>
              <h3 className="display mt-10 text-2xl md:text-3xl">{s.t}</h3>
              <p className="mt-3 text-sm text-ink-2">{s.x}</p>
              <span className="mt-6 inline-block border-b border-ink pb-0.5 text-xs uppercase tracking-[0.12em] transition-colors group-hover:border-rust group-hover:text-rust">Read more →</span>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="#stories" className="btn-line px-8 py-3.5 text-[12px] uppercase tracking-[0.14em]">More news</a>
        </div>
      </section>

      {/* ===================== BROCHURE CTA ===================== */}
      <section id="contact" className="relative overflow-hidden">
        <img src="/work/cover.avif" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy/85" />
        <div className="rail relative grid gap-12 py-24 text-paper lg:grid-cols-2">
          <div className="reveal">
            <p className="kicker text-paper/60">◆ 2026 collection</p>
            <h2 className="display mt-3 text-4xl md:text-6xl">Request a brochure</h2>
            <p className="mt-6 max-w-md text-paper/80">
              Free delivery for all addresses in Kandy and Colombo. Tell us where to send it, or
              start a commission of your own.
            </p>
            <div className="mt-8 space-y-2 font-mono text-sm text-paper/80">
              <p>↳ facebook.com/swrsns</p>
              <p>↳ Kandy &amp; Colombo, Sri Lanka</p>
            </div>
          </div>
          <form className="reveal space-y-6 self-center" onSubmit={(e) => e.preventDefault()}>
            <input placeholder="Your name" className="!border-paper/30 !text-paper placeholder:!text-paper/50" />
            <input placeholder="Email or phone" className="!border-paper/30 !text-paper placeholder:!text-paper/50" />
            <input placeholder="Delivery address" className="!border-paper/30 !text-paper placeholder:!text-paper/50" />
            <button className="btn-rust px-8 py-3.5 text-[12px] uppercase tracking-[0.14em]">Request a brochure</button>
          </form>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="rail py-14">
        <div className="flex flex-col items-center gap-3 text-center">
          <Tick className="h-5 w-5 text-rust" />
          <span className="display text-2xl tracking-[0.12em]">SWARNA &amp; SONS</span>
          <nav className="mt-2 flex flex-wrap justify-center gap-6">
            {NAV.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="kicker text-ink-2 hover:text-rust">{n}</a>
            ))}
          </nav>
        </div>
        <div className="hline my-8" />
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-mute">
          <span className="font-mono uppercase tracking-wider">© 2026 Swarna &amp; Sons Pvt Ltd</span>
          <span className="font-mono uppercase tracking-wider">Silver · Gold · Brass · Ceylon</span>
        </div>
      </footer>
    </div>
  );
}
