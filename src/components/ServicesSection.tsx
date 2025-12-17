import { useState, useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

//  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
// import { ScrollSmoother, ScrollTrigger } from "gsap/all";
// import { SplitText } from "gsap/all";
// import {services} from "../components/ui/index"////
// import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(ScrollTrigger);

type Service = {
  title: string;
  tagline: string;
  description: string;
  image: string;
};

const ServicesSection = () => {
  const [showLabel, setShowLabel] = useState(false);
  const [showAny, setShowAny] = useState(false);
  const [showDigital, setShowDigital] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showLine, setShowLine] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setTimeout(() => setShowLabel(true), 200);
    setTimeout(() => setShowAny(true), 600);
    setTimeout(() => setShowDigital(true), 1100);
    setTimeout(() => setShowSolution(true), 1600);
    setTimeout(() => setShowSubtitle(true), 2200);
    setTimeout(() => setShowLine(true), 2800);
  }, []);

  // Refresh after page assets load (helps Safari/iOS jumpiness)
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  const computePinType = () => {
    const docEl = document.documentElement;
    const style = getComputedStyle(docEl);
    return style.transform !== "none" || (style as any).webkitTransform
      ? "transform"
      : "fixed";
  };

  const services: Service[] = [
    {
      title: "Website Development",
      tagline: "Build Your Digital Presence",
      description:
        "We create stunning, user-friendly websites that reflect your brand and engage your audience. Our development process ensures a seamless experience across all devices.",
      image: "/web-dev1.png",
    },
    {
      title: "App Development",
      tagline: "Mobile Innovation at Your Fingertips",
      description:
        "Our team designs and develops intuitive mobile applications that offer superior user experiences. From concept to launch, we handle every aspect of app development.",
      image: "/app-dev2.png",
    },
    {
      title: "Social Media Marketing",
      tagline: "Amplify Your Brand Voice",
      description:
        "We create impactful social media campaigns that boost your brand's presence and engage your audience. Our strategies are designed to increase engagement, and conversions.",
      image: "/Scocial-M.png",
    },
    {
      title: "UI-UX Design",
      tagline: "Designing Seamless Experiences",
      description:
        "We craft intuitive and visually appealing user interfaces that enhance user satisfaction. Our UX design ensures every interaction is smooth and meaningful.",
      image: "/UI-UX.png",
    },
    {
      title: "Graphic Design",
      tagline: "Visual Storytelling Mastery",
      description:
        "Our creative graphic design services help your brand stand out. We produce eye-catching visuals that communicate your message effectively and leave a lasting impression.",
      image: "/img7.webp",
    },
    {
      title: "Videography",
      tagline: "Capture Your Brand's Story",
      description:
        "We provide professional videography services that capture your brand's story in a compelling way. Our videos are crafted to engage and inspire your audience.",
      image: "/videography.png",
    },
    {
      title: "Content Marketing",
      tagline: "Engage Through Valuable Content",
      description:
        "Our Content Marketing services focus on creating and distributing valuable, relevant, and consistent content to attract and engage your target audience.",
      image: "/content-gen.png",
    },
    {
      title: "Load Generation",
      tagline: "Explore Spaces Virtually",
      description:
        "Bring your business to life with our Virtual Tour services. We create immersive, 360-degree virtual tours that allow your customers to explore your physical space from the comfort of their own homes.",
      image: "/load-gen.png ",
    },
    {
      title: "Search Engine Optimization",
      tagline: "Rank Higher, Grow Faster",
      description:
        "Our SEO services enhance your online visibility and drive organic traffic to your website. We use proven strategies to improve your search engine rankings and attract potential customers.",
      image: "/SEO.png",
    },
    {
      title: "Virtual Video",
      tagline: "Build Your Brand Reputation",
      description:
        "Bring your business to life with our Virtual Tour services. We create immersive, 360-degree virtual tours that allow your customers to explore your physical space from the comfort of their own homes.",
      image: "/virtual-video.png",
    },
    {
      title: "Performance Marketing",
      tagline: "Results-Driven Campaigns",
      description:
        "Our Performance Marketing services focus on driving measurable results through data-driven strategies. We specialize in PPC advertising, social media campaigns, and affiliate marketing.",
      image: "/performance-M.png",
    },
    {
      title: "E-Mail Marketing",
      tagline: "Nurture Leads, Build Relationships",
      description:
        "Email Marketing is a powerful tool for nurturing leads and maintaining customer relationships. Our Email Marketing services include strategy development, content creation, and campaign management.",
      image: "/email-M.png",
    },
  ];

  /**
   * ✅ Card-by-card stagger pop (NO blur)
   * - Fade + move up + scale up + tiny rotate reset
   * - Triggered once when grid enters
   */
  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      ScrollTrigger.config({ ignoreMobileResize: true });

      const cards = gsap.utils.toArray<HTMLElement>(
        el.querySelectorAll(".service-card")
      );

      if (!cards.length) return;

      if (prefersReduced) {
        gsap.set(cards, { clearProps: "all", autoAlpha: 1 });
        return;
      }

      // ✅ base settings for better 3D + smoother rendering
      gsap.set(cards, {
        // transformPerspective:30,
        transformStyle: "preserve-3d",
        willChange: "transform, opacity, filter",
      });

      // ✅ initial state (with OPTIONAL blur)
      gsap.set(cards, {
        y: 70,
        scale: 0.92,
        rotationX: 10,
        rotationY: -6,
        autoAlpha: 0,
        filter: "blur(10px)", // ✅ blur enabled (reduce to 6px if you want softer)
        transformOrigin: "50% 70%",
        force3D: true,
      });

      // ✅ EACH card animates on its own trigger (not as a group)
      cards.forEach((card, i) => {
        gsap.to(card, {
          y: 0,
          scale: 1,
          rotationX: 1,
          rotationY: 1,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 0.1,
          ease: "expo.out",

          // ⭐ micro-delay makes same-row cards feel “one-by-one”, not all together
          delay: (i % 4) * 0.0001,

          scrollTrigger: {
            trigger: card,
            start: "top 95%",
            toggleActions: "play",
            once: true,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      };
    },
    { scope: sectionRef }
  );
  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
    >
      {/* ✅ FULL PAGE GLASS BACKGROUND (as you wanted) */}
      <div
        className="
          absolute inset-0
          backdrop-blur-lg
          bg-cyan-400/10
          border-y border-cyan-300/20
          shadow-[inset_0_0_80px_rgba(34,211,238,0.18)]
          pointer-events-none
        "
      />
      {/* ✅ Optional shine (page-level, not wrapping all cards) */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent" />

      {/* Animated Background Elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-purple-500/20 rounded-full blur-[120px] animate-pulse" />
      <div
        className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/20 rounded-full blur-[120px] animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-blue-500/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float-${i} ${5 + Math.random() * 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Floating Transparent Cubes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={`cube-${i}`}
            className="absolute w-6 h-6"
            style={{
              left: `${Math.random() * 90}%`,
              top: `${Math.random() * 90}%`,
              animation: `floatCube-${i} ${8 + Math.random() * 12}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 6}s`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Cube faces */}
            <div
              className="absolute w-6 h-6 border border-cyan-400/20 backdrop-blur-sm"
              style={{
                transform: "translateZ(3px) rotateX(0deg) rotateY(0deg)",
                background: "rgba(34, 211, 238, 0.08)",
                boxShadow: "0 0 8px rgba(34, 211, 238, 0.3)",
              }}
            />
            <div
              className="absolute w-6 h-6 border border-cyan-400/20 backdrop-blur-sm"
              style={{
                transform: "rotateY(90deg) translateZ(3px)",
                background: "rgba(34, 211, 238, 0.06)",
                boxShadow: "0 0 8px rgba(34, 211, 238, 0.2)",
              }}
            />
            <div
              className="absolute w-6 h-6 border border-cyan-400/20 backdrop-blur-sm"
              style={{
                transform: "rotateX(90deg) translateZ(3px)",
                background: "rgba(34, 211, 238, 0.06)",
                boxShadow: "0 0 8px rgba(34, 211, 238, 0.2)",
              }}
            />
            <div
              className="absolute w-6 h-6 border border-cyan-400/20 backdrop-blur-sm"
              style={{
                transform: "translateZ(-3px) rotateX(0deg) rotateY(0deg)",
                background: "rgba(34, 211, 238, 0.04)",
              }}
            />
            <div
              className="absolute w-6 h-6 border border-cyan-400/20 backdrop-blur-sm"
              style={{
                transform: "rotateY(-90deg) translateZ(3px)",
                background: "rgba(34, 211, 238, 0.04)",
              }}
            />
            <div
              className="absolute w-6 h-6 border border-cyan-400/20 backdrop-blur-sm"
              style={{
                transform: "rotateX(-90deg) translateZ(3px)",
                background: "rgba(34, 211, 238, 0.04)",
              }}
            />
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header with Animation */}
        <div className="text-center mb-16">
          {/* Section Label */}
          <span
            className="font-semibold text-sm uppercase tracking-wider mb-4 block"
            style={{
              color: "#22d3ee",
              opacity: showLabel ? 1 : 0,
              transform: showLabel ? "translateY(0)" : "translateY(-30px)",
              transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            WHAT WE OFFER
          </span>

          {/* Main Heading */}
          <h2
            className="text-5xl md:text-5xl lg:text-5xl"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: "1.4rem",
              position: "relative",
            }}
          >
            {/* "Any" */}
            <span
              style={{
                color: "#ffffff",
                opacity: showAny ? 1 : 0,
                transform: showAny ? "translateY(0) scale(1)" : "translateY(50px) scale(0.8)",
                filter: showAny ? "blur(0)" : "blur(15px)",
                transition: "all 1s cubic-bezier(0.34, 1.56, 0.64, 1)",
                textShadow:
                  "0 0 6px rgba(255, 255, 255, 0.3), 0 0 80px rgba(255, 255, 255, 0.1)",
                display: "inline-block",
                position: "relative",
                overflow: "hidden",
                paddingBottom: "0.3rem",
              }}
            >
              Any
              {showAny && (
                <span
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "-100%",
                    width: "100%",
                    height: "100%",
                    background:
                      "linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.7), transparent)",
                    animation: "shimmerCyan 2.5s ease-in-out infinite",
                    pointerEvents: "none",
                    filter: "blur(2px)",
                  }}
                />
              )}
            </span>

            {/* "Digital" */}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #22d3ee 0%, #3b82f6 50%, #8b5cf6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                opacity: showDigital ? 1 : 0,
                transform: showDigital ? "translateY(0) scale(1)" : "translateY(50px) scale(0.8)",
                filter: showDigital ? "blur(0) brightness(1.2)" : "blur(10px) brightness(1)",
                transition: "all 1s cubic-bezier(0.34, 1.56, 0.64, 1)",
                textShadow: "0 0 6px rgba(34, 211, 238, 0.5)",
                display: "inline-block",
                position: "relative",
                overflow: "hidden",
                paddingBottom: "0.5rem",
              }}
            >
              Digital
              {showDigital && (
                <span
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "-100%",
                    width: "100%",
                    height: "100%",
                    background:
                      "linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.4), transparent)",
                    animation: "shimmerCyan 2.5s ease-in-out infinite",
                    animationDelay: "0.4s",
                    pointerEvents: "none",
                    filter: "blur(2px)",
                  }}
                />
              )}
            </span>

            {/* "Solution" */}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #22d3ee 0%, #22d3ee 0%, #22d3ee 2%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                opacity: showSolution ? 1 : 0,
                transform: showSolution ? "translateY(0) scale(1)" : "translateY(50px) scale(0.8)",
                filter: showSolution ? "blur(0) brightness(1.2)" : "blur(10px) brightness(1)",
                transition: "all 1s cubic-bezier(0.34, 1.56, 0.64, 1)",
                textShadow: "0 0 6px rgba(34, 211, 238, 0.5)",
                display: "inline-block",
                position: "relative",
                overflow: "hidden",
                paddingBottom: "0.3rem",
              }}
            >
              Solution
              {showSolution && (
                <span
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "-100%",
                    width: "100%",
                    height: "100%",
                    background:
                      "linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.4), transparent)",
                    animation: "shimmerCyan 2.5s ease-in-out infinite",
                    animationDelay: "0.8s",
                    pointerEvents: "none",
                    filter: "blur(2px)",
                  }}
                />
              )}
            </span>
          </h2>

          <style>{`
            @keyframes shimmerCyan {
              0% { left: -100%; }
              100% { left: 200%; }
            }
            
            ${[...Array(20)]
              .map(
                (_, i) => `
              @keyframes float-${i} {
                0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
                10% { opacity: 1; }
                90% { opacity: 1; }
                100% { transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px); opacity: 0; }
              }
            `
              )
              .join("")}

            ${[...Array(12)]
              .map(
                (_, i) => `
              @keyframes floatCube-${i} {
                0% { transform: translateY(0) translateX(0) rotateX(0deg) rotateY(0deg) rotateZ(0deg); opacity: 0; }
                10% { opacity: 0.6; }
                50% { transform: translateY(-50vh) translateX(${Math.random() * 40 - 20}px) rotateX(180deg) rotateY(360deg) rotateZ(180deg); opacity: 0.4; }
                90% { opacity: 0.6; }
                100% { transform: translateY(-100vh) translateX(${Math.random() * 60 - 30}px) rotateX(360deg) rotateY(720deg) rotateZ(360deg); opacity: 0; }
              }
            `
              )
              .join("")}
          `}</style>

          <br />
          {/* Subtitle */}
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{
              color: "#ffffff",
              fontWeight: "300",
              letterSpacing: "0.02em",
              opacity: showSubtitle ? 1 : 0,
              transform: showSubtitle ? "translateY(0)" : "translateY(30px)",
              filter: showSubtitle ? "blur(0)" : "blur(10px)",
              transition: "all 0.9s ease-out",
            }}
          >
            From web development to digital marketing
          </p>

          {/* Decorative Line */}
          <div
            style={{
              height: "4px",
              background:
                "linear-gradient(90deg, transparent 0%, #22d3ee 50%, transparent 100%)",
              margin: "2rem auto 0",
              boxShadow: "0 0 20px rgba(34, 211, 238, 0.6)",
              width: showLine ? "150px" : "0",
              opacity: showLine ? 1 : 0,
              transition: "all 1s ease-out",
            }}
          />
        </div>

        {/* ✅ Services Grid (keep your className) */}
        <div className="services-pin-box grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

// ServiceCard component remains exactly the same...
const ServiceCard = ({ service, index }: { service: Service; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getAnimationDirection = (idx: number) => {
    const directions = ["bottom-left", "bottom-right", "top-left", "top-right"];
    return directions[idx % 4];
  };

  const animationDirection = getAnimationDirection(index);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isHovered) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      e.currentTarget.style.setProperty("--x", `${x}px`);
      e.currentTarget.style.setProperty("--y", `${y}px`);
    }
  };

  const getImageTransform = () => {
    if (!isHovered) return "translate(0, 0)";
    switch (animationDirection) {
      case "bottom-left":
        return "translate(-100%, 100%)";
      case "bottom-right":
        return "translate(100%, 100%)";
      case "top-left":
        return "translate(-100%, -100%)";
      case "top-right":
        return "translate(100%, -100%)";
      default:
        return "translate(0, 0)";
    }
  };

  const getContentTransform = () => {
    if (!isHovered) {
      switch (animationDirection) {
        case "bottom-left":
          return "translate(100%, -100%)";
        case "bottom-right":
          return "translate(-100%, -100%)";
        case "top-left":
          return "translate(100%, 100%)";
        case "top-right":
          return "translate(-100%, 100%)";
        default:
          return "translate(0, 0)";
      }
    }
    return "translate(0, 0)";
  };

  return (
    <div
      className="service-card relative h-96 rounded-2xl overflow-hidden group backdrop-blur-lg bg-cyan-400/10 border border-cyan-300/20 shadow-xl"
      style={{
        boxShadow:
          "0 6px 18px rgba(34, 211, 238, 0.14), 0 2px 8px rgba(34, 211, 238, 0.08)",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={(e) => {
        setIsHovered(true);
        handleMouseMove(e);
        e.currentTarget.style.boxShadow =
          "0 10px 26px rgba(34, 211, 238, 0.22), 0 4px 12px rgba(34, 211, 238, 0.12)";
      }}
      onMouseLeave={(e) => {
        setIsHovered(false);
        e.currentTarget.style.boxShadow =
          "0 6px 18px rgba(34, 211, 238, 0.14), 0 2px 8px rgba(34, 211, 238, 0.08)";
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-transparent" />

      <div className="p-6 space-y-2 relative z-20">
        <h3 className="text-xl font-bold bg-gradient-to-r from-[#e5e7eb] via-[#e5e7eb] to-[#e5e7eb] bg-clip-text text-transparent drop-shadow-[0_0_6px_rgba(213,180,108,0.35)]">
          {service.title}
        </h3>
        <p className="text-sm font-medium bg-gradient-to-r from-[#e5e7eb] via-[#e5e7eb] to-[#e5e7eb] bg-clip-text text-transparent drop-shadow-[0_0_4px_rgba(213,180,108,0.25)]">
          {service.tagline}
        </p>
      </div>

      <div
        className="absolute inset-0 overflow-hidden transition-all duration-700 ease-in-out"
        style={{
          zIndex: 10,
          transform: getImageTransform(),
          opacity: isHovered ? 0 : 1,
        }}
      >
        <img src={service.image} className="w-full h-full object-cover" alt={service.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/20 to-transparent"></div>
      </div>

      <div
        className="flex-1 transition-all duration-700 ease-in-out"
        style={{
          position: "absolute",
          top: "88px",
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 15,
          transform: getContentTransform(),
          opacity: isHovered ? 1 : 0,
        }}
      >
        <div className="h-full flex flex-col justify-between p-6 text-white relative bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950">
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-cyan-500/10 to-transparent"></div>
          <div className="flex-1 flex items-center py-4 relative z-10">
            <p className="text-sm leading-relaxed text-slate-300" style={{ color: "#e5e7eb" }}>
              {service.description}
            </p>
          </div>
          <div className="flex justify-center relative z-10">
            <button className="px-6 py-2.5 bg-cyan-500/20 backdrop-blur-sm rounded-full text-sm font-semibold text-cyan-400 hover:bg-cyan-500/30 transition-all duration-300 border border-cyan-500/30 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/20">
              Learn More →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
