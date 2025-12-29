"use client";

import React, { useRef, useEffect, useState } from "react";
import { Youtube, ShoppingBag, ArrowRight } from "lucide-react";
import { FaYoutube } from "react-icons/fa";

const AboutSectionNeon3D = () => {
  const cardRef = useRef(null);
  const sectionRef = useRef(null);

  const [isImageVisible, setIsImageVisible] = useState(false);
  const [isContentVisible, setIsContentVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsImageVisible(true);
            setTimeout(() => setIsContentVisible(true), 1000);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  // 3D tilt (image only) + neon BLUE light
  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const light = card.parentElement?.querySelector("[data-neon-light]");
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y - rect.height / 2) / rect.height) * -12;
    const rotateY = ((x - rect.width / 2) / rect.width) * 12;

    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    card.style.transform = `
      perspective(900px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateZ(14px)
    `;

    if (light) {
      light.style.background = `
        radial-gradient(
          circle at ${px}% ${py}%,
          rgba(56,189,248,0.45),
          rgba(45,212,191,0.25) 30%,
          transparent 60%
        )
      `;
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;

    const light = card.parentElement?.querySelector("[data-neon-light]");

    card.style.transform =
      "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    if (light) light.style.background = "transparent";
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="
       relative overflow-hidden
  backdrop-blur-lg
  bg-[#021523]
  border border-[#0ea5e980]
  shadow-[0_8px_25px_rgba(8,145,178,0.45)]
  rounded-3xl
"
    >
      {/* Background fog */}
      <div className="absolute inset-0 w-full h-full opacity-30 z-0">
        <div className="w-full h-full bg-gradient-to-br from-[#0f172a] via-[#0b314b] to-[#022c3a]" />
      </div>

      {/* glowing blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute rounded-full blur-3xl opacity-40"
          style={{
            top: "-10%",
            left: "-5%",
            width: "600px",
            height: "600px",
            background:
              "radial-gradient(circle, rgba(56,189,248,0.35) 0%, rgba(8,145,178,0.25) 50%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full blur-3xl opacity-40"
          style={{
            bottom: "-20%",
            right: "-10%",
            width: "700px",
            height: "700px",
            background:
              "radial-gradient(circle, rgba(14,165,233,0.3) 0%, rgba(45,212,191,0.22) 50%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full blur-3xl opacity-30"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "800px",
            height: "800px",
            background:
              "radial-gradient(circle, rgba(37,99,235,0.16) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* ✅ SINGLE MAIN CARD (like first image) */}
        <div
          className="
            relative rounded-[48px] overflow-hidden
            border border-[#1d4ed880]
            bg-gradient-to-br from-[#021321] via-[#03253a] to-[#063750]
            shadow-[0_0_80px_rgba(8,145,178,0.35)]
            backdrop-blur-xl
          "
        >
          {/* neon overlay */}
          <div
            className="absolute inset-0 pointer-events-none rounded-[48px]"
          />

          {/* inner padding + layout */}
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 p-10 md:p-14 lg:p-16 items-center">
            {/* ================= LEFT : IMAGE ================= */}
            <div
              className="flex justify-center lg:justify-start transition-all duration-1000 ease-out"
              style={{
                opacity: isImageVisible ? 1 : 0,
                transform: isImageVisible
                  ? "translateX(0) scale(1)"
                  : "translateX(-100px) scale(0.8)",
              }}
            >
              <div className="relative w-[480px] max-w-full">
                <div
                  className="relative group"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* neon hover light */}
                  <div
                    className="absolute inset-0 rounded-[36px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    data-neon-light
                  />

                  <div
                    ref={cardRef}
                    className="
                      relative rounded-[36px] overflow-hidden w-full aspect-square
                      shadow-[0_0_40px_rgba(8,145,178,0.45)]
                      transition-transform duration-300
                    "
                  >
                    <img
                      src="Sujeetsir.png"
                      alt="Sujeet Govindani"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="mt-6 text-center">
                    <h3 className="text-3xl md:text-4xl font-bold text-[#f9fafb]">
                      Sujeet Govindani
                    </h3>
                    <p className="text-[#38bdf8] font-semibold mt-1 tracking-[0.18em]">
                      FOUNDER & CEO
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ================= RIGHT : CONTENT (NO CARD) ================= */}
            <div className="flex justify-center lg:justify-start">
              <div
                className="relative w-full max-w-[650px] space-y-10 transition-all duration-1000 ease-out"
                style={{
                  opacity: isContentVisible ? 1 : 0,
                  transform: isContentVisible
                    ? "translateX(0)"
                    : "translateX(100px)",
                }}
              >
                {/* vertical line */}
                <span
                  className="absolute left-0 top-0 w-[2px] transition-all duration-1200 origin-top"
                  style={{
                    height: "100%",
                    background:
                      "linear-gradient(to bottom, rgba(56,189,248,0.9), transparent)",
                    transform: isContentVisible ? "scaleY(1)" : "scaleY(0)",
                    opacity: isContentVisible ? 1 : 0,
                  }}
                />

                <div className="pl-8 space-y-8">
                  <p
                    className={`ceo-line text-xl md:text-2xl font-semibold leading-relaxed transition-all duration-700 delay-100 ${
                      isContentVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-5"
                    }`}
                    style={{ color: "#e5e7eb" }}
                  >
                    Founder of{" "}
                    <span className="highlighted-text text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#38bdf8] to-[#2dd4bf] bg-clip-text text-transparent animate-pulse-glow">
                      Govindani Infotech Pvt. Ltd.
                    </span>{" "}
                    & a recognized digital marketing expert.
                  </p>

                  <p
                    className={`ceo-line text-xl md:text-2xl font-semibold leading-relaxed transition-all duration-700 delay-300 ${
                      isContentVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-5"
                    }`}
                    style={{ color: "#e5e7eb" }}
                  >
                    <span className="highlighted-text text-2xl md:text-4xl font-bold bg-gradient-to-r from-[#38bdf8] to-[#2dd4bf] bg-clip-text text-transparent animate-pulse-glow">
                      5+ years
                    </span>{" "}
                    of experience turning{" "}
                    <span className="font-semibold" style={{ color: "#e5e7eb" }}>
                      online visibility
                    </span>{" "}
                    into real sales growth.
                  </p>

                  <p
                    className={`ceo-line text-xl md:text-2xl font-semibold leading-relaxed transition-all duration-700 delay-500 ${
                      isContentVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-5"
                    }`}
                    style={{ color: "#e5e7eb" }}
                  >
                    Strategy-first marketing {" "}
                    <span className="font-semibold" style={{ color: "#e5e7eb" }}>
                      no noise
                    </span>
                    , only measurable results.
                  </p>

                  <p
                    className={`ceo-line text-xl md:text-2xl font-semibold leading-relaxed transition-all duration-700 delay-700 ${
                      isContentVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-5"
                    }`}
                    style={{ color: "#e5e7eb" }}
                  >
                    Author of{" "}
                    <span className="highlighted-text text-2xl md:text-4xl font-bold bg-gradient-to-r from-[#38bdf8] to-[#2dd4bf] bg-clip-text text-transparent animate-pulse-glow">
                      25+ digital marketing books
                    </span>{" "}
                    used worldwide.
                  </p>
                </div>

                <div
                  className="ml-8 flex flex-wrap items-center gap-4"
                  style={{
                    opacity: isContentVisible ? 1 : 0,
                    transform: isContentVisible
                      ? "translateY(0)"
                      : "translateY(20px)",
                    transitionDelay: "900ms",
                    transition: "all 1000ms ease-out",
                  }}
                >
                  <span className="inline-flex items-center gap-2 text-black/80 bg-white/70 uppercase tracking-widest font-semibold text-lg rounded-full px-7 py-2 shadow-lg">
  Discover More
  <ArrowRight className="h-5 w-5" />
</span>
                  
                  <div className="flex items-center gap-3">
                    {/* YouTube Icon */}
                    <a
                      href="https://youtube.com/@sujeetgovindani?si=u2CfkroPk0GdNTKT"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex items-center justify-center w-12 h-12 rounded-full border-2 border-[#38bdf8] bg-[#0f172a]/50 hover:bg-[#ff0000] hover:border-[#ff0000] transition-all duration-300 hover:scale-110"
                      aria-label="Visit YouTube Channel"
                    >
                      <FaYoutube className="h-6 w-6 text-[#38bdf8] group-hover:text-white transition-colors duration-300" />
                      <div className="absolute inset-0 rounded-full bg-[#ff0000] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
                    </a>

                    {/* Amazon Icon */}
                    <a
                      href="https://www.amazon.in/stores/SUJEET-GOVINDANI/author/B08ZMRQSYY?ref=ap_rdr&shoppingPortalEnabled=true"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative flex items-center justify-center w-12 h-12 rounded-full border-2 border-[#38bdf8] bg-[#0f172a]/50 hover:bg-[#ff9900] hover:border-[#ff9900] transition-all duration-300 hover:scale-110"
                      aria-label="Visit Amazon Author Page"
                    >
                      <ShoppingBag className="h-6 w-6 text-[#38bdf8] group-hover:text-white transition-colors duration-300" />
                      <div className="absolute inset-0 rounded-full bg-[#ff9900] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS Animations */}
      <style>{`
        @keyframes pulse-glow {
          0%,
          100% {
            filter: drop-shadow(0 0 1px rgba(56, 189, 248, 0.25))
              drop-shadow(0 0 3px rgba(45, 212, 191, 0.22));
            transform: scale(1);
          }
          50% {
            filter: drop-shadow(0 0 2px rgba(56, 189, 248, 0.45))
              drop-shadow(0 0 5px rgba(45, 212, 191, 0.32));
            transform: scale(1.01);
          }
        }

        @keyframes text-glow {
          0%,
          100% {
            text-shadow: 0 0 10px rgba(56, 189, 248, 0.16);
          }
          50% {
            text-shadow: 0 0 14px rgba(56, 189, 248, 0.26);
          }
        }

        .animate-pulse-glow {
          animation: pulse-glow 4s ease-in-out infinite;
        }

        .ceo-line {
          animation: text-glow 4s ease-in-out infinite;
        }

        .highlighted-text {
          display: inline-block;
          transition: all 0.3s ease;
        }

        .highlighted-text:hover {
          transform: scale(1.08);
          filter: brightness(1.2) !important;
        }

        .delay-100 { transition-delay: 100ms; }
        .delay-300 { transition-delay: 300ms; }
        .delay-500 { transition-delay: 500ms; }
        .delay-700 { transition-delay: 700ms; }
        .delay-900 { transition-delay: 900ms; }
        .duration-1200 { transition-duration: 1200ms; }
      `}</style>
    </section>
  );
};

export default AboutSectionNeon3D;