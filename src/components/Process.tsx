"use client";

import React from "react";
import { motion } from "framer-motion";
import { processSteps } from "../lib/data";

const Process = () => {
    return (
        <section id="process" className="section-padding bg-black relative">
            <div className="text-center mb-16">
                <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-primary font-serif italic text-2xl mb-4"
                >
                    How We Work
                </motion.h3>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl md:text-5xl font-bold text-white"
                >
                    The Journey
                </motion.h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden lg:block absolute top-12 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent z-0" />

                {processSteps.map((step, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                        className="relative z-10 group"
                    >
                        <div className="w-24 h-24 mx-auto bg-black border border-white/10 rounded-full flex items-center justify-center mb-6 group-hover:border-primary/50 transition-colors duration-500 relative">
                            <span className="text-3xl font-serif text-white/20 group-hover:text-primary transition-colors duration-500">
                                {step.step}
                            </span>
                            <div className="absolute inset-0 rounded-full bg-primary/5 scale-0 group-hover:scale-100 transition-transform duration-500" />
                        </div>

                        <div className="text-center px-4">
                            <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Process;
