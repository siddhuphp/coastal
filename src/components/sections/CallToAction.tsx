"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, MessageCircle, CalendarDays, CheckCircle2 } from "lucide-react";
import { contactDetails } from "@/lib/data";

const WHATSAPP_MSG = encodeURIComponent(
    "Hello Vijay Sir! I'd like to book a site visit for your agricultural estates. Please share available slots and details."
);

export default function CallToAction() {
    return (
        <section id="cta" className="relative py-24 overflow-hidden">
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #C9A84C 0%, #A8882E 50%, #856719 100%)" }} />
            <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 70% 50%, rgba(255,255,255,0.12), transparent 60%)" }} />
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E")`,
                }}
            />

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <span
                        className="inline-block text-xs font-semibold tracking-[0.3em] uppercase mb-4 px-4 py-1.5 rounded-full"
                        style={{ background: "rgba(13,13,13,0.2)", color: "rgba(13,13,13,0.8)", border: "1px solid rgba(13,13,13,0.12)" }}
                    >
                        Schedule Your Free Visit
                    </span>
                    <h2 className="font-heading font-bold leading-tight mb-5" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#0d0d0d" }}>
                        Book Your Free Site Visit Today
                    </h2>
                    <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-4" style={{ color: "rgba(13,13,13,0.75)" }}>
                        Walk your future agricultural estate personally. Vijay Chowdary's team will escort you
                        to the site, explain all legal documents on-location, and answer every question —
                        no pressure, no hidden fees.
                    </p>
                    <p className="font-semibold text-base mb-10" style={{ color: "#0d0d0d" }}>
                        Call or WhatsApp: <span className="underline">{contactDetails.primaryPhone}</span>
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
                        <Link
                            href="/contact"
                            className="flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-base hover:scale-105 transition-all duration-300 min-w-[200px] justify-center"
                            style={{ background: "#0d0d0d", color: "#FAFAF7", boxShadow: "0 8px 30px rgba(0,0,0,0.3)" }}
                        >
                            <CalendarDays size={18} />
                            Book Site Visit
                        </Link>
                        <a
                            href={`https://wa.me/${contactDetails.whatsappNumber}?text=${WHATSAPP_MSG}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2.5 px-8 py-4 rounded-full font-bold text-base hover:scale-105 transition-all duration-300 min-w-[200px] justify-center"
                            style={{ background: "#25D366", color: "#fff", boxShadow: "0 4px 20px rgba(37,211,102,0.45)" }}
                        >
                            <MessageCircle size={18} fill="white" />
                            WhatsApp Now
                        </a>
                        <a
                            href={`tel:${contactDetails.primaryPhone}`}
                            className="flex items-center gap-2 font-bold text-base transition-opacity hover:opacity-80"
                            style={{ color: "#0d0d0d" }}
                        >
                            <Phone size={18} />
                            {contactDetails.primaryPhone}
                        </a>
                    </div>

                    {/* Trust badges */}
                    <div className="flex flex-wrap items-center justify-center gap-5" style={{ color: "rgba(13,13,13,0.65)" }}>
                        {[
                            "✓ 100% Buy Back Guarantee",
                            "✓ Govt. Approved Legal Pleader",
                            "✓ Free Legal Consultation",
                            "✓ Bank Loan Assistance",
                            "✓ AMC Contract Available",
                            "✓ CC Camera Security",
                        ].map((badge) => (
                            <span key={badge} className="text-sm font-medium flex items-center gap-1">{badge}</span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
