"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import { navLinks, contactDetails } from "@/lib/data";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer style={{ backgroundColor: "#0D0D0D", color: "#FAFAF7", borderTop: "1px solid rgba(201,168,76,0.15)" }}>
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-5">
                            <div
                                className="w-10 h-10 rounded-full flex items-center justify-center"
                                style={{ background: "linear-gradient(135deg, #C9A84C, #F0D06E)", boxShadow: "0 4px 20px rgba(201,168,76,0.35)" }}
                            >
                                <span className="font-heading font-bold text-[#0d0d0d] text-sm">CA</span>
                            </div>
                            <div>
                                <span className="font-heading text-base font-bold block leading-tight" style={{ color: "#FAFAF7" }}>
                                    Coastal Agri Developers
                                </span>
                                <span className="text-xs tracking-widest uppercase" style={{ color: "#C9A84C" }}>
                                    Developed Agricultural Estates
                                </span>
                            </div>
                        </div>
                        <p className="text-sm leading-relaxed mb-5" style={{ color: "#A89870" }}>
                            Premium agricultural estate developers in Visakhapatnam & North Andhra. Specialising in
                            Palm Oil & Coconut plantation estates with 100% buy-back guarantee for NRIs & investors.
                        </p>
                        {/* Phone numbers — prominent */}
                        <a
                            href={`tel:${contactDetails.primaryPhone}`}
                            className="flex items-center gap-2 mb-2 text-sm font-semibold transition-colors hover:opacity-80"
                            style={{ color: "#C9A84C" }}
                        >
                            <Phone size={15} />
                            {contactDetails.primaryPhone}
                        </a>
                        <a
                            href={`https://wa.me/${contactDetails.whatsappNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mt-2"
                            style={{ background: "#25D366", color: "#fff" }}
                        >
                            WhatsApp Us Now
                        </a>
                        <div className="flex gap-3 mt-5">
                            {[
                                { Icon: Facebook, label: "Facebook", href: "#" },
                                { Icon: Instagram, label: "Instagram", href: "#" },
                                { Icon: Youtube, label: "YouTube", href: "#" },
                                { Icon: Twitter, label: "Twitter", href: "#" },
                            ].map(({ Icon, label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 hover:scale-110"
                                    style={{ borderColor: "#52462A", color: "#A89870" }}
                                    onMouseEnter={(e) => {
                                        (e.currentTarget as HTMLElement).style.borderColor = "#C9A84C";
                                        (e.currentTarget as HTMLElement).style.color = "#C9A84C";
                                    }}
                                    onMouseLeave={(e) => {
                                        (e.currentTarget as HTMLElement).style.borderColor = "#52462A";
                                        (e.currentTarget as HTMLElement).style.color = "#A89870";
                                    }}
                                >
                                    <Icon size={15} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-heading text-lg mb-5" style={{ color: "#C9A84C" }}>Quick Links</h3>
                        <ul className="space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="flex items-center gap-2 text-sm transition-colors group"
                                        style={{ color: "#A89870" }}
                                        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#C9A84C")}
                                        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#A89870")}
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#A8882E" }} />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href="/contact"
                                    className="flex items-center gap-2 text-sm transition-colors"
                                    style={{ color: "#A89870" }}
                                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#C9A84C")}
                                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#A89870")}
                                >
                                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#A8882E" }} />
                                    Schedule a Site Visit
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Land Types */}
                    <div>
                        <h3 className="font-heading text-lg mb-5" style={{ color: "#C9A84C" }}>Land Categories</h3>
                        <ul className="space-y-3">
                            {[
                                "Regular Register (Clear Title)",
                                "D-Patta 20-Year Completed",
                                "D-Patta 99-Year Lease",
                                "Developed Palm Oil Estates",
                                "Coconut & Mixed Plantations",
                                "NRI Farmhouse Projects",
                            ].map((cat) => (
                                <li key={cat}>
                                    <span className="flex items-center gap-2 text-sm" style={{ color: "#A89870" }}>
                                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#52462A" }} />
                                        {cat}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-heading text-lg mb-5" style={{ color: "#C9A84C" }}>Contact Us</h3>
                        <ul className="space-y-4">
                            <li>
                                <a
                                    href={`tel:${contactDetails.primaryPhone}`}
                                    className="flex items-start gap-3 transition-colors group"
                                    style={{ color: "#A89870" }}
                                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#C9A84C")}
                                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#A89870")}
                                >
                                    <Phone size={16} className="mt-0.5 shrink-0" style={{ color: "#C9A84C" }} />
                                    <div className="text-sm">
                                        <div className="font-semibold">{contactDetails.primaryPhone}</div>
                                        <div className="text-xs opacity-70">Mon–Sat, 9am–6pm IST</div>
                                    </div>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`mailto:${contactDetails.email}`}
                                    className="flex items-start gap-3 text-sm transition-colors"
                                    style={{ color: "#A89870" }}
                                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#C9A84C")}
                                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#A89870")}
                                >
                                    <Mail size={16} className="mt-0.5 shrink-0" style={{ color: "#C9A84C" }} />
                                    <div>
                                        <div>{contactDetails.email}</div>
                                        <div className="text-xs opacity-70">{contactDetails.infoEmail}</div>
                                    </div>
                                </a>
                            </li>
                            <li>
                                <div className="flex items-start gap-3" style={{ color: "#A89870" }}>
                                    <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: "#C9A84C" }} />
                                    <span className="text-sm leading-relaxed">{contactDetails.addressShort}</span>
                                </div>
                            </li>
                            <li>
                                <a
                                    href={contactDetails.website.startsWith("http") ? contactDetails.website : `https://${contactDetails.website}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm transition-colors"
                                    style={{ color: "#C9A84C" }}
                                >
                                    {contactDetails.website}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="py-6 px-4" style={{ borderTop: "1px solid #1C1709" }}>
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-xs" style={{ color: "#52462A" }}>
                    <p>© {currentYear} Coastal Agri Developers. All rights reserved. | Vijay Chowdary Tripuraneni</p>
                    <div className="flex gap-4">
                        <Link href="#" style={{ color: "#52462A" }}
                            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#C9A84C")}
                            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#52462A")}>
                            Privacy Policy
                        </Link>
                        <Link href="#" style={{ color: "#52462A" }}
                            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#C9A84C")}
                            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#52462A")}>
                            Terms of Service
                        </Link>
                        <span style={{ color: "#52462A" }}>100% Legal — Govt. Approved</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
