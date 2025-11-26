import React from 'react';
import { businessInfo, navLinks } from '../data';
import { Instagram, Facebook, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black py-12 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <a href="#" className="text-2xl font-serif font-bold text-white mb-4 block">
                            {businessInfo.name}
                        </a>
                        <p className="text-gray-400 text-sm max-w-xs mb-6">
                            Capturing the essence of your special moments with passion and perfection.
                            Based in New Delhi, serving love stories worldwide.
                        </p>
                        <div className="flex gap-4">
                            <a href={businessInfo.instagram} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-secondary transition-all">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-secondary transition-all">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <a href={link.href} className="text-gray-400 text-sm hover:text-primary transition-colors">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Contact</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li>{businessInfo.phone}</li>
                            <li>{businessInfo.email}</li>
                            <li>{businessInfo.address}</li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} {businessInfo.name}. All rights reserved.</p>
                    <p className="flex items-center gap-1">
                        Made with <Heart size={12} fill="#D4AF37" className="text-primary" /> in Delhi
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
