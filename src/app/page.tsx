import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import FeaturedListings from "@/components/sections/FeaturedListings";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import CallToAction from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "Coastal Agri Developers — Developed Agricultural Estates in Visakhapatnam & North Andhra",
  description:
    "Invest in Palm Oil & Coconut developed agricultural estates in Visakhapatnam & North Andhra. 100% buy-back guarantee, govt-approved legal verification, NRI investment specialists. ₹8–40 Lakhs per acre. Call +91 99884 26789.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedListings />
      <WhyChooseUs />
      <Testimonials />
      <Gallery />
      <CallToAction />
    </>
  );
}
