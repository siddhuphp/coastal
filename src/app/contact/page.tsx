import type { Metadata } from "next";
import ContactContent from "@/components/sections/ContactContent";

export const metadata: Metadata = {
    title: "Contact Us — Coastal Acres",
    description:
        "Contact Coastal Acres to enquire about our premium land listings, book a free site visit, or speak to our land advisors. Office in Bangalore, Karnataka.",
    alternates: { canonical: "https://coastalacres.in/contact" },
    openGraph: {
        title: "Contact Us — Coastal Acres",
        description: "Enquire about land, book a site visit, or call our expert advisors.",
        url: "https://coastalacres.in/contact",
    },
};

export default function ContactPage() {
    return <ContactContent />;
}
