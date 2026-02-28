"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const galleryItems = [
    { id: 1, title: "Coastal Meadows", location: "Gokarna", acres: 12.5, gradient: "from-teal-800 to-emerald-900", emoji: "🌊" },
    { id: 2, title: "Highland Estate", location: "Coorg", acres: 25.0, gradient: "from-green-900 to-lime-900", emoji: "☕" },
    { id: 3, title: "River Grove", location: "Kushalnagar", acres: 8.0, gradient: "from-blue-900 to-cyan-900", emoji: "🏞️" },
    { id: 4, title: "Western Ghats Prime", location: "Sakleshpur", acres: 18.0, gradient: "from-violet-900 to-purple-900", emoji: "⛰️" },
    { id: 5, title: "Sunrise Plateau", location: "Dandeli", acres: 30.0, gradient: "from-orange-900 to-amber-900", emoji: "🌅" },
    { id: 6, title: "Lakeside Legacy", location: "Hassan", acres: 15.0, gradient: "from-sky-900 to-indigo-900", emoji: "🏔️" },
];

export default function Gallery() {
    const [selected, setSelected] = useState<(typeof galleryItems)[0] | null>(null);

    return (
        <section id="gallery" className="section-padding bg-[#0A0F0A] relative">
            <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient opacity-30" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Land Gallery"
                    title="Explore Our Land Parcels"
                    subtitle="Every acre tells a story. Browse our signature land holdings across Karnataka's most beautiful regions."
                    light
                />

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                            onClick={() => setSelected(item)}
                            className={`group relative cursor-pointer rounded-xl overflow-hidden bg-gradient-to-br ${item.gradient} ${index === 0 ? "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto md:h-full" : "aspect-square"
                                }`}
                            style={{ minHeight: index === 0 ? "300px" : "180px" }}
                        >
                            {/* Content */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-white/15 select-none pointer-events-none">
                                <span className="text-8xl">{item.emoji}</span>
                            </div>

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/50 transition-all duration-300 flex flex-col justify-end p-4">
                                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                    <p className="font-heading text-white font-bold text-lg leading-tight">{item.title}</p>
                                    <p className="text-earth-300 text-sm">{item.location} · {item.acres} Acres</p>
                                </div>
                            </div>

                            {/* Zoom Icon */}
                            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-dark/60 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <ZoomIn size={14} className="text-gold-400" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelected(null)}
                        className="fixed inset-0 z-50 bg-dark/90 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            onClick={(e) => e.stopPropagation()}
                            className={`relative w-full max-w-2xl rounded-2xl overflow-hidden bg-gradient-to-br ${selected.gradient} aspect-video shadow-luxury`}
                        >
                            {/* Modal Content */}
                            <div className="absolute inset-0 flex items-center justify-center text-white/10 text-[10rem] select-none pointer-events-none">
                                {selected.emoji}
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-dark via-dark/60 to-transparent">
                                <h3 className="font-heading text-3xl font-bold text-cream mb-1">{selected.title}</h3>
                                <p className="text-earth-300 mb-4">{selected.location} · {selected.acres} Acres</p>
                                <a
                                    href="/contact"
                                    className="inline-flex px-6 py-2.5 rounded-full bg-gold-gradient text-dark font-bold text-sm shadow-gold hover:shadow-gold-lg transition-all"
                                >
                                    Enquire About This Land
                                </a>
                            </div>
                            <button
                                onClick={() => setSelected(null)}
                                aria-label="Close modal"
                                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-dark/60 backdrop-blur-sm flex items-center justify-center text-cream hover:bg-dark transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
