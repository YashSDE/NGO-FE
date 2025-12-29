
import React, {
  useLayoutEffect,
  useRef,
  useEffect,
  type ReactNode,
} from "react";
import { gsap } from "gsap";

interface HeroGsapCardProps {
  children: ReactNode;
}

const HeroGsapCard: React.FC<HeroGsapCardProps> = ({ children }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const primaryColor = useRef<string>("hsl(var(--primary))");

  // Read primary color from CSS variables (Shadcn/Tailwind theme)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = getComputedStyle(document.documentElement);
    const primary = root.getPropertyValue("--primary").trim(); // "199 98% 48%", etc.
    if (primary) {
      primaryColor.current = `hsl(${primary})`;
    }
  }, []);

  useLayoutEffect(() => {
    if (!cardRef.current) return;

    const ctx = gsap.context(() => {
      // Entrance animation for the whole card
      gsap.from(".hero-card-outer", {
        opacity: 0,
        scale: 0.94,
        y: 60,
        duration: 1.1,
        ease: "power3.out",
      });

      // Gentle float + subtle 3D tilt
      gsap.to(".hero-card-outer", {
        y: "+=18",
        rotateX: -4,
        rotateY: 6,
        transformPerspective: 900,
        duration: 5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      // Glow pulse on border
      gsap.to(".hero-card-outer", {
        boxShadow: `0 0 35px ${primaryColor.current}55, 0 0 80px ${primaryColor.current}25`,
        duration: 3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      // Text stagger animation (.hero-animate inside card)
      const items = gsap.utils.toArray<HTMLElement>(".hero-animate");
      gsap.from(items, {
        y: 20,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.25,
      });

      // Bubble animation
      const bubbles = gsap.utils.toArray<HTMLElement>(".hero-bubble");
      bubbles.forEach((bubble, index) => {
        const baseDelay = index * 0.4;

        // Small pop-in
        gsap.from(bubble, {
          opacity: 0,
          scale: 0.4,
          duration: 0.8,
          delay: baseDelay,
          ease: "power2.out",
        });

        // Continuous float
        gsap.to(bubble, {
          y: "-=90",
          x: index % 2 === 0 ? "+=24" : "-=24",
          opacity: 0,
          scale: 1.2,
          duration: 5 + index,
          delay: baseDelay + 0.6,
          ease: "sine.inOut",
          repeat: -1,
          repeatDelay: 1.4,
          yoyo: false,
        });
      });
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative w-full max-w-5xl mx-auto">
      {/* OUTER SKEWED GLASS CARD */}
      <div
        ref={cardRef}
        className="
          hero-card-outer
          relative
          p-[2px]
          overflow-visible
          shadow-[0_0_40px_rgba(15,23,42,0.9)]
        "
        style={{
          borderRadius: "40px",
          backgroundImage: `linear-gradient(135deg, ${primaryColor.current}, rgba(15,23,42,0.98))`,
          transform: "skewX(-10deg)", // <<< unique shape: slanted rectangle
        }}
      >
        {/* INNER FROSTED SURFACE */}
        <div
          className="
            relative
            overflow-hidden
            backdrop-blur-2xl
            border border-white/10
          "
          style={{
            borderRadius: "38px",
            background:
              "radial-gradient(circle at top, rgba(15,23,42,0.9), rgba(15,23,42,0.4))",
            transform: "skewX(10deg)", // cancel skew so content looks straight
          }}
        >
          {/* BUBBLES */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="hero-bubble absolute -bottom-10 left-[12%] h-12 w-12 rounded-full blur-3xl opacity-60"
              style={{ background: primaryColor.current }}
            />
            <div
              className="hero-bubble absolute -bottom-16 left-[48%] h-16 w-16 rounded-full blur-3xl opacity-55"
              style={{ background: primaryColor.current }}
            />
            <div
              className="hero-bubble absolute -bottom-12 right-[10%] h-10 w-10 rounded-full blur-2xl opacity-70"
              style={{ background: primaryColor.current }}
            />
            <div
              className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-32 w-[70%] rounded-full blur-3xl opacity-40"
              style={{ background: primaryColor.current }}
            />
          </div>

          {/* CONTENT */}
          <div className="relative z-10 px-6 py-10 md:px-12 md:py-14">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroGsapCard;

