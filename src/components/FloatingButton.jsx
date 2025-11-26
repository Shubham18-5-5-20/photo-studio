import React from 'react';
import { MessageCircle } from 'lucide-react';
import { businessInfo } from '../data';

const FloatingButton = () => {
    return (
        <a
            href={`https://wa.me/91${businessInfo.phone.replace(/\s/g, '').replace(/^0/, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={28} fill="white" />
        </a>
    );
};

export default FloatingButton;
