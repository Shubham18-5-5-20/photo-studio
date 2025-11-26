import React, { useRef, useState } from 'react';
import { businessInfo } from '../data';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const form = useRef();
    const [isSending, setIsSending] = useState(false);
    const [status, setStatus] = useState(null);

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSending(true);
        setStatus(null);

        // REPLACE THESE WITH YOUR ACTUAL EMAILJS KEYS
        // Sign up at https://www.emailjs.com/
        const SERVICE_ID = 'YOUR_SERVICE_ID';
        const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
        const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then((result) => {
                console.log(result.text);
                setStatus('Message sent successfully! We will contact you soon.');
                form.current.reset();
            }, (error) => {
                console.log(error.text);
                setStatus('Failed to send message. Please try again or call us directly.');
            })
            .finally(() => {
                setIsSending(false);
            });
    };

    return (
        <section id="contact" className="section-padding bg-surface">
            <div className="grid lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <div>
                    <h3 className="text-primary font-serif italic text-xl mb-2">Get in Touch</h3>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Let's Discuss Your Event</h2>

                    <form ref={form} onSubmit={sendEmail} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <input type="text" name="user_name" placeholder="Your Name" required className="bg-secondary border border-white/10 rounded-lg p-4 text-white focus:border-primary focus:outline-none transition-colors" />
                            <input type="email" name="user_email" placeholder="Email Address" required className="bg-secondary border border-white/10 rounded-lg p-4 text-white focus:border-primary focus:outline-none transition-colors" />
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            <input type="tel" name="user_phone" placeholder="Phone Number" className="bg-secondary border border-white/10 rounded-lg p-4 text-white focus:border-primary focus:outline-none transition-colors" />
                            <select name="event_type" className="bg-secondary border border-white/10 rounded-lg p-4 text-gray-400 focus:border-primary focus:outline-none transition-colors">
                                <option>Select Event Type</option>
                                <option>Wedding</option>
                                <option>Pre-Wedding</option>
                                <option>Engagement</option>
                                <option>Family Event</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                            <input type="date" name="event_date" className="bg-secondary border border-white/10 rounded-lg p-4 text-gray-400 focus:border-primary focus:outline-none transition-colors" />
                            <input type="text" name="event_city" placeholder="Event City / Venue" className="bg-secondary border border-white/10 rounded-lg p-4 text-white focus:border-primary focus:outline-none transition-colors" />
                        </div>
                        <textarea name="message" rows="4" placeholder="Tell us about your plans..." required className="w-full bg-secondary border border-white/10 rounded-lg p-4 text-white focus:border-primary focus:outline-none transition-colors"></textarea>

                        <button type="submit" disabled={isSending} className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
                            {isSending ? 'Sending...' : 'Get a Custom Quote'}
                        </button>
                        {status && <p className={`text-center text-sm ${status.includes('success') ? 'text-green-500' : 'text-red-500'}`}>{status}</p>}
                    </form>
                </div>

                {/* Contact Info & Map */}
                <div className="space-y-8">
                    <div className="bg-secondary p-8 rounded-2xl border border-white/10">
                        <h3 className="text-xl font-bold text-white mb-6">Contact Details</h3>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-primary mt-1" />
                                <div>
                                    <h4 className="text-white font-semibold">Address</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed">{businessInfo.address}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Phone className="text-primary mt-1" />
                                <div>
                                    <h4 className="text-white font-semibold">Phone</h4>
                                    <a href={businessInfo.phoneLink} className="text-gray-400 text-sm hover:text-primary transition-colors">{businessInfo.phone}</a>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <Mail className="text-primary mt-1" />
                                <div>
                                    <h4 className="text-white font-semibold">Email</h4>
                                    <a href={`mailto:${businessInfo.email}`} className="text-gray-400 text-sm hover:text-primary transition-colors">{businessInfo.email}</a>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 mt-8">
                            <a href={businessInfo.phoneLink} className="btn btn-primary flex-1 text-sm">Call Now</a>
                            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="btn btn-outline flex-1 text-sm">
                                Open Maps <ExternalLink size={16} />
                            </a>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="w-full h-64 bg-secondary rounded-2xl border border-white/10 overflow-hidden relative group">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.296336965626!2d77.20078631508097!3d28.54082898245409!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2127606c17f%3A0x6271031350f0000!2sSarvodaya%20Enclave%2C%20New%20Delhi%2C%20Delhi%20110017!5e0!3m2!1sen!2sin!4v1645516800000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }}
                            allowFullScreen=""
                            loading="lazy"
                            className="opacity-70 group-hover:opacity-100 group-hover:filter-none transition-all duration-500"
                        ></iframe>

                        <div className="absolute bottom-4 left-4 z-10 bg-surface p-3 rounded-lg shadow-xl flex items-center gap-2 pointer-events-none">
                            <MapPin className="text-primary" fill="#D4AF37" size={16} />
                            <span className="text-white font-bold text-xs">Sarvodaya Enclave, New Delhi</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
