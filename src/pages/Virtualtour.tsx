"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Virtualtour = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
  if (!rootRef.current) return;

  let section2: HTMLElement | null = null;
  let onMove: ((e: MouseEvent) => void) | null = null;
  let onLeave: (() => void) | null = null;

  const ctx = gsap.context(() => {
    // ===== SECTION 1 (your existing gsap) =====
    gsap.set(".vt-title", { opacity: 0, y: 22, filter: "blur(14px)" });
    gsap.set(".vt-sub", { opacity: 0, y: 18, filter: "blur(10px)" });
    gsap.set(".vt-body", { opacity: 0, y: 16, filter: "blur(8px)" });

    gsap.set(".vt-sweep", { xPercent: -120, opacity: 0 });
    gsap.set(".vt-glow", { opacity: 0, scale: 0.985 });
    gsap.set(".vt-corner", { opacity: 0, scale: 0.85 });
    gsap.set(".vt-line", { scaleX: 0, transformOrigin: "center", opacity: 0 });

    gsap.set(".vt-bgimg", { scale: 1.08, opacity: 0.88 });
    gsap.set(".vt-bgtint", { opacity: 0.3 });
    gsap.set(".vt-inner", { opacity: 0, y: 10, filter: "blur(6px)" });

    gsap.set(".vt-titleSpin", {
      rotateY: -3600,
      transformPerspective: 900,
      transformOrigin: "50% 50%",
    });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to(".vt-glow", { opacity: 1, scale: 1, duration: 0.85 }, 0.0)
      .to(".vt-sweep", { opacity: 0.85, duration: 0.2 }, 0.12)
      .to(".vt-sweep", { xPercent: 120, duration: 1.2, ease: "power2.inOut" }, 0.12)
      .to(".vt-corner", { opacity: 1, scale: 1, duration: 0.65, stagger: 0.06 }, 0.18)
      .to(".vt-inner", { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7 }, 0.22)
      .to(".vt-title", { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9 }, 0.3)
      .to(".vt-titleSpin", { rotateY: 0, duration: 1.25, ease: "power4.out" }, 0.32)
      .to(".vt-line", { scaleX: 1, opacity: 1, duration: 0.8 }, 0.56)
      .to(".vt-sub", { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.75 }, 0.62)
      .to(".vt-body", { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.75 }, 0.76);

    gsap.to(".vt-title-float", { y: -4, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.to(".vt-titleSpin", { rotateY: "+=18", duration: 4, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.7 });
    gsap.to(".vt-glow", { opacity: 0.75, duration: 1.3, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 1.2 });
    gsap.to(".vt-bgimg", { scale: 1.14, duration: 10, ease: "sine.inOut", yoyo: true, repeat: -1 });

    // ============================================================
// ✅ SECTION 2 — PINNED SHOWCASE (APPLE-STYLE)
// ============================================================

// base states
gsap.set(".vt2-videoCard", { opacity: 1, y: 0, filter: "blur(0px)" });
gsap.set(".vt2-video", { scale: 1.08, filter: "blur(8px) saturate(1.05)", opacity: 0.85 });

gsap.set(".vt2-glass", { opacity: 1, x: 0, y: 0, filter: "blur(0px)" });
gsap.set(".vt2-kicker", { opacity: 0, y: 10 });
gsap.set(".vt2-title", { opacity: 0, y: 14, filter: "blur(10px)" });
gsap.set(".vt2-para", { opacity: 0, y: 14, filter: "blur(10px)" });
gsap.set(".vt2-tags", { opacity: 0, y: 10 });

// pinned timeline (scroll-controlled)
const tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".vt2-trigger",
    start: "top top",
    end: "+=140%",
    pin: true,
    scrub: 1,
    anticipatePin: 1,
  },
  defaults: { ease: "none" },
});

// STEP A: video “focus pull” (blur -> crisp) + settle
tl2.to(".vt2-video", {
  scale: 1,
  opacity: 1,
  filter: "blur(0px) saturate(1)",
  duration: 0.35,
}, 0);

// STEP B: glass panel micro-slide + depth settle (subtle premium feel)
tl2.fromTo(
  ".vt2-glass",
  { y: 12, filter: "blur(6px)", opacity: 0.85 },
  { y: 0, filter: "blur(0px)", opacity: 1, duration: 0.22 },
  0.12
);

// STEP C: reveal text in stages (kicker -> title -> paras -> tags)
tl2.to(".vt2-kicker", { opacity: 0, y: 0, duration: 0.8 }, 0.22);

tl2.to(".vt2-title", { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.18 }, 0.28);

tl2.to(
  ".vt2-para",
  { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.22, stagger: 0.08 },
  0.36
);

tl2.to(".vt2-tags", { opacity: 1, y: 0, duration: 0.14 }, 0.62);

// STEP D: during the rest of the pin, add gentle depth/parallax (still pinned)
tl2.to(".vt2-videoCard", { y: -10, duration: 0.38 }, 0.70);
tl2.to(".vt2-glass", { y: 6, duration: 0.38 }, 0.70);

// OPTIONAL: tiny “breathing” polish while pinned (super subtle)
gsap.to(".vt2-video", {
  scale: 1.012,
  duration: 2.8,
  ease: "sine.inOut",
  yoyo: true,
  repeat: -1,
  scrollTrigger: {
    trigger: ".vt2-trigger",
    start: "top top",
    end: "+=140%",
  },
});


    // OPTIONAL mouse parallax (no ctx usage)
    section2 = rootRef.current?.querySelector(".vt2-trigger") as HTMLElement | null;
    if (section2) {
      onMove = (e: MouseEvent) => {
        const r = section2!.getBoundingClientRect();
        const px = (e.clientX - (r.left + r.width / 2)) / r.width;
        const py = (e.clientY - (r.top + r.height / 2)) / r.height;

        gsap.to(".vt2-videoCard", { x: px * 10, y: py * 8, duration: 0.35, ease: "power3.out" });
        gsap.to(".vt2-glass", { x: px * 8, y: py * 6, duration: 0.35, ease: "power3.out" });
      };

      onLeave = () => {
        gsap.to([".vt2-videoCard", ".vt2-glass"], { x: 0, y: 0, duration: 0.6, ease: "power3.out" });
      };

      section2.addEventListener("mousemove", onMove);
      section2.addEventListener("mouseleave", onLeave);
    }
  }, rootRef);


  /// ============================================================
// ✅ SECTION 3 — Matterport stage: center → split left/right
// ============================================================

gsap.set(".mp3-kicker", { opacity: 0, y: 10 });
gsap.set(".mp3-title", { opacity: 0, y: 16, filter: "blur(10px)" });

// cards initial: card1 visible in center, card2 hidden in center
gsap.set(".mp3-card1", { opacity: 1, scale: 1, filter: "blur(0px)" });
gsap.set(".mp3-card2", { opacity: 0, scale: 0.96, filter: "blur(10px)" });

// make transform math predictable
gsap.set([".mp3-card1", ".mp3-card2"], { x: 0, xPercent: -50 }); // already centered via -translate-x-1/2, keep stable
gsap.set(".mp3-card2", { opacity: 0, scale: 0.96, filter: "blur(10px)" });


// Desktop: pin + scrub cinematic
ScrollTrigger.matchMedia({
  "(min-width: 1024px)": () => {
    const tl3 = gsap.timeline({
      scrollTrigger: {
        trigger: ".mp3-trigger",
        start: "top top",
        end: "+=160%",
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      },
      defaults: { ease: "none" },
    });

    // headline reveal (quick)
    tl3.to(".mp3-kicker", { opacity: 1, y: 0, duration: 0.12 }, 0)
      .to(".mp3-title", { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.18 }, 0.04);

    // ✅ how much space between cards (increase/decrease)
const GAP = 22; // px (try 24–40)

// Card1 goes LEFT and stays
tl3.to(
  ".mp3-card1",
  {
    x: -GAP,
    xPercent: -100, // ✅ inward position
    scale: 0.92,
    duration: 0.32,
  },
  0.22
);

// Card2 appears center
tl3.to(".mp3-card2", { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.22 }, 0.30);

// Card2 goes RIGHT and stays
tl3.to(
  ".mp3-card2",
  {
    x: GAP,
    xPercent: 0, // ✅ inward position
    scale: 0.92,
    duration: 0.32,
  },
  0.52
);

    // End: both locked left/right nicely
    tl3.to([".mp3-card1", ".mp3-card2"], { filter: "blur(0px)", duration: 0.01 }, 0.86);
  },

  // Mobile/tablet: no pin (just smooth reveal + stagger)
  "(max-width: 1023px)": () => {
    const tl3m = gsap.timeline({
      scrollTrigger: { trigger: ".mp3-trigger", start: "top 75%" },
      defaults: { ease: "power3.out" },
    });

    tl3m.to(".mp3-kicker", { opacity: 1, y: 0, duration: 0.45 }, 0)
      .to(".mp3-title", { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7 }, 0.08)
      .to(".mp3-card1", { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.6 }, 0.18)
      .to(".mp3-card2", { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.6 }, 0.34);
  },
});

  return () => {
    // remove listeners first
    if (section2 && onMove) section2.removeEventListener("mousemove", onMove);
    if (section2 && onLeave) section2.removeEventListener("mouseleave", onLeave);

    // then revert all gsap + scrolltriggers created in this context
    ctx.revert();
  };
}, []);

  return (
    <main ref={rootRef} className="min-h-screen bg-background">
      <div className="h-20" />

      {/* =========================
          ✅ SECTION 1 (YOUR ORIGINAL - UNCHANGED)
         ========================= */}
      <section className="relative overflow-hidden py-12">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            {/* MAIN CARD */}
            <div className="vt-card relative p-14 md:p-20 min-h-[560px] rounded-3xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-500 hover:shadow-[0_0_100px_rgba(6,182,212,0.30)] overflow-hidden bg-gradient-to-br from-slate-900/55 via-slate-900/45 to-cyan-950/45">
              {/* BG image inside card */}
              <div className="pointer-events-none absolute inset-0">
                <div
                  className="vt-bgimg absolute inset-0"
                  style={{
                    backgroundImage: "url(/VTour.jpg)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    filter: "blur(7px) saturate(1.15) contrast(1.12) hue-rotate(186deg)",
                  }}
                />

                {/* theme tint */}
                <div
                  className="vt-bgtint absolute inset-0"
                  style={{
                    background: `
                      radial-gradient(circle at 20% 20%, rgba(34,211,238,0.12), transparent 55%),
                      radial-gradient(circle at 80% 40%, rgba(56,189,248,0.09), transparent 60%),
                      linear-gradient(135deg, rgba(2,6,23,0.18), rgba(8,47,73,0.22))
                    `,
                  }}
                />

                {/* vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.10)_0%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.55)_100%)]" />

                {/* scanlines */}
                <div
                  className="absolute inset-0 opacity-[0.035]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(90deg, rgba(56,189,248,0.18) 0px, rgba(56,189,248,0.18) 1px, transparent 1px, transparent 18px)",
                  }}
                />
              </div>

              {/* glow ring */}
              <div
                className="vt-glow pointer-events-none absolute inset-0 rounded-3xl opacity-0"
                style={{
                  boxShadow: "0 0 120px rgba(6,182,212,0.22), inset 0 0 80px rgba(6,182,212,0.10)",
                }}
              />

              {/* neon sweep */}
              <div
                className="vt-sweep pointer-events-none absolute -inset-y-10 -left-1/2 w-[60%] rotate-12 opacity-0"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(56,189,248,0.14), rgba(34,211,238,0.22), rgba(56,189,248,0.14), transparent)",
                  filter: "blur(10px)",
                }}
              />

              {/* corners */}
              <div className="vt-corner absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-cyan-500/50 rounded-tl-3xl" />
              <div className="vt-corner absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-cyan-500/50 rounded-br-3xl" />

              {/* CONTENT */}
              <div className="relative z-10 text-center flex flex-col justify-center min-h-[460px]">
                <div
  className="
    vt-inner relative mx-auto max-w-3xl
    px-6 py-8 md:px-10 md:py-10
    rounded-[30px]
    border border-cyan-300/25
    bg-gradient-to-br
      from-[#071a2d]/85
      via-[#061322]/70
      to-[#072a33]/80
    backdrop-blur-[16px]
    shadow-[0_40px_120px_rgba(0,0,0,0.55)]
    overflow-hidden
  "
>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-white/0 to-transparent opacity-60" />
                  <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-cyan-400/15" />
                  <div className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[520px] -translate-x-1/2 rounded-full bg-cyan-400/15 blur-[60px]" />

                  <div className="relative z-10 space-y-6">
                    <h1 className="vt-title vt-title-float text-5xl md:text-7xl font-bold tracking-tight">
                      <span
                        className="vt-titleSpin inline-block will-change-transform"
                        style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                      >
                        <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
    360°
  </span>{" "}
                        <span className="bg-gradient-to-r from-slate-50 via-cyan-100 to-cyan-300 bg-clip-text text-transparent">
                           Virtual Tour
                        </span>
                      </span>
                    </h1>

                    <div className="vt-line mx-auto h-px w-[62%] md:w-[48%] bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent" />

                    <p className="vt-sub text-2xl text-cyan-200/90 font-medium max-w-2xl mx-auto">
                      Explore Every Angle with Our Immersive Experiences
                    </p>

                    <p className="vt-body text-slate-200/80 text-lg max-w-2xl mx-auto leading-relaxed">
                      Reality, redefined in 360°.
                    </p>
                  </div>
                </div>
              </div>

              {/* subtle texture */}
              <div
                className="pointer-events-none absolute inset-0 rounded-3xl opacity-[0.04]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.10) 0, transparent 35%), radial-gradient(circle at 80% 30%, rgba(34,211,238,0.12) 0, transparent 40%), radial-gradient(circle at 30% 80%, rgba(56,189,248,0.10) 0, transparent 45%)",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          ✅ SECTION 2 — GLASS SLIDE + DEPTH PARALLAX
         ========================= */}
      <section className="vt2-trigger relative overflow-hidden py-16 md:py-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#05040b] via-[#060417] to-[#04020a]" />
          <div className="absolute -top-40 -left-40 h-[620px] w-[620px] rounded-full bg-cyan-500/8 blur-[160px]" />
          <div className="absolute -bottom-40 -right-40 h-[720px] w-[720px] rounded-full bg-blue-500/8 blur-[180px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,rgba(0,0,0,0.48)_62%,rgba(0,0,0,0.78)_100%)]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="vt2-left relative">
              <div className="vt2-videoCard relative rounded-3xl overflow-hidden border border-white/10 bg-white/[0.03] shadow-[0_30px_110px_rgba(0,0,0,0.65)]">
                <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-cyan-400/15" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent opacity-50" />

                <video
                  className="vt2-video w-full h-[260px] md:h-[360px] lg:h-[430px] object-cover will-change-transform"
                  src="/mainVT.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                />

                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.06)_0%,rgba(0,0,0,0.35)_74%,rgba(0,0,0,0.62)_100%)]" />
                <div className="pointer-events-none absolute -bottom-28 left-1/2 h-56 w-[520px] -translate-x-1/2 rounded-full bg-cyan-400/12 blur-[75px]" />
              </div>
            </div>

            <div className="vt2-right relative">
              <div className="vt2-glass relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-[14px] shadow-[0_30px_90px_rgba(0,0,0,0.45)] px-7 py-8 md:px-10 md:py-10">
                <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/10" />
                <div className="pointer-events-none absolute -inset-24 bg-[conic-gradient(from_220deg,rgba(34,211,238,0.12),transparent_25%,transparent_65%,rgba(59,130,246,0.10))] opacity-60" />

                <div className="relative z-10 space-y-6">
                  <p className="vt2-kicker text-blue-400/90 tracking-widest text-xs md:text-sm font-semibold">
                    DO YOU KNOW
                  </p>

                  <h2 className="vt2-title text-4xl md:text-5xl font-extrabold text-white leading-tight">
  What is a{" "}
  <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
    360°
  </span>{" "}
  Virtual Tour?
</h2>


                  <p className="vt2-para text-slate-200/85 text-lg leading-relaxed">
                    A 360° virtual tour is an immersive experience that lets users explore a space as if they were
                    physically present—looking around in all directions and moving between areas seamlessly.
                  </p>

                  <p className="vt2-para text-slate-200/80 text-lg leading-relaxed">
                    Unlike normal photos or videos, it’s interactive. With panoramic capture + tour software, viewers
                    can explore every angle from the comfort of their device.
                  </p>

                  <div className="vt2-tags flex flex-wrap gap-3 pt-2">
                    <span className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.06] text-cyan-100 text-sm">
                      360° View
                    </span>
                    <span className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.06] text-cyan-100 text-sm">
                      Interactive
                    </span>
                    <span className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.06] text-cyan-100 text-sm">
                      Seamless Navigation
                    </span>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block pointer-events-none absolute -left-7 top-10 bottom-10 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
            </div>
          </div>
        </div>
      </section>

{/* =========================
   ✅ SECTION 3 — MATTERPORT 2-TOUR SHOWCASE (CINEMATIC STAGE)
   ========================= */}
<section className="mp3-trigger relative overflow-hidden py-16 md:py-24">
  {/* themed background like your screenshot */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute inset-0 bg-gradient-to-b from-[#05040b] via-[#070318] to-[#04020a]" />
    <div className="absolute -top-40 left-1/2 h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-fuchsia-500/10 blur-[170px]" />
    <div className="absolute -bottom-40 right-10 h-[720px] w-[720px] rounded-full bg-cyan-500/10 blur-[200px]" />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,rgba(0,0,0,0.55)_70%,rgba(0,0,0,0.82)_100%)]" />
  </div>

  <div className="container mx-auto px-4 relative z-10">
    <div className="text-center mb-10 md:mb-14">
      <p className="mp3-kicker text-blue-400/90 tracking-widest text-xs md:text-sm font-semibold">
        HAVE A LOOK AT OUR VIRTUAL TOURS
      </p>
      <h2 className="mp3-title text-4xl md:text-6xl font-extrabold text-white mt-3">
        Our <span className="text-cyan-400">360°</span> Virtual Tours
      </h2>
    </div>

    {/* STAGE */}
    <div className="mp3-stage relative max-w-6xl mx-auto">
      {/* outer nice container */}
      <div className="mp3-shell relative rounded-[34px] border border-white/10 bg-white/[0.03] backdrop-blur-[14px] shadow-[0_35px_130px_rgba(0,0,0,0.70)] overflow-hidden">
        {/* soft sheen */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent opacity-50" />
        {/* inner ring */}
        <div className="pointer-events-none absolute inset-0 rounded-[34px] ring-1 ring-cyan-400/10" />

        <div className="relative p-6 md:p-8">
          {/* stage height */}
          <div className="relative mp3-viewport h-[520px] md:h-[560px]">
            {/* CARD 1 */}
            <article className="mp3-card mp3-card1 absolute top-1/2 left-1/2 w-[94%] md:w-[64%] lg:w-[52%] -translate-x-1/2 -translate-y-1/2">
              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#05040b]/40 shadow-[0_25px_90px_rgba(0,0,0,0.65)]">
                <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-cyan-400/15" />
                <header className="px-6 pt-6 pb-4 md:px-8">
                  <p className="text-blue-400/90 tracking-widest text-xs font-semibold">REAL ESTATE</p>
                  <h3 className="text-3xl md:text-4xl font-semibold text-white mt-2">CI Grand</h3>
                </header>

                <div className="px-4 pb-6 md:px-6">
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black">
                    <div className="aspect-video">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://my.matterport.com/show/?m=W7z5TJPfsJS"
                        title="CI Grand – Matterport Tour"
                        frameBorder="0"
                        allow="xr-spatial-tracking; fullscreen"
                        allowFullScreen
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* CARD 2 */}
            <article className="mp3-card mp3-card2 absolute top-1/2 left-1/2 w-[94%] md:w-[64%] lg:w-[52%] -translate-x-1/2 -translate-y-1/2">
              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#05040b]/40 shadow-[0_25px_90px_rgba(0,0,0,0.65)]">
                <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-cyan-400/15" />
                <header className="px-6 pt-6 pb-4 md:px-8">
                  <p className="text-blue-400/90 tracking-widest text-xs font-semibold">REAL ESTATE</p>
                  <h3 className="text-3xl md:text-4xl font-semibold text-white mt-2">CI Estate The Park</h3>
                </header>

                <div className="px-4 pb-6 md:px-6">
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black">
                    <div className="aspect-video">
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://my.matterport.com/show/?m=icGMBANVL1Y"
                        title="CI Estate The Park – Matterport Tour"
                        frameBorder="0"
                        allow="xr-spatial-tracking; fullscreen"
                        allowFullScreen
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* subtle center guide glow (optional) */}
            <div className="pointer-events-none absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
       

    </main>
  );
};






export default Virtualtour;
