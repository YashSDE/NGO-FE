import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { useNavigate } from "react-router-dom";

type PortfolioItem = {
  label: string;
  href: string;
};

const ITEMS: PortfolioItem[] = [
  { label: "Web Projects", href: "/portfolio/Virtualtour" },
  { label: "Mobile Apps", href: "/portfolio" },
  { label: "Branding", href: "/portfolio" },
  { label: "Marketing Campaigns", href: "/portfolio" },
  { label: "UI / UX Case Studies", href: "/portfolio" },
];

export default function PortfolioDropdown() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  // outside click + ESC
  useEffect(() => {
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (
        e instanceof MouseEvent &&
        wrapRef.current?.contains(e.target as Node)
      )
        return;
      setOpen(false);
    };

    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", (e) => e.key === "Escape" && close(e));

    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close as any);
    };
  }, []);

  // GSAP open animation
  useEffect(() => {
    if (!panelRef.current) return;

    if (open) {
      gsap.fromTo(
        panelRef.current,
        { autoAlpha: 0, y: 10, scale: 0.98 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.18, ease: "power2.out" }
      );
    } else {
      gsap.to(panelRef.current, {
        autoAlpha: 0,
        y: 8,
        scale: 0.985,
        duration: 0.14,
        ease: "power2.in",
      });
    }
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      {/* Trigger */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();

          navigate("/portfolio"); // ✅ redirect
          setOpen((v) => !v);     // ✅ open dropdown
        }}
        className="
          group relative text-sm font-medium text-muted-foreground
          transition-colors duration-300 hover:text-foreground
          nav-pressable inline-flex items-center gap-2
        "
      >
        <span>Portfolio</span>

        {/* underline */}
        <span
          className="
            pointer-events-none absolute left-1/2 -bottom-1 h-[2px] w-0
            -translate-x-1/2
            bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))]
            transition-all duration-300 group-hover:w-full
          "
        />

        <ChevronDown
          className={`h-4 w-4 transition-transform duration-300 ${
            open ? "rotate-180 text-foreground" : ""
          }`}
        />
      </button>

      {/* Panel */}
      <div
        ref={panelRef}
        style={{ visibility: open ? "visible" : "hidden" }}
        className="
          absolute left-0 mt-3 w-[260px]
          rounded-2xl overflow-hidden
          border border-white/10
          bg-slate-900/70 backdrop-blur-xl
          shadow-[0_20px_60px_rgba(0,0,0,0.45)]
          z-50
        "
      >
        <div className="py-3">
          {ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              className="w-full px-5 py-3 text-left text-white/85 font-semibold hover:bg-white/5 transition"
              onClick={() => {
                navigate(item.href);
                setOpen(false);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
