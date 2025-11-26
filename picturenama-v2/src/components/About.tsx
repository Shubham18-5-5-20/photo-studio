"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { businessInfo } from "../lib/data";
import aboutImg from "../../public/assets/portfolio/img2.jpg"; // Using an existing image for now

const About = () => {
    return (
        <section id="about" className="section-padding bg-black relative overflow-hidden">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                {/* Image Side */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
                        <Image
                            src={aboutImg}
                            alt="About PictureNama"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    {/* Decorative Frame */}
                    <div className="absolute -inset-4 border border-primary/20 -z-10 rounded-lg translate-x-4 translate-y-4" />
                </motion.div>

                {/* Content Side */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h3 className="text-primary font-serif italic text-2xl mb-4">Our Story</h3>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                        Capturing Souls, <br /> Not Just Smiles
                    </h2>
                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                        At {businessInfo.name}, we believe that every love story is a masterpiece waiting to be unveiled.
                        We don't just take photographs; we freeze moments of raw emotion, unscripted laughter, and timeless romance.
                    </p>
                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                        With a blend of fine-art aesthetics and documentary storytelling, we ensure that your wedding album
                        isn't just a collection of images, but a legacy of your love.
                    </p>

                    <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
                        <div>
                            <h4 className="text-3xl font-serif text-white mb-1">500+</h4>
                            <p className="text-sm text-gray-500 uppercase tracking-wider">Weddings</p>
                        </div>
                        <div>
                            <h4 className="text-3xl font-serif text-white mb-1">5.0</h4>
                            <p className="text-sm text-gray-500 uppercase tracking-wider">Rating</p>
                        </div>
                        <div>
                            <h4 className="text-3xl font-serif text-white mb-1">10+</h4>
                            <p className="text-sm text-gray-500 uppercase tracking-wider">Years</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
