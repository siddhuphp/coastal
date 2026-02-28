import { Property, Testimonial, TeamMember, Stat, WhyChooseItem, NavLink } from "@/types";

export const navLinks: NavLink[] = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
];

// ── Contact Details ─────────────────────────────────────────────────────────
export const contactDetails = {
    primaryPhone: "+91 99884 26789",
    whatsappNumber: "919988426789",
    email: "Vijay@coastalagri.com",
    infoEmail: "info@coastalagri.com",
    website: "www.coastalagri.com",
    address: "House No: 5-59, Jakaramma Temple Road, Tripuraneni Nagar, Kottakki, Ramabhadrapuram, Vizianagaram, Andhra Pradesh — 535579",
    addressShort: "Ramabhadrapuram, Vizianagaram, Andhra Pradesh — 535579",
    mapEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60823.02!2d83.40!3d18.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3bf0c3a3d85e43%3A0xb9d7d1d26a79cb1!2sVizianagaram%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1709037600000!5m2!1sen!2sin",
};

// ── Properties / Land Listings ───────────────────────────────────────────────
export const properties: Property[] = [
    {
        id: "prop-1",
        slug: "regular-register-land-visakhapatnam",
        title: "Regular Register Land — Visakhapatnam Zone",
        location: "Visakhapatnam & North Andhra Zone, AP",
        acres: 1,
        pricePerAcre: 2000000,
        totalPrice: 2000000,
        description:
            "100% clear title agricultural land with direct registration available in buyer's name. Full ownership rights in the North Andhra region. Best for long-term holding and premium investment.",
        features: [
            "100% Clear Title",
            "Direct Registration",
            "Full Ownership",
            "Govt. Approved Legal Opinion",
            "Bank Loan Available",
        ],
        images: ["/images/land1.jpg"],
        status: "Available",
        landType: "Regular Register Land",
        distanceFromCity: "Near Bhogapuram Int'l Airport",
    },
    {
        id: "prop-2",
        slug: "dpatta-20year-north-andhra",
        title: "D-Patta 20-Year Completed Land — North Andhra",
        location: "North Andhra Region, AP",
        acres: 2,
        pricePerAcre: 1600000,
        totalPrice: 3200000,
        description:
            "Government permitted agricultural land with registration allowed after 20-year completion. Commonly available across the North Andhra region and more affordable than regular register lands.",
        features: [
            "Govt. Permitted",
            "Registration Allowed",
            "Palm Oil Plantation",
            "Coconut Plantation",
            "AMC Contract Available",
        ],
        images: ["/images/land2.jpg"],
        status: "Available",
        landType: "D-Patta 20 Years",
        distanceFromCity: "Near Bharatmala Express Highway",
    },
    {
        id: "prop-3",
        slug: "dpatta-99year-lease-visakhapatnam",
        title: "D-Patta 99-Year Lease Land — Andhra Coast",
        location: "Coastal Andhra, Visakhapatnam Zone, AP",
        acres: 3,
        pricePerAcre: 900000,
        totalPrice: 2700000,
        description:
            "Government permitted 99-year lease agricultural land ideal for Palm Oil & Coconut plantations. Long-term lease registration allowed with 100% buy-back guarantee on produce.",
        features: [
            "99-Year Lease",
            "Palm Oil Suitable",
            "Coconut Plantation",
            "100% Buy Back",
            "Free Palm Oil Plants",
        ],
        images: ["/images/land3.jpg"],
        status: "Available",
        landType: "D-Patta 99 Years Lease",
        distanceFromCity: "Near Railway Station & Bus Stand",
    },
    {
        id: "prop-4",
        slug: "developed-palm-oil-estate",
        title: "Developed Palm Oil Estate — Ramabhadrapuram",
        location: "Ramabhadrapuram, Vizianagaram, AP",
        acres: 5,
        pricePerAcre: 2500000,
        totalPrice: 12500000,
        description:
            "Fully developed agricultural estate with Palm Oil plantation already established. AMC contract, CC camera security, and 100% buy-back guarantee on produce. Passive income from day one.",
        features: [
            "Palm Oil Established",
            "100% Buy Back",
            "AMC Contract",
            "CC Camera Security",
            "Passive Income Ready",
        ],
        images: ["/images/land4.jpg"],
        status: "Available",
        landType: "Developed Estate",
        distanceFromCity: "Near Bhogapuram Int'l Airport",
    },
    {
        id: "prop-5",
        slug: "coconut-guava-mixed-plantation",
        title: "Coconut & Guava Mixed Plantation Estate",
        location: "North Andhra Zone, Vizianagaram, AP",
        acres: 4,
        pricePerAcre: 1800000,
        totalPrice: 7200000,
        description:
            "Mixed agricultural plantation estate with Coconut and Guava trees generating multi-crop income. Extra income from Lemon cultivation. Developed land with assured yearly income and full legal clearance.",
        features: [
            "Coconut Plantation",
            "Guava & Lemon",
            "Assured Yearly Income",
            "100% Legal",
            "Bank Loan Available",
        ],
        images: ["/images/land5.jpg"],
        status: "Available",
        landType: "Mixed Plantation",
        distanceFromCity: "Near Bharatmala Express Highway",
    },
    {
        id: "prop-6",
        slug: "nri-farmhouse-coastal-estate",
        title: "NRI Farmhouse Coastal Estate — Andhra",
        location: "Coastal Andhra, North Andhra Zone, AP",
        acres: 2,
        pricePerAcre: 3000000,
        totalPrice: 6000000,
        description:
            "Premium coastal agricultural estate specially curated for NRI investors. Includes farmhouse facility, established plantation, and complete AMC management. Safe, scenic, and high-return asset.",
        features: [
            "NRI Friendly",
            "Farmhouse Option",
            "AMC Management",
            "100% Buy Back",
            "CC Camera Security",
        ],
        images: ["/images/land6.jpg"],
        status: "Available",
        landType: "Coastal Agri Project",
        distanceFromCity: "Near Bhogapuram Int'l Airport",
    },
];

// ── Testimonials ─────────────────────────────────────────────────────────────
export const testimonials: Testimonial[] = [
    {
        id: "t1",
        name: "Ravi Kumar Naidu",
        location: "Hyderabad",
        rating: 5,
        review:
            "I invested in a 2-acre Palm Oil estate through Vijay Chowdary's team and the experience was exceptional. The legal clarity was thorough — government approved pleader, complete document verification, and the buy-back guarantee gives me total peace of mind. My passive income started within the first year!",
        purchasedProperty: "D-Patta 20-Year Land, North Andhra",
    },
    {
        id: "t2",
        name: "Suresh Reddy (NRI — Singapore)",
        location: "Singapore",
        rating: 5,
        review:
            "As an NRI, I was worried about investing in land back home. Coastal Agri Developers made the entire process smooth — virtual site tour, legal opinion by a government pleader, and the AMC contract means someone manages my estate while I'm abroad. The 100% buy-back guarantee on Palm Oil was the deciding factor.",
        purchasedProperty: "NRI Coastal Estate, Visakhapatnam Zone",
    },
    {
        id: "t3",
        name: "Lakshmi & Venkat Rao",
        location: "Bangalore",
        rating: 5,
        review:
            "We bought a 3-acre coconut and guava mixed plantation. Vijay sir personally guided us through all documents and explained every detail before we booked. Yearly income has been excellent. This is NOT like buying a flat — this is real land, real income, and real ownership!",
        purchasedProperty: "Mixed Plantation Estate, Vizianagaram",
    },
    {
        id: "t4",
        name: "Mohammed Farooq",
        location: "Dubai, UAE",
        rating: 5,
        review:
            "Being an NRI investor, I needed a trusted partner in Andhra Pradesh. Coastal Agri Developers provided full bank loan assistance, CC camera monitoring of my estate, and the produce buy-back is working perfectly. Safe, scenic, and profitable — exactly what was promised.",
        purchasedProperty: "Developed Palm Oil Estate, Ramabhadrapuram",
    },
];

// ── Team Members ─────────────────────────────────────────────────────────────
export const teamMembers: TeamMember[] = [
    {
        id: "tm1",
        name: "Vijay Chowdary Tripuraneni",
        role: "Founder & Managing Director",
        bio: "Vijay Chowdary is the visionary founder of Coastal Agri Developers, dedicated to developing premium agricultural estates across Visakhapatnam and North Andhra. With deep expertise in land acquisition, plantation development, and NRI investment facilitation, he personally oversees every land transaction to ensure maximum transparency and investor confidence.",
    },
    {
        id: "tm2",
        name: "Legal Advisory Team",
        role: "Government Approved Pleaders",
        bio: "Our empanelled government-approved legal pleaders handle 100% document verification for every land parcel. From title deed authentication to D-Patta approvals and lease registrations, we ensure complete legal clarity before any booking is confirmed.",
    },
    {
        id: "tm3",
        name: "Plantation & AMC Division",
        role: "Agricultural Management",
        bio: "Our dedicated plantation team supplies Palm Oil plants free from authorized factories, manages ongoing AMC contracts, issues CC camera security for estates, and ensures the 100% buy-back guarantee on Palm Oil and Coconut produce is honoured every harvest season.",
    },
];

// ── Stats ─────────────────────────────────────────────────────────────────────
export const stats: Stat[] = [
    { value: "500+", label: "Acres Developed", suffix: "" },
    { value: "200+", label: "Happy Investors", suffix: "" },
    { value: "100%", label: "Buy Back Guarantee", suffix: "" },
    { value: "3", label: "Land Categories", suffix: "" },
];

// ── Why Choose Us ─────────────────────────────────────────────────────────────
export const whyChooseUs: WhyChooseItem[] = [
    {
        icon: "Shield",
        title: "100% Legal & Document Verified",
        description:
            "Every land parcel is verified by a government-approved pleader. Complete legal opinion, document clarity, and title verification provided before any booking is confirmed.",
    },
    {
        icon: "TrendingUp",
        title: "100% Buy Back Guarantee",
        description:
            "We guarantee buy-back of Palm Oil and Coconut produce at assured prices. Stable, predictable passive income — no marketing headache for investors.",
    },
    {
        icon: "MapPin",
        title: "Prime Location Advantage",
        description:
            "Strategically located near Bhogapuram International Airport, Bharatmala Express Highway, 5 major railway stations, and 5 major bus stations — continuous appreciation.",
    },
    {
        icon: "Award",
        title: "NRI Investment Specialists",
        description:
            "Specially curated for NRI investors — remote documentation, virtual site tours, AMC management, CC camera security, and bank loan assistance without you being present.",
    },
    {
        icon: "Scale",
        title: "Bank Loans Available",
        description:
            "Eligible agricultural land qualifies for bank loan facility. Our team assists with documentation and liaises with banks to simplify loan processing for investors.",
    },
    {
        icon: "Users",
        title: "AMC & Estate Management",
        description:
            "We manage your plantation estate with an Annual Maintenance Contract (AMC), CC camera security, and free Palm Oil plant supply from authorized government factories.",
    },
];
