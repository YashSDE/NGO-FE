import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Instagram,
  Twitter,
  Linkedin,
  Facebook,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // ✅ YOUR CONTENT ONLY
  const services = [
    "Lead Generation",
    "Email Marketing",
    "Public Relations",
    "Link Building",
    "Videography",
    "Graphic Designing",
    "Virtual Tour",
    "Search Engine Optimization",
    "Performance Marketing",
  ];

  const supportLinks = ["Contact Us", "Consultancy", "Careers"];

  const companyLinks = ["About Us", "Members", "Awards", "Portfolio", "Our Clients"];

  return (
    <footer id="contact" className="pt-24 pb-10 relative overflow-hidden">
      {/* Background Effects (same idea) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/15 rounded-full blur-[140px] animate-orb-1" />
        <div className="absolute bottom-24 right-16 w-80 h-80 bg-accent/15 rounded-full blur-[160px] animate-orb-2" />
        <div className="absolute top-1/2 left-1/2 w-[28rem] h-[28rem] bg-purple-500/10 rounded-full blur-[180px] -translate-x-1/2 -translate-y-1/2 animate-orb-3" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Animated Section Header (UNCHANGED) */}
        <div className="text-center  mb-5 pt-0">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-0">
            {"Hear It From Our ".split(" ").map((word, idx) => (
              <span
                key={idx}
                className="inline-block mr-3"
                style={{
                  animation: isVisible
                    ? `bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) ${
                        idx * 0.1
                      }s both`
                    : "none",
                }}
              >
                {word}
              </span>
            ))}
            <span
              className="gradient-text inline-block"
              style={{
                background: "linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: isVisible
                  ? "bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.4s both, float-gentle 3s ease-in-out 1s infinite"
                  : "none",
              }}
            >
              Clients
            </span>
          </h2>
        </div>

        {/* CTA strip (same idea, NO extra new marketing lines — keep minimal) */}
        <div className="mb-14">
          <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-surface/40 backdrop-blur-xl p-6 md:p-8">
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/15 blur-[90px]" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-accent/15 blur-[90px]" />

            <div className="relative grid md:grid-cols-2 gap-6 items-center">
              <div>
                <p className="text-primary font-medium mb-2">Let’s Connect</p>
                <h3 className="font-heading text-2xl md:text-3xl font-bold leading-tight">
                  Start your next <span className="gradient-text">project</span> with us.
                </h3>
                <p className="text-muted-foreground mt-2">
                  Transforming ideas into digital excellence.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 md:justify-end">
                <a href="#portfolio">
                  <Button className="btn-gradient rounded-full px-7 w-full sm:w-auto">
                    Portfolio <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </a>
                <a href="#contact">
                  <Button
                    variant="outline"
                    className="rounded-full px-7 w-full sm:w-auto border-border/50 hover:border-primary/60"
                  >
                    Contact <Send className="w-4 h-4 ml-2" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Grid (same layout idea) */}
        <div className="grid lg:grid-cols-12 gap-10 mb-14">
          {/* Brand + about + contact cards + social */}
          <div className="lg:col-span-4">
            {/* Logo (same as your current) */}
            <a href="#home" className="inline-flex items-center mb-6 group">
              <img
                src="/mainlogo.webp"
                alt="Company Logo"
                className="h-12 sm:h-20 md:h-20 lg:h-20 w-auto object-contain
                       transition-transform duration-300 group-hover:scale-105
                       drop-shadow-[0_0_15px_rgba(99,102,241,0.35)]"
              />
            </a>

            {/* ✅ YOUR about content (from screenshot idea) */}
            <p className="text-muted-foreground leading-relaxed mb-6">
              Transforming Ideas into Digital Excellence. Elevate your online presence
              with our innovative solutions and strategic digital services.
            </p>

            {/* Contact cards (same effect) */}
            <div className="grid gap-3">
              <a
                href="mailto:info@codeology.com"
                className="group flex items-center gap-3 rounded-xl border border-border/40 bg-surface/40 backdrop-blur px-4 py-3 hover:border-primary/50 transition-all"
              >
                <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium text-foreground truncate">info@codeology.com</p>
                </div>
                <ArrowRight className="w-4 h-4 ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
              </a>

              <a
                href="tel:+1234567890"
                className="group flex items-center gap-3 rounded-xl border border-border/40 bg-surface/40 backdrop-blur px-4 py-3 hover:border-primary/50 transition-all"
              >
                <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">Call</p>
                  <p className="font-medium text-foreground truncate">+1 234 567 890</p>
                </div>
                <ArrowRight className="w-4 h-4 ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
              </a>

              <div className="flex items-start gap-3 rounded-xl border border-border/40 bg-surface/40 backdrop-blur px-4 py-3">
                <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mt-0.5">
                  <MapPin className="w-5 h-5 text-primary" />
                </span>
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-medium text-foreground">123 Digital Street, Tech City, TC 12345</p>
                </div>
              </div>
            </div>

            {/* Social (same premium buttons) */}
            <div className="mt-6">
  <p className="text-sm text-muted-foreground mb-3">Follow</p>

  <div className="flex gap-3">
    {/* Facebook */}
    <a
      href="#"
      aria-label="Facebook"
      className="w-11 h-11 rounded-full border border-border/50 bg-surface/40 backdrop-blur
                 flex items-center justify-center transition-all
                 hover:bg-[#1877F2]/15 hover:border-[#1877F2]/60"
    >
      <Facebook className="w-5 h-5 text-[#1877F2]" />
    </a>

    {/* Instagram */}
    <a
      href="#"
      aria-label="Instagram"
      className="w-11 h-11 rounded-full border border-border/50 bg-surface/40 backdrop-blur
                 flex items-center justify-center transition-all
                 hover:bg-gradient-to-br hover:from-[#f58529]/20 hover:via-[#dd2a7b]/20 hover:to-[#8134af]/20
                 hover:border-[#dd2a7b]/60"
    >
      <Instagram className="w-5 h-5 text-[#dd2a7b]" />
    </a>

    {/* LinkedIn */}
    <a
      href="#"
      aria-label="LinkedIn"
      className="w-11 h-11 rounded-full border border-border/50 bg-surface/40 backdrop-blur
                 flex items-center justify-center transition-all
                 hover:bg-[#0A66C2]/15 hover:border-[#0A66C2]/60"
    >
      <Linkedin className="w-5 h-5 text-[#0A66C2]" />
    </a>

    {/* Twitter / X */}
    <a
      href="#"
      aria-label="Twitter"
      className="w-11 h-11 rounded-full border border-border/50 bg-surface/40 backdrop-blur
                 flex items-center justify-center transition-all
                 hover:bg-[#1DA1F2]/15 hover:border-[#1DA1F2]/60"
    >
      <Twitter className="w-5 h-5 text-[#1DA1F2]" />
    </a>
  </div>
</div>

          </div>

          {/* ✅ Services (same “chip style idea” but YOUR services list) */}
          <div className="lg:col-span-4">
            <h4 className="font-heading font-semibold text-lg text-foreground mb-5">
              Services
            </h4>

            <div className="rounded-2xl border border-border/40 bg-surface/40 backdrop-blur p-5">
              <div className="flex flex-wrap gap-2">
                {services.map((service, index) => (
                  <a
                    key={index}
                    href="#services"
                    className="px-3 py-2 rounded-full border border-border/40 bg-background/20
                               text-sm text-muted-foreground hover:text-foreground
                               hover:border-primary/50 hover:bg-primary/10 transition-all"
                  >
                    {service}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ✅ Support + Company (same cards idea) */}
          <div className="lg:col-span-4 grid sm:grid-cols-2 gap-8 lg:gap-10">
            <div>
              <h4 className="font-heading font-semibold text-lg text-foreground mb-5">
                Support
              </h4>
              <div className="rounded-2xl border border-border/40 bg-surface/40 backdrop-blur p-5">
                <ul className="space-y-3">
                  {supportLinks.map((item, idx) => (
                    <li key={idx}>
                      <a
                        href="#contact"
                        className="group flex items-center justify-between text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity" />
                          {item}
                        </span>
                        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-lg text-foreground mb-5">
                Company
              </h4>
              <div className="rounded-2xl border border-border/40 bg-surface/40 backdrop-blur p-5">
                <ul className="space-y-3">
                  {companyLinks.map((item, idx) => (
                    <li key={idx}>
                      <a
                        href="#"
                        className="group flex items-center justify-between text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity" />
                          {item}
                        </span>
                        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Business Hours (same idea + mini newsletter) */}
            <div className="sm:col-span-2">
              <h4 className="font-heading font-semibold text-lg text-foreground mb-5">
                Business Hours
              </h4>

              <div className="rounded-2xl border border-border/40 bg-surface/40 backdrop-blur p-5">
                <div className="space-y-3 text-muted-foreground text-sm">
                  <div className="flex items-center justify-between">
                    <span>Monday - Friday</span>
                    <span className="text-foreground font-medium">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Saturday</span>
                    <span className="text-foreground font-medium">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Sunday</span>
                    <span className="text-primary font-semibold">Closed</span>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-border/30">
                  <p className="text-sm text-muted-foreground mb-3">Get updates (no spam)</p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      placeholder="Email"
                      className="flex-1 px-4 py-3 rounded-full bg-background border border-border/60 focus:border-primary focus:outline-none transition-colors text-sm"
                    />
                    <Button className="btn-gradient rounded-full px-4">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Bar (same idea) */}
        <div className="pt-8 border-t border-border/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Codeology Solutions. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations (same idea) */}
      <style>{`
        @keyframes bounce-in {
          from { transform: scale(0) translateY(-50px); opacity: 0; }
          to { transform: scale(1) translateY(0); opacity: 1; }
        }

        @keyframes float-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @keyframes orb-1 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(45px,-30px) scale(1.12); }
        }
        @keyframes orb-2 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(-55px,40px) scale(1.18); }
        }
        @keyframes orb-3 {
          0%, 100% { transform: translate(-50%,-50%) scale(1); }
          50% { transform: translate(-46%,-56%) scale(1.22); }
        }

        .animate-orb-1 { animation: orb-1 14s ease-in-out infinite; }
        .animate-orb-2 { animation: orb-2 18s ease-in-out infinite; }
        .animate-orb-3 { animation: orb-3 22s ease-in-out infinite; }
      `}</style>
    </footer>
  );
};

export default Footer;
