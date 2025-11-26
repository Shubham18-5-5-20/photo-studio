import React from 'react';
import { Check } from 'lucide-react';

const packages = [
    {
        name: "Classic",
        features: ["Full Day Coverage", "300 Edited Photos", "Online Gallery", "1 Photographer"],
        popular: false
    },
    {
        name: "Premium",
        features: ["Full Day Coverage", "500 Edited Photos", "Online Gallery", "Cinematic Highlight Film", "2 Photographers", "Pre-Wedding Shoot"],
        popular: true
    },
    {
        name: "Signature",
        features: ["Multi-Day Coverage", "Unlimited Photos", "Premium Album", "Full Feature Film", "Drone Coverage", "3 Photographers"],
        popular: false
    }
];

const Packages = () => {
    return (
        <section id="packages" className="section-padding bg-secondary">
            <div className="text-center mb-16">
                <h3 className="text-primary font-serif italic text-xl mb-2">Investment</h3>
                <h2 className="text-3xl md:text-4xl font-bold text-white">Wedding Packages</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-center">
                {packages.map((pkg, index) => (
                    <div
                        key={index}
                        className={`relative p-8 rounded-2xl border ${pkg.popular ? 'bg-surface border-primary shadow-2xl scale-105 z-10' : 'bg-secondary border-white/10'}`}
                    >
                        {pkg.popular && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-secondary px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                                Most Popular
                            </div>
                        )}

                        <h3 className="text-2xl font-serif font-bold text-white mb-6 text-center">{pkg.name}</h3>

                        <ul className="space-y-4 mb-8">
                            {pkg.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-300 text-sm">
                                    <Check size={16} className="text-primary flex-shrink-0" />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <a href="#contact" className={`btn w-full ${pkg.popular ? 'btn-primary' : 'btn-outline'}`}>
                            Request Quote
                        </a>
                    </div>
                ))}
            </div>

            {/* CTA Strip */}
            <div className="mt-20 bg-primary/10 rounded-2xl p-8 md:p-12 text-center border border-primary/20">
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4">
                    Planning your big day in Delhi NCR?
                </h3>
                <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                    Let PictureNama turn your moments into memories you’ll revisit for a lifetime.
                </p>
                <a href="tel:08800353520" className="btn btn-primary">
                    Schedule a Call with Rahul
                </a>
            </div>
        </section>
    );
};

export default Packages;
