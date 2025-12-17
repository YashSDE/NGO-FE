import { useEffect, useRef, useState } from "react";

const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showAny, setShowAny] = useState(false); // Added for animation control
  const statsRef = useRef<HTMLDivElement>(null);

  // ✅ ADDED: about section observer (for word flip on scroll-in)
  const aboutRef = useRef<HTMLDivElement>(null);
  const [aboutVisible, setAboutVisible] = useState(false);

  const stats = [
    { number: 5, suffix: "+", label: "YEARS IN MARKET" },
    { number: 106, suffix: "+", label: "PROJECTS DONE" },
    { number: 100, suffix: "+", label: "HAPPY CLIENTS" },
    { number: 55, suffix: "+", label: "BRAND EMPOWERED" },
  ];

  // ✅ ADDED: animated values state (starts from 0 on refresh)
  const [animatedStats, setAnimatedStats] = useState<number[]>(
    stats.map(() => 0)
  );

  // ✅ ADDED: count-up helper
  const animateCount = (
    start: number,
    end: number,
    duration: number,
    setValue: (val: number) => void
  ) => {
    const startTime = performance.now();

    const update = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const value = Math.floor(progress * (end - start) + start);
      setValue(value);

      if (progress < 1) requestAnimationFrame(update);
    };

    requestAnimationFrame(update);
  };

  // ✅ ADDED: trigger word flip only when About section becomes visible (once)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAboutVisible(true);
          observer.disconnect(); // run once
        }
      },
      { threshold: 0.3 }
    );

    if (aboutRef.current) observer.observe(aboutRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setShowAny(true); // Trigger the floating animation

          // ✅ ADDED: animate numbers 0 -> target (only once) with staggered timing
          stats.forEach((stat, index) => {
            setTimeout(() => {
              animateCount(0, stat.number, 1500 + index * 200, (val) => {
                setAnimatedStats((prev) => {
                  const copy = [...prev];
                  copy[index] = val;
                  return copy;
                });
              });
            }, index * 150); // Staggered start for each stat
          });

          observer.disconnect(); // ✅ ensures it runs once
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-[#050814]">
      {/* Animated Background Elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-purple-500/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }} />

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

      {/* BIG Normal Cube - Top to Bottom + Small Cubes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* BIG Cube */}
        <div
          className="absolute bg-cyan-500/15 backdrop-blur-md border-2 border-cyan-400/40 rounded-xl shadow-2xl shadow-cyan-500/30"
          style={{
            width: '80px',
            height: '80px',
            left: '15%',
            top: '-15%',
            animation: 'bigCubeFloat 18s ease-in-out infinite',
            animationDelay: '1s',
          }}
        />

        {/* Small Cubes following the big one */}
        {[...Array(6)].map((_, i) => (
          <div
            key={`smallcube-${i}`}
            className="absolute bg-cyan-400/20 backdrop-blur-sm border border-cyan-400/30 rounded-lg shadow-xl shadow-cyan-500/20"
            style={{
              width: '20px',
              height: '20px',
              left: `${25 + i * 8}%`,
              top: `${-10 + i * 2}%`,
              animation: `smallCubeFloat${i} ${18 + i * 0.5}s ease-in-out infinite`,
              animationDelay: `${1 + i * 0.3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 py-14 md:py-20 z-10">
        {/* ============================================================
            1) MISSION/VISION/ABOUT SECTION (3 containers)
         =========================================================== */}
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-12">
          {/* LEFT BIG CARD - Responsive height */}
          <div className="lg:col-span-8 w-full">
            <div
              className="
    relative overflow-hidden rounded-3xl
    bg-[#070b1a]
    border border-cyan-400/15
    shadow-[0_22px_60px_-25px_rgba(34,211,238,0.38)]
    min-h-[400px] sm:min-h-[500px] md:min-h-[580px] lg:min-h-[733px]
    -translate-x-2 sm:-translate-x-3 md:-translate-x-5
    transition-transform
    flex items-center
  "
            >
              {/* =======================
      BACKGROUND VIDEO
  ======================= */}
              <video
                className="absolute inset-0 w-full h-full object-cover opacity-20"
                src="/V6.mp4"
                autoPlay
                loop
                muted
                playsInline
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#050814]/65 via-[#050814]/45 to-[#050814]/30" />

              {/* =======================
      CONTENT
  ======================= */}
              <div
                ref={aboutRef}
                className="relative z-10 flex h-full flex-col justify-center p-6 sm:p-8 md:p-10 lg:p-14 w-full"
              >
                <p className="mb-3 sm:mb-4 text-xs sm:text-sm font-semibold tracking-widest text-cyan-400 opacity-0 data-[visible=true]:opacity-100 transition-all duration-700 delay-100">
                  ABOUT US
                </p>

                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight text-cyan-300 font-medium mb-4 sm:mb-0">
                  <span className="inline-flex gap-x-2 sm:gap-x-3 flex-wrap">
                    <span className={`inline-block ${aboutVisible ? 'animate-floatDown' : 'opacity-0 -translate-y-12 scale-90'}`}>
                      Inspire,
                    </span>
                    <span className={`inline-block ${aboutVisible ? 'animate-floatDown' : 'opacity-0 -translate-y-12 scale-90'}`}>
                      Transform,
                    </span>
                    <span className={`inline-block ${aboutVisible ? 'animate-floatDown' : 'opacity-0 -translate-y-12 scale-90'}`}>
                      Succeed
                    </span>
                  </span>
                </h2>

                <br />

                <p
                  className={`text-base sm:text-lg max-w-md sm:max-w-2xl mx-auto mt-4 ${aboutVisible ? 'animate-floatUp' : 'opacity-0 translate-y-8 scale-95'}`}
                  style={{
                    color: "#ffffff",
                    fontWeight: "500",
                    lineHeight: "1.6",
                    transition: "all 1s cubic-bezier(0.34, 1.56, 0.64, 1)",
                  }}
                >
                  We inspire brands through bold ideas and meaningful innovation that capture attention and spark connection. We transform businesses with powerful digital marketing and advanced IT solutions designed to elevate performance and redefine growth. We help you succeed by combining strategy, creativity, and technology to dominate the digital landscape and achieve lasting impact.
                </p>

                <div className={`mt-6 sm:mt-8 w-full flex justify-center ${aboutVisible ? 'animate-floatUp delay-700' : 'opacity-0 translate-y-8 scale-95'}`}>
                  <button
                    className="
          rounded-full px-5 sm:px-7 py-2.5 sm:py-3 text-xs sm:text-sm font-bold tracking-wider text-white
          bg-gradient-to-r from-cyan-400 to-blue-500
          shadow-[0_2px_2px_-10px_rgba(0,211,238,0.7)]
          hover:brightness-95 active:scale-[0.98]
          transition-all duration-300
          w-full sm:w-auto max-w-xs
        "
                  >
                    LEARN MORE
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT TWO STACKED CARDS - Stack on mobile, side-by-side on desktop */}
          <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-6 w-full">
            {/* OUR VISION */}
            <div className="group relative rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#070b1a]/90 via-[#0a0f2a]/80 to-[#070b1a]/90 border border-cyan-400/20 shadow-[0_0_0_1px_rgba(34,211,238,0.2)] shadow-[0_18px_45px_-15px_rgba(34,211,238,0.15)] backdrop-blur-sm flex-1 min-h-[200px] overflow-hidden hover:shadow-[0_25px_60px_-20px_rgba(34,211,238,0.3)] transition-all duration-700 ease-out hover:border-cyan-400/40 hover:bg-gradient-to-br hover:from-[#070b1a]/95 hover:to-[#0a1428]/90">

              {/* =======================
      BACKGROUND VIDEO
  ======================= */}
              <video
                className="absolute inset-0 w-full h-full object-cover opacity-15"
                src="/vision.mp4"
                autoPlay
                loop
                muted
                playsInline
              />

              {/* Animated glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse"></div>

              {/* Floating icon */}
              <div className="absolute top-4 right-4 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-2xl backdrop-blur-sm border border-cyan-400/30 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>

              {/* =======================
      CONTENT
  ======================= */}
              <div className="relative z-10">
                <p className="text-xs sm:text-sm font-bold tracking-[0.3em] uppercase text-cyan-300/80 mb-3 bg-gradient-to-r from-cyan-400/50 to-blue-400/50 bg-clip-text bg-[length:100%_100%] group-hover:bg-[length:200%_100%] animate-gradient-x">
                  OUR VISION
                </p>

                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-tight mb-4 bg-gradient-to-r from-cyan-300 via-white to-blue-300 bg-clip-text text-transparent group-hover:scale-[1.02] transition-transform duration-500">
                  Help Businesses <span className="text-cyan-400">Grow</span> More
                </h3>

                <p
                  className="text-sm sm:text-base max-w-md leading-relaxed tracking-wide opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    color: "#e2e8f0",
                    fontWeight: "500",
                    lineHeight: "1.7",
                  }}
                >
                  We empower businesses with cutting-edge digital marketing and IT solutions,
                  driving exponential growth through innovation and precision.
                </p>
              </div>

              {/* Subtle bottom wave */}
              <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-[#0a0f2a]/50 to-transparent opacity-50"></div>
            </div>

            {/* OUR MISSION */}
            <div className="group relative rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#070b1a]/90 via-[#0a0f2a]/80 to-[#070b1a]/90 border border-cyan-400/20 shadow-[0_0_0_1px_rgba(34,211,238,0.2)] shadow-[0_18px_45px_-15px_rgba(34,211,238,0.15)] backdrop-blur-sm flex-1 min-h-[200px] overflow-hidden hover:shadow-[0_25px_60px_-20px_rgba(34,211,238,0.3)] transition-all duration-700 ease-out hover:border-cyan-400/40 hover:bg-gradient-to-br hover:from-[#070b1a]/95 hover:to-[#0a1428]/90">

              {/* =======================
      BACKGROUND VIDEO
  ======================= */}
              <video
                className="absolute inset-0 w-full h-full object-cover opacity-15"
                src="/mission.mp4"
                autoPlay
                loop
                muted
                playsInline
              />

              {/* Animated glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse"></div>

              {/* Floating mission icon */}
              <div className="absolute top-4 right-4 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-2xl backdrop-blur-sm border border-cyan-400/30 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>

              {/* =======================
      CONTENT
  ======================= */}
              <div className="relative z-10">
                <p className="text-xs sm:text-sm font-bold tracking-[0.3em] uppercase text-cyan-300/80 mb-3 bg-gradient-to-r from-cyan-400/50 to-blue-400/50 bg-clip-text bg-[length:100%_100%] group-hover:bg-[length:200%_100%] animate-gradient-x">
                  OUR MISSION
                </p>

                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-tight mb-4 bg-gradient-to-r from-cyan-300 via-white to-blue-300 bg-clip-text text-transparent group-hover:scale-[1.02] transition-transform duration-500">
                  Providing Businesses What They <span className="text-cyan-400">Truly</span> Deserve
                </h3>

                <p
                  className="text-sm sm:text-base max-w-md leading-relaxed tracking-wide opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    color: "#e2e8f0",
                    fontWeight: "500",
                    lineHeight: "1.7",
                  }}
                >
                  Every business deserves world-class digital solutions. We deliver innovative,
                  customized services that drive real results, regardless of size or industry.
                </p>
              </div>

              {/* Subtle bottom wave */}
              <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-[#0a0f2a]/50 to-transparent opacity-50"></div>
            </div>
          </div>
        </div>

        {/* STATS SECTION - ENHANCED WITH FLOATING ANIMATION */}
        <div ref={statsRef} className="mt-14 md:mt-16">
          <div className="relative rounded-[28px] border border-cyan-400/25 bg-black/35 p-8 md:p-12 shadow-[0_0_0_1px_rgba(34,211,238,0.08),0_0_60px_-20px_rgba(34,211,238,0.35)]">
            <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-white/10" />

            <div className="grid grid-cols-2 gap-10 md:grid-cols-4 relative z-10">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div
                    className="text-5xl font-extrabold md:text-6xl drop-shadow-[0_6px_18px_rgba(34,211,238,0.25)] inline-block relative overflow-hidden"
                    style={{
                      color: "#ffffff",
                      opacity: showAny ? 1 : 0,
                      transform: showAny
                        ? "translateY(0) scale(1) translateX(0)"
                        : "translateY(50px) scale(0.8) translateX(-100px)",
                      filter: showAny ? "blur(0)" : "blur(15px)",
                      transition: "all 1s cubic-bezier(0.34, 1.56, 0.64, 1)",
                      textShadow: "0 0 6px rgba(255, 255, 255, 0.3), 0 0 80px rgba(255, 255, 255, 0.1)",
                      display: "inline-block",
                      position: "relative",
                      overflow: "hidden",
                      paddingBottom: "0.3rem",
                      // Floating glow trail effect
                      background: showAny
                        ? "linear-gradient(90deg, transparent 0%, rgba(34,211,238,0.1) 50%, transparent 100%)"
                        : "transparent",
                      backgroundSize: showAny ? "200% 100%" : "0% 100%",
                      backgroundPosition: showAny ? "-200% 0" : "0 0",
                    }}
                  >
                    {isVisible ? animatedStats[index] : 0}
                    <span className="text-cyan-300 ml-1">{stat.suffix}</span>
                  </div>
                  <div className="mt-3 text-sm font-bold tracking-[0.18em] text-white/85">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* All Animations */}
      <style>{`
        /* Floating particles animations */
        ${[...Array(20)].map((_, i) => `
          @keyframes float-${i} {
            0%, 100% { 
              transform: translateY(0) translateX(0); 
              opacity: 0; 
            }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { 
              transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px); 
              opacity: 0; 
            }
          }
        `).join('')}

        /* Scroll animations for About section */
        @keyframes floatDown {
         0% {
           opacity: 0;
           transform: translateY(-50px) scale(0.8);
         }
         100% {
           opacity: 1;
           transform: translateY(0) scale(1);
         }
        }

        @keyframes floatUp {
         0% {
           opacity: 0;
           transform: translateY(30px) scale(0.95);
         }
         100% {
           opacity: 1;
           transform: translateY(0) scale(1);
         }
        }

        .animate-floatDown {
          animation: floatDown 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .animate-floatUp {
          animation: floatUp 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .delay-700 {
          animation-delay: 700ms;
        }

        /* STATS FLOATING ANIMATION */
        @keyframes floatRight {
          0% {
            background-position: -200% 0;
            transform: translateX(-100px) translateY(50px) scale(0.8);
            filter: blur(15px);
            opacity: 0;
          }
          50% {
            background-position: 0% 0;
            transform: translateX(20px) translateY(-10px) scale(1.05);
            opacity: 1;
          }
          100% {
            background-position: 200% 0;
            transform: translateX(0) translateY(0) scale(1);
            filter: blur(0);
            opacity: 1;
          }
        }

        /* Gradient text animation for Vision/Mission */
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 100%;
          animation: gradient-x 3s ease infinite;
        }

        /* BIG Normal Cube - Top to Bottom */
        @keyframes bigCubeFloat {
          0% {
            transform: translateY(-20%) translateX(0px) scale(0.8);
            opacity: 0;
          }
          10% {
            opacity: 0.9;
            transform: translateY(0) translateX(10px) scale(1);
          }
          50% {
            transform: translateY(50vh) translateX(-5px) scale(0.95) rotate(180deg);
            opacity: 0.7;
          }
          90% {
            opacity: 0.9;
          }
          100% {
            transform: translateY(130vh) translateX(15px) scale(0.8) rotate(360deg);
            opacity: 0;
          }
        }

        /* Small Cubes following big cube */
        ${[...Array(6)].map((_, i) => `
          @keyframes smallCubeFloat${i} {
            0% {
              transform: translateY(-15%) translateX(${5 + i * 3}px) scale(0.6);
              opacity: 0;
            }
            15% {
              opacity: 0.8;
              transform: translateY(5%) translateX(${10 + i * 4}px) scale(0.9);
            }
            50% {
              transform: translateY(55vh) translateX(${-2 + i * 2}px) scale(0.85) rotate(${120 + i * 60}deg);
              opacity: 0.6;
            }
            90% {
              opacity: 0.8;
            }
            100% {
              transform: translateY(135vh) translateX(${20 + i * 3}px) scale(0.6) rotate(${360 + i * 120}deg);
              opacity: 0;
            }
          }
        `).join(' ')}
      `}</style>
    </section>
  );
};

export default StatsSection;
