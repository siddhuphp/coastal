"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Menu, X, Sun, Moon, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, contactDetails } from "@/lib/data";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();
    const pathname = usePathname();

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "bg-white/95 backdrop-blur-md shadow-luxury border-b border-[rgba(201,168,76,0.2)]"
                    : "bg-transparent"
                }`}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div
                            className="w-10 h-10 rounded-full flex items-center justify-center shadow-gold"
                            style={{ background: "linear-gradient(135deg, #C9A84C, #F0D06E)" }}
                        >
                            <span className="font-heading font-bold text-[#0d0d0d] text-lg">CA</span>
                        </div>
                        <div>
                            <span className="font-heading text-lg font-bold leading-none block"
                                style={{ color: scrolled ? "#0d0d0d" : "#FAFAF7" }}>
                                Coastal Agri Developers
                            </span>
                            <span className="text-xs tracking-widest uppercase"
                                style={{ color: "#C9A84C" }}>
                                Developed Agricultural Estates
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="relative font-body text-sm font-medium tracking-wide transition-colors duration-200 group"
                                style={{
                                    color: pathname === link.href ? "#C9A84C" : (scrolled ? "#52462A" : "#C2B596"),
                                }}
                            >
                                {link.label}
                                <span
                                    className="absolute -bottom-1 left-0 h-0.5 rounded-full transition-all duration-300"
                                    style={{
                                        background: "linear-gradient(90deg, #C9A84C, #F0D06E)",
                                        width: pathname === link.href ? "100%" : "0%",
                                    }}
                                />
                            </Link>
                        ))}
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-3">
                        {mounted && (
                            <button
                                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                                aria-label="Toggle theme"
                                className="p-2 rounded-full transition-colors"
                                style={{ color: scrolled ? "#52462A" : "#C2B596" }}
                            >
                                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                            </button>
                        )}
                        <a
                            href={`tel:${contactDetails.primaryPhone}`}
                            className="flex items-center gap-2 px-4 py-2 rounded-full transition-all text-sm font-medium"
                            style={{ border: "1px solid #C9A84C", color: "#A8882E" }}
                        >
                            <Phone size={14} />
                            <span>{contactDetails.primaryPhone}</span>
                        </a>
                        <Link
                            href="/contact"
                            className="px-5 py-2 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
                            style={{
                                background: "linear-gradient(135deg, #C9A84C, #F0D06E, #C9A84C)",
                                color: "#0d0d0d",
                                boxShadow: "0 4px 20px rgba(201,168,76,0.35)",
                            }}
                        >
                            Enquire Now
                        </Link>
                    </div>

                    {/* Mobile toggle */}
                    <div className="flex md:hidden items-center gap-2">
                        {mounted && (
                            <button
                                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                                aria-label="Toggle theme"
                                className="p-2 rounded-full"
                                style={{ color: scrolled ? "#52462A" : "#C2B596" }}
                            >
                                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                            </button>
                        )}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle menu"
                            className="p-2 rounded-lg transition-colors"
                            style={{ color: scrolled ? "#52462A" : "#C2B596" }}
                        >
                            {isOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="md:hidden backdrop-blur-md border-t"
                        style={{ background: "rgba(255,255,255,0.98)", borderColor: "rgba(201,168,76,0.2)" }}
                    >
                        <div className="px-4 py-6 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-base font-medium py-2 border-b"
                                    style={{
                                        color: pathname === link.href ? "#C9A84C" : "#52462A",
                                        borderColor: "#EDE9DF",
                                    }}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-2 flex flex-col gap-3">
                                <a
                                    href={`tel:${contactDetails.primaryPhone}`}
                                    className="flex items-center justify-center gap-2 py-3 rounded-full font-medium"
                                    style={{ border: "1px solid #C9A84C", color: "#A8882E" }}
                                >
                                    <Phone size={16} />
                                    {contactDetails.primaryPhone}
                                </a>
                                <Link
                                    href="/contact"
                                    onClick={() => setIsOpen(false)}
                                    className="py-3 rounded-full font-semibold text-center"
                                    style={{
                                        background: "linear-gradient(135deg, #C9A84C, #F0D06E, #C9A84C)",
                                        color: "#0d0d0d",
                                    }}
                                >
                                    Enquire Now
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
