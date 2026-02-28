"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import CallToAction from "@/components/sections/CallToAction";
import { stats, teamMembers, contactDetails } from "@/lib/data";
import { CheckCircle2, Eye, Target, Phone, MessageCircle } from "lucide-react";
import Link from "next/link";

const WHATSAPP_MSG = encodeURIComponent(
    "Hello Vijay Sir! I'm interested in your agricultural estates. Please share available land details and pricing."
);

const milestones = [
    { year: "2010", event: "Coastal Agri Developers founded by Vijay Chowdary Tripuraneni in Vizianagaram" },
    { year: "2013", event: "First Palm Oil estate developed in North Andhra — buyers see first guaranteed buy-back income" },
    { year: "2016", event: "Launched NRI investment program with AMC contract & CC camera security" },
    { year: "2019", event: "Bhogapuram International Airport announced — land prices soar in North Andhra zone" },
    { year: "2021", event: "Expanded to Coconut & Mixed plantation estates; launched bank loan assistance program" },
    { year: "2024", event: "200+ satisfied investors, 500+ acres developed across Visakhapatnam & North Andhra" },
];

const faqItems = [
    {
        q: "What types of agricultural lands are available?",
        a: "We offer three categories: (1) Regular Register Lands — 100% clear title with direct registration. (2) D-Patta 20 Years Completed Lands — government permitted with registration allowed. (3) D-Patta 99 Years Lease Lands — long-term lease suitable for Palm Oil & Coconut plantations.",
    },
    {
        q: "What is the price range per acre?",
        a: "Regular Register Lands: ₹15 – 40 Lakhs per acre. D-Patta 20 Years Lands: ₹12 – 20 Lakhs per acre. D-Patta 99 Years Lease Lands: ₹8 – 10 Lakhs per acre. Final price varies by location, road access, and development level. Developed estates command a premium.",
    },
    {
        q: "Are the lands legally verified?",
        a: "Yes. All lands are 100% document verified by a government-approved legal pleader. A complete legal opinion is provided before any booking is confirmed. Zero ambiguity — clear details explained during site visit.",
    },
    {
        q: "What is the 100% Buy Back Guarantee?",
        a: "We guarantee buying back the Palm Oil and Coconut produce from your estate at assured prices. You get stable, predictable, passive income without any marketing headache. Ideal for NRIs and busy investors.",
    },
    {
        q: "Are bank loans available for purchase?",
        a: "Yes. Eligible agricultural land parcels qualify for bank loan financing. Our team assists with all documentation and liaises directly with banks to make the loan process smooth for investors.",
    },
    {
        q: "What is the AMC contract?",
        a: "Annual Maintenance Contract (AMC) means our plantation team manages your entire estate — watering, fertilisation, security, and harvest coordination. Palm Oil plants are also supplied free from authorized factories. CC cameras are installed for 24/7 remote monitoring.",
    },
];

export default function AboutContent() {
    return (
        <>
            {/* Hero Banner */}
            <section className="relative pt-36 pb-20 overflow-hidden" style={{ backgroundColor: "#0D0D0D" }}>
                <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #0A1A0F, #0D0D0D)" }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[100px]" style={{ background: "rgba(201,168,76,0.06)" }} />
                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                        <span
                            className="inline-block text-xs font-semibold tracking-[0.3em] uppercase mb-4 px-4 py-1.5 rounded-full"
                            style={{ background: "rgba(201,168,76,0.15)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.25)" }}
                        >
                            Our Story
                        </span>
                        <h1 className="font-heading font-bold leading-tight mb-5" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "#FAFAF7" }}>
                            Building Andhra&apos;s{" "}
                            <span className="gold-text">Agricultural Legacy</span>
                        </h1>
                        <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "#C2B596" }}>
                            Dedicated to developing premium agricultural estates across Visakhapatnam &amp; North Andhra
                            — for NRI investors and domestic buyers seeking safe, scenic, and high-return land assets.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="py-12" style={{ backgroundColor: "#111", borderTop: "1px solid rgba(201,168,76,0.15)", borderBottom: "1px solid rgba(201,168,76,0.15)" }}>
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="text-center"
                            >
                                <p className="font-heading font-bold mb-1 gold-text" style={{ fontSize: "2.5rem" }}>{stat.value}</p>
                                <p className="text-sm" style={{ color: "#A89870" }}>{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Company Story */}
            <section className="py-20 px-4" style={{ backgroundColor: "#FAFAF7" }}>
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="text-xs font-semibold tracking-[0.3em] uppercase mb-3 block" style={{ color: "#A8882E" }}>Who We Are</span>
                            <h2 className="font-heading text-4xl font-bold mb-6 leading-tight" style={{ color: "#0d0d0d" }}>
                                Coastal Agri Developers
                            </h2>
                            <div className="space-y-4 text-base leading-relaxed" style={{ color: "#6E5F3D" }}>
                                <p>
                                    Founded by <strong style={{ color: "#0d0d0d" }}>Vijay Chowdary Tripuraneni</strong>, Coastal Agri Developers
                                    is Visakhapatnam &amp; North Andhra&apos;s most trusted name in developed agricultural estate investments.
                                    We specialise in Palm Oil and Coconut plantation estates with a unique 100% buy-back guarantee on produce.
                                </p>
                                <p>
                                    Unlike plots or apartments, we deal exclusively in <strong style={{ color: "#0d0d0d" }}>ACRES of Agricultural Land Bank</strong> —
                                    productive soil working for you, generating assured yearly income via Palm Oil, Coconut, Guava, and Lemon plantations.
                                </p>
                                <p>
                                    Our estates are strategically located near <strong style={{ color: "#0d0d0d" }}>Bhogapuram International Airport</strong>,
                                    the Bharatmala Express Highway, and 5 major railway and bus stations — ensuring consistent land value appreciation.
                                </p>
                            </div>
                            <div className="mt-8 flex flex-col sm:flex-row gap-4">
                                <a
                                    href={`tel:${contactDetails.primaryPhone}`}
                                    className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold transition-all hover:scale-105"
                                    style={{ background: "linear-gradient(135deg, #C9A84C, #F0D06E, #C9A84C)", color: "#0d0d0d", boxShadow: "0 4px 20px rgba(201,168,76,0.35)" }}
                                >
                                    <Phone size={16} />
                                    {contactDetails.primaryPhone}
                                </a>
                                <a
                                    href={`https://wa.me/${contactDetails.whatsappNumber}?text=${WHATSAPP_MSG}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold transition-all hover:scale-105"
                                    style={{ border: "1px solid #C9A84C", color: "#A8882E" }}
                                >
                                    <MessageCircle size={16} />
                                    WhatsApp Us
                                </a>
                            </div>
                        </motion.div>

                        {/* Timeline */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <h3 className="font-heading text-2xl font-bold mb-8" style={{ color: "#0d0d0d" }}>Our Journey</h3>
                            <div className="space-y-4">
                                {milestones.map((m, i) => (
                                    <div key={m.year} className="flex gap-4">
                                        <div className="flex flex-col items-center">
                                            <div
                                                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                                                style={{ background: "linear-gradient(135deg, #C9A84C, #F0D06E)", boxShadow: "0 4px 16px rgba(201,168,76,0.3)" }}
                                            >
                                                <span className="font-bold text-xs" style={{ color: "#0d0d0d" }}>{m.year.slice(2)}</span>
                                            </div>
                                            {i < milestones.length - 1 && (
                                                <div className="w-px h-8 mt-2" style={{ background: "#F6E4A3" }} />
                                            )}
                                        </div>
                                        <div className="pb-4">
                                            <span className="font-semibold text-sm" style={{ color: "#A8882E" }}>{m.year}</span>
                                            <p className="text-sm mt-0.5" style={{ color: "#6E5F3D" }}>{m.event}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-20 px-4 relative overflow-hidden" style={{ backgroundColor: "#0A0F0A" }}>
                <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.05), transparent)" }} />
                <div className="relative max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <SectionHeading eyebrow="Our Purpose" title="Vision & Mission" light centered />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        {[
                            {
                                icon: Eye,
                                label: "Our Vision",
                                content: "To be Andhra Pradesh's most trusted agricultural estate developer — where every investor owns verified land, earns passive income from plantation produce, and builds generational wealth through acres of real soil.",
                            },
                            {
                                icon: Target,
                                label: "Our Mission",
                                content: "To simplify agricultural land investment through 100% legal verification, AMC estate management, guaranteed produce buy-back, and dedicated NRI support — making land ownership accessible, safe, and profitable for every investor.",
                            },
                        ].map(({ icon: Icon, label, content }) => (
                            <motion.div
                                key={label}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="rounded-2xl p-8 border hover:border-[rgba(201,168,76,0.4)] transition-colors group"
                                style={{ background: "rgba(0,0,0,0.3)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.06)" }}
                            >
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                                    style={{ background: "linear-gradient(135deg, #C9A84C, #F0D06E)", boxShadow: "0 4px 20px rgba(201,168,76,0.3)" }}
                                >
                                    <Icon size={22} style={{ color: "#0d0d0d" }} />
                                </div>
                                <h3 className="font-heading text-xl font-bold mb-3" style={{ color: "#FAFAF7" }}>{label}</h3>
                                <p className="leading-relaxed" style={{ color: "#A89870" }}>{content}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Legal Promise */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="rounded-2xl p-8"
                        style={{ background: "rgba(0,0,0,0.25)", backdropFilter: "blur(10px)", border: "1px solid rgba(201,168,76,0.2)" }}
                    >
                        <h3 className="font-heading text-xl font-bold mb-5" style={{ color: "#FAFAF7" }}>Our Legal Promise</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[
                                "100% document verified before booking",
                                "Legal opinion by govt. approved pleader",
                                "Clear title confirmation for all parcels",
                                "D-Patta status verification & clarity",
                                "Lease registration assistance",
                                "Buyer name direct registration support",
                            ].map((item) => (
                                <div key={item} className="flex items-start gap-2.5">
                                    <CheckCircle2 size={16} style={{ color: "#C9A84C", flexShrink: 0, marginTop: "2px" }} />
                                    <span className="text-sm" style={{ color: "#C2B596" }}>{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 px-4" style={{ backgroundColor: "#FAFAF7" }}>
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <SectionHeading eyebrow="Land FAQ" title="Frequently Asked Questions" subtitle="Everything you need to know about investing in Coastal Agri Developers estates." />
                    <div className="space-y-4">
                        {faqItems.map((item, index) => (
                            <motion.div
                                key={item.q}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.06 }}
                                className="rounded-2xl p-6"
                                style={{ background: "#fff", border: "1px solid #EDE9DF", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
                            >
                                <h3 className="font-heading text-lg font-bold mb-2" style={{ color: "#0d0d0d" }}>
                                    {index + 1}. {item.q}
                                </h3>
                                <p className="text-sm leading-relaxed" style={{ color: "#6E5F3D" }}>{item.a}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 px-4" style={{ backgroundColor: "#F6F4EF" }}>
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <SectionHeading eyebrow="Our People" title="Meet the Expert Team" subtitle="Behind every successful land estate is a dedicated team committed to your investment success." />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {teamMembers.map((member, index) => (
                            <motion.div
                                key={member.id}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="rounded-2xl p-8 text-center hover:-translate-y-1 transition-all duration-300 group"
                                style={{ background: "#fff", border: "1px solid #EDE9DF", boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}
                            >
                                <div
                                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300"
                                    style={{ background: "linear-gradient(135deg, #C9A84C, #F0D06E)", boxShadow: "0 4px 20px rgba(201,168,76,0.35)" }}
                                >
                                    <span className="font-heading font-bold text-3xl" style={{ color: "#0d0d0d" }}>
                                        {member.name.charAt(0)}
                                    </span>
                                </div>
                                <h3 className="font-heading text-xl font-bold mb-1" style={{ color: "#0d0d0d" }}>{member.name}</h3>
                                <p className="text-sm font-semibold mb-4" style={{ color: "#A8882E" }}>{member.role}</p>
                                <p className="text-sm leading-relaxed" style={{ color: "#6E5F3D" }}>{member.bio}</p>
                                {index === 0 && (
                                    <a
                                        href={`tel:${contactDetails.primaryPhone}`}
                                        className="flex items-center justify-center gap-2 mt-5 text-sm font-semibold transition-opacity hover:opacity-80"
                                        style={{ color: "#A8882E" }}
                                    >
                                        <Phone size={14} />
                                        {contactDetails.primaryPhone}
                                    </a>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <CallToAction />
        </>
    );
}
