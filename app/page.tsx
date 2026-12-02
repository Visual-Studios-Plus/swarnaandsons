"use client";

import { useEffect, useRef } from "react";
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

const HERITAGE: [string, string, string][] = [
  ["1950s", "The workshop opens in Kandy", "/work/ig/i09.jpg"],
  ["1970s", "Temple caskets & ceremonial work", "/work/ig/i11.jpg"],
  ["2000s", "A commission for Buckingham Palace", "/work/ig/i05.jpg"],
  ["Today", "Kandy & Colombo, patrons worldwide", "/work/ig/i10.jpg"],
];
const COLLECTIONS = [
  ["Sacred", "/work/ig/i09.jpg"],
  ["Ceremonial", "/work/ig/i11.jpg"],
  ["Awards", "/work/ig/i06.jpg"],
  ["Tableware", "/work/ig/i05.jpg"],
  ["Home", "/work/ig/i10.jpg"],
];
const SIGNATURE = [
  { src: "/work/ig/i08.jpg", title: "Seated Bodhisattva", meta: "Gilded bronze · Kandy", width: "w-[70vw] md:w-[30vw]", ratio: "aspect-[3/4]" },
  { src: "/work/ig/i02.jpg", title: "Ceremonial Vessel", meta: "Repoussé silver · Colombo", width: "w-[56vw] md:w-[21vw]", ratio: "aspect-square" },
  { src: "/work/ig/i01.jpg", title: "Temple Casket", meta: "Chased silver · Kandy", width: "w-[50vw] md:w-[19vw]", ratio: "aspect-[3/4]" },
  { src: "/work/ig/i12.jpg", title: "Offering Bowl", meta: "Hand-raised silver", width: "w-[64vw] md:w-[27vw]", ratio: "aspect-[4/3]" },
  { src: "/work/ig/i11.jpg", title: "Ritual Lamp", meta: "Engraved silver · Kandy", width: "w-[56vw] md:w-[21vw]", ratio: "aspect-square" },
];
const SHOWROOMS = [
  ["I", "Kandy", "Queens Hotel Building", "Mon–Sat · 9–6"],
  ["II", "Colombo", "Main showroom", "Mon–Sat · 10–7"],
  ["III", "Online", "Video consultation", "Worldwide shipping"],
];

/* framed section wrapper — silver vine borders left & right */
function Framed({
  id,
  children,
  className = "",
  wide = false,
  ownFrame = false,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
  ownFrame?: boolean;
}) {
  return (
    <section id={id} className={`framed-section relative overflow-hidden py-24 md:py-28 ${className}`}>
      {ownFrame && (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
            style={{ backgroundImage: "url(/brand/section-frame-craftsman.webp)", backgroundAttachment: "fixed" }}
          />
        </>
      )}
      <div className={`zoom-rise rail relative mx-auto text-center ${wide ? "max-w-[900px]" : "max-w-[640px]"}`}>{children}</div>
    </section>
  );
}
function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="reveal kicker text-gold">◆ {children}</p>;
}

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const heroZoomRef = useRef<HTMLDivElement>(null);
  const heroTargetRef = useRef<HTMLSpanElement>(null);
  const heroVeilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    /* hero: fly into the wordmark, land on black, then the craftsman appears */
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = heroRef.current;
      const zoom = heroZoomRef.current;
      const target = heroTargetRef.current;
      const veil = heroVeilRef.current;
      if (!hero || !zoom || !target || !veil) return;

      /* centre of the "O" in SONS (offsets ignore transforms, so safe to re-measure) */
      const ox = () => target.offsetLeft + target.offsetWidth / 2;
      const oy = () => target.offsetTop + target.offsetHeight / 2;

      gsap.from(".hero-in", { opacity: 0, y: 24, duration: 1.1, stagger: 0.15, ease: "power3.out" });

      gsap
        .timeline({
          /* stretch the pin so the fly-in reads slowly, then let the craftsman snap in */
          scrollTrigger: { trigger: hero, start: "top top", end: "+=180%", pin: true, scrub: true, invalidateOnRefresh: true },
        })
        .to(".hero-actions", { autoAlpha: 0, duration: 0.04, ease: "none" }, 0)
        .to(".hero-art", { scale: 1.8, opacity: 0, duration: 0.45, ease: "power1.in" }, 0)
        .fromTo(
          zoom,
          { x: 0, y: 0 },
          {
            x: () => hero.clientWidth / 2 - (zoom.offsetLeft + ox()),
            y: () => hero.clientHeight / 2 - (zoom.offsetTop + oy()),
            duration: 0.55,
            ease: "power2.inOut",
          },
          0
        )
        .fromTo(
          zoom,
          { scale: 1, transformOrigin: () => `${ox()}px ${oy()}px` },
          { scale: 60, duration: 0.9, ease: "expo.in", force3D: false },
          0
        )
        .to(veil, { opacity: 1, duration: 0.05, ease: "none" }, 0.9)
        .to("#craftsman", { autoAlpha: 1, duration: 0.03, ease: "power2.out" }, 0.95)
        .fromTo(
          "#craftsman .zoom-rise",
          { opacity: 0, scale: 0.92, filter: "blur(6px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.09, ease: "power3.out", immediateRender: false },
          0.95
        )
        .fromTo(
          "#craftsman .reveal",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.06, stagger: 0.008, ease: "power3.out", immediateRender: false },
          0.96
        )
        .to({}, { duration: 0.02 }, 0.98);

      gsap.set("#craftsman", { autoAlpha: 0 });

      gsap.utils.toArray<HTMLElement>(".framed-section").forEach((section) => {
        if (section.id === "craftsman" || section.id === "signature") return;
        const zoomRise = section.querySelector<HTMLElement>(".zoom-rise");
        const reveals = section.querySelectorAll<HTMLElement>(".reveal");
        const images = section.querySelectorAll<HTMLElement>(".img-reveal img");

        const tl = gsap.timeline({
          scrollTrigger: { trigger: section, start: "top 85%", toggleActions: "play none none reverse", invalidateOnRefresh: true },
        });

        if (zoomRise) {
          tl.fromTo(
            zoomRise,
            { opacity: 0, scale: 0.92, filter: "blur(6px)" },
            { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.45, ease: "power3.out" },
            0
          );
        }
        if (reveals.length) {
          tl.fromTo(
            reveals,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.35, stagger: 0.04, ease: "power3.out" },
            0.05
          );
        }
        if (images.length) {
          tl.fromTo(
            images,
            { opacity: 0, scale: 1.04 },
            { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" },
            0.08
          );
        }
      });

      const pageFrame = document.querySelector<HTMLElement>(".page-frame");

      /* heritage: alternating timeline — the centre line draws with the scroll,
         then each entry lands (dot grows into a ring, text rises) as the line reaches it */
      const heritage = document.querySelector<HTMLElement>("#heritage");
      const timelineEl = heritage?.querySelector<HTMLElement>(".heritage-timeline");
      const line = heritage?.querySelector<HTMLElement>(".heritage-line");

      if (heritage && timelineEl && line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: timelineEl, start: "top 72%", end: "bottom 60%", scrub: 0.6, invalidateOnRefresh: true },
          }
        );

        gsap.utils.toArray<HTMLElement>("#heritage .heritage-item").forEach((item) => {
          const dot = item.querySelector<HTMLElement>(".heritage-dot");
          const ring = item.querySelector<HTMLElement>(".heritage-ring");
          const copy = item.querySelector<HTMLElement>(".heritage-copy");
          const photo = item.querySelector<HTMLElement>(".heritage-photo");
          const photoImg = item.querySelector<HTMLElement>(".heritage-photo img");

          const tl = gsap.timeline({
            scrollTrigger: { trigger: item, start: "top 78%", toggleActions: "play none none reverse" },
          });

          if (dot) tl.fromTo(dot, { scale: 0.2, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.45, ease: "back.out(2)" }, 0);
          if (ring) tl.fromTo(ring, { scale: 0.3, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.7, ease: "power2.out" }, 0.05);
          if (copy) tl.fromTo(copy, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" }, 0.08);

          /* the photo opens in step with the scroll — its edge tracks the line as it arrives */
          if (photo) {
            gsap.fromTo(
              photo,
              { clipPath: "inset(0% 0% 100% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                ease: "none",
                scrollTrigger: { trigger: photo, start: "top 88%", end: "top 55%", scrub: 0.5, invalidateOnRefresh: true },
              }
            );
          }
          if (photoImg) {
            gsap.fromTo(
              photoImg,
              { scale: 1.18 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: { trigger: photo, start: "top 88%", end: "top 55%", scrub: 0.5, invalidateOnRefresh: true },
              }
            );
          }
        });
      }

      /* signature: vertical scroll pins the section and walks the strip sideways */
      const signature = document.querySelector<HTMLElement>("#signature");
      const track = signature?.querySelector<HTMLElement>(".horizontal-track");

      if (signature && track) {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const walk = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: signature,
            start: "top top",
            end: () => "+=" + (distance() + window.innerHeight * 0.5),
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

      /* each panel reveals once as it slides in — image wipes up, text rises */
      gsap.utils.toArray<HTMLElement>("#signature .horizontal-panel").forEach((panel) => {
        const media = panel.querySelector<HTMLElement>(".horizontal-media");
        const mediaImg = panel.querySelector<HTMLElement>(".horizontal-media img");
        const items = panel.querySelectorAll<HTMLElement>(".horizontal-reveal");

        const tl = gsap.timeline({
          scrollTrigger: { trigger: panel, containerAnimation: walk, start: "left 88%", toggleActions: "play none none reverse" },
        });

        if (media)
          tl.fromTo(
            media,
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power3.inOut" },
            0
          );
        if (mediaImg) tl.fromTo(mediaImg, { scale: 1.18 }, { scale: 1, duration: 1, ease: "power3.out" }, 0);
        if (items.length)
          tl.fromTo(items, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power3.out" }, 0.1);
      });

      }

      /* near the end of the page, lift the fixed frame away as the footer arrives */
      const footer = document.querySelector<HTMLElement>("footer");
      if (pageFrame && footer) {
        const lift = () => {
          /* lift the frame by exactly how far the footer has entered the viewport,
             so its bottom edge tracks the footer instead of covering it */
          const overlap = Math.max(0, window.innerHeight - footer.getBoundingClientRect().top);
          gsap.set(pageFrame, { y: -overlap });
        };

        lift();
        window.addEventListener("scroll", lift, { passive: true });
        window.addEventListener("resize", lift);

        return () => {
          window.removeEventListener("scroll", lift);
          window.removeEventListener("resize", lift);
          gsap.set(pageFrame, { y: 0 });
        };
      }
    });
    /* every other section reveals on scroll */
    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", reduced: "(prefers-reduced-motion: reduce)" },
      (context) => {
        const reduced = context.conditions?.reduced;
        /* the craftsman is driven by the hero sequence unless motion is reduced */
        const pick = (selector: string) =>
          gsap.utils.toArray<HTMLElement>(selector).filter((el) => reduced || !el.closest(".framed-section"));
        const reveal = (selector: string, from: gsap.TweenVars, to: gsap.TweenVars, start: string) =>
          pick(selector).forEach((el) => {
            gsap.fromTo(el, from, {
              ...to,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start, toggleActions: "play none none reverse" },
            });
          });

        reveal(".zoom-rise", { opacity: 0, scale: 0.95, y: 30, filter: "blur(4px)" }, { opacity: 1, scale: 1, y: 0, filter: "blur(0px)", duration: 0.55 }, "top 85%");
        reveal(".reveal", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4 }, "top 92%");
        reveal(".img-reveal img", { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.6 }, "top 94%");
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <div className="relative bg-noir text-silver">
      {/* one fixed frame behind every section — it never moves or stretches, only content scrolls over it */}
      <div aria-hidden className="page-frame pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
          style={{ backgroundImage: "url(/brand/section-frame-craftsman.webp)" }}
        />
      </div>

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
      <section id="top" ref={heroRef} className="relative flex h-[100svh] items-center justify-center overflow-hidden bg-noir">
        <img src="/brand/hero-art.webp" alt="" aria-hidden className="hero-art pointer-events-none absolute inset-0 hidden h-full w-full object-cover md:block" />
        <img src="/brand/hero-art-mobile.webp" alt="" aria-hidden className="hero-art pointer-events-none absolute inset-0 h-full w-full object-cover md:hidden" />
        {/* wordmark — scrolling flies into the "O" */}
        <div ref={heroZoomRef} className="relative z-10 px-6 text-center">
          <h1 className="hero-in display leading-[0.92] text-ivory">
            <span className="block text-[15vw] md:text-[8.5vw]">SWARNA</span>
            <span className="block text-[11vw] md:text-[6vw]">
              &amp; S<span ref={heroTargetRef}>O</span>NS
            </span>
          </h1>
          <div className="hero-actions mt-12">
            <div className="hero-in flex flex-wrap items-center justify-center gap-4">
              <a href="#collections" className="btn-silver">Explore collections</a>
              <a href="#contact" className="btn-line">Begin a commission</a>
            </div>
          </div>
        </div>
        {/* black screen at the end of the zoom */}
        <div ref={heroVeilRef} aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-noir opacity-0" />
      </section>

      {/* ===================== 02 · THE CRAFTSMAN ===================== */}
      <Framed id="craftsman" ownFrame className="z-10 motion-safe:-mt-[100svh]">
        <h2 className="reveal display mt-5 text-3xl text-ivory md:text-5xl">
          Hands that <span className="text-silver">honour tradition</span>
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
        <a href="#craftsman" className="reveal btn-silver mt-9">Read our story</a>
      </Framed>

      {/* ===================== 03 · HERITAGE ===================== */}
      <Framed id="heritage" wide className="!py-32 md:!py-44">
        <div className="reveal mx-auto flex w-fit"><Mandala className="h-20 w-20 text-silver/70 md:h-24 md:w-24 spin-slow" /></div>
        <h2 className="reveal display mt-6 text-4xl text-ivory md:text-6xl">
          A legacy <span className="text-silver">in silver</span>
        </h2>
        <div className="heritage-timeline relative mx-auto mt-16 max-w-[820px] text-left md:mt-24">
          {/* the line the scroll draws */}
          <div className="heritage-line absolute left-[7px] top-0 h-full w-px origin-top bg-gradient-to-b from-transparent via-gold/60 to-transparent md:left-1/2" />

          <div className="space-y-14 md:space-y-0">
            {HERITAGE.map(([y, t, img], i) => {
              const textLeft = i % 2 === 0;
              return (
                <div key={y} className="heritage-item group relative pl-12 md:grid md:grid-cols-2 md:items-center md:gap-x-16 md:py-7 md:pl-0">
                  <span className="heritage-dot absolute left-[7px] top-2 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border border-gold bg-noir transition-transform duration-500 group-hover:scale-125 md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                    <span className="heritage-ring absolute -inset-2 rounded-full border border-gold/45" />
                  </span>

                  <div
                    className={`heritage-copy md:row-start-1 ${
                      textLeft ? "md:col-start-1 md:pr-8 md:text-right" : "md:col-start-2 md:pl-8"
                    }`}
                  >
                    <div className="display text-2xl text-gold md:text-3xl transition-transform duration-500 group-hover:scale-105">{y}</div>
                    <p className={`mt-2.5 max-w-[300px] text-sm leading-relaxed text-silver-2 md:mt-3 md:text-base ${textLeft ? "md:ml-auto" : ""}`}>{t}</p>
                  </div>

                  <div
                    className={`heritage-photo mt-5 border border-ivory/15 bg-black md:row-start-1 md:mt-0 ${
                      textLeft ? "md:col-start-2" : "md:col-start-1"
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img src={img} alt={t} loading="lazy" className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0" />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir/50 to-transparent" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Framed>

      {/* ===================== 04 · COLLECTIONS ===================== */}
      <Framed id="collections">
        <div className="reveal mx-auto flex w-fit"><Lotus className="h-8 w-8 text-gold" /></div>
        <h2 className="reveal display mt-4 text-3xl text-ivory md:text-5xl">
          Our <span className="text-silver">collections</span>
        </h2>
        <p className="reveal accent-i mt-3 text-lg text-silver-2">Each piece shaped by hand, each one a story.</p>
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-5">
          {COLLECTIONS.map(([name, img], i) => (
            <a key={name} href="#contact" className="reveal group" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="arched img-reveal relative aspect-[3/4] border border-ivory/15 bg-black transition-transform duration-500 group-hover:scale-110">
                <img src={img} alt={name} loading="lazy" className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/70 to-transparent" />
              </div>
              <div className="kicker mt-3 text-silver transition-colors group-hover:text-gold">{name}</div>
            </a>
          ))}
        </div>
        <a href="#contact" className="reveal btn-silver mt-12">View all pieces</a>
      </Framed>

      {/* ===================== 05 · SIGNATURE WORKS — horizontal case study ===================== */}
      <section id="signature" className="signature-section framed-section relative h-[100svh] overflow-hidden">
        <div className="relative flex h-full flex-col justify-center">
          <div className="horizontal-track flex w-max items-center gap-8 px-6 will-change-transform md:gap-14 md:px-16">
            {/* intro */}
            <div className="horizontal-panel w-[80vw] max-w-[520px] shrink-0 md:w-[420px]">
              <p className="horizontal-reveal kicker text-gold">◆ Gallery</p>
              <h2 className="horizontal-reveal display mt-4 text-4xl text-ivory md:text-6xl">
                Signature <span className="text-silver">works</span>
              </h2>
              <p className="horizontal-reveal mt-5 max-w-sm text-sm leading-relaxed text-silver-2 md:text-base">
                A walk through pieces now held in temples, palaces and private collections around the world.
              </p>
              <a href="#collections" className="horizontal-reveal btn-silver mt-8">Full gallery</a>
            </div>

            {/* stills of different sizes hanging along the strip */}
            {SIGNATURE.map(({ src, title, meta, width, ratio }, i) => (
              <figure
                key={src}
                className={`horizontal-panel group shrink-0 ${width} ${i % 2 === 1 ? "md:translate-y-12" : "md:-translate-y-4"}`}
              >
                <figcaption className="horizontal-reveal mb-4 flex items-baseline justify-between gap-6 border-t border-ivory/20 pt-3">
                  <span className="display text-[13px] text-silver">{title}</span>
                  <span className="text-right text-[10px] uppercase tracking-[0.18em] text-silver-2">{meta}</span>
                </figcaption>
                <div className={`horizontal-media relative overflow-hidden border border-ivory/15 bg-black ${ratio}`}>
                  <img src={src} alt={title} loading="lazy" className="h-full w-full object-cover grayscale" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir/50 to-transparent" />
                </div>
              </figure>
            ))}
          </div>


        </div>
      </section>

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
            <button className="btn-silver">Send enquiry</button>
            <button className="btn-line">Request brochure</button>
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
      </Framed>

      {/* ===================== 09 · SHOWROOMS ===================== */}
      <Framed id="showrooms">
        <Eyebrow>Visit us</Eyebrow>
        <h2 className="reveal display mt-4 text-3xl text-ivory md:text-5xl">
          Our <span className="text-silver">showrooms</span>
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {SHOWROOMS.map(([n, city, place, hrs], i) => (
            <div key={city} className="reveal showroom-block group" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="display text-2xl text-gold transition-transform duration-500 group-hover:scale-110">{n}</div>
              <div className="display mt-3 text-lg text-ivory transition-colors duration-500 group-hover:text-gold">{city}</div>
              <p className="mt-2 text-sm text-silver-2">{place}</p>
              <p className="accent-i mt-1 text-sm text-silver">{hrs}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-12 flex flex-wrap justify-center gap-4">
          <a href="#" className="btn-line">Get directions</a>
          <a href="#" className="btn-silver">WhatsApp</a>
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
                  <a key={s.l} href={s.url} target="_blank" rel="noreferrer" aria-label={s.l} className="grid h-9 w-9 place-items-center rounded-full border border-ivory/30 text-ivory transition-all duration-300 hover:scale-110 hover:border-gold hover:text-gold">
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
