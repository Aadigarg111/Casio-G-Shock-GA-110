"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface GlitchTextProps {
    text: string;
    className?: string;
    isActive?: boolean; // Manual trigger
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+-=[]{}|;:,.<>?/";

export const GlitchText = ({ text, className, isActive = false }: GlitchTextProps) => {
    const [displayText, setDisplayText] = useState(text);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        if (!isActive) return;
        if (hasAnimated) return;

        let iteration = 0;
        const maxIterations = 10; // How many scrambles per letter

        const interval = setInterval(() => {
            setDisplayText(prev =>
                text
                    .split("")
                    .map((letter, index) => {
                        if (index < iteration) {
                            return text[index];
                        }
                        return CHARS[Math.floor(Math.random() * CHARS.length)];
                    })
                    .join("")
            );

            if (iteration >= text.length) {
                clearInterval(interval);
                setHasAnimated(true);
            }

            iteration += 1; // Speed control: 1 char per frame (very fast)
        }, 10); // 10ms interval (rapid fire)

        return () => clearInterval(interval);
    }, [isActive, text, hasAnimated]);

    return (
        <span
            className={className}
        >
            {displayText}
        </span>
    );
};
