export interface Property {
    id: string;
    title: string;
    location: string;
    acres: number;
    pricePerAcre: number;
    totalPrice: number;
    description: string;
    features: string[];
    images: string[];
    status: "Available" | "Sold" | "Reserved";
    landType: string;
    distanceFromCity: string;
    slug: string;
}

export interface Testimonial {
    id: string;
    name: string;
    location: string;
    rating: number;
    review: string;
    purchasedProperty: string;
    avatar?: string;
}

export interface TeamMember {
    id: string;
    name: string;
    role: string;
    bio: string;
    image?: string;
}

export interface Stat {
    value: string;
    label: string;
    suffix?: string;
}

export interface WhyChooseItem {
    icon: string;
    title: string;
    description: string;
}

export interface NavLink {
    href: string;
    label: string;
}
