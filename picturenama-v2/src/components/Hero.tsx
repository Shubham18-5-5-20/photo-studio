"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { businessInfo, portfolioItems } from "../lib/data";
import Image from "next/image";

const Hero = () => {
    const [currentImage, setCurrentImage] = useState(0);
    const images = portfolioItems.slice(0, 4).map((item) => item.src);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [images.length]);

    return (
        <section className="relative h-screen w-full overflow-hidden bg-black">
            {/* Background Slideshow */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentImage}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="absolute inset-0 z-0"
                >
                    <Image
                        src={images[currentImage]}
                        alt="Hero Background"
                        fill
                        className="object-cover opacity-60"
                        priority
                        quality={90}
                    />
                    {/* Ken Burns Effect Overlay */}
                    <motion.div
                        initial={{ scale: 1 }}
                        animate={{ scale: 1.1 }}
                        transition={{ duration: 10, ease: "linear" }}
                        className="absolute inset-0"
                    />
                </motion.div>
            </AnimatePresence>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80 z-10" />

            {/* Content */}
            <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="glass-panel p-8 md:p-12 rounded-2xl max-w-4xl mx-auto border-white/10"
                >
                    <span className="inline-block py-1 px-3 border border-primary/50 rounded-full text-primary text-xs md:text-sm tracking-[0.2em] uppercase mb-6 bg-black/20 backdrop-blur-sm">
                        Luxury Wedding Photography
                    </span>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight tracking-tight">
                        {businessInfo.name}
                    </h1>

                    <p className="text-lg md:text-xl text-gray-200 font-light mb-8 max-w-2xl mx-auto leading-relaxed">
                        {businessInfo.tagline} <br />
                        <span className="text-primary italic font-serif mt-2 block">
                            {businessInfo.taglineHindi}
                        </span>
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn btn-primary group"
                        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                    >
                        Book Your Date
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
            >
                <div className="w-[1px] h-24 bg-gradient-to-b from-transparent via-white/50 to-transparent relative overflow-hidden">
                    <motion.div
                        animate={{ y: [-100, 100] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent to-white"
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
