import React, { useEffect, useRef, useCallback } from "react";
import { MessageSquare, Lightbulb, Code2, Rocket } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(SplitText);
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Step = {
    title: string;
    description: string;
    icon: React.ElementType;
    image?: string;
};

const steps: Step[] = [
    {
        icon: MessageSquare,
        title: "Streamlined Operations",
        description:
            "Efficient app solutions that automate processes and help improve your overall business productivity.",
        image:
            "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop",
    },
    {
        icon: Lightbulb,
        title: "Competitive Advantage",
        description:
            "Innovative app features that give your business a competitive advantage and set you apart from competitors.",
        image:
            "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop",
    },
    {
        icon: Code2,
        title: "Real-Time Communication",
        description:
            "Real-time communication features like chat, notifications, and live updates to keep users informed and engaged.",
        image:
            "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=300&fit=crop",
    },
    {
        icon: Rocket,
        title: "Data-Driven Insights",
        description:
            "Advanced analytics and data-driven insights to understand user behavior and make smarter business decisions.",
        image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
    },
];

const AppBenefitsSection = () => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const sectionRef = useRef<HTMLElement | null>(null);
    const cardsRef = useRef<HTMLDivElement[]>([]);
    const gridRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const particlesCanvasRef = useRef<HTMLCanvasElement>(null);

    // Mouse follow animation for cards (unchanged)
    useEffect(() => {
        let firstEnter: { [key: number]: boolean } = {};

        const handleMouseEnter = (e: React.MouseEvent, index: number) => {
            const el = e.currentTarget as HTMLElement;
            const image = el.querySelector(".swipeimage") as HTMLElement;

            if (!image) return;

            firstEnter[index] = true;

            const rect = el.getBoundingClientRect();
            const setX = gsap.quickTo(image, "x", { duration: 0.4, ease: "power3" });
            const setY = gsap.quickTo(image, "y", { duration: 0.4, ease: "power3" });

            const align = (e: MouseEvent) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - image.offsetWidth / 2;
                const y = e.clientY - rect.top - image.offsetHeight / 2;

                if (firstEnter[index]) {
                    setX(x, x);
                    setY(y, y);
                    firstEnter[index] = false;
                } else {
                    setX(x);
                    setY(y);
                }
            };

            gsap.to(image, { autoAlpha: 1, duration: 0.2 });
            (el as any).alignHandler = align;
            document.addEventListener("mousemove", align);
            align({ clientX: e.clientX, clientY: e.clientY } as any);
        };

        const handleMouseLeave = (e: React.MouseEvent) => {
            const el = e.currentTarget as HTMLElement;
            const image = el.querySelector(".swipeimage") as HTMLElement;
            if (image) {
                gsap.to(image, { autoAlpha: 0, duration: 0.2 });
                if ((el as any).alignHandler) {
                    document.removeEventListener("mousemove", (el as any).alignHandler);
                }
            }
        };

        const timeoutId = setTimeout(() => {
            const cards = cardsRef.current.filter(Boolean);
            cards.forEach((card, index) => {
                card.addEventListener("mouseenter", (e) => handleMouseEnter(e as any, index));
                card.addEventListener("mouseleave", handleMouseLeave);
            });
        }, 100);

        return () => {
            clearTimeout(timeoutId);
            const cards = cardsRef.current.filter(Boolean);
            cards.forEach((card) => {
                card.removeEventListener("mouseenter", handleMouseEnter as any);
                card.removeEventListener("mouseleave", handleMouseLeave as any);
                if ((card as any).alignHandler) {
                    document.removeEventListener("mousemove", (card as any).alignHandler);
                }
            });
        };
    }, []);

    // Video autoplay (unchanged)
    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            video.muted = true;
            video.playsInline = true;
            video.preload = "auto";

            const playVideo = () => {
                video.play().catch(e => {
                    console.log("Autoplay blocked, waiting for interaction:", e);
                });
            };

            playVideo();
        }
    }, []);

    // In-view observer (unchanged)
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) entry.target.classList.add("in-view");
                });
            },
            { threshold: 0.3 }
        );

        if (containerRef.current) observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    // GSAP animations (unchanged)
    useGSAP(() => {
        const el = sectionRef.current;
        if (!el || !gridRef.current) return;

        const cards = cardsRef.current.filter(Boolean);
        if (!cards.length) return;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: gridRef.current,
                start: "top 25%",
                end: "bottom 30%",
                scrub: 0.5,
                pin: gridRef.current,
            },
        });

        cards.forEach((card, i) => {
            tl.fromTo(
                card,
                {
                    x: "-120%",
                    autoAlpha: 0,
                    scale: 0.85,
                },
                {
                    x: "0%",
                    autoAlpha: 1,
                    scale: 1,
                    duration: 0.1,
                    ease: "power2.out",
                },
                i * 0.025
            );
        });

        cards.forEach((card) => {
            card.addEventListener("mouseenter", () => {
                gsap.to(card, {
                    scale: 1.05,
                    duration: 0.4,
                    ease: "power2.out",
                });
            });
            card.addEventListener("mouseleave", () => {
                gsap.to(card, {
                    scale: 1,
                    duration: 0.4,
                    ease: "power2.out",
                });
            });
        });

        const prefersReduced =
            window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
        if (!prefersReduced) {
            [1, 3].forEach((index) => {
                const card = cards[index];
                if (card) {
                    gsap.to(card, {
                        y: -15,
                        duration: 0.6,
                        ease: "sine.inOut",
                        yoyo: true,
                        repeat: -1,
                    });
                }
            });
        }
    }, { scope: sectionRef });

    return (
        <section
            ref={sectionRef}
            className="relative py-16 md:py-20 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden"
        >
            <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .subtitle { opacity: 0; transform: translateY(30px); }
        .in-view .subtitle { animation: fadeSlideUp 0.8s ease-out forwards; }
        .word {
          display: inline-block; opacity: 0; transform: translateY(50px);
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .in-view .word { animation: fadeSlideUp 0.8s ease-out forwards, float 3s ease-in-out infinite; }
        .word:hover { transform: translateY(-8px) scale(1.05); }
        .word-0 { animation-delay: 0.3s; animation-fill-mode: both; }
        .word-1 { animation-delay: 0.5s; animation-fill-mode: both; }
        .word-2 { animation-delay: 0.7s; animation-fill-mode: both; }
        .word-3 { animation-delay: 0.9s; animation-fill-mode: both; }
        .word-4 { animation-delay: 1.1s; animation-fill-mode: both; }
        .white-text {
          color: white; transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
          text-shadow: 0 0 0px rgba(255, 255, 255, 0); display: inline-block;
        }
        .cyan-text {
          background: linear-gradient(135deg, #22d3ee, #3b82f6, #06b6d4);
          background-size: 200% 200%; -webkit-background-clip: text; background-clip: text;
          color: transparent; transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
          text-shadow: 0 0 0px rgba(34, 211, 238, 0); display: inline-block;
        }
        .word:hover .white-text {
          background: linear-gradient(135deg, #22d3ee, #3b82f6, #06b6d4);
          background-size: 200% 200%; -webkit-background-clip: text; background-clip: text;
          color: transparent; text-shadow: 0 0 40px rgba(34, 211, 238, 0.7), 0 0 80px rgba(34, 211, 238, 0.4);
          filter: brightness(1.3); animation: gradientShift 2s ease infinite;
        }
        .word:hover .cyan-text {
          background: white; -webkit-background-clip: text; background-clip: text;
          color: transparent; text-shadow: 0 0 40px rgba(255, 255, 255, 0.9), 0 0 80px rgba(255, 255, 255, 0.5);
          filter: brightness(1.5);
        }
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .glow-ring, .particle {
          position: absolute; width: 4px; height: 4px; background: #22d3ee;
          border-radius: 50%; opacity: 0; pointer-events: none;
        }
        .word:hover .particle { animation: particleFloat 1.5s ease-out forwards; }
        .particle-1 { top: 0; left: 0; animation-delay: 0s !important; }
        .particle-2 { top: 0; right: 0; animation-delay: 0.1s !important; }
        .particle-3 { bottom: 0; left: 0; animation-delay: 0.2s !important; }
        .particle-4 { bottom: 0; right: 0; animation-delay: 0.3s !important; }
        @keyframes particleFloat {
          0% { opacity: 1; transform: translate(0, 0) scale(1); }
          100% { opacity: 0; }
        }
        .floating { animation: float 2s ease-in-out infinite; }
        .word-container { position: relative; display: inline-block; padding: 0 8px; }
        .card-shine {
          position: absolute; inset: -2px; border-radius: 16px;
          background: linear-gradient(90deg, rgba(34,211,238,0.35), rgba(59,130,246,0.18), rgba(99,102,241,0.25));
          opacity: 0.6; filter: blur(0.4px); transition: opacity 300ms ease; pointer-events: none;
        }
        .group:hover .card-shine { opacity: 1; }
        .card-glow {
          position: absolute; inset: 0; border-radius: 16px;
          background: radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%),
            rgba(34,211,238,0.16), rgba(59,130,246,0.10), transparent 55%);
          opacity: 0; transition: opacity 250ms ease; pointer-events: none;
        }
        .group:hover .card-glow { opacity: 1; }
        .swipeimage {
          position: absolute !important; top: 0 !important; left: 0 !important;
          width: 100% !important; height: 100% !important;
          background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, rgba(34,211,238,0.6) 100%) !important;
          background-size: 300% 100% !important; opacity: 0 !important; pointer-events: none !important;
          border-radius: inherit !important; will-change: transform !important;
          transform: translate(-50%, -50%) !important; z-index: 20;
        }
        .group { perspective: none; transform-style: flat; }
        
        /* Video styles */
        .video-bg {
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          z-index: -3 !important;
          opacity: 0.15 !important;
          mix-blend-mode: screen !important;
          pointer-events: none !important;
        }
        
        /* ✨ NEW Falling Particles */
        .falling-particle {
          position: absolute;
          w-1 h-1;
          width: 2px;
          height: 2px;
          background: rgba(34, 211, 238, 0.4);
          border-radius: 50%;
          pointer-events: none;
        }
      `}</style>

            <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute left-1/2 top-25 h-56 w-[70%] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
                <div className="absolute bottom-0 left-10 h-44 w-72 rounded-full bg-blue-500/10 blur-3xl" />
                <div className="absolute bottom-0 right-10 h-44 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
            </div>

            <div className="container mx-auto px-4">
                <div className="mt-16 md:mt-20">
                    <div ref={containerRef} className="text-center mb-8">
                        <span className="subtitle text-cyan-400 font-medium text-lg md:text-xl mb-6 block tracking-wider uppercase floating">
                            How App Development Can Help You
                        </span>
                        <br />
                        <h3 className="font-bold text-3xl md:text-2xl lg:text-3xl leading-tight">
                            <span className="word word-0 mr-3">
                                <span className="word-container">
                                    <span className="white-text">Elevate Your</span>
                                    <span className="glow-ring"></span>
                                    <span className="particle particle-1"></span>
                                    <span className="particle particle-2"></span>
                                    <span className="particle particle-3"></span>
                                    <span className="particle particle-4"></span>
                                </span>
                            </span>
                            <span className="word word-1 mr-3">
                                <span className="word-container">
                                    <span className="white-text">Business with</span>
                                    <span className="glow-ring"></span>
                                    <span className="particle particle-1"></span>
                                    <span className="particle particle-2"></span>
                                    <span className="particle particle-3"></span>
                                    <span className="particle particle-4"></span>
                                </span>
                            </span>
                            <span className="word word-1 mr-3">
                                <span className="word-container">
                                    <span className="white-text">State of the</span>
                                    <span className="glow-ring"></span>
                                    <span className="particle particle-1"></span>
                                    <span className="particle particle-2"></span>
                                    <span className="particle particle-3"></span>
                                    <span className="particle particle-4"></span>
                                </span>
                            </span>
                            <span className="word word-1 mr-3">
                                <span className="word-container">
                                    <span className="white-text">Art Mobile</span>
                                    <span className="glow-ring"></span>
                                    <span className="particle particle-1"></span>
                                    <span className="particle particle-2"></span>
                                    <span className="particle particle-3"></span>
                                    <span className="particle particle-4"></span>
                                </span>
                            </span>
                            <br />
                            <span className="word word-2 mr-3">
                                <span className="word-container">
                                    <span className="white-text">Applications</span>
                                    <span className="glow-ring"></span>
                                    <span className="particle particle-1"></span>
                                    <span className="particle particle-2"></span>
                                    <span className="particle particle-3"></span>
                                    <span className="particle particle-4"></span>
                                </span>
                            </span>
                            <br className="hidden md:block" />
                        </h3>
                    </div>

                    {/* ✨ ULTIMATE BACKGROUND LAYER STACK */}
                    <div className="mb-8 md:mb-12 relative min-h-[600px]">
                        {/* Video Background - z-index: -3 */}
                        <video
                            ref={videoRef}
                            className="video-bg"
                            loop
                            muted
                            playsInline
                            preload="auto"
                        >
                            <source src="/process.mp4" type="video/mp4" />
                            Video not supported.
                        </video>

                        {/* ✨ NEW Falling Particles - z-index: -2 */}
                        <div className="absolute inset-0 overflow-hidden -z-20">
                            {[...Array(20)].map((_, i) => {
                                const startLeft = Math.random() * 100;
                                const drift = (Math.random() - 0.5) * 20;
                                return (
                                    <div
                                        key={`falling-particle-${i}`}
                                        className="falling-particle"
                                        style={{
                                            left: `${startLeft}%`,
                                            animation: `floatDown${i} ${8 + Math.random() * 15}s linear infinite`,
                                            animationDelay: `${Math.random() * 8}s`,
                                        }}
                                    >
                                        <style>{`
                      @keyframes floatDown${i} {
                        0% { transform: translate(0, -20px); opacity: 0; }
                        10% { opacity: 1; }
                        90% { opacity: 1; }
                        100% { transform: translate(${drift}px, calc(100vh + 20px)); opacity: 0; }
                      }
                    `}</style>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Canvas Particles - z-index: -1 */}
                        <canvas ref={particlesCanvasRef} className="particles-canvas absolute inset-0 w-full h-full z-[-1] pointer-events-none" />

                        {/* Cards Grid - z-index: 10 */}
                        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                            {steps.map((step, index) => (
                                <div
                                    key={index}
                                    className="relative group overflow-hidden rounded-2xl"
                                    ref={(node) => {
                                        if (node) cardsRef.current[index] = node;
                                    }}
                                    onMouseMove={(e) => {
                                        const target = e.currentTarget as HTMLDivElement;
                                        const rect = target.getBoundingClientRect();
                                        const mx = ((e.clientX - rect.left) / rect.width) * 100;
                                        const my = ((e.clientY - rect.top) / rect.height) * 100;
                                        target.style.setProperty("--mx", `${mx}%`);
                                        target.style.setProperty("--my", `${my}%`);
                                    }}
                                >
                                    <div className="swipeimage" />
                                    {index < steps.length - 1 && (
                                        <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-cyan-400/50 to-transparent z-0" />
                                    )}
                                    <div className="card-shine" />

                                    <div
                                        className="relative z-10 h-full rounded-2xl
                      bg-gradient-to-br from-cyan-900/25 via-cyan-800/15 to-slate-900/40
                      backdrop-blur-xl
                      border border-cyan-400/25
                      shadow-[0_8px_32px_-8px_rgba(34,211,238,0.3)]
                      transition-all duration-500
                      flex flex-col
                      overflow-hidden
                      group-hover:bg-gradient-to-br group-hover:from-cyan-900/35 group-hover:via-cyan-800/25 group-hover:to-slate-900/50
                      group-hover:border-cyan-400/50
                      group-hover:shadow-[0_20px_80px_-15px_rgba(34,211,238,0.6),0_0_40px_rgba(34,211,238,0.2)]
                      group-hover:-translate-y-3
                      group-hover:scale-[1.02]"
                                    >
                                        <div className="card-glow" />

                                        {step.image && (
                                            <div className="relative w-full h-56 overflow-hidden">
                                                <img
                                                    src={step.image}
                                                    alt={step.title}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
                                            </div>
                                        )}

                                        <div className="p-8 flex flex-col flex-grow">
                                            <h3 className="font-heading text-xl font-bold text-white mb-4 transition-colors duration-300 group-hover:text-cyan-300 text-left">
                                                {step.title}
                                            </h3>
                                            <p className="text-slate-300/90 text-base leading-relaxed text-left">
                                                {step.description}
                                            </p>
                                        </div>

                                        <div className="pointer-events-none absolute inset-x-8 bottom-6 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AppBenefitsSection;
