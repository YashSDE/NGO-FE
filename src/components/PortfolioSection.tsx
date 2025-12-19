import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

const PortfolioSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // ✅ NEW refs for Idea 3
  const trackOuterRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);

  const projects = [
    { title: "Realtors", category: "WEBSITE DEVELOPMENT", image: "/realtor.webp" },
    { title: "Business Solutions", category: "VISITING CARDS", image: "/bussolns.webp" },
    { title: "Website Banners", category: "GRAPHIC DESIGNING", image: "/webbanner.webp" },
    { title: "Brands", category: "LOGO DESIGNS", image: "/brands.webp" },
    { title: "APPLICATION DEVELOPMENT", category: "Astrology App", image: "/Rastro.webp" },
    { title: "Promotions", category: "SOCIAL MEDIA ADS", image: "/last.webp" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.12 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // ✅ IDEA 3: Track moves horizontally + each card has vertical parallax (NO pin)
  useEffect(() => {
    if (!trackOuterRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const outer = trackOuterRef.current;
      const track = trackRef.current;
      const cards = cardRefs.current.filter(Boolean);

      const getScrollAmount = () => Math.max(0, track.scrollWidth - outer.clientWidth);

      const diagY = 280;

      gsap.set(track, { x: 0, y: 0 });

      gsap.to(track, {
        x: () => -getScrollAmount(),
        y: () => Math.min(diagY, getScrollAmount() * 0.6),
        ease: "none",
        scrollTrigger: {
          trigger: outer,
          start: "top 80%",
          end: () => `+=${getScrollAmount() + 500}`,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.forEach((card, i) => {
        const dir = i % 2 === 0 ? -1 : 1;
        const amp = 18 + (i % 3) * 10;

        gsap.to(card, {
          y: `+=${dir * amp}`,
          ease: "none",
          scrollTrigger: {
            trigger: outer,
            start: "top 80%",
            end: () => `+=${getScrollAmount() + 500}`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      ScrollTrigger.refresh();
      return () => ScrollTrigger.getAll().forEach((t) => t.kill());
    });

    return () => mm.revert();
  }, [projects.length]);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative overflow-hidden bg-gradient-to-b from-background via-background to-surface/30 pt-8 pb-14 md:pt-4 md:pb-16 -mt-16"
    >
      {/* Aurora background layers */}
      <div className="aurora-layer" />
      <div className="aurora-layer aurora-layer-2" />

      <div className="container mx-auto px-4 relative z-10">
        {/* ===== Header (UNCHANGED) ===== */}
        <div className="text-center mb-12 md:mb-14">
          <div className="mb-5 flex justify-center">
            <div className="inline-block relative">
              <h3 className="text-primary font-medium text-lg relative z-10 mt-4">
  {'Have a Look at our featured projects'.split(' ').map((word, wordIdx) => (
    <span key={wordIdx} className="inline-block mr-2">
      {word.split('').map((char, i) => (
        <span
          key={i}
          className="inline-block"
          style={{
            animation: isVisible ? `wave-up 1.5s ease-in-out ${(wordIdx * 3 + i) * 0.05}s infinite` : 'none'
          }}
        >
          {char}
        </span>
      ))}
    </span>
  ))}
</h3>

              <div
                className="absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-primary via-accent to-primary"
                style={{
                  animation: isVisible ? "drawLine 1s ease-out forwards" : "none",
                  animationDelay: "0.25s",
                  width: 0,
                }}
              />
            </div>
          </div>

          {/* ✅ UPDATED TITLE */}
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            {/* LINE 1: PURE WHITE */}
            <div className="block">
              <span className={`hero-title ${isVisible ? "is-on" : ""}`}>
                {"Unleashing the Power of".split("").map((char, idx) => (
                  <span
                    key={idx}
                    className="inline-block text-white"
                    style={{
                      animation: isVisible ? "letterCascade 0.5s ease-out forwards" : "none",
                      animationDelay: `${idx * 0.03}s`,
                      opacity: 0,
                      transform: "translateY(-50px) rotateX(90deg)",
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </span>
            </div>

            {/* LINE 2: BLUE GRADIENT + CONTINUOUS MOVE */}
            <div className="block mt-1">
  <span className={`hero-title ${isVisible ? "is-on" : ""}`}>
    {"Innovation and Creativity".split("").map((char, idx) => (
      <span
        key={idx}
        className="inline-block text-[#38bdf8]"   // ✅ solid blue
        style={{
          animation: isVisible ? "letterCascade 0.5s ease-out forwards" : "none",
          animationDelay: `${0.6 + idx * 0.03}s`,
          opacity: 0,
          transform: "translateY(-50px) rotateX(90deg)",
        }}
      >
        {char === " " ? "\u00A0" : char}
      </span>
    ))}
  </span>
</div>

          </h2>

          <p
            className={`mt-6 md:mt-7 text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            Explore our portfolio of successful projects that have helped businesses achieve their digital goals.
          </p>
        </div>

        {/* ===== IDEA 3 CARDS (UNCHANGED) ===== */}
        <div
          ref={trackOuterRef}
          className="hidden lg:block overflow-x-hidden overflow-y-visible px-10 pt-6 pb-32 min-h-[520px]"
        >
          <div ref={trackRef} className="flex gap-16 will-change-transform pr-16 py-10">
            {projects.map((project, index) => (
              <div key={index} ref={(el) => (cardRefs.current[index] = el)} className="min-w-[340px] max-w-[340px]">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-5 md:gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>

        <div
          className={`text-center mt-10 md:mt-12 transition-all duration-700 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Button variant="outline" className="rounded-full px-8 py-6 text-lg hover:scale-105 transition-transform">
            View All Projects
          </Button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes drawLine {
          from { width: 0; }
          to { width: 100%; }
        }
        @keyframes letterCascade {
          0% { opacity: 0; transform: translateY(-50px) rotateX(90deg); }
          50% { transform: translateY(10px) rotateX(-10deg); }
          100% { opacity: 1; transform: translateY(0) rotateX(0deg); }
        }

        /* ✅ ONE gradient animation only (no duplicates) */
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }

        .hero-title {
          position: relative;
          display: inline-block;
          padding: 2px 0;
          color: white;
          text-shadow: 0 0 18px rgba(255, 255, 255, 0.08);
          isolation: isolate;
        }

        /* ✅ Continuous gradient lives on the LINE wrapper (works perfectly) */
        .hero-title-gradient {
          background-image: linear-gradient(90deg, #3b82f6, #06b6d4, #3b82f6);
          background-size: 300% 100%;
          background-position: 0% 50%;
          animation: gradientMove 3.5s linear infinite;
        }

        /* Letters take gradient from parent (continuous movement) */
        .hero-title-gradient .gradient-letter {
          background: inherit;
          background-size: inherit;
          background-position: inherit;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }

        .hero-title::before {
          content: "";
          position: absolute;
          inset: -10px -18px;
          background: radial-gradient(
            50% 60% at 50% 50%,
            rgba(0, 255, 255, 0.12),
            rgba(0, 140, 255, 0.06),
            transparent 70%
          );
          filter: blur(18px);
          opacity: 0;
          transform: scale(0.96);
          pointer-events: none;
          z-index: -1;
        }

        .hero-title::after {
          content: "";
          position: absolute;
          inset: -8px -12px;
          background: linear-gradient(
            120deg,
            transparent 0%,
            rgba(255, 255, 255, 0.14) 35%,
            rgba(255, 255, 255, 0.0) 70%,
            transparent 100%
          );
          transform: translateX(-120%);
          opacity: 0;
          pointer-events: none;
          mix-blend-mode: screen;
        }

        .hero-title.is-on::before {
          opacity: 1;
          animation: titleGlow 1.1s ease-out forwards;
        }

        .hero-title.is-on::after {
          opacity: 1;
          animation: titleSweep 1.25s ease-out forwards;
          animation-delay: 0.25s;
        }

        @keyframes titleGlow {
          0% { opacity: 0; transform: scale(0.96); }
          100% { opacity: 1; transform: scale(1); }
        }

        @keyframes titleSweep {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(120%); }
        }

        .aurora-layer {
          position: absolute;
          inset: -35%;
          pointer-events: none;
          z-index: 0;
          background:
            radial-gradient(40% 30% at 20% 30%, rgba(0, 255, 255, 0.18), transparent 60%),
            radial-gradient(35% 30% at 70% 40%, rgba(0, 140, 255, 0.14), transparent 60%),
            radial-gradient(30% 25% at 50% 70%, rgba(120, 80, 255, 0.12), transparent 60%);
          filter: blur(52px);
          animation: aurora-float 10s ease-in-out infinite alternate;
          opacity: 0.9;
        }

        .aurora-layer-2 {
          opacity: 0.5;
          filter: blur(74px);
          animation-duration: 14s;
          animation-direction: alternate-reverse;
        }

        @keyframes aurora-float {
          0% { transform: translate3d(-2%, -2%, 0) scale(1.02); }
          100% { transform: translate3d(2%, 1%, 0) scale(1.06); }
        }

        .aurora-card {
          position: absolute;
          inset: -70px;
          border-radius: 999px;
          pointer-events: none;
          z-index: 0;
          opacity: 0.8;
          filter: blur(34px);
          background:
            radial-gradient(circle at 20% 30%, rgba(0, 255, 255, 0.22), transparent 55%),
            radial-gradient(circle at 80% 40%, rgba(0, 140, 255, 0.18), transparent 55%),
            radial-gradient(circle at 50% 80%, rgba(120, 80, 255, 0.16), transparent 55%);
          animation: card-aurora-float 8s ease-in-out infinite alternate;
        }

        .aurora-card-2 {
          opacity: 0.4;
          filter: blur(52px);
          animation-duration: 12s;
          animation-direction: alternate-reverse;
        }

        @keyframes card-aurora-float {
          0% { transform: translate3d(-8px, -10px, 0) scale(1.03); }
          100% { transform: translate3d(12px, 10px, 0) scale(1.1); }
        }

        .group:hover .aurora-card {
          opacity: 0.8;
        }
      `}</style>
    </section>
  );
};

const ProjectCard = ({ project }) => {
  return (
    <div className="group relative rounded-2xl">
      <div className="aurora-card" />
      <div className="aurora-card aurora-card-2" />

      <div
        className="relative z-10 rounded-2xl overflow-hidden
        border border-white/10 bg-background/70 backdrop-blur-md
        transition-transform duration-500 group-hover:-translate-y-1"
      >
        <div className="relative h-36 md:h-40 w-full overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover opacity-95 transition-transform duration-700 group-hover:scale-[1.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/18 via-accent/10 to-transparent" />

          <div className="absolute top-3 left-3">
            <span
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase px-3 py-1.5 rounded-full
              text-white/90 border border-white/15
              bg-gradient-to-r from-primary/40 via-accent/30 to-primary/40
              backdrop-blur"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
              {project.category}
            </span>
          </div>
        </div>

        <div className="p-4 md:p-5">
          <h3 className="font-heading text-base md:text-lg font-semibold leading-snug">
            <span className="relative inline-block">
              <span
                className="absolute -inset-2 rounded-lg opacity-0 blur-xl
                transition-opacity duration-500 group-hover:opacity-100
                bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.18),transparent_70%)]"
              />
              <span className="relative text-white/95">{project.title}</span>
              <span
                className="absolute left-0 -bottom-1 h-[2px] w-full origin-left scale-x-0
                transition-transform duration-500 group-hover:scale-x-100
                bg-gradient-to-r from-primary via-accent to-primary"
              />
            </span>
          </h3>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSection;
