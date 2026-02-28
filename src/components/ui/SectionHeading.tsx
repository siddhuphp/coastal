"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    subtitle?: string;
    centered?: boolean;
    light?: boolean;
}

export default function SectionHeading({
    eyebrow,
    title,
    subtitle,
    centered = true,
    light = false,
}: SectionHeadingProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`${centered ? "text-center" : "text-left"} mb-12`}
        >
            {eyebrow && (
                <span
                    className="inline-block text-xs font-semibold tracking-[0.3em] uppercase mb-3 px-4 py-1.5 rounded-full"
                    style={
                        light
                            ? {
                                background: "rgba(201,168,76,0.18)",
                                color: "#E8BA42",
                                border: "1px solid rgba(201,168,76,0.35)",
                            }
                            : {
                                background: "#FBF2D4",
                                color: "#A8882E",
                                border: "1px solid #F6E4A3",
                            }
                    }
                >
                    {eyebrow}
                </span>
            )}

            <h2
                className="font-heading text-4xl md:text-5xl font-bold leading-tight"
                style={{ color: light ? "#FAFAF7" : "#0d0d0d", textWrap: "balance" } as React.CSSProperties}
            >
                {title}
            </h2>

            {subtitle && (
                <p
                    className={`mt-4 text-lg max-w-2xl leading-relaxed ${centered ? "mx-auto" : ""}`}
                    style={{ color: light ? "#C2B596" : "#6E5F3D" }}
                >
                    {subtitle}
                </p>
            )}

            <div className={`mt-5 flex items-center ${centered ? "justify-center" : "justify-start"} gap-1`}>
                <div
                    className="h-0.5 w-12 rounded-full"
                    style={{ background: "linear-gradient(90deg, #C9A84C, #F0D06E)" }}
                />
                <div className="h-0.5 w-3 rounded-full" style={{ background: "rgba(201,168,76,0.4)" }} />
                <div className="h-0.5 w-1.5 rounded-full" style={{ background: "rgba(201,168,76,0.2)" }} />
            </div>
        </motion.div>
    );
}
