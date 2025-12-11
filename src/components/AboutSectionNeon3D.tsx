// AboutSectionNeon3D.tsx
import React, { useRef } from "react";

const AboutSectionNeon3D: React.FC = () => {
    const cardRef = useRef<HTMLDivElement | null>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = cardRef.current;
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // mouse X within card
        const y = e.clientY - rect.top;  // mouse Y within card

        const rotateX = ((y - rect.height / 2) / rect.height) * -12; // tilt up/down
        const rotateY = ((x - rect.width / 2) / rect.width) * 12;    // tilt left/right

        card.style.setProperty(
            "transform",
            `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`
        );
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        if (!card) return;
        card.style.setProperty(
            "transform",
            "perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
        );
    };

    return (
        <section
            id="about"
            className="relative py-24 overflow-hidden bg-background"
        >
            {/* Background neon blobs */}
            <div className="pointer-events-none absolute inset-0">
                <div className="neon-blob top-[-10%] left-[-5%] bg-cyan-500/40" />
                <div className="neon-blob bottom-[-20%] right-[-10%] bg-fuchsia-500/40" />
                <div className="neon-grid" />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 lg:px-8">
                {/* Section heading */}
                <div className="mb-12 text-center">
                    <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400" />
                    <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                        Crafting <span className="text-cyan-400">Futuristic</span> Digital
                        Experiences
                    </h2>
                </div>
                {/* Layout: 3D Card + Content */}
                <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] items-center">
                    {/* 3D Neon Card */}
                    <div className="flex justify-center lg:justify-start">
                        <div
                            className="relative group"
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                        >
                            {/* Subtle neon glow behind image */}
                            <div className="absolute -inset-5 rounded-3xl bg-gradient-to-br from-cyan-500/30 via-fuchsia-500/20 to-blue-500/30 blur-2xl opacity-70 group-hover:opacity-100 transition duration-500"></div>

                            {/* Main Image */}
                            <div
                                ref={cardRef}
                                className="relative rounded-3xl overflow-hidden w-[360px] h-[450px] sm:w-[420px] sm:h-[520px] shadow-[0_0_40px_rgba(0,0,0,0.6)] transition-all duration-700"
                            >
                                <img
                                    src="sujeet-photo.png"
                                    alt="Sujeet Govindani"
                                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Top Reflection Shine */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-60 pointer-events-none"></div>
                            </div>

                            {/* Name & Role */}
                            <div className="mt-6 text-center">
                                <h3 className="text-2xl font-bold text-white">Sujeet Govindani</h3>
                                <p className="text-cyan-400 text-sm font-semibold tracking-wide mt-1">
                                    FOUNDER & CEO
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT — MORE ATTRACTIVE CONTENT */}
                    <div className="space-y-7 lg:pl-8">
                        <h3 className="text-3xl font-bold text-white leading-snug">
                            We Create <span className="text-cyan-400">Meaningful</span> &{" "}
                            <span className="text-fuchsia-400">Futuristic</span> Experiences
                        </h3>

                        <p className="text-base text-slate-300 leading-relaxed">
                            We design and build high-impact digital experiences for brands that want
                            to stand out. From neon-lit hero sections to immersive 3D interactions, our
                            work blends aesthetics, storytelling, and engineering.
                        </p>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <FeatureItem
                                title="Immersive Visuals"
                                desc="Cinematic layouts crafted with neon glows, depth, and 3D motion."
                            />
                            <FeatureItem
                                title="Premium UI Aesthetics"
                                desc="Clean, modern, and bold designs that elevate digital identity."
                            />
                            <FeatureItem
                                title="Motion Experience"
                                desc="Smooth animations, micro-interactions, and GSAP-ready sections."
                            />
                            <FeatureItem
                                title="Results Driven"
                                desc="Beautiful experiences built to convert users and grow brands."
                            />
                        </div>

                        <button className="relative inline-flex items-center gap-2 px-8 py-3 rounded-full border border-cyan-400/50 text-cyan-300 font-semibold shadow-[0_0_25px_rgba(56,189,248,0.4)] hover:shadow-[0_0_40px_rgba(56,189,248,0.8)] hover:text-white transition-all duration-300">
                            Let's Build Something Amazing ↗
                        </button>
                    </div>
                    {/* Copy side */}
                    <div className="space-y-7">
                        <p className="text-sm md:text-base text-slate-300 leading-relaxed">
                            We design and build high-impact digital experiences for brands
                            that want to stand out. From neon-lit hero sections to immersive
                            3D interactions, our work is crafted to feel premium, futuristic,
                            and memorable from the very first scroll.
                        </p>
                        <div className="flex flex-wrap items-center gap-4 pt-2">
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

interface FeatureItemProps {
    title: string;
    desc: string;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ title, desc }) => (
    <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-white/5/5 backdrop-blur-sm px-4 py-4 hover:border-cyan-400/40 hover:bg-cyan-500/5 transition-colors duration-300">
        <div className="absolute -inset-px opacity-0 hover:opacity-100 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.25),_transparent_55%)] pointer-events-none transition-opacity duration-500" />
        <h4 className="text-sm font-semibold text-cyan-100 mb-1.5">{title}</h4>
        <p className="text-xs text-slate-300 leading-relaxed">{desc}</p>
    </div>
);

export default AboutSectionNeon3D;
