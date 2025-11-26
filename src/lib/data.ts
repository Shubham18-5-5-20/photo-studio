import { Camera, Heart, Video, Users, Calendar } from 'lucide-react';
import img1 from '../../public/assets/portfolio/img1.jpg';
import img2 from '../../public/assets/portfolio/img2.jpg';
import img3 from '../../public/assets/portfolio/img3.jpg';
import img4 from '../../public/assets/portfolio/img4.jpg';
import { StaticImageData } from 'next/image';

export const businessInfo = {
    name: "PictureNama",
    nameHindi: "पिक्चरनामा",
    tagline: "Best Photographer in Delhi NCR",
    taglineHindi: "बेस्ट फोटोग्राफर इन दिल्ली एनसीआर",
    phone: "088003 53520",
    phoneLink: "tel:08800353520",
    email: "contact@picturenama.com",
    address: "5, 4, Inderjeet Verma Marg, Block A, Sarvodaya Enclave, New Delhi, Delhi 110017",
    website: "https://picturenama.com",
    instagram: "https://instagram.com/picturenama",
    rating: 5.0,
    reviews: 79,
    openingHours: "Available by Appointment",
};

export interface Testimonial {
    name: string;
    rating: number;
    text: string;
}

export const testimonials: Testimonial[] = [
    {
        name: "Chinmay x Yakshita",
        rating: 5,
        text: "Had them onboard for a family wedding this year. The wedding shots were really creative and natural. The final highlights video also came out to be really beautiful. Every beautiful moment was captured in an excellent way."
    },
    {
        name: "Manu x Mohit",
        rating: 5,
        text: "Rahul has an incredible knack for capturing moments. The official photos do not remind you of how the day is going, but natural moments of fun, excitement and love. We were deeply impressed how he captured ‘us’."
    },
    {
        name: "Akansha Mittal",
        rating: 5,
        text: "We had a good time sharing our special moments with Rahul and Bhavya. Their personalized touch makes the captures even more special."
    }
];

export interface ProcessStep {
    step: string;
    title: string;
    description: string;
}

export const processSteps: ProcessStep[] = [
    {
        step: "01",
        title: "Meet Up",
        description: "We meet up for a coffee or a call and try to understand your needs and expectations. We also get to know each other in a better way."
    },
    {
        step: "02",
        title: "Booking",
        description: "Once we are on the same page, we book the dates for you. We take 50% of the total amount as booking charges and the rest 50% on the wedding day."
    },
    {
        step: "03",
        title: "Wedding Day",
        description: "We reach the venue on time and cover the event as per our discussion. We try to capture the event in the most candid way possible."
    },
    {
        step: "04",
        title: "Delivery",
        description: "We deliver the pictures and videos within 45-60 days of the event. We also provide you with a beautiful album to cherish your memories."
    }
];

export interface PortfolioItem {
    id: number;
    category: string;
    src: StaticImageData;
    title: string;
}

export const portfolioItems: PortfolioItem[] = [
    { id: 1, category: "Weddings", src: img1, title: "Royal Wedding" },
    { id: 2, category: "Pre-Weddings", src: img2, title: "Sunset Love" },
    { id: 3, category: "Candid", src: img3, title: "Joyful Moments" },
    { id: 4, category: "Weddings", src: img4, title: "Traditional Vows" },
    { id: 5, category: "Films", src: img1, title: "Cinematic Shot" },
    { id: 6, category: "Pre-Weddings", src: img2, title: "Urban Romance" },
];

export const services = [
    {
        title: "Wedding Photography",
        description: "Capturing the essence of your big day with a blend of traditional and modern styles.",
        icon: Camera
    },
    {
        title: "Pre-Wedding Shoots",
        description: "Creative and romantic shoots to tell your unique love story before the wedding.",
        icon: Heart
    },
    {
        title: "Candid Photography",
        description: "Unposed, natural moments that reflect real emotions and joy.",
        icon: Users
    },
    {
        title: "Cinematic Films",
        description: "High-quality wedding films that look and feel like a movie.",
        icon: Video
    },
    {
        title: "Events & Celebrations",
        description: "Covering birthdays, anniversaries, and corporate events with style.",
        icon: Calendar
    }
];

export const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Weddings", href: "#weddings" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
];
