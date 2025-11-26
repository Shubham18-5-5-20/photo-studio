import React from 'react';
import { motion } from 'framer-motion';
import { businessInfo } from '../data';

const About = () => {
    return (
        <section id="about" className="section-padding bg-secondary">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Image */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="absolute inset-0 border-2 border-primary translate-x-4 translate-y-4 rounded-lg z-0" />
                    <img
                        src="https://images.unsplash.com/photo-1537633552985-df8429e8048b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Photographer at work"
                        className="relative z-10 rounded-lg shadow-xl w-full h-[400px] object-cover"
                    />
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h3 className="text-primary font-serif italic text-xl mb-2">About Us</h3>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Capturing Real Emotions, <br /> Creating Timeless Memories
                    </h2>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                        Welcome to <span className="text-primary font-semibold">{businessInfo.name}</span>.
                        We are Rahul and Bhavya, a passionate photography duo based in New Delhi.
                        We believe that the best photos are the ones that happen naturally—the stolen glances,
                        the teary smiles, and the uninhibited laughter.
                    </p>
                    <p className="text-gray-300 mb-8 leading-relaxed">
                        With over {businessInfo.reviews}+ happy couples, we specialize in candid storytelling that
                        focuses on the small details that make your big day unique. Our approach is calm, friendly,
                        and unobtrusive, ensuring you enjoy your day while we document it beautifully.
                    </p>

                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <h4 className="text-white font-bold text-lg mb-1">Personalized</h4>
                            <p className="text-gray-400 text-sm">Tailored to your vibe and style.</p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-lg mb-1">Premium Quality</h4>
                            <p className="text-gray-400 text-sm">High-end gear & editing.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
