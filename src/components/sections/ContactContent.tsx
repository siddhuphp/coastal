"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, CheckCircle2, AlertCircle, Send, Globe } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { contactDetails } from "@/lib/data";

const WHATSAPP_MSG = encodeURIComponent(
    "Hello Vijay Sir! I'm interested in investing in your agricultural estates. Please share available land details and pricing."
);

const schema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    phone: z
        .string()
        .min(10, "Enter a valid phone number")
        .max(15, "Phone number too long")
        .regex(/^[+]?[0-9\s\-()]+$/, "Invalid phone number"),
    email: z.string().email("Enter a valid email address"),
    interest: z.string().min(1, "Please select your interest"),
    message: z.string().min(10, "Message must be at least 10 characters").max(500, "Max 500 characters"),
});

type FormData = z.infer<typeof schema>;

export default function ContactContent() {
    const [submitted, setSubmitted] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<FormData>({ resolver: zodResolver(schema) });

    const onSubmit = async (data: FormData) => {
        await new Promise((r) => setTimeout(r, 1500));
        console.log("Enquiry submitted:", data);
        setSubmitted(true);
        reset();
    };

    const inputClass = (hasError: boolean) =>
        `w-full px-4 py-3 rounded-xl text-sm transition-all outline-none focus:ring-2 ${hasError ? "ring-2 ring-red-400 border-red-400" : "focus:ring-[#C9A84C]"
        }`;
    const inputStyle = { border: "1px solid #D9D0BC", backgroundColor: "#F6F4EF", color: "#0d0d0d" };

    return (
        <>
            {/* Hero Banner */}
            <section className="relative pt-36 pb-20 overflow-hidden" style={{ backgroundColor: "#0D0D0D" }}>
                <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #0A1A0F, #0D0D0D)" }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full blur-[80px]" style={{ background: "rgba(201,168,76,0.06)" }} />
                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                        <span
                            className="inline-block text-xs font-semibold tracking-[0.3em] uppercase mb-4 px-4 py-1.5 rounded-full"
                            style={{ background: "rgba(201,168,76,0.15)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.25)" }}
                        >
                            Talk to Vijay Chowdary
                        </span>
                        <h1 className="font-heading font-bold leading-tight mb-5" style={{ fontSize: "clamp(2.2rem, 6vw, 4rem)", color: "#FAFAF7" }}>
                            Contact{" "}
                            <span className="gold-text">Our Land Experts</span>
                        </h1>
                        <p className="text-lg max-w-2xl mx-auto leading-relaxed mb-5" style={{ color: "#C2B596" }}>
                            Interested in Palm Oil or Coconut estates in North Andhra? Reach out directly to our founder
                            for personalised land advice, site visit scheduling, and pricing.
                        </p>
                        {/* Prominent phone */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a
                                href={`tel:${contactDetails.primaryPhone}`}
                                className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-base hover:scale-105 transition-all"
                                style={{ background: "linear-gradient(135deg, #C9A84C, #F0D06E)", color: "#0d0d0d", boxShadow: "0 4px 20px rgba(201,168,76,0.4)" }}
                            >
                                <Phone size={18} />
                                {contactDetails.primaryPhone}
                            </a>
                            <a
                                href={`https://wa.me/${contactDetails.whatsappNumber}?text=${WHATSAPP_MSG}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-base hover:scale-105 transition-all"
                                style={{ background: "#25D366", color: "#fff", boxShadow: "0 4px 20px rgba(37,211,102,0.4)" }}
                            >
                                <MessageCircle size={18} fill="white" />
                                WhatsApp Now
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Contact Body */}
            <section className="py-20 px-4" style={{ backgroundColor: "#FAFAF7" }}>
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                        {/* Left — Info Cards */}
                        <div className="lg:col-span-1 space-y-4">
                            <SectionHeading eyebrow="Reach Us" title="Office & Contact" centered={false} />

                            {[
                                {
                                    icon: Phone,
                                    label: "Phone / WhatsApp",
                                    value: contactDetails.primaryPhone,
                                    sub: "+91 99884 26789 — Call or WhatsApp",
                                    href: `tel:${contactDetails.primaryPhone}`,
                                },
                                {
                                    icon: Mail,
                                    label: "Email",
                                    value: contactDetails.email,
                                    sub: contactDetails.infoEmail,
                                    href: `mailto:${contactDetails.email}`,
                                },
                                {
                                    icon: Globe,
                                    label: "Website",
                                    value: contactDetails.website,
                                    sub: "Visit for latest listings",
                                    href: `https://${contactDetails.website}`,
                                },
                                {
                                    icon: MapPin,
                                    label: "Office Address",
                                    value: "Tripuraneni Nagar, Kottakki",
                                    sub: "Ramabhadrapuram, Vizianagaram, AP — 535579",
                                    href: "#map",
                                },
                            ].map(({ icon: Icon, label, value, sub, href }) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4 }}
                                    className="flex items-start gap-4 p-5 rounded-2xl block transition-all duration-300"
                                    style={{ background: "#fff", border: "1px solid #EDE9DF", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
                                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#C9A84C")}
                                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#EDE9DF")}
                                >
                                    <div
                                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                                        style={{ background: "linear-gradient(135deg, #C9A84C, #F0D06E)", boxShadow: "0 4px 12px rgba(201,168,76,0.3)" }}
                                    >
                                        <Icon size={18} style={{ color: "#0d0d0d" }} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: "#A8882E" }}>{label}</p>
                                        <p className="font-semibold text-sm" style={{ color: "#0d0d0d" }}>{value}</p>
                                        <p className="text-xs mt-0.5" style={{ color: "#8B7A52" }}>{sub}</p>
                                    </div>
                                </motion.a>
                            ))}

                            {/* WhatsApp CTA big */}
                            <motion.a
                                href={`https://wa.me/${contactDetails.whatsappNumber}?text=${WHATSAPP_MSG}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: 0.3 }}
                                className="flex items-center justify-center gap-3 p-5 rounded-2xl font-bold text-white hover:scale-[1.02] transition-all duration-300"
                                style={{ background: "#25D366", boxShadow: "0 4px 20px rgba(37,211,102,0.4)" }}
                            >
                                <MessageCircle size={20} fill="white" />
                                WhatsApp: {contactDetails.primaryPhone}
                            </motion.a>

                            {/* Full address */}
                            <div
                                className="p-4 rounded-xl text-xs leading-relaxed"
                                style={{ background: "#EDE9DF", color: "#6E5F3D" }}
                            >
                                <strong style={{ color: "#0d0d0d" }}>Registered Address:</strong><br />
                                {contactDetails.address}
                            </div>
                        </div>

                        {/* Right — Enquiry Form */}
                        <div className="lg:col-span-2">
                            <div className="rounded-3xl p-8 md:p-10" style={{ background: "#fff", border: "1px solid #EDE9DF", boxShadow: "0 20px 60px rgba(0,0,0,0.08)" }}>
                                {submitted ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex flex-col items-center justify-center py-16 text-center"
                                    >
                                        <div
                                            className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                                            style={{ background: "linear-gradient(135deg, #C9A84C, #F0D06E)", boxShadow: "0 8px 30px rgba(201,168,76,0.4)" }}
                                        >
                                            <CheckCircle2 size={30} style={{ color: "#0d0d0d" }} />
                                        </div>
                                        <h3 className="font-heading text-2xl font-bold mb-3" style={{ color: "#0d0d0d" }}>Enquiry Received!</h3>
                                        <p className="text-sm max-w-sm leading-relaxed mb-2" style={{ color: "#6E5F3D" }}>
                                            Thank you! Vijay Chowdary&apos;s team will contact you within 2 hours.
                                        </p>
                                        <p className="text-sm font-semibold mb-6" style={{ color: "#A8882E" }}>
                                            Or call/WhatsApp us directly: {contactDetails.primaryPhone}
                                        </p>
                                        <button
                                            onClick={() => setSubmitted(false)}
                                            className="px-6 py-3 rounded-full font-semibold text-sm transition-all"
                                            style={{ border: "1px solid #C9A84C", color: "#A8882E" }}
                                        >
                                            Send Another Enquiry
                                        </button>
                                    </motion.div>
                                ) : (
                                    <>
                                        <h2 className="font-heading text-2xl font-bold mb-2" style={{ color: "#0d0d0d" }}>Send an Enquiry</h2>
                                        <p className="text-sm mb-8" style={{ color: "#8B7A52" }}>
                                            Fill in your details and Vijay Chowdary&apos;s team will personally respond within 2 hours.
                                        </p>
                                        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                                <div>
                                                    <label htmlFor="name" className="block text-sm font-medium mb-1.5" style={{ color: "#0d0d0d" }}>
                                                        Full Name <span style={{ color: "#C9A84C" }}>*</span>
                                                    </label>
                                                    <input id="name" type="text" {...register("name")} placeholder="Rajesh Kumar" className={inputClass(!!errors.name)} style={inputStyle} />
                                                    {errors.name && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} />{errors.name.message}</p>}
                                                </div>
                                                <div>
                                                    <label htmlFor="phone" className="block text-sm font-medium mb-1.5" style={{ color: "#0d0d0d" }}>
                                                        Phone / WhatsApp <span style={{ color: "#C9A84C" }}>*</span>
                                                    </label>
                                                    <input id="phone" type="tel" {...register("phone")} placeholder="+91 99884 26789" className={inputClass(!!errors.phone)} style={inputStyle} />
                                                    {errors.phone && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} />{errors.phone.message}</p>}
                                                </div>
                                            </div>

                                            <div>
                                                <label htmlFor="email" className="block text-sm font-medium mb-1.5" style={{ color: "#0d0d0d" }}>
                                                    Email Address <span style={{ color: "#C9A84C" }}>*</span>
                                                </label>
                                                <input id="email" type="email" {...register("email")} placeholder="you@example.com" className={inputClass(!!errors.email)} style={inputStyle} />
                                                {errors.email && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} />{errors.email.message}</p>}
                                            </div>

                                            <div>
                                                <label htmlFor="interest" className="block text-sm font-medium mb-1.5" style={{ color: "#0d0d0d" }}>
                                                    I&apos;m Interested In <span style={{ color: "#C9A84C" }}>*</span>
                                                </label>
                                                <select id="interest" {...register("interest")} className={inputClass(!!errors.interest)} style={inputStyle}>
                                                    <option value="">— Select Land Type —</option>
                                                    <option value="regular">Regular Register Land (Clear Title) — ₹15–40L/acre</option>
                                                    <option value="dpatta20">D-Patta 20-Year Completed Land — ₹12–20L/acre</option>
                                                    <option value="dpatta99">D-Patta 99-Year Lease Land — ₹8–10L/acre</option>
                                                    <option value="palm-oil">Developed Palm Oil Estate</option>
                                                    <option value="coconut">Coconut & Mixed Plantation</option>
                                                    <option value="nri">NRI Farmhouse / Coastal Estate</option>
                                                    <option value="other">Not Sure — Need Guidance</option>
                                                </select>
                                                {errors.interest && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} />{errors.interest.message}</p>}
                                            </div>

                                            <div>
                                                <label htmlFor="message" className="block text-sm font-medium mb-1.5" style={{ color: "#0d0d0d" }}>
                                                    Message <span style={{ color: "#C9A84C" }}>*</span>
                                                </label>
                                                <textarea
                                                    id="message"
                                                    {...register("message")}
                                                    rows={4}
                                                    placeholder="Tell us your budget, preferred acres, and whether you need the buy-back guarantee or AMC management..."
                                                    className={`${inputClass(!!errors.message)} resize-none`}
                                                    style={inputStyle}
                                                />
                                                {errors.message && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} />{errors.message.message}</p>}
                                            </div>

                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-bold text-base hover:scale-[1.02] disabled:opacity-60 disabled:scale-100 disabled:cursor-not-allowed transition-all duration-300"
                                                style={{ background: "linear-gradient(135deg, #C9A84C, #F0D06E, #C9A84C)", color: "#0d0d0d", boxShadow: "0 4px 20px rgba(201,168,76,0.35)" }}
                                            >
                                                {isSubmitting ? (
                                                    <><span className="w-4 h-4 rounded-full border-2 border-[#0d0d0d]/30 border-t-[#0d0d0d] animate-spin" />Sending...</>
                                                ) : (
                                                    <><Send size={18} />Send Enquiry to Vijay Chowdary</>
                                                )}
                                            </button>

                                            <p className="text-center text-xs" style={{ color: "#8B7A52" }}>
                                                Or call/WhatsApp directly:{" "}
                                                <a href={`tel:${contactDetails.primaryPhone}`} className="font-semibold" style={{ color: "#A8882E" }}>
                                                    {contactDetails.primaryPhone}
                                                </a>
                                            </p>
                                        </form>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <motion.div
                        id="map"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mt-16"
                    >
                        <h2 className="font-heading text-2xl font-bold mb-2 text-center" style={{ color: "#0d0d0d" }}>
                            Our Location — Vizianagaram, Andhra Pradesh
                        </h2>
                        <p className="text-sm text-center mb-6" style={{ color: "#8B7A52" }}>
                            House No: 5-59, Jakaramma Temple Road, Tripuraneni Nagar, Kottakki, Ramabhadrapuram, Vizianagaram, AP — 535579
                        </p>
                        <div className="rounded-3xl overflow-hidden" style={{ height: "400px", border: "1px solid #EDE9DF", boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }}>
                            <iframe
                                title="Coastal Agri Developers Office — Vizianagaram, Andhra Pradesh"
                                src={contactDetails.mapEmbed}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
