
import React from 'react';
import CTAButton from './CTAButton';

const HeroSection: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/hero/1920/1080" 
          alt="Professionista al lavoro" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
      </div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
          Contenuti e landing page <br className="hidden md:block" /> che convertono.
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
          Creiamo esperienze digitali che catturano l'attenzione e guidano i tuoi clienti all'azione.
        </p>
        <CTAButton text="Contattaci su WhatsApp" />
      </div>
    </section>
  );
};

export default HeroSection;
