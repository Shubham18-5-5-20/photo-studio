import React from 'react';
import { testimonials, businessInfo } from '../data';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonials = () => {
    return (
        <section id="reviews" className="section-padding bg-surface relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                <Quote size={400} className="absolute -top-20 -left-20 text-white" />
                <Quote size={400} className="absolute -bottom-20 -right-20 text-white rotate-180" />
            </div>

            <div className="relative z-10 text-center mb-16">
                <h3 className="text-primary font-serif italic text-xl mb-2">Testimonials</h3>
                <h2 className="text-3xl md:text-4xl font-bold text-white">What Our Couples Say</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative z-10">
                {testimonials.map((testimonial, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 0.6 }}
                        className="bg-secondary p-8 rounded-xl border border-white/5 relative"
                    >
                        <div className="absolute -top-4 left-8 bg-primary text-secondary p-2 rounded-full">
                            <Quote size={20} fill="#121212" />
                        </div>

                        <div className="flex gap-1 mb-4 text-primary">
                            {[...Array(testimonial.rating)].map((_, i) => (
                                <Star key={i} size={16} fill="#D4AF37" />
                            ))}
                        </div>

                        <p className="text-gray-300 mb-6 italic leading-relaxed">
                            "{testimonial.text}"
                        </p>

                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-surface rounded-full flex items-center justify-center text-white font-bold font-serif">
                                {testimonial.name.charAt(0)}
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-sm">{testimonial.name}</h4>
                                <p className="text-gray-500 text-xs">Happy Client</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="text-center mt-12 text-gray-400 text-sm">
                Loved by <span className="text-white font-bold">{businessInfo.reviews}+ couples</span> and families across Delhi NCR.
            </div>
        </section>
    );
};

export default Testimonials;
