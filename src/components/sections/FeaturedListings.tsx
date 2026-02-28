"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import PropertyCard from "@/components/ui/PropertyCard";
import { properties } from "@/lib/data";
import { motion } from "framer-motion";
import Link from "next/link";

export default function FeaturedListings() {
    return (
        <section
            id="listings"
            style={{ backgroundColor: "#FAFAF7", paddingTop: "5rem", paddingBottom: "5rem", scrollMarginTop: "80px" }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Available Estates"
                    title="Agricultural Estates for Sale"
                    subtitle="Developed Palm Oil & Coconut estates in Visakhapatnam & North Andhra — 100% legally verified, buy-back guaranteed, and ready for investment."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {properties.map((property, index) => (
                        <PropertyCard key={property.id} property={property} index={index} />
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-center mt-12"
                >
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold transition-all duration-300 hover:scale-105"
                        style={{
                            background: "linear-gradient(135deg, #C9A84C 0%, #F0D06E 50%, #C9A84C 100%)",
                            color: "#0d0d0d",
                            boxShadow: "0 4px 30px rgba(201,168,76,0.35)",
                        }}
                    >
                        View All Listings &amp; Request Details
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
