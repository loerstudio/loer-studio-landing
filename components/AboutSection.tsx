
import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Chi Siamo</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              LearnStudio è uno studio digitale specializzato nell'accelerare la crescita di liberi professionisti e piccole aziende. Uniamo creatività, strategia e le ultime tecnologie di intelligenza artificiale per creare contenuti e landing page che non solo sono belli da vedere, ma che portano risultati concreti. La nostra missione è semplice: trasformare la tua visione in successo digitale.
            </p>
          </div>
          <div className="lg:w-1/2">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/seed/team1/400/400" alt="Team Member 1" className="rounded-lg object-cover w-full h-full aspect-square" />
              <img src="https://picsum.photos/seed/team2/400/400" alt="Team Member 2" className="rounded-lg object-cover w-full h-full aspect-square" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
