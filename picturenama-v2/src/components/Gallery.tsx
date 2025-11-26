"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioItems } from "../lib/data";
import Image from "next/image";
import { X } from "lucide-react";

const Gallery = () => {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredItems = activeCategory === "All"
        ? portfolioItems
        : portfolioItems.filter(item => item.category === activeCategory);

    return (
        <section id="portfolio" className="section-padding bg-secondary relative z-10">
            <div className="text-center mb-16">
                <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-primary font-serif italic text-2xl mb-4"
                >
                    Our Portfolio
                </motion.h3>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl md:text-5xl font-bold text-white"
                >
                    Captured Moments
                </motion.h2>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {["All", "Weddings", "Pre-Weddings", "Candid", "Films"].map((category) => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-6 py-2 rounded-full border transition-all duration-300 ${activeCategory === category
                            ? "bg-primary text-black border-primary font-medium"
                            : "bg-transparent text-gray-400 border-white/10 hover:border-primary/50 hover:text-white"
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Masonry Grid */}
            <motion.div layout className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                <AnimatePresence>
                    {filteredItems.map((item) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.4 }}
                            key={item.id}
                            layoutId={`card-${item.id}`}
                            className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-lg mb-8"
                            onClick={() => setSelectedId(item.id)}
                        >
                            <Image
                                src={item.src}
                                alt={item.title}
                                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                                placeholder="blur"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <h4 className="text-white font-serif text-2xl">{item.title}</h4>
                                    <p className="text-primary text-sm uppercase tracking-widest mt-2">{item.category}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4"
                        onClick={() => setSelectedId(null)}
                    >
                        <button
                            className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
                            onClick={() => setSelectedId(null)}
                        >
                            <X size={32} />
                        </button>

                        {portfolioItems.map((item) => {
                            if (item.id === selectedId) {
                                return (
                                    <motion.div
                                        layoutId={`card-${item.id}`}
                                        key={item.id}
                                        className="relative w-full max-w-5xl max-h-[90vh] aspect-[3/4] md:aspect-[16/9] rounded-lg overflow-hidden"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <Image
                                            src={item.src}
                                            alt={item.title}
                                            fill
                                            className="object-contain"
                                            quality={100}
                                        />
                                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                                            <h3 className="text-3xl font-serif text-white">{item.title}</h3>
                                            <p className="text-primary">{item.category}</p>
                                        </div>
                                    </motion.div>
                                );
                            }
                            return null;
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Gallery;
