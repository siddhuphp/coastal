"use client";

import { motion } from "framer-motion";
import { Shield, MapPin, Scale, TrendingUp, Users, Award } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { whyChooseUs } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
    Shield,
    MapPin,
    Scale,
    TrendingUp,
    Users,
    Award,
};

export default function WhyChooseUs() {
    return (
        <section id="why-us" className="section-padding bg-[#0A0F0A] relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-gold-900/10 via-transparent to-earth-900/20" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient opacity-30" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gold-gradient opacity-30" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Why Choose Us"
                    title={`Why Buyers Trust\nCoastal Acres`}
                    subtitle="We've built two decades of reputation on one foundation: your complete peace of mind, every step of the way."
                    light
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {whyChooseUs.map((item, index) => {
                        const Icon = iconMap[item.icon] || Shield;
                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-60px" }}
                                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                                className="group relative glass-dark rounded-2xl p-6 hover:border-gold-600/50 border border-white/5 transition-all duration-500 hover:-translate-y-1"
                            >
                                {/* Icon */}
                                <div className="w-12 h-12 rounded-xl bg-gold-gradient flex items-center justify-center mb-5 shadow-gold group-hover:shadow-gold-lg transition-shadow duration-300 group-hover:scale-110">
                                    <Icon size={22} className="text-dark" />
                                </div>

                                <h3 className="font-heading text-lg font-bold text-cream mb-2 group-hover:text-gold-300 transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-earth-400 text-sm leading-relaxed">{item.description}</p>

                                {/* Hover glow */}
                                <div className="absolute inset-0 rounded-2xl bg-gold-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
