import React from 'react';
import { services } from '../data';
import { motion } from 'framer-motion';

const Services = () => {
    return (
        <section id="services" className="section-padding bg-surface">
            <div className="text-center mb-16">
                <h3 className="text-primary font-serif italic text-xl mb-2">What We Do</h3>
                <h2 className="text-3xl md:text-4xl font-bold text-white">Our Photography Services</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="bg-secondary p-8 rounded-lg border border-white/5 hover:border-primary/30 transition-all hover:-translate-y-2 group"
                    >
                        <div className="w-14 h-14 bg-surface rounded-full flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                            <service.icon className="text-primary" size={28} />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                        <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                            {service.description}
                        </p>
                        <a href="#portfolio" className="text-primary text-sm font-semibold hover:underline">
                            View Sample Work &rarr;
                        </a>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Services;
