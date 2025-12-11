import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroGsapCard from "./HeroGsapCard ";
const HeroSection = () => {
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
              <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight hero-animate hero-title">
                Your Path To{" "}
                <span className="gradient-text glow-text hero-title-main">
                  Digital Excellence
                </span>
              </h1>
            </div>
            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed hero-animate">
              We transform your digital vision into reality with cutting-edge web
              development, mobile apps, and innovative digital solutions that drive
              business growth.
            </p>
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 hero-animate">
              <Button className="btn-gradient rounded-full px-8 py-6 text-lg group">
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                className="rounded-full px-8 py-6 text-lg border-border hover:bg-surface-light hover:border-primary/50 group"
              >
                <Play className="mr-2 w-5 h-5 text-primary" />
                Watch Demo
              </Button>
            </div>
          </div>
        </HeroGsapCard>
        {/* Trust Indicators */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="text-3xl font-heading font-bold gradient-text">50+</span>
            <span className="text-sm">Projects Delivered</span>
          </div>
          <div className="w-px h-8 bg-border hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-3xl font-heading font-bold gradient-text">30+</span>
            <span className="text-sm">Happy Clients</span>
          </div>
          <div className="w-px h-8 bg-border hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-3xl font-heading font-bold gradient-text">5+</span>
            <span className="text-sm">Years Experience</span>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;