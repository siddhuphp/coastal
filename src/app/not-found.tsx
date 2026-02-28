import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Page Not Found — Coastal Acres",
};

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-dark text-center px-4">
            <div className="w-20 h-20 rounded-full bg-gold-gradient flex items-center justify-center mb-8 shadow-gold-lg">
                <span className="font-heading font-bold text-dark text-3xl">?</span>
            </div>
            <h1 className="font-heading text-8xl font-bold gold-text mb-4">404</h1>
            <h2 className="font-heading text-3xl font-bold text-cream mb-4">Page Not Found</h2>
            <p className="text-earth-400 max-w-md leading-relaxed mb-10">
                The page you&apos;re looking for has moved, or this land has already been claimed. Let&apos;s get
                you back to our premium listings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <Link
                    href="/"
                    className="px-8 py-3.5 rounded-full bg-gold-gradient text-dark font-bold shadow-gold hover:shadow-gold-lg hover:scale-105 transition-all duration-300"
                >
                    Back to Home
                </Link>
                <Link
                    href="/contact"
                    className="px-8 py-3.5 rounded-full border border-gold-500/50 text-gold-400 font-semibold hover:bg-gold-500/10 transition-all"
                >
                    Contact Us
                </Link>
            </div>
        </div>
    );
}
