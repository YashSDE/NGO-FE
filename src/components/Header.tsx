// import { useState } from "react";
// import { Menu, X } from "lucide-react";
// import { Button } from "@/components/ui/button";

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   const navLinks = [
//     { label: "Home", href: "#home" },
//     { label: "Our Services", href: "#our services" },
//     { label: "Portfolio", href: "#portfolio" },
//     { label: "About Us", href: "#about us" },
//     { label: "Pricing", href: "#pricing" },
//     { label: "Our Clients", href: "#our clients" },
//     { label: "Blogs", href: "#blogs" },
//   ];

//   return (
//     <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
//       <div className="container mx-auto px-4">
//         <div className="flex items-center justify-between h-20">
//           {/* Logo */}
//           <a href="#home" className="flex items-center gap-2">
//             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
//               <span className="text-primary-foreground font-heading font-bold text-xl">C</span>
//             </div>
//             <span className="font-heading font-bold text-xl text-foreground">Codeology</span>
//           </a>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center gap-8">
//   {navLinks.map((link, index) => {
//     const clickClass =
//       index === 0
//         ? "nav-pressable nav-click-ripple" // Home
//         : index === 1
//         ? "nav-pressable nav-click-swipe"  // Our Services
//         : index === 2
//         ? "nav-pressable nav-click-3d"     // Portfolio
//         : "nav-pressable nav-click-glow";  // Rest

//     return (
//       <a
//         key={link.label}
//         href={link.href}
//         className={`
//           group relative text-sm font-medium text-muted-foreground
//           transition-colors duration-300 hover:text-foreground
//           ${clickClass}
//         `}
//       >
//         <span>{link.label}</span>
//         <span
//           className="
//             pointer-events-none
//             absolute left-1/2 -bottom-1 h-[2px] w-0
//             -translate-x-1/2
//             bg-gradient-to-r from-primary via-accent to-primary
//             transition-all duration-300
//             group-hover:w-full
//           "
//         />
//       </a>
//     );
//   })}
// </nav>



//        {/* CTA Button */}
//           <div className="hidden md:block">
//   <Button
//     className="
//       relative overflow-hidden rounded-full px-6 py-2
//       font-semibold btn-gradient
//       transition-transform duration-300 hover:scale-105
//       hover:shadow-[0_0_25px_rgba(129,140,248,0.6)]
//       nav-pressable nav-click-glow
//     "
//   >
//     <span className="relative z-10">Get Started</span>

//     {/* shiny sweep */}
//     <span
//       className="
//         pointer-events-none
//         absolute inset-0
//         -translate-x-full
//         bg-gradient-to-r from-white/30 via-white/70 to-white/30
//         opacity-60
//         skew-x-[-20deg]
//         transition-transform duration-500
//         hover:translate-x-full
//       "
//     />
//   </Button>
// </div>



//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden text-foreground"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//           >
//             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div className="md:hidden py-4 border-t border-border/50">
//             <nav className="flex flex-col gap-4">
//   {navLinks.map((link) => (
//     <a
//       key={link.label}
//       href={link.href}
//       className="
//         nav-pressable nav-click-ripple
//         text-muted-foreground hover:text-foreground
//         transition-colors duration-300 font-medium py-2
//       "
//       onClick={() => setIsMenuOpen(false)}
//     >
//       {link.label}
//     </a>
//   ))}

//   <Button
//     className="
//       btn-gradient rounded-full px-6 mt-4
//       nav-pressable nav-click-glow
//     "
//   >
//     Get Started
//   </Button>
// </nav>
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
// import GsapGlowButton from "./ui/GsapGlowButton";
import GsapOutlineElasticButton from "./ui/GsapOutlineElasticButton";


const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // store refs for nav items (desktop)
  const navItemsRef = useRef<HTMLAnchorElement[]>([]);
  // CTA button ref
  const ctaRef = useRef<HTMLButtonElement | null>(null);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Our Services", href: "#our services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "About Us", href: "#about us" },
    { label: "Pricing", href: "#pricing" },
    { label: "Our Clients", href: "#our clients" },
    { label: "Blogs", href: "#blogs" },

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

              {/* Outer gradient border with smooth corners */}
              <div
                className="p-[px] rounded-2xl bg-gradient-to-br 
                           from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]
                          shadow-[0_0_0px_hsl(var(--gradient-start)/0.7),0_0_20px_hsl(var(--gradient-end)/0.5)]"
              >
                {/* Inner card surface */}
                <div className="rounded-2xl bg-[hsl(var(--surface))] 
                flex items-center justify-center
                w-20 h-20 overflow-hidden">
                  <img
                    src="/LOGO.png"
                    alt="Company Logo"
                    className="w-[80%] h-[80%] object-contain"
                  />
                </div>
              </div>
              {/* Subtle under-glow */}
              <div className="pointer-events-none absolute inset-0 -z-10 rounded-2xl blur-xl opacity-50
                              bg-[radial-gradient(circle_at_10%_0%,hsl(var(--glow-secondary)/0.7),transparent_55%)]" />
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
                  // allow normal anchor behavior but still animate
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
                  className="
                    pointer-events-none
                    absolute left-1/2 -bottom-1 h-[2px] w-0
                    -translate-x-1/2
                    bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]
                    transition-all duration-300
                    group-hover:w-full
                  "
                />
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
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
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    playClickAnimation(e.currentTarget);
                    setIsMenuOpen(false);
                  }}
                  className="
                    text-muted-foreground hover:text-foreground
                    transition-colors duration-300 font-medium py-2
                  "
                >
                  {link.label}
                </a>
              ))}
              <Button
                onClick={(e) => {
                  playClickAnimation(e.currentTarget as HTMLButtonElement);
                  setIsMenuOpen(false);
                }}
                className="btn-gradient rounded-full px-6 mt-4"
              >
                Get Started
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
