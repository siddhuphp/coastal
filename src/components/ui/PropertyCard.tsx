"use client";

import { motion } from "framer-motion";
import { MapPin, Maximize2, Tag, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Property } from "@/types";

interface PropertyCardProps {
    property: Property;
    index?: number;
}

const statusColors: Record<Property["status"], string> = {
    Available: "bg-emerald-100 text-emerald-700",
    Reserved: "bg-amber-100 text-amber-700",
    Sold: "bg-red-100 text-red-700",
};

const gradientStyles = [
    { background: "linear-gradient(135deg, #134e3a, #1a5c30, #1a3d2b)" },
    { background: "linear-gradient(135deg, #6b2d00, #8b4513, #a0522d)" },
    { background: "linear-gradient(135deg, #0c1445, #1a3a6b, #1e4080)" },
    { background: "linear-gradient(135deg, #3b1a6e, #5b2d8e, #6a3b9e)" },
    { background: "linear-gradient(135deg, #7a1a1a, #8b2222, #9e3532)" },
    { background: "linear-gradient(135deg, #1a1a2e, #2d2d4e, #3a3a5e)" },
];

const emojis = ["🌊", "☕", "🏞️", "⛰️", "🌅", "🏔️"];

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
    const formattedPricePerAcre = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
        notation: "compact",
    }).format(property.pricePerAcre);

    const totalFormatted = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
        notation: "compact",
    }).format(property.totalPrice);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
            className="group rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2"
            style={{
                border: "1px solid #e5e1d8",
                boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
            }}
        >
            {/* Gradient image area */}
            <div
                className="relative h-52 overflow-hidden"
                style={gradientStyles[index % gradientStyles.length]}
            >
                <div className="absolute inset-0 flex items-center justify-center text-white/10 text-8xl select-none pointer-events-none">
                    {emojis[index % emojis.length]}
                </div>

                {/* Status badge */}
                <div className="absolute top-4 left-4">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColors[property.status]}`}>
                        {property.status}
                    </span>
                </div>

                {/* Acres badge */}
                <div
                    className="absolute top-4 right-4 rounded-full px-3 py-1 flex items-center gap-1.5"
                    style={{ background: "rgba(13,13,13,0.72)", backdropFilter: "blur(4px)" }}
                >
                    <Maximize2 size={12} style={{ color: "#C9A84C" }} />
                    <span className="text-white text-xs font-semibold">{property.acres} Acres</span>
                </div>

                {/* Land type */}
                <div className="absolute bottom-4 left-4">
                    <span
                        className="text-white/80 text-xs rounded-full px-3 py-1"
                        style={{ background: "rgba(13,13,13,0.45)", backdropFilter: "blur(4px)" }}
                    >
                        {property.landType}
                    </span>
                </div>

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
            </div>

            {/* Card body — explicit bg and text colours */}
            <div
                className="p-5"
                style={{ backgroundColor: "#ffffff" }}
            >
                <h3
                    className="font-heading text-xl font-bold mb-1 transition-colors"
                    style={{ color: "#0d0d0d" }}
                >
                    {property.title}
                </h3>

                <div className="flex items-center gap-1.5 text-sm mb-3" style={{ color: "#8B7A52" }}>
                    <MapPin size={13} style={{ color: "#C9A84C", flexShrink: 0 }} />
                    <span>{property.location}</span>
                </div>

                <p className="text-sm leading-relaxed line-clamp-2 mb-4" style={{ color: "#6E5F3D" }}>
                    {property.description}
                </p>

                {/* Features tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                    {property.features.slice(0, 3).map((feature) => (
                        <span
                            key={feature}
                            className="flex items-center gap-1 text-xs rounded-full px-2.5 py-1"
                            style={{ color: "#6E5F3D", backgroundColor: "#F6F4EF" }}
                        >
                            <CheckCircle2 size={10} style={{ color: "#C9A84C" }} />
                            {feature}
                        </span>
                    ))}
                    {property.features.length > 3 && (
                        <span
                            className="text-xs rounded-full px-2.5 py-1"
                            style={{ color: "#8B7A52", backgroundColor: "#F6F4EF" }}
                        >
                            +{property.features.length - 3} more
                        </span>
                    )}
                </div>

                {/* Pricing row */}
                <div
                    className="flex items-end justify-between pt-4"
                    style={{ borderTop: "1px solid #EDE9DF" }}
                >
                    <div>
                        <div className="flex items-center gap-1.5 mb-0.5">
                            <Tag size={13} style={{ color: "#C9A84C" }} />
                            <span className="text-xs" style={{ color: "#8B7A52" }}>Per Acre</span>
                        </div>
                        <p className="font-heading font-bold text-xl" style={{ color: "#A8882E" }}>
                            {formattedPricePerAcre}
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs" style={{ color: "#8B7A52" }}>Total</p>
                        <p className="font-semibold text-base" style={{ color: "#0d0d0d" }}>{totalFormatted}</p>
                    </div>
                </div>

                {/* CTA */}
                <Link
                    href="/contact"
                    className="mt-4 w-full flex items-center justify-center py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-[1.02]"
                    style={{
                        border: "1px solid #C9A84C",
                        color: "#A8882E",
                    }}
                    onMouseEnter={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = "linear-gradient(135deg, #C9A84C, #F0D06E, #C9A84C)";
                        el.style.color = "#0d0d0d";
                        el.style.borderColor = "transparent";
                    }}
                    onMouseLeave={(e) => {
                        const el = e.currentTarget as HTMLElement;
                        el.style.background = "transparent";
                        el.style.color = "#A8882E";
                        el.style.borderColor = "#C9A84C";
                    }}
                >
                    Request Details
                </Link>
            </div>
        </motion.div>
    );
}
