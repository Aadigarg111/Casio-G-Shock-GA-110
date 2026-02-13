"use client";

import { motion } from "framer-motion";

export const Loader = ({ progress }: { progress: number }) => {
    return (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-casio-bg">
            {/* Radar / Scanner Effect Container */}
            <div className="relative w-32 h-32 flex items-center justify-center">

                {/* Outer Ring - Rotating */}
                <motion.div
                    className="absolute inset-0 rounded-full border-2 border-white/10 border-t-casio-red"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />

                {/* Inner Ring - Counter Rotating */}
                <motion.div
                    className="absolute inset-4 rounded-full border border-white/5 border-b-casio-orange"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />

                {/* The "G" Logo (SVG Representation) */}
                <svg
                    viewBox="0 0 100 100"
                    className="w-12 h-12 fill-white relative z-10"
                >
                    <path d="M50 20 C33.4315 20 20 33.4315 20 50 C20 66.5685 33.4315 80 50 80 C62.5 80 73.08 72.3 77.5 61.5 L66.5 61.5 C63.2 68.2 57.1 72 50 72 C37.8 72 28 62.2 28 50 C28 37.8 37.8 28 50 28 C57.1 28 63.2 31.8 66.5 38.5 L77.5 38.5 C73.08 27.7 62.5 20 50 20 Z M80 46 L80 54 L55 54 L55 46 L80 46 Z" />
                </svg>

                {/* Glitch / Tech Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-casio-red/5 to-transparent animate-scan" />
            </div>

            {/* Progress Text */}
            <div className="mt-8 font-mono text-sm tracking-widest text-white/70">
                SYSTEM LOADING <span className="text-casio-red">{progress}%</span>
            </div>

            {/* Progress Bar */}
            <div className="mt-2 w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                    className="h-full bg-casio-red"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
};
