import React from 'react';
import { Star, Instagram, Globe } from 'lucide-react';
import { businessInfo } from '../data';

const TrustBar = () => {
    return (
        <section className="bg-surface py-6 border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">

                {/* Stats */}
                <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center">
                    <div className="flex items-center gap-2 text-primary">
                        <Star fill="#D4AF37" size={20} />
                        <span className="font-bold text-lg">{businessInfo.rating} Google Rating</span>
                    </div>
                    <div className="text-gray-400 text-sm">
                        <span className="text-white font-bold">{businessInfo.reviews}+</span> Verified Reviews
                    </div>
                    <div className="hidden md:block w-px h-6 bg-white/10" />
                    <div className="text-gray-400 text-sm">
                        Specialized in Weddings, Pre-Weddings & Candid Films
                    </div>
                </div>

                {/* Social Links */}
                <div className="flex gap-4">
                    <a
                        href={businessInfo.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-gray-300 hover:text-primary transition-colors"
                    >
                        <Instagram size={18} /> Follow us
                    </a>
                    <a
                        href={businessInfo.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-gray-300 hover:text-primary transition-colors"
                    >
                        <Globe size={18} /> Visit Website
                    </a>
                </div>
            </div>
        </section>
    );
};

export default TrustBar;
