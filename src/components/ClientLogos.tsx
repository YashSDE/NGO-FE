
import React, { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ClientLogos = () => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);

  const clients = useMemo(
    () => [
      {
        src: "/1B.webp",
        content: "Enterprise digital solutions",
        href: "https://example.com/enterprise",
      },
      { src: "/VR.webp", content: "Immersive VR platforms", href: "https://example.com/vr" },
      { src: "/3rd.webp", content: "AI-driven analytics", href: "https://example.com/ai" },
      { src: "/4th.webp", content: "Cloud infrastructure services", href: "https://example.com/cloud" },
      { src: "/5th.webp", content: "Fintech innovation partner", href: "https://example.com/fintech" },
      { src: "/6th.webp", content: "E-commerce growth solutions", href: "https://example.com/ecom" },
      { src: "/7th.webp", content: "Healthcare technology systems", href: "https://example.com/health" },
      { src: "/8th.webp", content: "EdTech learning platforms", href: "https://example.com/edtech" },
      { src: "/9th.webp", content: "Logistics optimization tools", href: "https://example.com/logistics" },
      { src: "/10th.webp", content: "Cybersecurity consulting", href: "https://example.com/cyber" },
      { src: "/11th.webp", content: "Marketing automation stack", href: "https://example.com/marketing" },
      { src: "/12th.webp", content: "Retail digital transformation", href: "https://example.com/retail" },
      { src: "/13th.webp", content: "Data engineering services", href: "https://example.com/data" },
      { src: "/14th.webp", content: "Startup acceleration partner", href: "https://example.com/startup" },
      { src: "/15th.webp", content: "SaaS product development", href: "https://example.com/saas" },
    ],
    []
  );

  useEffect(() => {
    if (!wrapRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".logo-card");

      // Initial entrance animation
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 8,
          scale: 0.99,
          filter: "blur(14px) saturate(0.7)",
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px) saturate(1)",
          duration: 1,
          ease: "power4.out",
          stagger: 0.05,
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      // Auto diagonal flip (keep as-is)
      const flipWrappers = gsap.utils.toArray<HTMLElement>(".flip-wrapper");

      flipWrappers.forEach((wrapper, i) => {
        const col = i % 5; // column index (5 columns in lg)
        const row = Math.floor(i / 5); // row index
        const diagonalDelay = (col + row) * 0.4; // diagonal wave timing

        gsap.to(wrapper, {
          rotateY: 180,
          duration: 1.6,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 70%",
            once: false,
          },
          delay: diagonalDelay,
          onComplete: () => {
            gsap.to(wrapper, {
              rotateY: 0,
              duration: 0.8,
              ease: "power2.inOut",
              delay: 2.4,
            });
          },
        });
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  // Hover halo + subtle scale (keep)
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const wrapper = e.currentTarget;
    const card = wrapper.querySelector(".logo-card") as HTMLElement | null;
    if (!card) return;

    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const halo = card.querySelector(".logo-halo");

    if (halo) {
      gsap.to(halo, {
        left: x,
        top: y,
        opacity: 1,
        duration: 0.18,
        ease: "power2.out",
      });
    }

    gsap.to(card, {
      scale: 1.01,
      duration: 0.18,
      ease: "power2.out",
    });
  };

  const onLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const wrapper = e.currentTarget;
    const card = wrapper.querySelector(".logo-card") as HTMLElement | null;
    if (!card) return;

    const halo = card.querySelector(".logo-halo");

    if (halo) {
      gsap.to(halo, {
        opacity: 0,
        duration: 0.25,
        ease: "power2.out",
      });
    }

    gsap.to(card, {
      scale: 1,
      duration: 0.3,
      ease: "power3.out",
    });
  };

  // ✅ Tap/click flip on card (but NOT when clicking the logo link)
  const flipCard = (wrapperEl: HTMLElement) => {
    // toggle based on current rotation (0 or 180)
    const current = Number(gsap.getProperty(wrapperEl, "rotateY")) || 0;
    const next = Math.abs(current) > 90 ? 0 : 180;

    gsap.to(wrapperEl, {
      rotateY: next,
      duration: 0.7,
      ease: "power2.inOut",
    });
  };

  const onCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // If user clicked the logo link, do NOT flip (let navigation happen)
    const target = e.target as HTMLElement;
    if (target.closest("a[data-logo-link='true']")) return;

    const wrapper = e.currentTarget.querySelector(".flip-wrapper") as HTMLElement | null;
    if (!wrapper) return;

    flipCard(wrapper);
  };

  const onCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Enter" && e.key !== " ") return;

    const target = e.target as HTMLElement;
    if (target.closest("a[data-logo-link='true']")) return;

    e.preventDefault();
    const wrapper = (e.currentTarget as HTMLElement).querySelector(".flip-wrapper") as HTMLElement | null;
    if (!wrapper) return;

    flipCard(wrapper);
  };

  return (
    <section className="relative py-16 border-y border-border/30 overflow-hidden">
      <div className="absolute inset-0 bg-surface/80" />

      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, hsl(var(--primary) / 0.28), transparent 65%)",
        }}
      />

      {/* Badge / Main Heading */}
      <div className="relative flex justify-center mb-10">
        <div className="relative inline-flex items-center px-10 py-4 rounded-full border border-border/40 bg-surface/50 backdrop-blur-lg shadow-md collab-badge animate-collab-borderGlow overflow-hidden">
          <span className="collab-sweep" aria-hidden="true" />
          <span className="relative z-10 font-semibold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-collab-shine text-xl md:text-2xl">
            Proud Collaborations
          </span>
        </div>
      </div>

      <div ref={wrapRef} className="relative">
        <div ref={railRef} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {clients.map((client, index) => {
            return (
              <div
                key={index}
                className="relative h-[120px] cursor-pointer"
                style={{ perspective: "1000px" }}
                onMouseMove={onMove}
                onMouseLeave={onLeave}
                onClick={onCardClick}
                onKeyDown={onCardKeyDown}
                role="button"
                tabIndex={0}
                aria-label={`Flip client card ${index + 1}`}
              >
                <div className="flip-wrapper relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
                  {/* FRONT — Logo Card */}
                  <div className="[backface-visibility:hidden] absolute inset-0">
                    <div
                      className="
                        logo-card group relative rounded-xl border border-border/40
                        bg-surface/70 backdrop-blur-xl h-full px-14 flex items-center justify-center
                        overflow-visible transition-all duration-300 ease-out
                        hover:shadow-[0_0_0_1px_rgba(56,189,248,0.45),_0_0_34px_rgba(56,189,248,0.65)]
                        active:shadow-[0_0_0_1px_rgba(56,189,248,0.55),_0_0_40px_rgba(56,189,248,0.75)]
                      "
                    >
                      {/* ✅ halo stays theme-blue (no golden glow) */}
                      <span className="logo-halo" aria-hidden="true" />

                      {/* ✅ Clicking logo redirects to website (opens new tab) */}
                      <a
                        data-logo-link="true"
                        href={client.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 inline-flex items-center justify-center"
                        aria-label={`Open client website ${index + 1}`}
                        onClick={(ev) => {
                          // stop bubbling so card doesn't flip
                          ev.stopPropagation();
                        }}
                        onPointerDown={(ev) => {
                          // also prevent flip on touch start
                          ev.stopPropagation();
                        }}
                      >
                        <img
                          src={client.src}
                          alt={`Client ${index + 1}`}
                          className="h-20 max-w-[170px] w-auto object-contain"
                          loading="lazy"
                        />
                      </a>
                    </div>
                  </div>

                  {/* BACK — Content */}
                  <div className="[backface-visibility:hidden] [transform:rotateY(180deg)] absolute inset-0 rounded-xl border border-border/40 bg-gradient-to-br from-primary/10 via-accent/10 to-surface/60 backdrop-blur-xl flex items-center justify-center px-4 text-center pointer-events-none">
                    <p className="text-sm leading-snug line-clamp-4 text-foreground/90">
                      {client.content}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* All Collaborations CTA */}
      <div className="relative flex justify-center mt-12">
        <a
          href="/collaborations"
          className="group relative inline-flex items-center px-12 py-4 rounded-full border border-border/40 bg-surface/50 backdrop-blur-lg shadow-md overflow-hidden transition-all duration-500 hover:border-primary/60 hover:bg-surface/80 hover:shadow-[0_0_0_1px_rgba(56,189,248,0.4),_0_0_35px_rgba(56,189,248,0.6)]"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_30%_30%,hsl(var(--primary)/0.35),transparent_60%)] transition-opacity duration-500"
          />
          <span className="collab-sweep" aria-hidden="true" />

          <span className="relative z-10 font-semibold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary animate-collab-shine text-base md:text-lg">
            All Collaborations →
          </span>
        </a>
      </div>
    </section>
  );
};

export default ClientLogos;
