import React from 'react';
import { processSteps } from '../data';
import { motion } from 'framer-motion';

const Process = () => {
    return (
        <section id="process" className="section-padding bg-secondary relative overflow-hidden">
            <div className="text-center mb-16 relative z-10">
                <h3 className="text-primary font-serif italic text-xl mb-2">How It Works</h3>
                <h2 className="text-3xl md:text-4xl font-bold text-white">Our Process</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                {processSteps.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="relative p-6 rounded-lg border border-white/5 bg-surface/50 hover:bg-surface transition-colors group"
                    >
                        <div className="text-5xl font-serif font-bold text-white/5 absolute top-4 right-4 group-hover:text-primary/10 transition-colors">
                            {item.step}
                        </div>
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold mb-6 group-hover:bg-primary group-hover:text-secondary transition-all">
                            {index + 1}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            {item.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Process;
