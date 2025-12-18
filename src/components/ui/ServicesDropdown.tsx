import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

type MenuItem =
  | { label: string; href: string; children?: never }
  | { label: string; children: { label: string; href: string }[]; href?: never };

const ITEMS: MenuItem[] = [
  { label: "App Development", href: "/services/app-development" },
  { label: "Content Marketing", href: "/services/content-marketing" },
  {
    label: "Performance Marketing",
    children: [
      { label: "Google Ads", href: "/services/performance/google-ads" },
      { label: "Meta Ads", href: "/services/performance/meta-ads" },
      { label: "Conversion Optimization", href: "/services/performance/cro" },
    ],
  },
  {
    label: "Search Engine Optimization",
    children: [
      { label: "On-page SEO", href: "/services/seo/on-page" },
      { label: "Technical SEO", href: "/services/seo/technical" },
      { label: "Local SEO", href: "/services/seo/local" },
    ],
  },
  { label: "Social Media Management", href: "/services/social-media" },
  { label: "Videography", href: "/services/videography" },
  { label: "Virtual Tour", href: "/services/virtual-tour" },
  { label: "Web Creation", href: "/services/web-creation" },
];

export default function ServicesDropdown() {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState<string | null>(null);
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  // close: outside click + ESC
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
        setSubOpen(null);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSubOpen(null);
      }
    };

    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Animation effect
  useEffect(() => {
    if (!panelRef.current) return;

    if (open) {
      panelRef.current.style.transform = "translateY(0) scale(1)";
      panelRef.current.style.opacity = "1";
    } else {
      panelRef.current.style.transform = "translateY(8px) scale(0.985)";
      panelRef.current.style.opacity = "0";
    }
  }, [open]);

  const goTo = (href: string, label?: string) => {
    if (label) setActiveItem(label);
    navigate(href);
    setOpen(false);
    setSubOpen(null);
  };

  return (
    <div ref={wrapRef} className="relative">
      {/* ✅ Trigger row: TEXT navigates, ARROW toggles */}
      <div className="inline-flex items-center gap-2">
        {/* ✅ TEXT click = redirect to /services */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            goTo("/services", "Services");
          }}
          className="
    relative inline-flex items-center
    text-sm font-medium
    text-gray-400
    transition-colors duration-300
    hover:text-white

    after:content-['']
    after:absolute after:left-1/2 after:-bottom-1
    after:h-[2px] after:w-0
    after:-translate-x-1/2
    after:bg-gradient-to-r
    after:from-cyan-400 after:via-blue-500 after:to-cyan-400
    after:transition-all after:duration-300
    hover:after:w-full
  "
          aria-label="Go to Services page"
        >
          Services
        </button>

        {/* ✅ ARROW click = open dropdown (no redirect) */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();

            setOpen((v) => {
              const next = !v;
              if (!next) setSubOpen(null);
              return next;
            });
          }}
          className="p-1"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label="Toggle Services dropdown"
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180 text-cyan-400" : "text-gray-300"
              }`}
          />
        </button>
      </div>

      {/* Panel */}
      <div
        ref={panelRef}
        style={{
          visibility: open ? "visible" : "hidden",
          opacity: 0,
          transform: "translateY(8px) scale(0.985)",
          transition: "all 0.18s ease-out",
        }}
        className="
          absolute left-0 mt-3 w-[320px] sm:w-[360px]
          rounded-2xl overflow-hidden
          border border-cyan-400/20
          bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95
          backdrop-blur-xl
          shadow-[0_8px_32px_rgba(6,182,212,0.25),0_0_80px_rgba(6,182,212,0.15),0_2px_8px_rgba(0,0,0,0.5)]
          z-50
        "
        role="menu"
        onMouseLeave={() => setSubOpen(null)}
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10 pointer-events-none" />

        <div className="py-2 relative">
          {ITEMS.map((it) => {
            const isParent = "children" in it;

            return (
              <div key={it.label} className="relative">
                <button
                  type="button"
                  className={`
                    w-full px-5 py-3.5 flex items-center justify-between text-left 
                    font-semibold
                    transition-all duration-300
                    group
                    ${activeItem === it.label
                      ? "text-cyan-400"
                      : "text-white hover:text-cyan-400"
                    }
                  `}
                  onMouseEnter={() => {
                    if (isParent) setSubOpen(it.label);
                  }}
                  onClick={() => {
                    if (isParent) {
                      setSubOpen((v) => (v === it.label ? null : it.label));
                    } else {
                      goTo(it.href, it.label);
                    }
                  }}
                >
                  <span className="group-hover:scale-105 transition-transform duration-200 inline-block">
                    {it.label}
                  </span>

                  {isParent ? (
                    <ChevronRight className="h-4 w-4 text-cyan-400 opacity-60 group-hover:opacity-100 transition-all duration-200" />
                  ) : null}
                </button>

                {/* Submenu */}
                {isParent && (
                  <div
                    className={`
                      absolute top-0 left-full ml-2 w-[260px]
                      rounded-2xl overflow-hidden
                      border border-cyan-400/20
                      bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95
                      backdrop-blur-xl
                      shadow-[0_8px_32px_rgba(6,182,212,0.25),0_0_80px_rgba(6,182,212,0.15),0_2px_8px_rgba(0,0,0,0.5)]
                      transition-all duration-200
                      ${subOpen === it.label
                        ? "opacity-100 visible scale-100"
                        : "opacity-0 invisible scale-95"
                      }
                    `}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/10 pointer-events-none" />

                    <div className="py-2 relative">
                      {it.children.map((c) => (
                        <button
                          key={c.label}
                          type="button"
                          className={`
                            w-full px-5 py-3.5 text-left 
                            font-semibold
                            transition-all duration-300
                            group
                            ${activeItem === c.label
                              ? "text-cyan-400"
                              : "text-white hover:text-cyan-400"
                            }
                          `}
                          onClick={() => goTo(c.href, c.label)}
                        >
                          <span className="group-hover:scale-105 transition-transform duration-200 inline-block">
                            {c.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
