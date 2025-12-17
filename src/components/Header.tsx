
// import { useState, useEffect, useRef } from "react";
// import { Menu, X } from "lucide-react";
// import { gsap } from "gsap";
// import { Button } from "@/components/ui/button";
// // import GsapGlowButton from "./ui/GsapGlowButton";
// import GsapOutlineElasticButton from "./ui/GsapOutlineElasticButton";


// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   // store refs for nav items (desktop)
//   const navItemsRef = useRef<HTMLAnchorElement[]>([]);
//   // CTA button ref
//   const ctaRef = useRef<HTMLButtonElement | null>(null);

//   const navLinks = [
//     { label: "Home", href: "#home" },
//     { label: "Our Services", href: "#our services" },
//     { label: "Portfolio", href: "#portfolio" },
//     { label: "About Us", href: "#about us" },
//     { label: "Pricing", href: "#pricing" },
//     { label: "Our Clients", href: "#our clients" },
//     { label: "Blogs", href: "#blogs" },

//   ];

//   // 🔹 1) Stagger-in animation when header mounts
//   useEffect(() => {
//     if (!navItemsRef.current.length) return;

//     gsap.from(navItemsRef.current, {
//       y: -16,
//       opacity: 0,
//       duration: 0.55,
//       ease: "power3.out",
//       stagger: 0.06,
//     });

//     if (ctaRef.current) {
//       gsap.from(ctaRef.current, {
//         y: -16,
//         opacity: 0,
//         duration: 0.55,
//         ease: "power3.out",
//         delay: 0.2,
//       });
//     }
//   }, []);

//   // 🔹 2) Click animation for nav + CTA (variant A: bounce + glow)
//   const playClickAnimation = (element: HTMLElement | null) => {
//     if (!element) return;

//     const tl = gsap.timeline();

//     tl.to(element, {
//       scale: 0.92,
//       duration: 0.1,
//       ease: "power2.out",
//     })
//       .to(element, {
//         scale: 1.08,
//         boxShadow: "0 0 28px rgba(34, 211, 238, 0.9)",
//         duration: 0.18,
//         ease: "elastic.out(1, 0.5)",
//       })
//       .to(element, {
//         scale: 1,
//         boxShadow: "0 0 0 rgba(0,0,0,0)",
//         duration: 0.25,
//         ease: "power2.inOut",
//       });
//   };

//   return (
//     <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
//       <div className="container mx-auto px-4">
//         <div className="flex items-center justify-between h-20">
//           <a href="#home" className="flex items-center gap-3">
//             <div className="relative">

//               {/* Outer gradient border with smooth corners */}
//                 <img
//                   src="/LOGO.png"
//                   alt="Company Logo"
//                   className="logo-main"
//                 />
              
//               {/* Subtle under-glow */}
//               <div className="pointer-events-none absolute inset-0 -z-10 rounded-2xl blur-xl opacity-50
//                               bg-[radial-gradient(circle_at_10%_0%,hsl(var(--glow-secondary)/0.7),transparent_55%)]" />
//             </div>
//           </a>
//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center gap-8">
//             {navLinks.map((link, index) => (
//               <a
//                 key={link.label}
//                 href={link.href}
//                 ref={(el) => {
//                   if (el) navItemsRef.current[index] = el;
//                 }}
//                 onClick={(e) => {
//                   // allow normal anchor behavior but still animate
//                   playClickAnimation(e.currentTarget);
//                 }}
//                 className="
//                   group relative text-sm font-medium text-muted-foreground
//                   transition-colors duration-300 hover:text-foreground
//                   nav-pressable
//                 "
//               >
//                 <span>{link.label}</span>
//                 <span
//                   className="
//                     pointer-events-none
//                     absolute left-1/2 -bottom-1 h-[2px] w-0
//                     -translate-x-1/2
//                     bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]
//                     transition-all duration-300
//                     group-hover:w-full
//                   "
//                 />
//               </a>
//             ))}
//           </nav>

//           {/* CTA Button */}
//           <div className="hidden md:block">
//             <GsapOutlineElasticButton />
//           </div>
//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden text-foreground transition-transform duration-200 active:scale-90"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//           >
//             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div className="md:hidden py-4 border-t border-border/50">
//             <nav className="flex flex-col gap-4">
//               {navLinks.map((link) => (
//                 <a
//                   key={link.label}
//                   href={link.href}
//                   onClick={(e) => {
//                     playClickAnimation(e.currentTarget);
//                     setIsMenuOpen(false);
//                   }}
//                   className="
//                     text-muted-foreground hover:text-foreground
//                     transition-colors duration-300 font-medium py-2
//                   "
//                 >
//                   {link.label}
//                 </a>
//               ))}
//               <Button
//                 onClick={(e) => {
//                   playClickAnimation(e.currentTarget as HTMLButtonElement);
//                   setIsMenuOpen(false);
//                 }}
//                 className="btn-gradient rounded-full px-6 mt-4"
//               >
//                 Get Started
//               </Button>
//             </nav>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// };

// export default Header;

import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { gsap } from "gsap";
import { Button } from "@/components/ui/button";
import GsapOutlineElasticButton from "./ui/GsapOutlineElasticButton";
import { NavLink } from "@/components/NavLink";
import ServicesDropdown from "./ui/ServicesDropdown";
import ServicesSection from "./ServicesSection";
import PortfolioDropdown from "./ui/PortfolioDropdown";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // store refs for nav items (desktop)
  const navItemsRef = useRef<HTMLAnchorElement[]>([]);
  // CTA button ref
  const ctaRef = useRef<HTMLButtonElement | null>(null);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "Portfolio", to: "/portfolio" },
    { label: "About", to: "/about" },
    { label: "Pricing", to: "/pricing" },
    { label: "Clients", to: "/clients" },
    { label: "Blogs", to: "/blogs" },
  ];

  // 🔹 1) Stagger-in animation when header mounts
  useEffect(() => {
    if (!navItemsRef.current.length) return;

    gsap.from(navItemsRef.current, {
      y: -16,
      opacity: 0,
      duration: 0.55,
      ease: "power3.out",
      stagger: 0.06,
    });

    if (ctaRef.current) {
      gsap.from(ctaRef.current, {
        y: -16,
        opacity: 0,
        duration: 0.55,
        ease: "power3.out",
        delay: 0.2,
      });
    }
  }, []);

  // 🔹 2) Click animation for nav + CTA (variant A: bounce + glow)
  const playClickAnimation = (element: HTMLElement | null) => {
    if (!element) return;

    const tl = gsap.timeline();

    tl.to(element, {
      scale: 0.92,
      duration: 0.1,
      ease: "power2.out",
    })
      .to(element, {
        scale: 1.08,
        boxShadow: "0 0 28px rgba(34, 211, 238, 0.9)",
        duration: 0.18,
        ease: "elastic.out(1, 0.5)",
      })
      .to(element, {
        scale: 1,
        boxShadow: "0 0 0 rgba(0,0,0,0)",
        duration: 0.25,
        ease: "power2.inOut",
      });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex items-center gap-3">
            <div className="relative">
              <img src="/LOGO.png" alt="Company Logo" className="logo-main" />

              <div className="pointer-events-none absolute inset-0 -z-10 rounded-2xl blur-xl opacity-50 bg-[radial-gradient(circle_at_10%_0%,hsl(var(--glow-secondary)/0.7),transparent_55%)]" />
              {/* Outer gradient border with smooth corners */}
              <img src="/logo-3.png" alt="Company Logo" className="logo-main" />
              {/* Subtle under-glow */}
              <div
                className="pointer-events-none absolute inset-0 -z-10 rounded-2xl blur-xl opacity-50
                              bg-[radial-gradient(circle_at_10%_0%,hsl(var(--glow-secondary)/0.7),transparent_55%)]"
              />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                ref={(el) => {
                  if (el) navItemsRef.current[index] = el;
                }}
                onClick={(e) => {
                  playClickAnimation(e.currentTarget);
                }}
                className="
                  group relative text-sm font-medium text-muted-foreground
                  transition-colors duration-300 hover:text-foreground
                  nav-pressable
                "
              >
                <span>{link.label}</span>
                <span
            {navLinks.map((link, index) => {
              // ✅ Replace Services link with dropdown
              if (link.label === "Services") {
                return (
                  <div
                    key="services-dropdown"
                    // store a dummy element to keep gsap indexes stable (optional)
                    ref={(el) => {
                      // @ts-ignore - we just need index alignment for gsap array
                      if (el) navItemsRef.current[index] = el as any;
                    }}
                    className="relative"
                    onClick={(e) => {
                      playClickAnimation(e.currentTarget as HTMLElement);
                    }}
                  >
                    <ServicesDropdown />
                  </div>
                );
              }

              // ✅ Replace Portfolio link with dropdown (NEW)
              if (link.label === "Portfolio") {
                return (
                  <div
                    key="portfolio-dropdown"
                    ref={(el) => {
                      // @ts-ignore - we just need index alignment for gsap array
                      if (el) navItemsRef.current[index] = el as any;
                    }}
                    className="relative"
                    onClick={(e) => {
                      playClickAnimation(e.currentTarget as HTMLElement);
                    }}
                  >
                    <PortfolioDropdown />
                  </div>
                );
              }

              // ✅ Normal links remain same
              return (
                <NavLink
                  key={link.label}
                  to={link.to}
                  ref={(el) => {
                    if (el) navItemsRef.current[index] = el;
                  }}
                  onClick={(e) => {
                    playClickAnimation(e.currentTarget);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="
          group relative text-sm font-medium text-muted-foreground
          transition-colors duration-300 hover:text-foreground
          nav-pressable
        "
                  activeClassName="text-foreground"
                >
                  <span>{link.label}</span>
                  <span
                    className="
            pointer-events-none
            absolute left-1/2 -bottom-1 h-[2px] w-0
            -translate-x-1/2
            bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]
            transition-all duration-300
            group-hover:w-full
          "
                  />
                </NavLink>
              );
            })}
          </nav>

         {/* Desktop CTA Buttons */}
<div className="hidden md:flex items-center gap-4">
  {/* Left: WOW PODCAST (same animation button) */}
  <GsapOutlineElasticButton label="WOW PODCAST" href="#wow-podcast" />

  {/* Right: Get Started (keep as-is) */}
  <GsapOutlineElasticButton />
</div>
          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground transition-transform duration-200 active:scale-90"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/50">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  onClick={(e) => {
                    playClickAnimation(e.currentTarget);
                    setIsMenuOpen(false);
                  }}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium py-2"
                  activeClassName="text-foreground"
                >
                  {link.label}
                </NavLink>
              ))}

              {/* ✅ Mobile CTAs (same look as existing Get Started) */}
              <div className="flex flex-col gap-3 mt-4">
                <Button
                  onClick={(e) => {
                    playClickAnimation(e.currentTarget as HTMLButtonElement);
                    setIsMenuOpen(false);
                  }}
                  className="btn-gradient rounded-full px-6"
                >
                  Get Started
                </Button>

                <Button
                  onClick={(e) => {
                    playClickAnimation(e.currentTarget as HTMLButtonElement);
                    setIsMenuOpen(false);
                  }}
                  className="btn-gradient rounded-full px-6"
                >
                  Wow Podcast
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
