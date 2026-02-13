"use strict";
import React, { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const { scrollY } = useScroll();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Animation values
    // Width: Starts full (100%) then compresses to pill (45%)
    const width = useTransform(scrollY, [0, 100], ["100%", "45%"]);
    // Top: Starts at 0 (stuck) then detaches/floats to 20px
    const top = useTransform(scrollY, [0, 100], ["0px", "20px"]);
    // Padding: Adjusts slightly
    const padding = useTransform(scrollY, [0, 100], ["20px 40px", "12px 30px"]);
    // Border Radius: Starts square (0px) then becomes pill (50px)
    const borderRadius = useTransform(scrollY, [0, 100], ["0px", "50px"]);
    // Border: Transparent at top (seamless), then visible border
    const borderColor = useTransform(scrollY, [0, 100], ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.1)"]);

    // Background opacity increases
    const backgroundColor = useTransform(scrollY, [0, 100], ["rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0.8)"]);
    const backdropBlur = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(16px)"]);

    const navLinks = [
        { name: "Overview", href: "#overview" },
        { name: "Durability", href: "#durability" },
        { name: "Features", href: "#features" },
        { name: "Specs", href: "#specs" },
    ];

    return (
        <>
            <motion.nav
                className="fixed left-1/2 -translate-x-1/2 z-50 flex items-center justify-between shadow-2xl overflow-hidden"
                style={{
                    width,
                    top,
                    padding,
                    backgroundColor,
                    borderRadius,
                    borderColor,
                    borderWidth: "1px",
                    // Removing backdropFilter to prevent frame drops/lag over the canvas animation.
                    // backdropFilter: backdropBlur, 
                    // WebkitBackdropFilter: backdropBlur,
                }}
            >
                {/* Logo */}
                <div className="flex items-center gap-2 shrink-0">
                    <span className="text-white font-bold tracking-tighter text-xl">GA-110</span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8 shrink-0">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-xs font-medium text-white/70 hover:text-white transition-colors uppercase tracking-widest"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* CTA */}
                <div className="hidden md:block shrink-0">
                    <button className="px-4 py-1.5 rounded-full bg-white text-black text-xs font-bold tracking-wide hover:scale-105 transition-transform">
                        Reserve
                    </button>
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden">
                    <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
                        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="fixed inset-0 z-[49] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl"
                    >
                        <div className="bg-black border border-white/10 p-8 rounded-2xl w-full max-w-sm flex flex-col gap-6 items-center">
                            <button onClick={() => setMobileMenuOpen(false)} className="absolute top-4 right-4 text-white/50 hover:text-white">
                                <X size={24} />
                            </button>
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-xl font-medium text-white/90"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <button className="w-full py-3 rounded-lg bg-white text-black font-bold">
                                Reserve Now
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
