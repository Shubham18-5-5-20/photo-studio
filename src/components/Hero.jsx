import React from 'react';
import { motion } from 'framer-motion';
import { businessInfo } from '../data';
import { ArrowRight, Calendar } from 'lucide-react';

import img1 from '../assets/portfolio/img1.jpg';

const Hero = () => {
    return (
        <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image (Placeholder) */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/50 z-10" /> {/* Overlay */}
                <img
                    src={img1}
                    alt="Wedding Couple"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Content */}
            <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-16">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block py-1 px-3 border border-primary/50 rounded-full text-primary text-sm tracking-widest uppercase mb-6 bg-black/30 backdrop-blur-sm">
                        Rahul & Bhavya Photography
                    </span>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-4 leading-tight">
                        {businessInfo.name}
                    </h1>

                    <h2 className="text-xl md:text-2xl text-gray-200 font-light mb-2">
                        {businessInfo.tagline}
                    </h2>

                    <p className="text-lg md:text-xl text-primary font-serif italic mb-8">
                        {businessInfo.taglineHindi}
                    </p>

                    <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-sm md:text-base leading-relaxed">
                        Crafting timeless stories from your most precious moments.
                        <br className="hidden md:block" />
                        Specializing in candid weddings, pre-weddings, and cinematic films.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                        <a href="#portfolio" className="btn btn-primary w-full md:w-auto min-w-[180px]">
                            View Portfolio <ArrowRight size={18} />
                        </a>
                        <a href="#contact" className="btn btn-outline w-full md:w-auto min-w-[180px]">
                            Book Consultation <Calendar size={18} />
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/50"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-white/50 rounded-full" />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
