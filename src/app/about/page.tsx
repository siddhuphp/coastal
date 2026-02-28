import type { Metadata } from "next";
import AboutContent from "@/components/sections/AboutContent";

export const metadata: Metadata = {
    title: "About Us — Coastal Agri Developers | Vijay Chowdary Tripuraneni",
    description:
        "Learn about Coastal Agri Developers, founded by Vijay Chowdary Tripuraneni. Palm Oil & Coconut agricultural estate developers in Visakhapatnam & North Andhra with 100% buy-back guarantee and govt-approved legal verification.",
    openGraph: {
        title: "About Us — Coastal Agri Developers",
        description:
            "Founded by Vijay Chowdary Tripuraneni. Developed agricultural estates in Visakhapatnam & North Andhra. 200+ investors, 500+ acres. Call +91 99884 26789.",
        url: "https://coastalagri.com/about",
    },
};

export default function AboutPage() {
    return <AboutContent />;
}
