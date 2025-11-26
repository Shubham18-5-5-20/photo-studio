"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { businessInfo } from "../lib/data";
import { MapPin, Phone, Mail, Instagram, Loader2 } from "lucide-react";

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    eventType: z.string().min(1, "Please select an event type"),
    date: z.string().min(1, "Please select a date"),
    message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const Contact = () => {
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        setStatus("sending");
        try {
            // Replace with your actual EmailJS credentials
            await emailjs.send(
                "YOUR_SERVICE_ID",
                "YOUR_TEMPLATE_ID",
                {
                    from_name: data.name,
                    from_email: data.email,
                    phone: data.phone,
                    event_type: data.eventType,
                    date: data.date,
                    message: data.message,
                },
                "YOUR_PUBLIC_KEY"
            );
            setStatus("success");
            reset();
        } catch (error) {
            console.error("EmailJS Error:", error);
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="section-padding bg-black relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="grid lg:grid-cols-2 gap-16 items-start relative z-10">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h3 className="text-primary font-serif italic text-2xl mb-4">Get in Touch</h3>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
                        Let&apos;s Create Magic Together
                    </h2>
                    <p className="text-gray-400 mb-12 text-lg leading-relaxed">
                        We would love to hear your story. Whether it&apos;s a grand wedding or an intimate elopement,
                        tell us about your dream day.
                    </p>

                    <div className="space-y-8">
                        <div className="flex items-start gap-6 group">
                            <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:border-primary/50 transition-colors">
                                <MapPin className="text-primary w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-white font-serif text-xl mb-1">Visit Us</h4>
                                <p className="text-gray-400 max-w-xs">{businessInfo.address}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-6 group">
                            <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:border-primary/50 transition-colors">
                                <Phone className="text-primary w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-white font-serif text-xl mb-1">Call Us</h4>
                                <a href={businessInfo.phoneLink} className="text-gray-400 hover:text-primary transition-colors">
                                    {businessInfo.phone}
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-6 group">
                            <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:border-primary/50 transition-colors">
                                <Mail className="text-primary w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-white font-serif text-xl mb-1">Email Us</h4>
                                <a href={`mailto:${businessInfo.email}`} className="text-gray-400 hover:text-primary transition-colors">
                                    {businessInfo.email}
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 pt-12 border-t border-white/10">
                        <h4 className="text-white font-serif text-xl mb-6">Follow Our Journey</h4>
                        <a
                            href={businessInfo.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 text-gray-400 hover:text-primary transition-colors"
                        >
                            <Instagram className="w-6 h-6" />
                            <span className="text-sm tracking-widest uppercase">@picturenama</span>
                        </a>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="glass-panel p-8 md:p-10 rounded-2xl"
                >
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400 uppercase tracking-wider">Name</label>
                                <input
                                    {...register("name")}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                                    placeholder="Your Name"
                                />
                                {errors.name && <p className="text-red-500 text-xs">{errors.name.message}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400 uppercase tracking-wider">Phone</label>
                                <input
                                    {...register("phone")}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                                    placeholder="Your Phone"
                                />
                                {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 uppercase tracking-wider">Email</label>
                            <input
                                {...register("email")}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors"
                                placeholder="your@email.com"
                            />
                            {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400 uppercase tracking-wider">Event Type</label>
                                <select
                                    {...register("eventType")}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors appearance-none"
                                >
                                    <option value="" className="bg-black text-gray-500">Select Event</option>
                                    <option value="Wedding" className="bg-black">Wedding</option>
                                    <option value="Pre-Wedding" className="bg-black">Pre-Wedding</option>
                                    <option value="Engagement" className="bg-black">Engagement</option>
                                    <option value="Other" className="bg-black">Other</option>
                                </select>
                                {errors.eventType && <p className="text-red-500 text-xs">{errors.eventType.message}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm text-gray-400 uppercase tracking-wider">Event Date</label>
                                <input
                                    type="date"
                                    {...register("date")}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors [color-scheme:dark]"
                                />
                                {errors.date && <p className="text-red-500 text-xs">{errors.date.message}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 uppercase tracking-wider">Message</label>
                            <textarea
                                {...register("message")}
                                rows={4}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none transition-colors resize-none"
                                placeholder="Tell us about your plans..."
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="w-full btn btn-primary mt-4"
                        >
                            {status === "sending" ? (
                                <Loader2 className="animate-spin" />
                            ) : (
                                "Send Inquiry"
                            )}
                        </button>

                        {status === "success" && (
                            <p className="text-green-500 text-center text-sm mt-4">Message sent successfully! We&apos;ll be in touch soon.</p>
                        )}
                        {status === "error" && (
                            <p className="text-red-500 text-center text-sm mt-4">Failed to send message. Please try again.</p>
                        )}
                    </form>
                </motion.div>
            </div>

            {/* Map Section */}
            <div className="mt-20 relative z-10 grayscale hover:grayscale-0 transition-all duration-700">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.666429960623!2d77.19946631508075!3d28.54974998245052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce270c5f8b015%3A0x3c7d6f6f6f6f6f6f!2sPictureNama!5e0!3m2!1sen!2sin!4v1625567890123!5m2!1sen!2sin"
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-xl border border-white/10"
                ></iframe>
            </div>
        </section>
    );
};

export default Contact;
