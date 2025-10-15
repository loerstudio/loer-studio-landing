
import React from 'react';
import VideoIcon from './icons/VideoIcon';
import LayoutIcon from './icons/LayoutIcon';

const ServiceCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="bg-gray-900 p-8 rounded-lg border border-gray-800 transition-all duration-300 hover:border-gray-500 hover:shadow-2xl hover:shadow-gray-700/10">
        <div className="mb-4 text-gray-400">{icon}</div>
        <h3 className="text-2xl font-semibold mb-3 text-white">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>
    </div>
);


const ServicesSection: React.FC = () => {
    return (
        <section id="services" className="py-20 bg-black">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">I Nostri Servizi Principali</h2>
                    <p className="text-gray-400 mt-2">Soluzioni su misura per far crescere il tuo brand.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <ServiceCard 
                        icon={<VideoIcon />}
                        title="UGC con AI"
                        description="Produciamo contenuti User-Generated autentici e performanti, potenziati dall'intelligenza artificiale per massimizzare l'engagement e le conversioni."
                    />
                    <ServiceCard 
                        icon={<LayoutIcon />}
                        title="Landing Page Personalizzate"
                        description="Progettiamo e sviluppiamo landing page ad alta conversione, con un design premium e un'esperienza utente ottimizzata per il tuo target di riferimento."
                    />
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
