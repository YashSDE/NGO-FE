
// import { useNavigate } from "react-router-dom";

// const strips = [
//   {
//     text: "Want an Application for your dream brand?",
//     direction: "ltr",
//     link: "/services#app-development",
//   },
//   {
//     text: "Want to expand your business with AI?",
//     direction: "rtl",
//     link: "/services#ai-solutions",
//   },
//   {
//     text: "Want to reach millions of users with your idea?",
//     direction: "ltr",
//     link: "/services#digital-marketing",
//   },
// ];

// const HomeMarqueeStrips = () => {
//   const navigate = useNavigate();

//   return (
//     <section className="relative w-full overflow-hidden bg-black space-y-2 md:space-y-3">
//       {strips.map((strip, index) => (
//         <div
//           key={index}
//           onClick={() => navigate(strip.link)}
//           className="
//             group relative cursor-pointer overflow-hidden
//             border border-white/10
//             rounded-xl
//             py-6 md:py-8
//             bg-black/40 backdrop-blur-sm
//             hover:bg-black/60
//           "
//         >
//           {/* GOLD LIGHT SWEEP */}
//           <span
//             className="
//               pointer-events-none absolute inset-0
//               bg-gradient-to-r from-transparent via-[#ffd76a]/20 to-transparent
//               opacity-0 group-hover:opacity-100
//               animate-gold-sweep
//             "
//           />

//           {/* MOVING TEXT - DUPLICATED FOR SEAMLESS LOOP */}
//           <div
//             className={`
//               relative z-10
//               flex items-center
//               text-xl md:text-3xl lg:text-3xl
//               font-medium tracking-wide
//               text-white/90
//               group-hover:text-[#ffd76a]
//               will-change-transform
//               ${
//                 strip.direction === "ltr"
//                   ? "animate-strip-ltr"
//                   : "animate-strip-rtl"
//               }
//             `}
//             style={{ transition: 'color 0.3s ease' }}
//           >
//             <span className="whitespace-nowrap px-16">{strip.text}</span>
//             <span className="whitespace-nowrap px-16">•</span>
//             <span className="whitespace-nowrap px-16">{strip.text}</span>
//             <span className="whitespace-nowrap px-16">•</span>
//             <span className="whitespace-nowrap px-16">{strip.text}</span>
//             <span className="whitespace-nowrap px-16">•</span>
//             <span className="whitespace-nowrap px-16">{strip.text}</span>
//             <span className="whitespace-nowrap px-16">•</span>
//           </div>
//         </div>
//       ))}
//     </section>
//   );
// };

// export default HomeMarqueeStrips;

// 
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

const strips = [
  {
    text: "Want an Application for your dream brand?",
    direction: "ltr",
    link: "/services#app-development",
  },
  {
    text: "Want to expand your business with AI?",
    direction: "rtl",
    link: "/services#ai-solutions",
  },
  {
    text: "Want to reach millions of users with your idea?",
    direction: "ltr",
    link: "/services#digital-marketing",
  },
];

const HomeMarqueeStrips = () => {
  const navigate = useNavigate();
  const trackRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    trackRefs.current.forEach((track, index) => {
      if (!track) return;

      const direction = strips[index].direction === "ltr" ? -1 : 1;
      const width = track.scrollWidth / 2;

      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: direction * width,
          duration: 55, // speed control
          ease: "none",
          repeat: -1,
        }
      );
    });
  }, []);

  return (
    /* 🔹 SECTION LEVEL (BACKGROUND + GLOW GOES HERE) */
    <section
      className="
        relative w-full overflow-hidden
        bg-[#050505]
        space-y-2 md:space-y-3
        py-4
      "
    >
      {/* 🌟 SOFT GOLD BACKGROUND GLOW (ONLY ONCE) */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#ffd76a]/10 blur-[140px]" />
        <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-[#ffd76a]/5 blur-[160px]" />
      </div>

      {/* 🔹 STRIPS */}
      {strips.map((strip, index) => (
        <div
          key={index}
          onClick={() => navigate(strip.link)}
          className="
            group relative cursor-pointer overflow-hidden
            border border-white/10
            rounded-lg
            h-12 md:h-14
            flex items-center
            bg-black/40 backdrop-blur-sm
            hover:bg-black/60
          "
        >
          {/* GOLD SWEEP ON HOVER (ITEM LEVEL IS OK) */}
          <span
            className="
              pointer-events-none absolute inset-0
              bg-gradient-to-r from-transparent via-[#ffd76a]/20 to-transparent
              opacity-0 group-hover:opacity-100
              animate-gold-sweep
            "
          />

          {/* MOVING TEXT TRACK */}
          <div
            ref={(el) => {
              if (el) trackRefs.current[index] = el;
            }}
            className="relative z-10 flex whitespace-nowrap"
          >
            <span className="px-24 text-sm md:text-lg font-medium text-white/90 group-hover:text-[#ffd76a]">
              {strip.text}
            </span>
            <span className="px-24 text-sm md:text-lg font-medium text-white/90 group-hover:text-[#ffd76a]">
              {strip.text}
            </span>
            <span className="px-24 text-sm md:text-lg font-medium text-white/90 group-hover:text-[#ffd76a]">
              {strip.text}
            </span>
            <span className="px-24 text-sm md:text-lg font-medium text-white/90 group-hover:text-[#ffd76a]">
              {strip.text}
            </span>
          </div>
        </div>
      ))}
    </section>
  );
};

export default HomeMarqueeStrips;
