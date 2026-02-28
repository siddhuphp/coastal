"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
    const [current, setCurrent] = useState(0);

    const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
    const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

    return (
        <section id="testimonials" className="section-padding bg-cream dark:bg-dark relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(201,168,76,0.06)_0%,transparent_50%)] dark:bg-[radial-gradient(circle_at_20%_80%,rgba(201,168,76,0.04)_0%,transparent_50%)]" />

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionHeading
                    eyebrow="Client Stories"
                    title="What Our Buyers Say"
                    subtitle="Over 850 clients have trusted us with their most significant investment. Here's what they experienced."
                />

                {/* Testimonial Carousel */}
                <div className="relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, y: 20, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.98 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="bg-white dark:bg-earth-900 rounded-3xl p-8 md:p-12 shadow-luxury border border-earth-100 dark:border-earth-800 relative overflow-hidden"
                        >
                            {/* Quote decoration */}
                            <Quote
                                size={80}
                                className="absolute top-6 right-8 text-gold-100 dark:text-gold-900/30 rotate-180"
                                aria-hidden
                            />

                            {/* Stars */}
                            <div className="flex gap-1 mb-6">
                                {[...Array(testimonials[current].rating)].map((_, i) => (
                                    <Star key={i} size={18} className="text-gold-500 fill-gold-500" />
                                ))}
                            </div>

                            {/* Review text */}
                            <blockquote className="font-body text-lg md:text-xl text-earth-700 dark:text-earth-200 leading-relaxed italic mb-8 relative z-10">
                                &ldquo;{testimonials[current].review}&rdquo;
                            </blockquote>

                            {/* Author */}
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center text-dark font-heading font-bold text-lg shadow-gold shrink-0">
                                    {testimonials[current].name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-heading font-semibold text-dark dark:text-cream text-base">
                                        {testimonials[current].name}
                                    </p>
                                    <p className="text-earth-500 dark:text-earth-400 text-sm">
                                        {testimonials[current].location} · Purchased: {testimonials[current].purchasedProperty}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Arrows */}
                    <div className="flex items-center justify-between mt-8">
                        <button
                            onClick={prev}
                            aria-label="Previous testimonial"
                            className="w-12 h-12 rounded-full border border-gold-300 dark:border-gold-700 flex items-center justify-center text-gold-600 dark:text-gold-400 hover:bg-gold-gradient hover:text-dark hover:border-transparent transition-all duration-300"
                        >
                            <ChevronLeft size={20} />
                        </button>

                        {/* Dot indicators */}
                        <div className="flex gap-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrent(i)}
                                    aria-label={`Go to testimonial ${i + 1}`}
                                    className={`h-2 rounded-full transition-all duration-300 ${i === current
                                            ? "w-8 bg-gold-gradient"
                                            : "w-2 bg-earth-200 dark:bg-earth-700 hover:bg-gold-300"
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            aria-label="Next testimonial"
                            className="w-12 h-12 rounded-full border border-gold-300 dark:border-gold-700 flex items-center justify-center text-gold-600 dark:text-gold-400 hover:bg-gold-gradient hover:text-dark hover:border-transparent transition-all duration-300"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
