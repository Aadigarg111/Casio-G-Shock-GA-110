"use strict";
import React from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { GlitchText } from "./GlitchText";

interface TextOverlayProps {
    progress?: number;
}

// Helper for section animations
const FadeInSection = ({
    children,
    start,
    end,
    alignment = "center",
    globalScroll
}: {
    children: React.ReactNode,
    start: number,
    end: number,
    alignment?: "left" | "center" | "right",
    globalScroll: MotionValue<number>
}) => {
    // Determine visibility based on global scroll progress (0 to 1)

    const fadeInStart = start;
    const fadeInEnd = start + 0.05; // 5% scroll to fade in
    const fadeOutStart = end - 0.05;
    const fadeOutEnd = end;

    const opacity = useTransform(
        globalScroll,
        [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd],
        [0, 1, 1, 0]
    );

    const y = useTransform(
        globalScroll,
        [fadeInStart, fadeInEnd, fadeOutEnd],
        [50, 0, -50]
    );

    const alignClass = {
        left: "items-start text-left pl-6 md:pl-32",
        center: "items-center text-center px-6",
        right: "items-end text-right pr-6 md:pr-32"
    }[alignment];

    return (
        <motion.div
            className={`fixed inset-0 flex flex-col justify-center pointer-events-none transition-none ${alignClass}`}
            style={{ opacity, y }}
        >
            {children}
        </motion.div>
    );
};

export default function TextOverlay() {
    const { scrollYProgress } = useScroll();
    const [activeSection, setActiveSection] = React.useState(0);

    React.useEffect(() => {
        return scrollYProgress.on("change", (latest) => {
            if (latest < 0.15) setActiveSection(0); // Hero
            else if (latest >= 0.15 && latest < 0.40) setActiveSection(1); // Engineering
            else if (latest >= 0.40 && latest < 0.65) setActiveSection(2); // Durability
            else if (latest >= 0.65 && latest < 0.85) setActiveSection(3); // Precision
            else if (latest >= 0.85) setActiveSection(4); // Footer
        });
    }, [scrollYProgress]);

    return (
        <div className="relative w-full h-full z-20">

            {/* 0-15%: HERO */}
            <FadeInSection start={0} end={0.15} globalScroll={scrollYProgress} alignment="center">
                <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-2 drop-shadow-2xl">
                    <GlitchText text="GA-110" isActive={activeSection === 0} />
                </h1>
                <h2 className="text-2xl md:text-4xl text-white/90 font-medium tracking-tight mb-6">
                    <GlitchText text="TOUGHNESS, REDEFINED." isActive={activeSection === 0} />
                </h2>
                <p className="text-lg text-white/60 font-light tracking-wide max-w-md">
                    Iconic analog-digital fusion, engineered for worlds that never stop.
                </p>
            </FadeInSection>

            {/* 15-40%: ENGINEERING REVEAL (Left aligned) */}
            <FadeInSection start={0.15} end={0.40} globalScroll={scrollYProgress} alignment="left">
                <GlitchText text="ENGINEERING" isActive={activeSection === 1} className="text-sm font-bold text-casio-red tracking-widest mb-4 block" />
                <h3 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
                    <GlitchText text="Precision-engineered" isActive={activeSection === 1} /><br />
                    <GlitchText text="for endurance." isActive={activeSection === 1} />
                </h3>
                <div className="space-y-4 max-w-lg bg-black/40 p-6 backdrop-blur-sm rounded-xl border border-white/5">
                    <p className="text-lg text-white/80">
                        Triple sensor core guard, carbon-reinforced resin, and shock-mounted module deliver unbreakable accuracy.
                    </p>
                    <p className="text-base text-white/60">
                        Every component is forged for resilience, precision, and adventure—impact after impact.
                    </p>
                </div>
            </FadeInSection>

            {/* 40-65%: DURABILITY & SENSORS (Right aligned) */}
            <FadeInSection start={0.40} end={0.65} globalScroll={scrollYProgress} alignment="right">
                <GlitchText text="DURABILITY" isActive={activeSection === 2} className="text-sm font-bold text-casio-orange tracking-widest mb-4 block" />
                <h3 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
                    <GlitchText text="Unmatched durability," isActive={activeSection === 2} /><br />
                    <GlitchText text="redefined." isActive={activeSection === 2} />
                </h3>
                <ul className="space-y-3 text-lg text-white/80 max-w-lg bg-black/40 p-6 backdrop-blur-sm rounded-xl border border-white/5">
                    <li className="flex items-center gap-3 justify-end">
                        <span>200m water resistance withstands depths and dives.</span>
                        <div className="w-2 h-2 rounded-full bg-casio-orange" />
                    </li>
                    <li className="flex items-center gap-3 justify-end">
                        <span>Triple sensor tracks altitude, direction, and pressure.</span>
                        <div className="w-2 h-2 rounded-full bg-casio-red" />
                    </li>
                    <li className="flex items-center gap-3 justify-end">
                        <span>Your time stays true—mountains, oceans, and urban chaos.</span>
                        <div className="w-2 h-2 rounded-full bg-casio-orange" />
                    </li>
                </ul>
            </FadeInSection>

            {/* 65-85%: TIMEKEEPING & POWER (Left/Center?) */}
            <FadeInSection start={0.65} end={0.85} globalScroll={scrollYProgress} alignment="left">
                <GlitchText text="PRECISION" isActive={activeSection === 3} className="text-sm font-bold text-white/60 tracking-widest mb-4 block" />
                <h3 className="text-4xl md:text-6xl font-bold text-white mb-4">
                    <GlitchText text="Relentless," isActive={activeSection === 3} /><br />
                    <GlitchText text="lifelike precision." isActive={activeSection === 3} />
                </h3>
                <div className="max-w-lg">
                    <p className="text-xl text-white/90 mb-2">
                        Quartz module unlocks detail, sync, and global time in every zone.
                    </p>
                    <p className="text-lg text-white/60">
                        Tough Solar charging sustains power through endless pursuits, so every second counts.
                    </p>
                </div>
            </FadeInSection>

            {/* 85-100%: REASSEMBLY & CTA */}
            <FadeInSection start={0.85} end={0.99} globalScroll={scrollYProgress} alignment="center">
                <h2 className="text-5xl md:text-7xl font-bold text-white mb-2 leading-none">
                    <GlitchText text="Conquer everything." isActive={activeSection === 4} />
                </h2>
                <h3 className="text-2xl md:text-4xl text-white/50 mb-8">
                    <GlitchText text="Fear nothing else." isActive={activeSection === 4} />
                </h3>

                <div className="flex flex-col md:flex-row gap-6 items-center pointer-events-auto">
                    <button className="px-8 py-4 bg-gradient-to-r from-casio-red to-casio-orange rounded-full text-white font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-casio-red/20">
                        Experience GA-110
                    </button>
                    <button className="text-white/70 hover:text-white border-b border-white/30 hover:border-white transition-colors pb-1">
                        See full specs
                    </button>
                </div>
            </FadeInSection>

        </div>
    );
}
