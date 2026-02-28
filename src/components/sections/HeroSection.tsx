"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, ChevronDown, MapPin, TrendingUp } from "lucide-react";
import { contactDetails } from "@/lib/data";

const WHATSAPP_MSG = encodeURIComponent(
    "Hello Vijay Sir! I'm interested in investing in your agricultural estates. Please share details on available land and pricing."
);

export default function HeroSection() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            aria-label="Hero section"
            style={{ backgroundColor: "#0D0D0D" }}
        >
            {/* Background layers */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, #0A1A0F 0%, #0D0D0D 50%, #0A0A05 100%)" }} />
            <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 800px 500px at 50% 40%, rgba(201,168,76,0.07), transparent)" }} />
            <div className="absolute bottom-0 left-0 right-0 h-1/3" style={{ background: "linear-gradient(to top, #0D0D0D, transparent)" }} />

            {/* Terrain SVG */}
            <svg className="absolute bottom-0 left-0 right-0 w-full opacity-20" viewBox="0 0 1440 200" fill="none" preserveAspectRatio="none">
                <path d="M0 200 L0 120 Q180 60 360 100 Q540 140 720 80 Q900 20 1080 70 Q1260 120 1440 60 L1440 200 Z" fill="#1A2E1A" />
                <path d="M0 200 L0 160 Q200 110 400 140 Q600 170 800 120 Q1000 70 1200 110 Q1350 140 1440 130 L1440 200 Z" fill="#0F1E0F" />
            </svg>

            {/* Floating particles */}
            {[...Array(10)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full"
                    style={{ left: `${10 + i * 9}%`, top: `${20 + (i % 4) * 15}%`, background: "rgba(201,168,76,0.4)" }}
                    animate={{ y: [-10, 10, -10], opacity: [0.2, 0.6, 0.2] }}
                    transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                />
            ))}

            {/* Content */}
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
                {/* Eyebrow */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    className="flex items-center justify-center gap-3 mb-6"
                >
                    <div className="h-px w-10" style={{ background: "linear-gradient(90deg, transparent, #C9A84C)" }} />
                    <span className="text-xs font-semibold tracking-[0.3em] uppercase" style={{ color: "#C9A84C" }}>
                        Visakhapatnam &amp; North Andhra Zone
                    </span>
                    <div className="h-px w-10" style={{ background: "linear-gradient(90deg, #C9A84C, transparent)" }} />
                </motion.div>

                {/* Main Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="font-heading font-bold leading-[1.05] mb-4"
                    style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)", color: "#FAFAF7" }}
                >
                    This is{" "}
                    <span className="gold-text">ACRES</span>
                    {" "}of
                    <br />
                    Agricultural <span className="gold-text">Land Bank!</span>
                </motion.h1>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.55 }}
                    className="text-base font-semibold tracking-widest uppercase mb-4"
                    style={{ color: "#C9A84C" }}
                >
                    NOT a Plot · NOT Feet · NOT Concrete
                </motion.p>

                {/* Sub-headline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.65 }}
                    className="text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-8"
                    style={{ color: "#C2B596" }}
                >
                    Developed agricultural estates with Palm Oil &amp; Coconut plantations.
                    100% Buy Back Guarantee. Safe, scenic, and high-return for NRIs &amp; investors.
                </motion.p>

                {/* Price Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.75 }}
                    className="inline-flex items-center gap-3 px-6 py-3 rounded-full mb-8"
                    style={{ background: "rgba(201,168,76,0.12)", border: "1px solid rgba(201,168,76,0.3)" }}
                >
                    <TrendingUp size={18} style={{ color: "#C9A84C" }} />
                    <span className="font-semibold" style={{ color: "#F0D06E" }}>₹15 – 40 Lakhs Per Acre</span>
                    <span className="text-sm" style={{ color: "#A89870" }}>· Palm Oil &amp; Coconut Estates</span>
                </motion.div>

                {/* Stats badges */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.8 }}
                    className="flex flex-wrap items-center justify-center gap-4 mb-10"
                >
                    {[
                        { icon: MapPin, value: "Bhogapuram Int'l Airport", label: "Nearby" },
                        { icon: TrendingUp, value: "100% Buy Back", label: "Guaranteed" },
                        { icon: Phone, value: "Bank Loans", label: "Available" },
                    ].map(({ icon: Icon, value, label }) => (
                        <div
                            key={value}
                            className="flex items-center gap-2 px-4 py-2 rounded-full"
                            style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.1)" }}
                        >
                            <Icon size={14} style={{ color: "#C9A84C" }} />
                            <span className="text-sm font-semibold" style={{ color: "#FAFAF7" }}>{value}</span>
                            <span className="text-xs" style={{ color: "#A89870" }}>{label}</span>
                        </div>
                    ))}
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.9 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link
                        href="/contact"
                        className="px-8 py-4 rounded-full font-bold text-base transition-all duration-300 hover:scale-105 min-w-[180px]"
                        style={{
                            background: "linear-gradient(135deg, #C9A84C, #F0D06E, #C9A84C)",
                            color: "#0d0d0d",
                            boxShadow: "0 8px 40px rgba(201,168,76,0.5)",
                        }}
                    >
                        Enquire Now
                    </Link>
                    <a
                        href={`https://wa.me/${contactDetails.whatsappNumber}?text=${WHATSAPP_MSG}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:scale-105 min-w-[180px] justify-center"
                        style={{ background: "#25D366", color: "#fff", boxShadow: "0 4px 20px rgba(37,211,102,0.4)" }}
                    >
                        WhatsApp Now
                    </a>
                    <a
                        href={`tel:${contactDetails.primaryPhone}`}
                        className="flex items-center gap-2 font-semibold text-base transition-opacity hover:opacity-80"
                        style={{ color: "#C9A84C" }}
                    >
                        <Phone size={18} />
                        {contactDetails.primaryPhone}
                    </a>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="mt-16 flex flex-col items-center gap-2"
                    style={{ color: "#52462A" }}
                >
                    <span className="text-xs tracking-widest uppercase">Scroll to Explore</span>
                    <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                        <ChevronDown size={20} style={{ color: "#C9A84C" }} />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
