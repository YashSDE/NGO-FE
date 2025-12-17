// "use client";
// import {
//   ArrowRight,
//   Play,
//   Globe,
//   AppWindow,
//   Code2,
//   Smartphone,
//   Monitor,
//   Layers,
//   Database,
//   Shield,
//   Cloud,
//   Brush,
//   Zap,
//   Bot,
//   Cpu,
//   Gauge,
//   Settings,
//   Rocket,
//   Globe as GlobeIcon,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import HeroGsapCard from "./HeroGsapCard ";
// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// gsap.registerPlugin(ScrollTrigger);

// const HeroSection = () => {
//   const subtitleText =
//     "Leading provider of digital marketing and IT solutions for modern businesses.";
//   const words = subtitleText.split(" ");

//   // ✅ Live Clients Counter
//   const [liveCount, setLiveCount] = useState(10000);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setLiveCount((prev) => prev + 1);
//     }, 1200);

//     return () => clearInterval(interval);
//   }, []);

//   // ✅ Apps Card refs
//   const appsSpotRef = useRef<HTMLDivElement | null>(null);
//   const appsShineRef = useRef<HTMLDivElement | null>(null);
//   const appsIconRef = useRef<HTMLDivElement | null>(null);
//   const appsCardRef = useRef<HTMLDivElement | null>(null);
//   const appsGlowRef = useRef<HTMLDivElement | null>(null);
//   const appsNumberRef = useRef<HTMLSpanElement | null>(null);

//   // ✅ Apps Card GSAP (unchanged)
//   useEffect(() => {
//     const card = appsCardRef.current;
//     const glow = appsGlowRef.current;
//     const num = appsNumberRef.current;
//     const spot = appsSpotRef.current;
//     const shine = appsShineRef.current;
//     const icon = appsIconRef.current;

//     if (!card || !glow || !num || !spot || !shine) return;

//     const ctx = gsap.context(() => {
//       gsap.fromTo(
//         num,
//         { innerText: 0 },
//         {
//           innerText: 15,
//           duration: 1.2,
//           ease: "power3.out",
//           snap: { innerText: 1 },
//           scrollTrigger: { trigger: card, start: "top 90%", once: true },
//           onUpdate: () => {
//             num.innerText = String(Math.floor(Number(num.innerText)));
//           },
//         }
//       );

//       gsap.to(card, {
//         y: -10,
//         duration: 3,
//         ease: "sine.inOut",
//         repeat: -1,
//         yoyo: true,
//       });

//       const hoverTl = gsap.timeline({ paused: true });
//       hoverTl
//         .to(glow, { opacity: 0.55, duration: 0.2, ease: "power2.out" }, 0)
//         .to(spot, { opacity: 1, duration: 0.2, ease: "power2.out" }, 0)
//         .to(card, { scale: 1.03, duration: 0.2, ease: "power2.out" }, 0)
//         .to(shine, { opacity: 1, duration: 0.01 }, 0)
//         .fromTo(
//           shine,
//           { xPercent: -120 },
//           { xPercent: 120, duration: 0.75, ease: "power2.out" },
//           0
//         );

//       if (icon) {
//         hoverTl.to(
//           icon,
//           { scale: 1.06, rotate: 6, duration: 0.2, ease: "power2.out" },
//           0
//         );
//       }

//       const onMove = (e: MouseEvent) => {
//         const r = card.getBoundingClientRect();
//         const px = (e.clientX - r.left) / r.width;
//         const py = (e.clientY - r.top) / r.height;

//         const rotY = (px - 0.5) * 10;
//         const rotX = (0.5 - py) * 10;

//         gsap.to(card, {
//           rotateX: rotX,
//           rotateY: rotY,
//           transformPerspective: 800,
//           duration: 0.2,
//           ease: "power2.out",
//         });

//         spot.style.background = `radial-gradient(220px circle at ${Math.round(
//           px * 100
//         )}% ${Math.round(
//           py * 100
//         )}%, rgba(56,189,248,0.35), transparent 65%)`;
//       };

//       const onEnter = () => {
//         spot.style.background =
//           "radial-gradient(220px circle at 50% 50%, rgba(56,189,248,0.35), transparent 65%)";
//         hoverTl.restart();
//       };

//       const onLeave = () => {
//         gsap.to(card, {
//           rotateX: 0,
//           rotateY: 0,
//           scale: 1,
//           duration: 0.25,
//           ease: "power2.out",
//         });
//         gsap.to(glow, { opacity: 0.25, duration: 0.25, ease: "power2.out" });
//         gsap.to(spot, { opacity: 0, duration: 0.2, ease: "power2.out" });
//         gsap.to(shine, { opacity: 0, duration: 0.1 });
//         if (icon)
//           gsap.to(icon, {
//             scale: 1,
//             rotate: 0,
//             duration: 0.25,
//             ease: "power2.out",
//           });

//         spot.style.background =
//           "radial-gradient(220px circle at 40% 35%, rgba(168,85,247,0.20), transparent 65%)";
//       };

//       card.addEventListener("mouseenter", onEnter);
//       card.addEventListener("mouseleave", onLeave);
//       card.addEventListener("mousemove", onMove);

//       return () => {
//         card.removeEventListener("mouseenter", onEnter);
//         card.removeEventListener("mouseleave", onLeave);
//         card.removeEventListener("mousemove", onMove);
//       };
//     }, appsCardRef);

//     return () => ctx.revert();
//   }, []);

//   // ✅ Website Card refs
//   const websiteSpotRef = useRef<HTMLDivElement | null>(null);
//   const websiteShineRef = useRef<HTMLDivElement | null>(null);
//   const websiteIconRef = useRef<HTMLDivElement | null>(null);
//   const websiteCardRef = useRef<HTMLDivElement | null>(null);
//   const websiteGlowRef = useRef<HTMLDivElement | null>(null);
//   const websiteNumberRef = useRef<HTMLSpanElement | null>(null);
//   const leftCornerRef = useRef<HTMLDivElement | null>(null);
//   const rightCornerRef = useRef<HTMLDivElement | null>(null);


//   // ✅ Website Card GSAP (unchanged)
//   useEffect(() => {
//     const card = websiteCardRef.current;
//     const glow = websiteGlowRef.current;
//     const num = websiteNumberRef.current;
//     const spot = websiteSpotRef.current;
//     const shine = websiteShineRef.current;
//     const icon = websiteIconRef.current;

//     if (!card || !glow || !num || !spot || !shine) return;

//     const ctx = gsap.context(() => {
//       gsap.fromTo(
//         num,
//         { innerText: 0 },
//         {
//           innerText: 300,
//           duration: 1.8,
//           ease: "power3.out",
//           snap: { innerText: 1 },
//           scrollTrigger: { trigger: card, start: "top 90%", once: true },
//           onUpdate: () => {
//             num.innerText = String(Math.floor(Number(num.innerText)));
//           },
//         }
//       );

//       gsap.to(card, {
//         y: -10,
//         duration: 3,
//         ease: "sine.inOut",
//         repeat: -1,
//         yoyo: true,
//       });

//       const hoverTl = gsap.timeline({ paused: true });
//       hoverTl
//         .to(glow, { opacity: 0.55, duration: 0.2, ease: "power2.out" }, 0)
//         .to(spot, { opacity: 1, duration: 0.2, ease: "power2.out" }, 0)
//         .to(card, { scale: 1.03, duration: 0.2, ease: "power2.out" }, 0)
//         .to(shine, { opacity: 1, duration: 0.01 }, 0)
//         .fromTo(
//           shine,
//           { xPercent: -120 },
//           { xPercent: 120, duration: 0.75, ease: "power2.out" },
//           0
//         );

//       if (icon) {
//         hoverTl.to(
//           icon,
//           { scale: 1.06, rotate: 6, duration: 0.2, ease: "power2.out" },
//           0
//         );
//       }

//       const onMove = (e: MouseEvent) => {
//         const r = card.getBoundingClientRect();
//         const px = (e.clientX - r.left) / r.width;
//         const py = (e.clientY - r.top) / r.height;

//         const rotY = (px - 0.5) * 10;
//         const rotX = (0.5 - py) * 10;

//         gsap.to(card, {
//           rotateX: rotX,
//           rotateY: rotY,
//           transformPerspective: 800,
//           duration: 0.2,
//           ease: "power2.out",
//         });

//         spot.style.background = `radial-gradient(220px circle at ${Math.round(
//           px * 100
//         )}% ${Math.round(
//           py * 100
//         )}%, rgba(56,189,248,0.35), transparent 65%)`;
//       };

//       const onEnter = () => {
//         spot.style.background =
//           "radial-gradient(220px circle at 50% 50%, rgba(56,189,248,0.35), transparent 65%)";
//         hoverTl.restart();
//       };

//       const onLeave = () => {
//         gsap.to(card, {
//           rotateX: 0,
//           rotateY: 0,
//           scale: 1,
//           duration: 0.25,
//           ease: "power2.out",
//         });
//         gsap.to(glow, { opacity: 0.25, duration: 0.25, ease: "power2.out" });
//         gsap.to(spot, { opacity: 0, duration: 0.2, ease: "power2.out" });
//         gsap.to(shine, { opacity: 0, duration: 0.1 });
//         if (icon)
//           gsap.to(icon, {
//             scale: 1,
//             rotate: 0,
//             duration: 0.25,
//             ease: "power2.out",
//           });

//         spot.style.background =
//           "radial-gradient(220px circle at 40% 35%, rgba(168,85,247,0.20), transparent 65%)";
//       };

//       card.addEventListener("mouseenter", onEnter);
//       card.addEventListener("mouseleave", onLeave);
//       card.addEventListener("mousemove", onMove);

//       return () => {
//         card.removeEventListener("mouseenter", onEnter);
//         card.removeEventListener("mouseleave", onLeave);
//         card.removeEventListener("mousemove", onMove);
//       };
//     }, websiteCardRef);

//     return () => ctx.revert();
//   }, []);

//   // ✅ Corner cards entrance animation (slide + fade)
// useEffect(() => {
//   const leftEl = leftCornerRef.current;
//   const rightEl = rightCornerRef.current;

//   if (!leftEl || !rightEl) return;

//   const tl = gsap.timeline({
//     scrollTrigger: {
//       trigger: leftEl, // hero area
//       start: "top 85%",
//       once: true,
//     },
//   });

//   tl.from(leftEl, {
//     opacity: 0,
//     y: -30,
//     x: -30,
//     duration: 0.8,
//     ease: "power3.out",
//   }).from(
//     rightEl,
//     {
//       opacity: 0,
//       y: -30,
//       x: 30,
//       duration: 0.8,
//       ease: "power3.out",
//     },
//     "-=0.6" // overlaps slightly with left
//   );

//   return () => {
//     tl.kill();
//   };
// }, []);


//   const dummyIcons = [
//     Code2,
//     Smartphone,
//     Monitor,
//     Layers,
//     Database,
//     Shield,
//     Cloud,
//     Brush,
//     Zap,
//     Bot,
//     Cpu,
//     Gauge,
//     Settings,
//     Rocket,
//     GlobeIcon,
//   ];

//   return (
//     <section id="home" className="relative pt-24 overflow-hidden">
//       {/* Background Effects (UNCHANGED) */}
//       <div className="absolute inset-0 overflow-hidden">
//         <video
//           src="./V-1.mp4"
//           autoPlay
//           loop
//           muted
//           playsInline
//           className="absolute inset-0 w-full h-full object-cover opacity-40"
//         />
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-glow-pulse" />
//         <div
//           className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-glow-pulse"
//           style={{ animationDelay: "5s" }}
//         />
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-[100px]" />
//       </div>

//       {/* HERO AREA */}
//       <div className="relative min-h-screen flex items-center justify-center">
//         <div className="container mx-auto px-4 relative z-10">
//           <HeroGsapCard>
//             {/* Make card relative so we can anchor cards to its corners */}
//             <div className="relative max-w-5xl mx-auto">
//               {/* floating corner cards */}
//               {/* Left top corner: / */}
//               <div className="hidden md:block absolute -top-10 -left-6 transform -rotate-3">
//                 <div ref={leftCornerRef}  className="hidden md:block absolute -top-10 -left-6 transform -rotate-3"></div>
//                 <div
//                   ref={websiteCardRef}
//                   className="floating-card group relative max-w-xs w-full"
//                 >
//                   <div
//                     ref={websiteGlowRef}
//                     className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-purple-500/25 via-pink-500/20 to-purple-500/25 blur-xl opacity-25"
//                   />

//                   <div className="relative rounded-2xl overflow-hidden border border-purple-400/20 shadow-[0_20px_60px_-30px_rgba(168,85,247,0.55)]">
//                     <div className="absolute inset-0 bg-[#070812]/90" />
//                     <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10 hero-card-gradient" />

//                     <div
//                       ref={websiteSpotRef}
//                       className="absolute inset-0 opacity-0 pointer-events-none"
//                       style={{
//                         background:
//                           "radial-gradient(220px circle at 40% 35%, rgba(168,85,247,0.20), transparent 65%)",
//                       }}
//                     />

//                     <div
//                       ref={websiteShineRef}
//                       className="absolute inset-0 opacity-0 pointer-events-none"
//                       style={{
//                         background:
//                           "linear-gradient(110deg, transparent 35%, rgba(216,180,254,0.10) 50%, transparent 65%)",
//                         transform: "translateX(-120%)",
//                       }}
//                     />

//                     <div className="relative p-6">
//                       <div className="relative z-10 flex items-start gap-4">
//                         <div className="relative">
//                           <div className="absolute inset-0 rounded-full border border-purple-400/20 animate-spin-slow" />
//                           <div
//                             ref={websiteIconRef}
//                             className="relative bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-3 rounded-full"
//                           >
//                             <Globe className="w-7 h-7 text-purple-300" />
//                           </div>
//                         </div>

//                         <div>
//                          <div className="text-4xl font-bold mb-1 text-[#f9f5ff] drop-shadow-[0_0_12px_rgba(192,132,252,0.9)] transition-transform duration-300 group-hover:scale-105">
//   <span ref={websiteNumberRef}>0</span>
//   <span className="text-[#e9d5ff]">+</span>
// </div>
//                           <div className="text-sm text-purple-200/60 font-medium tracking-wide">
//                             Websites Delivered
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Right top corner: \ */}
//               <div className="hidden md:block absolute -top-10 -right-6 transform rotate-3">
//                 <div ref={rightCornerRef} className="hidden md:block absolute -top-10 -right-6 transform rotate-3"></div>
//                 <div
//                   ref={appsCardRef}
//                   className="floating-card group relative max-w-xs w-full"
//                 >
//                   <div
//                     ref={appsGlowRef}
//                     className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-purple-500/25 via-pink-500/20 to-purple-500/25 blur-xl opacity-25"
//                   />

//                   <div className="relative rounded-2xl overflow-hidden border border-purple-400/20 shadow-[0_20px_60px_-30px_rgba(168,85,247,0.55)]">
//                     <div className="absolute inset-0 bg-[#070812]/90" />
//                     <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10" />

//                     <div
//                       ref={appsSpotRef}
//                       className="absolute inset-0 opacity-0 pointer-events-none"
//                       style={{
//                         background:
//                           "radial-gradient(220px circle at 40% 35%, rgba(168,85,247,0.20), transparent 65%)",
//                       }}
//                     />

//                     <div
//                       ref={appsShineRef}
//                       className="absolute inset-0 opacity-0 pointer-events-none"
//                       style={{
//                         background:
//                           "linear-gradient(110deg, transparent 35%, rgba(216,180,254,0.10) 50%, transparent 65%)",
//                         transform: "translateX(-120%)",
//                       }}
//                     />

//                     <div className="relative p-5">
//                       <div className="relative z-10 flex items-start justify-between gap-4">
//                         <div className="relative">
//                           <div className="absolute inset-0 rounded-full border border-purple-400/20 animate-spin-slow" />
//                           <div
//                             ref={appsIconRef}
//                             className="relative bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-3 rounded-full"
//                           >
//                             <AppWindow className="w-6 h-6 text-purple-300" />
//                           </div>
//                         </div>

//                         <div className="text-right">
// <div className="text-3xl font-bold leading-none text-[#f9f5ff] drop-shadow-[0_0_12px_rgba(96,165,250,0.9)] transition-transform duration-300 group-hover:scale-105">
//   <span ref={appsNumberRef}>0</span>
//   <span className="text-[#bae6fd]">+</span>
// </div>
//                           <div className="mt-1 text-sm text-purple-200/60 font-medium tracking-wide">
//                             Applications
//                           </div>
//                         </div>
//                       </div>

//                       <div className="mt-3 grid grid-cols-5 gap-2">
//                         {dummyIcons.slice(0, 10).map((Icon, idx) => (
//                           <div
//                             key={idx}
//                             className="h-9 w-9 rounded-xl border border-purple-400/15 bg-gradient-to-br from-[#050716] via-[#050716] to-[#0b1022] backdrop-blur-md
//                               flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-[2px]"
//                             style={{ transitionDelay: `${idx * 12}ms` }}
//                           >
//                             <Icon className="h-4 w-4 text-[#38bdf8]" />
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* MAIN hero content stays centered inside card */}
//               <div className="text-center max-w-4xl mx-auto pt-8">
//                 <div className="flex justify-center -mt-8 mb-6 hero-animate">
//                   <div className="inline-flex flex-col items-center px-5 py-2">
//                     <span className="text-4xl md:text-5xl font-semibold text-white tracking-wide">
//                       {liveCount.toLocaleString()}+
//                     </span>
//                     <span className="text-sm md:text-base text-white/70 tracking-wide">
//                       Clients Served
//                     </span>
//                   </div>
//                 </div>

//                 <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-8 hero-badge">
//                   <span
//                     className="text-sm hero-badge text"
//                     data-text="WELCOME TO GOVINDANI INFOTECH"
//                   >
//                     WELCOME TO GOVINDANI INFOTECH
//                   </span>
//                 </div>

//                 <div className="relative block hero-title-shell">
//                   <span className="hero-title-ring" aria-hidden="true"></span>
//                   <span
//                     className="hero-title-orbit-line" aria-hidden="true"></span>
//                   <span className="hero-title-particles" aria-hidden="true"
//                   ></span>
//  <h1
//     className="
//       text-2xl md:text-4xl lg:text-5xl
//       mb-4 leading-1.1
//       font-semibold tracking-tight
//       text-white
//     "
//   >
//     <span className="block">Your Path</span>
//     <span className="block mt-1">To Excellence</span>
//   </h1>
  
//                 </div>
//                 <p className="text-lg md:text-xl text-[#e4e4e7] mb-10 max-w-2xl mx-auto leading-relaxed">
//                   {words.map((word, i) => (
//                     <span
//                       key={i}
//                       className="fade-in-word"
//                       style={{ animationDelay: `${i * 0.1}s` }}
//                     >
//                       {word}{" "}
//                     </span>
//                   ))}
//                 </p>

//                 <div className="flex flex-col sm:flex-row items-center justify-center gap-4 hero-animate">
//                   <Button
//                     className="relative overflow-hidden rounded-full px-8 py-6 text-lg font-medium
//                       bg-gradient-to-r from-primary to-accent
//                       bg-[length:200%_200%] hover:bg-right-bottom
//                       transform hover:-translate-y-1
//                       shadow-lg hover:shadow-primary/30
//                       transition-all duration-500 group"
//                   >
//                     <span className="relative z-10 flex items-center">
//                       Get Started
//                       <ArrowRight className="ml-2 w-4 h-5 group-hover:translate-x-1 transition-transform" />
//                     </span>

//                     <span
//                       className="
//                         absolute inset-0 bg-gradient-to-r 
//                         from-transparent via-white/20 to-transparent
//                         translate-x-[-100%] group-hover:translate-x-[100%]
//                         transition-transform duration-700"
//                     />
//                   </Button>

//                   <Button
//                     variant="outline"
//                     className="
//                       relative group rounded-full px-8 py-6 text-lg
//                       border-primary/50 bg-black/20 backdrop-blur-sm
//                       hover:bg-primary/5 hover:border-primary
//                       flex items-center gap-3
//                       transition-all duration-300
//                     "
//                   >
//                     <span
//                       className="
//                         pointer-events-none absolute inset-0 rounded-full
//                         bg-primary/20 opacity-0 group-hover:opacity-100
//                         blur-xl transition-opacity duration-300
//                       "
//                     />
//                     <span
//                       className="
//                         relative flex h-10 w-10 items-center justify-center
//                         rounded-full border border-primary/60 bg-primary/10
//                         overflow-hidden
//                       "
//                     >
//                       <span
//                         className="
//                           absolute inline-flex h-full w-full rounded-full
//                           border border-primary/40
//                           animate-[ping_1.5s_ease-out_infinite]
//                         "
//                       />
//                       <Play
//                         className="
//                           relative w-5 h-5 text-primary
//                           transition-transform duration-300
//                           group-hover:scale-110
//                         "
//                       />
//                     </span>
//                     <span className="relative z-10">Watch Demo</span>
//                   </Button>
//                 </div>
//               </div>
//             </div>
//           </HeroGsapCard>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;

"use client";

import {
  ArrowRight,
  Play,
  Globe,
  AppWindow,
  Code2,
  Smartphone,
  Monitor,
  Layers,
  Database,
  Shield,
  Cloud,
  Brush,
  Zap,
  Bot,
  Cpu,
  Gauge,
  Settings,
  Rocket,
  Globe as GlobeIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import HeroGsapCard from "./HeroGsapCard";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const subtitleText =
    "Leading provider of digital marketing and IT solutions for modern businesses.";
  const words = subtitleText.split(" ");

  // ✅ Live Clients Counter
  const [liveCount, setLiveCount] = useState(10000);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCount((prev) => prev + 1);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  // ✅ Apps Card refs
  const appsSpotRef = useRef<HTMLDivElement | null>(null);
  const appsShineRef = useRef<HTMLDivElement | null>(null);
  const appsIconRef = useRef<HTMLDivElement | null>(null);
  const appsCardRef = useRef<HTMLDivElement | null>(null);
  const appsGlowRef = useRef<HTMLDivElement | null>(null);
  const appsNumberRef = useRef<HTMLSpanElement | null>(null);

  // ✅ Apps Card GSAP (unchanged)
  useEffect(() => {
    const card = appsCardRef.current;
    const glow = appsGlowRef.current;
    const num = appsNumberRef.current;
    const spot = appsSpotRef.current;
    const shine = appsShineRef.current;
    const icon = appsIconRef.current;

    if (!card || !glow || !num || !spot || !shine) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        num,
        { innerText: 0 },
        {
          innerText: 15,
          duration: 1.2,
          ease: "power3.out",
          snap: { innerText: 1 },
          scrollTrigger: { trigger: card, start: "top 90%", once: true },
          onUpdate: () => {
            num.innerText = String(Math.floor(Number(num.innerText)));
          },
        }
      );

      gsap.to(card, {
        y: -10,
        duration: 3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      const hoverTl = gsap.timeline({ paused: true });
      hoverTl
        .to(glow, { opacity: 0.55, duration: 0.2, ease: "power2.out" }, 0)
        .to(spot, { opacity: 1, duration: 0.2, ease: "power2.out" }, 0)
        .to(card, { scale: 1.03, duration: 0.2, ease: "power2.out" }, 0)
        .to(shine, { opacity: 1, duration: 0.01 }, 0)
        .fromTo(
          shine,
          { xPercent: -120 },
          { xPercent: 120, duration: 0.75, ease: "power2.out" },
          0
        );

      if (icon) {
        hoverTl.to(
          icon,
          { scale: 1.06, rotate: 6, duration: 0.2, ease: "power2.out" },
          0
        );
      }

      const onMove = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;

        const rotY = (px - 0.5) * 10;
        const rotX = (0.5 - py) * 10;

        gsap.to(card, {
          rotateX: rotX,
          rotateY: rotY,
          transformPerspective: 800,
          duration: 0.2,
          ease: "power2.out",
        });

        spot.style.background = `radial-gradient(220px circle at ${Math.round(
          px * 100
        )}% ${Math.round(
          py * 100
        )}%, rgba(56,189,248,0.35), transparent 65%)`;
      };

      const onEnter = () => {
        spot.style.background =
          "radial-gradient(220px circle at 50% 50%, rgba(56,189,248,0.35), transparent 65%)";
        hoverTl.restart();
      };

      const onLeave = () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          duration: 0.25,
          ease: "power2.out",
        });
        gsap.to(glow, { opacity: 0.25, duration: 0.25, ease: "power2.out" });
        gsap.to(spot, { opacity: 0, duration: 0.2, ease: "power2.out" });
        gsap.to(shine, { opacity: 0, duration: 0.1 });
        if (icon)
          gsap.to(icon, {
            scale: 1,
            rotate: 0,
            duration: 0.25,
            ease: "power2.out",
          });

        spot.style.background =
          "radial-gradient(220px circle at 40% 35%, rgba(168,85,247,0.20), transparent 65%)";
      };

      card.addEventListener("mouseenter", onEnter);
      card.addEventListener("mouseleave", onLeave);
      card.addEventListener("mousemove", onMove);

      return () => {
        card.removeEventListener("mouseenter", onEnter);
        card.removeEventListener("mouseleave", onLeave);
        card.removeEventListener("mousemove", onMove);
      };
    }, appsCardRef);

    return () => ctx.revert();
  }, []);

  // ✅ Website Card refs
  const websiteSpotRef = useRef<HTMLDivElement | null>(null);
  const websiteShineRef = useRef<HTMLDivElement | null>(null);
  const websiteIconRef = useRef<HTMLDivElement | null>(null);
  const websiteCardRef = useRef<HTMLDivElement | null>(null);
  const websiteGlowRef = useRef<HTMLDivElement | null>(null);
  const websiteNumberRef = useRef<HTMLSpanElement | null>(null);

  // ✅ Corner container refs (for entrance)
  const leftCornerRef = useRef<HTMLDivElement | null>(null);
  const rightCornerRef = useRef<HTMLDivElement | null>(null);

  // ✅ Website Card GSAP (unchanged)
  useEffect(() => {
    const card = websiteCardRef.current;
    const glow = websiteGlowRef.current;
    const num = websiteNumberRef.current;
    const spot = websiteSpotRef.current;
    const shine = websiteShineRef.current;
    const icon = websiteIconRef.current;

    if (!card || !glow || !num || !spot || !shine) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        num,
        { innerText: 0 },
        {
          innerText: 300,
          duration: 1.8,
          ease: "power3.out",
          snap: { innerText: 1 },
          scrollTrigger: { trigger: card, start: "top 90%", once: true },
          onUpdate: () => {
            num.innerText = String(Math.floor(Number(num.innerText)));
          },
        }
      );

      gsap.to(card, {
        y: -10,
        duration: 3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      const hoverTl = gsap.timeline({ paused: true });
      hoverTl
        .to(glow, { opacity: 0.55, duration: 0.2, ease: "power2.out" }, 0)
        .to(spot, { opacity: 1, duration: 0.2, ease: "power2.out" }, 0)
        .to(card, { scale: 1.03, duration: 0.2, ease: "power2.out" }, 0)
        .to(shine, { opacity: 1, duration: 0.01 }, 0)
        .fromTo(
          shine,
          { xPercent: -120 },
          { xPercent: 120, duration: 0.75, ease: "power2.out" },
          0
        );

      if (icon) {
        hoverTl.to(
          icon,
          { scale: 1.06, rotate: 6, duration: 0.2, ease: "power2.out" },
          0
        );
      }

      const onMove = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;

        const rotY = (px - 0.5) * 10;
        const rotX = (0.5 - py) * 10;

        gsap.to(card, {
          rotateX: rotX,
          rotateY: rotY,
          transformPerspective: 800,
          duration: 0.2,
          ease: "power2.out",
        });

        spot.style.background = `radial-gradient(220px circle at ${Math.round(
          px * 100
        )}% ${Math.round(
          py * 100
        )}%, rgba(56,189,248,0.35), transparent 65%)`;
      };

      const onEnter = () => {
        spot.style.background =
          "radial-gradient(220px circle at 50% 50%, rgba(56,189,248,0.35), transparent 65%)";
        hoverTl.restart();
      };

      const onLeave = () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          duration: 0.25,
          ease: "power2.out",
        });
        gsap.to(glow, { opacity: 0.25, duration: 0.25, ease: "power2.out" });
        gsap.to(spot, { opacity: 0, duration: 0.2, ease: "power2.out" });
        gsap.to(shine, { opacity: 0, duration: 0.1 });
        if (icon)
          gsap.to(icon, {
            scale: 1,
            rotate: 0,
            duration: 0.25,
            ease: "power2.out",
          });

        spot.style.background =
          "radial-gradient(220px circle at 40% 35%, rgba(168,85,247,0.20), transparent 65%)";
      };

      card.addEventListener("mouseenter", onEnter);
      card.addEventListener("mouseleave", onLeave);
      card.addEventListener("mousemove", onMove);

      return () => {
        card.removeEventListener("mouseenter", onEnter);
        card.removeEventListener("mouseleave", onLeave);
        card.removeEventListener("mousemove", onMove);
      };
    }, websiteCardRef);

    return () => ctx.revert();
  }, []);

  // ✅ Corner cards entrance animation (works for both mobile + desktop)
  useEffect(() => {
    const leftEl = leftCornerRef.current;
    const rightEl = rightCornerRef.current;

    if (!leftEl || !rightEl) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: leftEl,
        start: "top 90%",
        once: true,
      },
    });

    tl.from(leftEl, {
      opacity: 0,
      y: -20,
      x: -20,
      duration: 0.7,
      ease: "power3.out",
    }).from(
      rightEl,
      {
        opacity: 0,
        y: -20,
        x: 20,
        duration: 0.7,
        ease: "power3.out",
      },
      "-=0.5"
    );

    return () => {
      tl.kill();
    };
  }, []);

  const dummyIcons = [
    Code2,
    Smartphone,
    Monitor,
    Layers,
    Database,
    Shield,
    Cloud,
    Brush,
    Zap,
    Bot,
    Cpu,
    Gauge,
    Settings,
    Rocket,
    GlobeIcon,
  ];

  return (
    <section id="home" className="relative pt-24 overflow-hidden">
      {/* Background Effects (UNCHANGED) */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          src="./V-1.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-glow-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-glow-pulse"
          style={{ animationDelay: "5s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-[100px]" />
      </div>

      {/* HERO AREA */}
      <div className="relative min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-4 relative z-10">
          <HeroGsapCard>
            {/* Make card relative so we can anchor cards to its corners */}
            <div className="relative max-w-5xl mx-auto">
              {/* ✅ Responsive floating cards
                  - Mobile: stacked (visible)
                  - md+: absolute corners (same as before)
              */}
              <div className="mt-4 md:mt-0 grid grid-cols-1 gap-4 md:gap-0">
                {/* LEFT CARD container */}
                <div
                  ref={leftCornerRef}
                  className="
                    relative w-full max-w-sm mx-auto
                    md:absolute md:-top-10 md:-left-6 md:max-w-xs md:mx-0
                    transform md:-rotate-3
                  "
                >
                  <div
                    ref={websiteCardRef}
                    className="floating-card group relative w-full"
                  >
                    <div
                      ref={websiteGlowRef}
                      className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-purple-500/25 via-pink-500/20 to-purple-500/25 blur-xl opacity-25"
                    />

                    <div className="relative rounded-2xl overflow-hidden border border-purple-400/20 shadow-[0_20px_60px_-30px_rgba(168,85,247,0.55)]">
                      <div className="absolute inset-0 bg-[#070812]/90" />
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10 hero-card-gradient" />

                      <div
                        ref={websiteSpotRef}
                        className="absolute inset-0 opacity-0 pointer-events-none"
                        style={{
                          background:
                            "radial-gradient(220px circle at 40% 35%, rgba(168,85,247,0.20), transparent 65%)",
                        }}
                      />

                      <div
                        ref={websiteShineRef}
                        className="absolute inset-0 opacity-0 pointer-events-none"
                        style={{
                          background:
                            "linear-gradient(110deg, transparent 35%, rgba(216,180,254,0.10) 50%, transparent 65%)",
                          transform: "translateX(-120%)",
                        }}
                      />

                      <div className="relative p-6">
                        <div className="relative z-10 flex items-start gap-4">
                          <div className="relative">
                            <div className="absolute inset-0 rounded-full border border-purple-400/20 animate-spin-slow" />
                            <div
                              ref={websiteIconRef}
                              className="relative bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-3 rounded-full"
                            >
                              <Globe className="w-7 h-7 text-purple-300" />
                            </div>
                          </div>

                          <div>
                            <div className="text-4xl font-bold mb-1 text-[#f9f5ff] drop-shadow-[0_0_12px_rgba(192,132,252,0.9)] transition-transform duration-300 group-hover:scale-105">
                              <span ref={websiteNumberRef}>0</span>
                              <span className="text-[#e9d5ff]">+</span>
                            </div>
                            <div className="text-sm text-purple-200/60 font-medium tracking-wide">
                              Websites Delivered
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT CARD container */}
                <div
                  ref={rightCornerRef}
                  className="
                    relative w-full max-w-sm mx-auto
                    md:absolute md:-top-10 md:-right-6 md:max-w-xs md:mx-0
                    transform md:rotate-3
                  "
                >
                  <div
                    ref={appsCardRef}
                    className="floating-card group relative w-full"
                  >
                    <div
                      ref={appsGlowRef}
                      className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-purple-500/25 via-pink-500/20 to-purple-500/25 blur-xl opacity-25"
                    />

                    <div className="relative rounded-2xl overflow-hidden border border-purple-400/20 shadow-[0_20px_60px_-30px_rgba(168,85,247,0.55)]">
                      <div className="absolute inset-0 bg-[#070812]/90" />
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10" />

                      <div
                        ref={appsSpotRef}
                        className="absolute inset-0 opacity-0 pointer-events-none"
                        style={{
                          background:
                            "radial-gradient(220px circle at 40% 35%, rgba(168,85,247,0.20), transparent 65%)",
                        }}
                      />

                      <div
                        ref={appsShineRef}
                        className="absolute inset-0 opacity-0 pointer-events-none"
                        style={{
                          background:
                            "linear-gradient(110deg, transparent 35%, rgba(216,180,254,0.10) 50%, transparent 65%)",
                          transform: "translateX(-120%)",
                        }}
                      />

                      <div className="relative p-5">
                        <div className="relative z-10 flex items-start justify-between gap-4">
                          <div className="relative">
                            <div className="absolute inset-0 rounded-full border border-purple-400/20 animate-spin-slow" />
                            <div
                              ref={appsIconRef}
                              className="relative bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-3 rounded-full"
                            >
                              <AppWindow className="w-6 h-6 text-purple-300" />
                            </div>
                          </div>

                          <div className="text-right">
                            <div className="text-3xl font-bold leading-none text-[#f9f5ff] drop-shadow-[0_0_12px_rgba(96,165,250,0.9)] transition-transform duration-300 group-hover:scale-105">
                              <span ref={appsNumberRef}>0</span>
                              <span className="text-[#bae6fd]">+</span>
                            </div>
                            <div className="mt-1 text-sm text-purple-200/60 font-medium tracking-wide">
                              Applications
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 grid grid-cols-5 gap-2">
                          {dummyIcons.slice(0, 10).map((Icon, idx) => (
                            <div
                              key={idx}
                              className="h-9 w-9 rounded-xl border border-purple-400/15 bg-gradient-to-br from-[#050716] via-[#050716] to-[#0b1022] backdrop-blur-md
                              flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-[2px]"
                              style={{ transitionDelay: `${idx * 12}ms` }}
                            >
                              <Icon className="h-4 w-4 text-[#38bdf8]" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* MAIN hero content stays centered inside card */}
              <div className="text-center max-w-4xl mx-auto pt-8">
                <div className="flex justify-center -mt-8 mb-6 hero-animate">
                  <div className="inline-flex flex-col items-center px-5 py-2">
                    <span className="text-4xl md:text-5xl font-semibold text-white tracking-wide">
                      {liveCount.toLocaleString()}+
                    </span>
                    <span className="text-sm md:text-base text-white/70 tracking-wide">
                      Clients Served
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-8 hero-badge">
                  <span
                    className="text-sm hero-badge text"
                    data-text="WELCOME TO GOVINDANI INFOTECH"
                  >
                    WELCOME TO GOVINDANI INFOTECH
                  </span>
                </div>

                <div className="relative block hero-title-shell">
                  <span className="hero-title-ring" aria-hidden="true"></span>
                  <span
                    className="hero-title-orbit-line"
                    aria-hidden="true"
                  ></span>
                  <span
                    className="hero-title-particles"
                    aria-hidden="true"
                  ></span>
                  <h1
                    className="
                      text-2xl md:text-4xl lg:text-5xl
                      mb-4 leading-1.1
                      font-semibold tracking-tight
                      text-white
                    "
                  >
                    <span className="block">Your Path</span>
                    <span className="block mt-1">To Excellence</span>
                  </h1>
                </div>

                <p className="text-lg md:text-xl text-[#e4e4e7] mb-10 max-w-2xl mx-auto leading-relaxed">
                  {words.map((word, i) => (
                    <span
                      key={i}
                      className="fade-in-word"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    >
                      {word}{" "}
                    </span>
                  ))}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 hero-animate">
                  <Button
                    className="relative overflow-hidden rounded-full px-8 py-6 text-lg font-medium
                      bg-gradient-to-r from-primary to-accent
                      bg-[length:200%_200%] hover:bg-right-bottom
                      transform hover:-translate-y-1
                      shadow-lg hover:shadow-primary/30
                      transition-all duration-500 group"
                  >
                    <span className="relative z-10 flex items-center">
                      Get Started
                      <ArrowRight className="ml-2 w-4 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>

                    <span
                      className="
                        absolute inset-0 bg-gradient-to-r 
                        from-transparent via-white/20 to-transparent
                        translate-x-[-100%] group-hover:translate-x-[100%]
                        transition-transform duration-700"
                    />
                  </Button>

                  <Button
                    variant="outline"
                    className="
                      relative group rounded-full px-8 py-6 text-lg
                      border-primary/50 bg-black/20 backdrop-blur-sm
                      hover:bg-primary/5 hover:border-primary
                      flex items-center gap-3
                      transition-all duration-300
                    "
                  >
                    <span
                      className="
                        pointer-events-none absolute inset-0 rounded-full
                        bg-primary/20 opacity-0 group-hover:opacity-100
                        blur-xl transition-opacity duration-300
                      "
                    />
                    <span
                      className="
                        relative flex h-10 w-10 items-center justify-center
                        rounded-full border border-primary/60 bg-primary/10
                        overflow-hidden
                      "
                    >
                      <span
                        className="
                          absolute inline-flex h-full w-full rounded-full
                          border border-primary/40
                          animate-[ping_1.5s_ease-out_infinite]
                        "
                      />
                      <Play
                        className="
                          relative w-5 h-5 text-primary
                          transition-transform duration-300
                          group-hover:scale-110
                        "
                      />
                    </span>
                    <span className="relative z-10">Watch Demo</span>
                  </Button>
                </div>
              </div>
            </div>
          </HeroGsapCard>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
