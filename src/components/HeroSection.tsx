"use client";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroGsapCard from "./HeroGsapCard ";
import { useEffect, useState } from "react";

const HeroSection = () => {

const subtitleText =
    "We are a leading provider of comprehensive digital marketing and IT solutions, Dedicated to helping businesses thrive in the digital age.";

  const [visibleWords, setVisibleWords] = useState<string[]>([]);

  useEffect(() => {
    const words = subtitleText.split(" ");
    const timeouts: number[] = [];

    words.forEach((word, index) => {
      const timeout = setTimeout(() => {
        setVisibleWords((prev) => [...prev, word]);
      }, index * 200); // 200ms per word
      timeouts.push(timeout as unknown as number);
    });

    return () => {
      timeouts.forEach((t) => clearTimeout(t));
    };
  }, [subtitleText]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background Effects */}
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
      {/* :arrow_down: Card + Text inside */}
      <div className="container mx-auto px-4 relative z-10">
        <HeroGsapCard>
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-8 hero-badge">
              
              <span className="text-sm hero-badge text"
              data-text="WELCOME TO GOVINDANI INFOTECH"
              >
                WELCOME TO GOVINDANI INFOTECH
              </span>
            </div>

{/* Main Heading */}
<div className="relative inline-block hero-title-shell">
  <span className="hero-title-ring" aria-hidden="true"></span>
  <span className="hero-title-orbit-line" aria-hidden="true"></span>
  <span className="hero-title-particles" aria-hidden="true"></span>
    <h1
  className="
    hero-heading 
    text-4xl md:text-6xl lg:text-7xl 
    mb-6 leading-tight hero-animate font-semibold
  "
>
  <span
    className="
      bg-gradient-to-r from-[#d5b46c] via-[#f3d995] to-[#d5b46c]
      bg-clip-text text-transparent 
      animate-gold-shine
    "
  >
    Your Path To
  </span>{" "}
  <span className="hero-gold font-bold">
    Digital Excellence
  </span>
</h1>
  
</div>

  {/* Subtitle with word-by-word animation */}
            <p className="text-lg md:text-xl text-[#e4e4e7] mb-10 max-w-2xl mx-auto leading-relaxed hero-animate">
              {visibleWords.map((word, i) => (
                <span key={i} className="fade-in-word">
                  {word}{" "}
                </span>
              ))}
            </p>
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 hero-animate">
              <Button className="relative overflow-hidden rounded-full px-8 py-6 text-lg font-medium
                bg-gradient-to-r from-primary to-accent
                bg-[length:200%_200%] hover:bg-right-bottom
                transform hover:-translate-y-1
                shadow-lg hover:shadow-primary/30
                transition-all duration-500 group">
                <span className="relative z-10 flex items-center">
    Get Started
    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
  </span>

           {/* Shine swipe */}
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
  {/* Glowing aura on hover */}
  <span
    className="
      pointer-events-none absolute inset-0 rounded-full
      bg-primary/20 opacity-0 group-hover:opacity-100
      blur-xl transition-opacity duration-300
    "
  />

  {/* Play icon with pulse */}
  <span
    className="
      relative flex h-10 w-10 items-center justify-center
      rounded-full border border-primary/60 bg-primary/10
      overflow-hidden
    "
  >
    {/* Outer pulse ring */}
    <span
      className="
        absolute inline-flex h-full w-full rounded-full
        border border-primary/40
        animate-[ping_1.5s_ease-out_infinite]
      "
    />
    {/* Actual icon */}
    <Play
      className="
        relative w-5 h-5 text-primary
        transition-transform duration-300
        group-hover:scale-110
      "
    />
  </span>

  {/* Text */}
  <span className="relative z-10">
    Watch Demo
  </span>
</Button>

            </div>
          </div>
        </HeroGsapCard>

          
        </div>
      </div>
    </section>
  );
};
export default HeroSection;